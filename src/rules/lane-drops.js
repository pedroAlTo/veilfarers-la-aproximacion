// The drops of honey that the tentacles of the honeycomb stage spit: they take no life, they leave the ship covered in honey, slow for a while. Numbers in data/stalks.js (`spit`).
import { STALK } from '../data/index.js';
import { emit } from './game.js';
import { left, right } from './lane.js';
import { solidAt } from './world.js';
const Q = STALK.spit;
export function spit(g, x, y) { const p = g.player, a = Math.atan2(p.y - y, p.x - x); ((g.lane || g.snares).drops ||= []).push({ x, y, vx: Math.cos(a) * Q.v, vy: Math.sin(a) * Q.v, r: Q.r, t: 0 }); emit(g, 'spit', { x, y }); }
export function stepDrops(g, dt) {
  const L = g.lane || g.snares, p = g.player; if (!L.drops?.length) return;
  for (const o of L.drops) { o.t += dt; if (o.hit) { if (o.hit === 'ship') { o.x = p.x; o.y = p.y; } if (o.t > .45) o.gone = true; continue; } o.x += o.vx * dt; o.y += o.vy * dt; if (o.t > 5 || o.x < left(g) - 30 || o.x > right(g) + 60) { o.gone = true; continue; } const on = !(L.down > 0) && Math.hypot(o.x - p.x, (o.y - p.y) * 1.3) < o.r + 9; if (!on && !solidAt(g.world, o.x, o.y)) continue; o.hit = on ? 'ship' : 'ground'; o.t = 0; if (on) p.mire = p.mired = Math.max(p.mire || 0, Q.secs); emit(g, 'splash', { x: o.x, y: o.y, hit: on }); }
  if (L.drops.some(o => o.gone)) L.drops = L.drops.filter(o => !o.gone);
}
