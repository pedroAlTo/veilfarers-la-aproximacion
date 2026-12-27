// The columns of energy of the temple: they come out of the floor and of the ceiling, and nothing breaks them. Numbers in data/teeth.js.
import { COLUMN as C, LANE, SNARE } from '../data/index.js';
import { emit } from './game.js';
import { right, strikeShip } from './lane.js';
// How it is now: null when there is nothing; `warn` from 0 to 1 while only its foot shines; and then the part of its height that is out and how thick it is.
// In a normal map the three of a place light up together or not at all, each time round (`turn`: when each one goes, of its place `spot`).
const lit = (g, v, t) => { let n = Math.imul(g.seed + v.spot * 977 + Math.floor(t / C.period + v.turn) * 7919, 2654435761); n = Math.imul(n ^ n >>> 15, 2246822519); return ((n ^ n >>> 13) >>> 0) / 4294967296 < SNARE.wake.share; };
export function columnAt(g, v) {
  if (v.spot != null && !g.lane && !lit(g, v, g.snares.t)) return null;
  let t = ((g.lane?.t ?? g.snares.t) + v.phase * C.period) % C.period; if (t < C.warn) return { warn: t / C.warn, out: 0, thick: 0 }; if ((t -= C.warn) < C.rise) return { out: t / C.rise, thick: 1 }; if ((t -= C.rise) < C.hold) return { out: 1, thick: 1 }; if ((t -= C.hold) < C.fall) return { out: 1, thick: 1 - t / C.fall }; return null;
}
export const scorches = (g, v, x, y, w = 0, h = 0) => { const s = columnAt(g, v); return !!s && s.thick > .35 && Math.abs(x - v.x) < C.half * s.thick + w && (v.y - y) * v.side < v.high * s.out + h; };
export function stepColumns(g) {
  const p = g.player; for (const v of g.world.columns) { if (v.x > right(g) + 40 || v.x < p.x - 700) continue; const s = columnAt(g, v), now = !s ? 0 : s.thick ? 2 : 1; if (now !== v.was && v.x < right(g)) { if (now === 1) emit(g, 'columnwarn', { x: v.x, y: v.y }); if (now === 2) emit(g, 'column', { x: v.x, y: v.y, side: v.side }); } v.was = now; if (scorches(g, v, p.x, p.y, 12, 4)) strikeShip(g, LANE.hit.normal, 'column'); }
}
