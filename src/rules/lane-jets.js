// The nozzles of the forge, that throw a flame from the floor or the ceiling, and the saws of the ice, that turn on their support, half in the ground (data/strip.js). Nothing breaks them. No drawing here.
import { STRIP as S, JET as J, SAW, LANE } from '../data/index.js';
import { emit, clamp } from './game.js';
import { right, strikeShip } from './lane.js';
const K = S.k, C = J.cycle, smooth = z => { const v = clamp(z, 0, 1); return v * v * (3 - 2 * v); };
// How it is now, as in the viewer: `out`, the part of its flame; `hot`, how much its mouth shines; `warn`, from 0 to 1 while its pilot flame grows.
export function jetAt(g, o) {
  let q = (g.lane.t + o.phase) % J.period; if (q < C.wait) return { out: 0, hot: 0, warn: 0 }; q -= C.wait; if (q < C.warn) { const v = q / C.warn; return { out: 0, hot: (.22 + .78 * v) * (.64 - .36 * Math.cos(v * 6 * Math.PI)), warn: v }; } q -= C.warn; if (q < C.light) return { out: smooth(q / C.light), hot: 1, warn: 0 }; q -= C.light; if (q < C.burn) return { out: 1, hot: .87 + .11 * Math.cos(23 * q), warn: 0 }; q -= C.burn;
  if (q < C.out) { const h = 1 - smooth(q / C.out); return { out: h, hot: .23 + .77 * h, warn: 0, going: true }; } return { out: 0, hot: Math.max(0, .23 * (1 - (q - C.out) / C.cool)), warn: 0 };
}
export function burns(g, o, x, y, w = 0, h = 0) { const s = jetAt(g, o); if (s.out < .12) return false; const far = o.long * s.out, d = (o.y - y) * o.side; return d > -h && d < far + h && Math.abs(x - o.x) < (J.half[0] + J.half[1] * o.long / K) * K * (d > far * .8 ? .5 : 1) + w; }
export const sawn = (g, x, y, w = 0, h = 0) => g.world.wheels.some(o => Math.abs(o.x - x) < 90 && Math.max(0, Math.abs(x - o.x) - w) ** 2 + Math.max(0, Math.abs(y - o.y) - h) ** 2 < (o.r * SAW.hurt) ** 2);
export function stepJets(g) {
  const p = g.player; for (const o of g.world.jets) { if (o.x > right(g) + 40 || o.x < p.x - 700) continue; const s = jetAt(g, o), now = s.warn ? 1 : s.out && !s.going ? 2 : 0; if (now !== o.was && o.x < right(g)) { if (now === 1) emit(g, 'jetwarn', { x: o.x, y: o.y }); if (now === 2) emit(g, 'jet', { x: o.x, y: o.y, side: o.side }); } o.was = now; if (burns(g, o, p.x, p.y, 12, 4)) strikeShip(g, LANE.hit.normal, 'jet'); }
  if (g.world.wheels.length && sawn(g, p.x, p.y, 13, 5)) strikeShip(g, LANE.hit.normal, 'saw');
}
