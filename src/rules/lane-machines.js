// The machines of the Slipstream, all made of the pieces of each place: cannons that aim, saws, pistons, serpents and presses.
// `think`: what it does. `bumps`: whether it touches the ship. Their numbers are in data/lane.js; how they look, in draw/lane-show.js.
import { LANE, AIMER, PISTON, SERPENT, PRESS, RIGS, FLIERS, MODULE } from '../data/index.js';
import { TILE, LANE_X } from './world.js';
import { emit, clamp } from './game.js';
import { ground, seat } from './lane-map.js';
import { moveIce, touchesIce } from './lane-ice.js';
import { moveTooth, touchesTooth } from './lane-teeth.js';
import { stepColumns } from './lane-columns.js';
import { stepClaws } from './lane-claws.js';
import { stepJets } from './lane-jets.js';
import { moveStalk, grazes } from './lane-stalks.js';
import { RIG, pressEdges, stepVines } from './lane-mounts.js';
import { BUBBLE } from './lane-sea.js';
import { add, right, left, strikeShip } from './lane.js';
import { aimAt, fresh, height } from './cannon.js';
import { shine } from './echoes.js';
const X0 = LANE_X * TILE, A = AIMER, near = (x, y, p, r) => Math.abs(x - p.x) < r + 13 && Math.abs(y - p.y) < r + 5;
export const rigOf = g => RIGS[g.lane.theme.art];
// Puts a cannon on the floor (side 1) or on the ceiling, near `x`.
export function place(g, role, x, side, more = {}, reach = []) {
  const [w, , px] = rigOf(g).base, s = seat(g.world, x, side, reach[0], reach[1], Math.max(px, w - px) * A.scale), up = height(rigOf(g), A.scale);
  return add(g, role, s.x + Math.sin(s.tilt) * up, s.y - side * Math.cos(s.tilt) * up, { ...fresh(side), tilt: s.tilt, ...more }); }
