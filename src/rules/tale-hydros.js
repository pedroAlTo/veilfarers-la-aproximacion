// Between the fourth chapter and the fifth: Fumes, in the sea of Hydros Prime (rules/lane-sea.js). A side stage with a story over it.
// `S.fuel`: what is left in the box, in showers. Each current that takes the ship costs one, and with none left it is a crash.
import { STAGE, SHIPS, WEAPONS, MODULES, EVOLUTIONS, FUSIONS } from '../data/index.js';
import { HYDROS as T } from '../story/chapter-hydros.js';
import { TILE } from './world.js';
import { SCRIPT } from '../data/lane.js';
import { emit } from './game.js';
import { ground } from './lane-map.js';
import { CY, X0, strikeShip } from './lane.js';
import { say, away } from './tale.js';
import { idle, keep, copy } from './tale-save.js';
import { way, fight, doors, tell } from './tale-way.js';
import { tr } from '../lang/index.js';
// `most`: showers with the box as it was, and with what it left behind in chapter four. `bank`: where the plain of the shells is, in tiles, and where whoever is killed past it starts again.
export const FUEL = { most: [20, 40], tiles: { streams: 46, gauge: 92, bank: 566, pearl: 590, answers: 762 }, near: 74, sink: 3.4 };
const at = FUEL.tiles;
const steps = () => [
  { id: 'half', wait: .4, say: () => [T.half, T.arrive] },
  { id: 'streams', tile: at.streams, say: () => T.streams },
  { id: 'gauge', tile: at.gauge, say: () => T.gauge, then: (g, S) => { S.flags.meter = true; } },
  { id: 'swirl', run: (g, S) => { if (g.lane.x > X0 + (at.bank - 60) * TILE) return true; if (S.flags.swirl && !S.part && idle(g)) tell(g, S, T.swirl, 1); return S.part === 1; } },
  { id: 'bank', tile: at.bank, calm: true, say: () => T.bank },
  { id: 'pearl', tile: at.pearl, calm: true, say: () => T.pearl, then: (g, S) => { S.from = at.pearl; S.store = true; } },
  { id: 'answers', tile: at.answers, mute: true, say: () => T.answers },
  { id: 'boss', run: fight },
  { id: 'after', mute: true, wait: .8, say: () => T.after },
  { id: 'two', mute: true, say: () => T.two },
  { id: 'dropped', mute: true, run: choice },
  { id: 'table', mute: true, wait: 1.2, say: () => T.table },
  { id: 'doors', run: doors(() => [[STAGE.datavault, -6, { chap: 5, way: 'A', call: 'archive' }], [STAGE.garden, 7, { chap: 5, way: 'B', call: 'garden' }]], () => T.ahead) },
];
// What the ship has that is worth most: the highest evolution, or else the highest fusion, weapon or module, but never the gun it was born with.
export function best(g) {
  for (const [kind, table] of [['evolved', EVOLUTIONS], ['fused', FUSIONS], ['weapons', WEAPONS], ['modules', MODULES]]) { const all = Object.entries(g[kind] || {}).filter(([id, n]) => n > 0 && table[id] && !(id in SHIPS[g.ship].start)).sort((a, b) => b[1] - a[1]); if (all.length) return { kind, id: all[0][0], name: table[all[0][0]].name }; } return null;
}
// Down to the light, or out by the gate. The gate only listens: where it leads is said later.
function choice(g, S, dt) {
  const L = g.lane, P = g.places, p = g.player; if (S.part === 2) return true;
  if (!P.light) { const x = L.x - 40; P.light = { x, y: ground(g.world, x, 1) - 14, look: 'beacon', t: 0, on: true }; g.portals.push({ to: STAGE.slipstream, x: L.x + g.view.w * .5, y: CY - 96, leg: g.here, t: 0, mute: true }); emit(g, 'open'); }
  const o = P.light, door = g.portals[0]; g.goal = tr('The light, or the portal'); g.aim = { x: o.x, y: o.y, kind: 'story', other: door }; if (!idle(g)) return false;
  if (S.part === 1) { g.dark = Math.min(1, (g.dark || 0) + dt * .8); o.sink = (o.sink || 0) + dt; p.y = Math.min(p.y + 20 * dt, o.y - 16); if (o.sink < FUEL.sink) return false; o.on = false; tell(g, S, T.down, 2); return false; }
  const went = away(g, o) < FUEL.near, left = !went && door && Math.hypot(door.x - p.x, door.y - p.y) < FUEL.near; if (!went && !left) return false; const n = went ? 1 : -1; S.flags.beacon = went ? 'picked' : 'left'; S.rel('contact', went ? 2 : -1); S.rel('hero', n); S.rel('heroine', -n); g.portals.length = 0;
  if (went) { const b = best(g); if (b) delete g[b.kind][b.id]; emit(g, 'burn', { x: p.x, y: p.y }); S.part = 1; } else tell(g, S, T.up, 2); return false;
}
const setup = {
  // Whoever is killed once the pearl is in starts again from there, with the badges that the ship had.
  enter(g, S) {
    const L = g.lane, p = g.player; S.fuel ??= FUEL.most[S.flags.cousin === 'plugged' ? 1 : 0]; if (!S.from) return;
    const x = X0 + S.from * TILE, by = x - L.x; L.x = x; p.x += by; while (L.next < SCRIPT.length && X0 + SCRIPT[L.next].at * TILE < x + g.view.w + 30) L.next++; if (S.badges) Object.assign(L, copy(S.badges));
  },
  back: () => [T.back1, T.back2, T.back3],
  step(g, S) {
    for (const e of g.events) { if (e.noted) continue; e.noted = true; if (e.type === 'boss') S.best = best({ ...g, ...g.lane?.kept })?.name || ''; if (e.type !== 'current' || g.lane?.done) continue; S.flags.swirl = true; if (S.fuel > 0) { S.fuel--; emit(g, 'shower', { n: S.fuel, noted: true }); } else strikeShip(g, 1, 'current'); }
    if (g.lane?.done) S.fuel = 0; // the fight takes what was left
    if (S.store && idle(g)) { S.store = false; S.badges = copy({ arms: g.lane.arms, gun: g.lane.gun, guard: g.lane.guard }); keep(g); }
    if (S.at !== 'dropped' && g.dark) g.dark = 0;
  },
};
export const hydros = { A: way(steps, setup) };
