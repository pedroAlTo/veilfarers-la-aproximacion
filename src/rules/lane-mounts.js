// What stands on the ground and moves in the last four side stages of the author (data/mounts.js): how it is at a moment and what it touches. Where each one goes is in mounting.js. No drawing here: draw/strip-rigs.js.
// Each one is measured from its foot, in pixels of the viewer: `u` across and `v` away from the ground.
import { STRIP as S, MOUNT as M, LANE } from '../data/index.js';
import { raise } from './mounting.js';
import { emit, clamp } from './game.js';
import { right, left, strikeShip } from './lane.js';
const K = S.k, { sin, cos, min, max, abs, PI } = Math, TAU = PI * 2, smooth = z => { const v = clamp(z, 0, 1); return v * v * (3 - 2 * v); }, mod = (v, n) => (v % n + n) % n;
// ── How each one is ── `warn`: from 0 to 1 while it is about to come out. `head`: what can be broken; `spots`: the rest of what hurts, both as [u, v, radius]. `out`: how far out it is.
const ramp = (t, [a, b, c, d]) => smooth((t - a) / (b - a)) * (1 - smooth((t - c) / (d - c)));
export function clockOf(t) { const A = M.archive, q = mod(t, A.period); return { t: q, charge: ramp(q, A.charge), extend: ramp(q, A.extend), trap: ramp(q, A.trap), power: ramp(q, A.power) }; }
// Of the plants: how far out, how much it shines and how open its jaws are.
export function bloom(t) {
  const [wait, warn, jump, bite, hold, back] = M.plant.steps; let q = mod(t, M.plant.period); if (q < wait) return { ext: 0, hot: .055, open: .12 + .04 * sin(q * TAU / wait) }; q -= wait; if (q < warn) { const v = q / warn; return { ext: .09 * smooth(v), hot: .12 + .6 * v + .12 * sin(v * PI * 5), open: .12 + .66 * smooth(v), warn: v }; } q -= warn;
  if (q < jump) { const v = smooth(q / jump); return { ext: .09 + .91 * v, hot: .72 + .23 * q / jump, open: .78 - .09 * v }; } q -= jump; if (q < bite) { const v = smooth(q / bite); return { ext: 1, hot: .95 - .6 * v, open: .69 * (1 - v) }; } q -= bite; if (q < hold) return { ext: 1 - .04 * smooth(q / hold), hot: .35 - .27 * q / hold, open: 0 }; q -= hold;
  if (q < back) { const v = smooth(q / back); return { ext: .96 * (1 - v), hot: .08 - .025 * v, open: .12 * v }; } return { ext: 0, hot: .055, open: .12 };
}
const beads = (u, v0, v1, r) => { const out = []; for (let v = v0; v < v1; v += r * 1.5) out.push([u, v, r]); return out; };
export function poseOf(o, time) {
  const m = M[o.kind], d = o.d, t = mod(time, m.period || 1e9);
  if (o.kind === 'orbit') { const a = TAU * t / m.period; return { head: [cos(a) * o.wide, -sin(a) * o.tall, o.r * .9], spots: [], out: 1, turn: a * 2 }; }
  if (o.kind === 'arm' || o.kind === 'moray') {
    const h = m.head * d, base = m.from * d, neck = o.long - m.tip * h - base, power = ramp(t, [m.out[0], m.out[0] + m.out[1], m.out[2], m.out[2] + m.out[3]]), reach = (neck + h) * power - h, pt = q => { const v = clamp(q / neck, 0, 1); return d * v * (m.sway[0] * sin(5.2 * v - 2.15 * t + .6) + m.sway[1] * sin(2.4 * v - 2.15 * t)); }, tilt = q => Math.atan2(pt(q + 3) - pt(q - 3), 6), links = [];
    for (let j = 14; j >= 0; j--) { const q = reach - j * neck / 14; if (q > -45) links.push([pt(q), base + q, m.link * d, tilt(q), j]); } const top = pt(reach); return { warn: t < m.out[0] ? t / m.out[0] : 0, out: power, links, nose: [top, base + reach, tilt(reach - .01), h], head: power > .02 ? [top + sin(tilt(reach)) * h * .38, base + reach + h * .38, h * .4] : null, spots: links.filter(q => q[1] > base).map(([u, v, w]) => [u, v, w * .36]) };
  }
  if (o.kind === 'star') { const disk = min(d * m.disk, o.long * .78), far = o.long - disk * .49 - 18 * d; return { out: 1, disk, far, turn: TAU * t / m.period, head: [0, far, disk * .43], spots: beads(0, 10 * d, far - disk * .4, 17 * d) }; }
  if (o.kind === 'ram') { const u = (t - m.warn) / (m.period - m.warn), p = clamp(min(u * 7, (1 - u) * 2.1), 0, 1), out = m.rest * d + (o.long - m.rest * d) * p, h = m.head * d; return { warn: t < m.warn ? t / m.warn : 0, out: p, far: out, head: [0, out - h * .42, h * .46, m.wide * d], stem: [m.wide * d * .62, 0, out - h * .8], spots: [] }; }
  if (o.kind === 'snap' || o.kind === 'thorn') {
    const q = bloom(time), long = o.long - m.neck * d, rest = d * m.rest, len = rest + (long - rest) * q.ext, a = time * TAU / M.plant.period, sway = .126 * d * sin(a * 2 + o.i) * (.8 - .6 * q.ext), arc = .133 * d * cos(a * 3) * q.ext, n = max(4, Math.ceil(long / (d * .225))), at = u => [sway * u + arc * sin(u * TAU), len * u]; const links = []; for (let j = n; j >= 0; j--) { const u = j / n; links.push([...at(u), d * (.419 - .073 * u), Math.atan2(sway + arc * TAU * cos(u * TAU), len)]); }
    const lean = sway / d * .69; return { warn: q.warn || 0, out: q.ext, hot: q.hot, open: q.open, links, nose: [sway, len, lean], turn: 4 * a + o.i + .67 * q.ext, head: o.kind === 'thorn' ? [sway, len, d * .66] : [sway + sin(lean) * d * .4, len + d * .4, d * (.3 + .16 * q.open)], spots: links.filter(l => l[1] > d * .3).map(([u, v, w]) => [u, v, w * .3]) };
  }
  const q = clockOf(time), warn = q.t < 2.26 ? q.charge : 0; if (o.kind === 'rod') { const r = m.saw * d, ext = m.rest * d + (o.long - r - m.rest * d) * (.07 + .93 * q.extend); return { ...q, warn, out: q.extend, far: ext, turn: TAU * (q.t / M.archive.period * 3 + .17 * (1 - cos(q.t / M.archive.period * TAU))), head: [0, ext, r * .9], stem: [17 * d, 0, ext - r * .8], spots: [] }; }
  if (o.kind === 'cell') { const ext = m.rest * d + (o.long - m.rest * d) * q.extend, h = m.head * d; return { ...q, warn, out: q.extend, far: ext, head: [0, ext - h * .46, h * .46, m.wide * d], stem: [20 * d, 0, ext - h * .9], spots: [] }; }
  const h = m.head * d, ext = m.rest * d + (o.long - h * .93 - m.rest * d) * q.extend; return { ...q, warn, out: q.extend, far: ext, bend: -.21 - .25 * q.extend + .61 * q.trap, head: [0, ext + h * .42, h * .44, m.apart * d * 1.35], stem: [20 * d, 0, ext], spots: [] };
}
// The point of the world of one of its points.
export const worldOf = (o, u, v) => [o.x + u * K, o.y - o.side * v * K];
// What it is of it that something of this size touches: 'head', 'body' or nothing.
export function meetsRig(f, x, y, w = 0, h = 0) {
  const o = f.mount, p = f.pose; if (!p) return null; const u = (x - o.x) / K, v = (o.y - y) * o.side / K; w /= K; h /= K; const near = ([a, b, r, wide = r]) => (max(0, abs(u - a) - w) / wide) ** 2 + (max(0, abs(v - b) - h) / r) ** 2 < 1;
  if (p.head && near(p.head)) return 'head'; if (p.stem && p.stem[2] > p.stem[1] && abs(u) < p.stem[0] + w && v > -h && v < p.stem[2] + h || p.spots.some(near)) return 'body'; return null;
}
export const RIG = {
  think(g, f) { const o = f.mount, was = f.pose, p = f.pose = poseOf(o, f.t + o.phase), at = p.head || [0, 0]; [f.x, f.y] = worldOf(o, at[0], at[1]); if (!was || o.x > right(g) || o.x < left(g)) return; if (!was.warn && p.warn) emit(g, 'rigwarn', { look: o.kind }); if (o.kind === 'grip' && p.trap > .5 && was.trap <= .5 || was.open > .3 && p.open < .3 && p.out > .9) emit(g, 'clamp', { look: o.kind, x: f.x, y: f.y }); },
  bumps: (f, p) => !!meetsRig(f, p.x, p.y, 13, 5),
};
// When its head falls, the rest falls apart with it; the foot stays.
export const undone = (g, f) => emit(g, 'rigfall', { at: [...f.pose.spots, ...f.pose.stem ? [.15, .4, .65, .9].map(q => [0, f.pose.stem[2] * q, 20]) : []].filter((q, i) => i % 2 === 0).map(([u, v]) => worldOf(f.mount, u, v)) });
// ── The walls ── Blocks of several tiles that fall whole (lane.js, chip).
const cut = (o, fall) => { for (;;) { const q = o.branches.find(b => !b.cut && (fall(b) || b.up >= 0 && o.branches[b.up].cut)); if (!q) return; q.cut = true; } };
// A block falls, with all its branches, and with those of its neighbours that hang over the way that it leaves.
export function topple(g, o) { const w = g.world; o.hp = 0; o.gone = g.lane.t; o.up = false; if (o.look === 'vine') { cut(o, () => true); for (const q of o.wall.blocks) if (!q.gone) cut(q, b => abs((b.y + b.y1) / 2 - o.y) < o.size / 2 + 4 && abs(b.x1 - o.x) < 140 || abs(b.y1 - o.y) < M.vine.fall); } emit(g, 'blockfall', { x: o.x, y: o.y, size: o.size, look: o.look, block: o }); }
export const grown = (g, v) => v.from == null ? 0 : (g.lane.t - v.from) / M.vine.each;
export function stepVines(g) {
  const w = g.world, p = g.player; for (const v of w.vines) {
    if (v.x > right(g) + 200 || v.x < left(g) - 300) continue; if (v.from == null) { if (v.x < right(g) - 24) { v.from = g.lane.t; emit(g, 'sprout', { x: v.x, y: v.y }); } continue; } const age = grown(g, v);
    for (const o of v.blocks) { if (o.gone) continue; if (!o.up && age > o.k + .8 && !(abs(o.x - p.x) < 44 && abs(o.y - p.y) < o.size / 2 + 12)) raise(w, o); for (const b of o.branches) { if (b.cut || age < b.t1 || abs(b.x - p.x) > 130) continue; const dx = b.x1 - b.x, dy = b.y1 - b.y, u = clamp(((p.x - b.x) * dx + (p.y - b.y) * dy) / (dx * dx + dy * dy || 1), 0, 1), r = b.long * K * M.vine.branch; if (max(0, abs(b.x + dx * u - p.x) - 11) ** 2 + max(0, abs(b.y + dy * u - p.y) - 4) ** 2 < r * r) strikeShip(g, LANE.hit.normal, 'vine'); } }
  }
}
// The two edges of what a press leaves free at this moment.
export function pressEdges(g, o) {
  const t = g.lane.t; if (!o.clap) { const y = o.y + sin(t * 1.25 + o.phase) * (o.swing ?? 34), gap = o.gap ?? 66; return [y - gap, y + gap]; } const m = M.clap, q = clockOf(t + o.phase), d = o.mount.d, rest = m.rest * d * K, slide = o.swing * sin(q.t * TAU / M.archive.period), far = (o.down - o.up) / 2 - o.gap; return [o.up + rest + (far - rest) * q.extend - (o.swing - slide) * q.extend, o.down - rest - (far - rest) * q.extend + (o.swing + slide) * q.extend];
}
