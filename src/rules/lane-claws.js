// The hook and the magnet of the scrapyard (data/strip.js). Nothing breaks them. No drawing here.
// The hook waits, turned to the ship; it opens and aims, does not turn any more, and is shot from the floor or the ceiling. If it catches the ship, the blow does nothing, but it winds its chain back and takes the ship to crash against the wall.
// Who pushes the other way holds on, dragged little by little, and in a while it lets go.
import { CLAW as C, MAGNET as M, LANE } from '../data/index.js';
import { solidAt } from './world.js';
import { emit, clamp } from './game.js';
import { right, left, strikeShip } from './lane.js';
const HEAD = C.head * C.k, PALM = C.palm * C.k, BASE = C.base * C.k;
// A point at `d` units from its axis, along the chain. At rest it hangs from the ceiling, or stands on the floor.
export const along = (o, d) => [o.x + Math.sin(o.a) * d, o.y - o.side * Math.cos(o.a) * d];
export const jaw = o => along(o, BASE + o.len + PALM); // where it holds the ship
const resting = o => C.rest[o.side > 0 ? 1 : 0] * C.link * C.k;
// The angle, from its rest, to look at a point.
const facing = (o, x, y) => clamp(Math.atan2(x - o.x, Math.max(1, (o.y - y) * o.side)), -C.turn, C.turn);
const put = (o, s) => { o.s = s; o.t = 0; }, drop = (g, o, slip) => { if (g.lane.caught === o) g.lane.caught = null; put(o, 'reel'); o.ready = slip ? C.spare + 1 : C.wait; g.lane.spare = C.spare; };
export function stepClaw(g, o, dt, real) {
  const L = g.lane, p = g.player, near = o.x < right(g) + 20 && o.x > left(g) - 60; o.t += dt; if (!near && o.s === 'rest') return; const calm = Math.sin(L.t * 1.7 + o.phase) * (o.side < 0 ? .09 : .04), free = !(L.down > 0) && !L.done && !(L.ward > 0) && !(L.spare > 0) && !(p.inv > 0);
  if (o.s === 'rest') { o.a += (calm - o.a) * Math.min(1, dt * 5); o.open += (.2 - o.open) * Math.min(1, dt * 4); o.ready -= dt; const d = o.x - p.x; if (o.ready <= 0 && !L.caught && !(L.down > 0) && !L.done && d > C.near[0] && d < C.near[1]) { put(o, 'aim'); emit(g, 'clawaim', { x: o.x, y: o.y, side: o.side }); } return; }
  if (o.s === 'aim') { // it leads the ship only by what the screen moves: who moves, leaves its line
    o.open += (1 - o.open) * Math.min(1, dt * 7); const d = Math.hypot(p.x - o.x, p.y - o.y); if (o.t < C.aim - C.lock) o.a += clamp(facing(o, p.x + L.scroll * (C.lock + d / C.v), p.y) - o.a, -4.4 * dt, 4.4 * dt); if (o.t >= C.aim) { put(o, 'fly'); emit(g, 'clawshot', { x: o.x, y: o.y, side: o.side }); } return; }
  if (o.s === 'fly') {
    o.len += C.v * dt; const [x, y] = jaw(o), [u, v] = along(o, BASE + o.len + HEAD); if (free && !L.caught && Math.abs(x - p.x) < C.r[0] && Math.abs(y - p.y) < C.r[1]) { put(o, 'hold'); o.strain = 0; o.age = 0; L.caught = o; emit(g, 'clawgrab', { x, y }); return; }
    if (o.len > C.reach || solidAt(g.world, u, v)) { if (o.len <= C.reach) emit(g, 'clawmiss', { x: u, y: v }); drop(g, o); L.spare = 0; } return; }
  if (o.s === 'hold') { // where it is, the ship says (`dragged`)
    if (L.caught !== o || L.down > 0 || L.done) { drop(g, o); return; } o.age += real; const dx = p.x - o.x, dy = (o.y - p.y) * o.side, d = Math.hypot(dx, dy); o.a = Math.atan2(dx, dy); o.len = d - BASE - PALM; o.open += (.08 + .5 * o.strain - o.open) * Math.min(1, dt * 12); if (o.strain >= 1) { drop(g, o, true); emit(g, 'clawslip', { x: p.x, y: p.y }); } else if (o.len > C.reach + 90) drop(g, o, true); return; }
  // It winds its chain back.
  o.open += (.45 - o.open) * Math.min(1, dt * 5); o.len += clamp(resting(o) - o.len, -C.back * dt, C.back * dt); if (Math.abs(o.len - resting(o)) < 1) put(o, 'rest');
}
// What the hook does to who it holds, for the direction (x, y) in which the ship pushes: how much of its speed is left, and how fast it is dragged.
export function dragged(g, x, y, dt) {
  const o = g.lane.caught; if (!o) return null; const p = g.player, dx = o.x - p.x, dy = o.y + o.side * 14 - p.y, d = Math.hypot(dx, dy) || 1, away = clamp(-(x * dx + y * dy) / d, 0, 1), eff = away > .3 ? away : 0; o.effort = eff; o.strain = Math.max(0, o.strain + (eff ? eff / C.free : -C.tired) * dt); const v = Math.min(C.most, C.pull + C.more * o.age) * (1 - eff) + C.grip * eff; return { slow: C.slow, x: dx / d * v, y: dy / d * v };
}
// The ship has hit the ground: whatever held it has done its work.
export const crashed = g => { const o = g.lane.caught; if (o) { drop(g, o); emit(g, 'clawslam', { x: g.player.x, y: g.player.y, side: o.side }); } };
// How far down the magnet is, from 0 to 1.
const ease = u => .5 - .5 * Math.cos(Math.PI * u);
export const lowered = (g, o) => { const q = (g.lane.t + o.phase) % M.cycle; return q < M.down[0] ? 0 : q < M.down[1] ? ease((q - M.down[0]) / (M.down[1] - M.down[0])) : q < M.up[0] ? 1 : q < M.up[1] ? ease((M.up[1] - q) / (M.up[1] - M.up[0])) : 0; };
export const magnetAt = (g, o) => o.y + lowered(g, o) * o.low; // the upper edge of its drum
const touching = (g, o, x, y, w, h) => { const top = magnetAt(g, o), d = Math.abs(x - o.x); if (d > M.half + w) return false; if (d < M.cable + w && y > o.y - 30 && y < top + 10) return true; const v = (y - top) / M.high; return v > -h / M.high && v < 1 + h / M.high && d < w + M.half * (v < .3 ? .55 + 1.5 * Math.max(0, v) : v > .75 ? 1 - (v - .75) * 1.5 : 1); };
export const magnetic = (g, x, y, w = 0, h = 0) => g.world.magnets.some(o => touching(g, o, x, y, w, h));
// Whether something small hits the iron of a hook.
export const clawed = (g, x, y) => g.world.claws.some(o => { if (o.s === 'hold' || Math.abs(o.x - x) > 460) return false; const [u, v] = along(o, BASE + o.len + 32); return Math.abs(u - x) < 17 && Math.abs(v - y) < 22; });
export function stepClaws(g, dt, real) {
  const L = g.lane, p = g.player; L.spare = Math.max(0, (L.spare || 0) - real); if (L.caught && !g.world.claws.includes(L.caught)) L.caught = null; for (const o of g.world.claws) stepClaw(g, o, dt, real); for (const o of g.world.magnets) { const q = (L.t + o.phase) % M.cycle - M.down[0]; if (q >= 0 && q < dt && Math.abs(o.x - L.x) < g.view.w) emit(g, 'magnetdown', { x: o.x, y: o.y }); } if (magnetic(g, p.x, p.y, 14, 5)) strikeShip(g, LANE.hit.normal, 'magnet');
}
