define(['exports', './data', './rules'], (function (exports, data, rules) { 'use strict';

  // Everything made of light, painted once at the start: comets (shots), bursts, the rift beam and engine fire.
  const canvas$1 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, rnd$2 = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const TONES = { cyan: ['#1b4fd8', '#39c8ff', '#d8fbff'], violet: ['#5a1fb8', '#c65cff', '#ffe6ff'], orange: ['#b8360c', '#ff9a2e', '#fff2c4'], gold: ['#a8620f', '#ffcf4a', '#fffbe0'], rose: ['#8a1470', '#ff5fd0', '#fff0fb'], green: ['#0c7a3a', '#4dff9a', '#eafff0'] };
  const SCALE = 3; // pixels for each world unit
  function comet(tone, seed) {
    const [dark, mid, hot] = TONES[tone], [c, k] = canvas$1(132, 42), r = rnd$2(seed), x = 112, y = 21; k.globalCompositeOperation = 'lighter'; k.lineCap = 'round';
    const tail = (l, h, c0, c1) => { const g = k.createLinearGradient(x - l, 0, x, 0); g.addColorStop(0, c0 + '00'); g.addColorStop(1, c1); k.fillStyle = g; k.beginPath(); k.moveTo(x - l, y); k.quadraticCurveTo(x - l * .4, y - h * .55, x, y - h); k.arc(x, y, h, -1.57, 1.57); k.quadraticCurveTo(x - l * .4, y + h * .55, x - l, y); k.fill(); };
    k.shadowColor = mid; k.shadowBlur = 12; tail(104, 9, dark, dark); tail(80, 6.5, mid, mid); k.shadowBlur = 4; tail(44, 4, hot, '#ffffff');
    for (let i = 0; i < 9; i++) { const v = y + (r() - .5) * 22, a = x - 20 - r() * 70, l = 8 + r() * 24; k.strokeStyle = i % 3 ? mid : hot; k.globalAlpha = .75; k.lineWidth = 1 + r() * 1.4; k.beginPath(); k.moveTo(a, y + (v - y) * .8); k.lineTo(a + l, y + (v - y) * .55); k.stroke(); } return c;
  }
  function burst(tone, seed, rays = 12) {
    const [dark, mid, hot] = TONES[tone], [c, k] = canvas$1(192, 192), r = rnd$2(seed); k.translate(96, 96); k.globalCompositeOperation = 'lighter'; const g = k.createRadialGradient(0, 0, 0, 0, 0, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(.22, hot); g.addColorStop(.5, mid + '99'); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, 60, 0, 6.3); k.fill();
    for (let i = 0; i < rays; i++) { const a = i / rays * 6.283 + r() * .4, l = 40 + r() * 54, w = 2 + r() * 5; k.save(); k.rotate(a); const q = k.createLinearGradient(0, 0, l, 0); q.addColorStop(0, '#ffffff'); q.addColorStop(.45, mid); q.addColorStop(1, dark + '00'); k.fillStyle = q; k.beginPath(); k.moveTo(6, -w); k.lineTo(l, 0); k.lineTo(6, w); k.fill(); k.restore(); } return c;
  }
  // A strip that repeats sideways: violet edge, blue body, white core, and lightning that runs over it.
  function beam([dark, mid], seed) {
    const W = 384, H = 96, [c, k] = canvas$1(W, H), r = rnd$2(seed), wob = (x, n) => Math.sin(x / W * 6.283 * n + seed) * .5 + Math.sin(x / W * 6.283 * (n * 2 + 1) + seed * 2) * .3; k.globalCompositeOperation = 'lighter';
    for (let x = 0; x < W; x += 2) { const e = 40 + wob(x, 3) * 9, b = 26 + wob(x, 5) * 5, w = 6 + wob(x, 7) * 3, g = k.createLinearGradient(0, 48 - e, 0, 48 + e); g.addColorStop(0, dark + '00'); g.addColorStop(.22, dark); g.addColorStop(.5 - b / e * .3, mid); g.addColorStop(.5 - w / e * .5, '#ffffff'); g.addColorStop(.5 + w / e * .5, '#ffffff'); g.addColorStop(.5 + b / e * .3, mid); g.addColorStop(.78, dark); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.fillRect(x, 48 - e, 2, e * 2); }
    k.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const x0 = r() * W, side = i % 2 ? 1 : -1, pts = Array.from({ length: 22 }, (_, j) => [j * 8 + r() * 5, 48 + side * (6 + 30 * Math.sin(j / 21 * 3.14)) + (r() - .5) * 19]); for (const [w, col] of [[3.4, mid], [1.1, '#ffffff']]) for (const off of [0, -W]) { k.strokeStyle = col; k.lineWidth = w; k.beginPath(); pts.forEach(([x, y]) => k.lineTo(x0 + x + off, y)); k.stroke(); } } return c;
  }
  // Engine fire: several tongues of different length, white at the nozzle.
  function fire(tone, seed) {
    const [dark, mid, hot] = TONES[tone], [c, k] = canvas$1(120, 48), r = rnd$2(seed); k.globalCompositeOperation = 'lighter'; for (const [n, l, h, col, end] of [[6, 108, 11, dark, dark], [6, 80, 8, mid, dark], [4, 48, 5, hot, mid]]) for (let i = 0; i < n; i++) { const y = 24 + (i / (n - 1) - .5) * h * 1.5, q = l * (.55 + r() * .45) * (1 - Math.abs(i / (n - 1) - .5) * .7), g = k.createLinearGradient(120, 0, 120 - q, 0); g.addColorStop(0, col); g.addColorStop(1, end + '00'); k.fillStyle = g; k.globalAlpha = .7; k.beginPath(); k.moveTo(120, y - h * .5); k.quadraticCurveTo(120 - q * .4, y - h * .6, 120 - q, y + (24 - y) * .7 + (r() - .5) * 5); k.quadraticCurveTo(120 - q * .4, y + h * .6, 120, y + h * .5); k.fill(); } return c;
  }
  function createEnergy(E) {
    const make = f => Object.fromEntries(Object.keys(TONES).map(t => [t, [1, 2, 3].map(i => f(t, i * 977 + 13))])), comets = make(comet), bursts = make(burst), fires = make(fire), beams = { rift: [beam(['#5a24d0', '#3fb4ff'], 3), beam(['#5a24d0', '#3fb4ff'], 8)], gold: [beam(['#a8420c', '#ffb23c'], 4), beam(['#a8420c', '#ffb23c'], 9)], rose: [beam(['#5a16a0', '#ff5fd8'], 5), beam(['#5a16a0', '#ff5fd8'], 6)], red: [beam(['#8a0c1c', '#ff4a3c'], 7), beam(['#8a0c1c', '#ff4a3c'], 10)], acid: [beam(['#2f7a0c', '#c6ff3c'], 11), beam(['#2f7a0c', '#c6ff3c'], 12)], green: [beam(['#0c7a4a', '#4dffa8'], 13), beam(['#0c7a4a', '#4dffa8'], 14)] }, any = l => l[Math.random() * l.length | 0];
    const at = (x, y, c, s, f) => { E.save(); E.transform(c, s, -s, c, x, y); f(); E.restore(); };
    return {
      comet(tone, x, y, c, s, z = 1) { const l = 132 / SCALE * z, h = 42 / SCALE * z; at(x, y, c, s, () => E.drawImage(any(comets[tone]), -l * .85, -h / 2, l, h)); },
      burst(tone, x, y, r, a = 0, alpha = 1) { E.globalAlpha = alpha; at(x, y, Math.cos(a), Math.sin(a), () => E.drawImage(any(bursts[tone]), -r, -r, r * 2, r * 2)); E.globalAlpha = 1; },
      fire(tone, x, y, dir, l, h) { at(x, y, dir, 0, () => { E.drawImage(any(fires[tone]), -l, -h, l, h * 2); }); },
      // The same beam, standing up.
      column(kind, x, y0, y1, h, time) { E.save(); E.translate(x, y0); E.rotate(1.5708); this.beam(kind, 0, 0, 1, y1 - y0, h, time); E.restore(); },
      beam(kind, x, y, dir, len, h, time) { const t = beams[kind], z = h / 40, w = 384 * z, off = (time * 420) % w; E.save(); E.beginPath(); E.rect(dir > 0 ? x : x - len, y - h * 1.3, len, h * 2.6); E.clip(); E.translate(x, y); E.scale(dir, 1); for (let i = off - w; i < len; i += w) E.drawImage(t[Math.floor(time * 20) % 2], i, -48 * z, w + .3, 96 * z); E.restore(); },
    };
  }

  // Tileable noise, computed once: smooth clouds, and cells (nearest and second nearest point) for rock and crystal.
  const N = 256;
  const rnd$1 = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function clouds(size, seed, first = 4, octaves = 5) {
    const out = new Float32Array(size * size); let amp = 1, sum = 0;
    for (let o = 0, cells = first; o < octaves; o++, cells *= 2, amp *= .5) { const r = rnd$1(seed + o * 101), g = Float32Array.from({ length: cells * cells }, r), s = cells / size; sum += amp; for (let y = 0; y < size; y++) { const v = y * s, j = Math.floor(v), fy = v - j, wy = fy * fy * (3 - 2 * fy), a = j % cells * cells, b = (j + 1) % cells * cells; for (let x = 0; x < size; x++) { const u = x * s, i = Math.floor(u), fx = u - i, wx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cells, i0 = i % cells; out[y * size + x] += amp * ((g[a + i0] * (1 - wx) + g[a + i1] * wx) * (1 - wy) + (g[b + i0] * (1 - wx) + g[b + i1] * wx) * wy); } } }
    for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
  }
  function cells(size, seed, n) {
    const r = rnd$1(seed), px = [], py = [], tone = [], edge = new Float32Array(size * size), id = new Float32Array(size * size), slope = new Float32Array(size * size), s = size / n; for (let i = 0; i < n * n; i++) { px.push((i % n + r()) * s); py.push((Math.floor(i / n) + r()) * s); tone.push(r()); }
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { let d1 = 1e9, d2 = 1e9, best = 0, bx = 0, by = 0; const cx = Math.floor(x / s), cy = Math.floor(y / s); for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const k = (cy + b + n) % n * n + (cx + a + n) % n; let dx = px[k] - x, dy = py[k] - y; if (dx > size / 2) dx -= size; if (dx < -size / 2) dx += size; if (dy > size / 2) dy -= size; if (dy < -size / 2) dy += size; const d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; best = k; bx = dx; by = dy; } else if (d < d2) d2 = d; } const i = y * size + x; edge[i] = Math.sqrt(d2) - Math.sqrt(d1); id[i] = tone[best]; slope[i] = (Math.cos(tone[best] * 40) * bx + Math.sin(tone[best] * 40) * by) / s; }
    return { edge, id, slope };
  }
  const soft = clouds(N, 11, 4, 5), rough = clouds(N, 29, 16, 3), rock$1 = cells(N, 5, 9), shard = cells(N, 8, 6);
  const at = (field, x, y) => field[(y & N - 1) * N + (x & N - 1)];

  // Pixel-art rasteriser at twice the resolution of the world. Every object is a stack of flat colour planes with
  // hard edges and an outline for each part. From the shape of each part it also works out the volume, so the
  // lights of the scene can shade it. Each drawing gives three pictures: `a` colour, `n` direction of the
  // surface, and `e` what shines by itself.
  const Z = 2, INK = '#0b0911';
  const RAMPS = {
    r: ['#430d25', '#8f1a3a', '#d42f4b', '#ff7a6b'], s: ['#1a2733', '#3b5262', '#6f8b9b', '#c0d6d8'], d: ['#14121f', '#29263a', '#474360', '#777195'], g: ['#1d3330', '#3d5f55', '#6b9474', '#b0cf9c'],
    b: ['#2c1f28', '#54404a', '#836b6b', '#b9a294'], o: ['#4a1420', '#a5351a', '#ec651f', '#ffb454'], p: ['#25124a', '#51299a', '#8752dd', '#c79bff'], a: ['#4d2c0c', '#98651a', '#dea42f', '#ffe588'],
    n: ['#4f3540', '#96706c', '#d4b08e', '#fae9ca'], t: ['#092c3a', '#125e68', '#25a095', '#86edc9'], u: ['#141c4a', '#263c8a', '#406bd6', '#86b0ff'], v: ['#3f1140', '#86226f', '#d042a0', '#ff98d2'],
  };
  const FLAT = { w: '#ffffff', y: '#fff3a6', c: '#5fdcff', k: INK, m: '#ff6fa8', e: '#ff4433', l: '#86ff7d', f: '#ffb13d' }, GLOW$1 = new Set('ycmelf');
  const ALIVE = new Set('pto'), rgb$1 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), PAL = {}; for (const [k, v] of Object.entries(FLAT)) PAL[k] = rgb$1(v); for (const [k, v] of Object.entries(RAMPS)) v.forEach((c, i) => { PAL[k + i] = rgb$1(c); });

  function sheet(W, H) { return { W, H, a: new Uint8ClampedArray(W * H * 4), n: new Uint8ClampedArray(W * H * 4), e: new Uint8ClampedArray(W * H * 4) }; }
  const canvasOf = (data, W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(new ImageData(data, W, H), 0, 0); return c; };
  const toCanvases = s => ({ a: canvasOf(s.a, s.W, s.H), n: canvasOf(s.n, s.W, s.H), e: canvasOf(s.e, s.W, s.H), w: s.W / Z, h: s.H / Z });

  // See the README for the drawing language. `parts` is a list of parts; a part is a list of strings:
  //   'r2 x,y x,y x,y' polygon, 'r2- …' line, 'r2* …' pixels, 'r2# x,y,w,h' rectangle, 'r2o x,y,rx,ry' ellipse
  // Options in the first element: { flip: h } mirrors top to bottom, { sy, cy } squeezes, { dx, dy } moves, { bare } without outline.
  function draw(w, h, parts, { sx = 1, rocky = false } = {}) {
    const W = Math.round(w * Z), H = Math.round(h * Z), out = sheet(W, H);
    for (const [partNo, part] of parts.entries()) {
      let o = {}, list = part; if (typeof part[0] === 'object') { o = part[0]; list = part.slice(1); } const layer = new Array(W * H); let x0 = W, x1 = 0, y0 = H, y1 = 0;
      const place = (x, y) => { if (o.flip) y = o.flip - y; if (o.sy) y = (y - o.cy) * o.sy + o.cy; return [((x + (o.dx || 0) - w / 2) * sx + w / 2) * Z, (y + (o.dy || 0)) * Z]; };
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
        let c = PAL[key], k = 1; const ramp = RAMPS[key[0]], shine = GLOW$1.has(key[0]) && key.length === 1; let nx = high(j - 1) - high(j + 1), ny = high(j - bw) - high(j + bw);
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
  // A copy with a fixed light, for the icons of the menus.
  function lit(s) { const W = s.a.width, H = s.a.height, a = s.a.getContext('2d').getImageData(0, 0, W, H), n = s.n.getContext('2d').getImageData(0, 0, W, H).data, e = s.e.getContext('2d').getImageData(0, 0, W, H).data; for (let i = 0; i < a.data.length; i += 4) { const nx = (n[i] - 128) / 127, ny = (n[i + 1] - 128) / 127, k = .78 + Math.max(0, -nx * .3 - ny * .75 + .3) * .8; for (let q = 0; q < 3; q++) a.data[i + q] = a.data[i + q] * (e[i + q] ? 1 : k); } const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(a, 0, 0); return c; }
  function mirror(s) { const flip = (c, fix) => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const x = k.getContext('2d'); x.translate(k.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); if (fix) { const d = x.getImageData(0, 0, k.width, k.height); for (let i = 0; i < d.data.length; i += 4) d.data[i] = 256 - d.data[i]; x.putImageData(d, 0, 0); } return k; }; return { a: flip(s.a), n: flip(s.n, true), e: flip(s.e), w: s.w, h: s.h }; }
  function white(s) { const k = document.createElement('canvas'); k.width = s.a.width; k.height = s.a.height; const x = k.getContext('2d'); x.drawImage(s.a, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, k.width, k.height); return { ...s, a: k, e: k }; }

  // Paints pieces of the map pixel by pixel, in world coordinates, so rock, metal and crystal run on from tile
  // to tile without repeating. Gives colour, surface direction and glow, like the sprites.
  const T = rules.TILE * Z, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hex$1 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), ramp = list => { const c = list.map(hex$1); return Array.from({ length: 12 }, (_, i) => { const u = i / 11 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(u)); return mix(c[k], c[k + 1], u - k); }); };
  const MATERIALS = [
    { c: ramp(['#0f1521', '#273241', '#4a5a69', '#7d8f9b', '#cfdde0']), back: ramp(['#0b1020', '#141d35', '#1f2c4a', '#31456a']), light: hex$1('#ffd27a'), map: '#6b8c9e' }, { c: ramp(['#1a1420', '#3a2b38', '#63505a', '#967e79', '#d8c1a4']), back: ramp(['#0f0b16', '#1a1422', '#271e30', '#382b3f']), light: hex$1('#ffb35a'), map: '#8a7270' },
    { c: ramp(['#1c0f14', '#4b2420', '#87462c', '#c57b48', '#f3c48a']), back: ramp(['#120c12', '#22161a', '#352021', '#4e302a']), light: hex$1('#ff8a3c'), map: '#a8653c' }, { c: ramp(['#170a33', '#36206b', '#5c37ac', '#9568e4', '#e3c4ff']), back: ramp(['#0f0724', '#1a0e3a', '#281755', '#3b2478']), light: hex$1('#62f5dd'), map: '#8658cf' },
    { c: ramp(['#1c060c', '#4a1420', '#8a2f3a', '#c9826a', '#f0dcb4']), back: ramp(['#14060b', '#2a0c14', '#401520', '#5a2029']), light: hex$1('#ff8a6a'), map: '#b04a55' },
  ];
  // Painted walls: a strip for floors and one for ceilings, 32 pixels deep, and what fills the inside. Without `skin`, drawn by hand.
  const TEX = {}, SKIN = { 0: { floor: 'floor', ceil: 'ceil', gain: [1.2, 1.24, 1.3], block: 'grate', round: 5 }, 2: { floor: 'floor', ceil: 'ceil', gain: [1.5, 1.05, .86], block: 'grate', round: 6, rough: 5 }, 3: { floor: 'cfloor', ceil: 'cceil', fill: 'veinrock', gain: [1.16, 1.06, 1.4], block: 'gems', round: 9, rough: 5 }, 4: { floor: 'bonefloor', ceil: 'boneceil', fill: 'meat', gain: [1.05, 1.02, 1.05], block: 'growth', round: 13, rough: 4 } };
  function setTextures(raw) { for (const [id, r] of Object.entries(raw)) if (id.startsWith('t_')) { const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data; TEX[id.slice(2)] = { a: read(r.a), e: read(r.e), w: r.a.width, h: r.a.height }; } }
  const fold = (v, n) => { v = (v % (2 * n) + 2 * n) % (2 * n); return v < n ? v : 2 * n - 1 - v; }, texel = (id, x, y) => { const t = TEX[id]; return [t, ((y | 0) * t.w + (x | 0)) * 4]; };
  const hash$1 = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; };
  const CRACK = [[8, 0, 7, 4], [7, 4, 9, 7], [9, 7, 6, 11], [6, 11, 7, 16], [9, 7, 13, 5], [13, 5, 16, 6], [6, 11, 2, 9], [2, 9, 0, 10], [9, 7, 12, 12], [12, 12, 11, 16]];
  const toLine = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };

  // `w` answers code(x,y), back(x,y), mat(x,y), worn(x,y) for tiles. Paints `cols` × `rows` tiles from (tx0, ty0).
  // `tone`: { c: colour, k: how much of it }, to paint a material in another colour.
  function paint(w, tx0, ty0, cols, rows, tone) {
    const W = cols * T, H = rows * T, out = sheet(W, H), height = new Float32Array(W * H), metal = new Uint8Array(W * H);
    for (let ty = 0; ty < rows; ty++) for (let tx = 0; tx < cols; tx++) {
      const gx = tx0 + tx, gy = ty0 + ty, code = w.code(gx, gy), back = w.back(gx, gy); if (!code && !back) continue; const m = w.mat(gx, gy), M = MATERIALS[m], hard = m === 0 || m === 2, seed = hash$1(gx, gy), n = (x, y) => w.code(gx + x, gy + y), solid = code > 0, open = (x, y) => solid ? !n(x, y) : n(x, y) > 0;
      const u = open(0, -1), d = open(0, 1), l = open(-1, 0), r = open(1, 0), ul = open(-1, -1), ur = open(1, -1), dl = open(-1, 1), dr = open(1, 1), kind = seed % 13, plate = hash$1(gx >> 1, gy) % 5, worn = solid && w.worn?.(gx, gy);
      for (let fy = 0; fy < T; fy++) for (let fx = 0; fx < T; fx++) {
        const px = tx * T + fx, py = ty * T + fy, wx = gx * T + fx, wy = gy * T + fy, i = py * W + px, p = i * 4, ax = l ? fx + .5 : r ? T - fx - .5 : 99, bx = r && l ? Math.min(fx + .5, T - fx - .5) : ax, ay = u ? fy + .5 : d ? T - fy - .5 : 99, by = u && d ? Math.min(fy + .5, T - fy - .5) : ay; let e = Math.min(bx, by); // distance to the open side
        if (ul) e = Math.min(e, Math.hypot(fx, fy)); if (ur) e = Math.min(e, Math.hypot(T - fx, fy)); if (dl) e = Math.min(e, Math.hypot(fx, T - fy)); if (dr) e = Math.min(e, Math.hypot(T - fx, T - fy));
        let v = 5, h = 0, glow = null, col = null, shiny = 0; const s = at(soft, wx, wy), g = at(rough, wx, wy), skin = TEX.floor && SKIN[m];
        if (skin && (code === rules.SOLID || code === rules.CRACKED)) {
          const R = skin.round; if (bx < R && by < R) e = Math.min(e, R - Math.hypot(R - bx, R - by)); if (skin.rough) e -= at(rough, wx * 1.4 | 0, wy * 1.4 | 0) * skin.rough - 1; if (e <= 0) { if (back || code === rules.CRACKED) backdrop(); continue; }
          if (code === rules.CRACKED) { const t = TEX[skin.block], [, k] = texel(skin.block, fx / T * t.w, fy / T * t.h); if (t.a[k + 3] < 120) { backdrop(); continue; } col = [t.a[k], t.a[k + 1], t.a[k + 2]].map(q => q * (m === 3 ? .8 : 1.25)); h = 6; if (worn && s > .5) glow = [255, 130, 50]; if (e < 1.5) col = col.map(q => q * .4); put(col); continue; }
          const du = u ? fy : 99, dd = d ? T - 1 - fy : 99, dw = Math.min(l ? fx : 99, r ? T - 1 - fx : 99), dep = Math.min(31, Math.max(0, e | 0)), edge = e < 99 || ul || ur || dl || dr; let pick = null;
          if (edge) { const roof = dd < du && dd <= dw, side = dw < du && dw < dd, strip = roof ? skin.ceil : skin.floor, t = TEX[strip], run = side ? wy + 96 : wx, x = t.w % T ? fold(run, t.w) : (run % t.w + t.w) % t.w, [, k] = texel(strip, x, roof ? 31 - dep : dep); pick = [t.a[k], t.a[k + 1], t.a[k + 2]]; const z = [t.e[k], t.e[k + 1], t.e[k + 2]]; if (z[0] + z[1] + z[2] > 60) glow = z; }
          if (skin.fill && (!edge || dep > 13)) { const t = TEX[skin.fill], [, k] = texel(skin.fill, fold(wx, t.w), fold(wy, t.h)), deep = edge ? 1 : .74, f = [t.a[k] * deep, t.a[k + 1] * deep, t.a[k + 2] * deep], w = edge ? Math.min(1, (dep - 13) / 10) : 1; pick = pick ? mix(pick, f, w) : f; const z = [t.e[k], t.e[k + 1], t.e[k + 2]]; if (w > .5 && z[2] > 60) glow = z.map(q => q * .7); }
          if (pick) { h = Math.min(e, 10) * .8 + (pick[0] + pick[1] + pick[2]) / 85; shiny = m === 4 ? 1 : pick[2] > 90 ? 1 : 0; const q = e < 1.6 ? .3 : 1; put([pick[0] * skin.gain[0] * q, pick[1] * skin.gain[1] * q, pick[2] * skin.gain[2] * q]); continue; }
        }
        if (solid && code !== rules.PANEL) {
          const R = hard ? 7 : 20; if (bx < R && by < R) e = Math.min(e, R - Math.hypot(R - bx, R - by)); if (!hard) e -= at(rough, wx * 1.4 | 0, wy * 1.4 | 0) * 9 - 1.5; if (e <= 0) { if (back) backdrop(); continue; } // outside the rounded or broken edge
          if (hard) {
            shiny = 1; const cx = (wx + (gy & 1) * 24) % 64, inner = e > 9; h = Math.min(e, 6) * 1.5; v = 4.6 + (hash$1((wx + (gy & 1) * 24) >> 6, gy) % 100) / 70 + (g - .5) * 1.1; if (m === 2) { const rust = at(soft, wx * 2, wy * 2); v += (rust - .5) * 6; if (rust < .36) col = [58, 26, 24]; }
            if (e < 2) v = 1; else if (e < 6) v = u && fy < 6 ? 9.5 : l && fx < 6 ? 7.5 : 3.4; else if (e < 7.2) v = 1.5;
            if (inner) {
              if (cx < 2 || fy < 1.5) { v = 1.4; h -= 2; } else if (cx < 3.2 || fy < 2.6) v += 2; if ((cx === 6 || cx === 58) && (fy === 6 || fy === 26)) { v = 9; h += 2; }
              if (kind === 1 && fx > 5 && fx < 27 && fy > 7 && fy < 26) { v = fy % 5 < 2 ? 1 : 5.5; h += fy % 5 < 2 ? -3 : 0; } if (kind === 2 || kind === 3) { const c = Math.abs(fy - 16); if (c < 5) { h += Math.sqrt(25 - c * c) * 1.3; v = 6.6 - c * .2 + (fy < 15 ? 1.6 : -1.4); if (wx % 32 < 4) { v += 1.6; h += 1.5; } } else if (c < 6.5) v = 1; }
              if (kind === 4 && fy > 12 && fy < 19) { v = 1; h -= 2; if (fy > 13 && fy < 18 && fx % 8 < 5) glow = m ? hex$1('#ff6a35') : hex$1('#5fdcff'); } if (kind === 5 && fy > 9 && fy < 21) col = (wx + wy) % 14 < 7 ? [214, 158, 46] : [38, 30, 36]; if (kind === 6 && fx > 7 && fx < 25 && fy > 7 && fy < 24) { v = 1.6; h -= 2; if (fx > 9 && fx < 23 && fy > 9 && fy < 19) { col = [10, 30, 40]; if (fy % 3 === 0 && fx < 12 + seed % 9 + fy % 4) glow = [70, 220, 170]; } else if (fy > 20 && fy < 23 && fx % 4 < 2) glow = [255, 90, 70]; }
              if (plate === 0 && kind > 6) { v += .9; } if (plate === 1 && kind > 6 && fx % 16 > 12) v -= .8; if (g > .74) v -= 1.6;
            }
          } else {
            const F = m === 1 ? rock$1 : shard, k = m === 1 ? 1 : 1, c = at(F.id, wx * k, wy * k), edge = at(F.edge, wx * k, wy * k), sl = at(F.slope, wx * k, wy * k); h = Math.min(e, 16) * 1.1 + sl * (m === 3 ? 26 : 13) + Math.min(edge, 5) * 1.2 + (m === 1 ? g * 7 : 0); v = 3.1 + c * 2.6 + sl * (m === 3 ? 3.4 : 1.6) + (m === 1 ? (g - .5) * 3 : 0); if (edge < 1.3) v = 1;
            if (m === 3) shiny = 1; if (u && by < 9 + g * 6 && fy < T / 2) { v += 2.6; } else if (d && fy > T / 2 && e < 9) v -= 1.6; if (e < 1.4) v = .3; else if (e < 3 && u && fy < 12) v = 10; if (m === 3 && edge < 2 && s > .47) glow = mix([18, 90, 110], [98, 245, 221], Math.min(1, (s - .47) * 6)); if (m === 1 && c > .93 && edge > 3) { col = [92, 140, 190]; shiny = 1; if (g > .6) glow = [40, 80, 130]; } if (e > 26) v -= 1;
          }
          if (code === rules.CRACKED) { let q = 9; for (const line of CRACK) q = Math.min(q, toLine(fx / Z, fy / Z, line)); q += (g - .5) * .5; v += 1.3; if (q < .55) { v = 0; h -= 6; glow = worn ? [255, 140, 60] : [120, 62, 26]; } else if (q < 1.1) v = 9; if (worn && s > .52) v -= 3; }
        } else if (code === rules.PANEL) {
          shiny = 1; const c = fx % 11, y = fy % 11; h = 4; const sheen = ((wx + wy * .6) % 90) / 90; col = mix([22, 34, 96], [70, 128, 236], sheen * sheen * .9 + (fy < 4 ? .2 : 0)); if (c === 0 || y === 0) { col = [12, 16, 44]; h = 2; } else if (c === 1 || y === 1) col = mix(col, [150, 200, 255], .4); if (e < 4) { col = null; v = e < 1.2 ? 0 : fy < 4 && u ? 10 : 6; h = 7; } if (worn) { const q = toLine(fx / Z, fy / Z, CRACK[(seed % 5) * 2]); if (q < .8) { col = [8, 8, 18]; h = 0; } if (s > .57) glow = [255, 150, 60]; }
        } else { backdrop(); continue; }
        put(col || M.c[Math.max(0, Math.min(11, Math.round(v)))]);
        function put(c, dark = 1) { out.a[p] = c[0] * dark; out.a[p + 1] = c[1] * dark; out.a[p + 2] = c[2] * dark; out.a[p + 3] = 255; height[i] = h; metal[i] = shiny ? 255 : 90; if (glow) { out.e[p] = glow[0]; out.e[p + 1] = glow[1]; out.e[p + 2] = glow[2]; } out.e[p + 3] = 255; }
        // The wall behind: recessed, darker, with windows, and in the shade of the walls around it.
        function backdrop() {
          h = -14; v = 5 + (g - .5) * 1.6; glow = null; let shade = 1; if (!solid) { const near = (a, b) => n(a, b) > 0; if (near(0, -1)) shade = Math.min(shade, .32 + fy / 34); if (near(-1, 0)) shade = Math.min(shade, .5 + fx / 34); if (near(1, 0)) shade = Math.min(shade, .5 + (T - fx) / 34); if (near(0, 1)) shade = Math.min(shade, .6 + (T - fy) / 40); if (near(-1, -1)) shade = Math.min(shade, .34 + Math.hypot(fx, fy) / 34); if (near(1, -1)) shade = Math.min(shade, .34 + Math.hypot(T - fx, fy) / 34); shade = Math.min(1, shade); } else shade = .4;
          if (m === 4 && TEX.gut) { const t = TEX.gut, [, k] = texel('gut', fold(wx, t.w), fold(wy, t.h)); h += t.a[k] / 24; put([t.a[k] * .5, t.a[k + 1] * .5, t.a[k + 2] * .55], shade); return; }
          if (hard) { const rib = wx % 96; if (rib < 10) { v = rib < 2 ? 9.5 : rib > 7 ? 2 : 6.5; h += 6; } else if (fy < 2) { v = 2; h -= 2; } else if (fy < 3) v = 8; if ((fy === 20 || fy === 25) && rib >= 10) { v = 8; h += 2; } if (fy === 22 || fy === 27) v = 2; if (plate === 3 && fx > 8 && fx < 24 && fy > 6 && fy < 17) v = fy % 4 < 2 ? 1 : 7; if (back === 2 && fy > 6 && fy < 25 && fx > 3 && fx < 29) { v = 1; h -= 3; if (fy > 8 && fy < 23 && fx > 5 && fx < 27) { const on = hash$1(gx, gy * 3) % 3 !== 0; const c = on ? mix(M.light, [255, 244, 214], fy < 13 ? .5 : 0) : [26, 42, 80]; col = c; if (Math.abs(fx - 16) < 1.5) col = [10, 10, 20]; else if (on) glow = c.map(q => q * .62); else if (fx - fy < 3 && fx - fy > -2) col = [60, 92, 150]; put(col, 1); return; } } }
          else { const F = m === 1 ? rock$1 : shard, c = at(F.id, wx * 2, wy * 2), q = at(F.edge, wx * 2, wy * 2), sl = at(F.slope, wx * 2, wy * 2); v = 2.5 + c * 4 + sl * 3; h += sl * 9; if (q < 1.5) v = 1; if (m === 3 && q < 1.6 && s > .58) glow = [26, 110, 112]; }
          put(M.back[Math.max(0, Math.min(11, Math.round(v)))], shade);
        }
      }
    }
    if (tone) for (const map of [out.a, out.e]) for (let p = 0; p < map.length; p += 4) { if (!map[p + 3]) continue; const l = (map[p] * .34 + map[p + 1] * .42 + map[p + 2] * .24) * 1.34; for (let q = 0; q < 3; q++) map[p + q] = Math.min(255, map[p + q] * (1 - tone.k) + l * tone.c[q] * tone.k); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, p = i * 4; if (!out.a[p + 3]) continue; const c = height[i], f = (a, b) => a >= 0 && b >= 0 && a < W && b < H && out.a[(b * W + a) * 4 + 3] ? height[b * W + a] : c, nx = f(x - 1, y) - f(x + 1, y), ny = f(x, y - 1) - f(x, y + 1), l = Math.hypot(nx, ny, 3.2); out.n[p] = 128 - nx / l * 127; out.n[p + 1] = 128 - ny / l * 127; out.n[p + 2] = metal[i]; out.n[p + 3] = 255; }
    return toCanvases(out);
  }

  // How each region looks: sky, light, what is far away, colour of its walls and rim of the portals that lead to it.
  // To add one, write its line here with the `id` it has in src/data/regions.js. `deep`: which of the four painted backdrops
  // it uses, tinted with `wash` [colour, strength]. `tone`: colour of its walls and how much of it, when they should not look
  // like those of another region with the same material.
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const LOOK = {
    threshold: { fog: '#1c3157', neb1: '#070b1e', neb2: '#16294f', neb3: '#1d5a86', amb: [.50, .56, .74], keyc: [.86, .84, .80], pa: '#7a5668', pb: '#d8a878', pc: '#ffe9c4', ringed: true, deep: [.5, .62, .9, .3] },
    belt: { fog: '#33233f', neb1: '#0c0812', neb2: '#33203a', neb3: '#7a3f3a', amb: [.56, .50, .62], keyc: [.98, .84, .66], pa: '#4b3040', pb: '#96604f', pc: '#e0a878', deep: [.7, .56, .6, .28] },
    eater: { fog: '#3a141c', neb1: '#12050a', neb2: '#2c0c14', neb3: '#6a1f2a', amb: [.62, .50, .54], keyc: [.98, .80, .72], pa: '#2c0c14', pb: '#2c0c14', pc: '#2c0c14', deep: [.44, .40, .46, .97] },
    storm: { fog: '#2a1758', neb1: '#0b0520', neb2: '#2d1261', neb3: '#8e2f9a', amb: [.54, .46, .80], keyc: [.78, .70, 1.0], pa: '#2f2278', pb: '#6a4ac8', pc: '#c2a0ff', ringed: true, deep: [.66, .56, .86, .6] },
    graveyard: { fog: '#3a2f28', neb1: '#08090d', neb2: '#26211f', neb3: '#7a4a26', amb: [.54, .51, .55], keyc: [1, .86, .64], pa: '#33241e', pb: '#8a5733', pc: '#dca45e', deep: [.62, .54, .5, .34] },
    hollow: { fog: '#0f4650', neb1: '#03121a', neb2: '#0b3947', neb3: '#1d9088', amb: [.46, .58, .72], keyc: [.70, .96, 1], pa: '#124653', pb: '#359aa4', pc: '#b4fff0', ringed: true, deep: [.5, .84, .84, .6] },
    forge: { fog: '#4a2610', neb1: '#0e0705', neb2: '#3c1c0c', neb3: '#b2561a', amb: [.58, .50, .50], keyc: [1, .82, .58], pa: '#5c2810', pb: '#d07428', pc: '#ffdc94', deep: [.86, .6, .42, .42] },
    maw: { fog: '#1f4014', neb1: '#040b04', neb2: '#112a0e', neb3: '#44821c', amb: [.50, .60, .50], keyc: [.86, 1, .72], pa: '#102808', pb: '#102808', pc: '#102808', deep: [.42, .56, .34, .97] },
    vault: { fog: '#1a3c5c', neb1: '#060a16', neb2: '#12304e', neb3: '#c09030', amb: [.56, .60, .72], keyc: [1, .92, .70], pa: '#5c4a22', pb: '#c8a040', pc: '#fff0b0', ringed: true, deep: [.6, .66, .8, .4] },
    hour: { fog: '#5a6c98', neb1: '#0a1022', neb2: '#2c3c66', neb3: '#9ab4e8', amb: [.62, .68, .84], keyc: [.90, .94, 1], pa: '#4a5a88', pb: '#a4b8e6', pc: '#ffffff', ringed: true, deep: [.8, .86, 1, .5] },
    cradle: { fog: '#30143a', neb1: '#0c0410', neb2: '#280e34', neb3: '#4e8a22', amb: [.58, .52, .62], keyc: [.92, .88, .80], pa: '#280e34', pb: '#280e34', pc: '#280e34', deep: [.46, .44, .52, .97] },
  };
  const FAR = {
    threshold: [['farcity', 260, 180, 640], ['farhulk', 190, 620, 120], ['satellite', 120, 940, 420], ['farship', 170, 860, 690, 1]],
    belt: [['rockbig', 170, 200, 200], ['rockmid', 90, 520, 90], ['rockbig', 120, 760, 620, 1], ['farhulk', 170, 980, 260, 1], ['rockmid', 70, 420, 560]],
    eater: [['isle2', 230, 300, 210], ['isle', 170, 900, 620], ['isle2', 180, 640, 460, 1], ['cellviolet', 60, 560, 160], ['virus', 80, 1000, 250], ['bone2', 70, 180, 520]],
    storm: [['islebig', 230, 220, 160], ['gemrock', 90, 700, 640, 1], ['islebig', 170, 620, 420, 1], ['farship', 170, 900, 200]],
    graveyard: [['farhulk', 250, 190, 190], ['farship', 230, 620, 560, 1], ['farhulk', 150, 900, 130, 1], ['farship', 150, 980, 420], ['farhulk', 120, 420, 660], ['satellite', 90, 560, 280]],
    hollow: [['islebig', 260, 240, 560], ['islebig', 190, 860, 180, 1], ['gemrock', 120, 560, 300], ['gemfloat', 80, 980, 520], ['gemrock', 80, 120, 180, 1]],
    forge: [['farcity', 300, 210, 610], ['farcity', 220, 820, 640, 1], ['satellite', 140, 560, 180], ['farhulk', 170, 960, 230, 1]],
    maw: [['isle2', 250, 240, 520, 1], ['isle', 190, 760, 210], ['bone2', 110, 520, 620], ['bone1', 90, 980, 480], ['cellviolet', 70, 420, 150]],
    vault: [['farcity', 280, 700, 620], ['satellite', 130, 260, 220]], hour: [['islebig', 240, 300, 240], ['gemrock', 110, 820, 560]], cradle: [['isle2', 240, 320, 560], ['bone2', 130, 800, 260], ['bone1', 100, 560, 160]],
  };
  const MORE = {
    threshold: { deep: 0, rim: '#5fdcff' }, belt: { deep: 1, rim: '#ffb35a' }, eater: { deep: 2, rim: '#ff6a5a', bare: true }, storm: { deep: 3, rim: '#c88cff' },
    graveyard: { deep: 1, wash: ['#8a5a30', .62], rim: '#ff9a4a' }, hollow: { deep: 3, wash: ['#1f9a98', .74], rim: '#4dffe0', tone: ['#5cf0e2', .74] }, forge: { deep: 0, wash: ['#c8641c', .66], rim: '#ffd05a', tone: ['#ffb27a', .4] },
    maw: { deep: 2, wash: ['#4c8a20', .7], rim: '#8dff5a', tone: ['#a8d070', .55], bare: true }, vault: { deep: 0, wash: ['#c89a38', .4], rim: '#ffe17c', tone: ['#ffe0a0', .3] }, hour: { deep: 3, wash: ['#9ab4e8', .7], rim: '#e4ecff', tone: ['#dfe8ff', .72] }, cradle: { deep: 2, wash: ['#5a2470', .5], rim: '#c65cff', tone: ['#c8a0d8', .4], bare: true },
  };
  // `bare`: no planet in the sky, because it is the inside of something.
  const PLACES = data.STAGES.map(s => { const m = MORE[s.id] || MORE.threshold; return { ...m, look: Object.fromEntries(Object.entries(LOOK[s.id] || LOOK.threshold).map(([k, v]) => [k, typeof v === 'string' ? rgb(v) : v])), far: FAR[s.id] || FAR.threshold, tone: m.tone && { c: rgb(m.tone[0]), k: m.tone[1] } }; });
  // The backdrop of each region, painted from the four there are.
  function backdrops(four) { return PLACES.map((p, i) => { const base = four[p.deep]; if (!p.wash) return base; const c = document.createElement('canvas'), k = c.getContext('2d'), w = c.width = base.width, h = c.height = base.height; if (i % 2) { k.translate(w, 0); k.scale(-1, 1); } k.drawImage(base, 0, 0); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'color'; k.globalAlpha = p.wash[1]; k.fillStyle = p.wash[0]; k.fillRect(0, 0, w, h); return c; }); }

  // The portals between regions: a window to where they lead, with its colour and its name.
  const LAST = '#ffe17c', HIDDEN = '#c65cff', TORN = '#8dff5a', hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const rimOf = o => o.secret ? HIDDEN : o.torn ? TORN : o.to === 'win' ? LAST : PLACES[o.to].rim;
  const nameOf = o => o.secret ? '???' : o.to === 'win' ? 'The Prosperity' : data.STAGES[o.to].name;
  function createPortalShow({ A, Nn, E, S, energy, ring, line, lamp, puff, X, Y, on }) {
    const say = (text, x, y, size, color) => { for (const k of [A, E]) { k.font = `700 ${size}px "Roboto Condensed",sans-serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = size * .26; k.strokeStyle = k === A ? INK : '#000'; k.strokeText(text, x, y); k.fillStyle = color; k.fillText(text, x, y); } };
    const oval = (k, x, y, rx, ry) => { k.beginPath(); k.ellipse(x, y, rx, ry, 0, 0, 6.2832); };
    return (g, time, moving, U) => {
      for (const o of g.portals) {
        if (!on(o.x, o.y, 170)) continue; const u = Math.min(1, o.t / rules.PORTAL.wait), open = u * u * (3 - 2 * u), x = X(o.x), y = Y(o.y), rx = rules.PORTAL.w * 1.12 * open, ry = rules.PORTAL.h * 1.12 * open, rim = rimOf(o), c = hex(rim).map(v => .25 + v * 1.5), held = Math.min(1, (o.held || 0) / rules.PORTAL.hold); if (rx < 1) continue;
        energy.burst(o.secret ? 'violet' : o.torn ? 'green' : o.to === 'win' ? 'gold' : 'cyan', x, y, ry * 1.7, time * .35, .3); for (const k of [A, Nn]) { k.fillStyle = k === A ? '#05060d' : '#8080ff'; oval(k, x, y, rx, ry); k.fill(); }
        // What is seen through it.
        E.save(); oval(E, x, y, rx, ry); E.fillStyle = '#000'; E.fill(); E.clip();
        if (o.secret) { for (let i = 0; i < 22; i++) { const v = (time * .5 + i / 22) % 1, a = i * 2.4 + v * 5, q = 1 - v; line(E, x + Math.cos(a) * q * rx, y + Math.sin(a) * q * ry, x + Math.cos(a + .3) * q * rx * .82, y + Math.sin(a + .3) * q * ry * .82, i % 3 ? '#6a2aa8' : '#ff9cf0', 2.2); } energy.burst('violet', x, y, 26 + Math.sin(time * 5) * 4, -time); }
        else { const p = S.deep[o.to === 'win' ? 0 : o.to], h = ry * 2.5, w = h * p.width / p.height, pan = (Math.sin(time * .22 + o.y) * .5 + .5) * Math.max(0, w - rx * 2.2); E.globalAlpha = .95; E.drawImage(p, x - rx * 1.1 - pan, y - h / 2, w, h); E.globalAlpha = 1; if (o.to === 'win') { const s = S.prosperity, z = rx * 1.9 / s.w; E.drawImage(s.right[0].a, x - s.w * z / 2, y - s.h * z / 2 + Math.sin(time) * 2, s.w * z, s.h * z); } }
        const dark = E.createRadialGradient(x, y, rx * .3, x, y, ry); dark.addColorStop(0, '#00000000'); dark.addColorStop(1, '#000000b0'); E.fillStyle = dark; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); if (held) { E.fillStyle = '#ffffff'; E.globalAlpha = held * .6; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); E.globalAlpha = 1; } E.restore();
        const wide = 1 + Math.sin(time * 3 + o.y) * .015, k = ry / Math.max(1, rx); for (const [w, col, a] of [[9, rim, .28], [4, rim, .95], [1.4, '#ffffff', .95]]) ring(x, y, rx * wide, col, w, 0, 1, k, a); for (let i = 0; i < 3; i++) { const a = ((time * (i % 2 ? -0.35 : .5) + i / 3) % 1 + 1) % 1; ring(x, y, rx * (1.12 + i * .07), rim, 1.6, a, a + .22, k, .8); }
        if (moving && Math.random() < .6) { const a = Math.random() * 6.28; puff({ look: 'spark', x: o.x + Math.cos(a) * rx * 1.5, y: o.y + Math.sin(a) * ry * 1.4, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 90, life: .5, c: rim }); }
        lamp(o.x, o.y, 210, c, .8 * open); if (u === 1) { say(nameOf(o), x, y - ry - 26 * U * .66, 13.5 * U * .8, o.secret ? '#f0c8ff' : '#ffffff'); say(o.to === 'win' ? 'End of the run' : o.secret ? 'It leads somewhere else' : o.torn ? 'It was inside' : 'Go deeper', x, y - ry - 11 * U * .66, 8.5 * U * .8, rim); }
      }
    };
  }

  // Three passes: light the scene, spread the glow, and enlarge it sharply to the screen.
  const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const MAX_LIGHTS = 36;
  const LIGHT = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D A, N, E, layer, haze; uniform vec2 res, cam; uniform float t, count; uniform vec3 fog, neb1, neb2, neb3, amb, keyc; uniform vec4 L[${MAX_LIGHTS}]; uniform vec3 C[${MAX_LIGHTS}]; uniform vec4 planet; uniform vec3 pa, pb, pc; uniform float ringed, zoom; uniform vec2 layerSize, deepSize; uniform sampler2D deep; uniform vec4 deepTint;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 sky(vec2 q){
  vec2 a = (q + cam * .05) / 900., b = (q + cam * .09) / 620.; float d1 = texture(haze, a + t * .0006).r, d2 = texture(haze, b - t * .0009 + .37).g, d3 = texture(haze, a * 2.3 + d1 * .16).r;
  float cloud = smoothstep(.40, .74, d1 * .62 + d3 * .4), gas = smoothstep(.46, .78, d2 * .72 + d3 * .3);
  vec3 c = mix(neb1, neb2, cloud) + neb3 * gas * (.35 + cloud * .9); c *= .62 + .55 * smoothstep(0., 1., 1. - q.y / res.y / zoom);
  for (int k = 0; k < 2; k++) { float z = k == 0 ? 17. : 41.; vec2 s = q + cam * (k == 0 ? .03 : .08), g = floor(s / z); float h = hash(g + float(k) * 7.); vec2 m = (g + .2 + .6 * vec2(hash(g + 3.1), hash(g + 9.7))) * z; float r = length(floor(s) - floor(m)); float tw = .65 + .35 * sin(t * (1. + h * 3.) + h * 40.); if (h > .45) c += vec3(.8, .88, 1.) * tw * (r < .6 ? .9 * h : 0.); if (k == 1 && h > .84) c += mix(vec3(.6, .8, 1.), vec3(1., .8, .6), hash(g)) * tw * (exp(-r * .8) * .9 + .55 * exp(-r * .22) * step(min(abs(floor(s.x) - floor(m.x)), abs(floor(s.y) - floor(m.y))), .1)); }
  vec2 w = (q - planet.xy) / planet.z; float r = length(w); vec3 sun = normalize(vec3(-.62, -.55, .5));
  if (r < 1.) { vec3 n = vec3(w, sqrt(1. - r * r)); float lat = w.y + w.x * .22, v = texture(haze, vec2(w.x * .24 + n.z * .1 + t * .001, lat * .9)).r, band = texture(haze, vec2(.2, lat * .55 + v * .05)).g; vec3 s = mix(pa, pb, smoothstep(.36, .56, band)); s = mix(s, pc, smoothstep(.52, .7, v * .5 + band * .55)); float li = clamp(dot(n, sun) * 1.25 + .1, 0., 1.); c = mix(neb1 * .5, s, floor(li * 14. + hash(q) * .8) / 14.) + pc * pow(1. - n.z, 3.) * li * .9; } else c += pc * exp(-(r - 1.) * 9.) * .3 * clamp(.6 - w.x * .5 - w.y * .5, 0., 1.);
  if (ringed > .5) { vec2 e = vec2(w.x + w.y * .3, (w.y - w.x * .22) * 3.8); float rr = length(e); if (rr > 1.3 && rr < 2.15 && (w.y - w.x * .22 > 0. || r > 1.)) { float k = texture(haze, vec2(rr * .7, .5)).r; float al = smoothstep(.36, .5, k) * .85 * smoothstep(1.3, 1.36, rr) * smoothstep(2.15, 2.05, rr); c = mix(c, mix(pa, pc, k) * (w.x > .1 && r < 1.5 && w.y < 0. ? .5 : .95), al); } }
  vec3 dp = texture(deep, (q + cam * .11 + vec2(200., 0.)) / deepSize).rgb; c = mix(c, dp * deepTint.rgb * (1. + dp), deepTint.a);
  for (int k = 0; k < 2; k++) { float z = k == 0 ? .62 : 1.12, f = k == 0 ? .16 : .34; vec4 s = texture(layer, (q + cam * vec2(f, f * .8) + float(k) * vec2(311., 170.)) / (layerSize * z)); float lum = max(s.r, max(s.g, s.b)), far = k == 0 ? .84 : .69; far *= 1. - smoothstep(.62, .95, lum) * .45; c = mix(c, mix(s.rgb / max(s.a, .01), fog + neb3 * gas * .3, far), step(.5, s.a)); c += fog * (k == 0 ? .1 : .05); }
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
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, g1, g2; uniform vec2 res, outp; uniform vec4 wave; uniform float hurt, t;
vec2 sharp(vec2 u){ vec2 z = outp / res, p = u * res, i = floor(p), c = fract(p) - .5, m = max(vec2(0.), .5 - .5 / z); return (i + clamp((c - clamp(c, -m, m)) * z + .5, 0., 1.)) / res; }
void main(){ vec2 u = uv; if (wave.w > 0.) { vec2 d = (uv - wave.xy) * res; float r = length(d), k = exp(-pow((r - wave.z) / 16., 2.)) * wave.w; u -= d / max(r, 1.) * k * 9. / res; }
  vec2 v = uv - .5; float ca = hurt * .004; vec3 c = texture(scene, sharp(u)).rgb; if (hurt > .01) { c.r = texture(scene, sharp(u + v * ca * 2.)).r; c.b = texture(scene, sharp(u - v * ca * 2.)).b; }
  c += texture(g1, u).rgb * .55 + texture(g2, u).rgb * .75; float vg = dot(v, v); c *= 1. - vg * .75; c = mix(c, vec3(.75, .06, .1), clamp(hurt * vg * 2.2, 0., .8)); c = min(c, vec3(1.)); c = mix(c, c * c * (3. - 2. * c), .35); o = vec4(c, 1.); }`;

  // WebGL2 side of the drawing: receives the pictures of the frame and the list of lights.
  function createGL(canvas) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const program = frag => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const names = {}; return { p, u: n => names[n] ??= gl.getUniformLocation(p, n) }; };
    const light = program(LIGHT), blur = program(BLUR), final = program(FINAL), quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const texture = (smooth, wrap) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
    const targets = {}, target = (name, w, h) => { let t = targets[name]; if (!t) t = targets[name] = { tex: texture(true), fb: gl.createFramebuffer() }; if (t.w !== w || t.h !== h) { t.w = w; t.h = h; gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0); } return t; };
    const input = { A: texture(), N: texture(), E: texture(true) }, haze = texture(true, true), layers = new Map(), pos = new Float32Array(MAX_LIGHTS * 4), col = new Float32Array(MAX_LIGHTS * 3);
    const bind = (prog, unit, name, tex) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(prog.u(name), unit); }, pass = (to, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }, send = (tex, source) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); };
    return {
      haze(source) { send(haze, source); }, layer(id, source, back) { const t = texture(true, true), d = texture(true, true); send(t, source); send(d, back); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); layers.set(id, { t, d, dw: 800 * back.width / back.height, dh: 800, w: source.width, h: source.height }); }, hasLayer: id => layers.has(id),
      render(pictures, W, H, s) {
        send(input.A, pictures.A); send(input.N, pictures.N); send(input.E, pictures.E); const scene = target('scene', W, H), w2 = W >> 2, h2 = H >> 2, w3 = W >> 4, h3 = H >> 4, L = layers.get(s.region);
        gl.useProgram(light.p); bind(light, 0, 'A', input.A); bind(light, 1, 'N', input.N); bind(light, 2, 'E', input.E); bind(light, 3, 'layer', L.t); bind(light, 4, 'haze', haze); bind(light, 5, 'deep', L.d); gl.uniform2f(light.u('deepSize'), L.dw, L.dh); gl.uniform4f(light.u('deepTint'), ...s.look.deep); gl.uniform2f(light.u('res'), W, H); gl.uniform2f(light.u('cam'), s.x, s.y); gl.uniform2f(light.u('layerSize'), L.w, L.h); gl.uniform1f(light.u('t'), s.time); gl.uniform1f(light.u('zoom'), 2 / s.scale);
        for (const k of ['fog', 'neb1', 'neb2', 'neb3', 'amb', 'keyc', 'pa', 'pb', 'pc']) gl.uniform3fv(light.u(k), s.look[k]); gl.uniform4f(light.u('planet'), ...s.planet, 0); gl.uniform1f(light.u('ringed'), s.look.ringed ? 1 : 0);
        const n = Math.min(MAX_LIGHTS, s.lights.length); s.lights.slice(0, n).forEach((l, i) => { pos.set([l.x, l.y, l.r, l.z || 26], i * 4); col[i * 3] = l.c[0]; col[i * 3 + 1] = l.c[1]; col[i * 3 + 2] = l.c[2]; }); gl.uniform1f(light.u('count'), n); gl.uniform4fv(light.u('L'), pos); gl.uniform3fv(light.u('C'), col); pass(scene.fb, W, H);
        gl.useProgram(blur.p); const go = (from, extra, to, w, h, dx, dy, first) => { bind(blur, 0, 'src', from); bind(blur, 1, 'src2', extra); gl.uniform2f(blur.u('step1'), dx, dy); gl.uniform1f(blur.u('first'), first); pass(to.fb, w, h); }, a1 = target('a1', w2, h2), a2 = target('a2', w2, h2), b1 = target('b1', w3, h3), b2 = target('b2', w3, h3);
        go(input.E, scene.tex, a1, w2, h2, 1.4 / W, 0, 1); go(a1.tex, a1.tex, a2, w2, h2, 0, 1 / h2, 0); go(a2.tex, a2.tex, b1, w3, h3, .8 / w3, 0, 0); go(b1.tex, b1.tex, b2, w3, h3, 0, .9 / h3, 0);
        gl.useProgram(final.p); bind(final, 0, 'scene', scene.tex); bind(final, 1, 'g1', a2.tex); bind(final, 2, 'g2', b2.tex); gl.uniform2f(final.u('res'), W, H); gl.uniform2f(final.u('outp'), canvas.width, canvas.height); gl.uniform4f(final.u('wave'), ...s.wave); gl.uniform1f(final.u('hurt'), s.hurt); gl.uniform1f(final.u('t'), s.time); pass(null, canvas.width, canvas.height);
      },
    };
  }

  // Fire and smoke, computed as noise that eats a ball from the inside out. Each frame has the three pictures.
  const HOT = { fire: [[255, 252, 224], [255, 226, 122], [255, 150, 46], [214, 66, 30], [120, 34, 40]], veil: [[255, 240, 255], [255, 160, 226], [198, 84, 226], [112, 48, 184], [58, 28, 110]] }, SMOKE = { fire: [92, 84, 100], veil: [80, 56, 128] };
  const FRAMES$1 = 12;
  function createFire() {
    const out = {};
    for (const look of ['fire', 'veil']) out[look] = [12, 22, 40].map((R, big) => [0, 1].map(v => Array.from({ length: FRAMES$1 }, (_, f) => {
      const u = f / (FRAMES$1 - 1), S = R * 2 + 4, s = sheet(S, S), grow = .5 + .5 * Math.sqrt(u); const heat = (x, y) => { const d = Math.hypot(x - S / 2, y - S / 2) / (R * grow), k = 96 / R; const n = at(soft, x * k * .5 + v * 90, y * k * .5 + v * 50 - f * 3) * .75 + at(rough, x * k * .4 + v * 31, y * k * .4 - f * 2) * .35; return 1.25 - d * .85 + (n - .55) * 1.7 - u * .75; };
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = heat(x, y), p = (y * S + x) * 4; if (h < .28 || Math.hypot(x - S / 2, y - S / 2) > R) continue; const temp = h * 1.25 - u * 1.15, i = temp > .92 ? 0 : temp > .7 ? 1 : temp > .47 ? 2 : temp > .3 ? 3 : temp > .2 ? 4 : -1, nx = heat(x - 2, y) - heat(x + 2, y), ny = heat(x, y - 2) - heat(x, y + 2), l = Math.hypot(nx, ny, .35), q = SMOKE[look], g = .55 + h * .5 * (1 - u * .4); for (let k = 0; k < 3; k++) { s.a[p + k] = i < 0 ? q[k] * g : HOT[look][i][k] * .5; if (i >= 0) s.e[p + k] = HOT[look][i][k]; } s.a[p + 3] = s.e[p + 3] = s.n[p + 3] = 255; s.n[p] = 128 + nx / l * -127; s.n[p + 1] = 128 + ny / l * -127; }
      return toCanvases(s);
    }))); return out;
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
      prismatic(p, s, left, { px, py, time }) { const C = [['#1b6fd8', '#7dfff0'], ['#a8206a', '#ff9ad8'], ['#5a1fb8', '#c69aff']], k = Math.min(1, s.t * 5, (s.life - s.t) * 5); for (let i = 0; i < 6; i++) ray(px, py, s.t * 1.25 + i * 1.0472, 270 * k, 9 + Math.sin(time * 20 + i) * 1.5, C[i % 3]); energy.burst('rose', px, py, 40, time * 4, .8); energy.burst('cyan', px, py, 34, -time * 5, .8); lamp(p.x, p.y, 320, [1.3, 1.4, 1.9]); },
      mantis(p, s, left, { px, py }) { const u = Math.min(1, (s.t - (s.cut || 0)) / .2), d = s.side || p.dir, from = d > 0 ? -1.5 : 1.64; for (const [r, w, c] of [[118, 11, '#0c7a4a'], [116, 6, '#4dffa8'], [114, 2.5, '#ffffff']]) { E.globalAlpha = 1 - u * .8; E.strokeStyle = c; E.lineWidth = w * (1 - u * .6); E.beginPath(); E.arc(px, py, r, from + u * 1.2, from + 1.2 + u * 1.8); E.stroke(); E.beginPath(); E.arc(px, py, r * .72, from + 1.8 - u * 1.2, from + 3 - u * 1.2); E.stroke(); } E.globalAlpha = 1; lamp(p.x + d * 70, p.y, 200, [.5, 1.9, 1]); },
      chronos(p, s, left, { px, py, time }) { for (const [r, n, v, c] of [[62, 12, 1, '#ffcf6a'], [92, 24, -0.6, '#7fe6ff']]) { ring(px, py, r, c, 2, 0, 1, 1, .8); for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + time * v; line(E, px + Math.cos(a) * (r - 6), py + Math.sin(a) * (r - 6), px + Math.cos(a) * (r + (i % 3 ? 2 : 7)), py + Math.sin(a) * (r + (i % 3 ? 2 : 7)), c, i % 3 ? 1.5 : 3); } } line(E, px, py, px + Math.cos(-time * 9) * 52, py + Math.sin(-time * 9) * 52, '#ffffff', 2); line(E, px, py, px + Math.cos(-time * 2) * 34, py + Math.sin(-time * 2) * 34, '#ffcf6a', 3); lamp(p.x, p.y, 260, [1, 1.3, 1.7]); },
      scrap(p, s, left, { px, py, time, W }) { for (let i = 0; i < 5; i++) { const u = 1 - (time * .9 + i / 5) % 1; ring(px, py, u * W * .45, i % 2 ? '#ffb46a' : '#7fdcff', 2, i * .2, i * .2 + .8, 1, (1 - u) * .8); } energy.burst('orange', px, py, 38, time * 6, .6); lamp(p.x, p.y, 240, [1.7, 1.1, .6]); },
      railgun(p, s, left, { time, W }) { if (!s.from) return; const u = (s.t - s.shot) / .45; if (u > 1) return; const [x0, y0, d] = s.from, x = X(x0) + d * 34, y = Y(y0), h = 20 * (1 - u) ** 1.5 + .5; energy.beam('rift', x, y, d, W * 1.2, h, time); box(E, d > 0 ? x : x - W * 1.2, y - h * .25, W * 1.2, h * .5, '#ffffff'); for (let i = 0; i < 9; i++) { E.globalAlpha = 1 - u; E.strokeStyle = '#8fdcff'; E.lineWidth = 2; E.beginPath(); E.ellipse(x + d * i * 60, y, 5 + u * 7, 14 + u * 26, 0, 0, 6.3); E.stroke(); } E.globalAlpha = 1; energy.burst('cyan', x, y, 60 * (1 - u) + 8, time * 9); for (let i = 0; i < 5; i++) lamp(x0 + d * i * 120, y0, 190, [.9 * (1 - u), 1.6 * (1 - u), 2.4 * (1 - u)]); },
      ark(p, s, left, { px, py, time }) { const k = Math.min(1, s.t * 4, (s.life - s.t) * 4); let n = 0; for (const f of s.held.keys()) { if (n++ > 26) break; const x = X(f.x), y = Y(f.y), h = Math.sin(f.seed * 9) * 34; for (const [w, c] of [[4, '#1c5a2a'], [2, '#6fe07a']]) { E.strokeStyle = c; E.lineWidth = w; E.globalAlpha = k * .9; E.beginPath(); E.moveTo(px, py + 6); E.quadraticCurveTo((px + x) / 2 + h, (py + y) / 2 + h + Math.sin(time * 5 + n) * 6, px + (x - px) * k, py + (y - py) * k); E.stroke(); } ring(x, y, 13, '#8dff8a', 2, (time + n * .2) % 1, (time + n * .2) % 1 + .6); } E.globalAlpha = 1; ring(px, py, 230 * k, '#6fe07a', 1.5, 0, 1, 1, .4); energy.burst('green', px, py, 44, time * 3, .6); lamp(p.x, p.y, 300, [.6, 1.7, .7]); },
      orrery(p, s, left, { px, py, time }) { const C = ['#ffb46a', '#7fdcff', '#c79aff', '#ffe08a', '#8dffc0']; (s.planets || []).forEach((q, i) => { const x = X(q.x), y = Y(q.y), r = Math.hypot(q.x - p.x, (q.y - p.y) / .85); ring(px, py, r, C[i], 1.2, 0, 1, .85, .45); energy.comet(['orange', 'cyan', 'violet', 'gold', 'green'][i], x, y, -Math.sin(q.a), Math.cos(q.a) * .85, q.r / 7); disc(A, x, y, q.r, C[i]); disc(E, x, y, q.r * .9, C[i]); disc(E, x - q.r * .3, y - q.r * .3, q.r * .35, '#ffffff'); if (i === 3) ring(x, y, q.r + 6, '#fff2c4', 2.5, 0, 1, .35); lamp(q.x, q.y, 90, i % 2 ? [.7, 1.2, 1.7] : [1.6, 1, .6]); }); energy.burst('cyan', px, py, 40, time * 2, .7); },
      nautilus(p, s, left, { px, py, time }) { const u = Math.min(1, (s.t - (s.at || 0)) / .28), reach = Math.sin(u * 3.14) ** .6; (s.grabs || []).forEach(([gx, gy], i) => { const x0 = px + p.dir * 24, y0 = py + (i - 2.5) * 4, x = x0 + (X(gx) - x0) * reach, y = y0 + (Y(gy) - y0) * reach, b = (i % 2 ? 1 : -1) * 46 * (1 - reach * .5); for (const [w, c, k] of [[7, '#2a1640', A], [5, '#7a5a9a', A], [2.2, '#ff7af0', E]]) { k.strokeStyle = c; k.lineWidth = w; k.lineCap = 'round'; k.beginPath(); k.moveTo(x0, y0); k.bezierCurveTo(x0 + p.dir * 50, y0 + b, (x0 + x) / 2, (y0 + y) / 2 - b, x, y); k.stroke(); } if (reach > .8) energy.burst('rose', x, y, 26, i, .9); }); lamp(p.x, p.y, 220, [1.5, .6, 1.7]); },
      obelisk(p, s, left, { px, py, time }) { for (const q of s.rays || []) { const u = (s.t - q.t) / .4; if (u > 1) continue; const x = X(q.x), y = Y(q.y), h = 17 * (1 - u) ** .7; energy.column('rift', x, -10, y + 8, h, time); energy.burst('cyan', x, y, 52 * (1 - u) + 10, time * 3); ring(x, y, 20 + u * 46, '#a8f4ff', 3, 0, 1, .6, 1 - u); lamp(q.x, q.y, 210, [.7 * (1 - u), 1.7 * (1 - u), 2.3 * (1 - u)]); } for (let i = 0; i < 4; i++) { const a = time * 1.6 + i * 1.571, x = px + Math.cos(a) * 52, y = py + Math.sin(a) * 34; for (const b of [E]) { b.fillStyle = '#8ff4ff'; b.beginPath(); b.moveTo(x, y - 8); b.lineTo(x + 4, y); b.lineTo(x, y + 8); b.lineTo(x - 4, y); b.fill(); } } lamp(p.x, p.y, 190, [.4, 1.3, 1.7]); },
      claw(p, s, left, { px, py, time }) { const c = s.grab; if (c) { const u = Math.min(1, (s.t - c.t) / .3), x = X(c.from[0] + (c.to[0] - c.from[0]) * u), y = Y(c.from[1] + (c.to[1] - c.from[1]) * u); for (const k of [-1, 1]) for (const [w, col] of [[5, '#5a3a22'], [2.5, '#ffb23c']]) { E.strokeStyle = col; E.lineWidth = w; E.beginPath(); E.moveTo(px + p.dir * 24, py + k * 12); E.quadraticCurveTo((px + x) / 2, (py + y) / 2 + k * 34, x, y + k * 9); E.stroke(); ring(x, y, 14, '#ffd98a', 3.5, k > 0 ? .06 : .56, k > 0 ? .44 : .94); } if (u >= 1 && s.t - c.t < .45) energy.burst('orange', X(c.to[0]), Y(c.to[1]), 62, time * 4); lamp(c.to[0], c.to[1], 170, [2, 1.2, .4]); } energy.burst('gold', px + p.dir * 32, py, 22, time * 9, .7); },
      diamond(p, s, left, { px, py, time }) { const C = [['#b8204a', '#ff6f8f'], ['#c0561a', '#ffa64a'], ['#a8860f', '#ffe36a'], ['#1c8a4a', '#7dffb0'], ['#1b7fa8', '#6fe0ff'], ['#2b4fd8', '#7f9aff'], ['#7a2ad8', '#d09aff']], k = Math.min(1, s.t * 6, (s.life - s.t) * 6); C.forEach((c, i) => { const a = (i - 3) * .15; ray(px + p.dir * 26, py, p.dir > 0 ? a : Math.PI - a, 500 * k, 8 + Math.sin(time * 24 + i * 2) * 1.6, c); }); for (const [t, r, v] of [['rose', 44, 3], ['cyan', 38, -4], ['gold', 30, 6]]) energy.burst(t, px + p.dir * 32, py, r, time * v, .8); for (let i = 0; i < 4; i++) lamp(p.x + p.dir * (60 + i * 110), p.y, 200, [1.5, 1.4, 1.6]); },
      loco(p, s, left, { px, py, time }) { (s.cars || []).forEach(([x, y], i) => { const X1 = X(x) - p.dir * 30, Y1 = Y(y); if (i) line(A, X1 + p.dir * 22, Y1, X1 + p.dir * 6, Y1, '#3a2418', 3); sprite(S.hauler, 0, X1, Y1, p.dir, 0, .5); energy.fire('orange', X1 - p.dir * 18, Y1, p.dir, 16, 4); if (i % 2 === 0) lamp(x, y, 70, [1.7, .9, .3]); if (Math.random() < .12) puff({ look: 'smoke', x: x - p.dir * 30, y: y - 10, r: 6, life: .9, vy: -34 }); }); energy.burst('orange', px + p.dir * 42, py, 32, time * 8, .9); for (let i = 0; i < 5; i++) { const u = (time * 3 + i / 5) % 1; E.globalAlpha = 1 - u; E.strokeStyle = '#ffd98a'; E.lineWidth = 2; E.beginPath(); E.ellipse(px + p.dir * (54 - u * 60), py, 5 + u * 8, 9 + u * 24, 0, p.dir > 0 ? -1.3 : 1.85, p.dir > 0 ? 1.3 : 4.45); E.stroke(); } E.globalAlpha = 1; lamp(p.x + p.dir * 50, p.y, 200, [2.2, 1.3, .5]); },
      // Two rows of teeth that close in front of the ship.
      angler(p, s, left, { px, py }) { const u = Math.min(1, (s.t - (s.bite || 0)) / .3), gap = 46 * Math.min(1, Math.max(0, (u - .25) / .75)) + 3, x = px + p.dir * 78, k = 1 - Math.max(0, u - .7) * 2; for (const v of [-1, 1]) for (let i = 0; i < 7; i++) { const q = (i - 3) / 3, X1 = x + q * 62, base = py + v * (gap + 26 * (1 - q * q) + 6), tip = py + v * (gap - 5 + 16 * q * q); E.globalAlpha = .9 * k; for (const [w, c] of [[8, '#1fb8d8'], [5, '#eaffff']]) { E.fillStyle = c; E.beginPath(); E.moveTo(X1 - w, base); E.quadraticCurveTo(X1 + p.dir * 2, (base + tip) / 2, X1 + p.dir * 3, tip); E.lineTo(X1 + w, base); E.fill(); } } E.globalAlpha = 1; if (u < .5) { energy.burst('cyan', x, py, 66 * (1 - u), s.t * 9, .8); ring(x, py, 30 + u * 80, '#9ff6ff', 2.5, 0, 1, .7, 1 - u * 2); } lamp(x / 1 - px + p.x, p.y, 190, [.4, 1.7, 1.9]); },
      crane(p, s, left, { px, py, time }) { for (const q of s.blades || []) { const x = X(q.x), y = Y(q.y); energy.comet('gold', x, y, -Math.sin(q.a), Math.cos(q.a), .7); E.save(); E.translate(x, y); E.rotate(time * 14 + q.a); for (const [z, c] of [[1.3, '#ff9a2e'], [1, '#fffaf0']]) { E.fillStyle = c; E.beginPath(); E.moveTo(15 * z, 0); E.lineTo(0, 4 * z); E.lineTo(-15 * z, 0); E.lineTo(0, -4 * z); E.fill(); } E.restore(); lamp(q.x, q.y, 60, [1.7, 1.2, .6]); } ring(px, py, 26, '#ffe6b0', 2, time * 2 % 1, time * 2 % 1 + .5); },
      legion(p, s, left, { px, py, time }) { const L = s.parts || []; L.forEach((q, i) => { const n = L[(i + 1) % L.length], x = X(q.x), y = Y(q.y), x2 = X(n.x), y2 = Y(n.y), pts = Array.from({ length: 6 }, (_, j) => { const u = j / 5, w = j && j < 5 ? (Math.random() - .5) * 13 : 0; return [x + (x2 - x) * u + w, y + (y2 - y) * u + w]; }); for (const [w, c] of [[5, '#5a1fb8'], [2.6, '#c65cff'], [1, '#ffffff']]) { E.strokeStyle = c; E.lineWidth = w; E.beginPath(); pts.forEach(([a, b]) => E.lineTo(a, b)); E.stroke(); } for (const [b, z, c] of [[A, 9, '#20142e'], [A, 7, '#8a7aa8'], [E, 3.5, '#e6c8ff']]) { b.save(); b.translate(x, y); b.rotate(q.a); b.fillStyle = c; b.beginPath(); b.moveTo(z * 1.5, 0); b.lineTo(0, z * .7); b.lineTo(-z, 0); b.lineTo(0, -z * .7); b.fill(); b.restore(); } if (i % 2) lamp(q.x, q.y, 90, [1, .5, 1.9]); }); energy.burst('violet', px, py, 34, time * 4, .7); },
      hive(p, s, left, { time }) { (s.bees || []).forEach((b, i) => { const x = X(b.x), y = Y(b.y), d = Math.cos(b.a) < 0 ? -1 : 1; energy.comet('gold', x - Math.cos(b.a) * 4, y - Math.sin(b.a) * 4, Math.cos(b.a), Math.sin(b.a), .5); sprite(S.wasp, time * 12 + i, x, y, d, 0, .5); if (i < 5) lamp(b.x, b.y, 60, [1.6, 1, .3]); }); lamp(p.x, p.y, 150, [1.5, .9, .3]); },
    };
    return (g, s, view) => SHOW[s.id]?.(g.player, s, 1 - s.t / s.life, view);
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
      core(o, x, y, { time }) { sprite(S.core, o.t * 7, x, y + Math.sin(o.t * 4) * 2, 1); ring(x, y, 11, '#7dfff0', 1.4, time % 1, time % 1 + .55, 1, .9); lamp(o.x, o.y, 60, [.4, 1.5, 1.4]); },
    };
    return (g, { px, py, time }) => {
      const p = g.player; for (const o of g.items) if (SHOW[o.kind] && on(o.x, o.y, 210)) SHOW[o.kind](o, X(o.x), Y(o.y), { g, time });
      for (let i = 0; i < g.cargo; i++) { const q = p.trail[Math.min(p.trail.length - 1, 14 + i * 9)]; if (q) { sprite(S.capsule, 0, X(q[0]) - p.dir * 22, Y(q[1]), p.dir, 0, .85); lamp(q[0], q[1], 60, [.4, 1.2, .7]); } }
      // The charge on board beats faster as its time runs out.
      if (g.load) { const u = 1 - g.load.t / g.load.life, x = px - p.dir * 40, y = py + 14, c = u < .3 ? '#ff4433' : '#ffb23c'; line(E, px - p.dir * 16, py + 4, x, y, '#8a93a8', 1.5); sprite(S.bomb, time * 6, x, y, 1); ring(x, y, 17, c, 3, 0, u); energy.burst('orange', x, y, 13 + Math.abs(Math.sin(time * (3 + (1 - u) * 14))) * 12, time * 4, .8); lamp(p.x - p.dir * 40, p.y + 14, 100, u < .3 ? [2, .4, .3] : [1.6, 1, .3]); }
      const h = g.hauler; if (h && !(h.lost > 0) && on(h.x, h.y, 90)) { const x = X(h.x), y = Y(h.y); for (const q of [-7, 10]) energy.fire('cyan', x - h.dir * 52, y + q, h.dir, h.moving ? 34 : 12, 6); sprite(S.hauler, 0, x, y, h.dir, h.flash > 0 ? .5 : 0); block(x - 31, y - 40, 62, 6, INK); block(x - 30, y - 39, 60 * Math.max(0, h.hp / h.maxHp), 4, '#7dffb0'); if (!h.moving) ring(x, y, 270, '#7dffb0', 1.5, 0, 1, 1, .35); lamp(h.x, h.y - 10, 120, [.8, .95, .9]); }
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

  // Draws each frame on three pictures (colour, surface, glow) and hands them to gl.js with the lights.
  // Everything here uses world units; the pictures have R pixels for each unit (2.5, or less on slow machines).
  const hash = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; }, times = (c, k) => c.map(v => v * k);
  const BULLET = { ember: ['#c01f2c', '#ff7a3c', '#fff3c8', [1, .35, .12]], veil: ['#8a1f8a', '#ff7ad8', '#ffffff', [.9, .25, .9]] };
  const GLOW = { spiral: [.3, 1, 1.5], vessel: [.25, .7, 1.5], monolith: [.35, .9, 1.4], gemarch: [.6, .55, 1.4], ruinisle: [.35, .2, .8], gemmine: [.15, .5, .7], drillrock: [.6, .25, .08], clutch: [.8, 1.2, .2], drip: [.6, 1, .15], coil: [.3, 1, 1.5], tube: [.5, .7, 1.5], torch: [1.7, .8, .25], bluetorch: [.8, 1, 1.1], geyser: [.8, 1.3, .2], geyser2: [.8, .35, 1.2], crystals: [.6, .5, 1.5], obelisk: [.5, .45, 1.3], spikes: [.35, .6, 1.4], icicles: [.35, .6, 1.4], glands: [.6, 1, .15], glowcell: [.2, 1.1, 1, 70], roe: [1, .5, .35], heart: [1.3, .3, .3, 150], amethyst: [.6, .3, 1.1, 60], boiler: [.5, .35, 1.1, 60], column: [.4, .4, 1.3], column2: [.4, .4, 1.3], pillarcrystal: [.4, .7, 1.4], gemrock: [.4, .6, 1.2, 60], islebig: [.4, .6, 1.3], islemid: [.45, .45, 1.2, 70], gemfloat: [.3, 1, 1.4, 70], pedestal: [.3, 1.1, 1.4], pedestal2: [.8, .5, 1.4], glasspillar: [.3, 1, 1.4], glasspillar2: [.8, .4, 1.3], gemfloor: [.5, .6, 1.4], gemceil: [.7, .5, 1.4], arch: [.3, .8, 1.2, 70] };
  const FIRE = { torch: '#ffb347', bluetorch: '#8fe6ff', geyser: '#d8ff4a', geyser2: '#e08aff' };
  // How much of the map fits in the width of the screen, in world units.
  const ZOOMS = [[760, 'Near'], [960, 'Medium'], [1160, 'Far'], [1360, 'Very far']];
  const dim = (l, k) => k > .99 ? l : Object.fromEntries(Object.entries(l).map(([n, v]) => [n, Array.isArray(v) ? v.map((q, i) => i < 3 ? q * k : q) : v]));
  const CHUNK = 8, WIDE = Math.ceil(rules.MAP_W / 4);

  function createView(canvas, S) {
    let R = 1.67, U = 1.5; const F = createFire(), gl = createGL(canvas), pic = {}, ctx = {}, parts = [], numbers = [], lamps = [], cam = { x: 0, y: 0, set: false, shake: 0 }, seen = new Uint8Array(WIDE * rules.MAP_H / 4), chunks = new Map(); let W = 960, H = 540, zoom = 1, X0 = 0, Y0 = 0, time = 0, wave = null, hurtGlow = 0, broken = 0, quality = 2, bank = 0, flash = 0, world = null, leg = -1, lights = [];
    for (const k of 'ANE') { pic[k] = document.createElement('canvas'); ctx[k] = pic[k].getContext('2d'); } const { A, N: Nn, E } = ctx, energy = createEnergy(E), plain = gl ? null : canvas.getContext('2d');
    if (gl) { const k = document.createElement('canvas'), size = 512; k.width = k.height = size; const x = k.getContext('2d'), d = x.createImageData(size, size), a = clouds(size, 3, 4, 6), b = clouds(size, 77, 3, 6); for (let i = 0; i < size * size; i++) d.data.set([a[i] * 255, b[i] * 255, 0, 255], i * 4); x.putImageData(d, 0, 0); gl.haze(k); }
    // Far structures: a real piece of map, lit once and sent back into the fog.
    function layer(kind) {
      const { built } = data.STAGES[kind], far = built ? rules.createWorld(900 + kind, [kind], 0, true) : null, k = document.createElement('canvas'), x = k.getContext('2d'), x0 = 24, cols = 72, rows = 48; k.width = cols * 16; k.height = rows * 16;
      if (built) { const src = tileSource(far), c = paint({ ...src, code: (a, b) => b < 9 || b > 55 || a < x0 || a >= x0 + cols ? 0 : src.code(a, b) === rules.CRACKED ? 1 : src.code(a, b) }, x0, 8, cols, rows, PLACES[kind].tone), read = q => q.getContext('2d').getImageData(0, 0, q.width, q.height), a = read(c.a), n = read(c.n).data, e = read(c.e).data; for (let i = 0; i < a.data.length; i += 4) { const l = .5 + Math.max(0, -(n[i] - 128) / 127 * .35 - (n[i + 1] - 128) / 127 * .7 + .3) * .75; for (let q = 0; q < 3; q++) a.data[i + q] = a.data[i + q] * l + e[i + q] * 1.2; } const t = document.createElement('canvas'); t.width = a.width; t.height = a.height; t.getContext('2d').putImageData(a, 0, 0); x.drawImage(t, 0, 0, k.width, k.height); }
      for (const [id, w, px, py, flip] of PLACES[kind].far) { const r = S.raw[id], h = w * r.a.height / r.a.width; x.save(); x.translate(px, py); if (flip) x.scale(-1, 1); for (const q of ['a', 'e']) { x.globalCompositeOperation = q === 'e' ? 'lighter' : 'source-over'; x.drawImage(r[q], -w / 2, -h / 2, w, h); } x.restore(); } return k;
    }
    const tileSource = w => ({ code: (x, y) => x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H ? 1 : w.tiles[y * rules.MAP_W + x], back: (x, y) => x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H ? 0 : w.back[y * rules.MAP_W + x], mat: (x, y) => w.mat[Math.max(0, Math.min(rules.MAP_H - 1, y)) * rules.MAP_W + Math.max(0, Math.min(rules.MAP_W - 1, x))], worn: (x, y) => { const i = y * rules.MAP_W + x, hp = w.hp.get(i); return hp != null && hp < (w.tiles[i] === rules.PANEL ? 22 : 45); } });
    function chunk(g, cx, cy, urgent) { const key = cy * 1000 + cx; let c = chunks.get(key); if (!c) { c = paint(tileSource(g.world), cx * CHUNK, cy * CHUNK, CHUNK, CHUNK, PLACES[g.route[Math.floor(cx * CHUNK / rules.REGION_W)] ?? 0].tone); if (chunks.size > 260) chunks.delete(chunks.keys().next().value); chunks.set(key, c); } return c; }
    function tiles(g) { for (const i of g.world.changed.splice(0)) { const x = i % rules.MAP_W, y = Math.floor(i / rules.MAP_W); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) chunks.delete(Math.floor((y + b) / CHUNK) * 1000 + Math.floor((x + a) / CHUNK)); } const s = CHUNK * rules.TILE; let spare = 1; for (let cy = Math.floor(Y0 / s) - 1; cy <= (Y0 + H) / s + 1; cy++) for (let cx = Math.floor(X0 / s) - 1; cx <= (X0 + W) / s + 1; cx++) { if (cx < 0 || cy < 0) continue; const show = cx * s < X0 + W && cy * s < Y0 + H && (cx + 1) * s > X0 && (cy + 1) * s > Y0; if (!show && !(spare > 0 && !chunks.has(cy * 1000 + cx))) continue; if (!show) spare--; const c = chunk(g, cx, cy); if (show) stamp(c, cx * s - X0, cy * s - Y0); } }

    // Drawing helpers, in screen units.
    const snap = v => Math.round(v * R) / R;
    function stamp(s, x, y, w = s.w, h = s.h) { x = snap(x); y = snap(y); A.drawImage(s.a, x, y, w, h); Nn.drawImage(s.n, x, y, w, h); E.drawImage(s.e, x, y, w, h); }
    const sprite = (s, frame, x, y, dir, hit, z = 1) => { const list = dir < 0 ? s.left : s.right, i = (Math.floor(frame) % list.length + list.length) % list.length; stamp(list[i], x - s.w / 2 * z, y - s.h / 2 * z, list[i].w * z, list[i].h * z); if (hit && s.hit) { E.globalAlpha = hit; E.drawImage((dir < 0 ? s.hitLeft : s.hit)[i].e, snap(x - s.w / 2 * z), snap(y - s.h / 2 * z), s.w * z, s.h * z); E.globalAlpha = 1; } };
    const info0 = f => data.FOES[f.kind].boss || data.FOES[f.kind].lone ? 220 : 90;
    const X = x => x - X0, Y = y => y - Y0, on = (x, y, m = 40) => x > X0 - m && y > Y0 - m && x < X0 + W + m && y < Y0 + H + m;
    const lamp = (x, y, r, c, k = 1, z) => { if (on(x, y, r)) lights.push({ x: X(x) * R, y: Y(y) * R, r: r * R, c: times(c, k), z }); };
    const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(snap(x), snap(y), r, 0, 6.2832); c.fill(); }, ring = (x, y, r, col, w = 1, from = 0, to = 1, squash = 1, alpha = 1) => { E.globalAlpha = alpha; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); E.ellipse(x, y, r, r * squash, 0, from * 6.2832 - 1.57, to * 6.2832 - 1.57); E.stroke(); E.globalAlpha = 1; };
    const line = (c, x0, y0, x1, y1, col, w = 1) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }, box = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(snap(x), snap(y), snap(w), snap(h)); }, block = (x, y, w, h, col) => { box(A, x, y, w, h, col); box(E, x, y, w, h, col); };

    const puff = o => { if (parts.length < 620) parts.push({ vx: 0, vy: 0, t: 0, life: .4, r: 3, ...o }); }, flashLamp = (x, y, r, c, life) => { if (lamps.length < 24) lamps.push({ x, y, r, c, life, t: 0 }); };
    function explode(x, y, r, look, late = 0) {
      const n = Math.min(7, 1 + Math.round(r / 6)), warm = look === 'veil' ? [1.5, .6, 1.9] : [2.2, 1.15, .45]; flashLamp(x, y, 40 + r * 5, warm, .3 + r * .008); puff({ look: 'flash', c: look === 'veil' ? 'violet' : 'orange', x, y, r: r * 1.5 + 9, life: .16 + r * .003, vx: 0, a: Math.random() * 6, delay: late });
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, q = i ? Math.random() * r * .8 : 0; puff({ look, x: x + Math.cos(a) * q, y: y + Math.sin(a) * q, vx: Math.cos(a) * 14, vy: Math.sin(a) * 14 - 5, r: (i ? .5 + Math.random() * .4 : 1.15) * r * .8 + 3, life: .4 + Math.random() * .35 + r * .006, delay: late + (i ? Math.random() * .12 : 0), v: i % 2 }); }
      for (let i = 0; i < 4 + r * .5; i++) { const a = Math.random() * 6.3, v = 50 + Math.random() * 190; puff({ look: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .2 + Math.random() * .45, delay: late, c: look === 'veil' ? '#ff9cf0' : i % 3 ? '#ffb347' : '#fff3c8' }); } if (r > 9) for (let i = 0; i < r / 3; i++) { const a = Math.random() * 6.3, v = 20 + Math.random() * 70; puff({ look: 'chip', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: .5 + Math.random() * 1.5, life: .6 + Math.random() * .7, c: look === 'veil' ? '#51299a' : ['#3b5262', '#6f8b9b', '#292634'][i % 3] }); }
    }
    function event(g, e) {
      fusions.react(e); if (e.type === 'fusion' && e.rank === 1) { wave = { x: e.x, y: e.y, t: 0, k: 1.6, gold: true }; }
      if (e.type === 'boom') { const look = data.FOES[e.kind]?.veil ? 'veil' : 'fire', big = data.FOES[e.kind]?.boss || e.kind === 'player' || e.kind === 'devourer'; if (e.kind === 'generator') for (let i = 0; i < 5; i++) explode(e.x + (Math.random() - .5) * 60, e.y + (Math.random() - .5) * 44, 12, 'fire', i * .07); explode(e.x, e.y, e.r, look); if (e.r > 18) cam.shake = Math.max(cam.shake, big ? 11 : 4); if (big) { for (let i = 0; i < 22; i++) explode(e.x + (Math.random() - .5) * 190, e.y + (Math.random() - .5) * 74, 12 + Math.random() * 16, i % 3 ? look : 'fire', i * .075); wave = { x: e.x, y: e.y, t: 0, k: 1.6 }; } else if (e.r > 14 && !wave) wave = { x: e.x, y: e.y, t: 0, k: .5 }; }
      if (e.type === 'blast' && e.small) { puff({ look: 'flash', c: 'orange', x: e.x, y: e.y, r: e.r * 1.1, life: .16, a: Math.random() * 6 }); puff({ look: 'fire', x: e.x, y: e.y, r: e.r * .55, life: .26 }); } else if (e.type === 'blast') { flashLamp(e.x, e.y, e.r * 4, [2, 1, .4], .22); puff({ look: 'fire', x: e.x, y: e.y, r: e.r * .8, life: .38 }); for (let i = 0; i < 6; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 240, vy: (Math.random() - .5) * 240, life: .3, c: '#ffb347' }); }
      if (e.type === 'spark' || e.type === 'block') for (let i = 0; i < 3; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (Math.random() - .5) * 170, vy: (Math.random() - .5) * 170, life: .14, c: '#ffe9a0' }); if (e.type === 'number' && numbers.length < 60) numbers.push({ ...e, t: 0, x: e.x + (Math.random() - .5) * 10 });
      if (e.type === 'crumble') { puff({ look: 'fire', x: e.x, y: e.y, r: 8, life: .4 }); for (let i = 0; i < 9; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 12, y: e.y + (Math.random() - .5) * 12, vx: (Math.random() - .5) * 110, vy: (Math.random() - .5) * 110, life: .7, r: 1 + Math.random() * 1.6, c: e.panel ? '#406bd6' : MATERIALS[rules.home(g).stuff].map }); }
      if (e.type === 'hull') { hurtGlow = 1; cam.shake = Math.max(cam.shake, 5); } if (e.type === 'shield') { broken = .45; cam.shake = Math.max(cam.shake, 2); flashLamp(e.x, e.y, 130, [.3, 1.2, 1.8], .3); for (let i = 0; i < 16; i++) puff({ look: 'spark', x: e.x + Math.cos(i * .39) * 30, y: e.y + Math.sin(i * .39) * 20, vx: Math.cos(i * .39) * 120, vy: Math.sin(i * .39) * 90, life: .4, c: '#8be6ff' }); } if (e.type === 'nova') { wave = { x: e.x, y: e.y, t: 0, k: e.ship === 'vanguard' ? 2.2 : .9, gold: e.ship === 'vanguard' }; cam.shake = e.ship === 'vanguard' ? 8 : 4; flashLamp(e.x, e.y, 420, [2.6, 2, 1], .7); } if (e.type === 'gate') cam.shake = 6; if (e.type === 'cross') { flash = .55; wave = { x: e.x, y: e.y, t: 0, k: 2 }; cam.set = false; } if (e.type === 'jump') { flashLamp(e.x, e.y, 260, [.6, 1.6, 1.8], .3); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: 120, life: .3, a: 0 }); } if (e.type === 'beast' || e.type === 'wake') cam.shake = 10; if (e.type === 'beastopen') { wave = { x: e.x, y: e.y, t: 0, k: 1.8 }; cam.shake = 7; flashLamp(e.x, e.y, 420, [1, 2.4, .7], .6); for (let i = 0; i < 30; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 240, y: e.y + (Math.random() - .5) * 80, vx: (Math.random() - .5) * 320, vy: (Math.random() - .5) * 320, life: .7, c: '#b8ff7a' }); } if (e.type === 'slain') { wave = { x: e.x, y: e.y, t: 0, k: 3 }; flash = .5; cam.shake = 14; for (let i = 0; i < 26; i++) explode(e.x + (Math.random() - .5) * 340, e.y + (Math.random() - .5) * 150, 14 + Math.random() * 20, i % 2 ? 'veil' : 'fire', i * .09); } if (e.type === 'burst') { const c = { rock: [2, 1, .4], acid: [.8, 1.6, .2], bolt: [.6, 1.1, 2] }[e.look]; flashLamp(e.x, e.y, e.r * 5, c, .3); cam.shake = Math.max(cam.shake, 1.6); if (e.look === 'rock') explode(e.x, e.y, e.r * .6, 'fire'); else for (let i = 0; i < 12; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * e.r, y: e.y + (Math.random() - .5) * e.r, vx: (Math.random() - .5) * 240, vy: (Math.random() - .5) * 240, life: .4, c: e.look === 'acid' ? '#c6ff3c' : '#9fe0ff' }); } if (e.type === 'collapse') { wave = { x: e.x, y: e.y, t: 0, k: 2 }; cam.shake = 9; for (let i = 0; i < 12; i++) explode(e.x + (Math.random() - .5) * 200, e.y + (Math.random() - .5) * 200, 16, 'veil', i * .03); } if (e.type === 'reap') { const n = 5; for (let i = 0; i < n; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: (e.to.x - e.x) * 1.9 + (Math.random() - .5) * 60, vy: (e.to.y - e.y) * 1.9 + (Math.random() - .5) * 60, life: .5, c: '#d58aff' }); } if (e.type === 'cores') { flashLamp(e.x, e.y, 90, [.5, 1.9, 1.7], .35); for (let i = 0; i < 8; i++) puff({ look: 'spark', x: e.x, y: e.y, vx: Math.cos(i * .785) * 110, vy: Math.sin(i * .785) * 110, life: .4, c: '#7dfff0' }); } if (e.type === 'found' || e.type === 'revive') { wave = { x: e.x, y: e.y, t: 0, k: 2, gold: true }; flashLamp(e.x, e.y, 420, [2.6, 2.1, 1.1], .9); cam.shake = 6; } if (e.type === 'ink') { for (let i = 0; i < 26; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .5) * 50, y: e.y + (Math.random() - .5) * 40, vx: Math.cos(i * 1.7) * 110, vy: Math.sin(i * 1.7) * 80, r: 9 + Math.random() * 9, life: 1.3 }); } if (e.type === 'rail') { cam.shake = 9; } if (e.type === 'rift') { flashLamp(e.x, e.y, 240, [1.6, .5, 2.1], .5); explode(e.x, e.y, 12, 'veil'); } if (e.type === 'capsule') flashLamp(e.x, e.y, 130, [.5, 1.6, 1], .5); if (e.type === 'phase') { cam.shake = 7; for (let i = 0; i < 6; i++) explode(e.x + (Math.random() - .5) * 150, e.y + (Math.random() - .5) * 50, 12, data.FOES[e.kind].veil ? 'veil' : 'fire', i * .08); } if (e.type === 'sweep') for (const [r, d] of [[g.view.w, 0], [g.view.w * .8, .08]]) puff({ look: 'ring', x: e.x, y: e.y, r, life: .5, delay: d }); if (e.type === 'beacon') { flashLamp(e.x, e.y, 200, [.4, 1.4, 1.8], .8); wave ||= { x: e.x, y: e.y, t: 0, k: .7 }; }
    }
    function number(n) { const u = n.t * 2, y = Y(n.y) - (1 - (1 - u) ** 2) * 13, x = X(n.x), z = (n.crit ? 13 : 9.5) * U * .8 * (1 + Math.max(0, .25 - u) * 2); for (const k of [A, E]) { k.font = `800 ${z}px "Roboto Condensed",sans-serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = 2.6; k.strokeStyle = k === A ? INK : '#000'; k.strokeText(n.value, x, y); k.fillStyle = n.crit ? '#f0b93a' : '#cfd9e2'; k.fillText(n.value, x, y); } }
    

    // The Devourer. Behind it, what it breathes; over it, the cracks of its hide, which fill with light until it opens.
    function showBeast(f, x, y, s, moving) {
      const open = f.open > 0; energy.burst('green', x, y, (open ? 210 : 150) + Math.sin(time * 5) * 12, time * .4, open ? .75 : .32); lamp(f.x, f.y, open ? 420 : 300, open ? [1.2, 2.6, .8] : [.5, 1.3, .35]); lamp(f.x + f.dir * 130, f.y, 150, [.8, 1.8, .4]);
      if (moving && Math.random() < .8) puff({ look: 'smoke', x: f.x - f.dir * (90 + Math.random() * 70), y: f.y + (Math.random() - .5) * 90, vx: -f.dir * 30, r: 7 + Math.random() * 9, life: .9 }); if (moving && Math.random() < .6) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 280, y: f.y + (Math.random() - .5) * 90, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 60, life: .7, c: '#8dff5a' });
      if (f.mark > 0) for (const q of [-46, 46]) line(E, x, y + q * .5, x + Math.cos(f.a) * 520 - Math.sin(f.a) * q, y + Math.sin(f.a) * 520 + Math.cos(f.a) * q, Math.floor(time * 14) % 2 ? '#c8ff7a' : '#3a6a1c', 2.5);
      if (f.inhale > 0) for (let i = 0; i < 26; i++) { const u = 1 - (time * 1.1 + i / 26) % 1, a = (i * 2.4) % 1.5 - .75, r = 60 + u * 420, px = x + f.dir * (120 + Math.cos(a) * r), py = y + Math.sin(a) * r; line(E, px, py, px - f.dir * Math.cos(a) * 26, py - Math.sin(a) * 26, i % 2 ? '#8dff5a' : '#e8ffd0', 2); }
    }
    const CRACKS = Array.from({ length: 14 }, (_, i) => { const r = n => hash(i * 7 + n, 31) % 1000 / 1000; let x = -130 + r(1) * 230, y = -34 + r(2) * 68; const a = r(3) * 6.28, out = [[x, y]]; for (let k = 0; k < 4; k++) { x += Math.cos(a + (r(4 + k) - .5) * 1.8) * 15; y += Math.sin(a + (r(4 + k) - .5) * 1.8) * 11; out.push([x, y]); } return out; });
    function coverBeast(f) {
      if (!on(f.x, f.y, 220)) return; const x = X(f.x), y = Y(f.y), n = f.open > 0 ? CRACKS.length : Math.floor((f.crack || 0) * CRACKS.length + .3), glow = f.open > 0 ? 1 : .55 + .3 * Math.sin(time * 8);
      for (const c of CRACKS.slice(0, n)) for (const [w, col] of [[5, '#2f8a1c'], [2.2, '#b8ff6a'], [.9, '#ffffff']]) { E.globalAlpha = glow; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); c.forEach(([a, b]) => E.lineTo(x + a * f.dir, y + b)); E.stroke(); } E.globalAlpha = 1; if (f.open > 0) energy.burst('green', x + f.dir * 6, y, 40 + Math.sin(time * 12) * 8, time * 3, .9);
    }

    const tools = { A, Nn, E, S, energy, ring, line, disc, box, block, lamp, sprite, puff, X, Y, on }, showPower = createPowerShow(tools), showMissions = createMissionShow(tools), fusions = createFusionShow(tools), showPortals = createPortalShow(tools), arms = createWeaponShow(tools);
    const view = {
      S, seen, ship: 'vanguard', get zoom() { return zoom; }, setZoom(n) { zoom = Math.max(0, Math.min(ZOOMS.length - 1, n)); view.resize(innerWidth, innerHeight); cam.set = false; return zoom; },
      // The screen shape decides the picture: always about the same area, so a phone held upright also works.
      resize(w, h) { const wide = ZOOMS[zoom][0], k = Math.min(Math.sqrt(wide * wide * .5625 / (w * h)), (rules.WORLD_H - 8) / h); R = [960, 1280, 1640][quality] / wide; U = wide / 640; W = Math.round(w * k); H = Math.round(h * k); for (const q of 'ANE') { pic[q].width = Math.round(W * R); pic[q].height = Math.round(H * R); ctx[q].setTransform(R, 0, 0, R, 0, 0); ctx[q].imageSmoothingEnabled = true; ctx[q].imageSmoothingQuality = 'medium'; } const ratio = [.75, 1, Math.min(2, devicePixelRatio || 1)][quality]; canvas.width = gl ? Math.round(w * ratio) : pic.A.width; canvas.height = gl ? Math.round(h * ratio) : pic.A.height; canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; },
      // For slow machines: fewer lights and a smaller final picture. Called when the game runs under 40 images per second.
      lower() { if (quality > 0) { quality--; view.resize(innerWidth, innerHeight); } },
      reset() { fusions.reset(); parts.length = numbers.length = lamps.length = 0; cam.set = false; wave = null; hurtGlow = 0; seen.fill(0); chunks.clear(); },
      draw(g, dt, moving = true) {
        if (world !== g.world) { world = g.world; leg = -1; chunks.clear(); } if (leg !== g.here) { leg = g.here; for (const key of chunks.keys()) if (key % 1000 >= leg * rules.REGION_W / CHUNK) chunks.delete(key); cam.set = false; } if (moving) { time += dt; for (const e of g.events) event(g, e); } lights = []; g.view.w = W / 2; g.view.h = H / 2; const p = g.player, k = cam.set ? 1 - Math.exp(-5 * dt) : 1, gx = p.x + p.dir * W * .1; if (moving || !cam.set) { cam.x += (gx - cam.x) * k; cam.y += (p.y - cam.y) * (cam.set ? 1 - Math.exp(-8 * dt) : 1); cam.set = true; } cam.shake = Math.max(0, cam.shake - dt * 18);
        const jolt = () => cam.shake && moving ? (Math.random() - .5) * cam.shake * 1.3 : 0; X0 = snap(Math.max(leg * rules.REGION_W * rules.TILE, Math.min((leg + 1) * rules.REGION_W * rules.TILE - W, cam.x - W / 2)) + jolt()); Y0 = snap(Math.max(0, Math.min(rules.WORLD_H - H, cam.y - H / 2)) + jolt()); const kind = g.route[leg], place = PLACES[kind], st = rules.stats(g); if (gl && !gl.hasLayer(kind)) gl.layer(kind, layer(kind), S.deep[kind]);
        for (let y = Math.floor(Y0 / 64); y <= (Y0 + H) / 64; y++) for (let x = Math.floor(X0 / 64); x <= (X0 + W) / 64; x++) if (x >= 0 && y >= 0) seen[y * WIDE + x] = 1; for (const c of [A, Nn, E]) c.clearRect(0, 0, W, H);
        if (moving) bank += (Math.max(-1, Math.min(1, p.vy / 105)) - bank) * (1 - Math.exp(-11 * dt)); const px = X(p.x), py = Y(p.y), alive = g.state !== 'over'; if (alive) { if (g.dark) { lamp(p.x, p.y, 210, [.9, .9, 1], g.dark); lamp(p.x + p.dir * 170, p.y, 250, [1.3, 1.25, 1.1], g.dark); } lamp(p.x + p.dir * 10, p.y, 130, [.34, .32, .32]); lamp(p.x - p.dir * 44, p.y, 74, [.3, .85, 1.5], .9 + Math.random() * .25); }
        let glows = 0; const decor = g.world.decor[leg] || []; const prop = d => { if (!on(d.x, d.y, 90)) return; const s = S.decor[d.kind].frames, f = s[Math.floor(time * (S.decor[d.kind].fps || 7) + d.phase * s.length) % s.length], x = X(d.x) - f.w / 2, y = Y(d.y) - (d.side > 0 ? f.h - 1 : d.side < 0 ? 1 : f.h / 2 + Math.sin(time * .5 + d.phase * 6) * 5); stamp(f, x, y); const l = GLOW[d.kind]; if (l && glows++ < 8) lamp(d.x, Y0 + y + f.h * (d.side > 0 ? .45 : .6), l[3] || 90, l, FIRE[d.kind] ? .8 + Math.sin(time * 13 + d.phase * 9) * .12 + Math.sin(time * 31 + d.phase * 5) * .1 : .85 + Math.sin(time * 3 + d.phase * 9) * .2); if (FIRE[d.kind] && moving && Math.random() < .05) puff({ look: 'spark', x: d.x + (Math.random() - .5) * f.w * .5, y: Y0 + y + f.h * .3, vx: (Math.random() - .5) * 26, vy: -30 - Math.random() * 40, life: .9, c: FIRE[d.kind] }); }; for (const d of decor) if (!d.side) prop(d); tiles(g);
        for (let y = Math.floor(Y0 / rules.TILE); y <= (Y0 + H) / rules.TILE; y++) for (let x = Math.floor(X0 / rules.TILE); x <= (X0 + W) / rules.TILE; x++) { if (x < 0 || y < 0 || x >= rules.MAP_W || y >= rules.MAP_H) continue; const i = y * rules.MAP_W + x; if (g.world.back[i] === 2 && !g.world.tiles[i] && x % 3 === 1 && lights.length < 9) lamp(x * rules.TILE + 8, y * rules.TILE + 8, 56, times(MATERIALS[g.world.mat[i]].light, 1 / 255), .55); }
        for (const d of decor) if (d.side) prop(d); showPortals(g, time, moving, U);

        for (const o of g.items) {
          if (!on(o.x, o.y)) continue; if (isPiece(o)) continue; const bob = o.kind === 'beacon' ? 0 : Math.sin(o.t * 4) * 2, x = X(o.x), y = Y(o.y) + bob;
          if (o.kind === 'beacon') { o.lit ? '#5fdcff' : time % 1 < .5 ? '#ff4433' : '#7a1a2c'; if (o.lit) { const t = E.createLinearGradient(0, y - 90, 0, y - 12); t.addColorStop(0, '#5fdcff00'); t.addColorStop(1, '#5fdcff88'); E.fillStyle = t; E.fillRect(x - 5, y - 100, 10, 80); } sprite(S.beacon, 0, x, y, 1); energy.burst(o.lit ? 'cyan' : 'rose', x, y - 9, o.lit ? 17 + Math.sin(time * 5) * 2 : time % 1 < .5 ? 11 : 5, time, o.lit ? 1 : .8); lamp(o.x, o.y - 12, o.lit ? 110 : 80, o.lit ? [.35, 1.1, 1.5] : time % 1 < .5 ? [1.4, .3, .2] : [.4, .1, .1]); for (let i = 0; i < 2; i++) { const u = (time * .5 + i / 2) % 1; ring(x, y - 2, 10 + u * 24, o.lit ? '#5fdcff' : '#ff6fa8', 1, 0, 1, 1, (1 - u) * .8); } continue; }
          if (o.kind === 'jewel' || o.kind === 'scale') { const c = o.kind === 'scale' ? '#8dff5a' : ['#ff6fa8', '#ffe17c', '#5fdcff', '#c65cff'][Math.floor(time * 5) % 4]; for (let i = 0; i < 12; i++) { const a = time * .7 + i * .5236; line(E, x + Math.cos(a) * 20, y + Math.sin(a) * 20, x + Math.cos(a) * (34 + (i % 2) * 14), y + Math.sin(a) * (34 + (i % 2) * 14), c, 3); } energy.burst(o.kind === 'scale' ? 'green' : 'cyan', x, y, 40, time, .6); lamp(o.x, o.y, 190, o.kind === 'scale' ? [.7, 1.8, .4] : [1.2, 1.5, 1.9]); } else if (o.kind === 'chest' || o.kind === 'relic') { const gold = o.kind === 'relic'; for (let i = 0; i < 6; i++) { const a = time * .5 + i * 1.047; line(E, x + Math.cos(a) * 12, y + Math.sin(a) * 12, x + Math.cos(a) * 24, y + Math.sin(a) * 24, gold ? '#8d6a1c' : '#5a3a92', 2.5); } lamp(o.x, o.y, 100, gold ? [1.5, 1.2, .5] : [1, .6, 1.5]); } else if (o.kind !== 'credit') lamp(o.x, o.y, 44, [.8, .8, .8]); sprite(S[o.kind], o.t * 8, x, y, 1);
        }
        fusions.under(g, time);
        for (const q of g.shards) if (on(q.x, q.y, 6)) { const big = q.value > 2.5, x = X(q.x), y = Y(q.y) + Math.sin(q.t * 5 + q.x); if (q.pulled) line(E, x, y, x + (q.x - p.x) * .06, y + (q.y - p.y) * .06, big ? '#5fdcff' : '#4b7dff', 1.5); sprite(S.shard, big ? 1 : 0, x, y, 1); }
        for (const l of g.lashes) { const x = X(l.x), y = Y(l.y), gold = l.look === 'gold', green = l.look === 'green', hue = gold ? 'gold' : green ? 'green' : 'rose', far = l.dir > 0 ? W + 20 : -20; if (l.t < l.warn) { const u = l.t / l.warn; for (const q of [-1, 1]) for (let i = x; l.dir > 0 ? i < far : i > far; i += 10 * l.dir) box(E, i, y + q * l.h * (1.5 - u * .5), 5, 1, Math.floor(time * 12) % 2 ? '#ff4433' : '#ffa64d'); E.globalAlpha = .1 + u * .14; box(E, Math.min(x, far), y - l.h, Math.abs(far - x), l.h * 2, '#ff4433'); E.globalAlpha = 1; } else { const u = (l.t - l.warn) / (l.life - l.warn), h = Math.max(.5, l.h * (1 - u * u)), a = Math.min(x, far), w = Math.abs(far - x), c = gold ? ['#8a4a10', '#ffb347', '#fff6d8'] : green ? ['#1c5a10', '#8dff5a', '#f0ffd8'] : ['#6a1f8a', '#ff6fd0', '#fff0ff']; box(A, a, y - h * .8, w, h * 1.6, c[0]); energy.beam(hue, x, y, l.dir, w, h * 1.35, time); energy.burst(hue, x, y, h * 2 + 8, time * 8); for (let i = 0; i < 4; i++) lamp(l.x + l.dir * (30 + i * 80), l.y, 120, gold ? [1.8, 1.1, .4] : green ? [.8, 1.9, .5] : [1.5, .5, 1.6]); } }
        const field = g.weapons.field && rules.weaponStats(g, 'field'); if (field) { const r = field.radius * st.area, t = E.createRadialGradient(px, py, r * .3, px, py, r); t.addColorStop(0, '#7f50c400'); t.addColorStop(.8, '#7f50c42a'); t.addColorStop(1, '#bd94f570'); E.fillStyle = t; E.beginPath(); E.arc(px, py, r, 0, 6.2832); E.fill(); for (let i = 0; i < 7; i++) { const a = i * .9 + time * (.5 + i % 3 * .2), q = r * (.72 + .27 * Math.sin(time * 1.3 + i * 2)); ring(px, py, q, i % 2 ? '#bd94f5' : '#ff9cf0', 1, a % 1, a % 1 + .1, 1, .8); } lamp(p.x, p.y, r * 1.6, [.7, .35, 1.2]); }
        // Beams that go on and off: two emitters, a line that warns, and the beam.
        for (const t of g.world.traps) { if (t.x < X0 - 30 || t.x > X0 + W + 30 || t.y1 < Y0 || t.y0 > Y0 + H) continue; const [on2, u] = rules.trapState(g, t), x = X(t.x), a = Y(t.y0), b = Y(t.y1), look = rules.home(g).beam, c = { red: ['#ff4a3c', [1.8, .4, .3]], gold: ['#ffb23c', [1.7, 1, .35]], acid: ['#c6ff3c', [.8, 1.5, .25]], rose: ['#ff5fd8', [1.4, .45, 1.5]] }[look]; for (const [y, s] of [[a, 1], [b, -1]]) { box(A, x - 8, y - (s > 0 ? 3 : 6), 16, 9, INK); box(A, x - 7, y - (s > 0 ? 2 : 5), 14, 7, '#5d7383'); box(A, x - 7, y - (s > 0 ? 2 : 5), 14, 2, '#a9bfcc'); block(x - 3, y + (s > 0 ? 3 : -6), 6, 3, on2 ? c[0] : '#5a2430'); } if (on2 === 1) { E.globalAlpha = .35 + u * .5; for (let y = a + 8 + (time * 40) % 12; y < b - 8; y += 12) box(E, x - .7, y, 1.4, 6, c[0]); E.globalAlpha = 1; } if (on2 === 2) { const h = 11 * Math.min(1, u * 8, (1 - u) * 6); energy.column(look, x, a + 4, b - 4, h, time); energy.burst(look === 'red' ? 'orange' : look === 'acid' ? 'green' : look, x, a + 6, 15, time * 9); energy.burst(look === 'red' ? 'orange' : look === 'acid' ? 'green' : look, x, b - 6, 15, -time * 9); for (let y = t.y0 + 20; y < t.y1; y += 80) lamp(t.x, y, 110, c[1]); } }
        for (const z of g.zones) { if (!on(z.x, z.y, z.r + 60)) continue; const x = X(z.x), y = Y(z.y), u = Math.min(1, z.t / z.warn), c = { rock: '#ff7a3c', acid: '#c6ff3c', bolt: '#7fd0ff' }[z.look]; if (!z.hit) { E.globalAlpha = .1 + u * .16; disc(E, x, y, z.r * u, c); ring(x, y, z.r, c, 1.6, 0, 1, 1, .5 + u * .5); if (z.look === 'rock') { const d = (1 - u) * 330; sprite(S.rock, time * 9, x + d * .5, y - d, 1, 0, 1.3); energy.comet('orange', x + d * .5, y - d, -0.45, .89, 1.2); } } else { const q = 1 - (z.t - z.warn) / .4; E.globalAlpha = Math.max(0, q) * .55; disc(E, x, y, z.r, c); E.globalAlpha = 1; if (z.look === 'bolt' && q > .3) { for (const [w, k] of [[5, '#2f5fd0'], [1.8, '#ffffff']]) { E.strokeStyle = k; E.lineWidth = w; E.beginPath(); let bx = x + 20; E.moveTo(bx, y - 260); for (let i = 1; i < 11; i++) E.lineTo(x + (hash(i + Math.floor(time * 24), 5) % 40 - 20) * (1 - i / 11), y - 260 + i * 26); E.stroke(); } } if (z.look === 'acid') energy.burst('green', x, y, z.r * 1.5 * (1.3 - q * .3), z.x, Math.max(0, q)); } E.globalAlpha = 1; }
        showMissions(g, { px, py, time});
        for (const a of g.allies) { sprite(S.wing, 0, X(a.x), Y(a.y), a.dir); energy.fire('cyan', X(a.x) - a.dir * 20, Y(a.y), a.dir, 26, 5); lamp(a.x, a.y, 70, [.4, .8, 1.3]); }
        // The power of the ship while it lasts.
        if (g.special) showPower(g, g.special, { px, py, time, W, moving });
        if (g.decoy) { A.globalAlpha = Nn.globalAlpha = .5; sprite(S.ships.phantom.whole, 3, X(g.decoy.x), Y(g.decoy.y), p.dir); A.globalAlpha = Nn.globalAlpha = 1; ring(X(g.decoy.x), Y(g.decoy.y), 30, '#4dff9a', 1.5, 0, 1, .6, .6); }
        for (const f of g.foes) {
          if (!on(f.x, f.y, info0(f))) continue; if (f.kind === 'generator') { const x = X(f.x), y = Y(f.y); for (let i = 0; i < 3; i++) { const a = time * (i % 2 ? -0.5 : .7) + i * .3; ring(x, y, 26 + i * 6, i % 2 ? '#ffb23c' : '#ff5a3c', 2.5, ((a % 1) + 1) % 1, ((a % 1) + 1) % 1 + .45, 1, .9); } energy.burst('orange', x, y, 24 + Math.sin(time * 6) * 4, time, .8); block(x - 25, y - 46, 50, 5, INK); block(x - 24, y - 45, 48 * Math.max(0, f.hp / f.maxHp), 3, '#ff7a3c'); lamp(f.x, f.y, 150, [1.8, .8, .3]); } if (f.kind === 'keeper') { const x = X(f.x), y = Y(f.y); energy.burst('violet', x, y, 92 + Math.sin(time * 5) * 10, time * .6, .55); lamp(f.x, f.y, 260, [1.7, .3, 1.4]); if (moving && Math.random() < .7) puff({ look: 'veil', x: f.x - f.dir * 40 + (Math.random() - .5) * 50, y: f.y + (Math.random() - .5) * 50, r: 9 + Math.random() * 8, life: .8 }); } if (f.kind === 'rift') { const x = X(f.x), y = Y(f.y), k = f.shut ? .45 : 1; for (let i = 0; i < 16; i++) { const u = (time * (f.shut ? .3 : .9) + i / 16) % 1, a = i * 2.4 + (f.shut ? 0 : u * 4), q = (1 - u) * 60 * k + 8; line(E, x + Math.cos(a) * q * .6, y + Math.sin(a) * q, x + Math.cos(a) * (q + 9) * .6, y + Math.sin(a) * (q + 9), i % 2 ? '#c65cff' : '#ff9cf0', 1.8); } energy.burst('violet', x, y, 62 * k + Math.sin(time * 7) * 5, time * .8, f.shut ? .45 : .85); for (const [z, c] of [[1, '#ffffff'], [.62, '#12041f']]) for (const b of [A, E]) { b.fillStyle = c; b.beginPath(); b.ellipse(x, y, (f.shut ? 2 : 13) * z, 34 * z, .12, 0, 6.3); b.fill(); } if (f.shut) ring(x, y, 40, '#8a93c8', 2, 0, 1, 1, .7); if (f.flash > 0) energy.burst('rose', x, y, 50, time, .6); block(x - 27, y - 54, 54, 6, INK); block(x - 26, y - 53, 52 * Math.max(0, f.hp / f.maxHp), 4, f.shut ? '#8a93c8' : '#ff8af0'); lamp(f.x, f.y, 190, times([1.5, .5, 1.9], k)); continue; } if (f.kind === 'courier') { ring(X(f.x), Y(f.y), 30, '#ffc24a', 2, time % 1, time % 1 + .6, .8); energy.fire('gold', X(f.x) - f.dir * 17, Y(f.y), f.dir, f.puff < 0 ? 12 : 48, 6); lamp(f.x, f.y, 120, [1.7, 1.2, .3]); block(X(f.x) - 21, Y(f.y) - 26, 42, 5, INK); block(X(f.x) - 20, Y(f.y) - 25, 40 * Math.max(0, f.hp / f.maxHp), 3, '#ffc24a'); } if (f.convoy) { ring(X(f.x), Y(f.y), 34, '#ffc24a', 1.5, time % 1, time % 1 + .6, .7); lamp(f.x, f.y, 80, [1.5, 1.1, .3]); } if (f.asleep) ring(X(f.x), Y(f.y), 80, '#ff5a3c', 1.5, 0, 1, .7, .35 + Math.sin(time * 4) * .2); if (f.goal && f.name) ring(X(f.x), Y(f.y), 74, '#ffcf6a', 2, time * .2 % 1, time * .2 % 1 + .3, .7); const s = f.kind === 'goliath' && f.phase > 1 ? S.goliath2 : S[f.kind], x = X(f.x), y = Y(f.y), info = data.FOES[f.kind], rate = { kraken: 8, titan: 7, sentinel: 7, kryx: 7, heart: 10, devourer: f.dash > 0 ? 18 : 8, xiphos: f.dash > 0 ? 22 : 11, rock: 3, boulder: 2, virus: 3, spikeball: 3, spike: 2, emp: 2, crystalmine: 2, spore: 9 }[f.kind] || 9, tall = info.boss || info.elite || f.kind === 'devourer'; if (f.kind === 'devourer') showBeast(f, x, y, s, moving); if (f.mark > 0 && info.fixed) { const u = 1 - f.mark / .7; ring(x, y, 12 + u * 34, Math.floor(time * 16) % 2 ? '#ff4433' : '#ffb35a', 2, 0, 1, 1, .9); lamp(f.x, f.y, 90, [1.6, .4, .3]); } else if (f.mark > 0) { const n = 175, u = Math.floor(time * 14) % 2; line(E, x, y, x + Math.cos(f.a) * n, y + Math.sin(f.a) * n, u ? '#ff4433' : '#7a1a2c', 2); }
          if (f.champ) { for (let i = 0; i < 3; i++) { const a = time * .4 + i / 3; ring(x, y, s.w * .58 + 4, '#ff5a3c', 1.6, a % 1, a % 1 + .2, .8, .9); } lamp(f.x, f.y, 70, [1.5, .4, .2]); } else if (!tall && !info.fixed) lamp(f.x, f.y - 16, 34, [.5, .5, .55]);
          sprite(s, f.t * rate + f.seed, x + (f.mark > 0 ? Math.random() * 2 - 1 : 0), y + (info.mind === 'gunship' || info.mind === 'layer' ? Math.sin(f.t * 2.4 + f.seed) * 2 : 0), f.dir, f.flash > 0 ? .55 : 0, f.champ ? 1.25 : 1); if (tall && f.flash > .03) { E.globalAlpha = .07; const fr = (f.dir < 0 ? s.left : s.right)[0]; E.globalCompositeOperation = 'lighter'; E.drawImage(fr.a, x - s.w / 2, y - s.h / 2, s.w, s.h); E.globalCompositeOperation = 'source-over'; E.globalAlpha = 1; }
          if (f.guard) { for (let i = 0; i < 4; i++) { E.globalAlpha = .8 - i * .18; E.strokeStyle = i ? '#ff7a2c' : '#ffd9a0'; E.lineWidth = i ? 3 + i * 2 : 2; E.beginPath(); E.ellipse(x + f.dir * (66 - i * 3), y, 58, 74, 0, f.dir > 0 ? -1.25 : 1.9, f.dir > 0 ? 1.25 : 4.4); E.stroke(); } E.globalAlpha = 1; lamp(f.x + f.dir * 120, f.y, 130, [1.6, .8, .3]); }
          if (f.core) { const q = 15 + Math.sin(time * 9) * 3; energy.burst(f.kind === 'titan' ? 'violet' : 'cyan', x - f.dir * (f.kind === 'titan' ? 0 : -4), y, q * 1.6, time * 3); lamp(f.x, f.y, 170, [1.3, .5, 1.7]); }
          if (info.boss) { lamp(f.x, f.y - 40, 170, info.veil ? [.85, .55, 1.3] : [.8, .7, .6]); if (f.hp < f.maxHp / 2 && moving && Math.random() < .25) puff({ look: info.veil ? 'veil' : 'fire', x: f.x + (Math.random() - .5) * s.w * .7, y: f.y + (Math.random() - .5) * 30, r: 5 + Math.random() * 6, life: .6, vy: -14 }); } if (info.elite) { const top = y - s.h / 2 - 9; block(x - 27, top, 54, 5, INK); block(x - 26, top + 1, 52 * Math.max(0, f.hp / f.maxHp), 3, '#ff4433'); lamp(f.x, f.y - 20, 130, info.veil ? [.8, .55, 1.2] : [.95, .75, .55]); }
        }
        if (g.beast) coverBeast(g.beast);
        const tone = data.SHIPS[view.ship].tone; for (const b of g.beams) {
          const dir = p.dir * b.back, x = px + dir * 25, u = b.steady ? .1 : b.t / b.life, h = Math.max(.8, b.width / 2 * (1 - u * u)) * 1.7, len = b.len; box(A, dir > 0 ? x : x - len, py - h * .5, len, h, '#1a1440'); energy.beam(tone === 'green' ? 'green' : 'rift', x, py, dir, len, h * 1.25, time); energy.burst('cyan', x, py, h * 2.1 + 5, time * 9); energy.burst('violet', x + dir * len, py, h * 2.3 + 7 + Math.random() * 4, -time * 7);
          for (let i = 0; i < 4; i++) lamp(p.x + dir * (30 + len * i / 3.2), p.y, 100, [.65, .75, 2]); if (moving) puff({ look: 'spark', x: X0 + x + dir * len, y: p.y, vx: -dir * 60 - Math.random() * dir * 90, vy: (Math.random() - .5) * 200, life: .25, c: '#9fe8ff' });
        }
        fusions.over(g, dt, time); for (const l of g.lines) { if (l.gold) continue; for (const [w, c, j] of [[5, '#1d3f9a', 3], [2.5, '#5fdcff', 6], [1, '#ffffff', 6]]) { E.strokeStyle = c; E.lineWidth = w; E.beginPath(); l.path.slice(1).forEach(([bx, by], i) => { const [ax, ay] = l.path[i], n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / 10)); E.moveTo(X(ax), Y(ay)); for (let q = 1; q <= n; q++) { const u = q / n, z = q < n ? j : 0, r = hash(Math.floor(time * 30) + q * 7, i) % 100 / 100 - .5, v = hash(q * 13 + Math.floor(time * 30), i + 9) % 100 / 100 - .5; E.lineTo(X(ax + (bx - ax) * u) + r * z * 2, Y(ay + (by - ay) * u) + v * z * 2); } }); E.stroke(); } for (const [x, y] of l.path.slice(1, 5)) lamp(x, y, 80, [.4, 1.2, 2]); }
        let lit = 0; for (const q of g.shots) {
          if (arms.round(q) || arms.micro(q, moving)) continue; const x = X(q.x), y = Y(q.y); if (q.kind === 'missile') { const c = Math.cos(q.a), s = Math.sin(q.a), m = S.missile, f = m.right[0]; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { k.save(); k.transform(c, s, -s, c, x, y); k.drawImage(f[z], -m.w / 2, -m.h / 2, m.w, m.h); k.restore(); } energy.comet('orange', x - c * 9, y - s * 9, c, s, .42); if (lit++ < 6) lamp(q.x, q.y, 50, [1.5, .7, .25]); if (moving && Math.random() < .7) puff({ look: 'smoke', x: q.x - c * 12, y: q.y - s * 12, r: 2.6 + Math.random(), life: .55, v: Math.random() < .5 ? 0 : 1 }); continue; }
          const l = Math.hypot(q.vx, q.vy), c = q.vx / l, s = q.vy / l, small = q.kind === 'dot'; energy.comet(q.gold ? 'gold' : small ? 'violet' : tone, x + c * 4, y + s * 4, c, s, small ? .6 : .85); if (lit++ < 8) lamp(q.x, q.y, 52, q.gold ? [1.5, 1, .3] : small ? [.9, .4, 1.4] : [.25, .85, 1.5], .8);
        }
        for (const o of g.weapons.option ? g.options : []) { sprite(S.bits[view.ship] || S.option, time * 14, X(o.x), Y(o.y), p.dir); }
        if (alive) {
          const blink = p.inv > .15 && p.inv < 1.2 && !g.special && Math.floor(time * 20) % 2, frame = S.ships[view.ship].living ? time * 8 : Math.round(3 - bank * 3), ship = S.ships[view.ship], look = p.hull < st.hull * .3 && ship.broken || ship.whole, ghost = g.special?.id === 'phantom'; if (ghost) { A.globalAlpha = Nn.globalAlpha = .25; ring(px, py, 34 + Math.sin(time * 9) * 3, '#4dff9a', 1.5, 0, 1, .6, .7); } if (!blink) { const push = Math.abs(p.vx) > 70 ? 24 : 13; if (ship.smoke && moving) for (const [dx, dy] of ship.smoke) if (Math.random() < .16) puff({ look: 'smoke', x: p.x + p.dir * dx, y: p.y + dy, r: 3 + Math.random() * 3, life: .8, vx: -p.dir * 60, vy: dy < -10 ? -36 : 0 }); for (const [dy, m, far = ship.back] of ship.exhaust) energy.fire(g.over > 0 ? 'orange' : ship.tone || 'cyan', px - p.dir * far, py + dy, p.dir, (push * 1.7 + Math.random() * 9) * m, 7); sprite(look, frame, px, py, p.dir, hurtGlow > .85 ? .8 : 0); arms.turret(g, time); } A.globalAlpha = Nn.globalAlpha = 1;
          // The shield is a blue bubble: one ring for each charge. While it recharges, the ring closes little by little.
          if (p.charges) { const t = E.createRadialGradient(px, py, 12, px, py, 35); t.addColorStop(0, '#5fdcff00'); t.addColorStop(.75, '#5fdcff10'); t.addColorStop(1, '#5fdcff66'); E.save(); E.translate(px, py); E.scale(1, .66); E.translate(-px, -py); E.fillStyle = t; E.beginPath(); E.arc(px, py, 35, 0, 6.2832); E.fill(); E.restore(); for (let i = 0; i < p.charges; i++) ring(px, py, 35 + i * 4, i % 2 ? '#7da7ff' : '#5fdcff', 1.5, 0, 1, .66); const a = time * .35 % 1; ring(px, py, 35, '#ffffff', 2, a, a + .1, .66); lamp(p.x, p.y, 74, [.2, .7, 1]); } if (p.charges < st.charges) ring(px, py, 35 + p.charges * 4, '#3f63c4', 1.5, 0, 1 - p.recharge / st.recharge, .66); if (broken > 0) ring(px, py, 35 + (.45 - broken) * 80, '#bff4ff', 3, 0, 1, .66, broken / .45); if (g.over > 0) lamp(p.x, p.y, 120, [1.2, .9, .2]);
        }
        for (const q of g.pearls) { const x = X(q.x), y = Y(q.y); sprite(S.orbs[view.ship] || S.pearl, time * 12, x, y, 1); lamp(q.x, q.y, 56, [.5, .9, 1.4]); }
        let sparks = 0; for (const b of g.bullets) { if (!on(b.x, b.y, 8)) continue; const [a, m, c, z] = BULLET[b.look], x = X(b.x), y = Y(b.y), r = b.r * 1.25 + .8 + Math.sin(time * 18 + b.x) * .4, l = Math.hypot(b.vx, b.vy) || 1; energy.comet(b.look === 'veil' ? 'rose' : 'orange', x, y, b.vx / l, b.vy / l, r / 3.4); disc(A, x, y, r + 1.6, INK); disc(E, x, y, r + 1.4, '#000000'); disc(E, x, y, r + .7, a); disc(E, x, y, r - .4, m); disc(E, x, y, r - 1.7, c); if (sparks++ < 10) lamp(b.x, b.y, 44, z, 1.3); }
        for (const q of parts) {
          if (q.delay > 0) { q.delay -= dt; continue; } if (moving) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.look === 'spark' || q.look === 'chip') { q.vx *= .96; q.vy *= .96; } } const u = q.t / q.life; if (u >= 1) { q.gone = true; continue; } if (!on(q.x, q.y, 50)) continue; const x = X(q.x), y = Y(q.y);
          if (q.look === 'ring') ring(x, y, Math.max(1, q.r * (1 - u)), '#5fdcff', 2, 0, 1, 1, .6 * (1 - u) + .1); else if (q.look === 'flash') energy.burst(q.c, x, y, q.r * (.5 + u * .7), q.a, 1 - u * u); else if (q.look === 'spark') line(E, x, y, x - q.vx * .035 * (1 - u), y - q.vy * .035 * (1 - u), q.c, u < .5 ? 1.5 : 1); else if (q.look === 'chip') { const r = snap(q.r * (1 - u * .4)); box(A, x, y, r, r, q.c); } else { const look = F[q.look === 'veil' ? 'veil' : 'fire'], size = q.r < 8 ? 0 : q.r < 15 ? 1 : 2, u2 = q.look === 'smoke' ? .62 + u * .38 : u, s = look[size][q.v || 0][Math.min(FRAMES$1 - 1, Math.floor(u2 * FRAMES$1))]; if (u2 > .7) for (const c of [A, Nn, E]) c.globalAlpha = (1 - u2) / .3; stamp(s, x - q.r, y - q.r, q.r * 2, q.r * 2); for (const c of [A, Nn, E]) c.globalAlpha = 1; }
        } for (let i = parts.length; i--;) if (parts[i].gone) parts.splice(i, 1); for (let i = lamps.length; i--;) { const l = lamps[i]; l.t += dt; if (l.t > l.life) lamps.splice(i, 1); else if (on(l.x, l.y, l.r)) lights.unshift({ x: X(l.x) * R, y: Y(l.y) * R, r: l.r * R, c: times(l.c, (1 - l.t / l.life) ** 1.5), z: 40 }); }
        // Dust close to the camera.
        for (let i = 0; i < 54; i++) { const h = hash(i, 77), d = 1.15 + (i % 4) * .14, x = ((h % 991 - X0 * d) % (W + 20) + W + 20) % (W + 20) - 10, y = (((h >> 9) % 787 - Y0 * d + time * (3 + i % 5)) % (H + 20) + H + 20) % (H + 20) - 10; E.globalAlpha = .16 + (i % 3) * .1; box(E, x, y, i % 5 ? .5 : 1, i % 5 ? .5 : 1, '#cfd8ff'); } E.globalAlpha = 1;
        if (wave) { wave.t += dt; if (wave.gold) for (const [d, c, w] of [[0, '#fff6d8', 3], [-7, '#ffb347', 4], [-18, '#8a4a10', 5]]) { const r = wave.t * 620 + d; if (r > 0) ring(X(wave.x), Y(wave.y), r, c, w, 0, 1, 1, Math.max(0, 1 - wave.t * 1.3)); } if (wave.t > .8) wave = null; }
        for (const n of numbers) { if (moving) n.t += dt; if (n.t < .5 && on(n.x, n.y)) number(n); } for (let i = numbers.length; i--;) if (numbers[i].t >= .5) numbers.splice(i, 1);
        if (g.state === 'play') { const t = rules.target(g), x = X(t.x), y = Y(t.y), m = 20; if (x < 8 || y < 8 || x > W - 8 || y > H - 8) { const a = Math.atan2(y - H / 2, x - W / 2), q = Math.min((W / 2 - m) / Math.abs(Math.cos(a) || .001), (H / 2 - m - 14) / Math.abs(Math.sin(a) || .001)), ax = W / 2 + Math.cos(a) * q, ay = H / 2 + 6 + Math.sin(a) * q, c = g.beacons[g.here] < 3 && !rules.boss(g) ? '#5fdcff' : '#ffe17c'; for (const [z, col] of [[9 * U * .8, INK], [6.5 * U * .8, c]]) for (const b of [A, E]) { b.fillStyle = b === E && col === INK ? '#000' : col; b.beginPath(); for (const [r, w] of [[z, 0], [z * .8, 2.4], [z * .25, 3.14], [z * .8, -2.4]]) b.lineTo(ax + Math.cos(a + w) * r, ay + Math.sin(a + w) * r); b.fill(); } } }
        hurtGlow = Math.max(0, hurtGlow - dt * 2.4); broken = Math.max(0, broken - dt); flash = Math.max(0, flash - dt * 1.4); if (flash > 0) { E.globalAlpha = Math.min(.6, flash); E.fillStyle = '#eaf6ff'; E.fillRect(0, 0, W, H); E.globalAlpha = 1; } const low = alive && p.hull < st.hull * .3 ? .17 + Math.sin(time * 6) * .07 : 0;
        if (gl) gl.render(pic, pic.A.width, pic.A.height, { region: kind, time, scale: R, x: X0 * 2, y: Y0 * 2, look: dim(place.look, 1 - Math.min(1, g.dark || 0) * .76), planet: place.bare ? [-9999, -9999, 1] : [W * 2 * .72 - (X0 - leg * rules.REGION_W * rules.TILE) * .09, H * 2 * .4 - Y0 * .12, 168], lights: lights.slice(0, [12, 22, 36][quality]), hurt: Math.max(hurtGlow, low), wave: wave ? [X(wave.x) / W, 1 - Y(wave.y) / H, wave.t * 620 * R, wave.k * (1 - wave.t / .8)] : [0, 0, 0, 0] });
        else { plain.fillStyle = '#0d1226'; plain.fillRect(0, 0, canvas.width, canvas.height); plain.drawImage(pic.A, 0, 0); plain.globalCompositeOperation = 'lighten'; plain.drawImage(pic.E, 0, 0); plain.globalCompositeOperation = 'source-over'; }
      },
      // Map of a region with what has been seen. Secrets never appear on it, only a lost ship once its signal has been heard; the lure of the Abismo shows them all.
      map(target, g, region, z = 1) {
        const x = target.getContext('2d'), w = rules.REGION_W; target.width = w * z / 2; target.height = rules.MAP_H * z / 2; x.fillStyle = '#0b0911'; x.fillRect(0, 0, target.width, target.height); const c = MATERIALS[data.STAGES[g.route[region]].stuff].map, q = z / 2, plot = (tx, ty, k, s) => { x.fillStyle = k; x.fillRect(Math.round((tx - region * w) * q - s / 2), Math.round(ty * q - s / 2), s, s); };
        for (let y = 0; y < rules.MAP_H; y += z > 1 ? 1 : 2) for (let i = 0; i < w; i += z > 1 ? 1 : 2) { const t = region * w + i; if (!seen[(y >> 2) * WIDE + (t >> 2)]) continue; const n = y * rules.MAP_W + t, code = g.world.tiles[n]; x.fillStyle = code === rules.PANEL ? '#3f63c4' : code ? c : g.world.back[n] ? '#2b3150' : '#171a2c'; x.fillRect(Math.floor(i * q), Math.floor(y * q), Math.ceil(q), Math.ceil(q)); }
        for (const o of g.items) if (['beacon', 'relay', 'capsule', 'shuttle', 'mast', 'probe', 'bomb'].includes(o.kind) && o.region === region) plot(o.x / rules.TILE, o.y / rules.TILE, o.lit ? '#2f6f86' : o.kind === 'shuttle' ? '#7dffb0' : '#5fdcff', 2 + z); else if (g.ship === 'angler' && o.secret && o.region === region) plot(o.x / rules.TILE, o.y / rules.TILE, '#ffcf6a', 2 + z); else if (o.kind === 'hulk' && o.heard && o.region === region && Math.floor(time * 3) % 3) plot(o.x / rules.TILE, o.y / rules.TILE, '#ffe08a', 3 + z); for (const f of g.foes) if (f.goal && f.region === region) plot(f.x / rules.TILE, f.y / rules.TILE, '#ffb23c', 2 + z); else if (f.kind === 'keeper') plot(f.x / rules.TILE, f.y / rules.TILE, '#ff5fd8', 4 + z); if (g.hauler?.region === region) plot(g.hauler.x / rules.TILE, g.hauler.y / rules.TILE, '#7dffb0', 3 + z); for (const o of g.portals) { plot(o.x / rules.TILE, o.y / rules.TILE, '#ffffff', 6 + z * 2); plot(o.x / rules.TILE, o.y / rules.TILE, rimOf(o), 4 + z * 2); } if (g.beast) plot(Math.max(region * w, Math.min((region + 1) * w - 2, g.beast.x / rules.TILE)), g.beast.y / rules.TILE, '#8dff5a', 6 + z); const b = rules.boss(g); if (b && b.region === region) plot(b.x / rules.TILE, b.y / rules.TILE, '#ff4433', 4 + z); if (g.here === region) plot(g.player.x / rules.TILE, g.player.y / rules.TILE, '#ffffff', 2 + z);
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
  const P = {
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
  Object.assign(P, {
    repair: () => badge('g', 'l# 7,4,4,10 4,7,10,4', 'w# 8,5,1,8'), magnet: () => badge('r', 'e# 4,4,3,8 11,4,3,8', 'e 4,9 14,9 12,14 6,14', 'r0# 7,8,4,2', 'w# 4,4,3,2 11,4,3,2'),
    overdrive: () => badge('a', 'y 10,3 5,10 9,10 7,15 13,8 9,8'), module: () => badge('u', 'c 9,3 14,8 11,8 11,14 7,14 7,8 4,8', 'w# 8,6,1,7'),
  });
  // Bosses.
  Object.assign(P, {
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
  const WEAPON_ICONS = {
    cannon: ['s1# 2,6,8,6', 's2# 2,6,8,2', 'd2# 10,7,6,4', 'y# 14,8,3,2'], laser: ['s1# 1,5,5,8', 's2# 1,5,5,2', 'e# 6,7,11,4', 'w# 6,8,11,2'], missile: ['s2 3,7 11,7 16,9 11,11 3,11', 's3 3,7 11,7 14,8 3,8', 'e# 3,5,3,2 3,11,3,2', 'f# 1,8,2,2'], option: ['r2 2,3 8,5 2,7', 'r2 2,11 8,13 2,15', 's2 7,7 16,9 7,11', 's3 7,7 14,9 7,9'],
    field: ['p2o 9,9,8,8', 'p0o 9,9,6,6', 'p3o 9,9,3,3', 'w# 8,8,2,2'], pearl: ['p2o 9,9,3,3', 'n2o 4,5,3,3', 'n3o 3,4,2,2', 'n2o 14,13,3,3', 'n3o 13,12,2,2'], arc: ['c 10,1 3,10 8,10 6,17 15,7 10,7', 'w 10,3 6,9 10,9 9,13 13,8 9,8'],
    shield: ['u2 2,3 9,1 16,3 15,11 9,17 3,11', 'u3 2,3 9,1 9,16 3,11', 'c 5,5 9,4 9,12 6,10'], plating: ['s1 3,2 15,2 16,12 9,17 2,12', 's2 3,2 9,2 9,16 2,12', 's3# 4,4,4,2', 'k- 9,2 9,16', 'k- 3,9 15,9'], reactor: ['o1o 9,9,8,8', 'o2o 9,9,6,6', 'y 9,2 11,8 16,9 11,10 9,16 7,10 2,9 7,8'], coolant: ['c# 8,1,2,16 1,8,16,2', 'c- 3,3 14,14', 'c- 14,3 3,14', 'w# 7,7,4,4'],
    amplifier: ['a2o 9,9,8,8', 'a0o 9,9,6,6', 'a3o 9,9,4,4', 'a0o 9,9,2,2'], thrusters: ['s2 9,3 16,5 16,13 9,15', 's3 9,3 16,5 16,8 9,8', 'f 9,5 1,9 9,13', 'y 9,7 4,9 9,11'], telemetry: ['s2 2,8 10,1 12,12', 's3 2,8 10,1 8,8', 's1# 7,11,3,6', 'e# 11,3,3,3', 'c- 14,8 16,5'],
  };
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
    for (const [name, [w, h, n = 1]] of Object.entries(SIZES)) S[name] = pack(Array.from({ length: n }, (_, f) => draw(w, h, P[name](f))));
    S.rock = pack(Array.from({ length: 8 }, (_, i) => rock(20, 5, i / 8 * 6.2832))); S.boulder = pack(Array.from({ length: 12 }, (_, i) => rock(46, 9, i / 12 * 6.2832)));
    S.icons = Object.fromEntries(Object.entries(WEAPON_ICONS).map(([id, list]) => [id, lit(draw(18, 18, [list]))])); return S;
  }

  const where = {
  "sheets/bosses":{
  "kraken":[
  0,
  0,
  534,
  384
  ],
  "titan":[
  0,
  388,
  725,
  289
  ],
  "sentinel":[
  0,
  681,
  725,
  285
  ],
  "titan1":[
  0,
  970,
  517,
  246
  ],
  "goliath":[
  521,
  970,
  428,
  146
  ],
  "goliath2":[
  0,
  1220,
  428,
  146
  ],
  "reaper":[
  432,
  1220,
  270,
  112
  ],
  "spore2":[
  706,
  1220,
  75,
  68
  ],
  "spore":[
  785,
  1220,
  55,
  57
  ],
  "escort":[
  844,
  1220,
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
  46,
  98
  ],
  "glasspillar2":[
  784,
  328,
  50,
  98
  ],
  "arch":[
  838,
  328,
  88,
  96
  ],
  "farcity":[
  930,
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
  "sheets/walls":{
  "t_door":[
  0,
  0,
  295,
  141
  ],
  "t_cdoor":[
  299,
  0,
  295,
  141
  ],
  "t_growth":[
  598,
  0,
  78,
  78
  ],
  "t_skin":[
  680,
  0,
  78,
  78
  ],
  "t_bonecross":[
  762,
  0,
  78,
  78
  ],
  "t_veinrock":[
  844,
  0,
  120,
  78
  ],
  "t_meat":[
  0,
  145,
  146,
  77
  ],
  "t_meat2":[
  150,
  145,
  117,
  77
  ],
  "t_meat3":[
  271,
  145,
  117,
  77
  ],
  "t_gems":[
  392,
  145,
  47,
  60
  ],
  "t_grate":[
  443,
  145,
  63,
  59
  ],
  "t_gut":[
  510,
  145,
  154,
  44
  ],
  "t_floor":[
  0,
  226,
  544,
  32
  ],
  "t_ceil":[
  548,
  226,
  544,
  32
  ],
  "t_bonefloor":[
  0,
  262,
  159,
  32
  ],
  "t_boneceil":[
  163,
  262,
  159,
  32
  ],
  "t_cfloor":[
  326,
  262,
  544,
  32
  ],
  "t_cceil":[
  0,
  298,
  544,
  32
  ]
  },
  "ships/angler":{
  "angler":[
  0,
  0,
  215,
  116
  ]
  },
  "ships/ark":{
  "ark":[
  0,
  0,
  200,
  111
  ]
  },
  "ships/bastion":{
  "bastion":[
  0,
  0,
  155,
  112
  ],
  "orb_bastion":[
  159,
  0,
  55,
  50
  ],
  "bit_bastion":[
  0,
  116,
  45,
  40
  ]
  },
  "ships/bloom":{
  "bloom":[
  0,
  0,
  175,
  100
  ]
  },
  "ships/bulwark":{
  "bulwark":[
  0,
  0,
  230,
  106
  ]
  },
  "ships/chronos":{
  "chronos":[
  0,
  0,
  175,
  99
  ]
  },
  "ships/claw":{
  "claw":[
  0,
  0,
  210,
  107
  ]
  },
  "ships/crane":{
  "crane":[
  0,
  0,
  180,
  110
  ]
  },
  "ships/cryos":{
  "cryos":[
  0,
  0,
  170,
  86
  ]
  },
  "ships/devourer":{
  "devourer":[
  0,
  0,
  180,
  90
  ]
  },
  "ships/diamond":{
  "diamond":[
  0,
  0,
  175,
  131
  ]
  },
  "ships/eclipse":{
  "eclipse":[
  0,
  0,
  160,
  82
  ]
  },
  "ships/helios":{
  "helios":[
  0,
  0,
  185,
  118
  ]
  },
  "ships/hive":{
  "hive":[
  0,
  0,
  210,
  101
  ]
  },
  "ships/ironbore":{
  "ironbore":[
  0,
  0,
  180,
  95
  ]
  },
  "ships/legion":{
  "legion":[
  0,
  0,
  195,
  142
  ]
  },
  "ships/leviatan":{
  "leviatan":[
  0,
  0,
  210,
  112
  ]
  },
  "ships/loco":{
  "loco":[
  0,
  0,
  210,
  117
  ]
  },
  "ships/magma":{
  "magma":[
  0,
  0,
  195,
  75
  ]
  },
  "ships/mantis":{
  "mantis":[
  0,
  0,
  175,
  90
  ]
  },
  "ships/nautilus":{
  "nautilus":[
  0,
  0,
  220,
  134
  ]
  },
  "ships/orrery":{
  "orrery":[
  0,
  0,
  220,
  136
  ]
  },
  "ships/ouroboros":{
  "ouroboros":[
  0,
  0,
  190,
  142
  ]
  },
  "ships/phantom":{
  "phantom":[
  0,
  0,
  150,
  92
  ],
  "orb_phantom":[
  154,
  0,
  55,
  51
  ],
  "bit_phantom":[
  0,
  96,
  55,
  45
  ]
  },
  "ships/precursor":{
  "precursor":[
  0,
  0,
  210,
  128
  ]
  },
  "ships/prism":{
  "prism":[
  0,
  0,
  150,
  100
  ],
  "orb_prism":[
  154,
  0,
  55,
  52
  ],
  "bit_prism":[
  0,
  104,
  45,
  40
  ]
  },
  "ships/prismatic":{
  "prismatic":[
  0,
  0,
  185,
  123
  ]
  },
  "ships/railgun":{
  "railgun":[
  0,
  0,
  200,
  90
  ]
  },
  "ships/ronin":{
  "ronin":[
  0,
  0,
  155,
  103
  ]
  },
  "ships/scrap":{
  "scrap":[
  0,
  0,
  185,
  95
  ]
  },
  "ships/seraph":{
  "seraph":[
  0,
  0,
  165,
  97
  ]
  },
  "ships/singularity":{
  "singularity":[
  0,
  0,
  165,
  121
  ]
  },
  "ships/skarrh":{
  "skarrh":[
  0,
  0,
  158,
  89
  ]
  },
  "ships/solaris":{
  "solaris":[
  0,
  0,
  145,
  106
  ],
  "orb_solaris":[
  149,
  0,
  55,
  49
  ],
  "bit_solaris":[
  0,
  110,
  60,
  34
  ]
  },
  "ships/tempest":{
  "tempest":[
  0,
  0,
  160,
  99
  ]
  },
  "ships/vanguard":{
  "dorsal0":[
  0,
  0,
  145,
  106
  ],
  "dorsal1":[
  0,
  110,
  145,
  106
  ],
  "dorsal2":[
  0,
  220,
  145,
  106
  ],
  "dorsal3":[
  0,
  330,
  145,
  106
  ],
  "ventral0":[
  0,
  440,
  145,
  106
  ],
  "ventral1":[
  0,
  550,
  145,
  106
  ],
  "ventral2":[
  0,
  660,
  145,
  106
  ],
  "ventral3":[
  0,
  770,
  145,
  106
  ],
  "broken":[
  0,
  880,
  172,
  97
  ],
  "orb_vanguard":[
  176,
  880,
  55,
  48
  ],
  "bit_vanguard":[
  0,
  981,
  50,
  45
  ]
  },
  "ships/weaver":{
  "weaver_ship":[
  0,
  0,
  170,
  102
  ],
  "orb_weaver":[
  174,
  0,
  55,
  48
  ],
  "bit_weaver":[
  0,
  106,
  50,
  42
  ]
  },
  "sheets/giants":{
  "big_devourer":[
  0,
  0,
  825,
  414
  ],
  "big_engine":[
  0,
  418,
  630,
  389
  ],
  "big_quartz":[
  0,
  811,
  565,
  376
  ],
  "big_scrap":[
  0,
  1191,
  590,
  302
  ],
  "big_heart":[
  594,
  1191,
  250,
  118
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
  }
  };

  // Where the pictures are. In development they are read from src/art. The finished game brings them in art/*.js,
  // because a page opened with a double click cannot read the pixels of a loose picture.
  const loose$1 = globalThis.ART, load = async name => { const i = new Image(); i.src = loose$1 ? loose$1[name] : `/src/art/${name}.webp`; await i.decode(); return i; };
  const frame = file => (loose$1 ? 'art/interface/' : '/src/art/interface/') + file;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  // Every drawing as three canvases: `a` colour, `n` direction of the surface, `e` glow.
  async function loadPieces() {
    const raw = {}, files = Object.keys(where), sheets = await Promise.all(files.map(load));
    files.forEach((file, i) => {
      const sheet = sheets[i], H = sheet.height / 3;
      for (const [id, [x, y, w, h]] of Object.entries(where[file])) {
        const cut = (panel, mask) => { const c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: panel !== 1 }); k.drawImage(sheet, x, y + panel * H, w, h, 0, 0, w, h); if (mask) { k.globalCompositeOperation = 'destination-in'; k.drawImage(sheet, x, y, w, h, 0, 0, w, h); } return c; };
        raw[id] = { a: cut(0), n: cut(1, true), e: solid(cut(2), cut(0)) };
      }
    }); return raw;
  }
  const loadDeep = () => Promise.all([0, 2, 3, 1].map(i => load('backdrops/backdrop' + i)));
  // The glow picture is opaque where the drawing is solid, so a drawing hides the light behind it.
  function solid(e, a) { const k = e.getContext('2d'), d = k.getImageData(0, 0, e.width, e.height), m = a.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 0; i < m.length; i += 4) d.data[i + 3] = Math.max(m[i + 3], Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 1.4)); k.putImageData(d, 0, 0); return e; }

  // Movement for the scenery: fire that burns, energy that runs, crystals with a light inside, and flesh that breathes.
  // The frames are painted once at the start from the still drawing, and they repeat without a jump.
  const TURN = Math.PI * 2, clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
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
  const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height), write = d => { const c = canvas(d.width, d.height); c.getContext('2d').putImageData(d, 0, 0); return c; };
  const copy = d => new ImageData(new Uint8ClampedArray(d.data), d.width, d.height);
  // How much of each point is light: vivid blue, violet or cyan paint, or what already shines.
  function vivid(a, e) { const n = a.data.length / 4, out = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * 4, r = a.data[p], g = a.data[p + 1], b = a.data[p + 2], top = Math.max(r, g, b), sat = top - Math.min(r, g, b); out[i] = a.data[p + 3] > 90 ? clamp((sat - 48) / 50) * clamp((top - 110) / 70) * (b >= r - 8 && b > g - 30 ? 1 : 0) : 0; out[i] = Math.max(out[i], clamp((Math.max(e.data[p], e.data[p + 1], e.data[p + 2]) - 70) / 90) * (e.data[p + 2] > e.data[p] - 20 ? 1 : 0)); } return out; }
  const add = (d, p, r, g, b) => { d[p] += r; d[p + 1] += g; d[p + 2] += b; d[p + 3] = Math.max(d[p + 3], Math.min(255, Math.max(r, g, b))); };
  const PAINT = {
    // Each row of the flame slides sideways, more the higher it is, and the wave climbs.
    fire(a, e, u, { boxes, sway, energy, step = 40 }, glow) {
      const w = a.width, h = a.height, A = copy(a), E = copy(e), t = u * TURN;
      for (const [l, r, floor] of boxes) { const x0 = Math.floor(l * w), x1 = Math.ceil(r * w), y1 = Math.floor(floor * h); for (let y = 0; y < y1; y++) { const up = 1 - y / y1, k = Math.min(1, up * 2.2); for (let x = x0; x < x1; x++) { const side = Math.min(1, (x - x0) / 5, (x1 - 1 - x) / 5), dx = (Math.sin(y * .19 + t * 2 + l * 9) * .6 + Math.sin(y * .083 + t + x * .05) * .7) * sway * k * side, dy = Math.sin(x * .16 + y * .06 + t * 2) * sway * .8 * k * side, sx = Math.max(x0, Math.min(x1 - 1, Math.round(x + dx))), sy = Math.max(0, Math.min(y1, Math.round(y + dy))), p = (y * w + x) * 4, q = (sy * w + sx) * 4, z = 1 + .22 * Math.sin(y * .22 + t * 3 + l * 7); for (let i = 0; i < 4; i++) { A.data[p + i] = a.data[q + i]; E.data[p + i] = i < 3 ? e.data[q + i] * z : e.data[q + i]; } } } }
      if (energy) run(E, glow, u, step); return { a: write(A), e: write(E) };
    },
    energy(a, e, u, { step }, glow) { const E = copy(e); run(E, glow, u, step); return { e: write(E) }; },
    // A light that breathes inside, a reflection that crosses, and a star that sparkles on a corner.
    crystal(a, e, u, o, glow) {
      const w = a.width, h = a.height, E = copy(e), d = E.data, t = u * TURN, span = (w + h * .55) * 1.9, at = u * span - 20, breath = .5 + .5 * Math.sin(t);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const m = glow[i]; if (m < .06) continue; const p = i * 4, deep = .5 + .5 * Math.sin(x * .09 + y * .13 + t * 2), s = Math.abs(x + y * .55 - at), shine = s < 9 ? (1 - s / 9) ** 2 : 0, k = m * (.12 + .3 * breath * deep), a0 = a.data[p + 3] > 60 ? a.data : e.data; add(d, p, a0[p] * k + shine * m * 190, a0[p + 1] * k + shine * m * 210, a0[p + 2] * k + shine * m * 235); }
      const c = write(E), k = c.getContext('2d'); k.globalCompositeOperation = 'lighter'; o.stars.forEach(([x, y], n) => { const v = Math.sin((u + n / o.stars.length) % 1 * TURN * .5) ** 22; if (v < .04) return; const r = (5 + n % 2 * 3) * v + 1; for (const [dx, dy, z] of [[1, 0, 1], [0, 1, 1.3]]) { const g = k.createLinearGradient(x - dx * r * z, y - dy * r * z, x + dx * r * z, y + dy * r * z); g.addColorStop(0, '#9fdcff00'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#9fdcff00'); k.strokeStyle = g; k.lineWidth = 1.4; k.beginPath(); k.moveTo(x - dx * r * z, y - dy * r * z); k.lineTo(x + dx * r * z, y + dy * r * z); k.stroke(); } }); return { e: c };
    },
    breath(a, e, u, { drops }) {
      const w = a.width, h = a.height, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, z = .75 + .6 * (.5 + .5 * Math.sin(u * TURN + x / w * 5 + y / h * 2)); d[p] *= z; d[p + 1] *= z; d[p + 2] *= z; }
      const c = write(E); if (drops) { const k = c.getContext('2d'); drops.forEach(([x, y], n) => { const v = (u + n * .37) % 1; if (v > .75) return; const q = y * h + v * v * (1 - y) * h * 1.5; k.globalAlpha = Math.min(1, (.75 - v) * 5); k.fillStyle = '#d8ff4a'; k.beginPath(); k.ellipse(x * w, q, 1.5, 3, 0, 0, 7); k.fill(); }); } return { e: c };
    },
    beat(a, e, u) { const w = a.width, h = a.height, hit = v => Math.exp(-(((u - v + 1) % 1) * 9)), k = hit(0) + hit(.22) * .7, z = 1 + k * .045, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, far = Math.abs(x / w - .5) * 1.1, v = 1 + k * .5 + 1.4 * Math.exp(-((((u - far) % 1 + 1) % 1) * 8)); d[p] *= v; d[p + 1] *= v; d[p + 2] *= v; } const grow = c => { const o = canvas(w, h), x = o.getContext('2d'); x.translate(w / 2, h * .6); x.scale(z, z); x.drawImage(c, -w / 2, -h * .6); return o; }; return { a: grow(write(a)), e: grow(write(E)) }; },
  };
  // Bands of light that climb through what is vivid, with a faster flicker over them.
  function run(E, glow, u, step) { const w = E.width, d = E.data; for (let i = 0; i < glow.length; i++) { const m = glow[i]; if (m < .06) continue; const x = i % w, y = (i - x) / w, band = Math.max(0, Math.sin((y / step + u + Math.sin(x * .11) * .06) * TURN)) ** 4, spark = Math.max(0, Math.sin((y * .11 - x * .07 + u * 3) * TURN * .5 + x)) ** 12, k = m * (band * .95 + spark * .35); add(d, i * 4, 110 * k, 150 * k, 235 * k); } }
  const FRAMES = { fire: [16, 13], energy: [14, 12], crystal: [30, 9], breath: [16, 7], beat: [16, 13] };
  // The frames of one piece and how many go by each second.
  function animate(r, id) {
    const o = LIFE[id]; if (!o) return { frames: [r], fps: 0 }; const [n, fps] = FRAMES[o.kind], a = read(r.a), e = read(r.e), glow = ['fire', 'energy', 'crystal'].includes(o.kind) ? vivid(a, e) : null, stars = [];
    if (o.kind === 'crystal') { const best = []; for (let i = 0; i < glow.length; i++) { const p = i * 4; if (glow[i] > .5) best.push([Math.max(a.data[p + 1] * a.data[p + 3] / 255, e.data[p + 1]) + (i * 7919 % 97) * .5, i % a.width, Math.floor(i / a.width)]); } best.sort((p, q) => q[0] - p[0]); for (const [, x, y] of best) { if (stars.every(s => Math.hypot(s[0] - x, s[1] - y) > a.width * .22)) stars.push([x, y]); if (stars.length > 3) break; } }
    return { frames: Array.from({ length: n }, (_, i) => ({ ...r, ...PAINT[o.kind](a, e, i / n, { ...o, stars }, glow) })), fps };
  }
  // A ship made of loose parts: they move away from the core and come back in a wave, and the light between them swells.
  function loose(r, n = 12) {
    const w = r.a.width, h = r.a.height, pad = Math.ceil(h * .05), W = w + pad * 2, H = h + pad * 2, cx = w * .5, cy = h * .5, near = canvas(W, H), q = near.getContext('2d'); q.filter = `blur(${Math.max(2, w * .025)}px)`; q.drawImage(r.a, pad, pad); q.filter = 'none'; q.globalCompositeOperation = 'source-in'; const tint = q.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W * .5); tint.addColorStop(0, '#d9c8ff'); tint.addColorStop(.3, '#a25cff'); tint.addColorStop(1, '#4a1fb8'); q.fillStyle = tint; q.fillRect(0, 0, W, H);
    return Array.from({ length: n }, (_, f) => {
      const t = f / n * TURN, apart = (c, light) => { const s = c.getContext('2d').getImageData(0, 0, w, h), o = new ImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x - pad - cx, dy = y - pad - cy, d = Math.hypot(dx / w, dy / h) * 2, k = 1 + (.045 + .045 * Math.sin(t - d * 2.2)) * Math.min(1, d * 2), sx = Math.round(cx + dx / k), sy = Math.round(cy + dy / k); if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue; const p = (y * W + x) * 4, i = (sy * w + sx) * 4; for (let j = 0; j < 4; j++) o.data[p + j] = s.data[i + j]; if (light) { const z = 1 + .5 * Math.sin(t * 2 + d * 5); for (let j = 0; j < 3; j++) o.data[p + j] *= z; } } return write(o); };
      const a = apart(r.a), n2 = apart(r.n), e = canvas(W, H), k = e.getContext('2d'); k.globalAlpha = .3 + .22 * Math.sin(t); k.drawImage(near, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'destination-out'; k.drawImage(a, 0, 0); k.globalCompositeOperation = 'source-over'; k.drawImage(apart(r.e, true), 0, 0); return { ...r, a, n: n2, e };
    });
  }

  // Icons drawn here, 96 × 96: some modules, the evolutions of two modules and what only the workshop sells.
  function moduleIcons(drawn) {
    const INK = '#0a0f16', grade = (k, x0, y0, x1, y1, ...c) => { const g = k.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => g.addColorStop(i / (c.length - 1), v)); return g; }, path = (k, pts, close = true) => { k.beginPath(); pts.forEach(([x, y]) => k.lineTo(x, y)); if (close) k.closePath(); }, solid = (k, pts, fill, w = 7) => { path(k, pts); k.strokeStyle = INK; k.lineWidth = w; k.stroke(); k.fillStyle = fill; k.fill(); }, arc = (k, x, y, r, a, b, c, w) => { k.beginPath(); k.arc(x, y, r, a, b); k.strokeStyle = c; k.lineWidth = w; k.stroke(); }, dot = (k, x, y, r, c) => { k.beginPath(); k.arc(x, y, r, 0, 6.2832); k.fillStyle = c; k.fill(); };
    const SHIELD = [[48, 8], [82, 20], [80, 52], [48, 90], [16, 52], [14, 20]], star = (x, y, r, q, n = 4, t = 0) => Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2 + t, z = i % 2 ? q : r; return [x + Math.cos(a) * z, y + Math.sin(a) * z]; });
    const cross = (k, x, y, r, c) => { path(k, [[x - r / 3, y - r], [x + r / 3, y - r], [x + r / 3, y - r / 3], [x + r, y - r / 3], [x + r, y + r / 3], [x + r / 3, y + r / 3], [x + r / 3, y + r], [x - r / 3, y + r], [x - r / 3, y + r / 3], [x - r, y + r / 3], [x - r, y - r / 3], [x - r / 3, y - r / 3]]); k.strokeStyle = INK; k.lineWidth = 7; k.stroke(); k.fillStyle = c; k.fill(); }, glow = (k, c, b = 14) => { k.shadowColor = c; k.shadowBlur = b; }, heart = (k, x, y, z) => { k.beginPath(); k.moveTo(x, y + 30 * z); k.bezierCurveTo(x - 44 * z, y - 2 * z, x - 26 * z, y - 36 * z, x, y - 14 * z); k.bezierCurveTo(x + 26 * z, y - 36 * z, x + 44 * z, y - 2 * z, x, y + 30 * z); };
    return {
      armour: drawn(k => { for (const [y, z] of [[62, 1], [44, .94], [26, .86]]) { const w = 38 * z; solid(k, [[48 - w, y - 12], [48, y + 4], [48 + w, y - 12], [48 + w * .92, y + 8], [48, y + 27], [48 - w * .92, y + 8]], grade(k, 0, y - 14, 0, y + 26, '#dbe6ee', '#8297a8', '#3a4d5e')); k.strokeStyle = '#ffb347'; k.lineWidth = 2.5; path(k, [[48 - w * .8, y - 4], [48, y + 11], [48 + w * .8, y - 4]], false); k.stroke(); } }),
      crit: drawn(k => { arc(k, 48, 48, 30, 0, 6.2832, INK, 13); arc(k, 48, 48, 30, 0, 6.2832, '#ff5a4a', 6); for (let i = 0; i < 4; i++) { const a = i * 1.5708; k.strokeStyle = INK; k.lineWidth = 12; path(k, [[48 + Math.cos(a) * 20, 48 + Math.sin(a) * 20], [48 + Math.cos(a) * 43, 48 + Math.sin(a) * 43]], false); k.stroke(); k.strokeStyle = '#ffd0c4'; k.lineWidth = 5; k.stroke(); } glow(k, '#ff7a3c'); solid(k, star(48, 48, 15, 5), '#fff6da', 4); }),
      luck: drawn(k => { k.strokeStyle = INK; k.lineWidth = 11; k.beginPath(); k.moveTo(48, 50); k.quadraticCurveTo(52, 76, 66, 88); k.stroke(); k.strokeStyle = '#2f9a56'; k.lineWidth = 5; k.stroke(); for (let i = 0; i < 4; i++) { k.save(); k.translate(48, 44); k.rotate(i * 1.5708 + .785); k.beginPath(); k.moveTo(0, 0); k.bezierCurveTo(-28, -12, -18, -40, 0, -29); k.bezierCurveTo(18, -40, 28, -12, 0, 0); k.strokeStyle = INK; k.lineWidth = 7; k.stroke(); k.fillStyle = grade(k, 0, -36, 0, 0, '#a8ffbe', '#3fd07a', '#17713f'); k.fill(); k.strokeStyle = '#d8ffe2'; k.lineWidth = 2; k.beginPath(); k.moveTo(0, -4); k.lineTo(0, -21); k.stroke(); k.restore(); } }),
      hope: drawn(k => { glow(k, '#ffd45a', 16); solid(k, star(48, 48, 42, 13), grade(k, 0, 6, 0, 90, '#fffbe0', '#ffcf4a', '#d07a10')); k.shadowBlur = 0; k.fillStyle = '#ffffff'; path(k, star(48, 48, 22, 7, 4, .785)); k.fill(); }),
      megamagnet: drawn(k => { for (const [r, c] of [[44, '#2f8f7c'], [36, '#7dffd8']]) arc(k, 48, 40, r, 3.5, 5.93, c, 3.5); k.lineCap = 'butt'; for (const [w, c] of [[29, INK], [21, grade(k, 14, 0, 82, 0, '#7dffb0', '#22b07a', '#146a58')]]) { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.moveTo(27, 88); k.lineTo(27, 54); k.arc(48, 54, 21, 3.1416, 0); k.lineTo(69, 88); k.stroke(); } k.strokeStyle = '#eafff6'; k.lineWidth = 21; for (const x of [27, 69]) { k.beginPath(); k.moveTo(x, 86); k.lineTo(x, 73); k.stroke(); } glow(k, '#7dffd8'); solid(k, star(48, 80, 12, 4), '#ffffff', 3); }),
      reflector: drawn(k => { solid(k, SHIELD, grade(k, 14, 8, 82, 90, '#ffe9a8', '#d8902a', '#6a3a10')); solid(k, SHIELD.map(([x, y]) => [48 + (x - 48) * .66, 46 + (y - 46) * .66]), grade(k, 0, 20, 0, 74, '#5a3a18', '#24160a'), 2); glow(k, '#ffd45a'); k.strokeStyle = '#fff6c8'; k.lineWidth = 6; path(k, [[78, 30], [44, 44], [58, 54], [30, 70]], false); k.stroke(); solid(k, [[84, 27], [66, 27], [73, 40]], '#fff6c8', 3); }),
      darkmatter: drawn(k => { const g = k.createRadialGradient(48, 48, 8, 48, 48, 46); g.addColorStop(0, '#ff7af0'); g.addColorStop(.4, '#8a3ce0'); g.addColorStop(1, '#2a0a5a00'); k.fillStyle = g; k.fillRect(0, 0, 96, 96); for (let i = 0; i < 3; i++) { k.strokeStyle = ['#e6b8ff', '#b46aff', '#ff8af0'][i]; k.lineWidth = 4; k.beginPath(); k.ellipse(48, 48, 40, 13, i * 1.047 + .4, 0, 6.2832); k.stroke(); } dot(k, 48, 48, 19, INK); glow(k, '#c65cff'); arc(k, 48, 48, 18, 0, 6.2832, '#f0d0ff', 3); }),
      lifesupport: drawn(k => { heart(k, 48, 50, 1.18); k.strokeStyle = INK; k.lineWidth = 8; k.stroke(); k.fillStyle = grade(k, 0, 10, 0, 86, '#a8fff0', '#2ec4a8', '#0f5a58'); k.fill(); glow(k, '#c8fff4', 8); k.strokeStyle = '#ffffff'; k.lineWidth = 5; path(k, [[14, 48], [34, 48], [41, 32], [50, 66], [58, 48], [82, 48]], false); k.stroke(); }),
      dynamic: drawn(k => { k.lineCap = 'round'; for (const [y, l] of [[26, 26], [44, 34], [62, 26]]) { k.strokeStyle = grade(k, 4, 0, 40, 0, '#1f6fd800', '#7fe0ff'); k.lineWidth = 6; k.beginPath(); k.moveTo(38 - l, y); k.lineTo(34, y); k.stroke(); } const q = SHIELD.map(([x, y]) => [56 + (x - 48) * .94, y]); solid(k, q, grade(k, 24, 8, 88, 88, '#d8f8ff', '#3aa0f0', '#163a86')); k.strokeStyle = '#ffffff'; k.lineWidth = 6; for (const x of [44, 58]) { path(k, [[x, 30], [x + 13, 46], [x, 62]], false); k.stroke(); } }),
      cluster: drawn(k => { const rocket = (x, y, a, z) => { k.save(); k.translate(x, y); k.rotate(a); k.scale(z, z); glow(k, '#ff9a2e', 10); path(k, [[-22, -7], [-44, 0], [-22, 7]]); k.fillStyle = '#ffcf4a'; k.fill(); k.shadowBlur = 0; solid(k, [[-20, -9], [-28, -19], [-10, -9], [12, -9], [28, 0], [12, 9], [-10, 9], [-28, 19], [-20, 9]], grade(k, 0, -12, 0, 12, '#ffe0cc', '#e8542a', '#7a1a14'), 8); k.restore(); }; rocket(36, 58, -0.62, 1.02); for (const [x, y, a] of [[62, 18, -1.25], [79, 34, -0.62], [82, 58, .1]]) rocket(x, y, a, .42); glow(k, '#ffcf4a', 12); solid(k, star(60, 42, 13, 5, 6), '#fff6da', 3); }),
      megareload: drawn(k => { for (let i = 0; i < 2; i++) { const a = i * 3.1416 + .5; arc(k, 48, 48, 32, a, a + 2.35, INK, 17); arc(k, 48, 48, 32, a, a + 2.35, i ? '#ffb347' : '#ff7a3c', 9); const b = a + 2.5, x = 48 + Math.cos(b) * 32, y = 48 + Math.sin(b) * 32; k.save(); k.translate(x, y); k.rotate(b + 1.5708); solid(k, [[14, 0], [-7, -14], [-7, 14]], i ? '#ffd98a' : '#ffa06a', 5); k.restore(); } glow(k, '#ffcf4a'); solid(k, star(48, 48, 17, 7, 8), '#fff6da', 3); }),
      trail: drawn(k => { for (const [x, y, z, c] of [[80, 16, 7, '#dff6ff'], [66, 26, 6, '#a8e4ff'], [55, 38, 5, '#6fbfe6']]) { dot(k, x, y, z + 3, INK); dot(k, x, y, z, c); } k.beginPath(); k.moveTo(6, 66); k.quadraticCurveTo(34, 36, 62, 66); k.quadraticCurveTo(34, 94, 6, 66); k.strokeStyle = INK; k.lineWidth = 9; k.stroke(); k.fillStyle = grade(k, 0, 48, 0, 84, '#d8ff8a', '#5fc02c', '#1f5a10'); k.fill(); solid(k, [[34, 52], [40, 66], [34, 80], [28, 66]], '#0a1408', 2); k.strokeStyle = '#ffffff'; k.lineWidth = 5; path(k, [[14, 88], [58, 46]], false); k.stroke(); }),
      regen: drawn(k => { glow(k, '#7dffb0', 12); cross(k, 48, 48, 36, grade(k, 0, 12, 0, 84, '#c8ffda', '#3fd07a', '#17713f')); }),
      critical: drawn(k => { solid(k, star(48, 48, 43, 20, 8, .2), grade(k, 0, 6, 0, 90, '#ffd98a', '#ff6a3c', '#a8202a')); glow(k, '#fff6da', 8); solid(k, star(48, 48, 22, 7), '#ffffff', 3); }),
      reroll: drawn(k => { k.save(); k.translate(48, 48); k.rotate(.22); solid(k, [[-30, -30], [30, -30], [30, 30], [-30, 30]], grade(k, -30, -30, 30, 30, '#f4fbff', '#9ec4dc', '#4a6e8a'), 9); for (const [x, y] of [[-15, -15], [15, 15], [0, 0], [-15, 15], [15, -15]]) dot(k, x, y, 5.5, '#12283a'); k.restore(); }),
      greed: drawn(k => { glow(k, '#7dfff0', 14); solid(k, [[48, 6], [80, 32], [68, 78], [48, 92], [28, 78], [16, 32]], grade(k, 16, 6, 80, 92, '#d8fffa', '#2ec4a8', '#0f5a58')); k.shadowBlur = 0; k.strokeStyle = '#eafffb'; k.lineWidth = 3; path(k, [[16, 32], [48, 40], [80, 32]], false); k.stroke(); path(k, [[48, 40], [48, 92]], false); k.stroke(); path(k, [[48, 6], [48, 40]], false); k.stroke(); }),
      revive: drawn(k => { glow(k, '#ff7a8a', 12); heart(k, 48, 50, 1.2); k.strokeStyle = INK; k.lineWidth = 8; k.stroke(); k.fillStyle = grade(k, 0, 10, 0, 86, '#ffc4c8', '#e8384a', '#7a1224'); k.fill(); k.shadowBlur = 0; cross(k, 48, 46, 15, '#ffffff'); }),
    };
  }

  // The ships of the players. To add one: its picture in art/ships, its box in scripts/cut.py, a line here and its data in src/data/ships.js.
  // `w`: width in the world. `back`: how far behind the centre the engines are. `wave`: a body that moves, from the tail (or from the front, with a fifth number). `loose`: made of parts that float. `smoke`: where it comes out.
  // `fire`: height, size and, if it is another, distance of each engine.
  const FLEET = {
    skarrh: { w: 58, back: 27, fire: [[-10.5, 1], [0, .75], [10.5, 1]] }, bastion: { w: 62, tone: 'orange', back: 28, fire: [[-5.7, 1.2], [7.3, 1.2]] }, phantom: { w: 60, tone: 'green', back: 25, fire: [[-2, .9], [1.6, .9]] },
    solaris: { w: 58, tone: 'orange', back: 25, fire: [[-5.4, 1.1], [2.5, 1.1]] }, prism: { w: 60, tone: 'cyan', back: 21, fire: [[-3.7, .9], [4.4, .9]] }, weaver: { w: 68, art: 'weaver_ship', back: 30, fire: [], wave: [7, 6, .45, .7] },
    tempest: { w: 64, tone: 'cyan', back: 30, fire: [[-4.5, 1.1], [2.5, 1.1]] }, ironbore: { w: 72, tone: 'orange', back: 34, fire: [[-4.7, 1.3], [4.7, 1.3], [-9, .8], [9.4, .8]] }, seraph: { w: 66, tone: 'cyan', back: 29, fire: [[0, 1.3]] }, cryos: { w: 68, tone: 'cyan', back: 29, fire: [[-4.6, 1], [4.6, 1]] }, eclipse: { w: 64, tone: 'violet', back: 28, fire: [[-4, 1], [.4, 1.1]] },
    bulwark: { w: 92, tone: 'orange', back: 44, fire: [[.2, 1.4], [9.4, 1.4], [-4.9, .9], [14.3, .9]] }, ouroboros: { w: 76, tone: 'violet', back: 36, fire: [[-6.7, .8], [0, 1.2], [6.6, .8]] }, ronin: { w: 62, tone: 'cyan', back: 28, fire: [[0, 1.2]] }, bloom: { w: 70, tone: 'gold', back: 34, fire: [[-7, .9], [0, 1.3], [7, .9]] }, devourer: { w: 72, tone: 'green', back: 28, fire: [[0, 1.1]], wave: [7, 4, .5, .5] },
    helios: { w: 74, tone: 'orange', back: 29, fire: [[0, 1.5]] }, leviatan: { w: 84, tone: 'cyan', back: 38, fire: [[.2, 1.1], [-5, .9, 20], [5.4, .9, 20]], wave: [8, 5, .45, .6] }, singularity: { w: 66, tone: 'rose', back: 32, fire: [[-5, 1.1], [5, 1.1]] }, magma: { w: 78, tone: 'orange', back: 38, fire: [[0, 1.5], [-7.7, 1, 35], [7.5, 1, 35]] },
    prismatic: { w: 74, tone: 'cyan', back: 33, fire: [[-4.2, 1], [4.3, 1]] }, mantis: { w: 70, tone: 'green', back: 33, fire: [[-4.3, 1.1], [1.9, 1.1]] }, chronos: { w: 70, tone: 'cyan', back: 34, fire: [[0, 1.4]] }, scrap: { w: 74, tone: 'orange', back: 36, fire: [[.4, 1.4], [8.2, .9, 32]] }, railgun: { w: 80, tone: 'cyan', back: 39, fire: [[-3.6, .9], [0, 1.3], [4, .9]] }, hive: { w: 84, tone: 'orange', back: 38, fire: [[1.3, 1.1], [5.3, .8, 36]], wave: [6, 3, .5, .4] },
    ark: { w: 80, tone: 'green', back: 28.5, fire: [[0, 1.5]] }, orrery: { w: 88, tone: 'cyan', back: 43.5, fire: [[0, 1.1], [-5.2, .8, 41], [5.5, .8, 41]] }, nautilus: { w: 88, tone: 'violet', back: 37.5, fire: [[.5, 1.4]], wave: [8, 5, .5, .8, 1] }, obelisk: { w: 84, art: 'precursor', tone: 'cyan', back: 41, fire: [[-7.4, 1.1], [7.1, 1.1]] },
    claw: { w: 84, tone: 'orange', back: 41.8, fire: [[.2, 1.5], [-9.1, 1, 38.5], [9.1, 1, 38.5]] }, diamond: { w: 70, tone: 'rose', back: 32.5, fire: [[0, 1.3], [-4.5, .9], [4.6, .9]] }, loco: { w: 84, tone: 'orange', back: 37.5, fire: [[.2, 1.5]], smoke: [[-4.5, -18.5], [-33, -5], [-33, 5]] }, angler: { w: 86, tone: 'cyan', back: 36, fire: [[-0.3, 1.4], [-3.8, .8, 32], [4.4, .8, 32]], wave: [8, 4, .55, .6] },
    crane: { w: 72, tone: 'gold', back: 33, fire: [[-5, 1.2], [5, 1.2]] }, legion: { w: 78, tone: 'violet', back: 38.5, fire: [[-0.2, 1.3], [-6.3, 1, 37], [6.4, 1, 37]], loose: true },
  };

  // The drawings of the game. They come from the art sheets of the project (folder art), cut by scripts/cut.py
  // into src/art: colour, shape (direction of the surface, for the lights) and glow. This file makes the frames.
  const three = f => ({ a: f('a'), n: f('n'), e: f('e') });

  async function createArt() {
    const S = createSprites(), raw = await loadPieces(); setTextures(raw); S.deep = backdrops(await loadDeep()); S.raw = raw;
    // `paint(k, picture, w, h)` draws one of the three pictures again, in another way.
    const remake = (r, w, h, paint) => three(q => { const c = canvas(w, h), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; paint(k, r[q], r.a.width, r.a.height, q); return c; });
    const size = (r, width) => Object.assign({}, r, { w: width, h: width * r.a.height / r.a.width });
    const spin = (r, a, z = 1) => { const s = Math.ceil(Math.max(r.a.width, r.a.height) * 1.04); const o = remake(r, s, s, (k, i, w, h) => { k.translate(s / 2, s / 2); k.rotate(a); k.scale(z, z); k.drawImage(i, -w / 2, -h / 2); }), k = o.n.getContext('2d'), d = k.getImageData(0, 0, s, s), co = Math.cos(a), si = Math.sin(a); for (let i = 0; i < d.data.length; i += 4) { const x = d.data[i] - 128, y = d.data[i + 1] - 128; d.data[i] = 128 + x * co - y * si; d.data[i + 1] = 128 + x * si + y * co; } k.putImageData(d, 0, 0); return o; };
    const tilt = (r, a) => remake(r, r.a.width, r.a.height, (k, i, w, h) => { k.translate(w / 2, h / 2); k.rotate(a); k.drawImage(i, -w / 2, -h / 2); });
    // Tails and tentacles: each column moves up and down, more the further it is from the head (on the left).
    const wave = (r, n, amp, from = .3, turns = 1.1) => Array.from({ length: n }, (_, f) => remake(r, r.a.width, r.a.height + amp * 2, (k, i, w, h) => { for (let x = 0; x < w; x += 2) { const u = Math.max(0, (x / w - from) / (1 - from)); k.drawImage(i, x, 0, 2, h, x, amp + Math.round(Math.sin(f / n * 6.2832 - u * turns * 6.2832) * amp * u ** 1.3), 2, h); } }));
    const range = (n, f) => Array.from({ length: n }, (_, i) => f(i / n, i)), pack = (frames, width, facesLeft, big) => { let right = frames.map(f => size(f, width)); const left = facesLeft ? right : right.map(mirror); if (facesLeft) right = right.map(mirror); return { w: right[0].w, h: right[0].h, right, left, hit: big ? null : right.map(white), hitLeft: big ? null : left.map(white) }; };
    // Seven steps of banking, from diving to climbing. Turning round is a plain mirror, in one frame.
    const fit = (list, W = Math.max(...list.map(r => r.a.width)), H = Math.max(...list.map(r => r.a.height))) => list.map(r => remake(r, W, H, (k, i, w, h) => k.drawImage(i, W - w, (H - h) / 2))), lean = r => { const w = r.a.width, tall = remake(r, w, r.a.height + w * .1, (k, i, W, H) => k.drawImage(i, 0, w * .05)); return [.12, .08, .04, 0, -0.04, -0.08, -0.12].map(a => tilt(tall, a)); };
    S.ships = { vanguard: { whole: pack(fit([raw.ventral3, raw.ventral2, raw.ventral1, raw.dorsal0, raw.dorsal1, raw.dorsal2, raw.dorsal3]), 58), broken: pack(lean(raw.broken), 65), exhaust: [[-4, 1], [3.6, 1]], back: 28 } };
    for (const [id, f] of Object.entries(FLEET)) { const r = raw[f.art || id]; S.ships[id] = { whole: pack(f.loose ? loose(r) : f.wave?.[4] ? wave(r, ...f.wave.slice(0, 4)) : f.wave ? wave(mirror(r), ...f.wave).map(mirror) : lean(r), f.w), exhaust: f.fire, back: f.back, tone: f.tone, smoke: f.smoke, living: !!f.wave || !!f.loose }; }
    S.bits = {}; S.orbs = {}; for (const id of ['vanguard', 'bastion', 'phantom', 'solaris', 'weaver', 'prism']) { S.bits[id] = pack([raw['bit_' + id]], { solaris: 24, phantom: 22 }[id] || 19); S.orbs[id] = pack(id === 'vanguard' || id === 'solaris' ? range(8, u => spin(raw['orb_' + id], u * 6.2832)) : [raw['orb_' + id]], 22); }
    const dull = (r, z) => { const e = canvas(r.e.width, r.e.height), k = e.getContext('2d'); k.drawImage(r.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#000'; k.fillRect(0, 0, e.width, e.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = z; k.drawImage(r.e, 0, 0); return { ...r, e }; }; for (const id of ['spinner', 'droneA', 'crystalling', 'shards', 'jelly', 'crystalgun', 'golem', 'crystalmine', 'pillarlaser', 'pillarcrystal', 'icicles', 'spikes', 'bluecube', 'crystals', 'gemrock', 'amethyst', 'chestdiamond']) raw[id] = dull(raw[id], .55);
    // Enemies that need one picture: name in the game, drawing, width.
    for (const [id, art, w] of [['scout', 'scout', 28], ['wasp', 'wasp', 33], ['blade', 'blade', 44], ['ironclad', 'ironclad', 58], ['stalker', 'stalker', 54], ['barrier', 'barrier', 56], ['layer', 'layer', 27], ['bomber', 'bomber', 60], ['seeker', 'seeker', 13], ['disk', 'disk', 34], ['mechabug', 'mechabug', 31], ['sentry', 'sentry', 50], ['skimmer', 'skimmer', 54], ['strike', 'strike', 58], ['escort', 'escort', 24],
      ['finned', 'finned', 26], ['beetle', 'beetle', 38], ['parasite', 'parasite', 27], ['mosquito', 'mosquito', 34], ['carapace', 'carapace', 48], ['spinner2', 'spinner2', 37], ['reaper', 'reaper', 68], ['carrier', 'carrier', 45], ['plasma', 'plasma', 56], ['dart', 'jet', 36], ['fang', 'crystalgun', 54], ['hunter', 'shards', 27],
      ['flak', 'flak', 40], ['rail', 'rail', 56], ['laserturret', 'laserturret', 32], ['artillery', 'artillery', 48], ['pillarlaser', 'pillarlaser', 40], ['cannon', 'cannon', 38], ['bioturret', 'bioturret', 40], ['spores', 'spores', 40], ['barrel', 'barrel', 15], ['sac', 'sac', 18], ['turret', 'orb', 27],
      ['walker', 'walker', 112], ['dread', 'dread', 138], ['gunner', 'gunner', 134], ['brooder', 'brooder', 122], ['golem', 'golem', 118], ['frigate', 'frigate', 140], ['cruiser', 'cruiser', 142]]) S[id] = pack([raw[art]], w, true, w > 100);
    const turning = (r, n = 8) => range(n, u => spin(r, u * 6.2832));
    for (const [id, art, w] of [['virus', 'virus', 34], ['spikeball', 'spikeball', 36], ['spore', 'spore2', 24], ['emp', 'emp', 28], ['spike', 'spike', 28], ['crystalmine', 'crystalmine', 32]]) S[id] = pack(turning(raw[art]), w, true); S.rock = pack(turning(raw.rockmid, 10), 21, true); S.boulder = pack(turning(raw.rockbig, 12), 46, true);
    S.brood = pack(wave(raw.crystalling, 6, 4, .4), 31, true); S.swarmer = pack(wave(raw.swarmer, 8, 5, .4), 30, true); S.weaver = pack(wave(raw.weaver, 8, 7, .35), 66, true); S.krill = pack(wave(raw.jelly, 8, 5, .3), 42, true); S.xiphos = pack(wave(raw.fangmaw, 8, 5, .4), 52, true); S.behemoth = pack(wave(raw.behemoth, 8, 5, .4, .8), 128, true, true); S.leviathan = pack(wave(raw.leviathan, 8, 9, .3, 1), 140, true, true);
    S.option = pack(range(8, u => spin(raw.droneA, u * 1.5708)), 17); S.crate = pack([raw.node], 25); S.chest = pack([raw.strongbox], 35); S.relic = pack([raw.chestdiamond], 30); S.log = pack([raw.card], 18); S.repair = pack([raw.R], 19); S.overdrive = pack([raw.S], 19); S.module = pack([raw.M], 19); S.pulse = pack([raw.pod], 23); S.credit = pack([raw.coins], 13); S.shard = pack([dull(raw.x2, .35), raw.x1], 9); S.pearl = pack(range(8, u => spin(raw.rings, u * 1.5708)), 17); S.missile = pack([raw.missile], 17); S.turretgun = pack([raw.turretgun], 21, true);
    S.beacon = pack([raw.pylon], 42); S.relay = pack([raw.antenna], 78); S.generator = pack(animate(raw.reactor, 'reactor').frames, 56); S.cargo = pack([raw.freighter], 74); S.hauler = pack([raw.freighter], 110); S.shuttle = pack([raw.medic], 86); S.capsule = pack([raw.lifepod], 21); S.courier = pack([raw.racer], 52); S.mast = pack([raw.emitter], 60); S.probe = pack(turning(raw.drinker, 12), 46); S.bomb = pack(turning(raw.charge, 12), 31); S.wreck = pack([raw.derelict], 108);
    // What is not known yet: only the outline of a ship, with a line of light around it. Each one is made the first time it is asked for.
    const shades = {}; S.shade = id => shades[id] ||= shade((id ? S.ships[id].whole : S.wreck).right);
    function shade(list) { const f = list[Math.min(3, list.length - 1)], p = 5, w = f.a.width, h = f.a.height, W = w + p * 2, H = h + p * 2, flat = c => { const o = canvas(w, h), k = o.getContext('2d'); k.drawImage(f.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = c; k.fillRect(0, 0, w, h); return o; }, on = paint => { const o = canvas(W, H); paint(o.getContext('2d')); return o; }, dark = flat('#05080f'), rim = flat('#9fe8ff'), out = { w: f.w * W / w, h: f.h * H / h, a: on(k => k.drawImage(dark, p, p)), n: on(k => k.drawImage(f.n, p, p)), e: on(k => { for (let i = 0; i < 16; i++) k.drawImage(rim, p + Math.cos(i * .3927) * 3, p + Math.sin(i * .3927) * 3); k.drawImage(flat('#000000'), p, p); }) }; return { w: out.w, h: out.h, right: [out], left: [out] }; }
    S.core = pack(range(8, u => spin(raw.glowcell, u * 6.2832)), 17); S.keeper = pack([raw.reaper], 158, true, true); S.wing = pack([raw.dorsal0], 44);
    S.kryx = pack(wave(raw.titan1, 8, 13, .42, .7), 152, true, true); S.goliath = pack([raw.goliath], 214, true, true); S.goliath2 = pack([raw.goliath2], 214, true, true); S.kraken = pack(wave(raw.kraken, 8, 20, .32, 1), 196, true, true); S.sentinel = pack(wave(raw.sentinel, 8, 9, .72, .8), 290, true, true); S.titan = pack(wave(raw.titan, 8, 14, .45, .8), 290, true, true);
    // The giants: ships of this universe that somebody else flies, or that nobody does.
    const beat = r => range(8, u => { const z = .93 + .07 * Math.max(0, Math.cos(u * 6.2832)) ** 3 + .03 * Math.max(0, Math.cos(u * 6.2832 - 1.4)) ** 5; return remake(r, r.a.width, r.a.height, (k, i, w, h) => k.drawImage(i, w * (1 - z) / 2, h * (1 - z) / 2, w * z, h * z)); });
    S.colossus = pack([raw.big_scrap], 236, false, true); S.quartz = pack([raw.big_quartz], 226, false, true); S.engine = pack([raw.big_engine], 252, false, true); S.heart = pack(beat(raw.big_heart), 236, false, true); S.devourer = pack(wave(mirror(raw.big_devourer), 8, 15, .48, .55).map(mirror), 330, false, true); S.jewel = pack([raw.chestdiamond], 44); S.scale = pack([raw.x1], 26);
    // Scenery. The large pieces float far behind: they are darker, so that nobody takes them for a wall.
    const dim = (r, z) => three(q => { const c = canvas(r.a.width, r.a.height), k = c.getContext('2d'); if (q !== 'n') k.filter = `brightness(${q === 'e' ? Math.min(1, z * 1.35) : z})`; k.drawImage(r[q], 0, 0); return c; }); raw.heart = raw.ribheart; for (const id of ['dishrock', 'drillrock', 'gemmine', 'ruinisle']) raw[id] = dim(raw[id], .5);
    const moving = (id, w) => { const { frames, fps } = animate(raw[id], id); return { frames: frames.map(f => size(f, w)), fps }; }; S.decor = {}; for (const [id, w] of Object.entries({ coil: 48, tube: 48, boiler: 54, torch: 62, cube: 25, crateface: 20, crystals: 50, ruins: 62, amethyst: 22, rubble: 25, obelisk: 56, teeth: 62, tentacles: 44, geyser: 42, geyser2: 38, roe: 36, tumour: 34, column: 38, column2: 38, catwalk: 93, roots: 80, glands: 52, strands: 150, debris: 22, rockmid: 20, rockbig: 42, cellgold: 22, cellviolet: 21, bone1: 18, bone2: 20, bone3: 16, glowcell: 24, isle: 54, isle2: 70, gemrock: 35, heart: 124, pillarcrystal: 40, icicles: 38, spikes: 38, bluetorch: 62, bluecube: 25, islebig: 72, islemid: 50, pedestal: 29, pedestal2: 38, gemfloat: 30, glasspillar: 25, glasspillar2: 27, arch: 45, gemfloor: 45, gemceil: 46, spiral: 64, crane2: 76, vessel: 68, dishrock: 108, drillrock: 118, gemmine: 106, ruinisle: 116, clutch: 74, drip: 78, monolith: 80, gemarch: 96 })) S.decor[id] = id === 'tentacles' ? { frames: range(8, u => size(remake(raw[id], raw[id].a.width, raw[id].a.height, (k, i, W, H) => { for (let y = 0; y < H; y += 2) k.drawImage(i, 0, y, W, 2, Math.round(Math.sin(u * 6.2832 + y * .05) * (1 - y / H) * 5), y, W, 2); }), w)) } : moving(id, w);
    // The freighter is built with the same metal as the stations: # hull, o window, P cargo panel, - inner wall.
    const HULL = ['.......####.............', '....###oooo###PPPPPPPP##', '#######-oo-###--------##', '..#####oooooo#PPPPPPPP##', '.....#######........###.'], cell = (x, y) => HULL[y]?.[x] || '.', freighter = paint({ code: (x, y) => ({ '#': 1, P: 3 })[cell(x, y)] || 0, back: (x, y) => ({ o: 2, '-': 1 })[cell(x, y)] || 0, mat: () => 0 }, 0, 0, 24, 5); S.prosperity = { w: freighter.w, h: freighter.h, right: [freighter], left: [freighter], hit: [freighter], hitLeft: [freighter] };
    S.poster = Object.fromEntries([['vanguard', 'dorsal0'], ...Object.entries(FLEET).map(([id, f]) => [id, f.art || id])].map(([id, art]) => { const r = raw[art], c = canvas(r.a.width, r.a.height), k = c.getContext('2d'); k.drawImage(r.a, 0, 0); k.globalCompositeOperation = 'lighter'; k.globalAlpha = .7; k.drawImage(r.e, 0, 0); return [id, c.toDataURL()]; }));
    // Icons of the menus.
    const icon = (r, a = 0) => { const c = canvas(96, 96), k = c.getContext('2d'), w = r.a.width, h = r.a.height, z = 90 / (Math.max(w, h) * (a ? .92 : 1)); k.imageSmoothingQuality = 'high'; k.translate(48, 48); k.rotate(a); k.scale(z, z); k.drawImage(r.a, -w / 2, -h / 2); k.globalCompositeOperation = 'lighter'; k.globalAlpha = .35; k.drawImage(r.e, -w / 2, -h / 2); return c; };
    const drawn = f => { const c = canvas(96, 96), k = c.getContext('2d'); k.lineCap = k.lineJoin = 'round'; f(k); return c; }, bolt = (k, x, y, l, hot, mid) => { const g = k.createLinearGradient(x - l, y, x, y); g.addColorStop(0, mid + '00'); g.addColorStop(.7, mid); g.addColorStop(1, hot); k.fillStyle = g; k.shadowColor = mid; k.shadowBlur = 14; k.beginPath(); k.moveTo(x - l, y); k.lineTo(x, y - 8); k.arc(x, y, 8, -1.57, 1.57); k.fill(); };
    Object.assign(S.icons, { laser: icon(raw.L), missile: icon(raw.missile, -0.6), turret: icon(raw.turretgun), option: icon(raw.droneA), field: icon(raw.rings), pearl: icon(raw.orb), shield: icon(raw.shield), damage: icon(raw.node), haste: icon(raw.x4), speed: icon(raw.S), learn: icon(raw.card), hull: drawn(k => { for (const [x, y, z] of [[30, 34, 1], [66, 34, 1], [48, 64, 1]]) { const hex = q => { k.beginPath(); for (let i = 0; i < 6; i++) k.lineTo(x + Math.cos(i * 1.047 + .52) * q, y + Math.sin(i * 1.047 + .52) * q); k.closePath(); }; const g = k.createLinearGradient(x - 14, y - 20, x + 12, y + 20); g.addColorStop(0, '#c3d3de'); g.addColorStop(.5, '#6d8496'); g.addColorStop(1, '#2d3f4f'); hex(21 * z); k.fillStyle = '#0a0f16'; k.fill(); hex(18); k.fillStyle = g; k.fill(); hex(10); k.strokeStyle = '#52d6ff'; k.lineWidth = 2.5; k.stroke(); } }), area: icon(raw.x1), cannon: drawn(k => { bolt(k, 82, 26, 66, '#ffffff', '#4fd8ff'); bolt(k, 88, 48, 78, '#ffffff', '#4fd8ff'); bolt(k, 82, 70, 66, '#ffffff', '#4fd8ff'); }), magnet: drawn(k => { k.lineWidth = 19; k.lineCap = 'butt'; k.shadowColor = '#4fd8ff'; k.shadowBlur = 12; k.strokeStyle = '#0a0f16'; k.beginPath(); k.moveTo(24, 88); k.lineTo(24, 44); k.arc(48, 44, 24, 3.1416, 0); k.lineTo(72, 88); k.lineWidth = 25; k.stroke(); k.shadowBlur = 0; const g = k.createLinearGradient(12, 0, 84, 0); g.addColorStop(0, '#ff7a72'); g.addColorStop(.5, '#d8303c'); g.addColorStop(1, '#8a1a2c'); k.strokeStyle = g; k.lineWidth = 19; k.stroke(); k.strokeStyle = '#dbe8f0'; for (const x of [24, 72]) { k.beginPath(); k.moveTo(x, 86); k.lineTo(x, 70); k.stroke(); } k.strokeStyle = '#8be6ff'; k.lineWidth = 3; for (const x of [40, 48, 56]) { k.beginPath(); k.moveTo(x, 92); k.lineTo(x, 74); k.stroke(); } }), arc: drawn(k => { k.shadowColor = '#7a5cff'; k.shadowBlur = 16; for (const [w, c] of [[12, '#6a48e8'], [6, '#6fdcff'], [2.5, '#ffffff']]) { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.moveTo(60, 8); k.lineTo(32, 44); k.lineTo(56, 50); k.lineTo(34, 88); k.stroke(); } }) });
    Object.assign(S.icons, moduleIcons(drawn)); return S;
  }

  exports.PLACES = PLACES;
  exports.ZOOMS = ZOOMS;
  exports.createArt = createArt;
  exports.createView = createView;
  exports.frame = frame;
  exports.nameOf = nameOf;
  exports.rimOf = rimOf;

}));
