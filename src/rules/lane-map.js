// The way of the Slipstream, after the last region of the map: a long corridor of four parts. No drawing here.
// It is open space, a rock canyon, asteroids, the hall of a gunship, a fortress of gates and the hall of the boss.
import { LANE } from '../data/lane.js';
import { TILE, MAP_W, MAP_H, MID, LANE_X, SOLID, EMPTY, CRACKED } from './world.js';
export const FIRST = 150, CANYON = 326, FORT = [520, 716];
const { length, half } = LANE;
// How thick the ceiling and the floor are in each column.
function walls(x) {
  if (x > FIRST && x < CANYON) { const u = Math.min(1, (x - FIRST) / 14, (CANYON - x) / 14), up = 3.4 + Math.sin(x * .11) * 2.6 + Math.sin(x * .31) * 1.1, down = 3.4 + Math.sin(x * .09 + 2) * 2.8 + Math.sin(x * .27 + 1) * 1.2; return [Math.round(up * u), Math.round(down * u)]; }
  if (x >= FORT[0] && x < FORT[1]) return [2, 2]; return [1, 1];
}
export const PILLARS = Array.from({ length: 8 }, (_, i) => ({ x: FORT[0] + 14 + i * 24, y: [-4, 5, 0, -6, 6, 0, -5, 4][i], shut: i === 2 || i === 5 })); // `y`: middle of its gap
export function buildLane(w, region, seed = 1) {
  const { tiles, mat, back, hp } = w; for (let x = 0; x < length; x++) {
    const [a, b] = walls(x), steel = x >= FORT[0] - 4 && x < FORT[1] + 4; for (let y = 0; y < MAP_H; y++) { const i = y * MAP_W + LANE_X + x, q = y - MID; mat[i] = steel ? 0 : 1; back[i] = 0; hp.delete(i); tiles[i] = q < -half + a || q >= half - b ? SOLID : EMPTY; if (steel && tiles[i] === EMPTY && x >= FORT[0] && x < FORT[1]) back[i] = (x % 12 < 5 && (y - MID + 40) % 9 < 2) ? 2 : 1; }
  }
  for (const p of PILLARS) for (let k = 0; k < 4; k++) for (let y = MID - half; y < MID + half; y++) { const i = y * MAP_W + LANE_X + p.x + k, off = Math.abs(y + .5 - MID - p.y); if (off > 5.5) tiles[i] = SOLID; else if (p.shut && (k === 1 || k === 2)) { tiles[i] = CRACKED; hp.set(i, 20); } }
  // Beams that go on and off, between the pillars.
  PILLARS.forEach((p, i) => { if (i % 2) w.traps.push({ x: (LANE_X + p.x + 13.5) * TILE, y0: (MID - half + 2) * TILE, y1: (MID + half - 2) * TILE, region, phase: (seed * .37 + i * .29) % 1 }); });
  const decor = []; for (let x = 8, n = seed; x < length - 8; x += 9, n++) { const m = x >= FORT[0] && x < FORT[1] ? '01' : '02', side = n % 3 ? 1 : -1, flat = [0, 1, 2, 3].every(k => walls(x + k)[side > 0 ? 1 : 0] === walls(x)[side > 0 ? 1 : 0]), t = walls(x)[side > 0 ? 1 : 0]; if (!flat || PILLARS.some(p => x > p.x - 4 && x < p.x + 5)) continue; decor.push({ kind: `p${m}_${1 + n % 4}${side > 0 ? 's' : 'h'}`, x: (LANE_X + x + 2) * TILE, y: (side > 0 ? MID + half - t : MID - half + t) * TILE, side, region, phase: n * .37 % 1 }); }
  w.decor[region] = decor; w.version++;
}
export const across = x => Math.floor(x / TILE) - LANE_X;
