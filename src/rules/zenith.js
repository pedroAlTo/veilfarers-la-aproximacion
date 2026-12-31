// The way of the stage of the sky city (data/zenith.js): the stretches of the author, one after another, at half the size of his viewer. No drawing here: draw/zenith-show.js puts the same list on the screen.
// Each time of day has first its own four stretches, whole, in an order that depends on the run. What is left, and where the way has to be clear, has the floor of one under the ceiling of another, or under the open sky.
// It gives `items`: every piece, in the order in which they are drawn, in units from the start of the way and from its upper edge; `line`: how far the floor and the ceiling come out, every 5 units; `thin`: where there is nothing behind the edge, or only the walkway; `isles`: what floats; `zones`: from where to where each time of day goes; `tracks`: where a train fits.
import { CITY as C, ZENITH as Z, TRAIN, LANE } from '../data/index.js';
import { rng, shuffle } from './world.js';
import { still } from './strip.js';
const HIGH = LANE.half * 32, LONG = LANE.length * 16, WIDE = C.step * C.k, COL = 5, { max, min, abs, floor, ceil } = Math, read = {}, bytes = s => read[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const tall = o => o.w * Z.pieces[o.n].h / Z.pieces[o.n].w;
const most = (id, side) => max(...bytes(Z.sections[id].out[side])) * 4 * C.k, floating = id => Z.sections[id].items.some(o => o.s === 2);
export function zenith(seed) {
  const r = rng(seed * 613 + 29), count = ceil(LONG / WIDE), hall = floor((LANE.stop * 16 - 700) / WIDE), n = ceil(LONG / COL), any = list => list[floor(r() * list.length)], floors = Z.order.filter(k => most(k, 1) <= C.low[0]), roofs = [...Z.order.filter(k => { const h = most(k, 0); return h > 0 && h <= C.low[1]; }), null], tops = Z.order.filter(k => most(k, 0) > 0);
  const zones = C.moods.map(([mood, from], i) => ({ mood, from: from * WIDE, to: i + 1 < C.moods.length ? C.moods[i + 1][1] * WIDE : count * WIDE, first: from, last: (C.moods[i + 1]?.[1] ?? count) - 1 })), rows = [];
  for (const q of zones) {
    const own = shuffle(Z.order.filter(k => Z.sections[k].mood === q.mood), r); for (let j = q.first; j <= q.last; j++) {
      const x = j * WIDE, end = j >= hall, calm = end || !j || still(x + WIDE / 2, WIDE / 2), was = rows.at(-1), other = (list, old) => { const some = list.filter(k => k !== old); return any(some.length ? some : list); }; if (calm) { rows.push({ j, x, calm, mood: q.mood, ids: [end || !j ? null : other(roofs, was?.ids[0]), other(floors, was?.ids[1])] }); continue; }
      const k = own.shift(); if (k) { rows.push({ j, x, mood: q.mood, ids: [k, k], isle: floating(k) }); continue; } const up = other([...tops, null], was?.ids[0]), down = other(Z.order.filter(k => !floating(k)), was?.ids[1]); rows.push({ j, x, mood: q.mood, ids: [up, down] });
    }
  }
  // The pieces, in units. What floats goes up to where the ship fits over it and under it.
  const items = rows.flatMap(o => [0, 1, 2].flatMap(s => { const id = s === 2 ? o.isle && o.ids[1] : o.ids[s]; return id ? Z.sections[id].items.filter(q => q.s === s).map(q => { const p = { n: q.n, s, layer: q.layer, j: o.j, x: o.x + q.x * C.k, y: s ? HIGH - (C.deep - q.y) * C.k : q.y * C.k, w: q.w * C.k }; if (s === 2) p.y = C.isle[0] + (C.isle[1] - C.isle[0]) * r() - tall(p) / 2; return p; }) : []; }).sort((a, b) => a.layer - b.layer));
  const line = [new Float32Array(n), new Float32Array(n)], thin = [new Uint8Array(n).fill(1), new Uint8Array(n).fill(1)]; for (const o of rows) for (const s of [0, 1]) {
    const id = o.ids[s]; if (!id) continue; const out = bytes(Z.sections[id].out[s]), whole = bytes(Z.sections[id].whole[s]); for (let c = floor(o.x / COL); c < min(n, (o.x + WIDE) / COL); c++) { const u = floor(((c + .5) * COL - o.x) / C.k / 4); if (c < 0 || u < 0 || u > 479) continue; line[s][c] = out[u] * 4 * C.k; thin[s][c] = +(whole[u] < C.bare || line[s][c] < (s ? 30 : 9)); }
  }
  const isles = items.filter(o => o.s === 2).map(o => ({ art: o.n, x: o.x + o.w / 2, y: o.y + tall(o) / 2, wide: o.w, high: tall(o), flip: false, float: true, bits: bytes(Z.pieces[o.n].bits) }));
  for (const o of isles) { const at = [floor((o.x - o.wide / 2) / COL), ceil((o.x + o.wide / 2) / COL)]; let up = 0, down = 0; for (let c = max(0, at[0]); c < min(n, at[1]); c++) { up = max(up, line[0][c]); down = max(down, line[1][c]); } const y = min(HIGH - down - C.around - o.high / 2, max(up + C.around + o.high / 2, o.y)), p = items.find(q => q.s === 2 && abs(q.x + q.w / 2 - o.x) < 1); p.y += y - o.y; o.y = y; }
  return { rows, items, line, thin, isles, zones, tight: [], open: x => { for (let c = floor((x - 40) / COL); c < (x + 330) / COL; c++) if (thin[0][c] === 0) return false; return true; } };
}
// The lines along which a train meets nothing from one edge of the screen to the other, when its right edge is at `x`: [highest, lowest], one or more.
export function tracks({ line, isles }, x, view = 1300) {
  const a = max(0, floor((x - view) / COL)), b = min(line[0].length - 1, floor((x + 240) / COL)); let up = 0, down = 0; for (let c = a; c <= b; c++) { up = max(up, line[0][c]); down = max(down, line[1][c]); } const gap = TRAIN.high / 2 + TRAIN.clear; let free = [[up + gap, HIGH - down - gap]];
  for (const o of isles) if (o.x + o.wide / 2 > x - view && o.x - o.wide / 2 < x + 240) free = free.flatMap(([p, q]) => [[p, min(q, o.y - o.high / 2 - gap)], [max(p, o.y + o.high / 2 + gap), q]]); return free.filter(([p, q]) => q - p > 8);
}
// Where the trains come, from the third stretch to the last one before the boss, none while a ship of the middle is there. `mate`: a second one, in another line.
export function layTrains(whole, n, x0, top, seed) {
  const r = rng(seed * 409 + 7), from = 1500, to = LANE.stop * 16 - 500, all = []; for (let i = 0; i < n; i++) for (let k = 0; k < 60; k++) {
    const x = from + (k < 20 ? (i + .15 + r() * .7) / n : r()) * (to - from); if (LANE.mid.from.some(at => x > at * 16 - 260 && x < at * 16 + TRAIN.quiet) || all.some(o => abs(o.x - x0 - x) < 330)) continue; const free = tracks(whole, x).map(q => q.map(y => y + top)); if (!free.length) continue;
    all.push({ x: x0 + x, free, own: i % TRAIN.seek === TRAIN.seek - 1 ? r() : null, mate: i / n >= TRAIN.pairs && i % 2 === 0, side: r() < .5 ? -1 : 1, by: TRAIN.apart[0] + (TRAIN.apart[1] - TRAIN.apart[0]) * r() }); break;
  } return all.sort((a, b) => a.x - b.x);
}
