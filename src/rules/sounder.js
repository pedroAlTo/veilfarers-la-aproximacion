// The Echo Sounder (data/amps.js): what a region hides is marked when the ship passes near it, and it stays marked. It marks the wall that breaks, not what is behind,
// and the whole wall even if it does not show its cracks. Drawn in draw/sounder-show.js.
import { echoReach } from '../data/index.js';
import { TILE, MAP_W } from './world.js';
import { emit } from './game.js';
// The middle of the wall that leads to a room.
export const wallOf = q => { let x = 0, y = 0; for (const i of q.plug) { x += i % MAP_W + .5; y += Math.floor(i / MAP_W) + .5; } return { x: x / q.plug.length * TILE, y: y / q.plug.length * TILE }; };
// The walls that can be broken now: the first one of each secret, and the next one as soon as its room is open.
export const walls = g => g.world.secrets.flatMap(s => s.region === g.here ? s.rooms.filter((q, n) => !q.open && (!n || s.rooms[n - 1].open)) : []);
export function stepSounder(g) {
  const reach = echoReach(g.amps.amp_echo || 0); if (!reach || g.lane || g.den) return; const p = g.player, hears = (o, x, y) => { if (o.sounded || Math.hypot(x - p.x, y - p.y) > reach) return; o.sounded = true; emit(g, 'sounded', { x, y }); };
  for (const q of walls(g)) { const { x, y } = wallOf(q); hears(q, x, y); } for (const o of g.items) if (o.secret && !o.gone && o.region === g.here) hears(o, o.x, o.y);
}
