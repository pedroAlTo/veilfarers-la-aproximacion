// The mist on the ground of the ice stages and the blanket of dust of those of stone, as the author asked: whatever goes through it moves it, as air does. It is a small fluid (velocity and density on a grid, without pressure left over), so that it opens in front of a ship, turns behind it and closes again.
import { CY, HALF } from '../rules/lane.js';
import { edge } from '../rules/mounting.js';
import { canvas } from './pictures.js';
import { N, soft } from './noise.js';
const { min, max, abs, exp, floor, ceil, hypot, round } = Math, CELL = 4, ROWS = 62, HIGH = CELL * ROWS, mod = (v, n) => (v % n + n) % n;
// `tone`; `thick`: how much of what is behind it hides, at most; `own`: how bright it is without any light on it. It veils and never shines: the author does not want it bright. It lies in the low places, up to `lift` over them, and its top is as uneven as `wisp`; hills come out of it, with a thin veil (`film`) over them. `back`: how fast it comes back, in parts a second; `sink`: how fast what is raised falls; `wind`: how fast it goes by itself; `kick`: how much of it a ship raises when it goes low.
const LOOKS = {
  '05': { tone: [122, 146, 166], thick: .52, own: .4, lift: 86, wisp: 48, film: .22, back: .3, sink: 3, wind: -11, kick: 0 }, '04': { tone: [122, 106, 160], thick: .5, own: .4, lift: 86, wisp: 48, film: .22, back: .3, sink: 3, wind: 10, kick: 0 },
  '06': { tone: [124, 92, 78], thick: .44, own: .42, lift: 44, wisp: 30, film: .3, back: .2, sink: 13, wind: 7, kick: 1.5 }, '02': { tone: [134, 108, 76], thick: .44, own: .42, lift: 46, wisp: 32, film: .3, back: .2, sink: 13, wind: -7, kick: 1.5 },
};
const PLAIN = .8; // how much of it goes to the normals: from half on (shaders.js) they would count as those of a wall, with a hard edge
const FRONT = .22, LOW = 44, EVEN = 16; // `FRONT`: of it, how much is in front of the ships; and how far the low places are looked for, and how much its top is evened, in cells
export const misty = art => !!LOOKS[art];
export function createMist({ A, Nn, E, window: window_ }) {
  let art = '', of = null, cols = 0, x0 = 0, u, v, d, a, b, q, p, dv, solid, goal, last = new WeakMap(), land = new Map(), pic = null, flat = null, dim = null, was = 0, shocks = []; const top = CY + HALF - HIGH;
  const at = (l, n) => l.subarray(n * cols, n * cols + cols);
  function begin(g, wide, X0) { cols = wide; x0 = floor(X0 / CELL) - 3; of = g.world.lane; art = of.theme.art; land.clear(); const n = cols * ROWS; [u, v, d, a, b, q, p, dv, goal] = Array.from({ length: 9 }, () => new Float32Array(n)); solid = new Uint8Array(n); const { tone, own } = LOOKS[art], sheet = c => { const s = canvas(cols, ROWS), k = s.getContext('2d'), q = k.createImageData(cols, ROWS); for (let i = 0; i < n; i++) q.data.set(c, i * 4); return { s, k, q }; }; pic = sheet(tone); flat = sheet([128, 128, 255]); dim = sheet(tone.map(v => v * own)); for (let i = 0; i < cols; i++) column(g, i); aim(0); d.set(goal); last = new WeakMap(); }
  // The ground under each column, and the height of the low places near it.
  const deep = [], ground = (g, k) => { let y = land.get(k); if (y === undefined) { if (land.size > 6000) land.clear(); land.set(k, y = edge(g.world, (k + .5) * CELL, 1)); } return y; };
  const lowest = (g, k) => { const n = floor(k / 4) * 4, key = 'low' + n; let y = land.get(key); if (y === undefined) { y = 0; for (let j = -LOW; j <= LOW; j += 2) y = max(y, ground(g, n + j)); land.set(key, y); } return y; };
  function column(g, i) { const y = ground(g, x0 + i); let sum = 0, foot = y; for (let j = -7; j <= 7; j++) foot = max(foot, ground(g, x0 + i + j)); /* `foot`: under what leans out there is air */ for (let k = -EVEN; k < EVEN; k++) sum += lowest(g, x0 + i + k); deep[i] = [y, min(sum / EVEN / 2, top + HIGH - 26), foot]; for (let r = 0; r < ROWS; r++) solid[r * cols + i] = top + (r + .5) * CELL > foot + 5 ? 1 : 0; }
  // Where it wants to be: banks with clear places between them, that go slowly with the wind.
  function aim(t) {
    const L = LOOKS[art], field = (x, y) => soft[(floor(y) & N - 1) * N + (floor(x) & N - 1)], sharp = (v, a, b) => { const q = max(0, min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
    for (let i = 0; i < cols; i++) { const [y, low, foot] = deep[i], x = (x0 + i) * CELL - t * L.wind, m = field(x * .34, 37), peak = low - L.lift - (m - .5) * 2.4 * L.wisp; for (let r = 0; r < ROWS; r++) { const h = top + (r + .5) * CELL, bank = sharp(field(x * .42 + h * .2, h * .95 + t * 1.6), .34, .62), over = y - h, pool = sharp(h, peak, peak + L.lift * 1.1) * (1 - .4 * sharp(h - foot, 0, 34)), film = L.film * exp(-(((over - 3) / 11) ** 2)); goal[r * cols + i] = max(pool * (.3 + 1.2 * bank), film * (.2 + bank)); } }
  }
  // The grid goes with the screen, a whole cell each time.
  function follow(g, X0) { const to = floor(X0 / CELL) - 3, n = to - x0; if (!n) return; if (abs(n) >= cols) { begin(g, cols, X0); return; } x0 = to; for (const l of [u, v, d, p, solid]) for (let r = 0; r < ROWS; r++) { const row = at(l, r); if (n > 0) { row.copyWithin(0, n); row.fill(0, cols - n); } else { row.copyWithin(-n, 0); row.fill(0, 0, -n); } } if (n > 0) { deep.splice(0, n); for (let i = cols - n; i < cols; i++) column(g, i); } else { deep.length = cols; deep.unshift(...Array(-n)); deep.length = cols; for (let i = 0; i < -n; i++) column(g, i); } fresh = n > 0 ? [cols - n, cols] : [0, -n]; }
  let fresh = null;
  // Something of radius `r` that goes from one point to another in `dt`: it drags the air with it and pushes away what is in front.
  function push(xa, ya, xb, yb, r, k, dt) {
    if (max(ya, yb) < top - r || xb < x0 * CELL - r || xb > (x0 + cols) * CELL + r) return; const dx = xb - xa, dy = yb - ya, far = hypot(dx, dy); if (far > 260) return; const vx = max(-420, min(420, dx / dt)) * k, vy = max(-420, min(420, dy / dt)) * k, n = max(1, ceil(far / (CELL * 1.4))), R = r / CELL;
    for (let s = 1; s <= n; s++) { const cx = (xa + dx * s / n) / CELL - x0 - .5, cy = (ya + dy * s / n - top) / CELL - .5; for (let j = max(0, floor(cy - R * 1.6)); j <= min(ROWS - 1, cy + R * 1.6); j++) for (let i = max(0, floor(cx - R * 1.6)); i <= min(cols - 1, cx + R * 1.6); i++) { const ex = i - cx, ey = j - cy, w = exp(-(ex * ex + ey * ey) / (R * R)) / n ** .5, m = j * cols + i, e = hypot(ex, ey) || 1, out = min(60, (abs(vx) + abs(vy)) * .16) * w; u[m] += (vx - u[m]) * w * .8 + ex / e * out; v[m] += (vy - v[m]) * w * .8 + ey / e * out; } }
  }
  // A ship that goes low raises the dust that lies under it.
  function raise(o, k) { const c = floor(o.x / CELL - x0); for (let i = max(0, c - 12); i <= min(cols - 1, c + 12); i++) { const y = deep[i][0], near = 1 - (y - o.y) / 84; if (near <= 0 || y < o.y) continue; const q = (i - c) / 6, w = near * exp(-q * q) * (.35 + 1.3 * Math.random()) * k, low = min(ROWS - 1, floor((y - top) / CELL)); for (let r = max(0, low - 4); r <= low; r++) { const m = r * cols + i; d[m] += w * 1.7; v[m] -= w * 120; u[m] += q * w * 150; } } }
  // The air is never still: slow turns, of the size of a ship and larger, that draw it out into threads.
  function stir(t, dt) { const k = 26 * dt; for (let r = 0, m = 0; r < ROWS; r++) for (let i = 0; i < cols; i++, m++) { const x = (x0 + i) * CELL * .5 + 7 * t, y = (top + r * CELL) * .5 + 40, o = (x | 0) & N - 1, q = ((y | 0) & N - 1) * N, c = soft[q + o]; u[m] += (soft[(((y | 0) + 3) & N - 1) * N + o] - c) * k * 9; v[m] -= (soft[q + (o + 3 & N - 1)] - c) * k * 9; } }
  const carried = (from, to, dt, fall = 0) => { const s = dt / CELL; for (let r = 0, m = 0; r < ROWS; r++) for (let i = 0; i < cols; i++, m++) { const x = max(0, min(cols - 1.001, i - u[m] * s)), y = max(0, min(ROWS - 1.001, r - (v[m] + fall) * s)), i0 = x | 0, r0 = y | 0, fx = x - i0, fy = y - r0, o = r0 * cols + i0; to[m] = (from[o] * (1 - fx) + from[o + 1] * fx) * (1 - fy) + (from[o + cols] * (1 - fx) + from[o + cols + 1] * fx) * fy; } };
  // What comes into a cell has to leave it: this is what makes the turns behind whatever goes through.
  function settle() {
    for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) dv[m] = (u[m + 1] - u[m - 1] + v[m + cols] - v[m - cols]) * .5; for (let n = 0; n < 9; n++) { for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) p[m] = (p[m - 1] + p[m + 1] + p[m - cols] + p[m + cols] - dv[m]) * .25; }
    for (let r = 1; r < ROWS - 1; r++) for (let i = 1, m = r * cols + 1; i < cols - 1; i++, m++) { u[m] -= (p[m + 1] - p[m - 1]) * .5; v[m] -= (p[m + cols] - p[m - cols]) * .5; if (solid[m]) { u[m] *= .82; v[m] *= .6; } }
  }
  function movers(g, dt) {
    const seen = (o, r, k) => { const w = last.get(o); if (w) push(w[0], w[1], o.x, o.y, r, k, dt); if (w) { w[0] = o.x; w[1] = o.y; } else last.set(o, [o.x, o.y]); }, low = top - 40, L = g.lane, p0 = g.player; if (!(L.down > 0)) { const w = last.get(p0), { kick } = LOOKS[art]; if (kick && w) raise(p0, min(2.4, .5 + hypot(p0.x - w[0], p0.y - w[1]) / dt / 110) * kick * dt); seen(p0, 21, .85); }
    for (const f of g.foes) if (f.y > low && !f.gone) seen(f, f === L.boss ? 70 : 17, .7); let n = 0; for (const s of g.shots) if (s.y > low && n++ < 40) seen(s, 9 + (s.wide ? s.r * .6 : 0), .42); n = 0; for (const s of g.bullets) if (s.y > low && n++ < 40) seen(s, 9, .6); for (const o of g.world.wheels || []) if (abs(o.x - p0.x) < g.view.w * 2) for (const k of [-1, 1]) push(o.x + k * 26 - 3, o.y, o.x + k * 26 + 3 * o.turn, o.y - k * 8 * o.turn, 24, .16, dt);
    for (const s of shocks) for (let j = max(0, floor((s.y - top - s.r) / CELL)); j < min(ROWS, (s.y - top + s.r) / CELL); j++) for (let i = max(0, floor((s.x - s.r) / CELL - x0)); i < min(cols, (s.x + s.r) / CELL - x0); i++) { const ex = (x0 + i + .5) * CELL - s.x, ey = top + (j + .5) * CELL - s.y, e = hypot(ex, ey) || 1; if (e > s.r) continue; const k = (1 - e / s.r) * s.v, m = j * cols + i; u[m] += ex / e * k; v[m] += ey / e * k; } shocks.length = 0;
  }
  const show = u => { const { X0, Y0 } = window_(); for (const [k, c] of [[A, pic], [Nn, flat], [E, dim]]) { k.save(); k.globalAlpha = u; k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high'; k.drawImage(c.s, x0 * CELL - X0, top - Y0, cols * CELL, HIGH); k.restore(); } };
  return {
    // Something bursts there.
    shock(x, y, r) { if (of && y + r * 4 > top && shocks.length < 12) shocks.push({ x, y, r: min(150, 34 + r * 4), v: min(420, 120 + r * 11) }); },
    draw(g, time, moving) {
      const { X0, W } = window_(), look = g.world.lane.theme.art; if (!LOOKS[look]) return; const wide = ceil(W / CELL) + 8, L = LOOKS[look]; if (of !== g.world.lane || cols !== wide || art !== look) begin(g, wide, X0); follow(g, X0); const dt = min(1 / 30, max(0, time - was)); was = time;
      if (moving && dt > .001) {
        aim(time); if (fresh) { for (let r = 0; r < ROWS; r++) for (let i = fresh[0]; i < fresh[1]; i++) d[r * cols + i] = goal[r * cols + i]; fresh = null; } movers(g, dt); stir(time, dt); settle(); carried(u, a, dt); carried(v, b, dt); const slow = exp(-.9 * dt); for (let m = 0; m < a.length; m++) { u[m] = a[m] * slow; v[m] = b[m] * slow; }
        carried(d, q, dt, L.sink); const k = L.back * dt; for (let m = 0; m < q.length; m++) { const w = goal[m] - q[m]; d[m] = q[m] + w * (w > 0 ? k : k * 1.5); }
        for (let r = 0, m = 0; r < ROWS; r++) { const f = min(1, r / 8); for (let i = 0; i < cols; i++, m++) { const w = 255 * L.thick * (1 - exp(-1.7 * max(0, d[m]))) * f; pic.q.data[m * 4 + 3] = dim.q.data[m * 4 + 3] = w; flat.q.data[m * 4 + 3] = w * PLAIN; } } for (const { k, q } of [pic, flat, dim]) k.putImageData(q, 0, 0);
      }
      show(1);
    },
    // What little of it there is in front of the ships: they are always well seen.
    over(g) { if (of === g.world.lane && LOOKS[art]) show(FRONT); },
  };
}
