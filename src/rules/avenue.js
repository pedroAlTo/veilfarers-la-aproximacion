// The avenue of the eclipse: its districts, one after the other, and the line of its ground. Numbers in data/avenue.js; how it looks, in draw/avenue.js.
import { AVENUE as V, MODULE, LANE } from '../data/index.js';
import { rng, shuffle } from './world.js';
const CELL = 5, OFF = LANE.half * 32 * (1 - V.size * 2);
// Where a height of the viewer is, in units from the upper edge of the way.
export const down = y => OFF + y * V.size;
// Where each part of a district begins, in pixels: street, arches, stairs, square, stairs down, and its end.
export const partsOf = (o, u) => { const v = u + V.run, w = v + o.n * V.bay, s = V.stairs[o.level], q = w + s, r = q + V.plaza; return [u, v, w, q, r, r + s]; };
export function avenue(seed) {
  // All of them, and then again in another order, while they fit before the gates.
  const r = rng(seed * 6151 + 23), end = V.gate * MODULE.step / V.size, zones = []; let u = 0; for (let n = 0; n < 3; n++) for (const o of shuffle([...V.districts], r)) { const at = partsOf(o, u); if (at[5] > end - V.door || zones.at(-1)?.parts === o.parts) continue; zones.push({ ...o, at, high: V.street - V.rise[o.level] }); u = at[5]; }
  // `line`: the points where the ground turns; it comes from behind the edge of the screen, and its last stretch is the street that leads to the gates.
  const line = [[-V.before, V.street], ...zones.flatMap(({ at: [, , w, q, r, e], high }) => high === V.street ? [] : [[w, V.street], [q, high], [r, high], [e, V.street]]), [end, V.street], [end + V.steps, V.floor]];
  const street = new Float32Array(Math.ceil((end + V.steps) * V.size / CELL)); let k = 0; for (let i = 0; i < street.length; i++) { const x = (i + .5) * CELL / V.size; while (k < line.length - 2 && x > line[k + 1][0]) k++; const [x0, y0] = line[k], [x1, y1] = line[k + 1]; street[i] = down(y0 + (y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0)))); }
  return { zones, line, end, last: u, street, gate: V.gate };
}
