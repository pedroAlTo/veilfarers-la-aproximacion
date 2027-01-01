define(['exports', './rules', './data', './lang', './story'], (function (exports, rules, data, lang, story) { 'use strict';

  // Tileable noise, computed once: smooth clouds.
  const N = 256;
  const rnd$2 = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function clouds(size, seed, first = 4, octaves = 5) {
    const out = new Float32Array(size * size); let amp = 1, sum = 0;
    for (let o = 0, cells = first; o < octaves; o++, cells *= 2, amp *= .5) { const r = rnd$2(seed + o * 101), g = Float32Array.from({ length: cells * cells }, r), s = cells / size; sum += amp; for (let y = 0; y < size; y++) { const v = y * s, j = Math.floor(v), fy = v - j, wy = fy * fy * (3 - 2 * fy), a = j % cells * cells, b = (j + 1) % cells * cells; for (let x = 0; x < size; x++) { const u = x * s, i = Math.floor(u), fx = u - i, wx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cells, i0 = i % cells; out[y * size + x] += amp * ((g[a + i0] * (1 - wx) + g[a + i1] * wx) * (1 - wy) + (g[b + i0] * (1 - wx) + g[b + i1] * wx) * wy); } } }
    for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
  }
  const soft = clouds(N, 11, 4, 5), rough = clouds(N, 29, 16, 3);
  const at = (field, x, y) => field[(y & N - 1) * N + (x & N - 1)];

  // Pixel-art rasteriser at twice the resolution of the world. Every object is a stack of flat colour planes with
  // hard edges and an outline for each part. From the shape of each part it also works out the volume, so the
  // lights of the scene can shade it. Each drawing gives three pictures: `a` colour, `n` direction of the
  // surface, and `e` what shines by itself.
  const Z$1 = 2, INK = '#0b0911';
  const RAMPS = {
    r: ['#430d25', '#8f1a3a', '#d42f4b', '#ff7a6b'], s: ['#1a2733', '#3b5262', '#6f8b9b', '#c0d6d8'], d: ['#14121f', '#29263a', '#474360', '#777195'], g: ['#1d3330', '#3d5f55', '#6b9474', '#b0cf9c'],
    b: ['#2c1f28', '#54404a', '#836b6b', '#b9a294'], o: ['#4a1420', '#a5351a', '#ec651f', '#ffb454'], p: ['#25124a', '#51299a', '#8752dd', '#c79bff'], a: ['#4d2c0c', '#98651a', '#dea42f', '#ffe588'],
    n: ['#4f3540', '#96706c', '#d4b08e', '#fae9ca'], t: ['#092c3a', '#125e68', '#25a095', '#86edc9'], u: ['#141c4a', '#263c8a', '#406bd6', '#86b0ff'], v: ['#3f1140', '#86226f', '#d042a0', '#ff98d2'],
  };
  const FLAT = { w: '#ffffff', y: '#fff3a6', c: '#5fdcff', k: INK, m: '#ff6fa8', e: '#ff4433', l: '#86ff7d', f: '#ffb13d' }, GLOW$2 = new Set('ycmelf');
  const ALIVE = new Set('pto'), rgb$4 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), PAL = {}; for (const [k, v] of Object.entries(FLAT)) PAL[k] = rgb$4(v); for (const [k, v] of Object.entries(RAMPS)) v.forEach((c, i) => { PAL[k + i] = rgb$4(c); });

  function sheet$2(W, H) { return { W, H, a: new Uint8ClampedArray(W * H * 4), n: new Uint8ClampedArray(W * H * 4), e: new Uint8ClampedArray(W * H * 4) }; }
  const canvasOf = (data, W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(new ImageData(data, W, H), 0, 0); return c; };
  // For the pieces of the map: a picture with nothing in it is not made.
  const drawn = (s, any = d => { for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }) => ({ a: any(s.a) ? canvasOf(s.a, s.W, s.H) : null, n: any(s.n) ? canvasOf(s.n, s.W, s.H) : null, e: any(s.e) ? canvasOf(s.e, s.W, s.H) : null, w: s.W / Z$1, h: s.H / Z$1 });
  const toCanvases = s => ({ a: canvasOf(s.a, s.W, s.H), n: canvasOf(s.n, s.W, s.H), e: canvasOf(s.e, s.W, s.H), w: s.W / Z$1, h: s.H / Z$1 });

  // See the README for the drawing language. `parts` is a list of parts; a part is a list of strings:
  //   'r2 x,y x,y x,y' polygon, 'r2- …' line, 'r2* …' pixels, 'r2# x,y,w,h' rectangle, 'r2o x,y,rx,ry' ellipse
  // Options in the first element: { flip: h } mirrors top to bottom, { sy, cy } squeezes, { dx, dy } moves, { bare } without outline.
  function draw(w, h, parts, { sx = 1, rocky = false } = {}) {
    const W = Math.round(w * Z$1), H = Math.round(h * Z$1), out = sheet$2(W, H);
    for (const [partNo, part] of parts.entries()) {
      let o = {}, list = part; if (typeof part[0] === 'object') { o = part[0]; list = part.slice(1); } const layer = new Array(W * H); let x0 = W, x1 = 0, y0 = H, y1 = 0;
      const place = (x, y) => { if (o.flip) y = o.flip - y; if (o.sy) y = (y - o.cy) * o.sy + o.cy; return [((x + (o.dx || 0) - w / 2) * sx + w / 2) * Z$1, (y + (o.dy || 0)) * Z$1]; };
      const tone = k => o.flip && RAMPS[k[0]] && +k[1] > 0 ? k[0] + (k[1] - 1) : k, put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) { layer[y * W + x] = c; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } };
      const fill = (poly, c) => { let top = H, low = 0; for (const [, y] of poly) { top = Math.min(top, y); low = Math.max(low, y); } for (let y = Math.max(0, Math.floor(top)); y < Math.min(H, low); y++) { const cuts = []; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, ay] = poly[i], [bx, by] = poly[j], v = y + .5; if (ay > v !== by > v) cuts.push(ax + (v - ay) / (by - ay) * (bx - ax)); } cuts.sort((a, b) => a - b); for (let i = 0; i < cuts.length; i += 2) for (let x = Math.max(0, Math.ceil(cuts[i] - .5)); x < Math.min(W, cuts[i + 1] - .5); x++) put(x, y, c); } };
      for (const s of list) {
        const [head, ...rest] = s.trim().split(/\s+/), kind = /[-*#o]$/.test(head) && head.length > 1 ? head.at(-1) : '', c = tone(kind ? head.slice(0, -1) : head), pts = rest.map(q => q.split(',').map(Number));
        if (kind === '#') for (const [x, y, rw, rh] of pts) fill([[x, y], [x + rw, y], [x + rw, y + rh], [x, y + rh]].map(q => place(...q)), c);
        else if (kind === 'o') for (const [x, y, rx, ry] of pts) fill(Array.from({ length: 40 }, (_, i) => place(x + Math.cos(i / 40 * 6.2832) * rx, y + Math.sin(i / 40 * 6.2832) * ry)), c);
        else if (kind === '*') for (const [x, y] of pts) fill([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(q => place(...q)), c);
        else if (kind === '-') for (let i = 1; i < pts.length; i++) { const [ax, ay] = place(pts[i - 1][0] + .5, pts[i - 1][1] + .5), [bx, by] = place(pts[i][0] + .5, pts[i][1] + .5), n = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay))) || 1, thick = c === 'k' ? 1 : 2; for (let j = 0; j <= n; j++) for (let q = 0; q < thick * thick; q++) put(Math.floor(ax + (bx - ax) * j / n) + q % thick, Math.floor(ay + (by - ay) * j / n) + (q >> 1), c); }
        else fill(pts.map(q => place(...q)), c);
      }
      if (x1 < x0) continue; x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W - 1, x1 + 1); y1 = Math.min(H - 1, y1 + 1);
      // How far inside the part each pixel is; from that, a rounded height and its slope.
      const bw = x1 - x0 + 3, bh = y1 - y0 + 3, dist = new Float32Array(bw * bh); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (layer[y * W + x]) dist[(y - y0 + 1) * bw + x - x0 + 1] = 99;
      for (let y = 1; y < bh - 1; y++) for (let x = 1; x < bw - 1; x++) { const i = y * bw + x; if (dist[i]) dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - bw] + 1, dist[i - bw - 1] + 1.4, dist[i - bw + 1] + 1.4); } let deep = 1; for (let y = bh - 2; y > 0; y--) for (let x = bw - 2; x > 0; x--) { const i = y * bw + x; if (dist[i]) { dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + bw] + 1, dist[i + bw + 1] + 1.4, dist[i + bw - 1] + 1.4); deep = Math.max(deep, dist[i]); } }
      const B = Math.min(deep, 22), high = i => { const u = 1 - Math.min(1, dist[i] / B); return Math.sqrt(1 - u * u) * B * .8; };
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const i = y * W + x, j = (y - y0 + 1) * bw + x - x0 + 1, p = i * 4, key = layer[i];
        if (!key) { if (o.bare) continue; const near = (x && layer[i - 1]) || (x < W - 1 && layer[i + 1]) || layer[i - W] || layer[i + W]; if (near) { const c = PAL[RAMPS[near[0]] ? near[0] + 0 : 'k']; for (let q = 0; q < 3; q++) out.a[p + q] = c[q] * .28 + 4; out.a[p + 3] = 255; out.n.set([128, 128, 255, 255], p); out.e.set([0, 0, 0, 255], p); } continue; }
        let c = PAL[key], k = 1; const ramp = RAMPS[key[0]], shine = GLOW$2.has(key[0]) && key.length === 1; let nx = high(j - 1) - high(j + 1), ny = high(j - bw) - high(j + bw);
        if (ramp) {
          const up = layer[i - W], down = layer[i + W]; if (!up) k = 1.28; else if (!down) k = .74; else if (up[0] === key[0] && up[1] < key[1]) k = 1.14;
          if (rocky) { const a = at(rough, x * 5, y * 5), b = at(rough, x * 5 + 5, y * 5), d = at(rough, x * 5, y * 5 + 5); k *= .86 + at(soft, x * 4, y * 4) * .3; nx += (a - b) * 4; ny += (a - d) * 4; }
          else if (ALIVE.has(key[0])) { const s = at(soft, x * 3 + partNo * 40, y * 3); if (s > .6) k *= 1.12; if (s < .38) k *= .9; }
          else if (dist[j] > 2.5 && B > 6) { const u = x - (partNo * 7 % 11), row = Math.floor((y - y0) / 13), v = (y - y0) % 13, q = (u + row * 9) % 23, plate = at(rough, Math.floor((u + row * 9) / 23) * 37, row * 53 + partNo * 9); if (q === 0 || v === 0) k *= .87; else if (q === 1 || v === 1) k *= 1.07; if (q === 3 && v === 3) k *= 1.25; k *= .94 + plate * .14; if (plate > .58 && q > 8 && q < 17 && v > 5 && v < 9) k *= v === 5 ? .7 : .86; }
        }
        for (let q = 0; q < 3; q++) out.a[p + q] = c[q] * k; out.a[p + 3] = 255; const l = Math.hypot(nx, ny, 1.7); out.n[p] = 128 + nx / l * -127; out.n[p + 1] = 128 + ny / l * -127; out.n[p + 2] = ramp && !ALIVE.has(key[0]) && !rocky ? 255 : 90; out.n[p + 3] = 255; if (shine) for (let q = 0; q < 3; q++) out.e[p + q] = c[q] * .92; else out.e.fill(0, p, p + 3); out.e[p + 3] = 255;
      }
    }
    return toCanvases(out);
  }
  function mirror(s) { const flip = (c, fix) => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const x = k.getContext('2d'); x.translate(k.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); if (fix) { const d = x.getImageData(0, 0, k.width, k.height); for (let i = 0; i < d.data.length; i += 4) d.data[i] = 256 - d.data[i]; x.putImageData(d, 0, 0); } return k; }; return { a: flip(s.a), n: flip(s.n, true), e: flip(s.e), w: s.w, h: s.h }; }
  function white(s) { const k = document.createElement('canvas'); k.width = s.a.width; k.height = s.a.height; const x = k.getContext('2d'); x.drawImage(s.a, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, k.width, k.height); return { ...s, a: k, e: k }; }

  // What was drawn again for every image and is always the same, painted once and then only laid: enemy shots, sharp shapes and
  // the numbers of the damage. And strokes of one colour, all in one go. With a full screen, this is most of the time of a frame.
  const TAU$7 = Math.PI * 2, canvas$2 = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  // Lays a picture turned (c, s) round (x, y) and leaves the canvas as it was, without saving it all.
  function turned$1(k, x, y, c, s, f) { if (Math.abs(c * c + s * s - 1) > 1e-9) { k.save(); k.transform(c, s, -s, c, x, y); f(k); k.restore(); return; } k.transform(c, s, -s, c, x, y); f(k); k.transform(c, -s, s, c, -c * x - s * y, s * x - c * y); }

  // ── Enemy shots ────────────────────────────────────────────────────────────────────────────
  // As the author wants them: a white core, a dark red body and a bright ring round it, and behind only its own light, that
  // thins out softly. Never the ragged yellow tail they used to have. `orb`: those that wait or float leave no light behind.
  const PLASMA = { ember: { deep: '#a80a08', ring: '#ff7a3a', hot: '#fff8e4', halo: '255,58,16' }, veil: { deep: '#7a0a8c', ring: '#ff7cf4', hot: '#ffffff', halo: '222,48,255' } };
  const D = 22, FRAMES$2 = 10, FRONT$1 = 1.9, BACK = 4.6; // pixels for a radius; how far the light goes, in radii
  function plasma(look, orb, frame) {
    const T = PLASMA[look], u = frame / FRAMES$2, beat = Math.sin(u * TAU$7), back = orb ? FRONT$1 : BACK, [a, p] = canvas$2((back + FRONT$1) * D, FRONT$1 * 2 * D), [e, k] = canvas$2((back + FRONT$1) * D, FRONT$1 * 2 * D); for (const q of [p, k]) { q.scale(D, D); q.translate(back, FRONT$1); }
    const disc = (q, r, c) => { q.fillStyle = c; q.beginPath(); q.arc(0, 0, r, 0, TAU$7); q.fill(); }, haze = (x, r, al) => { const g = k.createRadialGradient(x, 0, 0, x, 0, r); g.addColorStop(0, `rgba(${T.halo},${al})`); g.addColorStop(.5, `rgba(${T.halo},${al * .55})`); g.addColorStop(1, `rgba(${T.halo},0)`); k.fillStyle = g; k.beginPath(); k.arc(x, 0, r, 0, TAU$7); k.fill(); };
    if (!orb) for (let i = 26; i > 0; i--) { const d = i / 26; haze(-d * 3.5, 1.32 - d * .72, .3 * (1 - d) ** 1.25 * (1 + .12 * Math.sin((u - d) * TAU$7))); }
    haze(0, 1.75 + beat * .08, .95); disc(p, 1.05, INK);
    disc(k, 1, T.ring); disc(k, .78, T.deep); const g = k.createRadialGradient(0, 0, 0, 0, 0, .62); g.addColorStop(0, T.hot); g.addColorStop(.66, T.hot); g.addColorStop(1, `rgba(${T.halo},0)`); disc(k, .62 + beat * .03, g); return { a, e };
  }
  function createPlasma(A, E) {
    const all = {}; for (const look of Object.keys(PLASMA)) for (const orb of [0, 1]) all[look + orb] = Array.from({ length: FRAMES$2 }, (_, i) => plasma(look, orb, i));
    return (look, orb, x, y, r, a, time) => { const list = all[(PLASMA[look] ? look : 'ember') + (orb ? 1 : 0)], f = list[(Math.floor(time * 18) % FRAMES$2 + FRAMES$2) % FRAMES$2], b = (orb ? FRONT$1 : BACK) * r, h = FRONT$1 * r, c = Math.cos(a), s = Math.sin(a); turned$1(A, x, y, c, s, k => k.drawImage(f.a, -b, -h, b + h, h * 2)); turned$1(E, x, y, c, s, k => k.drawImage(f.e, -b, -h, b + h, h * 2)); };
  }

  // ── Sharp shapes ───────────────────────────────────────────────────────────────────────────
  // `trace(k, pts, z)`: only for shapes and sizes that are repeated; those that change are drawn as ever.
  function createShapes(A, E, fixed) {
    const DENSE = 3.5, made = new Map(), names = new Map(fixed.map((p, i) => [p, i]));
    return (x, y, a, pts, fill, edge, shine, z) => {
      const n = names.get(pts); if (n == null) return false; const key = `${n}|${fill}|${edge}|${shine}|${z}`; let s = made.get(key);
      if (!s) { let w = 0, h = 0; for (let i = 0; i < pts.length; i += 2) { w = Math.max(w, Math.abs(pts[i])); h = Math.max(h, Math.abs(pts[i + 1])); } w = w * z + 2; h = h * z + 2; const [pa, p] = canvas$2(w * 2 * DENSE, h * 2 * DENSE), [pe, q] = canvas$2(w * 2 * DENSE, h * 2 * DENSE); for (const [k, f, l] of [[p, fill, edge], [q, shine, '#000000']]) { k.scale(DENSE, DENSE); k.translate(w, h); k.beginPath(); for (let i = 0; i < pts.length; i += 2) k.lineTo(pts[i] * z, pts[i + 1] * z); k.closePath(); k.lineWidth = 1.6; k.lineJoin = 'round'; k.strokeStyle = l; k.stroke(); k.fillStyle = f; k.fill(); } made.set(key, s = { pa, pe, w, h }); }
      const c = Math.cos(a), i = Math.sin(a); turned$1(A, x, y, c, i, k => k.drawImage(s.pa, -s.w, -s.h, s.w * 2, s.h * 2)); turned$1(E, x, y, c, i, k => k.drawImage(s.pe, -s.w, -s.h, s.w * 2, s.h * 2)); return true;
    };
  }

  // ── Numbers ────────────────────────────────────────────────────────────────────────────────
  // `z`: height of the letter in the units of the canvas; `base`: the size, in pixels, at which it is painted.
  function createNumbers(A, E) {
    const FONT = '800 %px "Smooch Sans",sans-serif', made = new Map(); let ready = false;
    return (text, x, y, z, base, col) => {
      const px = Math.max(8, Math.round(base)), key = `${text}|${px}|${col}`; if (!ready && document.fonts?.check(FONT.replace('%', 20))) { ready = true; made.clear(); }
      let s = made.get(key); if (!s) { if (made.size > 260) made.clear(); const edge = px * .22, [m, q] = canvas$2(8, 8); q.font = FONT.replace('%', px); const w = q.measureText(text).width + edge * 3, h = px * 1.3 + edge * 2; s = { w: w / px, h: h / px }; for (const n of ['a', 'e']) { const [c, k] = n === 'a' ? [m, q] : canvas$2(8, 8); c.width = Math.ceil(w); c.height = Math.ceil(h); k.font = FONT.replace('%', px); k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = edge; k.strokeStyle = n === 'a' ? INK : '#000'; k.strokeText(text, w / 2, h / 2); k.fillStyle = col; k.fillText(text, w / 2, h / 2); s[n] = c; } made.set(key, s); }
      const w = s.w * z, h = s.h * z; A.drawImage(s.a, x - w / 2, y - h / 2, w, h); E.drawImage(s.e, x - w / 2, y - h / 2, w, h);
    };
  }

  // ── Strokes ────────────────────────────────────────────────────────────────────────────────
  // Lines of the same colour and width, together. `flush` draws them.
  function createStrokes(k) {
    const all = new Map(); return { add(x0, y0, x1, y1, col, w) { const key = col + w; let q = all.get(key); if (!q) all.set(key, q = { col, w, at: [] }); q.at.push(x0, y0, x1, y1); }, flush() { for (const q of all.values()) { const p = q.at; if (!p.length) continue; k.strokeStyle = q.col; k.lineWidth = q.w; k.beginPath(); for (let i = 0; i < p.length; i += 4) { k.moveTo(p[i], p[i + 1]); k.lineTo(p[i + 2], p[i + 3]); } k.stroke(); p.length = 0; } if (all.size > 60) all.clear(); } };
  }

  // Everything made of light, painted once at the start: comets (shots), bursts, the rift beam and engine fire.
  const canvas$1 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, rnd$1 = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const TONES$2 = { cyan: ['#1b4fd8', '#39c8ff', '#d8fbff'], violet: ['#5a1fb8', '#c65cff', '#ffe6ff'], orange: ['#b8360c', '#ff9a2e', '#fff2c4'], gold: ['#a8620f', '#ffcf4a', '#fffbe0'], rose: ['#8a1470', '#ff5fd0', '#fff0fb'], green: ['#0c7a3a', '#4dff9a', '#eafff0'], red: ['#8a1010', '#ff4030', '#ffe9dc'] };
  const SCALE = 3; // pixels for each world unit
  function comet(tone, seed) {
    const [dark, mid, hot] = TONES$2[tone], [c, k] = canvas$1(132, 42), r = rnd$1(seed), x = 112, y = 21; k.globalCompositeOperation = 'lighter'; k.lineCap = 'round';
    const tail = (l, h, c0, c1) => { const g = k.createLinearGradient(x - l, 0, x, 0); g.addColorStop(0, c0 + '00'); g.addColorStop(1, c1); k.fillStyle = g; k.beginPath(); k.moveTo(x - l, y); k.quadraticCurveTo(x - l * .4, y - h * .55, x, y - h); k.arc(x, y, h, -1.57, 1.57); k.quadraticCurveTo(x - l * .4, y + h * .55, x - l, y); k.fill(); };
    k.shadowColor = mid; k.shadowBlur = 12; tail(104, 9, dark, dark); tail(80, 6.5, mid, mid); k.shadowBlur = 4; tail(44, 4, hot, '#ffffff');
    for (let i = 0; i < 9; i++) { const v = y + (r() - .5) * 22, a = x - 20 - r() * 70, l = 8 + r() * 24; k.strokeStyle = i % 3 ? mid : hot; k.globalAlpha = .75; k.lineWidth = 1 + r() * 1.4; k.beginPath(); k.moveTo(a, y + (v - y) * .8); k.lineTo(a + l, y + (v - y) * .55); k.stroke(); } return c;
  }
  function burst(tone, seed, rays = 12) {
    const [dark, mid, hot] = TONES$2[tone], [c, k] = canvas$1(192, 192), r = rnd$1(seed); k.translate(96, 96); k.globalCompositeOperation = 'lighter'; const g = k.createRadialGradient(0, 0, 0, 0, 0, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(.22, hot); g.addColorStop(.5, mid + '99'); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, 60, 0, 6.3); k.fill();
    for (let i = 0; i < rays; i++) { const a = i / rays * 6.283 + r() * .4, l = 40 + r() * 54, w = 2 + r() * 5; k.save(); k.rotate(a); const q = k.createLinearGradient(0, 0, l, 0); q.addColorStop(0, '#ffffff'); q.addColorStop(.45, mid); q.addColorStop(1, dark + '00'); k.fillStyle = q; k.beginPath(); k.moveTo(6, -w); k.lineTo(l, 0); k.lineTo(6, w); k.fill(); k.restore(); } return c;
  }
  // A strip that repeats sideways: violet edge, blue body, white core, and lightning that runs over it.
  function beam([dark, mid], seed) {
    const W = 384, H = 96, [c, k] = canvas$1(W, H), r = rnd$1(seed), wob = (x, n) => Math.sin(x / W * 6.283 * n + seed) * .5 + Math.sin(x / W * 6.283 * (n * 2 + 1) + seed * 2) * .3; k.globalCompositeOperation = 'lighter';
    for (let x = 0; x < W; x += 2) { const e = 40 + wob(x, 3) * 9, b = 26 + wob(x, 5) * 5, w = 6 + wob(x, 7) * 3, g = k.createLinearGradient(0, 48 - e, 0, 48 + e); g.addColorStop(0, dark + '00'); g.addColorStop(.22, dark); g.addColorStop(.5 - b / e * .3, mid); g.addColorStop(.5 - w / e * .5, '#ffffff'); g.addColorStop(.5 + w / e * .5, '#ffffff'); g.addColorStop(.5 + b / e * .3, mid); g.addColorStop(.78, dark); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.fillRect(x, 48 - e, 2, e * 2); }
    k.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const x0 = r() * W, side = i % 2 ? 1 : -1, pts = Array.from({ length: 22 }, (_, j) => [j * 8 + r() * 5, 48 + side * (6 + 30 * Math.sin(j / 21 * 3.14)) + (r() - .5) * 19]); for (const [w, col] of [[3.4, mid], [1.1, '#ffffff']]) for (const off of [0, -W]) { k.strokeStyle = col; k.lineWidth = w; k.beginPath(); pts.forEach(([x, y]) => k.lineTo(x0 + x + off, y)); k.stroke(); } } return c;
  }
  // Engine fire: several tongues of different length, white at the nozzle.
  function fire(tone, seed) {
    const [dark, mid, hot] = TONES$2[tone], [c, k] = canvas$1(120, 48), r = rnd$1(seed); k.globalCompositeOperation = 'lighter'; for (const [n, l, h, col, end] of [[6, 108, 11, dark, dark], [6, 80, 8, mid, dark], [4, 48, 5, hot, mid]]) for (let i = 0; i < n; i++) { const y = 24 + (i / (n - 1) - .5) * h * 1.5, q = l * (.55 + r() * .45) * (1 - Math.abs(i / (n - 1) - .5) * .7), g = k.createLinearGradient(120, 0, 120 - q, 0); g.addColorStop(0, col); g.addColorStop(1, end + '00'); k.fillStyle = g; k.globalAlpha = .7; k.beginPath(); k.moveTo(120, y - h * .5); k.quadraticCurveTo(120 - q * .4, y - h * .6, 120 - q, y + (24 - y) * .7 + (r() - .5) * 5); k.quadraticCurveTo(120 - q * .4, y + h * .6, 120, y + h * .5); k.fill(); } return c;
  }
  function createEnergy(E) {
    const make = f => Object.fromEntries(Object.keys(TONES$2).map(t => [t, [1, 2, 3].map(i => f(t, i * 977 + 13))])), comets = make(comet), bursts = make(burst), fires = make(fire), beams = { rift: [beam(['#5a24d0', '#3fb4ff'], 3), beam(['#5a24d0', '#3fb4ff'], 8)], gold: [beam(['#a8420c', '#ffb23c'], 4), beam(['#a8420c', '#ffb23c'], 9)], rose: [beam(['#5a16a0', '#ff5fd8'], 5), beam(['#5a16a0', '#ff5fd8'], 6)], red: [beam(['#8a0c1c', '#ff4a3c'], 7), beam(['#8a0c1c', '#ff4a3c'], 10)], acid: [beam(['#2f7a0c', '#c6ff3c'], 11), beam(['#2f7a0c', '#c6ff3c'], 12)], green: [beam(['#0c7a4a', '#4dffa8'], 13), beam(['#0c7a4a', '#4dffa8'], 14)] }, any = l => l[Math.random() * l.length | 0];
    const at = (x, y, c, s, f) => turned$1(E, x, y, c, s, f);
    return {
      comet(tone, x, y, c, s, z = 1) { const l = 132 / SCALE * z, h = 42 / SCALE * z; at(x, y, c, s, () => E.drawImage(any(comets[tone]), -l * .85, -h / 2, l, h)); },
      burst(tone, x, y, r, a = 0, alpha = 1) { E.globalAlpha = alpha; at(x, y, Math.cos(a), Math.sin(a), () => E.drawImage(any(bursts[tone]), -r, -r, r * 2, r * 2)); E.globalAlpha = 1; },
      fire(tone, x, y, dir, l, h) { at(x, y, dir, 0, () => { E.drawImage(any(fires[tone]), -l, -h, l, h * 2); }); },
      // The same beam, standing up.
      column(kind, x, y0, y1, h, time) { E.save(); E.translate(x, y0); E.rotate(1.5708); this.beam(kind, 0, 0, 1, y1 - y0, h, time); E.restore(); },
      // A beam as thin as nothing is not drawn: its picture is laid again and again along it, and with no length it would never reach the end.
      beam(kind, x, y, dir, len, h, time) { if (!(h > .4) || !(len > 0)) return; const t = beams[kind], z = h / 40, w = 384 * z, off = (time * 420) % w; E.save(); E.beginPath(); E.rect(dir > 0 ? x : x - len, y - h * 1.3, len, h * 2.6); E.clip(); E.translate(x, y); E.scale(dir, 1); for (let i = off - w; i < len; i += w) E.drawImage(t[Math.floor(time * 20) & 1], i, -48 * z, w + .3, 96 * z); E.restore(); },
    };
  }

  // Gives the colours of a region to what comes from another one: the same drawing, light for light, in other tones.
  const rgb$3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), luma = c => c[0] * .3 + c[1] * .59 + c[2] * .11, step$2 = (a, b, v) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
  // 256 steps from black to the tone and from there to white: each light has its colour.
  const ramp$3 = t => { const l = luma(t), out = new Float32Array(768); for (let i = 0; i < 256; i++) for (let q = 0; q < 3; q++) out[i * 3 + q] = i <= l ? t[q] * i / l : t[q] + (255 - t[q]) * (i - l) / (255 - l); return out; };
  function paint$1(from, body, light, k, shine) {
    const c = document.createElement('canvas'); c.width = from.width; c.height = from.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(from, 0, 0); const img = x.getImageData(0, 0, c.width, c.height), d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2], top = Math.max(r, g, b); if (!top) continue; const l = Math.round(r * .3 + g * .59 + b * .11) * 3, hot = shine ? 1 : step$2(.3, .62, (top - Math.min(r, g, b)) / top) * step$2(.4, .72, top / 255);
      for (let q = 0; q < 3; q++) { const t = body[l + q] + (light[l + q] - body[l + q]) * hot; d[i + q] += (t - d[i + q]) * k; }
    }
    x.putImageData(img, 0, 0); return c;
  }
  const flip$1 = c => { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.translate(o.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; };
  function dyer({ body, light, dye }) {
    const a = ramp$3(rgb$3(body)), b = ramp$3(rgb$3(light)), one = f => ({ ...f, a: paint$1(f.a, a, b, dye), e: paint$1(f.e, a, b, dye, true) });
    return { frames: list => list.map(one), pack(p) { const left = p.left.map(one), right = left.length === p.right.length ? p.right.map((f, i) => ({ ...f, a: flip$1(left[i].a), e: flip$1(left[i].e) })) : left.map(mirror); return Object.assign({}, p, { left, right }); } };
  }
  // The light and the colour of a piece of wall, over its pixels: what brightness() and saturate() do, without making more pictures.
  function tune(d, light, colour) {
    if (light === 1 && colour === 1) return; const k = colour, R = .213 * (1 - k), G = .715 * (1 - k), B = .072 * (1 - k);
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = Math.min(255, d[i] * light), g = Math.min(255, d[i + 1] * light), b = Math.min(255, d[i + 2] * light), l = R * r + G * g + B * b; d[i] = l + k * r; d[i + 1] = l + k * g; d[i + 2] = l + k * b; }
  }

  // What breaks the monotony of the big masses of ground: ornaments set into the wall (roots, fossils, pipes, geodes) and,
  // in three places, a whole surface instead of a small tile. By the author of the game (art/terreno, packed by
  // scripts/walls.py). They are part of the picture of the ground: they never collide, and all is chosen by world position.
  const CELL$3 = 160, ACROSS = 8, SHEET = CELL$3 * ACROSS;
  // Which ornaments go with each material (by its `art`), and which of them give off light.
  const MOTIFS = { '02': [4, 5, 30], '03': [8, 9], '04': [6, 7], '06': [20, 21], '07': [0, 1, 2, 3, 31], '09': [12, 13], '10': [24, 25, 26], '11': [14, 15], '12': [27, 28, 29] };
  const LIT = new Set([4, 6, 7, 20, 21, 24, 25, 26]), SKULL = 31, SHIFT = { '01': [300, 446], '05': [307, 616], '08': [276, 382] };
  let pixels = null; const SURFACES = {};

  const read$1 = i => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const k = c.getContext('2d'); k.drawImage(i, 0, 0); return { a: k.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }; };
  async function loadWalls(load) {
    const [sheet, ...whole] = await Promise.all(['walls', ...Object.keys(SHIFT).map(id => 'wall-' + id)].map(n => load('sheets/' + n)));
    setWalls(read$1(sheet).a, Object.fromEntries(Object.keys(SHIFT).map((id, i) => [id, read$1(whole[i])])));
  }
  function setWalls(a, whole) { pixels = a; for (const [id, t] of Object.entries(whole)) SURFACES[id] = { ...t, e: cyan(id, t.a), shift: SHIFT[id] }; }
  // The light of the conduits and of the ice comes from their cyan pixels. Marble has none.
  function cyan(id, a) {
    const e = new Uint8ClampedArray(a.length); if (id !== '08') for (let i = 0; i < a.length; i += 4) { const r = a[i], g = a[i + 1], b = a[i + 2]; if (g < 153 || b < 170 || g - r < 78 || b - g > 45) continue; const k = Math.min(1, (g - 153) / 70, (g - r - 78) / 90) * (id === '01' ? .72 : .46); e[i] = r * k; e[i + 1] = g * k; e[i + 2] = b * k; e[i + 3] = 255; }
    return e;
  }
  const key = (x, y, seed) => { let n = Math.imul(x, 0x9e3779b1) ^ Math.imul(y, 0x85ebca77) ^ seed; n = Math.imul(n ^ n >>> 16, 0x7feb352d); n = Math.imul(n ^ n >>> 15, 0x846ca68b); return (n ^ n >>> 16) >>> 0; };
  // A slow drift over the world: moves where the material is read and changes its tone, so its repetition does not show.
  // Four numbers per tile (start, slope across, slope down, twist), continuous from one tile to the next.
  function slow(x, y, seed) { const i = x >> 2, j = y >> 2, u = (x & 3) / 4, v = (y & 3) / 4, n = (a, b) => (key(a, b, seed) & 65535) / 32768 - 1; return ((1 - u) * n(i, j) + u * n(i + 1, j)) * (1 - v) + ((1 - u) * n(i, j + 1) + u * n(i + 1, j + 1)) * v; }
  function drift(x, y, T, straight) {
    const field = (seed, k) => { const a = slow(x, y, seed) * k, b = slow(x + 1, y, seed) * k, c = slow(x, y + 1, seed) * k, d = slow(x + 1, y + 1, seed) * k; return [a, (b - a) / T, (c - a) / T, (d - c - b + a) / (T * T)]; };
    return [field(493, straight ? 0 : 34), field(555, straight ? 0 : 26), field(701, straight ? .14 : .29)];
  }
  // Sets the ornaments into a painted piece of map. One place every six tiles, moved a little; only where all it touches,
  // and a margin around, is whole ground of one material. `out`: { W, H, a, e }, `height`: the relief for the lights.
  function ornaments(w, tx, ty, out, height, materials, T, solid) {
    if (!pixels) return; const { W, H, a, e } = out, left = tx * T, top = ty * T, step = T * 6, pad = T * .41, cell = u => Math.floor(u / T);
    for (let row = Math.floor(top / step) - 1; row <= Math.floor((top + H) / step) + 1; row++) for (let col = Math.floor(left / step) - 2; col <= Math.floor((left + W) / step) + 1; col++) {
      const n = key(col, row, 3173); if (n % 11 === 0) continue; const x = Math.round((col + .5 + (row & 1) * .5) * step + ((n & 255) / 255 - .5) * 2.4 * T), y = Math.round((row + .5) * step + ((n >>> 8 & 255) / 255 - .5) * 2.4 * T);
      if (x + 3 * T <= left || y + 3 * T <= top || x - 3 * T >= left + W || y - 3 * T >= top + H || x < 0 || y < 0 || w.code(cell(x), cell(y)) !== solid) continue;
      const m = w.mat(cell(x), cell(y)), bank = MOTIFS[materials[m]?.art]; if (!bank) continue; const s = key(col, row, 791 + m);
      let id = bank[(col + row * (bank.length > 2 ? 2 : 1) + 65520) % bank.length]; if (id === SKULL && n % 3) id = 1;
      const fits = size => { for (let j = cell(y - size / 2 - pad); j <= cell(y + size / 2 + pad); j++) for (let i = cell(x - size / 2 - pad); i <= cell(x + size / 2 + pad); i++) if (i < 0 || j < 0 || w.code(i, j) !== solid || w.mat(i, j) !== m) return false; return true; };
      // Never larger than its drawing.
      const size = [3.15 + (s >>> 8 & 255) / 255 * 1.85, 2.35].map(k => Math.min(CELL$3, Math.round(T * k))).find(fits); if (!size) continue;
      const flip = !!(n & 65536), u0 = id % ACROSS * CELL$3, v0 = Math.floor(id / ACROSS) * CELL$3, x0 = x - (size >> 1) - left, y0 = y - (size >> 1) - top, strength = (.9 + (s >>> 16 & 255) * .00038) * (size < T * 3 ? .85 : 1), scale = (CELL$3 - 1) / size, lit = LIT.has(id);
      // Written long on purpose: it runs for every pixel while the ship flies, so it makes no functions nor lists.
      const under = SHEET * 4, end = Math.min(size, W - x0), low = Math.min(size, H - y0);
      for (let j = Math.max(0, -y0); j < low; j++) {
        const v = (j + .5) * scale, vy = v | 0, fy = v - vy, line = (v0 + vy) * SHEET + u0, border = Math.min(vy, CELL$3 - 1 - vy);
        for (let i = Math.max(0, -x0); i < end; i++) {
          const u = ((flip ? size - 1 - i : i) + .5) * scale, ux = u | 0, o = (line + ux) * 4, o2 = o + under; if (pixels[o + 3] + pixels[o + 7] + pixels[o2 + 3] + pixels[o2 + 7] < 10) continue;
          const p = (y0 + j) * W + x0 + i, q = p * 4; if (!a[q + 3]) continue; const fx = u - ux, A = (1 - fx) * (1 - fy), B = fx * (1 - fy), C = (1 - fx) * fy, D = fx * fy, alpha = (pixels[o + 3] * A + pixels[o + 7] * B + pixels[o2 + 3] * C + pixels[o2 + 7] * D) / 255; if (alpha < .04) continue;
          const r = pixels[o] * A + pixels[o + 4] * B + pixels[o2] * C + pixels[o2 + 4] * D, g = pixels[o + 1] * A + pixels[o + 5] * B + pixels[o2 + 1] * C + pixels[o2 + 5] * D, b = pixels[o + 2] * A + pixels[o + 6] * B + pixels[o2 + 2] * C + pixels[o2 + 6] * D, k = strength * alpha * Math.min(1, border / 26, ux / 26, (CELL$3 - 1 - ux) / 26);
          let glow = 0; if (lit) { const most = Math.max(r, g, b); glow = Math.max(0, Math.min(1, (most - 150) / 80, (most - Math.min(r, g, b) - 90) / 90)) * .6; }
          a[q] += (r * .91 - a[q]) * k; a[q + 1] += (g * .91 - a[q + 1]) * k; a[q + 2] += (b * .91 - a[q + 2]) * k; e[q] += (r * glow - e[q]) * k; e[q + 1] += (g * glow - e[q + 1]) * k; e[q + 2] += (b * glow - e[q + 2]) * k; height[p] += k * ((r + g + b) / 235 - .85);
        }
      }
    }
  }

  // Paints pieces of the map pixel by pixel, in world coordinates, so rock, metal and crystal run on from tile
  // to tile without repeating. Gives colour, surface direction and glow, like the sprites.
  const T = rules.TILE * Z$1, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hex$1 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), ramp$2 = list => { const c = list.map(hex$1); return Array.from({ length: 12 }, (_, i) => { const u = i / 11 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(u)); return mix(c[k], c[k + 1], u - k); }); };
  // Materials, by number. `art`: its set of drawings in art/entornos. `back`: colours of the walls behind. `light`: its windows. `map`: on the map.
  // `made`: it was built, so the walls behind have ribs and windows. In the rest they are the same ground in the shade.
  const MATERIALS = [
    { art: '01', made: true, back: ramp$2(['#0b1020', '#141d35', '#1f2c4a', '#31456a']), light: hex$1('#ffd27a'), map: '#7f8ea6' }, // steel
    { art: '02', light: hex$1('#ffb35a'), map: '#8a6248' }, // rock
    { art: '12', made: true, back: ramp$2(['#120c12', '#22161a', '#352021', '#4e302a']), light: hex$1('#ff8a3c'), map: '#a83640' }, // wreck
    { art: '04', light: hex$1('#62f5dd'), map: '#8658cf' }, // Veil crystal
    { art: '03', light: hex$1('#ff8a6a'), map: '#b04a55' }, // living flesh
    { art: '05', light: hex$1('#9feaff'), map: '#3f9ad0' }, // ice
    { art: '06', made: true, back: ramp$2(['#0d0a0c', '#1c1414', '#33201a', '#523020']), light: hex$1('#ff9a3c'), map: '#6a5a58' }, // lava rock
    { art: '07', light: hex$1('#8dffb0'), map: '#5f8a2c' }, // moss
    { art: '08', light: hex$1('#ffe17c'), map: '#cfc4ae' }, // marble
    { art: '09', light: hex$1('#ffb347'), map: '#b8691f' }, // hive
    { art: '10', made: true, back: ramp$2(['#0a0a18', '#15142a', '#221e40', '#38306a']), light: hex$1('#ff5ad8'), map: '#3a4f9a' }, // data
    { art: '11', light: hex$1('#7dffe8'), map: '#2f9488' }, // reef
  ];
  // The ground is painted in blocks: the sum of the neighbours that are solid (up 1, right 2, down 4, left 8, and the corners
  // between them 16, 32, 64, 128) says which of the 64 blocks fits. Some have more than one.
  const BLOCKS = [0, 1, 2, 3, 19, 4, 5, 6, 38, 7, 23, 39, 55, 8, 9, 137, 10, 11, 27, 139, 155, 12, 76, 13, 77, 141, 205, 14, 46, 78, 110, 15, 31, 47, 63, 79, 95, 111, 127, 143, 159, 175, 191, 207, 223, 239, 255, 110, 110, 110, 110, 155, 155, 155, 155, 255, 255, 255, 255, 255, 255, 10, 10, 0], FITS = new Map();
  BLOCKS.forEach((v, i) => FITS.set(v, [...(FITS.get(v) || []), i]));
  const AROUND = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0], [1, -1, 3], [1, 1, 6], [-1, 1, 12], [-1, -1, 9]];
  const blockOf = (n, seed) => { let bits = 0; AROUND.forEach(([x, y, need], i) => { if ((bits & need) === need && n(x, y) > 0) bits |= 1 << i; }); const list = FITS.get(bits); return list[seed % list.length]; };
  const TEX = {}, STEEL$1 = ramp$2(['#0f1521', '#273241', '#4a5a69', '#7d8f9b', '#cfdde0']);
  function setTextures(raw) { for (const [id, r] of Object.entries(raw)) if (id.startsWith('t_')) { const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data; TEX[id.slice(2)] = { a: read(r.a), e: read(r.e), w: r.a.width, h: r.a.height }; } }
  const hash$1 = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; };
  const CRACK = [[8, 0, 7, 4], [7, 4, 9, 7], [9, 7, 6, 11], [6, 11, 7, 16], [9, 7, 13, 5], [13, 5, 16, 6], [6, 11, 2, 9], [2, 9, 0, 10], [9, 7, 12, 12], [12, 12, 11, 16]];
  const toLine = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };

  // `w` answers code(x,y), back(x,y), mat(x,y), worn(x,y) for tiles. Paints `cols` × `rows` tiles from (tx0, ty0).
  // `tone`: { c: colour, k: how much of it }, to paint a material in another colour.
  function paint(w, tx0, ty0, cols, rows, tone, light = 1, colour = 1) {
    const W = cols * T, H = rows * T, out = sheet$2(W, H), height = new Float32Array(W * H), metal = new Uint8Array(W * H);
    for (let ty = 0; ty < rows; ty++) for (let tx = 0; tx < cols; tx++) {
      const gx = tx0 + tx, gy = ty0 + ty, code = w.code(gx, gy), back = w.back(gx, gy); if (!code && !back) continue; const m = w.mat(gx, gy), M = MATERIALS[m], hard = M.made, ground = TEX['g' + M.art], surface = code === rules.SOLID && SURFACES[M.art], stone = surface || TEX['m' + M.art], moved = code === rules.SOLID && drift(gx, gy, T, hard || M.art === '08'), [ox, oy] = surface ? surface.shift : [0, 0], seed = hash$1(gx, gy), n = (x, y) => w.code(gx + x, gy + y), solid = code > 0, open = (x, y) => solid ? !n(x, y) : n(x, y) > 0;
      const u = open(0, -1), d = open(0, 1), l = open(-1, 0), r = open(1, 0), ul = open(-1, -1), ur = open(1, -1), dl = open(-1, 1), dr = open(1, 1), plate = hash$1(gx >> 1, gy) % 5, worn = solid && w.worn?.(gx, gy), block = solid && code !== rules.PANEL ? blockOf(n, seed) : 0;
      for (let fy = 0; fy < T; fy++) for (let fx = 0; fx < T; fx++) {
        const px = tx * T + fx, py = ty * T + fy, wx = gx * T + fx, wy = gy * T + fy, i = py * W + px, p = i * 4, ax = l ? fx + .5 : r ? T - fx - .5 : 99, bx = r && l ? Math.min(fx + .5, T - fx - .5) : ax, ay = u ? fy + .5 : d ? T - fy - .5 : 99, by = u && d ? Math.min(fy + .5, T - fy - .5) : ay; let e = Math.min(bx, by); // distance to the open side
        if (ul) e = Math.min(e, Math.hypot(fx, fy)); if (ur) e = Math.min(e, Math.hypot(T - fx, fy)); if (dl) e = Math.min(e, Math.hypot(fx, T - fy)); if (dr) e = Math.min(e, Math.hypot(T - fx, T - fy));
        let v = 5, h = 0, glow = null, col = null, shiny = 0; const s = at(soft, wx, wy), g = at(rough, wx, wy);
        if (solid && code !== rules.PANEL) {
          // The rim of the ground comes from its block, and the inside from the material, which runs on without repeating so often.
          const k = (((block >> 3) * T + fy) * ground.w + (block & 7) * T + fx) * 4; if (ground.a[k + 3] < 120) { if (back || code === rules.CRACKED) backdrop(); continue; }
          let mx = wx + ox, my = wy + oy, tint = 1; if (moved) { const [dx, dy, dt] = moved, xy = fx * fy; mx += Math.round(dx[0] + dx[1] * fx + dx[2] * fy + dx[3] * xy); my += Math.round(dy[0] + dy[1] * fx + dy[2] * fy + dy[3] * xy); tint += dt[0] + dt[1] * fx + dt[2] * fy + dt[3] * xy; }
          const q = ((my + stone.h) % stone.h * stone.w + (mx + stone.w) % stone.w) * 4, z = surface ? Math.max(0, Math.min(1, (e - 4) / 8)) : Math.max(0, Math.min(1, (e - 7) / 6)), deep = 1.3 - .42 * Math.min(1, e / 40), pick = c => mix([ground[c][k], ground[c][k + 1], ground[c][k + 2]], [stone[c][q], stone[c][q + 1], stone[c][q + 2]], z); col = pick('a').map(c => c * deep * (1 + z * (tint - 1))); const lit = pick('e'); if (lit[0] + lit[1] + lit[2] > 40) glow = lit.map(c => c * .8);
          h = Math.min(e, 10) * .8 + (col[0] + col[1] + col[2]) / 70; shiny = hard || m === 3 || m === 5 ? 1 : 0;
          if (code === rules.CRACKED) { let c = 9; for (const line of CRACK) c = Math.min(c, toLine(fx / Z$1, fy / Z$1, line)); c += (g - .5) * .5; col = col.map(q => q * 1.25 + 10); if (c < .6) { col = [14, 8, 12]; h -= 6; glow = worn ? [255, 140, 60] : [150, 78, 30]; } else if (c < 1.2) col = col.map(q => Math.min(255, q * 1.5 + 30)); if (worn && s > .52) col = col.map(q => q * .6); }
        } else if (code === rules.PANEL) {
          shiny = 1; const c = fx % 11, y = fy % 11; h = 4; const sheen = ((wx + wy * .6) % 90) / 90; col = mix([22, 34, 96], [70, 128, 236], sheen * sheen * .9 + (fy < 4 ? .2 : 0)); if (c === 0 || y === 0) { col = [12, 16, 44]; h = 2; } else if (c === 1 || y === 1) col = mix(col, [150, 200, 255], .4); if (e < 4) { col = null; v = e < 1.2 ? 0 : fy < 4 && u ? 10 : 6; h = 7; } if (worn) { const q = toLine(fx / Z$1, fy / Z$1, CRACK[(seed % 5) * 2]); if (q < .8) { col = [8, 8, 18]; h = 0; } if (s > .57) glow = [255, 150, 60]; }
        } else { backdrop(); continue; }
        put(col || STEEL$1[Math.max(0, Math.min(11, Math.round(v)))]);
        function put(c, dark = 1) { out.a[p] = c[0] * dark; out.a[p + 1] = c[1] * dark; out.a[p + 2] = c[2] * dark; out.a[p + 3] = 255; height[i] = h; metal[i] = shiny ? 255 : 90; if (glow) { out.e[p] = glow[0]; out.e[p + 1] = glow[1]; out.e[p + 2] = glow[2]; } out.e[p + 3] = 255; }
        // The wall behind: recessed, darker, with windows, and in the shade of the walls around it.
        function backdrop() {
          h = -14; v = 5 + (g - .5) * 1.6; glow = null; let shade = 1; if (!solid) { const near = (a, b) => n(a, b) > 0; if (near(0, -1)) shade = Math.min(shade, .32 + fy / 34); if (near(-1, 0)) shade = Math.min(shade, .5 + fx / 34); if (near(1, 0)) shade = Math.min(shade, .5 + (T - fx) / 34); if (near(0, 1)) shade = Math.min(shade, .6 + (T - fy) / 40); if (near(-1, -1)) shade = Math.min(shade, .34 + Math.hypot(fx, fy) / 34); if (near(1, -1)) shade = Math.min(shade, .34 + Math.hypot(T - fx, fy) / 34); shade = Math.min(1, shade); } else shade = .4;
          if (!hard) {
            // Ground in the shade, with a broken edge where it ends in the open.
            if (!solid) { const bare = (a, b) => !n(a, b) && !w.back(gx + a, gy + b), k = Math.min(bare(-1, 0) ? fx : 99, bare(1, 0) ? T - 1 - fx : 99, bare(0, -1) ? fy : 99, bare(0, 1) ? T - 1 - fy : 99); if (k < 99 && k < 3 + at(rough, wx, wy) * 22 - 4) return; }
            const p = (((wy + 77) % stone.h) * stone.w + (wx + 45) % stone.w) * 4; h += (stone.a[p] + stone.a[p + 1] + stone.a[p + 2]) / 60; put([stone.a[p] * .4 + 6, stone.a[p + 1] * .4 + 6, stone.a[p + 2] * .42 + 10], shade); return;
          }
          const rib = wx % 96; if (rib < 10) { v = rib < 2 ? 9.5 : rib > 7 ? 2 : 6.5; h += 6; } else if (fy < 2) { v = 2; h -= 2; } else if (fy < 3) v = 8; if ((fy === 20 || fy === 25) && rib >= 10) { v = 8; h += 2; } if (fy === 22 || fy === 27) v = 2; if (plate === 3 && fx > 8 && fx < 24 && fy > 6 && fy < 17) v = fy % 4 < 2 ? 1 : 7; if (back === 2 && fy > 6 && fy < 25 && fx > 3 && fx < 29) { v = 1; h -= 3; if (fy > 8 && fy < 23 && fx > 5 && fx < 27) { const on = hash$1(gx, gy * 3) % 3 !== 0; const c = on ? mix(M.light, [255, 244, 214], fy < 13 ? .5 : 0) : [26, 42, 80]; col = c; if (Math.abs(fx - 16) < 1.5) col = [10, 10, 20]; else if (on) glow = c.map(q => q * .62); else if (fx - fy < 3 && fx - fy > -2) col = [60, 92, 150]; put(col, 1); return; } }
          put(M.back[Math.max(0, Math.min(11, Math.round(v)))], shade);
        }
      }
    }
    ornaments(w, tx0, ty0, out, height, MATERIALS, T, rules.SOLID);
    if (tone) for (const map of [out.a, out.e]) for (let p = 0; p < map.length; p += 4) { if (!map[p + 3]) continue; const l = (map[p] * .34 + map[p + 1] * .42 + map[p + 2] * .24) * 1.34; for (let q = 0; q < 3; q++) map[p + q] = Math.min(255, map[p + q] * (1 - tone.k) + l * tone.c[q] * tone.k); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, p = i * 4; if (!out.a[p + 3]) continue; const c = height[i], f = (a, b) => a >= 0 && b >= 0 && a < W && b < H && out.a[(b * W + a) * 4 + 3] ? height[b * W + a] : c, nx = x === 0 ? 2 * (c - f(1, y)) : x === W - 1 ? 2 * (f(x - 1, y) - c) : f(x - 1, y) - f(x + 1, y), ny = y === 0 ? 2 * (c - f(x, 1)) : y === H - 1 ? 2 * (f(x, y - 1) - c) : f(x, y - 1) - f(x, y + 1), // at the border of the piece, twice one side: no seam
      l = Math.hypot(nx, ny, 3.2); out.n[p] = 128 - nx / l * 127; out.n[p + 1] = 128 - ny / l * 127; out.n[p + 2] = metal[i]; out.n[p + 3] = 255; }
    tune(out.a, light, colour); tune(out.e, light, colour); return drawn(out);
  }

  // What is only drawn in some places. It is made, or brought, the first time it is asked for, and it is given back when the ship has gone through a whole place without seeing it.
  // A picture that only loses its name stays in the graphics card until the browser remembers it: in a long run the card filled up, and the program that draws fell (HANDOVER.md, 0.77.0).
  let place = 0; const out = new Set(), PIECES = new WeakSet();
  // Every picture there is inside something: a canvas or an image.
  function each(o, f, been = new Set()) { if (!o || typeof o !== 'object' || been.has(o) || ArrayBuffer.isView(o)) return; been.add(o); if (o.getContext || 'naturalWidth' in o) { f(o); return; } for (const q of o instanceof Map ? o.values() : Object.values(o)) each(q, f, been); }
  // The pieces that everything else is made from: they are never given back, although what is made with them goes.
  const keep = o => { each(o, c => PIECES.add(c)); return o; };
  // Gives back the memory of pictures at once. What stays is a picture of one point, so that drawing it by mistake shows nothing and stops nothing. `but`: what it shares with something that is still in use.
  function free(o, but) { const held = new Set(); each(but, c => held.add(c)); each(o, c => { if (PIECES.has(c) || held.has(c)) return; if (c.getContext) c.width = c.height = 1; else c.removeAttribute?.('src'); }); }
  // `shelf(make)` gives a function that gives the drawing.
  function shelf(make, drop = free) { let made = null; const me = { last: 0, drop() { const was = made; made = null; out.delete(me); if (was) drop(was); } }; return () => { me.last = place; if (!made) { made = make(); out.add(me); } return made; }; }
  // The same with what has to be brought from a file: null until it is here. `cut`: what is made with it.
  function brought(fetch, cut = p => p) {
    let pics = null, ask = 0, asked = false; const me = { last: 0, drop() { const was = pics; pics = null; asked = false; ask++; out.delete(me); free(was); } };
    return () => { me.last = place; if (!asked) { asked = true; const mine = ++ask; out.add(me); fetch().then(p => { const all = cut(p); if (mine === ask) pics = all; else free(all); }, e => { console.error(e); if (mine === ask) { asked = false; out.delete(me); } }); } return pics; };
  }
  // What a drawing has painted for itself and keeps by name: all of it goes.
  const empty = map => { free(map); map.clear(); };
  // The ones that are held by number: the last `most` that were used. One that is being seen now never goes, although there are more.
  function rack(most, drop = free, now = () => performance.now()) { const held = new Map(); return { get(k) { const s = held.get(k); if (s) { s.used = now(); held.delete(k); held.set(k, s); } return s; }, set(k, s) { s.used = now(); held.set(k, s); while (held.size > most) { const [old, was] = held.entries().next().value; if (s.used - was.used < 3000) break; held.delete(old); was.gone = true; drop(was); } return s; }, delete: k => held.delete(k), get size() { return held.size; } }; }
  // The ship goes into another place: first `step`, then whoever lives there is asked for, and then `tidy`, that gives back what was not seen in the one it leaves.
  const step$1 = () => { place++; };
  const tidy$1 = () => { for (const q of [...out]) if (q.last < place - 1) q.drop(); };
  // Everything, whether it is in use or not: the graphics card has lost it all.
  const clear = () => { for (const q of [...out]) q.drop(); };

  // How each region looks: its set of art, its light, and the rim of the portals that lead to it.
  // To add one, write its line here with the `id` it has in src/data/regions.js.
  //   `art`: its folder in art/entornos: the backdrop (NN.webp) and what stands closer, in the haze (NN-near.webp).
  //   `fog`: colour of the air. `neb`: clouds, from dark to bright. `amb` and `key`: the light everywhere and the light from above.
  //   `deep`: light of the backdrop. `near`: how much of the closer layer is lost in the air. `tone`: colour of its walls and how much of it.
  const rgb$2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const SETS$1 = {
    threshold: { art: '01', rim: '#5fdcff', fog: '#1c3157', neb: ['#070b1e', '#16294f', '#1d5a86'], amb: [.50, .56, .74], key: [.86, .84, .80] },
    belt: { art: '02', rim: '#ffb35a', fog: '#33233f', neb: ['#0c0812', '#33203a', '#7a3f3a'], amb: [.56, .50, .62], key: [.98, .84, .66] },
    eater: { art: '03', rim: '#ff6a5a', fog: '#3a141c', neb: ['#12050a', '#2c0c14', '#6a1f2a'], amb: [.62, .50, .54], key: [.98, .80, .72] },
    storm: { art: '04', rim: '#c88cff', fog: '#2a1758', neb: ['#0b0520', '#2d1261', '#8e2f9a'], amb: [.54, .46, .80], key: [.78, .70, 1] },
    graveyard: { art: '12', rim: '#ff9a4a', fog: '#2c2638', neb: ['#08090d', '#26211f', '#7a3a36'], amb: [.54, .51, .60], key: [1, .84, .72] },
    hollow: { art: '05', rim: '#4dffe0', fog: '#0f4668', neb: ['#03121a', '#0b3950', '#1d80a8'], amb: [.42, .52, .70], key: [.66, .86, 1] },
    forge: { art: '06', rim: '#ffd05a', fog: '#4a2610', neb: ['#0e0705', '#3c1c0c', '#b2561a'], amb: [.66, .58, .58], key: [1, .82, .58] },
    garden: { art: '07', rim: '#8dff9a', fog: '#16443a', neb: ['#04120e', '#0f3a30', '#2f8a5a'], amb: [.54, .62, .56], key: [1, .96, .72] },
    hive: { art: '09', rim: '#ffc24a', fog: '#3c2212', neb: ['#0e0805', '#2e1a10', '#8a5018'], amb: [.60, .52, .50], key: [1, .84, .60] },
    reef: { art: '11', rim: '#5affea', fog: '#0c4a5c', neb: ['#021018', '#083a4c', '#1a8a90'], amb: [.46, .60, .70], key: [.72, 1, .96] },
    temple: { art: '08', rim: '#ffd98a', fog: '#4a3a50', neb: ['#0c0a18', '#30264a', '#c08a3a'], amb: [.56, .52, .62], key: [1, .88, .68] },
    datavault: { art: '10', rim: '#5affc8', fog: '#2a1f4c', neb: ['#070614', '#1c1636', '#7a2a7a'], amb: [.56, .56, .78], key: [.84, .90, 1] },
    throat: { art: '03', rim: '#ff4a5a', fog: '#2a0c14', neb: ['#0c0306', '#22080f', '#5a1620'], amb: [.60, .46, .50], key: [1, .74, .66] },
    maw: { art: '03', rim: '#8dff5a', fog: '#1f4014', neb: ['#040b04', '#112a0e', '#44821c'], amb: [.50, .60, .50], key: [.86, 1, .72], tone: ['#a8d070', .62], wash: ['#4c8a20', .8] },
    slipstream: { art: '02', rim: '#ff8a3c', fog: '#1a2348', neb: ['#05060f', '#141c44', '#8a3a4a'], amb: [.52, .52, .70], key: [1, .88, .76], wash: ['#3a4a9a', .55] },
    vault: { art: '10', rim: '#ffe17c', fog: '#2a1f4c', neb: ['#070614', '#1c1636', '#7a2a7a'], amb: [.60, .56, .76], key: [1, .84, .96] },
    hour: { art: '08', rim: '#e4ecff', fog: '#4a3a50', neb: ['#0c0a18', '#30264a', '#c08a3a'], amb: [.50, .48, .62], key: [.92, .84, .70] },
    cradle: { art: '09', rim: '#c65cff', fog: '#30143a', neb: ['#0c0410', '#280e34', '#4e8a22'], amb: [.58, .52, .62], key: [.92, .88, .80], tone: ['#c080f0', .5], wash: ['#7a34a0', .7] },
  };
  const PLACES = data.STAGES.map(s => { const { art, rim, fog, neb, amb, key, deep = [1.55, 1.55, 1.6, .95], near = .5, tone, wash } = SETS$1[s.id] || SETS$1.threshold; return { art, rim, wash, look: { fog: rgb$2(fog), neb1: rgb$2(neb[0]), neb2: rgb$2(neb[1]), neb3: rgb$2(neb[2]), amb, keyc: key, deep, near }, tone: tone && { c: rgb$2(tone[0]), k: tone[1] } }; });
  // The two pictures behind each region, painted in its colour when it borrows them from another one: those are painted when they are needed, and not before.
  function backdrops(load) {
    return Promise.all(PLACES.map(async p => { const list = await Promise.all([load('backdrops/' + p.art), load(`backdrops/${p.art}-near`)]), [deep, near] = list.map(i => p.wash ? shelf(() => dye(i, p.wash)) : () => i); return { get deep() { return deep(); }, get near() { return near(); } }; }));
  }
  function dye(i, [c, k]) { const o = document.createElement('canvas'), x = o.getContext('2d'); o.width = i.width; o.height = i.height; x.drawImage(i, 0, 0); x.globalCompositeOperation = 'color'; x.globalAlpha = k; x.fillStyle = c; x.fillRect(0, 0, o.width, o.height); x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0); return o; }

  const where$1 = {
  "sheets/bosses":{
  "goliath":[
  0,
  0,
  428,
  146
  ],
  "goliath2":[
  432,
  0,
  428,
  146
  ],
  "reaper":[
  0,
  150,
  270,
  112
  ],
  "spore2":[
  274,
  150,
  75,
  68
  ],
  "spore":[
  353,
  150,
  55,
  57
  ],
  "escort":[
  412,
  150,
  48,
  50
  ]
  },
  "sheets/enemies":{
  "walker":[
  0,
  0,
  280,
  171
  ],
  "frigate":[
  284,
  0,
  350,
  152
  ],
  "dread":[
  638,
  0,
  345,
  148
  ],
  "behemoth":[
  0,
  175,
  315,
  140
  ],
  "cruiser":[
  319,
  175,
  350,
  134
  ],
  "golem":[
  673,
  175,
  258,
  134
  ],
  "brooder":[
  0,
  319,
  262,
  130
  ],
  "leviathan":[
  266,
  319,
  320,
  128
  ],
  "gunner":[
  590,
  319,
  294,
  128
  ],
  "pillarlaser":[
  888,
  319,
  100,
  120
  ],
  "stalker":[
  0,
  453,
  135,
  90
  ],
  "bomber":[
  139,
  453,
  150,
  89
  ],
  "carapace":[
  293,
  453,
  120,
  89
  ],
  "jelly":[
  417,
  453,
  100,
  86
  ],
  "barrier":[
  521,
  453,
  140,
  85
  ],
  "ironclad":[
  665,
  453,
  145,
  84
  ],
  "artillery":[
  814,
  453,
  120,
  84
  ],
  "sentry":[
  938,
  453,
  120,
  82
  ],
  "skimmer":[
  0,
  547,
  135,
  81
  ],
  "strike":[
  139,
  547,
  140,
  79
  ],
  "crystalmine":[
  283,
  547,
  78,
  79
  ],
  "wasp":[
  365,
  547,
  82,
  78
  ],
  "plasma":[
  451,
  547,
  140,
  78
  ],
  "crystalgun":[
  595,
  547,
  135,
  78
  ],
  "fangmaw":[
  734,
  547,
  125,
  77
  ],
  "mosquito":[
  863,
  547,
  85,
  76
  ],
  "shards":[
  952,
  547,
  70,
  75
  ],
  "carrier":[
  0,
  632,
  110,
  74
  ],
  "spores":[
  114,
  632,
  100,
  73
  ],
  "mechabug":[
  218,
  632,
  78,
  71
  ],
  "emp":[
  300,
  632,
  70,
  69
  ],
  "rail":[
  374,
  632,
  140,
  67
  ],
  "spinner2":[
  518,
  632,
  90,
  67
  ],
  "weaver":[
  612,
  632,
  165,
  67
  ],
  "spike":[
  781,
  632,
  68,
  67
  ],
  "flak":[
  853,
  632,
  100,
  65
  ],
  "beetle":[
  957,
  632,
  95,
  65
  ],
  "blade":[
  0,
  710,
  105,
  64
  ],
  "layer":[
  109,
  710,
  65,
  64
  ],
  "laserturret":[
  178,
  710,
  80,
  64
  ],
  "finned":[
  262,
  710,
  63,
  60
  ],
  "cannon":[
  329,
  710,
  95,
  60
  ],
  "jet":[
  428,
  710,
  95,
  58
  ],
  "scout":[
  527,
  710,
  70,
  52
  ],
  "disk":[
  601,
  710,
  82,
  51
  ],
  "crystalling":[
  687,
  710,
  75,
  50
  ],
  "bioturret":[
  766,
  710,
  100,
  47
  ],
  "swarmer":[
  870,
  710,
  75,
  42
  ],
  "seeker":[
  949,
  710,
  28,
  31
  ],
  "parasite":[
  981,
  710,
  65,
  25
  ]
  },
  "sheets/items":{
  "spinner":[
  0,
  0,
  82,
  82
  ],
  "spinside":[
  86,
  0,
  66,
  82
  ],
  "rings":[
  156,
  0,
  78,
  74
  ],
  "node":[
  238,
  0,
  66,
  72
  ],
  "orb":[
  308,
  0,
  80,
  66
  ],
  "pod":[
  392,
  0,
  72,
  62
  ],
  "droneA":[
  468,
  0,
  58,
  56
  ],
  "droneB":[
  530,
  0,
  59,
  56
  ],
  "x1":[
  593,
  0,
  47,
  52
  ],
  "x2":[
  644,
  0,
  38,
  50
  ],
  "x3":[
  686,
  0,
  40,
  50
  ],
  "x4":[
  730,
  0,
  40,
  50
  ],
  "L":[
  774,
  0,
  45,
  48
  ],
  "R":[
  823,
  0,
  45,
  48
  ],
  "B":[
  872,
  0,
  45,
  48
  ],
  "S":[
  921,
  0,
  46,
  48
  ],
  "M":[
  971,
  0,
  46,
  48
  ],
  "shield":[
  1021,
  0,
  45,
  48
  ],
  "chestgold":[
  0,
  86,
  52,
  48
  ],
  "chestdiamond":[
  56,
  86,
  54,
  48
  ],
  "chip":[
  114,
  86,
  43,
  46
  ],
  "card":[
  161,
  86,
  40,
  45
  ],
  "coins":[
  205,
  86,
  32,
  32
  ],
  "engine":[
  241,
  86,
  19,
  27
  ],
  "missile":[
  264,
  86,
  44,
  24
  ]
  },
  "sheets/scenery":{
  "roots":[
  0,
  0,
  194,
  186
  ],
  "column":[
  198,
  0,
  92,
  186
  ],
  "column2":[
  294,
  0,
  90,
  186
  ],
  "torch":[
  388,
  0,
  154,
  144
  ],
  "catwalk":[
  546,
  0,
  232,
  143
  ],
  "pillarcrystal":[
  782,
  0,
  70,
  142
  ],
  "bluetorch":[
  856,
  0,
  152,
  142
  ],
  "tube":[
  0,
  190,
  118,
  134
  ],
  "boiler":[
  122,
  190,
  134,
  134
  ],
  "coil":[
  260,
  190,
  120,
  132
  ],
  "crystals":[
  384,
  190,
  118,
  132
  ],
  "ruins":[
  506,
  190,
  151,
  132
  ],
  "obelisk":[
  661,
  190,
  132,
  132
  ],
  "geyser":[
  797,
  190,
  91,
  118
  ],
  "geyser2":[
  892,
  190,
  83,
  118
  ],
  "heart":[
  0,
  328,
  250,
  118
  ],
  "strands":[
  254,
  328,
  375,
  116
  ],
  "tentacles":[
  633,
  328,
  97,
  115
  ],
  "glasspillar":[
  734,
  328,
  45,
  96
  ],
  "glasspillar2":[
  783,
  328,
  48,
  96
  ],
  "arch":[
  835,
  328,
  88,
  96
  ],
  "farcity":[
  927,
  328,
  150,
  94
  ],
  "pedestal":[
  0,
  450,
  57,
  93
  ],
  "pedestal2":[
  61,
  450,
  76,
  93
  ],
  "islebig":[
  141,
  450,
  132,
  92
  ],
  "farhulk":[
  277,
  450,
  105,
  81
  ],
  "spikeball":[
  386,
  450,
  80,
  80
  ],
  "farship":[
  470,
  450,
  129,
  79
  ],
  "valve":[
  603,
  450,
  146,
  78
  ],
  "satellite":[
  753,
  450,
  105,
  77
  ],
  "virus":[
  862,
  450,
  80,
  76
  ],
  "gemfloat":[
  946,
  450,
  62,
  74
  ],
  "teeth":[
  0,
  547,
  155,
  73
  ],
  "spikes":[
  159,
  547,
  70,
  70
  ],
  "islemid":[
  233,
  547,
  92,
  68
  ],
  "amethyst":[
  329,
  547,
  54,
  66
  ],
  "rockbig":[
  387,
  547,
  77,
  65
  ],
  "sac":[
  468,
  547,
  41,
  65
  ],
  "gemrock":[
  513,
  547,
  88,
  64
  ],
  "gemfloor":[
  605,
  547,
  87,
  62
  ],
  "barrel":[
  696,
  547,
  30,
  61
  ],
  "cube":[
  730,
  547,
  62,
  61
  ],
  "roe":[
  796,
  547,
  81,
  61
  ],
  "bluecube":[
  881,
  547,
  62,
  61
  ],
  "icicles":[
  947,
  547,
  70,
  60
  ],
  "glands":[
  0,
  624,
  117,
  59
  ],
  "isle2":[
  121,
  624,
  166,
  59
  ],
  "gemceil":[
  291,
  624,
  91,
  59
  ],
  "isle":[
  386,
  624,
  126,
  58
  ],
  "grapes":[
  516,
  624,
  40,
  58
  ],
  "glowcell":[
  560,
  624,
  50,
  52
  ],
  "tumour":[
  614,
  624,
  77,
  51
  ],
  "rubble":[
  695,
  624,
  62,
  49
  ],
  "crateface":[
  761,
  624,
  49,
  48
  ],
  "cellgold":[
  814,
  624,
  54,
  45
  ],
  "debris":[
  872,
  624,
  55,
  43
  ],
  "cellviolet":[
  931,
  624,
  51,
  42
  ],
  "bone1":[
  986,
  624,
  44,
  38
  ],
  "bone2":[
  1034,
  624,
  50,
  38
  ],
  "rockmid":[
  0,
  687,
  39,
  36
  ],
  "bone3":[
  43,
  687,
  39,
  32
  ]
  },
  "sheets/weapons":{
  "turretgun":[
  0,
  0,
  100,
  51
  ]
  },
  "sheets/missions":{
  "pylon":[
  0,
  0,
  105,
  150
  ],
  "medic":[
  109,
  0,
  210,
  147
  ],
  "reactor":[
  323,
  0,
  135,
  147
  ],
  "derelict":[
  462,
  0,
  270,
  145
  ],
  "emitter":[
  736,
  0,
  145,
  139
  ],
  "antenna":[
  885,
  0,
  195,
  129
  ],
  "freighter":[
  0,
  154,
  275,
  126
  ],
  "drinker":[
  279,
  154,
  105,
  107
  ],
  "lifepod":[
  388,
  154,
  52,
  83
  ],
  "charge":[
  444,
  154,
  78,
  75
  ],
  "strongbox":[
  526,
  154,
  95,
  62
  ],
  "racer":[
  625,
  154,
  130,
  58
  ]
  },
  "sheets/places":{
  "ribheart":[
  0,
  0,
  310,
  310
  ],
  "ruinisle":[
  314,
  0,
  290,
  288
  ],
  "drillrock":[
  608,
  0,
  295,
  287
  ],
  "gemmine":[
  0,
  314,
  265,
  260
  ],
  "dishrock":[
  269,
  314,
  270,
  235
  ],
  "gemarch":[
  543,
  314,
  260,
  221
  ],
  "monolith":[
  807,
  314,
  210,
  220
  ],
  "spiral":[
  0,
  578,
  165,
  178
  ],
  "crane2":[
  169,
  578,
  190,
  171
  ],
  "drip":[
  363,
  578,
  195,
  165
  ],
  "vessel":[
  562,
  578,
  170,
  156
  ],
  "clutch":[
  736,
  578,
  185,
  143
  ]
  },
  "sheets/places-01":{
  "p01_1":[
  0,
  0,
  202,
  192
  ],
  "p01_3":[
  206,
  0,
  202,
  171
  ],
  "p01_4":[
  412,
  0,
  202,
  147
  ],
  "p01_2":[
  618,
  0,
  202,
  131
  ]
  },
  "sheets/places-02":{
  "p02_1":[
  0,
  0,
  199,
  202
  ],
  "p02_2":[
  203,
  0,
  193,
  202
  ],
  "p02_4":[
  400,
  0,
  202,
  197
  ],
  "p02_3":[
  606,
  0,
  202,
  178
  ]
  },
  "sheets/places-03":{
  "p03_4":[
  0,
  0,
  202,
  201
  ],
  "p03_3":[
  206,
  0,
  202,
  199
  ],
  "p03_1":[
  412,
  0,
  202,
  193
  ],
  "p03_2":[
  618,
  0,
  202,
  147
  ]
  },
  "sheets/places-04":{
  "p04_1":[
  0,
  0,
  197,
  202
  ],
  "p04_2":[
  201,
  0,
  199,
  202
  ],
  "p04_3":[
  404,
  0,
  200,
  202
  ],
  "p04_4":[
  608,
  0,
  200,
  202
  ]
  },
  "sheets/places-05":{
  "p05_3":[
  0,
  0,
  198,
  202
  ],
  "p05_1":[
  202,
  0,
  202,
  195
  ],
  "p05_2":[
  408,
  0,
  202,
  171
  ],
  "p05_4":[
  614,
  0,
  202,
  169
  ]
  },
  "sheets/places-06":{
  "p06_1":[
  0,
  0,
  201,
  202
  ],
  "p06_2":[
  205,
  0,
  198,
  202
  ],
  "p06_3":[
  407,
  0,
  202,
  189
  ],
  "p06_4":[
  613,
  0,
  202,
  172
  ]
  },
  "sheets/places-07":{
  "p07_1":[
  0,
  0,
  199,
  202
  ],
  "p07_2":[
  203,
  0,
  198,
  202
  ],
  "p07_4":[
  405,
  0,
  194,
  202
  ],
  "p07_3":[
  603,
  0,
  202,
  194
  ]
  },
  "sheets/places-08":{
  "p08_1":[
  0,
  0,
  198,
  202
  ],
  "p08_2":[
  202,
  0,
  191,
  202
  ],
  "p08_4":[
  397,
  0,
  183,
  202
  ],
  "p08_3":[
  584,
  0,
  202,
  194
  ]
  },
  "sheets/places-09":{
  "p09_2":[
  0,
  0,
  201,
  202
  ],
  "p09_3":[
  205,
  0,
  202,
  202
  ],
  "p09_1":[
  411,
  0,
  202,
  197
  ],
  "p09_4":[
  617,
  0,
  202,
  192
  ]
  },
  "sheets/places-10":{
  "p10_1":[
  0,
  0,
  198,
  202
  ],
  "p10_2":[
  202,
  0,
  193,
  202
  ],
  "p10_3":[
  399,
  0,
  200,
  202
  ],
  "p10_4":[
  603,
  0,
  200,
  202
  ]
  },
  "sheets/places-11":{
  "p11_2":[
  0,
  0,
  202,
  200
  ],
  "p11_1":[
  206,
  0,
  202,
  196
  ],
  "p11_3":[
  412,
  0,
  202,
  191
  ],
  "p11_4":[
  618,
  0,
  202,
  190
  ]
  },
  "sheets/places-12":{
  "p12_3":[
  0,
  0,
  202,
  201
  ],
  "p12_1":[
  206,
  0,
  202,
  196
  ],
  "p12_4":[
  412,
  0,
  202,
  174
  ],
  "p12_2":[
  618,
  0,
  202,
  156
  ]
  },
  "sheets/grounds":{
  "t_g01":[
  0,
  0,
  256,
  256
  ],
  "t_g02":[
  260,
  0,
  256,
  256
  ],
  "t_g03":[
  520,
  0,
  256,
  256
  ],
  "t_g04":[
  780,
  0,
  256,
  256
  ],
  "t_g05":[
  0,
  260,
  256,
  256
  ],
  "t_g06":[
  260,
  260,
  256,
  256
  ],
  "t_g07":[
  520,
  260,
  256,
  256
  ],
  "t_g08":[
  780,
  260,
  256,
  256
  ],
  "t_g09":[
  0,
  520,
  256,
  256
  ],
  "t_g10":[
  260,
  520,
  256,
  256
  ],
  "t_g11":[
  520,
  520,
  256,
  256
  ],
  "t_g12":[
  780,
  520,
  256,
  256
  ],
  "t_m01":[
  0,
  780,
  192,
  192
  ],
  "t_m02":[
  196,
  780,
  192,
  192
  ],
  "t_m03":[
  392,
  780,
  192,
  192
  ],
  "t_m04":[
  588,
  780,
  192,
  192
  ],
  "t_m05":[
  784,
  780,
  192,
  192
  ],
  "t_m06":[
  0,
  976,
  192,
  192
  ],
  "t_m07":[
  196,
  976,
  192,
  192
  ],
  "t_m08":[
  392,
  976,
  192,
  192
  ],
  "t_m09":[
  588,
  976,
  192,
  192
  ],
  "t_m10":[
  784,
  976,
  192,
  192
  ],
  "t_m11":[
  0,
  1172,
  192,
  192
  ],
  "t_m12":[
  196,
  1172,
  192,
  192
  ]
  },
  "sheets/bestiary":{
  "foe_36-mutiny":[
  0,
  0,
  336,
  147
  ],
  "foe_12-geode":[
  340,
  0,
  270,
  146
  ],
  "foe_24-ziggurat":[
  614,
  0,
  294,
  146
  ],
  "foe_18-smelter":[
  0,
  151,
  252,
  140
  ],
  "foe_21-orchard":[
  256,
  151,
  243,
  125
  ],
  "foe_30-stack":[
  503,
  151,
  258,
  124
  ],
  "foe_15-iceberg":[
  765,
  151,
  294,
  120
  ],
  "foe_33-helix":[
  0,
  295,
  273,
  119
  ],
  "foe_03-rampart":[
  277,
  295,
  228,
  115
  ],
  "foe_06-quarry":[
  509,
  295,
  246,
  115
  ],
  "foe_09-hatchery":[
  759,
  295,
  249,
  115
  ],
  "foe_23-umbra":[
  0,
  418,
  180,
  107
  ],
  "foe_27-horn":[
  184,
  418,
  234,
  97
  ],
  "foe_08-bone-maw":[
  422,
  418,
  192,
  96
  ],
  "foe_35-hook":[
  618,
  418,
  198,
  95
  ],
  "foe_11-iris":[
  820,
  418,
  186,
  92
  ],
  "foe_14-glider":[
  0,
  529,
  189,
  91
  ],
  "foe_29-vector":[
  193,
  529,
  198,
  90
  ],
  "foe_26-sickle":[
  395,
  529,
  165,
  88
  ],
  "foe_32-lure":[
  564,
  529,
  180,
  86
  ],
  "foe_20-flytrap":[
  748,
  529,
  186,
  82
  ],
  "foe_02-fork":[
  938,
  529,
  153,
  80
  ],
  "foe_01-red-eye":[
  0,
  624,
  90,
  78
  ],
  "foe_05-auger":[
  94,
  624,
  180,
  78
  ],
  "foe_31-urchin":[
  278,
  624,
  111,
  75
  ],
  "foe_16-saw":[
  393,
  624,
  117,
  72
  ],
  "foe_10-shard":[
  514,
  624,
  141,
  71
  ],
  "foe_17-kiln":[
  659,
  624,
  222,
  71
  ],
  "foe_22-horus":[
  885,
  624,
  153,
  69
  ],
  "foe_28-checksum":[
  0,
  706,
  90,
  68
  ],
  "foe_04-crusher":[
  94,
  706,
  132,
  63
  ],
  "foe_25-lancet":[
  230,
  706,
  120,
  62
  ],
  "foe_34-mauler":[
  354,
  706,
  105,
  59
  ],
  "foe_19-briar":[
  463,
  706,
  108,
  55
  ],
  "foe_07-rasp":[
  575,
  706,
  120,
  48
  ],
  "foe_13-shears":[
  699,
  706,
  129,
  45
  ]
  },
  "sheets/titan-arms":{
  "whip":[
  0,
  0,
  188,
  50
  ],
  "whipcurl":[
  192,
  0,
  140,
  110
  ]
  },
  "giants/mantis":{
  "big_mantis":[
  0,
  0,
  950,
  490
  ]
  },
  "giants/scrap":{
  "big_scrap":[
  0,
  0,
  962,
  493
  ]
  },
  "giants/quartz":{
  "big_quartz":[
  0,
  0,
  998,
  665
  ]
  },
  "giants/engine":{
  "big_engine":[
  0,
  0,
  1075,
  664
  ]
  },
  "giants/kraken":{
  "big_kraken":[
  0,
  0,
  1075,
  656
  ]
  },
  "giants/devourer":{
  "big_devourer":[
  0,
  0,
  1112,
  558
  ]
  },
  "giants/titan":{
  "big_titan":[
  0,
  0,
  1100,
  438
  ]
  },
  "giants/sentinel":{
  "big_sentinel":[
  0,
  0,
  1100,
  432
  ]
  },
  "giants/claw":{
  "big_claw":[
  0,
  0,
  1000,
  512
  ]
  },
  "giants/ironbore":{
  "big_ironbore":[
  0,
  0,
  1000,
  529
  ]
  },
  "giants/leviatan":{
  "big_leviatan":[
  0,
  0,
  1050,
  561
  ]
  },
  "giants/singularity":{
  "big_singularity":[
  0,
  0,
  855,
  625
  ]
  },
  "giants/cryos":{
  "big_cryos":[
  0,
  0,
  1000,
  509
  ]
  },
  "giants/magma":{
  "big_magma":[
  0,
  0,
  1025,
  392
  ]
  },
  "giants/bloom":{
  "big_bloom":[
  0,
  0,
  900,
  516
  ]
  },
  "giants/ouroboros":{
  "big_ouroboros":[
  0,
  0,
  850,
  634
  ]
  },
  "giants/hive":{
  "big_hive":[
  0,
  0,
  1050,
  504
  ]
  },
  "giants/precursor":{
  "big_precursor":[
  0,
  0,
  950,
  578
  ]
  },
  "giants/angler":{
  "big_angler":[
  0,
  0,
  1050,
  564
  ]
  },
  "giants/loco":{
  "big_loco":[
  0,
  0,
  1000,
  555
  ]
  },
  "giants/rig-bastion":{
  "body":[
  0,
  0,
  575,
  623
  ],
  "door":[
  0,
  627,
  203,
  418
  ],
  "port":[
  207,
  627,
  200,
  195
  ],
  "weapon":[
  0,
  1049,
  270,
  173
  ],
  "core":[
  274,
  1049,
  163,
  165
  ],
  "truss":[
  0,
  1226,
  375,
  142
  ]
  },
  "giants/rig-quebranta":{
  "factory":[
  0,
  0,
  335,
  324
  ],
  "chunk":[
  0,
  328,
  300,
  296
  ],
  "rock":[
  0,
  628,
  317,
  258
  ],
  "core":[
  0,
  890,
  140,
  145
  ],
  "ore":[
  144,
  890,
  105,
  95
  ]
  },
  "giants/rig-sistole":{
  "skull":[
  0,
  0,
  440,
  333
  ],
  "jaw":[
  0,
  337,
  436,
  197
  ],
  "upper":[
  0,
  538,
  312,
  141
  ]
  },
  "giants/rig-vespera":{
  "wingL":[
  0,
  0,
  316,
  310
  ],
  "wingR":[
  0,
  314,
  312,
  306
  ],
  "thorax":[
  0,
  624,
  128,
  292
  ],
  "core":[
  132,
  624,
  135,
  133
  ],
  "prism":[
  0,
  920,
  76,
  110
  ]
  },
  "giants/rig-boreal":{
  "crest":[
  0,
  0,
  386,
  390
  ],
  "skull":[
  0,
  394,
  459,
  372
  ],
  "mantle":[
  0,
  770,
  370,
  321
  ],
  "ice":[
  0,
  1095,
  126,
  295
  ],
  "jaw":[
  0,
  1394,
  446,
  257
  ],
  "ring":[
  0,
  1655,
  295,
  187
  ],
  "spear":[
  0,
  1846,
  355,
  166
  ],
  "core":[
  0,
  2016,
  109,
  115
  ]
  },
  "giants/rig-caldera":{
  "skull":[
  0,
  0,
  486,
  396
  ],
  "scale":[
  0,
  400,
  324,
  313
  ],
  "jaw":[
  0,
  717,
  455,
  222
  ],
  "core":[
  0,
  943,
  193,
  195
  ]
  },
  "giants/rig-dionea":{
  "bud":[
  0,
  0,
  363,
  323
  ],
  "skull":[
  0,
  327,
  422,
  315
  ],
  "jaw":[
  0,
  646,
  401,
  195
  ],
  "core":[
  0,
  845,
  140,
  145
  ],
  "upper":[
  144,
  845,
  275,
  121
  ]
  },
  "giants/rig-meridiano":{
  "body":[
  0,
  0,
  606,
  642
  ],
  "port":[
  0,
  646,
  260,
  250
  ],
  "weapon":[
  264,
  646,
  295,
  245
  ],
  "lockL":[
  0,
  900,
  106,
  210
  ],
  "lockR":[
  110,
  900,
  107,
  210
  ],
  "core":[
  221,
  900,
  185,
  195
  ],
  "joint":[
  410,
  900,
  133,
  145
  ],
  "upper":[
  0,
  1114,
  270,
  145
  ],
  "forearm":[
  274,
  1114,
  230,
  111
  ]
  },
  "giants/rig-vespa":{
  "thorax":[
  0,
  0,
  294,
  356
  ],
  "wing":[
  0,
  360,
  375,
  343
  ],
  "skull":[
  0,
  707,
  414,
  327
  ],
  "abdomen":[
  0,
  1038,
  359,
  230
  ],
  "core":[
  0,
  1272,
  218,
  218
  ],
  "jaw":[
  0,
  1494,
  371,
  178
  ],
  "bee":[
  0,
  1676,
  190,
  152
  ]
  },
  "giants/rig-fosa":{
  "tail":[
  0,
  0,
  428,
  365
  ],
  "skull":[
  0,
  369,
  433,
  310
  ],
  "jaw":[
  0,
  683,
  382,
  222
  ],
  "shellL":[
  0,
  909,
  69,
  140
  ],
  "shellR":[
  73,
  909,
  69,
  140
  ]
  },
  "giants/rig-almirante":{
  "body":[
  0,
  0,
  1210,
  864
  ],
  "port":[
  0,
  868,
  260,
  245
  ],
  "weapon":[
  264,
  868,
  305,
  237
  ],
  "lockL":[
  573,
  868,
  104,
  210
  ],
  "lockR":[
  681,
  868,
  104,
  210
  ],
  "core":[
  789,
  868,
  194,
  195
  ],
  "joint":[
  987,
  868,
  162,
  165
  ],
  "forearm":[
  0,
  1117,
  265,
  138
  ],
  "upper":[
  269,
  1117,
  280,
  130
  ]
  },
  "giants/honey":{
  "espiral":[
  0,
  0,
  107,
  301
  ],
  "doble":[
  111,
  0,
  175,
  299
  ],
  "hilo":[
  0,
  305,
  60,
  297
  ],
  "ambar":[
  64,
  305,
  153,
  286
  ],
  "estirada":[
  0,
  606,
  249,
  262
  ],
  "astilla":[
  0,
  872,
  192,
  255
  ],
  "gema":[
  0,
  1131,
  162,
  251
  ],
  "impacto":[
  0,
  1386,
  254,
  243
  ],
  "arco":[
  0,
  1633,
  204,
  229
  ],
  "panal":[
  0,
  1866,
  251,
  227
  ],
  "cera":[
  0,
  2097,
  244,
  219
  ],
  "esfera":[
  0,
  2320,
  210,
  201
  ],
  "suelo":[
  0,
  2525,
  280,
  159
  ],
  "cubierta":[
  0,
  2688,
  301,
  134
  ],
  "perlas":[
  0,
  2826,
  224,
  126
  ],
  "guardiana0":[
  0,
  2956,
  110,
  107
  ],
  "recolectora0":[
  114,
  2956,
  109,
  107
  ],
  "obrera0":[
  0,
  3067,
  109,
  106
  ],
  "guardiana3":[
  113,
  3067,
  110,
  102
  ],
  "obrera3":[
  0,
  3177,
  109,
  101
  ],
  "recolectora3":[
  113,
  3177,
  109,
  101
  ],
  "exploradora0":[
  0,
  3282,
  109,
  98
  ],
  "exploradora3":[
  113,
  3282,
  109,
  93
  ],
  "obrera1":[
  0,
  3384,
  109,
  91
  ],
  "guardiana1":[
  113,
  3384,
  110,
  91
  ],
  "recolectora1":[
  0,
  3479,
  109,
  91
  ],
  "exploradora1":[
  113,
  3479,
  109,
  83
  ],
  "obrera2":[
  0,
  3574,
  109,
  68
  ],
  "guardiana2":[
  113,
  3574,
  110,
  66
  ],
  "recolectora2":[
  0,
  3646,
  109,
  65
  ],
  "brote":[
  0,
  3715,
  248,
  58
  ],
  "exploradora2":[
  0,
  3777,
  109,
  56
  ]
  },
  "giants/belly":{
  "walls":[
  0,
  0,
  1672,
  941
  ],
  "cavity":[
  0,
  945,
  1554,
  873
  ],
  "tendon":[
  1558,
  945,
  98,
  485
  ],
  "organo":[
  0,
  1822,
  326,
  474
  ],
  "anclaje":[
  330,
  1822,
  375,
  167
  ],
  "glandula":[
  709,
  1822,
  230,
  120
  ],
  "salpicadura":[
  943,
  1822,
  250,
  112
  ],
  "gota":[
  1197,
  1822,
  43,
  75
  ]
  },
  "giants/hangar":{
  "back":[
  0,
  0,
  1920,
  1080
  ],
  "walls":[
  0,
  1084,
  1920,
  1080
  ],
  "door":[
  0,
  2168,
  203,
  418
  ],
  "mount":[
  207,
  2168,
  304,
  296
  ],
  "reactor":[
  515,
  2168,
  257,
  264
  ]
  },
  "wings/amaranth":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/joric":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/kurogane":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/solari":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/valerius":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/volkov":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/kaelen":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ailuran":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bloomstrider":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/celestiari":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ethereal":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/human":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/kryllian":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/kryx":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/riftspinner":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/synthetic":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/freefleet":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/explorers":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/solara":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/commerce":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/vanguard":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/solaris":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ironbore":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/eclipse":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/devourer":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/leviatan":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/chronos":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/claw":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/orrery":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/diamond":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/icebreaker":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/obsidian":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/raven":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/rocket":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bubble":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/vespera":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/meridian":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/goliath":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/skarrh":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/weaver":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bloom":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/cryos":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/scrap":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/singularity":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/helios":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/angler":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/loco":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bathy":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/corsair":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ribbon":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/grappler":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/mercy":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ninth":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/boreal":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/wasp":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/titan":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bastion":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/prism":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ouroboros":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/seraph":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/magma":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/railgun":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/prismatic":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/nautilus":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/crane":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/nacre":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/biodome":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/comet":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/dragonfly":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/eagle":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/breaker":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/caldera":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/trench":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/sentinel":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/phantom":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/tempest":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/bulwark":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ronin":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/hive":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/mantis":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/ark":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/obelisk":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/legion":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/arsenal":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/dynamo":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/triplane":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/lancer":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/racer":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/systole":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/dionaea":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/admiral":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/heart":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "sheets/orbits":{
  "orb_bastion":[
  0,
  0,
  55,
  50
  ],
  "bit_bastion":[
  59,
  0,
  45,
  40
  ],
  "orb_phantom":[
  108,
  0,
  55,
  51
  ],
  "bit_phantom":[
  167,
  0,
  55,
  45
  ],
  "orb_prism":[
  226,
  0,
  55,
  52
  ],
  "bit_prism":[
  285,
  0,
  45,
  40
  ],
  "orb_solaris":[
  334,
  0,
  55,
  49
  ],
  "bit_solaris":[
  393,
  0,
  60,
  34
  ],
  "orb_vanguard":[
  457,
  0,
  55,
  48
  ],
  "bit_vanguard":[
  516,
  0,
  50,
  45
  ],
  "orb_weaver":[
  570,
  0,
  55,
  48
  ],
  "bit_weaver":[
  629,
  0,
  50,
  42
  ]
  },
  "giants/gate":{
  "door":[
  0,
  0,
  203,
  418
  ]
  },
  "giants/stalk":{
  "spike":[
  0,
  0,
  382,
  603
  ],
  "base":[
  0,
  607,
  582,
  298
  ],
  "link":[
  0,
  909,
  289,
  203
  ],
  "ball":[
  293,
  909,
  189,
  190
  ],
  "dome":[
  0,
  1116,
  206,
  133
  ],
  "back":[
  210,
  1116,
  159,
  64
  ]
  },
  "giants/icicle":{
  "body0":[
  0,
  0,
  112,
  647
  ],
  "body1":[
  116,
  0,
  230,
  646
  ],
  "body2":[
  350,
  0,
  181,
  644
  ],
  "bit0_3":[
  535,
  0,
  17,
  263
  ],
  "bit1_0":[
  556,
  0,
  230,
  196
  ],
  "bit2_0":[
  790,
  0,
  181,
  192
  ],
  "bit1_1":[
  0,
  651,
  161,
  179
  ],
  "bit1_2":[
  165,
  651,
  92,
  177
  ],
  "bit2_1":[
  261,
  651,
  132,
  175
  ],
  "bit1_3":[
  397,
  651,
  43,
  173
  ],
  "bit2_3":[
  444,
  651,
  21,
  169
  ],
  "bit2_2":[
  469,
  651,
  44,
  161
  ],
  "bit0_2":[
  517,
  651,
  29,
  160
  ],
  "bit2_4":[
  550,
  651,
  31,
  146
  ],
  "bit0_1":[
  585,
  651,
  57,
  142
  ],
  "bit0_0":[
  646,
  651,
  112,
  112
  ],
  "chunk2":[
  762,
  651,
  36,
  48
  ],
  "chunk0":[
  802,
  651,
  37,
  44
  ],
  "chunk3":[
  843,
  651,
  32,
  44
  ],
  "chunk1":[
  879,
  651,
  34,
  36
  ],
  "shard5":[
  917,
  651,
  18,
  25
  ],
  "shard2":[
  939,
  651,
  12,
  21
  ],
  "shard8":[
  955,
  651,
  14,
  21
  ],
  "shard3":[
  973,
  651,
  11,
  20
  ],
  "shard7":[
  988,
  651,
  15,
  20
  ],
  "shard0":[
  1007,
  651,
  11,
  19
  ],
  "shard4":[
  1022,
  651,
  13,
  19
  ],
  "shard6":[
  1039,
  651,
  11,
  19
  ],
  "shard1":[
  1054,
  651,
  13,
  18
  ]
  },
  "giants/stalk-flesh":{
  "spike":[
  0,
  0,
  382,
  603
  ],
  "base":[
  0,
  607,
  582,
  298
  ],
  "link":[
  0,
  909,
  289,
  203
  ],
  "ball":[
  293,
  909,
  189,
  190
  ],
  "dome":[
  0,
  1116,
  206,
  133
  ],
  "back":[
  210,
  1116,
  159,
  64
  ]
  },
  "giants/stalk-lava":{
  "spike":[
  0,
  0,
  382,
  603
  ],
  "base":[
  0,
  607,
  582,
  298
  ],
  "link":[
  0,
  909,
  289,
  203
  ],
  "ball":[
  293,
  909,
  189,
  190
  ],
  "dome":[
  0,
  1116,
  206,
  133
  ],
  "back":[
  210,
  1116,
  159,
  64
  ]
  },
  "giants/spine":{
  "body0":[
  0,
  0,
  169,
  673
  ],
  "crack0_1":[
  173,
  0,
  169,
  673
  ],
  "crack0_2":[
  346,
  0,
  169,
  673
  ],
  "crack0_3":[
  519,
  0,
  169,
  670
  ],
  "crack2_3":[
  692,
  0,
  174,
  666
  ],
  "body2":[
  870,
  0,
  174,
  662
  ],
  "crack2_1":[
  0,
  677,
  174,
  662
  ],
  "crack2_2":[
  178,
  677,
  174,
  662
  ],
  "body1":[
  356,
  677,
  155,
  654
  ],
  "crack1_1":[
  515,
  677,
  155,
  654
  ],
  "crack1_2":[
  674,
  677,
  155,
  654
  ],
  "crack1_3":[
  833,
  677,
  155,
  647
  ],
  "bit2_4":[
  992,
  677,
  48,
  203
  ],
  "bit2_0":[
  0,
  1343,
  174,
  188
  ],
  "bit2_2":[
  178,
  1343,
  105,
  171
  ],
  "bit0_0":[
  287,
  1343,
  169,
  157
  ],
  "bit0_4":[
  460,
  1343,
  41,
  154
  ],
  "bit1_0":[
  505,
  1343,
  155,
  149
  ],
  "bit1_1":[
  664,
  1343,
  122,
  144
  ],
  "bit2_1":[
  790,
  1343,
  113,
  135
  ],
  "bit1_2":[
  907,
  1343,
  104,
  133
  ],
  "bit1_4":[
  1015,
  1343,
  50,
  133
  ],
  "bit0_2":[
  0,
  1535,
  86,
  132
  ],
  "bit0_1":[
  90,
  1535,
  106,
  131
  ],
  "bit1_3":[
  200,
  1535,
  75,
  130
  ],
  "bit0_3":[
  279,
  1535,
  72,
  117
  ],
  "bit2_3":[
  355,
  1535,
  28,
  101
  ],
  "chunk0":[
  387,
  1535,
  25,
  29
  ],
  "chunk1":[
  416,
  1535,
  26,
  25
  ],
  "chunk2":[
  446,
  1535,
  23,
  25
  ],
  "shard3":[
  473,
  1535,
  15,
  24
  ],
  "shard0":[
  492,
  1535,
  23,
  23
  ],
  "shard2":[
  519,
  1535,
  17,
  22
  ],
  "chunk3":[
  540,
  1535,
  24,
  20
  ],
  "shard1":[
  568,
  1535,
  19,
  19
  ],
  "shard4":[
  591,
  1535,
  20,
  17
  ],
  "shard5":[
  615,
  1535,
  18,
  16
  ],
  "shard6":[
  637,
  1535,
  16,
  14
  ],
  "shard7":[
  657,
  1535,
  13,
  14
  ],
  "shard8":[
  674,
  1535,
  12,
  13
  ]
  },
  "giants/tooth":{
  "tooth0":[
  0,
  0,
  140,
  812
  ],
  "tooth1":[
  0,
  816,
  190,
  649
  ]
  },
  "giants/root":{
  "root4":[
  0,
  0,
  236,
  573
  ],
  "root5":[
  240,
  0,
  235,
  569
  ],
  "root6":[
  479,
  0,
  235,
  569
  ],
  "root7":[
  718,
  0,
  235,
  569
  ],
  "root8":[
  0,
  577,
  235,
  569
  ],
  "root9":[
  239,
  577,
  235,
  569
  ],
  "root10":[
  478,
  577,
  235,
  569
  ],
  "root11":[
  717,
  577,
  236,
  569
  ],
  "root12":[
  0,
  1150,
  236,
  569
  ],
  "root13":[
  240,
  1150,
  235,
  569
  ],
  "root14":[
  479,
  1150,
  236,
  569
  ],
  "root15":[
  719,
  1150,
  236,
  569
  ],
  "root3":[
  0,
  1723,
  217,
  483
  ],
  "root2":[
  221,
  1723,
  224,
  303
  ],
  "root1":[
  449,
  1723,
  225,
  220
  ],
  "root0":[
  678,
  1723,
  236,
  162
  ]
  },
  "giants/column":{
  "col18":[
  0,
  0,
  189,
  344
  ],
  "col17":[
  193,
  0,
  189,
  326
  ],
  "col19":[
  386,
  0,
  189,
  312
  ],
  "col20":[
  579,
  0,
  188,
  309
  ],
  "col22":[
  771,
  0,
  174,
  299
  ],
  "col25":[
  0,
  348,
  161,
  299
  ],
  "col26":[
  165,
  348,
  161,
  297
  ],
  "col21":[
  330,
  348,
  176,
  294
  ],
  "col27":[
  510,
  348,
  160,
  293
  ],
  "col28":[
  674,
  348,
  155,
  292
  ],
  "col29":[
  833,
  348,
  155,
  292
  ],
  "col23":[
  0,
  651,
  170,
  291
  ],
  "col24":[
  174,
  651,
  165,
  291
  ],
  "col16":[
  343,
  651,
  184,
  290
  ],
  "col15":[
  531,
  651,
  180,
  257
  ],
  "col14":[
  715,
  651,
  175,
  238
  ],
  "col13":[
  894,
  651,
  172,
  215
  ],
  "col12":[
  0,
  946,
  162,
  189
  ],
  "col11":[
  166,
  946,
  155,
  162
  ],
  "col10":[
  325,
  946,
  150,
  129
  ],
  "col9":[
  479,
  946,
  147,
  116
  ],
  "col8":[
  630,
  946,
  137,
  111
  ],
  "col7":[
  771,
  946,
  131,
  95
  ],
  "col6":[
  906,
  946,
  116,
  82
  ],
  "col5":[
  0,
  1139,
  97,
  67
  ],
  "col4":[
  101,
  1139,
  86,
  62
  ],
  "col3":[
  191,
  1139,
  63,
  47
  ],
  "col2":[
  258,
  1139,
  45,
  36
  ],
  "col1":[
  307,
  1139,
  30,
  23
  ]
  },
  "wings/goshawk":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/swift":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "wings/aeon":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "giants/leviathan":{
  "cabeza":[
  0,
  0,
  905,
  633
  ],
  "05-cintura":[
  909,
  0,
  518,
  483
  ],
  "02-nuca":[
  1431,
  0,
  582,
  479
  ],
  "04-torax":[
  0,
  637,
  483,
  462
  ],
  "antebrazo":[
  487,
  637,
  572,
  451
  ],
  "01-garganta":[
  1063,
  637,
  373,
  428
  ],
  "03-pecho":[
  1440,
  637,
  609,
  426
  ],
  "06-vientre":[
  0,
  1103,
  538,
  423
  ],
  "cabeza-luz":[
  542,
  1103,
  698,
  402
  ],
  "hombro":[
  1244,
  1103,
  540,
  392
  ],
  "10-aleta-caudal":[
  0,
  1530,
  650,
  384
  ],
  "07-pedunculo":[
  654,
  1530,
  387,
  374
  ],
  "05-cintura-luz":[
  1045,
  1530,
  262,
  366
  ],
  "garra":[
  1311,
  1530,
  336,
  343
  ],
  "06-vientre-luz":[
  1651,
  1530,
  420,
  331
  ],
  "mandibula":[
  0,
  1918,
  369,
  323
  ],
  "corriente":[
  0,
  2245,
  2172,
  300
  ],
  "04-torax-luz":[
  0,
  2549,
  187,
  297
  ],
  "10-aleta-caudal-luz":[
  191,
  2549,
  472,
  289
  ],
  "hombro-fondo":[
  667,
  2549,
  252,
  286
  ],
  "burbuja":[
  923,
  2549,
  250,
  250
  ],
  "08-curva":[
  1177,
  2549,
  291,
  236
  ],
  "garra-fondo":[
  1472,
  2549,
  284,
  229
  ],
  "09-extremo":[
  1760,
  2549,
  333,
  222
  ],
  "07-pedunculo-luz":[
  0,
  2850,
  304,
  222
  ],
  "antebrazo-fondo":[
  308,
  2850,
  313,
  214
  ],
  "roca0":[
  625,
  2850,
  127,
  180
  ],
  "roca1":[
  756,
  2850,
  162,
  180
  ],
  "03-pecho-luz":[
  922,
  2850,
  215,
  172
  ],
  "roca2":[
  1141,
  2850,
  180,
  168
  ],
  "08-curva-luz":[
  1325,
  2850,
  131,
  166
  ],
  "roca3":[
  1460,
  2850,
  180,
  158
  ],
  "roca4":[
  1644,
  2850,
  180,
  145
  ],
  "02-nuca-luz":[
  1828,
  2850,
  311,
  133
  ],
  "01-garganta-luz":[
  0,
  3076,
  197,
  129
  ],
  "09-extremo-luz":[
  201,
  3076,
  149,
  99
  ]
  },
  "wings/umbra":{
  "r0":[
  0,
  0,
  195,
  117
  ],
  "r1":[
  0,
  121,
  195,
  117
  ],
  "r2":[
  0,
  242,
  195,
  117
  ],
  "r3":[
  0,
  363,
  195,
  117
  ],
  "r4":[
  0,
  484,
  195,
  117
  ],
  "r5":[
  0,
  605,
  195,
  117
  ],
  "r6":[
  0,
  726,
  195,
  117
  ]
  },
  "giants/umbra-glow":{
  "l0":[
  0,
  0,
  195,
  117
  ],
  "l1":[
  195,
  0,
  195,
  117
  ],
  "l2":[
  390,
  0,
  195,
  117
  ],
  "l3":[
  585,
  0,
  195,
  117
  ],
  "l4":[
  780,
  0,
  195,
  117
  ],
  "l5":[
  975,
  0,
  195,
  117
  ],
  "l6":[
  1170,
  0,
  195,
  117
  ]
  },
  "giants/icicle-crystal":{
  "body0":[
  0,
  0,
  112,
  647
  ],
  "body1":[
  116,
  0,
  230,
  646
  ],
  "body2":[
  350,
  0,
  181,
  644
  ],
  "bit0_3":[
  535,
  0,
  17,
  263
  ],
  "bit1_0":[
  556,
  0,
  230,
  196
  ],
  "bit2_0":[
  790,
  0,
  181,
  192
  ],
  "bit1_1":[
  0,
  651,
  161,
  179
  ],
  "bit1_2":[
  165,
  651,
  92,
  177
  ],
  "bit2_1":[
  261,
  651,
  132,
  175
  ],
  "bit1_3":[
  397,
  651,
  43,
  173
  ],
  "bit2_3":[
  444,
  651,
  21,
  169
  ],
  "bit2_2":[
  469,
  651,
  44,
  161
  ],
  "bit0_2":[
  517,
  651,
  29,
  160
  ],
  "bit2_4":[
  550,
  651,
  31,
  146
  ],
  "bit0_1":[
  585,
  651,
  57,
  142
  ],
  "bit0_0":[
  646,
  651,
  112,
  112
  ],
  "chunk2":[
  762,
  651,
  36,
  48
  ],
  "chunk0":[
  802,
  651,
  37,
  44
  ],
  "chunk3":[
  843,
  651,
  32,
  44
  ],
  "chunk1":[
  879,
  651,
  34,
  36
  ],
  "shard5":[
  917,
  651,
  18,
  25
  ],
  "shard2":[
  939,
  651,
  12,
  21
  ],
  "shard8":[
  955,
  651,
  14,
  21
  ],
  "shard3":[
  973,
  651,
  11,
  20
  ],
  "shard7":[
  988,
  651,
  15,
  20
  ],
  "shard0":[
  1007,
  651,
  11,
  19
  ],
  "shard4":[
  1022,
  651,
  13,
  19
  ],
  "shard6":[
  1039,
  651,
  11,
  19
  ],
  "shard1":[
  1054,
  651,
  13,
  18
  ]
  },
  "giants/spine-rock":{
  "body0":[
  0,
  0,
  169,
  673
  ],
  "crack0_1":[
  173,
  0,
  169,
  673
  ],
  "crack0_2":[
  346,
  0,
  169,
  673
  ],
  "crack0_3":[
  519,
  0,
  169,
  670
  ],
  "crack2_3":[
  692,
  0,
  174,
  666
  ],
  "body2":[
  870,
  0,
  174,
  662
  ],
  "crack2_1":[
  0,
  677,
  174,
  662
  ],
  "crack2_2":[
  178,
  677,
  174,
  662
  ],
  "body1":[
  356,
  677,
  155,
  654
  ],
  "crack1_1":[
  515,
  677,
  155,
  654
  ],
  "crack1_2":[
  674,
  677,
  155,
  654
  ],
  "crack1_3":[
  833,
  677,
  155,
  647
  ],
  "bit2_4":[
  992,
  677,
  48,
  203
  ],
  "bit2_0":[
  0,
  1343,
  174,
  188
  ],
  "bit2_2":[
  178,
  1343,
  105,
  171
  ],
  "bit0_0":[
  287,
  1343,
  169,
  157
  ],
  "bit0_4":[
  460,
  1343,
  41,
  154
  ],
  "bit1_0":[
  505,
  1343,
  155,
  149
  ],
  "bit1_1":[
  664,
  1343,
  122,
  144
  ],
  "bit2_1":[
  790,
  1343,
  113,
  135
  ],
  "bit1_2":[
  907,
  1343,
  104,
  133
  ],
  "bit1_4":[
  1015,
  1343,
  50,
  133
  ],
  "bit0_2":[
  0,
  1535,
  86,
  132
  ],
  "bit0_1":[
  90,
  1535,
  106,
  131
  ],
  "bit1_3":[
  200,
  1535,
  75,
  130
  ],
  "bit0_3":[
  279,
  1535,
  72,
  117
  ],
  "bit2_3":[
  355,
  1535,
  28,
  101
  ],
  "chunk0":[
  387,
  1535,
  25,
  29
  ],
  "chunk1":[
  416,
  1535,
  26,
  25
  ],
  "chunk2":[
  446,
  1535,
  23,
  25
  ],
  "shard3":[
  473,
  1535,
  15,
  24
  ],
  "shard0":[
  492,
  1535,
  23,
  23
  ],
  "shard2":[
  519,
  1535,
  17,
  22
  ],
  "chunk3":[
  540,
  1535,
  24,
  20
  ],
  "shard1":[
  568,
  1535,
  19,
  19
  ],
  "shard4":[
  591,
  1535,
  20,
  17
  ],
  "shard5":[
  615,
  1535,
  18,
  16
  ],
  "shard6":[
  637,
  1535,
  16,
  14
  ],
  "shard7":[
  657,
  1535,
  13,
  14
  ],
  "shard8":[
  674,
  1535,
  12,
  13
  ]
  },
  "giants/mid-01":{
  "p0":[
  0,
  0,
  284,
  155
  ],
  "p1":[
  0,
  159,
  230,
  124
  ],
  "p2":[
  0,
  287,
  116,
  116
  ]
  },
  "giants/mid-02":{
  "p0":[
  0,
  0,
  297,
  203
  ],
  "p2":[
  0,
  207,
  110,
  110
  ],
  "p1":[
  0,
  321,
  240,
  84
  ]
  },
  "giants/mid-03":{
  "p0":[
  0,
  0,
  294,
  151
  ],
  "p1":[
  0,
  155,
  151,
  148
  ],
  "p2":[
  155,
  155,
  131,
  49
  ]
  },
  "giants/mid-04":{
  "p0":[
  0,
  0,
  344,
  145
  ],
  "p1":[
  0,
  149,
  182,
  141
  ],
  "p2":[
  186,
  149,
  112,
  115
  ]
  },
  "giants/mid-05":{
  "p0":[
  0,
  0,
  309,
  160
  ],
  "p1":[
  0,
  164,
  163,
  147
  ],
  "p2":[
  167,
  164,
  99,
  40
  ]
  },
  "giants/mid-06":{
  "p0":[
  0,
  0,
  284,
  184
  ],
  "p1":[
  0,
  188,
  201,
  85
  ],
  "p2":[
  205,
  188,
  68,
  69
  ]
  },
  "giants/mid-07":{
  "p0":[
  0,
  0,
  350,
  168
  ],
  "p1":[
  0,
  172,
  218,
  150
  ],
  "p2":[
  222,
  172,
  99,
  58
  ]
  },
  "giants/mid-08":{
  "p1":[
  0,
  0,
  213,
  217
  ],
  "p0":[
  0,
  221,
  297,
  206
  ],
  "p2":[
  0,
  431,
  115,
  125
  ]
  },
  "giants/mid-09":{
  "p0":[
  0,
  0,
  341,
  168
  ],
  "p1":[
  0,
  172,
  184,
  147
  ],
  "p2":[
  188,
  172,
  153,
  55
  ]
  },
  "giants/mid-10":{
  "p1":[
  0,
  0,
  208,
  172
  ],
  "p0":[
  0,
  176,
  300,
  153
  ],
  "p2":[
  0,
  333,
  122,
  134
  ]
  },
  "giants/mid-11":{
  "p0":[
  0,
  0,
  322,
  179
  ],
  "p1":[
  0,
  183,
  229,
  90
  ],
  "p2":[
  233,
  183,
  76,
  72
  ]
  },
  "giants/mid-12":{
  "p0":[
  0,
  0,
  281,
  202
  ],
  "p1":[
  0,
  206,
  204,
  107
  ],
  "p2":[
  0,
  317,
  102,
  103
  ]
  },
  "giants/mid-13":{
  "p0":[
  0,
  0,
  300,
  185
  ],
  "p1":[
  0,
  189,
  166,
  122
  ],
  "p2":[
  170,
  189,
  109,
  109
  ]
  },
  "giants/mid-14":{
  "p0":[
  0,
  0,
  312,
  162
  ],
  "p1":[
  0,
  166,
  157,
  161
  ],
  "p2":[
  161,
  166,
  107,
  66
  ]
  },
  "giants/mid-15":{
  "p1":[
  0,
  0,
  229,
  196
  ],
  "p0":[
  0,
  200,
  384,
  151
  ],
  "p2":[
  0,
  355,
  149,
  38
  ]
  },
  "giants/mid-16":{
  "p0":[
  0,
  0,
  281,
  228
  ],
  "p1":[
  0,
  232,
  232,
  227
  ],
  "p2":[
  0,
  463,
  136,
  115
  ]
  },
  "giants/mid-17":{
  "p0":[
  0,
  0,
  278,
  168
  ],
  "p1":[
  0,
  172,
  169,
  147
  ],
  "p2":[
  0,
  323,
  137,
  109
  ]
  },
  "giants/mid-18":{
  "p1":[
  0,
  0,
  176,
  162
  ],
  "p0":[
  0,
  166,
  316,
  150
  ],
  "p2":[
  0,
  320,
  123,
  104
  ]
  },
  "giants/mid-19":{
  "p0":[
  0,
  0,
  338,
  151
  ],
  "p1":[
  0,
  155,
  160,
  92
  ],
  "p2":[
  164,
  155,
  103,
  72
  ]
  },
  "giants/mid-20":{
  "p0":[
  0,
  0,
  281,
  216
  ],
  "p2":[
  0,
  220,
  102,
  104
  ],
  "p1":[
  0,
  328,
  180,
  61
  ]
  },
  "giants/mid-21":{
  "p1":[
  0,
  0,
  195,
  202
  ],
  "p0":[
  0,
  206,
  372,
  158
  ],
  "p2":[
  0,
  368,
  115,
  93
  ]
  },
  "giants/mid-22":{
  "p0":[
  0,
  0,
  319,
  212
  ],
  "p1":[
  0,
  216,
  225,
  128
  ],
  "p2":[
  229,
  216,
  75,
  75
  ]
  },
  "giants/mid-23":{
  "p0":[
  0,
  0,
  356,
  181
  ],
  "p1":[
  0,
  185,
  196,
  110
  ],
  "p2":[
  200,
  185,
  120,
  67
  ]
  },
  "giants/mid-24":{
  "p0":[
  0,
  0,
  300,
  161
  ],
  "p1":[
  0,
  165,
  166,
  157
  ],
  "p2":[
  170,
  165,
  104,
  104
  ]
  },
  "giants/cannons":{
  "barrel05":[
  0,
  0,
  230,
  94
  ],
  "barrel04":[
  234,
  0,
  230,
  92
  ],
  "base09":[
  468,
  0,
  172,
  92
  ],
  "base05":[
  644,
  0,
  169,
  91
  ],
  "base08":[
  817,
  0,
  172,
  91
  ],
  "base07":[
  0,
  98,
  164,
  90
  ],
  "base10":[
  168,
  98,
  172,
  90
  ],
  "base11":[
  344,
  98,
  170,
  90
  ],
  "barrel09":[
  518,
  98,
  224,
  89
  ],
  "base02":[
  746,
  98,
  166,
  88
  ],
  "base03":[
  916,
  98,
  166,
  88
  ],
  "base12":[
  0,
  192,
  172,
  88
  ],
  "base01":[
  176,
  192,
  166,
  87
  ],
  "base04":[
  346,
  192,
  168,
  87
  ],
  "base06":[
  518,
  192,
  169,
  86
  ],
  "barrel03":[
  691,
  192,
  231,
  84
  ],
  "barrel07":[
  0,
  284,
  224,
  84
  ],
  "barrel11":[
  228,
  284,
  222,
  84
  ],
  "barrel06":[
  454,
  284,
  230,
  83
  ],
  "barrel10":[
  688,
  284,
  222,
  82
  ],
  "barrel12":[
  0,
  372,
  223,
  82
  ],
  "barrel01":[
  227,
  372,
  228,
  80
  ],
  "barrel02":[
  459,
  372,
  226,
  79
  ],
  "barrel08":[
  689,
  372,
  222,
  75
  ],
  "lid03":[
  915,
  372,
  47,
  48
  ],
  "iris03":[
  966,
  372,
  43,
  44
  ],
  "pupil03":[
  1013,
  372,
  10,
  37
  ]
  },
  "sheets/glass":{
  "foe_glass-custodio":[
  0,
  0,
  290,
  200
  ],
  "foe_glass-avispa":[
  294,
  0,
  200,
  124
  ],
  "foe_glass-lanza":[
  498,
  0,
  250,
  120
  ]
  }
  };

  // Where the pictures are. In development they are read from src/art. The finished game brings them in art/*.js,
  // because a page opened with a double click cannot read the pixels of a loose picture.
  const loose = globalThis.ART; const load = async name => { const i = new Image(); i.src = loose ? loose[name] : `/src/art/${name}.webp`; await i.decode(); return i; };
  // One that may not be needed: it comes, but it is not opened until it is drawn. There are ninety-two ships.
  const closed = name => new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = loose ? loose[name] : `/src/art/${name}.webp`; });
  const frame = file => (loose ? 'art/interface/' : '/src/art/interface/') + file;
  // The picture of a stage, for the Developer screen (scripts/previews.mjs).
  const preview = kind => (loose ? 'art/previews/' : '/src/art/previews/') + kind + '.webp';
  // The painted backdrop of a region, for a screen outside the action.
  const backdrop = n => loose ? loose['backdrops/' + n] : `/src/art/backdrops/${n}.webp`;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  // The seven pictures of each ship that rolls, from its belly to its back. They are cut when the ship is chosen: there are many.
  const rolls = {};
  // Every drawing as three canvases: `a` colour, `n` direction of the surface, `e` glow.
  async function loadPieces() {
    const raw = {}, files = Object.keys(where$1).filter(f => !f.startsWith('giants/')), sheets = await Promise.all(files.map(f => f.startsWith('wings/') ? closed(f) : load(f)));
    files.forEach((file, i) => { if (file.startsWith('wings/')) rolls[file.slice(6)] = () => Object.values(split(sheets[i], where$1[file])); else Object.assign(raw, split(sheets[i], where$1[file])); }); return keep(raw);
  }
  function split(sheet, list) {
      const raw = {}, H = sheet.height / 3;
      for (const [id, [x, y, w, h]] of Object.entries(list)) {
        const cut = (panel, mask) => { const c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: panel !== 1 }); k.drawImage(sheet, x, y + panel * H, w, h, 0, 0, w, h); if (mask) { k.globalCompositeOperation = 'destination-in'; k.drawImage(sheet, x, y, w, h, 0, 0, w, h); } return c; };
        raw[id] = { a: cut(0), n: cut(1, true), e: solid$1(cut(2), cut(0)) };
      }
    return raw;
  }
  // A file that is only read when it is needed: in the finished game, a script that leaves its pictures in ART.
  const script = file => new Promise((done, fail) => { const s = document.createElement('script'); s.src = `art/${file}.js`; s.onload = done; s.onerror = fail; document.head.append(s); });
  // One of the giants (draw/giants.js).
  const bring = async file => Object.values(await bringAll(file))[0];
  // All the pieces of a file, by name (draw/rig-show.js).
  // A sheet of only colour, as it is, with where each piece is in it (draw/leviathan-show.js).
  const bringSheet = async file => { if (loose && !loose[file]) await script(file); const i = await load(file); if (loose) delete loose[file]; return { sheet: i, at: where$1[file] }; };
  const bringAll = async file => { if (loose && !loose[file]) await script(file); const i = await load(file); if (loose) delete loose[file]; return split(i, where$1[file]); };
  // The same, for something that is only in some places: it gives a function that gives its pieces, or null until they are here (shelf.js).
  const lent = (file, cut) => brought(() => bringAll(file), cut);
  // The glow picture is opaque where the drawing is solid, so a drawing hides the light behind it.
  function solid$1(e, a) { const k = e.getContext('2d'), d = k.getImageData(0, 0, e.width, e.height), m = a.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 0; i < m.length; i += 4) d.data[i + 3] = Math.max(m[i + 3], Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 1.4)); k.putImageData(d, 0, 0); return e; }
  // The pieces of a side-scrolling stage weigh a lot, so they come when they are needed and only one place stays. Null until they are ready.
  const NAMES = [...['top', 'bottom'].flatMap(s => Array.from({ length: 12 }, (_, i) => s + i)), ...Array.from({ length: 7 }, (_, i) => 'prop' + i), 'base', 'barrel', 'core', 'rotor', 'gate', 'tiles'], EYE$1 = ['iris', 'pupil', 'lid'];
  // The avenue of the temple (avenue.js): only its colour is used.
  const CITY$1 = ['sky', 'inner', 'portal', ...[4, 'torre', 4, 'templo', 3, 'hito', 4, 'ruina', 3, 'distrito'].flatMap((n, i, all) => typeof n === 'number' ? Array.from({ length: n }, (_, k) => all[i + 1] + k) : []), 'transito', 'muro', 'vano', 'inicio', 'fin', 'escalera', 'cornisa', 'base0', 'base2'];
  // The stages that are one drawing (strip.js): their floor and their ceiling are not modules. Of the walls and the backdrop only the colour is used. `OWN`: what moves in each one, by the same author; `BARE`: the same, only its colour.
  const FEW = ['base', 'barrel', 'core', 'rotor', 'gate'], YARD = ['iman', 'cuchilla', 'bala', 'recurso', 'eslabon', 'rodillo', ...['soporte', 'cabezal', 'izquierda', 'derecha', 'eslabon', 'canto', 'frontal'].map(n => 'gancho-' + n)], OWN$1 = {
    '02': ['boca', 'colmillo-jefe'], '04': ['colmillo-jefe'], // two that are others in new colours (data/strip.js)
    '01': YARD, '05': ['sierra', 'soporte', 'colmillo-jefe'], '06': ['boca', 'colmillo-jefe'], '09': [], '07': ['rotor', 'roseta', 'nudo', 'mandibula', 'zarza0', 'zarza1', 'garfio', 'cepa', 'corte', 'rama0', 'rama1', 'rama2'], '10': ['rotor', 'dedo', 'zocalo', 'vastago', 'emisor', 'prensa', 'cartucho', 'colmillo-jefe'],
    '11': ['rotor', 'sifon', 'morena', 'vertebra', 'bloque', 'espina'], '12': ['rotor', 'soporte', 'vastago', 'piston', 'pinza', 'eslabon', 'emisor', 'bloque', 'mandibula', 'esquirla', 'fragmento'] }, BARE = { '02': ['ciudad', 'aspas', 'plasma0', 'plasma1', 'plasma2', 'plasma3'], '06': ['ciudad', 'aspas', 'plasma0', 'plasma1', 'plasma2', 'plasma3'], '07': ['glicinia', 'hoja', 'arboleda'], '10': ['arca', 'reliquia', 'bateria'], '11': ['algas'] };
  // The flesh (gullet-show.js): its pieces, its backdrops, what holds its heart and its eyes, all only in colour; and its cannon, with its own eye.
  const FLESH = [...Object.keys(data.GULLET.pieces), ...data.GULLET.far, ...new Set(data.GULLET.arena.links.map(l => l.n)), 'escombros', 'ojo', 'ojo-iris', ...Object.keys(data.GULLET.skins).map(n => 'parpado-' + n)];
  // The sky city (zenith-show.js): its buildings, its towers and what flies between them, only in colour.
  const SKY = [...Object.keys(data.ZENITH.pieces), ...data.ZENITH.far];
  // The crystal desert (glass-show.js): its sand, its crystals, its colossi, its two skies and the pieces of its boss, only in colour.
  const SANDS = [...Object.keys(data.GLASS_MAP.pieces), ...Object.keys(data.GLASS_MAP.bands), 'mar', 'noche'];
  let held = null; const forget = () => { const was = held; held = null; free(was?.list); }; const PALE = '#c4c2ca';
  function stages(art) {
    if (held?.art === art) return held.list; forget(); if (!art) return null; const now = held = { art, list: null }, names = art === '03' ? [...FEW, ...EYE$1] : art === '13' || art === '14' ? FEW : data.STRIPS[art] ? [...new Set([...FEW, ...OWN$1[art]])] : NAMES, bare = art === '03' ? FLESH : art === '13' ? SKY : art === '14' ? SANDS : art === '08' ? CITY$1 : data.STRIPS[art] ? ['cielo', ...Object.keys(data.STRIPS[art].parts), ...BARE[art] || []] : [], path = n => `stages/${art}/${n}`;
    const bring = !loose || loose[path('core')] ? Promise.resolve() : script('stages/' + art);
    bring.then(() => Promise.all([...names, ...bare].map(n => load(path(n))))).then(list => { if (loose) for (const n of [...names, ...bare]) delete loose[path(n)]; if (held !== now) return; now.list = Object.fromEntries(names.map((n, i) => [n, threefold(list[i], art === '08' && /^(top|bottom|prop|tiles)/.test(n), art, !!data.STRIPS[art] && !OWN$1[art].includes(n))])); now.list.bare = Object.fromEntries(bare.map((n, i) => [n, list[names.length + i]])); }, () => { if (held === now) held = null; }); return null;
  }
  // A flat surface, because the drawing already has its light, and the glow of what is brightest in it. Of `pale` marble, only its lamps shine, and it is a little darker, so that it keeps its detail.
  // How much what is brightest shines in the stages of strip.js: with more, their amber would turn red.
  // What is left there of the old set has the tint of the new pieces (TINT, in scripts/yards.py).
  const TINT$2 = { '01': [.94, .92, .9], '09': [.84, 1, 1], '12': [.98, .92, .92] }, calm = art => k => { const d = k.getImageData(0, 0, k.canvas.width, k.canvas.height), q = d.data; for (let n = 0; n < q.length; n += 4) for (let c = 0; c < 3; c++) q[n + c] *= TINT$2[art][c]; k.putImageData(d, 0, 0); };
  const GLOWS = { '02': '#3a3634', '03': '#3a3434', '04': '#343034', '05': '#303234', '06': '#3a3634', '09': '#363636', '01': '#3c4040', '07': '#363a36', '10': '#363638', '11': '#363a3a', '12': '#3c3a3a', '13': '#3a3c40', '14': '#3c3638' };
  function threefold(i, pale, art, old) { const make = paint => { const c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); paint?.(k); return c; }; return { a: make(pale ? k => { k.globalCompositeOperation = 'multiply'; k.fillStyle = PALE; k.fillRect(0, 0, i.width, i.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(i, 0, 0); } : TINT$2[art] && old ? calm(art) : null), n: make(k => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, i.width, i.height); }), e: make(pale ? k => { const d = k.getImageData(0, 0, i.width, i.height), q = d.data; for (let n = 0; n < q.length; n += 4) { const u = Math.max(0, (q[n] * .3 + q[n + 1] * .59 + q[n + 2] * .11 - 228) / 27) * .6; q[n] *= u; q[n + 1] *= u; q[n + 2] *= u; } k.putImageData(d, 0, 0); } : k => { k.globalCompositeOperation = 'multiply'; for (let n = 0; n < 3; n++) k.drawImage(i, 0, 0); k.fillStyle = GLOWS[art] || '#a0a0a0'; k.fillRect(0, 0, i.width, i.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(i, 0, 0); }) }; }

  // Movement for the scenery: fire that burns, energy that runs, crystals with a light inside, and flesh that breathes.
  // The frames are painted once at the start from the still drawing, and they repeat without a jump.
  const TURN$1 = Math.PI * 2, clamp$2 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  // `boxes`: where the flames are, as parts of the picture: left, right, bottom. `sway`: how much they move.
  const LIFE = {
    torch: { kind: 'fire', boxes: [[.13, .5, .77], [.54, .92, .62]], sway: 5 }, bluetorch: { kind: 'fire', boxes: [[.12, .5, .8], [.54, .92, .66]], sway: 5 },
    geyser: { kind: 'fire', boxes: [[0, 1, .66]], sway: 4 }, geyser2: { kind: 'fire', boxes: [[0, 1, .68]], sway: 5 }, boiler: { kind: 'fire', boxes: [[0, .48, .34], [.52, 1, .34]], sway: 5, energy: true },
    coil: { kind: 'energy', step: 44 }, tube: { kind: 'energy', step: 52 }, column: { kind: 'energy', step: 60 }, column2: { kind: 'energy', step: 60 }, roots: { kind: 'energy', step: 80 },
    crystals: { kind: 'crystal' }, amethyst: { kind: 'crystal' }, ruins: { kind: 'crystal' }, obelisk: { kind: 'crystal' }, pillarcrystal: { kind: 'crystal' }, icicles: { kind: 'crystal' }, spikes: { kind: 'crystal' }, gemrock: { kind: 'crystal' }, bluecube: { kind: 'crystal' }, cube: { kind: 'crystal' },
    islebig: { kind: 'crystal' }, islemid: { kind: 'crystal' }, pedestal: { kind: 'crystal' }, pedestal2: { kind: 'crystal' }, gemfloat: { kind: 'crystal' }, glasspillar: { kind: 'energy', step: 44 }, glasspillar2: { kind: 'energy', step: 44 }, arch: { kind: 'crystal' }, gemfloor: { kind: 'crystal' }, gemceil: { kind: 'crystal' },
    roe: { kind: 'breath' }, tumour: { kind: 'breath' }, cellgold: { kind: 'breath' }, cellviolet: { kind: 'breath' }, glowcell: { kind: 'breath' }, strands: { kind: 'breath' }, glands: { kind: 'breath', drops: [[.2, .74], [.49, .86], [.8, .72]] },
    heart: { kind: 'beat' },
    spiral: { kind: 'energy', step: 44 }, vessel: { kind: 'energy', step: 60 }, monolith: { kind: 'energy', step: 70 }, gemarch: { kind: 'crystal' }, ruinisle: { kind: 'crystal' }, gemmine: { kind: 'crystal' }, drillrock: { kind: 'breath' }, clutch: { kind: 'breath' }, drip: { kind: 'breath', drops: [[.5, .9]] }, reactor: { kind: 'breath' },
  };
  // The large pieces of each place: four, standing (pNN_1), small (pNN_1s) or hanging (pNN_1h). What does not say how it moves, breathes.
  const SETS = { '01': ['energy', '#59dcff'], '02': ['breath', '#ff9a3c'], '03': ['breath', '#ffb03c'], '04': ['crystal', '#a45cff'], '05': ['crystal', '#58c8ff'], '06': ['breath', '#ff7a2a'], '07': ['breath', '#5affd0'], '08': ['breath', '#ffc860'], '09': ['breath', '#ff9a2a'], '10': ['energy', '#ff5ad8'], '11': ['breath', '#5ae0ff'], '12': [null, null] };
  const PROPS = Object.keys(SETS).flatMap(n => [1, 2, 3, 4].map(i => `p${n}_${i}`));
  const PROP_GLOW = Object.fromEntries(PROPS.flatMap(id => { const c = SETS[id.slice(1, 3)][1]; if (!c || id.startsWith('p08') && !id.endsWith('4')) return []; const l = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255 * 1.1); return [[id, [...l, 90]], [id + 's', [...l, 60]], [id + 'h', [...l, 80]]]; }));
  for (const id of PROPS) { const kind = SETS[id.slice(1, 3)][0]; if (kind) LIFE[id] = { kind, step: 56 }; }
  const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height), write = d => { const c = canvas(d.width, d.height); c.getContext('2d').putImageData(d, 0, 0); return c; };
  const copy = d => new ImageData(new Uint8ClampedArray(d.data), d.width, d.height);
  // How much of each point is light: vivid blue, violet or cyan paint, or what already shines.
  function vivid(a, e) { const n = a.data.length / 4, out = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * 4, r = a.data[p], g = a.data[p + 1], b = a.data[p + 2], top = Math.max(r, g, b), sat = top - Math.min(r, g, b); out[i] = a.data[p + 3] > 90 ? clamp$2((sat - 48) / 50) * clamp$2((top - 110) / 70) * (b >= r - 8 && b > g - 30 ? 1 : 0) : 0; out[i] = Math.max(out[i], clamp$2((Math.max(e.data[p], e.data[p + 1], e.data[p + 2]) - 70) / 90) * (e.data[p + 2] > e.data[p] - 20 ? 1 : 0)); } return out; }
  const add = (d, p, r, g, b) => { d[p] += r; d[p + 1] += g; d[p + 2] += b; d[p + 3] = Math.max(d[p + 3], Math.min(255, Math.max(r, g, b))); };
  const PAINT = {
    // Each row of the flame slides sideways, more the higher it is, and the wave climbs.
    fire(a, e, u, { boxes, sway, energy, step = 40 }, glow) {
      const w = a.width, h = a.height, A = copy(a), E = copy(e), t = u * TURN$1;
      for (const [l, r, floor] of boxes) { const x0 = Math.floor(l * w), x1 = Math.ceil(r * w), y1 = Math.floor(floor * h); for (let y = 0; y < y1; y++) { const up = 1 - y / y1, k = Math.min(1, up * 2.2); for (let x = x0; x < x1; x++) { const side = Math.min(1, (x - x0) / 5, (x1 - 1 - x) / 5), dx = (Math.sin(y * .19 + t * 2 + l * 9) * .6 + Math.sin(y * .083 + t + x * .05) * .7) * sway * k * side, dy = Math.sin(x * .16 + y * .06 + t * 2) * sway * .8 * k * side, sx = Math.max(x0, Math.min(x1 - 1, Math.round(x + dx))), sy = Math.max(0, Math.min(y1, Math.round(y + dy))), p = (y * w + x) * 4, q = (sy * w + sx) * 4, z = 1 + .22 * Math.sin(y * .22 + t * 3 + l * 7); for (let i = 0; i < 4; i++) { A.data[p + i] = a.data[q + i]; E.data[p + i] = i < 3 ? e.data[q + i] * z : e.data[q + i]; } } } }
      if (energy) run(E, glow, u, step); return { a: write(A), e: write(E) };
    },
    energy(a, e, u, { step }, glow) { const E = copy(e); run(E, glow, u, step); return { e: write(E) }; },
    // A light that breathes inside, a reflection that crosses, and a star that sparkles on a corner.
    crystal(a, e, u, o, glow) {
      const w = a.width, h = a.height, E = copy(e), d = E.data, t = u * TURN$1, span = (w + h * .55) * 1.9, at = u * span - 20, breath = .5 + .5 * Math.sin(t);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const m = glow[i]; if (m < .06) continue; const p = i * 4, deep = .5 + .5 * Math.sin(x * .09 + y * .13 + t * 2), s = Math.abs(x + y * .55 - at), shine = s < 9 ? (1 - s / 9) ** 2 : 0, k = m * (.12 + .3 * breath * deep), a0 = a.data[p + 3] > 60 ? a.data : e.data; add(d, p, a0[p] * k + shine * m * 190, a0[p + 1] * k + shine * m * 210, a0[p + 2] * k + shine * m * 235); }
      const c = write(E), k = c.getContext('2d'); k.globalCompositeOperation = 'lighter'; o.stars.forEach(([x, y], n) => { const v = Math.sin((u + n / o.stars.length) % 1 * TURN$1 * .5) ** 22; if (v < .04) return; const r = (5 + n % 2 * 3) * v + 1; for (const [dx, dy, z] of [[1, 0, 1], [0, 1, 1.3]]) { const g = k.createLinearGradient(x - dx * r * z, y - dy * r * z, x + dx * r * z, y + dy * r * z); g.addColorStop(0, '#9fdcff00'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#9fdcff00'); k.strokeStyle = g; k.lineWidth = 1.4; k.beginPath(); k.moveTo(x - dx * r * z, y - dy * r * z); k.lineTo(x + dx * r * z, y + dy * r * z); k.stroke(); } }); return { e: c };
    },
    breath(a, e, u, { drops }) {
      const w = a.width, h = a.height, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, z = .75 + .6 * (.5 + .5 * Math.sin(u * TURN$1 + x / w * 5 + y / h * 2)); d[p] *= z; d[p + 1] *= z; d[p + 2] *= z; }
      const c = write(E); if (drops) { const k = c.getContext('2d'); drops.forEach(([x, y], n) => { const v = (u + n * .37) % 1; if (v > .75) return; const q = y * h + v * v * (1 - y) * h * 1.5; k.globalAlpha = Math.min(1, (.75 - v) * 5); k.fillStyle = '#d8ff4a'; k.beginPath(); k.ellipse(x * w, q, 1.5, 3, 0, 0, 7); k.fill(); }); } return { e: c };
    },
    beat(a, e, u) { const w = a.width, h = a.height, hit = v => Math.exp(-(((u - v + 1) % 1) * 9)), k = hit(0) + hit(.22) * .7, z = 1 + k * .045, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, far = Math.abs(x / w - .5) * 1.1, v = 1 + k * .5 + 1.4 * Math.exp(-((((u - far) % 1 + 1) % 1) * 8)); d[p] *= v; d[p + 1] *= v; d[p + 2] *= v; } const grow = c => { const o = canvas(w, h), x = o.getContext('2d'); x.translate(w / 2, h * .6); x.scale(z, z); x.drawImage(c, -w / 2, -h * .6); return o; }; return { a: grow(write(a)), e: grow(write(E)) }; },
  };
  // Bands of light that climb through what is vivid, with a faster flicker over them.
  function run(E, glow, u, step) { const w = E.width, d = E.data; for (let i = 0; i < glow.length; i++) { const m = glow[i]; if (m < .06) continue; const x = i % w, y = (i - x) / w, band = Math.max(0, Math.sin((y / step + u + Math.sin(x * .11) * .06) * TURN$1)) ** 4, spark = Math.max(0, Math.sin((y * .11 - x * .07 + u * 3) * TURN$1 * .5 + x)) ** 12, k = m * (band * .95 + spark * .35); add(d, i * 4, 110 * k, 150 * k, 235 * k); } }
  const FRAMES$1 = { fire: [16, 13], energy: [14, 12], crystal: [30, 9], breath: [16, 7], beat: [16, 13] };
  // The frames of one piece and how many go by each second.
  function animate(r, id) {
    const o = LIFE[id]; if (!o) return { frames: [r], fps: 0 }; const [n, fps] = FRAMES$1[o.kind], a = read(r.a), e = read(r.e), glow = ['fire', 'energy', 'crystal'].includes(o.kind) ? vivid(a, e) : null, stars = [];
    if (o.kind === 'crystal') { const best = []; for (let i = 0; i < glow.length; i++) { const p = i * 4; if (glow[i] > .5) best.push([Math.max(a.data[p + 1] * a.data[p + 3] / 255, e.data[p + 1]) + (i * 7919 % 97) * .5, i % a.width, Math.floor(i / a.width)]); } best.sort((p, q) => q[0] - p[0]); for (const [, x, y] of best) { if (stars.every(s => Math.hypot(s[0] - x, s[1] - y) > a.width * .22)) stars.push([x, y]); if (stars.length > 3) break; } }
    return { frames: Array.from({ length: n }, (_, i) => ({ ...r, ...PAINT[o.kind](a, e, i / n, { ...o, stars }, glow) })), fps };
  }

  // The portals between regions: a window to where they lead, with its colour and its name. The last ones of the story have no name (`bare`), and one of them can be heard (`door`).
  const LAST = '#ffe17c', HIDDEN = '#c65cff', TORN = '#8dff5a', hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const rimOf = o => o.secret ? HIDDEN : o.torn ? TORN : o.to === 'win' ? LAST : PLACES[o.look ?? o.to].rim;
  const nameOf$1 = o => o.call ? lang.tr({ gate: 'Gate', miner: 'Miner', buoy: 'Race buoy', carrier: 'Seed carrier', cutter: 'Rescue cutter', prosperity: 'The Prosperity', archive: 'Floating archive', garden: 'Garden in orbit', temple: 'A very polite beacon', favor: 'A favor', curtains: 'Launch with curtains', emergency: 'Emergency room', corvane: 'After Corvane', down: 'The way out', night: 'A night off', last: 'The last door' }[o.call] || o.call) : o.secret ? '???' : o.to === 'win' ? lang.tr('The Prosperity') : o.name || data.STAGES[o.to].name;
  function createPortalShow({ A, Nn, E, S, energy, ring, line, lamp, puff, X, Y, on }) {
    const say = (text, x, y, size, color) => { for (const k of [A, E]) { k.font = `700 ${size}px "Smooch Sans",sans-serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = size * .26; k.strokeStyle = k === A ? INK : '#000'; k.strokeText(text, x, y); k.fillStyle = color; k.fillText(text, x, y); } };
    const oval = (k, x, y, rx, ry) => { k.beginPath(); k.ellipse(x, y, rx, ry, 0, 0, 6.2832); };
    return (g, time, moving, U) => {
      for (const o of g.portals) {
        if (!on(o.x, o.y, 170)) continue; const u = Math.min(1, o.t / rules.PORTAL.wait), open = u * u * (3 - 2 * u), x = X(o.x), y = Y(o.y), rx = rules.PORTAL.w * 1.12 * open, ry = rules.PORTAL.h * 1.12 * open, rim = rimOf(o), c = hex(rim).map(v => .25 + v * 1.5), held = Math.min(1, (o.held || 0) / rules.PORTAL.hold); if (rx < 1) continue;
        energy.burst(o.secret ? 'violet' : o.torn ? 'green' : o.lane ? 'orange' : o.to === 'win' ? 'gold' : 'cyan', x, y, ry * 1.7, time * .35, .3); for (const k of [A, Nn]) { k.fillStyle = k === A ? '#05060d' : '#8080ff'; oval(k, x, y, rx, ry); k.fill(); }
        // What is seen through it.
        E.save(); oval(E, x, y, rx, ry); E.fillStyle = '#000'; E.fill(); E.clip();
        if (o.secret) { for (let i = 0; i < 22; i++) { const v = (time * .5 + i / 22) % 1, a = i * 2.4 + v * 5, q = 1 - v; line(E, x + Math.cos(a) * q * rx, y + Math.sin(a) * q * ry, x + Math.cos(a + .3) * q * rx * .82, y + Math.sin(a + .3) * q * ry * .82, i % 3 ? '#6a2aa8' : '#ff9cf0', 2.2); } energy.burst('violet', x, y, 26 + Math.sin(time * 5) * 4, -time); }
        else { const p = S.behind[o.to === 'win' ? 0 : o.look ?? o.to].deep, h = ry * 2.5, w = h * p.width / p.height, pan = (Math.sin(time * .22 + o.y) * .5 + .5) * Math.max(0, w - rx * 2.2); E.globalAlpha = .95; E.drawImage(p, x - rx * 1.1 - pan, y - h / 2, w, h); E.globalAlpha = 1; if (o.to === 'win') { const s = S.prosperity, z = rx * 1.9 / s.w; E.drawImage(s.right[0].a, x - s.w * z / 2, y - s.h * z / 2 + Math.sin(time) * 2, s.w * z, s.h * z); } }
        const dark = E.createRadialGradient(x, y, rx * .3, x, y, ry); dark.addColorStop(0, '#00000000'); dark.addColorStop(1, '#000000b0'); E.fillStyle = dark; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); if (held) { E.fillStyle = '#ffffff'; E.globalAlpha = held * .6; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); E.globalAlpha = 1; } E.restore();
        const wide = 1 + Math.sin(time * 3 + o.y) * .015, k = ry / Math.max(1, rx); for (const [w, col, a] of [[9, rim, .28], [4, rim, .95], [1.4, '#ffffff', .95]]) ring(x, y, rx * wide, col, w, 0, 1, k, a); for (let i = 0; i < 3; i++) { const a = ((time * (i % 2 ? -0.35 : .5) + i / 3) % 1 + 1) % 1; ring(x, y, rx * (1.12 + i * .07), rim, 1.6, a, a + .22, k, .8); }
        if (moving && Math.random() < .6) { const a = Math.random() * 6.28; puff({ look: 'spark', x: o.x + Math.cos(a) * rx * 1.5, y: o.y + Math.sin(a) * ry * 1.4, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 90, life: .5, c: rim }); }
        lamp(o.x, o.y, 210, c, .8 * open); if (o.door === 'sound') for (let i = 0; i < 3; i++) { const v = (time * .3 + i / 3) % 1; ring(x, y, rx * (1.3 + v * 1.9), '#ffe6c0', 1.6, 0, 1, k, (1 - v) * .5 * open); } if (u === 1 && !o.bare) { say(nameOf$1(o), x, y - ry - 26 * U * .66, 13.5 * U * .8, o.secret ? '#f0c8ff' : '#ffffff'); say(o.call ? data.STAGES[o.to].name : lang.tr(o.to === 'win' ? 'End of the run' : o.lane ? 'An extra stage, and back' : o.secret ? 'It leads somewhere else' : o.torn || o.inside ? 'It was inside' : o.name ? 'The next stage' : 'Go deeper'), x, y - ry - 11 * U * .66, 8.5 * U * .8, rim); }
      }
    };
  }

  // Three passes: light the scene, spread the glow, and enlarge it sharply to the screen.
  const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const MAX_LIGHTS = 36;
  const LIGHT$1 = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D A, N, E, near, haze; uniform vec2 res, cam; uniform float t, count; uniform vec3 fog, neb1, neb2, neb3, amb, keyc; uniform vec4 L[${MAX_LIGHTS}]; uniform vec3 C[${MAX_LIGHTS}]; uniform float zoom, nearFog; uniform vec3 nearSize; uniform vec3 deepSize; uniform sampler2D deep; uniform vec4 deepTint;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 sky(vec2 q){
  vec2 a = (q + cam * .05) / 900., b = (q + cam * .09) / 620.; float d1 = texture(haze, a + t * .0006).r, d2 = texture(haze, b - t * .0009 + .37).g, d3 = texture(haze, a * 2.3 + d1 * .16).r;
  float cloud = smoothstep(.40, .74, d1 * .62 + d3 * .4), gas = smoothstep(.46, .78, d2 * .72 + d3 * .3);
  vec3 c = mix(neb1, neb2, cloud) + neb3 * gas * (.35 + cloud * .9); c *= .62 + .55 * smoothstep(0., 1., 1. - q.y / res.y / zoom);
  for (int k = 0; k < 2; k++) { float z = k == 0 ? 17. : 41.; vec2 s = q + cam * (k == 0 ? .03 : .08), g = floor(s / z); float h = hash(g + float(k) * 7.); vec2 m = (g + .2 + .6 * vec2(hash(g + 3.1), hash(g + 9.7))) * z; float r = length(floor(s) - floor(m)); float tw = .65 + .35 * sin(t * (1. + h * 3.) + h * 40.); if (h > .45) c += vec3(.8, .88, 1.) * tw * (r < .6 ? .9 * h : 0.); if (k == 1 && h > .84) c += mix(vec3(.6, .8, 1.), vec3(1., .8, .6), hash(g)) * tw * (exp(-r * .8) * .9 + .55 * exp(-r * .22) * step(min(abs(floor(s.x) - floor(m.x)), abs(floor(s.y) - floor(m.y))), .1)); }
  // The backdrop and what stands before it go by at their own pace, and neither is ever enlarged: the backdrop goes on, mirrored, only at the edges.
  vec3 dp = texture(deep, (q + cam * vec2(.11, .03) - vec2(0., deepSize.z)) / deepSize.xy).rgb; c = mix(c, dp * deepTint.rgb * (1. + dp) + neb3 * gas * .1, deepTint.a);
  // What stands closer hangs from the top and rises from the bottom, each half at its own size, and there is nothing in between.
  vec2 w = q + cam * .34; float up = min(w.y, nearSize.y * .5), low = max(w.y - nearSize.z, -nearSize.y * .5) + nearSize.y; vec4 s = texture(near, vec2(w.x / nearSize.x, (w.y < nearSize.z * .5 ? up : low) / nearSize.y)); vec3 far = s.rgb / max(s.a, .01); c = mix(c, mix(far * .62, fog * 1.1 + neb3 * gas * .25, nearFog), smoothstep(.2, .8, s.a));
  return c;
}
void main(){
  vec2 q = floor(uv * res); q.y = res.y - 1. - q.y; vec2 s = vec2(uv.x, 1. - uv.y); vec4 a = texture(A, s), n = texture(N, s), e = texture(E, s); vec3 c;
  vec3 nn = normalize(vec3((n.xy * 255. - 128.) / 127. * step(.5, n.a), .55)); vec3 light = amb + keyc * max(0., dot(nn, normalize(vec3(-.45, -.8, .55)))), spec = keyc * pow(max(0., dot(nn, normalize(vec3(-.3, -.5, .9)))), 18.) * .35, air = vec3(0.);
  for (int i = 0; i < ${MAX_LIGHTS}; i++) { if (float(i) >= count) break; vec3 d = vec3(L[i].xy - q, L[i].w); float r = length(d.xy) / L[i].z; if (r >= 1.) continue; float f = (1. - r) * (1. - r); d = normalize(d); light += C[i] * f * (max(0., dot(nn, d)) * 1.15 + .06); spec += C[i] * f * pow(max(0., dot(nn, normalize(d + vec3(0., 0., 1.)))), 14.) * .9; air += C[i] * f * f * .1; }
  if (a.a > .99) c = a.rgb * (light / (1. + max(0., max(light.r, max(light.g, light.b)) - 1.15) * .6)); else { c = sky(q * zoom) + air * 1.6; if (a.a > .01) c = c * (1. - a.a) + a.rgb * light; } c += spec * smoothstep(.5, 1., n.b) * n.a * .55 * (a.rgb + .15);
  float mist = texture(haze, (q * zoom + cam * 1.15) / 1000. + vec2(t * .004, t * .001)).g; c = mix(c, fog * 1.7 + air * 2., smoothstep(.5, .85, mist) * .2); c = c * (1. - max(e.r, max(e.g, e.b)) * .7) + e.rgb * 1.05; o = vec4(c / (1. + max(0., max(c.r, max(c.g, c.b)) - 1.) * .55), 1.);
}`;
  const BLUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D src, src2; uniform vec2 step1; uniform float first;
void main(){ vec3 c = vec3(0.); float w[5] = float[](.227, .194, .121, .054, .016); for (int i = -4; i <= 4; i++) { vec2 q = uv + step1 * float(i); vec3 s = texture(src, first > .5 ? vec2(q.x, 1. - q.y) : q).rgb; if (first > .5) { vec3 b = texture(src2, q).rgb; s += max(b - .72, 0.) * 1.1; } c += s * w[abs(i)]; } o = vec4(c, 1.); }`;
  const FINAL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, g1, g2; uniform vec2 res, outp; uniform vec4 wave; uniform vec3 iris; uniform float hurt, t;
vec2 sharp(vec2 u){ vec2 z = outp / res, p = u * res, i = floor(p), c = fract(p) - .5, m = max(vec2(0.), .5 - .5 / z); return (i + clamp((c - clamp(c, -m, m)) * z + .5, 0., 1.)) / res; }
void main(){ vec2 u = uv; if (wave.w > 0.) { vec2 d = (uv - wave.xy) * res; float r = length(d), k = exp(-pow((r - wave.z) / 16., 2.)) * wave.w; u -= d / max(r, 1.) * k * 9. / res; }
  vec2 v = uv - .5; float ca = hurt * .004; vec3 c = texture(scene, sharp(u)).rgb; if (hurt > .01) { c.r = texture(scene, sharp(u + v * ca * 2.)).r; c.b = texture(scene, sharp(u - v * ca * 2.)).b; }
  c += texture(g1, u).rgb * .55 + texture(g2, u).rgb * .75; float vg = dot(v, v); c *= 1. - vg * .75; c = mix(c, vec3(.75, .06, .1), clamp(hurt * vg * 2.2, 0., .8)); c = min(c, vec3(1.)); c = mix(c, c * c * (3. - 2. * c), .35); if (iris.z >= 0.) { vec2 q = (uv - iris.xy) * res / res.y; float a = atan(q.y, q.x), r = length(q) + .012 * sin(a * 7. + t * 3.) + .008 * sin(a * 13. - t * 4.); c *= smoothstep(iris.z, iris.z - .09, r); c += vec3(.45, .05, .09) * exp(-pow((r - iris.z) / .03, 2.)) * smoothstep(0., .1, iris.z) * .6; } o = vec4(c, 1.); }`;

  // The acid of the stomach, as a pass of its own between the lit scene and its glow. It is a clear liquid cut open by the glass of the screen, after the picture that the author chose:
  // a bright line where it is cut, its surface seen a little from above behind that line, and under it everything that is sunk, bent and tinted with depth.
  const RIPPLES = 10;
  const ACID = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, N, mask; uniform vec4 view; uniform vec2 span; uniform float level, t; uniform vec3 rip[${RIPPLES}]; uniform vec3 lamp;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
vec3 look(vec2 p){ vec2 u = (p - view.xy) / view.zw; return texture(scene, clamp(vec2(u.x, 1. - u.y), .001, .999)).rgb; }
float wall(vec2 p){ return textureLod(mask, p / vec2(960., 540.3), 0.).r; }
// The line of the surface: the same waves as in the rules, and the rings of what falls in.
float top(float x){ float y = level + 2.2 * sin(x * .043 + t * 2.) + 1.3 * sin(x * .085 - t * 3.) + .5 * sin(x * .31 + t * 5.); for (int i = 0; i < ${RIPPLES}; i++) { vec3 r = rip[i]; if (r.z <= 0.) continue; float d = abs(x - r.x), w = r.y * 95.; y += r.z * 7. * exp(-r.y * 2.6) * exp(-pow((d - w) / 13., 2.)) * cos((d - w) * .32) - r.z * 9. * exp(-r.y * 7.) * exp(-d * d / 60.); } return y; }
// Bubbles that rise, each one a small lens: a rim, a spot of light above and a crescent below.
vec4 bubbles(vec2 p, float s, float S, float v, float least, float seed){
  vec2 q = vec2(p.x + 2.5 * sin(p.y * .05 + t * 1.6 + seed), p.y + t * v), id = floor(q / S); float h = hash(id + seed), g = hash(id.yx + seed + 3.7); if (h < least) return vec4(0.); float r = S * (.07 + .19 * g * g); vec2 c = (id + .3 + .4 * vec2(hash(id + seed + 9.1), hash(id + seed + 5.3))) * S, d = q - c; if (c.y - t * v < s + r * 1.2) return vec4(0.);
  float l = length(d), a = smoothstep(r + .5, r - .5, l), rim = a * smoothstep(r * .62, r, l), spot = smoothstep(r * .34, r * .1, length(d + r * vec2(.34, .4))), low = a * smoothstep(r * .5, r * .95, l) * smoothstep(0., 1., d.y / r);
  return vec4(vec3(.42, .95, .40) * rim * .55 + vec3(.95, 1., .85) * spot * 1.1 + vec3(.75, 1., .5) * low * .6 + vec3(.05, .2, .08) * a, a);
}
void main(){
  vec2 p = view.xy + vec2(uv.x, 1. - uv.y) * view.zw; vec3 was = texture(scene, uv).rgb, c = was; float w = wall(p), s = top(p.x), d = p.y - s; if (w > .98 || d < -40.) { o = vec4(was, 1.); return; }
  float side = min(p.x - span.x, span.y - p.x), near = textureLod(mask, p / vec2(960., 540.3), 4.5).r, px = view.z / float(textureSize(scene, 0).x), back = 25. * smoothstep(-4., 130., side) * (.75 + .25 * smoothstep(100., 600., span.y - span.x));
  float far = level - back + 1.1 * sin(p.x * .019 + t * .7);
  if (d < 0. && p.y > far && back > 1.) {
    // Its surface, up to the far shore. What is nearer than it, such as the ship, hides it.
    float v = clamp((s - p.y) / max(1., s - far), 0., 1.), z = 1. / (v + .22); vec2 k = vec2((p.x - lamp.x) * (.55 + .45 * (1. - v)) + lamp.x, z);
    float a = noise(vec2(k.x * .030 + t * .35, z * 2.6 + t * .9)), b = noise(vec2(k.x * .085 - t * .5, z * 5.2 - t * .7)), g = a * .62 + b * .38;
    vec3 mirror = look(vec2(p.x + (g - .5) * 26., far - (p.y - far) * 5.5 - (b - .5) * 18.));
    vec3 f = mix(vec3(.10, .44, .13), vec3(.015, .15, .07), smoothstep(0., .9, v)) + mirror * vec3(.62, .95, .60) * .75; f += vec3(.62, 1., .28) * smoothstep(.60, .76, g) * (1.05 - v * .6) + vec3(.9, 1., .75) * smoothstep(.76, .86, g) * .8; f = mix(f, f * .55, smoothstep(.42, .25, g)); f += vec3(.35, .85, .32) * exp(-pow((v - 1.) * back / 1.1, 2.)) * .5; f += vec3(1., .62, .2) * exp(-abs(p.x - lamp.x) / 60.) * smoothstep(.45, .75, b) * .55;
    float ahead = smoothstep(.3, .7, texture(N, vec2(uv.x, 1. - uv.y)).a); c = mix(f * .92 + was * .30, was, ahead);
  }
  if (d >= 0.) {
    // Under it: bent, and greener with depth. The light comes in from above, and gathers at the edges as it does in glass.
    float in_ = min(1., d / 14.); vec2 off = vec2(sin(p.y * .105 + t * 1.7) + sin(p.y * .046 - t * 1.1 + p.x * .021), cos(p.x * .071 + t * 1.3)) * 2.1 * in_; vec4 B = vec4(0.); B += bubbles(p, s, 54., 15., .72, 1.); vec4 b2 = bubbles(p, s, 25., 25., .62, 4.); B = B + b2 * (1. - B.a); b2 = bubbles(p, s, 11., 34., .70, 8.); B = B + b2 * (1. - B.a); off += (B.a > .3 ? vec2(3., -3.) : vec2(0.));
    vec2 q = p + off; if (wall(q) > .35) q = p; vec3 deep = look(q) * vec3(.62, 1.12, .66) * exp(-d * vec3(.0085, .0010, .0085)) * 1.5;
    float skin = exp(-d / 9.), high = exp(-d / 62.), mid = exp(-d / 210.); vec3 body = vec3(.004, .055, .030) + vec3(.022, .165, .048) * mid + vec3(.15, .42, .07) * high * .62 + vec3(.46, .82, .14) * skin * .42;
    vec2 m = vec2(p.x + p.y * .22, p.y) + 7. * vec2(sin(p.y * .036 + t * .9), cos(p.x * .031 - t * .8)); float r1 = abs(sin(m.x * .072 + t * .6) + sin(m.y * .094 - t * .8 + m.x * .03) + sin((m.x + m.y) * .051 + t * .5)) / 3., web = pow(1. - r1, 9.);
    float ray = noise(vec2((p.x + d * .34) * .034 + t * .10, 3.)) * noise(vec2((p.x + d * .34) * .093 - t * .16, 9.)), glass = smoothstep(.02, .55, near);
    c = deep + body + vec3(.40, 1., .36) * web * .17 * (.25 + .75 * exp(-d / 130.)) + vec3(.40, .88, .20) * smoothstep(.22, .72, ray) * .32 * exp(-d / 150.) + vec3(.24, .56, .06) * glass * glass * .66 + vec3(1., .58, .16) * exp(-length(p - lamp.xy) / 78.) * .16 * lamp.z;
    c = mix(c, c * .72 + B.rgb * (.55 + .45 * high), B.a);
  }
  // The cut itself: a thread of light, its glow, and small bubbles that hold to it.
  float cell = floor(p.x / 6.5), fh = hash(vec2(cell, 2.)), fr = .8 + 1.9 * fh, fx = (cell + .5 + .3 * sin(t * .7 + fh * 40.)) * 6.5, fl = length(vec2(p.x - fx, d + fr * .25)), foam = step(.45, noise(vec2(cell * .23, floor(t * .4)))) * smoothstep(fr + px, fr, fl) * smoothstep(fr - 1.3, fr, fl), on = smoothstep(-6., 3., side + 6.);
  c += (vec3(.86, 1., .62) * exp(-pow(d / (px * .55 + .55), 2.)) * (.72 + .5 * noise(vec2(p.x * .05 - t * .8, 1.))) + vec3(.52, .98, .18) * exp(-abs(d) / 4.2) * .34 + vec3(.8, 1., .6) * foam * .5) * on;
  o = vec4(mix(c, was, smoothstep(.15, .95, w)), 1.);
}`;

  // The breath of the Leviathan, as a pass of its own between the lit scene and its glow: a body of energy that is born at the root of its open mouth, behind its teeth, goes out between its lips the way the mouth looks, whatever its angle, and opens until it fills the hall. Whatever is solid stands in front of it.
  // `mouth`: where it is born and how strong it is; `way`: which way the mouth looks, how deep it is and half of what there is between its lips; `hall`: half of its height; `shelter`: the bubble that it cannot go into, and its radius; `age`: seconds since it was let go; `far`: how far it goes.
  const BREATH = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, N; uniform vec4 view; uniform vec3 mouth, shelter; uniform vec4 way; uniform float hall, t, age, far;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; } return s / .94; }
float thread(vec2 p, float k){ return pow(1. - abs(2. * fbm(p) - 1.), k); }
void main(){
  vec2 p = view.xy + vec2(uv.x, 1. - uv.y) * view.zw; vec3 c = texture(scene, uv).rgb; vec2 dir = way.xy, side = vec2(dir.y, -dir.x), h = p - mouth.xy; float d = dot(h, dir), k = mouth.z; if (d < -10. || k < .003) { o = vec4(c, 1.); return; }
  float e = max(d, 0.), out_ = max(0., e - way.z * .9), u = min(1.4, out_ / 560.), wide = (5. + e * way.w * 1.05 / way.z + hall * 1.35 * (1. - exp(-out_ * out_ / 56000.))) * (.25 + .75 * k), v = (dot(h, side) - 9. * sin(e * .011 - t * 9.) * u) / wide;
  // It turns round the bubble, and leaves calm water behind it.
  vec2 q0 = p - shelter.xy, q = vec2(-dot(q0, dir), dot(q0, side)); float r = length(q), R = shelter.z, calm = 0., rim = 0.; if (R > 0.) { float back = max(0., -q.x), w = R * (1.05 + back * .0011); calm = q.x < 0. ? (1. - smoothstep(w * .3, w * 1.25, abs(q.y))) * exp(-back / 420.) * smoothstep(0., R * 1.2, back) : 0.; calm = max(calm * .85, 1. - smoothstep(R * 1.0, R * 1.13, r)); rim = exp(-pow((r - R * 1.12) / 5., 2.)) * (.35 + .65 * smoothstep(-.4, .8, q.x / max(r, 1.))); v += .42 * q.y / (abs(q.y) + R * .7) * exp(-pow(r / (R * 2.), 2.)); }
  float run = e * .0030 - t * 3.4, warp = fbm(vec2(run * 1.5, v * 2.6 + 4.)) - .5; vec2 s = vec2(run, v * (2.6 + 1.9 * min(1., u)) + warp * 1.1);
  float body = 1. - smoothstep(.62, 1.04, abs(v) + warp * .55), front = smoothstep(0., 150., age * 2100. - e - 90. * fbm(vec2(p.y * .02, t * 7.))) * (1. - smoothstep(far - 6., far + 26., e)), core = exp(-v * v * mix(4., 30., min(1., u))) * mix(1., .8, min(1., u));
  float a = thread(s * vec2(1., 1.7), 7.), b = thread(s * vec2(1.7, 2.6) + 9.3, 9.), m = fbm(s * vec2(.8, 1.2) + 21.), f = thread(vec2(run * 2.4, v * 6. + warp * 3.), 14.);
  vec3 hue = .5 + .5 * cos(6.2832 * (v * .32 + run * .10 + vec3(.72, .38, .02))); // iridescent, like the currents
  vec3 light = vec3(.20, .06, .52) * (.55 + m) + mix(vec3(.62, .20, 1.), hue, .45) * m * m * 1.5 + vec3(1., .34, .86) * a * 1.25 + vec3(.30, .82, 1.) * b * 1.35 + vec3(1., .95, 1.) * (f * .9 + core * (.55 + .6 * m));
  light = light * mix(.95, .8, min(1., u)); light = light / (1. + dot(light, vec3(.26, .32, .18))); light += vec3(1., .72, 1.) * exp(-e / (way.z * .8)) * exp(-v * v * 2.) * .9; float solid = texture(N, vec2(uv.x, 1. - uv.y)).a, on = body * front * min(1., k * 1.6) * (1. - calm) * (1. - solid);
  vec3 halo = vec3(.42, .14, .78) * exp(-max(0., abs(v) - .7) * 4.5) * .2 * front * k * (1. - calm) * (1. - solid * .72);
  c = mix(c, light, on * .94) + halo; c += mix(vec3(.6, .9, 1.), hue, .5) * rim * k * front * .95 * (1. - solid * .5); o = vec4(c, 1.);
}`;

  // WebGL2 side of the drawing: receives the pictures of the frame and the list of lights.
  const BEHIND$1 = 3; // how many places have their backdrop in the graphics card: the others are sent again when the ship comes back
  function createGL(canvas) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const program = frag => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const names = {}; return { p, u: n => names[n] ??= gl.getUniformLocation(p, n) }; };
    const light = program(LIGHT$1), blur = program(BLUR), final = program(FINAL), quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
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
      haze(source) { send(haze, source); }, layer(id, { deep, near }) { const [d, n] = [deep, near].map(i => { const t = texture(true, true); send(t, i); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, i === deep ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE); return t; }), size = i => ({ width: i.width, height: i.height }); layers.set(id, { d, n, deep: size(deep), near: size(near) }); while (layers.size > BEHIND$1) { const [old, q] = layers.entries().next().value; gl.deleteTexture(q.d); gl.deleteTexture(q.n); layers.delete(old); } }, hasLayer(id) { const q = layers.get(id); if (q) { layers.delete(id); layers.set(id, q); } return !!q; },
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

  // Fire and smoke, computed as noise that eats a ball from the inside out. Each frame has the three pictures.
  const HOT$1 = { fire: [[255, 252, 224], [255, 226, 122], [255, 150, 46], [214, 66, 30], [120, 34, 40]], veil: [[255, 240, 255], [255, 160, 226], [198, 84, 226], [112, 48, 184], [58, 28, 110]] }, SMOKE = { fire: [92, 84, 100], veil: [80, 56, 128] };
  const FRAMES = 12;
  function createFire() {
    const out = {};
    for (const look of ['fire', 'veil']) out[look] = [12, 22, 40].map((R, big) => [0, 1].map(v => Array.from({ length: FRAMES }, (_, f) => {
      const u = f / (FRAMES - 1), S = R * 2 + 4, s = sheet$2(S, S), grow = .5 + .5 * Math.sqrt(u); const heat = (x, y) => { const d = Math.hypot(x - S / 2, y - S / 2) / (R * grow), k = 96 / R; const n = at(soft, x * k * .5 + v * 90, y * k * .5 + v * 50 - f * 3) * .75 + at(rough, x * k * .4 + v * 31, y * k * .4 - f * 2) * .35; return 1.25 - d * .85 + (n - .55) * 1.7 - u * .75; };
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = heat(x, y), p = (y * S + x) * 4; if (h < .28 || Math.hypot(x - S / 2, y - S / 2) > R) continue; const temp = h * 1.25 - u * 1.15, i = temp > .92 ? 0 : temp > .7 ? 1 : temp > .47 ? 2 : temp > .3 ? 3 : temp > .2 ? 4 : -1, nx = heat(x - 2, y) - heat(x + 2, y), ny = heat(x, y - 2) - heat(x, y + 2), l = Math.hypot(nx, ny, .35), q = SMOKE[look], g = .55 + h * .5 * (1 - u * .4); for (let k = 0; k < 3; k++) { s.a[p + k] = i < 0 ? q[k] * g : HOT$1[look][i][k] * .5; if (i >= 0) s.e[p + k] = HOT$1[look][i][k]; } s.a[p + 3] = s.e[p + 3] = s.n[p + 3] = 255; s.n[p] = 128 + nx / l * -127; s.n[p + 1] = 128 + ny / l * -127; }
      return toCanvases(s);
    }))); return out;
  }

  // A thin line of light around the player's ship, so that it is found at once in any region.
  const TINT$1 = '#a8d9f0', PAD = 6;
  const sheet$1 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function createRim() {
    const lines = new WeakMap();
    function line(f) {
      let c = lines.get(f); if (c) return c; const w = f.a.width + PAD * 2, h = f.a.height + PAD * 2, solid = sheet$1(w, h), s = solid.getContext('2d'), k = f.a.width / f.w * .62;
      s.drawImage(f.a, PAD, PAD); s.globalCompositeOperation = 'source-in'; s.fillStyle = TINT$1; s.fillRect(0, 0, w, h);
      c = sheet$1(w, h); const x = c.getContext('2d'); x.globalAlpha = .5; x.filter = `blur(${k * 2}px)`; x.drawImage(solid, 0, 0); x.filter = 'none'; x.globalAlpha = 1;
      for (let i = 0; i < 12; i++) x.drawImage(solid, Math.cos(i * Math.PI / 6) * k, Math.sin(i * Math.PI / 6) * k); x.globalCompositeOperation = 'destination-out'; x.drawImage(f.a, PAD, PAD); lines.set(f, c); return c;
    }
    return { draw(E, f, x, y) { const k = f.w / f.a.width; E.save(); E.globalAlpha = .62; E.globalCompositeOperation = 'lighter'; E.drawImage(line(f), x - f.w / 2 - PAD * k, y - f.h / 2 - PAD * k, f.w + PAD * 2 * k, f.h + PAD * 2 * k); E.restore(); } };
  }

  // What the power of each ship looks like while it lasts. The rules are in rules/powers.js.
  function createPowerShow({ A, E, S, energy, ring, line, disc, box, lamp, sprite, puff, X, Y }) {
    const glow = (x, y, r, c, alpha) => { const t = E.createRadialGradient(x, y, r * .1, x, y, r); t.addColorStop(0, c + 'aa'); t.addColorStop(1, c + '00'); E.globalAlpha = alpha; E.fillStyle = t; E.beginPath(); E.arc(x, y, r, 0, 6.2832); E.fill(); E.globalAlpha = 1; };
    // A straight ray in any direction, made of light.
    const ray = (x, y, a, len, w, [dark, mid]) => { E.save(); E.translate(x, y); E.rotate(a); E.globalCompositeOperation = 'lighter'; for (const [k, c] of [[2.2, dark], [1.1, mid], [.4, '#ffffff']]) { const g = E.createLinearGradient(0, 0, len, 0); g.addColorStop(0, c); g.addColorStop(.75, c); g.addColorStop(1, c + '00'); E.fillStyle = g; E.globalAlpha = k > 2 ? .45 : .9; E.fillRect(14, -w * k / 2, len, w * k); } E.restore(); };
    const hole = (x, y, r, time) => { for (let i = 0; i < 12; i++) { const u = (time * 1.1 + i / 12) % 1, a = i * 2.4 - u * 5, q = (1 - u) * r * 2.4 + r; line(E, x + Math.cos(a) * q, y + Math.sin(a) * q, x + Math.cos(a - .2) * (q + 10), y + Math.sin(a - .2) * (q + 10), i % 2 ? '#ff5fd0' : '#c65cff', 1.8); } energy.burst('rose', x, y, r * 2.3, -time * 5, .7); disc(A, x, y, r, '#05020a'); disc(E, x, y, r, '#000000'); ring(x, y, r + 1, '#ffd6f4', 2); };
    const SHOW = {
      bastion(p, s, left, { px, py, time, W }) { for (let i = 0; i < 5; i++) ring(px, py, 50 + i * 3 + Math.sin(time * 8 + i) * 2, i % 2 ? '#ffcf4a' : '#fff2c4', i ? 1.5 : 3, (time * (.3 + i * .13)) % 1, (time * (.3 + i * .13)) % 1 + .7, .82, .9 - i * .14); E.globalAlpha = .14; disc(E, px, py, 48, '#ffcf4a'); E.globalAlpha = 1; lamp(p.x, p.y, 190, [1.8, 1.3, .4]); },
      solaris(p, s, left, { px, py, time, W }) { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832 + time * 2.4, r = 74 + Math.sin(time * 7 + i * 2) * 20; E.save(); E.translate(px + Math.cos(a) * r, py + Math.sin(a) * r); E.rotate(a + 2.4); energy.fire('orange', 0, 0, 1, 74, 15); E.restore(); } energy.burst('orange', px, py, 120, time * 2, .4); ring(px, py, 126, '#ff9a2e', 3, 0, 1, 1, .6); lamp(p.x, p.y, 300, [2.4, 1.3, .4]); },
      weaver(p, s, left, { px, py, time, W }) { const x = X(s.x), y = Y(s.y), r = 34 * Math.min(1, s.t * 4); for (let i = 0; i < 22; i++) { const u = (time * .9 + i / 22) % 1, a = i * 2.4 - u * 5, q = (1 - u) * 190 + r; line(E, x + Math.cos(a) * q, y + Math.sin(a) * q, x + Math.cos(a - .16) * (q + 16), y + Math.sin(a - .16) * (q + 16), i % 2 ? '#c65cff' : '#ff9cf0', 2); } energy.burst('violet', x, y, r * 2.6, -time * 5, .8); disc(A, x, y, r, '#05020a'); disc(E, x, y, r, '#000000'); ring(x, y, r + 1, '#ffe6ff', 2.5); lamp(s.x, s.y, 330, [1.3, .5, 2]); },
      prism(p, s, left, { px, py, time, W }) { for (let i = 0; i < 3; i++) ring(px, py, ((time * .5 + i / 3) % 1) * W * .6, '#9fdcff', 2, 0, 1, 1, .4 * left + .1); ring(px, py, 40, '#d8fbff', 3, 0, left); lamp(p.x, p.y, 260, [.7, 1.1, 1.8]); },
      phantom(p, s, left, { px, py, time, W }) { lamp(p.x, p.y, 130, [.2, 1.3, .6]); },
      skarrh(p, s, left, { px, py, time, W }) { energy.burst('gold', px, py, 34, time * 9, .7); lamp(p.x, p.y, 200, [2, 1.4, .4]); },
      tempest(p, s, left, { px, py, time }) { for (let i = 0; i < 9; i++) { const a = i * .7 + Math.floor(time * 18) * 1.9, r = 40 + (i * 37 + Math.floor(time * 18) * 23) % 40; line(E, px + Math.cos(a) * 20, py + Math.sin(a) * 14, px + Math.cos(a + .3) * r, py + Math.sin(a + .3) * r * .8, i % 2 ? '#5fdcff' : '#ffffff', 1.5); } glow(px, py, 90, '#39a0ff', .5); lamp(p.x, p.y, 260, [.5, 1.3, 2.2]); },
      ironbore(p, s, left, { px, py, time }) { for (let i = 0; i < 6; i++) { const u = (time * 3 + i / 6) % 1, x = px + p.dir * (54 - u * 50); E.globalAlpha = 1 - u; E.strokeStyle = i % 2 ? '#ffb23c' : '#fff2c4'; E.lineWidth = 2; E.beginPath(); E.ellipse(x, py, 6 + u * 9, 10 + u * 28, 0, p.dir > 0 ? -1.3 : 1.85, p.dir > 0 ? 1.3 : 4.45); E.stroke(); } E.globalAlpha = 1; energy.burst('orange', px + p.dir * 44, py, 30, time * 9, .9); lamp(p.x + p.dir * 50, p.y, 190, [2.2, 1.3, .5]); puff({ look: 'spark', x: p.x + p.dir * 44, y: p.y, vx: -p.dir * (90 + Math.random() * 180), vy: (Math.random() - .5) * 260, life: .35, c: '#ffc46a' }); },
      bloom(p, s, left, { px, py, time }) { for (let i = 0; i < 3; i++) { const u = (s.t * 1.2 + i / 3) % 1; ring(px, py, 20 + u * 120, i % 2 ? '#7dff8a' : '#ffe08a', 2.5, 0, 1, 1, 1 - u); } energy.burst('gold', px, py, 60, time * 2, .7); lamp(p.x, p.y, 240, [1.6, 1.8, .6]); },
      ouroboros(p, s, left, { px, py, time }) { glow(px, py, 118, '#8a3cff', .45); for (let i = 0; i < 6; i++) ring(px, py, 104 - i * 3, i % 2 ? '#c65cff' : '#ffcf8a', i ? 1.5 : 3, (time * (.25 + i * .09)) % 1, (time * (.25 + i * .09)) % 1 + .66, 1, .95 - i * .13); for (let i = 0; i < 8; i++) { const a = time * 1.4 + i * .785; energy.comet('violet', px + Math.cos(a) * 104, py + Math.sin(a) * 104, -Math.sin(a), Math.cos(a), .7); } lamp(p.x, p.y, 260, [1.3, .6, 2]); },
      eclipse(p, s, left, { px, py, time, W }) { for (let i = 0; i < 4; i++) { const u = (time * .7 + i / 4) % 1; ring(px, py, u * W * .55, i % 2 ? '#5fffe0' : '#c08aff', 2, 0, 1, 1, (1 - u) * .7); } for (let i = 0; i < 9; i++) { const y = py - 120 + (i * 53 + Math.floor(time * 14) * 31) % 240; E.globalAlpha = .3; box(E, px - 130 + i * 11, y, 60 + i * 14, 1.4, '#8affea'); } E.globalAlpha = 1; lamp(p.x, p.y, 220, [.7, 1.2, 1.6]); },
      cryos(p, s, left, { px, py, time, W }) { E.globalAlpha = .1; box(E, 0, 0, W, W, '#6fc8ff'); E.globalAlpha = 1; for (let i = 0; i < 60; i++) { const x = ((i * 137 + time * (120 + i % 7 * 40) * -p.dir) % W + W) % W, y = (i * 91 + time * (50 + i % 5 * 26)) % (W * .6); E.globalAlpha = .75; line(E, x, y, x + p.dir * 7, y - 3, i % 3 ? '#cdf3ff' : '#ffffff', i % 4 ? 1 : 2); } E.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = i * 1.0472 + time * .4; line(E, px + Math.cos(a) * 42, py + Math.sin(a) * 34, px + Math.cos(a) * 58, py + Math.sin(a) * 48, '#dffaff', 2.5); } lamp(p.x, p.y, 320, [.6, 1.2, 1.7]); },
      seraph(p, s, left, { px, py, time }) { for (const k of [-1, 1]) for (let i = 0; i < 7; i++) { const a = Math.PI - k * (.35 + i * .17 + Math.sin(time * 9) * .06), l = 66 - i * 5, d = p.dir; energy.comet('cyan', px - d * 8 + Math.cos(a) * d * l * .5, py + k * 6 + Math.sin(-a * 1) * -l * .5, Math.cos(a) * d, Math.sin(a), 1.25 - i * .06); } lamp(p.x, p.y, 240, [.6, 1.5, 2.1]); },
      ronin(p, s, left, { px, py, time }) { ring(px, py, 34, '#ffffff', 2.5, time * 3 % 1, time * 3 % 1 + .4, .7); energy.burst('rose', px, py, 30, time * 12, .5); lamp(p.x, p.y, 170, [1.7, 1, 1.1]); },
      devourer(p, s, left, { px, py, time }) { const x = px + p.dir * 30, h = 30 * Math.min(1, s.t * 6, (s.life - s.t) * 5); energy.beam('green', x, py, p.dir, s.len || 0, h, time); energy.burst('green', x, py, h * 1.7, time * 9); energy.burst('green', px + p.dir * (s.len || 0), py, h * 1.8, -time * 8); for (let i = 0; i < 5; i++) lamp(p.x + p.dir * (40 + (s.len || 0) * i / 4), p.y, 150, [.5, 2, .8]); },
      helios(p, s, left, { px, py, time }) { const u = Math.min(1, (s.t - (s.pulse || 0)) / .5), r = 20 + 158 * (1 - (1 - u) ** 2); glow(px, py, 178, '#ff9a2e', .35); ring(px, py, r, '#fff2c4', 4 * (1 - u) + 1, 0, 1, 1, 1 - u * .7); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 + time * .8 + Math.sin(i * 5) * .2, q = r * (.75 + .2 * Math.sin(i * 3 + time * 6)); E.save(); E.translate(px + Math.cos(a) * q, py + Math.sin(a) * q); E.rotate(a); energy.fire('gold', 0, 0, 1, q * .6, 9); E.restore(); } energy.burst('gold', px, py, 70, time, .5); lamp(p.x, p.y, 330, [2.4, 1.6, .5]); },
      leviatan(p, s, left, { px, py, time }) { for (let i = 0; i < 9; i++) { const u = (time * 1.5 + i / 9) % 1, e = 26 + u * 320, h = 14 + e * .5; E.globalAlpha = (1 - u) * .95; E.strokeStyle = i % 2 ? '#7df3ff' : '#e6ffff'; E.lineWidth = 3.5 - u * 2; E.beginPath(); E.ellipse(px + p.dir * e, py, h * .3, h, 0, p.dir > 0 ? -1.5 : 1.64, p.dir > 0 ? 1.5 : 4.64); E.stroke(); } E.globalAlpha = 1; for (let i = 0; i < 4; i++) lamp(p.x + p.dir * (50 + i * 85), p.y, 150, [.4, 1.4, 1.8]); },
      singularity(p, s, left, { px, py, time }) { for (const h of s.holes || []) { hole(X(h.x), Y(h.y), 22 * Math.min(1, s.t * 4, (s.life - s.t) * 4), time); lamp(h.x, h.y, 150, [1.7, .5, 1.6]); } ring(px, py, 104, '#ff5fd0', 1, 0, 1, .85, .35); },
      magma(p, s, left, { time }) { (s.pools || []).forEach((q, i) => { const x = X(q.x), y = Y(q.y), r = 17 + Math.sin(i * 7 + time * 3) * 3, old = Math.min(1, (s.t - q.t) * 5); E.globalAlpha = .85 * Math.min(1, (s.life - s.t) * 2); disc(E, x, y, (r + 5) * old, '#7a1c08'); disc(E, x, y, r * old, '#e8501a'); disc(E, x + Math.sin(i + time * 2) * 3, y - 2, r * .55 * old, '#ffd06a'); E.globalAlpha = 1; if (i % 4 === 0) lamp(q.x, q.y, 100, [2, .8, .25]); if (Math.random() < .04) puff({ look: 'fire', x: q.x + (Math.random() - .5) * 20, y: q.y, r: 5, life: .5, vy: -30 }); }); },
      prismatic(p, s, left, { px, py, time }) { const C = [['#1b6fd8', '#7dfff0'], ['#a8206a', '#ff9ad8'], ['#5a1fb8', '#c69aff']], k = Math.min(1, s.t * 5, (s.life - s.t) * 5); for (let i = 0; i < 6; i++) ray(px, py, s.t * 1.25 + i * 1.0472, Math.min(270 * k, s.far?.[i] ?? 1e9), 9 + Math.sin(time * 20 + i) * 1.5, C[i % 3]); energy.burst('rose', px, py, 40, time * 4, .8); energy.burst('cyan', px, py, 34, -time * 5, .8); lamp(p.x, p.y, 320, [1.3, 1.4, 1.9]); },
      mantis(p, s, left, { px, py }) { const u = Math.min(1, (s.t - (s.cut || 0)) / .2), d = s.side || p.dir, from = d > 0 ? -1.5 : 1.64; for (const [r, w, c] of [[118, 11, '#0c7a4a'], [116, 6, '#4dffa8'], [114, 2.5, '#ffffff']]) { E.globalAlpha = 1 - u * .8; E.strokeStyle = c; E.lineWidth = w * (1 - u * .6); E.beginPath(); E.arc(px, py, r, from + u * 1.2, from + 1.2 + u * 1.8); E.stroke(); E.beginPath(); E.arc(px, py, r * .72, from + 1.8 - u * 1.2, from + 3 - u * 1.2); E.stroke(); } E.globalAlpha = 1; lamp(p.x + d * 70, p.y, 200, [.5, 1.9, 1]); },
      chronos(p, s, left, { px, py, time }) { for (const [r, n, v, c] of [[62, 12, 1, '#ffcf6a'], [92, 24, -0.6, '#7fe6ff']]) { ring(px, py, r, c, 2, 0, 1, 1, .8); for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + time * v; line(E, px + Math.cos(a) * (r - 6), py + Math.sin(a) * (r - 6), px + Math.cos(a) * (r + (i % 3 ? 2 : 7)), py + Math.sin(a) * (r + (i % 3 ? 2 : 7)), c, i % 3 ? 1.5 : 3); } } line(E, px, py, px + Math.cos(-time * 9) * 52, py + Math.sin(-time * 9) * 52, '#ffffff', 2); line(E, px, py, px + Math.cos(-time * 2) * 34, py + Math.sin(-time * 2) * 34, '#ffcf6a', 3); lamp(p.x, p.y, 260, [1, 1.3, 1.7]); },
      scrap(p, s, left, { px, py, time, W }) { for (let i = 0; i < 5; i++) { const u = 1 - (time * .9 + i / 5) % 1; ring(px, py, u * W * .45, i % 2 ? '#ffb46a' : '#7fdcff', 2, i * .2, i * .2 + .8, 1, (1 - u) * .8); } energy.burst('orange', px, py, 38, time * 6, .6); lamp(p.x, p.y, 240, [1.7, 1.1, .6]); },
      railgun(p, s, left, { time, W }) { if (!s.from) return; const u = (s.t - s.shot) / .45; if (u > 1) return; const [x0, y0, d] = s.from, x = X(x0) + d * 34, y = Y(y0), h = 20 * (1 - u) ** 1.5 + .5; const far = Math.min(W * 1.2, Math.max(1, (s.len ?? 1e9) - 34)); energy.beam('rift', x, y, d, far, h, time); box(E, d > 0 ? x : x - far, y - h * .25, far, h * .5, '#ffffff'); for (let i = 0; i < 9; i++) { E.globalAlpha = 1 - u; E.strokeStyle = '#8fdcff'; E.lineWidth = 2; E.beginPath(); E.ellipse(x + d * i * 60, y, 5 + u * 7, 14 + u * 26, 0, 0, 6.3); E.stroke(); } E.globalAlpha = 1; energy.burst('cyan', x, y, 60 * (1 - u) + 8, time * 9); for (let i = 0; i < 5; i++) lamp(x0 + d * i * 120, y0, 190, [.9 * (1 - u), 1.6 * (1 - u), 2.4 * (1 - u)]); },
      ark(p, s, left, { px, py, time }) { const k = Math.min(1, s.t * 4, (s.life - s.t) * 4); let n = 0; for (const f of s.held.keys()) { if (n++ > 26) break; const x = X(f.x), y = Y(f.y), h = Math.sin(f.seed * 9) * 34; for (const [w, c] of [[4, '#1c5a2a'], [2, '#6fe07a']]) { E.strokeStyle = c; E.lineWidth = w; E.globalAlpha = k * .9; E.beginPath(); E.moveTo(px, py + 6); E.quadraticCurveTo((px + x) / 2 + h, (py + y) / 2 + h + Math.sin(time * 5 + n) * 6, px + (x - px) * k, py + (y - py) * k); E.stroke(); } ring(x, y, 13, '#8dff8a', 2, (time + n * .2) % 1, (time + n * .2) % 1 + .6); } E.globalAlpha = 1; ring(px, py, 230 * k, '#6fe07a', 1.5, 0, 1, 1, .4); energy.burst('green', px, py, 44, time * 3, .6); lamp(p.x, p.y, 300, [.6, 1.7, .7]); },
      orrery(p, s, left, { px, py, time }) { const C = ['#ffb46a', '#7fdcff', '#c79aff', '#ffe08a', '#8dffc0']; (s.planets || []).forEach((q, i) => { const x = X(q.x), y = Y(q.y), r = Math.hypot(q.x - p.x, (q.y - p.y) / .85); ring(px, py, r, C[i], 1.2, 0, 1, .85, .45); energy.comet(['orange', 'cyan', 'violet', 'gold', 'green'][i], x, y, -Math.sin(q.a), Math.cos(q.a) * .85, q.r / 7); disc(A, x, y, q.r, C[i]); disc(E, x, y, q.r * .9, C[i]); disc(E, x - q.r * .3, y - q.r * .3, q.r * .35, '#ffffff'); if (i === 3) ring(x, y, q.r + 6, '#fff2c4', 2.5, 0, 1, .35); lamp(q.x, q.y, 90, i % 2 ? [.7, 1.2, 1.7] : [1.6, 1, .6]); }); energy.burst('cyan', px, py, 40, time * 2, .7); },
      nautilus(p, s, left, { px, py, time }) { const u = Math.min(1, (s.t - (s.at || 0)) / .28), reach = Math.sin(u * 3.14) ** .6; (s.grabs || []).forEach(([gx, gy], i) => { const x0 = px + p.dir * 24, y0 = py + (i - 2.5) * 4, x = x0 + (X(gx) - x0) * reach, y = y0 + (Y(gy) - y0) * reach, b = (i % 2 ? 1 : -1) * 46 * (1 - reach * .5); for (const [w, c, k] of [[7, '#2a1640', A], [5, '#7a5a9a', A], [2.2, '#ff7af0', E]]) { k.strokeStyle = c; k.lineWidth = w; k.lineCap = 'round'; k.beginPath(); k.moveTo(x0, y0); k.bezierCurveTo(x0 + p.dir * 50, y0 + b, (x0 + x) / 2, (y0 + y) / 2 - b, x, y); k.stroke(); } if (reach > .8) energy.burst('rose', x, y, 26, i, .9); }); lamp(p.x, p.y, 220, [1.5, .6, 1.7]); },
      obelisk(p, s, left, { px, py, time }) { for (const q of s.rays || []) { const u = (s.t - q.t) / .4; if (u > 1) continue; const x = X(q.x), y = Y(q.y), h = 17 * (1 - u) ** .7; energy.column('rift', x, -10, y + 8, h, time); energy.burst('cyan', x, y, 52 * (1 - u) + 10, time * 3); ring(x, y, 20 + u * 46, '#a8f4ff', 3, 0, 1, .6, 1 - u); lamp(q.x, q.y, 210, [.7 * (1 - u), 1.7 * (1 - u), 2.3 * (1 - u)]); } for (let i = 0; i < 4; i++) { const a = time * 1.6 + i * 1.571, x = px + Math.cos(a) * 52, y = py + Math.sin(a) * 34; for (const b of [E]) { b.fillStyle = '#8ff4ff'; b.beginPath(); b.moveTo(x, y - 8); b.lineTo(x + 4, y); b.lineTo(x, y + 8); b.lineTo(x - 4, y); b.fill(); } } lamp(p.x, p.y, 190, [.4, 1.3, 1.7]); },
      claw(p, s, left, { px, py, time }) { const c = s.grab; if (c) { const u = Math.min(1, (s.t - c.t) / .3), x = X(c.from[0] + (c.to[0] - c.from[0]) * u), y = Y(c.from[1] + (c.to[1] - c.from[1]) * u); for (const k of [-1, 1]) for (const [w, col] of [[5, '#5a3a22'], [2.5, '#ffb23c']]) { E.strokeStyle = col; E.lineWidth = w; E.beginPath(); E.moveTo(px + p.dir * 24, py + k * 12); E.quadraticCurveTo((px + x) / 2, (py + y) / 2 + k * 34, x, y + k * 9); E.stroke(); ring(x, y, 14, '#ffd98a', 3.5, k > 0 ? .06 : .56, k > 0 ? .44 : .94); } if (u >= 1 && s.t - c.t < .45) energy.burst('orange', X(c.to[0]), Y(c.to[1]), 62, time * 4); lamp(c.to[0], c.to[1], 170, [2, 1.2, .4]); } energy.burst('gold', px + p.dir * 32, py, 22, time * 9, .7); },
      diamond(p, s, left, { px, py, time }) { const C = [['#b8204a', '#ff6f8f'], ['#c0561a', '#ffa64a'], ['#a8860f', '#ffe36a'], ['#1c8a4a', '#7dffb0'], ['#1b7fa8', '#6fe0ff'], ['#2b4fd8', '#7f9aff'], ['#7a2ad8', '#d09aff']], k = Math.min(1, s.t * 6, (s.life - s.t) * 6); C.forEach((c, i) => { const a = (i - 3) * .15; ray(px + p.dir * 26, py, p.dir > 0 ? a : Math.PI - a, Math.min(500 * k, Math.max(1, (s.far?.[i] ?? 1e9) - 26)), 8 + Math.sin(time * 24 + i * 2) * 1.6, c); }); for (const [t, r, v] of [['rose', 44, 3], ['cyan', 38, -4], ['gold', 30, 6]]) energy.burst(t, px + p.dir * 32, py, r, time * v, .8); for (let i = 0; i < 4; i++) lamp(p.x + p.dir * (60 + i * 110), p.y, 200, [1.5, 1.4, 1.6]); },
      loco(p, s, left, { px, py, time }) { (s.cars || []).forEach(([x, y], i) => { const X1 = X(x) - p.dir * 30, Y1 = Y(y); if (i) line(A, X1 + p.dir * 22, Y1, X1 + p.dir * 6, Y1, '#3a2418', 3); sprite(S.hauler, 0, X1, Y1, p.dir, 0, .5); energy.fire('orange', X1 - p.dir * 18, Y1, p.dir, 16, 4); if (i % 2 === 0) lamp(x, y, 70, [1.7, .9, .3]); if (Math.random() < .12) puff({ look: 'smoke', x: x - p.dir * 30, y: y - 10, r: 6, life: .9, vy: -34 }); }); energy.burst('orange', px + p.dir * 42, py, 32, time * 8, .9); for (let i = 0; i < 5; i++) { const u = (time * 3 + i / 5) % 1; E.globalAlpha = 1 - u; E.strokeStyle = '#ffd98a'; E.lineWidth = 2; E.beginPath(); E.ellipse(px + p.dir * (54 - u * 60), py, 5 + u * 8, 9 + u * 24, 0, p.dir > 0 ? -1.3 : 1.85, p.dir > 0 ? 1.3 : 4.45); E.stroke(); } E.globalAlpha = 1; lamp(p.x + p.dir * 50, p.y, 200, [2.2, 1.3, .5]); },
      // Two rows of teeth that close in front of the ship.
      angler(p, s, left, { px, py }) { const u = Math.min(1, (s.t - (s.bite || 0)) / .3), gap = 46 * Math.min(1, Math.max(0, (u - .25) / .75)) + 3, x = px + p.dir * 78, k = 1 - Math.max(0, u - .7) * 2; for (const v of [-1, 1]) for (let i = 0; i < 7; i++) { const q = (i - 3) / 3, X1 = x + q * 62, base = py + v * (gap + 26 * (1 - q * q) + 6), tip = py + v * (gap - 5 + 16 * q * q); E.globalAlpha = .9 * k; for (const [w, c] of [[8, '#1fb8d8'], [5, '#eaffff']]) { E.fillStyle = c; E.beginPath(); E.moveTo(X1 - w, base); E.quadraticCurveTo(X1 + p.dir * 2, (base + tip) / 2, X1 + p.dir * 3, tip); E.lineTo(X1 + w, base); E.fill(); } } E.globalAlpha = 1; if (u < .5) { energy.burst('cyan', x, py, 66 * (1 - u), s.t * 9, .8); ring(x, py, 30 + u * 80, '#9ff6ff', 2.5, 0, 1, .7, 1 - u * 2); } lamp(x / 1 - px + p.x, p.y, 190, [.4, 1.7, 1.9]); },
      crane(p, s, left, { px, py, time }) { for (const q of s.blades || []) { const x = X(q.x), y = Y(q.y); energy.comet('gold', x, y, -Math.sin(q.a), Math.cos(q.a), .7); E.save(); E.translate(x, y); E.rotate(time * 14 + q.a); for (const [z, c] of [[1.3, '#ff9a2e'], [1, '#fffaf0']]) { E.fillStyle = c; E.beginPath(); E.moveTo(15 * z, 0); E.lineTo(0, 4 * z); E.lineTo(-15 * z, 0); E.lineTo(0, -4 * z); E.fill(); } E.restore(); lamp(q.x, q.y, 60, [1.7, 1.2, .6]); } ring(px, py, 26, '#ffe6b0', 2, time * 2 % 1, time * 2 % 1 + .5); },
      legion(p, s, left, { px, py, time }) { const L = s.parts || []; L.forEach((q, i) => { const n = L[(i + 1) % L.length], x = X(q.x), y = Y(q.y), x2 = X(n.x), y2 = Y(n.y), pts = Array.from({ length: 6 }, (_, j) => { const u = j / 5, w = j && j < 5 ? (Math.random() - .5) * 13 : 0; return [x + (x2 - x) * u + w, y + (y2 - y) * u + w]; }); for (const [w, c] of [[5, '#5a1fb8'], [2.6, '#c65cff'], [1, '#ffffff']]) { E.strokeStyle = c; E.lineWidth = w; E.beginPath(); pts.forEach(([a, b]) => E.lineTo(a, b)); E.stroke(); } for (const [b, z, c] of [[A, 9, '#20142e'], [A, 7, '#8a7aa8'], [E, 3.5, '#e6c8ff']]) { b.save(); b.translate(x, y); b.rotate(q.a); b.fillStyle = c; b.beginPath(); b.moveTo(z * 1.5, 0); b.lineTo(0, z * .7); b.lineTo(-z, 0); b.lineTo(0, -z * .7); b.fill(); b.restore(); } if (i % 2) lamp(q.x, q.y, 90, [1, .5, 1.9]); }); energy.burst('violet', px, py, 34, time * 4, .7); },
      hive(p, s, left, { time }) { (s.bees || []).forEach((b, i) => { const x = X(b.x), y = Y(b.y), d = Math.cos(b.a) < 0 ? -1 : 1; energy.comet('gold', x - Math.cos(b.a) * 4, y - Math.sin(b.a) * 4, Math.cos(b.a), Math.sin(b.a), .5); sprite(S.wasp, time * 12 + i, x, y, d, 0, .5); if (i < 5) lamp(b.x, b.y, 60, [1.6, 1, .3]); }); lamp(p.x, p.y, 150, [1.5, .9, .3]); },
    };
    return (g, s, view) => SHOW[s.id]?.(g.player, s, 1 - s.t / s.life, view);
  }

  // What the powers of the twenty ships of rules/fleet.js add to their shots: suns, a wrecking ball, a flock, bubbles...
  function createFleetShow({ A, E, S, energy, ring, line, disc, lamp, puff, X, Y }, { swirl, bolts }) {
    const RAIN = ['#ff9ae0', '#8ff4ff', '#c9ff9a', '#ffe08a'];
    function bubble(x, y, r, time, k = 1) { E.globalAlpha = .16 * k; disc(E, x, y, r, '#8fe6ff'); E.globalAlpha = 1; for (let i = 0; i < 4; i++) ring(x, y, r - i * .7, RAIN[i], 1.4, (time * .25 + i / 4) % 1, (time * .25 + i / 4) % 1 + .34, 1, .95 * k); ring(x, y, r, '#ffffff', .8, 0, 1, 1, .4 * k); E.globalAlpha = k; disc(E, x - r * .38, y - r * .42, r * .17, '#ffffff'); disc(E, x + r * .42, y + r * .4, r * .08, '#ffffff'); E.globalAlpha = 1; }
    // A ship made of light: its own drawing, twice, one on top of the other.
    const ghost = (id, x, y, dir, z, alpha) => { const s = S.ships[id].whole, f = (dir < 0 ? s.left : s.right)[3] || s.right[0], w = s.w * z, h = s.h * z; for (const [k, a] of [[A, alpha], [E, alpha * .55]]) { k.globalAlpha = a; k.drawImage(f.a, x - w / 2, y - h / 2, w, h); k.globalAlpha = 1; } };
    const SHOW = {
      bathy(p, s, { px, py, time }) { for (let i = 0; i < 8; i++) { const u = (time * .8 + i / 8) % 1; ring(px + Math.sin(i * 5 + time * 2) * 34, py + 26 - u * 90, 2 + i % 3 * 1.6, '#8ff4ff', 1.2, 0, 1, 1, 1 - u); } ring(px, py, 46, '#5fe0c8', 1.5, time % 1, time % 1 + .4, .7); lamp(p.x, p.y, 210, [.4, 1.5, 1.4]); },
      nacre(p, s, { px, py, time }) { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832 - time * 1.4; disc(E, px + Math.cos(a) * 48, py + Math.sin(a) * 36, i % 3 ? 2 : 3.4, i % 2 ? '#ffe6ff' : '#d0b0ff'); } energy.burst('violet', px, py, 56, time * 2, .5); lamp(p.x, p.y, 240, [1.4, 1, 1.9]); },
      arsenal(p, s, { px, py, time }) { for (const k of [-1, 1]) energy.burst('orange', px - p.dir * 4, py + k * 11, 18, time * 14 + k, .9); lamp(p.x, p.y, 210, [2, 1.1, .4]); },
      icebreaker(p, s, { px, py, time }) { for (let i = 0; i < 8; i++) { const a = i * .7854 + time * .8, r = 42 + Math.sin(time * 5 + i) * 4; line(E, px + Math.cos(a) * r, py + Math.sin(a) * r * .8, px + Math.cos(a) * (r + 13), py + Math.sin(a) * (r + 13) * .8, '#dffaff', 3); } energy.burst('cyan', px, py, 60, time, .45); lamp(p.x, p.y, 300, [.5, 1.3, 2]); },
      corsair(p, s, { px, py }) { const u = (s.t - (s.shot || 0)) / .2; if (u < 1) for (const k of [-1, 1]) for (let i = 0; i < 4; i++) energy.burst('orange', px + (i - 1.5) * 13, py + k * 15, 17 * (1 - u) + 3, i, 1 - u); if (Math.random() < .4) puff({ look: 'smoke', x: p.x + (Math.random() - .5) * 50, y: p.y, r: 7, life: .8, vy: Math.random() < .5 ? -50 : 50 }); lamp(p.x, p.y, 220, [2, 1.1, .4]); },
      biodome(p, s, { px, py, time }) { for (let i = 0; i < 26; i++) { const a = i * 2.4 + time * (.5 + i % 3 * .3), r = 30 + (i * 23 + time * 30) % 120; E.globalAlpha = 1 - r / 160; disc(E, px + Math.cos(a) * r, py + Math.sin(a) * r * .8, 1.4 + i % 3 * .7, i % 2 ? '#e6ff7a' : '#7dff8a'); } E.globalAlpha = 1; ring(px, py, 44, '#7dff8a', 2, time * .5 % 1, time * .5 % 1 + .6, .7); lamp(p.x, p.y, 240, [.8, 1.8, .6]); },
      dynamo(p, s, { px, py, time }) { const x = px - p.dir * 22; for (let i = 0; i < 4; i++) { const a = Math.floor(time * 16) * 1.7 + i * 1.571; bolts([[x, py], [x + Math.cos(a) * 34, py + Math.sin(a) * 34], [x + Math.cos(a + .4) * 66, py + Math.sin(a + .4) * 60]], '#5fa8ff', .7); } ring(x, py, 28, '#ffcf6a', 2.4, 0, 1, .95); energy.burst('cyan', x, py, 44, time * 6, .8); lamp(p.x, p.y, 330, [.5, 1.1, 2.4]); },
      obsidian(p, s, { px, py, time }) { energy.burst('orange', px, py, 52 + Math.sin(time * 14) * 5, time * 2, .7); ring(px, py, 38, '#ff7a2c', 2.4, time % 1, time % 1 + .7, .7); lamp(p.x, p.y, 280, [2.4, 1, .3]); },
      ribbon(p, s, { px, py, time }) { const at = a => [px + Math.sin(a) * 165, py + Math.sin(a * 2) * 74]; for (const [w, c, k] of [[5, '#5a2ab0', .35], [1.6, '#ffe08a', .6]]) { E.globalAlpha = k; E.strokeStyle = c; E.lineWidth = w; E.beginPath(); for (let i = 0; i <= 60; i++) E.lineTo(...at(i / 60 * 6.2832)); E.stroke(); } E.globalAlpha = 1; (s.suns || []).forEach((q, i) => { for (let j = 1; j < 14; j++) { E.globalAlpha = (1 - j / 14) * .8; disc(E, ...at(q.a - j * .06), 11 * (1 - j / 15), i ? '#ffcf4a' : '#c77dff'); } E.globalAlpha = 1; energy.burst(i ? 'gold' : 'violet', X(q.x), Y(q.y), 40, time * 4); disc(E, X(q.x), Y(q.y), 9, '#ffffff'); lamp(q.x, q.y, 150, i ? [1.9, 1.4, .5] : [1.4, .7, 2]); }); },
      comet(p, s, { px, py, time }) { energy.burst('cyan', px, py, 44, time * 3, .5); lamp(p.x, p.y, 300, [.6, 1.1, 1.9]); },
      triplane(p, s, { px, py, time }) { for (let i = 0; i < 3; i++) ring(px, py, 32 + i * 7, ['#ff5a4a', '#ffe08a', '#ffffff'][i], 2.4 - i * .5, (time * 2.6 + i / 3) % 1, (time * 2.6 + i / 3) % 1 + .4, .75); lamp(p.x, p.y, 200, [1.9, 1.2, .6]); },
      raven(p, s, { px, py, time }) { E.globalAlpha = .5; swirl(px, py, 78, '#5fe6ff', '#8a94b0', 16, 3); E.globalAlpha = 1; lamp(p.x, p.y, 190, [.4, 1.1, 1.5]); },
      grappler(p, s, { px, py, time }) { const b = s.ball; if (!b) return; const x = X(b.x), y = Y(b.y), n = 9; for (let i = 1; i < n; i++) { const u = i / n, cx = px + (x - px) * u, cy = py + (y - py) * u; disc(A, cx, cy, 4.4, INK); disc(A, cx, cy, 3, i % 2 ? '#a7b0be' : '#6d7787'); disc(E, cx, cy, 3, '#12151c'); } for (let j = 1; j < 8; j++) ring(px, py, Math.hypot(x - px, y - py), '#ffcf4a', 9 - j, (b.a / 6.2832 - j * .028 + 9) % 1, (b.a / 6.2832 - j * .028 + 9) % 1 + .03, 1, .5 - j * .06); disc(A, x, y, 25, INK); disc(E, x, y, 25, '#07080c'); disc(A, x, y, 23, '#4a5361'); disc(A, x - 4, y - 5, 16, '#707b8c'); disc(A, x - 8, y - 9, 6, '#c3ccd8'); for (let i = 0; i < 6; i++) { const a = i * 1.047 + b.a * 1.4; disc(A, x + Math.cos(a) * 16, y + Math.sin(a) * 16, 3, '#ffb92e'); disc(E, x + Math.cos(a) * 16, y + Math.sin(a) * 16, 2.4, '#7a4a08'); } lamp(b.x, b.y, 120, [1.5, 1.3, 1]); },
      dragonfly(p, s, { px, py, time }) { for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -1.571 * k + Math.sin(time * 34 + i) * .35; energy.comet('green', px - p.dir * (6 + i * 8) + Math.cos(a) * 26, py + Math.sin(a) * 26, Math.cos(a), Math.sin(a), 1.1); } lamp(p.x, p.y, 230, [.6, 1.7, 1.3]); },
      lancer(p, s, { px, py, time }) { const x = px + p.dir * 38; if (s.t < .5) { swirl(x, py, 90, '#ff5fd0', '#ffd6f4', 18, 3); energy.burst('rose', x, py, 14 + s.t * 60, time * 6); } else { energy.burst('rose', x, py, 48, time * 9); ring(x, py, 24, '#ffd6f4', 2.4, time * 2 % 1, time * 2 % 1 + .6, 1); } lamp(p.x + p.dir * 50, p.y, 260, [2, .6, 1.8]); },
      rocket(p, s, { px, py, time }) { for (const [k, w] of [[0, 15], [-7, 8], [7, 8]]) energy.fire('orange', px - p.dir * 34, py + k, p.dir, 92 + Math.sin(time * 40) * 12, w); energy.burst('gold', px - p.dir * 38, py, 34, time * 9); for (let i = 0; i < 4; i++) { const u = (time * 3 + i / 4) % 1; E.globalAlpha = 1 - u; line(E, px + p.dir * (44 - u * 60), py - 12 - u * 22, px + p.dir * (14 - u * 60), py - 18 - u * 30, '#fff2c4', 2); line(E, px + p.dir * (44 - u * 60), py + 12 + u * 22, px + p.dir * (14 - u * 60), py + 18 + u * 30, '#fff2c4', 2); } E.globalAlpha = 1; puff({ look: 'smoke', x: p.x - p.dir * 60, y: p.y + (Math.random() - .5) * 20, r: 10, life: .9 }); lamp(p.x - p.dir * 40, p.y, 280, [2.4, 1.3, .4]); },
      mercy(p, s, { px, py, time }) { for (let i = 0; i < 3; i++) { const u = (time * .8 + i / 3) % 1; ring(px, py, 20 + u * 145, i % 2 ? '#ffffff' : '#7dffb0', 2.4, 0, 1, 1, 1 - u); } for (let i = 0; i < 7; i++) { const u = (time * .7 + i * .37) % 1, x = px + Math.sin(i * 4.1) * 70, y = py + 34 - u * 84, r = 4 + i % 3; E.globalAlpha = 1 - u; line(E, x - r, y, x + r, y, '#7dffb0', 3); line(E, x, y - r, x, y + r, '#7dffb0', 3); } E.globalAlpha = 1; lamp(p.x, p.y, 280, [.7, 1.9, 1.2]); },
      eagle(p, s, { px, py, time }) { for (const b of s.flock || []) { const x = X(b.x), y = Y(b.y); for (let i = 0; i < 4; i++) line(E, x - b.dir * (18 + i * 6), y - 9 + i * 6, x - b.dir * (74 + i * 14), y - 9 + i * 6, i % 2 ? '#ffcf4a' : '#fff2c4', 1.8); energy.burst('gold', x, y, 34, time * 2, .6); ghost('eagle', x, y, b.dir, .85, .95); lamp(b.x, b.y, 130, [2, 1.5, .5]); } energy.burst('gold', px, py, 50, time, .5); lamp(p.x, p.y, 240, [1.9, 1.4, .5]); },
      racer(p, s, { px, py, time }) { for (let i = 0; i < 9; i++) { const u = (time * 4 + i * .31) % 1, y = py + ((i * 17) % 60) - 30; E.globalAlpha = 1 - u; line(E, px + p.dir * (40 - u * 150), y, px + p.dir * (8 - u * 170), y, i % 2 ? '#ff7ac8' : '#ffffff', 2); } E.globalAlpha = 1; energy.fire('rose', px - p.dir * 34, py - 3, p.dir, 74, 10); energy.fire('rose', px - p.dir * 34, py + 6, p.dir, 74, 10); lamp(p.x, p.y, 230, [2, .7, 1.5]); },
      bubble(p, s, { px, py, time }) { for (const f of s.held?.keys() || []) bubble(X(f.x), Y(f.y), data.FOES[f.kind].r + 9 + Math.sin(time * 5 + f.seed) * 1.2, time + f.seed); for (const q of s.pops || []) { const u = (s.t - q.t) / .3; if (u > 1) continue; const x = X(q.x), y = Y(q.y); for (let i = 0; i < 10; i++) { const a = i * .628; line(E, x + Math.cos(a) * (16 + u * 26), y + Math.sin(a) * (16 + u * 26), x + Math.cos(a) * (22 + u * 38), y + Math.sin(a) * (22 + u * 38), RAIN[i % 4], 2.6 * (1 - u) + .3); } } for (let i = 0; i < 9; i++) { const u = (time * .55 + i / 9) % 1, a = i * 2.4; bubble(px + p.dir * 30 + Math.cos(a) * u * 150, py + Math.sin(a) * u * 95 - u * 40, 4 + i % 3 * 3, time + i, 1 - u); } bubble(px, py, 48, time); lamp(p.x, p.y, 260, [1.1, 1.6, 1.8]); },
    };
    return (g, s, view) => SHOW[s.id]?.(g.player, s, view);
  }

  // The pieces of the missions, the lost ships and what is carried. The rules are in rules/missions.js.
  const OWN = ['relay', 'capsule', 'shuttle', 'mast', 'probe', 'bomb', 'hulk', 'core'];
  const isPiece = o => OWN.includes(o.kind);
  function createMissionShow({ A, Nn, E, S, energy, ring, line, disc, box, block, lamp, sprite, puff, X, Y, on }) {
    // A circle on the ground: how far it reaches and how much is done.
    const area = (x, y, R, c, done, time) => { ring(x, y, R, c, 1.5, 0, 1, 1, .55); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 3, a % 1, a % 1 + .03); } if (done > .005) { ring(x, y, R - 5, c, 4, 0, done); E.globalAlpha = .07; disc(E, x, y, R, c); E.globalAlpha = 1; } };
    const waves = (x, y, c, time, r = 60) => { for (let i = 0; i < 3; i++) { const u = (time * .7 + i / 3) % 1; ring(x, y, u * r, c, 1.5, 0, 1, 1, .7 - u * .7); } }, life = (x, y, u, c) => { block(x - 27, y, 54, 6, INK); block(x - 26, y + 1, 52 * Math.max(0, u), 4, c); };
    const SHOW = {
      relay(o, x, y, { time }) { const c = o.lit ? '#5fdcff' : o.near ? '#7dffb0' : '#ffcf6a'; const b = y + Math.sin(time * 1.4) * 2; sprite(S.relay, 0, x, b, 1); energy.burst(o.lit ? 'cyan' : o.near ? 'green' : 'gold', x + 14, b - 22, o.near || o.lit ? 12 : 6, time, .9); if (!o.lit) area(x, y, rules.RELAY.reach, c, o.charge, time); if (o.near || o.lit) waves(x + 14, b - 22, c, time, o.lit ? 34 : 60); lamp(o.x, o.y - 10, 140, o.lit ? [.35, 1.1, 1.5] : o.near ? [.5, 1.5, .8] : [1.4, 1, .4]); },
      capsule(o, x, y, { time }) { sprite(S.capsule, 0, x, y + Math.sin(time * 3) * 2, 1); energy.burst('green', x, y + Math.sin(time * 3) * 2, 11 + Math.sin(time * 5) * 2, time, .5); const u = time * .8 % 1; ring(x, y, 18 + u * 26, '#7dffb0', 1.5, 0, 1, 1, 1 - u); lamp(o.x, o.y, 100, [.5, 1.5, .9]); },
      shuttle(o, x, y, { g, time }) { const b = y + Math.sin(time) * 3; for (const q of [-6, 9]) energy.fire('green', x - 40, b + q, 1, 12 + Math.sin(time * 9 + q) * 3, 5); sprite(S.shuttle, 0, x, b, 1); ring(x, y, 60, '#7dffb0', 1.5, 0, 1, 1, g.cargo || g.load ? .5 + Math.sin(time * 7) * .4 : .3); lamp(o.x, o.y, 130, [.55, .95, .75]); },
      // The mast that is being defended, with its life.
      mast(o, x, y, { time }) { const down = o.lost > 0, c = o.lit ? '#5fdcff' : down ? '#7a1a2c' : o.near ? '#7dffb0' : '#ffcf6a'; if (down) A.globalAlpha = Nn.globalAlpha = .45; sprite(S.mast, 0, x, y + Math.sin(time * 1.7) * 2, 1, o.flash > 0 ? .6 : 0); if (!down) energy.burst('cyan', x, y + Math.sin(time * 1.7) * 2, o.lit ? 30 + Math.sin(time * 4) * 3 : 13 + o.charge * 16, time, .7); A.globalAlpha = Nn.globalAlpha = 1; if (!o.lit && !down) area(x, y, rules.MAST.reach, c, o.charge, time); if (o.near && !o.lit && !down) waves(x, y, c, time); if (!o.lit) life(x, y - 42, o.hp / o.maxHp, '#7dffb0'); if (down && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 30, y: o.y, r: 6, life: .8, vy: -24 }); lamp(o.x, o.y, 150, o.lit ? [.35, 1.1, 1.5] : down ? [1.2, .3, .2] : [.7, 1.4, .9]); },
      // The probe drinks from whoever dies in its circle.
      probe(o, x, y, { time }) { const c = o.lit ? '#5fdcff' : o.near ? '#d58aff' : '#ffcf6a'; if (!o.lit) area(x, y, rules.PROBE.reach, c, o.charge, time); sprite(S.probe, time * (o.lit ? 3 : 7), x, y + Math.sin(time * 2) * 3, 1); energy.burst(o.lit ? 'cyan' : 'violet', x, y, 12 + Math.min(1, o.charge) * 24 + Math.sin(time * 6) * 2, time * 2, .5); lamp(o.x, o.y, 150, o.lit ? [.35, 1.1, 1.5] : [1.1, .6, 1.6]); },
      bomb(o, x, y, { time }) { const u = time * 1.2 % 1; sprite(S.bomb, time * 5, x, y, 1); ring(x, y, 16 + u * 26, '#ff9a3c', 1.8, 0, 1, 1, 1 - u); energy.burst('orange', x, y, 13 + Math.sin(time * 9) * 3, time * 3, .35); lamp(o.x, o.y, 110, [1.7, .9, .3]); },
      // A ship adrift: only its outline, calling for help, until it is touched. Then a light crosses it and shows what it is.
      hulk(o, x, y, { time }) {
        const s = o.ship && S.ships[o.ship], full = s ? s.whole : S.wreck, half = full.w / 2, tall = full.h / 2 + 8, b = y + Math.sin(time) * 3, clip = (from, to, draw) => { for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(from, b - tall, to - from, tall * 2); c.clip(); } draw(); for (const c of [A, Nn, E]) c.restore(); }, show = (px = x, z = 1) => sprite(full, s ? s.living ? time * 3 : 3 : 0, px, b, 1, 0, z);
        if (o.shown == null) { sprite(S.shade(o.ship), 0, x, b, 1); for (let i = 0; i < 2; i++) { const u = (time * .45 + i / 2) % 1; ring(x, b, 24 + u * 90, '#ffe08a', 2, 0, 1, .8, (1 - u) * .8); } lamp(o.x, o.y, 150, [.35, .5, .65]); return; }
        const u = o.shown / data.UNVEIL.at; if (u < 1) { const cut = x - half - 6 + (full.w + 12) * u * u * (3 - 2 * u); clip(x - half - 12, cut, show); clip(cut, x + half + 12, () => sprite(S.shade(o.ship), 0, x, b, 1)); line(E, cut, b - tall, cut, b + tall, '#ffffff', 3); energy.burst('gold', cut, b, 26, time * 3); energy.burst('cyan', cut, b - tall, 12, time * 4); energy.burst('cyan', cut, b + tall, 12, -time * 4); lamp(o.x + cut - x, o.y, 220, [2, 1.9, 1.5]); return; }
        const v = o.shown - data.UNVEIL.at, flash = Math.exp(-v * 5), go = s ? Math.max(0, o.shown - data.UNVEIL.leave + .55) : 0, far = go * go * 1500; if (far) for (const [fy, k] of s.exhaust?.length ? s.exhaust : [[0, 1]]) energy.fire(s.tone || 'cyan', x + far - s.back, b + fy, 1, 60 + go * 260, 7 * k);
        show(x + far); if (v < 1) { ring(x, b, 30 + v * 150, '#ffe08a', 4 * (1 - v), 0, 1, .8, 1 - v); ring(x, b, 20 + v * 90, '#9fe8ff', 3 * (1 - v), 0, 1, .8, 1 - v); energy.burst('gold', x, b, 150 * flash, time, flash); }
        if (s && !go) for (let i = 0; i < 5; i++) { const a = time * .7 + i * 1.257; energy.burst('gold', x + Math.cos(a) * (half + 6), b + Math.sin(a) * tall, 5 + Math.sin(time * 5 + i * 2) * 3, time * 2, .9); } if (!s) { const on = time % 1.4 < .7; energy.burst('orange', x + 28, b - 26, on ? 13 : 4, time, .9); lamp(o.x + 28, o.y - 26, 90, on ? [1.6, .8, .2] : [.3, .15, .05]); } lamp(o.x + far, o.y, 190, [1.1 + flash * 2, 1 + flash * 2, .8 + flash * 1.6]);
      },
      token(o, x, y, { time }) { sprite(S.token, 0, x, y + Math.sin(o.t * 4) * 2, 1); ring(x, y, 14, '#ffd98a', 1.2, 0, 1, 1, .35 + .25 * Math.sin(time * 5)); lamp(o.x, o.y, 60, [.55, .4, .15]); },
      core(o, x, y, { time }) { sprite(S.core, o.t * 7, x, y + Math.sin(o.t * 4) * 2, 1); ring(x, y, 11, '#7dfff0', 1.4, time % 1, time % 1 + .55, 1, .9); lamp(o.x, o.y, 60, [.4, 1.5, 1.4]); },
    };
    return (g, { px, py, time }) => {
      const p = g.player; for (const o of g.items) if (SHOW[o.kind] && on(o.x, o.y, 210)) SHOW[o.kind](o, X(o.x), Y(o.y), { g, time });
      for (let i = 0; i < g.cargo; i++) { const q = p.trail[Math.min(p.trail.length - 1, 14 + i * 9)]; if (q) { sprite(S.capsule, 0, X(q[0]) - p.dir * 22, Y(q[1]), p.dir, 0, .85); lamp(q[0], q[1], 60, [.4, 1.2, .7]); } }
      // The charge on board beats faster as its time runs out.
      if (g.load) { const u = 1 - g.load.t / g.load.life, x = px - p.dir * 40, y = py + 14, c = u < .3 ? '#ff4433' : '#ffb23c'; line(E, px - p.dir * 16, py + 4, x, y, '#8a93a8', 1.5); sprite(S.bomb, time * 6, x, y, 1); ring(x, y, 17, c, 3, 0, u); energy.burst('orange', x, y, 13 + Math.abs(Math.sin(time * (3 + (1 - u) * 14))) * 12, time * 4, .8); lamp(p.x - p.dir * 40, p.y + 14, 100, u < .3 ? [2, .4, .3] : [1.6, 1, .3]); }
      const h = g.hauler; if (h && !(h.lost > 0) && on(h.x, h.y, 90)) { const x = X(h.x), y = Y(h.y); for (const q of [-7, 10]) energy.fire('cyan', x - h.dir * 52, y + q, h.dir, h.moving ? 34 : 12, 6); sprite(h.nine ? S.shuttle : S.hauler, 0, x, y, h.dir, h.flash > 0 ? .5 : 0); block(x - 31, y - 40, 62, 6, INK); block(x - 30, y - 39, 60 * Math.max(0, h.hp / h.maxHp), 4, '#7dffb0'); if (!h.moving) ring(x, y, 270, '#7dffb0', 1.5, 0, 1, 1, .35); lamp(h.x, h.y - 10, 120, [.8, .95, .9]); }
    };
  }

  // The pieces that the bosses call to protect themselves, and what ties them to their owner. Their rules are in rules/weakness.js.
  const LOOK$2 = { pylon: ['obelisk', 'violet', '#c65cff', [1.1, .5, 1.7]], tentacle: ['tentacles', 'rose', '#ff5fd0', [1.3, .4, 1.1]], hourglass: ['spiral', 'cyan', '#5fdcff', [.4, 1.3, 1.7]], artery: ['tumour', 'rose', '#ff5a6a', [1.7, .4, .4]] };
  function createBossShow({ A, Nn, E, S, energy, ring, line, block, lamp, sprite, puff, X, Y }) {
    const cord = (x, y, u, v, c, time, thick = 1) => { for (const [w, col, a] of [[5 * thick, c, .28], [1.6 * thick, '#ffffff', .75]]) { E.globalAlpha = a; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); for (let i = 0; i <= 12; i++) { const k = i / 12, s = Math.sin(k * 3.14) * Math.sin(k * 9 - time * 9) * 7; E.lineTo(x + (u - x) * k + s * .5, y + (v - y) * k + s); } E.stroke(); } E.globalAlpha = 1; };
    const life = (f, x, y, c) => { block(x - 21, y, 42, 5, INK); block(x - 20, y + 1, 40 * Math.max(0, f.hp / f.maxHp), 3, c); };
    const still = (id, f, x, y, time, z) => { const s = S.decor[id].frames, q = s[Math.floor(time * (S.decor[id].fps || 7) + f.seed) % s.length], w = q.w * z, h = q.h * z; for (const [k, n] of [[A, 'a'], [E, 'e']]) k.drawImage(q[n], x - w / 2, y - h / 2, w, h); return h; };
    // True when it has drawn it.
    return (g, f, time, moving) => {
      const x = X(f.x), y = Y(f.y), o = g.foes.find(q => q.id === f.of), hit = f.flash > 0;
      if (f.kind === 'mirror') { S.giants.draw({ a: A, n: Nn, e: E }, 'quartz', time, x, y, f.dir, { z: .55, alpha: .9 }); E.globalAlpha = .3; energy.burst('cyan', x, y, 90, time * .4, .3); E.globalAlpha = 1; life(f, x, y - 86, '#7fe0ff'); lamp(f.x, f.y, 130, [.4, 1, 1.4]); return; }
      if (f.kind === 'plate' || f.kind === 'scrap') { sprite(S.boulder, time * 3 + f.seed, x, y, 1, hit ? .5 : 0, f.kind === 'plate' ? .85 : .62); if (f.kind === 'scrap' && o) cord(x, y, X(o.x), Y(o.y), '#8dff9a', time, .6); life(f, x, y - 30, '#ffb23c'); lamp(f.x, f.y, 90, [1.4, .9, .3]); return; }
      if (f.kind === 'sphere') { if (o) cord(x, y, X(o.x), Y(o.y), '#ffcf4a', time); energy.burst('gold', x, y, 34 + Math.sin(time * 7 + f.seed) * 3, time, .9); for (const k of [A, E]) { const t = k.createRadialGradient(x - 4, y - 5, 1, x, y, 15); t.addColorStop(0, '#fffbe0'); t.addColorStop(.45, hit ? '#ffffff' : '#ffb347'); t.addColorStop(1, '#7a3408'); k.fillStyle = t; k.beginPath(); k.arc(x, y, 14, 0, 6.2832); k.fill(); } ring(x, y, 20, '#ffe9a0', 1.4, 0, 1, .4); life(f, x, y - 30, '#ffcf4a'); lamp(f.x, f.y, 110, [1.7, 1.2, .4]); return; }
      const [id, tone, c, l] = LOOK$2[f.kind]; if (o && f.kind !== 'hourglass') cord(x, y, X(o.x), Y(o.y), c, time);
      energy.burst(tone, x, y, 44 + Math.sin(time * 6 + f.seed) * 4, time * .5, hit ? .95 : .55); const shake = f.mark > 0 ? Math.random() * 4 - 2 : 0, h = still(id, f, x + shake, y, time, f.kind === 'tentacle' ? 1.3 : f.kind === 'artery' ? 1.4 : 1);
      if (f.kind === 'tentacle' && f.mark > 0) line(E, x, y, x + Math.cos(f.a) * 120, y + Math.sin(f.a) * 120, Math.floor(time * 14) % 2 ? '#ff4433' : '#ffa64d', 2);
      // The sand that is left, all round it.
      if (f.kind === 'hourglass') { const u = Math.max(0, f.left / 8); ring(x, y, 50, '#0b1c2c', 7); ring(x, y, 50, u < .35 ? '#ff5a4a' : '#5fdcff', 4, 0, u); for (let i = 0; i < 12; i++) { const a = i * .5236 - time * 1.4; line(E, x + Math.cos(a) * 58, y + Math.sin(a) * 58, x + Math.cos(a) * 65, y + Math.sin(a) * 65, c, 1.5); } }
      if (moving && Math.random() < .3) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 34, y: f.y + (Math.random() - .5) * 34, vx: 0, vy: -40, life: .5, c }); life(f, x, y - h / 2 - 9, c); lamp(f.x, f.y, 150, l);
    };
  }

  // The inside of The Trench. From back to front: the hollow, what holds the organ and the organ, the glands and their drops; then the ship and its shots, drawn by view.js; then the walls, which hide where everything hangs from.
  // The acid is light and lens, not a picture: it is made in draw/acid.js over the finished scene. The pictures are the author's, at their own size.
  const K$6 = data.BELLY.k, W$4 = data.BELLY.size[0] * K$6, H$3 = data.BELLY.size[1] * K$6, AT = [50 * K$6, 15 * K$6]; // where the hollow goes in the picture (scripts/belly.py)
  const INSIDE = [W$4, H$3, 1 / K$6];
  // Past its edges the picture goes on, mirrored: a wide screen sees more of it, not a larger one.
  function mirrored(layers, pic, x, y, w, h, wide, tall) { for (const [c, l] of layers) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const u = x + i * w, v = y + j * h; if (u > wide || v > tall || u + w < 0 || v + h < 0) continue; c.save(); c.translate(i ? 2 * (i > 0 ? x + w : x) : 0, j ? 2 * (j > 0 ? y + h : y) : 0); c.scale(i ? -1 : 1, j ? -1 : 1); c.drawImage(pic[l], x, y, w, h); c.restore(); } }
  function createBellyShow({ A, Nn, E, energy, line, lamp, puff, X, Y }) {
    // The back wall is painted for the dark: here it has the light of the organ and of the acid.
    let pics = null; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
    const brings = lent('giants/belly', p => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const k = c.getContext('2d'); k.drawImage(p.walls.a, 0, 0, 1024, 512); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#fff'; k.fillRect(0, 0, 1024, 512); k.globalCompositeOperation = 'destination-over'; k.fillStyle = '#000'; k.fillRect(0, 0, 1024, 512); const deep = document.createElement('canvas'); deep.width = p.cavity.a.width; deep.height = p.cavity.a.height; const d = deep.getContext('2d'); d.drawImage(p.cavity.a, 0, 0); d.globalCompositeOperation = 'color-dodge'; d.fillStyle = '#7a7278'; d.fillRect(0, 0, deep.width, deep.height); d.globalCompositeOperation = 'destination-in'; d.drawImage(p.cavity.a, 0, 0); return { ...p, deep, glass: c }; }), get = () => pics = brings();
    // A piece: where its pivot goes, how wide it is, which part of it is the pivot, its turn.
    function put(key, x, y, w, ax, ay, a = 0, { alpha = 1, h, glow = 0, only } = {}) { const q = pics[key], high = h ?? q.a.height * w / q.a.width; for (const [c, l] of LAYERS) { if (only && l !== only) continue; c.save(); c.globalAlpha = alpha; c.translate(x, y); c.rotate(a); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -w * ax, -high * ay, w, high); if (glow && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow; c.drawImage(q.a, -w * ax, -high * ay, w, high); } c.restore(); } }
    // A curtain of acid: first the lines where its rays will be, and then the rays, from wall to wall.
    function curtain(b, r, time) {
      const R = data.BELLY.ray, L = 760, fade = r.on ? Math.max(0, 1 - ((r.t - R.warn) / R.burn) ** 3) : 1, c = Math.floor(time * 13) % 2 ? '#ff4433' : '#ffa64d', mx = W$4 / 2, my = H$3 / 2, mid = mx * r.nx + my * r.ny, k0 = Math.floor((mid - 560 - r.c) / R.gap);
      for (let k = k0; k < k0 + 15; k++) {
        const o = r.c + (k + .5) * R.gap - mid, px = mx + r.nx * o, py = my + r.ny * o; for (const l of [A, E]) { l.save(); l.translate(X(b.x + px), Y(b.y + py)); l.rotate(r.a); }
        if (!r.on) { E.globalAlpha = .1 + r.u * .14; E.fillStyle = '#ff4433'; E.fillRect(-L, -13, L * 2, R.half * 2); E.globalAlpha = 1; const h = R.half * (1.5 - r.u * .5); E.fillStyle = c; for (let i = -L + time * 60 % 14; i < L; i += 14) { E.fillRect(i, -h, 7, 1.4); E.fillRect(i, h, 7, 1.4); } }
        else { const h = R.half * fade; A.fillStyle = '#1c5a10'; A.fillRect(-L, -h * .9, L * 2, h * 1.8); energy.beam('acid', -L, 0, 1, L * 2, h * 1.7, time + k * .37); energy.beam('green', -L, 0, 1, L * 2, h * .8, time * 1.5 + k); }
        for (const l of [A, E]) l.restore(); if (r.on) for (const s of [-1, 0, 1]) lamp(b.x + px - r.ny * s * 230, b.y + py + r.nx * s * 230, 150, [.6, 1.8, .3], fade);
      }
    }
    return {
      warm: get, get ready() { return !!get(); }, get mask() { return pics?.glass; },
      back(b, time, moving) {
        const x = X(b.x), y = Y(b.y), q = pics.cavity; A.fillStyle = '#08030b'; A.fillRect(0, 0, A.canvas.width, A.canvas.height); A.drawImage(pics.deep, x + AT[0], y + AT[1], q.a.width * K$6, q.a.height * K$6);
        const [ax, ay] = b.at.map(v => v * K$6), out = b.s === 'spit' ? Math.min(1, b.out / 1.2) : 0, hot = Math.max(0, b.foe.flash) / .08, beat = 1 + .025 * Math.sin(time * 5) + .035 * Math.min(1, hot), far = b.len - out * 52, wane = b.size * beat, slack = wane * (1 + (1 - b.size) * .22), cord = far - 96.3 * slack, wide = 19 * b.size; // empty, it hangs longer than wide
        // Its organ hangs from a cord, and the cord from a support that the wall hides.
        const ox = x + ax + far * Math.sin(b.a), oy = y + ay + far * Math.cos(b.a);
        if (!(b.won && b.out > .5)) put('organo', ox, oy, 112 * wane, .5, .642, -b.a, { h: 112 * slack * pics.organo.a.height / pics.organo.a.width, glow: hot > 0 ? .3 * Math.min(1, hot) : 0 }); else energy.burst('gold', ox, oy, 120 * (1.5 - b.out), time * 6, Math.max(0, 1.5 - b.out));
        // The cord goes over the far lip of its opening and down into it: only the near lip hides its end.
        for (const [c, l] of LAYERS) { c.save(); c.translate(x + ax, y + ay); c.rotate(-b.a); c.beginPath(); c.rect(-60, -20, 120, cord + 20); c.ellipse(0, cord, 8.7 * wane, 3 * wane, 0, 0, Math.PI); c.clip(); c.imageSmoothingQuality = 'high'; c.drawImage(pics.tendon[l], -wide / 2, -12, wide, cord + 17); c.restore(); } put('anclaje', x + ax, y + ay + 5, 150, .47, .74);
        // About to fire, it swells with light. Hidden, its opening glows.
        if (b.s === 'in') { if (!b.guard && b.gun < .45) energy.burst('green', ox, oy, 26 + (1 - b.gun / .45) * 60, time * 7, 1 - b.gun / .45); if (b.up > .3) { energy.burst('green', x + ax, y + ay + 20, 60 + 16 * Math.sin(time * 14), time * 3, b.up); lamp(b.x + ax, b.y + ay + 30, 260, [.7, 1.8, .3], b.up); } if (b.rays) curtain(b, b.rays, time); }
        const pulse = .85 + .15 * Math.sin(time * 5) + (1 - b.life) * .3 * Math.sin(time * 17); if (!out) { lamp(b.foe.x, b.foe.y, 250, [1.9 * pulse, 1.05 * pulse, .35]); if (hot > 0) lamp(b.foe.x, b.foe.y, 210, [2, 1.6, .9]); } if (moving && b.life < .5 && b.s === 'in' && Math.random() < .25) puff({ look: 'fire', x: b.foe.x + (Math.random() - .5) * 60, y: b.foe.y + (Math.random() - .5) * 60, r: 4 + Math.random() * 5, life: .6, vy: -20 });
        for (const o of b.glands) { const lean = Math.max(-0.5, Math.min(.5, Math.atan2(rules.roofAt(o.x + 22) - rules.roofAt(o.x - 22), 44))) * .75, u = o.charge, gx = x + o.x, gy = y + o.y + 14; put('glandula', gx, gy, o.w * (1 + .05 * u), .5, .82, lean); if (u) { put('gota', gx - Math.sin(lean) * 6, gy + 3, 4 + u * 15, .5, .1, 0, { alpha: .92 }); energy.burst('green', gx, gy + 6, 8 + u * 20, time * 3, u * .55); lamp(b.x + o.x, b.y + o.y + 18, 70, [.6 * u, 1.5 * u, .3 * u]); } }
        for (const o of b.drops) { const dx = x + o.x, dy = y + o.y, g = E.createLinearGradient(0, dy - 20 - o.v * .16, 0, dy); g.addColorStop(0, '#a8ff3c00'); g.addColorStop(1, '#c8ff6a90'); E.fillStyle = g; E.fillRect(dx - 1.1, dy - 20 - o.v * .16, 2.2, 20 + o.v * .16); put('gota', dx, dy, o.r * 2.15, .5, .65, 0, { alpha: .94 }); lamp(b.x + o.x, b.y + o.y, 60, [.5, 1.3, .25]); }
      },
      front(b, W_, H_, time) {
        const x = X(b.x), y = Y(b.y); for (const q of b.ripples) { const u = q.t / .42; if (u < 1) put('salpicadura', x + q.x, y + q.y + 3, 26 + 46 * u, .5, .93, 0, { alpha: (1 - u) * .9, h: (12 + 30 * Math.sin(u * 2.6)) }); if (q.t < .6) lamp(b.x + q.x, b.y + q.y, 120, [.5, 1.5, .3], 1 - q.t / .6); }
        const step = 150; for (let i = 60; i < W$4; i += step) lamp(b.x + i, b.y + rules.acidAt(b, i) + 6, 150, [.16, .62, .16]);
        mirrored(LAYERS, pics.walls, x, y, W$4, H$3, W_, H_);
        // The way out opens.
        if (b.s === 'spit') { const u = Math.min(1, b.out / 1.2), ex = x + data.BELLY.exit[0] * K$6, ey = y + data.BELLY.exit[1] * K$6; energy.burst('gold', ex, ey, 30 + 150 * u, time * 2, u); energy.burst('orange', ex, ey, 60 + 210 * u, -time, u * .6); lamp(b.x + data.BELLY.exit[0] * K$6, b.y + data.BELLY.exit[1] * K$6, 330 * u, [2, 1.4, .7]); }
      },
      // What the pass of the acid needs. `X0`, `Y0`: corner of the screen in the world.
      acid(b, X0, Y0, wide, tall) {
        let l = 45, r = 908; const y = b.level, inside = v => rules.roofAt(v) < y && y < rules.floorAt(v); while (l < 900 && !inside(l)) l += 4; while (r > l && !inside(r)) r -= 4;
        return { mask: pics.glass, view: [X0 - b.x, Y0 - b.y, wide, tall], level: y, t: b.t, span: [l, r], rip: b.ripples.filter(q => q.wet).slice(-10).map(q => [q.x, q.t, 1]), lamp: [b.foe.x - b.x, b.foe.y - b.y, b.s === 'in' ? 1 : .3] };
      },
    };
  }

  // The inside of the hangar of the Iron Goliath. From back to front: its far wall, the doors, the reactor on its mount; then the ship, the fighters and the shots, drawn by view.js; then its ceiling and its floor.
  // All of it is the author's, put together by scripts/hangar.py; here there is only light.
  const [W$3, H$2] = data.DEN.size, K$5 = .5;
  function createHangarShow({ A, Nn, E, energy, lamp, puff, X, Y }) {
    let pics = null; const brings = lent('giants/hangar'), LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], get = () => pics = brings();
    const put = (key, x, y, { a = 0, z = 1, flip = 1, glow = 0 } = {}) => { const q = pics[key], w = q.a.width * K$5 * z, h = q.a.height * K$5 * z; for (const [c, l] of LAYERS) { c.save(); c.translate(x, y); c.rotate(a); c.scale(1, flip); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -w / 2, -h / 2, w, h); if (glow && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow; c.drawImage(q.a, -w / 2, -h / 2, w, h); } c.restore(); } };
    return {
      warm: get, get ready() { return !!get(); },
      back(b, W_, H_, time, moving) {
        const x = X(b.x), y = Y(b.y), out = b.s === 'spit' ? Math.min(1, b.out / 1.2) : 0; A.fillStyle = '#05060a'; A.fillRect(0, 0, W_, H_); mirrored(LAYERS, pics.back, x, y, W$3, H$2, W_, H_);
        // The way out: the light of outside, until the doors shut.
        const open = b.s === 'spit' ? b.vent ? 0 : 1 : 1 - b.shut, g = E.createLinearGradient(x, 0, x + 170, 0); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#7fd0ff00'); E.globalAlpha = .5 * open; E.fillStyle = g; E.fillRect(x - 200, y + 60 + 210 * (1 - open), 370, 420 * open); E.globalAlpha = 1; for (let i = 0; i < 4; i++) lamp(b.x + 20, b.y + 110 + i * 105, 190, [.5, .9, 1.4], open);
        const half = 209 * (1 - open), shake = b.shut > 0 && b.shut < 1 ? Math.sin(time * 60) * .8 : 0; put('door', x + 42 + shake, y + 61 + half - 104.5); put('door', x + 42 - shake, y + H$2 - 61 - half + 104.5, { flip: -1 });
        // Its reactor beats faster as the end comes.
        const u = b.u || 0, rate = 3 + u * 13, beat = Math.max(0, Math.sin(b.t * rate)) ** 3, hot = Math.min(1, Math.max(0, b.foe.flash) / .08), rx = X(b.foe.x), ry = Y(b.foe.y);
        if (!(b.won && b.out > .5)) { put('mount', rx, ry, { a: time * .12 }); put('reactor', rx, ry, { z: 1 + .02 * beat, glow: hot * .3 }); energy.burst(u > .7 ? 'rose' : 'orange', rx, ry, 26 + beat * 22 + u * 14, time * 2, .5 + beat * .4); } else energy.burst('gold', rx, ry, 150 * (1.5 - b.out), time * 6, Math.max(0, 1.5 - b.out));
        lamp(b.foe.x, b.foe.y, 300 + beat * 60, [2, 1.05 - u * .5, .35], .7 + beat * .4); if (hot > 0) lamp(b.foe.x, b.foe.y, 220, [2, 1.6, .9]); for (const v of [250, 480, 700]) { lamp(b.x + v, b.y + 120, 210, [.75, .85, 1.1]); lamp(b.x + v, b.y + H$2 - 90, 210, [.7, .75, .9]); }
        if (moving && b.life < .6 && b.s === 'in' && Math.random() < .35) puff({ look: Math.random() < .5 ? 'smoke' : 'fire', x: b.foe.x + (Math.random() - .5) * 90, y: b.foe.y + (Math.random() - .5) * 90, r: 5 + Math.random() * 6, life: .7, vy: -26 });
        if (b.vent) { energy.burst('orange', rx, ry, 120 + out * 700, time * 3, 1 - out * .5); lamp(b.foe.x, b.foe.y, 900, [2.4, 1.3, .5], 1.4 - out); }
      },
      front(b, W_, H_, time) {
        const x = X(b.x), y = Y(b.y); mirrored(LAYERS, pics.walls, x, y, W$3, H$2, W_, H_);
        // The lights of the alarm.
        if (b.shut > 0 && b.s === 'in' && Math.floor(time * 5) % 2) for (let i = 0; i < 5; i++) lamp(b.x + 100 + i * 190, b.y + 70, 210, [2, .3, .15]); if (b.s === 'spit' && b.won) { const u = Math.min(1, b.out / 1.2); energy.burst('gold', X(b.foe.x), Y(b.foe.y), 80 + 520 * u, -time, u * .8); }
      },
    };
  }

  // The bosses in pieces: their drawings, one piece at a time as rules/rigs.js places them, and what warns of each blow.
  // The pieces are the author's, never enlarged. Lights, lines and sparks are made here. Each one is brought when the ship reaches its region.
  const HUE$1 = { hot: 'orange', red: 'rose', pink: 'rose', ice: 'cyan', green: 'green', gold: 'gold', amber: 'gold', rock: 'orange' };
  function createRigShow({ A, Nn, E, S, turned, energy, ring, line, box, disc, lamp, puff, X, Y }) {
    const held = rack(3, s => { free(s.pics); if (s.pics) free(shades.get(s.pics)); }), blink = time => Math.floor(time * 13) % 2 ? '#ff4433' : '#ffa64d', LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
    function get(kind) { let s = held.get(kind); if (!s) { s = held.set(kind, { pics: null }); bringAll('giants/rig-' + (data.TWIN[kind] || kind)).then(p => { if (s.gone) free(p); else s.pics = p; }, e => { console.error(e); held.delete(kind); }); } return s.pics; }
    // The same piece in the shade, for what is behind: made once.
    const shades = new WeakMap(); function shaded(pics, key) { let all = shades.get(pics); if (!all) shades.set(pics, all = {}); if (!all[key]) { const q = pics[key]; if (!q) return null; const dark = (img, tone, how) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const k = c.getContext('2d'); k.drawImage(img, 0, 0); k.globalCompositeOperation = how; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; all[key] = { a: dark(q.a, 'rgba(10,6,20,.56)', 'source-atop'), n: q.n, e: dark(q.e, 'rgba(0,0,0,.6)', 'destination-out') }; } return all[key]; }
    function stamp(f, pics, s, glow, cut) {
      const P = data.RIG[f.kind].pieces[s.key], q = s.dim ? shaded(pics, s.key) : pics[s.key]; if (!q || s.alpha <= 0) return; const x = X(s.free ? s.x : f.x - f.dir * s.x), y = Y(s.free ? s.y : f.y + s.y), over = s.free ? s.face > 0 : f.dir > 0, far = Math.max(P.w, P.h) * s.k; if (x < -far || y < -far || x > A.canvas.width + far || y > A.canvas.height + far) return;
      for (const [c, l] of LAYERS) { c.save(); c.globalAlpha = Math.max(0, s.alpha); c.translate(x, y); if (over && !s.free) c.scale(-1, 1); c.rotate(s.a); if (over && s.free) c.scale(-1, 1); c.scale(s.k, s.k); c.imageSmoothingQuality = 'high'; if (cut && l === 'e') { const was = c.globalCompositeOperation; c.globalCompositeOperation = 'destination-out'; c.drawImage(q.a, -P.at[0], -P.at[1], P.w, P.h); c.globalCompositeOperation = was; } c.drawImage(q[l], -P.at[0], -P.at[1], P.w, P.h); if (glow && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .14 * s.alpha; c.drawImage(q.a, -P.at[0], -P.at[1], P.w, P.h); } c.restore(); }
    }
    // A round piece that opens: cut in plates that slide out from its middle. Its lit heart, if it has one, stays.
    const PLATES = 8, HEART = { core: 44 };
    function opened(f, pics, s) {
      const P = data.RIG[f.kind].pieces[s.key], q = pics[s.key], x = X(f.x - f.dir * s.x), y = Y(f.y + s.y), R = Math.max(P.w, P.h), heart = HEART[s.key] || 0; if (!q) return;
      for (const [c, l] of LAYERS) { c.save(); c.translate(x, y); if (f.dir > 0) c.scale(-1, 1); c.rotate(s.a); c.scale(s.k, s.k); c.imageSmoothingQuality = 'high'; const draw = () => c.drawImage(q[l], -P.at[0], -P.at[1], P.w, P.h);
        if (heart) { c.save(); c.beginPath(); c.arc(0, 0, heart, 0, 7); c.clip(); draw(); c.restore(); }
        for (let i = 0; i < PLATES; i++) { const a = (i + .5) / PLATES * 6.2832, w = 3.1416 / PLATES, d = s.split / s.k; c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.beginPath(); c.arc(0, 0, R, a - w, a + w); c.arc(0, 0, heart, a + w, a - w, true); c.closePath(); c.clip(); draw(); c.restore(); } c.restore(); }
    }
    // The ray that sweeps. It is born in the throat, in a layer under the head: the pieces of the head are cut out of its light.
    const HEAD = new Set(['jaw', 'skull']);
    function sweep(g, q, time, moving) {
      const x = X(q.x), y = Y(q.y), c = Math.cos(q.a), s = Math.sin(q.a), W = A.canvas.width, H = A.canvas.height;
      if (!q.on) { energy.burst('violet', x, y, 40 + q.u * 170, -time * 5, .75 * q.u); energy.burst('rose', x, y, 24 + q.u * 120 + Math.sin(time * 22) * 8, time * 7, .95); lamp(q.x, q.y, 160 + q.u * 420, [2, .5, 1.6]); if (q.u > .55) { dash(x, y, x + c * q.len, y + s * q.len, time, blink(time), 3); const start = q.up ? 1 : -1, R = 220; for (let i = 0; i < 4; i++) { const u = (time * .5 + i / 4) % 1, v = start * (1.5708 - u * 3.1416), a = q.dir > 0 ? v : Math.PI - v, x1 = x + Math.cos(a) * R, y1 = y + Math.sin(a) * R, t = a - start * q.dir * 1.5708; E.globalAlpha = Math.sin(u * Math.PI); for (const w of [-2.5, 2.5]) line(E, x1, y1, x1 + Math.cos(t + w) * 17, y1 + Math.sin(t + w) * 17, blink(time), 3.6); E.globalAlpha = 1; } } return; }
      const beat = Math.sin(time * 31) * 7, wide = 150; E.save(); E.beginPath(); E.rect(0, 0, W, H); for (const h of g.cover?.list || []) E.rect(X(h.x0) - 14, Y(h.y0) - 10, h.x1 - h.x0 + 28, h.y1 - h.y0 + 20); E.clip('evenodd'); E.translate(x, y); E.rotate(q.a); E.beginPath(); E.moveTo(-8, -16); E.quadraticCurveTo(46, -22, 120, -wide); E.lineTo(q.len + 60, -wide); E.lineTo(q.len + 60, wide); E.lineTo(120, wide); E.quadraticCurveTo(46, 22, -8, 16); E.clip();
      energy.beam('rift', -8, 0, 1, q.len + 8, 94 + beat, time); energy.beam('rose', -8, 0, 1, q.len + 8, 72 - beat * .6, time * 1.4); energy.beam('rose', -8, 0, 1, q.len + 8, 34, time * 2.1); E.restore();
      energy.burst('rose', x, y, 96 + Math.sin(time * 30) * 10, time * 9, 1); const ex = q.x + c * q.len, ey = q.y + s * q.len; energy.burst('violet', X(ex), Y(ey), 170 + Math.random() * 30, -time * 5, .8); energy.burst('rose', X(ex), Y(ey), 120 + Math.random() * 30, time * 8, 1); energy.burst('gold', X(ex), Y(ey), 62, -time * 9, .9); lamp(ex, ey, 380, [2.2, .8, 1.6]); for (let d = 60; d < q.len; d += 130) lamp(q.x + c * d, q.y + s * d, 330, [1.9, .45, 1.6]);
      if (moving) for (let i = 0; i < 5; i++) { const w = (Math.random() - .5) * 120; puff({ look: i % 2 ? 'fire' : 'smoke', x: ex - s * w, y: ey + c * w, vx: -c * 60 * Math.random(), vy: -s * 70 * Math.random(), r: 8 + Math.random() * 11, life: .9 }); }
    }
    // It drinks: the light goes from joint to joint, from the walls to its mouth, and each joint keeps burning.
    function drink(f, time) { for (const { path, size } of f.lines || []) path.forEach((q, i) => { const x = X(q.x), y = Y(q.y); if (x < -60 || y < -60 || x > A.canvas.width + 60 || y > A.canvas.height + 60) return; const wave = Math.max(0, Math.cos((i * .55 + time * (4 + f.charge * 7)))) ** 5, k = f.charge * .45 + wave * .8; energy.burst('rose', x, y, (12 + 20 * k) * size, time * 3 + i, Math.min(1, k)); if (i && wave > .5) { const o = path[i - 1]; line(E, x, y, X(o.x), Y(o.y), '#ff9ae6', 2 + wave * 3); } if (wave > .8) lamp(q.x, q.y, 110, [1.6, .4, 1.1]); }); }
    const dash = (x0, y0, x1, y1, time, c, w = 2) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L; for (let d = time * 90 % 16; d < L; d += 16) line(E, x0 + u * d, y0 + v * d, x0 + u * Math.min(L, d + 8), y0 + v * Math.min(L, d + 8), c, w); };
    // While the reactor can be hurt it throws a green light like a projector: a cone up to the gates, and the whole gap between them. Lines run along it, as if it scanned who comes in.
    function scan(f, core, time) {
      const q = f.gate, cx = X(core.x), cy = Y(core.y), x = X(f.x - f.dir * q.x), y = Y(f.y + q.gap), h = q.half + 20, side = Math.sign(x - cx) || 1, near = x - side * 48, far = x + side * 48, long = Math.abs(near - cx), whole = Math.abs(far - cx), k = (q.within ? 1 : .85) * (.92 + .08 * Math.sin(time * 31));
      const edge = d => { const u = Math.min(1, d / long), m = cy + (y - cy) * u, r = 5 + (h - 5) * u; return [cx + side * d, m - r, m + r]; }, [, a0, b0] = edge(0), shape = () => { E.beginPath(); E.moveTo(cx, a0); E.lineTo(near, y - h); E.lineTo(far, y - h); E.lineTo(far, y + h); E.lineTo(near, y + h); E.lineTo(cx, b0); E.closePath(); };
      E.save(); shape(); E.clip(); const light = E.createLinearGradient(cx, 0, far, 0); light.addColorStop(0, 'rgba(190,255,215,.62)'); light.addColorStop(.18, 'rgba(70,255,150,.3)'); light.addColorStop(1, 'rgba(53,255,140,.15)'); E.globalAlpha = k; E.fillStyle = light; E.fillRect(Math.min(cx, far), y - h - 40, whole, h * 2 + 80);
      // The rays of the lamp, and the fronts that run from it to the gates.
      for (let i = 0; i < 7; i++) { const v = Math.sin(time * (.5 + i * .13) + i * 2.1) * .94; E.globalAlpha = (.07 + .05 * Math.sin(time * 3 + i * 1.7)) * k; line(E, cx, cy, near, y + v * h, '#8dffb0', 5); line(E, near, y + v * h, far, y + v * h, '#8dffb0', 5); }
      for (let i = 0; i < 4; i++) { const u = (time * .55 + i / 4) % 1, [ax, a, b] = edge(u * whole); E.globalAlpha = .6 * Math.sin(u * Math.PI) * k; line(E, ax, a, ax, b, '#b8ffd0', 2); for (let n = 1; n < 5; n++) { E.globalAlpha *= .6; line(E, ax - side * n * 4, a, ax - side * n * 4, b, '#35ff8c', 4); } }
      E.restore();
      // Arrows that go in from outside: that light is a place to be in. The same ones, in green, as when the gates are about to shut.
      if (!q.within) for (let i = 0; i < 4; i++) { const u = (time * 1.1 + i / 4) % 1, ax = far + side * (112 - u * 128); E.globalAlpha = Math.sin(u * Math.PI); for (const s of [-1, 1]) line(E, ax + side * 17, y + s * 25, ax, y, '#8dffb0', 6); }
      E.globalAlpha = .6 * k; for (const s of [-1, 1]) { line(E, cx, s < 0 ? a0 : b0, near, y + s * h, '#8dffb0', 1.6); line(E, near, y + s * h, far, y + s * h, '#8dffb0', 2.4); } line(E, far, y - h, far, y + h, '#8dffb0', 1.6); E.globalAlpha = 1; lamp((core.x + f.x - f.dir * q.x) / 2, f.y + q.gap, 190, [.25, 1.5, .7], .8 * k);
    }
    return {
      warm: get,
      // A loose piece, by its middle: what is left of a boss (wreck-show.js).
      piece(kind, s, x, y) { const all = get(kind), P = data.RIG[kind].pieces[s.key], q = all && (s.dim ? shaded(all, s.key) : all[s.key]); if (!q) return; for (const [c, l] of LAYERS) { c.save(); c.globalAlpha = s.alpha; c.translate(x, y); c.rotate(s.a); c.scale(s.face * -s.k, s.k); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -P.w / 2, -P.h / 2, P.w, P.h); c.restore(); } },
      body(g, f, time, moving) {
        const pics = get(f.kind); if (!pics || !f.shapes) return; let lit = false; for (const s of f.shapes) { const cut = f.sweep && HEAD.has(s.key); if (cut && !lit) { lit = true; if (f.charge > 0) drink(f, time); sweep(g, f.sweep, time, moving); } if (s.split > .2) opened(f, pics, s); else stamp(f, pics, s, f.flash > .03, cut); } lamp(f.x, f.y - 30, 260, [.75, .7, .7]); lamp(f.x + f.dir * 120, f.y, 190, [.6, .55, .55]);
        if (moving && f.hp < f.maxHp / 2 && Math.random() < .3 && f.hull?.length) { const h = f.hull[Math.floor(Math.random() * f.hull.length)]; puff({ look: Math.random() < .5 ? 'fire' : 'smoke', x: h.x + (Math.random() - .5) * h.r, y: h.y + (Math.random() - .5) * h.r, r: 5 + Math.random() * 7, life: .7, vy: -18 }); }
      },
      over(g, f, time, moving) {
        const p = g.player, px = X(p.x), py = Y(p.y);
        // A weak point has no mark: it lights up when it is hit.
        for (const n of Object.values(f.nodes || {})) { if (n.gone || n.shy || !(n.flash > 0)) continue; const u = Math.min(1, n.flash / .08), tone = HUE$1[n.look] || 'gold'; energy.burst(tone, X(n.x), Y(n.y), n.r * (1.1 + u * .5), time * 5, .55 + u * .45); lamp(n.x, n.y, n.r * 5, [2, 1.7, 1.3], .5 + u * .5); }
        // The way of a bite.
        if (f.band) for (const q of [-66, 66]) { const y = Y(f.band.y) + q * (1.3 - f.band.u * .3); dash(X(f.x) + f.band.dir * 90, y, X(f.x) + f.band.dir * (f.band.len || 620), y, time, blink(time), 2.4); } if (f.band) { E.globalAlpha = .07 + f.band.u * .09; const x = X(f.x), w = f.band.len || 620; box(E, f.band.dir > 0 ? x : x - w, Y(f.band.y) - 68, w, 136, '#ff4433'); E.globalAlpha = 1; }
        for (const m of f.marks || []) { const x = X(m.x), y = Y(m.y); if (m.line) dash(x, y, x + Math.cos(m.a) * m.len, y + Math.sin(m.a) * m.len, time, blink(time), 3); if (m.lock) { const r = 62 - 26 * m.u, c = m.hot ? '#ff4433' : '#ffa64d'; ring(x, y, r, c, 2.6, time * .4 % 1, time * .4 % 1 + .8); ring(x, y, 40, c, 1.2, 0, 1, 1, .5); for (let i = 0; i < 4; i++) { const a = i * 1.5708 + time; line(E, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), c, 3); } if (m.hot) { E.globalAlpha = .22; disc(E, x, y, 40, '#ff4433'); E.globalAlpha = 1; } } }
        if (f.gate?.open) { const q = f.gate; X(f.x - f.dir * q.x); Y(f.y + q.gap); const n = f.nodes?.core, beat = Math.exp(-(f.t - (f.thump ?? -9)) * 7); if (n) { const cx = X(n.x), cy = Y(n.y), eye = f.eye || 0, tone = q.hot > .7 ? 'rose' : 'gold'; energy.burst('orange', cx, cy, 46 * eye + beat * 20, -time * 1.6, .8 * eye); energy.burst(tone, cx, cy, 34 + beat * (28 + q.hot * 30), time * 3, .6 + beat * .4); energy.burst('gold', cx, cy, 20 * eye + beat * 8, time * 5, eye); lamp(n.x, n.y, 130 + beat * 170, [2, 1.3 - q.hot * .8, .4], .5 + beat); } }
        if (f.gate?.open && f.gate.left >= 1.2 && !f.gate.ray && f.nodes?.core) scan(f, f.nodes.core, time);
        // The laser of its last phase: first the reactor loads and its way is marked, then the light fills it, from the reactor to beyond the screen, and turns.
        if (f.gate?.ray) {
          const r = f.gate.ray, wx = f.x - f.dir * r.x, wy = f.y + r.y, c = X(wx), cy = Y(wy), h = r.h, turn = Math.atan2(Math.sin(r.a), f.dir * Math.cos(r.a)), ux = Math.cos(turn), uy = Math.sin(turn);
          if (!r.on) { energy.burst('orange', c, cy, 20 + r.u * 74 + Math.sin(time * 24) * 6, time * 7, .95); energy.burst('gold', c, cy, 12 + r.u * 40, -time * 9, 1); lamp(wx, wy, 120 + r.u * 260, [2.2, .8, .7]); for (const s of [-1, 1]) { const at = d => [c + ux * d - uy * s * h, cy + uy * d + ux * s * h]; dash(c, cy, ...at(110), time, blink(time), 2.4); dash(...at(110), ...at(r.long), time, blink(time), 2.4); } }
          else {
            const beat = Math.sin(time * 34) * 5; for (const l of [A, E]) { l.save(); l.translate(c, cy); l.rotate(turn); l.beginPath(); l.moveTo(0, -16); l.quadraticCurveTo(40, -h, 110, -h); l.lineTo(r.long, -h); l.lineTo(r.long, h); l.lineTo(110, h); l.quadraticCurveTo(40, h, 0, 16); l.closePath(); l.clip(); }
            box(A, 0, -h, r.long, h * 2, '#5a1218'); energy.beam('red', 0, 0, 1, r.long, h * 1.9 + beat, time); energy.beam('red', 0, 0, 1, r.long, h * 1.2 - beat, time * 1.6); energy.beam('gold', 0, 0, 1, r.long, h * .55, time * 2.2); for (const l of [A, E]) l.restore();
            energy.burst('gold', c, cy, 60 + beat, time * 9, 1); for (let d = 60; d < r.long; d += 170) lamp(wx + ux * d, wy + uy * d, 210, [2.4, .9, .7]);
          }
        }
        if (!f.gate?.ray && f.gate?.left < 1.2 && f.gate.half > 2) { const q = f.gate, x = X(f.x - f.dir * q.x), y = Y(f.y + q.gap); E.globalAlpha = .1 + .12 * (Math.floor(time * 10) % 2); box(E, x - 48, y - q.half - 20, 96, q.half * 2 + 40, '#ff4433'); E.globalAlpha = 1; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const yy = y + s * (q.half + 14 - ((time * 1.8 + i / 3) % 1) * q.half); line(E, x - 18, yy + s * 10, x, yy, '#ff7a4d', 3); line(E, x + 18, yy + s * 10, x, yy, '#ff7a4d', 3); } }
        if (f.flame) { const q = f.flame, x = X(f.x + Math.cos(q.a) * 62), y = Y(f.y + Math.sin(q.a) * 62), c = Math.cos(q.a), s = Math.sin(q.a); if (!q.on) { for (const w of [-q.half, q.half]) dash(x, y, x + Math.cos(q.a + w) * q.len, y + Math.sin(q.a + w) * q.len, time, blink(time), 3); energy.burst('orange', x, y, 20 + q.t * 34, time * 5, .9); }
          else { for (let i = 0; i < 26; i++) { const u = (time * 2.3 + i / 26) % 1, w = q.a + Math.sin(i * 7.1 + time * 3) * q.half * .95, d = 14 + u * (q.len - 30); energy.comet(i % 3 ? 'orange' : 'gold', x + Math.cos(w) * d, y + Math.sin(w) * d, Math.cos(w), Math.sin(w), .5 + u * 1.1); } for (let i = 1; i < 6; i++) energy.burst('orange', x + c * i * 58, y + s * i * 58, 26 + i * 13, time * 4 + i, .55); energy.burst('gold', x, y, 34, time * 9); for (let d = 60; d < q.len; d += 90) lamp(f.x + c * (62 + d), f.y + s * (62 + d), 190, [2, 1, .35]); } }
        // The dead jellyfish of The Trench: they float belly up, without their light.
        for (const q of f.dead || []) { const s = S.krill, l = q.dir < 0 ? s.left : s.right, v = l[2 % l.length], a = 3.1416 + .35 * Math.sin(q.t * .9 + q.seed), dim = Math.min(1, q.t * 2.5); E.globalAlpha = 1 - .62 * dim; turned(v, X(q.x), Y(q.y), v.w, v.h, a); E.globalAlpha = 1; lamp(q.x, q.y, 90, [1.1, .8, 1.5]); }
        if (f.out) { if (moving && Math.random() < .5) puff({ look: Math.random() < .5 ? 'smoke' : 'spark', x: f.sink.x + (Math.random() - .5) * 50, y: f.sink.y + (Math.random() - .5) * 30, vx: f.dir * 40, vy: -20 - Math.random() * 40, r: 5 + Math.random() * 6, life: .8, c: '#a8ff4a' }); }
        if (f.sink?.k > 0) { const x = X(f.sink.x), y = Y(f.sink.y), k = f.sink.k; for (let i = 0; i < 46; i++) { const u = (time * .8 + i / 46) % 1, a = i * 2.4 + u * 2.2, r = (1 - u) * 430 + 20; line(E, x + Math.cos(a) * r, y + Math.sin(a) * r * .8, x + Math.cos(a + .1) * r * .92, y + Math.sin(a + .1) * r * .74, i % 3 ? '#4fb8ff' : '#e6fbff', (1 + u * 1.8) * k); } energy.burst('cyan', x, y, 50 * k, -time * 3, .5); }
        if (f.lure) { energy.burst('gold', X(f.lure.x), Y(f.lure.y), 18 + 26 * f.lure.z + Math.sin(time * 7) * 3, time, .5 + .4 * f.lure.z); lamp(f.lure.x, f.lure.y, 170 + 160 * f.lure.z, [2, 1.4, .5]); }
        if (f.grip) { ring(px, py, 34, blink(time), 3, 0, 1); ring(px, py, 42, '#8dffb0', 4, -0.25, -0.25 + Math.min(1, f.grip.free / .6)); const a = Math.atan2(p.y - f.y, p.x - f.x); for (let i = 0; i < 3; i++) { const d = 54 + i * 13 + (time * 40) % 13, x = px + Math.cos(a) * d, y = py + Math.sin(a) * d; for (const s of [-2.4, 2.4]) line(E, x, y, x + Math.cos(a + s) * 9, y + Math.sin(a + s) * 9, '#8dffb0', 3); } }
        if (f.lit && f.t - f.lit.t < .12) energy.burst('orange', X(f.lit.x), Y(f.lit.y), 22, time * 9); if (f.core) f.core = false;    },
    };
  }

  // The ships of the middle (rules/midboss.js): the author's pieces, hung as rules/mid-pose.js says and never enlarged, and what they throw. Lights, rays and lines are made here, with the light of the game.
  // Its weak point has no mark: it lights up when it is hit.
  const { sin: sin$c, cos: cos$a, min: min$c, max: max$b, hypot: hypot$5, atan2: atan2$3, random: random$4, floor: floor$6 } = Math, BEHIND = new Set(['guide', 'link', 'target', 'gravity']), clamp$1 = (v, a, b) => max$b(a, min$c(b, v));
  const TINT = { cyan: '#5fdcff', violet: '#b48bff', orange: '#ffa04a', gold: '#ffcf5a', rose: '#ff7ad8', green: '#8dffa0', red: '#ff6a50' };
  // How the tendril of the Bramblemaw is drawn: from its pin to its tip, in parts of its picture.
  const TENDRIL = [.09, .77, .78, .06];
  function createMidShow({ A, Nn, E, energy, ring, line, block, lamp, puff, X, Y, INK }) {
    const held = rack(5, s => free(s.pics)), LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], loose = [];
    function get(n) { let s = held.get(n); if (!s) { s = held.set(n, { pics: null }); bringAll('giants/' + data.MIDS[n].id.replace('mid', 'mid-')).then(p => { if (s.gone) free(p); else s.pics = p; }, e => { console.error(e); held.delete(n); }); } return s.pics; }
    const blink = time => floor$6(time * 13) % 2 ? '#ff4433' : '#ffa64d';
    function dash(x0, y0, x1, y1, time, c, w, alpha) { const L = hypot$5(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L; E.globalAlpha = alpha; for (let d = time * 90 % 16 - 8; d < L; d += 16) { const a = max$b(0, d), b = min$c(L, d + 8); if (b > a) line(E, x0 + u * a, y0 + v * a, x0 + u * b, y0 + v * b, c, w); } E.globalAlpha = 1; }
    // One piece on the three layers. `at`: what places it. `glow`: how lit it is, over its own light.
    function lay(q, at, u, v, w, h, alpha, glow) { for (const [c, l] of LAYERS) { c.save(); at(c); c.globalAlpha = alpha; c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -u * w, -v * h, w, h); if (glow > 0 && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow * alpha; c.drawImage(q.a, -u * w, -v * h, w, h); } c.restore(); } }
    function hull(f, pics, b, side, glow) { const x = X(f.x), y = Y(f.y); for (const p of b.stack) { if (p.alpha < .01) continue; lay(pics['p' + p.part], c => { c.translate(x, y); c.scale(side, 1); c.rotate(b.rot); c.scale(b.scale, b.scale); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, p.side); }, p.pivot[0], p.pivot[1], p.w, p.h, p.alpha, glow); } }
    const segment = (o, h, ray, time) => { const a = atan2$3(o.y2 - o.y, o.x2 - o.x), L = hypot$5(o.x2 - o.x, o.y2 - o.y); for (const c of [A, E]) { c.save(); c.translate(X(o.x), Y(o.y)); c.rotate(a); if (c === A) { c.globalAlpha = .5 * o.alpha; c.fillStyle = '#1a1028'; c.fillRect(0, -h * .32, L, h * .64); } else { c.globalAlpha = o.alpha; energy.beam(ray, 0, 0, 1, L, h, time); } c.restore(); } };
    const area = (x, y, r, c, a, b) => { const t = E.createRadialGradient(x, y, 0, x, y, r); t.addColorStop(0, c + a); t.addColorStop(.78, c + b); t.addColorStop(1, c + '00'); E.fillStyle = t; E.beginPath(); E.arc(x, y, r, 0, 7); E.fill(); };
    function thing(o, s, pics, time, moving, b) {
      const x = X(o.x), y = Y(o.y), k = o.alpha ?? 1, L = s.light, tone = s.tone, tint = TINT[tone]; switch (o.kind) {
        case 'sprite': { const [w, h] = s.parts[o.j], W = o.w, H = W * h / w; if (o.glow && k > .05) energy.burst(tone, x, y, W * (o.hit > 0 ? .8 : .55), time * 5 + o.x * .01, k * (o.hit > 0 ? .5 : .22)); lay(pics['p' + o.j], c => { c.translate(x, y); c.scale(o.side, 1); c.rotate(o.r); }, .5, .5, W, H, k, 0); if (o.hit > 0) { lamp(o.x, o.y, W * 1.5, L, k * .8); if (moving && random$4() < .3) puff({ look: 'spark', x: o.x + (random$4() - .5) * W * .6, y: o.y + (random$4() - .5) * H * .6, vx: o.side * (30 + random$4() * 40), vy: (random$4() - .5) * 40, life: .35, c: tint }); } break; }
        case 'dot': energy.burst(tone, x, y, o.w * 1.7, time * 8, 1); energy.burst(tone, x, y, o.w * .9, -time * 9, 1); lamp(o.x, o.y, 80, L); break;
        case 'beam': { const h = max$b(1, o.hit) * (o.thin ? 2.5 : 3.1) * (.94 + .06 * sin$c(time * 41)); segment(o, h, s.ray, time); energy.burst(tone, x, y, h * 1.5, time * 9, k); if (!o.thin) energy.burst(tone, X(o.x2), Y(o.y2), h * (o.wall ? 1.7 : 1.2), -time * 8, k); const n = min$c(6, 1 + floor$6(hypot$5(o.x2 - o.x, o.y2 - o.y) / 110)); for (let i = 0; i <= n; i++) lamp(o.x + (o.x2 - o.x) * i / n, o.y + (o.y2 - o.y) * i / n, 120, L, k); if (o.wall && moving && random$4() < .6) puff({ look: 'spark', x: o.x2, y: o.y2, vx: (random$4() - .5) * 160, vy: (random$4() - .5) * 160, life: .3, c: tint }); break; }
        case 'guide': dash(x, y, X(o.x2), Y(o.y2), time, blink(time), 2, clamp$1(k, 0, 1)); break;
        case 'target': { E.globalAlpha = .13 * k; E.fillStyle = tint; E.beginPath(); E.arc(x, y, o.r, 0, 7); E.fill(); E.globalAlpha = 1; for (let i = 0; i < 8; i++) { const a = i / 8 + time * .12; ring(x, y, o.r, blink(time), 2, a % 1, a % 1 + .07, 1, k); } ring(x, y, o.r * (1.9 - b.Q), tint, 1, 0, 1, 1, .5 * k); break; }
        case 'link': { const u = X(o.x2), v = Y(o.y2); line(A, x, y, u, v, INK, o.w + 3); line(A, x, y, u, v, '#7f8896', o.w); line(Nn, x, y, u, v, '#8080ff', o.w + 3); line(E, x, y, u, v, INK, o.w + 3); E.globalAlpha = .35; line(E, x, y, u, v, tint, o.w * .8); E.globalAlpha = 1; break; }
        // Each stretch of the bramble is its own tendril.
        case 'vine': { const [w, h] = s.parts[1], [a, c, d, e] = TENDRIL, L2 = hypot$5(o.x2 - o.x, o.y2 - o.y), long = hypot$5((d - a) * w, (e - c) * h), z = L2 / long * 1.12, lean = atan2$3((e - c) * h, (d - a) * w), q = atan2$3(o.y2 - o.y, o.x2 - o.x); lay(pics.p1, g => { g.translate(x, y); g.rotate(q - lean); }, a, c, w * z, h * z, 1, 0); break; }
        case 'flare': energy.burst(tone, x, y, o.r * 1.1, time * 4 + o.x, k * .8); break;
        case 'pulse': energy.burst('orange', x, y, o.r * 1.35, time * 5, .85 * k); ring(x, y, o.r, '#ffeecc', 3, 0, 1, 1, k); ring(x, y, o.r * .82, '#ff7953', 5, 0, 1, 1, .7 * k); lamp(o.x, o.y, 210, [2, .9, .5], k); break;
        case 'acid': area(x, y, o.r * 1.15, '#8fe83a', '40', '55'); E.globalAlpha = 1; for (let i = 0; i < 5; i++) { const q = .62 * sin$c(i * 983 + time), a = i * 4 + time * .8; energy.burst('green', x + q * o.r * cos$a(a), y + q * o.r * sin$c(a), o.r * (.5 + .1 * sin$c(time * 3 + i)), time * (i % 2 ? .7 : -0.6), .3 * k); } for (let i = 0; i < 9; i++) { const q = .84 * sin$c(i * 983 + b.a), a = i * 4 + time; ring(x + q * o.r * cos$a(a), y + q * o.r * sin$c(a), 3 + 2 * sin$c(i * 2 + time * 5), '#dcff8a', 1.4, 0, 1, 1, .7 * k); } lamp(o.x, o.y, o.r * 2, L, k); break;
        case 'honey': area(x, y, o.r, '#ffb52e', '26', '3c'); lamp(o.x, o.y, o.r * 1.6, L, k * .7); break;
        case 'gravity': area(x, y, o.r, '#2fe0b0', '30', '14'); for (let i = 0; i < 4; i++) { const u = ((i / 4 - time * .55) % 1 + 1) % 1, a = time * .7 + i * .3; for (const q of [0, .5]) ring(x, y, max$b(1, o.r * u), tint, 3.4 - 2.6 * u, (a + q) % 1, (a + q) % 1 + .32, 1, .5 * k * (1 - u * .6)); } lamp(o.x, o.y, o.r, L, k * .7); break;
        case 'edge': if (moving && random$4() < .4) puff({ look: 'spark', x: o.x, y: o.y, vx: (random$4() - .3) * 150, vy: (random$4() - .5) * 120, life: .3, c: tint }); break;
      }
    }
    return {
      warm: list => { for (const id of list) get(data.FOES[id].mid); },
      draw(g, f, time, moving) {
        const n = data.FOES[f.kind].mid, s = data.MIDS[n], pics = get(n), m = f.mid, side = m ? m.side : f.dir < 0 ? 1 : -1, b = m?.pose || rules.rig(s, 5.9, data.MID.size); if (!pics) return; f.seen = { b, side };
        if (m) for (const o of m.acts) if (BEHIND.has(o.kind)) thing(o, s, pics, time, moving, b); hull(f, pics, b, side, f.flash > .03 ? .14 : 0);
        // The light of its weapons, which grows with the warning, and what lights it.
        const L = s.light, q = b.Q * .92 + b.F * .49, spot = p => { const c = cos$a(b.rot), z = sin$c(b.rot), u = p[0] * b.scale, v = p[1] * b.scale; return [f.x + side * (u * c - v * z), f.y + u * z + v * c]; }; if (m && q > .03) for (const p of b.tips) { const [x, y] = spot(p); energy.burst(s.tone, X(x), Y(y), 8 + 13 * q, time * 6, q * .85); lamp(x, y, 70, L, q); }
        lamp(f.x, f.y - 34, 150, [.75, .72, .75]); lamp(f.x - side * 60, f.y + 10, 110, L.map(v => v * .35)); if (m && b.U > .05) { const [x, y] = rules.spotOf(f); lamp(x, y, 64, [1.7, 1.2, .6], b.U * .9); if (m.lit > 0) { const u = min$c(1, m.lit / .1); energy.burst('gold', X(x), Y(y), 15 + 9 * u, time * 5, .55 + .45 * u); lamp(x, y, 110, [2, 1.7, 1.2], .5 + .5 * u); } }
        if (m) for (const o of m.acts) if (!BEHIND.has(o.kind)) thing(o, s, pics, time, moving, b);
        if (moving && m && f.hp < f.maxHp / 2 && random$4() < .28) puff({ look: random$4() < .5 ? 'fire' : 'smoke', x: f.x + (random$4() - .5) * b.scale * 70, y: f.y + (random$4() - .5) * b.scale * 26, r: 4 + random$4() * 6, life: .7, vy: -18 });
        if (f.hp < f.maxHp) { const x = X(f.x), top = Y(f.y) - b.scale * 39 * s.parts[0][1] / s.parts[0][0] - 24; block(x - 27, top, 54, 5, INK); block(x - 26, top + 1, 52 * max$b(0, f.hp / f.maxHp), 3, '#ff4433'); }
      },
      // When it falls, its pieces come loose, each on its own, and burn on the way down.
      fell(f) { const n = data.FOES[f.kind].mid, seen = f.seen; if (!n || !seen) return; const { b, side } = seen; for (const p of b.stack) { if (p.alpha < .2) continue; const c = cos$a(b.rot), z = sin$c(b.rot), u = p.x * b.scale, v = p.y * b.scale; loose.push({ n, p, side, scale: b.scale, x: f.x + side * (u * c - v * z), y: f.y + u * z + v * c, a: b.rot + p.r, vx: side * p.x * .9 + (random$4() - .5) * 50, vy: p.y * 1.4 - 46 - random$4() * 40, spin: (random$4() - .5) * 3.4, t: 0, life: 1.3 + random$4() * .5 }); } },
      pieces(dt, moving) {
        for (const q of loose) { if (moving) { q.t += dt; q.vy += 170 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.spin * dt; if (random$4() < .5) puff({ look: random$4() < .6 ? 'fire' : 'smoke', x: q.x + (random$4() - .5) * 20, y: q.y + (random$4() - .5) * 14, r: 4 + random$4() * 6, life: .6, vy: -12 }); } const pics = get(q.n); if (!pics || q.t > q.life) continue; const { p } = q; lay(pics['p' + p.part], c => { c.translate(X(q.x), Y(q.y)); c.scale(q.side, 1); c.rotate(q.a); c.scale(q.scale, q.scale * p.side); }, p.pivot[0], p.pivot[1], p.w, p.h, min$c(1, (q.life - q.t) * 3), .1); lamp(q.x, q.y, 80, [1.6, .8, .3], .7); }
        for (let i = loose.length; i--;) if (loose[i].t > loose[i].life) loose.splice(i, 1);
      },
      clear() { loose.length = 0; },
    };
  }

  // The Precursor Mantis: how its claws open, its two beams, its run, the turrets that hold its shield up and the thread of energy of each one, and the plasma that goes along a wall when it hits it. Rules in rules/mantis.js.
  const TIP = 98, REAR = [[-184, -26], [-184, 12]], TURN = { bottom: 0, top: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 }, IN = { top: [0, 1], bottom: [0, -1], left: [1, 0], right: [-1, 0] }, FAST = 950, GLOW$1 = .55;
  function createMantisShow({ A, Nn, E, S, energy, line, block, lamp, sprite, puff, X, Y }) {
    let waves = []; const pic = { a: A, n: Nn, e: E }, all = [A, Nn, E];
    const pose = f => f.m ? { open: f.m.open, reach: f.m.reach } : 0, shake = f => f.m?.s === 'aim' ? 1 + f.m.t * 1.6 : f.m?.s === 'charge' ? 1 : f.m?.s === 'stun' && f.m.t < .5 ? 5 : 0;
    const body = (f, x, y, o = {}) => S.giants.draw(pic, f.kind, f.t, x, y, f.dir, { a: f.tilt || 0, pose: pose(f), ...o });
    return {
      hit(e) { waves.push({ ...e, t: 0 }); }, clear() { waves = []; },
      // Behind it: the threads, what its run leaves and its engines.
      under(g, f, time, moving) {
        const x = X(f.x), y = Y(f.y), m = f.m; E.save(); E.globalCompositeOperation = 'lighter';
        for (const o of g.foes) if (o.of === f.id && !o.gone) { const u = X(o.x), v = Y(o.y), far = Math.hypot(x - u, y - v) || 1, c = (x - u) / far, s = (y - v) / far; E.globalAlpha = .5; line(E, u, v, x, y, '#4dffb0', .6); E.globalAlpha = 1; for (let d = (time * 210 + o.seed * 30) % 74; d < far; d += 74) { line(E, u + c * d, v + s * d, u + c * Math.min(far, d + 13), v + s * Math.min(far, d + 13), '#eafff4', .6); energy.burst('green', u + c * (d + 13), v + s * (d + 13), 5, time, .7); } }
        E.restore(); if (!m) return; const dash = m.s === 'dash'; if (dash) for (let i = 1; i < 5; i++) body(f, x - Math.cos(f.head) * i * 44, y - Math.sin(f.head) * i * 44, { alpha: .24 - i * .045, only: 'a' });
        const push = dash ? 1 : m.s === 'aim' ? Math.min(1, m.t / data.MANTIS.aim) : m.s === 'stun' ? 0 : .16; if (push) { E.save(); E.translate(x, y); E.rotate(f.tilt); for (const [u, v] of REAR) energy.fire('green', u * f.dir, v, f.dir, 40 + push * 130 + Math.random() * 12, 9 + push * 9); E.restore(); lamp(f.x - Math.cos(f.head) * 200, f.y - Math.sin(f.head) * 200, 110 + push * 170, [.4, 1.7, .9]); if (moving && push > .5) puff({ look: 'smoke', x: f.x - Math.cos(f.head) * 210, y: f.y - Math.sin(f.head) * 210, vx: -Math.cos(f.head) * 90, vy: -Math.sin(f.head) * 90, r: 8 + Math.random() * 8, life: .7 }); }
      },
      body(f, x, y, o) { const k = shake(f); body(f, x + (Math.random() - .5) * k, y + (Math.random() - .5) * k, o); },
      over(g, f, time, moving) {
        const m = f.m; if (!m) return; const charge = m.s === 'charge' ? m.t / data.MANTIS.charge : 0;
        if (charge || m.on > 0) for (const b of rules.beamsOf(f)) {
          const c = Math.cos(b.a), s = Math.sin(b.a), x = X(b.x), y = Y(b.y), tx = x + c * TIP, ty = y + s * TIP; energy.burst('green', tx, ty, 14 + (charge ? charge * 26 : 24) + Math.sin(time * 30) * 3, time * 7, .95); lamp(b.x + c * TIP, b.y + s * TIP, 150, [.4, 1.8, 1]); if (!(m.on > 0)) continue;
          const long = rules.reachOf(f, b) - TIP; if (long > 0) { E.save(); E.translate(tx, ty); E.rotate(b.a); energy.beam('green', 0, 0, 1, long, data.MANTIS.half * 1.6 * m.on, time + b.q); E.restore(); for (let d = 80; d < long; d += 130) lamp(b.x + c * (TIP + d), b.y + s * (TIP + d), 110, [.4, 1.7, 1]); }
          const ex = b.x + c * (TIP + long), ey = b.y + s * (TIP + long); energy.burst('green', X(ex), Y(ey), 26 + Math.random() * 10, time * 9, .9 * m.on); if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: ex, y: ey, vx: -c * 90 + (Math.random() - .5) * 220, vy: -s * 90 + (Math.random() - .5) * 220, life: .35, c: i ? '#4dffb0' : '#ffffff' });
        }
        if (m.s === 'stun' && moving) { if (Math.random() < .35) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 260, y: f.y + (Math.random() - .5) * 120, vx: (Math.random() - .5) * 160, vy: -40 - Math.random() * 90, g: 260, life: .6, c: '#b8ffd8' }); if (Math.random() < .3) puff({ look: 'smoke', x: f.x + Math.cos(f.head) * 120 + (Math.random() - .5) * 90, y: f.y + Math.sin(f.head) * 120 + (Math.random() - .5) * 90, vy: -30, r: 8 + Math.random() * 9, life: 1.1 }); }
      },
      // Its plasma goes along the whole wall, both ways, from where it hit.
      plasma(dt, time, moving) {
        for (const w of waves) {
          w.t += dt; const flat = w.wall === 'top' || w.wall === 'bottom', [u, v] = IN[w.wall], from = flat ? w.x0 : w.y0, to = flat ? w.x1 : w.y1, mid = flat ? w.x : w.y, run = w.t * FAST; w.done = run > to - from + FAST * GLOW$1; let n = 0;
          for (const q of [-1, 1]) for (let d = q < 0 ? 34 : 0; d < run; d += 34) { const at = mid + q * d, age = (run - d) / FAST; if (at < from || at > to || age > GLOW$1) continue; const k = 1 - age / GLOW$1, x = flat ? at : w.x, y = flat ? w.y : at, up = 8 + (1 - k) * 34; energy.burst(d / 34 % 3 < 1 ? 'cyan' : 'green', X(x + u * up), Y(y + v * up), 26 + k * 58, d + time * 5, k); if (n++ % 3 === 0) lamp(x + u * 24, y + v * 24, 170, [.5, 2, 1.4], k); }
          if (moving) for (const q of [-1, 1]) { const at = mid + q * run; if (at < from || at > to) continue; const x = flat ? at : w.x, y = flat ? w.y : at; puff({ look: 'flash', c: 'green', x: x + u * 18, y: y + v * 18, r: 46 + Math.random() * 26, life: .22, a: Math.random() * 6 }); for (let i = 0; i < 6; i++) puff({ look: i % 3 ? 'spark' : 'fire', x: x + u * 10, y: y + v * 10, vx: u * (90 + Math.random() * 260) + (flat ? (Math.random() - .5) * 220 : 0), vy: v * (90 + Math.random() * 260) + (flat ? 0 : (Math.random() - .5) * 220), r: 7 + Math.random() * 8, life: .3 + Math.random() * .4, c: i % 2 ? '#4dffb0' : '#eafff4' }); }
        } waves = waves.filter(w => !w.done);
      },
      // A turret, on its wall and turned to it. It comes out of the wall.
      turret(g, f, time) {
        const a = TURN[f.wall], [u, v] = IN[f.wall], out = Math.max(0, 1 - f.t / .6) ** 2 * 44, x = X(f.x) - u * out, y = Y(f.y) - v * out, dir = (g.player.x - f.x) * Math.cos(a) + (g.player.y - f.y) * Math.sin(a) < 0 ? -1 : 1, z = 1.25; for (const c of all) { c.save(); c.translate(x, y); c.rotate(a); } sprite(S.flak, f.t * 6, 0, 0, dir, f.flash > 0 ? .5 : 0, z); for (const c of all) c.restore();
        if (f.shot != null && f.t - f.shot < .16) energy.burst('orange', x + u * 14, y + v * 14, 26, time * 9, 1); else if (f.wait < .45) energy.burst('orange', x + u * 14, y + v * 14, 6 + (1 - f.wait / .45) * 14, time * 6, .8);
        energy.burst('green', x - u * 8, y - v * 8, 15 + Math.sin(time * 5 + f.seed) * 2, time, .6); block(x + u * 34 - 17, y + v * 34 - 2, 34, 5, INK); block(x + u * 34 - 16, y + v * 34 - 1, 32 * Math.max(0, f.hp / f.maxHp), 3, '#4dffb0'); lamp(f.x + u * 14, f.y + v * 14, 120, [.6, 1.5, .9]);
      },
    };
  }

  // What is left of a boss while it falls (rules/wreck.js): its own pieces, or its whole drawing, turned as they fall, with fire and smoke coming out.
  function createWreckShow({ A, Nn, E, S, rigs, leviathan, casket, sprite, lamp, puff, X, Y }) {
    const pic = { a: A, n: Nn, e: E }, all = [A, Nn, E];
    return (g, moving) => {
      const w = g.wreck; if (!w) return; const f = w.f, u = w.t / data.WRECK.life;
      for (const q of w.parts) {
        const x = X(q.x) + (q.jolt || 0), y = Y(q.y); if (q.key) rigs.piece(f.kind, q, x, y);
        else { for (const c of all) { c.save(); c.translate(x, y); c.rotate(q.a); } const kind = f.kind === 'goliath' && f.form === 2 ? 'goliath2' : f.kind; if (f.m && f.mid) leviathan.remains(f, 0, 0); else if (f.faces) casket.remains(f); else if (S.giants.has(kind)) S.giants.draw(pic, kind, f.t, 0, 0, w.lane ? -1 : f.dir, { pose: f.ribs || 0 }); else sprite(S[f.kind], 0, 0, 0, f.dir, 0, 1); for (const c of all) c.restore(); }
        if (w.still) { lamp(q.x, q.y, 260, [.35, .5, .8], Math.max(.12, .8 - w.t * .3)); continue; } lamp(q.x, q.y - 20, 110 + q.wide * .4, [1, .8, .62], q.key ? .5 : .9);
        if (moving && Math.random() < (q.key ? .3 : .8)) puff({ look: Math.random() < .55 + u * .25 ? 'fire' : 'smoke', x: q.x + (Math.random() - .5) * q.wide * .7, y: q.y + (Math.random() - .5) * q.low, r: 5 + Math.random() * 8, life: .9, vy: -26 - Math.random() * 20 });
      }
    };
  }

  // The shield of a boss that cannot be hurt now: a dome of glass between it and the ship (its place and its size, in rules/ward.js).
  // Almost clear, with a bright front edge that dies away towards its ends. Its cells follow the curve and light up where a shot breaks,
  // it opens from its middle, and when what holds it falls it goes to pieces. Only light, by code.
  const TONES$1 = { cyan: { deep: '#1667e8', tone: '#4fc4ff', pale: '#e4faff', light: [.35, 1.1, 1.8] }, green: { deep: '#0a9c62', tone: '#4dffb0', pale: '#f0ffe8', light: [.4, 1.7, .9] } };
  const LEAN$1 = .5, HOLD = .34, CELL$2 = .135, noise = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  // A point of the dome: `p` radians from its middle, towards `q`. The dome leans to whoever looks, so that its inside is seen. x goes to the front.
  const on = (p, q) => { const z = Math.sin(p) * Math.cos(q), y = Math.sin(p) * Math.sin(q), x = Math.cos(p); return [x * Math.cos(LEAN$1) - z * Math.sin(LEAN$1), y, x * Math.sin(LEAN$1) + z * Math.cos(LEAN$1)]; };
  const MOST$1 = data.DOME.half + LEAN$1 * .6, CELLS = [], DUST = [];
  for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) {
    const u = (i + (j & 1) / 2) * CELL$2 * 1.732, v = j * CELL$2 * 1.5, p = Math.hypot(u, v); if (p > MOST$1) continue; const at = on(p, Math.atan2(v, u)); if (Math.abs(Math.atan2(at[1], at[0])) > data.DOME.half || at[2] < -0.12) continue;
    const n = CELLS.length + 1, ends = 1 - Math.min(1, p / MOST$1); if (ends < .3 && noise(n) > ends * 2.6 + .16) continue; // its end is broken, not cut
    CELLS.push({ at, n, fade: Math.min(1, ends * 2.1 + .1), p, rim: (1 - Math.max(0, at[2])) ** 2, line: [1, .8].map(k => Array.from({ length: 6 }, (_, c) => { const a = c * 1.0472 + .5236, U = u + Math.cos(a) * CELL$2 * k * .95, V = v + Math.sin(a) * CELL$2 * k * .95; return on(Math.hypot(U, V), Math.atan2(V, U)); })) });
  }
  for (let n = 0; n < 210; n++) { const p = Math.sqrt(noise(n + .3)) * MOST$1, at = on(p, noise(n + .7) * 6.2832); if (at[2] > -0.1) DUST.push({ at, p, n, fade: 1 - p / MOST$1 * .7 }); }
  function createWardShow({ E, energy, lamp, puff, X, Y }) {
    const glass = {}, st = { id: null, open: 0, hits: [], last: null, tone: 'cyan', bits: [], was: 0 };
    // The glass itself, looking to the right: a thin bright edge, a glow inside it, and nothing at the back.
    const pane = name => glass[name] ||= (() => {
      const R = 460, S = R * 2 + 40, c = canvas(S, S), k = c.getContext('2d'), { deep, tone, pale } = TONES$1[name], g = k.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, R + 14), at = r => r * R / (R + 14), hex = (h, a) => h + Math.round(a * 255).toString(16).padStart(2, '0');
      for (const [r, q, a] of [[0, deep, 0], [.55, deep, .02], [.8, deep, .13], [.93, tone, .3], [.978, tone, .62], [.992, pale, 1], [1, pale, 1], [1.006, tone, .4], [1.03, tone, 0]]) g.addColorStop(Math.min(1, at(r)), hex(q, a)); k.fillStyle = g; k.fillRect(0, 0, S, S);
      // Streaks in the glass, that follow the curve.
      k.globalCompositeOperation = 'lighter'; k.lineCap = 'round'; for (let i = 0; i < 46; i++) { const r = R * (.7 + noise(i + .1) * .28), a = (noise(i + .4) - .5) * 1.9, l = .05 + noise(i + .8) * .3; k.strokeStyle = hex(i % 4 ? tone : pale, .05 + noise(i + .6) * .13); k.lineWidth = 1 + noise(i + .2) * 5; k.beginPath(); k.arc(S / 2, S / 2, r, a, a + l); k.stroke(); }
      k.globalCompositeOperation = 'destination-in'; const m = k.createLinearGradient(S / 2 + Math.cos(data.DOME.half) * R, 0, S / 2 + R, 0); m.addColorStop(0, '#0000'); m.addColorStop(.22, '#0004'); m.addColorStop(.62, '#000'); k.fillStyle = m; k.fillRect(0, 0, S, S); return { c, R, S };
    })();
    return (g, f, shut, time, moving) => {
      const dt = Math.min(.05, Math.max(0, time - st.was)); st.was = time; if (st.id !== f.id) Object.assign(st, { id: f.id, open: 0, hits: [], bits: [], last: f.struck });
      const before = st.open; st.open = Math.max(0, Math.min(1, st.open + (shut ? dt / HOLD : -dt / .12))); if (shut) st.tone = f.ward > 0 ? 'green' : 'cyan'; const T = TONES$1[st.tone], o = rules.domeOf(f), c = Math.cos(o.a), s = Math.sin(o.a), put = ([x, y], r = o.r) => [X(o.x + (x * c - y * s) * r), Y(o.y + (x * s + y * c) * r)];
      if (before === 1 && st.open < 1 && !(f.hid > 0)) for (const q of CELLS) if (noise(q.n + 5) < .75) { const [x, y] = put(q.at); st.bits.push({ x: x - X(0), y: y - Y(0), vx: (q.at[0] * c - q.at[1] * s) * 130 + (Math.random() - .5) * 90, vy: (q.at[0] * s + q.at[1] * c) * 130 + (Math.random() - .5) * 90, a: Math.random() * 6, va: (Math.random() - .5) * 12, r: CELL$2 * o.r * (.35 + Math.random() * .5), t: 0, tone: st.tone }); }
      if (f.struck && f.struck !== st.last) {
        st.last = f.struck; const w = Math.atan2(f.struck.y - o.y, f.struck.x - o.x) - o.a, a = Math.max(-1.13 * .92, Math.min(data.DOME.half * .92, Math.atan2(Math.sin(w), Math.cos(w)))), near = st.hits.find(h => Math.abs(h.a - a) < .1 && time - h.t < .07);
        if (!near && st.hits.length < 9) { st.hits.push({ a, at: [Math.cos(a), Math.sin(a), 0], t: time, n: Math.random() * 6 }); if (moving) { const [x, y] = [o.x + Math.cos(o.a + a) * o.r, o.y + Math.sin(o.a + a) * o.r]; for (let i = 0; i < 7; i++) { const b = o.a + a + (i % 2 ? 1 : -1) * (.5 + Math.random() * 1.05), v = 120 + Math.random() * 260; puff({ look: 'spark', x, y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, life: .18 + Math.random() * .2, c: i % 3 ? T.tone : '#ffffff' }); } } }
      }
      st.hits = st.hits.filter(h => time - h.t < .6 && time >= h.t); E.save(); E.globalCompositeOperation = 'lighter'; E.lineJoin = 'round';
      if (st.open > 0) {
        const u = st.open, hot = st.hits.reduce((n, h) => Math.max(n, 1 - (time - h.t) / .35), 0), p = pane(st.tone), z = o.r / p.R; E.save(); E.translate(X(o.x), Y(o.y)); E.rotate(o.a); if (u < 1) { E.beginPath(); E.moveTo(0, 0); E.arc(0, 0, o.r * 1.1, -1.13 * u, data.DOME.half * u); E.clip(); } E.globalAlpha = .62 + hot * .3 + Math.sin(time * 3.1) * .05; E.drawImage(p.c, -p.S / 2 * z, -p.S / 2 * z, p.S * z, p.S * z); E.restore();
        for (const q of CELLS) {
          if (q.p > MOST$1 * u) continue; let lit = Math.max(0, Math.sin(time * 1.1 + q.p * 5 - q.n * .37)) ** 6 * .16, core = 0; for (const h of st.hits) { const v = (time - h.t) / .6, d = Math.hypot(q.at[0] - h.at[0], q.at[1] - h.at[1], q.at[2] - h.at[2]); lit += Math.exp(-((d - v * 1.25) ** 2) / .018) * (1 - v) * .75; core += Math.exp(-d * d / .055) * (1 - v) ** 2; } if (u < 1) lit += Math.max(0, 1 - Math.abs(q.p / MOST$1 - u) * 5);
          const a = q.fade * (.1 + q.rim * .3 + lit + core), way = k => { E.beginPath(); for (const w of q.line[k]) E.lineTo(...put(w)); E.closePath(); };
          way(0); E.globalAlpha = Math.min(.9, a); E.strokeStyle = core > .45 ? T.pale : T.tone; E.lineWidth = .9 + Math.min(1.3, core + lit); E.stroke(); const fill = q.fade * (lit * .32 + core * .5 + (noise(q.n) < .16 ? .07 : .012)); if (fill > .02) { way(1); E.globalAlpha = Math.min(.6, fill); E.fillStyle = T.tone; E.fill(); }
        }
        for (const q of DUST) { if (q.p > MOST$1 * u) continue; const b = .5 + .5 * Math.sin(time * (1.4 + noise(q.n) * 3) + q.n * 2.1), [x, y] = put(q.at), r = .6 + noise(q.n + 2) * 1.1; E.globalAlpha = q.fade * b * (.55 + hot * .4); E.fillStyle = q.n % 3 ? T.tone : T.pale; E.fillRect(x - r, y - r, r * 2, r * 2); }
        for (const h of st.hits) { const v = (time - h.t) / .6, [x, y] = put(h.at), k = Math.max(0, 1 - v * 2.6); // flat against the glass: it spreads along it
          if (k > 0) { energy.burst(st.tone, x, y, 30 + v * 40, h.n, k); E.globalCompositeOperation = 'lighter'; E.save(); E.translate(x, y); E.rotate(o.a + h.a); E.scale(.28, 1); energy.burst('cyan', 0, 0, 34 + v * 150, h.n, k * .8); E.restore(); }
          E.strokeStyle = '#ffffff'; E.lineCap = 'round'; for (const side of [-1, 1]) { const from = v * .5, to = from + .24 * (1 - v); E.globalAlpha = (1 - v) ** 1.5; E.lineWidth = 3.4 * (1 - v); E.beginPath(); const b = o.a + h.a; side > 0 ? E.arc(X(o.x), Y(o.y), o.r, b + from, b + Math.max(from, Math.min(to, data.DOME.half - h.a))) : E.arc(X(o.x), Y(o.y), o.r, b - Math.max(from, Math.min(to, data.DOME.half + h.a)), b - from); E.stroke(); } }
        const front = [o.x + c * o.r * .96, o.y + s * o.r * .96]; lamp(front[0], front[1], 120 + hot * 90, T.light, .45 * u + hot * .5);
      }
      st.bits = st.bits.filter(b => (b.t += dt) < .7); for (const b of st.bits) { const v = b.t / .7, x = X(0) + b.x + b.vx * b.t * (1 - v * .4), y = Y(0) + b.y + b.vy * b.t * (1 - v * .4), w = TONES$1[b.tone]; E.beginPath(); for (let i = 0; i < 6; i++) { const q = i * 1.0472, X1 = Math.cos(q) * b.r * Math.cos(b.a + b.va * b.t), Y1 = Math.sin(q) * b.r; E.lineTo(x + X1 * Math.cos(b.a) - Y1 * Math.sin(b.a), y + X1 * Math.sin(b.a) + Y1 * Math.cos(b.a)); } E.closePath(); E.globalAlpha = (1 - v) * .8; E.strokeStyle = w.pale; E.lineWidth = 1.1; E.stroke(); E.globalAlpha = (1 - v) * .28; E.fillStyle = w.tone; E.fill(); }
      E.restore(); E.globalAlpha = 1;
    };
  }

  // The light of the Hive Queen: the rays of her eyes, her honeycombs open, and the honey: the author's drops, honeycombs and splashes.
  const MOST = .42; // units for each pixel of a piece
  function createQueenShow({ A, Nn, E, energy, line, box, lamp, puff, X, Y }) {
    const dash = (x0, y0, x1, y1, time, c, w = 2) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L; for (let d = time * 90 % 16; d < L; d += 16) line(E, x0 + u * d, y0 + v * d, x0 + u * Math.min(L, d + 8), y0 + v * Math.min(L, d + 8), c, w); };
    // Light gathers in the eye, a line shows where the ray will go, and then it burns.
    function ray(q, i, time, moving) {
      const x = X(q.x), y = Y(q.y), c = Math.cos(q.a), s = Math.sin(q.a); if (!q.on) { const u = q.u; energy.burst('orange', x, y, 4 + u * 13 + Math.sin(time * 30) * 1.5 * u, time * 5, .35 + u * .65); if (u > .35) dash(x + c * 14, y + s * 14, x + c * q.len, y + s * q.len, time, q.lock ? '#ff4433' : '#ffa64d', q.lock ? 2.6 : 1.4); lamp(q.x, q.y, 50 + u * 90, [2, .8, .3]); if (moving && Math.random() < u) { const a = Math.random() * 6.28; puff({ look: 'spark', x: q.x + Math.cos(a) * 26, y: q.y + Math.sin(a) * 26, vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 110, life: .2, c: '#ffb347' }); } return; }
      E.save(); E.translate(x, y); E.rotate(q.a); energy.beam('gold', 0, 0, 1, q.len, 25 + Math.sin(time * 40 + i) * 4, time * 1.6); energy.beam('red', 0, 0, 1, q.len, 13, time * 2.3); E.restore(); energy.burst('orange', x, y, 22 + Math.random() * 4, time * 8, 1); for (let d = 40; d < q.len; d += 120) lamp(q.x + c * d, q.y + s * d, 130, [2.1, .9, .3]);
    }
    // The author's pieces (data/honey-frames.js), never enlarged: brought when the ship meets her.
    const brings = lent('giants/honey');
    function piece(id, x, y, kx, a = 0, alpha = 1, ky = kx, flip = 1, lit = false) { const q = brings()?.[id], F = data.HONEY[id]; if (!q || alpha <= .01 || kx <= 0 || ky <= 0) return; for (const [c, l] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { c.save(); c.globalAlpha = alpha; c.translate(x, y); if (a) c.rotate(a); c.scale(Math.min(MOST, kx) * flip, Math.min(MOST, ky)); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -F.at[0], -F.at[1]); if (lit && l === 'e') { c.globalAlpha = .7; c.drawImage(q.a, -F.at[0], -F.at[1]); } c.restore(); } }
    const smooth = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
    function honey(g, f, time, moving) {
      for (const o of f.bits) if (o.t >= 0) piece(o.id, X(o.x), Y(o.y), o.size / 270, o.a);
      for (const o of f.rocks) { if (o.wait > 0) { if (moving) for (let i = 0; i < 2; i++) puff({ look: Math.random() < .4 ? 'smoke' : 'spark', x: o.x + (Math.random() - .5) * o.r * 2, y: o.y + 4, vx: (Math.random() - .5) * 14, vy: 60 + Math.random() * 90, r: 3 + Math.random() * 3, life: .5, c: '#e8a94a' }); piece(o.id, X(o.x) + Math.sin(time * 60) * 1.5, Y(o.y) + 6, o.r * 2.3 / 270, o.a); continue; } lamp(o.x, o.y, o.r * 4, [2, 1.3, .5]); piece(o.id, X(o.x), Y(o.y), o.r * 2.3 / 270, o.a, 1, o.r * 2.3 / 270, 1, true); }
      for (const o of f.rain) { const x = X(o.x), y = Y(o.y); if (o.wait > 0) { const u = 1 - o.wait / o.delay, z = smooth(u / .5), n = o.r / 55; lamp(o.x, o.y + 10, 40 + u * 50, [1.8, 1.1, .2], u); piece('brote', x, y - 8, .07 + n * .37 * z, 0, 1 - smooth((u - .35) / .42), n * (.32 + .9 * z)); piece('estirada', x, y - 10, n * (.24 + .44 * z), 0, smooth((u - .27) / .23), n * (.12 + .51 * smooth((u - .28) / .72))); continue; }
        const k = o.r / data.HONEY[o.id].r, tall = 1 + Math.sin(o.t * 16) * .12 * Math.exp(-o.t * 2) + Math.min(.1, o.v / 6000); piece(o.id, x, y, k / Math.sqrt(tall), Math.sin(10 * o.t) * .047, 1, k * tall); lamp(o.x, o.y, 60 + o.r * 2, [1.8, 1.1, .25], .8); }
      for (const o of f.drips) { const u = o.t / o.life; piece(o.id, X(o.x), Y(o.y), o.k * (.63 + .59 * smooth(u * 3)), 0, 1 - u * u); if (o.vx == null) lamp(o.x, o.y, 90, [1.8, 1.1, .25], 1 - u); }
    }
    // The row she is going to take: a strip of warning light across the screen, with its hazard stripes running the way she will fly, and a sign at the side she comes from.
    function sign(x, y, r, alpha, c) { E.globalAlpha = alpha; E.lineJoin = 'round'; E.beginPath(); E.moveTo(x, y - r); E.lineTo(x + r * .98, y + r * .72); E.lineTo(x - r * .98, y + r * .72); E.closePath(); E.fillStyle = '#3a0406'; E.fill(); E.strokeStyle = c; E.lineWidth = r * .17; E.stroke(); E.fillStyle = c; E.beginPath(); E.moveTo(x - r * .13, y - r * .42); E.lineTo(x + r * .13, y - r * .42); E.lineTo(x + r * .07, y + r * .2); E.lineTo(x - r * .07, y + r * .2); E.fill(); E.beginPath(); E.arc(x, y + r * .43, r * .11, 0, 7); E.fill(); E.globalAlpha = 1; }
    function danger(q, time) {
      const y = Y(q.y), W = A.canvas.width, dir = -q.from, far = q.near ? X(q.near) : W, x0 = 0, wide = far - x0, h = 78, u = q.u, beat = .72 + .28 * Math.sin(time * 16), edge = 13, hot = beat > .72 ? '#ff5a48' : '#ff2f28', come = q.from > 0 ? far : x0; if (wide < 4) return;
      E.save(); E.beginPath(); E.rect(x0, y - h - 2, wide, h * 2 + 4); E.clip();
      // The light of the strip, stronger where she comes from.
      const light = E.createLinearGradient(come, 0, come + dir * Math.min(wide, 900), 0); light.addColorStop(0, `rgba(255,30,26,${.13 + u * .08})`); light.addColorStop(.45, `rgba(220,14,18,${.06 + u * .05})`); light.addColorStop(1, `rgba(200,8,14,${.03 + u * .04})`); E.fillStyle = light; E.fillRect(x0, y - h, wide, h * 2);
      // Its two rails of hazard stripes.
      const step = 30, run = time * 150 * dir % step; for (const s of [-1, 1]) { const a = s < 0 ? y - h : y + h - edge; E.globalAlpha = .3; E.fillStyle = '#1c0204'; E.fillRect(x0, a, wide, edge); E.globalAlpha = (.55 + u * .45) * beat; E.fillStyle = hot; E.beginPath(); for (let x = x0 - step * 2 + run; x < far + step; x += step) { E.moveTo(x, a + edge); E.lineTo(x + dir * 13, a); E.lineTo(x + dir * 13 + 15, a); E.lineTo(x + 15, a + edge); E.closePath(); } E.fill(); E.globalAlpha = .9; E.fillRect(x0, s < 0 ? a + edge + 3 : a - 5, wide, 2); }
      // Signs and arrowheads that run along it.
      const gap = 330, go = time * 210 % gap; E.font = '400 21px Michroma,"Smooch Sans",sans-serif'; E.textAlign = 'center'; E.textBaseline = 'middle'; for (let d = go - gap; d < wide + gap; d += gap) { const x = come + dir * d, k = Math.min(1, .55 + u * .45) * (1 - .4 * Math.min(1, Math.max(0, d) / 1100)); sign(x - 88, y + 2, 17, k, hot); E.globalAlpha = k; E.fillStyle = '#ffb0a4'; E.fillText(lang.tr('DANGER'), x + 4, y + 1); for (let i = 0; i < 3; i++) { E.globalAlpha = k * (.35 + .65 * ((time * 5 - i) % 3 + 3) % 3 / 3); const cx = x + 96 + (dir > 0 ? i : 2 - i) * 17; for (const s of [-1, 1]) line(E, cx - dir * 8, y + s * 15, cx + dir * 4, y, hot, 5); } }
      E.restore(); E.globalAlpha = 1; if (q.near) return;
      // Where she comes in.
      const x = come + dir * 62, r = 40 + u * 9 + Math.sin(time * 16) * 3; energy.burst('red', come, y, 60 + u * 90 + Math.sin(time * 26) * 8, time * 4, .2 + u * .25); sign(x, y - 4, r, .95, beat > .72 ? '#ff8a78' : '#ff4a3c');
    }
    return { bee(f, time) { // four pictures of flight, 50 ms each; they look to the left
      brings(); const x = X(f.x), y = Y(f.y), k = data.QUEEN.breeds[f.breed].k, id = f.breed + Math.floor(time * 20 + f.seed * 4) % 4, aim = f.rush > 0 && f.rush < .55, a = Math.max(-0.35, Math.min(.35, f.vy / 260)) * f.dir;
      if (aim) energy.burst('orange', x + f.dir * 14, y, 8 + 10 * (1 - f.rush / .55), time * 6, .8); if (f.rush < 0) energy.comet('orange', x, y, f.vx / 330, f.vy / 330, 1.1); piece(id, x + (aim ? Math.sin(time * 70) : 0), y, k, a, 1, k, -f.dir, f.flash > 0);
    }, over(g, f, time, moving) {
      brings();
      // The row she is going to take, and the side she comes from.
      if (f.lane) danger(f.lane, time);
      if (f.dash?.s === 'fly' || f.shoot) lamp(f.x, f.y, 260, [2.2, 1.2, .4]);
      if (f.lasers) for (const [i, q] of f.lasers.entries()) ray(q, i, time, moving);
      for (const q of f.plates || []) if (q.u > 0) { energy.burst('gold', X(q.x), Y(q.y), 10 + q.u * 12, time * 2, .3 + q.u * .5); lamp(q.x, q.y, 70 + q.u * 50, [2, 1.3, .3]); }
      honey(g, f, time, moving);
    }, drops(g, foes, time) { // of the tentacles of the honeycomb stage: the drop that swells at the tip, and those that fly
      brings(); for (const [x, y, u] of foes) { piece('esfera', X(x), Y(y), .1 * smooth(u), 0, 1); lamp(x, y, 40 + u * 60, [1.8, 1.1, .25], u); }
      for (const o of (g.lane || g.snares).drops || []) { if (o.hit) { const u = o.t / .45; piece(o.hit === 'ship' ? 'impacto' : 'suelo', X(o.x), Y(o.y), .13 * (.6 + .6 * smooth(u * 3)), 0, 1 - u * u); lamp(o.x, o.y, 80, [1.8, 1.1, .25], 1 - u); continue; } piece('hilo', X(o.x), Y(o.y), o.r / 30, Math.atan2(o.vy, o.vx) - 1.5708, 1, o.r / 30 * (.8 + Math.sin(o.t * 18) * .06)); lamp(o.x, o.y, 90, [1.8, 1.1, .25], .9); }
    }, wall(g) { // the walls of the hive are of her honeycombs, one over another: those that are half broken have a piece less
      brings(); const w = g.world, x0 = X(0), wide = A.canvas.width; for (const [i, hp] of w.hp) { const tx = i % rules.MAP_W, ty = Math.floor(i / rules.MAP_W), x = x0 + (tx + 1) * rules.TILE; if (tx & 1 || (ty - rules.MID + data.LANE.half) & 1 || x < -40 || x > wide + 40) continue; const n = (tx * 7 + ty * 13) % 6; piece(hp < data.GROWTH.hp ? 'arco' : 'panal', x, Y((ty + 1) * rules.TILE), .235, n * 1.047 + (ty % 5 - 2) * .06); }
    }, coat(g, time) {
      // Covered in honey: over the hull, with what is left of it under the ship.
      const p = g.player; if (!(p.mire > 0)) return; const x = X(p.x), y = Y(p.y), u = time * 2 % 1, all = Math.min(1, p.mire * 4); piece('cubierta', x - 3, y - 6, .19, 0, all, .15 + .018 * Math.sin(time * 8)); piece('perlas', x - 28 - 20 * u, y + 9, .09, 0, 1 - u); lamp(p.x, p.y, 70, [1.6, 1, .2], all * .7); box(E, x - 30, y + 25, 60, 3.4, '#1d1408'); box(E, x - 30, y + 25, 60 * p.mire / p.mired, 3.4, '#ffc24a');
    } };
  }

  // The badges of what is picked up in the Slipstream: blue for guns, red for missiles, gold for what helps; the last three are of the Classic mode. The drawings are the author's (scripts/badges.py), 384 × 320, three in a row.
  const W$2 = 384, H$1 = 320, ORDER = ['laser', 'focus', 'spread', 'ground', 'homing', 'atomic', 'shield', 'life', 'speed', 'option', 'barrier', 'coil'], LIGHT = [[70, 170, 255], [255, 80, 60], [255, 205, 90], [255, 205, 90]];
  const SHAPE = H$1 / W$2;
  function createBadges(sheet) {
    const made = {}, at = id => ORDER.indexOf(id);
    const draw = (id, px) => { const i = at(id); let c = canvas(W$2, H$1), w = W$2; c.getContext('2d').drawImage(sheet, i % 3 * W$2, Math.floor(i / 3) * H$1, W$2, H$1, 0, 0, W$2, H$1); while (w > px) { const to = Math.max(px, w / 2), n = canvas(to, to * SHAPE), k = n.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, n.width, n.height); c = n; w = to; } return c; };
    const still = (id, px) => made[id + px] ||= draw(id, Math.min(W$2, Math.round(px))), over = canvas(4, 4);
    return {
      canvas: still, tone: id => LIGHT[Math.floor(at(id) / 3)], picture: (id, px) => made['#' + id + Math.round(px)] ||= still(id, px).toDataURL(),
      // What shines on it, cut to its shape: a reflection that crosses the metal, and its display, that breathes. Good until the next call.
      shine(id, px, time) {
        const c = still(id, px), w = c.width, h = c.height; if (over.width !== w || over.height !== h) { over.width = w; over.height = h; } const k = over.getContext('2d'), [r, g, b] = LIGHT[Math.floor(at(id) / 3)]; k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, w, h);
        const glow = k.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, w * .36), a = .2 + .14 * Math.sin(time * 4.2); glow.addColorStop(0, `rgba(${r},${g},${b},${a})`); glow.addColorStop(1, `rgba(${r},${g},${b},0)`); k.fillStyle = glow; k.fillRect(0, 0, w, h);
        const u = time * .62 % 1.5; if (u < 1) { const x = (u * 1.9 - .45) * w, band = k.createLinearGradient(x - w * .16, 0, x + w * .16, h * .16); for (const [q, v] of [[0, 0], [.32, .12], [.46, .85], [.52, .95], [.6, .3], [.72, .45], [.8, .08], [1, 0]]) band.addColorStop(q, `rgba(235,246,255,${v})`); k.globalCompositeOperation = 'lighter'; k.fillStyle = band; k.fillRect(0, 0, w, h); }
        k.globalCompositeOperation = 'destination-in'; k.drawImage(c, 0, 0); return over;
      },
    };
  }

  // What only exists in the Slipstream: capsules, the wave cannon, the Force and the core of the Harvester.
  function createLaneShow({ A, Nn, E, S, energy, trace, ring, line, box, block, lamp, X, Y, puff, on, turned, window: window_ }) {
    // The author's column of energy (art/columna): its pictures 1 to 8 while it warns, up to 17 while it comes out, and from 18 on, there and back, while it stays.
    let light = null; const cannons = lent('giants/cannons'), fires = lent('giants/column'), flare = (v, n, u = 1, wide = 1) => { const q = data.COLUMNS['col' + n], z = v.high / 262; E.save(); E.imageSmoothingQuality = 'high'; E.globalCompositeOperation = 'lighter'; E.globalAlpha = u * .5; E.translate(X(v.x), Y(v.y)); E.scale(z * wide, z * v.side); E.drawImage(light['col' + n].e, -q.at[0], -q.at[1]); E.restore(); };
    const faceOf = f => f.kind === 'blockade' && f.open > 0 ? 'blockade2' : f.kind; // the fleet with its hatch open
    // One square of the blocks of the author, centred.
    const cell = (P, n, x, y, z) => { for (const [k, i] of [[A, P.tiles.a], [Nn, P.tiles.n], [E, P.tiles.e]]) k.drawImage(i, n % 8 * 96, Math.floor(n / 8) * 96, 96, 96, X(x) - z / 2, Y(y) - z / 2, z + .4, z + .4); };
    const rotor = (P, x, y, z, a, f) => { turned(P.rotor, X(x), Y(y), z, z, a); lamp(x, y, 80, [1.2, 1, .9]); if (f?.flash > 0) { E.globalAlpha = .4; turned({ a: P.rotor.a, e: P.rotor.a }, X(x), Y(y), z, z, a); E.globalAlpha = 1; } if (f && f.hp < f.maxHp) { const h = Math.max(0, f.hp / f.maxHp); block(X(x) - 19, Y(y) - z * .5 - 9, 38, 4, INK); block(X(x) - 18, Y(y) - z * .5 - 8, 36 * h, 2, '#ffad65'); } };
    // The line of the ground without its cuts: what stands out most near each point, and then rounded.
    const lines = new WeakMap(), burnt = (w, i, side) => { let all = lines.get(w); if (!all) lines.set(w, all = {}); return all[i * side] ||= (() => { const x0 = rules.LANE_X * rules.TILE + i * data.MODULE.wide, raw = Array.from({ length: 53 }, (_, k) => rules.ground(w, x0 + (k - 6) * 5, side) * side), out = raw.map((_, k) => Math.min(...raw.slice(Math.max(0, k - 2), k + 3))); return Array.from({ length: 41 }, (_, k) => { const near = out.slice(k + 1, k + 12); return near.reduce((a, b) => a + b, 0) / near.length * side; }); })(); };
    // The ground shines where something is about to come out.
    const root = (x, y, side, u, time, moving) => { energy.burst('orange', X(x), Y(y), 18 + u * 26 + Math.random() * 5, time * 5, .5 + u * .5); lamp(x, y, 60 + u * 110, [2, .9, .25]); if (moving) puff({ look: 'spark', x: x + (Math.random() - .5) * 40, y, vx: (Math.random() - .5) * 50, vy: -side * (60 + Math.random() * 120), life: .5, c: '#ffb347' }); };
    // Which of the 47 squares each block takes: it depends on the ones round it, corners included.
    const SQUARES = [0, 1, 2, 3, 19, 4, 5, 6, 38, 7, 23, 39, 55, 8, 9, 137, 10, 11, 27, 139, 155, 12, 76, 13, 77, 141, 205, 14, 46, 78, 110, 15, 31, 47, 63, 79, 95, 111, 127, 143, 159, 175, 191, 207, 223, 239, 255], ROUND = [[0, -1], [1, 0], [0, 1], [-1, 0], [1, -1], [1, 1], [-1, 1], [-1, -1]], PAIR = [3, 6, 12, 9];
    function blocks(g, P) {
      if (g.lane.theme.strip) return; // strip.js, queen-show.js
      const { X0, Y0, W, H } = window_(), w = g.world, y0 = rules.MID - data.LANE.half, at = (tx, ty) => ty < y0 || ty >= rules.MID + data.LANE.half || w.tiles[ty * rules.MAP_W + tx] === rules.CRACKED; for (let tx = Math.floor(X0 / rules.TILE / 2) * 2; tx <= (X0 + W) / rules.TILE; tx += 2) for (let ty = y0; ty < rules.MID + data.LANE.half; ty += 2) { if (!at(tx, ty)) continue; const i = ty * rules.MAP_W + tx; let m = 0; ROUND.forEach(([a, b], k) => { if (at(tx + a * 2, ty + b * 2) && (k < 4 || (m & PAIR[k - 4]) === PAIR[k - 4])) m |= 1 << k; }); const worn = w.hp.get(i) < data.GROWTH.hp; cell(P, worn ? 49 : SQUARES.indexOf(m), (tx + 1) * rules.TILE, (ty + 1) * rules.TILE, 32); if ((tx * 7 + ty * 11) % 5 === 0) lamp((tx + 1) * rules.TILE, (ty + 1) * rules.TILE, 60, [.9, .9, 1]); }
    }
    // A cannon: the barrel turns on the axis of its support, and the support goes over it. The one that is alive has an eye.
    // A cannon, of the Slipstream or of a region (`k`: AIMER or LANCER; `rig`: where its pieces turn).
    function aimer(P, f, time, k, rig) {
      const { base: [bw, bh, bx, by], barrel: [cw, ch, cx, cy, mx, my] } = rig, z = k.scale, q = z / .2, pics = [[A, 'a'], [Nn, 'n'], [E, 'e']], heat = f.warn || (f.hot ? 1 : 0);
      for (const [k, n] of pics) { k.save(); k.translate(X(f.x), Y(f.y)); k.scale(z, z); k.save(); k.rotate(f.a - Math.atan2(my - cy, mx - cx)); k.drawImage(P.barrel[n], -cx, -cy, cw, ch); k.restore();
        if (P.iris) { const u = (f.t + f.seed) % 3.35, shut = u < .1 ? u / .1 : u < .145 ? 1 : u < .3 ? 1 - (u - .145) / .155 : 0, look = f.look || 0; k.save(); k.beginPath(); k.arc(0, 0, 37, 0, 6.2832); k.clip(); k.drawImage(P.lid[n], -41, -40, 82, 80); if (shut < .98) { k.beginPath(); k.ellipse(0, 0, 39, 39 * (1 - shut), 0, 0, 6.2832); k.clip(); k.drawImage(P.iris[n], -41, -41, 82, 82); const pw = 19 - 5 * look, ph = 51 - 5 * look; k.drawImage(P.pupil[n], 15 * Math.cos(f.a) * look - pw / 2, 11 * Math.sin(f.a) * look - ph / 2, pw, ph); } k.restore(); }
        if (f.side < 0) k.scale(1, -1); k.rotate(f.tilt || 0); k.drawImage(P.base[n], -bx, -by, bw, bh); k.restore(); }
      lamp(f.x, f.y, 40 + 50 * q, [1.1, 1, .9]); if (heat) { const [x, y] = rules.mouth(f, rig, z); energy.burst('rose', X(x), Y(y), (7 + heat * 15 + Math.random() * 3) * Math.max(.5, q), time * 7, .6 + heat * .4); lamp(x, y, 40 + heat * 70, [1.8, .5, 1.1]); } if (f.flash > 0) energy.burst('gold', X(f.x), Y(f.y), 26 * q, time * 3, .6); if (k === data.AIMER && f.hp < f.maxHp) { block(X(f.x) - 19, Y(f.y) - f.side * 21, 38, 4, INK); block(X(f.x) - 18, Y(f.y) - f.side * 21 + 1, 36 * Math.max(0, f.hp / f.maxHp), 2, '#ffad65'); }
    }
    function beam(f, time, moving, wide = data.AIMER.beam) {
      const [x, y, len] = f.ray, c = Math.cos(f.a), s = Math.sin(f.a); if (!f.hot) { const u = f.warn; for (let d = 8 + (time * 70) % 13; d < len; d += 13) { E.globalAlpha = .35 + u * .6; line(E, X(x + c * d), Y(y + s * d), X(x + c * (d + 6)), Y(y + s * (d + 6)), u > .62 ? '#ff4a5e' : '#ffb35e', 1 + u); } E.globalAlpha = 1; return; }
      const z = wide / 17, k = Math.min(1, (f.phase - data.AIMER.fire) * 14, (data.AIMER.stop - f.phase) * 8), ex = x + c * len, ey = y + s * len; E.save(); E.translate(X(x), Y(y)); E.rotate(f.a); energy.beam('rose', 0, 0, 1, len, wide * Math.max(.1, k) + Math.sin(time * 50) * 1.5 * z, time); E.restore(); energy.burst('rose', X(ex), Y(ey), (30 * k + Math.random() * 6) * z, time * 9, 1); energy.burst('rose', X(x), Y(y), 26 * k * z, -time * 8, 1); for (let d = 0; d < len; d += 110) lamp(x + c * d, y + s * d, 110, [1.7, .5, 1.1], k); lamp(ex, ey, 130, [2, .7, 1.1], k); if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', c: '#ff9cc0', x: ex, y: ey, vx: -c * 60 + (Math.random() - .5) * 190, vy: -s * 60 + (Math.random() - .5) * 190, life: .35 });
    }
    // The Ouroboros. Where its gap is, and its arcs, that turn with it.
    function gap(f, time) {
      if (f.sunk > .1 || f.gate !== 'open') return; const [ex, ey] = rules.eyeOf(f), a = rules.gapOf(f), late = f.left < data.RING.warn, x = X(ex), y = Y(ey), c = Math.cos(a), s = Math.sin(a); if (late && Math.floor(time * 12) % 2) return;
      for (let i = 0; i < 3; i++) { const u = (time * 1.4 + i / 3) % 1, way = f.in ? 1 : -1, d = data.RING.mid + 12 + (f.in ? u : 1 - u) * 62, px = x + c * d, py = y + s * d; if (f.in && !late) break; E.globalAlpha = Math.sin(u * Math.PI); for (const q of [-1, 1]) line(E, px - c * way * 9 - s * q * 11, py - s * way * 9 + c * q * 11, px, py, late ? '#ff5a3c' : '#8dffb0', 3.2); E.globalAlpha = 1; }
    }
    function sun(f, x, y, time) {
      if (!(f.arc > 0)) return; const [ex, ey] = rules.eyeOf(f), hot = f.arc >= 1; for (const q of data.RING.arcs) { const a = rules.gapOf(f) + q, n = 7, far = data.RING.inner + 4, near = data.RING.orb - 4, end = hot ? 1 : f.arc; for (const [w, c, j] of hot ? [[6, '#5a1f9a', 5], [2.6, '#c65cff', 8], [1.1, '#ffffff', 8]] : [[1.4, '#c65cff', 3]]) { E.globalAlpha = hot ? 1 : .35 + .4 * f.arc; let px, py; for (let i = 0; i <= n; i++) { const r = near + (far - near) * i / n * end, k = i && i < n ? (Math.random() - .5) * j * 2 : 0, u = x + Math.cos(a) * r - Math.sin(a) * k, v = y + Math.sin(a) * r + Math.cos(a) * k; if (i) line(E, px, py, u, v, c, w); px = u; py = v; } E.globalAlpha = 1; } energy.burst('violet', x + Math.cos(a) * far, y + Math.sin(a) * far, hot ? 17 : 6 + f.arc * 8, time * 8, .8); if (hot) lamp(ex + Math.cos(a) * 64, ey + Math.sin(a) * 64, 90, [1.4, .5, 1.9]); }
    }
    // What the Hive Queen leaves behind at full speed: see-through copies of herself, that fade out. She is painted once for each run, and that picture is stamped again and again.
    const GHOST = { gap: 64, life: .3, alpha: .42, size: [640, 420] }, [GW, GH] = GHOST.size; let trail = [], from = null, plate = null;
    function posed(f, way) { plate ||= Object.fromEntries(['a', 'n', 'e'].map(k => { const c = document.createElement('canvas'); c.width = GW; c.height = GH; return [k, c.getContext('2d')]; })); for (const c of Object.values(plate)) c.clearRect(0, 0, GW, GH); S.giants.draw(plate, f.kind, f.t, GW / 2, GH / 2, way); }
    function ghosts(f, way, time) {
      if (f.dash?.s === 'fly' || f.shoot) { if (from) { const dx = f.x - from.x, dy = f.y - from.y, D = Math.hypot(dx, dy), n = Math.floor(D / GHOST.gap); if (D > 700) from = null; else for (let i = 0; i < n; i++) { const u = i * GHOST.gap / D; trail.push({ x: from.x + dx * u, y: from.y + dy * u, t: time }); } if (n && from) from = { x: from.x + dx * n * GHOST.gap / D, y: from.y + dy * n * GHOST.gap / D }; } if (!from) { trail = []; posed(f, way); from = { x: f.x, y: f.y }; } } else from = null;
      trail = trail.filter(q => time >= q.t && time - q.t < GHOST.life).slice(-9); for (const [i, q] of trail.entries()) { const u = (1 - (time - q.t) / GHOST.life) * (i + 1) / trail.length; const x = Math.round(X(q.x) - GW / 2), y = Math.round(Y(q.y) - GH / 2); A.globalAlpha = E.globalAlpha = GHOST.alpha * u; A.drawImage(plate.a.canvas, x, y); E.drawImage(plate.e.canvas, x, y); A.globalAlpha = E.globalAlpha = 1; }
    }
    return {
      // Its badge: blue for a gun, red for a missile, gold for help. The ring says how long until it changes, and it blinks just before.
      capsule(o, time) {
        const x = X(o.x), y = Y(o.y), id = rules.inside(o), z = 34, h = z * SHAPE, t = S.badges.tone(id), css = `rgb(${t})`, wait = data.CAPSULE[o.what] && !o.set ? 1 - (o.clock || 0) / data.CAPSULE.turn % 1 : 1, dim = wait < .16 && Math.floor(time * 14) % 2;
        for (const [c, pic, al] of [[A, S.badges.canvas(id, z * 3), dim ? .5 : 1], [E, S.badges.shine(id, z * 3, time + o.x * .002), .7]]) { c.save(); c.translate(x, y); c.rotate(o.a || 0); c.globalAlpha = al; c.drawImage(pic, -z / 2, -h / 2, z, h); c.restore(); }
        if (data.CAPSULE[o.what] && !o.set) ring(x, y, 22, css, 1.5, 0, wait); lamp(o.x, o.y, 70, t.map(v => v / 420));
      },
      // One light of a charged shot. What each one looks like is in data/lane-shots.js.
      charge(q, time) {
        if (q.look === 'none') return; const x = X(q.x), y = Y(q.y), r = q.r, tone = q.tone || 'cyan', l = Math.hypot(q.vx, q.vy) || 1, c = q.vx / l, s = q.vy / l, mid = { cyan: '#39c8ff', violet: '#c65cff', orange: '#ff9a2e', gold: '#ffcf4a', rose: '#ff5fd0', green: '#4dff9a' }[tone], a = Math.atan2(s, c); lamp(q.x, q.y, 60 + r * 5, { cyan: [.4, 1.4, 2.2], violet: [1.3, .6, 2], orange: [2, 1, .35], gold: [2, 1.5, .5], rose: [2, .6, 1.7], green: [.4, 1.9, .9] }[tone]);
        const arc = (w, col, al, turn, from, to, ex = 1) => { E.globalAlpha = al; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); E.ellipse(x, y, r * ex, r, turn, from, to); E.stroke(); E.globalAlpha = 1; };
        if (q.look === 'crescent') { for (let i = 3; i--;) energy.comet(tone, x - c * i * r * .5, y - s * i * r * .5, c, s, r / (5 + i * 2)); energy.burst(tone, x, y, r * 1.9, time * 7, .9); arc(r * .5, mid, .55, a, -1.35, 1.35, .8); arc(r * .22, '#ffffff', .9, a, -1.35, 1.35, .8); }
        else if (q.look === 'orb') { energy.burst(tone, x, y, r * 2.1, time * 3 + q.t, .95); energy.burst(tone, x, y, r * 1.2, -time * 5, 1); arc(1.6, '#ffffff', .8, time * 3, 0, 4.2); if (q.k?.drag) for (let i = 0; i < 9; i++) { const u = (time * 1.1 + i / 9) % 1, b = i * 2.4 + u * 2, d = r + (1 - u) * 90; line(E, x + Math.cos(b) * d, y + Math.sin(b) * d, x + Math.cos(b + .1) * d * .88, y + Math.sin(b + .1) * d * .88, mid, 1.5); } }
        else if (q.look === 'blade') { const w = time * 17 + q.t * 4; energy.burst(tone, x, y, r * 1.1, w, .7); for (const o of [0, 3.1416]) { arc(r * .34, mid, .75, 0, w + o, w + o + 1.7); arc(r * .14, '#ffffff', 1, 0, w + o + .3, w + o + 1.7); } }
        else { energy.comet(tone, x, y, c, s, r / 5); energy.burst(tone, x, y, r * 1.1, time * 6, .7); }
      },
      // Round the ship: what it is loading, and the shield that takes one blow. While it is gone, its ring closes little by little.
      ship(g, time, moving) {
        const L = g.lane, p = g.player, x = X(p.x), y = Y(p.y); if (!rules.engaged(L)) return; const c = L.charge; const tone = rules.chargedOf(g).parts.find(k => k.tone)?.tone || 'cyan'; for (const o of L.rays) { if (o.breath) continue; const hue = { cyan: 'rift', violet: 'rift', green: 'green', gold: 'gold', orange: 'gold', rose: 'rose' }[o.tone], thin = Math.min(1, (o.life - o.t) * 6, o.t * 12 + .3); for (const q of rules.rowsOf(o)) { const way = g.world.lane.mirrors && rules.rayWay(g, p.y + q, o.through), l = way ? way[1][0] - p.x - 26 : rules.reach(g, p.y + q, o.through); if (way) trace.ray(way, (o.w * (o.through ? 1.55 : 3.4) + Math.sin(time * 38)) * thin, time, moving); energy.beam(hue, x + 26, y + q, 1, l, (o.w * (o.through ? 1.55 : 3.4) + Math.sin(time * 38) * (o.through ? 1 : 3)) * thin, time * 1.8); energy.burst(o.tone, x + 30, y + q, o.w * 2.7 * thin, time * 7, 1); energy.burst(o.tone, x + 34, y + q, o.w * 1.7 * thin, -time * 9, 1); energy.burst(o.tone, x + 26 + l, y + q, o.w * 1.7, -time * 8, .9); for (let d = 0; d < l; d += 110) lamp(p.x + 26 + d, p.y + q, 110, [.8, 1.2, 1.6], thin); } }
        if (c > .12) { energy.burst(c === 1 ? tone : 'violet', x + 33, y, 6 + c * 15 + Math.sin(time * 26) * 2, time * 8, .5 + c * .5); lamp(p.x + 34, p.y, 40 + c * 70, [.3, 1, 1.6]); if (moving && Math.random() < c) { const a = Math.random() * 6.28; puff({ look: 'spark', x: p.x + 33 + Math.cos(a) * 30, y: p.y + Math.sin(a) * 30, vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 110, life: .22, c: '#9fe8ff' }); } }
        if (L.guard) { const t = E.createRadialGradient(x, y, 14, x, y, 42); t.addColorStop(0, '#5fdcff00'); t.addColorStop(.72, '#5fdcff14'); t.addColorStop(1, '#7de6ff88'); E.save(); E.translate(x, y); E.scale(1, .68); E.translate(-x, -y); E.fillStyle = t; E.beginPath(); E.arc(x, y, 42, 0, 6.2832); E.fill(); E.restore(); const a = time * .4 % 1; ring(x, y, 42, '#5fdcff', 2.4, 0, 1, .68); ring(x, y, 42, '#ffffff', 2.6, a, a + .14, .68); ring(x, y, 42, '#ffffff', 2.6, a + .5, a + .58, .68); lamp(p.x, p.y, 95, [.2, .8, 1.2]); }
        for (let i = 1; i < L.guard; i++) ring(x, y, 42 + i * 6, '#7de6ff', 1.8, 0, 1, .68, .7);
        const W = rules.worth(g); if (L.guard < W.hits) ring(x, y, 42 + L.guard * 6, '#5f8bff', 1.4, 0, 1 - L.back / W.mend, .68, .55);
        for (const o of g.options) { energy.burst('orange', X(o.x), Y(o.y), 17 + Math.sin(time * 11) * 2, time * 2, .9); for (const k of [A, E]) { k.fillStyle = '#ffd98a'; k.beginPath(); k.ellipse(X(o.x), Y(o.y), 8, 5.5, 0, 0, 6.2832); k.fill(); } lamp(o.x, o.y, 60, [1.5, .8, .2]); }
      },
      // Behind the floor and the ceiling: whatever comes out of them.
      under(g, P, time, moving) {
        const w = g.world, L = g.lane; if (!L.theme.flesh && !L.theme.zenith) for (const o of w.lane.isles) if (on(o.x, o.y, 160)) turned(P[o.art], X(o.x), Y(o.y), o.wide, o.high, 0, o.flip);
        for (const o of w.jaws) { if (o.fang || o.foot || !on(o.x, rules.CY, 200)) continue; const u = rules.biting(g, o), shake = o.from != null && u < .12 ? (Math.random() - .5) * 3 : 0; turned(P[o.piece], X(o.x) + shake, Y(o.y) + o.side * o.high * (.5 - u), o.wide, o.high, 0, o.lean < 0, o.side < 0); }
        blocks(g, P);
        for (const f of g.foes) { if (f.gone) continue;
          if (f.way === 'piston' && on(f.x, rules.CY, 300)) { if (f.warn != null) { root(f.x, f.root, f.side, f.warn, time, moving); continue; } if (f.out > .02) { const step = 26; for (let y = f.root + f.side * 62; (y - f.y) * f.side > 0; y -= f.side * step) cell(P, 6, f.x, y, step); rotor(P, f.x, f.y, 80, -time * 5, f); } }
          if (f.way === 'serpent' && on(f.x0, rules.CY, 320)) { if (f.warn != null) { root(f.x0, f.side > 0 ? f.down : f.up, f.side, f.warn, time, moving); continue; } f.body?.forEach(([x, y], i, all) => { if (i === all.length - 1) return; const z = 34 - 13 * i / data.SERPENT.parts; turned(P.core, X(x), Y(y), z, z, time * .8 + i * .4); if (i % 4 === 0) lamp(x, y, 46, [1, .8, .6], .7); }); if (f.out > .05) rotor(P, f.x, f.y, 60, time * 4, f); }
        }
        const f = L.boss; if (f && !f.gone && !f.m && !f.shapes && !f.faces) { const pic = { a: A, n: Nn, e: E }, shake = f.move || f.mark > 0 ? (Math.random() - .5) * 5 : 0; const ring_ = f.gate && f.own ? { pose: f.pose, turn: f.spin, pivot: f.own.core } : {}; const way = f.dash ? f.dir : -1; if (f.rocks) ghosts(f, way, time); S.giants.draw(pic, faceOf(f), f.t, X(f.x) + shake, Y(f.y), way, { aim: [g.player.x - f.x, g.player.y - f.y], ...ring_ }); if (f.flash > 0) { E.globalCompositeOperation = 'lighter'; S.giants.draw({ e: E }, faceOf(f), f.t, X(f.x), Y(f.y), way, { only: 'e', alpha: .25, ...ring_ }); E.globalCompositeOperation = 'source-over'; } lamp(f.x - 60, f.y - 30, 300, [1.2, 1.05, .95]); lamp(f.x + 110, f.y + 40, 240, [.8, .75, .8]); if (moving && !(f.sunk > .5)) for (const q of [-0.16, .16]) puff({ look: 'fire', x: f.x - way * (f.own?.size[0] || 400) * .47, y: f.y + q * (f.own?.size[1] || 200), vx: -way * (90 + Math.random() * 60), r: 7 + Math.random() * 5, life: .3 }); }
      },
      // In front of them: presses, saws, what can be picked up and the edges that burn.
      over(g, P, time, moving) {
        const w = g.world, L = g.lane, { X0, W } = window_();
        for (const o of w.presses) { if (o.mount || !on(o.x, rules.CY, 330)) continue; const y0 = rules.pressAt(g, o); for (const d of [-1, 1]) { const tip = y0 + d * data.PRESS.gap, z = data.PRESS.half * 2; for (let y = tip + d * z * .7; Math.abs(y - rules.CY) < 300; y += d * z) cell(P, 6, o.x, y, z); rotor(P, o.x, tip + d * 16, 74, time * d * 3); for (const q of [-1, 1]) lamp(o.x + q * 20, tip, 40, [1.6, .9, .3], .7); } const u = (time * 1.6) % 1; E.globalAlpha = 1 - u; for (const q of [-1, 1]) line(E, X(o.x) - 62 + u * 24, Y(y0) + q * 9, X(o.x) - 50 + u * 24, Y(y0), '#8dffb0', 3); E.globalAlpha = 1; }
        for (const o of w.gates) if (on(o.x, o.y, 90)) { const k = o.used ? .25 : 1; E.globalAlpha = k; energy.burst('cyan', X(o.x), Y(o.y), 46 + Math.sin(time * 4) * 5, time * .7, o.used ? .15 : .55); E.globalAlpha = 1; turned(P.gate, X(o.x), Y(o.y), 104, 104, time * .44); lamp(o.x, o.y, 150, o.used ? [.3, .5, .6] : [.7, 1.5, 1.9]); }
        for (const o of g.items) if (o.kind === 'core' && !o.gone) { const z = 40 + Math.sin(time * 5) * 2.5; energy.burst('green', X(o.x), Y(o.y), 34 + Math.sin(time * 6) * 4, time, .55); turned(P.core, X(o.x), Y(o.y), z, z * P.core.a.height / P.core.a.width, Math.sin(time) * .12); ring(X(o.x), Y(o.y), 29, '#8dffb0', 1.5, time * .5 % 1, time * .5 % 1 + .4); lamp(o.x, o.y, 90, [.8, 1.7, 1]); }
        for (const f of g.foes) if (!f.gone && (f.way === 'saw' || f.way === 'disc') && on(f.x, f.y, 60)) rotor(P, f.x, f.y, 76, time * (f.way === 'disc' ? -7 : 3.4), f);
        for (const f of g.foes) if (!f.gone && f.way === 'aimer') { if (on(f.x, f.y, 140)) aimer(P, f, time, data.AIMER, rules.rigOf(g)); if (f.ray) { beam(f, time, moving); if (f.trace) { if (f.hot) trace.ray(f.trace, data.AIMER.beam, time, moving); else trace.dots(f.trace, f.warn, time); } } }
        // The edges that burn: three tongues of flame over the line of the ground.
        for (const [i, side] of w.heat) { const x0 = rules.LANE_X * rules.TILE + i * data.MODULE.wide; if (x0 > X0 + W || x0 + data.MODULE.wide < X0) continue; { const line2 = burnt(w, i, side), edge = []; for (let x = x0; x <= x0 + data.MODULE.wide; x += 5) edge.push([X(x), Y(line2[(x - x0) / 5]) + side * 8, rules.flame(x, L.t) * Math.min(1, (x - x0) / 26 + .1, (x0 + data.MODULE.wide - x) / 26 + .1)]); for (const [z, c, a] of [[1.7, '#7a1206', .5], [1.25, '#e0380c', .8], [.8, '#ff8a1c', .9], [.4, '#ffd24a', .85]]) { E.globalAlpha = a; E.fillStyle = c; E.beginPath(); for (const [x, y, h] of edge) E.lineTo(x + Math.sin(time * 6 + x * .09) * 3 * z, y - side * h * z * (.75 + .45 * Math.sin(x * .31 + time * 9 * z)) + side * 2); for (const [x, y] of edge.toReversed()) E.lineTo(x, y + side * 5); E.fill(); } E.globalAlpha = 1; for (let k = 1; k < 4; k++) lamp(x0 + k * 50, rules.ground(w, x0 + k * 50, side), 110, [1.9, .8, .25]); if (moving) for (let k = 0; k < 2; k++) { const x = x0 + Math.random() * data.MODULE.wide; puff({ look: Math.random() < .4 ? 'fire' : 'spark', c: '#ffb347', x, y: rules.ground(w, x, side) - side * 14, vx: -14, vy: -side * (40 + Math.random() * 60), r: 5 + Math.random() * 6, life: .6 }); } } }
        if (L.ward > 0) { const p = g.player, k = Math.min(1, L.ward); ring(X(p.x), Y(p.y), 34, '#7fe8ff', 2.5, 0, 1, .7, k); energy.burst('cyan', X(p.x), Y(p.y), 40, time * 3, .35 * k); lamp(p.x, p.y, 120, [.5, 1.4, 1.8], k); }
      },
      // Tongues of fire: a glow on the ground, then the head goes along the arch and leaves a body of flames.
      guns(g, list, time, moving) {
        // The small ones of the regions, all in one sheet, with the drawings of each place (scripts/cannons.py).
        const arms = cannons(); if (!arms) return; const n = rules.look(g), P = { base: arms['base' + n], barrel: arms['barrel' + n], iris: arms['iris' + n], pupil: arms['pupil' + n], lid: arms['lid' + n] };
        for (const f of list) aimer(P, f, time, data.LANCER, data.RIGS[n]); for (const f of list) if (f.ray && !(f.frozen > 0)) beam(f, time, moving, data.LANCER.beam);
      },
      columns(g, list, time, moving) {
        // The columns of energy: their foot shines and sparks, and then they come out at once, with a burst at each end.
        if (list.length) light = fires();
        for (const v of list) {
          if (!on(v.x, g.lane ? rules.CY : v.y, 330)) continue; const s = rules.columnAt(g, v); if (!s) continue; const x = X(v.x), y = Y(v.y), up = -v.side; if (s.warn != null) { if (light) flare(v, 1 + Math.min(7, Math.floor(s.warn * 8))); else energy.burst('gold', x, y, 9 + s.warn * 24 + Math.random() * 6, time * 6, .4 + s.warn * .6); lamp(v.x, v.y, 60 + s.warn * 120, [1.9, 1.3, .5], .4 + s.warn * .7); if (moving && Math.random() < .35 + s.warn * .5) puff({ look: 'spark', x: v.x + (Math.random() - .5) * 26, y: v.y, vx: (Math.random() - .5) * 60, vy: up * (60 + Math.random() * 170 * (.4 + s.warn)), life: .5, c: '#ffd76a' }); continue; }
          const end = v.y + up * v.high * s.out, h = data.COLUMN.half * 1.9 * s.thick; if (light) { const n = Math.floor(time * 14 + v.phase * 22) % 22; flare(v, s.out < 1 ? 9 + Math.min(8, Math.floor(s.out * 9)) : 18 + (n > 11 ? 22 - n : n), s.thick, .35 + .65 * s.thick); } else { energy.column('gold', x, Math.min(y, Y(end)), Math.max(y, Y(end)), h, time); energy.burst('gold', x, y, 30 * s.thick + 10, time * 7, .9); energy.burst('gold', x, Y(end), 24 * s.thick + 8, -time * 9, .95); } for (let q = 0; q <= 3; q++) lamp(v.x, v.y + up * v.high * s.out * q / 3, 130, [2, 1.35, .5], s.thick * (light ? .55 : 1)); if (moving && Math.random() < .5) puff({ look: 'spark', x: v.x, y: end, vx: (Math.random() - .5) * 190, vy: -up * Math.random() * 90, life: .4, c: '#ffe9a8' });
        }
      },
      fire(g, time, moving) {
        this.columns(g, g.world.columns, time, moving);
        for (const v of g.world.tongues) {
          if (!on(v.x, 512, v.span + 60)) continue; const t = rules.tongue(g, v); if (!t) continue; const [fx, fy] = rules.arch(v, 0); if (t.warn != null) { for (const [q, r] of [[fx, 26], [rules.arch(v, 1)[0], 15]]) { energy.burst('orange', X(q), Y(fy), r * (.5 + t.warn * 1.3) + Math.random() * 5, time * 5, .5 + t.warn * .5); lamp(q, fy, 60 + t.warn * 110, [2, .9, .25]); } if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: fx + (Math.random() - .5) * 34, y: fy, vx: (Math.random() - .5) * 50, vy: -v.side * (70 + Math.random() * 130), life: .6, c: '#ffb347' }); continue; }
          // One body of fire, from red outside to white inside, thicker at its foot, with an edge that boils.
          const n = 34, body = Array.from({ length: n + 1 }, (_, i) => { const k = t.tail + (t.head - t.tail) * i / n, [x, y] = rules.arch(v, k); return [X(x), Y(y), Math.atan2(-v.side * v.high * Math.cos(Math.PI * k), v.dir * Math.sin(Math.PI * k) * v.span / 2), (27 - k * 11) * Math.min(1, (1 - i / n) * 5 + .25) * (t.tail > 0 ? Math.min(1, i / n * 4 + .2) : 1)]; });
          for (const [z, c, w, al] of [[1.45, '#7a1206', 6, .6], [1.12, '#e0380c', 5, .9], [.82, '#ff8a1c', 4, 1], [.5, '#ffd24a', 3, 1], [.24, '#fffbe0', 2, 1]]) { const side = q => body.map(([x, y, a, r], i) => { const h = r * z + Math.sin(i * 2.3 + time * 17 * q) * w * .55 + Math.sin(i * 5.1 - time * 29) * w * .4; return [x - Math.sin(a) * h * q, y + Math.cos(a) * h * q]; }); E.globalAlpha = al; E.fillStyle = c; E.beginPath(); for (const [x, y] of [...side(1), ...side(-1).reverse()]) E.lineTo(x, y); E.fill(); if (z === 1.12) { A.fillStyle = '#ff8a1c'; A.beginPath(); for (const [x, y] of [...side(1), ...side(-1).reverse()]) A.lineTo(x, y); A.fill(); } } E.globalAlpha = 1;
          t.path.forEach(([x, y], i) => { if (i % 4 === 0) lamp(x, y, 150, [2, 1.05, .35]); if (moving && Math.random() < .34) { const a = Math.random() * 6.28; puff({ look: Math.random() < .5 ? 'fire' : 'spark', c: '#ffb347', x: x + Math.cos(a) * 24, y: y + Math.sin(a) * 24, vx: Math.cos(a) * 46, vy: Math.sin(a) * 46 - v.side * 10, r: 6 + Math.random() * 9, life: .5 }); } });
          // Its head forks, like that of a flare.
          if (t.head < 1 || t.path.length > 2) { const [hx, hy] = t.path.at(-1), [px, py] = t.path.at(-2), a = Math.atan2(hy - py, hx - px); for (const q of [-0.4, .34]) { energy.comet('orange', X(hx + Math.cos(a + q) * 38), Y(hy + Math.sin(a + q) * 38), Math.cos(a + q), Math.sin(a + q), 3); energy.comet('gold', X(hx + Math.cos(a + q) * 30), Y(hy + Math.sin(a + q) * 30), Math.cos(a + q), Math.sin(a + q), 1.8); } energy.burst('gold', X(fx), Y(fy), 40 * (1 - t.tail), time * 4, 1 - t.tail * .8); }
        }
      },
      // What goes over the body of each boss: the shutters of the Harvester and its core, or the mouth of a guardian.
      boss(f, time) {
        if (f.m || f.shapes || f.faces) return; // those of leviathan-show.js, rig-show.js and reliquary-show.js
        const x = X(f.x), y = Y(f.y); if (f.gate) gap(f, time); if (f.own) { if (f.sunk > .3) return; const mx = x + f.own.core[0], my = y + f.own.core[1], open = f.open > 0, tone = f.own.tone; energy.burst(tone, mx, my, open ? 34 + Math.sin(time * 13) * 6 : 9, time * (open ? 5 : 1), open ? 1 : .4); if (open) { if (f.gate) sun(f, mx, my, time); for (let i = 0; i < (f.busy > 0 && f.own.own === 'inhale' ? 30 : 0); i++) { const u = 1 - (time * 1.2 + i / 30) % 1, a = Math.PI + ((i * 2.4) % 1.7 - .85), r = 30 + u * 430; line(E, mx + Math.cos(a) * r, my + Math.sin(a) * r, mx + Math.cos(a) * (r + 24), my + Math.sin(a) * (r + 24), i % 2 ? '#ffcf6a' : '#fff6d8', 1.6); } } lamp(f.x + f.own.core[0], f.y + f.own.core[1], open ? 190 : 70, { cyan: [.5, 1.6, 2], gold: [1.9, 1.3, .4], orange: [2, 1, .3], violet: [1.5, .6, 2] }[tone]); return; }
        const H = data.HARVESTER, n = f.shutters.length; H.at.forEach((d, i) => { if (i < H.at.length - n) return; const front = i === H.at.length - n, c = front && f.flash > 0 ? '#ffffff' : front ? '#ff8ad8' : '#9a4ad0'; block(x + d - 4, y - 21, 9, 42, INK); block(x + d - 3, y - 20, 7, 40, c); box(E, x + d - 1, y - 18, 2, 36, '#ffffff'); }); if (n) lamp(f.x - 130, f.y, 140, [1.5, .5, 1.6]);
        const open = !n && f.open > 0; energy.burst(open ? 'cyan' : 'violet', x + H.heart, y, open ? 38 + Math.sin(time * 14) * 6 : 20, time * (open ? 5 : 1), open ? 1 : .6); if (!n && !open) { block(x + H.heart - 28, y - 21, 11, 42, INK); block(x + H.heart - 26, y - 19, 7, 38, '#8a93c8'); } if (f.mark > 0) for (const q of [-100, 100]) for (let i = 0; i < x - 200; i += 18) box(E, i, y + q, 9, 2, Math.floor(time * 12) % 2 ? '#ff4433' : '#ffa64d'); lamp(f.x, f.y, 230, open ? [.6, 1.8, 2.2] : [1.3, .5, 1.5]); if (f.sweep > 0) energy.burst('rose', x - H.long, y, 40 + Math.random() * 8, time * 9);
      },
      // The way, instead of the map: how far the boss is.
      map(target, u, boss) { const x = target.getContext('2d'); target.width = 108; target.height = 32; x.fillStyle = '#0b0911'; x.fillRect(0, 0, 108, 32); x.fillStyle = '#26304a'; x.fillRect(8, 14, 92, 4); x.fillStyle = '#5fdcff'; x.fillRect(8, 14, 92 * u, 4); for (const q of [.074, .37, .519, .593]) { x.fillStyle = u > q ? '#5fdcff' : '#5a6890'; x.fillRect(8 + 92 * q, 11, 1, 10); } x.fillStyle = boss ? '#ff4433' : '#ff8ad8'; x.fillRect(98, 9, 5, 14); x.fillStyle = '#ffffff'; x.fillRect(7 + 92 * u, 12, 4, 8); },
    };
  }

  // The avenue of the eclipse, put together as in the viewer of the author, in its second version: the sky, two planes of ruined city, what stands out over them and what is
  // built on the street, each at its own pace and in its own shade; and in full light only what is solid: the street, its arches and its stairs, under the amber line.
  // At its end, the gates of the temple (VeilFarers-Templo-Modular): behind them there is a roof, and the light of its hall. In the pixels of that viewer: two for each unit in what is far, and in the street, with what is built on it, those of AVENUE.size.
  const L0$4 = rules.LANE_X * rules.TILE, TOP$4 = (rules.MID - data.LANE.half) * rules.TILE, HIGH$6 = data.LANE.half * rules.TILE * 4, LOW$2 = data.AVENUE.street, Q = data.AVENUE.size, NEAR = Q * 2, DROP = (HIGH$6 - LOW$2) * (1 - NEAR), rgb$1 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const CODES = [...[0, 1, 2, 3].map(i => 'torre' + i), ...[0, 1, 2, 3].map(i => 'templo' + i), 'distrito0', 'distrito1', 'distrito2', ...[0, 1, 2, 3].map(i => 'ruina' + i), 'hito0', 'hito1', 'hito2'];
  // The shade of each plane, and the air between one and the next.
  const SHADE$1 = [null, '#1b2b47c4', '#061631b1', '#07172bbd', '#091939a7'], AIR$2 = ['#0a16352f', '#405a7628', '#14264c29', '#0c203438'], GATE = { wide: 1075, leg: 26, shade: '#0a203d6b' }, HALL = { pace: .139, wide: 2000, from: 1053 }, RUBBLE = { every: 1290, pace: 1.3 }, SLAB = { wide: 1024, from: 600, more: 4, shade: '#10131f30' };
  // The light of the open air and of the temple: what they have painted already has its own.
  const LOOK$1 = { out: { fog: rgb$1('#24384f'), amb: [.65, .70, .78], keyc: [.86, .85, .78] }, in: { fog: rgb$1('#2a2a3a'), amb: [.72, .72, .76], keyc: [1, .92, .78] } };
  const lookOf = (look, x, city) => { const u = Math.max(0, Math.min(1, (x - L0$4 - city.end * Q + 480) / 420)), mix = (a, b) => a.map((v, i) => v + (b[i] - v) * u); return { ...look, ...Object.fromEntries(Object.keys(LOOK$1.out).map(k => [k, mix(LOOK$1.out[k], LOOK$1.in[k])])) }; };
  function createAvenue({ A, Nn, E, lamp, window: window_, scale }) {
    let shaded = new Map(), slabs = new Map(), of = null, sharp = 0, cam = 0, wide = 0, from = 0, span = 0; // `cam`, `wide`: what is seen, in the pixels of what is far; `from`, `span`: in those of the street
    // A picture in the shade of its plane, with all the air there is in front of it.
    const dim = (P, name, plane) => { const id = plane + name; let c = shaded.get(id); if (c) return c; const i = P.bare[name], air = name === 'inner' ? ['#070d1c26', '#0c121e45'] : name === 'portal' ? [GATE.shade] : [SHADE$1[plane], ...AIR$2.slice(plane)]; c = canvas(i.width, i.height); const k = c.getContext('2d'); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'source-atop'; for (const t of air) if (t) { k.fillStyle = t; k.fillRect(0, 0, c.width, c.height); } shaded.set(id, c); return c; };
    const put = (k, i, x, y, w, h, flip) => { if (!flip) { k.drawImage(i, x, y, w, h); return; } k.save(); k.translate(x + w, y); k.scale(-1, 1); k.drawImage(i, 0, 0, w, h); k.restore(); };
    const seen = (x, w) => x + w > cam && x < cam + wide, along = (x, w) => x + w > from && x < from + span;
    // A building by its foot: as high as it is asked, never wider than `limit`, and never larger than it is.
    const tower = (P, id, plane, cx, base, h, limit, size = 1, there = seen) => { if (id < 0) return; const name = CODES[id], i = P.bare[name], k = Math.min(1, limit / i.width, h * size / i.height), w = i.width * k; if (there(cx - w / 2, w)) A.drawImage(dim(P, name, plane), cx - w / 2, base - i.height * k, w, i.height * k); };
    // Everything is drawn in the pixels of the author, from the beginning of the way; `near`: those of the street.
    const enter = (k, near) => { const { X0, Y0 } = window_(), z = near ? Q : .5; k.save(); k.translate(L0$4 - X0, TOP$4 - Y0 + (near ? rules.down(0) : 0)); k.scale(z, z); k.imageSmoothingQuality = 'high'; };
    function vista(P, city) {
      const sky = dim(P, 'sky', 0), w = Math.min(wide, sky.width); A.drawImage(sky, Math.max(0, Math.min(1, cam / (city.end * NEAR - wide))) * (sky.width - w), 0, w, HIGH$6, cam, -10, wide, HIGH$6 + 20); A.save(); A.translate(0, DROP); // the street is lower than in the viewer: so is what is behind it
      for (let j = Math.floor((cam * .23 - 380) / 530); j * 530 < cam * .23 + wide + 820; j++) if (j >= 0) tower(P, [0, 2, 3, 1, 7, 2, 1, 0, 3][j % 9], 1, cam * .77 + j * 530 - 420, 921, 340 + j * 179 % 454, 700);
      for (let j = Math.floor((cam * .44 - 420) / 871); j * 871 < cam * .44 + wide + 850; j++) if (j >= 0) { const u = cam * .56 + j * 871 - 845; if (seen(u, 1450)) A.drawImage(dim(P, 'distrito' + j % 3, 2), u, 545 - j * 93 % 175, 1450, 483); }
      for (const { at: [u, v, w], parts, sizes, n } of city.zones) { const sx = (v + (w - v) * .6) * NEAR + (cam - u * NEAR) * .13; if (!seen(sx - 1300, 2700)) continue; tower(P, parts[2], 3, sx, 1030, 676, 670, sizes[2]); if (n > 8) { tower(P, 2, 3, sx - 840, 930, 530, 600); tower(P, 1, 3, sx + 760, 930, 620, 600); } if (seen(sx - 935, 1581)) A.drawImage(dim(P, 'transito', 3), sx - 935, 690, 1581, 527); } A.restore();
      enter(A, true); for (const { at: [u, , , q, r], parts, sizes, high } of city.zones) { if (!along(u, q + 700 - u)) continue; tower(P, parts[0], 4, u + 200, LOW$2 + 13, 426, 529, sizes[0], along); tower(P, parts[1], 4, q + 326, high + 9, 494, 656, sizes[1], along); if (parts[3] > 12) tower(P, parts[3], 4, r - 105, high - 2, 90, 218, sizes[3], along); else tower(P, parts[3], 4, u + 355, LOW$2 - 1, 78, 157, sizes[3], along); } A.restore();
    }
    // The hall of the temple, mirrored one time out of two, and the light that falls in it.
    function hall(P, city, from, time) {
      const i = dim(P, 'inner', 0), off = Math.max(0, cam - from + wide) * HALL.pace + HALL.from; A.save(); A.beginPath(); A.rect(Math.max(from, cam - 20), -20, wide + 40, HIGH$6); A.clip(); for (let j = Math.floor(off / HALL.wide); j * HALL.wide - off < wide; j++) put(A, i, cam + j * HALL.wide - off, -10, HALL.wide, HIGH$6 + 20, j % 2 === 0); A.restore();
      for (let j = 0; j < 5; j++) { const mid = ((j * 960 + 470 - (cam - from) * .4) % 4800 + 4800) % 4800 - 500; for (let k = 0; k < 12; k++) { const x = cam + mid + Math.sin(k * 43 + j) * 65; if (x < from + 40 || x > cam + wide) continue; const end = 230 + Math.sin(22 * k + j) * 99, f = (k * .392 + j * .28 + time * .16) % 1; E.globalAlpha = .3; E.drawImage(ray(), x, 0, 1.6, end); E.globalAlpha = .6 * (1 - f); E.fillStyle = '#ffebb9'; E.fillRect(x - 1, f * end, 3, 6); } } E.globalAlpha = 1;
    }
    let beam = null, spot = null; const ray = () => beam ||= (() => { const c = canvas(2, 128), k = c.getContext('2d'), l = k.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#ffde8d'); l.addColorStop(1, '#ffde8d00'); k.fillStyle = l; k.fillRect(0, 0, 2, 128); return c; })();
    const glow = () => spot ||= (() => { const c = canvas(64, 64), k = c.getContext('2d'), l = k.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, '#ffdf99'); l.addColorStop(1, '#ffc88700'); k.fillStyle = l; k.fillRect(0, 0, 64, 64); return c; })();
    // ── The street ──
    const facade = (k, P, x, y, w, h, a, b) => { if (x > b || x + w < a) return; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); for (let j = Math.floor(Math.max(x, a) / 900); j * 900 < Math.min(x + w, b); j++) put(k, P.bare.muro, j * 900, 642, 900, 450, j % 2 !== 0); const l = k.createLinearGradient(0, y, 0, Math.max(y + 65, 1090)); for (const [u, c] of [[0, '#1d162446'], [.14, '#29182513'], [1, '#19152c9e']]) l.addColorStop(u, c); k.fillStyle = l; k.fillRect(x - 1, y - 1, w + 3, h + 3); k.restore(); };
    const deck = (k, P, x, y, w) => { k.save(); k.beginPath(); k.rect(x, y, w, 25); k.clip(); for (let j = 0; j < w; j += 280) k.drawImage(P.bare.cornisa, x + j, y, 281, 18.6); k.fillStyle = '#59442a'; k.fillRect(x, y + 15, w, 3); k.fillStyle = '#d9b677'; k.fillRect(x, y + 18, w, 2); k.restore(); };
    const posts = (k, x, y, n, step) => { for (let j = 0; j < n; j++) { const u = x + j * step; for (const [c, ...r] of [['#374053', u - 2, y - 31, 4, 32], ['#857967', u, y - 30, 1, 28], ['#857967', u - 6, y - 32, 12, 4], ['#857967', u - 5, y - 6, 10, 7]]) { k.fillStyle = c; k.fillRect(...r); } if (j % 5 === 1) { k.shadowColor = '#ffd77c'; k.shadowBlur = 10; k.fillStyle = '#d9bf85'; k.fillRect(u - 4, y - 34, 8, 3); k.shadowBlur = 0; } } };
    const lit = city => city.lit ||= [...city.zones.flatMap(({ at: [, v, , q], n, high }) => [...Array.from({ length: n + 1 }, (_, j) => j % 5 === 1 && [v + j * data.AVENUE.bay, LOW$2]), [q + 172, high]].filter(Boolean)), [city.last + 253, LOW$2]];
    const trace = (k, line) => { k.beginPath(); k.moveTo(line[0][0], line[0][1] + 1); for (const [x, y] of line.slice(1)) k.lineTo(x, y + 1); }, amber = (k, line, tones) => { k.lineJoin = 'round'; trace(k, line); for (const [w, c] of tones) { k.lineWidth = w; k.strokeStyle = c; k.stroke(); } };
    // One piece of it, `SLAB.wide` long, painted once and for the detail of this screen.
    function slab(P, city, n) {
      const a = n * SLAB.wide, b = a + SLAB.wide + SLAB.more, c = canvas((b - a) * sharp, (HIGH$6 + 8 - SLAB.from) * sharp), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(sharp, sharp); k.translate(-a, -600);
      for (const { at: [u, v, w, q, r, e], n: bays, level, high } of city.zones) {
        if (e < a - 40 || u > b + 40) continue; const dh = data.AVENUE.rise[level], arch = 132, flight = data.AVENUE.stairs[level] + 5, step = flight * 724 / 1740;
        facade(k, P, v - 5, LOW$2 + arch - 8, w - v + 10, 134, a, b); deck(k, P, v - 4, LOW$2 + arch - 10, w - v + 8); facade(k, P, u, LOW$2, data.AVENUE.run, 260, a, b); facade(k, P, w, LOW$2, e - w, 270, a, b); facade(k, P, q - 1, high, data.AVENUE.plaza + 2, dh + 4, a, b);
        for (let j = 0; j < bays; j++) if (v + j * data.AVENUE.bay < b && v + (j + 1) * data.AVENUE.bay > a) k.drawImage(P.bare.vano, v + j * data.AVENUE.bay, LOW$2, data.AVENUE.bay, arch); k.drawImage(P.bare.inicio, v - 11, LOW$2, 11, arch); k.drawImage(P.bare.fin, w, LOW$2, 11, arch);
        if (dh) { put(k, P.bare.escalera, w - 2, high - 1, flight, step); put(k, P.bare.escalera, r - 3, high - 1, flight, step, true); } else { deck(k, P, w - 1, LOW$2, e - w + 2); posts(k, w + 55, LOW$2, 2, 143); posts(k, r + 84, LOW$2, 2, 150); }
        deck(k, P, u, LOW$2, w - u + 4); deck(k, P, q - 3, high, data.AVENUE.plaza + 6); posts(k, v, LOW$2, bays + 1, data.AVENUE.bay); posts(k, q + 21, high, 5, 151);
        for (const [c, ...z] of [['#223441', 182, 34, 36, 35], ['#928066', 178, 38, 44, 4], ...[180, 199, 218].map(x => ['#928066', x, 34, 3, 34])]) { k.fillStyle = c; k.fillRect(u + z[0], LOW$2 - z[1], z[2], z[3]); }
      }
      if (a < 0) { facade(k, P, a, LOW$2, b - a, 270, a, 0); deck(k, P, a, LOW$2, 2 - a); }
      // The street up to the gates, and the stairs behind them.
      if (b > city.last) { facade(k, P, city.last, LOW$2, city.end - city.last, 270, a, b); deck(k, P, city.last, LOW$2, city.end - city.last + 2); posts(k, city.last + 110, LOW$2, 3, 143); put(k, P.bare.escalera, city.end - 2, LOW$2 - 1, data.AVENUE.steps + 5, data.AVENUE.floor - LOW$2 + 3, true); }
      k.globalCompositeOperation = 'source-atop'; k.fillStyle = SLAB.shade; k.fillRect(a, 0, b - a, HIGH$6 + 9); k.globalCompositeOperation = 'source-over';
      amber(k, city.line, [[10, '#191925e0'], [6, '#ed9f36'], [3, '#fff6b8']]); for (const { at: [, , w, q, r, e], level, high } of city.zones) if (level) for (const [x, y, d] of [[w, LOW$2, 1], [q, high, -1], [r, high, 1], [e, LOW$2, -1]]) { k.fillStyle = '#192439'; k.fillRect(x + d * 11 - 6, y - 13, 12, 16); k.fillStyle = '#ffc85e'; k.fillRect(x + d * 11 - 4, y - 11, 8, 11); }
      return c;
    }
    const api = {
      // The stage is left.
      rest() { empty(slabs); empty(shaded); api.of = of = null; },
      // Behind everything. True while the avenue can be seen.
      back(g, P, time) {
        const { X0, W } = window_(), city = g.world.lane.city, z = scale(); if (of !== city || sharp !== z * Q) { empty(slabs); of = city; sharp = z * Q; } if (P !== api.of) { empty(shaded); api.of = P; } cam = (X0 - L0$4) * 2; wide = W * 2; from = cam / NEAR; span = wide / NEAR; const end = city.end * NEAR, door = end - GATE.wide + GATE.leg;
        enter(A); enter(E); if (cam < door) { A.save(); if (cam + wide > door) { A.beginPath(); A.rect(cam - 20, -20, door - cam + 20, HIGH$6); A.clip(); } vista(P, city); A.restore(); }
        if (cam + wide > door) { hall(P, city, door, time); if (cam < end + 40) A.drawImage(dim(P, 'portal', 4), end - GATE.wide + 8, 0, GATE.wide, LOW$2 + DROP + 2); } A.restore(); E.restore(); return from < city.end + data.AVENUE.steps;
      },
      // While it is on, nothing is drawn under the line of the ground: it would be seen through the arches.
      cover(g, on) { for (const k of [A, Nn, E]) { if (!on) { k.restore(); continue; } k.save(); const { X0, Y0 } = window_(), x = v => v * Q + L0$4 - X0, y = v => rules.down(v) + TOP$4 - Y0, end = from + span + 40; k.beginPath(); k.moveTo(x(from - 40), TOP$4 - Y0 - 30); k.lineTo(x(end), TOP$4 - Y0 - 30); if (end > g.world.lane.city.end + data.AVENUE.steps) k.lineTo(x(end), y(HIGH$6)); for (const [u, v] of g.world.lane.city.line.toReversed()) k.lineTo(x(u), y(v + 5)); k.closePath(); k.clip(); } },
      street(g, P, time) {
        const { X0, Y0 } = window_(), city = g.world.lane.city, stop = Math.min(from + span, city.end + data.AVENUE.steps + 8); for (const k of slabs.keys()) if ((k + 2) * SLAB.wide < from || k * SLAB.wide > from + span + 2 * SLAB.wide) { free(slabs.get(k)); slabs.delete(k); }
        const R = sharp / Q, at = v => Math.round(v * R) / R; for (let n = Math.max(-1, Math.floor(from / SLAB.wide)); n * SLAB.wide < stop; n++) { let c = slabs.get(n); if (!c) slabs.set(n, c = slab(P, city, n)); A.drawImage(c, at(n * SLAB.wide * Q + L0$4 - X0), at(rules.down(SLAB.from) + TOP$4 - Y0), c.width / R, c.height / R); }
        { const n = Math.floor((from + span) / SLAB.wide) + 1; if (n * SLAB.wide < city.end + data.AVENUE.steps && !slabs.has(n)) slabs.set(n, slab(P, city, n)); } // the next one, a little before it is needed
        for (const [k, c] of [[Nn, '#8080ff'], [E, '#000000']]) { enter(k, true); trace(k, city.line); k.lineTo(city.end + data.AVENUE.steps, data.AVENUE.floor + 1); k.lineTo(city.end, data.AVENUE.floor + 1); k.lineTo(city.end, HIGH$6); k.lineTo(-1024, HIGH$6); k.closePath(); k.fillStyle = c; k.fill(); if (k === E) { k.globalAlpha = .5 + .06 * Math.sin(time * 1.7); amber(k, city.line, [[5, '#c26a12'], [2, '#ffdf9a']]); k.globalAlpha = 1; } k.restore(); }
        for (const [x, y] of lit(city)) if (along(x - 60, 120)) lamp(L0$4 + x * Q, TOP$4 + rules.down(y - 34), 46, [1.1, .8, .38], .8);
        // The rubble in front of all, at the foot of the screen: as large as in the viewer and faster than the street, for it is nearer.
        const run = cam * (RUBBLE.pace - 1); enter(A); for (let j = Math.floor((cam + run) / RUBBLE.every) - 1; j * RUBBLE.every < cam + run + wide; j++) { const x = j * RUBBLE.every - 80 - run; if (x + 915 > city.end * NEAR + 6) break; put(A, P.bare[j % 3 ? 'base0' : 'base2'], x, 832 + DROP + (j % 3 + 3) % 3 * 17, 915, 305, j % 2 === 0); } A.restore();
      },
      // The floor at the foot of the stairs, that has no piece on it, and the lights of the inlays, that breathe.
      inlays(g, time) { const { X0, W } = window_(), w = g.world.lane; enter(E, true); for (let i = Math.max(w.city.gate, Math.floor((X0 - L0$4) / data.MODULE.step)); i <= Math.min(w.wide - 1, (X0 + W - L0$4) / data.MODULE.step); i++) for (const side of [0, 1]) { const r = 15 + 6 * Math.sin(time * 1.6 + i * 2 + side * 3), x = i * 400 + (side ? 150 : 250), y = side ? data.AVENUE.floor + 38 : 36 - rules.down(0) / Q; E.globalAlpha = .75; E.drawImage(glow(), x - r, y - r, r * 2, r * 2); } E.globalAlpha = 1; E.restore(); },
    };
    return api;
  }

  // What stands on the ground and moves in the last four side stages of the author, with his pieces and as his viewers put them together (rules/lane-mounts.js, data/mounts.js):
  // first its foot, then what comes out of it, cut at its lip, and the front of the foot over that. Everything in the pixels of those viewers, measured from the foot: up is away from the ground.
  const K$4 = data.STRIP.k, TAU$6 = Math.PI * 2, { sin: sin$b, cos: cos$9, min: min$b, max: max$a, abs: abs$7 } = Math, mod$8 = (v, n) => (v % n + n) % n;
  // The pin of each piece, in parts of its size (his «pivotes»). A piece is placed by its height.
  const PIN$1 = { soporte: [.5, .345], vastago: [.5, .5], piston: [.5, .5], pinza: [.5, .86], eslabon: [.5, .5], emisor: [.5, .5], bloque: [.5, .5], sifon: [.5, .405], morena: [.5, .855], vertebra: [.5, .5], espina: [.488, .93], zocalo: [.5, .5], dedo: [.623, .902], prensa: [.5, .5], cartucho: [.5, .5], mandibula: [.345, .939], nudo: [.5, .5], roseta: [.5, .79], cepa: [.5, .38], corte: [.5, .37], rama0: [.5, .95], rama1: [.452, .975], rama2: [.414, .976], zarza0: [.5, .5], zarza1: [.5, .5], garfio: [.5, .5] };
  const ROTOR = { '07': [.497, .488], '10': [.5, .5], '11': [.496, .49], '12': [.5, .5] };
  // The light of each place: of its feet, of what is about to happen and of what burns.
  const TONE = { '07': ['#ffae46', '#ff5532', [1.6, 1.1, .4]], '10': ['#ff27a0', '#ffe9fa', [1.8, .4, 1.2]], '11': ['#ff9c31', '#ff5050', [1.8, .9, .35]], '12': ['#ff7b12', '#ff6622', [1.9, .8, .25]] };
  function createRigs({ A, Nn, E, lamp, puff, shine, origin, on }) {
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let P = null, art = '', time = 0, moving = false;
    const each = f => { for (const [k, l] of LAYERS) f(k, l); };
    // A picture with its pin at a point. `z`: its height.
    const part = (n, u, v, z, a = 0, face = 1) => { const [px, py] = n === 'rotor' ? ROTOR[art] : PIN$1[n], i = P[n].a, w = z * i.width / i.height; each((k, l) => { k.save(); k.translate(u, v); if (a) k.rotate(a); if (face < 0) k.scale(-1, 1); k.drawImage(P[n][l], -w * px, -z * py, w, z); k.restore(); }); };
    const clip = (path, f) => { each(k => { k.save(); k.beginPath(); path(k); k.clip(); }); f(); each(k => k.restore()); };
    // Everything that belongs to a foot, with its own axes; and only the foot follows the ground (`lean`).
    const at = (x, y, side, f, tilt = 0) => { const [u, v] = origin(x, y); each(k => { k.save(); k.translate(u, v); k.scale(1, side); if (tilt) k.rotate(tilt); }); f(); each(k => k.restore()); };
    const lean = (a, f) => { each(k => { k.save(); k.rotate(a); }); f(); each(k => k.restore()); };
    const sparks = (o, u, v, n, c, speed = 130) => { if (!moving) return; const [x, y] = rules.worldOf(o, u, v); for (let i = 0; i < n; i++) puff({ look: 'spark', x: x + (Math.random() - .5) * 20, y: y + (Math.random() - .5) * 14, vx: (Math.random() - .5) * speed, vy: -o.side * Math.random() * speed, life: .3 + Math.random() * .3, c: i % 3 ? c : '#fff1c4' }); };
    const lamps = (o, u, v, r, k, tone = TONE[art][2]) => { const [x, y] = rules.worldOf(o, u, v); lamp(x, y, r, tone, k); };
    // The two feet that have a mouth: that of the wreck, with a dark hollow, and that of the reef. `front`: only the lip that goes over what comes out.
    const base = (h, glow) => { each((k, l) => { if (l === 'n') return; k.fillStyle = l === 'a' ? '#160f17' : '#000'; k.beginPath(); k.arc(0, -0.273 * h, .232 * h, 0, 7); k.fill(); }); part('soporte', 0, -0.273 * h, h); shine(0, -0.26 * h, .57 * h, glow, '#ff7b12'); };
    const vent = h => part('sifon', 0, -0.22 * h, h), lip = (h, glow) => { const y = -0.22 * h; clip(k => { k.moveTo(-2 * h, y - .27 * h); k.lineTo(-0.64 * h, y - .11 * h); k.quadraticCurveTo(0, y + .455 * h, .64 * h, y - .11 * h); k.lineTo(2 * h, y - .27 * h); k.lineTo(2 * h, h); k.lineTo(-2 * h, h); k.closePath(); }, () => vent(h)); for (const j of [-1, 1]) shine(j * h * .705, y + h * .24, h * .4, glow, '#ff9c31'); };
    const above = (v, f) => clip(k => k.rect(-700, -1300, 1400, 1300 - v), f);
    // A rod from the ground to `far`: the same length again and again. `z`: height of each piece, `step`: from one to the next.
    const rod = (far, d, z, step, wide, u = 0) => { if (far <= 1) return; clip(k => k.rect(u - wide, -far, wide * 2, far + 1), () => { for (let v = 0; v < far; v += step * d) part('vastago', u, -far + v + z * d * .46, z * d); }); };
    const struck = (f, u, v, r) => { if (f?.flash > 0) shine(u, -v, r * 1.5, .75, '#fff4dc'); };
    // ── One of each ──
    const SHOW = {
      arm(o, p, f) { const h = 91 * o.d; lean(o.tilt, () => base(h, p.warn ? .35 + .6 * abs$7(sin$b(p.warn * 9)) : .3 + p.out * .4)); if (p.out < .01) return; above(17 * o.d, () => { for (const [u, v, w, a] of p.links) part('eslabon', u, -v, w, a); const [u, v, a, z] = p.nose; part('pinza', u, -v, z, a); shine(u + sin$b(a) * z * .294, -v - z * .294, z * .29, .55 * p.out, '#ff6622'); struck(f, p.head?.[0], p.head?.[1], z * .4); }); },
      moray(o, p, f) { const h = 84 * o.d; lean(o.tilt, () => vent(h)); if (p.out > .01) above(.1 * h, () => { for (const [u, v, w, a, j] of p.links) part('vertebra', u, -v, w + 7 * o.d * cos$9(j * .46), a); const [u, v, a, z] = p.nose; part('morena', u, -v, z, a); shine(u + sin$b(a) * z * .52, -v - z * .52, z * .29, .4 * p.out, '#ff5050'); struck(f, p.head?.[0], p.head?.[1], z * .4); }); lean(o.tilt, () => lip(h, p.warn ? .25 + .7 * abs$7(sin$b(p.warn * 9)) : .15 + p.out * .4)); },
      star(o, p, f) { const h = 84 * o.d; lean(o.tilt, () => vent(h)); above(.1 * h, () => { for (let v = 0; v <= p.far - 18 * o.d; v += 21 * o.d) part('vertebra', 0, -v - 18 * o.d, 52 * o.d); shine(0, -p.far, p.disk * .64, .22, '#ff7925'); part('rotor', 0, -p.far, p.disk, p.turn); shine(0, -p.far, p.disk * .23, .45, '#ffbd55'); struck(f, 0, p.far, p.disk * .4); }); lean(o.tilt, () => lip(h, .3)); },
      orbit(o, p, f) { const [u, v] = p.head; part('rotor', u, -v, o.r * 2, p.turn); shine(u, -v, o.r * .35, .6, '#ff8920'); shine(u, -v, o.r * 1.1, .12, '#ff7b12'); struck(f, u, v, o.r); if (Math.random() < .1) sparks(o, u, v, 1, '#ffa23b'); },
      ram(o, p, f) { const d = o.d, h = 104 * d; above(0, () => { for (const j of [-33, 33]) rod(p.far - h * .5, d * .88, 258, 227, 24 * d, j * d); }); lean(o.tilt, () => base(92 * d, p.warn ? .4 + .6 * abs$7(sin$b(p.warn * 9)) : .3)); part('piston', 0, -p.far + .35 * h, h); shine(0, -p.far + .38 * h, 53 * d, p.warn ? .3 + .7 * p.warn : .35 + .4 * p.out, '#ff8920'); struck(f, 0, p.far - h * .4, h * .5); if (p.warn && Math.random() < .5) sparks(o, 0, 90 * d, 1, '#ffa23b'); },
      cell(o, p, f) { const d = o.d, h = 161 * d; rod(p.far - h * .55, d, 204, 183, 52 * d); part('cartucho', 0, -p.far + h * .5, h); lean(o.tilt, () => part('zocalo', 0, -9 * d, 83 * d)); alarm(d, 12 * d, p); shine(0, -p.far + h * .33, h * .47, .14 + .3 * p.extend, '#26c8fa'); struck(f, 0, p.far - h * .45, h * .5); },
      rod(o, p, f) { const d = o.d; rod(p.far, d, 204, 183, 52 * d); lean(o.tilt, () => part('zocalo', 0, -14 * d, 80 * d)); part('rotor', 0, -p.far, 194 * d, o.side > 0 ? -p.turn : p.turn); shine(0, -p.far, 99 * d, .3 * p.charge, '#ff137d'); shine(0, -p.far, 27 * d, .2 + .74 * p.power, '#ff66cd'); alarm(d, 14 * d, p); struck(f, 0, p.far, 97 * d); },
      grip(o, p, f) { const d = o.d, h = 151 * d; rod(p.far, d, 204, 183, 52 * d); lean(o.tilt, () => part('zocalo', 0, -10 * d, 81 * d)); alarm(d, 15 * d, p); part('zocalo', 0, -p.far, 62 * d, Math.PI); for (const i of [-1, 1]) { part('dedo', i * 48 * d, -p.far, h, -i * p.bend, -i); shine(i * 48 * d, -p.far, 20 * d, .36 + p.charge * .45, '#ff46b0'); } struck(f, 0, p.far + h * .4, h * .5); },
      snap(o, p, f) { plant(o, p, (d, hot) => { shine(0, -d * .28, d * .55, hot * .5, '#ff5532'); for (const q of [-1, 1]) part('mandibula', q * d * .105, .008 * d, d, q * p.open, q); part('nudo', 0, .014 * d, .41 * d); shine(0, -d * .11, .31 * d, hot * .7, '#ffae46'); }); struck(f, p.head[0], p.head[1], o.d * .4); },
      thorn(o, p, f) { plant(o, p, (d, hot) => { part('rotor', 0, 0, d * 1.47, p.turn); shine(0, 0, .47 * d, .15 + hot * .7, '#f8ff66'); }); struck(f, p.head[0], p.head[1], o.d * .6); },
    };
    const alarm = (d, v, p) => { const f = (.72 + .28 * cos$9(21.3 * p.t)) * p.charge; shine(0, -v, 44 * d, .91 * f, '#ff278d'); shine(0, -v, 13 * d, f, '#ffe9fa'); };
    function plant(o, p, head) { const d = o.d; for (const [u, v, w, a] of p.links) part('nudo', u, -v, w, a); lean(o.tilt, () => part('roseta', 0, 2, d * .84)); const [u, v, a] = p.nose; each(k => { k.save(); k.translate(u, -v); k.rotate(a); }); head(d, p.hot); each(k => k.restore()); }
    const LIGHT = { arm: 90, moray: 90, star: 80, orbit: 70, ram: 90, cell: 80, rod: 80, grip: 90, snap: 90, thorn: 90 };
    // Two that press: the double saw of the wreck, on its rods, and the plates of the archive.
    function press(g, o) {
      const [a, b] = rules.pressEdges(g, o), d = o.mount.d, q = o.clap && rules.clockOf(g.lane.t + o.phase); for (const [i, side] of [-1, 1].entries()) {
        const { y, tilt } = o.mount.feet[i], far = abs$7((i ? b : a) - y) / K$4, me = { x: o.x, y, side };
        at(o.x, y, side, () => { if (o.clap) { for (const j of [-1, 1]) rod(far - 52 * d, d, 204, 183, 52 * d, j * 44 * d); part('zocalo', 0, -20 * d, 98 * d); part('prensa', 0, -far + 44 * d, 88 * d); for (const j of [-1, 1]) shine(j * 46 * d, -far + 41 * d, 47 * d, .15 + .56 * q.charge, '#ff1387'); return; } const r = min$b(84 * d, far * .41); above(0, () => rod(far - r, 1.22 * d, 258, 227, 40 * d)); part('rotor', 0, -far + r, r * 2, (i ? -1 : 1) * TAU$6 * 2 * g.lane.t / 5.027); shine(0, -far + r, r * .5, .5, '#ff8920'); });
        if (!o.clap) at(o.x, y, side, () => base(min$b(96 * d, far * .53), .35), tilt); lamps(me, 0, far, 70, .7);
      }
    }
    // The beam: a thread that says where it will be, and then all of it. Its two ends stand on the walls.
    function beam(g, o) {
      const [s, u] = rules.trapState(g, o), d = o.mount.d, cold = art === '10', [a, b] = o.mount.feet, long = (b.y - a.y) / K$4, hot = s === 2 ? min$b(1, u * 8, (1 - u) * 6) : 0, warn = s === 1 ? u : 0, r = o.mount.lens, y1 = cold ? r * .63 : 32 * d;
      at(o.x, a.y, 1, () => {
        if (warn) for (const [k, z] of [[A, .5], [E, 1]]) { k.save(); k.globalAlpha = z * (.35 + .6 * warn) * (.77 + .22 * sin$b(16 * time)); k.strokeStyle = cold ? '#ffa8ec' : '#ff502f'; k.lineWidth = 2.4 * d; k.setLineDash([10, 14]); k.lineDashOffset = -time * 143; for (const j of cold ? [0] : [0, -1, 1]) { k.beginPath(); k.moveTo(j * 45 * d * (1 - warn), y1); k.lineTo(j * 45 * d * (1 - warn), long - y1); k.stroke(); } k.restore(); }
        if (hot) for (const [k, z] of [[A, .85], [E, 1]]) { const w = (cold ? 60 : 47) * d * (.9 + .1 * sin$b(time * 40)), t = k.createLinearGradient(-w, 0, w, 0); for (const [q, c] of cold ? [[0, '#ffb2ea'], [.057, '#ff35beec'], [.102, '#fb1098ca'], [.184, '#f408817a'], [.36, '#ed098636'], [1, '#da008900']] : [[0, '#ffd9a0'], [.06, '#ff9a3cee'], [.14, '#ff5a1ccc'], [.3, '#f4300c80'], [.55, '#d81e0a30'], [1, '#c0100000']]) { t.addColorStop(.5 - q / 2, c); if (q) t.addColorStop(.5 + q / 2, c); } k.save(); k.globalAlpha = hot * z; if (k === E) k.globalCompositeOperation = 'lighter'; k.fillStyle = t; k.fillRect(-w, y1, w * 2, long - y1 * 2); k.fillStyle = '#fff6ee'; k.fillRect(-2.6 * d * hot, y1, 5.2 * d * hot, long - y1 * 2); k.globalAlpha = hot * z * .8; k.fillStyle = cold ? '#ffdbff' : '#ffe0b0'; for (let j = 0; j < 20; j++) { const v = mod$8(j * .3146 + 1.6 * time, 1); k.fillRect((12 + 13 * cos$9(j * 2.7)) * sin$b(time * 7 + j * 1.1) * d, y1 + (long - y1 * 2) * v, 1.9 * d, 10); } k.restore(); }
      });
      for (const [f, side] of [[a, -1], [b, 1]]) { at(o.x, f.y, side, () => { if (cold) { part('emisor', 0, -r * .32, r * 1.2); shine(0, -r * .65, 82 * d, .41 * warn + .57 * hot, '#ff178b'); shine(0, -r * .65, 33 * d, hot, '#ffe6ff'); } else { part('emisor', 0, -15 * d, 76 * d); shine(0, -33 * d, 89 * d, .15 + .5 * warn + .6 * hot, '#ff5a1c'); shine(0, -37 * d, 30 * d, warn * .6 + hot, '#ffd9a0'); } }, f.tilt); if (hot > .5 && Math.random() < .6) sparks({ x: o.x, y: f.y, side }, 0, y1, 2, cold ? '#ff9cdc' : '#ffa23b', 190); }
      if (warn || hot) for (let v = 40; v < long; v += 150) lamp(o.x, a.y + v * K$4, 110, TONE[art][2], warn * .25 + hot);
    }
    // A blade or a spine of a comb, that comes out of its own foot.
    function blade(g, o) {
      const u = rules.biting(g, o), { y, tilt, d } = o.foot, high = o.high / K$4, v = (abs$7(o.y - y)) / K$4 + high * u, S_ = data.SHAPES[o.art], z = high * 1.04, reef = art === '11', h = (reef ? 50 : 57) * d; at(o.x, y, o.side, () => reef ? vent(h) : base(h, .14 + .46 * u), tilt);
      at(o.x, y, o.side, () => above(reef ? .1 * h : 11 * d, () => { const w = z * S_.w / S_.h; each((k, l) => { k.save(); k.scale(o.lean, 1); k.drawImage(P[o.piece][l], -w / 2, -v, w, z); k.restore(); }); if (reef) shine(0, -v + z * .1, 22 * d, .3 * u, '#ff9b43'); })); if (reef) at(o.x, y, o.side, () => lip(h, .14 + .46 * u), tilt); if (u > .5) lamps({ x: o.x, y, side: o.side }, 0, v, 50, u * .5);
    }
    // ── The walls ──
    function blocks(g) {
      const now = g.lane.t; for (const o of g.world.blocks) { if (o.look !== 'block' || !on(o.x, o.y, 60)) continue; const age = o.gone == null ? 0 : now - o.gone; if (age > .1) continue; const [u, v] = origin(o.x, o.y), z = o.size / K$4, reef = art === '11', hurt = 1 - o.hp / o.most, shake = o.hit && now - o.hit < .12 ? 3 : 0;
        each(k => { k.save(); k.translate(u + (Math.random() - .5) * shake, v); }); part('bloque', reef ? sin$b(o.seed) * 7 : 0, reef ? cos$9(o.seed * 3) * 6 : 0, z * (reef ? 1.3 + .05 * cos$9(o.seed) : 1.13), reef ? sin$b(o.seed * 14.15) * .64 : 0, reef && o.k % 2 ? -1 : 1); shine(0, 0, z * .42, .3 + .16 * sin$b(time * 2.4 + o.y * .02) + hurt * .5, '#ff832d'); each(k => k.restore()); if ((o.k + o.col) % 3 === 0) lamp(o.x, o.y, 70, TONE[art][2], .5);
      }
    }
    function branch(b, v) { const [u, y] = origin(b.x, b.y); each(k => { k.save(); k.translate(u, y); k.rotate(b.a); }); clip(k => k.rect(-b.long, -b.long * 1.1 * v, b.long * 2, b.long * 1.1 * v + b.long * .1), () => part(b.pic, 0, 0, b.long * (b.pic === 'rama0' ? 1.1 : 1.02), 0, b.flip)); if (v < 1) shine(0, -b.long * v * .9, min$b(25, b.long * .26), .65 * sin$b(v * Math.PI), '#f3d961'); each(k => k.restore()); }
    function vine(g, o) {
      const age = rules.grown(g, o), d = o.d, up = b => age - b.k, live = o.blocks.filter(b => !b.gone && up(b) > 0), last = live.at(-1); if (o.from == null) { at(o.x, o.y, 1, () => part('cepa', 0, -0.215 * d, d * .78)); return; }
      // Dark threads that hold what is left over a cut.
      if (last && o.blocks.some(b => b.gone && b.k < last.k)) for (const [k, l] of LAYERS) { if (l !== 'a') continue; k.save(); for (let j = 0; j < 2; j++) { k.beginPath(); k.moveTo(...origin(o.x, o.base)); for (const b of o.blocks) { if (b.k >= last.k) break; const q = (j ? 1 : -1) * cos$9(b.k * 2.7 + j * .4) * d * .38, [u, v] = origin(b.x, b.y); k.quadraticCurveTo(u + q, v, ...origin(...b.end)); } k.strokeStyle = '#041a24c1'; k.lineWidth = d * (j ? .028 : .049); k.stroke(); k.strokeStyle = '#46979073'; k.lineWidth = d * .012; k.stroke(); } k.restore(); }
      for (const b of live) for (const q of b.branches) { const v = min$b(1, (age - q.t0) / (q.t1 - q.t0)); if (!q.cut && v > 0) branch(q, v); } at(o.x, o.y, 1, () => part('cepa', 0, -0.215 * d, d * .78));
      for (const b of live) {
        const v = min$b(1, up(b)), long = Math.hypot(b.end[0] - b.from[0], b.end[1] - b.from[1]) / K$4, [u, y] = origin(...b.from), shake = b.hit && g.lane.t - b.hit < .12 ? 4 : 0; each(k => { k.save(); k.translate(u + (Math.random() - .5) * shake, y); k.rotate(b.a); }); const draw = () => part(b.pic, 0, -long * .5, b.high, 0, b.flip); if (v < 1) clip(k => k.rect(-b.high, -long * v, b.high * 2, long * v + d * .25), draw); else draw();
        if (b.k && o.blocks[b.k - 1].gone) part('corte', 0, -0.045 * long, .42 * b.high, Math.PI); if (o.blocks[b.k + 1]?.gone && v === 1) part('corte', 0, -0.95 * long, .42 * b.high); if (v < 1) { const z = sin$b(v * Math.PI); part('nudo', 0, -long * v - .03 * d, d * (.15 + .18 * z), .36 * sin$b(5 * v)); shine(0, -long * v, .44 * d, .55 * z, '#d7ff70'); } each(k => k.restore());
        if (v > .55) { const [u, y] = origin(...b.sap), z = .43 + .19 * sin$b(time * 3.8 - .9 * b.k) + (1 - b.hp / b.most) * .5; shine(u, y, d * .26, z, '#ffb229'); shine(u, y, d * .095, z, '#fffada'); lamp(...b.sap, 80, [1.5, 1.2, .4], z); }
      }
    }
    // The pieces of a block that falls, and the branches that it loses.
    const RUBBLE = { '10': ['#7fd8f0', '#3a4660', '#ff46b0', '#8a93b8'], '07': ['#ffcf5a', '#6fae2f', '#c9296a', '#3d7a3a'], '11': ['#ff8a5c', '#7fe3ff', '#c4563a', '#ffdb93'], '12': ['#8d2f24', '#6d6a68', '#ff9a4a', '#3b3a3d'] };
    return {
      show(g, pics, place, now, live) {
        P = pics; art = place; time = now; moving = live; const w = g.world, feet = new Map(); for (const f of g.foes) if (f.mount && !f.gone) feet.set(f.mount, f); blocks(g);
        for (const o of w.vines) if (abs$7(o.x - g.lane.x) < g.view.w + 230) vine(g, o); for (const o of w.traps) if (o.mount && abs$7(o.x - g.lane.x) < g.view.w + 70) beam(g, o); for (const o of w.presses) if (o.mount && abs$7(o.x - g.lane.x) < g.view.w + 90) press(g, o); for (const o of w.jaws) if (o.foot && abs$7(o.x - g.lane.x) < g.view.w + 70) blade(g, o);
        for (const o of w.mounts) { if (abs$7(o.x - g.lane.x) > g.view.w + 130) continue; const f = feet.get(o), p = f?.pose; if (!p) { if (o.kind !== 'orbit') at(o.x, o.y, o.side, () => lean(o.tilt, () => o.kind === 'arm' || o.kind === 'ram' ? base(91 * o.d, .1) : o.kind === 'moray' || o.kind === 'star' ? (vent(84 * o.d), lip(84 * o.d, .08)) : o.kind === 'snap' || o.kind === 'thorn' ? part('roseta', 0, 2, o.d * .84) : part('zocalo', 0, -10 * o.d, 81 * o.d))); continue; }
          at(o.x, o.y, o.side, () => SHOW[o.kind](o, p, f)); if (p.head) lamps(o, p.head[0], p.head[1], LIGHT[o.kind], .35 + (p.warn || p.out || 0) * .5); if (f.hp < f.maxHp) { const [u, v] = origin(f.x, f.y), n = 82, y = v - o.side * (p.head?.[2] || 40) - 26 * o.side; for (const [k, l] of LAYERS) { if (l === 'n') continue; k.fillStyle = l === 'a' ? '#0a0c14' : '#000'; k.fillRect(u - n / 2, y - 4, n, 8); k.fillStyle = l === 'a' ? '#ffad65' : '#a05a20'; k.fillRect(u - n / 2 + 2, y - 2, (n - 4) * max$a(0, f.hp / f.maxHp), 4); } }
        }
      },
      undone(e) { const tones = RUBBLE[art] || RUBBLE['12']; for (const [x, y] of e.at) for (let i = 0; i < 4; i++) puff({ look: i ? 'chip' : 'smoke', x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 14, vx: (Math.random() - .5) * 120, vy: (Math.random() - .6) * 110, ...i ? { g: 240, life: .7 + Math.random() * .4, r: 1.2 + Math.random() * 2.6, c: tones[i] } : { r: 7, life: .5 } }); return 3; },
      fall(e) { const tones = RUBBLE[art] || RUBBLE['12'], n = e.size > 50 ? 22 : 15; for (let i = 0; i < n; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * e.size, y: e.y + (Math.random() - .5) * e.size, vx: (Math.random() - .5) * 190, vy: (Math.random() - .65) * 160, g: 240, life: .8 + Math.random() * .4, r: 1.3 + Math.random() * 2.8, c: tones[i % 4] }); for (let i = 0; i < 8; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 26, y: e.y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 230, vy: (Math.random() - .5) * 230, life: .3 + Math.random() * .3, c: '#ffcf7a' }); if (e.look === 'block') for (let i = 0; i < 2; i++) puff({ look: 'smoke', x: e.x + (i - .5) * 20, y: e.y, r: 10 + Math.random() * 6, vx: -20, life: .55 }); return 2; },
    };
  }

  // The air of the last four side stages of the author, as in his viewers: what there is between the backdrop and the walls, and the lights, the steam and the bubbles of their pieces. Nothing of it touches anything.
  const K$3 = data.STRIP.k, HIGH$5 = data.STRIP.high, { sin: sin$a, cos: cos$8, min: min$a, PI: PI$4 } = Math, mod$7 = (v, n) => (v % n + n) % n;
  // The far woods of the garden and the tanks behind the archive: where each one is in its own layer, how large it is and which way it looks; and then all of them again. `pace`: how fast each layer goes, over the walls.
  const WOODS = { pace: .41, every: 7700, list: [[420, 1860, 15, 0], [1990, 2600, 65, 1], [4180, 1710, 37, 0], [5500, 1960, 50, 1]] };
  const TANKS = { pace: .8, step: 819, base: 1084, every: 12, list: [['reliquia', -0.5, 1, .8], ['arca', -0.05, 0, 1], ['bateria', 2.02, 0, 1], ['reliquia', 4.08, 1, 1], ['arca', 5.9, 1, .91], ['reliquia', 9.25, 0, .8], ['arca', 8.8, 1, 1], ['bateria', 11.05, 1, .91]], tall: { arca: 931, reliquia: 939, bateria: 736 } };
  // Where each piece shines: across, down, how large; in parts of its picture. `tone`: the wide light, and the small one in its middle.
  const POINTS = {
    '07': { tone: ['#59e8ed', '#ffbf68'], warm: ['reloj', 'orquidea', 'estacion'], at: { biodomo: [[.194, .367, .14], [.33, .252, .073]], galeria: [[.666, .54, .11]], reloj: [[.344, .072, .077]], orquidea: [[.66, .594, .095]], estacion: [[.401, .37, .04], [.461, .28, .044], [.574, .334, .04]], cisterna: [[.34, .59, .125]], estanque: [[.531, .749, .08]], torre: [[.675, .098, .101], [.78, .725, .052]] } },
    '10': { tone: ['#36e8fa', '#ff388c'], warm: ['esclusa'], at: { lector: [[.5, .733, .144]], camara: [[.585, .525, .173]], camaraa: [[.585, .525, .173]], camarab: [[.585, .525, .173]], fractura: [[.508, .51, .099]], pasarela: [[.52, .24, .14]], santuario: [[.5, .6, .1]], cristales: [[.47, .52, .11]], esclusa: [[.497, .726, .061]], rele: [[.58, .65, .13]] } },
    '12': { flame: true, at: { tobera: [[.398, .726, .92], [.475, .212, .32], [.648, .206, .37]], quilla: [[.664, .505, .31]], rotura: [[.222, .262, .26]], turbina: [[.26, .876, .37], [.583, .51, .38]], hangar: [[.333, .334, .36], [.138, .336, .24]], puente: [[.231, .617, .37], [.437, .704, .36], [.577, .892, .32]], intercambiador: [[.168, .113, .34], [.51, .152, .28]], cuadernas: [[.246, .882, .25]], anillo: [[.157, .341, .29], [.53, .49, .27], [.895, .215, .28]], reactor: [[.35, .763, .53], [.509, .763, .63], [.674, .763, .52]], pasarela: [[.147, .522, .33], [.418, .237, .27], [.382, .636, .26], [.797, .104, .31]], esclusa: [[.306, .244, .35], [.39, .652, .36], [.627, .823, .38]] } },
  };
  const STEAM = { columnas: [[.249, .54, .48, .08], [.495, .07, .81, .08], [.744, .28, .66, .08]], manifold: [[.572, .572, .58, 2.45]] }, BUBBLES = { chimeneas: [[.713, .077, 1], [.097, .585, .72], [.221, .688, .51]] }, WELDS = ['tobera', 'rotura', 'intercambiador', 'reactor', 'pasarela', 'esclusa'];
  function createAir({ A, E, shine, puff, spot }) {
    const made = {}; let from = null;
    // A picture with a flat tint over it, painted once.
    const tinted = (P, n, w, h, tone) => made[n] ||= (() => { const c = canvas(w, h), k = c.getContext('2d'); k.drawImage(P.bare[n] || P[n].a, 0, 0, w, h); k.globalCompositeOperation = 'source-atop'; k.fillStyle = tone; k.fillRect(0, 0, w, h); return c; })();
    const cloud = () => made.cloud ||= (() => { const c = canvas(180, 180), k = c.getContext('2d'); for (let j = 0; j < 35; j++) { const a = j * 2.39, d = 33 * sin$a(j * 1.77), x = 90 + d * cos$8(a), y = 90 + d * sin$a(a), r = 25 + 18 * cos$8(j * .81), t = k.createRadialGradient(x, y, 0, x, y, r); t.addColorStop(0, '#a4e7ff39'); t.addColorStop(.6, '#73bcf117'); t.addColorStop(1, '#93d1ff00'); k.fillStyle = t; k.fillRect(x - r, y - r, r * 2, r * 2); } return c; })();
    const place = (k, x, y, a, z, f) => { k.save(); k.translate(x, y); if (a) k.rotate(a); if (z < 0) k.scale(-1, 1); f(); k.restore(); };
    function steam(x, y, sc, angle, off, time) { const c = cloud(); place(A, x, y, angle, 1, () => { A.scale(sc, sc); A.globalCompositeOperation = 'screen'; for (let i = 0; i < 12; i++) { const f = mod$7(time * .39 + off + i / 12, 1), amp = cos$8(5 * f + i * 6.92), z = 54 + f * 160 + amp * 25; A.save(); A.translate(32 * f * sin$a(6 * f + 2.6 * time + off) + amp * f * 21, -f * 203); A.rotate(amp + f * 2.61); A.globalAlpha = sin$a(f * PI$4) ** .8 * (.148 + .053 * sin$a(i + off)); A.drawImage(c, -z / 2, -z / 2, z, z); A.restore(); } }); }
    function bubbles(x, y, sc, time) { A.save(); for (let n = 0; n < 15; n++) { const p = mod$7(time * (.19 + n % 7 * .026) + n * .637, 1), u = x + sc * (18 * sin$a(n * 37) + 13 * cos$8(n + 8 * p) - 86 * p * p), v = y - p * 321 * sc, r = (1.5 + 3 * (.5 + .5 * sin$a(1.87 * n))) * sc; A.globalAlpha = (1 - p) * .51; A.strokeStyle = '#7edff5'; A.lineWidth = .85; A.beginPath(); A.arc(u, v, r, 0, 7); A.stroke(); A.strokeStyle = '#edffff'; A.lineWidth = 1.5; A.beginPath(); A.arc(u, v, r, 3.8, 5.1); A.stroke(); } A.restore(); }
    return {
      rest() { free(made); for (const n of Object.keys(made)) delete made[n]; from = null; },
      // Behind the walls. `cam`, `wide`: what is seen, in pixels of the viewer.
      back(g, P, art, cam, wide, time) {
        if (from !== P) { from = P; for (const n of Object.keys(made)) if (n !== 'cloud') delete made[n]; } const w = g.world, L = w.lane; A.save();
        if (art === '07') {
          const far = cam * WOODS.pace, i = P.bare.arboleda; A.globalAlpha = .57; for (let n = Math.floor((far - 2700) / WOODS.every); n * WOODS.every < far + wide; n++) for (const [x, z, low, rev] of WOODS.list) { const at = x + n * WOODS.every - far, h = z * i.height / i.width; if (at < wide && at + z > 0) place(A, cam + at + (rev ? z : 0), HIGH$5 - h + low, 0, rev ? -1 : 1, () => A.drawImage(i, 0, 0, z, h)); }
          const v = P.bare.glicinia; A.globalAlpha = .45; for (let n = Math.floor(cam / 341) - 1; n * 341 < cam + wide + 80; n++) { const x = n * 341 + 120 * sin$a(n * 17.3), z = 60 + 16 * cos$8(n * 5.1), up = rules.edge(w, L.x0 + x * K$3, -1), y = (up - L.top) / K$3; if (y > 265 || y < 60) continue; place(A, x, y - 16, .056 * sin$a(1.6 * time + x) + .067 * sin$a(.82 * time + x * .03), n % 2 ? -1 : 1, () => A.drawImage(v, -z, 0, z * 2, z * 4)); }
          A.globalAlpha = .8; const leaf = P.bare.hoja; for (let n = 0; n < 12; n++) { const z = 22 + n * 7 % 13, x = mod$7(n * 517 - cam * (.7 + n % 4 * .12) - time * (34 + n * 5 % 23), wide + 120) - 60, y = mod$7(n * 233 + time * (16 + n * 3 % 11) + 24 * sin$a(time * .9 + n), HIGH$5); place(A, cam + x, y, sin$a(time * 1.3 + n * 2) * .9 + n, 1, () => A.drawImage(leaf, -z / 2, -z / 4, z, z / 2)); }
        }
        if (art === '10') {
          const far = cam * TANKS.pace, span = TANKS.step * TANKS.every; for (let n = Math.floor((far - 1200) / span); n * span < far + wide + 900; n++) for (const [id, at, rev, size] of TANKS.list) { const i = P.bare[id], h = TANKS.tall[id] * size, z = h * i.width / i.height, x = (at + .5) * TANKS.step + n * span - far; if (x - z / 2 > wide || x + z / 2 < 0) continue; A.globalAlpha = .9; place(A, cam + x, TANKS.base - h, 0, rev ? -1 : 1, () => A.drawImage(i, -z / 2, 0, z, h)); const f = .09 + .025 * cos$8(time * 1.14 + at * 1.3); for (const v of id === 'bateria' ? [-0.3, 0, .3] : [0]) shine(cam + x + v * z, TANKS.base - h + h * (v ? .4 : .33), min$a(z * .38, h * .285), f, '#379bcd'); }
        }
        if (art === '11') { const c = tinted(P, 'algas', 380, 570, '#00203da7'), far = Math.floor(cam * .67); A.globalAlpha = .52; for (let j = Math.floor(far / 426) - 1; j <= (far + wide + 350) / 426; j++) { const floor = mod$7(j, 4) !== 2, h = 323 + 150 * sin$a(j * 71 + 3) + 72 * cos$8(j * 11 + 8); A.save(); A.translate(cam + j * 426 - far + 99 * sin$a(j * 51 + 4), floor ? HIGH$5 - 59 : 41); A.scale(-1, floor ? 1 : -1); A.rotate(.15 * sin$a(j * 51 + time * 1.17) - .03); A.drawImage(c, -h * .26, -h * .955, h * 2 / 3, h); A.restore(); } }
        if (art === '12') { const all = ['esquirla', 'fragmento'].map(n => tinted(P, n, 470, 235, '#061d2be2')), far = Math.floor(cam * .42), span = 523 * 20; A.globalAlpha = .48; for (let j = 0; j < 20; j++) { const x = mod$7(j * 523 - far + 152 * sin$a(j * 51 + 4) + 38 * cos$8(.09 * time + j) + 300, span) - 300, z = 139 + 115 * sin$a(j * 71 + 3) + 37 * cos$8(j * 11 + 8); if (x > wide + 230) continue; place(A, cam + x, j % 2 ? HIGH$5 * .703 : 276 + 89 * sin$a(j * 12.23), -0.64 + .15 * sin$a(j * 51 + time * .17) - j * 2, 1, () => A.drawImage(all[j % 2], -z / 2, -z / 4, z, z / 2)); } }
        A.restore();
      },
      // Over them: the lights of the pieces, and what comes out of some.
      front(parts, art, seen, time, moving, lamp) {
        const Q = POINTS[art]; for (const side of [0, 1]) for (const p of parts[side]) {
          if (!seen(p, 60) || p.back) continue; const flick = .68 + .21 * sin$a(3 * time + p.u) + .11 * sin$a(12 * time + p.u); for (const [u, v, r] of Q?.at[p.n] || []) { const [x, y] = spot(p, u, v, side); if (Q.flame) { shine(x, y, 177 * r, .5 * flick, '#ff4910'); shine(x, y, 66 * r, .5 * flick, '#ffae46'); lamp(x, y, 90 * r + 30, [1.8, .7, .25], .5 * flick); } else { const warm = Q.warm.includes(p.n); shine(x, y, p.w * r, .19 + .08 * sin$a(time * 2.3 + p.u + v), Q.tone[warm ? 1 : 0]); lamp(x, y, 80, warm ? [1.4, 1, .5] : [.4, 1.2, 1.4], .4); } }
          for (const [u, v, z, a] of art === '10' ? STEAM[p.n] || [] : []) steam(...spot(p, u, v, side), z, p.rev ? -a : a, u * 9, time); for (const [u, v, z] of art === '11' ? BUBBLES[p.n] || [] : []) bubbles(...spot(p, u, v, side), p.w / 1200 * z, time + u * 21);
          if (art === '12' && moving && WELDS.includes(p.n)) { const q = mod$7(time + p.u * .37, 4.35), at = Q.at[p.n][0], [x, y] = spot(p, at[0], at[1], side); if (q < .5 && Math.random() < .5) puff({ look: 'spark', at: [x, y], vx: (Math.random() - .5) * 170, vy: (side ? -1 : 1) * Math.random() * 120, life: .3 + Math.random() * .4, c: Math.random() < .6 ? '#ffa23b' : '#ffeea1' }); }
        }
      },
    };
  }

  // What makes the drawing of two kinds of stages alive, as the author asked: the lava of the stone ones, that flows along his own pictures, and the reflections that run over the ice now and then. Neither adds anything to the drawing: they only move the light that it already has.
  const { min: min$9, max: max$9, abs: abs$6, sin: sin$9, floor: floor$5, ceil: ceil$3, PI: PI$3 } = Math, HALF$1 = .5, step = (a, b, v) => { const u = max$9(0, min$9(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); }, mod$6 = (v, n) => (v % n + n) % n;
  // `every`: seconds between two reflections, least and most; `secs`: what one takes to cross a piece; `wide`: of the band, in pixels of the viewer. `stars`: how many bright points of each piece twinkle.
  const GLINT = { every: [1.6, 4.2], secs: 1.25, wide: 130, stars: 5, tones: { '05': '#e9fbff', '04': '#f6e2ff' } };
  // The lava: pixels of the viewer a second of its two layers, and how large they are.
  const LAVA = { v: [30, 52], size: [1.5, .95], tones: [[0, [92, 14, 2]], [.42, [214, 52, 6]], [.7, [255, 122, 22]], [.88, [255, 196, 84]], [1, [255, 240, 190]]] };
  function createLight({ A, E, shine, lamp }) {
    const known = new WeakMap(); let flow = null, sheet = null, pass = null, wait = 2, was = 0;
    const small = (i, z) => { const w = max$9(1, ceil$3(i.width * z)), h = max$9(1, ceil$3(i.height * z)), c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(i, 0, 0, w, h); return [c, k, k.getImageData(0, 0, w, h)]; };
    const about = (P, n, make) => { let all = known.get(P); if (!all) known.set(P, all = {}); return n in all ? all[n] : all[n] = make(P.bare[n]); };
    // Where a picture has lava: what is hot, bright and of one pure tone from red to orange. Null when it has almost none.
    const hot = i => { const [c, k, d] = small(i, HALF$1), q = d.data; let n = 0; for (let m = 0; m < q.length; m += 4) { const [r, g, b] = [q[m], q[m + 1], q[m + 2]], top = max$9(r, g, b), low = min$9(r, g, b), pure = top ? (top - low) / top : 0, u = r >= g && g >= b ? step(.62, .84, pure) * step(105, 175, r) * step(.68, .5, (g - b) / max$9(1, r - b)) * q[m + 3] / 255 : 0; if (u > .3) n++; q[m] = q[m + 1] = q[m + 2] = 255; q[m + 3] = u * 255; } if (n < c.width * c.height * .002) return null; k.putImageData(d, 0, 0); return c; };
    // The brightest points of a picture, far from each other, in parts of its size.
    const stars = i => { const z = 96 / i.width, [c, , { data: q }] = small(i, z), all = []; for (let y = 2; y < c.height - 2; y++) for (let x = 2; x < c.width - 2; x++) { const m = (y * c.width + x) * 4; if (q[m + 3] > 250) all.push([q[m] + q[m + 1] + q[m + 2], x / c.width, y / c.height]); } all.sort((a, b) => b[0] - a[0]); const out = []; for (const [, u, v] of all) { if (out.length === GLINT.stars) break; if (out.every(o => abs$6(o[0] - u) + abs$6(o[1] - v) > .24)) out.push([u, v]); } return out; };
    // Molten rock: bright veins between darker crust, that repeats without a seam.
    const molten = () => flow ||= (() => { const c = canvas(N, N), k = c.getContext('2d'), d = k.createImageData(N, N), T = LAVA.tones; for (let i = 0; i < N * N; i++) { const x = i % N, y = i / N | 0, a = soft[((y * 2) % N) * N + (x * 3 + 60 * soft[y * N + (x + 90) % N] | 0) % N], v = max$9(0, min$9(1, (1 - abs$6(a * 2 - 1) * 1.6) * .82 + rough[i] * .3)), j = max$9(1, T.findIndex(t => t[0] >= v)), [u0, c0] = T[j - 1], [u1, c1] = T[j], u = (v - u0) / (u1 - u0); for (let n = 0; n < 3; n++) d.data[i * 4 + n] = c0[n] + (c1[n] - c0[n]) * u; d.data[i * 4 + 3] = 255; } k.putImageData(d, 0, 0); return c; })();
    const room = (w, h) => { if (!sheet || sheet.width < w || sheet.height < h) sheet = canvas(max$9(w, sheet?.width || 0), max$9(h, sheet?.height || 0)); const k = sheet.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, sheet.width, sheet.height); return k; };
    return {
      // The lava of one stretch of the way, with what each piece hides of those under it. `put`: draws a picture in the place of a piece.
      veins(P, x0, wide, high, pieces, put) { const c = canvas(wide * HALF$1, high * HALF$1), k = c.getContext('2d'); let any = false; k.scale(HALF$1, HALF$1); k.translate(-x0, 0); for (const [p, side] of pieces) { k.globalCompositeOperation = 'destination-out'; put(k, P, p, side); const m = about(P, p.n, hot); if (!m) continue; any = true; k.globalCompositeOperation = 'source-over'; put(k, { bare: { [p.n]: m } }, p, side); } return any ? c : null; },
      // It goes down, in two layers with their own pace. In the pixels of the viewer.
      run(c, x, time) {
        const w = c.width, h = c.height, k = room(w, h), t = molten(); k.drawImage(c, 0, 0); k.globalCompositeOperation = 'source-in'; const lay = n => { const z = LAVA.size[n] * HALF$1, q = k.createPattern(t, 'repeat'); q.setTransform(new DOMMatrix([z, 0, 0, z, (-mod$6(x + (n ? 97 : 0), N * LAVA.size[n]) + 9 * sin$9(time * .4 + n * 2)) * HALF$1, mod$6(time * LAVA.v[n] * HALF$1, N * z)])); k.fillStyle = q; k.fillRect(0, 0, w, h); }; lay(0); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = .5; lay(1);
        for (const [q, a, way] of [[A, .82, 'source-over'], [E, .5 + .06 * sin$9(time * 1.3 + x), 'lighter']]) { q.save(); q.globalAlpha = a; q.globalCompositeOperation = way; q.drawImage(sheet, 0, 0, w, h, x, 0, w / HALF$1, h / HALF$1); q.restore(); }
      },
      // Now and then a band of light goes along a piece of ice, over what is already painted (`slab`: the pictures of each stretch), and some of its brightest points twinkle.
      ice(P, art, time, moving, { parts, seen, spot, high, slab, put, world }) {
        const tone = GLINT.tones[art], dt = max$9(0, min$9(.05, time - was)); was = time; if (moving && !pass && (wait -= dt) <= 0) { const all = [0, 1].flatMap(s => parts[s].map(p => [p, s])).filter(([p]) => !p.back && p.w > 260 && seen(p, -120)); wait = GLINT.every[0] + Math.random() * (GLINT.every[1] - GLINT.every[0]); if (all.length) { const [p, side] = all[floor$5(Math.random() * all.length)]; pass = { p, side, t: 0, way: Math.random() < .5 ? 1 : -1 }; } }
        if (pass) {
          const { p, side } = pass, tall = min$9(high * .62, p.w * data.STRIPS[art].parts[p.n].h / data.STRIPS[art].parts[p.n].w), y = side ? high - tall : 0, u = pass.t / GLINT.secs, w = ceil$3(p.w * HALF$1), h = ceil$3(tall * HALF$1), k = room(w, h); if (moving) pass.t += dt;
          k.scale(HALF$1, HALF$1); k.translate(-p.u, -y); slab(p.u, p.w, (c, x, wide) => k.drawImage(c, x, 0, wide, high)); k.globalCompositeOperation = 'destination-in'; put(k, P, p, side); k.setTransform(HALF$1, 0, 0, HALF$1, 0, 0); const at = (pass.way > 0 ? u : 1 - u) * (p.w + GLINT.wide * 3) - GLINT.wide * 1.5, g = k.createLinearGradient(at - GLINT.wide, 0, at + GLINT.wide, GLINT.wide * .7); for (const [v, a] of [[0, 0], [.32, .16], [.46, .55], [.5, 1], [.54, .55], [.68, .16], [1, 0]]) g.addColorStop(v, `rgba(255,255,255,${a})`); k.fillStyle = g; k.fillRect(0, 0, p.w, tall);
          E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .9 * min$9(1, sin$9(min$9(1, u) * PI$3) * 2.2); E.drawImage(sheet, 0, 0, w, h, p.u, y, p.w, tall); E.restore(); if (pass.t >= GLINT.secs) pass = null;
        }
        for (const side of [0, 1]) for (const p of parts[side]) { if (p.back || p.w < 200 || !seen(p)) continue; about(P, p.n + '*', () => stars(P.bare[p.n])).forEach(([a, b], n) => { const every = 5.5 + (n * 1.7 + p.u * .013) % 5, u = mod$6(time + p.u * .31 + n * 2.9, every) / .75; if (u >= 1) return; const k = sin$9(u * PI$3) ** 2, [x, y] = spot(p, a, b, side); if (y < 0 || y > high) return; shine(x, y, 13 * k, k * .9, tone); shine(x, y, 58 * k, k * .8, tone, .045); shine(x, y, 2.4, k * .8, tone, 17 * k); lamp(...world(x, y), 46, [1.1, 1.25, 1.4], k * .8); }); }
      },
    };
  }

  // The four side stages that are one drawing, put together as in the viewers of their author (data/strip.js, rules/strip.js): the backdrop, the floor and the ceiling, painted in slabs for the detail of this screen,
  // and what moves on them: the crusher and its belt, the magnets, the hooks, the nozzles and the wheels of the forge and the saws of the ice. Everything in the pixels of those viewers.
  const L0$3 = rules.LANE_X * rules.TILE, TOP$3 = (rules.MID - data.LANE.half) * rules.TILE, K$2 = data.STRIP.k, HIGH$4 = data.STRIP.high, W$1 = K$2 * data.STRIP.wall, TALL = HIGH$4 / data.STRIP.wall, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mod$5 = (v, n) => (v % n + n) % n;
  // The light of each one: its pictures have their own already. `motes`: what floats in the air: how many, their colours, their size, and how fast they go up (less than 0: down) and across.
  const LOOKS$2 = {
    '05': { fog: rgb('#16324a'), amb: [.66, .62, .57], keyc: [.88, .81, .74], motes: { n: 82, tones: ['#dff4ffa6', '#9fd2f49c'], r: [1, 2.6], up: -34, side: 40, pace: [.3, .9] } },
    '06': { fog: rgb('#1c1420'), amb: [.63, .70, .73], keyc: [.84, .94, .95], motes: { n: 54, tones: ['#ec8048a8', '#ffbc82b8'], r: [.9, 2.3], up: 46, side: 8, pace: [.32, .86] } },
    '09': { fog: rgb('#140e1c'), amb: [.59, .68, .67], keyc: [.82, .93, .88], motes: { n: 56, tones: ['#ffcb734a', '#ffcb7370'], r: [.8, 2.1], up: 16, side: 9, pace: [.25, .76] } },
    '01': { fog: rgb('#16303c'), amb: [.65, .69, .72], keyc: [.89, .92, .88], motes: { n: 60, tones: ['#efb46769', '#efb46746'], r: [.8, 1.9], up: 9, side: 12, pace: [.3, .7] } },
    '07': { fog: rgb('#1c4a4c'), amb: [.60, .64, .66], keyc: [.76, .80, .84], motes: { n: 60, tones: ['#d2edad88', '#ffc06788'], r: [.9, 2.2], up: 12, side: 10, pace: [.3, .85] } },
    '10': { fog: rgb('#14203c'), amb: [.66, .63, .62], keyc: [.86, .76, .70], motes: { n: 80, tones: ['#beefff70', '#9dddff60'], r: [.5, 2.2], up: -20, side: -13, pace: [.19, .84] } },
    '11': { fog: rgb('#0a2844'), amb: [.55, .63, .66], keyc: [.68, .80, .82], motes: { n: 110, tones: ['#8bdeff80', '#ddfff170'], r: [.9, 2.4], up: 14, side: -40, pace: [.38, 1.1] } },
    '12': { fog: rgb('#1c1a24'), amb: [.58, .67, .73], keyc: [.74, .90, .90], motes: { n: 110, tones: ['#c9b8a860', '#ffb98a50'], r: [.6, 1.8], up: 6, side: 14, pace: [.3, .9] } },
  };
  Object.assign(LOOKS$2, {
    '13': { fog: rgb('#1d3658'), amb: [.72, .73, .76], keyc: [.92, .92, .9] }, // the sky city has its own drawing (zenith-show.js)
    '14': { fog: rgb('#6e3a3c'), amb: [.84, .8, .8], keyc: [.86, .8, .74] }, // and so does the crystal desert (glass-show.js)
    '02': { fog: rgb('#1a1626'), amb: [.66, .70, .74], keyc: [.90, .94, .92], motes: { n: 64, tones: ['#e8b06a70', '#c9a06a58'], r: [.8, 2.1], up: -10, side: 10, pace: [.3, .84] } },
    '03': { fog: rgb('#260a10'), amb: [.64, .62, .64], keyc: [.90, .86, .84], motes: { n: 60, tones: ['#ff9a7a48', '#e8d07a5c'], r: [.9, 2.3], up: 12, side: -14, pace: [.25, .76] } },
    '04': { fog: rgb('#1c1040'), amb: [.62, .60, .66], keyc: [.84, .78, .88], motes: { n: 82, tones: ['#f0c8ffa0', '#b48cff94'], r: [1, 2.5], up: 14, side: -9, pace: [.3, .9] } },
  });
  const stripLook = (look, art) => { const { fog, amb, keyc } = LOOKS$2[art]; return { ...look, fog, amb, keyc }; };
  // The refineries, far behind the forge: where each one begins, how wide it is and how much of its foot is out of sight; and then the same ones again.
  const CITY = { pace: .41, every: 10130, list: [[-1170, 2800, 52], [1390, 2750, 13], [3830, 3150, 89], [6680, 2380, 42]] };
  // Where each piece of the forge shines, and the wheel that turns in its ring: across, down and how large, in parts of its width.
  const HOT = { horno: [.385, .676, .16], inyector: [.5, .722, .116], crisol: [.283, .498, .087], anillo: [.5, .501, .116] }, WHEEL = { piece: 'anillo', at: [.5, .501], d: .31, turn: .72 };
  // The mouth of the crusher, its two wheels and the belt, in the pixels of its picture (Scrap.json, anclajes.json).
  const SPARKS = { destructor: [.61, .66], trituradora: [.66, .63], propulsor: [.58, .42], despiece: [.34, .48] };
  const MOUTH = [[96, 228], [176, 150], [314, 150], [330, 168], [365, 168], [385, 150], [515, 150], [596, 227], [596, 258], [544, 317], [446, 317], [399, 367], [299, 367], [252, 317], [152, 317], [96, 263]], ROLLERS = [[615, 555, 32], [708, 528, 20], [1170, 347, 26]];
  // The hook: where the pin of each piece is and its scale (gancho.js), in the size at which scripts/yards.py leaves them.
  const PIN = Object.fromEntries(Object.entries({ soporte: [271, 19, .226, .5], cabezal: [210, 70, .255, .5], izquierda: [206, 93, .25, .5], derecha: [100, 93, .25, .5], eslabon: [155, 248, .131, .3], canto: [97, 560, .051, .2], frontal: [154, 165, .113, .3] }).map(([id, [x, y, k, cut]]) => [id, [x * cut, y * cut, k / cut]]));
  // What passes in front of all, as near as to be seen as large as in the viewers (the walls are smaller, STRIP.wall): pieces of the same place, in the shade, that only look out over the lower edge of the screen (from the upper one they would pass for icicles or fangs).
  // `every`: pixels from one to the next; `pace`: how much faster than the walls; `d`: how much of each is seen under its crest, least and most, and what its highest point never goes over: never so much that the cut of its sides is seen; `shade`: how dark. `lean`: only pieces that are not a spire on a low rock. Nothing where the boss waits.
  // They never hide a danger: where the ship, a foe or a trap is behind one, less than `low` units over the edge, that one fades to `veil`.
  const FORE$1 = { every: 1500, pace: 1.5, d: [14, 50, 150], shade: .72, lean: 130, veil: .1, low: 130 };
  const JOINT = { of: ['raices'], wide: .11 };
  function createStrip({ A, Nn, E, lamp, puff, energy, window: window_, scale, on }) {
    const slabs = new Map(); let of = null, sharp = 0, cam = 0, wide = 0, from = 0, span = 0, art = '', drawn = '', D = null, parts = null;
    // `z`: K for what stands on the walls and what is behind them, W for the walls. `cam`, `wide`: what is seen, in the pixels of the first; `from`, `span`: in those of the walls.
    const enter = (k, z = K$2) => { const { X0, Y0 } = window_(); k.save(); k.translate(L0$3 - X0, TOP$3 - Y0); k.scale(z, z); k.imageSmoothingQuality = 'high'; };
    const seen = (p, more = 0) => p.u - more < from + span && p.u + p.w + more > from;
    // Where a point of a piece is, in parts of its width and of its height.
    const spot = (p, u, v, side) => { const q = data.STRIPS[art].parts[p.n], h = p.w * q.h / q.w; return [p.u + p.w * (p.rev ? 1 - u : u), (side ? TALL - p.d : p.d - h) + h * v]; };
    // ── The walls ──
    // A picture that is cut at its sides (JOINT) comes in little by little over the one before it, or its edge would be seen.
    const soft = new Map(), melted = (i, rev) => { let all = soft.get(i); if (!all) soft.set(i, all = {}); return all[rev] ||= (() => { const c = canvas(i.width, i.height), k = c.getContext('2d'), far = i.width * JOINT.wide, g = rev ? k.createLinearGradient(i.width, 0, i.width - far, 0) : k.createLinearGradient(0, 0, far, 0); for (const [u, a] of [[0, 0], [.25, .16], [.5, .5], [.75, .84], [1, 1]]) g.addColorStop(u, `rgba(0,0,0,${a})`); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'destination-in'; k.fillStyle = g; k.fillRect(0, 0, i.width, i.height); return c; })(); };
    function piece(k, P, p, side) {
      const q = data.STRIPS[art].parts[p.n], h = p.w * q.h / q.w, y = side ? TALL - p.d : p.d - h, raw = P.bare[p.n], i = JOINT.of.includes(p.n) ? melted(raw, !!p.rev) : raw; if (!p.rev && !p.flip) { k.drawImage(i, p.u, y, p.w, h); return; }
      k.save(); k.translate(p.u + (p.rev ? p.w : 0), y + (p.flip ? h : 0)); k.scale(p.rev ? -1 : 1, p.flip ? -1 : 1); k.drawImage(i, 0, 0, p.w, h); k.restore();
    }
    // One stretch of the way, in three pictures. It is made in two turns, so that no image waits for all of it.
    const SLAB = 1024, MORE = 4, PAD = 10;
    function begin(P, n) {
      const a = n * SLAB - PAD, b = a + SLAB + MORE + PAD * 2, c = canvas((b - a) * sharp, TALL * sharp), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(sharp, sharp); k.translate(-a, 0);
      for (const side of [0, 1]) { k.fillStyle = D.fill[0]; k.fillRect(a, side ? TALL - D.fill[1] : 0, b - a, D.fill[1]); for (const p of parts[side]) if (p.u < b && p.u + p.w > a) piece(k, P, p, side); }
      return { raw: c, x: n * SLAB, hot: drawn === '06' ? light.veins(P, n * SLAB, SLAB + MORE, TALL, [0, 1].flatMap(side => parts[side].filter(p => p.u < b && p.u + p.w > a).map(p => [p, side])), piece) : null };
    }
    function finish(q) {
      const w = (SLAB + MORE) * sharp, h = TALL * sharp, make = (f, z = 1) => { const c = canvas(w * z, h * z), k = c.getContext('2d'); k.scale(z, z); f(k, () => k.drawImage(q.raw, -PAD * sharp, 0)); return c; };
      q.a = make((k, put) => put()); q.n = make((k, put) => { put(); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, w, h); }, .5);
      q.e = make((k, put) => { put(); k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) put(); k.fillStyle = GLOWS[art]; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'destination-in'; put(); }, .5); q.raw.width = q.raw.height = 0; q.raw = null;
    }
    const drop = n => { const q = slabs.get(n); free(q); slabs.delete(n); };
    function walls(P) {
      const { X0, Y0 } = window_(), first = Math.floor(from / SLAB), last = Math.floor((from + span) / SLAB), R = sharp / W$1, at = v => Math.round(v * R) / R; for (const n of [...slabs.keys()]) if (n < first - 1 || n > last + 1) drop(n);
      let made = 0; for (let n = first; n <= last; n++) { let q = slabs.get(n); if (!q) slabs.set(n, q = begin(P, n)), made++; if (!q.a) finish(q), made++; for (const [k, c] of [[A, q.a], [Nn, q.n], [E, q.e]]) k.drawImage(c, at(q.x * W$1 + L0$3 - X0), at(TOP$3 - Y0), q.a.width / R, q.a.height / R); }
      if (!made && (last + 1) * SLAB < data.LANE.length * rules.TILE / W$1) { const q = slabs.get(last + 1); if (!q) slabs.set(last + 1, begin(P, last + 1)); else if (!q.a) finish(q); } // the next one, a little before it is needed
    }
    // ── The crusher ──
    function crusher(P, o, time) {
      const k = A, z = o.w / 2172, saw = P.cuchilla.a; k.save(); k.translate(o.u + (o.rev ? o.w : 0), TALL - o.d); k.scale(o.rev ? -z : z, z);
      k.save(); k.translate(1100, 300); k.beginPath(); for (const [x, y] of MOUTH) k.lineTo(x, y); k.closePath(); k.clip(); for (const i of [0, 1]) { k.save(); k.translate(i ? 477 : 220, 290); if (i) k.scale(-1, 1); k.rotate(time * 1.35 + (i ? Math.PI / 16 : 0)); k.drawImage(saw, -132.3, -133.2, 266, 266); k.restore(); }
      const sh = k.createLinearGradient(0, 149, 0, 368); for (const [u, v] of [[0, '#10050035'], [.18, '#ffb13c12'], [.39, '#230a0000'], [.76, '#0e060532'], [1, '#080204cb']]) sh.addColorStop(u, v); k.fillStyle = sh; k.fillRect(0, 0, 700, 424); k.restore();
      const run = time * 123 + (o.o.j + 24) * 97; for (const [x, y, r] of ROLLERS) { k.save(); k.translate(x, y); k.rotate(run / r); k.drawImage(P.rodillo.a, -r, -r, r * 2, r * 2); k.restore(); }
      k.translate(588, 502); k.rotate(Math.atan2(-214, 552)); k.save(); k.beginPath(); k.rect(-12, -19, 619, 39); k.clip(); k.fillStyle = '#181518'; k.fillRect(-12, -19, 619, 39); for (let i = -2; i < 18; i++) k.drawImage(P.eslabon.a, i * 38 + run % 38, -18, 38, 35); k.restore();
      for (let i = 0; i < 3; i++) { const d = (run + 222 * i) % 666 - 30, f = Math.max(0, Math.min(1, d / 65, (600 - d) / 65)); if (!f) continue; k.save(); k.translate(d, -15); k.globalAlpha = f; k.scale(1, .74 + .26 * f); if (i === 1) k.drawImage(P.bala.a, -80, -88, 160, 107); else k.drawImage(P.recurso.a, -120, -100, 240, 120); k.restore(); } k.restore();
    }
    // ── The magnets ──
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], CABLE = [[-25, 8, '#0c1016'], [25, 8, '#0c1016'], [0, 26, '#10151d'], [0, 18, '#706156'], [-4, 5, '#edd3aa'], [5, 3, '#291e16']];
    function magnet(g, P, o, time, moving) {
      const x = (o.x - L0$3) / K$2, top = (o.y - TOP$3) / K$2 - 15, bot = (rules.magnetAt(g, o) - TOP$3) / K$2, q = (g.lane.t + o.phase) % data.MAGNET.cycle, lit = q > data.MAGNET.light[0] && q < data.MAGNET.light[1];
      for (const [k, l] of LAYERS) { enter(k); for (const [dx, w, c] of CABLE) { k.fillStyle = l === 'a' ? c : l === 'n' ? '#8080ff' : '#000'; k.fillRect(x + dx - w / 2, top, w, bot - top + 22); } for (let j = 0; j < 3; j++) { k.fillStyle = l === 'a' ? ['#090e13', '#aa6837', '#322720'][j] : l === 'n' ? '#8080ff' : '#000'; k.fillRect(x - 45 + j * 6, top + j * 6, 90 - j * 12, 7); } k.drawImage(P.iman[l], x - 95, bot - 14, 190, 122); k.restore(); }
      const y = o.y + rules.lowered(g, o) * o.low; if (lit) { lamp(o.x, y + 21, 130, [2, 1.25, .5], .55 + .25 * Math.sin(time * 23)); energy.burst('orange', ...at_(o.x, y + 26), 15 + Math.sin(time * 23) * 3, time * 3, .55); } else lamp(o.x, y + 10, 70, [1.1, .8, .6], .5);
      if (moving && q > 2.65 && q < 3.9) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: o.x + (Math.random() - .5) * 60, y: y + 47, vx: (Math.random() - .5) * 150, vy: 20 + Math.random() * 70, life: .5, c: Math.random() < .3 ? '#ffeea1' : '#ffa23b' });
    }
    const at_ = (x, y) => { const { X0, Y0 } = window_(); return [x - X0, y - Y0]; };
    // ── The hooks ── Its chain goes from the support to the head; `over`: only the claws that close in front of what they hold.
    const pin = (k, P, l, id, x, y, a = 0, tall = 1) => { const [px, py, z] = PIN[id]; k.save(); k.translate(x, y); if (a) k.rotate(a); k.scale(z, z * tall); k.drawImage(P['gancho-' + id][l], -px, -py); k.restore(); };
    function claw(P, o, time, over) {
      const [hx, hy] = rules.along(o, (data.CLAW.base * data.CLAW.k) + o.len), n = Math.ceil(Math.max(0, o.len / data.CLAW.link / data.CLAW.k - .3)), v = Math.max(0, Math.min(1, o.open)), tug = o.s === 'hold' ? Math.sin(time * 60) * (1 + 2 * (o.strain || 0)) : 0;
      for (const [k, l] of LAYERS) {
        const { X0, Y0 } = window_(); k.save(); k.imageSmoothingQuality = 'high'; k.save(); k.translate(hx - X0, hy - Y0); k.scale(data.CLAW.k, -o.side * data.CLAW.k); k.rotate(-o.a); k.translate(tug, 0); const link = (id, i) => pin(k, P, l, id, 0, -39 * (i + .5)); if (!over) { for (let i = 1; i < n; i += 2) link('eslabon', i); pin(k, P, l, 'cabezal', 0, 0); }
        const a = -0.196 + v * .8; if (!over || o.s === 'hold') { pin(k, P, l, 'izquierda', -40, 106, a); if (!over) pin(k, P, l, 'derecha', 40, 106, -a); pin(k, P, l, 'frontal', 0, 99, 0, (.114 - .038 * v) / .113); } if (!over) for (let i = 0; i < n; i += 2) link('canto', i); k.restore(); if (!over) { k.translate(o.x - X0, o.y - Y0); k.rotate(o.tilt || 0); k.scale(data.CLAW.k, -o.side * data.CLAW.k); pin(k, P, l, 'soporte', 0, 0); } k.restore();
      }
    }
    // Its lamp says what it is about to do: it shines and turns red while it aims.
    function hook(g, P, o, time, moving) {
      claw(P, o, time); const [x, y] = rules.jaw(o), [u, v] = rules.along(o, 0); if (o.s === 'aim') { const w = Math.min(1, o.t / data.CLAW.aim), blink = Math.floor(o.t * (6 + w * 14)) % 2; energy.burst('red', ...at_(u, v), 9 + w * 12, time * 6, blink ? 1 : .35); lamp(u, v, 90 + w * 60, [2.2, .5, .3], blink ? 1 : .4); lamp(x, y, 70, [1.4, .8, .5], w); }
      else if (o.s === 'hold') { lamp(x, y, 110, [2, 1, .4], .6 + .4 * Math.sin(time * 30)); if (moving && Math.random() < .3 + o.strain * .7) puff({ look: 'spark', x: x + (Math.random() - .5) * 34, y: y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 200, vy: (Math.random() - .5) * 200, life: .35, c: '#ffcf6a' }); if (moving && Math.random() < .4) puff({ look: 'spark', x: u, y: v, vx: (Math.random() - .5) * 90, vy: -o.side * 60, life: .3, c: '#ffa23b' }); } else lamp(u, v, 60, [1.2, .8, .5], .5);
    }
    // ── The nozzles and the saws ── A light that grows from a point, in the pixels of the viewer: only of what shines.
    const lights = {}, bulb = c => lights[c] ||= (() => { const q = canvas(64, 64), k = q.getContext('2d'), z = k.createRadialGradient(32, 32, 0, 32, 32, 32); z.addColorStop(0, c); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 64, 64); return q; })();
    const shine = (x, y, r, a, c = '#ff690e', flat = 1) => { if (a < .01) return; E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = Math.min(1, a); E.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); E.restore(); };
    // The flame: the four drawings of the author and their reflections, one melting into the next. It always begins in the same point.
    function flame(P, time, long) { const u = mod$5(time * 14, 8), n = Math.floor(u); for (const [k, way] of [[A, 'source-over'], [E, 'lighter']]) for (const f of [0, 1]) { const i = (n + f) % 8, a = f ? u - n : 1 - u + n, w = long * 443 / 887; if (a < .01) continue; k.save(); if (i > 3) k.scale(-1, 1); k.globalAlpha = a * (k === E ? .62 : 1); k.globalCompositeOperation = f ? 'lighter' : way; k.drawImage(P.bare['plasma' + i % 4], -w / 2, -long * .982, w, long); k.restore(); } }
    function jet(g, P, o, time, moving) {
      const s = rules.jetAt(g, o), w = o.wide / K$2, x = (o.x - L0$3) / K$2, y = (o.y - TOP$3) / K$2, long = o.long / K$2 * s.out * (.987 + .013 * Math.sin(21 * time)); for (const [k] of LAYERS) { k.save(); k.translate(x, y); k.scale(1, o.side); } LAYERS.forEach(([k, l]) => k.drawImage(P.boca[l], -w / 2, -w * .053, w, w / 2));
      shine(0, 0, w * .79, s.hot * .55, '#ff440b'); if (s.warn && long < 3) { shine(0, -6, 32, s.hot * .8, '#ff9b37'); flame(P, time + o.phase, 15 + s.warn * (31 + 13 * s.hot)); } if (long > 2) { shine(0, -0.17 * long, long * .34, .2, '#ff530c', 2.1); shine(0, -long * .19, w * .76, .37); flame(P, time + o.phase, long); shine(0, -7, w * .34, .86, '#fff2a1'); }
      for (const [k] of LAYERS) k.restore(); if (s.hot) lamp(o.x, o.y - o.side * 14, 60 + s.hot * 50, [1.9, .8, .25], s.hot * .7); if (s.out > .1) for (const u of [.3, .7]) lamp(o.x, o.y - o.side * o.long * s.out * u, 120, [2.1, .95, .35], s.out);
      if (moving && s.hot > .2 && Math.random() < s.hot * (s.out ? .9 : .25)) puff({ look: 'spark', x: o.x + (Math.random() - .5) * o.wide * .4, y: o.y - o.side * Math.random() * (10 + o.long * s.out * .8), vx: (Math.random() - .5) * 70, vy: -o.side * (30 + Math.random() * 90), life: .35 + Math.random() * .4, c: Math.random() < .3 ? '#ffce87' : '#ff8b38' });
    }
    // The saw of the ice; in a stage in other colours, its own one, on the support of its cannons.
    const SAWS = { '02': ['#ffb33a', [1.3, .85, .35]], '04': ['#e06cff', [1.15, .55, 1.4]], '05': ['#49e4ff', [.5, .95, 1.2]] };
    function saw(P, o, time) {
      const x = (o.x - L0$3) / K$2, y = (o.y - TOP$3) / K$2, r = data.SAW.r, b = data.SAW.base * r, [c, tone] = SAWS[art] || SAWS['05'], own = !P.sierra, [bw, bh, bx, by] = data.RIGS[art].base, z = r * 2.5 / bw;
      for (const [k, l] of LAYERS) { k.save(); k.translate(x, y); if (own) k.drawImage(P.base[l], -bx * z, -by * z, bw * z, bh * z); else k.drawImage(P.soporte[l], -b / 2, -b * 375 / 1774, b, b / 2); k.rotate(o.turn * data.SAW.turn * time); if (own) k.drawImage(P.rotor[l], -r, -r, r * 2, r * 2); else k.drawImage(P.sierra[l], -r, -r * 1240 / 1254, r * 2, r * 2); k.restore(); }
      shine(0 + x, y, r * .42, .23 + .08 * Math.sin(time * 5), c); lamp(o.x, o.y, 90, tone, .6);
    }
    // A piece in the shade of what is too near to have light.
    let veils = {}; const near = {}, shades = new Map(), shady = (P, n) => { let all = shades.get(P); if (!all) shades.set(P, all = {}); return all[art + n] ||= (() => { const i = P.bare[n], z = Math.min(1, data.STRIPS[art].parts[n].w / i.width), flat = (tone, a) => { const c = canvas(i.width * z, i.height * z), k = c.getContext('2d'); k.drawImage(i, 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = a; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; return { a: flat(D.fill[0], FORE$1.shade), n: flat('#8080ff', 1) }; })(); };
    const spray = (x, y, n, v, side = 0, c = '#ffcf6a') => { for (let i = 0; i < n; i++) puff({ look: 'spark', x: x + (Math.random() - .5) * 26, y: y + (Math.random() - .5) * 12, vx: (Math.random() - .5) * v * 2, vy: side ? -side * Math.random() * v : (Math.random() - .5) * v * 2, life: .25 + Math.random() * .35, c: i % 3 ? c : '#fff1c4' }); };
    // What is behind the walls of the forge: its refineries, and the wheels that turn in the rings.
    function forge(P, time) {
      const far = cam * CITY.pace, i = P.bare.ciudad; A.save(); A.globalAlpha = .6; for (let n = Math.floor((far - 2000) / CITY.every); n * CITY.every < far + wide + 1200; n++) for (const [x, w, low] of CITY.list) { const at = x + n * CITY.every - far; if (at < wide && at + w > 0) A.drawImage(i, cam + at, HIGH$4 - w * i.height / i.width + low, w, w * i.height / i.width); } A.restore();
      for (const p of parts[1]) if (p.n === WHEEL.piece && seen(p)) { const [x, y] = spot(p, ...WHEEL.at, 1), d = p.w * WHEEL.d; A.save(); A.scale(data.STRIP.wall, data.STRIP.wall); A.translate(x, y); A.beginPath(); A.arc(0, 0, d * .464, 0, 7); A.clip(); A.rotate((p.rev ? -1 : 1) * time * WHEEL.turn); A.drawImage(P.bare.aspas, -d * .486, -d * .497, d, d); A.restore(); }
    }
    const light = createLight({ A, E, shine, lamp }), toWorld = (x, y) => [L0$3 + x * W$1, TOP$3 + y * W$1], sparkle = q => { const [x, y] = q.at ? toWorld(...q.at) : [q.x, q.y]; puff({ ...q, x, y }); };
    const rigs = createRigs({ A, Nn, E, lamp, puff, shine, on, origin: (x, y) => [(x - L0$3) / K$2, (y - TOP$3) / K$2] }), air = createAir({ A, E, shine, puff: sparkle, spot });
    const api = {
      // The stage is left.
      rest() { empty(slabs); empty(soft); empty(shades); air.rest(); api.of = of = null; },
      // What the hooks, the bales and the blocks do, with its sparks. It says how much the screen shakes.
      event(e) {
        if (e.type === 'blockfall') return rigs.fall(e); if (e.type === 'rigfall') return rigs.undone(e); if (e.type === 'sprout') { for (let i = 0; i < 14; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 40, y: e.y - 6, vx: (Math.random() - .5) * 120, vy: -40 - Math.random() * 90, g: 220, life: .7, r: 1 + Math.random() * 2, c: ['#4a3a22', '#6fae2f', '#2f5a2a'][i % 3] }); return 1; } if (e.type === 'clamp') { spray(e.x, e.y, 10, 150); return 2; }
        if (e.type === 'clawshot') { spray(e.x, e.y - e.side * 26, 12, 130, e.side); for (let i = 0; i < 4; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .5) * 22, y: e.y - e.side * 22, r: 6 + Math.random() * 5, vx: (Math.random() - .5) * 40, vy: -e.side * 20, life: .5 }); return 2; }
        if (e.type === 'clawgrab') { spray(e.x, e.y, 26, 210); return 5; } if (e.type === 'clawmiss') { spray(e.x, e.y, 14, 170); return 2; } if (e.type === 'clawslip') { spray(e.x, e.y, 20, 190); return 2; } if (e.type === 'clawslam') { spray(e.x, e.y + e.side * 12, 22, 230, e.side); return 7; }
        if (e.type !== 'bale') return 0; spray(e.x, e.y, 9, 170); for (let i = 0; i < 16; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 58, y: e.y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 130, vy: (Math.random() - .7) * 110, g: 260, life: .9, r: 1.2 + Math.random() * 2.4, c: ['#8d2f24', '#6d6a68', '#c0562f', '#3b3a3d'][i % 4] }); for (let i = 0; i < 3; i++) puff({ look: 'smoke', x: e.x + (i - 1) * 20, y: e.y, r: 9 + Math.random() * 6, vx: -20, life: .6 }); return 2;
      },
      
      // Behind everything: the backdrop, that goes once from end to end in the whole way, what is between it and the walls, and what floats in the air.
      back(g, P, time) {
        const { X0, W: across } = window_(), L = g.world.lane, z = scale(); art = L.theme.art; drawn = data.drawnBy(art); D = data.STRIP[art]; parts = L.parts; if (of !== L || sharp !== z * W$1 || P !== api.of) { for (const n of [...slabs.keys()]) drop(n); of = L; sharp = z * W$1; api.of = P; } cam = (X0 - L0$3) / K$2; wide = across / K$2; from = cam / data.STRIP.wall; span = wide / data.STRIP.wall;
        enter(A); const sky = P.bare.cielo, k = HIGH$4 / sky.height, long = sky.width * k, u = Math.max(0, Math.min(1, cam / (data.LANE.length * rules.TILE / K$2 - wide))), part = Math.min(wide, long); A.drawImage(sky, u * (long - part) / k, 0, part / k, sky.height, cam - 20, -20, wide + 40, HIGH$4 + 40);
        if (drawn === '06') forge(P, time); air.back(g, P, art, cam, wide, time);
        const q = LOOKS$2[art].motes, loop = wide + 60; for (let j = 0; j < q.n; j++) { const f = mod$5(j * 3.754, 1), x = mod$5(j * 743.39 - cam * (q.pace[0] + (q.pace[1] - q.pace[0]) * f) + q.side * time * (.5 + f) + 17 * Math.sin(time * 1.1 + j), loop) - 30, y = mod$5(j * 138.13 - q.up * (.45 + f) * time, HIGH$4 + 20) - 10, r = q.r[0] + (q.r[1] - q.r[0]) * f; A.fillStyle = q.tones[j % 2]; A.beginPath(); A.arc(cam + x, y, r, 0, 7); A.fill(); } A.restore();
      },
      // `veil`: what goes over the ground and behind all that moves (mist.js).
      walls(g, P, time, moving, veil) {
        walls(P); if (drawn === '06') { enter(A, W$1); enter(E, W$1); for (const q of slabs.values()) if (q.hot && q.x < from + span && q.x + SLAB > from) light.run(q.hot, q.x, time); A.restore(); E.restore(); }
        if (drawn === '05') { enter(E, W$1); light.ice(P, art, time, moving, { parts, seen, spot, high: TALL, world: toWorld, put: piece, slab: (u, w, f) => { for (const q of slabs.values()) if (q.a && q.x < u + w && q.x + SLAB > u) f(q.a, q.x, SLAB + MORE); } }); E.restore(); }
        veil?.();
        if (art === '07' || art === '10' || art === '11' || art === '12') { for (const [k] of LAYERS) enter(k, W$1); air.front(parts, art, seen, time, moving, (x, y, r, tone, k) => lamp(...toWorld(x, y), r, tone, k)); for (const [k] of LAYERS) { k.restore(); enter(k); } rigs.show(g, P, art, time, moving); for (const [k] of LAYERS) k.restore(); } if (art === '01') { enter(A, W$1); for (const p of parts[1]) if (p.n === 'trituradora' && seen(p)) crusher(P, p, time); A.restore(); }
        if (art === '01' && moving) for (const p of parts[1]) { if (!p.o || !SPARKS[p.n]) continue; const q = (time + p.o.j * 2.35 + 40) % 4, [x, y] = spot(p, ...SPARKS[p.n], 1), [X, Y] = toWorld(x, y); if (q < .3 && on(X, Y, 60)) for (let i = 0; i < 3; i++) puff({ look: 'spark', x: X, y: Y, vx: (Math.random() - .5) * 170, vy: -40 - Math.random() * 120, life: .3 + Math.random() * .4, c: i % 3 ? '#ffa23b' : '#ffeea1' }); }
        if (drawn === '06') { enter(E, W$1); for (const side of [0, 1]) for (const p of parts[side]) { const h = !p.back && HOT[p.n]; if (!h || !seen(p)) continue; const [x, y] = spot(p, h[0], h[1], side), r = h[2] * p.w, a = .44 + .16 * Math.sin(3 * time + x) + .09 * Math.sin(7 * time + y); if (p.n === 'horno' || p.n === 'anillo') shine(x, y, r, a, '#fb360b'); else shine(x, y, r * 1.38, a, '#fb360b', .26); if (p.n === 'anillo') shine(x, y, r * .39, a * .87, '#ff8d48'); lamp(...toWorld(x, y), 60, [1.7, .6, .25], a); } E.restore(); }
        const near = (o, more) => Math.abs(o.x - g.lane.x) < g.view.w + more, w = g.world; for (const [list, show] of [[w.jets, jet], [w.wheels, (g, P, o, time) => saw(P, o, time)]]) { const all = list.filter(o => near(o, 120)); if (!all.length) continue; for (const [k] of LAYERS) enter(k); for (const o of all) show(g, P, o, time, moving); for (const [k] of LAYERS) k.restore(); }
        for (const o of w.magnets) if (near(o, 120)) magnet(g, P, o, time, moving); for (const o of w.claws) if (near(o, 420)) hook(g, P, o, time, moving);
      },
      // The bales that shut the way.
      bales(g, P) { const { X0, Y0, W } = window_(), w = g.world; for (const [i, first] of w.bales) { if (i !== first) continue; const x = (i % rules.MAP_W) * rules.TILE, y = Math.floor(i / rules.MAP_W) * rules.TILE; if (x + 64 < X0 || x > X0 + W) continue; const flip = i * 7 % 3 ? 1 : -1, sway = (i * 13 % 7 - 3) * .5; for (const [k, l] of LAYERS) { k.save(); k.translate(x + 32 + sway - X0, y + 16 - Y0); k.scale(flip, 1); k.drawImage(P.bala[l], 15, 40, 289, 136, -34.5, -17, 69, 34); k.restore(); } } },
      fore(g, P) {
        const L = g.world.lane, far = cam * FORE$1.pace, stop = (data.LANE.stop * rules.TILE - g.view.w * 2) / K$2 * FORE$1.pace; if (!L.parts) return; if (veils.of !== L) veils = { of: L, seen: {} };
        const w0 = g.world, { seen } = veils, under = L.top + L.high * 5 - FORE$1.low, risks = [g.player, ...g.foes, ...w0.wheels, ...[...w0.jets, ...w0.mounts, ...w0.claws].filter(o => o.side > 0)].filter(o => o.y > under).map(o => o.x);
        for (let j = Math.floor((far - 1400) / FORE$1.every); j * FORE$1.every < far + wide; j++) {
          const at = j * FORE$1.every + 700 * mod$5(Math.sin(j * 12.9898 + L.seed) * 43758.5453, 1); if (j < 1 || at > stop) continue; const list = data.STRIPS[art].suelo, some = near[art] ||= list.map(p => p[0]).filter(n => { const [peak, third, side] = rules.crest(art, n); return third - peak <= FORE$1.lean && side - third > 20; }), n = some[mod$5(j * 5 + L.seed, some.length)], q = data.STRIPS[art].parts[n], w = q.w, h = q.h, [peak, third, side] = rules.crest(art, n), d = Math.min(third + FORE$1.d[0] + (FORE$1.d[1] - FORE$1.d[0]) * mod$5(j * .618, 1), peak + FORE$1.d[2], side + 4), x = cam + at - far; if (x > cam + wide || x + w < cam) continue;
          const i = shady(P, n), y = HIGH$4 - d, a = x * K$2 + w * K$2 / 2 + L.x0, gap = Math.min(999, ...risks.map(q => Math.abs(q - a) - w * K$2 / 2)), goal = FORE$1.veil + (1 - FORE$1.veil) * Math.max(0, Math.min(1, (gap - 10) / 70)), u = seen[j] = (seen[j] ?? goal) + (goal - (seen[j] ?? goal)) * .09; for (const [k, way, c] of [[A, 'source-over', i.a], [Nn, 'source-over', i.n], [E, 'destination-out', i.a]]) { enter(k); k.globalAlpha = u; k.globalCompositeOperation = way; if (j % 2) { k.translate(x * 2 + w, 0); k.scale(-1, 1); } k.drawImage(c, x, y, w, h); k.restore(); }
        }
      },
      // In front of the ship: the claws that hold it.
      grip(g, P, time) { const o = g.lane.caught; if (o) claw(P, o, time, true); },
    };
    return api;
  }

  // What lives behind the fight, as the author asked: fireflies of one pixel and flocks of very small birds in the forest, and shoals of very small fish in the sea. Nobody can touch them; they only keep away from the ship.
  // Everything in units of the screen, over a layer that goes slower than the walls (`pace`). They are simple flocks: each one goes with those next to it, keeps some room and follows where all of them go.
  const { sin: sin$8, cos: cos$7, atan2: atan2$2, hypot: hypot$4, PI: PI$2, min: min$8, max: max$8, random: random$3 } = Math, any$1 = (a, b) => a + (b - a) * random$3();
  // `n`: how many; `size`: half their length, in units; `v`: speed; `near`: room between two; `turn`: how fast they can turn, in radians a second.
  const KINDS = {
    birds: { n: [14, 34], size: [1.7, 2.7], v: [34, 46], near: 7, turn: 2.2, pace: .3, tone: '#b9dcd2', every: [13, 26] },
    fish: { n: [26, 58], size: [1.3, 2.5], v: [15, 24], near: 5, turn: 3.6, pace: .45, tones: ['#5fb4d8', '#d8fbff'], shoals: 3 },
  };
  function createFauna({ A, E }) {
    let kind = '', flies = [], flocks = [], wait = 3, was = 0;
    const make = (K, x, y, a, n) => { const v = any$1(...K.v), pace = K.pace * any$1(.8, 1.2); return { x, y, a, v, pace, goal: a, next: 0, deep: random$3(), all: Array.from({ length: n }, () => ({ x: x + any$1(-26, 26), y: y + any$1(-16, 16), a, s: any$1(...K.size), room: any$1(.55, 1.7), f: random$3() * 6, lit: 0 })) }; };
    // One step of a flock. `keep`: from what height to what height it goes; `scare`: where the ship is, in its layer.
    function fly(F, K, dt, keep, scare, calm) {
      if ((F.next -= dt) <= 0) { F.next = any$1(.8, 2.6); F.goal = (cos$7(F.a) < 0 ? PI$2 : 0) + any$1(-1, 1) * calm; if (calm > .9 && random$3() < .22) F.goal += PI$2; } if (F.y < keep[0]) F.goal = cos$7(F.a) < 0 ? PI$2 - .5 : .5; if (F.y > keep[1]) F.goal = cos$7(F.a) < 0 ? PI$2 + .5 : -0.5;
      const d0 = atan2$2(sin$8(F.goal - F.a), cos$7(F.goal - F.a)); F.a += max$8(-K.turn * .4 * dt, min$8(K.turn * .4 * dt, d0)); F.x += cos$7(F.a) * F.v * dt; F.y += sin$8(F.a) * F.v * dt;
      for (const b of F.all) {
        let u = 0, w = 0, ax = 0, ay = 0; for (const o of F.all) { if (o === b) continue; const dx = b.x - o.x, dy = b.y - o.y, d = dx * dx + dy * dy; if (d > 900) continue; ax += cos$7(o.a); ay += sin$8(o.a); const near = K.near * b.room; if (d < near * near * 4) { const q = near / (d + 1); u += dx * q; w += dy * q; } }
        const cx = F.x - b.x, cy = F.y - b.y, far = hypot$4(cx, cy) || 1, pull = min$8(1.6, far / 26); let gx = u * 1.3 + ax * .12 + cos$7(F.a) * 1.1 + cx / far * pull, gy = w * 1.3 + ay * .12 + sin$8(F.a) * 1.1 + cy / far * pull, haste = 1; if (scare) { const sx = b.x - scare[0], sy = b.y - scare[1], s = hypot$4(sx, sy) || 1; if (s < 60) { gx += sx / s * 5; gy += sy / s * 5; haste = 2.4; } }
        const go = atan2$2(gy, gx), d = atan2$2(sin$8(go - b.a), cos$7(go - b.a)), step = max$8(-K.turn * haste * dt, min$8(K.turn * haste * dt, d)); b.a += step; b.lit += (min$8(1, Math.abs(step) / dt / K.turn) - b.lit) * min$8(1, dt * 7); const v = F.v * (1 + .5 * (pull - .5)) * haste; b.x += cos$7(b.a) * v * dt; b.y += sin$8(b.a) * v * dt; b.f += dt * (7 + v * .12);
      }
    }
    const layer = (F, cam) => cam * F.pace, inside = (F, cam, W, more) => { const x = F.x - layer(F, cam); return x > -more && x < W + more; };
    return {
      // Behind the walls. `cam`: where the screen begins; `ship`: where it is on it; `z`: pixels for each unit.
      back(what, { cam, W, H, time, ship, z }) {
        const now = what === 'forest' ? 'birds' : 'fish', K = KINDS[now], dt = max$8(0, min$8(.05, time - was)); was = time; if (kind !== what) { kind = what; flocks = []; flies = []; wait = 2.5; }
        if (now === 'birds') { if ((wait -= dt) <= 0) { wait = any$1(...K.every); const way = random$3() < .65 ? -1 : 1, F = make(K, 0, H * any$1(.16, .5), way < 0 ? PI$2 : 0, Math.round(any$1(...K.n))), x = layer(F, cam) + (way < 0 ? W + 50 : -50); for (const b of F.all) b.x += x - F.x; F.x = x; flocks.push(F); } }
        else while (flocks.length < K.shoals) { const a = random$3() < .5 ? PI$2 : 0, F = make(K, 0, H * any$1(.25, .72), a, Math.round(any$1(...K.n))), x = layer(F, cam) + any$1(0, W); for (const b of F.all) b.x += x; F.x = x; flocks.push(F); }
        flocks = flocks.filter(F => inside(F, cam, W, now === 'birds' ? 90 : 1e9)); A.save(); A.lineCap = 'round'; A.lineJoin = 'round';
        for (const F of flocks) {
          // A shoal that the screen leaves behind comes back by the other side: the sea is full of them.
          const c = layer(F, cam); if (now === 'fish' && !inside(F, cam, W, 130)) { const to = c + (F.x - c < 0 ? W + 110 : -110); for (const b of F.all) b.x += to - F.x; F.x = to; F.y = H * any$1(.25, .72); }
          if (dt) fly(F, K, dt, now === 'birds' ? [H * .1, H * .55] : [H * .2, H * .8], now === 'fish' && ship ? [ship[0] + c, ship[1]] : null, now === 'birds' ? .3 : 1);
          if (now === 'birds') { A.strokeStyle = K.tone; A.globalAlpha = .4 + F.deep * .28; A.lineWidth = .74; A.beginPath(); for (const b of F.all) { const s = b.s, up = sin$8(b.f) * s * .75, x = b.x - c, y = b.y; A.moveTo(x - s, y - up); A.quadraticCurveTo(x - s * .4, y - s * .35 - up * .3, x, y); A.quadraticCurveTo(x + s * .4, y - s * .35 - up * .3, x + s, y - up); } A.stroke(); continue; }
          // The side of a fish shines when it turns.
          for (const lit of [0, 1]) for (const [k, a] of [[A, .5 + F.deep * .3], [E, lit ? .55 : .12]]) { k.globalAlpha = a; k.fillStyle = K.tones[lit]; k.beginPath(); for (const b of F.all) { if (b.lit > .42 !== !!lit) continue; const s = b.s * (.8 + F.deep * .5), co = cos$7(b.a), si = sin$8(b.a), x = b.x - c, y = b.y, tail = sin$8(b.f * 1.6) * .3, p = (u, v) => [x + (co * u - si * v) * s, y + (si * u + co * v) * s]; k.moveTo(...p(1, 0)); k.lineTo(...p(.1, -0.34)); k.lineTo(...p(-0.65, 0)); k.lineTo(...p(-1.1, -0.34 + tail)); k.lineTo(...p(-1.1, .34 + tail)); k.lineTo(...p(-0.65, 0)); k.lineTo(...p(.1, .34)); k.closePath(); } k.fill(); k.globalAlpha = 1; }
        }
        A.restore();
      },
      // In front of them: the fireflies. Each one goes about by itself, lights up now and then, and flies away if the ship comes near.
      front({ cam, W, H, time, ship, moving, z }) {
        if (!flies.length) flies = Array.from({ length: 72 }, () => ({ x: cam + random$3() * W, y: H * (.12 + .8 * random$3()), vx: 0, vy: 0, a: random$3() * 6.28, f: random$3() * 6.28, w: any$1(.55, 1.5), near: any$1(.72, 1.08) }));
        const dt = moving ? 1 / 60 : 0, px = (z > 2.6 ? 2 : 1) / z; E.save(); E.globalCompositeOperation = 'lighter';
        for (const q of flies) {
          q.a += any$1(-1, 1) * 5 * dt; q.vx += (cos$7(q.a) * 13 - q.vx) * dt * 2; q.vy += (sin$8(q.a) * 11 - q.vy) * dt * 2; let x = q.x - cam * q.near; const span = W + 40; x = ((x + 20) % span + span) % span - 20; if (ship) { const dx = x - ship[0], dy = q.y - ship[1], d = hypot$4(dx, dy) || 1; if (d < 74) { q.vx += dx / d * 520 * dt; q.vy += dy / d * 520 * dt; } } q.x += q.vx * dt; q.y += q.vy * dt; if (q.y < H * .06) q.a = 1.57; if (q.y > H * .95) q.a = -1.57;
          const glow = max$8(0, sin$8(time * q.w * 2 + q.f)) ** 2.4; if (glow < .03) continue; const X = Math.round(x * z) / z, Y = Math.round(q.y * z) / z; E.globalAlpha = glow; E.fillStyle = '#f4ff9a'; E.fillRect(X, Y, px, px); E.globalAlpha = glow * .42; E.fillStyle = '#b8e84a'; E.fillRect(X - px, Y, px * 3, px); E.fillRect(X, Y - px, px, px * 3); E.globalAlpha = glow * .14; E.beginPath(); E.arc(X + px / 2, Y + px / 2, px * 3.4, 0, 7); E.fill();
        } E.restore();
      },
    };
  }

  // The mist on the ground of the ice stages and the blanket of dust of those of stone, as the author asked: whatever goes through it moves it, as air does. It is a small fluid (velocity and density on a grid, without pressure left over), so that it opens in front of a ship, turns behind it and closes again.
  const { min: min$7, max: max$7, abs: abs$5, exp: exp$1, floor: floor$4, ceil: ceil$2, hypot: hypot$3} = Math, CELL$1 = 4, ROWS = 62, HIGH$3 = CELL$1 * ROWS;
  // `tone`; `thick`: how much of what is behind it hides, at most; `own`: how bright it is without any light on it. It veils and never shines: the author does not want it bright. It lies in the low places, up to `lift` over them, and its top is as uneven as `wisp`; hills come out of it, with a thin veil (`film`) over them. `back`: how fast it comes back, in parts a second; `sink`: how fast what is raised falls; `wind`: how fast it goes by itself; `kick`: how much of it a ship raises when it goes low.
  const LOOKS$1 = {
    '05': { tone: [122, 146, 166], thick: .52, own: .4, lift: 86, wisp: 48, film: .22, back: .3, sink: 3, wind: -11, kick: 0 }, '04': { tone: [122, 106, 160], thick: .5, own: .4, lift: 86, wisp: 48, film: .22, back: .3, sink: 3, wind: 10, kick: 0 },
    '06': { tone: [124, 92, 78], thick: .44, own: .42, lift: 44, wisp: 30, film: .3, back: .2, sink: 13, wind: 7, kick: 1.5 }, '02': { tone: [134, 108, 76], thick: .44, own: .42, lift: 46, wisp: 32, film: .3, back: .2, sink: 13, wind: -7, kick: 1.5 },
  };
  const PLAIN = .8; // how much of it goes to the normals: from half on (shaders.js) they would count as those of a wall, with a hard edge
  const FRONT = .22, LOW$1 = 44, EVEN = 16; // `FRONT`: of it, how much is in front of the ships; and how far the low places are looked for, and how much its top is evened, in cells
  function createMist({ A, Nn, E, window: window_ }) {
    let art = '', of = null, cols = 0, x0 = 0, u, v, d, a, b, q, p, dv, solid, goal, last = new WeakMap(), land = new Map(), pic = null, flat = null, dim = null, was = 0, shocks = []; const top = rules.CY + rules.HALF - HIGH$3;
    const at = (l, n) => l.subarray(n * cols, n * cols + cols);
    function begin(g, wide, X0) { cols = wide; x0 = floor$4(X0 / CELL$1) - 3; of = g.world.lane; art = of.theme.art; land.clear(); const n = cols * ROWS; [u, v, d, a, b, q, p, dv, goal] = Array.from({ length: 9 }, () => new Float32Array(n)); solid = new Uint8Array(n); const { tone, own } = LOOKS$1[art], sheet = c => { const s = canvas(cols, ROWS), k = s.getContext('2d'), q = k.createImageData(cols, ROWS); for (let i = 0; i < n; i++) q.data.set(c, i * 4); return { s, k, q }; }; pic = sheet(tone); flat = sheet([128, 128, 255]); dim = sheet(tone.map(v => v * own)); for (let i = 0; i < cols; i++) column(g, i); aim(0); d.set(goal); last = new WeakMap(); }
    // The ground under each column, and the height of the low places near it.
    const deep = [], ground = (g, k) => { let y = land.get(k); if (y === undefined) { if (land.size > 6000) land.clear(); land.set(k, y = rules.edge(g.world, (k + .5) * CELL$1, 1)); } return y; };
    const lowest = (g, k) => { const n = floor$4(k / 4) * 4, key = 'low' + n; let y = land.get(key); if (y === undefined) { y = 0; for (let j = -LOW$1; j <= LOW$1; j += 2) y = max$7(y, ground(g, n + j)); land.set(key, y); } return y; };
    function column(g, i) { const y = ground(g, x0 + i); let sum = 0, foot = y; for (let j = -7; j <= 7; j++) foot = max$7(foot, ground(g, x0 + i + j)); /* `foot`: under what leans out there is air */ for (let k = -EVEN; k < EVEN; k++) sum += lowest(g, x0 + i + k); deep[i] = [y, min$7(sum / EVEN / 2, top + HIGH$3 - 26), foot]; for (let r = 0; r < ROWS; r++) solid[r * cols + i] = top + (r + .5) * CELL$1 > foot + 5 ? 1 : 0; }
    // Where it wants to be: banks with clear places between them, that go slowly with the wind.
    function aim(t) {
      const L = LOOKS$1[art], field = (x, y) => soft[(floor$4(y) & N - 1) * N + (floor$4(x) & N - 1)], sharp = (v, a, b) => { const q = max$7(0, min$7(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
      for (let i = 0; i < cols; i++) { const [y, low, foot] = deep[i], x = (x0 + i) * CELL$1 - t * L.wind, m = field(x * .34, 37), peak = low - L.lift - (m - .5) * 2.4 * L.wisp; for (let r = 0; r < ROWS; r++) { const h = top + (r + .5) * CELL$1, bank = sharp(field(x * .42 + h * .2, h * .95 + t * 1.6), .34, .62), over = y - h, pool = sharp(h, peak, peak + L.lift * 1.1) * (1 - .4 * sharp(h - foot, 0, 34)), film = L.film * exp$1(-(((over - 3) / 11) ** 2)); goal[r * cols + i] = max$7(pool * (.3 + 1.2 * bank), film * (.2 + bank)); } }
    }
    // The grid goes with the screen, a whole cell each time.
    function follow(g, X0) { const to = floor$4(X0 / CELL$1) - 3, n = to - x0; if (!n) return; if (abs$5(n) >= cols) { begin(g, cols, X0); return; } x0 = to; for (const l of [u, v, d, p, solid]) for (let r = 0; r < ROWS; r++) { const row = at(l, r); if (n > 0) { row.copyWithin(0, n); row.fill(0, cols - n); } else { row.copyWithin(-n, 0); row.fill(0, 0, -n); } } if (n > 0) { deep.splice(0, n); for (let i = cols - n; i < cols; i++) column(g, i); } else { deep.length = cols; deep.unshift(...Array(-n)); deep.length = cols; for (let i = 0; i < -n; i++) column(g, i); } fresh = n > 0 ? [cols - n, cols] : [0, -n]; }
    let fresh = null;
    // Something of radius `r` that goes from one point to another in `dt`: it drags the air with it and pushes away what is in front.
    function push(xa, ya, xb, yb, r, k, dt) {
      if (max$7(ya, yb) < top - r || xb < x0 * CELL$1 - r || xb > (x0 + cols) * CELL$1 + r) return; const dx = xb - xa, dy = yb - ya, far = hypot$3(dx, dy); if (far > 260) return; const vx = max$7(-420, min$7(420, dx / dt)) * k, vy = max$7(-420, min$7(420, dy / dt)) * k, n = max$7(1, ceil$2(far / (CELL$1 * 1.4))), R = r / CELL$1;
      for (let s = 1; s <= n; s++) { const cx = (xa + dx * s / n) / CELL$1 - x0 - .5, cy = (ya + dy * s / n - top) / CELL$1 - .5; for (let j = max$7(0, floor$4(cy - R * 1.6)); j <= min$7(ROWS - 1, cy + R * 1.6); j++) for (let i = max$7(0, floor$4(cx - R * 1.6)); i <= min$7(cols - 1, cx + R * 1.6); i++) { const ex = i - cx, ey = j - cy, w = exp$1(-(ex * ex + ey * ey) / (R * R)) / n ** .5, m = j * cols + i, e = hypot$3(ex, ey) || 1, out = min$7(60, (abs$5(vx) + abs$5(vy)) * .16) * w; u[m] += (vx - u[m]) * w * .8 + ex / e * out; v[m] += (vy - v[m]) * w * .8 + ey / e * out; } }
    }
    // A ship that goes low raises the dust that lies under it.
    function raise(o, k) { const c = floor$4(o.x / CELL$1 - x0); for (let i = max$7(0, c - 12); i <= min$7(cols - 1, c + 12); i++) { const y = deep[i][0], near = 1 - (y - o.y) / 84; if (near <= 0 || y < o.y) continue; const q = (i - c) / 6, w = near * exp$1(-q * q) * (.35 + 1.3 * Math.random()) * k, low = min$7(ROWS - 1, floor$4((y - top) / CELL$1)); for (let r = max$7(0, low - 4); r <= low; r++) { const m = r * cols + i; d[m] += w * 1.7; v[m] -= w * 120; u[m] += q * w * 150; } } }
    // The air is never still: slow turns, of the size of a ship and larger, that draw it out into threads.
    function stir(t, dt) { const k = 26 * dt; for (let r = 0, m = 0; r < ROWS; r++) for (let i = 0; i < cols; i++, m++) { const x = (x0 + i) * CELL$1 * .5 + 7 * t, y = (top + r * CELL$1) * .5 + 40, o = (x | 0) & N - 1, q = ((y | 0) & N - 1) * N, c = soft[q + o]; u[m] += (soft[(((y | 0) + 3) & N - 1) * N + o] - c) * k * 9; v[m] -= (soft[q + (o + 3 & N - 1)] - c) * k * 9; } }
    const carried = (from, to, dt, fall = 0) => { const s = dt / CELL$1; for (let r = 0, m = 0; r < ROWS; r++) for (let i = 0; i < cols; i++, m++) { const x = max$7(0, min$7(cols - 1.001, i - u[m] * s)), y = max$7(0, min$7(ROWS - 1.001, r - (v[m] + fall) * s)), i0 = x | 0, r0 = y | 0, fx = x - i0, fy = y - r0, o = r0 * cols + i0; to[m] = (from[o] * (1 - fx) + from[o + 1] * fx) * (1 - fy) + (from[o + cols] * (1 - fx) + from[o + cols + 1] * fx) * fy; } };
    // What comes into a cell has to leave it: this is what makes the turns behind whatever goes through.
    function settle() {
      for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) dv[m] = (u[m + 1] - u[m - 1] + v[m + cols] - v[m - cols]) * .5; for (let n = 0; n < 9; n++) { for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) p[m] = (p[m - 1] + p[m + 1] + p[m - cols] + p[m + cols] - dv[m]) * .25; }
      for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) { u[m] -= (p[m + 1] - p[m - 1]) * .5; v[m] -= (p[m + cols] - p[m - cols]) * .5; if (solid[m]) { u[m] *= .82; v[m] *= .6; } }
    }
    function movers(g, dt) {
      const seen = (o, r, k) => { const w = last.get(o); if (w) push(w[0], w[1], o.x, o.y, r, k, dt); if (w) { w[0] = o.x; w[1] = o.y; } else last.set(o, [o.x, o.y]); }, low = top - 40, L = g.lane, p0 = g.player; if (!(L.down > 0)) { const w = last.get(p0), { kick } = LOOKS$1[art]; if (kick && w) raise(p0, min$7(2.4, .5 + hypot$3(p0.x - w[0], p0.y - w[1]) / dt / 110) * kick * dt); seen(p0, 21, .85); }
      for (const f of g.foes) if (f.y > low && !f.gone) seen(f, f === L.boss ? 70 : 17, .7); let n = 0; for (const s of g.shots) if (s.y > low && n++ < 40) seen(s, 9 + (s.wide ? s.r * .6 : 0), .42); n = 0; for (const s of g.bullets) if (s.y > low && n++ < 40) seen(s, 9, .6); for (const o of g.world.wheels || []) if (abs$5(o.x - p0.x) < g.view.w * 2) for (const k of [-1, 1]) push(o.x + k * 26 - 3, o.y, o.x + k * 26 + 3 * o.turn, o.y - k * 8 * o.turn, 24, .16, dt);
      for (const s of shocks) for (let j = max$7(0, floor$4((s.y - top - s.r) / CELL$1)); j < min$7(ROWS, (s.y - top + s.r) / CELL$1); j++) for (let i = max$7(0, floor$4((s.x - s.r) / CELL$1 - x0)); i < min$7(cols, (s.x + s.r) / CELL$1 - x0); i++) { const ex = (x0 + i + .5) * CELL$1 - s.x, ey = top + (j + .5) * CELL$1 - s.y, e = hypot$3(ex, ey) || 1; if (e > s.r) continue; const k = (1 - e / s.r) * s.v, m = j * cols + i; u[m] += ex / e * k; v[m] += ey / e * k; } shocks.length = 0;
    }
    const show = u => { const { X0, Y0 } = window_(); for (const [k, c] of [[A, pic], [Nn, flat], [E, dim]]) { k.save(); k.globalAlpha = u; k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high'; k.drawImage(c.s, x0 * CELL$1 - X0, top - Y0, cols * CELL$1, HIGH$3); k.restore(); } };
    return {
      // Something bursts there.
      shock(x, y, r) { if (of && y + r * 4 > top && shocks.length < 12) shocks.push({ x, y, r: min$7(150, 34 + r * 4), v: min$7(420, 120 + r * 11) }); },
      draw(g, time, moving) {
        const { X0, W } = window_(), look = g.world.lane.theme.art; if (!LOOKS$1[look]) return; const wide = ceil$2(W / CELL$1) + 8, L = LOOKS$1[look]; if (of !== g.world.lane || cols !== wide || art !== look) begin(g, wide, X0); follow(g, X0); const dt = min$7(1 / 30, max$7(0, time - was)); was = time;
        if (moving && dt > .001) {
          aim(time); if (fresh) { for (let r = 0; r < ROWS; r++) for (let i = fresh[0]; i < fresh[1]; i++) d[r * cols + i] = goal[r * cols + i]; fresh = null; } movers(g, dt); stir(time, dt); settle(); carried(u, a, dt); carried(v, b, dt); const slow = exp$1(-0.9 * dt); for (let m = 0; m < a.length; m++) { u[m] = a[m] * slow; v[m] = b[m] * slow; }
          carried(d, q, dt, L.sink); const k = L.back * dt; for (let m = 0; m < q.length; m++) { const w = goal[m] - q[m]; d[m] = q[m] + w * (w > 0 ? k : k * 1.5); }
          for (let r = 0, m = 0; r < ROWS; r++) { const f = min$7(1, r / 8); for (let i = 0; i < cols; i++, m++) { const w = 255 * L.thick * (1 - exp$1(-1.7 * max$7(0, d[m]))) * f; pic.q.data[m * 4 + 3] = dim.q.data[m * 4 + 3] = w; flat.q.data[m * 4 + 3] = w * PLAIN; } } for (const { k, q } of [pic, flat, dim]) k.putImageData(q, 0, 0);
        }
        show(1);
      },
      // What little of it there is in front of the ships: they are always well seen.
      over(g) { if (of === g.world.lane && LOOKS$1[art]) show(FRONT); },
    };
  }

  // The stage of the flesh on the screen, as in the viewer of its author (garganta.js): his three backdrops, one melting into the next, the threads and the blood behind, his pieces in the order in which he put them, what sways and what beats, his eyes, that follow the ship and blink, and the heart with what holds it.
  // The pieces and where each one is come from rules/gullet.js. Each one is painted once at its size and in its place in the pixels of this screen, and then only copied.
  const L0$2 = rules.LANE_X * rules.TILE, TOP$2 = (rules.MID - data.LANE.half) * rules.TILE, HIGH$2 = data.LANE.half * rules.TILE * 2, U = data.FLESH.hall, RAD = Math.PI / 180, TAU$5 = 6.2832, { sin: sin$7, cos: cos$6, hypot: hypot$2, atan2: atan2$1, sqrt: sqrt$1, min: min$6, max: max$6, abs: abs$4, floor: floor$3 } = Math, sat$2 = v => max$6(0, min$6(1, v)), ease$4 = u => { u = sat$2(u); return u * u * (3 - 2 * u); }, mod$4 = (v, n) => (v % n + n) % n;
  // The backdrops: where in the way the second and the third come in, and how long it takes, in parts of the way. Over them, what makes the pieces stand out, down to the dark of the floor.
  const COMES = [[-1, .01], [.207, .16], [.575, .155]], SHADE = [[0, 'rgba(12,1,21,.58)'], [.46, 'rgba(25,1,21,.36)'], [.895, 'rgba(19,1,14,.32)'], [.94, '#2b0310'], [1, '#13050a']];
  // The eyes: how large the iris is, how far it turns, how much of the eye its lids leave open, and how much less the narrow one can look over its lid.
  const LOOK = { abierto: [.616, .665, .8], oblicuo: [.493, .508, .4], oseo: [.493, .508, .44], rasgado: [.395, .508, .17] }, SOCKETS = [.45, 3.8, 1.74];
  // What passes in front of all, in the shade, as in the other stages (strip.js, FORE), as large as the pictures allow. `show`: how much of it is seen over the lower edge.
  const FORE = { every: 640, pace: 1.5, show: [34, 96], tone: '#33070f', shade: .76, veil: 0, low: 130, of: ['cresta', 'costillas', 'pliegue', 'espina', 'sacro', 'laguna', 'haz'] };
  // What falls from the ceiling, in pieces too small to be drawn, and what is left where it falls.
  const CHIPS = { bone: ['#e8cfa8', '#c59a70', '#8f6a4c'], flesh: ['#a01c2c', '#6a0f1e', '#c9404a'] }, any = v => (Math.random() - .5) * v;
  function createGullet({ A, Nn, E, lamp, puff, window: window_, scale }) {
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let of = null, R = 0, cam = 0, wide = 0, made = new Map(), from = null;
    const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0$2 - X0, TOP$2 - Y0); k.imageSmoothingQuality = 'high'; };
    // ── A piece, painted once ── `a` as it is; `n`, flat, for it has its light already; `e`, what is brightest in it. What never moves is painted already turned.
    function paint(P, n, w, tilt) {
      const key = `${n}:${Math.round(w * R)}:${tilt.toFixed(3)}`; let q = made.get(key); if (q) return q; const p = data.GULLET.pieces[n], h = w * p.h / p.w, x = -p.at[0] * w, y = -p.at[1] * h, c = cos$6(tilt), s = sin$7(tilt), pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([u, v]) => [u * c - v * s, u * s + v * c]), x0 = floor$3(min$6(...pts.map(q => q[0])) * R) / R, y0 = floor$3(min$6(...pts.map(q => q[1])) * R) / R, W = Math.ceil((max$6(...pts.map(q => q[0])) - x0) * R) + 1, H = Math.ceil((max$6(...pts.map(q => q[1])) - y0) * R) + 1;
      const pic = (z, f) => { const o = canvas(W * z, H * z), k = o.getContext('2d'), put = () => { k.save(); k.imageSmoothingQuality = 'high'; k.scale(z * R, z * R); k.translate(-x0, -y0); k.rotate(tilt); k.drawImage(P.bare[n], x, y, w, h); k.restore(); }; put(); f?.(k, o, put); return o; };
      q = { x: x0, y: y0, w: W / R, h: H / R, a: pic(1), n: pic(.5, (k, o) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, o.width, o.height); }), e: pic(.5, (k, o, put) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) put(); k.fillStyle = GLOWS['03']; k.fillRect(0, 0, o.width, o.height); k.globalCompositeOperation = 'destination-in'; put(); }) }; made.set(key, q); return q;
    }
    // The sheet of what falls, flat and dark: it has its light already, and nothing in it shines.
    let sheets = null; const tinted = (i, l) => { if (sheets?.of !== i) { const flat = tone => { const c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; sheets = { of: i, n: flat('#8080ff'), e: flat('#000000') }; } return sheets[l]; };
    const near = v => Math.round(v * R) / R, still = o => !o.way, reach = o => o.reach ??= (o.tilt || o.way === 'sway' ? hypot$2(o.w / 2, rules.tall(o)) : o.w / 2) + 4;
    // Where a point of a piece is: `m`, how it is now.
    const spot = (o, m, u, v) => { const p = data.GULLET.pieces[o.n], w = o.w * m.k, h = w * p.h / p.w, x = (u - p.at[0]) * w, y = (v - p.at[1]) * h; return [o.x + cos$6(m.a) * x - sin$7(m.a) * y, o.y + sin$7(m.a) * x + cos$6(m.a) * y]; };
    function put(P, o, m) {
      const q = paint(P, o.n, o.w, still(o) ? o.tilt : 0); for (const [k, l] of LAYERS) { if (still(o)) { k.drawImage(q[l], near(o.x + q.x), near(o.y + q.y), q.w, q.h); continue; } k.save(); k.translate(o.x, o.y); k.rotate(m.a); k.scale(m.k, m.k); k.drawImage(q[l], q.x, q.y, q.w, q.h); k.restore(); }
    }
    // ── The eyes ── The iris goes over the ball as over a real one, flatter towards its edge; its pupil opens when the ship is far.
    let shut = 0; const disc = (k, x, y, r, tone) => { k.fillStyle = tone; k.beginPath(); k.arc(x, y, r, 0, TAU$5); k.fill(); };
    function eye(c, P, e, x, y, turn, ship, t) {
      const S = data.GULLET.skins[e.skin], r = e.d / 2, roll = e.roll + turn, rot = S.turn * RAD, [k, far, dh] = LOOK[e.skin], dx = (ship[0] - x) / U, dy = (ship[1] - y) / U, dist = hypot$2(dx, dy), way = atan2$1(dy, dx), sn = far * dist / hypot$2(275, dist); let off = sn * sqrt$1(1 - k * k); if (e.skin === 'rasgado') off /= 1 + 2.55 * abs$4(sin$7(way - roll - rot));
      const a = way - roll, wideOpen = sat$2((dist - 150) / 1000), tick = mod$4(t + e.phase, 5.83 + e.phase * .3), blink = max$6(ease$4((tick - .015) / .102) * (1 - ease$4((tick - .15) / .19)), shut); c.save(); c.translate(x, y); c.rotate(roll); c.scale(r, r); c.save(); c.beginPath(); if (e.socket) c.arc(0, 0, 1.055, 0, TAU$5); else for (const [u, v] of S.opening) c.lineTo(u * 1.022, v * 1.022); c.closePath(); c.clip();
      c.fillStyle = '#28060e'; c.fillRect(-2, -2, 4, 4); c.save(); c.rotate(-roll); c.drawImage(P.bare.ojo, -1.16, -1.16, 2.32, 2.32); c.restore(); c.save(); c.rotate(a); c.translate(off, 0); c.scale(sqrt$1(1 - sn * sn), 1); c.rotate(-a - roll); c.drawImage(P.bare['ojo-iris'], -k, -k, 2 * k, 2 * k); disc(c, 0, 0, k * (.416 + .084 * (1 - wideOpen) + .02 * sin$7(t * 2.8 + e.phase)), '#100307'); c.restore();
      const dark = c.createRadialGradient(-0.08, -0.08, .22, 0, 0, 1.08); dark.addColorStop(0, 'rgba(63,0,11,.05)'); dark.addColorStop(.55, 'rgba(61,1,7,.14)'); dark.addColorStop(1, 'rgba(33,0,7,.92)'); c.fillStyle = dark; c.fillRect(-1.3, -1.3, 2.6, 2.6);
      c.save(); c.rotate(rot); const lid = c.createLinearGradient(0, -dh * .96, 0, dh); lid.addColorStop(0, 'rgba(33,0,9,.83)'); lid.addColorStop(.25, 'rgba(123,1,12,.06)'); lid.addColorStop(.72, 'rgba(163,20,20,.02)'); lid.addColorStop(1, 'rgba(45,0,6,.68)'); c.fillStyle = lid; c.fillRect(-1.5, -1.5, 3, 3); c.restore();
      c.save(); c.rotate(-roll); const hy = -min$6(.31, dh * .52); c.fillStyle = 'rgba(255,244,227,.8)'; c.beginPath(); c.ellipse(-0.306, hy, .13, .048, -0.6, 0, TAU$5); c.fill(); disc(c, -0.172, hy + .038, .044, 'rgba(255,254,247,.93)'); disc(c, .42, .18, .022, 'rgba(255,220,199,.8)'); c.restore();
      if (blink > 0) {
        c.save(); c.rotate(rot); for (const i of [-1, 1]) { const at = -(1.4 * dh + .39) * (1 - blink) + .02 + i * .08, flesh = P.bare.pliegue; c.save(); c.scale(1, -i); c.beginPath(); c.moveTo(-1.36, -1.5); c.lineTo(-1.36, .1); c.quadraticCurveTo(0, 2 * at, 1.36, .1); c.lineTo(1.36, -1.5); c.closePath(); c.clip(); c.fillStyle = '#380510'; c.fillRect(-2, -2, 4, 4); c.drawImage(flesh, -3.18 + i * .12, at - 2.61, 8.32, 8.32 * flesh.height / flesh.width); const s = c.createLinearGradient(0, at - .97, 0, at + .02); s.addColorStop(0, 'rgba(38,1,7,.4)'); s.addColorStop(.71, 'rgba(78,2,12,.14)'); s.addColorStop(1, 'rgba(27,0,7,.85)'); c.fillStyle = s; c.fillRect(-2, -2, 4, 4); c.restore(); }
        if (blink > .98) { c.strokeStyle = 'rgba(31,0,5,.95)'; c.lineWidth = .041; c.beginPath(); c.moveTo(-1.36, 0); c.quadraticCurveTo(0, -0.16, 1.36, 0); c.stroke(); } c.restore();
      }
      c.restore(); if (!e.socket) c.drawImage(P.bare['parpado-' + e.skin], -S.at[0] * S.w / S.r, -S.at[1] * S.h / S.r, S.w / S.r, S.h / S.r); c.restore();
    }
    // One that is on a piece never goes out of it: what falls out of its outline is cut. Its light is its own: the one of the flesh under it goes.
    let patch = null; function mounted(P, o, m, e, ship, t) {
      const [x, y] = spot(o, m, e.u, e.v), side = e.d * 3.1, px = min$6(512, Math.ceil(side * R)), z = px / side; if (!patch) patch = canvas(512, 512); const c = patch.getContext('2d'), q = paint(P, o.n, o.w, 0); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, 512, 512); c.imageSmoothingQuality = 'high'; c.scale(z, z); c.translate(side / 2 - x, side / 2 - y); eye(c, P, e, x, y, m.a, ship, t);
      c.globalCompositeOperation = 'destination-in'; c.translate(o.x, o.y); c.rotate(m.a); c.scale(m.k, m.k); c.drawImage(q.a, q.x, q.y, q.w, q.h); A.drawImage(patch, 0, 0, px, px, x - side / 2, y - side / 2, side, side); E.save(); E.globalCompositeOperation = 'destination-out'; E.drawImage(patch, 0, 0, px, px, x - side / 2, y - side / 2, side, side); E.restore(); lamp(x + L0$2, y + TOP$2, e.d * 2.4, [.9, .7, .6], .45);
    }
    function sockets(P, o, m, ship, t) { const p = data.GULLET.pieces[o.n]; for (const [j, [x, y, r]] of p.orbits.entries()) { const [u, v] = spot(o, m, x / p.w, y / p.h), e = { skin: 'abierto', socket: true, d: 2.08 * r * o.w * m.k / p.w, roll: 0, phase: SOCKETS[j] }; eye(A, P, e, u, v, m.a, ship, t); disc(Nn, u, v, e.d * .52, '#8080ff'); disc(E, u, v, e.d * .52, '#000'); } }
    // ── What is behind ──
    const glow = (() => { const c = canvas(32, 32), k = c.getContext('2d'), g = k.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,66,34,.5)'); g.addColorStop(1, 'rgba(63,5,16,0)'); k.fillStyle = g; k.fillRect(0, 0, 32, 32); return c; })();
    // It goes with the ship, so when the screen shakes it has to be told, or it would stay still behind all the rest.
    function panorama(P, L, time) {
      const u = cam / max$6(1, data.LANE.length * rules.TILE - wide), all = COMES.map(([a, w]) => ease$4((u - a) / w)); A.fillStyle = '#230714'; A.fillRect(cam - 20, -20, wide + 40, HIGH$2 + 40);
      for (let j = 0; j < 3; j++) { if (all[j] < .002 || all[j + 1] === 1) continue; const i = P.bare[data.GULLET.far[L.theme.far?.[j] ?? j]], h = max$6(HIGH$2 + 24, (wide + 40) * i.height / i.width), w = h * i.width / i.height; A.globalAlpha = all[j]; A.drawImage(i, cam - 12 - (w - wide - 24) * sat$2((u - .3 * j) * 2.6), (HIGH$2 - h) / 2, w, h); } A.globalAlpha = 1;
      const g = A.createLinearGradient(0, 0, 0, HIGH$2); for (const [v, c] of SHADE) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 20, -20, wide + 40, HIGH$2 + 40);
      // The red haze, the pollen and the small drops.
      A.fillStyle = '#ffb893'; const loop = wide + 40; for (let i = 0; i < 137; i++) { const l = i % 6, x = cam + mod$4(i * 164.83 * U + 19 * cos$6(i * 2.5 + time * .34) - cam * (.11 + .095 * l), loop) - 20, y = mod$4(i * 179.34 * U - time * (4 + l * 1.8) * U + 9 * cos$6(time * .62 + i * 7), HIGH$2), z = .5 + .5 * sin$7(i * 1.17 + time * .95); A.globalAlpha = .085 + z * .43; A.beginPath(); A.arc(x, y, (.81 + .21 * l) * U, 0, TAU$5); A.fill(); if (l === 5 && z > .77) { A.globalAlpha = 1; A.drawImage(glow, x - 4.6, y - 4.6, 9.2, 9.2); } } A.globalAlpha = 1;
    }
    // The threads that hold what floats, and the blood that drips from what hangs.
    function threads(list, t) {
      for (const o of list) {
        if (o.s === 2) { const k = o.w / data.GULLET.pieces[o.n].w; A.save(); A.translate(o.x, o.y); A.scale(k, k); A.strokeStyle = 'rgba(54,4,23,.5)'; for (let i = 0; i < 8; i++) { A.lineWidth = (i % 3 + 1) * 1.8; A.beginPath(); A.moveTo(-168 + i * 48, 0); A.bezierCurveTo(190 - i * 60, -95, 350 - i * 89, -220, 350 - i * 104, -HIGH$2 / 2 / k - 20); A.stroke(); } A.restore(); }
        if (o.way !== 'sway') continue; const [x, y] = spot(o, { a: rules.swing(o, t), k: 1 }, o.n === 'intestino' ? .43 : .5, .963), u = mod$4(t * .396 + o.phase * .35, 1), v = y + u * u * 764 * U; if (v >= HIGH$2) continue; A.save(); A.translate(x, v); A.scale(U, U * (1.2 + u * .88)); disc(A, 0, 0, 2.7, 'rgba(159,12,24,.8)'); disc(A, -0.95, -0.91, .73, '#ffd3b8'); A.restore();
      }
    }
    // What holds the heart: from the walls of its hall to the heart, that pulls from them.
    function vessels(P, heart, x0, t) { const m = { a: 0, k: beating(heart, t) }; A.save(); A.globalAlpha = .67; for (const l of data.GULLET.arena.links) { const x = x0 + l.from[0] * U, y = l.from[1] * U, [u, v] = spot(heart, m, ...l.to), i = P.bare[l.n], d = hypot$2(u - x, v - y), w = d * i.width / i.height; A.save(); A.translate(x, y); A.rotate(atan2$1(v - y, u - x) - Math.PI / 2); A.drawImage(i, -w / 2, 0, w, d); A.restore(); } A.restore(); }
    // When the screen shakes hard, what is beyond the way would be seen over its ceiling and under its floor: there, their own edge is repeated, as in a mirror.
    const hem = () => { const { Y0, W, H } = window_(), up = TOP$2 - Y0, down = Y0 + H - TOP$2 - HIGH$2; for (const [s, at, from] of [[up, 0, up], [down, H - down, H - down * 2]]) if (s > 0 && s < 24) for (const [k] of LAYERS) { k.save(); k.translate(0, at * 2 + s); k.scale(1, -1); k.drawImage(k.canvas, 0, from * R, W * R, s * R, 0, at, W, s); k.restore(); } };
    // The heart goes at the pace of its keeper, and at its own when it is left alone (rules/lane-heart.js). As it dies all the eyes close and the light goes: `shut`, from 0 to 1.
    let keeper = null, own = null; const beating = (o, t) => rules.grown$1(o, o.heart && ((own || keeper)?.clock) || t);
    const seen = {}, shades = new Map();
    return {
      // The stage is left.
      rest() { empty(made); empty(shades); free([sheets?.n, sheets?.e]); sheets = from = of = null; },
      event(e) {
        if (e.type === 'throb') return data.HEART.shake[0] + (data.HEART.shake[1] - data.HEART.shake[0]) * e.k; if (e.type !== 'scrapfall') return 0; const tones = CHIPS[e.kind], n = e.big ? 16 : 3;
        for (let i = 0; i < n; i++) puff({ look: 'chip', x: e.x + any(e.r * 1.6), y: e.y + any(e.r), vx: any(e.big ? 200 : 90), vy: -30 - Math.random() * (e.big ? 130 : 60), g: 330, life: .5 + Math.random() * .5, r: 1 + Math.random() * (e.big ? 2.8 : 1.3), c: tones[i % 3] });
        if (e.big) for (let i = 0; i < 12; i++) puff({ look: 'chip', x: e.x + any(e.r), y: e.y, vx: any(260), vy: -40 - Math.random() * 170, g: 420, life: .4 + Math.random() * .4, r: .8 + Math.random() * 1.4, c: '#8c0f1c' }); return e.big ? 3 : 0;
      }, grip() {}, bales() {},
      // The bones and the lumps that come loose: behind the ceiling while they come out of it, and then in front of all.
      scraps(g, P, moving, out) {
        const i = P.bare.escombros, list = g.lane.scraps; if (!i || !list?.length) return; for (const [k] of LAYERS) enter(k);
        for (const o of list) {
          const x = o.x - L0$2, y = o.y - TOP$2; if (abs$4(x - cam - wide / 2) > wide / 2 + 40) continue; const top = rules.ground(g.world, o.x, -1), clear = o.y - o.r > top - 2 || o.v < 0; if (clear !== out) continue; const [sx, sy, w, h] = data.SCRAPS[o.kind][o.n], z = o.r * 2.3 / max$6(w, h), wait = o.wait > 0 && o.big;
          if (wait && moving && Math.random() < .5) puff({ look: 'chip', x: o.x + any(o.r * 1.8), y: top + 3, vx: any(26), vy: 40 + Math.random() * 90, g: 260, life: .7, r: .8 + Math.random() * 1.6, c: CHIPS[o.kind][floor$3(Math.random() * 3)] });
          for (const [k, l] of LAYERS) { k.save(); k.translate(x + (wait ? any(3) : 0), y); k.rotate(o.a); k.scale(o.flip ? -z : z, z); k.imageSmoothingQuality = 'high'; k.drawImage(l === 'a' ? i : tinted(i, l), sx, sy, w, h, -w / 2, -h / 2, w, h); k.restore(); } if (o.big) lamp(o.x, o.y, 74, [1.1, .7, .6], .5);
        }
        for (const [k] of LAYERS) k.restore();
      },
      back(g, P, time) {
        const { X0, W } = window_(), L = g.world.lane, z = scale(); if (from !== P || R !== z) { empty(made); empty(shades); from = P; R = z; } if (of !== L) { of = L; for (const k in seen) delete seen[k]; } cam = X0 - L0$2; wide = W; keeper = L.heart ? g.lane.boss : null; own = L.heart ? g.lane.heart : null; shut = 1 - (L.life ?? 1); const t = L.t || 0;
        enter(A); A.save(); A.translate(-max$6(-11, min$6(11, window_().jolt || 0)), 0); panorama(P, L, time); A.restore(); const list = L.items.filter(o => abs$4(o.x - cam - wide / 2) < wide / 2 + reach(o) + 60); threads(list, t); const heart = L.heart && !own?.gone && list.find(o => o.heart); if (heart) vessels(P, heart, L.heart.x, t); A.restore();
      },
      walls(g, P, time, moving, veil) {
        const L = g.world.lane, t = L.t || 0, ship = [g.player.x - L0$2, g.player.y - TOP$2]; for (const [k] of LAYERS) enter(k); let ahead = 0;
        for (const o of L.items) { if (o.heart && own?.gone) continue; const d = abs$4(o.x - cam - wide / 2) - wide / 2 - reach(o); if (d > 0) { if (!ahead && d < 420 && o.x > cam) { const n = made.size; paint(P, o.n, o.w, still(o) ? o.tilt : 0); ahead += made.size - n; } continue; } const m = { a: rules.swing(o, t), k: beating(o, t) }; if (o.n === 'triada') sockets(P, o, m, ship, time); put(P, o, m); for (const e of o.eyes) mounted(P, o, m, e, ship, time); }
        const heart = keeper && !own?.gone && L.items.find(o => o.heart); if (heart) { const c = (own || keeper).clock || t; if (own?.flash > 0) { const q = paint(P, heart.n, heart.w, 0), k = rules.grown$1(heart, c); E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .34; E.translate(heart.x, heart.y); E.scale(k, k); E.drawImage(q.a, q.x, q.y, q.w, q.h); E.restore(); } lamp(heart.x + L0$2, HIGH$2 - rules.tall(heart) * .55 + TOP$2, 210, own?.flash > 0 ? [2.2, .9, .7] : [1.5, .5, .4], (.35 + .6 * min$6(1, rules.pulse(c + heart.phase))) * (1 - shut)); }
        if (shut > 0) for (const [k, tone, most] of [[A, '#0b0209', .42], [E, '#000', .7]]) { k.save(); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = most * shut; k.fillStyle = tone; k.fillRect(cam - 20, -20, wide + 40, HIGH$2 + 40); k.restore(); }
        for (const [k] of LAYERS) k.restore(); hem(); veil?.();
      },
      fore(g, P) {
        const L = g.world.lane, far = cam * FORE.pace, stop = (data.LANE.stop * rules.TILE - g.view.w * 2) * FORE.pace, under = L.top + L.high * 5 - FORE.low, risks = [g.player, ...g.foes, ...[...g.world.mounts, ...g.world.claws].filter(o => o.side > 0)].filter(o => o.y > under).map(o => o.x - L0$2);
        for (let j = floor$3((far - 700) / FORE.every); j * FORE.every < far + wide; j++) {
          const at = j * FORE.every + 300 * mod$4(sin$7(j * 12.9898 + L.seed) * 43758.5453, 1); if (j < 1 || at > stop) continue; const n = FORE.of[mod$4(j * 3 + L.seed, FORE.of.length)], p = data.GULLET.pieces[n], w = p.w * data.FLESH.most, h = p.h * data.FLESH.most, x = cam + at - far; if (x > cam + wide || x + w < cam) continue; let i = shades.get(n); if (!i) { const flat = (tone, a) => { const c = canvas(w * R, h * R), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(P.bare[n], 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = a; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; shades.set(n, i = { a: flat(FORE.tone, FORE.shade), n: flat('#8080ff', 1) }); }
          const y = HIGH$2 - FORE.show[0] - (FORE.show[1] - FORE.show[0]) * mod$4(j * .618, 1), gap = min$6(999, ...risks.map(q => abs$4(q - x - w / 2) - w / 2)), goal = FORE.veil + (1 - FORE.veil) * sat$2((gap - 10) / 70), u = seen[j] = (seen[j] ?? goal) + (goal - (seen[j] ?? goal)) * .09; for (const [k, way, c] of [[A, 'source-over', i.a], [Nn, 'source-over', i.n], [E, 'destination-out', i.a]]) { enter(k); k.globalAlpha = u; k.globalCompositeOperation = way; k.drawImage(c, x, y, w, h); k.restore(); }
        }
      },
    };
  }

  // The stage of the sky city on the screen, as in the viewer of its author (cenit.js): his three backdrops, his towers joined by walkways, the rail with its trains and the small traffic, all of it in the haze; then his buildings, at half the size of his viewer (rules/zenith.js), with their lights, and in front of all the walkway.
  // Nothing flies behind as if it could be met, as the author asked: a train is either on its rail, far away, or the one that crosses the screen, and that one hurts (rules/lane-trains.js).
  const L0$1 = rules.LANE_X * rules.TILE, TOP$1 = (rules.MID - data.LANE.half) * rules.TILE, HIGH$1 = data.LANE.half * rules.TILE * 2, K$1 = data.CITY.k, F = data.CITY.far, WIDE$4 = data.CITY.step * K$1, TAU$4 = 6.2832, { sin: sin$6, cos: cos$5, min: min$5, max: max$5, floor: floor$2, ceil: ceil$1, round: round$2, abs: abs$3 } = Math, mod$3 = (v, n) => (v % n + n) % n, sat$1 = v => max$5(0, min$5(1, v));
  // The air over each backdrop, from top to bottom, and the haze between the city that is far and the one that is near.
  const AIR$1 = { bahia: ['rgba(7,36,65,.045)', 'rgba(17,44,74,.32)'], transbordo: ['rgba(6,23,48,.58)', 'rgba(7,29,55,.54)'], centro: ['rgba(7,36,65,.045)', 'rgba(26,35,75,.32)'] }, LOW = 'rgba(9,24,52,.56)', HAZE = [[0, 'rgba(6,23,47,.04)'], [.26, 'rgba(18,45,73,.27)'], [.5, 'rgba(13,37,58,.2)'], [1, 'rgba(6,26,52,.6)']], MIST = { bahia: 'rgba(23,58,87,.23)', centro: 'rgba(25,41,75,.22)' };
  // Which towers are joined, and how high up; the rail of each time of day; how much slower than the walls each plane goes.
  const JOINS = [[0, 1, 700], [1, 2, 737], [2, 3, 643], [3, 4, 744], [4, 5, 493], [5, 6, 604], [6, 7, 716], [7, 8, 537], [8, 9, 639], [9, 10, 541], [10, 11, 458], [11, 12, 522], [12, 13, 726], [13, 14, 674], [14, 15, 547]], RAIL = { bahia: 728, transbordo: 754, centro: 689 }, PACE$1 = { towers: .432, rail: .63, cars: .27 };
  // Where each building shines, as in the viewer: across, down, how wide, blue or amber, and when.
  const SHINES = {
    hexagono: [[.69, .355, .107, 1, .3], [.5, .825, .055, 0, 0]], turbina: [[.424, .78, .08, 1, .77], [.342, .54, .04, 0, 0]], bobina: [[.508, .72, .15, 1, .4], [.443, .956, .04, 0, 0], [.58, .954, .04, 0, .12]], terminal: [[.297, .565, .043, 0, .1]], estacion: [[.221, .9, .1, 1, 0], [.497, .95, .1, 1, .4], [.784, .9, .1, 1, .8]], gemelas: [[.295, .32, .053, 0, .51]], hangar: [[.49, .261, .071, 0, 1.1]],
  };
  const LAMPS = [.106, .357, .639, .891], SIDE$2 = [[37, 0], [37, 75], [18, 94], [18, 325], [32, 339], [32, 425], [20, 437], [20, 592], [48, 620], [48, 698], [16, 730], [16, 810], [39, 833], [39, 960], [0, 960]], STEEL = [[0, '#091830'], [.11, '#172a46'], [.28, '#55677f'], [.35, '#253d54'], [.47, '#112944'], [.72, '#142d4b'], [.8, '#41576b'], [1, '#0e2032']];
  function createZenith({ A, Nn, E, lamp, puff, window: window_, scale }) {
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let R = 0, of = null, from = null, cam = 0, wide = 0; const slabs = new Map(), small = new Map();
    const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0$1 - X0, TOP$1 - Y0); k.imageSmoothingQuality = 'high'; };
    const bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(64, 64), k = q.getContext('2d'), z = k.createRadialGradient(32, 32, 0, 32, 32, 32); z.addColorStop(0, `rgba(${c},1)`); z.addColorStop(1, `rgba(${c},0)`); k.fillStyle = z; k.fillRect(0, 0, 64, 64); return q; })();
    // A light of the viewer: a flat glow and a thinner one, brighter, over it.
    const shine = (k, x, y, r, t, a = 1, blue = false) => { const n = a * (.63 + .29 * sin$6(t * 3)); k.save(); k.globalCompositeOperation = 'lighter'; for (const [c, w, h, u] of blue ? [['30,151,248', 1, .48, .8], ['136,234,255', 1.6, .077, 1]] : [['255,91,5', 1, .48, .8], ['255,174,66', 1.6, .077, 1]]) { k.globalAlpha = min$5(1, n * u); k.drawImage(bulb(c), x - r * w, y - r * w * h, r * w * 2, r * w * h * 2); } k.restore(); };
    // A picture made small once for this screen, for what is far: `w`, in units.
    const lesser = (P, n, w) => { const id = n + ':' + round$2(w * R); let c = small.get(id); if (!c) { const i = P.bare[n]; c = canvas(w * R, w * R * i.height / i.width); const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, c.width, c.height); small.set(id, c); } return c; };
    const high = (n, w) => w * data.ZENITH.pieces[n].h / data.ZENITH.pieces[n].w, put = (P, n, x, y, w) => { if (x < cam + wide && x + w > cam) A.drawImage(lesser(P, n, w), x, y, w, high(n, w)); }, foot = (P, n, x, y, w) => put(P, n, x, y - high(n, w), w);
    const Y = y => HIGH$1 - (data.CITY.deep - y) * F; // a height of the viewer, in what is far: it has its foot where the ground is
    // ── What is behind ── Each time of day from where it begins to where it ends, with its own backdrop.
    function panorama(P, q) {
      const i = P.bare[q.mood], h = HIGH$1 * 1.05, w = h * i.width / i.height, u = sat$1((cam - q.from + wide * .42) / (q.to - q.from - wide * .16)); A.drawImage(i, cam - 12 - max$5(0, w - wide - 24) * u, -HIGH$1 * .022, max$5(w, wide + 24), h); const g = A.createLinearGradient(0, 0, 0, HIGH$1); for (const [v, c] of [[0, AIR$1[q.mood][0]], [.52, AIR$1[q.mood][1]], [1, LOW]]) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 14, -20, wide + 28, HIGH$1 + 40);
    }
    function traffic(P, off, t, level, way, every, list, z) { for (const [i, n] of list.entries()) { const w = z * F * { taxi: 77, bus: 102, coche: 58, carga: 94 }[n], loop = every * list.length * F, x = cam + mod$3((way * t * (137 + 11 * i) + i * every + sin$6(i * 81) * 68) * F - off, loop) - 60; put(P, n, x, level + (8 * sin$6(i * 3 + t * .42) + 18 * (i % 2)) * F, w); if (n === 'taxi' || n === 'coche') shine(A, x + (0), level + (8 * sin$6(i * 3 + t * .42) + 18 * (i % 2)) * F + .188 * w, 13 * F * z, t + i, .47, true); } }
    function towers(P, q, t) {
      const n = data.ZENITH.skyline.every * F, off = cam * PACE$1.towers + (q.mood === 'centro' ? 708 * F : 0); for (let k = floor$2(off / n) - 1; k * n - off < wide + 60; k++) {
        const all = data.ZENITH.skyline.towers.map(([name, x, h]) => ({ name, x: cam + k * n - off + x * F, w: h * F * data.ZENITH.pieces[name].w / data.ZENITH.pieces[name].h, h: h * F })); if (all.at(-1).x + 200 < cam) continue;
        for (const [i, j, y] of JOINS) {
          const u = all[i].x, v = all[j].x, d = v - u, dy = Y(y); if (u > cam + wide || v < cam) continue; if (i % 3 === 0) put(P, 'pilon', u + d / 2 - 455 * F, dy + 8 * F, 910 * F); if (i % 4 === 0) put(P, 'autovia', u, dy - .045 * d, d); else put(P, i % 2 ? 'calzada' : 'pasarela', u, dy, d); if (i % 4 === 2) foot(P, 'paseo', u, dy + 2 * F, d);
          if (i % 2 === 1) { A.save(); A.beginPath(); A.rect(u, dy - 46 * F, d, 56 * F); A.clip(); for (let c = 0; c < 7; c++) { const what = c % 4 ? 'coche' : 'bus'; foot(P, what, u + (mod$3(t * 84 + c * 237, 1505) - 105) * F, dy + F, (c % 4 ? 39 : 78) * F); } A.restore(); }
        }
        for (const [i, o] of all.entries()) { put(P, o.name, o.x - o.w / 2, Y(982) - o.h, o.w); if (o.h < 975 * F) shine(A, o.x, Y(984) - o.h, 10 * F, t + i, .6, o.name === 'plasma'); }
      }
      A.fillStyle = MIST[q.mood]; A.fillRect(cam - 14, -20, wide + 28, HIGH$1 + 40); const g = A.createLinearGradient(0, HIGH$1 * .5, 0, HIGH$1); g.addColorStop(0, 'rgba(23,65,112,0)'); g.addColorStop(1, 'rgba(13,40,67,.47)'); A.fillStyle = g; A.fillRect(cam - 14, HIGH$1 * .5, wide + 28, HIGH$1);
    }
    // The rail, with the trains that go on it.
    function rail(P, q, t) {
      const y = Y(RAIL[q.mood]), step = 972 * F, off = cam * PACE$1.rail; for (let x = cam - mod$3(off, step) - step; x < cam + wide; x += step) { put(P, 'pilon', x + 125 * F, y + 16 * F, 722 * F); put(P, 'nervio', x - F, y, 974 * F); }
      const w = 1006 * F, loop = w + 2290 * F, x = cam + mod$3((1560 - t * 338) * F - off, loop) - w; if (x < cam + wide) { foot(P, 'tren', x, y + F, w); shine(A, x + w * .033, y - high('tren', w) * .23, 18 * F, t, .6, true); }
    }
    function city(P, q, t) {
      A.save(); A.beginPath(); A.rect(max$5(cam - 14, q.from), -20, min$5(cam + wide + 14, q.to) - max$5(cam - 14, q.from), HIGH$1 + 40); A.clip(); panorama(P, q); if (q.mood !== 'transbordo') { traffic(P, cam * PACE$1.cars, t, Y(171) - 60, 1, 513, ['bus', 'coche', 'coche', 'bus', 'coche'], .49); towers(P, q, t); } rail(P, q, t);
      const g = A.createLinearGradient(0, 0, 0, HIGH$1); for (const [v, c] of HAZE) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 14, -20, wide + 28, HIGH$1 + 40); A.restore();
    }
    // Between one time of day and the next, a shaft from the floor to the ceiling, with its lift. In the pixels of the viewer, at the size at which it fills the height.
    function shaft(P, x, t) {
      const a = 960 / 801, b = 189 * a, e = b / 2 + 49, z = HIGH$1 / 960; A.save(); A.translate(x, 0); A.scale(z, z); const g = A.createLinearGradient(-e - 17, 0, e + 17, 0); for (const [v, o] of [[0, 0], [.05, .82], [.1, .96], [.9, .96], [.95, .82], [1, 0]]) g.addColorStop(v, `rgba(9,24,44,${o})`); A.fillStyle = g; A.fillRect(-e - 17, -30, 2 * e + 34, 1020);
      for (const n of [-1, 1]) { A.save(); A.scale(-n, 1); A.drawImage(P.bare.torreon, -e + 8, 0, 60 * a, 960); A.restore(); } A.drawImage(P.bare.esclusa, -b / 2, 0, b, 960); const y = 335 + 173 * sin$6(.715 * t); A.drawImage(P.bare.ascensor, b * .055, y, 46, 46 * 40 / 52); shine(A, b * .134, y + 9, 17, t, .75);
      for (const n of [-1, 1]) {
        A.save(); A.scale(n, 1); const u = e - 15, l = A.createLinearGradient(u, 0, u + 39, 0); for (const [v, c] of STEEL) l.addColorStop(v, c); A.beginPath(); A.moveTo(u, 0); for (const [p, q] of SIDE$2) A.lineTo(u + p, q); A.closePath(); A.fillStyle = l; A.fill(); for (const y of [125, 241, 453, 546, 788]) { A.fillStyle = '#516981'; A.fillRect(u + 8, y, 6, 2); A.fillStyle = '#25abdc'; A.fillRect(u + 8, y + 5, 3, 18); } A.fillStyle = '#0d2136'; A.fillRect(b / 2 - 4, 0, 10, 960); A.fillStyle = '#445069'; A.fillRect(b / 2, 0, 2, 960); A.restore();
      } A.fillStyle = 'rgba(16,39,65,.61)'; A.fillRect(-e + 9, 0, 2 * e - 18, 960); A.restore();
    }
    // ── The buildings ── Each stretch is painted once, whole, in the pixels of this screen: `a`, as it is; `n`, flat, for it has its light already; `e`, what is brightest in it.
    const flat = (k, c, tone) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); }, glow = (k, c, all) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) all(); k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = GLOWS['13']; k.fillRect(0, 0, c.width, c.height); };
    function slab(P, row) {
      const c = ceil$1(WIDE$4 * R) + 2, h = ceil$1(HIGH$1 * R), list = of.items.filter(o => o.j === row.j), pic = (z, f) => { const q = canvas(c * z, h * z), k = q.getContext('2d'), all = () => { k.setTransform(z * R, 0, 0, z * R, -row.x * z * R, 0); k.imageSmoothingQuality = 'high'; for (const o of list) k.drawImage(P.bare[o.n], o.x, o.y, o.w, rules.tall$1(o)); }; all(); k.setTransform(1, 0, 0, 1, 0, 0); f?.(k, q, all); return q; };
      const a = pic(1); return { a, n: pic(.5, (k, q) => flat(k, q, '#8080ff')), e: pic(.5, (k, q, all) => { glow(k, q, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0, q.width, q.height); }), w: c / R, h: h / R };
    }
    const drop = j => { const q = slabs.get(j); for (const c of [q.a, q.n, q.e]) c.width = c.height = 0; slabs.delete(j); };
    const near = v => round$2(v * R) / R;
    function signals(o, t) {
      const w = o.w, h = rules.tall$1(o), at = (u, v, r, blue, late, y = 0) => { const X = o.x + w * u, Q = o.y + h * v + y; shine(E, X, Q, w * r, t + late, .85, blue); lamp(X + L0$1, Q + TOP$1, w * r * 2.6, blue ? [.4, 1.1, 1.6] : [1.6, .9, .4], .32 + .14 * sin$6((t + late) * 3)); }; for (const q of SHINES[o.n] || []) at(...q);
      if (o.n === 'fusion') for (let i = 0; i < 3; i++) { const p = 1.5 * t + TAU$4 * i / 3; at(.5 + .148 * cos$5(p), .552 + .067 * sin$6(p), .077, 1, .8 * i); } if (o.n === 'gemelas') at(.418, .439 + .177 * sin$6(t * .71), .029, 1, .13); if (o.n === 'mirador') at(.35 + .3 * (.5 + .5 * sin$6(t)), .891, .065, 1, .5);
    }
    // ── The trains that cross ── The picture of the author, and behind it its own ghost, one step after another: that is its speed.
    let body = null; const trail = [[1, .34], [2, .2], [3, .11]];
    function trainOf(P) { if (body?.of === P && body.R === R) return body; const i = P.bare.tren, w = ceil$1(data.TRAIN.wide * R), h = ceil$1(data.TRAIN.high * R), pic = f => { const c = canvas(w, h), k = c.getContext('2d'), all = () => { k.setTransform(1, 0, 0, 1, 0, 0); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, w, h); }; all(); f?.(k, c, all); return c; }; const a = pic(); return body = { of: P, R, a, n: pic((k, c) => flat(k, c, '#8080ff')), e: pic((k, c, all) => { glow(k, c, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0); }) }; }
    function trains(g, P, time, moving) {
      for (const o of g.world.trains) {
        if (o.t == null || o.gone) continue; const edge = g.lane.x + g.view.w, q = trainOf(P); for (const y of o.at) {
          if (o.t < data.TRAIN.warn) { sign(edge, y, o.t, time, moving); continue; } const x = rules.nose(g, o) - L0$1, v = y - TOP$1 - data.TRAIN.high / 2, slow = moving ? data.TRAIN.v / 60 : 0;
          for (const [k, l] of LAYERS) { if (l !== 'n') for (const [n, a] of trail) { k.globalAlpha = a; k.drawImage(q[l], x + n * slow, v, data.TRAIN.wide, data.TRAIN.high); } k.globalAlpha = 1; k.drawImage(q[l], near(x), near(v), data.TRAIN.wide, data.TRAIN.high); }
          shine(E, x + data.TRAIN.wide * .033, v + data.TRAIN.high * .62, 46, time, 1.3, true); lamp(x + L0$1 + 10, y, 260, [1.2, 1.7, 2], 1); for (let d = 90; d < data.TRAIN.wide; d += 130) lamp(x + L0$1 + d, y, 120, [.6, 1, 1.4], .7);
          if (moving) for (let i = 0; i < 2; i++) puff({ look: 'smoke', x: x + L0$1 + data.TRAIN.wide * Math.random(), y: y + (Math.random() - .5) * data.TRAIN.high, r: 5 + Math.random() * 6, vx: -160 - Math.random() * 200, vy: (Math.random() - .5) * 70, life: .35 });
        }
      }
    }
    // The warning, at the right edge and at the height at which it comes: a red sign with its black bands running, as the one of the bosses, red arrows that go inwards faster and faster, and its light growing behind. The band along its line lets everything be seen.
    const CHEVRON = [[0, 0], [13, -13], [23, -13], [10, 0], [23, 13], [13, 13]];
    function sign(edge, y, t, time, moving) {
      const x = edge - L0$1, v = y - TOP$1, u = min$5(1, t / data.TRAIN.warn), h = data.TRAIN.high / 2, into = 1 - (1 - min$5(1, t / .16)) ** 3, blink = .5 + .5 * sin$6(t * 13 + t * t * 13), long = 380 * into, tab = 40 * into, high = h + 7, shape = [[x + 14, v - high], [x - tab + 13, v - high], [x - tab, v], [x - tab + 13, v + high], [x + 14, v + high]], trace = k => { k.beginPath(); for (const q of shape) k.lineTo(...q); k.closePath(); };
      shine(E, x + 6, v, 26 + 70 * u * u, time, .35 + .5 * u, true); E.save(); E.globalCompositeOperation = 'lighter'; const band = E.createLinearGradient(x, 0, x - long, 0); band.addColorStop(0, `rgba(255,40,26,${.3 + .16 * u})`); band.addColorStop(.45, `rgba(255,40,26,${.1 + .07 * u})`); band.addColorStop(1, 'rgba(255,40,26,0)'); E.fillStyle = band; E.fillRect(x - long, v - h, long, h * 2); E.restore();
      for (const [k, l] of LAYERS) { k.save(); trace(k); k.fillStyle = { a: '#ff3a28', n: '#8080ff', e: `rgba(255,46,30,${.62 + .38 * blink})` }[l]; k.fill(); if (l !== 'n') { k.clip(); k.fillStyle = l === 'a' ? '#16060a' : '#000'; for (let i = -3; i < 6; i++) { const q = x - 40 + (i + mod$3(-t * (1.3 + u), 1)) * 17; k.beginPath(); for (const [a, b] of [[0, high], [8, high], [8 + high, -high], [high, -high]]) k.lineTo(q + a - 8, v + b); k.fill(); } } k.restore(); }
      E.save(); trace(E); E.lineWidth = 1.6; E.strokeStyle = `rgba(255,190,160,${.6 + .4 * blink})`; E.stroke(); for (let i = 0; i < 4; i++) { const s = mod$3(t * (1.1 + 1.3 * u) + i / 4, 1), a = sin$6(s * Math.PI) ** .7 * (.65 + .35 * blink) * into; for (const [c, z, d] of [['#ff2f1c', 1.12, 0], ['#ffd9c8', .72, 3]]) { E.globalAlpha = a; E.fillStyle = c; E.beginPath(); for (const [q, r] of CHEVRON) E.lineTo(x - 52 - s * 105 + d + q * z, v + r * z); E.fill(); } } E.restore();
      lamp(edge - 10, y, 110 + 130 * u, [2, .5, .35], .5 + .5 * blink); if (moving && Math.random() < .15 + u * .5) puff({ look: 'spark', x: edge - 6, y: y + (Math.random() - .5) * h * 2, vx: -120 - Math.random() * 260 * u, vy: (Math.random() - .5) * 60, life: .3, c: '#bfe9ff' });
    }
    // ── The walkway in front ── It goes a little faster than the buildings, and hides where they stand.
    let deck = null; const D = data.ZENITH.deck, STEP = D.w * K$1, RIM = (data.CITY.deep - D.y) * K$1;
    function deckOf(P) { if (deck?.of === P && deck.R === R) return deck; const i = P.bare[D.n], w = round$2(STEP * R), h = ceil$1(RIM * R), pic = f => { const c = canvas(w, h), k = c.getContext('2d'), all = () => { k.setTransform(1, 0, 0, 1, 0, 0); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, w, w * i.height / i.width); }; all(); f?.(k, c, all); return c; }; const a = pic(); return deck = { of: P, R, w: w / R, h: h / R, a, n: pic((k, c) => flat(k, c, '#8080ff')), e: pic((k, c, all) => { glow(k, c, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0); }) }; }
    return {
      // The stage is left.
      rest() { empty(slabs); empty(small); for (const q of [body, deck]) free([q?.a, q?.n, q?.e]); body = deck = from = of = null; },
      // A train that comes in shakes the screen a little.
      event(e) { return e.type === 'train' ? 5 : 0; }, grip() {}, bales() {},
      back(g, P, time) {
        const { X0, W } = window_(), L = g.world.lane, z = scale(); if (from !== P || R !== z || of !== L) { for (const j of [...slabs.keys()]) drop(j); if (from !== P || R !== z) { empty(small); } of = L; from = P; R = z; } cam = X0 - L0$1; wide = W;
        enter(A); for (const q of L.zones) if (q.to > cam - 14 && q.from < cam + wide + 14) city(P, q, time); for (const q of L.zones.slice(1)) if (abs$3(q.from - cam - wide / 2) < wide / 2 + 130) shaft(P, q.from, time); A.restore();
      },
      walls(g, P, time, moving, veil) {
        const L = g.world.lane, a = floor$2((cam - 14) / WIDE$4), b = floor$2((cam + wide + 14) / WIDE$4); for (const j of [...slabs.keys()]) if (j < a - 1 || j > b + 1) drop(j); for (const [k] of LAYERS) enter(k); let made = 0;
        for (const row of L.rows) { if (row.j < a || row.j > b) continue; let q = slabs.get(row.j); if (!q) slabs.set(row.j, q = slab(P, row)), made++; for (const [k, l] of LAYERS) k.drawImage(q[l], near(row.x), 0, q.w, q.h); } if (!made) { const next = L.rows.find(o => o.j === b + 1); if (next && !slabs.has(b + 1)) slabs.set(b + 1, slab(P, next)); }
        for (const o of L.items) if (o.x + o.w > cam - 20 && o.x < cam + wide + 20) signals(o, time); trains(g, P, time, moving); for (const [k] of LAYERS) k.restore(); veil?.();
      },
      fore(g, P, time) {
        const q = deckOf(P), y = HIGH$1 - RIM, off = cam * D.pace; for (const [k, l] of LAYERS) { enter(k); for (let x = near(cam - mod$3(off, q.w)) - q.w; x < cam + wide + 14; x += q.w) k.drawImage(q[l], x, near(y), q.w + .5 / R, q.h); k.fillStyle = { a: '#0a1c30', n: '#8080ff', e: '#000' }[l]; k.fillRect(cam - 14, HIGH$1 - .5, wide + 28, 30); if (l === 'e') for (let x = cam - mod$3(off, q.w) - q.w; x < cam + wide + 14; x += q.w) for (const [j, u] of LAMPS.entries()) shine(E, x + q.w * u, y + 125 / 1162 * STEP * .303, STEP * .032, time + j * .327, .59, true); k.restore(); }
      },
    };
  }

  // The stage of the crystal desert on the screen, as in the viewer of its author (Mar de Vidrio): his two skies, that turn from the day to the night, his colossi behind the haze, the far dunes; then his crystals, with their light, on his sand, and a shore in front of all.
  // What is behind has the size of his viewer and is laid out with its own numbers, so all of it is counted in its pixels; the sand and the crystals, that are what the ship meets, are at 60 % (rules/glass.js).
  const L0 = rules.LANE_X * rules.TILE, TOP = (rules.MID - data.LANE.half) * rules.TILE, HIGH = data.LANE.half * rules.TILE * 2, S$1 = data.GLASS.view, K = data.GLASS.k, DEEP = data.GLASS.deep, STEP = data.GLASS.step, END = STEP * (data.GLASS_MAP.route.length - 1), WIDE$3 = STEP * K, { sin: sin$5, cos: cos$4, min: min$4, max: max$4, floor: floor$1, round: round$1, abs: abs$2, random: random$2, hypot: hypot$1 } = Math, mod$2 = (v, n) => (v % n + n) % n, sat = v => max$4(0, min$4(1, v)), smooth$1 = v => sat(v) ** 2 * (3 - 2 * sat(v));
  // How much slower than the ground each plane goes, and how clear it is.
  const PACE = { far: .23, middle: .54, cresta: .72, orilla: 1.21 }, CLEAR = { far: .64, middle: .91 };
  // The colossi never pass the size of their own picture on the largest screen.
  const LARGEST = 1080 / HIGH, size = (n, h) => min$4(h * S$1, data.GLASS_MAP.pieces[n].h / LARGEST) / S$1;
  // The air between the planes: from where to where, and its two colours. By night, others over them.
  const AIR = {
    far: () => [[341, 980, '#ffc39700', '#ed906278']],
    middle: n => [[62, 943, '#481e3a00', '#78333841'], [535, 940, '#ffd67800', '#ffc281ab'], [-20, 980, '#30153934', '#30153934', n], [435, 960, '#66347000', '#6e2d5185', n]],
    cresta: n => [[694, 960, '#ffc09c00', `rgba(${round$1(229 - 146 * n)},${round$1(142 - 120 * n)},${round$1(74 - 20 * n)},${.33 - .02 * n})`], [730, 980, '#43183c00', '#371632b2', n]],
  };
  function createGlass({ A, Nn, E, energy, lamp, puff, X, Y, window: window_, scale }) {
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let R = 0, from = null, of = null, cam = 0, wide = 0, night = 0, sand = null, shore = null; const small = new Map(), gems = new Map(), airs = {};
    const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.imageSmoothingQuality = 'high'; }, near = v => round$1(v * R) / R, drop = c => { for (const q of [c].flat()) if (q) q.width = q.height = 0; };
    const bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(128, 128), k = q.getContext('2d'), z = k.createRadialGradient(64, 64, 0, 64, 64, 64); z.addColorStop(0, c); z.addColorStop(.26, c + '77'); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 128, 128); return q; })();
    const shine = (k, x, y, r, c, a = 1, flat = 1) => { if (a < .004) return; k.globalCompositeOperation = 'lighter'; k.globalAlpha = min$4(1, a); k.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; };
    // ── What is behind ── In the pixels of the viewer, from the left edge of the screen.
    const lesser = (P, n, w) => { const id = n + round$1(w * S$1 * R); let c = small.get(id); if (!c) { const i = P.bare[n]; c = canvas(w * S$1 * R, w * S$1 * R * i.height / i.width); const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, c.width, c.height); small.set(id, c); } return c; };
    // The air of a plane, painted once for each moment of the day as a strip that is stretched from side to side.
    function air(id, W) { const key = round$1(night * 48), n = key / 48; let q = airs[id]; if (q?.key !== key) { q ||= airs[id] = { c: canvas(4, 250) }; q.key = key; const k = q.c.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, 4, 250); k.scale(1, .25); k.translate(0, 20); for (const [a, b, c, d, u = 1] of AIR[id](n)) { const g = k.createLinearGradient(0, a, 0, b); g.addColorStop(0, c); g.addColorStop(1, d); k.globalAlpha = u; k.fillStyle = g; k.fillRect(0, a, 4, 980 - a); } } A.drawImage(q.c, 0, 1, 4, 248, -20, -16, W + 40, 992); }
    function sky(P, u, back, W) {
      const i = P.bare.mar, z = max$4(1.03, (W + 60) * i.height / i.width / DEEP), h = DEEP * z, w = h * i.width / i.height, more = w - W - 24, put = (n, v) => A.drawImage(P.bare[n], -12 - more * sat(v), (DEEP - h) / 2, w, h);
      if (night < 1) put('mar', back ? u * .8 : u * 2.15); if (night > 0) { A.globalAlpha = night; put('noche', back ? u * .5 : max$4(0, (u - .32) * .37)); A.globalAlpha = 1; }
    }
    // His colossi, his rocks and his trees, each stretch after the other; in the way back, the other way round.
    function crowd(P, C, plane, back, W) {
      const v = PACE[plane], n = data.GLASS_MAP.route.length; A.globalAlpha = CLEAR[plane]; for (let i = -1; i <= n; i++) { const x0 = (STEP * i - C) * v; if (x0 > W + 900 || x0 < -STEP - 900) continue; for (const o of data.GLASS_MAP.sections[data.GLASS_MAP.route[mod$2(back ? n - 1 - i : i, n)]][plane]) { const h = size(o.n, o.h), w = h * data.GLASS_MAP.pieces[o.n].w / data.GLASS_MAP.pieces[o.n].h, x = x0 + o.x; if (x < -w / 2 || x - w / 2 > W) continue; A.drawImage(lesser(P, o.n, w), x - w / 2, o.base - h, w, h); } } A.globalAlpha = 1;
    }
    function band(P, n, shift, W) { const { w, h, y } = data.GLASS_MAP.bands[n], c = lesser(P, n, w); for (let x = -mod$2(round$1(shift), w); x < W + 20; x += w) A.drawImage(c, x, y, w + .6, h); }
    // The heat over the dunes, and the dust that the wind carries.
    function haze(C, t, W) {
      for (let n = 0; n < 34; n++) shine(A, mod$2(n * 597 - C * .83 + t * (21 + n % 18), W + 500) - 250, 708 + 101 * sin$5(n * 6.92 + t * .19) + n % 5 * 21, 145 + 104 * sin$5(n * 9.15), '#ffb56f', .09 + .046 * sin$5(n * 1.65 + t * .31), .125);
      for (let j = 1; j <= 68; j++) { A.fillStyle = j % 3 ? '#ffe9b563' : '#fff4c18b'; A.fillRect(mod$2(j * 975.8 - C * .79 + t * (10 + j % 17), W + 60) - 30, 300 + mod$2(176 * j, 612) + 13 * sin$5(t * .61 + j * .7), 1 + j % 3, 1 + j % 2); }
    }
    // ── The ground ── `a`: as it is; `n`: flat, because it has its light already; `e`: what is brightest in it.
    function three(w, h, paint, glows = true) { const pic = (z, f) => { const c = canvas(w * R * z, h * R * z), k = c.getContext('2d'), all = () => { k.setTransform(R * z, 0, 0, R * z, 0, 0); k.imageSmoothingQuality = 'high'; paint(k); }; all(); k.setTransform(1, 0, 0, 1, 0, 0); f?.(k, c, all); return c; }, a = pic(1); return { w: a.width / R, h: a.height / R, a, n: pic(.5, (k, c) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, c.width, c.height); }), e: pic(.5, (k, c, all) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) all(); k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = glows ? GLOWS['14'] : '#000'; k.fillRect(0, 0, c.width, c.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0, c.width, c.height); }) }; }
    // The sand of a stretch, as it is and as in a mirror, in the shade at its foot.
    const shade = (k, w, h, y, list) => { k.globalCompositeOperation = 'source-atop'; for (const [a, b, c, d] of list) { const g = k.createLinearGradient(0, (a - y) * K, 0, (b - y) * K); g.addColorStop(0, c); g.addColorStop(1, d); k.fillStyle = g; k.fillRect(0, 0, w, h); } k.globalCompositeOperation = 'source-over'; };
    const strip = (P, n, flip, list) => { const { w, h, y } = data.GLASS_MAP.bands[n]; return three(w * K, h * K, k => { k.save(); if (flip) { k.translate(w * K, 0); k.scale(-1, 1); } k.drawImage(P.bare[n], 0, 0, w * K, h * K); k.restore(); shade(k, w * K, h * K, y, list); }, false); };
    const gem = (P, m, i) => { let q = gems.get(i); if (!q) { q = three(m.w, m.h, k => { if (m.flip) { k.translate(m.w, 0); k.scale(-1, 1); } k.drawImage(P.bare[m.n], 0, 0, m.w, m.h); }); q.tip = m.poly.reduce((a, b) => b[1] < a[1] ? b : a); gems.set(i, q); } return q; };
    const hear = (x, y, c, n, v) => { for (let i = 0; i < n; i++) { const a = random$2() * 6.3, q = v * (.3 + random$2()); puff({ look: 'spark', x, y, vx: cos$4(a) * q, vy: sin$5(a) * q, life: .22 + random$2() * .35, c: i % 3 ? c : '#ffffff' }); } };
    return {
      // The stage is left.
      rest() { empty(gems); empty(small); free([sand, shore]); sand = shore = from = of = null; },
      // A crystal that is hit throws sparks of its own colour. A torpedo makes a second burst against it, brighter than its own.
      event(e) {
        const c = data.GLASS.tones[e.of], hue = data.GLASS.hues[e.of]; if (e.type === 'glint') { hear(e.x, e.y, c, 7, 150); puff({ look: 'flash', c: hue, x: e.x, y: e.y, r: 15, life: .14, a: random$2() * 6 }); return 0; }
        for (const [r, life, late] of [[1.7, .42, .05], [1.05, .3, .12]]) puff({ look: 'flash', c: hue, x: e.x, y: e.y, r: e.r * r, life, delay: late, a: random$2() * 6 }); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: e.r * 1.2, life: .2, delay: .05, a: 1 }); hear(e.x, e.y, c, 34, 340); return 5;
      }, grip() {}, bales() {},
      back(g, P, time) {
        const { X0, W } = window_(), L = g.world.lane, z = scale(), back = !!L.theme.back; if (from !== P || R !== z || of !== L) { empty(gems); if (from !== P || R !== z) { empty(small); for (const q of [sand, shore].flat()) if (q) drop([q.a, q.n, q.e]); sand = shore = null; } of = L; from = P; R = z; }
        cam = X0 - L0; wide = W; const u = sat(cam / (data.LANE.stop * rules.TILE - W / 2)), C = u * END, w = W / S$1; night = smooth$1(((back ? 1 - u : u) - .391) / .275);
        enter(A); A.translate(cam, 0); A.scale(S$1, S$1); sky(P, u, back, w); crowd(P, C, 'far', back, w); air('far', w); crowd(P, C, 'middle', back, w); air('middle', w); band(P, 'cresta', C * PACE.cresta + 326, w); air('cresta', w); haze(C, time, w); A.restore();
      },
      walls(g, P, time, moving, veil) {
        const L = g.world.lane, t = g.lane.t; sand ||= [false, true].map(f => strip(P, 'suelo', f, [[796, 960, '#48183000', '#2910285f'], [848, 960, '#1f163100', '#140e228d']])); for (const [k] of LAYERS) enter(k);
        for (const [i, m] of L.mirrors.entries()) {
          const x = m.x - L0, y = m.y - TOP; if (x > cam + wide + 70 || x + m.w < cam - 70) { if (gems.has(i) && abs$2(x - cam) > wide * 2) { const q = gems.get(i); drop([q.a, q.n, q.e]); gems.delete(i); } continue; }
          const q = gem(P, m, i), [tx, ty] = [q.tip[0] - L0, q.tip[1] - TOP], pulse = sin$5(time * 1.5 + m.x / 45) ** 14 * (sin$5(time * 1.5 + m.x / 45) > 0 ? 1 : 0); shine(E, x + m.w / 2, y + m.h * .71, m.h * .67, m.tone, .2); for (const [k, l] of LAYERS) k.drawImage(q[l], near(x), near(y), q.w, q.h);
          shine(E, tx, ty, (19 + 23 * pulse) * .6, m.tone, .5 + pulse * .3); if (pulse > .16) { shine(E, tx, ty, 44, '#fffada', pulse * .9, .07); shine(E, tx, ty, 3, '#ffffdd', pulse, 6); } const [r, v, b] = [1, 3, 5].map(n => parseInt(m.tone.slice(n, n + 2), 16) / 150); lamp(x + L0 + m.w / 2, y + TOP + m.h * .6, 60 + m.h * .8, [r, v, b], .5 + .2 * pulse);
          const hit = 1 - (t - m.lit) / .27; if (hit > 0 && hit <= 1 && m.at) { const [hx, hy] = [m.at[0] - L0, m.at[1] - TOP]; E.save(); E.beginPath(); for (const [a, c] of m.poly) E.lineTo(a - L0, c - TOP); E.closePath(); E.clip(); shine(E, hx, hy, 105, m.tone, .92 * hit); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .6 * hit; E.strokeStyle = '#ffffff'; E.lineWidth = 1.6; E.beginPath(); E.moveTo(hx, hy); E.lineTo(tx, ty); E.stroke(); E.restore(); shine(E, hx, hy, 28, m.tone, .75 * hit); lamp(m.at[0], m.at[1], 150, [r, v, b], hit); }
        }
        const y = HIGH - (DEEP - data.GLASS_MAP.bands.suelo.y) * K; for (let j = floor$1((cam - 14) / WIDE$3); j * WIDE$3 < cam + wide + 14; j++) { const q = sand[mod$2(j, 2)]; for (const [k, l] of LAYERS) k.drawImage(q[l], near(j * WIDE$3), near(y), q.w + .5 / R, q.h); }
        for (const [k, l] of LAYERS) { k.fillStyle = { a: '#2c1430', n: '#8080ff', e: '#000' }[l]; k.fillRect(cam - 14, HIGH - .5, wide + 28, 30); k.restore(); } veil?.();
        // What a crystal has sent back flies on with a green trail.
        for (const list of [g.shots, g.bullets, g.fx]) for (const q of list) { if (!q.echo || q.gone || q.look === 'none') continue; const v = hypot$1(q.vx, q.vy) || 1; energy.comet('green', X(q.x), Y(q.y), q.vx / v, q.vy / v, .55 + min$4(1.6, (q.r || 4) / 14)); lamp(q.x, q.y, 60, [.5, 1.8, 1], .8); }
      },
      fore(g, P) { shore ||= strip(P, 'orilla', false, [[848, 960, '#1f163100', '#140e228d']]); const { y } = data.GLASS_MAP.bands.orilla, at = HIGH - (DEEP - y) * K, off = cam * PACE.orilla + 99 * K; for (const [k, l] of LAYERS) { enter(k); for (let x = cam - mod$2(off, shore.w); x < cam + wide + 14; x += shore.w) k.drawImage(shore[l], near(x), near(at), shore.w + .5 / R, shore.h); k.restore(); } },
    };
  }

  // The boss of the crystal desert on the screen, as in the viewer of its author (Relicario.js, Arte.js): the casket with a face on each side, how it turns on itself, its two doors and the living crystal inside. What it does is in rules/lane-reliquary.js, and nothing here changes it.
  // The author will give it another look (a ring with the faces round the crystal, and an opening that is more alive): only this file, and its outline in data/glass.js, will have to change. All of it in the pixels of his viewer, from the middle of its upper edge.
  //   `body`: the casket; `lights`: what its faces have in the air, over the ground; `remains`: how it falls.
  const S = data.GLASS.view, W = 806, H = 542, Z = 506, R = 493, TAU$3 = Math.PI * 2, HALF = 253, { sin: sin$4, cos: cos$3, min: min$3, max: max$3, abs: abs$1, ceil, round, random: random$1, sqrt, exp} = Math, clamp = v => max$3(0, min$3(1, v)), ease$3 = v => clamp(v) ** 2 * (3 - 2 * clamp(v)), mod$1 = (v, m) => (v % m + m) % m;
  const EYE = ['#ffe976', '#a189ff'], HUE = ['gold', 'rift'], FIRE$1 = [[2, 1.5, .6], [1.1, .8, 2]];
  // The sign of each face, on its temple: the sun and the moon.
  function signet(c, x, y, rad, night) {
    c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, rad, 0, TAU$3); c.strokeStyle = night ? '#57456d' : '#fff0ad'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = night ? 'rgba(33,22,57,.69)' : 'rgba(255,235,121,.15)'; c.fill(); c.fillStyle = night ? '#d4cafa' : '#fff5b4'; c.beginPath();
    if (night) { c.arc(0, 0, .68 * rad, -1.34, 1.34, true); c.quadraticCurveTo(-0.64 * rad, 0, .16 * rad, -0.66 * rad); } else for (let j = 0; j < 16; j++) { const a = TAU$3 * j / 16, r = rad * (j % 2 ? .28 : .8); c.lineTo(r * cos$3(a), r * sin$4(a)); } c.closePath(); c.fill(); c.restore();
  }
  const side = (P, s) => c => { c.fillStyle = '#322131'; c.fillRect(290, 133, 224, 398); c.drawImage(P.puerta, 289, 158, 228, 382); c.drawImage(P.coraza, 0, 0, W, H); for (const i of [0, 1]) { const dark = i !== s; signet(c, i ? 630 : 176, 231, 20, dark); c.save(); c.strokeStyle = dark ? '#a699d9' : '#fff3b7'; c.lineWidth = 2.1; c.beginPath(); c.moveTo(i ? 761 : 44, 191); c.quadraticCurveTo(i ? 741 : 62, 194, i ? 713 : 92, 175); c.stroke(); c.restore(); } };
  const front = (P, s) => c => { c.drawImage(P.frente, 0, 0, Z, H); for (const x of [92, 413]) signet(c, x, 224, 15, !s); };
  // His casket as a solid: a ring for each row of pixels, with the relief of the faces, painted with its two drawings. It is the same as his, point by point.
  function solid(P) {
    const texture = (w, draw) => { const a = canvas(w, H), c = a.getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; draw(c); const d = c.getImageData(0, 0, w, H).data, bounds = []; for (let y = 0; y < H; y++) { let l = 0, r = w - 1; while (l < w && d[(w * y + l) * 4 + 3] < 120) l++; while (r > 0 && d[(w * y + r) * 4 + 3] < 120) r--; bounds.push([l, r]); } a.width = a.height = 0; return { d, bounds, w }; };
    const profiles = [0, 1].map(s => texture(W, side(P, s))), ends = [0, 1].map(s => texture(Z, front(P, s))), hull = [];
    for (let y = 0; y < H; y++) {
      const p = profiles[0].bounds[y], ring = [], relief = ease$3((y - 90) / 51) * (1 - ease$3((y - 317) / 24)), nose = 40 * exp(-((y - 226) ** 2) / 730) + 15 * exp(-((y - 276) ** 2) / 395), length = 188;
      for (const dir of [1, -1]) for (let j = -48; j <= 48; j++) {
        const u = j / 48, az = abs$1(u), outline = max$3(length + 10, dir > 0 ? p[1] - W / 2 : W / 2 - p[0]); let high = 340 - 58 * ease$3((y - 328) / 119) - 59 * ease$3((y - 444) / 88); if (y < 90) high = 314 + 26 * ease$3(y / 40);
        const crest = high + (outline - high) * (1 - ease$3((y - 316) / 65)), form = relief * (nose * (1 - exp(-((az / .112) ** 2))) + 40 * (1 - exp(-((az / .421) ** 2)))), taper = 1 - ease$3((az - .19) / .45); ring.push([dir * (length + (high - length + taper * (crest - high - form)) * (1 - az ** 3.25)), dir * Z * .5 * u, j + 48, dir]);
      } ring.push(ring[0]); hull.push(ring);
    }
    const M = 2 * R, out = canvas(M, H), ctx = out.getContext('2d'), im = ctx.createImageData(M, H), buf = im.data, depth = new Float32Array(M); let last = '';
    return (theta, s) => {
      const key = theta.toFixed(3) + s; if (last === key) return out; last = key; const p = profiles[s], b = profiles[1 - s], f = ends[s], co = cos$3(theta), si = sin$4(theta), light = 2 * si * abs$1(co); buf.fill(0);
      for (let y = 0; y < H; y++) {
        const ring = hull[y]; depth.fill(-2e3); let prev = ring[0], px = R + prev[0] * co - prev[1] * si, pz = prev[0] * si + prev[1] * co;
        for (let j = 1; j < ring.length; j++) {
          const curr = ring[j], x = R + curr[0] * co - curr[1] * si, z = curr[0] * si + curr[1] * co; if (px > x) {
            const inv = 1 / (px - x), dz = z - pz, dx = px - x, end = curr[3] === prev[3] && curr[3] > 0, tex = curr[1] + prev[1] > 0 ? p : b, d = tex.d, sign = tex === p ? 1 : -1, change = end ? sign * co < 0 ? 1 : ease$3((si - .04) / .38) : 0, a = sign * prev[0], to = sign * curr[0], k = 1 + light * (.52 * max$3(.15, (dx * .82 - dz * .57) / (sqrt(dx * dx + dz * dz) + .0001)) - .4);
            for (let pos = max$3(0, ceil(x)); pos < min$3(M, px); pos++) {
              const t = (px - pos) * inv, dist = pz + dz * t; if (dist < depth[pos]) continue; depth[pos] = dist; const n = (W * y + max$3(0, min$3(W - 1, round(W * .5 + a + (to - a) * t)))) * 4, i = (y * M + pos) * 4, v = (y * Z + max$3(0, min$3(Z - 1, round(Z * .5 - (prev[1] + (curr[1] - prev[1]) * t))))) * 4, m = k * (1 - change), l = k * change, e = f.d;
              buf[i] = d[n] * m + e[v] * l; buf[i + 1] = d[n + 1] * m + e[v + 1] * l; buf[i + 2] = d[n + 2] * m + e[v + 2] * l; const alpha = d[n + 3] * (1 - change) + e[v + 3] * change; if (y > 32 && y < H - 14 && alpha < 255 && light > .15) { const fade = 1 - alpha / 255; buf[i] += fade * 65; buf[i + 1] += fade * 38; buf[i + 2] += fade * 40; buf[i + 3] = 255; } else buf[i + 3] = alpha;
            }
          } prev = curr; px = x; pz = z;
        }
      } ctx.putImageData(im, 0, 0); return out;
    };
  }
  function createReliquaryShow({ A, Nn, E, energy, trace, lamp, puff, X, Y, window: window_, scale }) {
    const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(128, 128), k = q.getContext('2d'), z = k.createRadialGradient(64, 64, 0, 64, 64, 64); z.addColorStop(0, c); z.addColorStop(.26, c + '77'); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 128, 128); return q; })();
    const shine = (k, x, y, r, c, a = 1, flat = 1) => { if (a < .004 || r < .2) return; k.save(); k.globalCompositeOperation = 'lighter'; k.globalAlpha = min$3(1, a); k.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); k.restore(); };
    // Its drawings, at the size of this screen, and flat, for the light.
    let rig = null; const flatOf = (i, w, h, c = canvas(w / 2, h / 2)) => { const k = c.getContext('2d'); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, c.width, c.height); k.drawImage(i, 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, c.width, c.height); return c; };
    function ready(P) { const z = S * scale(); if (rig?.P === P && rig.z === z) return rig; const pic = (w, draw) => { const c = canvas(w * z, H * z), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(z, z); draw(k); return { a: c, n: flatOf(c, c.width, c.height) }; }; return rig = { P, z, turn: rig?.P === P ? rig.turn : solid(P), faces: [0, 1].map(s => pic(W, side(P, s))), ends: [0, 1].map(s => pic(Z, front(P, s))), veil: canvas(R, H / 2) }; }
    const both = (q, w, x, y = 0, h = H, sx = 0, sy = 0, sw = w, sh = h) => { const z = rig.z; for (const [k, l] of [[A, 'a'], [Nn, 'n']]) { const u = l === 'n' ? z * q.n.width / q.a.width : z; k.drawImage(q[l], sx * u, sy * u, sw * u, sh * u, x, y, w, h); } };
    // Seen from the front: its two doors slide behind the posts, and the crystal is there.
    function chamber(P, f, t, dead) {
      const q = rig.ends[f.side], gate = data.RELIQUARY.gap, lip = data.RELIQUARY.lip, travel = f.gate * gate, box = (x, y, w, h, c) => { A.fillStyle = c; A.fillRect(x, y, w, h); Nn.fillStyle = '#8080ff'; Nn.fillRect(x, y, w, h); }; if (!f.gate) { both(q, Z, -HALF); return; }
      box(-gate - 2, lip - 2, 180, 196, '#160f20'); for (const i of [-1, 1]) { const x = i < 0 ? -gate : gate - 14; box(x, lip, 14, 194, '#503136'); A.fillStyle = '#bf7237'; A.fillRect(x + (i < 0 ? 1 : 10), lip, 2, 194); A.fillStyle = '#eca951'; for (let j = 0; j < 6; j++) A.fillRect(x + 3, lip + 11 + j * 30, 8, 2); }
      const y = data.RELIQUARY.core[1] + 4 * sin$4(f.t * 2.8), pulse = .5 + .5 * sin$4(t * 5); if (!dead) {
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
          if (f.fury > 0) { shine(E, -367, 198, 40 + 30 * f.fury, '#ff6441', f.fury); if (moving && random$1() < f.fury) { const a = random$1() * TAU$3, [x, y] = rules.eyeOf$1(f); puff({ look: 'spark', x: x + cos$3(a) * 34, y: y + sin$4(a) * 34, vx: -cos$3(a) * 120, vy: -sin$4(a) * 120, life: .24, c }); } }
        }
        const spread = 121 + 48 * abs$1(cos$3(f.yaw)); for (const i of [-1, 1]) { shine(E, i * spread, 542, 57, '#ffae43', .34, .42); E.fillStyle = '#ffc86b'; for (let k = 0; k < 8; k++) { const age = mod$1(time * .7 + .34 * k, 1); E.globalAlpha = (1 - age) * .7; E.fillRect(i * spread + sin$4(k * 24) * 33, 542 + 105 * age, 2, 3); } E.globalAlpha = 1; } rest();
        lamp(f.x, f.top + 150 * S, 330, [1, .86, .72], .7); if (f.mode === 'face') lamp(...rules.eyeOf$1(f), 120 + 60 * f.fury, FIRE$1[f.side], .6 + f.fury * .5); else if (f.gate > .3) lamp(...rules.coreOf(f), 170, [2, .8, .45], f.gate);
      },
      // Its rays, the light that combs the stage, what falls and the hole.
      lights(g, f, time, moving) {
        for (const o of f.rays) { if (!o.path) continue; if (o.hot) { const w = data.RELIQUARY.ray.wide * max$3(.1, o.k) + sin$4(time * 50) * 1.6; trace.ray(o.path, w, time, moving, 0, HUE[f.side]); trace.ray(o.path, w, time, moving); } else { trace.dots(o.path.slice(0, 2), o.warn, time, 0, o.warn > .62 ? '#ff4a5e' : '#ffb35e'); trace.dots(o.path, o.warn, time); } }
        const b = f.beam; if (b?.path) {
          const far = g.view.w * 2.4, x = X(b.x), y = Y(b.y), u = b.s === 'aim' ? min$3(1, b.t / data.RELIQUARY.light.aim) : 0, half = b.s === 'comb' ? data.RELIQUARY.light.half : data.RELIQUARY.light.half * (1 - .75 * u), seen = clamp(b.seen / data.RELIQUARY.light.found), a = b.s === 'comb' ? .17 + .2 * seen : .3 + .35 * (.5 + .5 * sin$4(b.t * 40)) * u;
          if (b.s !== 'burn') { E.save(); E.translate(x, y); E.rotate(b.a); E.globalCompositeOperation = 'lighter'; for (const [z, c, k] of [[1, '#ffd76a', 1], [.5, '#ffefb0', .8], [.14, '#ffffff', .9]]) { const q = E.createLinearGradient(0, 0, far, 0); q.addColorStop(0, c); q.addColorStop(1, c + '00'); E.globalAlpha = a * k; E.fillStyle = q; E.beginPath(); E.moveTo(0, -2); E.lineTo(far, -far * Math.tan(half * z)); E.lineTo(far, far * Math.tan(half * z)); E.lineTo(0, 2); E.fill(); } E.restore(); energy.burst('gold', x, y, 20 + 22 * u + random$1() * 3, time * 2, .9); for (let d = 60; d < 760; d += 140) lamp(b.x + cos$3(b.a) * d, b.y + sin$4(b.a) * d, 90 + d * .1, [1.7, 1.4, .8], .3 + .5 * u); }
          else { trace.ray(b.path, data.RELIQUARY.light.wide * max$3(.12, b.k) + sin$4(time * 46) * 4, time, moving, 0, 'gold'); energy.burst('gold', x, y, 62 * b.k, time * 6, 1); }
          lamp(b.x, b.y - 10, 120 + 90 * u, [2, 1.6, .8], .8);
        }
        for (const o of f.bombs) { const u = o.t / data.RELIQUARY.light.fuse, x = X(o.x), y = Y(o.y), fall = clamp((u - .62) / .38); energy.burst('gold', x, y, 8 + 22 * u, time * 5 + o.x, .25 + .5 * u); lamp(o.x, o.y, 50 + 70 * u, [2, 1.3, .6], .4 + .6 * u); if (fall > 0) { const q = y - (1 - fall) * (o.y - g.world.lane.top + 60); energy.comet('orange', x, q, 0, 1, 1.7); energy.comet('gold', x, q, 0, 1, 1); } }
        const h = f.hole; if (h) {
          const x = X(h.x), y = Y(h.y), r = data.RELIQUARY.dark.see * h.k; if (r > .5) {
            for (const [k, stops] of [[A, [[0, '#020106'], [.42, '#06020fee'], [.62, '#1a0b3a88'], [1, '#1a0b3a00']]], [E, [[0, '#000000'], [.4, '#000000'], [.5, '#6a45ff66'], [1, '#3a1a9000']]]]) { const z = r * 2, q = k.createRadialGradient(x, y, 0, x, y, z); for (const [v, c] of stops) q.addColorStop(v, c); k.fillStyle = q; k.beginPath(); k.arc(x, y, z, 0, TAU$3); k.fill(); }
            E.save(); E.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = time * (2.4 - i * .3) + i * 1.9, d = r * (.84 + i * .2); E.globalAlpha = .5 - i * .08; E.strokeStyle = i % 2 ? '#c9a8ff' : '#7d5cff'; E.lineWidth = 2.2 - i * .3; E.beginPath(); E.ellipse(x, y, d, d * .92, 0, a, a + 2.2); E.stroke(); } E.restore();
            if (moving && random$1() < .8) { const a = random$1() * TAU$3, d = r * (2 + random$1() * 3.4); puff({ look: 'spark', x: h.x + cos$3(a) * d, y: h.y + sin$4(a) * d, vx: -cos$3(a) * d * 2.1 - sin$4(a) * 50, vy: -sin$4(a) * d * 2.1 + cos$3(a) * 50, life: .42, c: random$1() < .5 ? '#b79bff' : '#6f8dff' }); } lamp(h.x, h.y, 150, [.8, .5, 1.9], .7 * h.k);
          }
        }
      },
      // How it falls: whole, as it was when it died, without its crystal. From its middle.
      remains(f) { if (!rig) return; for (const [k] of LAYERS) { k.save(); k.scale(S, S); k.translate(0, -H / 2); } casket(f, 0, true); rest(); },
    };
  }

  // A ray of light from crystal to crystal (rules/mirrors.js, lightPath): each stretch of it, past the first one, that is drawn by whoever fires it. Always green, as the shots that a crystal sends back in the viewer of its author: that one hurts anybody.
  const { cos: cos$2, sin: sin$3, hypot, atan2, random } = Math;
  function createTrace({ E, energy, line, lamp, puff, X, Y }) {
    return {
      // Lit. `w`: how thick, as in energy.beam.
      ray(path, w, time, moving, from = 1, hue = 'green') {
        for (let i = from; i < path.length - 1; i++) { const [x, y] = path[i], [u, v] = path[i + 1], far = hypot(u - x, v - y), a = atan2(v - y, u - x); E.save(); E.translate(X(x), Y(y)); E.rotate(a); energy.beam(hue, 0, 0, 1, far, w, time); E.restore(); if (i) energy.burst('green', X(x), Y(y), w * 1.9, time * 9, .9); for (let d = 0; d < far; d += 130) lamp(x + cos$2(a) * d, y + sin$3(a) * d, 110, [.5, 1.7, 1], .8); }
        const [x, y] = path.at(-1); if (path.length > from + 1) { energy.burst('green', X(x), Y(y), w * 1.7, -time * 8, .9); if (moving && random() < .6) puff({ look: 'spark', c: '#8dffbf', x, y, vx: (random() - .5) * 190, vy: (random() - .5) * 190, life: .3 }); }
      },
      // While it only aims: the same dots as its first stretch. `u`: how near it is to firing.
      dots(path, u, time, from = 1, tone = '#7dffb8') { for (let i = from; i < path.length - 1; i++) { const [x, y] = path[i], [p, q] = path[i + 1], far = hypot(p - x, q - y) || 1, c = (p - x) / far, s = (q - y) / far; E.globalAlpha = .3 + u * .6; for (let d = (time * 70) % 13; d < far - 6; d += 13) line(E, X(x + c * d), Y(y + s * d), X(x + c * (d + 6)), Y(y + s * (d + 6)), tone, 1 + u); } E.globalAlpha = 1; },
    };
  }

  // The Leviathan: the author's pieces, hung from one another as rules/leviathan-pose.js says. They are never enlarged.
  // Every piece is painted once on a sheet as large as the picture; the direction of its surface and what it hides come from that same sheet.
  // The light of its spines, the dark of its mouth and what shines when it is hit are the author's own drawings and code (articulacion.js). Before it breathes, the light climbs from its tail to its crown (`spines`, in the rig). Its breath is in breath.js.
  const { sin: sin$2, cos: cos$1, min: min$2, max: max$2, PI: PI$1 } = Math, ease$2 = u => { u = min$2(1, max$2(0, u)); return u * u * (3 - 2 * u); }, ramp$1 = (t, a, b) => ease$2((t - a) / (b - a)), turn = (x, y, a) => [x * cos$1(a) - y * sin$2(a), x * sin$2(a) + y * cos$1(a)];
  function createLeviathanShow({ A, Nn, E, energy, lamp, puff, line, X, Y, window: window_ }) {
    let art = null; const plate = canvas(2, 2), K = plate.getContext('2d'), far = canvas(800, 200), F = far.getContext('2d');
    const brings = brought(() => bringSheet('giants/leviathan')), warm = () => { art = brings(); };
    // A piece by its pin, which is where the canvas is.
    const stamp = (k, n) => { const [x, y, w, h] = art.at[n], [u, v, z] = data.LEVIATHAN_RIG.pins[n]; k.drawImage(art.sheet, x, y, w, h, -u * z, -v * z, w * z, h * z); };
    const put = (k, q, more) => { k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); stamp(k, q.id); more?.(); k.restore(); };
    // Its light: the same piece, lit. `u`: how far the light has climbed, from 0 to 1; each piece has its turn, and trembles once it is lit.
    let beat = 0; const level = (n, u, wave = 0) => { const q = data.LEVIATHAN_RIG.spines[n]; if (!q || u < .001) return 0; const v = ramp$1(u, q[0] * .82, q[0] * .82 + .18); return min$2(1, v * (.8 + .08 * sin$2(beat * 9 + q[0] * 9) + .2 * sin$2(PI$1 * min$2(1, max$2(0, (u - q[0] * .82) / .3))) + .16 * wave)); };
    function lit(k, n, u, wave) { const v = level(n, u, wave); if (v < .01) return; const id = n + '-luz', [x, y, w, h] = art.at[id], [pu, pv, z] = data.LEVIATHAN_RIG.pins[id]; k.save(); k.globalAlpha *= v; k.drawImage(art.sheet, x, y, w, h, -pu * z, -pv * z, w * z, h * z); k.restore(); }
    // Where a piece shines the most: a halo of violet, and one of blue inside.
    const halos = (n, u, wave) => { const v = level(n, u, wave); if (v < .02) return; for (const [x, y, r] of data.LEVIATHAN_RIG.spines[n].slice(1)) for (const [c, z, o] of [['96,71,237', 1.25, .5], ['80,173,255', .7, .55]]) { const g = E.createRadialGradient(x, y, 0, x, y, r * z); g.addColorStop(0, `rgba(${c},${o * v})`); g.addColorStop(.45, `rgba(${c},${o * v * .35})`); g.addColorStop(1, `rgba(${c},0)`); E.fillStyle = g; E.fillRect(x - r * z, y - r * z, r * z * 2, r * z * 2); } };
    // Its mouth is dark inside.
    function hollow(k, P) { const { skull: u, jaw: v } = P, go = (f, x, y, a) => f.call(k, ...turn(x, y, a)); k.beginPath(); go(k.moveTo, 147, 19, u); go(k.lineTo, 35, -90, u); go(k.lineTo, -164, 1, u); k.bezierCurveTo(...turn(-96, 42, u), ...turn(-97, 84, v), ...turn(-148, 119, v)); go(k.lineTo, 81, 115, v); k.closePath(); }
    const head = (k, P, each) => { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); for (const [n, a] of [['mandibula', P.jaw], ['cabeza', P.skull]]) { k.save(); k.rotate(a); each(n); k.restore(); } k.restore(); };
    const gloom = (k, P) => { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); const g = k.createLinearGradient(-124, 19, 17, 114); g.addColorStop(0, '#1c081e'); g.addColorStop(.31, '#100414'); g.addColorStop(.78, '#30122c'); g.addColorStop(1, '#0e051c'); k.fillStyle = g; hollow(k, P); k.fill(); k.restore(); };
    // While it swims, its body is stretched: the end of each piece melts into the next one, instead of being cut. From where to where along it, and half of how high, in the pixels of the sheet.
    const MELT = { '02-nuca': [40, 95, 150], '03-pecho': [95, 172, 170], '05-cintura': [200, 258, 150], '06-vientre': [200, 255, 150], '07-pedunculo': [230, 310, 130] }, melted = {};
    function melt(n) {
      const [x, y, w, h] = art.at[n], [u, v] = data.LEVIATHAN_RIG.pins[n], [from, to, half] = MELT[n], c = canvas(w, h), k = c.getContext('2d'), m = canvas(600, 600), q = m.getContext('2d'), fill = (g, list) => { for (const [at, o] of list) g.addColorStop(at / 600, `rgba(0,0,0,${o})`); q.fillStyle = g; q.fillRect(0, 0, 600, 600); };
      fill(q.createLinearGradient(0, 0, 600, 0), [[0, 0], [from, 0], [(from + to) / 2, .5], [to, 1]]); q.globalCompositeOperation = 'destination-in'; fill(q.createLinearGradient(0, 0, 0, 600), [[300 - half - 40, 0], [300 - half, 1], [300 + half, 1], [340 + half, 0]]);
      k.drawImage(art.sheet, x, y, w, h, 0, 0, w, h); k.globalCompositeOperation = 'destination-out'; k.translate(u, v); k.rotate(rules.WAY[data.LEVIATHAN_RIG.body.findIndex(o => o[0] === n)]); k.drawImage(m, 0, -300); return c;
    }
    const smooth = (k, q) => { if (!MELT[q.id]) { put(k, q); return; } const [u, v] = data.LEVIATHAN_RIG.pins[q.id]; k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); k.drawImage(melted[q.id] ||= melt(q.id), -u, -v); k.restore(); };
    function trunk(k, P, m) {
      const long = m.swim > .3, tail = max$2(0, 1 - m.swim * 1.4), u = min$2(1, m.swim * 1.4); for (const q of P.far) put(k, q);
      if (long) { put(k, P.body[9]); k.save(); k.globalAlpha *= u; for (const q of rules.links(P)) smooth(k, q); k.restore(); }
      for (let i = P.body.length - (long ? 1 : 0); i--;) { const q = P.body[i]; if (long && rules.CURLED(i)) { if (tail > 0) { k.save(); k.globalAlpha *= tail; put(k, q); k.restore(); } continue; } if (long) { smooth(k, q); if (m.charge > .001) { k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); lit(k, q.id, m.charge, m.wave); k.restore(); } } else put(k, q, () => lit(k, q.id, m.charge, m.wave)); }
      for (const q of P.near) put(k, q);
    }
    // What is on the sheet goes to the three pictures: its colour, a flat surface, and black where it hides the light behind.
    function lay(paint) {
      const c = A.canvas; if (plate.width !== c.width || plate.height !== c.height) { plate.width = c.width; plate.height = c.height; } K.setTransform(1, 0, 0, 1, 0, 0); K.globalAlpha = 1; K.globalCompositeOperation = 'source-over'; K.clearRect(0, 0, plate.width, plate.height); K.setTransform(A.getTransform()); K.imageSmoothingQuality = 'high'; paint(K);
      for (const [k, tone] of [[A, null], [Nn, '#8080ff'], [E, '#000000']]) { if (tone) { K.setTransform(1, 0, 0, 1, 0, 0); K.globalAlpha = 1; K.globalCompositeOperation = 'source-in'; K.fillStyle = tone; K.fillRect(0, 0, plate.width, plate.height); } k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.drawImage(plate, 0, 0); k.restore(); }
    }
    // Every place of the pose, on the screen.
    const seen = f => { const P = rules.poseOf(f), to = q => ({ ...q, x: X(q.x), y: Y(q.y) }); return { ...P, x: X(f.x), y: Y(f.y), body: P.body.map(to), near: P.near.map(to), far: P.far.map(to), eye: to(P.eye), mouth: to(P.mouth), throat: to(P.throat), jet: to(P.jet) }; };
    function whole(P, m, between) { lay(k => trunk(k, P, m)); gloom(A, P); for (const k of [Nn, E]) { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); hollow(k, P); if (k === Nn) k.globalCompositeOperation = 'destination-out'; k.fillStyle = '#000000'; k.fill(); k.restore(); } between?.(); lay(k => head(k, P, n => { stamp(k, n); lit(k, n, m.charge, m.wave); })); }
    // The light of its spines is light too, over the black of what it hides.
    function shine(P, m) { const u = m.charge; if (u < .002) return; const at = n => { E.globalAlpha = .26; lit(E, n, u, m.wave); E.globalAlpha = .34; halos(n, u, m.wave); }; E.save(); E.globalCompositeOperation = 'lighter'; P.body.forEach((q, i) => { if (m.swim > .3 && rules.CURLED(i)) return; E.save(); E.translate(q.x, q.y); E.rotate(q.a); E.scale(q.s, q.s); at(q.id); E.restore(); }); head(E, P, n => { if (data.LEVIATHAN_RIG.spines[n]) at(n); }); E.restore(); }
    return {
      warm, get ready() { return !!art; },
      get art() { warm(); return art; },
      body(g, f, time, moving) {
        warm(); if (!art) return; beat = time; const m = f.m; g.lane; const { X0, Y0, W, H } = window_();
        // Which row it is going to take: the water boils there at the edge of the screen.
        if (f.lane) { const x = W, y = Y(f.lane.y), u = f.lane.u, k = .55 + .45 * sin$2(time * 22); E.save(); E.globalCompositeOperation = 'lighter'; const t = E.createRadialGradient(x, y, 0, x, y, 150 + 90 * u); t.addColorStop(0, `rgba(190,90,255,${.75 * u * k + .1})`); t.addColorStop(.4, `rgba(90,60,230,${.35 * u})`); t.addColorStop(1, 'rgba(20,20,90,0)'); E.fillStyle = t; E.fillRect(x - 250, y - 250, 260, 500); E.restore(); lamp(X0 + W - 10, f.lane.y, 260, [1.5, .6, 2.1], .3 + u * k); if (moving) for (let i = 0; i < 3; i++) puff({ look: 'spark', x: X0 + W - 4, y: f.lane.y + (Math.random() - .5) * 120, vx: -120 - Math.random() * 340 * u, vy: (Math.random() - .5) * 60, life: .5, c: i ? '#9fd8ff' : '#d9b0ff' }); }
        if (f.away) return; const P = seen(f), hot = m.charge, open = m.gape;
        whole(P, m, () => {
          // The light at the bottom of its throat, behind its teeth.
          const u = max$2(hot, m.wave, (f.blow || 0) * .5); if (u > .02) { const J = P.jet, x = J.x + J.dx * J.deep * .45, y = J.y + J.dy * J.deep * .45; energy.burst('violet', x, y, 26 + u * 74 + sin$2(time * 31) * 5, -time * 4, .9 * u); energy.burst('rose', x, y, 14 + u * 52 + sin$2(time * 47) * 4, time * 6, u); if (hot > .5) energy.burst('cyan', x, y, 12 + hot * 26, time * 9, hot); }
          if (hot > .05 && m.wave < .05) for (let i = 0; i < 26; i++) { const v = 1 - (time * (1 + .8 * hot) + i / 26) % 1, J = P.jet, a = Math.atan2(J.dy, J.dx) + sin$2(i * 5.1) * 1.05, r = 24 + v * v * 330, x = J.x + J.dx * J.deep * .8, y = J.y + J.dy * J.deep * .8; E.globalAlpha = hot * (1 - v); line(E, x + cos$1(a) * r, y + sin$2(a) * r, x + cos$1(a) * (r + 8 + 26 * v), y + sin$2(a) * (r + 8 + 26 * v), ['#c98aff', '#ff8ae0', '#7fe4ff'][i % 3], 1.8); } E.globalAlpha = 1;
        });
        shine(P, m); const flick = .8 + .2 * sin$2(time * 40); if (hot > .02) { lamp(f.x - 90, f.y + 20, 150 + 330 * hot, [1.7, .6, 2.3], hot * flick); E.save(); E.globalCompositeOperation = 'lighter'; energy.burst('cyan', P.eye.x, P.eye.y, 20 * hot, time, hot); E.restore(); }
        // Its eye is always lit; what is hit lights up.
        energy.burst('cyan', P.eye.x, P.eye.y, 8, time, .5); if (f.flash > 0) { const u = min$2(1, f.flash / .08); if (f.lit === 'body') { E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .22 * u; for (const q of [...P.body].reverse()) put(E, q); head(E, P, n => stamp(E, n)); E.restore(); } else { const q = f.lit === 'mouth' ? { x: P.x, y: P.y + 6, r: 52, c: 'rose' } : { ...P.eye, r: 40, c: 'cyan' }; energy.burst(q.c, q.x, q.y, q.r * (.8 + u * .5), time * 5, .6 + .4 * u); lamp(X0 + q.x, Y0 + q.y, 170, [1.9, 1.6, 2.2], u); E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .2 * u; head(E, P, n => stamp(E, n)); E.restore(); } }
        lamp(f.x - 50, f.y - 60, 330, [.75, .8, 1.05]); lamp(f.x + 190, f.y + 40, 380, [.6, .62, .9]);
        if (moving && f.s === 'cross') for (let i = 0; i < 4; i++) puff({ look: 'spark', x: f.x + Math.random() * 900, y: f.y + (Math.random() - .5) * 190, vx: 60 + Math.random() * 120, vy: (Math.random() - .5) * 60, life: .7, c: i % 2 ? '#8fdcff' : '#e4fbff' }); if (moving && open > .5 && f.s === 'bite' && Math.random() < .5) puff({ look: 'spark', x: f.x - 70, y: f.y + (Math.random() - .5) * 60, vx: -30, vy: -60 - Math.random() * 60, life: .7, c: '#cfefff' });
      },
      // Very far behind: only its shadow, from left to right. It is painted small, and that makes it soft.
      shadow(g, f, time) {
        if (f.far == null || !art) return; const { W, H } = window_(), u = f.far, z = .36; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-over'; F.globalAlpha = 1; F.clearRect(0, 0, 800, 200); F.setTransform(-z, 0, 0, z, 690, 100); const P = rules.poseOf({ x: 0, y: 0, t: f.t * .55, m: { ...f.m, swim: 1, charge: 0, gape: .25 } }); F.fillStyle = F.strokeStyle = '#000'; trunk(F, { ...P, near: [], far: [] }, { swim: 1, charge: 0 }); head(F, { ...P, x: 0, y: 0 }, n => stamp(F, n)); F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-in'; F.fillStyle = '#020c18'; F.fillRect(0, 0, 800, 200);
        A.save(); A.globalAlpha = .82 * min$2(1, u * 9, (1 - u) * 9); A.imageSmoothingQuality = 'high'; A.drawImage(far, -800 + (W + 810) * u, H * (.4 + .05 * sin$2(u * 5 + 1)) - 100, 800, 200); A.restore();
      },
      jet: f => rules.poseOf(f).jet,
      // What is left of it while it falls (wreck-show.js): round the middle that the rules gave it.
      remains(f, x, y) { warm(); if (!art) return; const P = rules.poseOf({ ...f, x: x - f.mid[0], y: y - f.mid[1] }); whole({ ...P, x: x - f.mid[0], y: y - f.mid[1] }, { ...f.m, charge: 0 }); },
    };
  }

  // The sea of Hydros Prime: its currents, behind the walls, with the author's own picture of one laid along the line of the rules; the bubble of time; and what falls from the ceiling.
  const { sin: sin$1, cos, min: min$1, max: max$1, PI, abs, floor } = Math, B = data.LEVIATHAN.bubble, mod = (v, n) => (v % n + n) % n, TONES = ['#24dbff', '#27ffb0', '#ffcc5e', '#ff53bc', '#986aff', '#4bb4ff'];
  function createSeaShow({ A, Nn, E, energy, lamp, puff, ring, X, Y, on, leviathan, window: window_ }) {
    const heat = new Map(); let threads = null; // how lit each current is; the threads of light that run along them, painted once
    const thread = () => threads ||= TONES.map((_, i) => { const c = canvas(256, 24), k = c.getContext('2d'), t = k.createLinearGradient(0, 0, 256, 0); [['00', 0], ['91', .31], ['f6', .55], ['88', .8], ['00', 1]].forEach(([a, u], j) => t.addColorStop(u, TONES[(i + j) % 6] + a)); k.strokeStyle = t; k.lineCap = 'round'; for (const [w, a] of [[17, .06], [8, .15], [2.6, .8], [1, 1]]) { k.globalAlpha = a; k.lineWidth = w; k.beginPath(); k.moveTo(8, 12); k.lineTo(248, 12); k.stroke(); } return c; });
    // The currents are painted on a sheet of their own, column by column of the picture, so that no slice covers another; and then all together, as light.
    const sheet = canvas(2, 2), K = sheet.getContext('2d'); let z = 1;
    // A picture bent along the line of a current, in narrow slices that lean with it.
    // `near`: how much of it is seen there: it thins out towards an opening, and at its two ends.
    let near = () => 1; const open = o => x => max$1(0, min$1(1, (o.long / 2 - abs(x - o.x)) / 210, o.gap == null ? 1 : (abs(x - o.gap) - data.CURRENT.gap[0] + 34) / 110)) ** 1.5;
    function bend(img, sx, sy, sw, sh, line, x0, x1, high, step) { const a0 = Math.round(X(x0) * z), a1 = Math.round(X(x1) * z), n = a1 - a0, by = Math.round(step * z); if (n < 2) return; const full = K.globalAlpha; for (let a = a0, w; a < a1; a += w) { w = min$1(near(x0 + (x1 - x0) * (a - a0 + by) / n) < 1 ? max$1(3, by >> 2) : by, a1 - a); const u = (a - a0) / n, v = (a + w - a0) / n, shown = near(x0 + (x1 - x0) * (u + v) / 2); if (!shown) continue; K.globalAlpha = full * shown; const y = line(x0 + (x1 - x0) * u), e = line(x0 + (x1 - x0) * v); if (y == null || e == null) continue; K.setTransform(1, (Y(e) - Y(y)) * z / w, 0, 1, a, Y(y) * z); K.drawImage(img, sx + sw * u, sy, max$1(.5, sw * (v - u)), sh, 0, -high * z / 2, w, high * z); } K.globalAlpha = full; }
    function current(g, o, P, time, moving) {
      const { X0, W } = window_(), x0 = o.x - o.long / 2, x1 = o.x + o.long / 2; if (x1 < X0 || x0 > X0 + W) return false; const L = g.lane, mine = L.flow === o.id, was = heat.get(o.id) || 0, h = was + ((mine ? 1 : 0) - was) * .12; heat.set(o.id, h); const line = x => rules.depthOf(o.gap == null ? o : { ...o, gap: null }, x, L.t); near = open(o); const from = max$1(x0 + 1, X0 - 30), to = min$1(x1 - 1, X0 + W + 30), way = sin$1(o.seed) > 0 ? 1 : -1;
      const [sx, sy, sw, sh] = P.at.corriente, part = x => sx + sw * (x - x0) / o.long, beat = .05 * sin$1(time * 1.9 + o.seed), low = x => { const y = line(x); return y == null ? null : y + 12 * sin$1(time * .8 + o.seed + x * .006); };
      K.globalCompositeOperation = 'screen'; K.globalAlpha = (.3 + beat) * (1 + h * .7); bend(P.sheet, part(from), sy, part(to) - part(from), sh, line, from, to, data.CURRENT.band * 3.1, 16); K.globalAlpha *= .4; bend(P.sheet, part(from), sy, part(to) - part(from), sh, low, from, to, data.CURRENT.band * 2.1, 22);
      // The lines of the current: threads of light that run along it, each one at its own depth.
      const all = thread(); for (let j = 0; j < 17; j++) { const v = 120 + j % 4 * 65, span = o.long + 300, len = 150 + 120 * abs(sin$1(j * 2.3)), head = x0 - 150 + mod(j * 173.7 + o.seed * 90 + way * time * v, span), a = max$1(from, head), b = min$1(to, head + len); if (b - a < 8) continue; const q = sin$1(j * 76.4) * data.CURRENT.band * .95, at = x => { const y = line(x); return y == null ? null : y + q + 7 * sin$1(x * .021 + time * 1.7 + j); }, u = min$1(1, (head + len / 2 - x0) / 110, (x1 - head - len / 2) / 110); if (u <= 0) continue; K.globalAlpha = (.6 + .3 * sin$1(time * 2 + j * 1.9)) * u * min$1(1, .8 + h); bend(all[j % 6], 256 * (a - head) / len, 0, 256 * (b - a) / len, 24, at, a, b, 12, 20); }
      K.setTransform(z, 0, 0, z, 0, 0); for (let i = 0; i < 34; i++) { const x = x0 + mod(i * 91.7 + way * time * (30 + i % 3 * 34), o.long); if (x < from || x > to || near(x) < .5) continue; const y = line(x) + data.CURRENT.band * 1.2 * sin$1(i * 141.1) + 6 * sin$1(time * 2 + i); K.globalAlpha = .35 + .5 * abs(sin$1(time * (1 + i % 4) + i)); K.fillStyle = TONES[i % 6]; K.beginPath(); K.arc(X(x), Y(y), .7 + i % 3 * .6, 0, 7); K.fill(); }
      for (let x = from + 60; x < to; x += 210) if (near(x) > .5) lamp(x, line(x), 130, [.35, .95, 1.2], .35 + h * .4);
      if (mine && moving) { const p = g.player, fast = L.want > 1; for (let i = 0; i < 2; i++) puff({ look: 'spark', x: p.x + (Math.random() - .5) * 60, y: p.y + (Math.random() - .5) * 50, vx: (fast ? -260 : 30) * Math.random(), vy: (Math.random() - .5) * (fast ? 40 : 90), life: fast ? .35 : .8, c: TONES[floor(Math.random() * 6)] }); } return true;
    }
    function currents(g, P, time, moving) {
      const c = E.canvas, { X0, W } = window_(); if (!rules.flows(g).some(o => abs(o.x - X0 - W / 2) < (o.long + W) / 2)) return; z = E.getTransform().a; if (sheet.width !== c.width || sheet.height !== c.height) { sheet.width = c.width; sheet.height = c.height; } K.setTransform(1, 0, 0, 1, 0, 0); K.globalCompositeOperation = 'source-over'; K.globalAlpha = 1; K.clearRect(0, 0, sheet.width, sheet.height); let any = false; for (const o of rules.flows(g)) any = current(g, o, P, time, moving) || any; if (!any) return;
      // Their colour changes along them, as in mother-of-pearl.
      K.setTransform(1, 0, 0, 1, 0, 0); K.globalCompositeOperation = 'source-atop'; K.globalAlpha = .4; const w = sheet.width, off = mod(X0 * z * .5 - time * 60 * z, w), t = K.createLinearGradient(-off, 0, w * 2 - off, sheet.height * .5); for (let i = 0; i <= 12; i++) t.addColorStop(i / 12, TONES[i % 6]); K.fillStyle = t; K.fillRect(0, 0, w, sheet.height);
      E.save(); E.setTransform(1, 0, 0, 1, 0, 0); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .8; E.drawImage(sheet, 0, 0); E.restore();
    }
    // The outline of a piece, all of one tone.
    const flats = {}, flat = (P, n, tone) => flats[n + tone] ||= (() => { const [x, y, w, h] = P.at[n], c = canvas(w, h), k = c.getContext('2d'); k.drawImage(P.sheet, x, y, w, h, 0, 0, w, h); k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, w, h); return c; })();
    // The bubble: the author's, and its light. The more it has been hit, the more it trembles.
    function bubble(x, y, r, time, { hurt = 0, flash = 0, at = 0, k = 1 } = {}) {
      const P = leviathan.art; if (!P || k <= 0) return; const [sx, sy, sw, sh] = P.at.burbuja, w = r * 2.06 * (1 + .022 * sin$1(time * 3.1) + hurt * .03 * sin$1(time * 23)), h = r * 2.06 * (1 - .022 * sin$1(time * 3.1) + hurt * .03 * cos(time * 19));
      for (const [c, a, turn] of [[A, .95, time * .22], [E, .5, time * .22], [E, .32, -time * .37]]) { c.save(); if (c === E) c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * k; c.translate(X(x), Y(y)); c.rotate(turn); c.scale(w / sw, h / sh); c.drawImage(P.sheet, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); c.restore(); }
      E.save(); E.globalCompositeOperation = 'lighter'; const t = E.createRadialGradient(X(x), Y(y), r * .55, X(x), Y(y), r * 1.5); t.addColorStop(0, 'rgba(60,150,255,0)'); t.addColorStop(.42, `rgba(110,170,255,${.2 * k})`); t.addColorStop(1, 'rgba(80,40,200,0)'); E.fillStyle = t; E.fillRect(X(x) - r * 1.6, Y(y) - r * 1.6, r * 3.2, r * 3.2); E.restore();
      if (flash > 0) { const u = min$1(1, flash / .1); energy.burst('cyan', X(x) + cos(at) * r * .8, Y(y) + sin$1(at) * r * .8, 22 * u, time * 5, u); ring(X(x), Y(y), r * (1.04 + .12 * (1 - u)), '#c8f4ff', 2, 0, 1, 1, .8 * u); } lamp(x, y, r * 3.4, [.55, .95, 1.5], .8 * k);
    }
    return {
      // Behind the walls.
      back(g, time, moving) {
        const P = leviathan.art; leviathan.warm(); if (!P) return; const f = g.lane.boss; if (f && !f.gone && f.m) leviathan.shadow(g, f, time); currents(g, P, time, moving);
      },
      // What comes loose from the ceiling: first dust, and then the rock.
      rubble(g, moving) { const P = leviathan.art; if (P) for (const o of g.lane.fall || []) { if (!on(o.x, o.y, 60)) continue; const wait = o.wait > 0; if (wait && moving && Math.random() < .5) puff({ look: 'chip', x: o.x + (Math.random() - .5) * o.r * 1.6, y: o.y + 4, vx: (Math.random() - .5) * 26, vy: 40 + Math.random() * 90, g: 260, life: .7, r: .8 + Math.random() * 1.6, c: ['#31556b', '#4f7f8c', '#22364a'][o.id % 3] }); const [sx, sy, sw, sh] = P.at['roca' + o.id], k = o.r * 2.3 / max$1(sw, sh), x = X(o.x) + (wait ? (Math.random() - .5) * 2.4 : 0), y = Y(wait ? o.y - o.r * (.5 + min$1(1, o.wait) * .8) : o.y); for (const [c, tone] of [[A], [Nn, '#8080ff'], [E, '#000000']]) { c.save(); c.translate(x, y); c.rotate(o.a); c.scale(o.flip ? -k : k, k); c.imageSmoothingQuality = 'high'; if (tone) c.drawImage(flat(P, 'roca' + o.id, tone), -sw / 2, -sh / 2); else c.drawImage(P.sheet, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); c.restore(); } lamp(o.x, o.y, 70, [.6, .9, 1.1], .6); } },
      bubbles(g, time) { for (const f of g.foes) if (f.role === 'bubble' && !f.gone && on(f.x, f.y, B.r * 2)) bubble(f.x, f.y, B.r * min$1(1, .25 + f.t * 1.6), time, { hurt: 1 - f.hp / f.maxHp, flash: f.flash, at: f.hitAt }); },
      // Round the ship while time stands still; at the end it is about to burst.
      held(g, time) { const L = g.lane, h = L.stasis; if (!h) return; const late = max$1(0, h.t - B.secs + .8) / .8; bubble(h.x, h.y, B.r * (1 + .05 * late * sin$1(time * 40)), time * .35, { hurt: late, k: late > 0 && floor(time * 16) % 2 ? .6 : 1 }); },
      // What a bite leaves for a while: the ship can hardly move.
      numb(g, time, moving) { const L = g.lane, p = g.player; if (!(L.numb > 0)) return; const u = min$1(1, L.numb * 2); energy.burst('violet', X(p.x), Y(p.y), 30 + sin$1(time * 17) * 3, time * 2, .4 * u); if (moving && Math.random() < .6) puff({ look: 'veil', x: p.x + (Math.random() - .5) * 46, y: p.y + (Math.random() - .5) * 22, vx: -20, r: 5 + Math.random() * 5, life: .6 }); },
      event(e) {
        const spray = (n, v, c, r = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; puff({ look: 'spark', x: e.x + cos(a) * r, y: e.y + sin$1(a) * r, vx: cos(a) * v * (.4 + Math.random()), vy: sin$1(a) * v * (.4 + Math.random()), life: .35 + Math.random() * .4, c: c[i % c.length] }); } };
        if (e.type === 'pop') { spray(34, 190, TONES, e.r * .9); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: e.r * .9, life: .16, a: 0 }); return 3; } if (e.type === 'stasis') { spray(20, -90, TONES, B.r * 1.5); return 2; } if (e.type === 'current') { spray(e.fast ? 16 : 9, e.fast ? 170 : 60, TONES); return e.fast ? 2 : 0; }
        if (e.type === 'jaws') { for (let i = 0; i < 26; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 90, y: e.y + (Math.random() - .5) * 60, vx: (Math.random() - .7) * 220, vy: (Math.random() - .5) * 180, life: .6, c: i % 3 ? '#cfefff' : '#8fb8ff' }); return 6; } if (e.type === 'bitten') { spray(26, 230, ['#d7a0ff', '#ffffff', '#8a5cff']); return 9; } return { roar: 9, lunge: 3, seabreath: e.own ? 6 : 13, seacharge: 2 }[e.type] || 0;
      },
      // What the pass of the breath needs (breath.js); null when there is none.
      breath(g, time) { const f = g.lane?.boss, m = f?.m; if (!m || f.gone || !(m.wave > .01)) return null; const { X0, Y0, W, H } = window_(), P = leviathan.jet(f), h = g.lane.stasis; for (let i = 0; i < 7; i++) lamp(P.x + P.dx * (P.deep + i * 120), min$1(rules.CY + rules.HALF, max$1(rules.CY - rules.HALF, P.y + P.dy * (P.deep + i * 120) + (i % 2 ? 90 : -90) * min$1(1, i / 3))), 330, i % 3 ? [1.9, .7, 2.4] : [.8, 1.5, 2.4], m.wave * (.85 + .15 * sin$1(time * 37 + i))); return { view: [X0, Y0, W, H], mouth: [P.x, P.y, m.wave], way: [P.dx, P.dy, P.deep, P.half], hall: rules.HALF, shelter: h ? [h.x, h.y, B.r] : [0, 0, 0], t: time, age: max$1(0, f.t0 - data.LEVIATHAN.breath.fire) }; },
    };
  }

  // Umbra, the ship of the Leviathan: the light of its nine spines, over its own picture and in its same pose, and its breath, which is the one of the Leviathan (breath.js) at the size of a ship.
  // The light is the author's drawing (scripts/wings.py). Each spine is a slice of it, from the tail to the crown.
  // Where each slice starts, out of 320, and when its light comes in the power, in seconds. `STRONG`: how many times it is laid, because on a ship it is so small.
  const FROM = [0, 56, 80, 100, 122, 144, 166, 188, 216, 320], WHEN = [0, .115, .23, .345, .46, .575, .69, .83, .965], { min, max, sin } = Math, STRONG = 3.2, ramp = (t, a, b) => { const u = min(1, max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  function createUmbraShow({ E, energy, lamp, puff, X, Y, snap, window: window_ }) {
    let art = null; const lit = new Float32Array(data.SPINES.n), B = data.SPINES.breath, brings = brought(() => bringSheet('giants/umbra-glow')), warm = () => { art = brings(); };
    // How much each one shines: in the power, one after another; before, those that its kills have lit.
    const want = (g, i, time) => { const s = g.special, L = g.lane; if (s?.id === 'umbra') return ramp(s.t, WHEN[i], WHEN[i] + .124) * (1 - ramp(s.t, B.to - .1 + .016 * i, B.to + .1 + .016 * i)); if (g.sigh) return 1; if (L) return L.rays.some(o => o.breath) ? 1 : L.charge > 0 ? ramp(L.charge, i / 9, (i + 1) / 9) * (.75 + .25 * L.charge) : 0; return i < (g.spines || 0) ? .5 + .08 * sin(time * 3 + i) : 0; };
    // Its breath, now: how strong it is, how wide, and how far it goes: in a side stage, as far as what is solid. Null when there is none.
    function now(g) { const s = g.special; if (s?.id === 'umbra' && s.t > B.from) return { k: ramp(s.t, B.from, B.from + .16) * (1 - ramp(s.t, B.to - .1, B.to + .16)), wide: B.wide, age: s.t - B.from }; const q = g.sigh, S = data.SPINES.sigh, ray = g.lane?.rays.find(o => o.breath); return q ? { k: ramp(q.t, 0, .08) * (1 - ramp(q.t, S.life - .16, S.life)), wide: S.wide, age: q.t } : ray ? { k: ramp(ray.t, 0, .12) * (1 - ramp(ray.t, ray.life - .18, ray.life)), wide: ray.w, age: ray.t, far: rules.rayLength(g.world, g.player.x + data.SPINES.mouth, g.player.y, 1, 1200) } : null; }
    return {
      // Over the ship, that has just been drawn. `look`: its pictures; `frame`: which one of the seven.
      spines(g, look, frame, px, py, dt, time) {
        warm(); const p = g.player; let all = 0; for (let i = 0; i < lit.length; i++) { const u = want(g, i, time); lit[i] += (u - lit[i]) * (g.special ? 1 : 1 - Math.exp(-dt * 9)); all += lit[i]; } if (!art || all < .02) return;
        const [x, y, w, h] = art.at['l' + min(6, max(0, frame))], z = look.w / w, at = FROM.map(u => Math.round(u * w / 320)), left = snap(px - look.w / 2), top = snap(py - look.h / 2);
        E.save(); E.globalCompositeOperation = 'lighter'; if (p.dir < 0) { E.translate(left * 2 + look.w, 0); E.scale(-1, 1); }
        lit.forEach((u, i) => { if (u < .02) return; const v = u * (.92 + .08 * sin(time * 27 + i * 2)) * STRONG; for (let n = v; n > .01; n--) { E.globalAlpha = min(1, n); E.drawImage(art.sheet, x + at[i], y, at[i + 1] - at[i], h, left + at[i] * z, top, (at[i + 1] - at[i]) * z, h * z); } }); E.restore();
        lamp(p.x - p.dir * 18, p.y, 60 + all * 9, [.5, .55, 1.9], all / 9); if (g.special?.t < B.from) { const u = g.special.t / B.from, r = 5 + u * 13; energy.burst('violet', px + p.dir * data.SPINES.mouth, py, r, -time * 6, u); energy.burst('cyan', px + p.dir * data.SPINES.mouth, py, r * .5, time * 8, u); lamp(p.x + p.dir * data.SPINES.mouth, p.y, 40 + 90 * u, [1.6, .6, 2.2], u); }
      },
      // `taken`: that pass is busy with another breath, or there is no place for it here: then it is a plain ray.
      breath(g, time, taken, moving) {
        const q = now(g); if (!q || q.k < .01) return null; const p = g.player, x = p.x + p.dir * data.SPINES.mouth, { X0, Y0, W, H } = window_(); for (let i = 0; i < 5; i++) lamp(x + p.dir * (20 + i * W * .16), p.y, 90 + q.wide * 3, i % 2 ? [.7, 1.2, 2.1] : [1.7, .6, 2.2], q.k * (.85 + .15 * sin(time * 37 + i)));
        if (moving && Math.random() < .7) puff({ look: 'spark', x: x + p.dir * Math.random() * W * .6, y: p.y + (Math.random() - .5) * q.wide * 2, vx: p.dir * (120 + Math.random() * 260), vy: (Math.random() - .5) * 90, life: .4, c: Math.random() < .5 ? '#c98aff' : '#7fe4ff' });
        if (taken) { energy.beam('rift', X(x), Y(p.y), p.dir, min(W, q.far || W), q.wide * q.k, time); return null; } return { view: [X0, Y0, W, H], mouth: [x - p.dir * 7, p.y, q.k], way: [p.dir, 0, 9, q.wide * .012], hall: q.wide * .92, shelter: [0, 0, 0], t: time, age: q.age, far: q.far };
      },
    };
  }

  // The connector of the honeycomb stage (and, in other colours, of the flesh and the lava ones), with the author's pieces and in the order of the author's layers, from back to front:
  // the dark back of the spike, the dome, the balls, the first link, the root, each further link over the one before, and the spike. Rules in rules/lane-stalks.js.
  const SKINS = { amber: { file: 'giants/stalk', lamp: [1.7, 1, .3], c: ['#ff8a1c', '#ffc04a', '#a85a1e', '#5b3a52'] }, flesh: { file: 'giants/stalk-flesh', lamp: [1.5, .5, .4], c: ['#c81e2e', '#ff7a6a', '#8a1420', '#e8c89a'] }, lava: { file: 'giants/stalk-lava', lamp: [2, .8, .2], c: ['#ff5a0a', '#ffd060', '#3a2a28', '#6a4a40'] } };
  function createStalkShow({ A, Nn, E, energy, lamp, puff, X, Y }) {
    let pics = null, skin = SKINS.amber; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], sets = {};
    // One piece, on the point it turns on. `lit`: how much it shines when something hits it.
    const piece = (id, x, y, a, lit, z = 1) => { const q = data.STALK_PIECES[id]; for (const [c, l] of LAYERS) { c.save(); c.translate(x, y); if (a) c.rotate(a); if (z !== 1) c.scale(z, z); c.drawImage(pics[id][l], -q.at[0], -q.at[1]); if (lit > 0 && l === 'e') { c.globalAlpha = lit; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -q.at[0], -q.at[1]); } c.restore(); } };
    return {
      // Brought when the stage begins, so that it is ready before the first one comes.
      ready(art) { skin = SKINS[data.STALK.skins[art]] || SKINS.amber; pics = (sets[skin.file] ||= lent(skin.file))(); return !!pics; },
      draw(f, time) {
        if (!pics || !f.bend) return; const all = rules.joints(f), n = f.links, k = f.k, lit = f.flash > 0 ? .6 : 0, at = i => [all[i][0] / k, all[i][1] / k, all[i][2]], grown = i => i === n - 1 ? .35 + .65 * f.fresh : 1, [sx, sy, sa] = at(n);
        for (const [c] of LAYERS) { c.save(); c.imageSmoothingQuality = 'high'; c.translate(X(f.x0), Y(f.y0)); c.scale(-k * (f.face || 1), k * f.side); }
        piece('back', sx, sy, sa, 0); piece('dome', 0, 0, f.tilt || 0, 0); for (let i = 1; i <= n; i++) { const [x, y] = at(i); piece('ball', x, y, all[i - 1][2], lit, i === n ? grown(n - 1) : 1); }
        if (n) piece('link', ...at(0), lit, grown(0)); else piece('spike', sx, sy, sa, lit); piece('base', 0, 0, f.tilt || 0, 0); for (let i = 1; i < n; i++) piece('link', ...at(i), lit, grown(i)); if (n) piece('spike', sx, sy, sa, lit);
        for (const [c] of LAYERS) c.restore(); const soft = rules.limbs(f).at(-4), end = rules.limbs(f).at(-1), wound = f.s === 'coil' ? Math.min(1, f.wind / data.STALK.sting.coil) : 0; if (wound) { energy.burst('orange', X(end[0]), Y(end[1]), 5 + wound * 17 + Math.random() * 4, time * 6, .4 + wound * .6); lamp(end[0], end[1], 60 + wound * 90, skin.lamp, wound); } lamp(soft[0], soft[1], 130 * k * 4, f.hunt ? skin.lamp : skin.lamp.map(v => v * .65), f.flash > 0 ? 1.2 : .7); lamp(f.x0, f.y0, 300 * k, skin.lamp.map(v => v * .6), .6);
      },
      // A link comes off: amber and bits of shell, and a burst of light.
      severed(e) { const r = e.k * 150; puff({ look: 'fire', x: e.x, y: e.y, r: r * .5, life: .35 }); for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 50 + Math.random() * 150; puff(i % 3 ? { look: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .3 + Math.random() * .3, c: skin.c[i % 2] } : { look: 'chip', x: e.x + Math.cos(a) * r * .4, y: e.y + Math.sin(a) * r * .4, vx: Math.cos(a) * v * .7, vy: Math.sin(a) * v * .7 - 20, life: .8, r: 1.5 + Math.random() * 2.2, c: skin.c[2 + i % 2] }); } },
    };
  }

  // What the Echo Sounder has marked: a light that sweeps the wall that breaks, and one around the loose things that the region hides. Only light, over what is already there.
  function createSounderShow({ E, ring, box, lamp, X, Y, on, energy }) {
    const COLD = '#6ff0d8';
    return {
      draw(g, time) {
        for (const q of rules.walls(g)) {
          if (!q.sounded) continue; const m = rules.wallOf(q); if (!on(m.x, m.y, 120)) continue; const u = time * .55 % 1, y0 = m.y - 70 + u * 140;
          for (const i of q.plug) { if (g.world.tiles[i] !== rules.CRACKED) continue; const x = i % rules.MAP_W * rules.TILE, y = Math.floor(i / rules.MAP_W) * rules.TILE, k = Math.max(0, 1 - Math.abs(y + 8 - y0) / 26); E.globalAlpha = .08 + .05 * Math.sin(time * 3) + k * .42; box(E, X(x), Y(y), rules.TILE, rules.TILE, COLD); } E.globalAlpha = 1;
          for (let i = 0; i < 2; i++) { const v = (time * .4 + i / 2) % 1; ring(X(m.x), Y(m.y), 26 + v * 52, COLD, 1.4, 0, 1, 1, (1 - v) * .55); } lamp(m.x, m.y, 130, [.25, 1.1, .95], .8 + .2 * Math.sin(time * 3));
        }
        for (const o of g.items) if (o.sounded && !o.gone && on(o.x, o.y, 60)) { const v = time * .5 % 1; ring(X(o.x), Y(o.y), 20 + v * 34, COLD, 1.4, 0, 1, 1, (1 - v) * .7); energy.burst('cyan', X(o.x), Y(o.y), 26, time * .4, .35); }
      },
      // On the map, a dot for each one.
      map(g, region, plot, size) { if (region !== g.here) return; for (const q of rules.walls(g)) if (q.sounded) { const m = rules.wallOf(q); plot(m.x / rules.TILE, m.y / rules.TILE, COLD, size); } for (const o of g.items) if (o.sounded && !o.gone && o.region === region) plot(o.x / rules.TILE, o.y / rules.TILE, COLD, size); },
    };
  }

  // What is seen when something is picked up: light that closes on the ship, of the colour of the thing, and a spark that flies to what it has improved. Only light, by code.
  const LAMP$1 = Object.fromEntries(Object.entries(TONES$2).map(([id, [, mid]]) => [id, [1, 3, 5].map(i => parseInt(mid.slice(i, i + 2), 16) / 255 * 1.7)])), ease$1 = u => 1 - (1 - u) ** 3, DULL = '#93a5b5';
  function createGainShow({ E, energy, ring, line, lamp, puff }) {
    const now = [];
    const mote = (px, py, a, r, long, col, w) => line(E, px + Math.cos(a) * r, py + Math.sin(a) * r * .7, px + Math.cos(a) * (r + long), py + Math.sin(a) * (r + long) * .7, col, w);
    // `aim`: where something of the glass is, in units of the picture, or null.
    function spark(o, px, py, aim) {
      const v = (o.t - data.GLEAM.wait) / data.GLEAM.fly; if (v < 0 || v > 1) return; o.at ||= aim(o.to); if (!o.at) return; o.from ||= [px, py];
      const [x1, y1] = o.at, [x0, y0] = o.from, far = Math.hypot(x1 - x0, y1 - y0) || 1, spot = v => { const u = v * v * (1.6 - .6 * v), side = Math.sin(u * 3.1416) * Math.min(60, far * .16); return [x0 + (x1 - x0) * u + (y1 - y0) / far * side, y0 + (y1 - y0) * u - (x1 - x0) / far * side]; };
      const [x, y] = spot(v), [bx, by] = spot(Math.max(0, v - .03)), d = Math.hypot(x - bx, y - by) || 1; E.globalAlpha = Math.min(1, v * 8); energy.comet(o.tone, x, y, (x - bx) / d, (y - by) / d, 1.25); E.globalAlpha = 1;
    }
    return {
      clear() { now.length = 0; },
      react(e, g) { const o = data.gleamOf(e, g); if (!o) return; const twin = now.find(q => q.tone === o.tone && !q.fly && !o.fly && !q.dull === !o.dull && q.t < .15); if (twin) { twin.size = Math.max(twin.size, o.size); return; } now.push({ ...o, t: 0, turn: now.length * 1.3 + (g.time * 7) % 6.283 }); if (now.length > 6) now.shift(); },
      draw(g, { px, py, time, dt, moving, aim }) {
        const p = g.player;
        // While the weapons fire twice as fast the ship is warm, and in the last two seconds it flickers.
        if (g.over > 0) { const end = g.over < 2 ? .5 + .5 * Math.sin(time * 16) : 1; energy.burst('orange', px, py, 34 + Math.sin(time * 9) * 3, time * .7, (.16 + .05 * Math.sin(time * 7)) * end * Math.min(1, g.over * 2)); if (moving && Math.random() < .35) puff({ look: 'spark', x: p.x - p.dir * 20 + (Math.random() - .5) * 16, y: p.y + (Math.random() - .5) * 18, vx: -p.dir * (60 + Math.random() * 90), vy: (Math.random() - .5) * 50, life: .35, c: '#ffb347' }); }
        for (const o of now) {
          if (moving) o.t += dt; const life = o.dull ? data.GLEAM.dull : data.GLEAM.life, u = o.t / life, z = o.size;
          // Nothing gained: a few grey specks that go out as they fall.
          if (o.dull) { if (u < 1) { E.globalAlpha = .55 * (1 - u); for (let i = 0; i < 6; i++) { const x = px + Math.cos(o.turn + i * 1.05) * (20 + u * 9), y = py + Math.sin(o.turn + i * 1.05) * 13 + u * u * 22; line(E, x, y, x, y + 2.4, DULL, 1.3); } E.globalAlpha = 1; } continue; }
          if (u < 1) {
            const [, mid, hot] = TONES$2[o.tone], k = ease$1(u), fade = (1 - u) ** 1.5; energy.burst(o.tone, px, py, (24 + 16 * u) * z, o.turn, .5 * fade); lamp(p.x, p.y, 70 + 80 * z, LAMP$1[o.tone], fade);
            if (z > .7) ring(px, py, (56 - 32 * k) * z, mid, 1.5, 0, 1, .66, .55 * Math.min(1, u * 6) * (1 - u)); E.globalAlpha = Math.min(1, u * 8) * (1 - u * u); const n = Math.round(12 * z); for (let i = 0; i < n; i++) mote(px, py, o.turn + i / n * 6.283 + k * .9, (62 * (1 - k) + 9) * z * (.8 + (i * 7 % 5) * .1), 7 * (1 - u) + 1, i % 3 ? mid : hot, 1.4); E.globalAlpha = 1;
            if (o.wave) ring(px, py, 24 + (o.wave - 24) * u, mid, 2.2, 0, 1, 1, .4 * (1 - u));
          }
          if (o.fly) spark(o, px, py, aim);
        }
        for (let i = now.length - 1; i >= 0; i--) if (now[i].t > (now[i].fly ? data.GLEAM.wait + data.GLEAM.fly : now[i].dull ? data.GLEAM.dull : data.GLEAM.life)) now.splice(i, 1);
      },
    };
  }

  // The teeth of the flesh stage, with the author's pieces, drawn behind the ground; the roots of the forest one, that nearly always go behind it too; and the dust of their moves. Rules in rules/lane-teeth.js.
  function createToothShow({ A, Nn, E, lamp, puff, X, Y }) {
    const sets = {}; let pics = null, asked = ''; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
    const spray = (e, n, v) => { for (let i = 0; i < n; i++) puff({ look: i % 3 ? 'chip' : 'spark', x: e.x + (Math.random() - .5) * 180 * e.k, y: e.y - e.side * 4, vx: (Math.random() - .5) * v, vy: -e.side * Math.random() * v, life: .4 + Math.random() * .4, r: 1 + Math.random() * 2, c: (e.skin ? ['#c9a06a', '#6a4a30', '#6f8a34'] : ['#e8d6a8', '#b8323e', '#7a1626'])[i % 3] }); };
    return {
      ready(kind) { asked = kind; pics = (sets[kind] ||= lent('giants/' + kind))(); return !!pics; },
      draw(f, time) {
        if (!pics || !f.s || !!f.skin !== (asked === 'root')) return; const B = rules.toothOf(f), shake = f.s === 'warn' ? Math.sin(time * 66) * (.8 + f.wind * 2.2) : f.flash > 0 ? Math.sin(time * 90) * 1.4 : 0, id = f.skin ? 'root' + rules.poseOf$1(f) : 'tooth' + f.shape;
        for (const [c, l] of LAYERS) { c.save(); c.imageSmoothingQuality = 'high'; c.translate(X(f.x0) + shake * (f.skin ? .4 : 1), Y(f.skin ? f.out : rules.tipOf(f)) + (f.s === 'warn' && !f.skin ? Math.cos(time * 51) * f.wind * 1.6 : 0)); c.scale(f.k, f.k * f.side); if (f.skin) c.rotate(f.tilt + shake * .008); c.scale(f.flip, 1); const top = f.skin ? -B.at[1] : 0; c.drawImage(pics[id][l], -B.at[0], top); if (f.flash > 0 && l === 'e') { c.globalAlpha = .35; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -B.at[0], top); } c.restore(); }
        lamp(f.x, f.y, 90 + f.high * .3, f.skin ? [.75, .8, .6] : [1, .72, .6], .6);
      },
      event(e) { if (e.type === 'toothdown') spray(e, 14, 130); if (e.type === 'toothwarn') spray(e, 10, 90); if (e.type === 'toothsnap') spray({ ...e, y: e.y + e.side * 10 }, 12, 170); },
    };
  }

  // What is seen in the last chapter and in its endings (rules/tale-eight.js, tale-help.js and tale-ends.js): light, and ships and pieces that there already are.
  function createTaleLasts({ A, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y }, { still, work }) {
    // Everybody talking at once: many small lights, each one with its own pace, and what they say going out in circles.
    function babble(o, g, time) {
      const x = X(o.x), y = Y(o.y); for (let i = 0; i < 26; i++) { const a = i * 2.399, r = 13 * Math.sqrt(i + 1), b = Math.max(0, Math.sin(time * (1.7 + i * .31 % 2) + i * 1.9)) ** 2; if (b < .05) continue; const px = x + Math.cos(a + time * .05) * r * 1.5, py = y + Math.sin(a + time * .05) * r; disc(E, px, py, 1.4 + b * 1.4, i % 4 ? '#ffe6c0' : '#9fe8ff'); energy.burst(i % 4 ? 'gold' : 'cyan', px, py, 9 + b * 11, time * .3 + i, b * .9); }
      for (let i = 0; i < 4; i++) { const u = (time * .2 + i / 4) % 1; ring(x, y, 24 + u * 160, '#ffe6c0', 1.4, 0, 1, .9, (1 - u) * .45); } lamp(o.x, o.y, 280, [1.2, 1.05, .8], .8);
    }
    // A corridor with a way out for each year. They get smaller towards the end, and each one has its own light.
    function years(o, g, time) {
      const x = X(o.x), y = Y(o.y); for (let i = 8; i >= 0; i--) { const k = 1 / (1 + i * .22), px = x - 190 + i * 62 - i * i * 2.2, tall = 74 * k, wide = 17 * k, b = .55 + .35 * Math.sin(time * (.8 + i * .13) + i * 1.7), gr = E.createLinearGradient(px, y - tall, px, y + tall); gr.addColorStop(0, '#fff0d000'); gr.addColorStop(.35, '#fff3dcd0'); gr.addColorStop(.8, '#ffd9a0a0'); gr.addColorStop(1, '#ffd9a000'); E.globalAlpha = b; E.fillStyle = gr; E.fillRect(px - wide / 2, y - tall, wide, tall * 2); energy.burst(i % 3 === 1 ? 'cyan' : i % 3 ? 'gold' : 'rose', px, y, 26 * k, time * .1 + i, b * .5); } E.globalAlpha = 1; lamp(o.x, o.y, 380, [1.35, 1.15, .85], .9);
    }
    // One light, at the usual distance. When it is time, there are two for a moment, and then none.
    function neighbour(o, g, time) {
      const gone = ['burning', 'doors'].includes(g.tale.at); if (gone) o.left = (o.left || 0) + .016; const u = o.left || 0, k = u < 1.2 ? 1 : Math.max(0, 1 - (u - 1.2) / 2.4); if (!k) return; const x = X(o.x) + 60 + Math.max(0, u - 1.2) * 90, y = Y(o.y) - 30 + Math.sin(time * .5) * 5;
      for (const [dx, lit] of [[-13, 1], [13, gone ? 1 : 0]]) if (lit) { energy.burst('cyan', x + dx, y, 13, time * .2, .9 * k); disc(E, x + dx, y, 1.7 * k, '#ffffff'); } lamp(o.x + 60, o.y - 30, 150, [.35, 1.1, 1.2], k);
    }
    // People on their feet, with a light each, looking up.
    function lanterns(o, g, time) { const x = X(o.x), y = Y(o.base ?? o.y + 30); for (let i = 0; i < 10; i++) { const px = x - 33 + i * 7.4 + Math.sin(i * 7.3) * 2, py = y - 14 - Math.abs(Math.sin(i * 3.1)) * 5 + Math.sin(time * .9 + i) * .8, b = .6 + .3 * Math.sin(time * (2 + i % 3) + i * 2.1); line(A, px, py + 2, px, y, '#141a24', 4.4); disc(A, px, py - 1, 2.6, '#141a24'); energy.burst('gold', px + 4, py + 5, 6, time * .4 + i, b); disc(E, px + 4, py + 5, 1.1, '#fff2d0'); if (i % 4 === 1) lamp(o.x - 33 + i * 7.4, (o.base ?? o.y + 30) - 12, 90, [1.3, .95, .5], b); } }
    // A candle behind a door.
    function candle(o, g, time) { const x = X(o.x), y = Y((o.base ?? o.y + 30) - 26), b = .8 + .12 * Math.sin(time * 7.1) * Math.sin(time * 2.3), q = E.createLinearGradient(x, y - 24, x, y + 26); q.addColorStop(0, '#ffcf8a20'); q.addColorStop(1, '#ffb85a90'); E.globalAlpha = b; E.fillStyle = q; E.fillRect(x - 9, y - 22, 18, 48); E.globalAlpha = 1; energy.fire('gold', x, y + 10, 0, 7, 3); energy.burst('gold', x, y + 6, 26, time * .1, .6 * b); lamp(o.x, (o.base ?? o.y + 30) - 20, 260, [1.6, 1.05, .5], b); }
    // A lamp, a panel and a lever.
    function lever(o, g, time) { const x = X(o.x), y = Y((o.base ?? o.y + 49) - 49), on = !o.done, dim = on ? .75 + .1 * Math.sin(time * 1.6) : Math.max(.15, 1 - (o.off = (o.off || 0) + .012)); sprite(S.console, 0, x, y + 22, 1); energy.burst('gold', x, y - 34, 20, time * .1, dim); disc(E, x, y - 34, 2.4, '#fff4da'); const a = -0.9 + (o.charge || 0) * 1.8; line(A, x + 16, y + 14, x + 16 + Math.sin(a) * 20, y + 14 - Math.cos(a) * 20, '#c9a468', 3.4); energy.burst(o.near ? 'green' : 'gold', x + 16 + Math.sin(a) * 20, y + 14 - Math.cos(a) * 20, 7 + (o.charge || 0) * 6, time, on ? .9 : .3); lamp(o.x, (o.base ?? o.y + 49) - 79, 250, [1.4, 1.1, .7], dim); if (o.asks) work(x, y, o, 90, time); }
    // The ship of whoever went home, a hundred and three years later.
    function rusted(o, g, time) { const y = (o.base ?? o.y + 34) - 17; still({ x: o.x, y, seed: 2, ship: g.tale.flags.mine ? 'scrap' : 'vanguard' }, 0, { alpha: .95, lit: 0, dir: 1 }); const x = X(o.x), py = Y(y); for (let i = 0; i < 15; i++) { const px = x - 44 + i * 6.3, tall = 9 + 8 * Math.abs(Math.sin(i * 2.7)); line(A, px, py + 21, px + Math.sin(time * .8 + i) * 2, py + 21 - tall, i % 3 ? '#4c7a3c' : '#6d9a4a', 1.5); } energy.burst('green', x + 12, py - 8, 9, time * .3, .35 + .1 * Math.sin(time)); lamp(o.x, y, 170, [.9, 1, .7], .7); }

    // ── What those aboard do in the last fight ──
    function wing(o, g, time) { const x = X(o.x), y = Y(o.y) + Math.sin(time * 5) * 2; for (const q of [-6, 9]) energy.fire('cyan', x - 40, y + q, 1, 30 + Math.sin(time * 15 + q) * 5, 6); sprite(S.shuttle, 0, x, y, 1); energy.burst('gold', x + 40, y, 8, time * 3, o.wait > .08 ? .9 : .3); lamp(o.x, o.y, 140, [.5, .9, 1.2], .8); }
    function broadside(o, g, time) { for (const q of [-34, 34]) { const x = X(o.x) - g.player.dir * 26, y = Y(o.y) + q; sprite(S.ships.volkov.whole, 3, x, y, g.player.dir); energy.fire('orange', x - g.player.dir * 26, y, g.player.dir, 16, 4); if (o.wait > .13) energy.burst('gold', x + g.player.dir * 28, y, 13, time * 4, .9); } }
    function bloom(o, g, time) { const x = X(o.x), y = Y(o.y), k = Math.min(1, o.left, o.t * 2); energy.burst('green', x, y, 40 + 5 * Math.sin(time * 1.4), time * .2, .45 * k); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .02; ring(x, y, 110, '#7dffb0', 1.6, a % 1, a % 1 + .04, 1, k); } for (let i = 0; i < 9; i++) { const u = (time * .3 + i / 9) % 1, a = i * 2.4; disc(E, x + Math.cos(a) * 80 * Math.sqrt((i + 1) / 9), y + 50 - u * 90, 1.3, '#c8ffdf'); } lamp(o.x, o.y, 240, [.5, 1.4, .75], k); }
    function web(o, g, time) { const p = g.player, k = Math.min(1, o.left); for (const f of g.foes) if (f.slow > 0 && !f.gone && Math.hypot(f.x - p.x, f.y - p.y) < 700) { E.globalAlpha = k * .7; line(E, X(p.x), Y(p.y), X(f.x), Y(f.y), '#e2c8ff', 1); energy.burst('violet', X(f.x), Y(f.y), 12, time, k * .8); } E.globalAlpha = 1; }
    // The veins of whoever feels it coming light up a moment before each blow.
    function omen(g, time) { if (!(g.veins > 0)) return; const b = rules.boss(g); if (!b || !(b.wait < .5)) return; const k = 1 - Math.max(0, b.wait) / .5; energy.burst('rose', X(b.x), Y(b.y), 60 + 80 * k, time, .5 * k); ring(X(b.x), Y(b.y), 190 - 60 * k, '#ff9ad0', 2.4, 0, 1, .85, k * .8); energy.burst('rose', X(g.player.x), Y(g.player.y), 18, time * 2, .6 * k); }
    return { look: { babble, years, neighbour, lanterns, candle, lever, rusted, wing, broadside, bloom, web }, omen };
  }

  // The places of the story from the third chapter on (rules/tale-way.js, `look`), with the drawings that there already are and light. The large pieces of the ground are scenery of the region; here goes what happens on them.
  const GREEN$1 = '#7dffb0', AMBER = '#ffcf6a', COLD$1 = '#7fc8ff', CALM = '#ffe2b0';
  function createTalePlaces({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }, { still, faint, pods }) {
    // How far something that takes a while has got, round the ship that does it.
    const work = (x, y, o, R, time, c = o.near ? GREEN$1 : AMBER) => { ring(x, y, R, c, 1.4, 0, 1, 1, .4); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 2.6, a % 1, a % 1 + .03); } if (o.charge > .005) ring(x, y, R - 6, c, 4, 0, o.charge); };
    // Two asleep, in front of what kept them.
    const asleep = tint => (o, g, time) => {
      const x = X(o.x), y = Y(o.y) + 22, open = o.open || o.done; if (!open) { energy.burst(tint, x, y, 30 + Math.sin(time * 1.3) * 4, time * .3, .45); pods(x, y, o, time, 20); lamp(o.x, o.y, 130, o.near ? [.5, 1.4, .8] : tint === 'gold' ? [1.1, .75, .35] : tint === 'green' ? [.5, 1.1, .6] : [.45, .9, 1.3]); }
      if (open) return; if (tint === 'green') energy.burst('gold', x + 26, y - 26, 7, time, .5); if (o.near || o.charge) work(x, y - 10, o, 74, time); else for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD$1, 1.6, 0, 1, .9, (1 - u) * .6); }
    };
    // What can be broken, or left as it is: it shakes and loses its light as it is hit. The hive beats slowly, and the crystal talks.
    const heart = (tint, rgb, talks) => (o, g, time, moving) => {
      const x = X(o.x), y = Y(o.y) + (talks ? -12 : 6); if (!o.on) { if (moving && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 60, y: o.base - 14, r: 6, life: 1.2, vy: -26 }); if (moving && Math.random() < .08) puff({ look: 'spark', x: o.x + (Math.random() - .5) * 40, y: o.base - 8, vx: (Math.random() - .5) * 60, vy: -40, life: .5, c: talks ? '#c9a0ff' : '#ffb050' }); return; }
      const weak = Math.min(1, o.hurt / rules.MARK.need), beat = (talks ? .7 + .2 * Math.sin(time * 5.1) * Math.sin(time * 1.7) : .68 + .32 * Math.max(0, Math.sin(time * 1.5))) * (weak > .05 && Math.random() < weak * .5 ? .3 : 1); energy.burst(tint, x, y, (talks ? 22 : 16) + beat * 10, time * .4, (talks ? .8 : .5) * beat); lamp(o.x, o.y, 260, rgb, beat);
      if (o.sore > 0) { energy.burst(tint, x + (Math.random() - .5) * 20, y + (Math.random() - .5) * 20, 26, time * 5, 1); ring(x, y, 30 + weak * 14, '#ffffff', 2, 0, 1, 1, .5); }
      if (talks) for (let i = 0; i < 4; i++) { const u = (time * .22 + i / 4) % 1; ring(x, y, 20 + u * 150, '#d9b8ff', 1.5, 0, 1, .92, (1 - u) * .5); }
    };
    // The Prosperity: a freighter with its lights on. Its box coughs, short and long, until it is plugged in.
    const COUGH = [.12, .5], cough = time => { const u = time % 1.7; return u < COUGH[0] || u > .4 && u < .4 + COUGH[1] ? 1 : .18; };
    function ship(o, g, time) {
      const s = S.hauler, x = X(o.x), y = Y(o.y) + Math.sin(time * .6) * 3, lit = o.lit ? 1 : cough(time), dir = -1; for (const q of [-7, 10]) energy.fire('gold', x + 54, y + q, dir, 12 + Math.sin(time * 9 + q) * 3, 6); sprite(s, 0, x, y, dir); for (const [dx, dy] of [[-40, -6], [-14, 4], [12, 4], [36, 0]]) { energy.burst('gold', x + dx, y + dy, 7, time * .3 + dx, lit * .8); disc(E, x + dx, y + dy, 1.4, '#ffffff'); }
      lamp(o.x, o.y, 220, [1.2, .95, .55], .35 + lit * .5); if (o.socket) { const R = rules.DAY.plug.reach; energy.burst('cyan', x + 12, y + 8, 12 + (o.charge || 0) * 16, time, .9); work(x, y, o, R, time); }
    }
    // The large light, with what it took on the way there. Somebody asks from inside it, and nothing of them is seen.
    function glow(o, g, time) {
      const x = X(o.x), y = Y(o.y), beat = .8 + .2 * Math.sin(time * .9), gr = E.createRadialGradient(x, y, 6, x, y, 190); gr.addColorStop(0, '#fff4dcd0'); gr.addColorStop(.25, '#ffe2b058'); gr.addColorStop(1, '#ffc87000'); E.globalAlpha = beat; E.fillStyle = gr; E.fillRect(x - 190, y - 190, 380, 380); E.globalAlpha = 1;
      energy.burst('gold', x, y, 60 + beat * 20, time * .2, .9); energy.burst('gold', x, y, 26, -time * .3, 1); for (let i = 0; i < 3; i++) { const u = (time * .16 + i / 3) % 1; ring(x, y, 40 + u * 170, CALM, 1.6, 0, 1, 1, (1 - u) * .5); } lamp(o.x, o.y, 460, [1.7, 1.4, .95], beat);
    }
    // What it leaves in exchange: a piece of paper.
    function receipt(o, g, time) { const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.4) * 3; if (g.tale.ways[2] === 'B') sprite(S.beacon, 0, x + 34, y + 8, 1); else half(x + 26, y); sprite(S.log, 0, x - 26, y, 1, Math.sin(time * .9) * .16); energy.burst('gold', x - 26, y, 14, time * .3, .7); lamp(o.x, o.y, 130, [1, .85, .55]); }
    // Half a freighter, cut clean.
    function half(x, y) { const s = S.ships.commerce.whole; for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(x - s.w, y - s.h, s.w + 10, s.h * 2); c.clip(); } sprite(s, 3, x, y, -1); for (const c of [A, Nn, E]) c.restore(); }
    // The light that has fallen on the floor of the sea. It is still blinking, whoever looks at it.
    function beacon(o, g, time) { if (!o.on) return; const u = Math.min(1, o.t / 2.6), fall = 1 - u * (2 - u), x = X(o.x) + Math.sin(u * 7) * 12 * fall, y = Y(o.y) - 210 * fall, blink = time % 1.3 < .22 ? 1 : .15; sprite(S.beacon, 0, x, y - 6, 1, fall * 5, .5); energy.burst('red', x, y - 14, 12 + blink * 18, time, .55 + blink * .45); lamp(o.x, o.y - 210 * fall - 14, 200, [1.6, .5, .4], .4 + blink * .6); }
    // The minute that everybody remembers, written in amber, and its last line in red. It scrolls by itself, and it has done it for a hundred years.
    function record(o, g, time) {
      const x = X(o.x) + 6, y = Y(o.y) - 14, n = 7; for (let i = 0; i < n; i++) { const u = (time * .05 + i / n) % 1, wide = 16 + 12 * Math.sin(i * 2.7 + 1), a = Math.sin(u * Math.PI) * .75; E.globalAlpha = a; E.fillStyle = '#ffc060'; E.fillRect(x - wide / 2, y + 26 - u * 56, wide, 1.6); } E.globalAlpha = .6 + .4 * Math.sin(time * 2.2); E.fillStyle = '#ff4a4a'; E.fillRect(x - 12, y + 30, 24, 2.2); E.globalAlpha = 1;
      energy.burst('gold', x, y, 20 + Math.sin(time) * 3, time * .2, .5); energy.burst('red', x, y + 31, 9, -time * .4, .7); lamp(o.x, o.y, 210, [1.4, .95, .45], .8);
    }
    // Three rows of small lights. They go out one after another as it is hit; if it is left whole, they are still there.
    function index(o, g, time, moving) {
      const x = X(o.x), y = Y(o.y), lit = o.on ? 3 - Math.min(2.99, o.hurt / rules.MARK.need * 3) : 0; heart('cyan', [.55, 1.05, 1.4], false)(o, g, time, moving);
      for (let k = 0; k < 3; k++) { const on = k < Math.ceil(lit), weak = k === Math.ceil(lit) - 1 && o.hurt > .05 && Math.random() < .5; for (let i = 0; i < 9; i++) { const b = on && !weak ? .45 + .55 * Math.max(0, Math.sin(time * (1.3 + i * .37) + i * 2.1 + k)) : .05; E.globalAlpha = b; E.fillStyle = i % 4 ? '#8fe9ff' : '#ff9ae0'; E.fillRect(x - 34 + i * 8, y + 26 - k * 26, 3, 3); } } E.globalAlpha = 1;
    }
    // Five shoots where one fits: small green lights in a row, and only one of them stands up straight.
    function five(o, g, time) { const x = X(o.x), y = Y(o.y) + 34; for (let i = 0; i < 5; i++) { const b = .5 + .4 * Math.sin(time * 1.1 + i * 1.9), px = x - 40 + i * 20; line(E, px, y + 6, px + (i === 2 ? 0 : (i - 2) * 2.4), y - (i === 2 ? 12 : 5), '#7dffb0', 1.4); energy.burst('green', px + (i === 2 ? 0 : (i - 2) * 2.4), y - (i === 2 ? 14 : 6), i === 2 ? 11 : 6, time * .5 + i, b); } energy.burst('rose', x + 34, y - 44, 12, time * .2, .4 + .15 * Math.sin(time * 5)); lamp(o.x, o.y, 230, [.6, 1.3, .75], .8); }
    // Something that goes by below with everything off. Only its shadow: it is painted small, and that makes it soft.
    const far = document.createElement('canvas'), F = far.getContext('2d'); far.width = 300; far.height = 200;
    function shadow(o, g, time) {
      const { W, H } = window_(), z = .5, big = 4.4; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-over'; F.globalAlpha = 1; F.clearRect(0, 0, 300, 200); if (!S.giants.draw({ a: F }, 'devourer', time * .5, 150, 100, 1, { only: ['a'], z })) return; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-in'; F.fillStyle = '#010308'; F.fillRect(0, 0, 300, 200);
      const w = 300 * big, h = 200 * big, x = -w * .8 + (W + w * .6) * o.u; E.save(); E.globalCompositeOperation = 'destination-out'; E.globalAlpha = .8; E.imageSmoothingQuality = 'high'; E.drawImage(far, x, H * .6 - h / 2, w, h); E.restore(); A.save(); A.globalAlpha = .86; A.imageSmoothingQuality = 'high'; A.drawImage(far, x, H * .6 - h / 2 + Math.sin(time * .6) * 5, w, h); A.restore();
    }
    // A single capsule, asleep: `red`, the one whose light is going out.
    const single = (tint, red) => (o, g, time) => {
      const x = X(o.x), y = Y(o.y) + 22 + Math.sin(time * .8) * 1.5, open = o.open || red && g.tale.flags.varga === 'paid', out = red && g.tale.flags.varga === 'kept', flick = red && !open ? (Math.sin(time * 9) * Math.sin(time * 2.3) > .1 ? .25 : 1) : 1; faint(open || out ? .5 : 1, () => sprite(S.capsule, 0, x, y, red ? -1 : 1)); if (open || out) return;
      energy.burst(o.near ? 'green' : red ? 'red' : tint, x, y, (red ? 13 : 24) + (o.charge || 0) * 14, time * .35, .65 * flick); lamp(o.x, o.y + 20, 120, o.near ? [.5, 1.4, .8] : red ? [1.5, .35, .3] : [1.1, .8, .4], flick); if (red ? o.asks : o.near || o.charge) work(x, y - 6, o, red ? 84 : 74, time); else if (!red) for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD$1, 1.6, 0, 1, .9, (1 - u) * .6); }
    };
    // Hooks of bronze in very straight rows, too low, and a scarf on one of them.
    function hooks(o, g, time) { const x = X(o.x), y = Y(o.y) + 16; for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const px = x - 40 + i * 8, py = y + r * 9, b = .55 + .45 * Math.max(0, Math.sin(time * .7 - i * .5 - r)); line(A, px, py, px, py + 3.4, '#b98a45', 1.2); E.globalAlpha = b; E.fillStyle = '#ffd890'; E.fillRect(px - .6, py - .6, 1.4, 1.4); } E.globalAlpha = 1; line(A, x - 8, y + 10, x - 9 + Math.sin(time * 1.4) * .8, y + 17, '#c8443c', 2.2); lamp(o.x, o.y, 200, [1.2, .9, .5], .7); }
    // It says once an hour that somebody is home. Two long lights that go round very slowly.
    function house(o, g, time, moving) { heart('gold', [1.6, 1.15, .5], false)(o, g, time, moving); if (!o.on) return; const x = X(o.x), y = Y(o.y) - 6, weak = Math.min(1, o.hurt / rules.MARK.need), beat = weak > .05 && Math.random() < weak * .5 ? .3 : 1; for (const half of [0, Math.PI]) { const a = time * .3 + half, r = 320, k = E.createRadialGradient(x, y, 10, x, y, r); k.addColorStop(0, '#ffe7a836'); k.addColorStop(1, '#ffd98a00'); E.globalAlpha = beat; E.fillStyle = k; E.beginPath(); E.moveTo(x, y); E.arc(x, y, r, a - .16, a + .16); E.closePath(); E.fill(); } E.globalAlpha = 1; }
    // One light, very small, and nothing else to be seen of who carries it.
    function guide(o, g, time) { if (!o.on) return; const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.1) * 4, b = o.going ? .55 : .8 + .2 * Math.sin(time * 2.4); energy.burst('cyan', x, y, o.going ? 9 : 15, time * .3, b); disc(E, x, y, 1.8, '#ffffff'); lamp(o.x, o.y, 170, [.35, 1.2, 1.15], b); if (!o.going) { const u = time * .5 % 1; ring(x, y, 8 + u * 34, '#8fe9e0', 1.2, 0, 1, 1, (1 - u) * .5); } }
    // Tied to its rock with old rope.
    function tied(o, g, time) { const x = X(o.x), y = Y(o.y) + 20, up = o.open; if (up) return; faint(1, () => sprite(S.capsule, 0, x, y, 1)); for (const [w, c] of [[3, '#2a2118'], [1.6, '#c9a468']]) for (const k of [-5, 4]) for (let i = 0; i < 6; i++) { const a = i / 6, b = (i + 1) / 6, dip = u => Math.sin(u * Math.PI) * 5; line(A, x - 16 + a * 32, y + k + dip(a), x - 16 + b * 32, y + k + dip(b), c, w); } energy.burst(o.near ? 'green' : 'cyan', x, y, 11 + (o.charge || 0) * 10, time * .3, .6); lamp(o.x, o.y + 16, 140, o.near ? [.5, 1.4, .8] : [.3, .95, 1.1]); if (o.near || o.charge) work(x, y - 6, o, 74, time); }
    // What takes the best that there is on board, and keeps it.
    function socket(o, g, time) { const x = X(o.x), y = Y(o.y), done = g.tale.flags.capsule === 'shut'; if (g.tale.flags.capsule === 'open') return; const b = done ? 1 : .6 + .3 * Math.sin(time * 1.8); energy.burst(done ? 'gold' : 'green', x, y, 18 + b * 8 + (o.charge || 0) * 14, time * .4, b); lamp(o.x, o.y, 210, done ? [1.4, 1, .5] : [.5, 1.4, .75], b); if (o.asks) work(x, y, o, 84, time); }
    // A launch, with curtains. There is a light on inside.
    function curtains(o, g, time) { const x = X(o.x), y = Y(o.y) + Math.sin(time * .5) * 7, s = S.ships.celestiari.whole; if (o.leaving) energy.fire('gold', x - 26, y, 1, 14 + Math.sin(time * 11) * 3, 5); sprite(s, 3, x, y, 1, Math.sin(time * .4) * .05); for (const dx of [-9, 1, 11]) { const b = .75 + .2 * Math.sin(time * 1.3 + dx); energy.burst('rose', x + dx, y - 4, 6, time * .2 + dx, b); E.fillStyle = '#ffd9ec'; E.fillRect(x + dx - 1.2, y - 5.4, 2.4, 3); } lamp(o.x, o.y, 170, [1.3, .8, 1.1], .8); if (!o.leaving) for (let i = 0; i < 2; i++) { const u = (time * .16 + i / 2) % 1; ring(x, y, 24 + u * 90, '#ffe6b0', 1.2, 0, 1, .9, (1 - u) * .35); } }
    // A room of the station, wedged in sideways where no room should be: its cross of light has gone red, and it beats at the same pace as what is round it.
    function sos(o, g, time) {
      const p = S.piece('p01_2'), x = X(o.x), y = Y(o.y) + 12, beat = Math.max(0, Math.sin(time * 1.9)) ** 3, w = p.a.width * .8, h = p.a.height * .8; for (const [c, l] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { c.save(); c.translate(x, y); c.rotate(-0.34); c.imageSmoothingQuality = 'high'; c.drawImage(p[l], -w / 2, -h / 2, w, h); c.restore(); }
      energy.burst('red', x - 6, y - 24, 20 + beat * 26, time * .2, .35 + beat * .6); lamp(o.x, o.y - 20, 260, [1.7, .4, .35], .3 + beat * .7); lamp(o.x + 30, o.y + 30, 130, [1.1, 1.15, 1.2], .5);
    }
    // Somewhere quieter, and later the place where the beat is loudest: only light, that comes and goes with it.
    const throb = (tint, rgb, pace, R) => (o, g, time) => { const x = X(o.x), y = Y(o.y), beat = Math.max(0, Math.sin(time * pace)) ** 2; energy.burst(tint, x, y, R * (.55 + beat * .3), time * .15, .28 + beat * .3); lamp(o.x, o.y, R * 5, rgb, .45 + beat * .55); if (pace > 2) for (let i = 0; i < 2; i++) { const u = (time * pace / 6.2832 + i / 2) % 1; ring(x, y, 26 + u * 130, '#ff9a8c', 1.5, 0, 1, .92, (1 - u) * .4); } };
    // The ship of Corvane, that goes ahead and does not hurry.
    function corvane(o, g, time) { if (o.u < .02) return; const P = data.RIG.almirante.pieces.body, x = X(o.x), y = Y(o.y); rigs.piece('almirante', { key: 'body', k: P.k * .62, a: Math.sin(time * .5) * .012, alpha: 1, face: 1 }, x, y); for (const [dx, dy] of [[-138, -6], [-140, 14]]) energy.fire('orange', x + dx, y + dy, 1, 30 + Math.sin(time * 13 + dy) * 5, 9); lamp(o.x, o.y, 260, [1.2, .7, .5], .9); lamp(o.x - 130, o.y + 12, 150, [1.7, .8, .3], .8); }
    // A light that says that everything is fine. It is too yellow and it does not blink.
    function lure(o, g, time) { const x = X(o.x), y = Y(o.y), k = o.on ? 1 : Math.max(0, 1 - (o.out = (o.out || 0) + .02)); if (!k) return; energy.burst('gold', x, y, 40 * k, time * .1, .95 * k); energy.burst('gold', x, y, 16, -time * .2, k); disc(E, x, y, 3 * k, '#ffffff'); for (const half of [0, Math.PI]) { const a = Math.sin(time * .3) * .4 + half, r = 300, q = E.createRadialGradient(x, y, 8, x, y, r); q.addColorStop(0, '#ffe7a840'); q.addColorStop(1, '#ffd98a00'); E.globalAlpha = k; E.fillStyle = q; E.beginPath(); E.moveTo(x, y); E.arc(x, y, r, a - .14, a + .14); E.closePath(); E.fill(); } E.globalAlpha = 1; lamp(o.x, o.y, 330, [1.6, 1.25, .6], k); }
    // Eleven capsules, let go one after another, each with its own small light.
    function flock(o, g, time) { const u = o.u || 0, p = g.player; for (let i = 0; i < o.n; i++) { const s = i * 2.399, r = 16 + 17 * Math.sqrt(i), late = Math.max(0, Math.min(1, o.t * .9 - i * .16)); if (!late) continue; let x = X(o.x) + Math.cos(s) * r * 1.5 * late, y = Y(o.y) + Math.sin(s) * r * .8 * late + Math.sin(time * .9 + i) * 3, k = 1; if (o.way === 'picked') { const w = Math.max(0, Math.min(1, u * 1.3 - i * .11)), e = w * w * (3 - 2 * w); x += (X(p.x) - x) * e; y += (Y(p.y) - y) * e; k = 1 - e; } if (k <= .02) continue; faint(k, () => sprite(S.capsule, 0, x, y, i % 2 ? -1 : 1, Math.sin(time * .5 + i) * .3, .8)); const b = o.way === 'chase' ? Math.max(.1, .7 - u * .16) : .55 + .35 * Math.sin(time * 1.7 + i * 1.3); energy.burst('cyan', x, y, 8, time * .3 + i, b * k); if (i % 3 === 0) lamp(o.x + Math.cos(s) * r * 1.5, o.y + Math.sin(s) * r * .8, 90, [.4, .9, 1.3], b * k); } if (!o.way) { const v = time * .35 % 1; ring(X(o.x), Y(o.y), 40 + v * 70, COLD$1, 1.4, 0, 1, .7, (1 - v) * .5); } }
    // The last door, not quite shut: a line of light from top to bottom.
    function ajar(o, g, time) { const x = X(o.x), y = Y(o.y), b = .8 + .2 * Math.sin(time * 1.3), q = E.createLinearGradient(x, y - 120, x, y + 120); q.addColorStop(0, '#fff0d000'); q.addColorStop(.5, '#fff6e6ff'); q.addColorStop(1, '#fff0d000'); E.globalAlpha = b; E.fillStyle = q; E.fillRect(x - 1.6, y - 120, 3.2, 240); for (const [wide, tall, c] of [[250, 118, '#ffe2b038'], [210, 66, '#fff0d440']]) { const s = E.createLinearGradient(x, y, x - wide, y); s.addColorStop(0, c); s.addColorStop(1, '#ffe2b000'); E.fillStyle = s; E.beginPath(); E.moveTo(x, y - 34); E.lineTo(x - wide, y - tall); E.lineTo(x - wide, y + tall); E.lineTo(x, y + 34); E.closePath(); E.fill(); } E.globalAlpha = 1; energy.burst('gold', x, y, 40, time * .1, .4 * b); lamp(o.x - 30, o.y, 320, [1.5, 1.25, .9], b); }
    // Thorns across the way, with the roots of the forest: they go behind the ground.
    const roots = createToothShow({ A, Nn, E, lamp, puff, X, Y });
    const behind = (g, time) => { const o = g.places?.briar; if (!o || !roots.ready('root')) return; for (const r of o.roots) if (on(r.x0, r.y, 330)) roots.draw(r, time); };
    const lasts = createTaleLasts({ A, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y }, { still, work });
    const LOOK = { ...lasts.look, seam: ajar, sos, lull: throb('rose', [1.2, .55, .5], .9, 44), pulse: throb('red', [1.8, .45, .35], 2.6, 60), corvane, lure, flock, ajar, hooks, guest: single('gold'), guard: single('red', true), house, guide, tied, socket, curtains, desk: asleep('cyan'), bed: asleep('green'), record, index, five, shadow, wax: asleep('gold'), ice: asleep('cyan'), cells: heart('gold', [1.5, .95, .35], false), voices: heart('violet', [1, .6, 1.6], true), prosperity: ship, 'prosperity-out': (o, g, time) => { const T = g.tale; if (['storm', 'six', 'lisa'].includes(T.at)) ship(o, g, time); }, glow, receipt, beacon };
    const draw = (g, time, moving) => {
      const q = g.places; if (q.wrecks) for (const o of q.wrecks) if (on(o.x, o.y, 90)) { still({ ...o, ship: g.ship }, time, { alpha: .6, lit: 0 }); const b = Math.max(0, Math.sin(time * 3 + o.seed)); energy.burst('red', X(o.x), Y(o.y) - 4, 8 + b * 8, time, .5 + b * .4); lamp(o.x, o.y, 110, [1.3, .35, .3], .4 + b * .5); if (moving && Math.random() < .06) puff({ look: 'smoke', x: o.x, y: o.y - 8, r: 5, life: 1.2, vy: -20 }); }
      if (g.tale.flags.twig) { const p = g.player; energy.burst('green', X(p.x) - p.dir * 9, Y(p.y) - 6, 5, time * .7, .8); }
      for (const o of Object.values(q)) { const draw = o && LOOK[o.look]; if (draw && (o.look === 'shadow' || on(o.x, o.y, ['glow', 'corvane', 'years', 'web', 'broadside'].includes(o.look) ? 480 : 260))) draw(o, g, time, moving); } lasts.omen(g, time);
    }; draw.behind = behind; return draw;
  }

  // What the story mode puts in its places, with the drawings that there already are: the ships that went still, those who sleep, the light with no keeper and the launch.
  const COLD = '#7fc8ff', GREEN = '#7dffb0';
  function createTaleShow({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }) {
    const faint = (k, draw) => { for (const c of [A, Nn, E]) c.globalAlpha = k; draw(); for (const c of [A, Nn, E]) c.globalAlpha = 1; };
    // A still ship: whole, with nobody at the controls, and one small blue light.
    function still(q, time, { alpha = .82, z = 1, lit = 1, dir = q.seed % 2 < 1 ? 1 : -1 } = {}) {
      if (!on(q.x, q.y, 90)) return; const s = (q.ship === 'nine' ? S.shuttle : S.ships[q.ship].whole), x = X(q.x), y = Y(q.y) + Math.sin(time * .35 + q.seed * 3) * 3; faint(alpha, () => sprite(s, s.living || q.ship === 'nine' ? 0 : 3, x, y, dir, 0, z)); if (lit <= 0) return;
      const u = (.7 + .3 * Math.sin(time * .9 + q.seed * 5)) * lit; energy.burst('cyan', x + dir * 6 * z, y - 6 * z, 8 * z, time * .2, u); lamp(q.x + dir * 6, q.y - 6, 78 * z, [.16, .5, 1.05], u);
    }
    // Two capsules asleep. `open`: how much of the work is done.
    const pods = (x, y, o, time, gap, k = 1) => { for (const i of [0, 1]) { const px = x + (i ? gap : -gap), py = y + Math.sin(time * .8 + i) * 1.5; faint(o.open ? .5 : 1, () => sprite(S.capsule, 0, px, py, i ? -1 : 1, 0, k)); if (!o.open) energy.burst(o.near ? 'green' : 'cyan', px, py, 9 + (o.charge || 0) * 9 + Math.sin(time * 2 + i) * 1.5, time * .4, .6); } };
    function sleepers(o, S_, time) {
      if (!on(o.x, o.y, 170)) return; const x = X(o.x), y = Y(o.y);
      if (S_.route === 'belt') { // half a freighter, cut clean
        const s = S.ships.commerce.whole, cut = x + 10; for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(x - s.w, y - s.h, cut - x + s.w, s.h * 2); c.clip(); } sprite(s, 3, x, y - 26, -1); for (const c of [A, Nn, E]) c.restore();
        if (Math.random() < .06) puff({ look: 'spark', x: o.x + 10, y: o.y - 26 + (Math.random() - .5) * 26, vx: 30 + Math.random() * 60, vy: (Math.random() - .5) * 60, life: .5, c: '#ffd08a' }); pods(x - 6, y + 14, o, time, 24);
      } else { // tied together, with rope
        sprite(S.beacon, 0, x, y - 30, 1); energy.burst('gold', x, y - 40, 8 + Math.max(0, Math.sin(time * 2.4)) * 9, time, .8); pods(x, y + 10, o, time, 22);
        for (const [w, c] of [[3.4, '#2a2118'], [1.8, '#c9a468']]) for (const k of [-4, 3]) for (let i = 0; i < 8; i++) { const a = i / 8, b = (i + 1) / 8, dip = u => Math.sin(u * Math.PI) * 6; line(A, x - 24 + a * 48, y + 10 + k + dip(a), x - 24 + b * 48, y + 10 + k + dip(b), c, w); }
      }
      lamp(o.x, o.y, 130, o.near ? [.5, 1.4, .8] : [.35, .8, 1.1]); if (o.open || !o.near && !o.charge) { if (!o.open) for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD, 1.6, 0, 1, .9, (1 - u) * .6); } return; }
      const R = rules.WAKING.reach, c = o.near ? GREEN : '#ffcf6a'; ring(x, y, R, c, 1.4, 0, 1, 1, .4); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 2.6, a % 1, a % 1 + .03); } if (o.charge > .005) ring(x, y, R - 6, c, 4, 0, o.charge);
    }
    // Hulls piled up around a light that says that all is well.
    function light(o, time, moving) {
      for (const q of o.crowd) { const far = Math.max(.3, 1 - q.gone / 14); still(q, time, { alpha: .78 * far, dir: Math.sign(o.x - q.x) || 1, lit: o.on ? 1 : Math.max(0, 1 - q.gone / 5) }); }
      if (!on(o.x, o.y, 420)) return; const x = X(o.x), y = Y(o.y), hit = o.sore > 0, shake = hit ? Math.sin(time * 70) * 1.6 : 0; for (const [ship, dx, dy, dir] of [['ark', 0, 52, 1], ['bulwark', 10, 30, -1], ['ironbore', -9, 10, 1], ['scrap', 5, -10, -1]]) sprite(S.ships[ship].whole, 3, x + dx + shake, y + dy, dir, hit ? .4 : 0);
      if (!o.on) { if (moving && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 40, y: o.y - 20, r: 6, life: 1.1, vy: -26 }); return; }
      const ly = y - 34, weak = Math.min(1, o.hurt / rules.BEACON.need), flick = weak > .05 && Math.random() < weak * .55 ? .25 : 1, beat = (.72 + .28 * Math.sin(time * 1.6)) * flick; energy.burst('gold', x, ly, 34 + beat * 16, time * .5, .95 * flick); energy.burst('gold', x, ly, 15, -time, 1);
      for (const half of [0, Math.PI]) { const a = Math.sin(time * .35) * .5 + half, r = 330; const g = E.createRadialGradient(x, ly, 10, x, ly, r); g.addColorStop(0, '#ffe7a83a'); g.addColorStop(1, '#ffd98a00'); E.globalAlpha = beat; E.fillStyle = g; E.beginPath(); E.moveTo(x, ly); E.arc(x, ly, r, a - .17, a + .17); E.closePath(); E.fill(); } E.globalAlpha = 1;
      lamp(o.x, o.y - 34, 330, [1.5, 1.15, .55], beat); lamp(o.x, o.y + 20, 150, [.8, .62, .4], beat);
    }
    function launch(o, ship, time) { if (!on(o.x, o.y, 90)) return; const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.3) * 3, dir = o.leaving ? -o.dir : o.dir; const s = S.ships[ship]; for (const [dy, m, far = s.back] of s.exhaust) energy.fire(s.tone, x - dir * far, y + dy * .3, dir, 18 + Math.sin(time * 11 + dy) * 4, 6 * m); sprite(s.whole, 3, x, y, dir); if (o.pod) { line(A, x - dir * 22, y + 8, x - dir * 58, y + 16, '#8a93a8', 1.6); sprite(S.capsule, 0, x - dir * 66, y + 16, dir, 0, .9); energy.burst('cyan', x - dir * 66, y + 16, 9, time * .4, .6); } const w = Math.max(0, Math.sin(time * 5)); energy.burst('cyan', x + dir * 30, y - 12, 6 + w * 10, time, .5 + w * .5); disc(E, x + dir * 30, y - 12, 2 + w * 2, '#ffffff'); lamp(o.x, o.y, 150, [1.1, 1.15, 1.2], .6 + w * .5); }
    // A checkpoint: the pylon of the stations. It waits with a golden light that comes and goes, and it turns blue once somebody has gone to it; the one that counts has the high one.
    function post(o, time) {
      if (!on(o.x, o.y, 170)) return; const x = X(o.x), y = Y(o.y), beat = .5 + .5 * Math.sin(time * 2.1 + o.x); sprite(S.beacon, 0, x, y, 1);
      const beam = (c, wide, tall, k) => { const t = E.createLinearGradient(0, y - tall, 0, y - 12); t.addColorStop(0, c + '00'); t.addColorStop(1, c + 'a0'); E.globalAlpha = k; E.fillStyle = t; E.fillRect(x - wide / 2, y - tall, wide, tall - 12); E.fillRect(x - wide / 7, y - tall, wide / 3.5, tall - 12); E.globalAlpha = 1; };
      if (!o.lit) { beam('#ffd070', 5, 84, .25 + beat * .6); energy.burst('gold', x, y - 9, 8 + beat * 7, time * .4, .5 + beat * .5); lamp(o.x, o.y - 12, 120, [1.2, .9, .4], .35 + beat * .65); return; }
      if (o.on) { beam('#5fdcff', 11, rules.POST.tall, 1); for (let i = 0; i < 3; i++) { const u = (time * .45 + i / 3) % 1; ring(x, y - 10 - u * 70, 9 + u * 7, '#8be6ff', 1.4, 0, 1, .3, (1 - u) * .8); } }
      energy.burst('cyan', x, y - 9, o.on ? 16 + beat * 3 : 10, time, o.on ? 1 : .7); lamp(o.x, o.y - 12, o.on ? 190 : 100, [.35, 1.1, 1.5], o.on ? 1 : .6);
    }
    const places = createTalePlaces({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }, { still, faint, pods });
    return {
      // What goes behind the ground of a side stage.
      behind: places.behind,
      draw(g, time, moving) {
        for (const o of g.items) if (o.kind === 'post') post(o, time);
        const q = g.places, T = g.tale; if (!q) return; if (T.at !== undefined) places(g, time, moving);
        if (q.dark != null) for (const o of q.stills) { const u = Math.min(q.dark, o.stop), k = Math.max(0, 1 - (q.dark - o.stop) * 1.6), x = o.x + o.v * u, here = { ...o, x }, s = S.ships[o.ship]; if (on(x, o.y, 90) && k > 0) for (const [dy, m, far = s.back] of s.exhaust) energy.fire(s.tone, X(x) - far, Y(o.y) + dy, 1, 30 * k + 4, 6 * k * m); still(here, time, { alpha: .9, dir: 1, lit: q.dark < o.stop ? 0 : Math.min(1, (q.dark - o.stop) * 1.4) }); if (q.dark > o.stop && q.dark < o.stop + .8) { const v = (q.dark - o.stop) / .8; ring(X(x), Y(o.y), 16 + v * 60, COLD, 2, 0, 1, .7, 1 - v); } }
        if (q.hulls) for (const o of q.hulls) still(o, time, o.back ? { alpha: .42, z: .72, lit: .6 } : {}); if (q.sleepers) sleepers(q.sleepers, T, time); if (q.lamp) light(q.lamp, time, moving); if (q.launch) launch(q.launch, T.route === 'belt' ? 'grappler' : 'corsair', time);
      },
      // On the map, where they have to go, and the checkpoints they have touched.
      map(g, region, plot, size) { for (const o of g.items) if (o.lit && o.kind === 'post' && o.region === region) { plot(o.x / 16, o.y / 16, '#0b2a3a', size + 2); plot(o.x / 16, o.y / 16, o.on ? '#8be6ff' : '#2f6f86', size); } if (region === g.here) for (const o of [g.aim, g.aim?.other]) if (o) plot(o.x / 16, o.y / 16, '#ffe08a', size); },
    };
  }

  // The icicles of the ice stage and the spines of rock of the lava stage, with the author's pieces: whole, in three states of breaking (the ice, whole with its cracks shining), in pieces that fall, and the loose crystals or stones of his pictures. They are drawn behind the ground, that hides where they begin. Rules in rules/lane-ice.js.
  // Each one: its pictures, the colours of its dust and its light.
  const LOOKS = { ice: { file: 'giants/icicle', dust: ['#d8f4ff', '#8fd0ff'], light: [.5, .85, 1.15] }, lava: { file: 'giants/spine', dust: ['#ffb04a', '#ff5a1c'], light: [1.3, .55, .2] }, crystal: { file: 'giants/icicle-crystal', dust: ['#f4d8ff', '#c08cff'], light: [.95, .6, 1.25] }, rock: { file: 'giants/spine-rock', dust: ['#ffc46a', '#a8794a'], light: [1.15, .75, .35] } }, names = way => Object.fromEntries(Object.keys(data.HANG).map(k => [k, Object.keys(data.HANG[k]).filter(id => id.startsWith(way))])), SHARDS = names('shard'), CHUNKS = names('chunk');
  function createIceShow({ A, Nn, E, lamp, puff, X, Y }) {
    const sets = {}; let pics = null, asked = '', skin = 'ice', bits = [], was = 0; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], one = list => list[Math.floor(Math.random() * list.length)];
    const piece = (id, x, y, k, flip = 1, a = 0, lit = 0, alpha = 1) => { const q = data.HANG[skin][id]; for (const [c, l] of LAYERS) { c.save(); c.globalAlpha = alpha; c.imageSmoothingQuality = 'high'; c.translate(x, y); if (a) c.rotate(a); c.scale(k * flip, k); c.drawImage(pics[id][l], -q.at[0], -q.at[1]); if (lit && l === 'e') { c.globalAlpha = lit; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -q.at[0], -q.at[1]); } c.restore(); } };
    // The clean ice has no drawings of its cracks: they are lines of light along which it will break, one more each time, with a branch up and another one down.
    const veins = (f, n, x, y, time) => {
      const { cuts } = data.HANG[skin]['body' + f.shape]; E.save(); E.translate(x, y); E.scale(f.k * f.flip, f.k); E.globalCompositeOperation = 'lighter'; E.lineCap = E.lineJoin = 'round';
      for (const [i, q] of cuts.slice(0, n).entries()) for (const [w, c] of [[4.6, 'rgba(99,212,255,.22)'], [1.5, '#eaffff']]) { E.strokeStyle = c; E.globalAlpha = .72 + .28 * Math.sin(time * 21 + i * 2); E.beginPath(); q.forEach(([u, v]) => E.lineTo(u, v)); const a = q[1 + i % 2], b = q[q.length - 2 - i % 2], d = q.at(-1)[0] - q[0][0]; E.moveTo(...a); E.lineTo(a[0] + d * .09, a[1] - d * .16); E.lineTo(a[0] + d * .05, a[1] - d * .36); E.moveTo(...b); E.lineTo(b[0] - d * .07, b[1] + d * .2); E.lineTo(b[0] - d * .16, b[1] + d * .33); E.lineWidth = w / f.k * .62; E.stroke(); } E.restore();
    };
    const dust = (x, y, n, wide) => { for (let i = 0; i < n; i++) puff({ look: i % 3 ? 'spark' : 'chip', x: x + (Math.random() - .5) * wide, y: y + Math.random() * 10, vx: (Math.random() - .5) * 40, vy: 30 + Math.random() * 90, r: 1 + Math.random() * 1.6, life: .5 + Math.random() * .3, c: LOOKS[skin].dust[i % 2] }); };
    const crystals = (e, n) => { for (let i = 0; i < n; i++) { const u = i / n, side = Math.random() - .5, big = i % 5 === 0; bits.push({ id: big ? one(CHUNKS[skin]) : SHARDS[skin][i % SHARDS[skin].length], x: e.x + side * 100 * e.k * (1.2 - u), y: e.y + u * e.long, vx: side * 260, vy: -50 - Math.random() * 170, a: Math.random() * 6.28, w: (Math.random() - .5) * 14, k: Math.min(.6, e.k * (1 + Math.random() * (big ? .3 : 1.3))), t: 0, life: .55 + Math.random() * .5 }); } if (bits.length > 90) bits = bits.slice(-90); };
    // What comes off the rock before it falls: splinters and grains, small. They touch nothing.
    const rubble = f => { const x = f.x0 + (Math.random() - .5) * 190 * f.k; bits.push({ id: one(SHARDS[skin]), x, y: f.out - 4, vx: (Math.random() - .5) * 22, vy: 10 + Math.random() * 30, a: Math.random() * 6.28, w: (Math.random() - .5) * 9, k: .16 + Math.random() * .26, t: 0, life: .7 + Math.random() * .35 }); if (Math.random() < .6) dust(x, f.out, 1, 60 * f.k); };
    return {
      ready(art) { const want = data.ICICLE.skins[art]; if (asked !== want) { asked = want; bits = []; } pics = (sets[want] ||= lent(LOOKS[want].file))(); if (pics) skin = want; return !!pics; },
      draw(f, time, moving) {
        if (!pics || !f.s || f.skin !== skin) return; const x = X(f.x0), y = Y(f.y0), shake = f.s === 'shake' ? Math.sin(time * 62) * (.5 + f.wind * 1.6) : 0, lit = f.flash > 0 ? .4 : 0;
        if (f.s === 'apart') for (const b of f.bits) { if (!b.gone) piece(b.id, X(b.x), Y(b.y), f.k, f.flip, b.a, lit); }
        else if (f.s !== 'bare') { const n = rules.cracksOf(f); const id = n ? `crack${f.shape}_${n}` : 'body' + f.shape; piece(data.HANG[skin][id] ? id : 'body' + f.shape, x + shake, y + f.drop, f.k, f.flip, 0, lit); if (n && !data.HANG[skin][id]) veins(f, n, x + shake, y + f.drop, time); lamp(f.x, f.y, 90 + f.k * 160, LOOKS[skin].light, .55); }
        if (moving && f.s === 'shake' && Math.random() < .3) rubble(f); if (moving && f.s === 'fall' && Math.random() < .5) dust(f.x0, Math.max(f.out, f.y0 + f.drop) + 4, 1, 150 * f.k);
      },
      // What is left of the broken ones: it flies, turns and fades.
      bits(time, moving) { const dt = moving ? Math.min(.05, Math.max(0, time - was)) : 0; was = time; if (!pics) return; for (const q of bits) { q.t += dt; q.vy += 520 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.w * dt; piece(q.id, X(q.x), Y(q.y), q.k, 1, q.a, 0, Math.min(1, (q.life - q.t) * 3.5)); } bits = bits.filter(q => q.t < q.life - .02); },
      event(e) {
        if (e.skin !== skin) return;
        if (e.type === 'icecrack') { dust(e.x, e.y, 8, 150 * e.k); if (e.hit) crystals({ ...e, y: e.y - 12, long: 24 }, 6); } if (e.type === 'loose') dust(e.x, e.y + 14, 16, 190 * e.k); if (e.type !== 'shatter') return;
        crystals(e, e.all ? 16 : 7); for (let i = 0; i < (e.all ? 5 : 2); i++) dust(e.x, e.y + e.long * i / 5, 5, 120 * e.k);
      },
    };
  }

  // What a boss is doing: its warnings, its turning beams, the breath and the shelters, how it wakes and how it changes. Rules in rules/acts.js.
  const DOTS = ['#ff4433', '#ffa64d'];
  function createActsShow({ A, Nn, E, S, energy, ring, line, box, lamp, puff, X, Y, turned }) {
    const blink = time => DOTS[Math.floor(time * 13) % 2], TONE = { rose: [1.5, .5, 1.6], gold: [1.8, 1.1, .4], cyan: [.5, 1.4, 1.8], veil: [1.2, .5, 1.7] };
    const mouthOf = f => ({ x: f.x + f.dir * (f.kind === 'titan' ? 180 : 165), y: f.y + (f.kind === 'titan' ? 16 : 0) });
    // A whip of the Titan, as long as it has to be: the author's drawing, set straight and at its own size. Its body goes on and on, back and forth, and its blade comes last.
    let strap = null; const K = 1 / 1.6;
    function straight() {
      const p = S.piece('whip'), w = p.a.width, h = p.a.height, d = p.a.getContext('2d').getImageData(0, 0, w, h).data, thick = 26, mid = []; for (let x = 0; x < w; x++) { let n = 0, m = 0; for (let y = 0; y < h * .85; y++) { const q = d[(y * w + x) * 4 + 3]; n += q; m += q * y; } mid.push(n ? m / n : mid.at(-1) || h / 2); }
      return Object.fromEntries(['a', 'n', 'e'].map(q => { const c = document.createElement('canvas'); c.width = w; c.height = thick; const k = c.getContext('2d'); for (let x = 0; x < w; x++) k.drawImage(p[q], x, Math.round(mid[x] - thick / 2), 1, thick, x, 0, 1, thick); return [q, c]; }));
    }
    function arm(x, y, a, long, time, sway) {
      strap ||= straight(); const w = strap.a.width, tail = w * .4, from = w * .06, body = w * .5, total = long / K, step = 4, c = Math.cos(a), s = Math.sin(a), at = d => { const u = d / total, q = Math.sin(d * .021 - time * 7) * sway * Math.min(1, u * 2.5); return [x + c * d * K - s * q, y + s * d * K + c * q]; };
      for (let d = 0; d < total; d += step) { const left = total - d, v = d % (body * 2), px = left <= tail ? w - left : from + (v < body ? v : body * 2 - v), [x0, y0] = at(d), [x1, y1] = at(d + step), t = Math.atan2(y1 - y0, x1 - x0); for (const [k, q] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { k.save(); k.translate(x0, y0); k.rotate(t); k.drawImage(strap[q], Math.min(w - step - 1, px), 0, step + 1, 26, 0, -13 * K, (step + 1) * K, 26 * K); k.restore(); } }
    }
    return {
      // Behind the boss. True when the boss itself must not be drawn as always.
      under(g, f, time, moving) {
        const x = X(f.x), y = Y(f.y), pic = { a: A, n: Nn, e: E }, body = o => S.giants.draw(pic, f.kind, f.t, x + (o.dx || 0), y, f.dir, o); if (f.hid > 0) { if (moving) for (let i = 0; i < 2; i++) puff({ look: 'veil', x: f.x + (Math.random() - .5) * 330, y: f.y + (Math.random() - .5) * 170, r: 14 + Math.random() * 14, life: .9, vy: -8 }); return true; }
        if (f.sleeps) { const k = f.waking > 0 ? Math.min(1, f.waking / 2) : 0, shake = k * (Math.random() - .5) * 5; body({ dx: shake, glow: k * (.6 + Math.random() * .4) }); if (k) { energy.burst('gold', x, y, 60 + k * 130, time * 4, k); lamp(f.x, f.y, 120 + k * 260, [1.6, 1.2, .6], k); for (let i = 0; i < 18; i++) { const u = (time * 1.4 + i / 18) % 1, a = i * 2.4, r = (1 - u) * 330; line(E, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), '#ffcf6a', 1.6); } } return true; }
        if (f.form === 2) {
          if (f.kind === 'titan') { for (const [u, v, a, n] of [[-10, 40, .5, .9], [40, 52, .95, 1.3], [-60, 40, 2.2, .8], [-90, -30, 3.5, 1.1], [30, -40, 5.6, 1]]) { const q = a + Math.sin(time * 1.9 * n + u) * .32; arm(x + u * f.dir, y + v, f.dir > 0 ? q : Math.PI - q, 170, time * n + u, 14); } lamp(f.x, f.y, 240, [1.3, .5, 1.7]); }
          if (f.kind === 'engine') { const c = f.weary > 0 ? 'orange' : 'cyan'; energy.burst(c, x, y, 230 + Math.sin(time * 9) * 12, time * .9, f.weary > 0 ? .3 : .75); energy.burst(f.weary > 0 ? 'orange' : 'gold', x, y, 150, -time * 1.6, .6); lamp(f.x, f.y, 380, f.weary > 0 ? [1.4, .6, .2] : [1, 1.7, 2.4]); if (moving && !(f.weary > 0)) { const a = Math.random() * 6.28; puff({ look: 'fire', x: f.x + Math.cos(a) * 130, y: f.y + Math.sin(a) * 115, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, r: 8 + Math.random() * 9, life: .6 }); } }
        }
        if (f.rush > 0) for (let i = 1; i < 5; i++) body({ dx: -f.dir * i * 42, alpha: .24 - i * .045, only: 'a' }); return false;
      },
      over(g, f, time, moving) {
        const x = X(f.x), y = Y(f.y), a = f.act; if (a?.band) for (const q of [-66, 66]) for (let i = 0; i < 44; i++) box(E, x + a.band.dir * (150 + i * 15 + (time * 90) % 15), y + q * (1.3 - a.band.u * .3), 8, 2, blink(time));
        if (f.morph > 0) { const u = 1 - f.morph / 2.8; energy.burst(f.kind === 'titan' ? 'violet' : 'orange', x, y, 130 + u * 190 + Math.random() * 20, time * 6, .9); for (let i = 0; i < 22; i++) { const v = (time * 1.3 + i / 22) % 1, b = i * 2.4 + v * 2, r = (u < .5 ? 1 - v : v) * 260; line(E, x + Math.cos(b) * r, y + Math.sin(b) * r, x + Math.cos(b) * (r + 18), y + Math.sin(b) * (r + 18), i % 3 ? '#ffb347' : '#ffffff', 2); } lamp(f.x, f.y, 420, [2, 1.3, 1.6]); if (moving) puff({ look: 'fire', x: f.x + (Math.random() - .5) * 320, y: f.y + (Math.random() - .5) * 150, r: 9 + Math.random() * 10, life: .6 }); }
        if (f.weary > 0 && moving && Math.random() < .5) puff({ look: 'smoke', x: f.x + (Math.random() - .5) * 260, y: f.y - 40, vy: -34, r: 7 + Math.random() * 8, life: 1.1 });
        // Where the ship can go in: arrows that point to it, and its light. When it is about to shut, both turn red.
        const door = f.bay > 0 && f.act ? { ...rules.mouthOf(f), left: data.HANGAR.open - f.act.t, last: 1.6 } : f.gape > 0 ? { x: f.x + f.dir * data.WEAK.chest[0], y: f.y + data.WEAK.chest[1], left: f.gape, last: data.WEAK.snap, chest: true } : null;
        if (door) { const dx = X(door.x), dy = Y(door.y), late = door.left < door.last, out = late && door.chest, c = late ? '#ff5a3c' : '#8dffb0'; if (!door.chest) { energy.burst('orange', dx, dy, 34 + Math.sin(time * 12) * 5, time * 2, .9); lamp(door.x, door.y, 190, [1.9, 1, .35]); } if (!late || Math.floor(time * 10) % 2) for (let i = 0; i < 3; i++) { const u = (time * 1.5 + i / 3) % 1, r = door.chest ? 66 : 40, d = f.dir * (r + (out ? u : 1 - u) * 80), k = out ? -f.dir : f.dir; E.globalAlpha = Math.sin(u * Math.PI); for (const q of [-1, 1]) line(E, dx + d + k * 9, dy + q * 11, dx + d, dy, c, 3.2); E.globalAlpha = 1; } }
        if (f.glow > 0) { energy.burst('gold', x, y, 90 + f.glow * 150 + Math.random() * 14, time * 5, .55 + f.glow * .4); lamp(f.x, f.y, 200 + f.glow * 200, [2, 1.3, .5]); }
        const m = mouthOf(f), mx = X(m.x), my = Y(m.y); if (f.maw > 0) { const u = f.maw; energy.burst('violet', mx, my, 24 + u * 90 + Math.sin(time * 22) * 6, time * 7, .9); energy.burst('rose', mx, my, 14 + u * 46, -time * 9, 1); lamp(m.x, m.y, 160 + u * 340, [1.6, .5, 2.2]); for (let i = 0; i < 12 + u * 34; i++) { const v = 1 - (time * (.7 + u) + i / 40) % 1, b = i * 2.4, r = 30 + v * (120 + u * 330); line(E, mx + Math.cos(b) * r, my + Math.sin(b) * r, mx + Math.cos(b) * (r + 10 + u * 20), my + Math.sin(b) * (r + 10 + u * 20), i % 3 ? '#c65cff' : '#ffe6ff', 1 + u * 1.4); } }
      },
      // Beams that turn: a line of dots first.
      rays(g, time) { for (const r of g.rays) { const x = X(r.x), y = Y(r.y), c = Math.cos(r.a), s = Math.sin(r.a); if (r.t < r.warn) { for (let d = 30 + (time * 60) % 14; d < r.len; d += 14) box(E, x + c * d - 2, y + s * d - 1, 5, 2, blink(time)); continue; } const k = Math.min(1, (r.t - r.warn) * 6, (r.life - r.t) * 5), look = r.look === 'cyan' || r.look === 'veil' ? 'rose' : r.look; if (r.whip) { arm(x, y, r.a, r.len, time, 16); for (let d = 60; d < r.len; d += 60) lamp(r.x + c * d, r.y + s * d, 70, [1.3, .4, 1.1]); energy.burst('rose', x + c * r.len, y + s * r.len, 20, time * 5, .8); continue; } E.save(); E.translate(x, y); E.rotate(r.a); energy.beam(look, 24, 0, 1, r.len - 24, r.h * 1.5 * k, time); E.restore(); energy.burst(look, x + c * 26, y + s * 26, 20, time * 8, .9); for (let d = 60; d < r.len; d += 130) lamp(r.x + c * d, r.y + s * d, 100, TONE[r.look] || TONE.rose); } },
      // The shelters: where to break in, and what is left of the way when the breath comes.
      cover(g, f, time, W, H) {
        if (g.cover) for (const s of g.cover.list) { const x0 = X(s.x0) - 5, x1 = X(s.x1) + 5, y0 = Y(s.y0) - 3, y1 = Y(s.y1) + 3, k = .55 + .45 * Math.sin(time * 9); lamp((s.x0 + s.x1) / 2, s.cy, 110, [.4, 1.6, .9]); E.globalAlpha = k; for (const [a, b, u, v] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { box(E, Math.min(a, a + u * 9), b - 1, 9, 2, '#8dffb0'); box(E, a - 1, Math.min(b, b + v * 9), 2, 9, '#8dffb0'); } if (s.gate.length) for (let i = 0; i < 3; i++) { const at = X(s.gx) + s.side * (12 + i * 11 + (1 - (time * 1.6) % 1) * 11), c = Y(s.cy); line(E, at + s.side * 6, c - 8, at, c, '#8dffb0', 2.5); line(E, at + s.side * 6, c + 8, at, c, '#8dffb0', 2.5); } E.globalAlpha = 1; }
        if (!(f?.blast > 0)) return; const m = mouthOf(f), mx = X(m.x), my = Y(m.y), u = Math.min(1, f.blast * 5), hole = g.cover?.list || []; for (const c of [E]) { c.save(); c.beginPath(); c.rect(0, 0, W, H); for (const s of hole) c.rect(X(s.x0) - 14, Y(s.y0) - 10, s.x1 - s.x0 + 28, s.y1 - s.y0 + 20); c.clip('evenodd'); const t = c.createRadialGradient(mx, my, 10, mx, my, W * 1.1); t.addColorStop(0, '#ffffff'); t.addColorStop(.16, '#ffd0ff'); t.addColorStop(.5, '#c65cff'); t.addColorStop(1, '#5a1fb8'); c.globalAlpha = u * (.46 + Math.random() * .08); c.fillStyle = t; c.fillRect(0, 0, W, H); c.globalAlpha = 1; for (let i = 0; i < 15; i++) { c.save(); c.translate(mx, my); c.rotate(i / 15 * 6.2832 + Math.sin(time * 3 + i) * .12); energy.beam(i % 2 ? 'rift' : 'rose', 20, 0, 1, W * 1.3, (13 + Math.sin(time * 30 + i * 2) * 5) * u, time + i); c.restore(); } c.restore(); } energy.burst('violet', mx, my, 170, time * 9, 1); lamp(m.x, m.y, 900, [2, 1, 2.6]);
      },
    };
  }

  // What the evolutions of two modules look like. The rules are in rules/fusions.js.
  function createFusionShow({ A, E, energy, ring, disc, lamp, X, Y, on }) {
    let pulses = [], shine = 0;
    // Lightning of gold that goes from one enemy to the next.
    const chain = (path, u) => { const pts = []; path.forEach(([x, y], i) => { if (i) { const [ax, ay] = path[i - 1], n = Math.max(2, Math.ceil(Math.hypot(x - ax, y - ay) / 16)); for (let q = 1; q < n; q++) pts.push([X(ax + (x - ax) * q / n) + (Math.random() - .5) * 13, Y(ay + (y - ay) * q / n) + (Math.random() - .5) * 13]); } pts.push([X(x), Y(y)]); }); E.globalAlpha = 1 - u; for (const [w, c] of [[7, '#a8560a'], [3.4, '#ffc23c'], [1.3, '#ffffff']]) { E.strokeStyle = c; E.lineWidth = w; E.lineJoin = 'round'; E.beginPath(); pts.forEach(([a, b]) => E.lineTo(a, b)); E.stroke(); } E.globalAlpha = 1; for (const [x, y] of path.slice(1)) ring(X(x), Y(y), 7 + u * 16, '#ffe08a', 2.5 * (1 - u) + .4); for (const [x, y] of path.slice(1, 5)) lamp(x, y, 80, [2 * (1 - u), 1.3 * (1 - u), .4]); };
    return {
      reset() { pulses = []; shine = 0; },
      react(e) { if (e.type === 'pulsing' && pulses.length < 6) pulses.push({ ...e, t: 0 }); if (e.type === 'reflect') shine = .5; },
      // Bursts of dark matter: under the ships.
      under(g, time) { for (const d of g.darks) { if (!on(d.x, d.y, d.r + 20)) continue; const x = X(d.x), y = Y(d.y), open = Math.min(1, d.t * 7, (d.life - d.t) * 4), hit = d.n ? Math.max(0, 1 - (d.t - d.last) * 4.5) : 0, r = d.r * open;
        energy.burst('violet', x, y, r * (1 + hit * .25), -time * 3 + d.x, .35 + hit * .65); for (let i = 0; i < 7; i++) { const u = (time * 1.3 + i / 7) % 1, a = i * 2.4 - u * 4, q = (1 - u) * r; E.globalAlpha = u; disc(E, x + Math.cos(a) * q, y + Math.sin(a) * q, 1.8, i % 2 ? '#ff7af0' : '#b08aff'); } E.globalAlpha = 1; disc(A, x, y, r * .34, '#04010a'); disc(E, x, y, r * .34, '#000000'); ring(x, y, r * .34 + 1, '#e6b8ff', 1.8, 0, 1, 1, open); if (hit) ring(x, y, r * (1.05 - hit * .5), '#d59aff', 3 * hit); lamp(d.x, d.y, d.r * 2.4, [.9 + hit, .4, 1.5 + hit]); } },
      over(g, dt, time) {
        const p = g.player, px = X(p.x), py = Y(p.y); for (const l of g.lines) if (l.gold) chain(l.path, l.t / l.life);
        pulses = pulses.filter(q => (q.t += dt) < .34); for (const q of pulses) { const u = q.t / .34, r = q.r * (1 - (1 - u) ** 2); ring(px, py, r, '#7dffd8', 4 * (1 - u) + .5, 0, 1, 1, 1 - u); ring(px, py, r * .86, '#5fb8ff', 2 * (1 - u) + .3, 0, 1, 1, (1 - u) * .7); lamp(p.x, p.y, r * 1.4, [.3 * (1 - u), 1.2 * (1 - u), 1.1 * (1 - u)]); }
        if ((shine -= dt) > 0) { ring(px, py, 30, '#ffd98a', 5 * shine + 1, 0, 1, .8, shine * 2); energy.burst('gold', px, py, 40, time * 5, shine * 1.6); }
        // Dynamic Shields: the trail closes round the ship as the distance grows.
        if (g.fused.dynamic) { const u = Math.min(1, g.run / data.FAR), a = time * (.4 + u) % 1; if (u > .05) { ring(px, py, 33, '#6fe0ff', 1.4 + u, a, a + u * .48, .72, .3 + u * .5); ring(px, py, 33, '#6fe0ff', 1.4 + u, a + .5, a + .5 + u * .48, .72, .3 + u * .5); } }
      },
    };
  }

  // What the newest weapons look like: the turret that runs round the hull, its tracers and the micro-missiles.
  const TILT = 2.755; // The gun is drawn pointing up and to the left: this turns it to face right.
  function createWeaponShow({ A, Nn, E, S, energy, line, lamp, X, Y, puff }) {
    const at = (k, x, y, c, s, f) => { k.save(); k.transform(c, s, -s, c, x, y); f(k); k.restore(); };
    return {
      turret(g, time) {
        const t = g.turret; if (!g.weapons.turret || !t || t.x == null) return; const c = Math.cos(t.a), s = Math.sin(t.a), up = c >= 0 ? -1 : 1, m = S.turretgun, x = X(t.x - c * t.kick * 2.2), y = Y(t.y - s * t.kick * 2.2);
        for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) at(k, x, y, c, s, q => { q.scale(1, up); q.rotate(TILT); q.drawImage(m.left[0][z], -m.w / 2, -m.h / 2, m.w, m.h); });
        if (t.kick > .35) { energy.burst('gold', X(t.x + c * 14), Y(t.y + s * 14), 8 + Math.random() * 5, time * 30, t.kick); lamp(t.x + c * 16, t.y + s * 16, 60, [1.5, 1, .35], t.kick); }
      },
      // One tracer: true when `q` was one.
      round(q, moving) { if (q.kind !== 'round') return false; const l = Math.hypot(q.vx, q.vy), c = q.vx / l, s = q.vy / l, x = X(q.x), y = Y(q.y); line(E, x - c * 15, y - s * 15, x, y, '#ff8a1e', 2.8); line(E, x - c * 8, y - s * 8, x + c * 2, y + s * 2, '#fff2b8', 1.5); return true; },
      micro(q, moving) { if (q.id !== 'micro') return false; const c = Math.cos(q.a), s = Math.sin(q.a), x = X(q.x), y = Y(q.y), m = S.missile; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) at(k, x, y, c, s, w => w.drawImage(m.right[0][z], -m.w * .3, -m.h * .3, m.w * .6, m.h * .6)); energy.comet('orange', x - c * 5, y - s * 5, c, s, .3); if (moving && Math.random() < .25) puff({ look: 'spark', x: q.x, y: q.y, vx: -c * 60, vy: -s * 60, life: .2, c: '#ffb347' }); return true; },
    };
  }

  // The doors of a region: two columns that come out of the walls and a barrier between them, and what opens them. The rules are in rules/doors.js.
  const LAMP = { gold: [1.8, 1.2, .35], green: [.5, 1.6, .8], rose: [1.9, .5, .4], cyan: [.4, 1.3, 1.8] };
  function createDoorShow({ A, Nn, E, S, energy, ring, line, lamp, sprite, puff, X, Y, on, turned }) {
    const W = 46, H = W * 186 / 92; // the column at its own size
    // The room of a boss: the gates of Bastion IX, one from above and one from below. They shut with a blow and slide back into the wall.
    // They go under the ground, as the author asked: `ground` paints it again over them, without the walls behind.
    const gateOf = lent('giants/gate', p => Object.values(p)[0]), LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], LEAF = 142;
    // Where the wall ends on the side of the room, by the gap, above and below it: the ground is not the same in each region, and nothing of the gates may stick out.
    const face = (w, d) => Math.min(...[-1, 1].flatMap(s => [.5, 1.5, 2.5].map(n => { const y = d.y + s * (d.long / 2 + n * rules.TILE); let x = d.x - rules.TILE / 2; while (x < d.x + rules.TILE && rules.solidAt(w, x, y)) x += rules.TILE; return x - rules.TILE / 2; }))) - 5;
    function gates(w_, d, time, moving, ground) {
      const gate = gateOf(); if (!(d.seal || d.gone > 0) || !gate || !on(d.x, d.y, d.long)) return; const u = d.seal ? d.shut ** 3 : d.gone ** 2, half = d.long / 2, k = LEAF / gate.a.height, w = gate.a.width * k, cx = face(w_, d) - w / 2, x = X(cx), y = Y(d.y), more = rules.TILE * 3;
      for (const [c, l] of LAYERS) for (const s of [-1, 1]) { c.save(); c.beginPath(); c.rect(x - w / 2 - 4, y - half - more, w + 8, half * 2 + more * 2); c.clip(); c.translate(x, y + s * (1 - u) * (half + rules.TILE)); c.scale(k, -s * k); c.imageSmoothingQuality = 'high'; c.drawImage(gate[l], -gate.a.width / 2, -gate.a.height); c.restore(); }
      ground(Math.floor((cx - w / 2) / rules.TILE) - 1, Math.round((d.y - half - more) / rules.TILE) - 1, Math.ceil(w / rules.TILE) + 3, Math.round((half + more) * 2 / rules.TILE) + 2);
      lamp(d.x, d.y, 210, [.75, .85, .95], .55); if (u === 1) lamp(d.x, d.y, 150, LAMP.cyan, .5 + .2 * Math.sin(time * 3)); else if (moving) for (const s of [-1, 1]) puff({ look: 'smoke', x: cx + (Math.random() - .5) * w, y: d.y + s * (1 - u) * half, r: 5 + Math.random() * 5, life: .5 });
    }
    function door(d, time, moving) {
      if (d.seal || d.gone > 0 || d.lair) return;
      if (!on(d.x, d.y, d.long)) return; const { tone, c } = data.DOORS[d.kind], a = d.flat ? 0 : -Math.PI / 2, ends = d.long / 2, back = d.u * d.u * (3 - 2 * d.u) * (H + 20), [ux, uy] = d.flat ? [0, 1] : [1, 0], at = s => [X(d.x) + ux * s, Y(d.y) + uy * s];
      if (d.u < 1) { const tip = ends - H * .8 + 10; for (const [side, art] of [[-1, 'column'], [1, 'column2']]) { const [x, y] = at(side * (ends - H * .3 + back)); turned(S.piece(art), x, y, W, H, a, false, side > 0); }
        if (!d.open) { const b = time * 3, long = Math.max(tip, 16); for (let k = 0; k < 3; k++) { let [px, py] = at(-long); E.globalAlpha = .55 + .35 * Math.sin(b * 2 + k * 2); for (let s = -long; s <= long; s += 9) { const q = Math.sin(s * .13 + b * (k + 2)) * 5 + Math.sin(s * .31 - b * 4 + k) * 2.4, [x, y] = at(s), nx = x + uy * q, ny = y + ux * q; line(E, px, py, nx, ny, k ? c : '#ffffff', k ? 2.2 : 1.1); px = nx; py = ny; } } E.globalAlpha = 1; for (const s of [-long, long]) { const [x, y] = at(s); energy.burst(tone, x, y, 15 + Math.sin(time * 7) * 3, time * 3, .9); } energy.burst(tone, X(d.x), Y(d.y), 20 + Math.sin(time * 5) * 4, -time * 2, .7); }
        else if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', c, x: d.x + ux * (Math.random() - .5) * d.long, y: d.y + uy * (Math.random() - .5) * d.long, vx: (Math.random() - .5) * 160, vy: (Math.random() - .5) * 160, life: .4 }); }
      lamp(d.x, d.y, 170, LAMP[tone], d.open ? .35 * (1 - d.u) + .1 : .9);
    }
    return { under(g, time, moving, ground) { for (const d of g.world.doors) if ((d.kind === 'arena' || d.lair) && d.region === g.here) gates(g.world, d, time, moving, ground); }, over(g, time, moving) {
      for (const d of g.world.doors) if (d.region === g.here) door(d, time, moving);
      for (const o of g.items) {
        if ((o.kind === 'pass' || o.kind === 'clearance') && on(o.x, o.y)) { const x = X(o.x), y = Y(o.y) + Math.sin(time * 3) * 3; energy.burst('gold', x, y, 26 + Math.sin(time * 5) * 4, time, .6); sprite(S.pass, 0, x, y, 1); const u = time * .7 % 1; ring(x, y, 18 + u * 30, '#ffc24a', 1.8, 0, 1, 1, 1 - u); lamp(o.x, o.y, 130, LAMP.gold); }
        if (o.kind === 'console' && on(o.x, o.y, 130)) { const x = X(o.x), y = Y(o.y), c = o.lit ? '#5fdcff' : '#7dffb0'; sprite(S.console, 0, x, y, 1); energy.burst(o.lit ? 'cyan' : 'green', x, y + 2, 13 + Math.sin(time * 6) * 2, time * 2, .8); if (!o.lit) { ring(x, y, data.DOOR.reach, c, 1.4, 0, 1, 1, o.near ? .8 : .35); if (o.charge) ring(x, y, data.DOOR.reach - 6, c, 4, 0, o.charge); } lamp(o.x, o.y, 110, o.lit ? LAMP.cyan : LAMP.green); }
      }
      // The pass on board.
      if (g.pass === g.here && g.world.doors.some(d => d.kind === 'pass' && !d.open && d.region === g.here)) { const p = g.player, x = X(p.x) - p.dir * 30, y = Y(p.y) - 22 + Math.sin(time * 4) * 2; sprite(S.pass, 0, x, y, 1, 0, .7); energy.burst('gold', x, y, 11, time, .5); }
    } };
  }

  // What the weapons of tiers 2 to 4 look like, and what happens to the enemies they touch. The rules are in rules/arsenal.js.
  const LEAN = 2.44, TAU$2 = Math.PI * 2, part = n => n - Math.floor(n); // The drawings of the sheet point down and to the left.
  function createArsenalShow({ A, Nn, E, S, energy, ring, line, disc, lamp, puff, X, Y, on, salvo }) {
    let time = 0, moving = true, budget = 0; const glow = (x, y, r, c, k) => { if (budget-- > 0) lamp(x, y, r, c, k); };
    // One of the drawings, turned to `a`. `up`: never upside down.
    function bit(n, w, x, y, a = 0, z = 1, alpha = 1, flip = false) { const s = S.bit(n, w), h = w * z; for (const [k, q] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { if (alpha !== 1) k.globalAlpha = alpha; turned$1(k, x, y, Math.cos(a), Math.sin(a), () => { if (flip) k.scale(1, -1); k.drawImage(s[q], -h / 2, -h / 2, h, h); if (flip) k.scale(1, -1); }); if (alpha !== 1) k.globalAlpha = 1; } }
    // The same for one that has a front: it looks where it goes.
    const nose = (n, w, x, y, a, z, alpha) => { const back = Math.cos(a) > 0; bit(n, w, x, y, back ? a + LEAN : a - LEAN, z, alpha, back); };
    // A sharp shape with a dark line round it. `pts`: x and y from its centre, looking to the right.
    function shape(x, y, a, pts, fill, edge = INK, shine = fill, z = 1) { if (ready(x, y, a, pts, fill, edge, shine, z)) return; const c = Math.cos(a) * z, s = Math.sin(a) * z; for (const [k, f, l] of [[A, fill, edge], [E, shine, '#000000']]) { k.beginPath(); for (let i = 0; i < pts.length; i += 2) k.lineTo(x + pts[i] * c - pts[i + 1] * s, y + pts[i] * s + pts[i + 1] * c); k.closePath(); k.lineWidth = 1.6; k.lineJoin = 'round'; k.strokeStyle = l; k.stroke(); k.fillStyle = f; k.fill(); } }
    const DART = [9, 0, 1, -2.6, -8, -1.4, -5, 0, -8, 1.4, 1, 2.6], SHARD = [7, 0, 0, -2.6, -6, 0, 0, 2.6], LONG = [15, 0, 3, -2.4, -15, -1, -15, 1, 3, 2.4], ready = createShapes(A, E, [DART, SHARD, LONG]);
    // The steel blade of the saw: teeth, a ring and a red hub.
    const TEETH = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU$2 + (i % 2 ? .16 : 0), r = i % 2 ? .78 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; }).flat();
    function blade(x, y, a, r) { shape(x, y, a, TEETH, '#8f9aab', INK, '#1a1e26', r); disc(A, x, y, r * .62, '#4c5563'); ring(x, y, r * .6, '#ffb04a', 1); for (let i = 0; i < 4; i++) { const b = a + i * 1.571; line(A, x + Math.cos(b) * r * .3, y + Math.sin(b) * r * .3, x + Math.cos(b) * r * .56, y + Math.sin(b) * r * .56, INK, 2); } disc(A, x, y, r * .28, INK); disc(E, x, y, r * .28, '#000000'); disc(E, x, y, r * .18, '#ff4a2c'); }
    // Jagged lines, new ones each moment.
    function bolts(pts, c = '#5fdcff', w = 1) { for (const [q, k, j] of [[4 * w, c, 5], [1.3 * w, '#ffffff', 5]]) { E.strokeStyle = k; E.lineWidth = q; E.lineJoin = 'round'; E.beginPath(); pts.forEach(([x, y], i) => { if (!i) return E.moveTo(x, y); const [u, v] = pts[i - 1], n = Math.max(2, Math.round(Math.hypot(x - u, y - v) / 12)); for (let o = 1; o < n; o++) E.lineTo(u + (x - u) * o / n + (Math.random() - .5) * j * 2, v + (y - v) * o / n + (Math.random() - .5) * j * 2); E.lineTo(x, y); }); E.stroke(); } }
    const HUE = { rift: [.6, .9, 2], gold: [1.8, 1.1, .4], rose: [1.6, .5, 1.6], red: [1.9, .4, .3], acid: [.9, 1.7, .3], green: [.4, 1.8, 1] }, WARM = { rift: 'cyan', gold: 'gold', rose: 'rose', red: 'orange', acid: 'green', green: 'green' };
    // A beam at any angle: dark body, light, and where it ends.
    function beam(x, y, a, len, w, tone, u = 0) { const h = Math.max(.7, w * (1 - u * u)); for (const k of [A, E]) { k.save(); k.translate(x, y); k.rotate(a); if (k === A) { k.fillStyle = '#141024'; k.fillRect(0, -h * .55, len, h * 1.1); } else energy.beam(tone, 0, 0, 1, len, h * 1.5, time); k.restore(); } }
    // The bouncing lasers, all in one go.
    const ways = []; function lasers() { if (!ways.length) return; E.lineCap = E.lineJoin = 'round'; for (const [w, c] of [[5.5, '#0d3f8a'], [3, '#39c8ff'], [1.2, '#ffffff']]) { E.strokeStyle = c; E.lineWidth = w; E.beginPath(); for (const p of ways) { E.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) E.lineTo(p[i], p[i + 1]); } E.stroke(); } E.lineCap = 'butt'; ways.length = 0; }
    const OWN_HUE = { cyan: [.4, 1.2, 2], violet: [1.3, .6, 2], orange: [1.9, .9, .3], gold: [1.8, 1.4, .5], rose: [1.9, .6, 1.5], green: [.4, 1.8, .8] };
    const SHOT = {
      bolt(q, x, y, a) { const pts = [...(q.path || []).slice(-3).map(([u, v]) => [X(u), Y(v)]), [x, y]]; if (pts.length === 1) pts.unshift([x - Math.cos(a) * Math.min(46, q.t * 430), y - Math.sin(a) * Math.min(46, q.t * 430)]); let left = 70; let [u, v] = pts.at(-1); const way = [u, v]; for (let i = pts.length - 2; i >= 0 && left > 0; i--) { const [m, n] = pts[i], d = Math.hypot(m - u, n - v) || 1, k = Math.min(1, left / d); way.push(u + (m - u) * k, v + (n - v) * k); left -= d; [u, v] = [m, n]; } ways.push(way); energy.burst('cyan', x, y, 9, time * 12); glow(q.x, q.y, 60, [.3, 1, 1.7]); },
      // The second fire of the ship's own weapon, in the colour of the ship.
      own(q, x, y, a) { energy.comet(q.tone, x, y, Math.cos(a), Math.sin(a), q.r / 7); energy.burst(q.tone, x, y, q.r * 2, time * 9, .9); glow(q.x, q.y, 60, OWN_HUE[q.tone]); },
      round(q, x, y, a) { energy.comet('gold', x, y, Math.cos(a), Math.sin(a), .55); shape(x, y, a, SHARD, '#ffe08a', INK, '#ffcf4a', .8); }, shell(q, x, y, a) { energy.comet('orange', x, y, Math.cos(a), Math.sin(a), .8); disc(A, x, y, 6, INK); disc(A, x, y, 4.6, '#9a5a2a'); disc(E, x, y, 3, '#ffb347'); glow(q.x, q.y, 60, [1.6, .8, .3]); },
      hot(q, x, y, a) { line(E, x - Math.cos(a) * 12, y - Math.sin(a) * 12, x, y, '#ff7a2c', 2.4); shape(x, y, a, SHARD, '#ffd27a', INK, '#ffc04a', .7); }, shard(q, x, y, a) { shape(x, y, a, SHARD, '#cfe6ff', INK, '#7fb4ff'); }, ice(q, x, y, a) { line(E, x - Math.cos(a) * 11, y - Math.sin(a) * 11, x, y, '#2f8fe0', 2); shape(x, y, a, SHARD, '#dff6ff', '#123a6a', '#8fdcff'); },
      dart(q, x, y, a) { line(E, x - Math.cos(a) * 20, y - Math.sin(a) * 20, x, y, '#3c9a1c', 2); shape(x, y, a, DART, '#b9ff5a', INK, '#8dff3a'); }, quill(q, x, y, a) { line(E, x - Math.cos(a) * 16, y - Math.sin(a) * 16, x, y, '#8a5a24', 1.4); shape(x, y, a, LONG, '#ffe9c0', '#3a2410', '#d9a45a', .72); },
      star(q, x, y) { bit(131, 30, x, y, time * 7); glow(q.x, q.y, 70, [.5, 1, 1.8]); if (moving && Math.random() < .4) puff({ look: 'spark', x: q.x, y: q.y, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, life: .3, c: '#bfeaff' }); }, disc(q, x, y) { bit(69, 38, x, y, time * 16); ring(x, y, 17, '#e07aff', 1.4, time * 2 % 1, time * 2 % 1 + .4); glow(q.x, q.y, 70, [1.4, .5, 1.7]); },
      grenade(q, x, y) { bit(64, 20, x, y, Math.sin(time * 9 + q.y) * .5); if (Math.floor(time * 8) % 2) ring(x, y, 12, '#5fdcff', 1.2); glow(q.x, q.y, 50, [.3, .9, 1.7]); }, blob(q, x, y, a) { energy.comet('green', x, y, Math.cos(a), Math.sin(a), .7); disc(A, x, y, 5.4, '#143a08'); disc(E, x, y, 4, '#b6ff3c'); disc(E, x - 1, y - 1, 1.6, '#f4ffd8'); },
      torpedo(q, x, y, a) { energy.fire('orange', x, y, 1, 0, 0); energy.comet('orange', x - Math.cos(a) * 15, y - Math.sin(a) * 15, Math.cos(a), Math.sin(a), .9); nose(61, 40, x, y, a); glow(q.x, q.y, 90, [1.7, .8, .3]); if (moving && Math.random() < .7) puff({ look: 'smoke', x: q.x - Math.cos(a) * 20, y: q.y - Math.sin(a) * 20, r: 4, life: .7 }); }, javelin(q, x, y, a) { const c = Math.cos(a), s = Math.sin(a); if (q.dived) energy.comet('orange', x - c * 6, y - s * 6, c, s, .7); shape(x, y, a, [14, 0, 5, -2.6, -11, -1.8, -15, -4.4, -13, 0, -15, 4.4, -11, 1.8, 5, 2.6], '#aeb9c8', INK, '#38404e'); shape(x, y, a, [15, 0, 5, -2, 5, 2], '#ff5a3c', INK, '#ff5a3c'); },
      lance(q, x, y, a) { nose(108, 42, x, y, a); energy.comet('gold', x, y, Math.cos(a), Math.sin(a), .5); }, gulp(q, x, y, a) { const r = q.r; energy.comet('green', x, y, Math.cos(a), Math.sin(a), r / 7); energy.burst('green', x, y, r * 2.2, time * 5); disc(A, x, y, r, '#143a08'); disc(E, x, y, r * .8, '#8dff3a'); disc(E, x, y, r * .4, '#f4ffd8'); glow(q.x, q.y, 110, [.8, 1.8, .3]); },
      pearl(q, x, y, a) { energy.comet('cyan', x, y, Math.cos(a), Math.sin(a), .8); const s = S.pearl, f = s.right[Math.floor(time * 20) % s.right.length]; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) k.drawImage(f[z], x - 10, y - 10, 20, 20); glow(q.x, q.y, 60, [.4, 1, 1.5]); }, back(q, x, y, a) { energy.comet('cyan', x, y, Math.cos(a), Math.sin(a), .6); }, echo(q, x, y, a) { energy.comet('violet', x, y, Math.cos(a), Math.sin(a), .65); }, rune(q, x, y, a) { energy.comet('rose', x, y, Math.cos(a), Math.sin(a), .5); shape(x, y, a, SHARD, '#ff9a8a', INK, '#ff3c4a', .8); },
      sun(q, x, y, a) { energy.comet('gold', x, y, Math.cos(a), Math.sin(a), .8); energy.burst('gold', x, y, 15, time * 6, .9); glow(q.x, q.y, 70, [1.8, 1.1, .4]); },
      beast(q, x, y, a) { const c = Math.cos(a), s = Math.sin(a), r = q.r; for (const k of [-0.55, 0, .55]) energy.comet('orange', x - s * r * k, y + c * r * k, c, s, k ? .8 : 1.3); energy.burst('orange', x, y, r * 1.5, time * 5, .8); glow(q.x, q.y, 110, [1.8, .8, .3]); },
    };
    const ZONE = {
      page(q, x, y, r, k) { const a = Math.atan2(q.y - q.at.y, q.x - q.at.x) + Math.PI / 2; energy.comet('gold', x, y, Math.cos(a), Math.sin(a), .7 * k); shape(x, y, a, [-r * .5, -r * .34, r * .5, -r * .34, r * .5, r * .34, -r * .5, r * .34], '#ffeeca', '#6a3a12', '#5a4420', .75 * k); for (const n of [-0.16, 0, .16]) line(E, x - Math.cos(a) * r * .32 - Math.sin(a) * r * n, y - Math.sin(a) * r * .32 + Math.cos(a) * r * n, x + Math.cos(a) * r * .32 - Math.sin(a) * r * n, y + Math.sin(a) * r * .32 + Math.cos(a) * r * n, '#7a2030', 1); glow(q.x, q.y, r * 2.6, [1.7, 1.1, .4], k); },
      cog(q, x, y, r, k) { energy.burst(q.tone, x, y, r * 1.15, time * 9, .75 * k); bit(69, 38, x, y, time * 22, r / 16 * k); for (const n of [0, .5]) ring(x, y, r + 2, q.tone === 'red' ? '#ff5a40' : '#ffb347', 2.2, (time * 3 + n) % 1, (time * 3 + n) % 1 + .3); glow(q.x, q.y, 100, [1.9, .6, .3]); },
      fire(q, x, y, r, k) { energy.burst('orange', x, y, r * 1.25 * (.9 + Math.sin(time * 11 + q.x) * .1), q.x, .6 * k); for (let i = 0; i < 3; i++) { const u = part(time * 1.4 + i / 3 + q.x), a = i * 2.1 + q.x; energy.burst('gold', x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .45 - u * 14, (1 - u) * 9 + 2, a, (1 - u) * k); } glow(q.x, q.y, r * 2.6, [1.6, .7, .2], k); },
      gravity(q, x, y, r, k) { swirl(x, y, 92 * k, '#c65cff', '#ffd6ff', 16, 3); bit(198, 44, x, y, time * 3, .6 + k * .4); ring(x, y, 30 + (q.t * 90) % 60, '#c65cff', 1.6, 0, 1, 1, .5); glow(q.x, q.y, 170, [1.2, .4, 1.7]); },
      hole(q, x, y, r, k) { swirl(x, y, r * 2.4, '#7a4aff', '#ff9ce0', 22, 4); energy.burst('violet', x, y, r * 1.7, -time * 2, .8 * k); disc(A, x, y, r * .82 * k, '#020104'); disc(E, x, y, r * .82 * k, '#000000'); ring(x, y, r * .84 * k, '#ffd6a0', 2.4, 0, 1, 1); ring(x, y, r * 1.15 * k, '#c65cff', 1.6, time % 1, time % 1 + .55, .5); glow(q.x, q.y, r * 4, [1, .5, 1.8]); },
      void(q, x, y, r, k) { swirl(x, y, r * 1.6, '#8a3ae0', '#ff7af0', 9, 4); energy.burst('violet', x, y, r * 1.1, time * 2, .7 * k); disc(A, x, y, r * .4 * k, '#020104'); disc(E, x, y, r * .4 * k, '#000000'); ring(x, y, r * .4 * k, '#e6b8ff', 1.5); glow(q.x, q.y, r * 3, [.9, .4, 1.6]); },
      whirl(q, x, y, r, k) { bit(147, 88, x, y, -time * 6, (r / 34) * k, .95); bit(147, 88, x, y, time * 3.4, .62 * k, .8); swirl(x, y, r * 2.6, '#2adcc0', '#d8fff6', 14, 4); glow(q.x, q.y, 150, [.3, 1.5, 1.3]); },
      dark(q, x, y, r, k) { E.globalAlpha = A.globalAlpha = .55 * k; disc(A, x, y, r, '#04060e'); disc(E, x, y, r, '#04060e'); E.globalAlpha = A.globalAlpha = 1; ring(x, y, r, '#5fdcff', 1.6, time * .3 % 1, time * .3 % 1 + .3, 1, k); ring(x, y, r, '#5fdcff', 1.6, (time * .3 + .5) % 1, (time * .3 + .5) % 1 + .3, 1, k); if (Math.random() < .6) { const a = Math.random() * TAU$2, b = a + 1 + Math.random() * 2; bolts([[x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9], [x + Math.cos(b) * r * .8, y + Math.sin(b) * r * .8]], '#5fdcff', .7); } glow(q.x, q.y, r * 2, [.2, .7, 1.4]); },
      saw(q, x, y, r, k) { bit(69, 38, x, y, time * 22, r / 14 * k); ring(x, y, r + 3, '#6fffe8', 1.6, time * 3 % 1, time * 3 % 1 + .5); glow(q.x, q.y, 90, [.4, 1.5, 1.4]); },
    };
    // Acid: a film that lets everything be seen through it. All the pools are filled as a single shape, so however many lie one over another it covers the same. They come and go by growing and shrinking.
    const POOL = { film: .13, edge: .2, lights: 5 };
    function pools(g) {
      const all = g.fx.filter(q => q.k === 'zone' && q.look === 'acid' && !(q.wait > 0) && on(q.x, q.y, 140)); if (!all.length) return; const size = q => q.r * Math.sqrt(Math.max(0, Math.min(1, q.t * 6, (q.life - q.t) * 4)));
      const path = (q, r) => { const x = X(q.x), y = Y(q.y); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU$2, d = r * (1 + Math.sin(a * 3 + time * 2 + q.x) * .09 + Math.sin(a * 5 - time * 1.4) * .06), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8; if (i) E.lineTo(px, py); else E.moveTo(px, py); } E.closePath(); };
      E.beginPath(); for (const q of all) path(q, size(q)); E.globalAlpha = POOL.film; E.fillStyle = '#5fd324'; E.fill('nonzero'); E.globalAlpha = POOL.edge / Math.max(1, Math.sqrt(all.length / 4)); E.strokeStyle = '#8dff2a'; E.lineWidth = 1.2; E.stroke(); E.globalAlpha = 1;
      all.forEach((q, n) => { const r = size(q); for (let i = 0; i < 2; i++) { const u = part(time * .8 + i * .5 + q.x), a = i * 2.4 + q.x; ring(X(q.x) + Math.cos(a) * r * .55, Y(q.y) + Math.sin(a) * r * .4, 1 + u * 4, '#c8ff8a', 1, 0, 1, 1, (1 - u) * .35); } if (n < POOL.lights) glow(q.x, q.y, r * 1.4, [.4, .9, .15], .1); });
    }
    // The dark pools that are too many: a single shadow for all of them, as the acid, so that what is under it is still seen. One that another covers adds nothing, and filling it costs as much.
    const deep = []; function deeps() {
      if (!deep.length) return; const all = []; for (let i = 0; i < deep.length; i += 3) { const x = deep[i], y = deep[i + 1], r = deep[i + 2]; if (r > 1 && !all.some(q => r < q[2] * 1.2 && Math.hypot(x - q[0], y - q[1]) < q[2] * .5)) all.push([x, y, r]); } deep.length = 0;
      for (const k of [A, E]) { k.beginPath(); for (const [x, y, r] of all) { k.moveTo(X(x) + r, Y(y)); k.arc(X(x), Y(y), r, 0, TAU$2); } k.globalAlpha = .4; k.fillStyle = '#04060e'; k.fill('nonzero'); } E.globalAlpha = .3; E.strokeStyle = '#5fdcff'; E.lineWidth = 1; E.stroke(); E.globalAlpha = A.globalAlpha = 1;
    }
    function swirl(x, y, r, c, d, n, w) { for (let i = 0; i < n; i++) { const u = (time * .9 + i / n) % 1, a = i * 2.4 - u * w, q = (1 - u) * r + 4; E.globalAlpha = u; line(E, x + Math.cos(a) * q, y + Math.sin(a) * q, x + Math.cos(a - .22) * (q + 9), y + Math.sin(a - .22) * (q + 9), i % 3 ? c : d, 1.8); } E.globalAlpha = 1; }
    const WAVE = { fire: ['#8a2a08', '#ff8a2c', '#fff2c4'], venom: ['#1f5a0c', '#8dff3a', '#f0ffd0'], star: ['#8a5a0c', '#ffd24a', '#ffffff'], sound: ['#0c5a4a', '#5affc0', '#e8fff6'] };
    const KIND = {
      zone(q) { const k = Math.min(1, q.t * 6, (q.life - q.t) * 4); if (q.wait > 0) return; if (q.look === 'dark' && !salvo.lies(q)) { deep.push(q.x, q.y, q.r * Math.sqrt(Math.max(0, k))); return; } ZONE[q.look]?.(q, X(q.x), Y(q.y), q.r, Math.max(0, k)); },
      wave(q) { const [a, b, c] = WAVE[q.look] || (q.look === 'own' ? TONES$2[q.tone] : WAVE.sound), r = q.r || 1, u = q.t / q.life, x = X(q.x), y = Y(q.y), k = 1 - u * u, wide = q.look === 'star' ? 26 : 13; ring(x, y, Math.max(1, r - wide * .55), a, wide, 0, 1, 1, k * .55); ring(x, y, r, b, 4.5 * k + 1, 0, 1, 1, k); ring(x, y, r + 1, c, 1.5, 0, 1, 1, k); if (q.look === 'sound') for (const d of [9, 18]) if (r > d) ring(x, y, r - d, b, 1.4, 0, 1, 1, k * .6); if (q.look === 'fire') for (let i = 0; i < 14; i++) { const n = i / 14 * TAU$2 + q.x; energy.burst('orange', x + Math.cos(n) * r, y + Math.sin(n) * r, 9 + 5 * k, n, k * .8); } if (q.look === 'star') energy.burst('gold', x, y, 60 * k, time, k); glow(q.x, q.y, r * 1.3 + 30, q.look === 'fire' ? [1.6, .8, .3] : q.look === 'star' ? [1.7, 1.4, .8] : q.look === 'own' ? OWN_HUE[q.tone] : [.5, 1.5, .9], k); },
      beam(q) { const u = q.t / q.life, c = Math.cos(q.a), s = Math.sin(q.a), x = X(q.x), y = Y(q.y); beam(x, y, q.a, q.len, q.w, q.tone, u); energy.burst(WARM[q.tone], x + c * q.len, y + s * q.len, q.w * 2 + 5, time * 9, 1 - u); for (let i = 1; i < 4; i++) glow(q.x + c * q.len * i / 3.4, q.y + s * q.len * i / 3.4, 60 + q.w * 5, HUE[q.tone], 1 - u); },
      mine(q) { const x = X(q.x), y = Y(q.y) + Math.sin(time * 3 + q.x) * 2, lit = Math.floor(time * 3 + q.x) % 2; if (!salvo.lies(q)) { salvo.dot(x, y, lit ? '#ff5a4a' : '#8a2a24'); return; } bit(62, 26, x, y, Math.sin(time + q.x) * .3, q.small ? .72 : 1); if (lit) ring(x, y, 15, '#ff5a4a', 1.1, 0, 1, 1, .7); glow(q.x, q.y, 44, [1.4, .3, .2], lit ? 1 : .4); },
      pylon(q) { const x = X(q.x), y = Y(q.y), k = Math.min(1, q.t * 4, (q.life - q.t) * 3); for (let i = 0; i < 2; i++) { const u = (time * .7 + i / 2) % 1; ring(x, y + 12, 8 + u * 34, '#ff4a5a', 1.6, 0, 1, .4, 1 - u); } bit(200, 58, x, y, 0, k); energy.burst('rose', x, y - 14, 12 + Math.sin(time * 9) * 3, time * 3, .8); glow(q.x, q.y, 130, [1.7, .4, .5], k); },
      jelly(q) { const x = X(q.x), y = Y(q.y), k = Math.min(1, q.t * 3, (q.life - q.t) * 2), hot = q.t - (q.lit ?? -9) < .18; bit(120, 46, x, y, -0.55 + Math.sin(time * 2 + q.seed) * .15, q.scale * k * (1 + Math.sin(time * 5 + q.seed) * .06)); if (hot) energy.burst('rose', x, y - 6, 34 * q.scale, time * 7); ring(x, y, q.reach * .5, '#ff8af0', 1, time * .2 % 1, time * .2 % 1 + .12, 1, .35 * k); glow(q.x, q.y, 100 * q.scale, [1.5, .5, 1.5], hot ? 1.4 : .8); },
      moon(q) { const x = X(q.x), y = Y(q.y), a = q.a || 0; energy.comet('cyan', x, y, Math.cos(a), Math.sin(a), 1.1); const r = q.r * 1.55; for (const [k, c, w] of [[A, INK, 2], [E, '#0c6a70', 0], [E, '#4affea', 0], [E, '#eafffb', 0]]) { const z = c === '#4affea' ? .84 : c === '#eafffb' ? .5 : 1; k.save(); k.translate(x, y); k.rotate(a); k.beginPath(); k.arc(0, 0, r * z, -1.75, 1.75); k.quadraticCurveTo(r * .55 * z, 0, Math.cos(1.75) * r * z, -Math.sin(1.75) * r * z); k.closePath(); k.fillStyle = c; k.fill(); if (w) { k.lineWidth = w; k.strokeStyle = INK; k.stroke(); } k.restore(); } glow(q.x, q.y, 90, [.3, 1.5, 1.4]); },
      bomber(q) { if (q.t < .02) return; const x = X(q.x), y = Y(q.y), a = Math.atan2(q.y1 - q.y0, q.x1 - q.x0); nose(186, 74, x, y, a, 1, .72); ring(x, y, 34, '#b08aff', 1, time % 1, time % 1 + .3, .5, .6); glow(q.x, q.y, 90, [.8, .4, 1.4]); },
      bomb(q) { const x = X(q.x), y = Y(q.y), u = q.t / q.life; ring(x, y, q.r, '#ff6a3c', 1.5, 0, 1, 1, .4 + u * .6); ring(x, y, q.r * (1 - u), '#ffd27a', 1.5, 0, 1, 1, u); disc(A, x, y, 5 - u * 1.5, INK); disc(E, x, y, 2.4, '#ff7a3c'); }, fall(q) { const x = X(q.x), y = Y(q.y), u = q.t / q.life, d = (1 - u) * 250; ring(x, y, 24, '#ff7a3c', 1.6, 0, 1, .5, .3 + u * .7); energy.comet('orange', x + d * .4, y - d, -0.37, .93, 1.2); shape(x + d * .4, y - d, 1.95, LONG, '#d9e2ee', INK, '#6a7a92', 1.1); },
      shell(q) { const x = X(q.x), y = Y(q.y), u = q.t / q.life; ring(X(q.x1), Y(q.y1), 26 - u * 8, '#ffb347', 1.4, time % 1, time % 1 + .7, 1, .4 + u * .5); disc(A, x, y, 6.4, INK); disc(A, x, y, 5, '#8a92a0'); disc(A, x - 1.4, y - 1.6, 2, '#dfe6ee'); disc(E, x, y, 5.4, '#0a0a0e'); disc(E, x, y + 1, 2.2, '#ff8a2c'); if (moving) puff({ look: 'smoke', x: q.x, y: q.y, r: 2.6, life: .4 }); },
      column(q) { const x = X(q.x); E.canvas.height; const bottom = Y(q.y) + 420; if (q.t < q.warn) { const u = q.t / q.warn; for (const k of [-1, 1]) line(E, x + k * q.w * (1.6 - u * .6), -10, x + k * q.w * (1.6 - u * .6), bottom, '#ffe08a', 1.2); E.globalAlpha = .1 * u; E.fillStyle = '#ffe08a'; E.fillRect(x - q.w, 0, q.w * 2, bottom); E.globalAlpha = 1; return; } const u = q.vx ? .2 : (q.t - q.warn) / (q.life - q.warn), h = q.w * (1 - u * u); A.fillStyle = '#1a1206'; A.fillRect(x - h * .5, 0, h, bottom); energy.column('gold', x, -20, bottom, h * 1.1, time); for (let i = 0; i < 4; i++) glow(q.x, q.y - 150 + i * 100, 130, [2, 1.4, .6], 1 - u); },
      tide(q) { const x = X(q.x), y = Y(q.y), h = q.h, d = q.dir, k = Math.min(1, (q.life - q.t) * 3); for (const [c, col, w, off] of [[A, '#12300a', 20, 0], [E, '#2f7a10', 20, 0], [E, '#8dff3a', 9, 5], [E, '#f2ffd0', 2.6, 8]]) { c.globalAlpha = k * (c === A ? .85 : 1); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (let i = -10; i <= 10; i++) { const v = i / 10, bend = (1 - v * v) * Math.min(34, h * .4) * d; c.lineTo(x + bend + off * d + Math.sin(i * 1.9 + time * 14) * 2 - 14 * d, y + v * h); } c.stroke(); c.globalAlpha = 1; c.lineCap = 'butt'; } if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: q.x, y: q.y + (Math.random() - .5) * h * 1.8, vx: -d * 60, vy: (Math.random() - .5) * 60, life: .5, c: '#b6ff4a' }); glow(q.x, q.y, Math.min(200, h * 2 + 40), [.8, 1.8, .3], k); },
      tear(q) { const k = Math.min(1, q.t * 5, (q.life - q.t) * 4), dark = q.look === 'scar', c = Math.cos(q.a), s = Math.sin(q.a), n = Math.ceil(q.len / 26), edge = side => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, w = q.w * k * side * Math.min(1, u * 8, (1 - u) * 8) * (.7 + .5 * Math.sin(i * 2.7 + q.seed) + .2 * Math.sin(time * 9 + i)), l = u * q.len; return [X(q.x) + c * l - s * w, Y(q.y) + s * l + c * w]; }), pts = [...edge(1), ...edge(-1).reverse()]; const shape = b => { b.beginPath(); pts.forEach(o => b.lineTo(...o)); b.closePath(); };
        // Clear, with a thin edge: it crosses the whole screen, and what matters has to be seen through it.
        A.globalAlpha = .22 * k; A.fillStyle = '#05020a'; shape(A); A.fill(); E.globalAlpha = .1 * k; E.fillStyle = dark ? '#6a24c0' : '#c01f3c'; shape(E); E.fill(); E.lineJoin = 'round'; for (const [w, m, o] of [[2.6, dark ? '#6a24c0' : '#c01f3c', .22], [.9, dark ? '#e6b8ff' : '#ff8f98', .45]]) { E.globalAlpha = o * k; E.lineWidth = w; E.strokeStyle = m; shape(E); E.stroke(); } A.globalAlpha = E.globalAlpha = 1; },
      still(q) { const x = X(q.x), k = Math.min(1, q.t * 5, (q.life - q.t) * 5), W = 2000, a = q.whole ? 0 : x - q.w, w = q.whole ? W : q.w * 2; E.globalAlpha = .13 * k; E.fillStyle = '#b98aff'; E.fillRect(a, 0, w, W); E.globalAlpha = k; if (!q.whole) for (const e of [x - q.w, x + q.w]) { line(E, e, 0, e, W, '#ffe0a0', 2); for (let i = 0; i < 40; i++) line(E, e - (i % 5 ? 4 : 8), i * 16, e + (i % 5 ? 4 : 8), i * 16, '#ffe0a0', 1); } E.globalAlpha = 1; const cy = q.whole ? 60 : Y(q.y) - 90, cx = q.whole ? X(q.x) : x; bit(196, 54, cx, cy, 0, k, .95); ring(cx, cy, 34, '#ffe0a0', 2.4, 0, 1 - q.t / q.life); },
      hook(q, g) { const p = g.player, ax = X(p.x), ay = Y(p.y), bx = X(q.x), by = Y(q.y), n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 9)); for (let i = 1; i < n; i++) { const u = i / n, x = ax + (bx - ax) * u, y = ay + (by - ay) * u + Math.sin(u * 3.14) * 8; for (const [k, c, w] of [[A, INK, 3.4], [A, '#a8b4c4', 1.8], [E, '#2a3444', 1.8]]) { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.ellipse(x, y, 4, 2.4, i % 2 ? 0 : 1.57, 0, TAU$2); k.stroke(); } } ring(bx, by, data.FOES[q.f.kind].r + 9, '#ffb347', 2.4, time % 1, time % 1 + .7); glow(q.x, q.y, 80, [1.4, .9, .4]); },
      net(q) { const pts = q.catch.map(f => [X(f.x), Y(f.y)]), k = Math.min(1, (q.life - q.t) * 4); E.globalAlpha = k; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 130) { line(E, ...pts[i], ...pts[j], '#1d5ac0', 2.6); line(E, ...pts[i], ...pts[j], '#9fe8ff', 1); } for (const [x, y] of pts) { ring(x, y, 13, '#7fd0ff', 1.6, 0, 1, 1, k); ring(x, y, 8, '#7fd0ff', .9, 0, 1, 1, k); disc(E, x + 11, y - 7, 2.6, '#5fdcff'); disc(E, x - 11, y + 7, 2.6, '#5fdcff'); } E.globalAlpha = 1; glow(q.x, q.y, 120, [.4, .9, 1.7], k); },
      nanites(q) { const x = X(q.x), y = Y(q.y), r = 9 + Math.sqrt(q.n) * 2.4; for (let i = 0; i < q.n; i++) { const a = time * (2 + i % 3) * (i % 2 ? 1 : -1) + i * 2.4, d = r * (.35 + .65 * ((i * .618) % 1)), u = x + Math.cos(a) * d, v = y + Math.sin(a) * d; disc(A, u, v, 2.6, INK); disc(E, u, v, 2.1, '#1c5a10'); disc(E, u, v, 1.3, i % 3 ? '#8dff5a' : '#f0ffd8'); } glow(q.x, q.y, 70, [.6, 1.6, .4]); },
      slash(q) { const u = q.t / q.life, x = X(q.x), y = Y(q.y), c = Math.cos(q.a), s = Math.sin(q.a), l = 34 * (1 - u * .3); for (const [w, m] of [[6 * (1 - u), '#6a24c0'], [2.6 * (1 - u), '#e6b8ff']]) { E.strokeStyle = m; E.lineWidth = Math.max(.4, w); E.beginPath(); E.moveTo(x - c * l, y - s * l); E.quadraticCurveTo(x - s * 9, y + c * 9, x + c * l, y + s * l); E.stroke(); } energy.burst('violet', x, y, 14, q.a, 1 - u); },
      lash(q) { if (q.wait > 0) return; const p = q, now = q.a ?? q.from, x = X(p.x ?? 0), y = Y(p.y ?? 0); if (p.x == null) return; const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, a = now - (q.to > q.from ? 1 : -1) * (u * u) * .5 * (1 - u * .2); pts.push([x + Math.cos(a) * q.reach * u * q.dir, y + Math.sin(a) * q.reach * u]); } for (const [k, w, c] of [[A, 7, INK], [E, 6, '#8a0c24'], [E, 3, '#ff4a5a'], [E, 1.2, '#ffe0d8']]) { k.strokeStyle = c; k.lineWidth = w; k.lineJoin = 'round'; k.beginPath(); pts.forEach(o => k.lineTo(...o)); k.stroke(); } pts.forEach(([u, v], i) => { if (i % 2) { disc(A, u, v, 4, INK); disc(E, u, v, 2.8, '#ff6a6a'); } }); energy.burst('orange', ...pts.at(-1), 15, time * 8); glow(p.x + Math.cos(now) * q.reach * .7 * q.dir, p.y + Math.sin(now) * q.reach * .7, 110, [1.8, .4, .4]); },
      stuck(q) { const k = Math.min(1, (q.life - q.t) * 3); if (!salvo.lies(q)) { salvo.dot(X(q.x), Y(q.y), q.ice ? '#8fdcff' : '#ffcf4a'); return; } nose(108, 42, X(q.x), Y(q.y), q.a, 1, k); if (q.guard) ring(X(q.x), Y(q.y), 20, '#ffe0b0', 1, time % 1, time % 1 + .25, 1, .6); if (q.ice) glow(q.x, q.y, 50, [.4, 1, 1.7]); }, image(q, g) { const s = S.ships[g.ship].whole, u = q.t / q.life, f = (q.dir < 0 ? s.left : s.right)[0]; E.globalAlpha = (1 - u) * .7; E.drawImage(f.a, X(q.x) - s.w / 2, Y(q.y) - s.h / 2, s.w, s.h); E.globalAlpha = 1; ring(X(q.x), Y(q.y), 30 * (1 - u) + 4, '#7dffb0', 1.8); },
      crunch(q) { const x = X(q.x), y = Y(q.y), u = q.t / q.life, r = 70 * Math.min(1, u * 1.6); swirl(x, y, 420, '#b08aff', '#ffd6a0', 60, 5); energy.burst('violet', x, y, r * 2, -time * 2); disc(A, x, y, r, '#000000'); disc(E, x, y, r, '#000000'); ring(x, y, r + 1, '#ffe0b0', 4); ring(x, y, r * 1.5, '#c65cff', 2, time % 1, time % 1 + .6, .4); glow(q.x, q.y, 320, [1.4, .7, 1.8]); },
    };
    const LOW = new Set(['zone', 'tear', 'still', 'pylon', 'column', 'mine']);
    return {
      start(t, m) { time = t; moving = m; budget = 15; },
      // Rifts go behind the ground, the scenery, the enemies and the shots (draw/view.js).
      rifts(g) { for (const q of g.fx) if (q.k === 'tear') KIND.tear(q); },
      under(g) { pools(g); for (const q of g.fx) if (LOW.has(q.k) && q.k !== 'tear' && (q.k === 'still' || q.k === 'column' || on(q.x, q.y, 140))) KIND[q.k](q, g); deeps(); },
      // What has happened to each enemy.
      foes(g, lean) {
        let n = 0; for (const f of g.foes) { if (f.gone || !on(f.x, f.y, 30)) continue; const r = data.FOES[f.kind].r, x = X(f.x), y = Y(f.y);
          if (f.frozen > 0) { const s = r + 8, pts = [0, -s * 1.15, s * .8, -s * .55, s, s * .3, s * .3, s, -s * .6, s * .85, -s, 0, -s * .55, -s * .8]; E.globalAlpha = A.globalAlpha = .5; for (const [k, c] of [[A, '#9fdcff'], [E, '#3f9ad8']]) { k.fillStyle = c; k.beginPath(); for (let i = 0; i < pts.length; i += 2) k.lineTo(x + pts[i], y + pts[i + 1]); k.fill(); } E.globalAlpha = A.globalAlpha = 1; for (const [k, c, w] of [[A, '#0f3a66', 2.2], [E, '#dff6ff', 1.2]]) { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); for (let i = 0; i < pts.length; i += 2) k.lineTo(x + pts[i], y + pts[i + 1]); k.closePath(); k.stroke(); } line(E, x - s * .5, y - s * .6, x + s * .1, y + s * .2, '#ffffff', 1.1); }
          if (n++ > (lean ? 20 : 70)) continue; if (f.burn > 0) { const u = (time * 2.2 + f.seed) % 1; energy.burst('orange', x + Math.sin(f.seed + time * 3) * r * .6, y - u * r, 6 + (1 - u) * 6, f.seed + time, 1 - u * .6); } if (f.sick > 0) for (let i = 0; i < Math.min(3, f.venom); i++) { const u = (time * 1.1 + i / 3 + f.seed) % 1; ring(x + Math.sin(i * 2.4 + f.seed) * r, y - u * (r + 10), 1.5 + u * 2.5, '#a4ff4a', 1.2, 0, 1, 1, 1 - u); }
          if (f.hush > 0) { line(E, x - 5, y - r - 11, x + 5, y - r - 5, '#7fd0ff', 1.6); ring(x, y - r - 8, 5, '#7fd0ff', 1.3); } if (f.debt > 0) ring(x, y, r + 7, '#ffe0a0', 1.6, 0, Math.min(1, f.debt / f.maxHp)); if (f.bare > 0 && f.shred) { E.strokeStyle = '#b6ff4a'; E.lineWidth = 1.3; E.beginPath(); E.moveTo(x - 4, y - r - 3); E.lineTo(x, y - r + 2); E.lineTo(x + 4, y - r - 3); E.stroke(); }
          if (f.omen) { ring(x, y, r + 12 + Math.sin(time * 6) * 2, '#c65cff', 2.4, time * .4 % 1, time * .4 % 1 + .7); for (let i = 0; i < 4; i++) { const a = i * 1.571 + time; line(E, x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20), '#ff8af0', 2); } glow(f.x, f.y, 90, [1.3, .4, 1.7]); } }
      },
      over(g) {
        const p = g.player, px = X(p.x), py = Y(p.y), k = g.kit; for (const q of g.fx) { if (LOW.has(q.k)) continue; if (q.k === 'shot') { if (!on(q.x, q.y, 40)) continue; if (salvo.whole(q)) SHOT[q.look]?.(q, X(q.x), Y(q.y), Math.atan2(q.vy, q.vx)); else salvo.point(q); } else if (q.k === 'beam' || q.k === 'tide' || q.k === 'lash' || on(q.x ?? p.x, q.y ?? p.y, 180)) KIND[q.k]?.(q, g); } lasers();
        const saw = g.weapons.saw && rules.weaponStats(g, 'saw'); if (saw) for (const d of saw.rear ? [1, -1] : [1]) for (const i of saw.reach > 20 ? [1, 0] : [0]) { const x = px + p.dir * d * (24 + i * 18); for (const c of [A, E]) line(c, px + p.dir * d * 12, py, x, py, c === A ? '#5d6878' : '#11151c', 4); blade(x, py, time * 18 * p.dir * d, 15.5 * rules.stats(g).area); ring(x, py, 17 * rules.stats(g).area, '#ffb04a', 1.3, time * 3 % 1, time * 3 % 1 + .35); glow(p.x + p.dir * d * (24 + i * 18), p.y, 50, [1.4, .7, .3]); }
        const f = k.flame; if (f && g.time - f.t < .2) for (const d of f.rear ? [1, -1] : [1]) for (let i = 0; i < 26; i++) { const u = (time * 2.6 + i / 26) % 1, l = u * f.len, w = Math.sin(i * 5.3 + time * 5) * (3 + l * .34); energy.burst(u < .35 ? 'gold' : 'orange', px + p.dir * d * (16 + l), py + w, 8 + u * 24, i + time * 3, (1 - u * u) * .8); if (i % 5 === 0) glow(p.x + p.dir * d * (20 + l), p.y + w, 80, [1.7, .8, .25], 1 - u); }
        for (const h of k.halos) { const x = X(h.x), y = Y(h.y), z = h.out ? h.size || 1 : 1, hot = g.time - (h.lit ?? -9) < .15; if (h.out) { energy.comet('orange', x, y, Math.cos(h.out.a), Math.sin(h.out.a), 1.5 * z); bit(69, 38, x, y, time * 24, .8 * z); } bit(188, 32, x, y, h.out ? time * 9 : Math.sin(time * 2 + h.x) * .08, z); ring(x, y, 18 * z, hot ? '#ffffff' : '#5fdcff', hot ? 2.6 : 1, 0, 1, 1, hot ? 1 : .6); disc(E, x, y, 3 * z, hot ? '#ffffff' : '#7fe4ff'); glow(h.x, h.y, 60, [.4, 1.1, 1.7], hot ? 1.6 : .8); }
        const sw = g.weapons.suns && rules.weaponStats(g, 'suns'); k.suns.forEach((q, i) => { if (q.out || !sw) return; const x = X(q.x), y = Y(q.y), r = q.r || 14, t = i ? ['#7a1408', '#ff5a2c', '#ffd8a0'] : ['#8a5208', '#ffc23c', '#fffbe0']; energy.burst(i ? 'orange' : 'gold', x, y, r * 2.1, time * (i ? -1 : 1), .9); disc(A, x, y, r, t[0]); disc(E, x, y, r, t[0]); disc(E, x, y, r * .86, t[1]); for (let j = 0; j < 4; j++) { const a = time * 1.3 + j * 1.7; disc(E, x + Math.cos(a) * r * .42, y + Math.sin(a * 1.3) * r * .4, r * .2, t[2]); } ring(x, y, r, t[2], 1.2, time % 1, time % 1 + .3); glow(q.x, q.y, 120, i ? [1.8, .6, .25] : [1.8, 1.3, .5]); });
        if (k.mouth) { const m = k.mouth, x = X(m.x), y = Y(m.y), bite = g.time - (k.gulped ?? -9) < .2; nose(107, 46, x, y, p.dir > 0 ? 0 : Math.PI, bite ? 1.12 : 1); ring(x, y, m.r, '#8dff5a', 1.8, 0, Math.max(.01, m.full), 1, .9); if (m.full >= .99) energy.burst('green', x, y, 26, time * 4, .5); glow(m.x, m.y, 70, [.7, 1.6, .4], .6 + m.full * .6); }
      },
      tools: { bit, nose, shape, bolts, beam, swirl, glow, SHARD, LONG },
    };
  }

  // The ship's own shots when there are too many (the author's idea): up to so many are drawn whole, and the rest are points of
  // light of their colour that hit just the same. Nobody misses them in a full screen, and what happens can be seen.
  // Each one is born whole or as a point and dies as it was born, so none of them blinks. The number is always the same one, on
  // a fast computer and on a slow one. What can hurt the ship is never a point: a shot that a crystal has sent back is whole.
  // `whole`: on the screen at once. `lasting`: of those, how many may be of the kind that stays (the saws that bounce), so that there is always room for the guns. `left`: of each kind of thing that lies where it fell.
  const SALVO = { whole: 40, lasting: 24, left: 24 };
  const BIG = new Set(['torpedo', 'grenade', 'gulp', 'beast', 'none']), POINT = { bolt: '#39c8ff', round: '#ffcf4a', shell: '#ff9a2e', hot: '#ff9a2e', shard: '#9fc8ff', ice: '#8fdcff', dart: '#8dff3a', quill: '#ffc27a', star: '#bfeaff', disc: '#e07aff', blob: '#b6ff3c', javelin: '#ff7a4c', lance: '#ffcf4a', pearl: '#7fe4ff', back: '#39c8ff', echo: '#c65cff', sun: '#ffcf4a', rune: '#ffcf4a' };
  const hueOf = (q, tone) => q.k === 'shot' ? POINT[q.look] || TONES$2[q.tone]?.[1] || POINT.echo : q.gold ? POINT.round : q.kind === 'dot' ? POINT.echo : q.kind === 'round' || q.kind === 'missile' ? POINT.hot : (TONES$2[tone] || TONES$2.cyan)[1];
  const big = q => q.echo || q.kind === 'charge' || BIG.has(q.look), stays = q => q.kind === 'missile' || q.bounce > 2 || q.life > 2.5;
  function createSalvo({ E, X, Y, on }) {
    const born = new WeakMap(), points = createStrokes(E); let all = 0, slow = 0; const lying = {}, kinds = ['stuck', 'mine', 'dark'], kindOf = q => q.k === 'zone' ? q.look : q.k;
    return {
      // Once for each image, before anything is drawn: how many of the whole ones are still here.
      start(g) {
        all = slow = 0; for (const k of kinds) lying[k] = 0; for (const q of g.shots) if (born.get(q) && on(q.x, q.y, 40)) { all++; if (stays(q)) slow++; }
        for (const q of g.fx) { if (!born.get(q) || !on(q.x, q.y, 40)) continue; if (q.k === 'shot') { all++; if (stays(q)) slow++; } else lying[kindOf(q)]++; }
      },
      whole(q) { if (big(q)) return true; let b = born.get(q); if (b === undefined) { const s = stays(q); b = all < SALVO.whole && !(s && slow >= SALVO.lasting); born.set(q, b); if (b) { all++; if (s) slow++; } } return b; },
      // The same for what lies on the field: mines, quills in a hull, dark pools.
      lies(q) { const k = kindOf(q); let b = born.get(q); if (b === undefined) { b = lying[k] < SALVO.left; born.set(q, b); if (b) lying[k]++; } return b; },
      point(q, tone) { const v = Math.hypot(q.vx, q.vy) || 1, c = q.vx / v, s = q.vy / v, x = X(q.x), y = Y(q.y); points.add(x - c * 1.6, y - s * 1.6, x + c * 1.2, y + s * 1.2, hueOf(q, tone), 2); },
      dot(x, y, c) { points.add(x - 1.1, y, x + 1.1, y, c, 2.2); },
      flush() { points.flush(); },
    };
  }

  // What the evolutions of tiers 2 to 4 add to the ship and to the sky. The rules are in rules/evolutions.js.
  const TAU$1 = Math.PI * 2;
  function createEvolutionShow({ A, Nn, E, S, energy, ring, line, disc, lamp, X, Y }, { bit, nose, shape, bolts, swirl, LONG }) {
    const flat = (k, c, alpha, W, H) => { k.globalAlpha = alpha; k.fillStyle = c; k.fillRect(0, 0, W, H); k.globalAlpha = 1; };
    const gun = (x, y, a) => { const m = S.turretgun, up = Math.cos(a) >= 0 ? -1 : 1; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { k.save(); k.translate(x, y); k.rotate(a); k.scale(1, up); k.rotate(2.755); k.drawImage(m.left[0][z], -m.w / 2, -m.h / 2, m.w, m.h); k.restore(); } };
    let flares = [];
    return {
      reset() { flares = []; }, react(e) { if (['dodge', 'bite'].includes(e.type) && flares.length < 12) flares.push({ ...e, t: 0 }); },
      // Behind the enemies: circles on the ground of the fight and changes of light.
      under(g, time, W, H) {
        const p = g.player, k = g.kit, x = X(p.x), y = Y(p.y), t = g.time; if (t < (k.dark || 0)) { flat(A, '#02040c', .62, W, H); flat(E, '#02040c', .5, W, H); } if (t < (k.shade || 0)) { flat(A, '#08040a', .55, W, H); flat(E, '#10060a', .4, W, H); bit(145, 90, W * .82, 62, 0, 1.2); lamp(p.x + W * .32, p.y - H * .4, 260, [1.8, .9, .3]); }
        if (t < (k.dawn || 0)) { flat(E, '#ffb347', .1, W, H); energy.burst('gold', W / 2, H + 30, 330, time * .1, .55); lamp(p.x, p.y + H * .4, 420, [1.9, 1.2, .5]); }
        let r = rules.rank(g, 'frozenhorizon'); if (r) { const R = r.reach * rules.stats(g).area; E.globalAlpha = .12; disc(E, x, y, R, '#7fd8ff'); E.globalAlpha = 1; ring(x, y, R, '#dff6ff', 1.6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU$1 + time * .1; line(E, x + Math.cos(a) * (R - 7), y + Math.sin(a) * (R - 7), x + Math.cos(a) * (R + 5), y + Math.sin(a) * (R + 5), '#9fe8ff', 1.8); } }
        if (g.weapons.field && rules.rank(g, 'aegis')) { const R = rules.weaponStats(g, 'field').radius * rules.stats(g).area; for (let i = 0; i < 6; i++) { const u = (i / 6 + time * .03) % 1; ring(x, y, R, '#ffd9ff', 2, u, u + .11, 1, .75); ring(x, y, R + 4, '#bd94f5', 1, u + .02, u + .09, 1, .5); } }
        if ((r = rules.rank(g, 'gravitywell'))) { let n = 0; for (const q of g.shards) { if (q.pulled || n > 24) continue; const u = X(q.x), v = Y(q.y); if (u < 0 || v < 0 || u > W || v > H) continue; n++; ring(u, v, 6 + (1 - (time * .8 + q.x) % 1) * 12, '#5fb8ff', 1, 0, 1, 1, .5); } }
      },
      over(g, dt, time, W, H, moving) {
        const p = g.player, k = g.kit, x = X(p.x), y = Y(p.y), t = g.time;
        for (const q of k.ring) { gun(X(q.x), Y(q.y), q.a); if (Math.floor(time * 20 + q.a) % 3 === 0) energy.burst('gold', X(q.x) + Math.cos(q.a) * 14, Y(q.y) + Math.sin(q.a) * 14, 8, time * 20); } if (g.turret?.twin && g.evolved.turret) gun(X(g.turret.twin.x ?? p.x), Y(g.turret.twin.y ?? p.y), g.turret.twin.a);
        if (k.wall) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU$1 + (k.wall.turn || 0), r = k.wall.r || 58; shape(x + Math.cos(a) * r, y + Math.sin(a) * r, a + 1.57, [13, 0, 6, -6, -8, -5, -13, 1, -6, 6, 8, 5], '#a9dcf6', '#0f3a66', '#3f8ac0'); }
        if (k.knives?.length && g.fused.carnival) { for (const q of k.knives) { const u = X(q.x), v = Y(q.y); if (u < -30 || v < -30 || u > W + 30 || v > H + 30) continue; energy.comet('rose', u, v, -Math.sin(q.a), Math.cos(q.a), 1); shape(u, v, q.a + 1.57, [20, 0, 6, -6, -14, -3, -9, 0, -14, 3, 6, 6], '#e8ecf4', INK, '#c02438', q.r / 14); } const ks = k.knives; for (let i = 0; i < ks.length; i++) { const a = ks[i], b = ks[(i + 1) % ks.length]; if (Math.hypot(a.x - b.x, a.y - b.y) < 150) { E.globalAlpha = .55; line(E, X(a.x), Y(a.y), X(b.x), Y(b.y), '#8a0c24', 3); line(E, X(a.x), Y(a.y), X(b.x), Y(b.y), '#ff7a7a', 1); E.globalAlpha = 1; } } lamp(p.x, p.y, 150, [1.5, .4, .5]); }
        if (k.sunAt) { const q = k.sunAt, u = X(q.x), v = Y(q.y), r = q.r; energy.burst('cyan', u, v, r * 2.3, time); energy.burst('gold', u, v, r * 1.6, -time * 1.4); disc(E, u, v, r * .8, '#eafcff'); ring(u, v, r, '#7fe4ff', 2); lamp(q.x, q.y, 200, [1.1, 1.6, 2]); }
        if (k.tails && g.fused.livingleviathan) for (const l of k.tails) for (let i = l.length; i--;) { const q = l[i], z = 9 * (1 - i / l.length * .65), u = X(q.x), v = Y(q.y); disc(A, u, v, z + 1.6, INK); disc(A, u, v, z, i % 2 ? '#7a2436' : '#a03448'); disc(E, u, v, z, '#0c0306'); disc(E, u, v, z * .34, i % 2 ? '#ff5a4a' : '#ffb08a'); if (i === l.length - 1) { const o = l[i - 1]; shape(u, v, Math.atan2(q.y - o.y, q.x - o.x), [18, 0, 0, -7, -5, 0, 0, 7], '#e8d8c0', INK, '#6a4a30'); } }
        if (t < (k.devour || 0)) { const u = x + p.dir * 40, open = .35 + Math.abs(Math.sin(time * 9)) * .5; energy.burst('green', u, y, 64, time, .5); for (const d of [-1, 1]) { shape(u, y + d * 24 * open, p.dir > 0 ? 0 : Math.PI, [28, d * p.dir * 4, 6, d * p.dir * -14, -22, d * p.dir * -10, -22, d * p.dir * 4], '#26401c', INK, '#0a1406'); for (let i = -2; i < 4; i++) shape(u + p.dir * i * 8, y + d * 24 * open - d * 3, -d * 1.57, [9, 0, 0, -3, 0, 3], '#eaffd0', INK, '#9ad870'); } ring(x, y, 40, '#8dff5a', 2, 0, 1 - 0, .7, .7); lamp(p.x, p.y, 180, [.7, 1.8, .4]); }
        if (t < (k.ghost || 0)) { ring(x, y, 36 + Math.sin(time * 12) * 3, '#9fffe0', 2, 0, 1, .6, .9); energy.burst('green', x, y, 46, time * 2, .35); } if (k.mul.sure) ring(x, y, 27, '#ffcf4a', 1.6, time * 2 % 1, time * 2 % 1 + .5, .66);
        if (k.stasis > 0) { flat(E, '#8ab4ff', .1, W, H); ring(x, y, 60 + (1 - Math.min(1, k.stasis)) * 200, '#dfeaff', 2, 0, 1, 1, .6); } let r = rules.rank(g, 'vulcan'); if (r && g.turret?.x != null) { const u = Math.min(1, k.calm / 12); if (u > .1) energy.burst('orange', X(g.turret.x), Y(g.turret.y), 6 + u * 9, time * 9, u * .8); }
        // The ship on the other side of the mirror, the ghosts of the squadron and the cannons at the edges.
        if (rules.rank(g, 'betweenworlds')) { const s = S.ships[g.ship].whole, u = x + p.dir * W * .275, f = (p.dir < 0 ? s.right : s.left)[0]; E.globalAlpha = .5; E.drawImage(f.a, u - s.w / 2, y - s.h / 2, s.w, s.h); E.globalAlpha = 1; ring(u, y, 34, '#c65cff', 1.4, time * .5 % 1, time * .5 % 1 + .6, .6, .8); lamp(p.x + p.dir * W * .275, p.y, 90, [.9, .4, 1.5]); }
        if ((r = rules.rank(g, 'ghosts')) && p.trail.length > 30) for (let i = 0; i < r.count; i++) { const [u, v] = p.trail[Math.min(p.trail.length - 1, 22 + i * 20)], s = S.option, f = (p.dir < 0 ? s.left : s.right)[0]; E.globalAlpha = .75; E.drawImage(f.a, X(u) - s.w * .8, Y(v) - s.h * .8, s.w * 1.6, s.h * 1.6); E.globalAlpha = 1; ring(X(u), Y(v), 13, '#b08aff', 1.2, 0, 1, 1, .7); }
        if ((r = rules.rank(g, 'armageddon'))) for (let i = 0; i < r.guns; i++) { const q = k.guns?.[i], side = i % 2 ? 1 : -1, u = x + side * p.dir * (W / 2 - 30), v = y + (i < 2 ? -1 : 1) * H * .31, a = q?.a ?? (side * p.dir > 0 ? Math.PI : 0); nose(51, 100, u, v, a); if (q && t - q.t < .12) energy.burst('orange', u + Math.cos(a) * 46, v + Math.sin(a) * 46, 34, time * 9); lamp(p.x + side * p.dir * (W / 2 - 30), p.y + (i < 2 ? -1 : 1) * H * .31, 130, [1.4, .6, .4]); }
        flares = flares.filter(q => (q.t += dt) < .5); for (const q of flares) { const u = q.t / .5; if (q.type === 'bite') { ring(X(q.x), Y(q.y), 6 + u * 14, '#8dff5a', 3 * (1 - u) + .3); continue; } ring(X(q.x), Y(q.y), 20 + u * (q.saved ? 190 : 34), q.saved ? '#ffe08a' : '#7dffd8', 3 * (1 - u) + .4, 0, 1, .8, 1 - u); if (q.saved) energy.burst('gold', X(q.x), Y(q.y), 90, u * 3, 1 - u); }
      },
    };
  }

  // Draws each frame on three pictures (colour, surface, glow) and hands them to gl.js with the lights.
  // Everything here uses world units; the pictures have R pixels for each unit (2.5, or less on slow machines).
  const hash = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; }, times = (c, k) => c.map(v => v * k);
  // The light that enemy shots throw around. What they look like: stamps.js.
  const BULLET = { ember: [1, .35, .12], veil: [.9, .25, .9] };
  const GLOW = { ...PROP_GLOW,  spiral: [.3, 1, 1.5], vessel: [.25, .7, 1.5], monolith: [.35, .9, 1.4], gemarch: [.6, .55, 1.4], ruinisle: [.35, .2, .8], gemmine: [.15, .5, .7], drillrock: [.6, .25, .08], clutch: [.8, 1.2, .2], drip: [.6, 1, .15], coil: [.3, 1, 1.5], tube: [.5, .7, 1.5], torch: [1.7, .8, .25], bluetorch: [.8, 1, 1.1], geyser: [.8, 1.3, .2], geyser2: [.8, .35, 1.2], crystals: [.6, .5, 1.5], obelisk: [.5, .45, 1.3], spikes: [.35, .6, 1.4], icicles: [.35, .6, 1.4], glands: [.6, 1, .15], glowcell: [.2, 1.1, 1, 70], roe: [1, .5, .35], heart: [1.3, .3, .3, 150], amethyst: [.6, .3, 1.1, 60], boiler: [.5, .35, 1.1, 60], column: [.4, .4, 1.3], column2: [.4, .4, 1.3], pillarcrystal: [.4, .7, 1.4], gemrock: [.4, .6, 1.2, 60], islebig: [.4, .6, 1.3], islemid: [.45, .45, 1.2, 70], gemfloat: [.3, 1, 1.4, 70], pedestal: [.3, 1.1, 1.4], pedestal2: [.8, .5, 1.4], glasspillar: [.3, 1, 1.4], glasspillar2: [.8, .4, 1.3], gemfloor: [.5, .6, 1.4], gemceil: [.7, .5, 1.4], arch: [.3, .8, 1.2, 70] };
  const FIRE = { torch: '#ffb347', bluetorch: '#8fe6ff', geyser: '#d8ff4a', geyser2: '#e08aff' };
  // The turrets that are drawn hanging from the ceiling: these are the ones to turn over when they stand on the floor.
  const SEA = new Set(['pop', 'stasis', 'current', 'jaws', 'bitten', 'roar', 'lunge', 'seabreath', 'seacharge']); // sea-show.js
  const HUNG = ['bioturret', 'laserturret'];
  const LIVES = { '07': 'forest', '11': 'sea' }; // what lives behind the fight (fauna.js)
  // How much of the map fits in the width of the screen, in world units.
  const ZOOMS = [760, 960, 1160, 1360];
  const dim = (l, k) => k > .99 ? l : Object.fromEntries(Object.entries(l).map(([n, v]) => [n, Array.isArray(v) ? v.map((q, i) => i < 3 ? q * k : q) : v]));
  // `wide`: pixels of the picture. `dense`: how many of the canvas for each one of the page.
  const QUALITY = [{ wide: 960, dense: 1, lights: 12 }, { wide: 1280, dense: 1, lights: 14 }, { wide: 1600, dense: 1, lights: 18 }, { wide: 1920, dense: 1, lights: 22 }, { wide: 1920, dense: 2, lights: 36 }], BEST = QUALITY.length - 1;
  const CHUNK = 8, WIDE$2 = Math.ceil(rules.MAP_W / 4);

  // The backdrop of a region, lighter or darker (data/style.js).
  const under = (look, z) => z === 1 ? look : { ...look, deep: look.deep.map((v, i) => i < 3 ? v * z : v), neb1: look.neb1.map(v => v * z), neb2: look.neb2.map(v => v * z), neb3: look.neb3.map(v => v * z), fog: look.fog.map(v => v * z) };
  function createView(canvas, S) {
    let R = 1.67, U = 1.5; const F = createFire(), gl = createGL(canvas), pic = {}, ctx = {}, parts = [], numbers = [], lamps = [], cam = { x: 0, y: 0, set: false, shake: 0 }, seen = new Uint8Array(WIDE$2 * rules.MAP_H / 4), chunks = new Map(), fronts = new Map(), rim = createRim(); let W = 960, H = 540, zoom = 1, X0 = 0, Y0 = 0, time = 0, wave = null, hurtGlow = 0, broken = 0, quality = BEST, bank = 0, flash = 0, aside = 0, world = null, leg = -1, lights = [];
    for (const k of 'ANE') { pic[k] = document.createElement('canvas'); ctx[k] = pic[k].getContext('2d'); } const { A, N: Nn, E } = ctx, energy = createEnergy(E), plasma = createPlasma(A, E), figure = createNumbers(A, E), strokes = createStrokes(E), plain = gl ? null : canvas.getContext('2d');
    if (gl) { const k = document.createElement('canvas'), size = 512; k.width = k.height = size; const x = k.getContext('2d'), d = x.createImageData(size, size), a = clouds(size, 3, 4, 6), b = clouds(size, 77, 3, 6); for (let i = 0; i < size * size; i++) d.data.set([a[i] * 255, b[i] * 255, 0, 255], i * 4); x.putImageData(d, 0, 0); gl.haze(k); }
    const tileSource = w => ({ code: (x, y) => { if (x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H) return 1; const i = y * rules.MAP_W + x, t = w.tiles[i]; return t === rules.GATE ? 0 : w.blind.has(i) ? 1 : t; }, back: (x, y) => x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H || w.blind.has(y * rules.MAP_W + x) ? 0 : w.back[y * rules.MAP_W + x], mat: (x, y) => w.mat[Math.max(0, Math.min(rules.MAP_H - 1, y)) * rules.MAP_W + Math.max(0, Math.min(rules.MAP_W - 1, x))], worn: (x, y) => { const i = y * rules.MAP_W + x, hp = w.hp.get(i); return hp != null && hp < (w.tiles[i] === rules.PANEL ? 22 : 45); } });
    // The ground alone, without the walls behind it, over something that comes out of it. It is painted once and again only if the map changes.
    let slab = null; function ground(tx, ty, cols, rows) {
      const key = [tx, ty, cols, rows, world.version].join(); if (slab?.key !== key) { if (slab) forget(slab.c); const n = data.STYLES[world.kinds[leg]]; slab = { key, c: paint({ ...tileSource(world), back: () => 0 }, tx, ty, cols, rows, PLACES[world.kinds[leg]].tone, n.wall, n.paint) }; }
      const x = snap(tx * rules.TILE - X0), y = snap(ty * rules.TILE - Y0); stamp(slab.c, x, y, snap((tx + cols) * rules.TILE - X0) - x, snap((ty + rows) * rules.TILE - Y0) - y);
    }
    function chunk(g, cx, cy, urgent) { const key = cy * 1000 + cx; let c = chunks.get(key); if (!c) { const n = g.route[Math.floor(cx * CHUNK / rules.REGION_W)] ?? g.route[g.here]; c = paint(tileSource(g.world), cx * CHUNK, cy * CHUNK, CHUNK, CHUNK, PLACES[n].tone, data.STYLES[n].wall, data.STYLES[n].paint); } else chunks.delete(key); chunks.set(key, c); return c; } // the last one used goes to the end
    // The memory of a picture is given back at once: left to the browser, it filled the graphics card.
    const drop = key => { const c = chunks.get(key); if (!c) return; for (const q of 'ane') if (c[q]) c[q].width = c[q].height = 0; chunks.delete(key); }, empty = () => { for (const key of [...chunks.keys()]) drop(key); dropFronts(); };
    // The obstacles of the Slipstream in the normal maps (rules/snares.js): what comes out of the ground, and over it the ground alone, of the places where they are; then what stands on it.
    function snares(g, moving) {
      const all = g.world.snares?.length ? rules.snaresNear(g, 330).filter(f => on(f.x0, f.y0, 340)) : []; if (!all.length) { dropFronts(); return; } const look = all[0].look, of = role => all.filter(f => f.role === role), cut = (f, draw) => { const edge = Y((f.out ?? f.y0) + f.side * f.clip), up = f.side > 0; for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(0, up ? -20 : edge, W, up ? edge + 20 : H + 20 - edge); c.clip(); } draw(); for (const c of [A, Nn, E]) c.restore(); };
      const behind = [...of('tooth'), ...of('icicle')]; if (behind.length) { if (data.ROWS[look]) teeth.ready(data.ROWS[look]); if (data.ICICLE.skins[look]) ice.ready(look); for (const f of behind) if (f.role === 'tooth') cut(f, () => teeth.draw(f, time)); else cut({ ...f, side: -1 }, () => ice.draw(f, time, moving));
        const need = new Set(), s = CHUNK * rules.TILE; for (const f of behind) { const y = f.out, wide = f.role === 'tooth' && f.skin ? 90 : 50; for (const u of [-wide, 0, wide]) for (const v of [-40, 0, 40]) need.add(Math.floor((y + v) / s) * 1000 + Math.floor((f.x0 + u) / s)); }
        let made = 0; for (const key of need) { const cx = key % 1000, cy = Math.floor(key / 1000); if (cx < 0 || cy < 0) continue; let c = fronts.get(key); const sx = cx * s - X0, sy = cy * s - Y0, show = sx < W && sy < H && sx + s > 0 && sy + s > 0; if ((!c || c.v !== g.world.version) && (show || !made)) { const n = g.route[Math.floor(cx * CHUNK / rules.REGION_W)] ?? g.route[g.here]; if (c) forget(c); c = paint({ ...tileSource(g.world), back: () => 0 }, cx * CHUNK, cy * CHUNK, CHUNK, CHUNK, PLACES[n].tone, data.STYLES[n].wall, data.STYLES[n].paint); c.v = g.world.version; fronts.set(key, c); made++; } if (!show) continue; const x = snap(cx * s - X0), y = snap(cy * s - Y0); stamp(c, x, y, snap((cx + 1) * s - X0) - x, snap((cy + 1) * s - Y0) - y); }
        if (fronts.size > need.size + 16) for (const [key, c] of fronts) if (!need.has(key)) { forget(c); fronts.delete(key); }
        if (data.ICICLE.skins[look]) ice.bits(time, moving); } else dropFronts();
      const S2 = of('stalk'); if (S2.length) { stalks.ready(look); for (const f of S2) stalks.draw(f, time); } if (data.STALK.habits[look]?.includes('spit')) queen.drops(g, S2.filter(f => f.load > 0).map(f => { const [x, y] = rules.limbs(f).at(-1); return [x, y, f.load]; }));
      const light = of('column'); if (light.length) lane.columns(g, light, time, moving);
    }
    const forget = c => { for (const q of 'ane') if (c[q]) c[q].width = c[q].height = 0; }, dropFronts = () => { for (const c of fronts.values()) forget(c); fronts.clear(); };
    function tiles(g) { for (const i of g.world.changed.splice(0)) { const x = i % rules.MAP_W, y = Math.floor(i / rules.MAP_W); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) drop(Math.floor((y + b) / CHUNK) * 1000 + Math.floor((x + a) / CHUNK)); } const s = CHUNK * rules.TILE; let spare = 1, shown = 0; for (let cy = Math.floor(Y0 / s) - 1; cy <= (Y0 + H) / s + 1; cy++) for (let cx = Math.floor(X0 / s) - 1; cx <= (X0 + W) / s + 1; cx++) { if (cx < 0 || cy < 0) continue; const show = cx * s < X0 + W && cy * s < Y0 + H && (cx + 1) * s > X0 && (cy + 1) * s > Y0; if (!show && !(spare > 0 && !chunks.has(cy * 1000 + cx))) continue; if (show) shown++; else spare--; const c = chunk(g, cx, cy); if (show) { const x = snap(cx * s - X0), y = snap(cy * s - Y0); stamp(c, x, y, snap((cx + 1) * s - X0) - x, snap((cy + 1) * s - Y0) - y); } } for (const key of chunks.keys()) { if (chunks.size <= shown * 1.5 + 24) break; drop(key); } }

    // Drawing helpers, in screen units.
    const snap = v => Math.round(v * R) / R;
    function stamp(s, x, y, w = s.w, h = s.h) { x = snap(x); y = snap(y); if (s.a) A.drawImage(s.a, x, y, w, h); if (s.n) Nn.drawImage(s.n, x, y, w, h); if (s.e) E.drawImage(s.e, x, y, w, h); }
    const sprite = (s, frame, x, y, dir, hit, z = 1) => { const list = dir < 0 ? s.left : s.right, i = (Math.floor(frame) % list.length + list.length) % list.length; stamp(list[i], x - s.w / 2 * z, y - s.h / 2 * z, list[i].w * z, list[i].h * z); if (hit && s.hit) { E.globalAlpha = hit; E.drawImage((dir < 0 ? s.hitLeft : s.hit)[i].e, snap(x - s.w / 2 * z), snap(y - s.h / 2 * z), s.w * z, s.h * z); E.globalAlpha = 1; } };
    // A loose piece, turned and mirrored, in the three pictures. Without `n` it is only light.
    function turned(s, x, y, w, h, a = 0, flip = false, over = false) { for (const [k, i] of [[A, s.a], [Nn, s.n], [E, s.e]]) { if (!i) continue; if (!s.n && k === A) continue; k.save(); k.translate(x, y); if (a) k.rotate(a); k.scale(flip ? -1 : 1, over ? -1 : 1); k.drawImage(i, -w / 2, -h / 2, w, h); k.restore(); } }
    // The modules of the side-scrolling stage: ceiling and floor, side by side. Only the place where the ship is stays in memory.
    function modules(g, P) { const w = g.world.lane, wide = data.MODULE.step, high = 420 * data.MODULE.size, x0 = rules.LANE_X * rules.TILE, lip = 68; for (let i = Math.max(0, Math.floor((X0 - x0) / wide)); i <= Math.min(w.wide - 1, Math.floor((X0 + W - x0) / wide)); i++) { const x = snap(x0 + i * wide - X0), next = snap(x0 + (i + 1) * wide - X0); const { top, bottom } = w.cols[i], y = w.top + data.LANE.half * 2 * rules.TILE - Y0; if (top < 0) continue; stamp(P['top' + top], x, w.top - Y0, next - x, high); if (bottom >= 0) stamp(P['bottom' + bottom], x, y - high, next - x, high); else for (const [k, n] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) k.drawImage(P.bottom0[n], 0, 420 - lip, 400, lip, x, snap(y - lip * data.MODULE.size), next - x, lip * data.MODULE.size); } }
    let narrow = ''; let inner = false, opened = 9;
    const info0 = f => data.FOES[f.kind].boss || data.FOES[f.kind].lone ? 300 : 90;
    const X = x => x - X0, Y = y => y - Y0, on = (x, y, m = 40) => x > X0 - m && y > Y0 - m && x < X0 + W + m && y < Y0 + H + m;
    const lamp = (x, y, r, c, k = 1, z) => { if (on(x, y, r)) lights.push({ x: X(x) * R, y: Y(y) * R, r: r * R, c: times(c, k), z }); };
    const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(snap(x), snap(y), Math.max(0, r), 0, 6.2832); c.fill(); }, ring = (x, y, r, col, w = 1, from = 0, to = 1, squash = 1, alpha = 1) => { if (!(r > 0)) return; E.globalAlpha = alpha; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); E.ellipse(x, y, r, r * squash, 0, from * 6.2832 - 1.57, to * 6.2832 - 1.57); E.stroke(); E.globalAlpha = 1; };
    const line = (c, x0, y0, x1, y1, col, w = 1) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }, box = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(snap(x), snap(y), snap(w), snap(h)); }, block = (x, y, w, h, col) => { box(A, x, y, w, h, col); box(E, x, y, w, h, col); };

    // `lean`: the machine cannot keep up, so there are half as many sparks and less smoke.
    const puff = o => { if (parts.length < (view.lean ? 220 : 620) + (o.look === 'fire' || o.look === 'flash' ? 160 : 0) && !(view.lean && (o.look === 'spark' || o.look === 'smoke' || o.look === 'chip') && Math.random() < .5)) parts.push({ vx: 0, vy: 0, t: 0, life: .4, r: 3, ...o }); }, flashLamp = (x, y, r, c, life) => { if (lamps.length < 24) lamps.push({ x, y, r, c, life, t: 0 }); };
    function explode(x, y, r, look, late = 0) {
      const n = Math.min(7, 1 + Math.round(r / 6)), warm = look === 'veil' ? [1.5, .6, 1.9] : [2.2, 1.15, .45]; flashLamp(x, y, 40 + r * 5, warm, .3 + r * .008); puff({ look: 'flash', c: look === 'veil' ? 'violet' : 'orange', x, y, r: r * 1.5 + 9, life: .16 + r * .003, vx: 0, a: Math.random() * 6, delay: late });
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, q = i ? Math.random() * r * .8 : 0; puff({ look, x: x + Math.cos(a) * q, y: y + Math.sin(a) * q, vx: Math.cos(a) * 14, vy: Math.sin(a) * 14 - 5, r: (i ? .5 + Math.random() * .4 : 1.15) * r * .8 + 3, life: .4 + Math.random() * .35 + r * .006, delay: late + (i ? Math.random() * .12 : 0), v: i % 2 }); }
      for (let i = 0; i < 4 + r * .5; i++) { const a = Math.random() * 6.3, v = 50 + Math.random() * 190; puff({ look: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .2 + Math.random() * .45, delay: late, c: look === 'veil' ? '#ff9cf0' : i % 3 ? '#ffb347' : '#fff3c8' }); } if (r > 9) for (let i = 0; i < r / 3; i++) { const a = Math.random() * 6.3, v = 20 + Math.random() * 70; puff({ look: 'chip', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: .5 + Math.random() * 1.5, life: .6 + Math.random() * .7, c: look === 'veil' ? '#51299a' : ['#3b5262', '#6f8b9b', '#292634'][i % 3] }); }
    }
    function event(g, e) {
      fusions.react(e); evolved.react(e); gains.react(e, g); if (e.type === 'fusion' && e.rank === 1) { wave = { x: e.x, y: e.y, t: 0, k: 1.6, gold: true }; }
      if (e.type === 'drip') for (let i = 0; i < (e.hit ? 12 : 7); i++) puff({ look: 'spark', x: e.x, y: e.y - 2, vx: (Math.random() - .5) * 170, vy: -40 - Math.random() * 130, life: .3 + Math.random() * .2, c: i % 3 ? '#a8ff4a' : '#f4ffd0' }); if (e.type === 'snap' || e.type === 'hangar') cam.shake = Math.max(cam.shake, e.type === 'snap' ? 11 : 4); if (e.type === 'snap') { wave = { x: e.x, y: e.y, t: 0, k: 1 }; } if (e.type === 'retch') cam.shake = Math.max(cam.shake, 12); if (e.type === 'spat') { cam.shake = Math.max(cam.shake, 9); wave = { x: e.x, y: e.y, t: 0, k: 1.3 }; for (let i = 0; i < 26; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 420, vy: (Math.random() - .5) * 300, life: .5, c: e.kind === 'hangar' ? '#ffb347' : '#a8ff4a' }); }
      if (e.type === 'boom' && g.lane) mist.shock(e.x, e.y, e.r); if (e.type === 'opened') { puff({ look: 'flash', c: 'orange', x: e.x, y: e.y, r: 17, life: .16, a: 0 }); flashLamp(e.x, e.y, 90, [2, .8, .35], .2); }
      if (e.type === 'boom' && data.FOES[e.kind]?.mid && e.foe) { mids.fell(e.foe); for (let i = 1; i < 7; i++) explode(e.x + (Math.random() - .5) * 110, e.y + (Math.random() - .5) * 46, 9 + Math.random() * 12, 'fire', i * .11); }
      if (e.type === 'boom') { const look = data.FOES[e.kind]?.veil ? 'veil' : 'fire', big = data.FOES[e.kind]?.boss || e.kind === 'player' || e.kind === 'devourer'; if (e.kind === 'generator') for (let i = 0; i < 5; i++) explode(e.x + (Math.random() - .5) * 60, e.y + (Math.random() - .5) * 44, 12, 'fire', i * .07); explode(e.x, e.y, e.r, look); if (e.kind === 'wreck') for (let i = 1; i < 4; i++) explode(e.x + (Math.random() - .5) * e.r * 3.4, e.y + (Math.random() - .5) * e.r * 2.4, e.r * (.45 + Math.random() * .4), 'fire', i * .11); if (e.r > (e.kind === 'wreck' ? 30 : 18)) cam.shake = Math.max(cam.shake, big ? 11 : 4); if (big) { for (let i = 0; i < 22; i++) explode(e.x + (Math.random() - .5) * 190, e.y + (Math.random() - .5) * 74, 12 + Math.random() * 16, i % 3 ? look : 'fire', i * .075); wave = { x: e.x, y: e.y, t: 0, k: 1.6 }; } else if (e.r > (e.kind === 'wreck' ? 40 : 14) && !wave) wave = { x: e.x, y: e.y, t: 0, k: .5 }; }
      if (e.type === 'blast' && e.small) { puff({ look: 'flash', c: 'orange', x: e.x, y: e.y, r: e.r * 1.1, life: .16, a: Math.random() * 6 }); puff({ look: 'fire', x: e.x, y: e.y, r: e.r * .55, life: .26 }); } else if (e.type === 'blast') { flashLamp(e.x, e.y, e.r * 4, [2, 1, .4], .22); puff({ look: 'fire', x: e.x, y: e.y, r: e.r * .8, life: .38 }); for (let i = 0; i < 6; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 240, vy: (Math.random() - .5) * 240, life: .3, c: '#ffb347' }); }
      if (e.type === 'veiled') for (let i = 0; i < 4; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 130, vy: (Math.random() - .5) * 130, life: .2, c: i % 2 ? '#ff9cf0' : '#bd94f5' }); if (e.type === 'spark' || e.type === 'block') for (let i = 0; i < 3; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 170, vy: (Math.random() - .5) * 170, life: .14, c: '#ffe9a0' }); if (e.type === 'number' && numbers.length < 60) numbers.push({ ...e, t: 0, x: e.x + (Math.random() - .5) * 10 });
      if (e.type === 'fell' || e.type === 'ember') { const up = e.side ? -e.side : -1; if (e.type === 'fell') { cam.shake = Math.max(cam.shake, 6); for (let i = 0; i < 26; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 130, y: e.y + (Math.random() - .5) * 50, vx: (Math.random() - .5) * 190, vy: (Math.random() - .5) * 190, life: .9, r: 1 + Math.random() * 2.4, c: ['#5d6472', '#8d95a0', '#3a3f4c'][i % 3] }); } for (let i = 0; i < 9; i++) puff({ look: e.type === 'fell' ? 'smoke' : 'fire', x: e.x + (Math.random() - .5) * 120, y: e.y, vy: up * (20 + Math.random() * 50), r: 9 + Math.random() * 12, life: .7 }); }
      if (e.type === 'perish') { for (let i = 0; i < 14; i++) { const [x, y, w, h] = e.at[i % e.at.length]; explode(x + (Math.random() - .5) * w, y + (Math.random() - .5) * h * 1.8, 30 + Math.random() * 24, 'fire', i * .055); } flash = .28; cam.shake = 16; wave = { x: e.x, y: e.y, t: 0, k: 2.6 }; flashLamp(e.x, e.y, 520, [2.6, 1.6, .7], 1); }
      if (e.type === 'unseal') cam.shake = Math.max(cam.shake, 3);
      if (e.type === 'impact') { mantis.hit(e); cam.shake = 22; flash = .3; wave = { x: e.x, y: e.y, t: 0, k: 2.4 }; flashLamp(e.x, e.y, 460, [.8, 2.6, 1.7], .8); for (let i = 0; i < 9; i++) explode(e.x + (Math.random() - .5) * 130, e.y + (Math.random() - .5) * 130, 14 + Math.random() * 14, 'fire', i * .04); for (let i = 0; i < 60; i++) puff({ look: 'chip', x: e.x0 + Math.random() * (e.x1 - e.x0), y: e.y0 + 6, vx: (Math.random() - .5) * 60, vy: 40 + Math.random() * 160, g: 300, life: 1 + Math.random() * .8, r: 1.2 + Math.random() * 2.6, c: i % 2 ? '#5d6472' : '#8d95a0' }); }
      if (e.type === 'throb' || e.type === 'scrapfall') cam.shake = Math.max(cam.shake, flesh.event(e)); if (e.type === 'train') cam.shake = Math.max(cam.shake, sky.event(e)); if (e.type === 'glint' || e.type === 'dazzle') cam.shake = Math.max(cam.shake, sands.event(e)); if (e.type === 'squirm') cam.shake = Math.max(cam.shake, 3.2); // The Trench writhes with each blow to its organ
      if (e.type === 'slam') { cam.shake = Math.max(cam.shake, 9); for (let i = 0; i < 26; i++) puff({ look: i % 3 ? 'spark' : 'smoke', x: e.x + (Math.random() - .5) * 220, y: e.y + 8, vx: (Math.random() - .5) * 120, vy: 40 + Math.random() * 120, r: 5 + Math.random() * 5, life: .5 + Math.random() * .3, c: '#ffcf4a' }); }
      if (e.type === 'crash' && e.soft) { cam.shake = Math.max(cam.shake, 2); for (let i = 0; i < 7; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 170, vy: (Math.random() - .5) * 170, life: .3, c: '#ffcf8a' }); } else if (e.type === 'crash') { cam.shake = Math.max(cam.shake, 6); for (let i = 0; i < 18; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 260, life: .5, c: '#ffb347' }); }
      if (e.type === 'inferno') { flash = .6; cam.shake = 16; wave = { x: e.x, y: e.y, t: 0, k: 3 }; } if (e.type === 'activate') { cam.shake = 7; flashLamp(e.x, e.y, 420, [2, 1.4, .8], .9); } if (e.type === 'transform') { flash = .5; cam.shake = 13; wave = { x: e.x, y: e.y, t: 0, k: 2.6 }; for (let i = 0; i < 9; i++) explode(e.x + (Math.random() - .5) * 180, e.y + (Math.random() - .5) * 80, 16, e.kind === 'titan' ? 'veil' : 'fire', i * .05); } if (e.type === 'inked') for (let i = 0; i < 26; i++) puff({ look: 'veil', x: e.x + (Math.random() - .5) * 170, y: e.y + (Math.random() - .5) * 90, vx: (Math.random() - .5) * 90, vy: (Math.random() - .5) * 60, r: 14 + Math.random() * 15, life: 1.1, delay: Math.random() * .3 });
      if (e.type === 'uncover') { cam.shake = Math.max(cam.shake, 5); for (let i = 0; i < 26; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .3) * 70, y: e.y + (Math.random() - .5) * 110, r: 8 + Math.random() * 12, vx: -20 - Math.random() * 40, life: .7 + Math.random() * .7 }); }
      if (e.type.startsWith('claw') || e.type === 'bale' || e.type === 'blockfall' || e.type === 'sprout' || e.type === 'rigfall' || e.type === 'clamp') cam.shake = Math.max(cam.shake, strip.event(e)); if (e.type === 'severed') stalks.severed(e); if (e.type.startsWith('tooth')) { teeth.event(e); if (e.type === 'toothsnap') cam.shake = Math.max(cam.shake, 4); } if (e.type === 'icecrack' || e.type === 'loose' || e.type === 'shatter') ice.event(e);
      if (SEA.has(e.type)) cam.shake = Math.max(cam.shake, sea.event(e)); if (e.type === 'seabreath') { flash = e.own ? .12 : .35; wave = { x: e.x, y: e.y, t: 0, k: e.own ? .8 : 2.6 }; } if (e.type === 'roar') wave = { x: e.x, y: e.y, t: 0, k: 1.6 };
      if (e.type === 'post') { flashLamp(e.x, e.y - 14, 260, [.5, 1.5, 2], 1.1); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y - 14, r: 60, life: .45, a: 0 }); for (let i = 0; i < 26; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 26, y: e.y + 14 - Math.random() * 30, vx: (Math.random() - .5) * 30, vy: -60 - Math.random() * 150, life: .7 + Math.random() * .6, c: '#8be6ff' }); }
      if (e.type === 'sounded') { flashLamp(e.x, e.y, 210, [.5, 1.9, 1.6], .9); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: 46, life: .4, a: 0 }); }
      if (e.type === 'fissure') for (let i = 0; i < 16; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 26, y: e.y + (Math.random() - .5) * 90, vx: (Math.random() - .5) * 70, vy: Math.random() * 60 - 10, life: .8, r: .8 + Math.random() * 1.5, c: MATERIALS[rules.home(g).stuff].map });
      if (e.type === 'crumble') { puff({ look: 'fire', x: e.x, y: e.y, r: 8, life: .4 }); for (let i = 0; i < 9; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 12, y: e.y + (Math.random() - .5) * 12, vx: (Math.random() - .5) * 110, vy: (Math.random() - .5) * 110, life: .7, r: 1 + Math.random() * 1.6, c: e.panel ? '#406bd6' : MATERIALS[rules.home(g).stuff].map }); }
      if (e.type === 'atom') { wave = { x: e.x, y: e.y, t: 0, k: 1.5, gold: true }; cam.shake = 11; flashLamp(e.x, e.y, e.r * 4, [1.8, 2.4, 1.2], .8); puff({ look: 'flash', c: 'green', x: e.x, y: e.y, r: e.r * 1.1, life: .34 }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, d = e.r * (.3 + Math.random() * .55); puff({ look: 'fire', x: e.x + Math.cos(a) * d, y: e.y + Math.sin(a) * d * .8, vx: Math.cos(a) * 60, vy: Math.sin(a) * 50, r: 22 + Math.random() * 20, life: .4 + Math.random() * .4 }); } }
      // Two gates that meet: white-hot sparks along the joint, that fall and cool.
      if (e.type === 'clank') { cam.shake = Math.max(cam.shake, 9); flashLamp(e.x, e.y, 260, [2.6, 1.5, .6], .28); puff({ look: 'flash', c: 'gold', x: e.x, y: e.y, r: 62, life: .14, a: Math.random() * 6 }); for (let i = 0; i < 64; i++) { const s = i % 2 ? 1 : -1, v = 110 + Math.random() * 420, a = (Math.random() - .5) * 1.1; puff({ look: 'spark', x: e.x + s * Math.random() * 48, y: e.y + (Math.random() - .5) * 4, vx: s * Math.cos(a) * v, vy: Math.sin(a) * v - 25, g: 420, life: .35 + Math.random() * .75, c: ['#fffbe0', '#ffcf4a', '#ff9a2e', '#ff6a2e'][i % 4] }); } }
      if (e.type === 'hull') { hurtGlow = 1; cam.shake = Math.max(cam.shake, 5); } if (e.type === 'shield') { broken = .45; cam.shake = Math.max(cam.shake, 2); flashLamp(e.x, e.y, 130, [.3, 1.2, 1.8], .3); for (let i = 0; i < 16; i++) puff({ look: 'spark', x: e.x + Math.cos(i * .39) * 30, y: e.y + Math.sin(i * .39) * 20, vx: Math.cos(i * .39) * 120, vy: Math.sin(i * .39) * 90, life: .4, c: '#8be6ff' }); } if (e.type === 'nova') { wave = { x: e.x, y: e.y, t: 0, k: e.ship === 'vanguard' ? 2.2 : .9, gold: e.ship === 'vanguard' }; cam.shake = e.ship === 'vanguard' ? 8 : 4; flashLamp(e.x, e.y, 420, [2.6, 2, 1], .7); } if (e.type === 'gate') cam.shake = 6; if (e.type === 'cross') { flash = .55; wave = { x: e.x, y: e.y, t: 0, k: 2 }; cam.set = false; } if (e.type === 'jump') { flashLamp(e.x, e.y, 260, [.6, 1.6, 1.8], .3); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: 120, life: .3, a: 0 }); } if (e.type === 'beast' || e.type === 'wake') cam.shake = 10; if (e.type === 'beastopen') { wave = { x: e.x, y: e.y, t: 0, k: 1.8 }; cam.shake = 7; flashLamp(e.x, e.y, 420, [1, 2.4, .7], .6); for (let i = 0; i < 30; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 240, y: e.y + (Math.random() - .5) * 80, vx: (Math.random() - .5) * 320, vy: (Math.random() - .5) * 320, life: .7, c: '#b8ff7a' }); } if (e.type === 'slain') { wave = { x: e.x, y: e.y, t: 0, k: 3 }; flash = .5; cam.shake = 14; for (let i = 0; i < 26; i++) explode(e.x + (Math.random() - .5) * 340, e.y + (Math.random() - .5) * 150, 14 + Math.random() * 20, i % 2 ? 'veil' : 'fire', i * .09); } if (e.type === 'burst') { const c = { rock: [2, 1, .4], acid: [.8, 1.6, .2], bolt: [.6, 1.1, 2] }[e.look] || [2, 1.1, .3]; flashLamp(e.x, e.y, e.r * 5, c, .3); cam.shake = Math.max(cam.shake, 1.6); if (e.look === 'rock') explode(e.x, e.y, e.r * .6, 'fire'); else for (let i = 0; i < 12; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * e.r, y: e.y + (Math.random() - .5) * e.r, vx: (Math.random() - .5) * 240, vy: (Math.random() - .5) * 240, life: .4, c: e.look === 'acid' ? '#c6ff3c' : '#9fe0ff' }); } if (e.type === 'collapse') { wave = { x: e.x, y: e.y, t: 0, k: 2 }; cam.shake = 9; for (let i = 0; i < 12; i++) explode(e.x + (Math.random() - .5) * 200, e.y + (Math.random() - .5) * 200, 16, 'veil', i * .03); } if (e.type === 'reap') { const n = 5; for (let i = 0; i < n; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (e.to.x - e.x) * 1.9 + (Math.random() - .5) * 60, vy: (e.to.y - e.y) * 1.9 + (Math.random() - .5) * 60, life: .5, c: '#d58aff' }); } if (e.type === 'cores') { flashLamp(e.x, e.y, 90, [.5, 1.9, 1.7], .35); for (let i = 0; i < 8; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: Math.cos(i * .785) * 110, vy: Math.sin(i * .785) * 110, life: .4, c: '#7dfff0' }); } if (e.type === 'found' || e.type === 'revive') { wave = { x: e.x, y: e.y, t: 0, k: 2, gold: true }; flashLamp(e.x, e.y, 420, [2.6, 2.1, 1.1], .9); cam.shake = 6; } if (e.type === 'ink') { for (let i = 0; i < 26; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .5) * 50, y: e.y + (Math.random() - .5) * 40, vx: Math.cos(i * 1.7) * 110, vy: Math.sin(i * 1.7) * 80, r: 9 + Math.random() * 9, life: 1.3 }); } if (e.type === 'rail') { cam.shake = 9; } if (e.type === 'rift') { flashLamp(e.x, e.y, 240, [1.6, .5, 2.1], .5); explode(e.x, e.y, 12, 'veil'); } if (e.type === 'capsule') flashLamp(e.x, e.y, 130, [.5, 1.6, 1], .5); if (e.type === 'phase') { cam.shake = 7; for (let i = 0; i < 6; i++) explode(e.x + (Math.random() - .5) * 150, e.y + (Math.random() - .5) * 50, 12, data.FOES[e.kind].veil ? 'veil' : 'fire', i * .08); } if (e.type === 'sweep') for (const [r, d] of [[g.view.w, 0], [g.view.w * .8, .08]]) puff({ look: 'ring', x: e.x, y: e.y, r, life: .5, delay: d }); if (e.type === 'beacon') { flashLamp(e.x, e.y, 200, [.4, 1.4, 1.8], .8); wave ||= { x: e.x, y: e.y, t: 0, k: .7 }; }
    }
    function number(n) { const u = n.t * 2, y = Y(n.y) - (1 - (1 - u) ** 2) * 13, x = X(n.x), z = (n.crit || n.hurt ? 13 : 9.5) * U * .8 * (1 + Math.max(0, .25 - u) * 2); figure(String(n.value), x, y, z, (n.crit || n.hurt ? 13 : 9.5) * U * .8 * R * 1.2, n.hurt ? '#ff5a4a' : n.crit ? '#f0b93a' : '#cfd9e2'); }
    

    // The Devourer. Behind it, what it breathes; over it, the cracks of its hide, which fill with light until it opens.
    function showBeast(f, x, y, s, moving) {
      const open = f.open > 0; energy.burst('green', x, y, (open ? 270 : 200) + Math.sin(time * 5) * 12, time * .4, open ? .75 : .32); lamp(f.x, f.y, open ? 520 : 380, open ? [1.2, 2.6, .8] : [.5, 1.3, .35]); lamp(f.x + f.dir * 190, f.y, 170, [.8, 1.8, .4]);
      if (moving && Math.random() < .8) puff({ look: 'smoke', x: f.x - f.dir * (140 + Math.random() * 80), y: f.y + (Math.random() - .5) * 140, vx: -f.dir * 30, r: 7 + Math.random() * 9, life: .9 }); if (moving && Math.random() < .6) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 380, y: f.y + (Math.random() - .5) * 120, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 60, life: .7, c: '#8dff5a' });
      if (f.mark > 0) for (const q of [-46, 46]) line(E, x, y + q * .5, x + Math.cos(f.a) * 520 - Math.sin(f.a) * q, y + Math.sin(f.a) * 520 + Math.cos(f.a) * q, Math.floor(time * 14) % 2 ? '#c8ff7a' : '#3a6a1c', 2.5);
      if (f.inhale > 0) for (let i = 0; i < 26; i++) { const u = 1 - (time * 1.1 + i / 26) % 1, a = (i * 2.4) % 1.5 - .75, r = 60 + u * 420, px = x + f.dir * (180 + Math.cos(a) * r), py = y + Math.sin(a) * r; line(E, px, py, px - f.dir * Math.cos(a) * 26, py - Math.sin(a) * 26, i % 2 ? '#8dff5a' : '#e8ffd0', 2); }
    }
    const CRACKS = Array.from({ length: 14 }, (_, i) => { const r = n => hash(i * 7 + n, 31) % 1000 / 1000; let x = -160 + r(1) * 310, y = -44 + r(2) * 88; const a = r(3) * 6.28, out = [[x, y]]; for (let k = 0; k < 4; k++) { x += Math.cos(a + (r(4 + k) - .5) * 1.8) * 15; y += Math.sin(a + (r(4 + k) - .5) * 1.8) * 11; out.push([x, y]); } return out; });
    function coverBeast(f) {
      if (!on(f.x, f.y, 300)) return; const x = X(f.x), y = Y(f.y), n = f.open > 0 ? CRACKS.length : Math.floor((f.crack || 0) * CRACKS.length + .3), glow = f.open > 0 ? 1 : .55 + .3 * Math.sin(time * 8);
      for (const c of CRACKS.slice(0, n)) for (const [w, col] of [[5, '#2f8a1c'], [2.2, '#b8ff6a'], [.9, '#ffffff']]) { E.globalAlpha = glow; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); c.forEach(([a, b]) => E.lineTo(x + a * f.dir, y + b)); E.stroke(); } E.globalAlpha = 1; if (f.open > 0) energy.burst('green', x + f.dir * 6, y, 40 + Math.sin(time * 12) * 8, time * 3, .9);
    }

    const pic3 = { a: A, n: Nn, e: E }, salvo = createSalvo({ E, X, Y, on }), tools = { A, Nn, E, S, energy, ring, line, disc, box, block, lamp, sprite, puff, X, Y, on, turned, salvo, window: () => ({ X0, Y0, W, H, jolt: aside }) }, showPower = createPowerShow(tools), showMissions = createMissionShow(tools), fusions = createFusionShow(tools), showPortals = createPortalShow(tools), showDoors = createDoorShow(tools), showWard = createWardShow(tools), queen = createQueenShow(tools), stalks = createStalkShow(tools), avenue = createAvenue({ ...tools, scale: () => R }), strip = createStrip({ ...tools, scale: () => R }), flesh = createGullet({ ...tools, scale: () => R }), sky = createZenith({ ...tools, scale: () => R }), trace = createTrace(tools), sands = createGlass({ ...tools, scale: () => R }), casket = createReliquaryShow({ ...tools, trace, scale: () => R }), yardOf = T => T.flesh ? flesh : T.zenith ? sky : T.glass ? sands : strip, fauna = createFauna(tools), mist = createMist(tools), sounder = createSounderShow(tools), leviathan = createLeviathanShow(tools), umbra = createUmbraShow({ ...tools, snap }), sea = createSeaShow({ ...tools, leviathan }), tales = createTaleShow({ ...tools, rigs: { piece: (...a) => rigs.piece(...a) }, window: () => ({ W, H }) }), ice = createIceShow(tools), teeth = createToothShow(tools), rigs = createRigShow(tools), mids = createMidShow({ ...tools, INK }), mantis = createMantisShow(tools), wreck = createWreckShow({ ...tools, leviathan: { remains: (...a) => leviathan.remains(...a) }, casket, rigs: { piece: (...a) => rigs.piece(...a) } }), belly = createBellyShow(tools), hangar = createHangarShow(tools), arms = createWeaponShow(tools), arsenal = createArsenalShow(tools), evolved = createEvolutionShow(tools, arsenal.tools), showFleet = createFleetShow(tools, arsenal.tools), showPart = createBossShow(tools), lane = createLaneShow({ ...tools, trace }), acts = createActsShow(tools), gains = createGainShow(tools);
    const inSight = o => { const x = X(o.x), y = Y(o.y); return x >= 8 && y >= 8 && x <= W - 8 && y <= H - 8; };
    function pointer(t, c, gem, turn) {
      if (turn == null && inSight(t)) return; const x = X(t.x), y = Y(t.y), m = 34, a = turn ?? Math.atan2(y - H / 2, x - W / 2), q = Math.min((W / 2 - m) / Math.abs(Math.cos(a) || .001), (H / 2 - m - 14) / Math.abs(Math.sin(a) || .001)) - 3 * U * (.5 + .5 * Math.sin(time * 4)), ax = W / 2 + Math.cos(a) * q, ay = H / 2 + 6 + Math.sin(a) * q;
      const shape = (px, py, list, grow) => { for (const [z, col] of [[grow + 2 * U, INK], [grow, c]]) for (const b of [A, E]) { b.fillStyle = b === E && col === INK ? '#000' : col; b.beginPath(); for (const [r, w] of list) b.lineTo(px + Math.cos(a + w) * r * z, py + Math.sin(a + w) * r * z); b.fill(); } };
      energy.burst(gem ? 'gold' : 'cyan', ax, ay, 21 * U, time * .3, .5); shape(ax, ay, [[1, 0], [.8, 2.4], [.25, 3.14], [.8, -2.4]], 10 * U); if (gem) shape(ax - Math.cos(a) * 17 * U, ay - Math.sin(a) * 17 * U, [[.7, 0], [.7, 1.57], [.7, 3.14], [.7, -1.57]], 7 * U);
    }
    // In the story there is always a place to go: the arrow follows the way there, round the walls, and once it is in sight it hangs over it. Two places, two arrows.
    const turns = [];
    function storyWay(g, dt) {
      if (!g.goal || rules.boss(g) || g.beast) { turns.length = 0; return; } const all = g.aim?.other ? [g.aim, g.aim.other] : [rules.target(g)], p = g.player;
      all.forEach((o, i) => {
        if (!o) return; const c = all[1] ? '#ffe08a' : '#5fdcff', r = rules.route(g, o, i); if (inSight(o) && r.far < 560) { turns[i] = null; if (!['arena', 'gate', 'boss'].includes(o.kind)) hanging(X(o.x), Math.max(70 * U, Y(o.y) - 62 * U), c); return; }
        const a = Math.atan2(r.y - p.y, r.x - p.x), was = turns[i] ?? a; turns[i] = was + Math.atan2(Math.sin(a - was), Math.cos(a - was)) * Math.min(1, dt * 5); pointer(o, c, false, turns[i]);
      });
    }
    function hanging(x, y, c) { const top = y - 5 * U * Math.sin(time * 4); energy.burst(c === '#5fdcff' ? 'cyan' : 'gold', x, top, 18 * U, time * .3, .45); for (const [z, col] of [[12, INK], [10, c]]) for (const b of [A, E]) { b.fillStyle = b === E && col === INK ? '#000' : col; b.beginPath(); for (const [u, w] of [[0, 1], [-0.8, -0.6], [0, -0.25], [.8, -0.6]]) b.lineTo(x + u * z * U, top + w * z * U); b.fill(); } }
    // A rift is painted before the ground. Where there is a wall behind it would be lost, so there it is painted again, on that wall alone.
    function overBack(g) {
      if (!g.fx.some(q => q.k === 'tear')) return; for (const c of [A, E]) { c.save(); c.beginPath(); for (let y = Math.max(0, Math.floor(Y0 / rules.TILE)); y <= Math.min(rules.MAP_H - 1, (Y0 + H) / rules.TILE); y++) { let from = -1; const last = Math.min(rules.MAP_W - 1, Math.floor((X0 + W) / rules.TILE)); for (let x = Math.max(0, Math.floor(X0 / rules.TILE)); x <= last + 1; x++) { const i = y * rules.MAP_W + x, wall = x <= last && g.world.back[i] && !g.world.tiles[i]; if (wall && from < 0) from = x; else if (!wall && from >= 0) { c.rect(X(from * rules.TILE), Y(y * rules.TILE), (x - from) * rules.TILE, rules.TILE); from = -1; } } } c.clip(); }
      arsenal.rifts(g); A.restore(); E.restore();
    }
    // The browser may start a canvas again by itself (the memory of the card runs short, its driver restarts) and then it forgets its scale: that layer was drawn smaller than the others, with the ship out of its shield and the chests away from their light. So the three are told their scale in every frame.
    let shown = null; // how the last whole picture was shown
    const square = () => { for (const q of 'ANE') { const c = ctx[q]; c.setTransform(R, 0, 0, R, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = quality === BEST ? 'medium' : 'low'; } };
    for (const q of 'ANE') pic[q].addEventListener('contextrestored', empty); // the pieces of the map may have been lost with it
    const view = {
      S, seen, ship: 'vanguard', glass: null, // where something of the glass is, in pixels of the window (main.js)
      get zoom() { return zoom; }, setZoom(n) { zoom = Math.max(0, Math.min(ZOOMS.length - 1, n)); view.resize(innerWidth, innerHeight); cam.set = false; return zoom; },
      // The screen shape decides the picture: always about the same area, so a phone held upright also works.
      resize(w, h) { const k = narrow === 'belly' ? Math.max(INSIDE[0] / w, INSIDE[1] / h) : narrow ? data.LANE.half * 2 * rules.TILE / h : Math.min(Math.sqrt(ZOOMS[zoom] ** 2 * .5625 / (w * h)), (rules.WORLD_H - 8) / h), wide = narrow ? w * k : ZOOMS[zoom]; // the side-scrolling stage fills the screen from its ceiling to its floor
        R = Math.min(QUALITY[quality].wide, Math.max(1280, Math.round(w * (devicePixelRatio || 1)))) / wide; // at its best, a pixel of the picture is a pixel of the screen
        U = wide / 640; W = Math.round(w * k); H = Math.round(h * k); for (const q of 'ANE') { pic[q].width = Math.round(W * R); pic[q].height = Math.round(H * R); } square(); const ratio = Math.min(QUALITY[quality].dense, devicePixelRatio || 1); canvas.width = gl ? Math.round(w * ratio) : pic.A.width; canvas.height = gl ? Math.round(h * ratio) : pic.A.height; canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; },
      // For slow machines: first fewer lights, and then a smaller picture. main.js calls it when the game runs under 40 images per second, and goes back up when there is room.
      lean: false, get quality() { return quality; }, get best() { return BEST; }, get picture() { return [pic.A.width, pic.A.height, canvas.width, canvas.height]; }, get spent() { return gl?.spent; }, set watch(v) { if (gl) gl.watch = v; }, get card() { return gl ? gl.card : 'no WebGL'; }, get pieces() { return chunks.size; }, turn(by) { const to = Math.max(0, Math.min(BEST, quality + by)); if (to === quality) return false; quality = to; view.resize(innerWidth, innerHeight); return true; },
      // What has been seen of a region, as text, and back.
      chart(leg) { let out = ''; for (let y = 0; y < rules.MAP_H >> 2; y++) for (let x = leg * rules.REGION_W >> 2; x < (leg + 1) * rules.REGION_W >> 2; x++) out += seen[y * WIDE$2 + x] ? 1 : 0; return out; },
      recall(leg, text) { let n = 0; for (let y = 0; y < rules.MAP_H >> 2; y++) for (let x = leg * rules.REGION_W >> 2; x < (leg + 1) * rules.REGION_W >> 2; x++) seen[y * WIDE$2 + x] = +text[n++] || 0; },
      reset() { fusions.reset(); evolved.reset(); mantis.clear(); gains.clear(); parts.length = numbers.length = lamps.length = 0; cam.set = false; wave = null; hurtGlow = 0; seen.fill(0); empty(); },
      // Whatever cannot be drawn never stops the picture: what there is of it is shown, and the next one begins clean.
      draw(g, dt, moving = true) {
        try { view.paint(g, dt, moving); } catch (e) { for (const c of [A, Nn, E]) for (let i = 0; i < 12; i++) c.restore(); square(); if (gl && shown) gl.render(pic, pic.A.width, pic.A.height, { ...shown, x: X0 * 2, y: Y0 * 2, time, lights: lights.slice(0, QUALITY[quality].lights) }); throw e; }
      },
      paint(g, dt, moving) {
        const room_ = g.den?.kind === 'hangar' ? hangar : belly, I = g.den && g.den.s !== 'gulp' && room_.ready ? g.den : null, form = g.lane ? 'lane' : I ? 'belly' : ''; opened += dt; if (inner !== !!I) { inner = !!I; opened = 0; empty(); parts.length = numbers.length = lamps.length = 0; } if (narrow !== form) { narrow = form; view.resize(innerWidth, innerHeight); cam.set = false; }
        if (world !== g.world) { world = g.world; leg = -1; empty(); mids.clear(); for (const q of [avenue, strip, flesh, sky, sands, casket]) q?.rest(); if (!g.world.lane) S.stage(null); } if (leg !== g.here) { leg = g.here; step$1(); S.wake(data.STAGES[g.route[leg]]); if (g.world.lane) for (const id of Object.values(g.world.lane.theme.cast)) S[id]; for (const key of chunks.keys()) if (key % 1000 >= leg * rules.REGION_W / CHUNK) drop(key); tidy$1(); cam.set = false; } if (moving) { time += dt; for (const e of g.events) event(g, e); } lights = []; g.view.w = W / 2; g.view.h = H / 2; const p = g.player, k = cam.set ? 1 - Math.exp(-5 * dt) : 1, gx = p.x + p.dir * W * .1, L = g.lane; if (moving || !cam.set) { cam.x += (gx - cam.x) * k; cam.y += (p.y - cam.y) * (cam.set ? 1 - Math.exp(-8 * dt) : 1); cam.set = true; } if (I) { cam.x = I.x + INSIDE[0] / 2; cam.y = I.y + INSIDE[1] / 2; } if (L) { cam.x = L.x; cam.y = rules.MID * rules.TILE; } cam.shake = Math.max(L?.quake || 0, cam.shake - dt * 18);
        const jolt = () => cam.shake && moving ? (Math.random() - .5) * cam.shake * 1.3 : 0; aside = jolt(); X0 = snap((L || I ? cam.x - W / 2 : Math.max(leg * rules.REGION_W * rules.TILE, Math.min((leg + 1) * rules.REGION_W * rules.TILE - W, cam.x - W / 2))) + aside); Y0 = snap(Math.max(0, Math.min(rules.WORLD_H - H, cam.y - H / 2)) + jolt()); const kind = L ? data.STAGE[L.theme.place] : g.route[leg], place = PLACES[kind], st = rules.stats(g); if (gl && !gl.hasLayer(kind)) gl.layer(kind, S.behind[kind]);
        const next = g.woken && !g.slain ? 'devourer' : L ? L.theme.boss : g.bossOf[leg] < 2 && [rules.home(g).boss].flat().slice(0, 2); for (const k of [next || []].flat()) data.FOES[k]?.rig ? rigs.warm(k) : k === 'hydros' ? leviathan.warm() : k === 'reliquary' ? 0 : k === 'ventricle' ? rigs.warm(k) : S.giants.warm(k); if (next?.includes?.('fosa')) belly.warm(); if (next?.includes?.('goliath')) hangar.warm(); mids.warm(L ? L.boss ? [] : data.midsOf(L.theme.art) : (rules.home(g).elites || []).filter(k => data.FOES[k].mid)); // its boss gets ready while the ship is on its way
        const wide = ((rules.gear(g, 'radar') || 1) - 1) * W / 2; for (let y = Math.floor((Y0 - wide) / 64); y <= (Y0 + H + wide) / 64; y++) for (let x = Math.floor((X0 - wide) / 64); x <= (X0 + W + wide) / 64; x++) if (x >= 0 && y >= 0 && x < WIDE$2) seen[y * WIDE$2 + x] = 1; square(); for (const c of [A, Nn, E]) c.clearRect(0, 0, W, H);
        if (moving) bank += (Math.max(-1, Math.min(1, p.vy / 52)) * (Math.abs(p.vx) > 35 ? 2 / 3 : 1) - bank) * (1 - Math.exp(-11 * dt)); const px = X(p.x), py = Y(p.y), alive = g.state !== 'over' && !(L?.down > 0); if (alive) { if (g.dark) { lamp(p.x, p.y, 210, [.9, .9, 1], g.dark); lamp(p.x + p.dir * 170, p.y, 250, [1.3, 1.25, 1.1], g.dark); } lamp(p.x + p.dir * 10, p.y, 130, [.34, .32, .32]); lamp(p.x - p.dir * 44, p.y, 74, [.3, .85, 1.5], .9 + Math.random() * .25); }
        let fury = null, glows = 0; const decor = g.world.decor[leg] || []; const prop = d => { if (!on(d.x, d.y, 90)) return; const s = S.decor[d.kind].frames, f = s[Math.floor(time * (S.decor[d.kind].fps || 7) + d.phase * s.length) % s.length], x = X(d.x) - f.w / 2, y = Y(d.y) - (d.side > 0 ? f.h - 1 : d.side < 0 ? 1 : f.h / 2 + Math.sin(time * .5 + d.phase * 6) * 5); stamp(f, x, y); const l = GLOW[d.kind]; if (l && glows++ < 8) lamp(d.x, Y0 + y + f.h * (d.side > 0 ? .45 : .6), l[3] || 90, l, FIRE[d.kind] ? .8 + Math.sin(time * 13 + d.phase * 9) * .12 + Math.sin(time * 31 + d.phase * 5) * .1 : .85 + Math.sin(time * 3 + d.phase * 9) * .2); if (FIRE[d.kind] && moving && Math.random() < .05) puff({ look: 'spark', x: d.x + (Math.random() - .5) * f.w * .5, y: Y0 + y + f.h * .3, vx: (Math.random() - .5) * 26, vy: -30 - Math.random() * 40, life: .9, c: FIRE[d.kind] }); }; salvo.start(g); arsenal.start(time, moving); arsenal.rifts(g); for (const d of decor) if (!d.side && !I) prop(d); if (I) I.kind === 'hangar' ? hangar.back(I, W, H, time, moving) : belly.back(I, time, moving); else if (L) { const P = S.stage(L.theme.art); if (P) { const city = g.world.lane.city && avenue, street = city && city.back(g, P, time), yard = L.theme.strip && yardOf(L.theme); if (yard) yard.back(g, P, time); if (LIVES[L.theme.art]) fauna.back(LIVES[L.theme.art], { cam: X0, W, H, time, ship: alive ? [px, py] : null, z: R }); if (L.theme.sea) { fury = sea.breath(g, time); sea.back(g, time, moving); } if (street) city.cover(g, true); lane.under(g, P, time, moving); if (L.boss?.faces && !L.boss.gone) casket.body(g, P, L.boss, time, moving); if (L.theme.sea) { if (L.boss?.m && !L.boss.gone) leviathan.body(g, L.boss, time, moving); sea.rubble(g, moving); } if (g.tale) tales.behind(g, time); if (data.ROWS[L.theme.art]) { teeth.ready(data.ROWS[L.theme.art]); for (const f of g.foes) if (f.role === 'tooth' && !f.over && !f.gone && on(f.x0, f.y, 330)) teeth.draw(f, time); for (const o of g.world.jaws) if (o.fang && !(o.from > L.t)) teeth.draw(rules.fangNow(g, o), time); } if (L.theme.has.icicles) { ice.ready(L.theme.art); for (const f of g.foes) if (f.role === 'icicle' && !f.gone && on(f.x0, f.y0, 330)) ice.draw(f, time, moving); } if (street) city.cover(g, false); if (yard) { if (L.theme.bales) yard.bales(g, P); else queen.wall(g); if (yard === flesh) flesh.scraps(g, P, moving, false); yard.walls(g, P, time, moving, () => mist.draw(g, time, moving)); } else modules(g, P); if (city) city.inlays(g, time); if (street) city.street(g, P, time); if (data.ROWS[L.theme.art]) for (const f of g.foes) if (f.role === 'tooth' && f.over && !f.gone && on(f.x0, f.y, 330)) teeth.draw(f, time); if (L.theme.has.stalks) { stalks.ready(L.theme.art); for (const f of g.foes) if (f.role === 'stalk' && !f.gone && on(f.x0, f.y0, 330)) stalks.draw(f, time); } if (L.theme.has.stalks && data.STALK.habits[L.theme.art].includes('spit')) queen.drops(g, g.foes.filter(f => f.load > 0 && !f.gone).map(f => { const [x, y] = rules.limbs(f).at(-1); return [x, y, f.load]; })); if (L.theme.has.icicles) ice.bits(time, moving); lane.over(g, P, time, moving); if (L.boss?.shapes && !L.boss.gone) rigs.body(g, L.boss, time, moving); if (L.boss?.faces && !L.boss.gone) casket.lights(g, L.boss, time, moving); if (L.theme.sea) sea.bubbles(g, time); } lane.fire(g, time, moving); } else { tiles(g); showDoors.under(g, time, moving, ground); overBack(g); snares(g, moving); } if (g.portals.some(o => o.lane)) S.stage(rules.themeFor(g.world.seed, rules.drifts(g.route)).art);
        if (!I) for (let y = Math.floor(Y0 / rules.TILE); y <= (Y0 + H) / rules.TILE; y++) for (let x = Math.floor(X0 / rules.TILE); x <= (X0 + W) / rules.TILE; x++) { if (x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H) continue; const i = y * rules.MAP_W + x; if (g.world.back[i] === 2 && !g.world.tiles[i] && x % 3 === 1 && lights.length < 9) lamp(x * rules.TILE + 8, y * rules.TILE + 8, 56, times(MATERIALS[g.world.mat[i]].light, 1 / 255), .55); }
        if (!I) for (const d of decor) if (d.side) prop(d); if (!I) showPortals(g, time, moving, U); if (L?.scraps?.length && S.stage(L.theme.art)) flesh.scraps(g, S.stage(L.theme.art), moving, true); if (!L && !I) showDoors.over(g, time, moving);

        for (const o of g.items) {
          if (!on(o.x, o.y)) continue; if (isPiece(o) || o.kind === 'post' || o.kind === 'clearance') continue; if (o.kind === 'power') { lane.capsule(o, time); continue; } if (o.kind === 'core' || o.kind === 'token') continue; const bob = o.kind === 'beacon' ? 0 : Math.sin(o.t * 4) * 2, x = X(o.x), y = Y(o.y) + bob;
          if (o.kind === 'beacon') { o.lit ? '#5fdcff' : time % 1 < .5 ? '#ff4433' : '#7a1a2c'; if (o.lit) { const t = E.createLinearGradient(0, y - 90, 0, y - 12); t.addColorStop(0, '#5fdcff00'); t.addColorStop(1, '#5fdcff88'); E.fillStyle = t; E.fillRect(x - 5, y - 100, 10, 80); } sprite(S.beacon, 0, x, y, 1); energy.burst(o.lit ? 'cyan' : 'rose', x, y - 9, o.lit ? 17 + Math.sin(time * 5) * 2 : time % 1 < .5 ? 11 : 5, time, o.lit ? 1 : .8); lamp(o.x, o.y - 12, o.lit ? 110 : 80, o.lit ? [.35, 1.1, 1.5] : time % 1 < .5 ? [1.4, .3, .2] : [.4, .1, .1]); for (let i = 0; i < 2; i++) { const u = (time * .5 + i / 2) % 1; ring(x, y - 2, 10 + u * 24, o.lit ? '#5fdcff' : '#ff6fa8', 1, 0, 1, 1, (1 - u) * .8); } continue; }
          if (o.kind === 'jewel' || o.kind === 'scale') { const c = o.kind === 'scale' ? '#8dff5a' : ['#ff6fa8', '#ffe17c', '#5fdcff', '#c65cff'][Math.floor(time * 5) % 4]; for (let i = 0; i < 12; i++) { const a = time * .7 + i * .5236; line(E, x + Math.cos(a) * 20, y + Math.sin(a) * 20, x + Math.cos(a) * (34 + (i % 2) * 14), y + Math.sin(a) * (34 + (i % 2) * 14), c, 3); } energy.burst(o.kind === 'scale' ? 'green' : 'cyan', x, y, 40, time, .6); lamp(o.x, o.y, 190, o.kind === 'scale' ? [.7, 1.8, .4] : [1.2, 1.5, 1.9]); } else if (o.kind === 'chest' || o.kind === 'relic') { const gold = o.kind === 'relic'; for (let i = 0; i < 6; i++) { const a = time * .5 + i * 1.047; line(E, x + Math.cos(a) * 12, y + Math.sin(a) * 12, x + Math.cos(a) * 24, y + Math.sin(a) * 24, gold ? '#8d6a1c' : '#5a3a92', 2.5); } lamp(o.x, o.y, 100, gold ? [1.5, 1.2, .5] : [1, .6, 1.5]); } else if (o.pod) { const u = Math.max(0, 1 - o.t / o.pod); ring(x, y, 26, u < .3 ? '#ff5a4a' : '#8dff9a', 3, 0, u); energy.burst(u < .3 ? 'orange' : 'green', x, y, 32, time, .6); lamp(o.x, o.y, 130, [.7, 1.6, .8]); } else if (o.kind !== 'credit') lamp(o.x, o.y, 44, [.8, .8, .8]); if (S[o.kind]) sprite(S[o.kind], o.t * 8, x, y, 1);
        }
        evolved.under(g, time, W, H); fusions.under(g, time); arsenal.under(g);
        for (const q of g.shards) if (on(q.x, q.y, 9)) { const big = q.value > 2.5, x = X(q.x), y = Y(q.y) + Math.sin(q.t * 5 + q.x); if (q.pulled) line(E, x, y, x + (q.x - p.x) * .06, y + (q.y - p.y) * .06, big ? '#5fdcff' : '#4b7dff', 1.5); sprite(q.n > 14 ? S.gems[1] : q.n > 4 ? S.gems[0] : S.shard, big || q.n > 4 ? 1 : 0, x, y, 1); }
        for (const l of g.lashes) { const x = X(l.x), y = Y(l.y), gold = l.look === 'gold', green = l.look === 'green', hue = gold ? 'gold' : green ? 'green' : 'rose', far = l.len ? X(l.x + l.dir * l.len) : l.dir > 0 ? W + 20 : -20; if (l.t < l.warn) { const u = l.t / l.warn; for (const q of [-1, 1]) for (let i = x; l.dir > 0 ? i < far : i > far; i += 10 * l.dir) box(E, i, y + q * l.h * (1.5 - u * .5), 5, 1, Math.floor(time * 12) % 2 ? '#ff4433' : '#ffa64d'); E.globalAlpha = .1 + u * .14; box(E, Math.min(x, far), y - l.h, Math.abs(far - x), l.h * 2, '#ff4433'); E.globalAlpha = 1; } else { const u = (l.t - l.warn) / (l.life - l.warn), h = Math.max(.5, l.h * (1 - u * u)), a = Math.min(x, far), w = Math.abs(far - x), c = gold ? ['#8a4a10', '#ffb347', '#fff6d8'] : green ? ['#1c5a10', '#8dff5a', '#f0ffd8'] : ['#6a1f8a', '#ff6fd0', '#fff0ff']; box(A, a, y - h * .8, w, h * 1.6, c[0]); energy.beam(hue, x, y, l.dir, w, h * 1.35, time); energy.burst(hue, x, y, h * 2 + 8, time * 8); for (let i = 0; i < 4; i++) lamp(l.x + l.dir * (30 + i * 80), l.y, 120, gold ? [1.8, 1.1, .4] : green ? [.8, 1.9, .5] : [1.5, .5, 1.6]); } }
        const field = g.weapons.field && rules.weaponStats(g, 'field'); if (field) { const r = field.radius * st.area, t = E.createRadialGradient(px, py, r * .3, px, py, r); t.addColorStop(0, '#7f50c400'); t.addColorStop(.8, '#7f50c42a'); t.addColorStop(1, '#bd94f570'); E.globalAlpha = Math.max(.45, Math.min(1, 62 / r)); /* the wider, the more it lets through to the eye */ E.fillStyle = t; E.beginPath(); E.arc(px, py, r, 0, 6.2832); E.fill(); E.globalAlpha = 1; for (let i = 0; i < 7; i++) { const a = i * .9 + time * (.5 + i % 3 * .2), q = r * (.72 + .27 * Math.sin(time * 1.3 + i * 2)); ring(px, py, q, i % 2 ? '#bd94f5' : '#ff9cf0', 1, a % 1, a % 1 + .1, 1, .8); } lamp(p.x, p.y, r * 1.6, [.7, .35, 1.2]); }
        // Beams that go on and off: two emitters, a line that warns, and the beam.
        for (const t of I ? [] : g.world.traps) { if (t.mount || t.x < X0 - 30 || t.x > X0 + W + 30 || t.y1 < Y0 || t.y0 > Y0 + H) continue; const [on2, u] = rules.trapState(g, t), x = X(t.x), a = Y(t.y0), b = Y(t.y1), look = rules.home(g).beam, c = { red: ['#ff4a3c', [1.8, .4, .3]], gold: ['#ffb23c', [1.7, 1, .35]], acid: ['#c6ff3c', [.8, 1.5, .25]], rose: ['#ff5fd8', [1.4, .45, 1.5]] }[look]; for (const [y, s] of [[a, 1], [b, -1]]) { box(A, x - 8, y - (s > 0 ? 3 : 6), 16, 9, INK); box(A, x - 7, y - (s > 0 ? 2 : 5), 14, 7, '#5d7383'); box(A, x - 7, y - (s > 0 ? 2 : 5), 14, 2, '#a9bfcc'); block(x - 3, y + (s > 0 ? 3 : -6), 6, 3, on2 ? c[0] : '#5a2430'); } if (on2 === 1) { E.globalAlpha = .35 + u * .5; for (let y = a + 8 + (time * 40) % 12; y < b - 8; y += 12) box(E, x - .7, y, 1.4, 6, c[0]); E.globalAlpha = 1; } if (on2 === 2) { const h = 11 * Math.min(1, u * 8, (1 - u) * 6); energy.column(look, x, a + 4, b - 4, h, time); energy.burst(look === 'red' ? 'orange' : look === 'acid' ? 'green' : look, x, a + 6, 15, time * 9); energy.burst(look === 'red' ? 'orange' : look === 'acid' ? 'green' : look, x, b - 6, 15, -time * 9); for (let y = t.y0 + 20; y < t.y1; y += 80) lamp(t.x, y, 110, c[1]); } }
        for (const z of g.zones) { if (!on(z.x, z.y, z.r + 60)) continue; const x = X(z.x), y = Y(z.y), u = Math.min(1, z.t / z.warn), c = { rock: '#ff7a3c', acid: '#c6ff3c', bolt: '#7fd0ff' }[z.look]; if (!z.hit) { E.globalAlpha = .1 + u * .16; disc(E, x, y, z.r * u, c); ring(x, y, z.r, c, 1.6, 0, 1, 1, .5 + u * .5); if (z.look === 'rock') { const d = (1 - u) * 330; sprite(S.rock, time * 9, x + d * .5, y - d, 1, 0, 1.3); energy.comet('orange', x + d * .5, y - d, -0.45, .89, 1.2); } } else { const q = 1 - (z.t - z.warn) / .4; E.globalAlpha = Math.max(0, q) * .55; disc(E, x, y, z.r, c); E.globalAlpha = 1; if (z.look === 'bolt' && q > .3) { for (const [w, k] of [[5, '#2f5fd0'], [1.8, '#ffffff']]) { E.strokeStyle = k; E.lineWidth = w; E.beginPath(); let bx = x + 20; E.moveTo(bx, y - 260); for (let i = 1; i < 11; i++) E.lineTo(x + (hash(i + Math.floor(time * 24), 5) % 40 - 20) * (1 - i / 11), y - 260 + i * 26); E.stroke(); } } if (z.look === 'acid') energy.burst('green', x, y, z.r * 1.5 * (1.3 - q * .3), z.x, Math.max(0, q)); } E.globalAlpha = 1; }
        if (g.tale) tales.draw(g, time, moving); showMissions(g, { px, py, time}); if (!L && !I) sounder.draw(g, time);
        const well = g.event?.id === 'well' && g.event; if (well && !well.blown || well && well.t < well.life) { const x = X(well.x), y = Y(well.y), z = Math.min(1, well.t / 2); energy.burst('violet', x, y, 120 * z, -time * 1.4, .8); for (let i = 0; i < 34; i++) { const u = (time * .55 + i / 34) % 1, a = i * 2.4 + u * 5, r = (1 - u) * 300 * z + 22; line(E, x + Math.cos(a) * r, y + Math.sin(a) * r * .8, x + Math.cos(a + .16) * r * .93, y + Math.sin(a + .16) * r * .74, i % 3 ? '#8a5cff' : '#ffd0ff', 1 + u * 1.6); } for (const k of [A, E]) { k.fillStyle = '#000000'; k.beginPath(); k.arc(x, y, 26 * z, 0, 6.2832); k.fill(); } ring(x, y, 27 * z, '#ffe6ff', 2.5); ring(x, y, 330 * z, '#8a5cff', 1.2, 0, 1, 1, .3); lamp(well.x, well.y, 330, [1.1, .5, 1.9]); }
        for (const a of g.allies) { sprite(S.wing, 0, X(a.x), Y(a.y), a.dir); energy.fire('cyan', X(a.x) - a.dir * 20, Y(a.y), a.dir, 26, 5); lamp(a.x, a.y, 70, [.4, .8, 1.3]); }
        // The power of the ship while it lasts.
        if (g.special) { showPower(g, g.special, { px, py, time, W, moving }); showFleet(g, g.special, { px, py, time, W }); }
        if (g.decoy) { A.globalAlpha = Nn.globalAlpha = .5; sprite(S.ships[g.decoy.lure ? view.ship : 'phantom'].whole, 3, X(g.decoy.x), Y(g.decoy.y), p.dir); A.globalAlpha = Nn.globalAlpha = 1; ring(X(g.decoy.x), Y(g.decoy.y), 30, '#4dff9a', 1.5, 0, 1, .6, .6); }
        if (!I) wreck(g, moving); mids.pieces(dt, moving);
        if (!L && !I) { const guns = g.foes.filter(f => f.kind === 'lancer' && !f.gone && on(f.x, f.y, data.LANCER.reach)); if (guns.length) lane.guns(g, guns, time, moving); }
        // A boss on its way in comes out from behind the last wall of its hall, and not over it.
        const coming = !L && g.foes.find(f => f.enter > 0 && data.FOES[f.kind].boss), wall = coming ? X(rules.arena(coming.region).x1) : 0; if (coming) for (const k of [A, Nn, E]) { k.save(); k.beginPath(); k.rect(-50, -50, wall + 50, H + 100); k.clip(); }
        for (const f of g.foes) {
          if (f.kind === 'node' || f.kind === 'organ' || f.kind === 'lancer') continue; if (data.FOES[f.kind].mid) { if (on(f.x, f.y, 520)) mids.draw(g, f, time, moving); continue; } if (f.breed) { queen.bee(f, time); continue; } if (rules.isRig(f)) { rigs.body(g, f, time, moving); continue; } if (!on(f.x, f.y, info0(f))) continue; if (f === L?.boss || data.FOES[f.kind].machine) continue; if (f.kind === 'pillbox') { mantis.turret(g, f, time); continue; } if (f.m && f.kind === 'kryx') mantis.under(g, f, time, moving); else if (data.FOES[f.kind].boss && !L && acts.under(g, f, time, moving)) continue; if (rules.isPart(f)) { showPart(g, f, time, moving); continue; } if (f.kind === 'generator') { const x = X(f.x), y = Y(f.y); for (let i = 0; i < 3; i++) { const a = time * (i % 2 ? -0.5 : .7) + i * .3; ring(x, y, 26 + i * 6, i % 2 ? '#ffb23c' : '#ff5a3c', 2.5, ((a % 1) + 1) % 1, ((a % 1) + 1) % 1 + .45, 1, .9); } energy.burst('orange', x, y, 24 + Math.sin(time * 6) * 4, time, .8); block(x - 25, y - 46, 50, 5, INK); block(x - 24, y - 45, 48 * Math.max(0, f.hp / f.maxHp), 3, '#ff7a3c'); lamp(f.x, f.y, 150, [1.8, .8, .3]); } if (f.kind === 'keeper') { const x = X(f.x), y = Y(f.y); energy.burst('violet', x, y, 92 + Math.sin(time * 5) * 10, time * .6, .55); lamp(f.x, f.y, 260, [1.7, .3, 1.4]); if (moving && Math.random() < .7) puff({ look: 'veil', x: f.x - f.dir * 40 + (Math.random() - .5) * 50, y: f.y + (Math.random() - .5) * 50, r: 9 + Math.random() * 8, life: .8 }); } if (f.kind === 'rift') { const x = X(f.x), y = Y(f.y), k = f.shut ? .45 : 1; for (let i = 0; i < 16; i++) { const u = (time * (f.shut ? .3 : .9) + i / 16) % 1, a = i * 2.4 + (f.shut ? 0 : u * 4), q = (1 - u) * 60 * k + 8; line(E, x + Math.cos(a) * q * .6, y + Math.sin(a) * q, x + Math.cos(a) * (q + 9) * .6, y + Math.sin(a) * (q + 9), i % 2 ? '#c65cff' : '#ff9cf0', 1.8); } energy.burst('violet', x, y, 62 * k + Math.sin(time * 7) * 5, time * .8, f.shut ? .45 : .85); for (const [z, c] of [[1, '#ffffff'], [.62, '#12041f']]) for (const b of [A, E]) { b.fillStyle = c; b.beginPath(); b.ellipse(x, y, (f.shut ? 2 : 13) * z, 34 * z, .12, 0, 6.3); b.fill(); } if (f.shut) ring(x, y, 40, '#8a93c8', 2, 0, 1, 1, .7); if (f.flash > 0) energy.burst('rose', x, y, 50, time, .6); block(x - 27, y - 54, 54, 6, INK); block(x - 26, y - 53, 52 * Math.max(0, f.hp / f.maxHp), 4, f.shut ? '#8a93c8' : '#ff8af0'); lamp(f.x, f.y, 190, times([1.5, .5, 1.9], k)); continue; } if (f.kind === 'courier') { ring(X(f.x), Y(f.y), 30, '#ffc24a', 2, time % 1, time % 1 + .6, .8); energy.fire('gold', X(f.x) - f.dir * 17, Y(f.y), f.dir, f.puff < 0 ? 12 : 48, 6); lamp(f.x, f.y, 120, [1.7, 1.2, .3]); block(X(f.x) - 21, Y(f.y) - 26, 42, 5, INK); block(X(f.x) - 20, Y(f.y) - 25, 40 * Math.max(0, f.hp / f.maxHp), 3, '#ffc24a'); } if (f.kind === 'ace') { const x = X(f.x), y = Y(f.y); energy.fire('rose', x - f.dir * 32, y + 2, f.dir, 52, 7); ring(x, y, 42, '#ff5a7a', 1.6, time * .5 % 1, time * .5 % 1 + .4, .7); block(x - 25, y - 32, 50, 5, INK); block(x - 24, y - 31, 48 * Math.max(0, f.hp / f.maxHp), 3, '#ff5a7a'); lamp(f.x, f.y, 110, [1.6, .5, .8]); } if (f.convoy) { ring(X(f.x), Y(f.y), 34, '#ffc24a', 1.5, time % 1, time % 1 + .6, .7); lamp(f.x, f.y, 80, [1.5, 1.1, .3]); } if (f.asleep) ring(X(f.x), Y(f.y), data.FOES[f.kind].elite ? 80 : 44, '#ff5a3c', 1.5, 0, 1, .7, .35 + Math.sin(time * 4) * .2); if (f.goal && f.name) ring(X(f.x), Y(f.y), 74, '#ffcf6a', 2, time * .2 % 1, time * .2 % 1 + .3, .7); const giant = S.giants.has(f.kind) && (f.kind === 'goliath' && (f.form === 2 || f.bay > 0) ? 'goliath2' : f.kind), s = giant ? S.giants.get(giant) || { w: 400, h: 200 } : S[f.kind], x = X(f.x), y = Y(f.y), info = data.FOES[f.kind], rate = { kraken: 8, titan: 7, sentinel: 7, kryx: 7, heart: 10, devourer: f.dash > 0 ? 18 : 8, xiphos: f.dash > 0 ? 22 : 11, rock: 3, boulder: 2, virus: 3, spikeball: 3, spike: 2, emp: 2, crystalmine: 2, spore: 9 }[f.kind] || (s.alive ? 9.5 : 9), tall = info.boss || info.elite || f.kind === 'devourer'; if (f.kind === 'devourer') showBeast(f, x, y, s, moving); if (f.mark > 0 && (info.fixed || f.role === 'mine')) { const u = 1 - f.mark / .7; ring(x, y, 12 + u * 34, Math.floor(time * 16) % 2 ? '#ff4433' : '#ffb35a', 2, 0, 1, 1, .9); lamp(f.x, f.y, 90, [1.6, .4, .3]); } else if (f.mark > 0) { const n = 175, u = Math.floor(time * 14) % 2; line(E, x, y, x + Math.cos(f.a) * n, y + Math.sin(f.a) * n, u ? '#ff4433' : '#7a1a2c', 2); }
          // What is about to shoot gathers light at its nose; what gives birth, in its belly.
          if (f.wind > 0 && info.size) { const u = 1 - f.wind / f.full, hue = { gold: 'gold', green: 'green', veil: 'violet' }[info.look] || 'orange', at = info.mind === 'mother' || info.mind === 'burst' || info.mind === 'mines' ? 0 : info.size[0] * .44; energy.burst(hue, x + f.dir * at, y, 5 + u * (at ? 9 : 17), time * 6, .5 + u * .4); lamp(f.x + f.dir * at, f.y, 40 + u * 40, info.veil ? [1.1, .4, 1.4] : [1.6, .8, .3]); }
          if (f.champ) { for (let i = 0; i < 3; i++) { const a = time * .4 + i / 3; ring(x, y, s.w * .58 + 4, '#ff5a3c', 1.6, a % 1, a % 1 + .2, .8, .9); } lamp(f.x, f.y, 70, [1.5, .4, .2]); } else if (!tall && !info.fixed && !view.lean) lamp(f.x, f.y - 16, 34, [.5, .5, .55]);
          if (f.kind === 'kryx') { mantis.body(f, x, y); if (f.flash > .03) { E.globalCompositeOperation = 'lighter'; mantis.body(f, x, y, { only: 'e', alpha: .12 }); E.globalCompositeOperation = 'source-over'; } } else if (giant) { S.giants.draw(pic3, giant, f.t, x + (f.gape > 0 && f.gape < data.WEAK.snap ? (Math.random() - .5) * 3 : 0), y, f.dir, { aim: [g.player.x - f.x, g.player.y - f.y], pose: f.ribs || 0 }); if (f.flash > .03) { E.globalCompositeOperation = 'lighter'; S.giants.draw({ e: E }, giant, f.t, x, y, f.dir, { only: 'e', alpha: .12, pose: f.ribs || 0 }); E.globalCompositeOperation = 'source-over'; } } else if (L && (f.tilt || f.side < 0 || HUNG.includes(f.kind)) && (f.way === 'ground' || f.way === 'hatch')) { for (const c of [A, Nn, E]) { c.save(); c.translate(x, y); c.rotate((f.tilt || 0) * f.side); if (f.side < 0 !== HUNG.includes(f.kind)) c.scale(1, -1); } sprite(s, f.t * rate + f.seed, 0, 0, f.dir, f.flash > 0 ? .55 : 0); for (const c of [A, Nn, E]) c.restore(); } else sprite(s, f.t * rate + f.seed, x + (f.mark > 0 ? Math.random() * 2 - 1 : 0), y + (info.mind === 'gunship' || info.mind === 'layer' ? Math.sin(f.t * 2.4 + f.seed) * 2 : 0), f.dir, f.flash > 0 ? .55 : 0, f.champ ? 1.25 : 1); if (tall && !giant && f.flash > .03) { E.globalAlpha = .07; const fr = (f.dir < 0 ? s.left : s.right)[0]; E.globalCompositeOperation = 'lighter'; E.drawImage(fr.a, x - s.w / 2, y - s.h / 2, s.w, s.h); E.globalCompositeOperation = 'source-over'; E.globalAlpha = 1; }
          // Its only weak point: a light that goes round its hull. In the side-scrolling stage it is in its middle.
          if (info.spot && !L || L && data.FLIERS[f.role]?.spot) { const a = rules.spotAngle(f), u = L ? x + f.dir * s.w * .16 : x + Math.cos(a) * s.w * .4, w = L ? y : y + Math.sin(a) * s.h * .4, q = f.flash > 0 ? 15 : 7; energy.burst('gold', u, w, q * 1.9, time * 4, f.flash > 0 ? 1 : .75); lamp(X0 + u, Y0 + w, f.flash > 0 ? 100 : 46, [1.8, 1.2, .4]); }
          if (f.guard) { for (let i = 0; i < 4; i++) { E.globalAlpha = .8 - i * .18; E.strokeStyle = i ? '#ff7a2c' : '#ffd9a0'; E.lineWidth = i ? 3 + i * 2 : 2; E.beginPath(); E.ellipse(x + f.dir * (130 - i * 3), y, 90, 128, 0, f.dir > 0 ? -1.25 : 1.9, f.dir > 0 ? 1.25 : 4.4); E.stroke(); } E.globalAlpha = 1; lamp(f.x + f.dir * 215, f.y, 170, [1.6, .8, .3]); }
          if (f.core && f.kind === 'titan') { const u = 1 - f.gape / data.WEAK.gape, q = 22 + 14 * Math.max(0, Math.sin(f.t * (4 + u * 16))) ** 2; energy.burst(f.gape < data.WEAK.snap ? 'rose' : 'violet', x + f.dir * data.WEAK.chest[0], y + data.WEAK.chest[1], q * 1.7, time * 3, .85); lamp(f.x, f.y + 7, 190, [1.5, .5, 1.9]); } else if (f.core) { const q = 24 + Math.sin(time * 9) * 4; energy.burst(f.kind === 'titan' ? 'violet' : 'cyan', x + f.dir * 4, y, q * 1.6, time * 3); lamp(f.x, f.y, 170, [1.3, .5, 1.7]); }
          if (info.boss) { lamp(f.x, f.y - 40, 170, info.veil ? [.85, .55, 1.3] : [.8, .7, .6]); if (f.hp < f.maxHp / 2 && moving && Math.random() < .25) puff({ look: info.veil ? 'veil' : 'fire', x: f.x + (Math.random() - .5) * s.w * .7, y: f.y + (Math.random() - .5) * 90, r: 5 + Math.random() * 6, life: .6, vy: -14 }); } if (info.elite) { const top = y - s.h / 2 - 9; block(x - 27, top, 54, 5, INK); block(x - 26, top + 1, 52 * Math.max(0, f.hp / f.maxHp), 3, '#ff4433'); lamp(f.x, f.y - 20, 130, info.veil ? [.8, .55, 1.2] : [.95, .75, .55]); }
        }
        if (L?.boss && !L.boss.gone) { if (L.boss.rain) { queen.over(g, L.boss, time, moving); showWard(g, L.boss, L.boss.warded, time, moving); } else lane.boss(L.boss, time); } mantis.plasma(moving ? dt : 0, time, moving); const chief = !L && rules.boss(g); if (chief && rules.isRig(chief)) { rigs.over(g, chief, time, moving); acts.cover(g, chief, time, W, H); } else if (chief) { if (chief.kind === 'kryx') mantis.over(g, chief, time, moving); acts.over(g, chief, time, moving); acts.rays(g, time); acts.cover(g, chief, time, W, H); } if (chief && !rules.isRig(chief)) showWard(g, chief, !chief.sleeps && !(chief.hid > 0) && !(chief.enter > 0) && !(chief.morph > 0) && !rules.soak(g, chief), time, moving); if (coming) for (const k of [A, Nn, E]) k.restore();
        if (g.beast) coverBeast(g.beast); arsenal.foes(g, view.lean);
        const tone = data.SHIPS[view.ship].tone; for (const b of g.beams) {
          const dir = p.dir * b.back, x = px + dir * 25, u = b.steady ? .1 : b.t / b.life, h = Math.max(.8, b.width / 2 * (1 - u * u)) * 1.7, len = b.len; box(A, dir > 0 ? x : x - len, py - h * .5, len, h, '#1a1440'); energy.beam(tone === 'green' ? 'green' : 'rift', x, py, dir, len, h * 1.25, time); energy.burst('cyan', x, py, h * 2.1 + 5, time * 9); energy.burst('violet', x + dir * len, py, h * 2.3 + 7 + Math.random() * 4, -time * 7);
          for (let i = 0; i < 4; i++) lamp(p.x + dir * (30 + len * i / 3.2), p.y, 100, [.65, .75, 2]); if (moving) puff({ look: 'spark', x: X0 + x + dir * len, y: p.y, vx: -dir * 60 - Math.random() * dir * 90, vy: (Math.random() - .5) * 200, life: .25, c: '#9fe8ff' });
        }
        fusions.over(g, dt, time); for (const l of g.lines) { if (l.gold) continue; for (const [w, c, j] of [[5, '#1d3f9a', 3], [2.5, '#5fdcff', 6], [1, '#ffffff', 6]]) { E.strokeStyle = c; E.lineWidth = w; E.beginPath(); l.path.slice(1).forEach(([bx, by], i) => { const [ax, ay] = l.path[i], n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / 10)); E.moveTo(X(ax), Y(ay)); for (let q = 1; q <= n; q++) { const u = q / n, z = q < n ? j : 0, r = hash(Math.floor(time * 30) + q * 7, i) % 100 / 100 - .5, v = hash(q * 13 + Math.floor(time * 30), i + 9) % 100 / 100 - .5; E.lineTo(X(ax + (bx - ax) * u) + r * z * 2, Y(ay + (by - ay) * u) + v * z * 2); } }); E.stroke(); } for (const [x, y] of l.path.slice(1, 5)) lamp(x, y, 80, [.4, 1.2, 2]); }
        let lit = 0; for (const q of g.shots) {
          if (q.kind === 'charge') { lane.charge(q, time); continue; } if (!on(q.x, q.y, 40)) continue; if (!salvo.whole(q)) { salvo.point(q, tone); continue; } if (arms.round(q) || arms.micro(q, moving)) continue; const x = X(q.x), y = Y(q.y); if (q.kind === 'missile') { const c = Math.cos(q.a), s = Math.sin(q.a), m = S.missile, f = m.right[0]; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { turned$1(k, x, y, c, s, () => k.drawImage(f[z], -m.w / 2, -m.h / 2, m.w, m.h)); } energy.comet('orange', x - c * 9, y - s * 9, c, s, .42); if (lit++ < 6) lamp(q.x, q.y, 50, [1.5, .7, .25]); if (moving && Math.random() < .7) puff({ look: 'smoke', x: q.x - c * 12, y: q.y - s * 12, r: 2.6 + Math.random(), life: .55, v: Math.random() < .5 ? 0 : 1 }); continue; }
          const l = Math.hypot(q.vx, q.vy), c = q.vx / l, s = q.vy / l, small = q.kind === 'dot'; energy.comet(q.gold ? 'gold' : small ? 'violet' : tone, x + c * 4, y + s * 4, c, s, q.size || (small ? .6 : .85)); if (lit++ < 8) lamp(q.x, q.y, 52, q.gold ? [1.5, 1, .3] : small ? [.9, .4, 1.4] : [.25, .85, 1.5], .8);
        }
        for (const o of g.weapons.option && !L ? g.options : []) { sprite(S.bits[view.ship] || S.option, time * 14, X(o.x), Y(o.y), p.dir); }
        if (alive) arsenal.over(g); salvo.flush();
        if (alive) {
          const blink = p.inv > .15 && p.inv < 1.2 && !g.special && Math.floor(time * 20) % 2, frame = Math.round(3 - bank * 3), ship = S.ships[g.tale?.hull || view.ship], look = ship.whole, ghost = g.special?.id === 'phantom'; if (ghost) { A.globalAlpha = Nn.globalAlpha = .25; ring(px, py, 34 + Math.sin(time * 9) * 3, '#4dff9a', 1.5, 0, 1, .6, .7); } if (!blink) { const push = Math.abs(p.vx) > 35 ? 24 : 13; if (ship.smoke && moving) for (const [dx, dy] of ship.smoke) if (Math.random() < .16) puff({ look: 'smoke', x: p.x + p.dir * dx, y: p.y + dy, r: 3 + Math.random() * 3, life: .8, vx: -p.dir * 60, vy: dy < -10 ? -36 : 0 }); for (const [dy, m, far = ship.back] of ship.exhaust) energy.fire(g.over > 0 ? 'orange' : ship.tone || 'cyan', px - p.dir * far, py + dy * Math.sin(Math.abs(3 - frame) * .5236), p.dir, (push * 1.7 + Math.random() * 9) * m, 7); sprite(look, frame, px, py, p.dir, hurtGlow > .85 ? .8 : 0); if (!ghost) { const list = p.dir < 0 ? look.left : look.right; rim.draw(E, list[(Math.floor(frame) % list.length + list.length) % list.length], snap(px - look.w / 2) + look.w / 2, snap(py - look.h / 2) + look.h / 2); if (view.ship === 'umbra') umbra.spines(g, look, frame, px, py, moving ? dt : 0, time); } arms.turret(g, time); } A.globalAlpha = Nn.globalAlpha = 1;
          // The shield is a blue bubble: one ring for each cell, and the last one only as far as it is full.
          const whole = Math.floor(p.charges + .02), part = p.charges - whole, thick = p.charges / (st.charges || 1); if (L) ; else if (p.charges > .02) { const t = E.createRadialGradient(px, py, 12, px, py, 35); t.addColorStop(0, '#5fdcff00'); t.addColorStop(.75, '#5fdcff10'); t.addColorStop(1, thick > .5 ? '#5fdcff66' : '#5fdcff2e'); E.save(); E.translate(px, py); E.scale(1, .66); E.translate(-px, -py); E.fillStyle = t; E.beginPath(); E.arc(px, py, 35, 0, 6.2832); E.fill(); E.restore(); for (let i = 0; i < whole; i++) ring(px, py, 35 + i * 4, i % 2 ? '#7da7ff' : '#5fdcff', 1.5, 0, 1, .66); const a = time * .35 % 1; ring(px, py, 35, '#ffffff', 2, a, a + .1, .66); lamp(p.x, p.y, 74, [.2, .7, 1]); } if (!L && part > .02) ring(px, py, 35 + whole * 4, '#5f8bff', 1.5, 0, part, .66); if (broken > 0) ring(px, py, 35 + (.45 - broken) * 80, '#bff4ff', 3, 0, 1, .66, broken / .45); if (g.over > 0) lamp(p.x, p.y, 120, [1.2, .9, .2]);
        }
        if (alive) gains.draw(g, { px, py, time, dt, moving, aim: id => { const q = view.glass?.(id); return q && [q[0] / innerWidth * W, q[1] / innerHeight * H]; } });
        if (alive && view.ship === 'umbra') fury = umbra.breath(g, time, !!fury || !!I, moving) || fury;
        if (alive && !L && !I) queen.coat(g, time); if (alive && L) { queen.coat(g, time); lane.ship(g, time, moving); } const near = L?.theme.strip && S.stage(L.theme.art); if (near) { const yard = yardOf(L.theme); if (alive) yard.grip(g, near, time); mist.over(g); yard.fore(g, near); if (LIVES[L.theme.art] === 'forest') fauna.front({ cam: X0, W, H, time, ship: alive ? [px, py] : null, moving, z: R }); if (alive && L.theme.sea) { sea.numb(g, time, moving); sea.held(g, time); } }
        if (alive) evolved.over(g, dt, time, W, H);
        for (const q of g.pearls) { const x = X(q.x), y = Y(q.y); sprite(S.orbs[view.ship] || S.pearl, time * 12, x, y, 1); lamp(q.x, q.y, 56, [.5, .9, 1.4]); }
        let sparks = 0; for (const b of g.bullets) { if (!on(b.x, b.y, 8)) continue; const l = Math.hypot(b.vx, b.vy), orb = b.brake || l < 40; plasma(b.look, orb, X(b.x), Y(b.y), b.r * 1.35 + .9, orb ? 0 : Math.atan2(b.vy, b.vx), time + b.x * .013); if (b.way === 'seek') { const u = (time * 1.9 + b.x * .01) % 1; ring(X(b.x), Y(b.y), b.r * (1.5 + u * 1.5), '#ff8a4a', 1.2, 0, 1, 1, .8 * (1 - u)); if (moving && !view.lean && Math.random() < .55) puff({ look: 'spark', x: b.x - b.vx * .03, y: b.y - b.vy * .03, vx: -b.vx * .25 + (Math.random() - .5) * 30, vy: -b.vy * .25 + (Math.random() - .5) * 30, life: .3, c: '#ff6a3a' }); } if (sparks++ < (view.lean ? 0 : 10)) lamp(b.x, b.y, 44, BULLET[b.look] || BULLET.ember, 1.3); }
        for (const q of parts) {
          if (q.delay > 0) { q.delay -= dt; continue; } if (moving) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.g) q.vy += q.g * dt; if (q.look === 'spark' || q.look === 'chip') { q.vx *= .96; q.vy *= .96; } } const u = q.t / q.life; if (u >= 1) { q.gone = true; continue; } if (!on(q.x, q.y, 50)) continue; const x = X(q.x), y = Y(q.y);
          if (q.look === 'ring') ring(x, y, Math.max(1, q.r * (1 - u)), '#5fdcff', 2, 0, 1, 1, .6 * (1 - u) + .1); else if (q.look === 'flash') energy.burst(q.c, x, y, q.r * (.5 + u * .7), q.a, 1 - u * u); else if (q.look === 'spark') strokes.add(x, y, x - q.vx * .035 * (1 - u), y - q.vy * .035 * (1 - u), q.c, u < .5 ? 1.5 : 1); else if (q.look === 'chip') { const r = snap(q.r * (1 - u * .4)); box(A, x, y, r, r, q.c); } else { const look = F[q.look === 'veil' ? 'veil' : 'fire'], size = q.r < 8 ? 0 : q.r < 15 ? 1 : 2, u2 = q.look === 'smoke' ? .62 + u * .38 : u, s = look[size][q.v || 0][Math.min(FRAMES - 1, Math.floor(u2 * FRAMES))]; const v = u2 > .7 ? (1 - u2) / .3 : 1, d = q.r * 2, sx = snap(x - q.r), sy = snap(y - q.r); if (v < 1) A.globalAlpha = E.globalAlpha = v; A.drawImage(s.a, sx, sy, d, d); E.drawImage(s.e, sx, sy, d, d); if (v < 1) A.globalAlpha = E.globalAlpha = 1; }
        } strokes.flush(); for (let i = parts.length; i--;) if (parts[i].gone) parts.splice(i, 1); for (let i = lamps.length; i--;) { const l = lamps[i]; l.t += dt; if (l.t > l.life) lamps.splice(i, 1); else if (on(l.x, l.y, l.r)) lights.unshift({ x: X(l.x) * R, y: Y(l.y) * R, r: l.r * R, c: times(l.c, (1 - l.t / l.life) ** 1.5), z: 40 }); }
        if (I) room_.front(I, W, H, time);
        // Dust close to the camera.
        for (let i = 0; i < 54; i++) { const h = hash(i, 77), d = 1.15 + (i % 4) * .14, x = ((h % 991 - X0 * d) % (W + 20) + W + 20) % (W + 20) - 10, y = (((h >> 9) % 787 - Y0 * d + time * (3 + i % 5)) % (H + 20) + H + 20) % (H + 20) - 10; E.globalAlpha = .16 + (i % 3) * .1; box(E, x, y, i % 5 ? .5 : 1, i % 5 ? .5 : 1, '#cfd8ff'); } E.globalAlpha = 1;
        if (wave) { wave.t += dt; if (wave.gold) for (const [d, c, w] of [[0, '#fff6d8', 3], [-7, '#ffb347', 4], [-18, '#8a4a10', 5]]) { const r = wave.t * 620 + d; if (r > 0) ring(X(wave.x), Y(wave.y), r, c, w, 0, 1, 1, Math.max(0, 1 - wave.t * 1.3)); } if (wave.t > .8) wave = null; }
        for (const n of numbers) { if (moving) n.t += dt; if (n.t < .5 && on(n.x, n.y)) number(n); } for (let i = numbers.length; i--;) if (numbers[i].t >= .5) numbers.splice(i, 1);
        // At the edge: gold for a treasure nearby, cyan for what has to be done, only when nothing has been completed for a long time.
        if (g.state === 'play' && !L && !g.den) { const gem = rules.treasure(g, inSight); if (gem) pointer(gem, '#ffcf4a', true); if (g.tale) storyWay(g, dt); else if (rules.lost(g)) pointer(rules.target(g), '#5fdcff', false); }
        hurtGlow = Math.max(0, hurtGlow - dt * 2.4); broken = Math.max(0, broken - dt); flash = Math.max(0, flash - dt * 1.4); if (flash > 0) { E.globalAlpha = Math.min(.6, flash); E.fillStyle = '#eaf6ff'; E.fillRect(0, 0, W, H); E.globalAlpha = 1; } const low = alive && p.hull < st.hull * .3 ? .17 + Math.sin(time * 6) * .07 : 0;
        const B = g.den, eye = B && (B.s === 'gulp' ? 1.25 - B.t / .72 * 1.25 : B.s === 'spit' && B.out > .95 ? 1.25 - (B.out - .95) / .5 * 1.25 : 9), iris = Math.min(eye || (B ? 0 : 9), opened < .6 ? opened / .6 * 1.3 : 9);
        if (gl) gl.render(pic, pic.A.width, pic.A.height, shown = { region: kind, time, scale: R, x: X0 * 2, y: Y0 * 2, look: dim(under(L && g.world.lane.city ? lookOf(place.look, X0 + W / 2, g.world.lane.city) : L?.theme.strip ? stripLook(place.look, L.theme.art) : place.look, data.STYLES[kind].sky), 1 - Math.min(1, g.dark || 0) * .76), tall: rules.WORLD_H * 2, lights: lights.slice(0, QUALITY[quality].lights), acid: I?.kind === 'belly' && belly.acid(I, X0, Y0, W, H), breath: fury, iris: iris < 2 ? [px / W, 1 - py / H, Math.max(0, iris)] : null, hurt: Math.max(hurtGlow, low), wave: wave ? [X(wave.x) / W, 1 - Y(wave.y) / H, wave.t * 620 * R, wave.k * (1 - wave.t / .8)] : [0, 0, 0, 0] });
        else { plain.fillStyle = '#0d1226'; plain.fillRect(0, 0, canvas.width, canvas.height); plain.drawImage(pic.A, 0, 0); plain.globalCompositeOperation = 'lighten'; plain.drawImage(pic.E, 0, 0); plain.globalCompositeOperation = 'source-over'; if (I) { const y = Y(I.y + I.level) * R, t = plain.createLinearGradient(0, y, 0, y + 260 * R); t.addColorStop(0, '#9dff6a88'); t.addColorStop(1, '#0a4a2a99'); plain.fillStyle = t; plain.fillRect(0, y, canvas.width, canvas.height); } }
      },
      // Map of a region with what has been seen. Secrets never appear on it, only a lost ship once its signal has been heard and what the Echo Sounder has marked; the lure of the Abismo shows them all.
      map(target, g, region, z = 1) {
        if (g.lane) { lane.map(target, rules.progress(g), g.lane.boss); return; }
        const x = target.getContext('2d'), w = rules.REGION_W; target.width = w * z / 2; target.height = rules.MAP_H * z / 2; x.fillStyle = '#0b0911'; x.fillRect(0, 0, target.width, target.height); const c = MATERIALS[data.STAGES[g.route[region]].stuff].map, q = z / 2, plot = (tx, ty, k, s) => { x.fillStyle = k; x.fillRect(Math.round((tx - region * w) * q - s / 2), Math.round(ty * q - s / 2), s, s); };
        for (let y = 0; y < rules.MAP_H; y += z > 1 ? 1 : 2) for (let i = 0; i < w; i += z > 1 ? 1 : 2) { const t = region * w + i; if (!seen[(y >> 2) * WIDE$2 + (t >> 2)]) continue; const n = y * rules.MAP_W + t, code = g.world.tiles[n]; if (code === rules.GATE) continue; x.fillStyle = code === rules.PANEL ? '#3f63c4' : code ? c : g.world.back[n] ? '#2b3150' : '#171a2c'; x.fillRect(Math.floor(i * q), Math.floor(y * q), Math.ceil(q), Math.ceil(q)); }
        for (const d of g.world.doors) if (!d.lair && d.region === region && seen[(Math.floor(d.y / rules.TILE) >> 2) * WIDE$2 + (Math.floor(d.x / rules.TILE) >> 2)]) { x.globalAlpha = d.open ? .3 : 1; x.fillStyle = data.DOORS[d.kind].c; const tx = d.x / rules.TILE - region * w, ty = d.y / rules.TILE, n = d.long / rules.TILE, t = 1.5 + 3 / z; d.flat ? x.fillRect((tx - t / 2) * q, (ty - n / 2) * q, t * q, n * q) : x.fillRect((tx - n / 2) * q, (ty - t / 2) * q, n * q, t * q); x.globalAlpha = 1; } for (const o of g.items) if ((o.kind === 'pass' || o.kind === 'console' && !o.lit) && seen[(Math.floor(o.y / rules.TILE) >> 2) * WIDE$2 + (Math.floor(o.x / rules.TILE) >> 2)]) plot(o.x / rules.TILE, o.y / rules.TILE, data.DOORS[o.kind].c, 3 + z);
        for (const o of g.items) if (['beacon', 'relay', 'capsule', 'shuttle', 'mast', 'probe', 'bomb'].includes(o.kind) && o.region === region) plot(o.x / rules.TILE, o.y / rules.TILE, o.lit ? '#2f6f86' : o.kind === 'shuttle' ? '#7dffb0' : '#5fdcff', 2 + z); else if ((g.ship === 'angler' || data.fifth(g.modules.radar) > 4 || data.fifth(g.modules.radar) > 2 && Math.hypot(o.x - g.player.x, o.y - g.player.y) < 700) && (o.secret || data.fifth(g.modules.radar) > 4 && o.kind === 'chest') && o.region === region) plot(o.x / rules.TILE, o.y / rules.TILE, '#ffcf6a', 2 + z); else if (o.kind === 'hulk' && o.heard && o.region === region && Math.floor(time * 3) % 3) plot(o.x / rules.TILE, o.y / rules.TILE, '#ffe08a', 3 + z); for (const f of g.foes) if (f.goal && f.region === region) plot(f.x / rules.TILE, f.y / rules.TILE, '#ffb23c', 2 + z); else if (f.kind === 'keeper') plot(f.x / rules.TILE, f.y / rules.TILE, '#ff5fd8', 4 + z); sounder.map(g, region, plot, 3 + z); if (g.tale) tales.map(g, region, plot, 3 + z); if (g.hauler?.region === region) plot(g.hauler.x / rules.TILE, g.hauler.y / rules.TILE, '#7dffb0', 3 + z); for (const o of g.portals) { plot(o.x / rules.TILE, o.y / rules.TILE, '#ffffff', 6 + z * 2); plot(o.x / rules.TILE, o.y / rules.TILE, rimOf(o), 4 + z * 2); } if (g.beast) plot(Math.max(region * w, Math.min((region + 1) * w - 2, g.beast.x / rules.TILE)), g.beast.y / rules.TILE, '#8dff5a', 6 + z); const b = rules.boss(g); if (b && Math.floor(b.region) === region) plot(b.x / rules.TILE, b.y / rules.TILE, '#ff4433', 4 + z); if (g.here === region) plot(g.player.x / rules.TILE, g.player.y / rules.TILE, '#ffffff', 2 + z);
      },
    };
    return view;
  }

  // All the drawings of the game, original, in the style of the VeilFarers 2D sprites. Everything faces right.
  const rnd = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // Crimson Skarrh: two long talons and a short central hull. `roll` opens one talon and closes the other.
  const skarrh = roll => {
    const talon = ['r2 6,4 11,1 22,0 36,4 55,11 42,11 26,9 10,9', 'r3 11,1 22,0 36,4 48,9 34,6 21,3 12,3', 'r1 7,9 7,7 25,7 44,11 26,9', 'k- 17,2 19,8', 'k- 29,3 30,8', 'n3* 13,5 14,5', 'r0# 21,5,5,1'];
    const engine = ['s1# 1,3,6,6', 's3# 2,3,4,1', 's2# 2,4,4,2', 'f# 0,4,1,4'];
    return [
      [{ dy: roll * -1 }, 'd1# 12,8,7,5', 'd2# 13,8,2,5'], [{ dy: roll * -1 }, 'd0# 12,18,7,5', 'd1# 13,18,2,5'],
      [{ sy: 1 - roll * .22, cy: 16 }, ...engine], [{ sy: 1 - roll * .22, cy: 16 }, ...talon],
      [{ flip: 32, sy: 1 + roll * .22, cy: 16 }, ...engine], [{ flip: 32, sy: 1 + roll * .22, cy: 16 }, ...talon],
      ['s1# 3,14,5,5', 's3# 4,14,3,1', 'f# 2,15,1,3'],
      ['r1 7,13 14,11 27,11 41,16 28,21 14,21 7,19', 'r2 8,13 14,11 27,11 38,15 9,16', 'r3 14,11 27,11 33,13 14,13', 'd1 24,12 31,13 37,16 26,16', 'c 26,13 31,14 34,15 27,15', 'w* 28,13 29,13', 'k- 19,12 18,20', 'r0# 11,18,6,1', 'a2* 22,18 24,18'],
    ];
  };
  function eater(f, w, h, R, arms, c) {
    const x = w / 2, y = h / 2, out = [], k = R / 17, r1 = v => +v.toFixed(1);
    for (let i = 0; i < arms; i++) { let a = i / arms * 6.2832 + .3, px = x + Math.cos(a) * R * .9, py = y + Math.sin(a) * R * .85; const base = [], top = []; for (let j = 0; j < 9; j++) { const q = (3.4 * (1 - j / 10)) * Math.sqrt(k); base.push(`${r1(px)},${r1(py)},${r1(q)},${r1(q)}`); top.push(`${r1(px - .4)},${r1(py - q * .4)},${r1(q * .55)},${r1(q * .45)}`); a += Math.sin(f * 1.5708 + i * 1.9 + j * .5) * .16; px += Math.cos(a) * 2.1 * k; py += Math.sin(a) * 2.1 * k; } out.push([`${c}1o ${base.join(' ')}`, `${c}2o ${top.join(' ')}`]); }
    const teeth = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.2832, p = (q, b) => `${r1(x + Math.cos(a + b) * q * R)},${r1(y + Math.sin(a + b) * q * R * .95)}`; return `n3 ${p(.64, -0.2)} ${p(.36, 0)} ${p(.64, .2)}`; });
    out.push([`${c}1o ${x},${y},${R},${R * .95}`, `${c}2o ${x - R * .06},${y - R * .1},${R * .9},${R * .82}`, `${c}3o ${x - R * .15},${y - R * .5},${R * .5},${R * .24}`, `r0o ${x},${y},${R * .7},${R * .66}`, `ko ${x},${y},${R * .6},${R * .56}`, ...teeth, `e#  ${Math.round(x - 1.5 * k)},${Math.round(y - 1.5 * k)},${Math.round(3 * k)},${Math.round(3 * k)}`.replace('  ', ' '), `y# ${Math.round(x - .5 * k)},${Math.round(y - .5 * k)},${Math.round(k)},${Math.round(k)}`]); return out;
  }
  const P$1 = {
    // Small and light: a dart, one plane of light and one of shadow.
    dart: () => [['s1# 1,7,4,5', 'm# 0,8,1,3'], ['g1 4,9 12,6 26,10 12,14 4,12', 'g2 4,9 12,6 26,10 6,10', 'g3 9,8 13,7 20,9'], ['g1 5,7 7,1 13,1 13,7', 'g3 7,1 13,1 12,3 8,3', 'o2# 8,4,4,1'], [{ flip: 20 }, 'g1 5,7 7,1 13,1 13,7'], ['e# 17,9,3,2', 'y* 18,9']],
    // Heavy gunboat with two block cannons, after the grey-green mech.
    fang: () => [['d1# 4,15,20,5', 'd2# 5,15,18,1', 'b2# 24,14,9,7', 'b3# 24,14,9,2', 'b1# 24,19,9,2', 'k- 28,14 28,20', 'e# 6,17,17,1'], ['s1# 1,7,5,8', 'm# 0,8,1,6'], ['g1 5,15 5,8 9,3 21,2 29,7 31,12 28,15', 'g2 5,10 9,3 21,2 28,7 20,8 7,11', 'g3 9,3 21,2 24,4 10,5', 'k- 15,3 14,14', 'g0# 6,13,22,2', 'e- 19,3 20,14', 'd0# 22,8,6,4', 'y# 24,9,3,2', 's3# 9,8,3,2']],
    // Predator: long nose, forward-swept wings.
    hunter: () => [['s1# 1,9,6,5', 'f# 0,10,1,3'], ['v0 8,8 4,1 14,1 26,8', 'v1 5,1 14,1 22,6 12,3', 'a2# 7,2,5,1'], [{ flip: 23 }, 'v0 8,8 4,1 14,1 26,8', 'v1 5,1 14,1 22,6 12,3'], ['v1 6,8 18,7 38,12 18,15 6,14', 'v2 6,8 18,7 36,11 8,11', 'v3 10,8 18,7 28,9 12,9', 'k- 14,8 13,14', 'a3 20,9 26,10 28,11 21,11', 'e# 31,11,3,1']],
    // Xiphos: a blade with a hilt.
    xiphos: () => [['s1# 1,9,5,7', 'c# 0,10,1,5'], ['a1 6,12 8,2 13,1 14,12', 'a2 8,2 13,1 13,5 9,5', 'a3# 9,2,3,1'], [{ flip: 25 }, 'a1 6,12 8,2 13,1 14,12', 'a2 8,2 13,1 13,5 9,5'], ['n1 5,10 16,8 44,12 44,13 16,17 5,15', 'n2 5,10 16,8 44,12 6,12', 'n3 12,9 16,8 34,11 14,10', 'k- 17,9 17,16', 'c# 11,11,4,3', 'w* 12,11', 'n0- 20,14 36,13']],
    // Krill: curved shell plates and legs.
    krill: f => [['t1- 16,20 13,26 9,27', 't1- 23,21 21,28 17,29', 't1- 30,21 30,28 27,29', 't1- 36,20 39,26 37,28'].map((s, i) => s.replace(/(\d+),(\d+)$/, (_, a, b) => +a + (i + f) % 2 * 2 + ',' + b)), ['t1- 44,10 50,5 55,6', 't1- 44,12 51,10 56,13'], ['t0 2,18 6,11 13,9 14,20 6,21', 't1 3,16 7,11 13,9 13,13', 'v2* 3,18 4,19'], ['t1 10,20 11,8 20,4 23,22', 't2 11,10 12,8 20,4 21,9', 't3- 13,8 19,5'], ['t1 20,22 20,5 30,3 33,22', 't2 20,8 21,5 30,3 31,8', 't3- 22,5 29,4'], ['t1 30,22 30,4 40,6 47,13 42,20', 't2 30,8 31,4 40,6 45,11', 't3- 32,5 39,7', 'k# 38,10,5,4', 'y# 39,11,3,2']],
    // Brood: three arms and one eye.
    brood: f => { const k = [0, 1, 0, -1][f]; return [[`p1- 13,8 18,${5 + k} 23,${7 - k}`, `p1- 13,9 18,${6 + k} 22,${8 - k}`], [`p1- 13,14 18,${17 - k} 23,${15 + k}`, `p1- 13,13 18,${16 - k} 22,${14 + k}`], [`p2- 14,11 20,${11 + k} 25,${11 - k}`], ['p1 2,11 5,6 11,4 16,7 17,11 16,15 11,18 5,16', 'p2 2,11 5,6 11,4 16,7 16,11', 'p3 6,7 11,5 14,7 8,8', 'k# 10,9,5,5', 'y# 11,10,3,3', 'e* 12,11']]; },
    // Star-Eater: a round maw with thick arms. The queen is the same animal, larger and crowned.
    eater: f => eater(f, 76, 60, 17, 9, 'o'), maw: f => [...eater(f, 132, 112, 36, 12, 'r'), ...[-1.95, -1.57, -1.19].map(a => { const x = 66 + Math.cos(a) * 34, y = 56 + Math.sin(a) * 33; return [`a2 ${x - 5},${y + 4} ${x + Math.cos(a) * 15},${y + Math.sin(a) * 15} ${x + 5},${y + 4}`, `a3 ${x - 5},${y + 4} ${x + Math.cos(a) * 15},${y + Math.sin(a) * 15} ${x - 1},${y + 4}`]; })],
    turret: () => [['s1# 3,14,14,5', 's2# 3,14,14,1', 'a2# 5,16,2,2 9,16,2,2 13,16,2,2'], ['s1 4,14 5,8 9,5 13,6 16,10 16,14', 's2 4,13 5,8 9,5 13,6 14,9', 's3- 7,7 10,6', 'e# 9,9,4,3', 'y* 10,10']],
    option: () => [['f# 0,6,2,2'], ['r1 3,4 5,0 9,0 11,5', 'r2# 5,0,4,2'], [{ flip: 14 }, 'r1 3,4 5,0 9,0 11,5'], ['s2 2,5 9,4 18,7 9,10 2,9', 's3 2,5 9,4 16,6 4,7', 'c# 9,6,3,1']],
    crate: () => [['a1# 2,3,18,14', 'a2# 3,4,16,5', 'a3# 3,4,16,1', 'a0# 3,14,16,2', 'k- 11,3 11,16', 'k# 8,8,7,5', 'w# 10,9,3,3', 'a3# 4,10,2,2 17,10,2,2']],
    chest: () => [['a1# 1,8,20,8', 'a2# 1,8,20,2', 'a0# 1,14,20,2'], ['a2 1,8 3,3 19,3 21,8', 'a3 3,3 19,3 20,5 2,5', 'k- 6,3 6,15', 'k- 15,3 15,15'], ['u3# 9,6,4,5', 'w# 10,7,1,2']],
    relic: f => [['p2 10,0 18,10 10,22 2,10', 'p3 10,0 10,10 2,10', 'c 10,3 10,10 5,10', 'p1 10,22 18,10 10,10', `w# ${f ? 7 : 6},7,2,2`, 'w* 12,12']],
    log: () => [['s1# 2,2,12,14', 's2# 2,2,12,2', 'k# 4,5,8,6', 'l- 5,6 10,6', 'l- 5,8 8,8', 'a2# 4,13,2,2', 'e# 10,13,2,2']],
    beacon: () => [['s1# 9,22,8,14', 's2# 9,22,2,14', 'd1 3,40 8,34 18,34 23,40', 'd2# 8,34,10,2'], ['s1 4,22 6,16 20,16 22,22', 's3# 6,16,14,1', 's2# 5,18,16,2'], ['d1# 7,3,12,13', 'k# 9,5,8,9'], ['s1 6,3 9,0 17,0 20,3', 's3# 9,0,8,1']],
    credit: f => [[`a2o 5,5,${[4, 3, 1.5, 3][f]},4`, `a3# ${[4, 4, 5, 4][f]},2,${f === 2 ? 1 : 2},5`]],
    shard: f => [[f ? 'c 4,0 8,4 4,8 0,4' : 'u3 4,0 8,4 4,8 0,4', 'w# 3,2,1,2']],
  };
  // Items: a round badge with a clear figure inside.
  const badge = (ramp, ...figure) => [[`${ramp}1o 9,9,8,8`, `${ramp}2o 9,8,8,7`, `${ramp}0o 9,9,6,6`], [{ bare: 1 }, ...figure]];
  Object.assign(P$1, {
    repair: () => badge('g', 'l# 7,4,4,10 4,7,10,4', 'w# 8,5,1,8'), magnet: () => badge('r', 'e# 4,4,3,8 11,4,3,8', 'e 4,9 14,9 12,14 6,14', 'r0# 7,8,4,2', 'w# 4,4,3,2 11,4,3,2'),
    overdrive: () => badge('a', 'y 10,3 5,10 9,10 7,15 13,8 9,8'), module: () => badge('u', 'c 9,3 14,8 11,8 11,14 7,14 7,8 4,8', 'w# 8,6,1,7'),
  });
  // Bosses.
  Object.assign(P$1, {
    kryx: () => [
      ['s1# 1,16,9,20', 's2# 2,17,6,3 2,27,6,3', 'f# 0,18,1,5 0,29,1,5'], ['b0 12,16 22,2 40,2 52,16', 'b1 22,2 40,2 46,9 20,9', 'b2# 23,3,16,2', 'k- 30,3 30,15'], [{ flip: 52 }, 'b0 12,16 22,2 40,2 52,16', 'b1 22,2 40,2 46,9 20,9', 'k- 30,3 30,15'],
      ['b1 8,14 34,10 70,12 112,22 124,27 108,34 70,41 30,41 8,37', 'b2 8,14 34,10 70,12 112,22 122,26 60,24 10,24', 'b3 14,14 34,10 70,12 98,19 66,16 32,14', 'b0 10,35 60,36 104,32 70,41 30,41 8,37', 'k- 24,12 22,40', 'k- 46,11 46,41', 'k- 72,12 74,40', 'k- 94,18 95,36', 'b0# 27,18,14,8', 'e# 29,20,10,1 29,23,10,1', 'o2 100,22 118,26 112,29 98,28', 'o3 100,22 114,25 100,24', 'a3# 52,28,3,2 58,28,3,2 64,28,3,2', 'b3# 12,18,5,2 12,30,5,2'],
      ['b1# 50,3,14,9', 'b2# 50,3,14,3', 'b3# 50,3,14,1', 'd2# 64,5,16,4', 'd3# 64,5,16,1', 'e# 53,7,4,2'], ['b1# 50,40,14,8', 'b2# 50,40,14,2', 'd2# 64,43,16,4', 'd3# 64,43,16,1', 'e# 53,43,4,2'], ['b1 74,13 80,5 92,8 96,18', 'b2 80,5 92,8 94,12 79,9', 'y# 85,9,5,2']],
    gloria: () => [
      ['s1# 1,20,10,26', 's2# 2,21,7,4 2,31,7,4', 'c# 0,22,1,6 0,34,1,6'], ['a1# 24,2,5,18', 'a2# 24,2,2,18', 'a3# 25,0,2,4'], ['a1# 38,6,5,14', 'a2# 38,6,2,14', 'a3# 39,4,2,3'], ['a1# 52,9,5,12', 'a2# 52,9,2,12'],
      ['n1 8,18 60,16 128,26 154,36 122,44 60,52 8,48', 'n2 8,18 60,16 128,26 150,35 70,32 10,32', 'n3 14,19 60,17 112,24 60,22 14,23', 'n0 10,46 70,44 128,39 122,44 60,52 8,48', 'k- 20,19 20,48', 'k- 48,18 48,51', 'k- 82,20 84,48', 'k- 108,24 109,45', 'a2 10,33 74,34 146,36 74,38 10,38', 'a3 10,33 74,34 140,36 74,35 10,34', 'a2 128,27 154,36 128,42', 'a3 128,27 150,35 130,34'],
      ['u1# 26,24,16,7', 'u3# 28,25,3,5 33,25,3,5 38,25,3,5', 'w* 28,25 33,25 38,25'], ['n1# 58,8,12,9', 'n2# 58,8,12,3', 'n3# 58,8,12,1', 's2# 70,10,13,3', 'e# 61,12,3,2'], ['n1# 88,14,11,8', 'n3# 88,14,11,1', 's2# 99,16,12,3', 'e# 91,18,3,2'], ['n1# 60,49,12,8', 'n2# 60,49,12,2', 's2# 72,52,13,3', 'e# 63,53,3,2'], ['n1# 90,44,11,7', 'n2# 90,44,11,2', 's2# 101,46,12,3']],
    kraken: f => {
      const t = f / 8 * 6.2832, out = [], arm = (ax, ay, a, len, bend, k, far) => { const suck = [], base = [], top = []; let x = ax, y = ay; for (let i = 0; i < len; i++) { const u = i / len, r = (far ? 4.6 : 5.6) * (1 - u) + .9; base.push(`${x.toFixed(1)},${y.toFixed(1)},${r.toFixed(1)},${r.toFixed(1)}`); top.push(`${x.toFixed(1)},${(y - r * .35).toFixed(1)},${(r * .62).toFixed(1)},${(r * .45).toFixed(1)}`); if (!far && i % 4 === 2 && u < .8) suck.push(`${Math.round(x)},${Math.round(y + r * .4)}`); a += bend * (.4 + u) + Math.sin(t + k + u * 4) * .05; x += Math.cos(a) * 2.6; y += Math.sin(a) * 2.6; } out.push(far ? ['p0o ' + base.join(' '), 'p1o ' + top.join(' ')] : ['p1o ' + base.join(' '), 'p2o ' + top.join(' '), 'v3* ' + suck.join(' ')]); };
      arm(84, 40, -0.9, 26, .045, 1, 1); arm(84, 84, .9, 26, -0.045, 2, 1); arm(88, 52, -0.3, 28, -0.03, 3, 1); arm(88, 72, .35, 28, .035, 4, 1);
      out.push(['p0o 50,62,48,38', 'p1o 50,60,46,35', 'p2o 47,53,40,26', 'p3o 42,43,25,11', 'p1- 26,46 40,40 58,38', 'p1- 20,58 36,52', 'v2# 30,64,4,3 40,70,5,3 52,74,4,3 26,74,3,2', 'v3# 31,64,2,1 41,70,3,1']);
      arm(86, 36, -0.75, 30, .06, 0); arm(86, 90, .75, 30, -0.06, 5); arm(92, 48, -0.1, 27, -0.055, 2); arm(92, 78, .1, 27, .055, 4); arm(95, 63, 0, 29, Math.sin(t) * .02, 1);
      out.push(['k 66,46 84,50 86,60 70,58', 'y 69,49 82,52 83,57 72,56', 'e# 77,51,3,6'], ['k 66,80 84,76 86,66 70,68', 'y 69,77 82,74 83,69 72,70', 'e# 77,69,3,6']); return out;
    },
    prosperity: () => [
      ['s1# 1,22,14,30', 's2# 2,23,11,5 2,34,11,5', 'd1# 0,24,1,8 0,38,1,8'], ['d1# 14,30,190,14', 'd2# 14,30,190,3', 'd0# 14,41,190,3'],
      ...[20, 56, 92, 128].flatMap((x, i) => [[`${'gob'[i % 3]}1# ${x},10,32,20`, `${'gob'[i % 3]}2# ${x},10,32,7`, `${'gob'[i % 3]}3# ${x},10,32,2`, `k- ${x + 8},11 ${x + 8},29`, `k- ${x + 16},11 ${x + 16},29`, `k- ${x + 24},11 ${x + 24},29`], [`${'sgo'[i % 3]}1# ${x},44,32,18`, `${'sgo'[i % 3]}2# ${x},44,32,3`, `k- ${x + 10},45 ${x + 10},61`, `k- ${x + 21},45 ${x + 21},61`]]),
      ['s1 164,14 190,10 216,20 236,34 236,42 214,54 164,54', 's2 164,14 190,10 216,20 236,34 200,30 164,30', 's3 168,14 190,10 212,18 188,14', 'k- 184,12 184,53', 'k- 206,16 206,53', 'd0 212,24 228,33 212,33', 'u2 213,26 224,32 213,32', 'y# 170,38,4,2 177,38,4,2 190,38,4,2 197,38,4,2', 's0 164,50 216,50 214,54 164,54', 'o2# 164,44,40,2'], ['s1# 186,3,3,8', 'e# 186,1,3,2']],
  });
  const SIZES = { dart: [28, 20], fang: [36, 23], hunter: [42, 23], xiphos: [47, 25], krill: [58, 31, 2], brood: [27, 22, 4], eater: [76, 60, 4], maw: [132, 112, 4], turret: [20, 20], option: [20, 14], crate: [22, 20], chest: [22, 18], relic: [20, 23, 2], log: [16, 18], beacon: [26, 42], credit: [10, 10, 4], shard: [9, 9, 2], repair: [18, 18], magnet: [18, 18], overdrive: [18, 18], module: [18, 18], kryx: [128, 52], gloria: [156, 60], kraken: [178, 124, 8], prosperity: [240, 64] };

  // Rocks: a rough polygon cut into light, middle and shadow planes; `turn` gives each frame.
  function rock(size, seed, turn) {
    const r = rnd(seed), n = 13, c = size / 2, pts = Array.from({ length: n }, (_, i) => [i / n * 6.2832 + turn, (c - 1.5) * (.74 + r() * .26)]), at = (k, m = 1, x = 0, y = 0) => pts.map(([a, q]) => `${(c + x + Math.cos(a) * q * m * k).toFixed(1)},${(c + y + Math.sin(a) * q * m * k).toFixed(1)}`).join(' ');
    const holes = Array.from({ length: size > 30 ? 3 : 1 }, (_, j) => { const a = j * 2.1 + seed + turn, q = c * .42, z = size * .085; return [c + Math.cos(a) * q, c + Math.sin(a) * q, z]; }), f = v => v.toFixed(1);
    return draw(size, size, [['b0 ' + at(1), 'b1 ' + at(.88, 1, -size * .045, -size * .055), 'b2 ' + at(.6, 1, -size * .12, -size * .15), ...holes.flatMap(([x, y, z]) => [`b3o ${f(x + .8)},${f(y + 1)},${f(z)},${f(z)}`, `b0o ${f(x)},${f(y)},${f(z)},${f(z)}`])]], { rocky: true });
  }
  function createSprites() {
    const S = {}, pack = frames => ({ w: frames[0].w, h: frames[0].h, right: frames, left: frames.map(mirror), hit: frames.map(white), hitLeft: frames.map(f => mirror(white(f))) });
    S.player = pack([...[-1, 0, 1].map(r => draw(57, 33, skarrh(r))), ...[.7, .35].map(sx => draw(57, 33, skarrh(0), { sx }))]);
    for (const [name, [w, h, n = 1]] of Object.entries(SIZES)) S[name] = pack(Array.from({ length: n }, (_, f) => draw(w, h, P$1[name](f))));
    S.rock = pack(Array.from({ length: 8 }, (_, i) => rock(20, 5, i / 8 * 6.2832))); S.boulder = pack(Array.from({ length: 12 }, (_, i) => rock(46, 9, i / 12 * 6.2832)));
    return S;
  }

  // Life for the drawings that come in one single picture: the picture itself is bent round some joints, so its wings beat, its jaws open and its legs walk.
  // Nothing is drawn again and nothing grows: each frame is the same drawing, in the same size, with those zones turned.
  // A joint: [x and y of its hinge, x and y of its tip, half its width over its length, how far it turns (radians), how, moment of the cycle, beats per cycle].
  // All in fractions of the picture. How: `swing` goes to both sides; `beat` is a wing, that also shortens as it comes towards the eye; `jaw` only opens, from the drawing outwards; `bend` curls, more towards its tip.
  const smooth = (a, b, v) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
  const SOFT = .72; // of what the table says: a wing that turns more than this tears from its body
  function angleOf([, , , , , amp, how, at = 0, times = 1], u) { if (how === 'beat') amp *= SOFT; const q = (u * times + at) * 6.2832; return how === 'jaw' ? amp * (.5 - .5 * Math.cos(q)) : amp * Math.sin(q); }
  // Where each point of the frame comes from. Joints one after another, from the last to the first.
  function source(joints, u, w, h) {
    const list = joints.map(j => { const [x, y, tx, ty, wide, , how, at = 0, times = 1] = j, px = x * w, py = y * h, dx = tx * w - px, dy = ty * h - py, long = Math.hypot(dx, dy); return { px, py, cx: dx / long, cy: dy / long, long, half: wide * long, a: angleOf(j, u), how, j, q: (u * times + at) * 6.2832 }; });
    const held = (b, dx, dy) => { const s = (dx * b.cx + dy * b.cy) / b.long, t = Math.abs(dy * b.cx - dx * b.cy) / (b.how === 'beat' ? b.half * (.7 + .75 * Math.max(0, Math.min(1.2, s))) : b.half); return s <= 0 || t >= 1 ? 0 : smooth(0, .3, s) * (1 - smooth(.72, 1, t)) * (1 - smooth(1.18, 1.4, s)); };
    return (x, y, out) => {
      for (let i = list.length - 1; i >= 0; i--) {
        const b = list[i], dx = x - b.px, dy = y - b.py; let a = b.a; if (b.how === 'bend') { const s = Math.max(0, Math.min(1.2, (dx * b.cx + dy * b.cy) / b.long)); a = b.j[5] * Math.sin(b.q - s * 3.6) * s; }
        let c = Math.cos(-a), n = Math.sin(-a), k = held(b, dx * c - dy * n, dx * n + dy * c); if (k <= 0) continue; if (k < 1) { c = Math.cos(-a * k); n = Math.sin(-a * k); }
        let u2 = dx * c - dy * n, v2 = dx * n + dy * c; if (b.how === 'beat') { const s = u2 * b.cx + v2 * b.cy, more = s * (1 / (1 - .22 * k * (.5 + .5 * Math.sin(b.q + 1.1))) - 1); u2 += more * b.cx; v2 += more * b.cy; } x = b.px + u2; y = b.py + v2;
      }
      out[0] = x; out[1] = y;
    };
  }
  // The picture with its joints at the moment `u` (0 to 1) of the cycle. `pad`: room around it for what goes out, in pixels.
  function pose(r, joints, u, pad) {
    const w = r.a.width, h = r.a.height, W = w + pad * 2, H = h + pad * 2, from = source(joints, u, w, h), n = W * H, X = new Float32Array(n), Y = new Float32Array(n), p = [0, 0];
    // The way of each point is worked out every four pixels, and between them it is a straight line.
    const G = 4, gw = Math.ceil(W / G) + 2, gh = Math.ceil(H / G) + 2, gx = new Float32Array(gw * gh), gy = new Float32Array(gw * gh); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { from(i * G - pad, j * G - pad, p); gx[j * gw + i] = p[0]; gy[j * gw + i] = p[1]; }
    for (let y = 0; y < H; y++) { const j = y >> 2, v = (y & 3) / G; for (let x = 0; x < W; x++) { const i = x >> 2, t = (x & 3) / G, k = j * gw + i, o = y * W + x; X[o] = (gx[k] * (1 - t) + gx[k + 1] * t) * (1 - v) + (gx[k + gw] * (1 - t) + gx[k + gw + 1] * t) * v; Y[o] = (gy[k] * (1 - t) + gy[k + 1] * t) * (1 - v) + (gy[k + gw] * (1 - t) + gy[k + gw + 1] * t) * v; } }
    const layer = c => {
      const src = c.getContext('2d').getImageData(0, 0, w, h).data, s32 = new Uint32Array(src.buffer), to = canvas(W, H), k = to.getContext('2d'), img = k.createImageData(W, H), d = img.data, d32 = new Uint32Array(d.buffer);
      for (let o = 0; o < n; o++) {
        const x = X[o], y = Y[o]; if (!(x > -1 && y > -1 && x < w && y < h)) continue; const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
        if (fx < .004 && fy < .004) { if (x0 >= 0 && y0 >= 0) d32[o] = s32[y0 * w + x0]; continue; }
        let A = 0, R = 0, G2 = 0, B = 0; for (let q = 0; q < 4; q++) { const xx = x0 + (q & 1), yy = y0 + (q >> 1); if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const i = (yy * w + xx) * 4, z = (q & 1 ? fx : 1 - fx) * (q >> 1 ? fy : 1 - fy) * src[i + 3]; A += z; R += z * src[i]; G2 += z * src[i + 1]; B += z * src[i + 2]; }
        if (A > .5) { const i = o * 4; d[i] = R / A; d[i + 1] = G2 / A; d[i + 2] = B / A; d[i + 3] = A; }
      } k.putImageData(img, 0, 0); return to;
    };
    return tidy({ a: layer(r.a), n: layer(r.n), e: layer(r.e) }, r);
  }
  // What the turn has left loose: crumbs that were part of the body in the drawing.
  function tidy(o, r) {
    const loose = c => { const w = c.width, h = c.height, k = c.getContext('2d', { willReadFrequently: true }), d = k.getImageData(0, 0, w, h).data, seen = new Uint8Array(w * h), out = [], stack = []; let all = 0; for (let i = 0; i < w * h; i++) { if (seen[i] || d[i * 4 + 3] < 24) continue; const list = []; stack.push(i); seen[i] = 1; while (stack.length) { const q = stack.pop(), x = q % w; list.push(q); for (let v = -w; v <= w; v += w) for (let u = -1; u < 2; u++) { const t = q + u + v; if (x + u < 0 || x + u >= w || t < 0 || t >= w * h || seen[t] || d[t * 4 + 3] < 24) continue; seen[t] = 1; stack.push(t); } } all += list.length; out.push(list); } return { all, out }; };
    if (r.bits == null) r.bits = Math.max(0, ...loose(r.a).out.map(l => l.length).sort((a, b) => b - a).slice(1, 2)); // the largest piece that already came loose in the drawing
    const { all, out } = loose(o.a), away = out.filter(l => l.length < all * .03 && (!r.bits || l.length < all * .012)); if (!away.length) return o; const w = o.a.width, h = o.a.height;
    for (const q of ['a', 'n', 'e']) { const k = o[q].getContext('2d'), img = k.getImageData(0, 0, w, h), d = new Uint32Array(img.data.buffer); for (const l of away) for (const i of l) for (const t of [i, i - 1, i + 1, i - w, i + w]) if (t >= 0 && t < d.length && (t === i || (d[t] >>> 24) < 24)) d[t] = 0; k.putImageData(img, 0, 0); } return o;
  }
  const roomFor = r => Math.ceil(Math.max(r.a.width, r.a.height) * .07);
  // The whole cycle of a small one. `z`: how much wider the frame is than the drawing.
  function alive(r, joints, n = 8) { const pad = roomFor(r); return { frames: Array.from({ length: n }, (_, i) => pose(r, joints, i / n, pad)), z: (r.a.width + pad * 2) / r.a.width }; }

  // ── The joints of each one ──
  const legs = (list, amp = .16) => list.map(([x, y, tx, ty, w = .3], i) => [x, y, tx, ty, w, amp, 'swing', i * .37 % 1, 1]);
  const JOINTS = {
    // Creatures of the Veil and insects.
    wasp: [[.45, .45, .97, .07, .22, .3, 'beat', 0, 3], [.47, .48, 1, .44, .16, .24, 'beat', .1, 3], [.42, .42, .06, .04, .24, -0.3, 'beat', 0, 3], [.36, .46, .04, .32, .2, -0.24, 'beat', .1, 3], [.6, .6, .72, .95, .5, .1, 'swing', .2], [.36, .72, .06, 1, .35, .12, 'swing', .5]],
    mosquito: [[.5, .45, .95, .06, .22, .3, 'beat', 0, 3], [.5, .48, .97, .42, .16, .24, 'beat', .1, 3], [.46, .42, .4, .02, .22, -0.26, 'beat', 0, 3], [.58, .55, .72, .97, .45, .16, 'swing', .2], [.32, .62, .04, .98, .3, .1, 'swing', .6]],
    beetle: [[.42, .5, .98, .16, .22, .22, 'beat', 0, 3], [.44, .4, .72, .02, .26, .26, 'beat', .12, 3], ...legs([[.55, .6, .72, .95], [.68, .55, .95, .92], [.62, .6, .84, 1]], .14), [.3, .55, .02, .72, .3, .07, 'swing', .5]],
    mechabug: [[.5, .45, .98, .14, .24, .26, 'beat', 0, 3], [.52, .5, 1, .44, .16, .2, 'beat', .1, 3], [.42, .4, .4, .02, .24, -0.26, 'beat', 0, 3], ...legs([[.3, .65, .04, .78], [.45, .7, .5, 1], [.62, .6, .84, .92]], .16)],
    parasite: [[.45, .4, .62, 0, .4, .2, 'swing', 0], [.45, .6, .6, 1, .4, -0.2, 'swing', 0]],
    finned: [[.45, .4, .97, .05, .28, .16, 'swing', 0], [.45, .6, .97, .97, .28, -0.16, 'swing', 0], [.3, .35, .55, .02, .3, .08, 'swing', .3], [.3, .65, .48, .95, .3, -0.08, 'swing', .3]],
    carapace: [[.62, .66, .38, .97, .5, .3, 'jaw', 0], [.3, .6, .04, .72, .42, -0.2, 'jaw', .15], [.72, .32, .98, .72, .5, .1, 'swing', .4], ...legs([[.5, .62, .4, .84]], .12)],
    brooder: [[.32, .5, .2, .72, .7, .14, 'jaw', 0], [.62, .3, .98, .3, .32, .1, 'bend', .1], [.7, .6, .98, .82, .3, .16, 'bend', .4], [.4, .75, .3, 1, .5, .2, 'swing', .2], [.55, .72, .62, 1, .5, .18, 'swing', .6], [.2, .68, .02, .85, .4, .2, 'bend', .3]],
    bioturret: [[.62, .55, .84, 1, .4, .16, 'bend', 0]],
    spores: [[.5, .95, .5, .05, 1.2, .045, 'swing', 0]],
    reaper: [[.4, .35, 1, .1, .2, .09, 'swing', 0], [.4, .7, .98, .72, .24, -0.1, 'swing', 0], [.35, .28, .02, .22, .22, -0.07, 'swing', .4], [.35, .68, .02, .72, .22, .07, 'swing', .4]],
    behemoth: [[.18, .45, .03, .78, .7, .22, 'jaw', 0], [.55, .5, 1, .5, .3, .07, 'bend', 0], [.5, .3, .6, 0, .5, .12, 'swing', .3], [.5, .7, .58, 1, .5, -0.12, 'swing', .3]],
    leviathan: [[.16, .45, .02, .85, .7, .24, 'jaw', 0], [.35, .5, 1, .5, .26, .09, 'bend', 0]],
    swarmer: [[.35, .5, 1, .2, .3, .2, 'bend', 0], [.35, .55, 1, .55, .2, .2, 'bend', .25], [.35, .65, .75, .98, .3, .2, 'bend', .5]],
    weaver: [[.38, .5, 1, .12, .2, .14, 'bend', 0], [.38, .5, 1, .5, .13, .14, 'bend', .3], [.38, .55, .95, .95, .22, .14, 'bend', .6]],
    xiphos: [[.32, .5, .12, .9, .62, .24, 'jaw', 0], [.5, .3, .8, .02, .3, .2, 'bend', .1], [.5, .5, 1, .42, .26, .16, 'bend', .4], [.45, .75, .85, .82, .3, .2, 'bend', .7]],
    // Those of each place.
    rasp: [[.35, .55, 1, .5, .4, .2, 'bend', 0], [.2, .5, .02, .5, 1.6, .05, 'swing', .5, 2]],
    bonemaw: [[.42, .55, .04, .92, .42, -0.26, 'jaw', 0], [.42, .45, .02, .4, .4, .09, 'jaw', 0], [.5, .5, 1, .5, .55, .12, 'bend', .2]],
    hatchery: [[.25, .55, .03, .9, .5, -0.18, 'jaw', 0], [.8, .5, 1, .8, .5, .12, 'swing', .3], [.55, 1, .55, .5, 1, .05, 'swing', .5]],
    shardling: [[.45, .5, 1, .5, .5, .2, 'bend', 0], [.45, .45, .64, .02, .4, .16, 'swing', .3], [.42, .6, .58, 1, .4, -0.16, 'swing', .3]],
    iris: [[.38, .45, 1, .12, .26, .16, 'bend', 0], [.38, .5, 1, .42, .16, .16, 'bend', .25], [.38, .6, .9, .95, .26, .16, 'bend', .5], [.2, .4, .5, .03, .3, .07, 'swing', .2], [.2, .6, .34, .98, .4, -0.07, 'swing', .2]],
    geode: [[.32, .62, .05, .97, .45, -0.2, 'jaw', 0], [.32, .5, .02, .35, .4, .07, 'jaw', 0], [.52, .4, .9, .05, .4, .07, 'swing', .3], [.55, .6, .74, 1, .35, -0.1, 'swing', .3], [.55, .55, 1, .6, .25, .08, 'swing', .6]],
    shears: [[.4, .35, .02, .75, .24, .17, 'jaw', 0], [.38, .55, .04, 1, .22, -0.17, 'jaw', 0], [.5, .5, 1, .6, .5, .13, 'bend', .2], ...legs([[.45, .6, .42, .95], [.58, .6, .6, .98], [.7, .6, .72, .95]], .2)],
    glider: [[.38, .55, .55, 0, .5, .16, 'swing', 0], [.3, .55, .36, 1, .6, -0.2, 'swing', .1], [.55, .6, 1, .6, .2, .12, 'bend', .4]],
    iceberg: [[.6, .5, 1, .5, .4, .16, 'bend', 0], [.42, .6, .55, 1, .5, .22, 'swing', .2], [.25, .6, .05, .7, .4, -0.06, 'jaw', 0]],
    briar: [[.5, .45, .9, .05, .3, .22, 'beat', 0, 2], [.5, .6, .95, .97, .3, -0.22, 'beat', 0, 2], [.55, .55, 1, .55, .12, .12, 'bend', .3]],
    flytrap: [[.42, .5, .02, .12, .4, .2, 'jaw', 0], [.42, .55, .02, .82, .4, -0.22, 'jaw', 0], [.5, .5, 1, .45, .5, .13, 'bend', .2]],
    orchard: [[.45, .3, .02, .3, .36, -0.13, 'beat', 0], [.55, .3, .98, .3, .36, .13, 'beat', 0], [.45, .6, .4, 1, .5, .13, 'bend', .2], [.7, .4, .78, .85, .5, .12, 'swing', .5], [.27, .35, .22, .8, .5, -0.12, 'swing', .4]],
    horus: [[.45, .4, 1, .1, .22, .12, 'swing', 0], [.45, .5, 1, .4, .16, .1, 'swing', .1], [.45, .6, .98, .75, .24, -0.12, 'swing', .1], [.3, .5, .04, .72, .5, .08, 'jaw', .3]],
    lancet: [[.52, .5, .95, .04, .2, .24, 'beat', 0, 3], [.5, .48, .72, .02, .26, .28, 'beat', .12, 3], [.62, .62, 1, .78, .4, .1, 'swing', .2], ...legs([[.5, .7, .4, .98], [.6, .72, .62, 1], [.68, .72, .78, 1]], .16)],
    sickle: [[.55, .4, .98, .15, .2, .22, 'beat', 0, 3], [.55, .38, .84, 0, .2, .26, 'beat', .1, 3], [.3, .45, .02, .85, .42, .22, 'jaw', 0], [.34, .5, .16, 1, .4, .3, 'jaw', .2], ...legs([[.5, .55, .42, .98], [.55, .55, .6, 1], [.62, .55, .9, .98]], .1), [.6, .48, 1, .68, .28, .06, 'swing', .4]],
    horn: [[.38, .5, .02, .25, .5, .1, 'swing', 0], [.62, .5, .99, .62, .24, .16, 'beat', 0, 3], [.55, .5, .7, 0, .9, .05, 'swing', .5], ...legs([[.35, .7, .28, .95], [.5, .7, .5, 1], [.62, .7, .74, .95]], .18)],
    urchin: [[.68, .5, 1, .55, .7, .22, 'swing', 0], [.68, .35, .86, .12, .5, .18, 'swing', .2], [.55, .75, .65, .96, .6, -0.18, 'swing', .2], [.14, .68, 0, .72, .8, -0.14, 'jaw', .4]],
    lure: [[.38, .62, .14, .88, .5, -0.24, 'jaw', 0], [.62, .5, 1, .55, .5, .2, 'swing', .2], [.4, .05, .02, .36, .42, .1, 'swing', .5], [.68, .28, .82, .05, .5, .14, 'swing', .4], [.58, .72, .66, .98, .5, -0.18, 'swing', .4]],
    helix: [[.55, .4, .06, .15, .24, .13, 'bend', 0], [.55, .5, .02, .45, .2, .13, 'bend', .25], [.55, .65, .02, .85, .26, .13, 'bend', .5], [.6, .7, .38, .98, .4, .12, 'swing', .6]],
  };

  // The large bosses are puppets: their picture is cut along its own joints and each piece moves by itself, hung from the one before (arm, claw, finger).
  // Nothing is drawn again: at rest, the pieces put together are the author's picture, pixel by pixel. What is cut, and how it moves, is in limbs.js.
  const TAU = Math.PI * 2, KEYS = ['a', 'n', 'e'], frac = v => v - Math.floor(v), ease = v => v * v * (3 - 2 * v);
  const inside = (poly, x, y) => { let odd = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) odd = !odd; } return odd; };
  // Matrices: [a, b, c, d, e, f], as the canvas has them.
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const put = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]], turned = (a, [x, y], [u, v] = [x, y], z = 1) => { const c = Math.cos(a) * z, s = Math.sin(a) * z; return [c, s, -s, c, u - c * x + s * y, v - s * x - c * y]; }, STILL = [1, 0, 0, 1, 0, 0];

  // Cuts the picture. Each pixel goes to the first piece of the list that claims it; the disc of a hinge stays in both sides, so that no gap opens.
  function carve(r, limbs) {
    const w = r.a.width, h = r.a.height, px = ([x, y]) => [x * w / 100, y * h / 100], owner = new Uint8Array(w * h), data = KEYS.map(q => r[q].getContext('2d').getImageData(0, 0, w, h).data), solid = i => data[0][i * 4 + 3] || data[2][i * 4 + 3];
    const parts = limbs.map(l => ({ ...l, at: px(l.at), to: l.to && px(l.to), R: (l.r || 0) * w / 100, poly: l.cut?.map(px), ball: l.ball && [...px(l.ball), l.ball[2] * w / 100] })), ids = new Map(parts.map((p, i) => [p.id, i + 1])), list = parts.map(() => []), rest = new Uint8Array(w * h);
    const each = (x0, y0, x1, y1, f) => { for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, y1); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(w, x1); x++) f(x, y, y * w + x); };
    parts.forEach((p, n) => { const box = p.ball ? [p.ball[0] - p.ball[2], p.ball[1] - p.ball[2], p.ball[0] + p.ball[2], p.ball[1] + p.ball[2]] : [Math.min(...p.poly.map(q => q[0])), Math.min(...p.poly.map(q => q[1])), Math.max(...p.poly.map(q => q[0])), Math.max(...p.poly.map(q => q[1]))]; each(...box, (x, y, i) => { if (owner[i] || !solid(i) || !(p.ball ? (x + .5 - p.ball[0]) ** 2 + (y + .5 - p.ball[1]) ** 2 < p.ball[2] ** 2 : inside(p.poly, x + .5, y + .5))) return; owner[i] = n + 1; list[n].push(i); if (p.keep) (p.on ? list[ids.get(p.on) - 1] : null)?.push(i) ?? (rest[i] = 1); }); });
    // Splinters that a cut has left loose go with the piece they touch.
    let all = 0; for (let i = 0; i < w * h; i++) if (solid(i)) all++; const seen = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (seen[i] || owner[i] || !solid(i)) continue; const bit = [i], near = new Map(); seen[i] = 1; for (let q = 0; q < bit.length; q++) { const x = bit[q] % w; for (const [u, v] of [[-1, 0], [1, 0], [0, -w], [0, w]]) { const t = bit[q] + u + v; if (x + u < 0 || x + u >= w || t < 0 || t >= w * h || !solid(t)) continue; if (owner[t]) near.set(owner[t], (near.get(owner[t]) || 0) + 1); else if (!seen[t]) { seen[t] = 1; bit.push(t); } } } if (bit.length > all * .02 || !near.size) continue; const to = [...near].sort((a, b) => b[1] - a[1])[0][0]; for (const t of bit) { owner[t] = to; list[to - 1].push(t); } }
    parts.forEach((p, n) => { if (!p.R) return; const up = p.on ? ids.get(p.on) : 0; each(p.at[0] - p.R, p.at[1] - p.R, p.at[0] + p.R, p.at[1] + p.R, (x, y, i) => { if (!solid(i) || (x + .5 - p.at[0]) ** 2 + (y + .5 - p.at[1]) ** 2 >= p.R ** 2) return; if (owner[i] === n + 1) up ? list[up - 1].push(i) : rest[i] = 1; else if (owner[i] === up) list[n].push(i); }); });
    parts.forEach((p, n) => { const lap = p.lap?.map(px); if (lap) for (let i = 0; i < w * h; i++) if (!owner[i] && solid(i) && inside(lap, i % w + .5, (i / w | 0) + .5)) list[n].push(i); });
    // What a piece uncovers when it moves goes on with what is round it, from its edge inwards.
    const heal = all => { const left = new Set(all); let ring = all; while (left.size) { const now = []; for (const i of ring) { if (!left.has(i)) continue; const sum = data.map(() => [0, 0, 0, 0]); let n = 0; for (let v = -3; v < 4; v++) for (let u = -3; u < 4; u++) { const t = i + v * w + u; if (t < 0 || t >= w * h || left.has(t) || !solid(t)) continue; n++; data.forEach((d, k) => { for (let q = 0; q < 4; q++) sum[k][q] += d[t * 4 + q]; }); } if (n > 9) now.push([i, sum, n]); } if (!now.length) break; for (const [i, sum, n] of now) { left.delete(i); rest[i] = 1; data.forEach((d, k) => { for (let q = 0; q < 4; q++) d[i * 4 + q] = sum[k][q] / n; }); } ring = [...left]; } };
    const sheet = all => { let x0 = w, y0 = h, x1 = 0, y1 = 0; for (const i of all) { const x = i % w, y = i / w | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) return null; const W = x1 - x0 + 3, H = y1 - y0 + 3, o = { x: x0 - 1, y: y0 - 1, w: W, h: H }; KEYS.forEach((q, k) => { const c = o[q] = canvas(W, H), t = c.getContext('2d'), img = t.createImageData(W, H), from = new Uint32Array(data[k].buffer), d = new Uint32Array(img.data.buffer); for (const i of all) d[((i / w | 0) - y0 + 1) * W + i % w - x0 + 1] = from[i]; t.putImageData(img, 0, 0); }); return o; };
    parts.forEach((p, n) => { p.pic = sheet(list[n]); delete p.poly; }); parts.forEach((p, n) => p.fill && heal(list[n]));
    const trunk = []; for (let i = 0; i < w * h; i++) if ((!owner[i] || rest[i]) && solid(i)) trunk.push(i);
    return { parts, ids, trunk: sheet(trunk), w, h };
  }
  // How far each one has gone, now: angle, displacement (in hundredths of the width), size and light.
  const WAYS = {
    swing: (t, [amp, every, at = 0]) => ({ a: amp * Math.sin((t / every + at) * TAU) }), jaw: (t, [amp, every, at = 0]) => ({ a: amp * (.5 - .5 * Math.cos((t / every + at) * TAU)) }), spin: (t, [turns, every]) => ({ a: t / every * TAU * turns }),
    // Opens little by little, waits and shuts at once.
    snap: (t, [amp, every, at = 0]) => { const u = frac(t / every + at); return { a: amp * (u < .55 ? ease(u / .55) : u < .72 ? 1 + .06 * Math.sin(u * 180) : u < .78 ? 1 - (u - .72) / .06 : 0) }; },
    // Goes out at once and comes back slowly.
    shoot: (t, [dx, dy, every, at = 0]) => { const u = frac(t / every + at), k = u < .06 ? u / .06 : u < .2 ? 1 : 1 - ease((u - .2) / .8); return { x: dx * k, y: dy * k }; }, slide: (t, [dx, dy, every, at = 0]) => { const k = .5 - .5 * Math.cos((t / every + at) * TAU); return { x: dx * k, y: dy * k }; },
    float: (t, [far, amp, every, at = 0]) => { const q = (t / every + at) * TAU; return { x: far * .5 * Math.cos(q * .7 + 1), y: far * Math.sin(q), a: amp * Math.sin(q * .8 + 2) }; }, drill: (t, [far, every]) => ({ x: far * Math.sin(t / every * TAU), y: far * .35 * Math.sin(t / every * 2.7 * TAU) }),
    // The arms and the claws of the Mantis. Its owner says how far the arms are stretched (`reach`) and how far each claw is from its nose (`open`); at rest they breathe and snap by themselves.
    arm: (t, [most, amp, every, at], pose) => { const k = pose.reach || 0; return { a: most * k + amp * (1 - k) * Math.sin((t / every + at) * TAU) }; }, claw: (t, [side, lean, most, amp, every, at], pose) => { const k = pose.reach || 0; return { a: k * (side * ((pose.open || 0) + lean) - most) + (1 - k) * WAYS.snap(t, [amp, every, at]).a }; },
    // As far as its owner says, from 0 to 1: it turns, or it is seen shorter and shorter, as something that comes towards us.
    gape: (t, [amp], pose) => ({ a: amp * pose }), fold: (t, [least], pose) => ({ tall: 1 + (least - 1) * pose }),
    spark: (t, [every, at = 0]) => { const u = frac(t / every + at); return { light: u > .72 ? 0 : .55 + .45 * Math.sin(t * 61 + at * 9) * Math.sin(t * 37) }; }, pulse: (t, [amp, every, at = 0]) => { const u = frac(t / every + at), k = Math.exp(-((u - .12) ** 2) / .004) + .6 * Math.exp(-((u - .34) ** 2) / .006); return { z: 1 - amp * (1 - Math.min(1, k)) }; },
  };
  // Draws it round the middle of the picture. `k`: units per pixel. `aim`: where its guns look, in the units of the picture.
  function perform(ctx, s, time, k, keys, aim, pose = 0) {
    const { parts, ids, w, h } = s, mats = [], S = w / 100;
    const matOf = n => mats[n] ||= (() => {
      const p = parts[n], up = p.on ? matOf(ids.get(p.on) - 1) : STILL, [way, ...go] = p.go || []; p.light = 1;
      // A piston: its cylinder looks at the end of its rod, and its rod at the root of the cylinder.
      if (way === 'cylinder' || way === 'rod') { const far = put(matOf(ids.get(p.tip) - 1), p.to), near = put(p.on ? up : STILL, p.at), was = Math.atan2(p.to[1] - p.at[1], p.to[0] - p.at[0]), now = Math.atan2(far[1] - near[1], far[0] - near[0]); p.gap = Math.hypot(far[0] - near[0], far[1] - near[1]) - Math.hypot(p.to[0] - p.at[0], p.to[1] - p.at[1]); return way === 'cylinder' ? turned(now - was, p.at, near) : turned(now - was, p.to, far); }
      if (way === 'aim') { const [most] = go, want = aim ? Math.max(-most, Math.min(most, Math.atan2(aim[1] - p.at[1] + h / 2, aim[0] - p.at[0] + w / 2))) : most * .5 * Math.sin(time * .9 + n); p.eye = (p.eye ?? 0) + (want - (p.eye ?? 0)) * .07; return mul(up, turned(p.eye, p.at)); }
      const { a = 0, x = 0, y = 0, z = 1, light = 1, tall = 1 } = way ? WAYS[way](time, go, pose) : {}; p.light = light; const m = mul(up, turned(a, p.at, [p.at[0] + x * S, p.at[1] + y * S], z)); return tall === 1 ? m : mul(m, [1, 0, 0, tall, 0, p.at[1] * (1 - tall)]);
    })();
    const show = (o, m, light = 1, slice) => { if (!o || light <= 0) return; for (const q of keys) { const c = ctx[q]; c.save(); c.transform(k, 0, 0, k, 0, 0); c.transform(m[0], m[1], m[2], m[3], m[4] - w / 2, m[5] - h / 2); if (light < 1) c.globalAlpha *= light; slice ? c.drawImage(o[q], slice[0], 0, slice[1], o.h, o.x + slice[0], o.y, slice[1], o.h) : c.drawImage(o[q], o.x, o.y); c.restore(); } };
    const one = (p, n) => { const m = matOf(n); if (p.echo) { const [x, y] = p.echo; show(p.pic, mul(m, [1, 0, 0, 1, x * S, y * h / 100]), p.light); } if (p.rod) { const [a, b] = [p.rod[0] * S, p.rod[1] * S]; for (let i = 1; i <= 4; i++) show(p.pic, mul(m, [1, 0, 0, 1, -(b - a) * i, 0]), 1, [a - p.pic.x, b - a + 1]); } show(p.pic, m, p.light); };
    parts.forEach((p, n) => p.under && one(p, n)); show(s.trunk, STILL); parts.forEach((p, n) => !p.under && one(p, n));
  }

  // How each large boss is taken to pieces, over its picture in art/giants. All in hundredths of the width and of the height of the picture.
  // `id`, `on`: its name and the piece it hangs from (none: the body). `at`: hinge. `r`: disc of the hinge, that both sides keep. `cut`: outline; or `ball`: a circle. `under`: behind the body. `lap`: part of the body that it also has under it, so that no gap opens.
  // `go`: how it moves (puppet.js), with its size, its seconds and its moment. `keep`: the piece below keeps its pixels. `echo`: drawn a second time, moved: the part of a rod that comes out of its sleeve.
  const P = (id, on, at, r, cut, go, more = {}) => ({ id, on, at, r, ...(cut.length === 3 && !cut[0].length ? { ball: cut } : { cut }), go, ...more });
  // The same pieces on the other side. `sum`: twice the height of the axis.
  const flip = (list, sum = 100, late = .5) => { const names = new Set(list.map(p => p.id)), y = v => v && [v[0], sum - v[1], ...v.slice(2)]; return list.map(p => { const [way, ...n] = p.go; return { ...p, id: p.id + '~', on: names.has(p.on) ? p.on + '~' : p.on, tip: names.has(p.tip) ? p.tip + '~' : p.tip, at: y(p.at), to: y(p.to), cut: p.cut?.map(y), ball: y(p.ball), lap: p.lap?.map(y), echo: p.echo && [p.echo[0], -p.echo[1]], go: [way, ...(way === 'shoot' || way === 'slide' ? [n[0], -n[1], n[2], (n[3] || 0) + late] : way === 'float' ? [n[0], -n[1], n[2], (n[3] || 0) + late] : way === 'spark' ? [n[0], (n[1] || 0) + late] : ['rod', 'cylinder', 'aim'].includes(way) ? n : [-n[0], n[1], (n[2] || 0) + late])] }; }); };
  const both = (list, sum, late) => [...list, ...flip(list, sum, late)];
  // A tentacle, a tail or a leg: links one after another. `wide`: half its thickness at its root and at its tip, in hundredths of the width. `tall`: height over width of the picture.
  const chain = (id, line, [w0, w1], tall, amp, every, at = 0, more = {}) => line.slice(1).map((b, i) => { const a = line[i], n = line.length - 1, dx = b[0] - a[0], dy = (b[1] - a[1]) * tall, l = Math.hypot(dx, dy), wide = w0 + (w1 - w0) * i / Math.max(1, n - 1), ux = dx / l, uy = dy / l, far = i === n - 1 ? 1.2 : 0, q = (k, s) => [a[0] + dx * k + ux * (k ? far : 0) - uy * wide * s, a[1] + (dy * k + uy * (k ? far : 0) + ux * wide * s) / tall]; return P(id + i, i ? id + (i - 1) : '', a, wide * 1.05, [q(0, 1), q(1, 1), q(1, -1), q(0, -1)], ['swing', amp * (.55 + .45 * i), every, at - i * .11], i ? { ...more, keep: false } : more); });

  const arm = [
    P('tong', 'arm', [80, 19], 3.7, [[80.3, 12.8], [87.3, 3.2], [87.2, 1], [89.2, -0.5], [91.3, 1.2], [91.6, 5.8], [89.5, 9.3], [89.5, 13.6], [87, 14.2], [86.6, 17.6], [84.6, 18.8], [82.5, 16], [82, 13.5]], ['snap', -0.17, 3.1, 0]),
    P('finger', 'tong', [89.2, 4.5], 2, [[90, -1], [92, 1], [98.7, 10], [100.5, 20.5], [97.5, 24], [94.5, 17.8], [94.2, 14.4], [92.6, 14], [90.3, 11.5], [89.6, 8.7], [91, 6]], ['snap', -0.24, 3.1, .02]),
    P('thumb', 'arm', [80, 19], 3.7, [[79.2, 26.4], [81, 24.4], [83.4, 23.4], [86.7, 34.5], [87.6, 37], [85.6, 42.2], [83.6, 40]], ['snap', .2, 3.1, 0]),
    P('nail', 'thumb', [85.7, 38.6], 1.8, [[86.3, 35.3], [87.4, 34.4], [90.2, 34.4], [91, 34.6], [95, 32.2], [96.4, 35], [93.6, 41], [89, 43], [85.3, 42.4]], ['snap', .26, 3.1, .03]),
    P('arm', '', [65.2, 37.7], 3, [[62.6, 37.5], [63.4, 33.4], [66.8, 30.6], [75.5, 17.7], [75.6, 14], [74.6, 12.5], [73.1, 9.7], [73.6, 7], [76, 6.4], [77.5, 9], [80, 5.3], [84, 5.8], [83.4, 8.5], [80.6, 10.2], [80.3, 12.7], [84, 15], [84.5, 20.5], [82.2, 25.3], [79.5, 26.6], [77.6, 26.6], [77.4, 30.5], [75.6, 30.6], [75, 27.8], [68.4, 37.6], [67.8, 41.4], [65, 42.6], [62.6, 41]], ['swing', .065, 4.6, 0]),
    P('rodA', '', [65, 28.5], 0, [[70.1, 16.2], [73.1, 11], [74.6, 12.9], [71.8, 19]], ['rod'], { to: [75, 9.3], tip: 'arm', echo: [-1.6, 3.1] }), P('sleeveA', '', [65, 28.5], 0, [[65.6, 25.4], [69.7, 15.8], [71.9, 19.2], [67.9, 27.6], [66.8, 28]], ['cylinder'], { to: [75, 9.3], tip: 'arm' }),
    P('rodB', '', [69.7, 41.8], 0, [[73.1, 34.8], [75.4, 30.2], [76.3, 31], [74.1, 36.3]], ['rod'], { to: [76.3, 28.8], tip: 'arm', echo: [-1.1, 2.1] }), P('sleeveB', '', [69.7, 41.8], 0, [[70, 40.6], [73, 33.8], [74.4, 36.4], [71.5, 42.4]], ['cylinder'], { to: [76.3, 28.8], tip: 'arm' }),
    P('arcA', 'arm', [80, 19], 0, [[84, 4], [98, 4], [98, 34], [89.5, 34], [89.5, 20], [84, 19.5]], ['spark', .9, 0]), P('arcB', 'arm', [80, 19], 0, [[79.5, 25.5], [89.2, 25.5], [89.2, 35.3], [79.5, 37]], ['spark', .7, .4]),
  ];
  // The ribs of the Rift Titan, over the hollow of its core.
  const ribs = [P('rib0', '', [42, 48.4], 0, [[41.22, 48.49], [41.95, 46.67], [42.87, 47.58], [43.78, 53.33], [44.05, 56.76], [43.6, 57.44], [42.87, 55.16], [41.67, 51.69]], ['fold', .28], { fill: true }), P('rib1', '', [44.55, 43.38], 0, [[43.67, 43.01], [44.58, 41.87], [45.31, 43.01], [46.87, 48.72], [47.24, 54.02], [46.96, 57.67], [46.51, 56.99], [45.87, 52.88], [44.22, 47.12]], ['fold', .28], { fill: true }), P('rib2', '', [48, 38.81], 0, [[47.04, 38.9], [47.67, 36.39], [48.67, 36.39], [50.05, 38.9], [51.15, 47.17], [51.42, 52.88], [50.96, 58.36], [50.42, 57.9], [49.87, 51.74], [48.67, 46.71], [47.04, 42.56]], ['fold', .28], { fill: true }), P('rib3', '', [52.18, 37.67], 0, [[51.04, 37.99], [51.85, 35.25], [52.85, 35.94], [54.42, 41.19], [55.15, 48.31], [55.05, 54.02], [54.24, 57.9], [53.78, 56.53], [53.87, 51.05], [52.95, 46.03], [51.76, 41.64], [51.13, 40.05]], ['fold', .28], { fill: true }), P('rib4', '', [55.73, 39.73], 0, [[54.85, 39.82], [55.58, 37.53], [56.4, 38.45], [57.87, 43.47], [58.15, 49.45], [57.69, 54.47], [57.24, 56.07], [56.87, 54.25], [56.96, 49.45], [56.13, 45.3], [54.95, 41.64]], ['fold', .28], { fill: true }), P('rib5', '', [58.73, 43.38], 0, [[58.04, 43.47], [58.58, 41.64], [59.51, 42.56], [60.24, 47.12], [60.24, 51.74], [59.69, 54.7], [58.95, 53.33], [59.33, 49.45], [58.13, 45.3]], ['fold', .28], { fill: true }), P('rib6', '', [43.82, 69.63], 0, [[42.95, 69.54], [43.49, 67.03], [44.87, 64.7], [45.42, 60.14], [45.78, 59.68], [46.05, 63.11], [45.6, 67.26], [44.4, 70.68], [43.49, 71.37]], ['fold', .28], { fill: true }), P('rib7', '', [46.55, 73.52], 0, [[45.49, 73.88], [46.04, 71.6], [47.22, 68.81], [48.33, 61.28], [48.78, 60.82], [49.05, 65.84], [48.6, 71.14], [46.95, 75.48], [46.04, 76.16]], ['fold', .28], { fill: true }), P('rib8', '', [50.55, 74.2], 0, [[49.49, 73.88], [50.67, 70.68], [51.87, 65.84], [52.15, 60.37], [52.69, 60.59], [52.96, 64.7], [52.51, 70], [51.22, 75.25], [50.49, 76.85]], ['fold', .28], { fill: true }), P('rib9', '', [53.64, 73.52], 0, [[52.58, 72.97], [53.4, 70.68], [54.6, 66.3], [54.96, 60.14], [55.42, 59.68], [55.87, 63.56], [55.6, 68.13], [54.87, 74.57], [53.49, 76.39], [52.76, 75.71]], ['fold', .28], { fill: true }), P('rib10', '', [56.73, 69.63], 0, [[55.76, 69.32], [56.49, 67.03], [56.95, 63.11], [57.33, 58.54], [57.78, 58.54], [58.33, 62.42], [58.15, 67.26], [57.42, 71.83], [56.13, 72.28]], ['fold', .28], { fill: true }), P('rib11', '', [59.09, 66.21], 0, [[58.22, 66.12], [58.85, 62.42], [59.04, 56.71], [59.78, 56.71], [60.24, 60.82], [60.05, 64.98], [58.95, 67.95], [58.22, 67.72]], ['fold', .28], { fill: true })];
  const leg = (id, line, wide, every, at, more) => chain(id, line, wide, .502, .085, every, at, more);
  const LIMBS = {
    claw: [...both(arm, 100.4, .37),
      P('gun', '', [27.3, 17.5], 2.2, [[22.2, 14.5], [23, 10.6], [24.3, 10.4], [24.3, 7.6], [28, 7], [30, 8.8], [42.6, 9], [42.6, 18.5], [36.5, 20.4], [30.8, 19.5], [29.2, 16.6], [28.3, 15.3], [26.4, 15.3], [26, 18.6], [23, 18.4]], ['aim', .34], { under: true }),
      P('dart', 'launcher', [35, 81], 0, [[35.5, 76], [45, 76], [45, 86], [35.5, 86]], ['shoot', 5.5, 0, 4.2], { under: true, rod: [36, 38] }), P('launcher', '', [29.1, 78], 1.4, [[23, 78.5], [24.5, 76.7], [27.2, 76.7], [28, 79.6], [30.2, 79.6], [31.2, 76.7], [35.5, 76.7], [35.5, 86.4], [27, 88], [23, 85]], ['aim', .22], { under: true })],
    mantis: [
      P('blade', 'fore', [75.2, 29.5], 2, [[72, 22.5], [79, 22.5], [84.5, 25.6], [91, 28], [97, 35], [101, 43], [101, 49], [95, 48], [86, 43], [79, 37.4], [77, 33], [77.2, 30.4], [74.8, 27.2], [72, 26.8]], ['claw', -1, .311, -1.047, -0.36, 2.7, 0]), P('fore', '', [68, 36], 2.4, [[65, 34.5], [73, 27.8], [76, 27.4], [77.4, 29], [77.5, 34.4], [73, 36.4], [69.6, 39], [67.5, 37]], ['arm', -1.047, -0.09, 3.4, .1], { under: true }),
      P('blade2', 'fore2', [73.6, 75], 2.2, [[75.6, 72], [76.6, 70], [79, 67.6], [82, 65], [90, 59.6], [101, 57.6], [101, 62], [95, 72], [87, 78], [83, 80.4], [76, 85], [70, 84], [70, 79.6], [74.6, 78.6], [76.3, 76]], ['claw', 1, .272, .274, .36, 2.7, .45]), P('fore2', '', [63.2, 59], 2.6, [[61, 63], [64.5, 61.3], [66, 59.8], [68, 61.5], [71, 68], [73.5, 71.4], [76, 73.4], [76, 78], [71.5, 79.4], [68.6, 77], [64, 72], [60.8, 67.5]], ['arm', .274, .13, 3.4, 0])],
    scrap: [P('dish', '', [25, 14.6], .9, [[24, -1], [33.5, 0], [33, 18.6], [28, 19.2], [25.4, 13.8]], ['swing', .32, 5]), P('dart', '', [75, 91], 0, [[71.4, 89.4], [75.6, 89.4], [75.6, 85], [84, 85], [84, 97], [75.6, 97], [75.6, 92.6], [71.4, 92.6]], ['shoot', 5, 0, 3.8], { rod: [71.8, 73.8] }), P('cannon', '', [50, 34], 5, [[38.5, 19], [42, 8], [62, 8], [101, 9], [101, 42], [88, 42], [68, 38], [62, 37], [58, 36.5], [46, 36.5], [38.5, 34]], ['swing', .035, 4.4], { under: true })],
    engine: [...both([P('wing', '', [23.5, 23.5], 0, [[8, 0], [10, -1], [25.2, 17.6], [25.4, 19.8], [22.3, 23], [21, 25.4], [20.4, 27.4], [18.6, 30.4], [18, 32.6], [17.8, 37.6], [3, 33], [0, 24], [3, 12]], ['swing', .055, 3.2], { under: true }), P('compass', '', [64, 21.2], 0, [[59.3, 11], [64, 11.4], [68.9, 19], [68.9, 31.6], [64, 30.4], [59.3, 22]], ['spin', 1, 9]), P('planet', '', [45, 50], 0, [32.7, 13.3, 3.4], ['swing', .16, 7])], 100.6), P('hand', '', [64, 50], 3.4, [[66.5, 45], [84, 47.8], [85, 44.6], [91, 43.6], [97, 43.6], [101, 50], [97, 56.4], [91, 56.4], [85, 55.4], [84, 52.2], [66.5, 55]], ['swing', .07, 2.6])],
    quartz: [...both([P('wing', '', [29.5, 32.5], 0, [[-1, 3], [5, 3.6], [15.6, 12.6], [17, 11], [28, 19], [34.8, 29.8], [31, 30], [28, 29.3], [26.4, 31.4], [26, 33], [16, 32], [8, 21]], ['swing', .11, 2.8]), P('plume', '', [42.3, 28], 0, [[20, -1], [26, .4], [34.8, 11.6], [35.5, 10], [44, 17], [48.8, 29.8], [44.6, 27.4], [43, 25], [40.6, 26], [32, 24.4], [25.5, 13]], ['swing', .15, 2.8, -0.12]), P('prong', '', [80.5, 43], 1.4, [[73.5, 41.8], [80, 38.6], [101, 44.4], [101, 47], [84, 46], [79.6, 45.2], [76, 43.6]], ['jaw', -0.13, 2.2])], 100, 0), P('tip', '', [80, 50], 0, [[79.8, 42], [101, 42], [101, 58], [79.8, 58]], ['slide', 3.2, 0, 2.2])],
    titan: [...ribs, P('jaw', '', [23.5, 60], 2.4, [[3, 71], [8, 70.6], [12.6, 65], [17.6, 59.6], [21, 58.6], [25.5, 62], [25.5, 68], [19, 80], [13, 92], [5, 97]], ['snap', -0.075, 2.9]),
      ...chain('lash', [[42, 72], [48, 90], [57, 94], [67, 86], [75, 86], [81, 97]], [2.3, 1.6], .398, .06, 2.4), ...chain('coil', [[64, 58], [70, 71], [77, 73], [83, 66], [88, 69]], [1.5, 1], .398, .07, 2, .3), ...chain('tail', [[72, 50], [80, 52], [88, 46], [94, 42], [99, 42.5]], [2.7, 1.5], .398, .05, 2.2, .1), ...chain('whisk', [[75.4, 42], [79, 30], [83, 25], [88, 26]], [.9, 1], .398, .09, 1.7, .5)],
    kraken: [...chain('one', [[57, 38], [63.5, 36.5], [66.5, 31], [69, 25], [73.3, 22.2], [79, 25], [84.5, 26.3]], [1, 1.2], .61, .045, 2.6), ...chain('two', [[59, 46], [66, 44], [70.5, 39], [74.5, 34.6], [80, 34], [84.5, 37.5], [90, 38.8], [97, 39]], [1.2, 1.3], .61, .04, 3, .3), ...chain('four', [[60, 54.5], [67, 57], [71, 62], [75, 66.5], [80, 67.5], [85, 65], [90, 62.7], [97, 62.8]], [1.2, 1.3], .61, .04, 2.8, .6), ...chain('five', [[58, 63], [60, 64], [63.5, 69.5], [67, 77.5], [71.5, 81.3], [76, 79.5], [81, 76.3], [86, 76]], [1.1, 1.2], .61, .045, 2.5, .8),
      P('fin', '', [31, 13], 2.4, [[4, -1], [14, -1], [24, 2.6], [33, 8], [34, 13], [30, 15.4], [23, 16.5], [19.6, 20], [11, 14.4], [11, 9]], ['swing', .09, 2.4], { under: true }), P('fin2', '', [17, 24], 1.6, [[0, 19], [8, 18], [19.6, 20.6], [15.4, 27], [6, 31], [7, 26]], ['swing', .12, 2.4, .2], { under: true }), P('fin3', '', [18, 73], 1.6, [[2, 83], [9, 74], [7, 70], [14.6, 69.4], [20.8, 72.4], [18, 78], [8, 83]], ['swing', -0.12, 2.4, .1], { under: true }),
      P('oar', '', [41, 69], 2.4, [[10, 100], [15, 93], [17.6, 86], [15, 84.6], [21.6, 76.6], [20.6, 74.6], [32, 71], [38.4, 67], [42.6, 71], [40.6, 74], [34, 84], [28, 92.6], [18, 100]], ['swing', -0.1, 2.4, .3]), P('oar2', '', [42, 77], 1.4, [[32, 97], [33, 86], [40.6, 75.4], [45, 77.4], [40, 88]], ['swing', -0.12, 2.4, .45], { under: true })],
    sentinel: [P('hand', '', [15.5, 70], 1, [[0, 60], [9, 60], [16, 67], [16.4, 74], [9, 84], [0, 84]], ['swing', .17, 3.2], { under: true }), P('hand2', '', [38, 74], 1.6, [[20, 82], [28, 76], [33, 70], [40.6, 69], [41.4, 75], [38, 86], [26, 100], [20, 98]], ['swing', -0.15, 3.2, .3]), P('cog', '', [62.8, 24.6], 0, [62.8, 24.6, 1.9], ['spin', 1, 5]), P('cog2', '', [62.8, 75.4], 0, [62.8, 75.4, 1.9], ['spin', -1, 5]),
      P('shard', '', [73, 22], 0, [[65, 10], [80, 11], [75, 28], [70, 33], [65.6, 28]], ['float', .9, .1, 2.6]), P('shard2', '', [73, 77], 0, [[65, 88], [66, 74], [68, 66], [79, 80], [79, 88]], ['float', .9, .1, 2.6, .5]), P('shard3', '', [30, 15], 0, [[24, 8], [31, 7], [32, 22], [26, 21]], ['float', .7, .09, 3, .2]), P('shard4', '', [77, 34], 0, [[73, 28], [84, 28], [84, 40], [73, 40]], ['float', .8, .1, 2.2, .4]), P('shard5', '', [77, 67], 0, [[73, 62], [84, 62], [84, 73], [73, 73]], ['float', .8, .1, 2.2, .8]), ...chain('trail', [[81, 51], [86, 52], [92, 53], [98, 51]], [2, 2], .393, .07, 1.8)],
    devourer: [...leg('a', [[29, 34], [20.8, 24.5], [8.2, 20], [0, 24.4]], [2.5, 1.5], 1.7, 0, { keep: true }), ...leg('b', [[30.8, 22], [28.5, 14], [18.6, 4.4], [11, 2]], [2.4, 1.9], 1.7, .3), ...leg('d', [[28, 63], [20.8, 74.2], [8.2, 79.4], [0, 75.6]], [2.3, 1.6], 1.7, .5), ...leg('e', [[34, 70], [29.3, 82.4], [19, 95.4], [12, 98.4]], [2.1, 1.4], 1.7, .8), ...leg('f', [[42.5, 69.5], [41, 78.6], [33, 93]], [1.6, 1.6], 1.7, .15), ...leg('g', [[42, 23], [40, 17], [34, 11]], [1.4, 1.4], 1.7, .6),
      P('jaw', '', [80.5, 65], 2, [[80, 61.4], [84, 61], [97, 62.4], [96, 68], [84, 71], [79.4, 68]], ['snap', .17, 2.3]), P('breath', '', [90, 56], 0, [[90.6, 50.6], [101, 50], [101, 62], [90.6, 62]], ['spark', 1.1, .2])],
    leviatan: [P('wing', '', [57, 40], 4.4, [[3, -1], [20, 0], [40, 11], [58, 30], [61, 38], [57, 43], [50.4, 47], [42, 45], [36, 42], [32.4, 36], [28, 32.6], [23.6, 27], [19, 20], [7, 7]], ['swing', .06, 3]), P('wing2', '', [57, 60], 4.4, [[2, 100], [15, 100], [40, 88.4], [58, 70], [61, 62], [57, 57], [50.4, 54], [42, 56.4], [36, 59.6], [32.4, 65.6], [28, 69.4], [23.6, 75], [19, 82], [7, 94]], ['swing', -0.06, 3]), P('fin', '', [66.5, 76], 1.8, [[55, 95], [60.4, 78], [62, 76], [72.6, 75.4], [66, 90]], ['swing', .16, 2.4]), P('fin2', '', [56, 18], 1.4, [[50, 11], [56, 12], [63, 20.6], [55, 24], [52.4, 18]], ['swing', .1, 2.4, .3], { under: true }),
      P('fluke', 'tail', [14, 51], 1.6, [[-1, 27], [6, 27], [14, 42.6], [14, 61], [6, 72], [-1, 72]], ['swing', .13, 2, .15]), P('tail', '', [25, 51], 1.8, [[13.6, 43.6], [25, 43.6], [25, 58], [13.6, 58]], ['swing', .08, 2]), P('jaw', '', [77, 63], 2.6, [[75.6, 60], [79, 58.4], [86, 63], [96.6, 65], [95, 72], [88, 75], [79, 74.6], [75.6, 68]], ['snap', .16, 3]), P('call', '', [90, 53], 0, [[89.6, 42], [99, 42], [99, 63], [89.6, 63]], ['spark', .8])],
    singularity: [...both([P('horn', '', [55.5, 19], 5.4, [[51, 10], [64, 10.4], [82, 20], [94, 30], [101, 39], [90, 34], [80, 33], [66, 33], [61.6, 28.6], [55, 21]], ['jaw', -0.045, 2.8]), P('bolt', '', [72, 36], 0, [[63, 33], [81, 33], [81, 41], [75, 41], [70, 41.6], [66, 45], [63, 45]], ['spark', .8, .1])], 100.4, 0), P('hole', '', [72.2, 50.2], 0, [72.2, 50.2, 7.4], ['spin', 1, 6]), P('aura', '', [72.2, 50.2], 0, [72.2, 50.2, 13], ['spark', 1.2, .3])],
    bloom: [...both([P('leaf', '', [33, 21.6], 3, [[3, 0], [10, -1], [25, 7], [34, 18], [35, 22.6], [28, 23.4], [18, 24], [13, 15]], ['swing', .09, 2.8], { under: true }), P('leaf2', '', [56.4, 30], 2, [[41, 13], [46, 13], [56, 24], [58.6, 31], [55, 33], [49, 27], [43, 20]], ['swing', .11, 2.8, .2]), P('leaf3', '', [69, 37], 1.4, [[66.4, 38], [69, 31], [78, 27], [76, 32], [72, 39.4], [69, 41]], ['swing', -0.18, 2, .3]), P('petal', '', [74, 42], 2, [[73, 40], [77, 32], [83, 31], [92, 35], [98.6, 38.6], [97, 43], [90, 41], [80, 39.4]], ['snap', -0.17, 3.4])], 99.6, 0)],
    hive: [P('wing', '', [46.4, 44.6], 1.6, [[1, 4], [10, 4], [27, 20], [43, 36.4], [47, 42], [44.5, 48.6], [37, 48.6], [27, 45.4], [18, 38.4], [12, 30], [6, 20], [0, 11]], ['swing', .1, .22]), P('back', '', [49, 35], 1.6, [[20, -1], [28, 0], [40, 16], [50, 32], [47, 35.6], [35, 30], [23, 14]], ['swing', .12, .22, .3], { under: true }), P('wing2', '', [46, 62.6], 1.6, [[0, 95], [8, 78], [18, 68], [28, 62.6], [42, 59.4], [46, 63.4], [38, 71.4], [27, 84], [12, 97], [3, 98]], ['swing', -0.1, .22]), P('back2', '', [37.6, 78], 1.4, [[16, 99], [20, 89], [27, 84], [34, 78], [38, 79], [30, 95], [20, 101]], ['swing', -0.12, .22, .3], { under: true }),
      P('fang', '', [92, 60.6], 1, [[91.4, 59.6], [94, 56], [98, 58], [101, 66], [96, 63.4], [92.6, 62.6]], ['snap', -0.4, 1.6]), P('fang2', '', [85.6, 73.6], 1.4, [[83.4, 72], [87, 71], [89, 77], [95, 79], [91, 83.6], [85, 80]], ['snap', .4, 1.6, .1])],
    angler: [...chain('lure', [[74.6, 24], [79, 15], [85, 12.6], [91, 15.4], [94.6, 22], [96.6, 32]], [1.1, 1.3], .537, .035, 2.6).map((p, i) => i === 4 ? { ...p, cut: [[93, 21.5], [96, 20], [99.5, 27], [99.5, 36], [93.5, 36]] } : p), P('jaw', '', [67, 71], 3.6, [[64, 70], [67, 66], [70.5, 64.4], [74, 66], [79, 69], [81.4, 63.6], [86, 61], [88, 76], [85, 90], [78, 90], [73, 81], [66, 79]], ['snap', .17, 2.8]),
      P('oar', '', [52.6, 59.6], 2.8, [[30.4, 49.6], [33, 49.4], [42, 52], [50, 55], [54, 60.6], [50.4, 67], [46, 78], [40, 90], [34, 93], [36, 84], [30, 81], [34, 73], [31, 65], [34, 60]], ['swing', .055, 2.4]), P('fluke', '', [18.4, 38], 1.2, [[-1, 18], [8, 20], [13, 27], [19.6, 36.6], [16, 38.4], [13, 36.6], [6, 34], [4, 27]], ['swing', .13, 1.8]), P('fluke2', '', [18.4, 65], 1.2, [[2, 81], [6, 70], [13, 65.4], [16, 63.4], [20, 65.6], [13, 76], [6, 81]], ['swing', -0.13, 1.8]), P('keel', '', [54, 82], 1.6, [[43, 100], [48, 88], [50.4, 82.6], [55, 80], [58, 82], [54, 90]], ['swing', .14, 2.4, .3], { under: true })],
    loco: [P('quill1', 'mast', [16.6, 12], 0, [[-1, -1], [5, 0], [15, 7], [14.6, 11], [5, 9.6]], ['swing', .1, 1.6]), P('quill2', 'mast', [16.6, 13], 0, [[2, 11.4], [14.6, 11.2], [14.6, 16], [5, 17.4]], ['swing', .1, 1.6, -0.08]), P('quill3', 'mast', [17, 16], 0, [[5, 20], [13, 17], [16.6, 17.6], [16.4, 21], [8, 25]], ['swing', .1, 1.6, -0.16]), P('quill4', 'mast', [18.4, 22], 0, [[9, 30], [14, 24], [18, 22.6], [19.4, 25.6], [15.4, 33]], ['swing', .12, 1.6, -0.24]), P('wheel', 'mast', [17.6, 13.3], 0, [17.6, 13.3, 3.5], ['spin', 1, 4]), P('mast', '', [24.4, 32], 0, [[17, 8], [21, 13], [27, 27], [23, 30], [20, 22], [15, 17], [13, 12]], ['swing', .05, 1.6, .1], { under: true }), P('gear', '', [24.4, 32.6], 0, [24.4, 32.6, 4.3], ['spin', 1, 5]), P('gear2', '', [22.4, 50.8], 0, [22.4, 50.8, 4.4], ['spin', -1, 5]),
      P('quill5', 'boom', [28.4, 77], 0, [[7, 101], [10, 90], [24, 81], [31, 80.4], [30, 84.4], [16, 94]], ['swing', -0.09, 1.6]), P('quill6', 'boom', [27, 76], 0, [[9, 88], [18, 80.6], [25, 77], [25.4, 80], [16, 87]], ['swing', -0.09, 1.6, -0.08]), P('quill7', 'boom', [26, 74], 0, [[12, 79], [15, 75], [24.6, 72.6], [25, 76.4], [14, 80]], ['swing', -0.1, 1.6, -0.16]), P('boom', '', [38, 58.6], 0, [[24.6, 74.6], [35, 63.4], [44, 60], [44, 62], [33.4, 74], [32, 81], [26, 81.4]], ['swing', -0.05, 1.6, .1])],
    ouroboros: [P('snout', 'half~', [72, 50], 0, [[58.6, 45.4], [82, 45.4], [82, 54.8], [58.6, 54.8]], ['shoot', -1, 0, 1.8, .25]), P('orb', '', [42.5, 50], 0, [42.5, 50, 9.6], ['spin', -1, 5]), ...both([P('vane', 'half', [27, 11], 1, [[19, 1], [24, 2], [29, 8.4], [27, 12], [22, 11.4]], ['swing', .2, 3]), P('vane2', 'half', [48.4, 8], 1, [[41, -1], [46, -1], [51, 8], [44, 7]], ['swing', .16, 3, .15]), P('vane3', 'half', [14, 26], 1, [[5, 18], [10, 18], [15, 23], [13.4, 27.4], [8, 25]], ['swing', .2, 3, .3]), P('chip', 'half', [59, 8], 0, [[56, 5], [62, 7], [61.4, 12], [57, 10]], ['float', .8, .4, 3]), P('barrel', 'half', [77, 41.4], 0, [[76, 38], [96.6, 38], [96.6, 47], [76, 46]], ['shoot', -2.4, 0, 1.8]), P('half', '', [15.3, 50], 0, [[4.71, 36.59], [7.06, 9.46], [17.65, -0.95], [101.18, -0.95], [101.18, 50], [81.18, 50], [81.18, 45.43], [70.59, 45.43], [65.88, 45.11], [59.41, 45.11], [55.29, 47.32], [35.29, 28.39], [24.12, 36.59]], ['gape', -0.27], { under: true, lap: [[25.29, 35.49], [2.35, 35.49], [2.35, 50.79], [25.29, 50.79]] })], 100, .5)],
    ironbore: [...both([P('drill', '', [88, 42], 0, [[86.8, 34.6], [99, 34.6], [99, 49.8], [86.8, 49.8]], ['drill', .45, .16], { echo: [-1.2, 0] })], 104.6), P('gun', '', [37.8, 8.6], 2, [[31, 2], [42, 0], [43.4, 3], [54, 3], [54, 12.4], [43, 12.6], [41.2, 12], [40, 6.6], [35.6, 6.6], [34, 12], [31, 10]], ['aim', .3], { under: true }), P('gun2', '', [38.4, 91.4], 2, [[31.6, 88], [34.4, 87.6], [36, 93.6], [41, 93.6], [42.6, 88], [54.4, 88], [54.4, 97.4], [43.4, 97.4], [42, 100], [31.6, 98]], ['aim', .3], { under: true }),
      P('plate', '', [77, 25.6], 2.4, [[74, 10], [76.6, 10], [100, 25], [101, 34], [80, 33.4], [77, 30], [74, 26]], ['snap', -0.13, 3]), P('plate2', '', [77.4, 77.4], 2.4, [[74.6, 93], [77, 93.4], [100, 77], [101, 70], [88, 70.4], [80, 74], [77, 73], [74.6, 78]], ['snap', .13, 3])],
    cryos: [...both([P('lance', '', [60, 34], 0, [[59.4, 30.6], [75.4, 30.6], [75.4, 37], [59.4, 37]], ['shoot', 4.4, 0, 3.2], { rod: [59.8, 61.8] }), P('spear', '', [44, 18.4], 0, [[42.4, 14.6], [52, 14.6], [52, 21.4], [42.4, 21.4]], ['slide', 1.6, 0, 2.4], { rod: [42.6, 44.4] }), P('tail', '', [16, 30], 0, [[7, 15.6], [12, 15.6], [21, 31], [17, 33], [11, 32]], ['swing', .06, 3], { under: true }), P('needle', '', [32, 3.4], 0, [[31.6, 0], [45, 0], [45, 6], [31.6, 6]], ['shoot', -2.4, 0, 1.9, .3])], 100, .5)],
    magma: [P('barrel', 'gun', [84, 15], 0, [[83.8, 9], [95, 9], [95, 21], [83.8, 21]], ['shoot', -2, 0, 1.7], { under: true }), P('gun', '', [74.2, 18.6], 1.8, [[67, 12], [70, 6], [84, 6], [84, 21], [78.6, 21], [76, 15.6], [72.4, 15.6], [70.6, 21], [67, 20]], ['aim', .28], { under: true }), P('barrel2', 'gun2', [84, 91], 0, [[83.8, 85], [95, 85], [95, 97], [83.8, 97]], ['shoot', -2, 0, 1.7, .5], { under: true }), P('gun2', '', [74.2, 87], 1.8, [[67, 86], [70.4, 84.4], [72.4, 90], [76, 90], [78.6, 84.6], [84, 84.6], [84, 101], [70, 101], [67, 95]], ['aim', .28], { under: true })],
    precursor: [...both([P('slab', '', [22, 8], 0, [[15, 0], [20, -1], [29, 14], [26.6, 16.8], [20, 16]], ['float', .9, .07, 3.2]), P('chip', '', [32, 9], 0, [[29, 3], [35, 8], [39, 14], [34, 15]], ['float', 1.1, .16, 2.4, .3]), P('slab2', '', [66, 21.6], 0, [[60, 17], [66, 17], [73, 24.6], [62, 23.4]], ['float', .8, .06, 2.8, .6]), P('chip2', '', [77, 26.4], 0, [[74.6, 24], [80, 24], [80, 28.6], [74.6, 28.6]], ['float', .9, .2, 2.2, .1]), P('gem', '', [12, 17], 0, [[5, 11], [17.6, 11], [17.6, 21.4], [14, 22], [5, 22]], ['float', 1.1, .3, 2.6, .2])], 99, .4), P('wake', '', [80, 49.5], 0, [[78, 44], [86, 44], [86, 55], [78, 55]], ['spark', 1.3])],
  };
  // `left`: the drawing looks to the left. `made`: put together with pieces of the author's, at their own size.
  const GIANTS = {
    kryx: { art: 'mantis', w: 380 }, colossus: { art: 'scrap', w: 385 }, quartz: { art: 'quartz', w: 400 }, engine: { art: 'engine', w: 430 }, kraken: { art: 'kraken', w: 430 }, devourer: { art: 'devourer', w: 445 }, titan: { art: 'titan', w: 440, left: true }, sentinel: { art: 'sentinel', w: 440, left: true },
    goliath: { made: 'goliath', w: 400, left: true }, goliath2: { made: 'goliath2', w: 400, left: true }, blockade: { made: 'goliath', w: 400, left: true }, blockade2: { made: 'goliath2', w: 400, left: true }, heart: { made: 'heart', w: 360 },
    harvester: { art: 'claw', w: 400 }, oldshaft: { art: 'ironbore', w: 400 }, gorger: { art: 'leviatan', w: 420 }, oracle: { art: 'singularity', w: 342 }, observatory: { art: 'cryos', w: 400 }, crucible: { art: 'magma', w: 410 }, nightbloom: { art: 'bloom', w: 360 }, orrery: { art: 'ouroboros', w: 420 }, mandible: { art: 'hive', w: 420 }, archivist: { art: 'precursor', w: 380 }, shellback: { art: 'angler', w: 420 }, turbine: { art: 'loco', w: 400 },
  };

  // The final bosses. Their pictures are large, so each one is brought when the ship reaches the region where it waits, and only the last three stay in memory (shelf.js).
  // They are shown at the size of the author's sheets, never enlarged: `w` is their width in units, the same as in scripts/cut.py.
  function createGiants(raw) {
    const held = rack(3, s => free(s.doll));
    // Whole pieces of the author's over one another, each with its own movement: [piece, x, y, how it moves, how dark, upside down, mirrored], from the middle, in pixels.
    const join = (w, h, list) => ({ w, h, ids: new Map(), trunk: null, parts: list.map(([id, x, y, go, dark = 1, over = false, flip = false]) => { const pic = { w: raw[id].a.width, h: raw[id].a.height }; for (const q of ['a', 'n', 'e']) { const c = pic[q] = canvas(pic.w, pic.h), k = c.getContext('2d'); k.translate(pic.w / 2, pic.h / 2); k.scale(flip ? -1 : 1, over ? -1 : 1); if (dark < 1 && q !== 'n') k.filter = `brightness(${dark})`; k.drawImage(raw[id][q], -pic.w / 2, -pic.h / 2); } pic.x = Math.round(w / 2 + x - pic.w / 2); pic.y = Math.round(h / 2 + y - pic.h / 2); return { at: [w / 2 + x, h / 2 + y], go, pic }; }) });
    // Three hulls of the same fleet, moored side by side: the author's sheet has it 428 pixels long, and one alone would be small.
    const fleet = id => join(660, 330, [[id, 96, -82, ['float', 1.1, .02, 4.2], .52], [id, 96, 88, ['float', 1.1, .02, 3.7, .4], .52, true], [id, -108, 2, ['float', .5, .008, 5]]]);
    const MADE = { goliath: () => fleet('goliath'), goliath2: () => fleet('goliath2'), heart: () => join(594, 480, [['vessel', -205, 10, ['slide', 1.2, 0, 1.1], .8], ['vessel', 205, 10, ['slide', -1.2, 0, 1.1], .8, false, true], ['clutch', 0, 105, null, .8], ['ribheart', 0, 0, ['pulse', .07, 1.1]]]) };
    function get(kind) {
      const G = GIANTS[kind]; if (!G) return null; let s = held.get(kind);
      if (!s) { s = held.set(kind, { ...G, ready: false }); (G.made ? Promise.resolve(MADE[G.made]()) : bring('giants/' + G.art).then(r => { const doll = carve(r, LIMBS[G.art]); free(r, doll); return doll; })).then(p => { if (s.gone) { free(p); return; } s.doll = p; s.k = G.w / p.w; s.h = p.h * s.k; s.ready = true; }, e => { console.error(e); held.delete(kind); }); }
      return s.ready ? s : null;
    }
    return {
      get, has: kind => !!GIANTS[kind],
      // Brings it and cuts it beforehand, while the ship is still far.
      warm(kind) { get(kind); },
      // Draws it in the three pictures. `dir`: where it looks. `only`: a single layer. `z`: smaller than it is, never larger. `aim`: what its guns follow, from its middle. `pose`: how open it is. `turn`: how far it has turned round `pivot`.
      draw(ctx, kind, time, x, y, dir, { a = 0, z = 1, alpha = 1, only = null, glow = 1, over = false, aim = null, pose = 0, turn = 0, pivot = [0, 0] } = {}) {
        const s = get(kind); if (!s) return null; const k = s.k * z, back = (dir < 0) !== !!s.left, keys = ['a', 'n', 'e'].filter(q => !only || only.includes(q));
        for (const q of keys) { const c = ctx[q]; c.save(); c.globalAlpha = alpha * (q === 'e' ? glow : 1); c.translate(x, y); if (a) c.rotate(a); if (turn) { c.translate(...pivot); c.rotate(turn); c.translate(-pivot[0], -pivot[1]); } if (back) c.scale(-1, 1); if (over) c.scale(1, -1); c.imageSmoothingQuality = 'high'; }
        perform(ctx, s.doll, time, k, keys, aim && [aim[0] / k * (back ? -1 : 1), aim[1] / k], pose); for (const q of keys) ctx[q].restore(); return s;
      },
    };
  }

  const where = {
  "turret": 176,
  "cluster": 68,
  "trail": 80,
  "evo-cannon": 65,
  "evo-laser": 129,
  "evo-missile": 52,
  "evo-option": 88,
  "evo-field": 147,
  "evo-pearl": 199,
  "evo-arc": 183,
  "module": 1,
  "amp_echo": 75,
  "repair": 2,
  "pulse": 3,
  "overdrive": 4,
  "hull": 5,
  "armour": 6,
  "shield": 7,
  "speed": 8,
  "damage": 9,
  "crit": 10,
  "haste": 11,
  "area": 12,
  "magnet": 13,
  "luck": 14,
  "learn": 15,
  "hope": 16,
  "cannon": 17,
  "laser": 18,
  "missile": 19,
  "option": 20,
  "field": 21,
  "pearl": 22,
  "arc": 23,
  "megamagnet": 24,
  "reflector": 25,
  "darkmatter": 26,
  "lifesupport": 27,
  "dynamic": 28,
  "megareload": 29,
  "credit": 30,
  "chest": 31,
  "relic": 32,
  "perk-slots": 155,
  "amp_damage": 37,
  "amp_regen": 36,
  "amp_luck": 45,
  "amp_area": 41,
  "amp_duration": 196,
  "amp_haste": 38,
  "perk-hull": 33,
  "perk-armour": 34,
  "perk-shield": 35,
  "regen": 36,
  "perk-damage": 37,
  "perk-haste": 38,
  "perk-crit": 39,
  "critical": 40,
  "perk-area": 41,
  "perk-speed": 42,
  "perk-magnet": 43,
  "perk-learn": 44,
  "perk-luck": 45,
  "perk-hope": 46,
  "reroll": 47,
  "greed": 48,
  "revive": 49,
  "xp": 50,
  "evo-turret": 187,
  "bouncer": 148,
  "saw": 57,
  "halo": 188,
  "plasma": 180,
  "mines": 62,
  "evo-mines": 91,
  "rail": 51,
  "disc": 69,
  "evo-disc": 82,
  "flakgun": 53,
  "venom": 63,
  "quillburst": 122,
  "shuriken": 131,
  "ember": 144,
  "ricochet": 141,
  "grenade": 64,
  "sonic": 143,
  "gravbomb": 198,
  "nanites": 121,
  "cryoray": 58,
  "spit": 54,
  "harpoon": 56,
  "orbital": 132,
  "blades": 55,
  "splitter": 59,
  "singcannon": 179,
  "pylon": 200,
  "tear": 136,
  "timelance": 196,
  "dyingstar": 145,
  "torpedo": 61,
  "crescent": 126,
  "javelin": 185,
  "net": 70,
  "bonelance": 108,
  "mawcannon": 107,
  "jelly": 120,
  "chain": 127,
  "acidwave": 133,
  "vortex": 147,
  "suns": 150,
  "bomber": 186,
  "mortar": 60,
  "longburn": 95,
  "extrabarrel": 78,
  "piercing": 66,
  "quills": 103,
  "hunter": 102,
  "coil": 177,
  "unstable": 165,
  "coating": 77,
  "pump": 116,
  "evasion": 117,
  "adrenal": 124,
  "salvage": 86,
  "radar": 83,
  "medic": 87,
  "targeting": 81,
  "flywheel": 160,
  "lure": 191,
  "calm": 166,
  "stasis": 167,
  "recycler": 159,
  "vulcan": 178,
  "firering": 190,
  "twin": 182,
  "crossfire": 194,
  "tesla": 146,
  "prisms": 134,
  "horizon": 197,
  "emp": 85,
  "staticstorm": 157,
  "pearlgun": 112,
  "golden": 162,
  "gravpearls": 71,
  "mechanics": 189,
  "lastlight": 173,
  "slipstream": 76,
  "phoenix": 79,
  "secondchance": 170,
  "ram": 90,
  "archive": 174,
  "gravitywell": 84,
  "pendrone": 141,
  "laserdrones": 89,
  "mirrors": 130,
  "reaction": 139,
  "guillotine": 184,
  "skyfall": 175,
  "plague": 110,
  "blackout": 82,
  "trawler": 151,
  "ossuary": 101,
  "hungrymaw": 125,
  "deepbloom": 113,
  "porcupine": 98,
  "executioner": 106,
  "winter": 149,
  "blacktide": 67,
  "wildfire": 135,
  "supernova": 74,
  "raid": 89,
  "untouchable": 80,
  "secondwind": 100,
  "magazine": 153,
  "collapse": 99,
  "darkmirror": 91,
  "harvest": 50,
  "reactor": 163,
  "mirrordrive": 193,
  "perpetual": 72,
  "symbiotic": 164,
  "voidcluster": 185,
  "endlesssalvo": 88,
  "skarrhstorm": 65,
  "blacksun": 96,
  "stormskin": 92,
  "veilcrown": 115,
  "ghosts": 94,
  "maelstrom": 161,
  "kaleidoscope": 172,
  "criticalmass": 158,
  "pandemic": 104,
  "abyss": 109,
  "leviathanheart": 97,
  "carnival": 195,
  "solarcrown": 199,
  "glacier": 138,
  "ghostengine": 192,
  "eclipse": 142,
  "protocol": 118,
  "voyage": 171,
  "endlesslight": 129,
  "crunch": 140,
  "extinction": 114,
  "stormgod": 183,
  "livingleviathan": 119,
  "knives": 128,
  "dawn": 156,
  "frozenhorizon": 73,
  "betweenworlds": 137,
  "armageddon": 181,
  "token": 154,
  "aegis": 73
  };

  // The icons of the equipment, 256 × 256, all in one sheet, ten in a row. art/icons.json says which one each piece of the game has, from 1.
  const SIDE$1 = 256, ROW$1 = 10;
  // Each icon is drawn at the exact size of its place on the screen: one that the browser shrinks by itself comes out blurred.
  function equipment(sheet) {
    const made = {}, names = Object.keys(where), at = new Map(names.map(id => [id, where[id] - 1]));
    // Half and half again, so that no line is lost on the way, and then the edges a little firmer.
    function draw(id, px) {
      const i = at.get(id); let c = canvas(SIDE$1, SIDE$1), side = SIDE$1; c.getContext('2d').drawImage(sheet, i % ROW$1 * SIDE$1, Math.floor(i / ROW$1) * SIDE$1, SIDE$1, SIDE$1, 0, 0, SIDE$1, SIDE$1); if (px >= SIDE$1) return c;
      while (side !== px) { const to = side / 2 >= px ? side / 2 : px, n = canvas(to, to), k = n.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, to, to); c = n; side = to; }
      const k = c.getContext('2d'), p = k.getImageData(0, 0, px, px), d = p.data, s = d.slice(), w = px * 4, much = .22; for (let y = 1; y < px - 1; y++) for (let x = 1; x < px - 1; x++) { const o = y * w + x * 4; if (s[o + 3] < 200 || s[o - 1] < 200 || s[o + 7] < 200 || s[o - w + 3] < 200 || s[o + w + 3] < 200) continue; for (let q = o; q < o + 3; q++) d[q] = s[q] + (s[q] * 4 - s[q - 4] - s[q + 4] - s[q - w] - s[q + w]) * much; } k.putImageData(p, 0, 0); return c;
    }
    return { names, canvas: (id, px) => made['#' + id + px] ||= draw(id, px), name: (id, set = '') => (id = id.replace('evo_', 'evo-').replace(/^rise_/, set = id.startsWith('rise_') ? '' : set), at.has(set + id)) ? set + id : at.has(id) ? id : id.replace('evo-', ''), picture(id, px) { px = Math.max(16, Math.min(SIDE$1, Math.round(px))); return made[id + px] ||= draw(id, px).toDataURL(); } };
  }

  // Drawings of the icon sheet used as pieces of the game: a mine, a drone, a torpedo. Each one is made the first time it is asked for.
  const SIDE = 256, ROW = 10, DENSE = 2.6; // pixels for each unit of the world
  function createBits(sheet) {
    const made = {}; return (n, w) => made[n + ':' + w] ||= make(n - 1, w);
    function make(i, w) {
      const px = Math.min(SIDE, Math.round(w * DENSE)); let c = canvas(SIDE, SIDE), side = SIDE; c.getContext('2d').drawImage(sheet, i % ROW * SIDE, Math.floor(i / ROW) * SIDE, SIDE, SIDE, 0, 0, SIDE, SIDE);
      while (side !== px) { const to = side / 2 >= px ? side / 2 : px, q = canvas(to, to), k = q.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, to, to); c = q; side = to; }
      // What shines is what is bright and has colour. The glow is opaque under the drawing, so it hides the light behind it.
      const e = canvas(px, px), k = e.getContext('2d'), d = c.getContext('2d').getImageData(0, 0, px, px), o = d.data; for (let p = 0; p < o.length; p += 4) { const top = Math.max(o[p], o[p + 1], o[p + 2]), low = Math.min(o[p], o[p + 1], o[p + 2]), z = Math.min(1, Math.max(0, (top - 130) / 90)) * Math.min(1, Math.max(0, (top - low - 50) / 60)) * .8; o[p] *= z; o[p + 1] *= z; o[p + 2] *= z; } k.putImageData(d, 0, 0);
      const n = canvas(px, px), m = n.getContext('2d'); m.drawImage(c, 0, 0); m.globalCompositeOperation = 'source-in'; m.fillStyle = '#8080ff'; m.fillRect(0, 0, px, px); return { w, a: c, n, e };
    }
  }

  // How each ship of the players flies. Its drawings are seven pictures, from the belly to the back, made by scripts/wings.py (src/art/wings): it really turns on itself.
  // To add one: its pictures, a line here and its data in src/data/ships.js.
  // `tone`: colour of its engines. `back`: how far behind the centre they are. `fire`: height, size and, if it is another, distance of each engine, as seen from above: they come together as the ship levels. `smoke`: where it comes out.
  // All of them have the same width, that of the whole picture, so that each one keeps its size next to the others.
  const WIDE$1 = 78;
  const FLEET = {
    vanguard: { tone: 'cyan', back: 27.5, fire: [[-6, 1.1], [6, 1.1]] },
    skarrh: { tone: 'violet', back: 35.5, fire: [[-10.5, 1], [0, 1], [10.5, 1]] },
    bastion: { tone: 'cyan', back: 31, fire: [[-6.5, 1.3], [6.5, 1.3]] },
    phantom: { tone: 'green', back: 25, fire: [[-3.6, .9], [3.8, .9]] },
    solaris: { tone: 'orange', back: 27.5, fire: [[0, 1.6], [-9.3, .8, 26], [9.9, .8, 26]] },
    weaver: { tone: 'cyan', back: 35, fire: [] },
    prism: { tone: 'violet', back: 23.3, fire: [[0, 1.1], [-5.6, .8, 22.8], [5.8, .8, 22.8]] },
    tempest: { tone: 'cyan', back: 29.7, fire: [[-4.2, 1.1], [4.2, 1.1]] },
    ironbore: { tone: 'orange', back: 35.5, fire: [[-6.8, 1.4], [6.6, 1.4]] },
    bloom: { tone: 'gold', back: 35, fire: [[0, 1.2]] },
    ouroboros: { tone: 'violet', back: 25, fire: [[.1, 1.1], [-4.4, .8, 24], [5, .8, 24]] },
    bulwark: { tone: 'orange', back: 35.1, fire: [[-5.8, 1.5], [6, 1.5]] },
    eclipse: { tone: 'cyan', back: 31, fire: [[-3.2, 1], [3.6, 1]] },
    cryos: { tone: 'cyan', back: 35, fire: [[-3.9, 1.1], [4, 1.1]] },
    seraph: { tone: 'cyan', back: 27.8, fire: [[0, 1.3]] },
    ronin: { tone: 'cyan', back: 31.4, fire: [[0, 1.3]] },
    devourer: { tone: 'green', back: 21.5, fire: [[0, 1.1]] },
    scrap: { tone: 'orange', back: 25, fire: [[-2.4, 1.4], [4.5, .8, 22.7]] },
    magma: { tone: 'orange', back: 35.1, fire: [[0, 1.3], [-7.6, 1, 32.3], [7.7, 1, 32.3]] },
    hive: { tone: 'orange', back: 32.3, fire: [[-1.6, .8], [2, .8]] },
    leviatan: { tone: 'cyan', back: 32, fire: [[0, 1], [-4, .9, 16], [4, .9, 16]] },
    singularity: { tone: 'rose', back: 26, fire: [[-3.9, 1.1], [4.2, 1.1]] },
    railgun: { tone: 'cyan', back: 34.5, fire: [[.1, 1.1], [-3.8, 1], [4, 1]] },
    mantis: { tone: 'green', back: 34.2, fire: [[-2.8, 1], [2.9, 1]] },
    chronos: { tone: 'cyan', back: 34.6, fire: [[0, 1.4]] },
    helios: { tone: 'orange', back: 27, fire: [[0, 1.4]] },
    prismatic: { tone: 'cyan', back: 25.8, fire: [[-2.6, .8], [3.1, .8]] },
    ark: { tone: 'green', back: 28.8, fire: [[-3.3, 1.2], [3.5, 1.2]] },
    claw: { tone: 'orange', back: 34.3, fire: [[.3, 1.2], [-7.6, 1, 33.3], [7.7, 1, 33.3]] },
    angler: { tone: 'cyan', back: 27.2, fire: [[0, 1]] },
    nautilus: { tone: 'violet', back: 30.5, fire: [[0, 1.1]] },
    obelisk: { tone: 'cyan', back: 32.5, fire: [[-5, 1], [5, 1]] },
    orrery: { tone: 'cyan', back: 32.4, fire: [[0, 1.1], [-4, .7, 28.6], [4.4, .7, 28.6]] },
    loco: { tone: 'orange', back: 29.8, fire: [[0, 1.4]], smoke: [[0, -10]] },
    crane: { tone: 'gold', back: 29.4, fire: [[-2.1, .9], [2.1, .9]] },
    legion: { tone: 'violet', back: 32.2, fire: [[0, 1.2]] },
    diamond: { tone: 'cyan', back: 22.6, fire: [[-2.3, .9], [2.3, .9]] },
    bathy: { tone: 'cyan', back: 35.4, fire: [[-4.8, 1.3], [4.9, 1.3]] },
    nacre: { tone: 'violet', back: 31.3, fire: [[-3.8, .9], [3.7, .9]] },
    arsenal: { tone: 'orange', back: 35.1, fire: [[-7.4, 1], [.4, 1], [7.8, 1]] },
    icebreaker: { tone: 'cyan', back: 34.1, fire: [[-3.6, 1], [4, 1]] },
    corsair: { tone: 'orange', back: 32, fire: [[-4, 1.2], [4, 1.2]] },
    biodome: { tone: 'green', back: 32.7, fire: [[-4.9, 1.2], [5, 1.2]] },
    dynamo: { tone: 'violet', back: 34.8, fire: [[-5.1, 1.1], [4.9, 1.1]] },
    obsidian: { tone: 'orange', back: 32.3, fire: [[-4.4, 1.1], [4.3, 1.1]] },
    ribbon: { tone: 'violet', back: 32, fire: [[-4.2, 1.1], [4, 1.1]] },
    bubble: { tone: 'cyan', back: 30.7, fire: [[0, 1.7]] },
    comet: { tone: 'cyan', back: 27.5, fire: [[-3.5, 1], [4.2, 1]] },
    triplane: { tone: 'cyan', back: 28, fire: [[-4.5, 1.2], [4.4, 1.2]] },
    raven: { tone: 'cyan', back: 30.2, fire: [[-3.9, 1], [4.3, 1]] },
    grappler: { tone: 'cyan', back: 34.1, fire: [[-5.4, 1.4], [5.7, 1.4]] },
    dragonfly: { tone: 'cyan', back: 28.8, fire: [[-3.4, .8], [2.7, .8]] },
    lancer: { tone: 'cyan', back: 34.3, fire: [[-3.9, .9], [2.9, .9]] },
    rocket: { tone: 'cyan', back: 31.2, fire: [[0, 1.6]] },
    mercy: { tone: 'cyan', back: 34.1, fire: [[0, 1.4]] },
    eagle: { tone: 'cyan', back: 29.5, fire: [[-3.2, .9], [3.9, .9]] },
    racer: { tone: 'cyan', back: 34.1, fire: [[-5.5, 1.3], [5.6, 1.3]] },
    ninth: { tone: 'cyan', back: 26.8, fire: [[0, 1.4]] },
    breaker: { tone: 'orange', back: 10, fire: [[0, 1.1]] },
    systole: { tone: 'rose', back: 30, fire: [[0, 1.1]] },
    vespera: { tone: 'violet', back: 12.4, fire: [[0, .8]] },
    boreal: { tone: 'cyan', back: 35, fire: [] },
    caldera: { tone: 'orange', back: 18.8, fire: [[0, 1.1]] },
    dionaea: { tone: 'green', back: 28, fire: [] },
    meridian: { tone: 'gold', back: 20.5, fire: [[0, 1.1]] },
    wasp: { tone: 'gold', back: 27, fire: [] },
    trench: { tone: 'cyan', back: 35, fire: [] },
    admiral: { tone: 'orange', back: 30.4, fire: [[0, 1.3]] },
    goliath: { tone: 'orange', back: 35.1, fire: [[-5.6, 1.1], [0, 1.1], [5.5, 1.1]] },
    titan: { tone: 'violet', back: 35, fire: [] },
    sentinel: { tone: 'violet', back: 35, fire: [] },
    heart: { tone: 'cyan', back: 15.4, fire: [[-17, .9], [17.2, .9]] },
    umbra: { tone: 'violet', back: 34, fire: [[0, .7]] },
    // The houses, the ancestors and the factions.
    amaranth: { tone: 'cyan', back: 29.7, fire: [[-6.3, 1], [6.3, 1]] },
    joric: { tone: 'cyan', back: 28.8, fire: [[-5.4, 1], [5.4, 1]] },
    kurogane: { tone: 'red', back: 29.7, fire: [[-4.9, 1], [4.9, 1], [0, 1]] },
    solari: { tone: 'cyan', back: 19.5, fire: [[-5.8, 1], [5.8, 1]] },
    valerius: { tone: 'cyan', back: 24.4, fire: [[-4.4, 1], [4.4, 1]] },
    volkov: { tone: 'red', back: 27.3, fire: [[-4.4, 1], [4.4, 1]] },
    kaelen: { tone: 'cyan', back: 15.1, fire: [[-4.9, 1], [4.9, 1]] },
    ailuran: { tone: 'green', back: 21.4, fire: [[-4.9, 1], [4.9, 1]] },
    bloomstrider: { tone: 'green', back: 19.0, fire: [[-4.9, 1], [4.9, 1]] },
    celestiari: { tone: 'cyan', back: 20.7, fire: [[-4.9, 1], [4.9, 1]] },
    ethereal: { tone: 'violet', back: 24.9, fire: [[-3.9, 1], [3.9, 1]] },
    human: { tone: 'cyan', back: 27.3, fire: [[0, 1.5]] },
    kryllian: { tone: 'orange', back: 27.8, fire: [[-11.2, 1], [11.2, 1]] },
    kryx: { tone: 'orange', back: 20.7, fire: [[-4.4, 1], [4.4, 1]] },
    riftspinner: { tone: 'violet', back: 26.8, fire: [[0, 1.5]] },
    synthetic: { tone: 'cyan', back: 24.4, fire: [[-3.9, 1], [3.9, 1]] },
    freefleet: { tone: 'cyan', back: 18.5, fire: [[-5.4, 1], [5.4, 1], [0, 1]] },
    explorers: { tone: 'cyan', back: 24.4, fire: [[-4.9, 1], [4.9, 1]] },
    solara: { tone: 'orange', back: 19.0, fire: [[-5.4, 1], [5.4, 1]] },
    commerce: { tone: 'cyan', back: 27.3, fire: [[-3.9, 1], [3.9, 1]] },
    goshawk: { tone: 'orange', back: 28.6, fire: [[0, 1.7]] },
    swift: { tone: 'cyan', back: 19.2, fire: [[-5.2, 1.1], [5.2, 1.1]] },
    aeon: { tone: 'violet', back: 32, fire: [[0, 1.1]] },
  };

  // The drawings of the game. They come from the art sheets of the project (folder art), cut by scripts/cut.py
  // into src/art: colour, shape (direction of the surface, for the lights) and glow. This file makes the frames.
  const three = f => ({ a: f('a'), n: f('n'), e: f('e') });

  async function createArt() {
    const S = createSprites(), [raw, sheet, badges] = await Promise.all([loadPieces(), load('icons'), load('badges'), loadWalls(load)]); setTextures(raw); S.behind = await backdrops(load);
    // `paint(k, picture, w, h)` draws one of the three pictures again, in another way.
    const remake = (r, w, h, paint) => three(q => { const c = canvas(w, h), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; paint(k, r[q], r.a.width, r.a.height, q); return c; });
    const size = (r, width) => Object.assign({}, r, { w: width, h: width * r.a.height / r.a.width });
    const spin = (r, a, z = 1) => { const s = Math.ceil(Math.max(r.a.width, r.a.height) * 1.04); const o = remake(r, s, s, (k, i, w, h) => { k.translate(s / 2, s / 2); k.rotate(a); k.scale(z, z); k.drawImage(i, -w / 2, -h / 2); }), k = o.n.getContext('2d'), d = k.getImageData(0, 0, s, s), co = Math.cos(a), si = Math.sin(a); for (let i = 0; i < d.data.length; i += 4) { const x = d.data[i] - 128, y = d.data[i + 1] - 128; d.data[i] = 128 + x * co - y * si; d.data[i + 1] = 128 + x * si + y * co; } k.putImageData(d, 0, 0); return o; };
    // Tails and tentacles: each column moves up and down, more the further it is from the head (on the left).
    const wave = (r, n, amp, from = .3, turns = 1.1) => Array.from({ length: n }, (_, f) => remake(r, r.a.width, r.a.height + amp * 2, (k, i, w, h) => { for (let x = 0; x < w; x += 2) { const u = Math.max(0, (x / w - from) / (1 - from)); k.drawImage(i, x, 0, 2, h, x, amp + Math.round(Math.sin(f / n * 6.2832 - u * turns * 6.2832) * amp * u ** 1.3), 2, h); } }));
    const range = (n, f) => Array.from({ length: n }, (_, i) => f(i / n, i)), pack = (frames, width, facesLeft, big) => { let right = frames.map(f => size(f, width)); const left = facesLeft ? right : right.map(mirror); if (facesLeft) right = right.map(mirror); return { w: right[0].w, h: right[0].h, right, left, hit: big ? null : right.map(white), hitLeft: big ? null : left.map(white) }; };
    // Each ship is seven pictures, from its belly to its back, cut the first time it is seen. Turning round is a plain mirror, in one frame.
    S.ships = {}; for (const [id, f] of Object.entries(FLEET)) { const made = shelf(() => pack(rolls[id](), WIDE$1)); S.ships[id] = { get whole() { return made(); }, exhaust: f.fire, back: f.back, tone: f.tone, smoke: f.smoke }; }
    // The same drawings for others that fly: the wingmen and the ace. Seen from above.
    const lends = (at, id, make) => Object.defineProperty(at, id, { get: shelf(make), enumerable: true, configurable: true }), other = (name, id, w) => lends(S, name, () => pack([rolls[id]()[5]], w)); other('wing', 'vanguard', 60); other('ace', 'raven', 80);
    S.bits = {}; S.orbs = {}; for (const id of ['vanguard', 'bastion', 'phantom', 'solaris', 'weaver', 'prism']) { S.bits[id] = pack([raw['bit_' + id]], { solaris: 24, phantom: 22 }[id] || 19); S.orbs[id] = pack(id === 'vanguard' || id === 'solaris' ? range(8, u => spin(raw['orb_' + id], u * 6.2832)) : [raw['orb_' + id]], 22); }
    const dull = (r, z) => { const e = canvas(r.e.width, r.e.height), k = e.getContext('2d'); k.drawImage(r.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#000'; k.fillRect(0, 0, e.width, e.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = z; k.drawImage(r.e, 0, 0); return { ...r, e }; }; for (const id of ['spinner', 'droneA', 'crystalling', 'shards', 'jelly', 'crystalgun', 'golem', 'crystalmine', 'pillarlaser', 'pillarcrystal', 'icicles', 'spikes', 'bluecube', 'crystals', 'gemrock', 'amethyst', 'chestdiamond']) raw[id] = dull(raw[id], .55);
    // What is alive moves its wings, its claws and its jaws (rig.js). Its frames are made the first time it is seen.
    const lively = (id, r, w, big, joints = JOINTS[id]) => lends(S, id, () => { const { frames, z } = alive(r, joints); return Object.assign(pack(frames, w * z, true, big), { alive: true }); });
    // Enemies that need one picture: name in the game, drawing, width.
    for (const [id, art, w] of [['scout', 'scout', 28], ['wasp', 'wasp', 33], ['blade', 'blade', 44], ['ironclad', 'ironclad', 58], ['stalker', 'stalker', 54], ['barrier', 'barrier', 56], ['layer', 'layer', 27], ['bomber', 'bomber', 60], ['seeker', 'seeker', 13], ['disk', 'disk', 34], ['mechabug', 'mechabug', 31], ['sentry', 'sentry', 50], ['skimmer', 'skimmer', 54], ['strike', 'strike', 58], ['escort', 'escort', 24],
      ['finned', 'finned', 26], ['beetle', 'beetle', 38], ['parasite', 'parasite', 27], ['mosquito', 'mosquito', 34], ['carapace', 'carapace', 48], ['spinner2', 'spinner2', 37], ['reaper', 'reaper', 68], ['carrier', 'carrier', 45], ['plasma', 'plasma', 56], ['dart', 'jet', 36], ['fang', 'crystalgun', 54], ['hunter', 'shards', 27],
      ['flak', 'flak', 40], ['rail', 'rail', 56], ['laserturret', 'laserturret', 32], ['artillery', 'artillery', 48], ['pillarlaser', 'pillarlaser', 40], ['cannon', 'cannon', 38], ['bioturret', 'bioturret', 40], ['spores', 'spores', 40], ['barrel', 'barrel', 15], ['sac', 'sac', 18], ['turret', 'orb', 27],
      ['walker', 'walker', 112], ['dread', 'dread', 138], ['gunner', 'gunner', 134], ['brooder', 'brooder', 122], ['golem', 'golem', 118], ['frigate', 'frigate', 140], ['cruiser', 'cruiser', 142]]) JOINTS[id] || JOINTS[art] ? lively(id, raw[art], w, w > 100) : S[id] = pack([raw[art]], w, true, w > 100);
    // The enemies of each place. Their pictures are made when the ship reaches it (`S.wake`), because there are many.
    // `turns`: a disc that spins: centre and radius.
    const beast = f => {
      const r = raw['foe_' + f.art];
      if (f.turns) { const [u, v, z] = f.turns, R = Math.round(r.a.width * z), disc = remake(r, R * 2, R * 2, (k, i, w, h) => { k.beginPath(); k.arc(R, R, R, 0, 6.3); k.clip(); k.drawImage(i, R - w * u, R - h * v); }), side = Math.ceil(R * 2 * 1.04); return range(6, q => { const s = spin(disc, -q * 6.2832 / 6); return remake(r, r.a.width, r.a.height, (k, i, w, h, q) => { k.drawImage(i, 0, 0); k.save(); k.globalCompositeOperation = 'destination-out'; k.beginPath(); k.arc(w * u, h * v, R * .97, 0, 6.3); k.fill(); k.restore(); k.drawImage(s[q], w * u - side / 2, h * v - side / 2); }); }); }
      return [r];
    };
    for (const [id, f] of Object.entries({ ...data.BESTIARY, ...data.GLASS_FOES })) { if (JOINTS[id]) { lively(id, raw['foe_' + f.art], f.size[0]); continue; } lends(S, id, () => pack(beast(f), f.size[0], true)); }
    // `S.wake` is called on the way into a region: it makes the pictures of who lives there, in the colours of the place.
    S.wake = home => { S.wear(data.STYLES[data.STAGE[home.id]]); for (const id of [...Object.keys(home.mix || {}), home.rush, ...(home.room || []).map(q => q[3])]) if (id) S[id]; };
    const turning = (r, n = 8) => range(n, u => spin(r, u * 6.2832));
    for (const [id, art, w] of [['virus', 'virus', 34], ['spikeball', 'spikeball', 36], ['spore', 'spore2', 24], ['emp', 'emp', 28], ['spike', 'spike', 28], ['crystalmine', 'crystalmine', 32]]) S[id] = pack(turning(raw[art]), w, true); S.rock = pack(turning(raw.rockmid, 10), 21, true); S.boulder = pack(turning(raw.rockbig, 12), 46, true);
    S.brood = pack(wave(raw.crystalling, 6, 4, .4), 31, true); lively('swarmer', raw.swarmer, 30); lively('weaver', raw.weaver, 66); S.krill = pack(wave(raw.jelly, 8, 5, .3), 42, true); lively('xiphos', raw.fangmaw, 52); lively('behemoth', raw.behemoth, 128, true); lively('leviathan', raw.leviathan, 140, true);
    S.option = pack(range(8, u => spin(raw.droneA, u * 1.5708)), 17); S.crate = pack([raw.node], 25); S.chest = pack([raw.strongbox], 35); S.relic = pack([raw.chestdiamond], 30); S.log = pack([raw.card], 18); S.repair = pack([raw.R], 19); S.overdrive = pack([raw.S], 19); S.module = pack([raw.M], 19); S.pulse = pack([raw.pod], 23); S.shard = pack([dull(raw.x2, .35), raw.x1], 9); S.gems = [13, 17].map(w => pack([dull(raw.x2, .35), raw.x1], w)); S.pearl = pack(range(8, u => spin(raw.rings, u * 1.5708)), 17); S.missile = pack([raw.missile], 17); S.turretgun = pack([raw.turretgun], 21, true);
    S.beacon = pack([raw.pylon], 42); S.pass = pack([raw.chip], 25); S.console = pack([raw.tube], 54); S.relay = pack([raw.antenna], 78); S.generator = pack(animate(raw.reactor, 'reactor').frames, 56); S.cargo = pack([raw.freighter], 74); S.hauler = pack([raw.freighter], 110); S.shuttle = pack([raw.medic], 86); S.capsule = pack([raw.lifepod], 21); S.courier = pack([raw.racer], 52); S.mast = pack([raw.emitter], 60); S.probe = pack(turning(raw.drinker, 12), 46); S.bomb = pack(turning(raw.charge, 12), 31); S.wreck = pack([raw.derelict], 108);
    // What is not known yet: only the outline of a ship, with a line of light around it. Each one is made the first time it is asked for.
    const shades = {}; S.shade = id => (shades[id] ||= shelf(() => shade((id ? S.ships[id].whole : S.wreck).right)))();
    function shade(list) { const f = list[Math.min(5, list.length - 1)], p = 5, w = f.a.width, h = f.a.height, W = w + p * 2, H = h + p * 2, flat = c => { const o = canvas(w, h), k = o.getContext('2d'); k.drawImage(f.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = c; k.fillRect(0, 0, w, h); return o; }, on = paint => { const o = canvas(W, H); paint(o.getContext('2d')); return o; }, dark = flat('#05080f'), rim = flat('#9fe8ff'), out = { w: f.w * W / w, h: f.h * H / h, a: on(k => k.drawImage(dark, p, p)), n: on(k => k.drawImage(f.n, p, p)), e: on(k => { for (let i = 0; i < 16; i++) k.drawImage(rim, p + Math.cos(i * .3927) * 3, p + Math.sin(i * .3927) * 3); k.drawImage(flat('#000000'), p, p); }) }; return { w: out.w, h: out.h, right: [out], left: [out] }; }
    S.core = pack(range(8, u => spin(raw.glowcell, u * 6.2832)), 17); S.keeper = pack([raw.reaper], 158, true, true);
    S.giants = createGiants(raw);
    // Loose pieces of the author's, as they are, for what moves in the side-scrolling stages.
    S.piece = id => raw[id]; S.stage = art => stages(art);
    S.jewel = pack([raw.chestdiamond], 32); S.scale = pack([raw.x1], 26);
    // Scenery. The large pieces float far behind: they are darker, so that nobody takes them for a wall.
    const dim = (r, z) => three(q => { const c = canvas(r.a.width, r.a.height), k = c.getContext('2d'); if (q !== 'n') k.filter = `brightness(${q === 'e' ? Math.min(1, z * 1.35) : z})`; k.drawImage(r[q], 0, 0); return c; }); raw.heart = raw.ribheart; for (const id of ['dishrock', 'drillrock', 'gemmine', 'ruinisle']) raw[id] = dim(raw[id], .5);
    // Each piece is animated the first time it is seen: a run goes through a few regions, and there are many pieces.
    const moving = (id, w, over) => { const { frames, fps } = animate(over ? remake(raw[id], raw[id].a.width, raw[id].a.height, (k, i, W, H, q) => { k.translate(0, H); k.scale(1, -1); k.drawImage(i, 0, 0); }) : raw[id], id); return { frames: frames.map(f => size(f, w)), fps }; }, later = (id, make) => lends(S.decor, id, make); S.decor = {}; for (const [id, w] of Object.entries({ coil: 48, tube: 48, boiler: 54, torch: 62, cube: 25, crateface: 20, crystals: 50, ruins: 62, amethyst: 22, rubble: 25, obelisk: 56, teeth: 62, tentacles: 44, geyser: 42, geyser2: 38, roe: 36, tumour: 34, column: 38, column2: 38, catwalk: 93, roots: 80, glands: 52, strands: 150, debris: 22, rockmid: 20, rockbig: 42, cellgold: 22, cellviolet: 21, bone1: 18, bone2: 20, bone3: 16, glowcell: 24, isle: 54, isle2: 70, gemrock: 35, heart: 124, pillarcrystal: 40, icicles: 38, spikes: 38, bluetorch: 62, bluecube: 25, islebig: 72, islemid: 50, pedestal: 29, pedestal2: 38, gemfloat: 30, glasspillar: 25, glasspillar2: 27, arch: 45, gemfloor: 45, gemceil: 46, spiral: 64, crane2: 76, vessel: 68, dishrock: 108, drillrock: 118, gemmine: 106, ruinisle: 116, clutch: 74, drip: 78, monolith: 80, gemarch: 96 })) later(id, () => id === 'tentacles' ? { frames: range(8, u => size(remake(raw[id], raw[id].a.width, raw[id].a.height, (k, i, W, H) => { for (let y = 0; y < H; y += 2) k.drawImage(i, 0, y, W, 2, Math.round(Math.sin(u * 6.2832 + y * .05) * (1 - y / H) * 5), y, W, 2); }), w)) } : moving(id, w));
    for (const id of PROPS) { const w = raw[id].a.width / 2.2 * .96; later(id, () => moving(id, w)); later(id + 's', () => moving(id, w * .56)); later(id + 'h', () => moving(id, w * .8, true)); }
    // The freighter is built with the same metal as the stations: # hull, o window, P cargo panel, - inner wall.
    const HULL = ['.......####.............', '....###oooo###PPPPPPPP##', '#######-oo-###--------##', '..#####oooooo#PPPPPPPP##', '.....#######........###.'], cell = (x, y) => HULL[y]?.[x] || '.', freighter = paint({ code: (x, y) => ({ '#': 1, P: 3 })[cell(x, y)] || 0, back: (x, y) => ({ o: 2, '-': 1 })[cell(x, y)] || 0, mat: () => 0 }, 0, 0, 24, 5); S.prosperity = { w: freighter.w, h: freighter.h, right: [freighter], left: [freighter], hit: [freighter], hitLeft: [freighter] };
    S.poster = Object.fromEntries(Object.keys(FLEET).map(id => [id, frame(`small-${id}.webp`)])); S.poster.hydros = frame('boss-hydros.webp'); S.poster.reliquary = frame('boss-reliquary.webp'); S.portrait = id => `ship-${id}.webp`; // the small picture, and the large one
    // What a region gives its colours to: the drawing is asked for as always, and it comes already dyed (data/style.js).
    let worn = null, made = new Map(), dye = null; S.wear = style => { if (style === worn && !style.fresh) return; style.fresh = false; worn = style; for (const q of made.values()) free(q.now, q.of); made.clear(); dye = style.dye ? dyer(style) : null; };
    const dress = (at, id, key, turn) => { const was = Object.getOwnPropertyDescriptor(at, id), plain = was.get || (() => was.value); Object.defineProperty(at, id, { enumerable: true, configurable: true, get() { const p = plain(); if (!dye || !worn[key].includes(id)) return p; const k = key + id; let q = made.get(k); if (q?.of !== p) { if (q) free(q.now, q.of); made.set(k, q = { of: p, now: turn(p) }); } return q.now; } }); };
    for (const id of new Set(data.STYLES.flatMap(s => s.foes))) dress(S, id, 'foes', p => dye.pack(p)); for (const id of new Set(data.STYLES.flatMap(s => s.props))) dress(S.decor, id, 'props', p => ({ ...p, frames: dye.frames(p.frames) }));
    S.icons = equipment(sheet);
    // The credit that is picked up is the same drawing as its icon, and so is the gate token of the story.
    const coin = (id, size) => { const a = S.icons.canvas(id, 64), n = canvas(64, 64), e = canvas(64, 64), under = (c, col) => { const k = c.getContext('2d'); k.drawImage(a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(0, 0, 64, 64); k.globalCompositeOperation = 'source-atop'; return k; }; under(n, '#8080ff'); const k = under(e, '#000'); k.globalAlpha = .55; k.drawImage(a, 0, 0); return pack([{ a, n, e }], size); }; S.credit = coin('credit', 22); S.token = coin('token', 24);
    S.badges = createBadges(badges); S.bit = createBits(sheet); keep(raw); return S;
  }

  // The picture of the game, and a second one when the graphics card drops the first. It happens when the program of the browser that speaks with the card falls, and everything that was painted on a canvas goes with it: the light, but also the ships. All of it is made again, and the screens never notice, because they always hold the same object.
  async function createStage(canvas) {
    let now = createView(canvas, await createArt()), lost = false, turn = 0;
    // `lost`: there is nothing to draw on. `told`: what main.js does when it is lost and when it is back.
    const own = { told: null, get lost() { return lost; }, draw: (...q) => { if (!lost) now.draw(...q); } };
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); turn++; lost = true; own.told?.(false); });
    canvas.addEventListener('webglcontextrestored', async () => {
      const mine = ++turn, was = now; forget(); clear(); const art = await createArt(); if (mine !== turn) return; // it has fallen again in the meantime
      now = createView(canvas, art); now.turn(was.quality - now.quality); now.setZoom(was.zoom); now.seen.set(was.seen); for (const k of ['ship', 'glass', 'lean']) now[k] = was[k]; lost = false; own.told?.(true);
    });
    return new Proxy(own, { get: (_, k) => k in own ? own[k] : now[k], set: (_, k, v) => { (k in own ? own : now)[k] = v; return true; } });
  }

  // The portraits of the visor (src/art/comms): one sheet for each voice, with its ten gestures. They come as loose files, only when somebody is about to speak.
  const CELL = 384, WIDE = 2160;
  const comm = name => `${globalThis.ART ? 'art/comms/' : '/src/art/comms/'}${name}.webp`;
  const sheets = {}; const sheet = name => sheets[name] ||= Object.assign(new Image(), { src: comm(name) });
  // Which sheet: the static for a voice that nobody sees; and in colour only who is in the ship.
  const faceOf = l => l.who === 'note' ? '' : story.VOICES[l.who] ? 'static' : l.holo ? l.who + '-holo' : l.who;
  // Asked for on the way in, so that nobody has to wait for a face.
  const warm = list => { for (const n of ['static', 'emitter', 'scanlines', ...list]) if (n) sheet(n); };
  const nameOf = (l, S) => l.who === 'devourer' || l.who === 'note' ? '' : S.names[l.who] || (l.who === 'synthetic' && S.chapter === 1 && !S.flags.named ? lang.tr('Station unit') : (story.CAST[l.who]?.name || story.VOICES[l.who] || ''));
  // The frame of the portrait in the picture of the console, and what it is cut with.
  const SHOT = [40, 50, 420, 400], EDGE = [[106, 71], [426, 71], [444, 88], [444, 411], [425, 431], [103, 431], [62, 391], [62, 112]];
  // `q`: { name, mood, holo, t: seconds since it appeared, noise: 0 to 1 of static over it }. `z`: pixels of the canvas for each one of the console.
  function portrait(k, q, time, z) {
    const [X, Y, W, H] = SHOT; k.setTransform(z, 0, 0, z, -X * z, -Y * z); k.clearRect(X, Y, W, H); k.save(); k.beginPath(); for (const p of EDGE) k.lineTo(...p); k.closePath(); k.clip();
    const cx = 251, cy = 262, base = k.createRadialGradient(cx, cy, 20, cx, cy, 250); base.addColorStop(0, q.holo ? '#0f4a5c' : '#2b4152'); base.addColorStop(1, '#04090e'); k.fillStyle = base; k.fillRect(X, Y, W, H);
    const cell = (img, i, alpha, jump = 0) => {
      if (!img.complete || !img.naturalWidth) return; const sx = i % 5 * CELL, sy = Math.floor(i / 5) * CELL, u = Math.min(1, q.t / .37), top = CELL * (1 - u); k.globalAlpha = alpha;
      // It rises from the bottom, and a bad signal pushes some rows aside.
      if (!jump) { if (u > 0) k.drawImage(img, sx, sy + top, CELL, CELL - top, 60, 72 + top * .985, 382, (CELL - top) * .985); return; }
      for (let y = Math.floor(top / 7) * 7; y < CELL; y += 7) { const n = Math.sin(y * 12.9 + Math.floor(time * 24) * 78.2) * 43758.5, r = n - Math.floor(n), x = r > 1 - jump * .5 ? (r - .75) * 90 * jump : 0; k.drawImage(img, sx, sy + y, CELL, 7, 60 + x, 72 + y * .985, 382, 7.2); }
    };
    if (q.name === 'static') cell(sheet('static'), Math.floor(time * 10) % 10, .95);
    else if (q.name) { if (q.holo) { const e = sheet('emitter'); k.globalAlpha = .76 + .12 * Math.sin(time * 3); k.globalCompositeOperation = 'lighter'; if (e.complete && e.naturalWidth) k.drawImage(e, 62, 431 - 382 * e.naturalHeight / e.naturalWidth, 382, 382 * e.naturalHeight / e.naturalWidth); k.globalCompositeOperation = 'source-over'; } cell(sheet(q.name), Math.max(0, story.GESTURES.indexOf(q.mood)), q.holo ? .985 - .035 * Math.sin(4.38 * time) : 1, q.holo ? Math.max(q.noise, time % 5.3 < .12 ? .5 : 0) : 0); }
    if (q.noise > 0 && q.name !== 'static') { const t = q.t; q.t = 1; cell(sheet('static'), Math.floor(time * 20) % 10, q.noise * .9); q.t = t; }
    if (q.holo || q.name === 'static' || q.noise > 0) { const s = sheet('scanlines'); k.globalAlpha = .5; if (s.complete && s.naturalWidth) k.drawImage(s, 62, 71, 382, 360); const u = time % 3.8 / 3.8, y = 60 + u * 420, g = k.createLinearGradient(0, y - 26, 0, y + 26); g.addColorStop(0, '#2ddcea00'); g.addColorStop(.5, '#9ff6ff38'); g.addColorStop(1, '#2ddcea00'); k.globalAlpha = 1; k.globalCompositeOperation = 'lighter'; k.fillStyle = g; k.fillRect(X, y - 26, W, 52); k.globalCompositeOperation = 'source-over'; }
    k.restore(); k.globalAlpha = 1;
  }
  // The signal of whoever speaks: forty-five bars. `loud`: 0 to 1.
  function signal(k, w, h, f, loud) { k.clearRect(0, 0, w, h); for (let l = 0; l < 45; l++) { const v = Math.abs(.53 * Math.sin(25 * f + l) + .28 * Math.sin(41 * f - 1.52 * l) + .18 * Math.cos(60 * f + .43 * l)) * loud, b = Math.max(1.5, v * h * .92), x = l / 45 * w; k.fillStyle = l % 3 ? '#2ddcea' : '#99ffff'; k.globalAlpha = .35 + v * .65; k.fillRect(x, (h - b) / 2, w / 45 * .56, b); } k.globalAlpha = 1; }
  // Which of the eleven faces goes with a relation, for the background of a box: it is seen, never said.
  const tie = n => `background-image:url(${comm('faces')});background-size:1100% 100%;background-position:${(n + 5) * 10}% 0`;
  // The whole illustration of one of the two, cut to the box and never stretched.
  const poster = name => `background-image:url(${comm(name + '-full')})`;
  // One gesture of a voice as the background of a box, which has to be square.
  const bust = (name, mood = 'neutral') => { const i = story.GESTURES.indexOf(mood); return `background-image:url(${comm(name)});background-size:500% 200%;background-position:${i % 5 * 25}% ${Math.floor(i / 5) * 100}%`; };

  exports.PLACES = PLACES;
  exports.SHOT = SHOT;
  exports.WIDE = WIDE;
  exports.ZOOMS = ZOOMS;
  exports.backdrop = backdrop;
  exports.bust = bust;
  exports.comm = comm;
  exports.createStage = createStage;
  exports.faceOf = faceOf;
  exports.frame = frame;
  exports.nameOf = nameOf$1;
  exports.nameOf$1 = nameOf;
  exports.portrait = portrait;
  exports.poster = poster;
  exports.preview = preview;
  exports.rimOf = rimOf;
  exports.signal = signal;
  exports.tie = tie;
  exports.warm = warm;

}));
