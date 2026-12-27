// The obstacles of the Slipstream in the normal maps: the same rules (lane-teeth.js, lane-stalks.js, lane-ice.js, lane-columns.js), for a ship that comes from any side. They are not enemies: no weapon looks for them and they count for nothing. To be caught by one is a heavy blow; to brush against one that is still hurts as the beams of the map do.
// They go at the pace of the ship, and do not always act (SNARE.pace and SNARE.wake). Where they stand, in snares-map.js. `g.snares.drops`: the honey in the air.
import { SNARE as Q, COLUMN } from '../data/index.js';
import { emit, hurt, maul, stats } from './game.js';
import { rng, shuffle } from './world.js';
import { tempo } from './tempo.js';
import { grade, home } from './routes.js';
import { moveTooth, touchesTooth, hitTooth } from './lane-teeth.js';
import { moveStalk, grazes, sever } from './lane-stalks.js';
import { moveIce, touchesIce, hitIce } from './lane-ice.js';
import { columnAt, scorches } from './lane-columns.js';
import { stepDrops } from './lane-drops.js';
import { chase } from './throat.js';
const MOVE = { tooth: moveTooth, stalk: moveStalk, icicle: moveIce, column: (g, v) => { const s = columnAt(g, v), now = !s ? 0 : s.thick ? 2 : 1; if (now && now !== v.was) emit(g, now === 1 ? 'columnwarn' : 'column', { x: v.x, y: v.y, side: v.side }); v.was = now; } };
const TOUCH = { tooth: (g, f, x, y, w, h) => !!f.s && touchesTooth(f, x, y, w, h), stalk: (g, f, x, y, w, h) => !!f.bend && grazes(f, x, y, w, h), icicle: (g, f, x, y, w, h) => !!f.s && touchesIce(f, x, y, w, h), column: scorches };
const HIT = { tooth: hitTooth, stalk: (g, f, dmg, q) => sever(g, f, q), icicle: hitIce };
// Whether it is catching the ship, or only there: a mouth that shuts, a tentacle that goes for it, what falls, a column alight.
const CATCH = { tooth: f => f.s === 'snap' || f.s === 'up' && f.old < Q.shut, stalk: f => !!f.hunt, icicle: f => f.s === 'fall' || f.s === 'apart', column: () => true };
// Those near the ship.
export const snaresNear = (g, m = Q.far) => { const p = g.player; return (g.world.snares || []).filter(f => f.region === g.here && Math.abs(f.x0 - p.x) < g.view.w + m && Math.abs(f.y0 - p.y) < g.view.h + m); };
// Whether a mouth or a tentacle is in the mood this time: all the teeth of a mouth together. `off`: seconds without the ship near.
function minds(g, dt) {
  const B = g.snares, p = g.player, W = Q.wake, seen = new Set(); for (const f of g.world.snares) {
    if (f.region !== g.here || f.firm || f.role !== 'stalk' && !(f.role === 'tooth' && f.trap)) continue; const key = `${f.region} ${f.role === 'tooth' ? 'mouth' + f.mouth : f.x0}`, near = Math.hypot(f.x0 - p.x, f.y0 - p.y) < W.away[f.role]; let m = B.moods[key];
    if (near && !m) { B.dice ||= rng(g.seed * 7331 + 41); const bag = B.bags[f.role]?.length ? B.bags[f.role] : B.bags[f.role] = shuffle(Array.from({ length: W.bag }, (_, i) => i < W.bag * W.share), B.dice); m = B.moods[key] = { on: bag.pop(), off: 0 }; } if (!m) { f.calm = false; continue; } f.calm = !m.on; if (near) m.off = 0, seen.add(key); }
  for (const key in B.moods) if (!seen.has(key) && (B.moods[key].off += dt) > W.secs) delete B.moods[key];
}
export function stepSnares(g, dt) {
  if (!g.world.snares?.length) return; const p = g.player, B = g.snares, pace = tempo(stats(g).speed, Q.pace.full, Q.pace.least); B.t += dt * pace; chase(g, dt, home(g).tunnel, stats(g).speed, pace); minds(g, dt); stepDrops(g, dt); B.near = snaresNear(g); B.rest = Math.max(0, (B.rest || 0) - dt);
  for (const f of B.near) {
    f.t += dt; f.flash = Math.max(0, f.flash - dt); f.away = 0; if (!g.lane) f.free = true; f.pace = pace; MOVE[f.role](g, f, dt * pace); if (!B.rest && p.inv <= 0 && g.state === 'play' && TOUCH[f.role](g, f, p.x, p.y, 12, 4)) if (CATCH[f.role](f)) { if (maul(g, Q.grab, 'snare')) B.rest = Q.rest; } else hurt(g, Q.dmg[0] + grade(g) * Q.dmg[1], 'trap');
  }
  // What fell hangs again after a while, out of sight.
  for (const f of g.world.snares) if (f.role === 'icicle' && f.s === 'bare' && !B.near.includes(f) && (f.away += dt) > Q.heal) { Object.assign(f, { s: 'hang', drop: 0, v: 0, hp: f.maxHp, bits: null, away: 0, stay: f.fate === 'stay' }); }
}
// Whether a blow does something to it. Teeth that are down let it through, as the ground does not; and inside a boss there are none.
const solid = f => HIT[f.role] && (f.role !== 'tooth' || f.s === 'up'), all = g => g.den ? [] : g.snares.near.filter(solid);
// A shot. True when it stops there.
export function stopsShot(g, q) { if (g.den) return false; for (const f of g.snares.near) if (solid(f) && TOUCH[f.role](g, f, q.x, q.y, q.r, q.r) && HIT[f.role](g, f, q.dmg, q)) return true; return false; }
// An explosion, a pulse: everything it reaches.
export function rattle(g, x, y, r, dmg) { for (const f of all(g)) if (TOUCH[f.role](g, f, x, y, r, r)) HIT[f.role](g, f, dmg, { x, y, r }); }
// A beam of light: each one it crosses, once.
export function rake(g, x, y, len, r, dmg) { for (const f of all(g)) for (let d = 0; d <= Math.abs(len); d += 8) { const u = x + Math.sign(len) * d; if (TOUCH[f.role](g, f, u, y, r, r)) { HIT[f.role](g, f, dmg, { x: u, y, r }); break; } } }
// What turns round the ship: now and then.
export function graze(g, x, y, r, dmg) { for (const f of all(g)) if (!(f.t < f.pearled) && TOUCH[f.role](g, f, x, y, r, r)) { f.pearled = f.t + .4; HIT[f.role](g, f, dmg, { x, y, r }); } }
// Whether something of this size would touch one at a point.
export const snared = (g, x, y, w, h) => g.snares.near.some(f => TOUCH[f.role](g, f, x, y, w, h));
