// WebGL2 side of the drawing: receives the pictures of the frame and the list of lights.
import { VERT, LIGHT, BLUR, FINAL, MAX_LIGHTS } from './shaders.js';
import { ACID, RIPPLES } from './acid.js';
import { BREATH } from './breath.js';
const BEHIND = 3; // how many places have their backdrop in the graphics card: the others are sent again when the ship comes back
export function createGL(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const program = frag => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const names = {}; return { p, u: n => names[n] ??= gl.getUniformLocation(p, n) }; };
  const light = program(LIGHT), blur = program(BLUR), final = program(FINAL), quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const texture = (smooth, wrap) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const targets = {}, target = (name, w, h) => { let t = targets[name]; if (!t) t = targets[name] = { tex: texture(true), fb: gl.createFramebuffer() }; if (t.w !== w || t.h !== h) { t.w = w; t.h = h; gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0); } return t; };
  const input = { A: texture(), N: texture(), E: texture(true) }, haze = texture(true, true), layers = new Map(), pos = new Float32Array(MAX_LIGHTS * 4), col = new Float32Array(MAX_LIGHTS * 3);
  const bind = (prog, unit, name, tex) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(prog.u(name), unit); }, pass = (to, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }, send = (tex, source) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); if (tex.w === source.width && tex.h === source.height) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source); else { tex.w = source.width; tex.h = source.height; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); } };
  // The liquid of the stomach is only made when it is needed.
  let acid = null, glass = null, shape = null; const rip = new Float32Array(RIPPLES * 3);
  function liquid(s, from, W, H) {
    acid ??= program(ACID); if (shape !== s.mask) { shape = s.mask; glass ??= texture(true); send(glass, shape); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); }
    const to = target('wet', W, H); gl.useProgram(acid.p); bind(acid, 0, 'scene', from.tex); bind(acid, 1, 'N', input.N); bind(acid, 2, 'mask', glass); gl.uniform4f(acid.u('view'), ...s.view); gl.uniform2f(acid.u('span'), ...s.span); gl.uniform1f(acid.u('level'), s.level); gl.uniform1f(acid.u('t'), s.t); gl.uniform3f(acid.u('lamp'), ...s.lamp); rip.fill(0); s.rip.forEach((q, i) => rip.set(q, i * 3)); gl.uniform3fv(acid.u('rip'), rip); pass(to.fb, W, H); return to;
  }
  // The breath of the Leviathan (breath.js), the same.
  let fury = null; const blaze = (s, from, W, H) => { fury ??= program(BREATH); const to = target('blaze', W, H); gl.useProgram(fury.p); bind(fury, 0, 'scene', from.tex); bind(fury, 1, 'N', input.N); gl.uniform4f(fury.u('view'), ...s.view); gl.uniform3f(fury.u('mouth'), ...s.mouth); gl.uniform3f(fury.u('shelter'), ...s.shelter); gl.uniform4f(fury.u('way'), ...s.way); gl.uniform1f(fury.u('hall'), s.hall); gl.uniform1f(fury.u('t'), s.t); gl.uniform1f(fury.u('age'), s.age); gl.uniform1f(fury.u('far'), s.far || 1e5); pass(to.fb, W, H); return to; };
  // The picture is lit in pieces, each one only with the lights that reach it: a light costs where it shines and nowhere else.
  const COLS = 16, ROWS = 9;
  function lit(to, W, H, lights) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST); let was = null;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const x = Math.floor(i * W / COLS), y = Math.floor(j * H / ROWS), x2 = Math.floor((i + 1) * W / COLS), y2 = Math.floor((j + 1) * H / ROWS); let n = 0, key = '';
      for (let k = 0; k < lights.length; k++) { const l = lights[k], dx = l.x - Math.max(x, Math.min(l.x, x2)), dy = l.y - Math.max(y, Math.min(l.y, y2)); if (dx * dx + dy * dy >= l.r * l.r) continue; pos[n * 4] = l.x; pos[n * 4 + 1] = l.y; pos[n * 4 + 2] = l.r; pos[n * 4 + 3] = l.z || 26; col.set(l.c, n * 3); n++; key += k + ' '; }
      if (key !== was) { was = key; gl.uniform1f(light.u('count'), n); if (n) { gl.uniform4fv(light.u('L'), pos, 0, n * 4); gl.uniform3fv(light.u('C'), col, 0, n * 3); } }
      gl.scissor(x, H - y2, x2 - x, y2 - y); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.disable(gl.SCISSOR_TEST);
  }
  // How long the card takes with a frame, for F3. The answer comes a few frames later.
  const clock = gl.getExtension('EXT_disjoint_timer_query_webgl2'); let asked = null, waiting = false, spent = null;
  function timed(work) {
    if (!clock) { work(); return; } if (waiting && gl.getQueryParameter(asked, gl.QUERY_RESULT_AVAILABLE)) { if (!gl.getParameter(clock.GPU_DISJOINT_EXT)) spent = gl.getQueryParameter(asked, gl.QUERY_RESULT) / 1e6; waiting = false; }
    if (waiting || !api.watch) { work(); return; } asked ??= gl.createQuery(); gl.beginQuery(clock.TIME_ELAPSED_EXT, asked); work(); gl.endQuery(clock.TIME_ELAPSED_EXT); waiting = true;
  }
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const api = {
    watch: false, get spent() { return spent; }, card: String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)),
    haze(source) { send(haze, source); }, layer(id, { deep, near }) { const [d, n] = [deep, near].map(i => { const t = texture(true, true); send(t, i); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, i === deep ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE); return t; }), size = i => ({ width: i.width, height: i.height }); layers.set(id, { d, n, deep: size(deep), near: size(near) }); while (layers.size > BEHIND) { const [old, q] = layers.entries().next().value; gl.deleteTexture(q.d); gl.deleteTexture(q.n); layers.delete(old); } }, hasLayer(id) { const q = layers.get(id); if (q) { layers.delete(id); layers.set(id, q); } return !!q; },
    render(pictures, W, H, s) { timed(() => frame(pictures, W, H, s)); },
  };
  function frame(pictures, W, H, s) {
      send(input.A, pictures.A); send(input.N, pictures.N); send(input.E, pictures.E); let scene = target('scene', W, H); const w2 = W >> 2, h2 = H >> 2, w3 = W >> 4, h3 = H >> 4, L = layers.get(s.region);
      gl.useProgram(light.p); bind(light, 0, 'A', input.A); bind(light, 1, 'N', input.N); bind(light, 2, 'E', input.E); bind(light, 3, 'near', L.n); bind(light, 4, 'haze', haze); bind(light, 5, 'deep', L.d); const zoom = 2 / s.scale, tall = part => H * zoom + part * Math.max(0, s.tall - H * zoom), high = (i, most) => Math.min(most, i.height * zoom), dh = high(L.deep, tall(.03)), nh = tall(.34), nr = high(L.near, nh); // never larger than they are: a pixel of theirs is, at most, a pixel of the picture
      gl.uniform3f(light.u('deepSize'), dh * L.deep.width / L.deep.height, dh, (tall(.03) - dh) / 2); gl.uniform3f(light.u('nearSize'), nr * L.near.width / L.near.height, nr, nh); gl.uniform1f(light.u('nearFog'), s.look.near); gl.uniform4f(light.u('deepTint'), ...s.look.deep); gl.uniform2f(light.u('res'), W, H); gl.uniform2f(light.u('cam'), s.x, s.y); gl.uniform1f(light.u('t'), s.time); gl.uniform1f(light.u('zoom'), zoom);
      for (const k of ['fog', 'neb1', 'neb2', 'neb3', 'amb', 'keyc']) gl.uniform3fv(light.u(k), s.look[k]);
      lit(scene.fb, W, H, s.lights.slice(0, MAX_LIGHTS)); if (s.acid) scene = liquid(s.acid, scene, W, H); if (s.breath) scene = blaze(s.breath, scene, W, H);
      gl.useProgram(blur.p); const go = (from, extra, to, w, h, dx, dy, first) => { bind(blur, 0, 'src', from); bind(blur, 1, 'src2', extra); gl.uniform2f(blur.u('step1'), dx, dy); gl.uniform1f(blur.u('first'), first); pass(to.fb, w, h); }, a1 = target('a1', w2, h2), a2 = target('a2', w2, h2), b1 = target('b1', w3, h3), b2 = target('b2', w3, h3);
      go(input.E, scene.tex, a1, w2, h2, 1.4 / W, 0, 1); go(a1.tex, a1.tex, a2, w2, h2, 0, 1 / h2, 0); go(a2.tex, a2.tex, b1, w3, h3, .8 / w3, 0, 0); go(b1.tex, b1.tex, b2, w3, h3, 0, .9 / h3, 0);
      gl.useProgram(final.p); bind(final, 0, 'scene', scene.tex); bind(final, 1, 'g1', a2.tex); bind(final, 2, 'g2', b2.tex); gl.uniform2f(final.u('res'), W, H); gl.uniform2f(final.u('outp'), canvas.width, canvas.height); gl.uniform4f(final.u('wave'), ...s.wave); gl.uniform1f(final.u('hurt'), s.hurt); gl.uniform3f(final.u('iris'), ...(s.iris || [0, 0, -1])); gl.uniform1f(final.u('t'), s.time); pass(null, canvas.width, canvas.height);
  }
  return api;
}
