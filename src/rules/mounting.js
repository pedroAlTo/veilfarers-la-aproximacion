// Where each thing of data/mounts.js goes, when a side stage is built: on ground that is even enough, with room for it, or floating. What it does then is in lane-mounts.js. No drawing here.
import { STRIP as S, MOUNT as M, SHAPES, GROWTH, LANE, BRAMBLES } from '../data/index.js';
import { TILE, MAP_W, MID, CRACKED, solidAt } from './world.js';
import { shapeOf } from './lane-map.js';
const K = S.k, { sin, cos, min, max, abs, hypot } = Math, clamp = (v, a, b) => max(a, min(b, v));
// The edge of the ground at a point, and the narrowest that the way is near it.
export const edge = (w, x, side) => { const L = w.lane, l = L.line[side > 0 ? 1 : 0], far = l[clamp(Math.floor((x - L.x0) / 5), 0, l.length - 1)]; return side > 0 ? L.top + LANE.half * 2 * TILE - far : L.top + far; };
export function limits(w, x, wide) { let a = -1e9, b = 1e9; for (let u = -wide * K; u <= wide * K; u += 5) { a = max(a, edge(w, x + u, -1)); b = min(b, edge(w, x + u, 1)); } return [a, b]; }
// How the ground is under a foot: where it stands, how it is turned and how uneven it is.
function footing(w, x, side, half) {
  // What is narrow, like an icicle or a thorn, does not hold a foot: it goes over it.
  const m = Math.ceil(half * K / 5), raw = Array.from({ length: m * 2 + 13 }, (_, i) => edge(w, x + (i - m - 6) * 5, side) * side), near = (l, i, f) => f(...l.slice(max(0, i - 3), i + 4)), deep = raw.map((_, i) => near(raw, i, max)), line = deep.map((_, i) => near(deep, i, min)).slice(6, -6), n = line.length, us = line.map((_, i) => (i - m) * 5), mid = line.reduce((a, b) => a + b) / n, slope = clamp(us.reduce((q, u, i) => q + u * line[i], 0) / us.reduce((q, u) => q + u * u, 0), -.3, .3), off = line.map((v, i) => v - mid - slope * us[i]);
  const l = w.lane.thin[side > 0 ? 1 : 0], thin = us.filter(u => l[Math.floor((x + u - w.lane.x0) / 5)]).length; return { y: (mid + max(...off) * .7) * side, tilt: Math.atan(slope), rough: max(...off) - min(...off) + abs(slope) * 50 + thin * 9 };
}
// The best place near `x` for something that stands on the floor (side 1), on the ceiling (-1) or on both (0), with at least `least` pixels of way. Null when there is none.
function spot(w, x, side, half, room, least, look = 150) {
  let best = null; const sides = side ? [side] : [-1, 1]; for (let d = 0; d <= look; d += 8) for (const q of d ? [x + d, x - d] : [x]) {
    const feet = sides.map(s => footing(w, q, s, half)); if (feet.some((f, i) => f.rough > 34 || abs(f.y - edge(w, q, sides[i])) > 24)) continue; // nor where a crest would hide its foot
    const [a, b] = limits(w, q, room), gap = (b - a) / K; if (gap < least) continue; const cost = feet.reduce((n, f) => n + f.rough * 1.8, 0) + d * .2 + max(0, 465 - gap) * .12; if (!best || cost < best.cost) best = { cost, x: q, feet, up: a, down: b, gap };
  } return best;
}
export function mountRig(w, kind, x, side, phase, i) {
  const m = M[kind], A = M.archive, cold = ['rod', 'cell', 'grip'].includes(kind), plant = kind === 'snap' || kind === 'thorn'; if (kind === 'orbit') { const [a, b] = limits(w, x, m.room), gap = (b - a) / K, r = min(m.r[0], gap * m.r[1]); return gap < 330 ? null : { kind, x, y: (a + b) / 2, side: 1, tilt: 0, d: min(1, gap / 468), r, wide: m.wide * min(1, gap / 468), tall: gap / 2 - r - m.edge, phase, i }; }
  const s = spot(w, x, side, m.foot, m.room || A.room, plant ? 330 : 300); if (!s) return null; const { gap, up, down } = s, { y, tilt } = s.feet[0], o = { kind, x: s.x, y, side, tilt, phase, i }, cap = (side > 0 ? y - up : down - y) / K;
  if (plant) { const P = M.plant; o.long = min(P.reach[0], cap * P.reach[1], cap - P.reach[2]); o.d = min(P.size[0], o.long * P.size[1]); return o.long < P.least ? null : o; }
  if (cold) { o.long = min(A.most, gap - min(A.free[1], gap * A.free[0]), gap * A.part); o.d = min(1, gap / A.whole, o.long / A.tall); return o.long < m.least ? null : o; }
  o.long = min(m.most, cap - min(gap * m.free[0], m.free[1]), m.part ? gap * m.part[0] + m.part[1] : 1e9); o.d = min(1, gap / m.whole, max(m.small[0], o.long / m.small[1])); return o.long < m.least ? null : o;
}
export function mountPress(w, x, clap, phase) {
  const m = clap ? M.clap : M.mill, s = spot(w, x, 0, m.foot, m.room, m.least); if (!s) return null; const gap = min(m.gap[0], s.gap * m.gap[1]), d = min(1, s.gap / 468), [a, b] = s.feet; return { x: s.x, y: (a.y + b.y) / 2, up: a.y, down: b.y, phase, half: m.half * d * K, gap: gap * K, swing: clap ? m.slide * d * K : max(0, min(m.swing[0], gap * m.swing[1], gap - m.swing[2])) * K, clap, mount: { d, feet: s.feet } };
}
export function mountBeam(w, x, more) { const m = M.beam, s = spot(w, x, 0, m.foot, m.room, 300); if (!s) return null; const d = min(1, s.gap / m.whole), [a, b] = s.feet, lip = m.lip * d * K; return { x: s.x, y0: a.y + lip, y1: b.y - lip, ...more, mount: { d, feet: s.feet, lens: min(m.lens[0] * d, s.gap * m.lens[1]) } }; }
export function mountComb(w, x, art, phase) {
  const m = M.comb, piece = art === '11' ? 'espina' : 'mandibula', P = SHAPES[`${art}/${piece}`], [a, b] = limits(w, x, 216), gap = (b - a) / K, g0 = min(1, gap / 440), free = min(gap * m.free[0], m.free[1]) * K, out = []; if (gap < 330) return null;
  for (let j = 0; j < 3; j++) for (const side of [-1, 1]) { const at = x + ((j - 1) * m.gap + m.off * side) * g0 * K, s = footing(w, at, side, 34); if (s.rough > 60) return null; const edge_ = (a + b) / 2 + side * free / 2, far = min(m.most, (s.y - edge_) * side / K), d = min(g0, max(.32, far / 190)), high = (far - m.lip * d) * K; if (far < 90) return null; const lean = (j + (side > 0 ? 1 : 0)) % 2 ? -1 : 1; out.push({ art: `${art}/${piece}`, piece, x: at, y: s.y - side * m.lip * d * K, side, high, wide: high * P.w / P.h, lean, phase: phase + j * m.lag + (side > 0 ? .5 : 0), foot: { y: s.y, tilt: s.tilt, d } }); }
  return out;
}
// A piece of the hull that floats near the floor or the ceiling.
export function mountWreck(w, x, side, i, art) { const m = M.wreck, piece = i % 2 ? 'fragmento' : 'esquirla', P = SHAPES[`${art}/${piece}`], [a, b] = limits(w, x, 175), gap = (b - a) / K; if (gap < 400) return null; const wide = min(m.most, gap * m.share * P.w / P.h, P.w) * K, high = wide * P.h / P.w, far = min(m.edge[0], gap * m.edge[1]) * K; return { art: piece, x, y: side > 0 ? b - far - high / 2 : a + far + high / 2, wide, high, flip: i % 4 > 1, bits: shapeOf(`${art}/${piece}`), float: true }; }
// ── The walls ── Blocks of several tiles that fall whole (lane.js, chip).
function block(w, tiles, hp, more) { const o = { ...more, tiles, hp, most: hp }; for (const i of tiles) w.tileOf.set(i, o); w.blocks.push(o); return o; }
export const raise = (w, o) => { for (const i of o.tiles) { w.tiles[i] = CRACKED; w.hp.set(i, o.hp); } o.up = true; };
export function wallOf(w, x, i, r) {
  const m = M.block, n = m.tiles, cols = i % 2 ? 3 : 2, first = Math.floor(x / TILE) - Math.floor(cols * n / 2), y0 = MID - LANE.half; w.growths.push(x); for (let j = 0; j * n < LANE.half * 2; j++) for (let c = 0; c < cols; c++) {
    if (cols > 2 && c === 2 * (i >> 1 & 1) && r() < m.gaps) continue; const tiles = []; let free = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n && j * n + b < LANE.half * 2; b++) { const tx = first + c * n + a, ty = y0 + j * n + b; tiles.push(ty * MAP_W + tx); if (!solidAt(w, (tx + .5) * TILE, (ty + .5) * TILE)) free++; } if (!free) continue;
    const k = j * cols + c; raise(w, block(w, tiles, GROWTH.hp * m.hold, { x: (first + (c + .5) * n) * TILE, y: (y0 + (j + .5) * n) * TILE, size: n * TILE, k, col: c, seed: r() * 100, look: 'block' }));
  }
}
// A bramble: from the floor to the ceiling, one stretch on another, with the branches that the author grew for his (data/brambles.js). It is not there until it is seen.
export function vineOf(w, x, i, r) {
  const m = M.vine, s = spot(w, x, 1, m.foot, 90, 300, 60); if (!s) return null; const foot = s.feet[0], up = edge(w, s.x, -1), tall = (foot.y - up) / K; let n = 3; while (n < 6 && tall / (n + .1) > m.steps[n]) n++; const d = tall / (n + .1), base = foot.y - .215 * d * K, out = { x: s.x, y: foot.y, tilt: foot.tilt, base, d, n, from: null, blocks: [], i, first: 0 };
  let prev = [s.x, base]; const wave = r() * 6.28, bend = 1.1 + .77 * r(), hp = GROWTH.hp * m.hold; for (let k = 0; k < n; k++) {
    const last = k === n - 1, end = [s.x + sin(bend * k + wave) * m.sway * d * K * (last ? .5 : 1), base - d * (k + 1) * K], gap = prev[1] - end[1], a = Math.atan2(end[0] - prev[0], gap), pic = last ? 'garfio' : (k + i) % 2 ? 'zarza1' : 'zarza0', high = hypot(end[0] - prev[0], gap) / K * (last ? m.tip : m.over), flip = r() < .5 ? -1 : 1, [cx, cy] = { zarza0: [.493, .46], zarza1: [.49, .45], garfio: [.59, .437] }[pic], mid = [(prev[0] + end[0]) / 2, (prev[1] + end[1]) / 2], q = flip * (cx - .5) * high * K, z = (cy - .5) * high * K, sap = [mid[0] + q * cos(a) - z * sin(a), mid[1] + q * sin(a) + z * cos(a)];
    const tiles = []; for (let ty = Math.floor(end[1] / TILE); ty < Math.floor(prev[1] / TILE) || !k && ty * TILE < foot.y; ty++) { if (last && !tiles.length) while (ty * TILE > up - 8) ty--; const f = clamp((prev[1] - (ty + .5) * TILE) / gap, 0, 1), c = Math.floor((prev[0] + (end[0] - prev[0]) * f) / TILE + .5) - 1; for (let e = 0; e < 2; e++) tiles.push(ty * MAP_W + c + e); }
    const o = { ...{ look: 'vine', wall: out, k, pic, from: prev, end, a, high, flip, x: mid[0], y: mid[1], sap, size: d * K, branches: [] }, tiles, hp, most: hp }; for (const t of tiles) w.tileOf.set(t, o); w.blocks.push(o); out.blocks.push(o); prev = end;
    const all = BRAMBLES[last ? 'tip' : 'stem'], set = all[Math.floor(r() * all.length)], turn = r() < .5 ? -1 : 1, kept = []; for (const [at, parent, bx, by, ang, long, f, t0, t1] of set) { if (parent >= 0 && kept[parent] == null) { kept.push(null); continue; } const x0 = sap[0] + bx * turn * d * K, y0 = sap[1] + by * d * K, A = ang * turn, L = long * d * K, x1 = x0 + sin(A) * L, y1 = y0 - cos(A) * L; if ([.5, 1].some(u => solidAt(w, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 3) || solidAt(w, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 3))) { kept.push(null); continue; } kept.push(o.branches.length); o.branches.push({ pic: 'rama' + at, up: parent < 0 ? -1 : kept[parent], x: x0, y: y0, x1, y1, a: A, long: long * d, flip: f * turn, t0: k + t0, t1: k + t1 }); }
  }
  return out;
}
