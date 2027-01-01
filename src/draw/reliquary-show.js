// The boss of the crystal desert on the screen, as in the viewer of its author (Relicario.js, Arte.js): the casket with a face on each side, how it turns on itself, its two doors and the living crystal inside. What it does is in rules/lane-reliquary.js, and nothing here changes it.
// The author will give it another look (a ring with the faces round the crystal, and an opening that is more alive): only this file, and its outline in data/glass.js, will have to change. All of it in the pixels of his viewer, from the middle of its upper edge.
//   `body`: the casket; `lights`: what its faces have in the air, over the ground; `remains`: how it falls.
import { RELIQUARY as Q, GLASS as G } from '../data/index.js';
import { eyeOf, coreOf } from '../rules/lane-reliquary.js';
import { canvas } from './pictures.js';
import { free } from './shelf.js';
const S = G.view, W = 806, H = 542, Z = 506, R = 493, TAU = Math.PI * 2, HALF = 253, { sin, cos, min, max, abs, floor, ceil, round, random, atan2, hypot, sqrt, exp, PI } = Math, clamp = v => max(0, min(1, v)), ease = v => clamp(v) ** 2 * (3 - 2 * clamp(v)), mod = (v, m) => (v % m + m) % m;
const EYE = ['#ffe976', '#a189ff'], HUE = ['gold', 'rift'], FIRE = [[2, 1.5, .6], [1.1, .8, 2]];
// The sign of each face, on its temple: the sun and the moon.
function signet(c, x, y, rad, night) {
  c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, rad, 0, TAU); c.strokeStyle = night ? '#57456d' : '#fff0ad'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = night ? 'rgba(33,22,57,.69)' : 'rgba(255,235,121,.15)'; c.fill(); c.fillStyle = night ? '#d4cafa' : '#fff5b4'; c.beginPath();
  if (night) { c.arc(0, 0, .68 * rad, -1.34, 1.34, true); c.quadraticCurveTo(-.64 * rad, 0, .16 * rad, -.66 * rad); } else for (let j = 0; j < 16; j++) { const a = TAU * j / 16, r = rad * (j % 2 ? .28 : .8); c.lineTo(r * cos(a), r * sin(a)); } c.closePath(); c.fill(); c.restore();
}
const side = (P, s) => c => { c.fillStyle = '#322131'; c.fillRect(290, 133, 224, 398); c.drawImage(P.puerta, 289, 158, 228, 382); c.drawImage(P.coraza, 0, 0, W, H); for (const i of [0, 1]) { const dark = i !== s; signet(c, i ? 630 : 176, 231, 20, dark); c.save(); c.strokeStyle = dark ? '#a699d9' : '#fff3b7'; c.lineWidth = 2.1; c.beginPath(); c.moveTo(i ? 761 : 44, 191); c.quadraticCurveTo(i ? 741 : 62, 194, i ? 713 : 92, 175); c.stroke(); c.restore(); } };
const front = (P, s) => c => { c.drawImage(P.frente, 0, 0, Z, H); for (const x of [92, 413]) signet(c, x, 224, 15, !s); };
// His casket as a solid: a ring for each row of pixels, with the relief of the faces, painted with its two drawings. It is the same as his, point by point.
function solid(P) {
  const texture = (w, draw) => { const a = canvas(w, H), c = a.getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; draw(c); const d = c.getImageData(0, 0, w, H).data, bounds = []; for (let y = 0; y < H; y++) { let l = 0, r = w - 1; while (l < w && d[(w * y + l) * 4 + 3] < 120) l++; while (r > 0 && d[(w * y + r) * 4 + 3] < 120) r--; bounds.push([l, r]); } a.width = a.height = 0; return { d, bounds, w }; };
  const profiles = [0, 1].map(s => texture(W, side(P, s))), ends = [0, 1].map(s => texture(Z, front(P, s))), hull = [];
  for (let y = 0; y < H; y++) {
    const p = profiles[0].bounds[y], ring = [], relief = ease((y - 90) / 51) * (1 - ease((y - 317) / 24)), nose = 40 * exp(-((y - 226) ** 2) / 730) + 15 * exp(-((y - 276) ** 2) / 395), length = 188;
    for (const dir of [1, -1]) for (let j = -48; j <= 48; j++) {
      const u = j / 48, az = abs(u), outline = max(length + 10, dir > 0 ? p[1] - W / 2 : W / 2 - p[0]); let high = 340 - 58 * ease((y - 328) / 119) - 59 * ease((y - 444) / 88); if (y < 90) high = 314 + 26 * ease(y / 40);
      const crest = high + (outline - high) * (1 - ease((y - 316) / 65)), form = relief * (nose * (1 - exp(-((az / .112) ** 2))) + 40 * (1 - exp(-((az / .421) ** 2)))), taper = 1 - ease((az - .19) / .45); ring.push([dir * (length + (high - length + taper * (crest - high - form)) * (1 - az ** 3.25)), dir * Z * .5 * u, j + 48, dir]);
    } ring.push(ring[0]); hull.push(ring);
  }
  const M = 2 * R, out = canvas(M, H), ctx = out.getContext('2d'), im = ctx.createImageData(M, H), buf = im.data, depth = new Float32Array(M); let last = '';
  return (theta, s) => {
    const key = theta.toFixed(3) + s; if (last === key) return out; last = key; const p = profiles[s], b = profiles[1 - s], f = ends[s], co = cos(theta), si = sin(theta), light = 2 * si * abs(co); buf.fill(0);
    for (let y = 0; y < H; y++) {
      const ring = hull[y]; depth.fill(-2000); let prev = ring[0], px = R + prev[0] * co - prev[1] * si, pz = prev[0] * si + prev[1] * co;
      for (let j = 1; j < ring.length; j++) {
        const curr = ring[j], x = R + curr[0] * co - curr[1] * si, z = curr[0] * si + curr[1] * co; if (px > x) {
          const inv = 1 / (px - x), dz = z - pz, dx = px - x, end = curr[3] === prev[3] && curr[3] > 0, tex = curr[1] + prev[1] > 0 ? p : b, d = tex.d, sign = tex === p ? 1 : -1, change = end ? sign * co < 0 ? 1 : ease((si - .04) / .38) : 0, a = sign * prev[0], to = sign * curr[0], k = 1 + light * (.52 * max(.15, (dx * .82 - dz * .57) / (sqrt(dx * dx + dz * dz) + .0001)) - .4);
          for (let pos = max(0, ceil(x)); pos < min(M, px); pos++) {
            const t = (px - pos) * inv, dist = pz + dz * t; if (dist < depth[pos]) continue; depth[pos] = dist; const n = (W * y + max(0, min(W - 1, round(W * .5 + a + (to - a) * t)))) * 4, i = (y * M + pos) * 4, v = (y * Z + max(0, min(Z - 1, round(Z * .5 - (prev[1] + (curr[1] - prev[1]) * t))))) * 4, m = k * (1 - change), l = k * change, e = f.d;
            buf[i] = d[n] * m + e[v] * l; buf[i + 1] = d[n + 1] * m + e[v + 1] * l; buf[i + 2] = d[n + 2] * m + e[v + 2] * l; const alpha = d[n + 3] * (1 - change) + e[v + 3] * change; if (y > 32 && y < H - 14 && alpha < 255 && light > .15) { const fade = 1 - alpha / 255; buf[i] += fade * 65; buf[i + 1] += fade * 38; buf[i + 2] += fade * 40; buf[i + 3] = 255; } else buf[i + 3] = alpha;
          }
        } prev = curr; px = x; pz = z;
      }
    } ctx.putImageData(im, 0, 0); return out;
  };
}
export function createReliquaryShow({ A, Nn, E, energy, trace, lamp, puff, X, Y, window: window_, scale }) {
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(128, 128), k = q.getContext('2d'), z = k.createRadialGradient(64, 64, 0, 64, 64, 64); z.addColorStop(0, c); z.addColorStop(.26, c + '77'); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 128, 128); return q; })();
  const shine = (k, x, y, r, c, a = 1, flat = 1) => { if (a < .004 || r < .2) return; k.save(); k.globalCompositeOperation = 'lighter'; k.globalAlpha = min(1, a); k.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); k.restore(); };
  // Its drawings, at the size of this screen, and flat, for the light.
  let rig = null; const flatOf = (i, w, h, c = canvas(w / 2, h / 2)) => { const k = c.getContext('2d'); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, c.width, c.height); k.drawImage(i, 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, c.width, c.height); return c; };
  function ready(P) { const z = S * scale(); if (rig?.P === P && rig.z === z) return rig; const pic = (w, draw) => { const c = canvas(w * z, H * z), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(z, z); draw(k); return { a: c, n: flatOf(c, c.width, c.height) }; }; return rig = { P, z, turn: rig?.P === P ? rig.turn : solid(P), faces: [0, 1].map(s => pic(W, side(P, s))), ends: [0, 1].map(s => pic(Z, front(P, s))), veil: canvas(R, H / 2) }; }
  const both = (q, w, x, y = 0, h = H, sx = 0, sy = 0, sw = w, sh = h) => { const z = rig.z; for (const [k, l] of [[A, 'a'], [Nn, 'n']]) { const u = l === 'n' ? z * q.n.width / q.a.width : z; k.drawImage(q[l], sx * u, sy * u, sw * u, sh * u, x, y, w, h); } };
  // Seen from the front: its two doors slide behind the posts, and the crystal is there.
  function chamber(P, f, t, dead) {
    const q = rig.ends[f.side], gate = Q.gap, lip = Q.lip, travel = f.gate * gate, box = (x, y, w, h, c) => { A.fillStyle = c; A.fillRect(x, y, w, h); Nn.fillStyle = '#8080ff'; Nn.fillRect(x, y, w, h); }; if (!f.gate) { both(q, Z, -HALF); return; }
    box(-gate - 2, lip - 2, 180, 196, '#160f20'); for (const i of [-1, 1]) { const x = i < 0 ? -gate : gate - 14; box(x, lip, 14, 194, '#503136'); A.fillStyle = '#bf7237'; A.fillRect(x + (i < 0 ? 1 : 10), lip, 2, 194); A.fillStyle = '#eca951'; for (let j = 0; j < 6; j++) A.fillRect(x + 3, lip + 11 + j * 30, 8, 2); }
    const y = Q.core[1] + 4 * sin(f.t * 2.8), pulse = .5 + .5 * sin(t * 5); if (!dead) {
      E.save(); E.beginPath(); E.rect(-gate, lip, gate * 2, 260); E.clip(); shine(E, 0, y, 109, '#ff4331', .7); shine(E, 0, y, 53, '#ff9961', .7, 1.98); E.restore(); const h = 156 + 3 * pulse, w = h * P.vivo.width / P.vivo.height; A.drawImage(P.vivo, -w / 2, y - h / 2, w, h); shine(E, 0, y - 3, 18, '#ffd971', .39 + pulse * .52); if (f.lit > 0) shine(E, 0, y, 140, '#fff8b6', f.lit / .16);
    }
    if (travel < gate) { both(q, gate, -gate - travel, lip, 194, HALF - gate, lip); both(q, gate, travel, lip, 194, HALF, lip); } both(q, Z, -HALF, 0, lip); both(q, HALF - gate, -HALF, lip, 194, 0, lip); both(q, HALF - gate, gate, lip, 194, HALF + gate, lip); for (const i of [-1, 1]) { A.fillStyle = '#3b1f26'; A.fillRect(i * travel - 2, lip, 4, 190); A.fillStyle = '#ffdb7c'; A.fillRect(i * travel, lip, 1.5, 190); }
  }
  // All of it, from where the contexts are. While it turns, a new picture every thirtieth of a second.
  function casket(f, t, dead) {
    const P = rig.P, turning = f.mode === 'turn' || f.mode === 'back'; if (!turning && f.mode !== 'face') chamber(P, f, t, dead); else if (!turning) both(rig.faces[f.side], W, -W / 2);
    else { const pic = rig.turn(round(f.yaw * 48) / 48, f.side); A.drawImage(pic, -R, 0); Nn.drawImage(flatOf(pic, R * 2, H, rig.veil), -R, 0, R * 2, H); }
  }
  const pose = (f, y = f.top) => { for (const [k] of LAYERS) { k.save(); k.translate(X(f.x), Y(y)); k.scale(S, S); k.imageSmoothingQuality = 'high'; } }, rest = () => { for (const [k] of LAYERS) k.restore(); };
  return {
    // The stage is left.
    rest() { free([rig?.faces, rig?.ends, rig?.veil]); rig = null; },
    body(g, P, f, time, moving) {
      if (!P.bare || f.x - W * S > g.lane.x + g.view.w) return; ready(P.bare); pose(f); shine(E, 0, 207, 578, '#ef8136', .1); casket(f, time);
      if (f.mode === 'face') for (const i of [-1, 1]) {
        const s = i < 0 ? f.side : 1 - f.side, c = EYE[s]; shine(E, i * 343, 189, 25, c, .6, .3); if (i > 0) continue; const worn = 1 - f.faces[f.side]; shine(E, -342, 189, 50, c, .4 + worn * .54, .144); shine(E, -227, 231, 53, c, .24 + .3 * worn); if (f.glare > 0) shine(E, -358, 220, 141, c, f.glare / .12);
        if (f.fury > 0) { shine(E, -367, 198, 40 + 30 * f.fury, '#ff6441', f.fury); if (moving && random() < f.fury) { const a = random() * TAU, [x, y] = eyeOf(f); puff({ look: 'spark', x: x + cos(a) * 34, y: y + sin(a) * 34, vx: -cos(a) * 120, vy: -sin(a) * 120, life: .24, c }); } }
      }
      const spread = 121 + 48 * abs(cos(f.yaw)); for (const i of [-1, 1]) { shine(E, i * spread, 542, 57, '#ffae43', .34, .42); E.fillStyle = '#ffc86b'; for (let k = 0; k < 8; k++) { const age = mod(time * .7 + .34 * k, 1); E.globalAlpha = (1 - age) * .7; E.fillRect(i * spread + sin(k * 24) * 33, 542 + 105 * age, 2, 3); } E.globalAlpha = 1; } rest();
      lamp(f.x, f.top + 150 * S, 330, [1, .86, .72], .7); if (f.mode === 'face') lamp(...eyeOf(f), 120 + 60 * f.fury, FIRE[f.side], .6 + f.fury * .5); else if (f.gate > .3) lamp(...coreOf(f), 170, [2, .8, .45], f.gate);
    },
    // Its rays, the light that combs the stage, what falls and the hole.
    lights(g, f, time, moving) {
      for (const o of f.rays) { if (!o.path) continue; if (o.hot) { const w = Q.ray.wide * max(.1, o.k) + sin(time * 50) * 1.6; trace.ray(o.path, w, time, moving, 0, HUE[f.side]); trace.ray(o.path, w, time, moving); } else { trace.dots(o.path.slice(0, 2), o.warn, time, 0, o.warn > .62 ? '#ff4a5e' : '#ffb35e'); trace.dots(o.path, o.warn, time); } }
      const b = f.beam; if (b?.path) {
        const far = g.view.w * 2.4, x = X(b.x), y = Y(b.y), u = b.s === 'aim' ? min(1, b.t / Q.light.aim) : 0, half = b.s === 'comb' ? Q.light.half : Q.light.half * (1 - .75 * u), seen = clamp(b.seen / Q.light.found), a = b.s === 'comb' ? .17 + .2 * seen : .3 + .35 * (.5 + .5 * sin(b.t * 40)) * u;
        if (b.s !== 'burn') { E.save(); E.translate(x, y); E.rotate(b.a); E.globalCompositeOperation = 'lighter'; for (const [z, c, k] of [[1, '#ffd76a', 1], [.5, '#ffefb0', .8], [.14, '#ffffff', .9]]) { const q = E.createLinearGradient(0, 0, far, 0); q.addColorStop(0, c); q.addColorStop(1, c + '00'); E.globalAlpha = a * k; E.fillStyle = q; E.beginPath(); E.moveTo(0, -2); E.lineTo(far, -far * Math.tan(half * z)); E.lineTo(far, far * Math.tan(half * z)); E.lineTo(0, 2); E.fill(); } E.restore(); energy.burst('gold', x, y, 20 + 22 * u + random() * 3, time * 2, .9); for (let d = 60; d < 760; d += 140) lamp(b.x + cos(b.a) * d, b.y + sin(b.a) * d, 90 + d * .1, [1.7, 1.4, .8], .3 + .5 * u); }
        else { trace.ray(b.path, Q.light.wide * max(.12, b.k) + sin(time * 46) * 4, time, moving, 0, 'gold'); energy.burst('gold', x, y, 62 * b.k, time * 6, 1); }
        lamp(b.x, b.y - 10, 120 + 90 * u, [2, 1.6, .8], .8);
      }
      for (const o of f.bombs) { const u = o.t / Q.light.fuse, x = X(o.x), y = Y(o.y), fall = clamp((u - .62) / .38); energy.burst('gold', x, y, 8 + 22 * u, time * 5 + o.x, .25 + .5 * u); lamp(o.x, o.y, 50 + 70 * u, [2, 1.3, .6], .4 + .6 * u); if (fall > 0) { const q = y - (1 - fall) * (o.y - g.world.lane.top + 60); energy.comet('orange', x, q, 0, 1, 1.7); energy.comet('gold', x, q, 0, 1, 1); } }
      const h = f.hole; if (h) {
        const x = X(h.x), y = Y(h.y), r = Q.dark.see * h.k; if (r > .5) {
          for (const [k, stops] of [[A, [[0, '#020106'], [.42, '#06020fee'], [.62, '#1a0b3a88'], [1, '#1a0b3a00']]], [E, [[0, '#000000'], [.4, '#000000'], [.5, '#6a45ff66'], [1, '#3a1a9000']]]]) { const z = r * 2, q = k.createRadialGradient(x, y, 0, x, y, z); for (const [v, c] of stops) q.addColorStop(v, c); k.fillStyle = q; k.beginPath(); k.arc(x, y, z, 0, TAU); k.fill(); }
          E.save(); E.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = time * (2.4 - i * .3) + i * 1.9, d = r * (.84 + i * .2); E.globalAlpha = .5 - i * .08; E.strokeStyle = i % 2 ? '#c9a8ff' : '#7d5cff'; E.lineWidth = 2.2 - i * .3; E.beginPath(); E.ellipse(x, y, d, d * .92, 0, a, a + 2.2); E.stroke(); } E.restore();
          if (moving && random() < .8) { const a = random() * TAU, d = r * (2 + random() * 3.4); puff({ look: 'spark', x: h.x + cos(a) * d, y: h.y + sin(a) * d, vx: -cos(a) * d * 2.1 - sin(a) * 50, vy: -sin(a) * d * 2.1 + cos(a) * 50, life: .42, c: random() < .5 ? '#b79bff' : '#6f8dff' }); } lamp(h.x, h.y, 150, [.8, .5, 1.9], .7 * h.k);
        }
      }
    },
    // How it falls: whole, as it was when it died, without its crystal. From its middle.
    remains(f) { if (!rig) return; for (const [k] of LAYERS) { k.save(); k.scale(S, S); k.translate(0, -H / 2); } casket(f, 0, true); rest(); },
  };
}
