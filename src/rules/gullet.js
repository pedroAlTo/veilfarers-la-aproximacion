// The way of the stage of the flesh (data/gullet.js): the stretches of the author, one after another, at half the size of his viewer. No drawing here: draw/gullet-show.js puts the same list on the screen.
// First the stretches as he left them, one after another; then the ceiling of one over the floor of another, in an order that depends on the run. Never turned round: he says that no picture of his is.
// It gives `items`: every piece, in the order in which they are drawn, in units from the start of the way and from its upper edge; `line`: how far the floor and the ceiling come out, every 5 units; `thin`: where something hangs, or there is nothing behind the edge; `deep`: down to where the crest has no hole;
// `hung`: what hangs from the ceiling, that sways and is as solid as the rest (hits); `isles`: what floats; `mouths`: where there is room for a row of teeth; `heart`: the hall of the boss, when it has one.
import { FLESH as F, GULLET as G, LANE } from '../data/index.js';
import { rng, shuffle } from './world.js';
import { still } from './strip.js';
const TILE_ = 16, HIGH = LANE.half * TILE_ * 2, WIDE = F.step * F.k, HALL = F.step * F.hall, COL = 5, RAD = Math.PI / 180, { sin, cos, max, min, abs, floor, ceil, round } = Math;
const read = {}, bytes = s => read[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0)), clamp = (v, a, b) => max(a, min(b, v));
const START = LANE.stop * TILE_ - HALL / 2 - ceil((LANE.stop * TILE_ - HALL / 2) / WIDE) * WIDE; // the hall has the stop of the screen in its middle
export const tall = o => o.w * G.pieces[o.n].h / G.pieces[o.n].w;
// How it is turned at a moment, in radians, and how much larger what beats is.
export const swing = (o, t) => o.way === 'sway' ? o.tilt + (F.sway[0][0] * sin((t + o.phase) * F.sway[0][1]) + F.sway[1][0] * sin((t + o.phase) * F.sway[1][1])) * RAD : o.tilt;
export const pulse = t => max(0, cos(t * F.pulse)) ** 12 + .52 * max(0, cos(t * F.pulse - 1.42)) ** 24;
export const grown = (o, t) => o.way === 'beat' ? 1 + F.beat * pulse(t + o.phase) : 1;
// Whether something that hangs is at a point of the way, now. `t`: the clock of the stage.
export function hits(o, x, y, t) {
  if (y < o.y || abs(x - o.x) > o.far) return false; if (o.at !== t) { const a = swing(o, t); o.at = t; o.c = cos(a); o.s = sin(a); } const dx = x - o.x, dy = y - o.y, h = o.high, v = (dy * o.c - dx * o.s) / h, r = floor(v * 64); if (r < 0 || r > 63) return false;
  const rows = o.rows, u = ((dx * o.c + dy * o.s) / o.w + .5) * 254; return u >= rows[r * 2] && u <= rows[r * 2 + 1] && rows[r * 2 + 1] > 0;
}
export const inHung = (L, x, y) => { const list = L.hung.bins[floor((x - L.x0) / 80)]; if (!list) return false; for (const o of list) if (hits(o, x - L.x0, y - L.top, L.t || 0)) return true; return false; };
export function gullet(theme, seed) {
  const r = rng(seed * 769 + 41), first = theme.id === '03', heart = !!theme.heart, order = G.order.filter(k => k !== G.arena.section).concat('09'), count = ceil((LANE.length * TILE_ - START) / WIDE) + 1, atHall = round((LANE.stop * TILE_ - HALL / 2 - START) / WIDE), n = ceil(LANE.length * TILE_ / COL), rows = [], own = k => k === '05';
  // Its way, stretch by stretch: [ceiling, floor]. The one with something in the middle keeps both.
  const pairs = first ? order.map(k => [k, k]) : [[G.order[0], G.order[0]]]; while (pairs.length < count) { const up = shuffle(order, r), down = shuffle(order, r); for (const [i, k] of up.entries()) { const last = pairs.at(-1), below = own(k) ? k : own(down[i]) ? down[(i + 1) % down.length] : down[i]; if (k !== last[0] && below !== last[1]) pairs.push([k, below]); } }
  const X = j => START + j * WIDE; for (let j = 0; j < count; j++) { const x = X(j); if (heart && (j === atHall + 1)) continue; rows.push({ j, x, ids: pairs[j], hall: heart && j === atHall, low: j > atHall || !heart && j >= atHall - 1 }); }
  // The mouths: each one under a stretch where nothing hangs.
  const free = rows.filter(o => o.j > 1 && o.j < atHall - 1 && !o.low && !own(o.ids[0]) && !still(o.x + WIDE / 2, WIDE / 2)), mouths = []; for (let i = 0, m = theme.has.teeth; i < m && free.length; i++) { const goal = (i + .5) / m * atHall, k = free.reduce((a, b) => abs(b.j - goal) < abs(a.j - goal) ? b : a); k.bare = true; mouths.push(k.x + WIDE / 2); const near = free.filter(o => abs(o.j - k.j) > 1); free.splice(0, free.length, ...near.length ? near : free.filter(o => o !== k)); }
  // The pieces of one stretch, in units.
  const lay = o => {
    if (o.hall) return stretch(o, G.sections[G.arena.section], [0, 1, 2], F.hall); const [a, b] = o.ids, up = G.sections[a], down = G.sections[b]; return [...stretch(o, up, [0], F.k), ...stretch(o, down, [1], F.k), ...stretch(o, up, [2], F.k)];
  };
  function stretch(row, S, sides, k) {
    const out = []; for (const [i, q] of S.items.entries()) {
      if (!sides.includes(q.s)) continue; const P = G.pieces[q.n], o = { n: q.n, s: q.s, layer: q.layer, x: row.x + q.x * k, y: q.s === 1 ? HIGH - (F.deep - q.y) * k : q.s ? HIGH / 2 : q.y * k, w: q.w * k, tilt: (q.tilt || 0) * RAD, way: q.way || '', phase: q.phase || 0, j: row.j, i, base: F.base.includes(q.n), hung: !!P.rows, heart: row.hall && i === G.arena.heart };
      o.eyes = S.eyes.filter(e => e.of === i).map(e => ({ skin: e.skin, u: e.u, v: e.v, d: e.w * k, roll: e.roll * RAD, phase: e.phase })); if (!row.hall && !fit(row, o)) continue; out.push(o);
    } return out;
  }
  const size = (o, k) => { o.w *= k; for (const e of o.eyes) e.d *= k; };
  // Smaller, deeper or not there, where the way has to be clear.
  function fit(row, o) {
    const calm = row.low || still(o.x, 60), high = tall(o); if (!calm && !row.bare) return true; if (o.s === 2) return false; if ((o.hung || F.holes.includes(o.n)) && row.bare && !calm) return false; if (o.base) { if (!calm) size(o, min(F.gums, G.pieces[o.n].w * F.most / o.w)); else if (high > F.low[0]) o.y += (o.s ? 1 : -1) * (high - F.low[0]); return true; }
    const most = o.hung ? F.low[1] : calm ? F.low[0] : F.bare, k = most / high; if (k < 1) { if (k < F.least) return false; size(o, k); } return true;
  }
  let items = rows.flatMap(lay); const L = F.large;
  for (const o of rows) { if (o.hall || o.low || o.bare || still(o.x + WIDE / 2, WIDE / 2)) continue; const all = items.filter(q => q.j === o.j), isle = all.find(q => q.s === 2); if (isle) size(isle, min(L.island, G.pieces[isle.n].w * F.most / isle.w)); if (r() > L.share) continue; const some = all.filter(q => L.of.includes(q.n)); if (!some.length) continue; const q = some[floor(r() * some.length)], k = min(L.by[0] + (L.by[1] - L.by[0]) * r(), G.pieces[q.n].w * F.most / q.w); if (k > 1) { size(q, k); q.large = k; } }
  // What hides where two of them meet.
  const joints = []; for (const o of rows) for (const q of G.joints) { const k = o.hall ? F.hall : F.k, low = o.low || still(o.x, 60), y = q.s ? HIGH - (F.deep - q.y) * k : q.y * k, piece = { n: q.n, s: q.s, layer: 5, x: o.x + q.x * k, y, w: q.w * k, tilt: 0, way: '', phase: 0, j: o.j, i: 99, base: true, eyes: [] }; if (low && !o.hall) piece.y += (q.s ? 1 : -1) * max(0, tall(piece) - F.low[0]); joints.push(piece); if (o.hall) joints.push({ ...piece, x: piece.x + HALL, j: o.j + 1 }); }
  // ── Where that leaves the floor and the ceiling ──
  const line = [new Float32Array(n), new Float32Array(n)], hang = new Float32Array(n), thin = [new Uint8Array(n), new Uint8Array(n)], deep = [new Float32Array(n), new Float32Array(n)];
  const each = (from, to, f) => { for (let c = max(0, floor(from / COL)); c < min(n, to / COL); c++) f(c, (c + .5) * COL); };
  function outline(skip) {
    for (const s of [0, 1]) line[s].fill(0); hang.fill(0); for (const o of [...items, ...joints]) {
      if (o.s === 2 || o === skip) continue; const P = G.pieces[o.n], h = tall(o); if (!o.hung) { const out = bytes(P.out), sunk = o.s ? o.y - HIGH : -o.y; each(o.x - o.w / 2, o.x + o.w / 2, (c, x) => { const v = out[clamp(floor(((x - o.x) / o.w + .5) * 96), 0, 95)]; if (v) line[o.s][c] = max(line[o.s][c], v / 255 * h - sunk); }); continue; }
      const rows = bytes(P.rows), far = o.way ? 4.1 * RAD : 0; for (let v = 0; v < 64; v++) { if (!rows[v * 2 + 1]) continue; const d = (v + .5) / 64 * h; for (const a of [o.tilt - far, o.tilt, o.tilt + far]) { const [p, q] = [rows[v * 2], rows[v * 2 + 1]].map(u => (u / 254 - .5) * o.w), y = o.y + d * cos(a), x = o.x - d * sin(a); each(x + p - 2, x + q + 2, c => { hang[c] = max(hang[c], y); }); } }
    }
  }
  // Where there is not enough room, what is largest there goes back.
  outline(); const isles = () => items.filter(o => o.s === 2), room = c => HIGH - max(line[0][c], hang[c]) - line[1][c];
  for (let k = 0; k < 60; k++) {
    let worst = null, less = 0; for (let c = 0; c < n; c++) { const x = (c + .5) * COL; if (heart && abs(x - LANE.stop * TILE_) < HALL / 2) continue; let lack = F.room - room(c); for (const o of isles()) if (abs(x - o.x) < o.w / 2) lack = max(lack, F.around - (o.y - tall(o) / 2 - max(line[0][c], hang[c])), F.around - (HIGH - line[1][c] - o.y - tall(o) / 2)); if (lack > less) { less = lack; worst = x; } }
    if (worst == null) break; const near = items.filter(o => !o.base && abs(o.x - worst) < o.w / 2 + tall(o) * abs(sin(o.tilt)) + 14).sort((a, b) => tall(b) - tall(a))[0]; if (!near) break; size(near, .9); outline();
  }
  // `under`: the floor that is left when the heart is gone.
  const core = items.find(o => o.heart); let under = null; if (core) { outline(core); under = line[1].map(v => max(v, 6)); outline(); }
  // Where there is a hole under the crest, nothing can stand: its foot would be seen through it.
  const runs = [[], []]; for (const o of [...items, ...joints]) { if (o.s === 2 || o.hung) continue; const P = G.pieces[o.n], h = tall(o), out = bytes(P.out), low = bytes(P.from), sunk = o.s ? o.y - HIGH : -o.y; each(o.x - o.w / 2, o.x + o.w / 2, (c, x) => { const u = clamp(floor(((x - o.x) / o.w + .5) * 96), 0, 95); if (out[u]) (runs[o.s][c] ||= []).push([low[u] / 255 * h - sunk, out[u] / 255 * h - sunk]); }); }
  for (const s of [0, 1]) for (let c = 0; c < n; c++) { let y = line[s][c]; for (let more = true; more;) { more = false; for (const [a, b] of runs[s][c] || []) if (b >= y - 5 && a < y - .1) { y = a; more = true; } } deep[s][c] = max(0, y); if (y > 6 && line[s][c] - y < F.crest) thin[s][c] = 1; }
  for (let c = 0; c < n; c++) { if (hang[c] > line[0][c] + 3) thin[0][c] = 1; for (const s of [0, 1]) { if (line[s][c] < 9) thin[s][c] = 1; line[s][c] = max(line[s][c], 6); } }
  const hung = items.filter(o => o.hung).map(o => Object.assign(o, { high: tall(o), rows: bytes(G.pieces[o.n].rows) })), bins = []; for (const o of hung) { o.far = max(...[-4.2, 0, 4.2].map(a => abs(sin(o.tilt + (o.way ? a : 0) * RAD)))) * o.high + o.w; for (let b = floor((o.x - o.far) / 80); b <= floor((o.x + o.far) / 80); b++) if (b >= 0) (bins[b] ||= []).push(o); }
  hung.bins = bins; items = [...items.map((o, i) => [o, i]).sort(([a, i], [b, k]) => a.layer - b.layer || a.j - b.j || i - k).map(q => q[0]), ...joints]; const top = isles().map(o => ({ art: o.n, x: o.x, y: o.y, wide: o.w, high: tall(o), flip: false, float: true, bits: bytes(G.pieces[o.n].bits) }));
  return { rows, items, line, thin, deep, hung, isles: top, mouths, tight: [], heart: heart ? { x: LANE.stop * TILE_ - HALL / 2, k: F.hall, at: core.x, wide: core.w, under } : null };
}