const span = (f, k) => { const u = (f.t + f.phase) % k.period; return u < k.warn ? [u / k.warn, 0] : [null, (u - k.warn) / (k.period - k.warn)]; };
export const MACHINE = {
  // It turns after the ship, draws its line, stops turning, and fires.
  aimer: {
    think(g, f, dt) { const p = g.player, armed = f.x < right(g) - 6 && f.x > left(g) + 6 && Math.hypot(p.x - f.x, p.y - f.y) < A.reach && (p.y - f.y) * f.side < 34; if (aimAt(g, f, dt, A, rigOf(g), p, armed, ['warn', 'ray'])) strikeShip(g, LANE.hit.strong, 'aimer'); f.trace = null; if (f.ray && g.world.lane.mirrors) { const [x, y] = f.ray, way = shine(g, f, dt, x, y, f.a, A.reach, { hot: f.hot, w: A.r, why: 'aimer' }); f.ray[2] = Math.hypot(way[1][0] - x, way[1][1] - y); if (way.length > 2) f.trace = way; } },
    bumps: (f, p) => near(f.x, f.y + f.side * 7, p, 10),
  },
  saw: { think(g, f) { const m = (f.up + f.down) / 2, d = Math.max(20, (f.down - f.up) / 2 - 38), a = f.t * 1.5 + f.phase; f.x = f.x0 + Math.cos(a) * 34; f.y = m + Math.sin(a) * d; }, bumps: (f, p) => near(f.x, f.y, p, 27) },
  // Thrown by a boss: it crosses the hall.
  disc: { think(g, f, dt) { f.x -= 150 * dt; f.y = f.y0 + Math.sin(f.t * 1.9 + f.phase) * f.wide; if (f.x < left(g) - 60) f.gone = true; }, bumps: (f, p) => near(f.x, f.y, p, 26) },
  // It shines in the ground, comes out at once and goes back slowly. Its stem hurts too.
  piston: {
    think(g, f) { const [warn, u] = span(f, PISTON), was = f.warn; f.warn = warn; if (was == null && warn != null && f.x < right(g)) emit(g, 'warn'); f.out = warn != null ? 0 : clamp(Math.min(u * 7, (1 - u) * 2.1), 0, 1); f.root = f.side > 0 ? f.down : f.up; f.y = f.root + f.side * 34 - f.side * f.out * ((f.down - f.up) * PISTON.high + 34); },
    bumps: (f, p) => f.out > .05 && (near(f.x, f.y, p, 26) || Math.abs(p.x - f.x) < PISTON.stem + 13 && (p.y - f.y) * f.side > 0),
  },
  // A chain that comes out of the ground and looks for the ship. Only its head can be hurt.
  serpent: {
    think(g, f, dt) {
      const [warn, u] = span(f, SERPENT), was = f.warn; f.warn = warn; if (was == null && warn != null && f.x0 < right(g)) emit(g, 'ember', { x: f.x0, y: f.side > 0 ? f.down : f.up, side: f.side }); const grow = f.out = warn != null ? 0 : clamp(Math.min(u * 3.4, (1 - u) * 4), 0, 1), S = SERPENT, root = f.side > 0 ? f.down : f.up, n = S.parts, long = Math.min(S.long, (f.down - f.up) * .86); f.aim = (f.aim || 0) + (clamp((g.player.x - f.x0) / 260, -1, 1) - (f.aim || 0)) * Math.min(1, dt * 1.4);
      f.body = []; for (let i = 0; i <= Math.round(n * grow); i++) { const a = i / n; f.body.push([f.x0 + f.aim * 120 * a * a + Math.sin(f.t * 2.4 - a * 5) * S.sway * a, root + f.side * 12 - f.side * (long * a + Math.cos(f.t * 2.9 + a * 6) * 14 * a)]); } [f.x, f.y] = f.body.at(-1); if (!grow) f.y += f.side * 30;
    },
    bumps: (f, p) => f.out > .05 && f.body.some(([x, y], i) => near(x, y, p, i === f.body.length - 1 ? 21 : 12)),
  },
  rig: RIG,
  // The connector of the honeycomb stage (lane-stalks.js).
  icicle: { think: moveIce, bumps: (f, p) => touchesIce(f, p.x, p.y, 13, 5) },
  tooth: { think: moveTooth, bumps: (f, p) => !!f.s && touchesTooth(f, p.x, p.y, 12, 4) },
  bubble: BUBBLE,
  stalk: { think: moveStalk, bumps: (f, p) => grazes(f, p.x, p.y, 13, 5) },
};
export const pressAt = (g, o) => o.y + Math.sin(g.lane.t * 1.25 + o.phase) * PRESS.swing;
export const pressed = (g, x, y, w = 0, h = 0) => g.world.presses.some(o => { if (Math.abs(o.x - x) >= (o.half || PRESS.half) + w) return false; const [a, b] = pressEdges(g, o); return y - h < a || y + h > b; });
// How high the fire of an edge is, at a point.
export const flame = (x, t) => 15 + 6 * Math.sin(x * .088 + t * 4) + 4 * Math.cos(x * .226 - t * 8) + 4 * Math.sin(x * .458 + t * 11);
export const burning = (g, x, y) => g.world.heat.some(([i, side]) => i === Math.floor((x - X0) / MODULE.wide) && (ground(g.world, x, side) - y) * side < flame(x, g.lane.t) + 5);
export function stepThings(g, dt = 0, pace = 1) {
  const L = g.lane, p = g.player, w = g.world; while (w.machines.length && w.machines[0].x < right(g) + (w.machines[0].role === 'stalk' ? 260 : 90)) { const m = w.machines.shift(); add(g, m.role, m.x, m.up == null ? m.y : (m.up + m.down) / 2, { ...m, x0: m.x, ...(FLIERS[m.role].shaped ? { y0: m.y } : {}) }); } for (const o of w.cores) if (!o.out && o.x < right(g) + 40) { o.out = true; g.items.push({ x: o.x, y: o.y, kind: 'core', value: 1, t: 0, lane: true, still: true }); }
  stepColumns(g); if (w.vines.length) stepVines(g); if (w.jets.length || w.wheels.length) stepJets(g); if (w.claws.length || w.magnets.length) stepClaws(g, dt * pace, dt); if (pressed(g, p.x, p.y, 15, 7)) strikeShip(g, LANE.hit.normal, 'press'); if (w.heat.length && burning(g, p.x, p.y)) strikeShip(g, LANE.hit.minor, 'heat');
  for (const o of w.gates) if (!o.used && Math.hypot(o.x - p.x, o.y - p.y) < 40) { o.used = true; L.ward = 3.5; p.inv = Math.max(p.inv, 3.5); L.charge = 1; g.credits += 10; emit(g, 'jump', { x: o.x, y: o.y }); }
}
