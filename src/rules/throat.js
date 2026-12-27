// The long throat (data/throat.js): how it is dug, and the bite that follows the ship along it. Its teeth are those of the map (lane-teeth.js), placed by snares-map.js.
import { THROAT as T } from '../data/index.js';
import { TILE, REGION_W, MID, EMPTY, SOLID, MAP_W } from './world.js';
const soft = u => { const k = Math.max(0, Math.min(1, u)); return k * k * (3 - 2 * k); };
// The middle of the way, and half of its height, in tiles from the start of the region.
export const middle = x => MID + T.sway.reduce((y, [a, k]) => y + a * Math.sin((x - T.from) * k), 0) * soft((x - T.from) / T.calm) * soft((T.to - x) / T.calm);
const half = x => T.half + (T.wide - T.half) * Math.max(soft((T.from - 4 - x) / 7), soft((x - T.to - 3) / 7));
export function bore(w, region) { const X0 = region * REGION_W, end = T.to + T.out + 9; for (let x = 4; x < end; x++) { const m = middle(x), h = half(x) - Math.max(0, x - end + 5, 9 - x) ** 1.5; for (let y = Math.round(m - h); y < m + h; y++) if (w.tiles[y * MAP_W + X0 + x] === SOLID) w.tiles[y * MAP_W + X0 + x] = EMPTY; } }
export const wayOut = leg => ({ x: (leg * REGION_W + T.to + T.out) * TILE, y: MID * TILE });
// `front`: up to where the teeth have shut; null until the ship is in. `lead`: how far ahead of it they already tremble. `speed`: that of the ship, and `pace`, that of the clock of the teeth.
export function chase(g, dt, tunnel, speed, pace) {
  const B = g.snares, p = g.player, from = (g.here * REGION_W + T.from) * TILE; if (!tunnel) { B.front = null; return; } const v = speed * T.share; B.lead = v / pace;
  if (B.front == null) { if (p.x < from) return; B.front = from - T.lead; } B.front = Math.max(B.front, Math.min(p.x, B.front + v * dt));
}
