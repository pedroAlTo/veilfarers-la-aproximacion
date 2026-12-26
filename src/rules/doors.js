// The doors of a region and what opens each one: an access pass that has to be found, a console, the guard in front of
// it, or, for the gate of the arena, the missions. Where they are is in rules/layout.js.
import { DOOR } from '../data/index.js';
import { TILE, MID, HALL, REGION_W, arena, unlock, lock } from './world.js';
import { COLS, CELL_W, CELL_H } from './layout.js';
import { emit, boss } from './game.js';
const away = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// The shut door that something is behind, or undefined.
export const lockOf = (g, o) => g.world.doors.find(d => !d.open && d.cell >= 0 && d.region === g.here && Math.abs(o.x / TILE - d.region * REGION_W - 2 - (d.cell % COLS + .5) * CELL_W) < CELL_W / 2 && Math.abs(o.y / TILE - MID - (Math.floor(d.cell / COLS) - 2) * CELL_H) < CELL_H / 2);
// Where to go first when what is wanted is behind a door.
export function keyTo(g, o) {
  const d = lockOf(g, o); if (!d) return null; const at = q => q && { x: q.x, y: q.y, kind: d.kind, of: q };
  if (d.kind === 'pass') return g.pass === d.region ? { ...d.front, kind: 'door', of: d } : at(g.items.find(q => q.kind === 'pass')); if (d.kind === 'console') return at(g.items.find(q => q.kind === 'console' && q.door === d.id)); return at(g.foes.find(f => f.door === d.id && !f.gone));
}
function open(g, d) { unlock(g.world, d); emit(g, 'door', { x: d.x, y: d.y, kind: d.kind }); }
// The room of a boss shuts behind the ship and opens again when the boss falls. Not that of Bastion IX: it is a gate itself.
function sealed(g, d, dt) {
  const p = g.player, a = arena(d.lair ?? d.region), foe = p.x > a.x0 + 50 && p.y > a.y0 && p.y < a.y1 && (d.lair || g.bossOf[g.here] === 1) && boss(g);
  if (!d.seal && foe && foe.kind !== 'bastion' && d.open) { lock(g.world, d); d.seal = true; d.shut = 0; emit(g, 'seal', { x: d.x, y: d.y }); }
  if (!d.seal) return false; d.shut = Math.min(1, d.shut + dt / DOOR.slam); if (d.shut === 1 && !d.met) { d.met = true; emit(g, 'clank', { x: d.x, y: d.y }); }
  if (!foe) { d.seal = d.met = false; d.gone = 1; unlock(g.world, d); emit(g, 'unseal', { x: d.x, y: d.y }); } return d.seal;
}
export function stepDoors(g, dt) {
  for (const d of g.world.doors) {
    if (d.region !== g.here) continue; if (d.gone > 0) d.gone = Math.max(0, d.gone - dt / DOOR.slide); if ((d.kind === 'arena' || d.lair) && sealed(g, d, dt) || d.lair) continue; if (d.open) { d.u = Math.min(1, d.u + dt / DOOR.slide); continue; } const near = away(d, g.player) < DOOR.near;
    // If the ship is ever inside with the gate shut, it opens: nobody is locked in.
    if (d.kind === 'arena' ? g.beacons[g.here] >= 3 || g.bossOf[g.here] || g.player.x > arena(d.region).x0 + 60 && Math.abs(g.player.y - d.y) < (HALL + 1) * TILE : d.kind === 'guard' ? !g.foes.some(f => f.door === d.id && !f.gone) : d.kind === 'pass' && near && g.pass === g.here) open(g, d);
    else if (near && !(d.told > g.time)) { d.told = g.time + DOOR.tell; emit(g, d.kind === 'arena' ? 'locked' : 'shut', { x: d.x, y: d.y, kind: d.kind, left: 3 - g.beacons[g.here], mission: g.missions[g.here] }); }
  }
}
// The pass is picked up by touching it. The console needs the ship near it for a while. True when the item is one of them.
export function doorItem(g, o, dt) {
  const d = away(o, g.player); if (o.kind === 'pass') { if (d < DOOR.touch) { o.gone = true; g.pass = g.here; emit(g, 'pass', { x: o.x, y: o.y }); } return true; }
  if (o.kind !== 'console') return false; if (o.lit) return true; o.near = d < DOOR.reach; o.charge = o.near ? (o.charge || 0) + dt / DOOR.time : Math.max(0, (o.charge || 0) - dt * .2); if (o.charge >= 1) { o.lit = true; open(g, g.world.doors.find(q => q.id === o.door)); } return true;
}
