// The doors of a region and what opens each one: an access pass that has to be found, a console, the guard in front of
// it, or, for the gate of the arena, the missions. Where they are is in rules/layout.js.
import { DOOR } from '../data/index.js';
import { TILE, MID, REGION_W, arena, unlock } from './world.js';
import { COLS, CELL_W, CELL_H } from './layout.js';
import { emit } from './game.js';
const away = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// The shut door that something is behind, or undefined.
export const lockOf = (g, o) => g.world.doors.find(d => !d.open && d.cell >= 0 && d.region === g.here && Math.abs(o.x / TILE - d.region * REGION_W - 2 - (d.cell % COLS + .5) * CELL_W) < CELL_W / 2 && Math.abs(o.y / TILE - MID - (Math.floor(d.cell / COLS) - 2) * CELL_H) < CELL_H / 2);
// Where to go first when what is wanted is behind a door.
export function keyTo(g, o) {
  const d = lockOf(g, o); if (!d) return null; const at = q => q && { x: q.x, y: q.y, kind: d.kind, of: q };
  if (d.kind === 'pass') return g.pass === d.region ? { ...d.front, kind: 'door', of: d } : at(g.items.find(q => q.kind === 'pass')); if (d.kind === 'console') return at(g.items.find(q => q.kind === 'console' && q.door === d.id)); return at(g.foes.find(f => f.door === d.id && !f.gone));
}
function open(g, d) { unlock(g.world, d); emit(g, 'door', { x: d.x, y: d.y, kind: d.kind }); }
export function stepDoors(g, dt) {
  for (const d of g.world.doors) {
    if (d.region !== g.here) continue; if (d.open) { d.u = Math.min(1, d.u + dt / DOOR.slide); continue; } const near = away(d, g.player) < DOOR.near;
    // If the ship is ever inside with the gate shut, it opens: nobody is locked in.
    if (d.kind === 'arena' ? g.beacons[g.here] >= 3 || g.bossOf[g.here] || g.player.x > arena(d.region).x0 + 60 : d.kind === 'guard' ? !g.foes.some(f => f.door === d.id && !f.gone) : d.kind === 'pass' && near && g.pass === g.here) open(g, d);
    else if (near && !(d.told > g.time)) { d.told = g.time + DOOR.tell; emit(g, d.kind === 'arena' ? 'locked' : 'shut', { x: d.x, y: d.y, kind: d.kind, left: 3 - g.beacons[g.here], mission: g.missions[g.here] }); }
  }
}
// The pass is picked up by touching it. The console needs the ship near it for a while. True when the item is one of them.
export function doorItem(g, o, dt) {
  const d = away(o, g.player); if (o.kind === 'pass') { if (d < DOOR.touch) { o.gone = true; g.pass = g.here; emit(g, 'pass', { x: o.x, y: o.y }); } return true; }
  if (o.kind !== 'console') return false; if (o.lit) return true; o.near = d < DOOR.reach; o.charge = o.near ? (o.charge || 0) + dt / DOOR.time : Math.max(0, (o.charge || 0) - dt * .2); if (o.charge >= 1) { o.lit = true; open(g, g.world.doors.find(q => q.id === o.door)); } return true;
}
