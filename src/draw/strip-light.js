// What makes the drawing of two kinds of stages alive, as the author asked: the lava of the stone ones, that flows along his own pictures, and the reflections that run over the ice now and then. Neither adds anything to the drawing: they only move the light that it already has.
import { STRIPS } from '../data/index.js';
import { N, soft, rough } from './noise.js';
import { canvas } from './pictures.js';
const { min, max, abs, sin, cos, floor, ceil, PI } = Math, HALF = .5, step = (a, b, v) => { const u = max(0, min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); }, mod = (v, n) => (v % n + n) % n;
// `every`: seconds between two reflections, least and most; `secs`: what one takes to cross a piece; `wide`: of the band, in pixels of the viewer. `stars`: how many bright points of each piece twinkle.
const GLINT = { every: [1.6, 4.2], secs: 1.25, wide: 130, stars: 5, tones: { '05': '#e9fbff', '04': '#f6e2ff' } };
// The lava: pixels of the viewer a second of its two layers, and how large they are.
const LAVA = { v: [30, 52], size: [1.5, .95], tones: [[0, [92, 14, 2]], [.42, [214, 52, 6]], [.7, [255, 122, 22]], [.88, [255, 196, 84]], [1, [255, 240, 190]]] };
export function createLight({ A, E, shine, lamp }) {
  const known = new WeakMap(); let flow = null, sheet = null, pass = null, wait = 2, was = 0;
  const small = (i, z) => { const w = max(1, ceil(i.width * z)), h = max(1, ceil(i.height * z)), c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(i, 0, 0, w, h); return [c, k, k.getImageData(0, 0, w, h)]; };
  const about = (P, n, make) => { let all = known.get(P); if (!all) known.set(P, all = {}); return n in all ? all[n] : all[n] = make(P.bare[n]); };
  // Where a picture has lava: what is hot, bright and of one pure tone from red to orange. Null when it has almost none.
  const hot = i => { const [c, k, d] = small(i, HALF), q = d.data; let n = 0; for (let m = 0; m < q.length; m += 4) { const [r, g, b] = [q[m], q[m + 1], q[m + 2]], top = max(r, g, b), low = min(r, g, b), pure = top ? (top - low) / top : 0, u = r >= g && g >= b ? step(.62, .84, pure) * step(105, 175, r) * step(.68, .5, (g - b) / max(1, r - b)) * q[m + 3] / 255 : 0; if (u > .3) n++; q[m] = q[m + 1] = q[m + 2] = 255; q[m + 3] = u * 255; } if (n < c.width * c.height * .002) return null; k.putImageData(d, 0, 0); return c; };
  // The brightest points of a picture, far from each other, in parts of its size.
  const stars = i => { const z = 96 / i.width, [c, , { data: q }] = small(i, z), all = []; for (let y = 2; y < c.height - 2; y++) for (let x = 2; x < c.width - 2; x++) { const m = (y * c.width + x) * 4; if (q[m + 3] > 250) all.push([q[m] + q[m + 1] + q[m + 2], x / c.width, y / c.height]); } all.sort((a, b) => b[0] - a[0]); const out = []; for (const [, u, v] of all) { if (out.length === GLINT.stars) break; if (out.every(o => abs(o[0] - u) + abs(o[1] - v) > .24)) out.push([u, v]); } return out; };
  // Molten rock: bright veins between darker crust, that repeats without a seam.
  const molten = () => flow ||= (() => { const c = canvas(N, N), k = c.getContext('2d'), d = k.createImageData(N, N), T = LAVA.tones; for (let i = 0; i < N * N; i++) { const x = i % N, y = i / N | 0, a = soft[((y * 2) % N) * N + (x * 3 + 60 * soft[y * N + (x + 90) % N] | 0) % N], v = max(0, min(1, (1 - abs(a * 2 - 1) * 1.6) * .82 + rough[i] * .3)), j = max(1, T.findIndex(t => t[0] >= v)), [u0, c0] = T[j - 1], [u1, c1] = T[j], u = (v - u0) / (u1 - u0); for (let n = 0; n < 3; n++) d.data[i * 4 + n] = c0[n] + (c1[n] - c0[n]) * u; d.data[i * 4 + 3] = 255; } k.putImageData(d, 0, 0); return c; })();
  const room = (w, h) => { if (!sheet || sheet.width < w || sheet.height < h) sheet = canvas(max(w, sheet?.width || 0), max(h, sheet?.height || 0)); const k = sheet.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, sheet.width, sheet.height); return k; };
  return {
    // The lava of one stretch of the way, with what each piece hides of those under it. `put`: draws a picture in the place of a piece.
    veins(P, x0, wide, high, pieces, put) { const c = canvas(wide * HALF, high * HALF), k = c.getContext('2d'); let any = false; k.scale(HALF, HALF); k.translate(-x0, 0); for (const [p, side] of pieces) { k.globalCompositeOperation = 'destination-out'; put(k, P, p, side); const m = about(P, p.n, hot); if (!m) continue; any = true; k.globalCompositeOperation = 'source-over'; put(k, { bare: { [p.n]: m } }, p, side); } return any ? c : null; },
    // It goes down, in two layers with their own pace. In the pixels of the viewer.
    run(c, x, time) {
      const w = c.width, h = c.height, k = room(w, h), t = molten(); k.drawImage(c, 0, 0); k.globalCompositeOperation = 'source-in'; const lay = n => { const z = LAVA.size[n] * HALF, q = k.createPattern(t, 'repeat'); q.setTransform(new DOMMatrix([z, 0, 0, z, (-mod(x + (n ? 97 : 0), N * LAVA.size[n]) + 9 * sin(time * .4 + n * 2)) * HALF, mod(time * LAVA.v[n] * HALF, N * z)])); k.fillStyle = q; k.fillRect(0, 0, w, h); }; lay(0); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = .5; lay(1);
      for (const [q, a, way] of [[A, .82, 'source-over'], [E, .5 + .06 * sin(time * 1.3 + x), 'lighter']]) { q.save(); q.globalAlpha = a; q.globalCompositeOperation = way; q.drawImage(sheet, 0, 0, w, h, x, 0, w / HALF, h / HALF); q.restore(); }
    },
    // Now and then a band of light goes along a piece of ice, over what is already painted (`slab`: the pictures of each stretch), and some of its brightest points twinkle.
    ice(P, art, time, moving, { parts, seen, spot, high, slab, put, world }) {
      const tone = GLINT.tones[art], dt = max(0, min(.05, time - was)); was = time; if (moving && !pass && (wait -= dt) <= 0) { const all = [0, 1].flatMap(s => parts[s].map(p => [p, s])).filter(([p]) => !p.back && p.w > 260 && seen(p, -120)); wait = GLINT.every[0] + Math.random() * (GLINT.every[1] - GLINT.every[0]); if (all.length) { const [p, side] = all[floor(Math.random() * all.length)]; pass = { p, side, t: 0, way: Math.random() < .5 ? 1 : -1 }; } }
      if (pass) {
        const { p, side } = pass, tall = min(high * .62, p.w * STRIPS[art].parts[p.n].h / STRIPS[art].parts[p.n].w), y = side ? high - tall : 0, u = pass.t / GLINT.secs, w = ceil(p.w * HALF), h = ceil(tall * HALF), k = room(w, h); if (moving) pass.t += dt;
        k.scale(HALF, HALF); k.translate(-p.u, -y); slab(p.u, p.w, (c, x, wide) => k.drawImage(c, x, 0, wide, high)); k.globalCompositeOperation = 'destination-in'; put(k, P, p, side); k.setTransform(HALF, 0, 0, HALF, 0, 0); const at = (pass.way > 0 ? u : 1 - u) * (p.w + GLINT.wide * 3) - GLINT.wide * 1.5, g = k.createLinearGradient(at - GLINT.wide, 0, at + GLINT.wide, GLINT.wide * .7); for (const [v, a] of [[0, 0], [.32, .16], [.46, .55], [.5, 1], [.54, .55], [.68, .16], [1, 0]]) g.addColorStop(v, `rgba(255,255,255,${a})`); k.fillStyle = g; k.fillRect(0, 0, p.w, tall);
        E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .9 * min(1, sin(min(1, u) * PI) * 2.2); E.drawImage(sheet, 0, 0, w, h, p.u, y, p.w, tall); E.restore(); if (pass.t >= GLINT.secs) pass = null;
      }
      for (const side of [0, 1]) for (const p of parts[side]) { if (p.back || p.w < 200 || !seen(p)) continue; about(P, p.n + '*', () => stars(P.bare[p.n])).forEach(([a, b], n) => { const every = 5.5 + (n * 1.7 + p.u * .013) % 5, u = mod(time + p.u * .31 + n * 2.9, every) / .75; if (u >= 1) return; const k = sin(u * PI) ** 2, [x, y] = spot(p, a, b, side); if (y < 0 || y > high) return; shine(x, y, 13 * k, k * .9, tone); shine(x, y, 58 * k, k * .8, tone, .045); shine(x, y, 2.4, k * .8, tone, 17 * k); lamp(...world(x, y), 46, [1.1, 1.25, 1.4], k * .8); }); }
    },
  };
}
