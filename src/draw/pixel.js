// Pixel-art rasteriser at twice the resolution of the world. Every object is a stack of flat colour planes with
// hard edges and an outline for each part. From the shape of each part it also works out the volume, so the
// lights of the scene can shade it. Each drawing gives three pictures: `a` colour, `n` direction of the
// surface, and `e` what shines by itself.
import { at, soft, rough } from './noise.js';
export const Z = 2, INK = '#0b0911';
export const RAMPS = {
  r: ['#430d25', '#8f1a3a', '#d42f4b', '#ff7a6b'], s: ['#1a2733', '#3b5262', '#6f8b9b', '#c0d6d8'], d: ['#14121f', '#29263a', '#474360', '#777195'], g: ['#1d3330', '#3d5f55', '#6b9474', '#b0cf9c'],
  b: ['#2c1f28', '#54404a', '#836b6b', '#b9a294'], o: ['#4a1420', '#a5351a', '#ec651f', '#ffb454'], p: ['#25124a', '#51299a', '#8752dd', '#c79bff'], a: ['#4d2c0c', '#98651a', '#dea42f', '#ffe588'],
  n: ['#4f3540', '#96706c', '#d4b08e', '#fae9ca'], t: ['#092c3a', '#125e68', '#25a095', '#86edc9'], u: ['#141c4a', '#263c8a', '#406bd6', '#86b0ff'], v: ['#3f1140', '#86226f', '#d042a0', '#ff98d2'],
};
const FLAT = { w: '#ffffff', y: '#fff3a6', c: '#5fdcff', k: INK, m: '#ff6fa8', e: '#ff4433', l: '#86ff7d', f: '#ffb13d' }, GLOW = new Set('ycmelf');
const ALIVE = new Set('pto'), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), PAL = {}; for (const [k, v] of Object.entries(FLAT)) PAL[k] = rgb(v); for (const [k, v] of Object.entries(RAMPS)) v.forEach((c, i) => { PAL[k + i] = rgb(c); });

export function sheet(W, H) { return { W, H, a: new Uint8ClampedArray(W * H * 4), n: new Uint8ClampedArray(W * H * 4), e: new Uint8ClampedArray(W * H * 4) }; }
const canvasOf = (data, W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(new ImageData(data, W, H), 0, 0); return c; };
// For the pieces of the map: a picture with nothing in it is not made.
export const drawn = (s, any = d => { for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }) => ({ a: any(s.a) ? canvasOf(s.a, s.W, s.H) : null, n: any(s.n) ? canvasOf(s.n, s.W, s.H) : null, e: any(s.e) ? canvasOf(s.e, s.W, s.H) : null, w: s.W / Z, h: s.H / Z });
export const toCanvases = s => ({ a: canvasOf(s.a, s.W, s.H), n: canvasOf(s.n, s.W, s.H), e: canvasOf(s.e, s.W, s.H), w: s.W / Z, h: s.H / Z });

// See the README for the drawing language. `parts` is a list of parts; a part is a list of strings:
//   'r2 x,y x,y x,y' polygon, 'r2- …' line, 'r2* …' pixels, 'r2# x,y,w,h' rectangle, 'r2o x,y,rx,ry' ellipse
// Options in the first element: { flip: h } mirrors top to bottom, { sy, cy } squeezes, { dx, dy } moves, { bare } without outline.
export function draw(w, h, parts, { sx = 1, rocky = false } = {}) {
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
      let c = PAL[key], k = 1; const ramp = RAMPS[key[0]], shine = GLOW.has(key[0]) && key.length === 1; let nx = high(j - 1) - high(j + 1), ny = high(j - bw) - high(j + bw);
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
export function lit(s) { const W = s.a.width, H = s.a.height, a = s.a.getContext('2d').getImageData(0, 0, W, H), n = s.n.getContext('2d').getImageData(0, 0, W, H).data, e = s.e.getContext('2d').getImageData(0, 0, W, H).data; for (let i = 0; i < a.data.length; i += 4) { const nx = (n[i] - 128) / 127, ny = (n[i + 1] - 128) / 127, k = .78 + Math.max(0, -nx * .3 - ny * .75 + .3) * .8; for (let q = 0; q < 3; q++) a.data[i + q] = a.data[i + q] * (e[i + q] ? 1 : k); } const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(a, 0, 0); return c; }
export function mirror(s) { const flip = (c, fix) => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const x = k.getContext('2d'); x.translate(k.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); if (fix) { const d = x.getImageData(0, 0, k.width, k.height); for (let i = 0; i < d.data.length; i += 4) d.data[i] = 256 - d.data[i]; x.putImageData(d, 0, 0); } return k; }; return { a: flip(s.a), n: flip(s.n, true), e: flip(s.e), w: s.w, h: s.h }; }
export function white(s) { const k = document.createElement('canvas'); k.width = s.a.width; k.height = s.a.height; const x = k.getContext('2d'); x.drawImage(s.a, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, k.width, k.height); return { ...s, a: k, e: k }; }
