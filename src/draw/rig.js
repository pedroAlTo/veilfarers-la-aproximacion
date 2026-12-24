// Life for the drawings that come in one single picture: the picture itself is bent round some joints, so its wings beat, its jaws open and its legs walk.
// Nothing is drawn again and nothing grows: each frame is the same drawing, in the same size, with those zones turned.
import { canvas } from './pictures.js';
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
export function alive(r, joints, n = 8) { const pad = roomFor(r); return { frames: Array.from({ length: n }, (_, i) => pose(r, joints, i / n, pad)), z: (r.a.width + pad * 2) / r.a.width }; }

// ── The joints of each one ──
const legs = (list, amp = .16) => list.map(([x, y, tx, ty, w = .3], i) => [x, y, tx, ty, w, amp, 'swing', i * .37 % 1, 1]);
export const JOINTS = {
  // Creatures of the Veil and insects.
  wasp: [[.45, .45, .97, .07, .22, .3, 'beat', 0, 3], [.47, .48, 1, .44, .16, .24, 'beat', .1, 3], [.42, .42, .06, .04, .24, -.3, 'beat', 0, 3], [.36, .46, .04, .32, .2, -.24, 'beat', .1, 3], [.6, .6, .72, .95, .5, .1, 'swing', .2], [.36, .72, .06, 1, .35, .12, 'swing', .5]],
  mosquito: [[.5, .45, .95, .06, .22, .3, 'beat', 0, 3], [.5, .48, .97, .42, .16, .24, 'beat', .1, 3], [.46, .42, .4, .02, .22, -.26, 'beat', 0, 3], [.58, .55, .72, .97, .45, .16, 'swing', .2], [.32, .62, .04, .98, .3, .1, 'swing', .6]],
  beetle: [[.42, .5, .98, .16, .22, .22, 'beat', 0, 3], [.44, .4, .72, .02, .26, .26, 'beat', .12, 3], ...legs([[.55, .6, .72, .95], [.68, .55, .95, .92], [.62, .6, .84, 1]], .14), [.3, .55, .02, .72, .3, .07, 'swing', .5]],
  mechabug: [[.5, .45, .98, .14, .24, .26, 'beat', 0, 3], [.52, .5, 1, .44, .16, .2, 'beat', .1, 3], [.42, .4, .4, .02, .24, -.26, 'beat', 0, 3], ...legs([[.3, .65, .04, .78], [.45, .7, .5, 1], [.62, .6, .84, .92]], .16)],
  parasite: [[.45, .4, .62, 0, .4, .2, 'swing', 0], [.45, .6, .6, 1, .4, -.2, 'swing', 0]],
  finned: [[.45, .4, .97, .05, .28, .16, 'swing', 0], [.45, .6, .97, .97, .28, -.16, 'swing', 0], [.3, .35, .55, .02, .3, .08, 'swing', .3], [.3, .65, .48, .95, .3, -.08, 'swing', .3]],
  carapace: [[.62, .66, .38, .97, .5, .3, 'jaw', 0], [.3, .6, .04, .72, .42, -.2, 'jaw', .15], [.72, .32, .98, .72, .5, .1, 'swing', .4], ...legs([[.5, .62, .4, .84]], .12)],
  brooder: [[.32, .5, .2, .72, .7, .14, 'jaw', 0], [.62, .3, .98, .3, .32, .1, 'bend', .1], [.7, .6, .98, .82, .3, .16, 'bend', .4], [.4, .75, .3, 1, .5, .2, 'swing', .2], [.55, .72, .62, 1, .5, .18, 'swing', .6], [.2, .68, .02, .85, .4, .2, 'bend', .3]],
  bioturret: [[.62, .55, .84, 1, .4, .16, 'bend', 0]],
  spores: [[.5, .95, .5, .05, 1.2, .045, 'swing', 0]],
  reaper: [[.4, .35, 1, .1, .2, .09, 'swing', 0], [.4, .7, .98, .72, .24, -.1, 'swing', 0], [.35, .28, .02, .22, .22, -.07, 'swing', .4], [.35, .68, .02, .72, .22, .07, 'swing', .4]],
  behemoth: [[.18, .45, .03, .78, .7, .22, 'jaw', 0], [.55, .5, 1, .5, .3, .07, 'bend', 0], [.5, .3, .6, 0, .5, .12, 'swing', .3], [.5, .7, .58, 1, .5, -.12, 'swing', .3]],
  leviathan: [[.16, .45, .02, .85, .7, .24, 'jaw', 0], [.35, .5, 1, .5, .26, .09, 'bend', 0]],
  swarmer: [[.35, .5, 1, .2, .3, .2, 'bend', 0], [.35, .55, 1, .55, .2, .2, 'bend', .25], [.35, .65, .75, .98, .3, .2, 'bend', .5]],
  weaver: [[.38, .5, 1, .12, .2, .14, 'bend', 0], [.38, .5, 1, .5, .13, .14, 'bend', .3], [.38, .55, .95, .95, .22, .14, 'bend', .6]],
  xiphos: [[.32, .5, .12, .9, .62, .24, 'jaw', 0], [.5, .3, .8, .02, .3, .2, 'bend', .1], [.5, .5, 1, .42, .26, .16, 'bend', .4], [.45, .75, .85, .82, .3, .2, 'bend', .7]],
  // Those of each place.
  rasp: [[.35, .55, 1, .5, .4, .2, 'bend', 0], [.2, .5, .02, .5, 1.6, .05, 'swing', .5, 2]],
  bonemaw: [[.42, .55, .04, .92, .42, -.26, 'jaw', 0], [.42, .45, .02, .4, .4, .09, 'jaw', 0], [.5, .5, 1, .5, .55, .12, 'bend', .2]],
  hatchery: [[.25, .55, .03, .9, .5, -.18, 'jaw', 0], [.8, .5, 1, .8, .5, .12, 'swing', .3], [.55, 1, .55, .5, 1, .05, 'swing', .5]],
  shardling: [[.45, .5, 1, .5, .5, .2, 'bend', 0], [.45, .45, .64, .02, .4, .16, 'swing', .3], [.42, .6, .58, 1, .4, -.16, 'swing', .3]],
  iris: [[.38, .45, 1, .12, .26, .16, 'bend', 0], [.38, .5, 1, .42, .16, .16, 'bend', .25], [.38, .6, .9, .95, .26, .16, 'bend', .5], [.2, .4, .5, .03, .3, .07, 'swing', .2], [.2, .6, .34, .98, .4, -.07, 'swing', .2]],
  geode: [[.32, .62, .05, .97, .45, -.2, 'jaw', 0], [.32, .5, .02, .35, .4, .07, 'jaw', 0], [.52, .4, .9, .05, .4, .07, 'swing', .3], [.55, .6, .74, 1, .35, -.1, 'swing', .3], [.55, .55, 1, .6, .25, .08, 'swing', .6]],
  shears: [[.4, .35, .02, .75, .24, .17, 'jaw', 0], [.38, .55, .04, 1, .22, -.17, 'jaw', 0], [.5, .5, 1, .6, .5, .13, 'bend', .2], ...legs([[.45, .6, .42, .95], [.58, .6, .6, .98], [.7, .6, .72, .95]], .2)],
  glider: [[.38, .55, .55, 0, .5, .16, 'swing', 0], [.3, .55, .36, 1, .6, -.2, 'swing', .1], [.55, .6, 1, .6, .2, .12, 'bend', .4]],
  iceberg: [[.6, .5, 1, .5, .4, .16, 'bend', 0], [.42, .6, .55, 1, .5, .22, 'swing', .2], [.25, .6, .05, .7, .4, -.06, 'jaw', 0]],
  briar: [[.5, .45, .9, .05, .3, .22, 'beat', 0, 2], [.5, .6, .95, .97, .3, -.22, 'beat', 0, 2], [.55, .55, 1, .55, .12, .12, 'bend', .3]],
  flytrap: [[.42, .5, .02, .12, .4, .2, 'jaw', 0], [.42, .55, .02, .82, .4, -.22, 'jaw', 0], [.5, .5, 1, .45, .5, .13, 'bend', .2]],
  orchard: [[.45, .3, .02, .3, .36, -.13, 'beat', 0], [.55, .3, .98, .3, .36, .13, 'beat', 0], [.45, .6, .4, 1, .5, .13, 'bend', .2], [.7, .4, .78, .85, .5, .12, 'swing', .5], [.27, .35, .22, .8, .5, -.12, 'swing', .4]],
  horus: [[.45, .4, 1, .1, .22, .12, 'swing', 0], [.45, .5, 1, .4, .16, .1, 'swing', .1], [.45, .6, .98, .75, .24, -.12, 'swing', .1], [.3, .5, .04, .72, .5, .08, 'jaw', .3]],
  lancet: [[.52, .5, .95, .04, .2, .24, 'beat', 0, 3], [.5, .48, .72, .02, .26, .28, 'beat', .12, 3], [.62, .62, 1, .78, .4, .1, 'swing', .2], ...legs([[.5, .7, .4, .98], [.6, .72, .62, 1], [.68, .72, .78, 1]], .16)],
  sickle: [[.55, .4, .98, .15, .2, .22, 'beat', 0, 3], [.55, .38, .84, 0, .2, .26, 'beat', .1, 3], [.3, .45, .02, .85, .42, .22, 'jaw', 0], [.34, .5, .16, 1, .4, .3, 'jaw', .2], ...legs([[.5, .55, .42, .98], [.55, .55, .6, 1], [.62, .55, .9, .98]], .1), [.6, .48, 1, .68, .28, .06, 'swing', .4]],
  horn: [[.38, .5, .02, .25, .5, .1, 'swing', 0], [.62, .5, .99, .62, .24, .16, 'beat', 0, 3], [.55, .5, .7, 0, .9, .05, 'swing', .5], ...legs([[.35, .7, .28, .95], [.5, .7, .5, 1], [.62, .7, .74, .95]], .18)],
  urchin: [[.68, .5, 1, .55, .7, .22, 'swing', 0], [.68, .35, .86, .12, .5, .18, 'swing', .2], [.55, .75, .65, .96, .6, -.18, 'swing', .2], [.14, .68, 0, .72, .8, -.14, 'jaw', .4]],
  lure: [[.38, .62, .14, .88, .5, -.24, 'jaw', 0], [.62, .5, 1, .55, .5, .2, 'swing', .2], [.4, .05, .02, .36, .42, .1, 'swing', .5], [.68, .28, .82, .05, .5, .14, 'swing', .4], [.58, .72, .66, .98, .5, -.18, 'swing', .4]],
  helix: [[.55, .4, .06, .15, .24, .13, 'bend', 0], [.55, .5, .02, .45, .2, .13, 'bend', .25], [.55, .65, .02, .85, .26, .13, 'bend', .5], [.6, .7, .38, .98, .4, .12, 'swing', .6]],
};
