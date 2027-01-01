// The arrows at the edge of the screen: they help whoever is lost, without leading by the hand.
// `lost`: seconds without completing anything of what has to be done before the way is shown. `beyond`: how far past the edge a treasure is noticed.
// In the story mode what comes next is always one place, and its way is shown from the beginning. `ahead`: how many steps of it, and `again`: seconds before it is looked for again when the walls have changed.
import { TILE, REGION_W, MAP_H, flow, arrives } from './world.js';
export const GUIDE = { lost: 300, beyond: [420, 260], ahead: 20, again: 1.5 };
const TREASURE = new Set(['chest', 'relic', 'jewel', 'scale', 'hulk']);
// How much of the region is done. Only going up counts: a pod that falls is no progress.
const done = g => g.bossOf[g.here] * 1e4 + g.round[g.here] * 1e3 + g.beacons[g.here] * 100 + (g.cargo || 0) * 10 + (g.load ? 1 : 0);
export function stepGuide(g) { const w = g.way ||= { here: -1, done: 0, since: 0 }, now = done(g); if (g.here !== w.here || now > w.done) w.since = g.time; w.here = g.here; w.done = now; }
export const lost = g => !!g.way && (!!g.tale || g.time - g.way.since >= GUIDE.lost);
// The nearest treasure that is just outside the picture, or null.
export function treasure(g, inSight = () => false) {
  const p = g.player, [w, h] = GUIDE.beyond; let best = null, far = Infinity;
  for (const o of g.items) { if (!TREASURE.has(o.kind) && !o.pod || o.gone || o.shown != null || inSight(o)) continue; const x = Math.abs(o.x - p.x), y = Math.abs(o.y - p.y), d = Math.hypot(x, y); if (x < g.view.w + w && y < g.view.h + h && d < far && (o.region ?? g.here) === g.here) { best = o; far = d; } }
  return best;
}
// The way to a place by where the ship can go: a point of it a little farther on, and how long it is. `n`: which one it is, when there are two.
export function route(g, o, n = 0) {
  const p = g.player, w = g.world, tx = Math.floor(o.x / TILE), ty = Math.floor(o.y / TILE), all = g.roads ||= [], R = all[n] ||= {}, key = tx + ',' + ty, straight = { x: o.x, y: o.y, far: Math.hypot(o.x - p.x, o.y - p.y) };
  if (R.key !== key || R.version !== w.version && !(g.time < R.next)) { const moved = R.key && R.key !== key && g.time < R.next; if (!moved) { R.key = key; R.version = w.version; R.next = g.time + GUIDE.again; R.map = flow(w, tx, ty, REGION_W, MAP_H, R.map); } }
  if (!arrives(R.map, p.x, p.y)) return straight; const f = R.map, at = (a, b) => a < 0 || b < 0 || a >= f.W || b >= f.H ? -1 : f.dist[b * f.W + a]; let x = Math.floor(p.x / TILE) - f.x0, y = Math.floor(p.y / TILE) - f.y0; const left = at(x, y); if (left <= GUIDE.ahead) return straight;
  for (let i = 0, d = left; i < GUIDE.ahead; i++, d--) { const go = [[1, 0], [0, 1], [-1, 0], [0, -1]].find(([a, b]) => at(x + a, y + b) === d - 1); if (!go) break; x += go[0]; y += go[1]; } return { x: (x + f.x0 + .5) * TILE, y: (y + f.y0 + .5) * TILE, far: Math.max(straight.far, left * TILE) };
}
