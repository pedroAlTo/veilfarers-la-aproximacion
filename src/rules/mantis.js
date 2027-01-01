// The Precursor Mantis. It stays where it is and turns to face the ship; a beam comes out of each claw, half a turn apart, and they shut on the ship until they are parallel,
// with little room between them; then the whole of it turns. After that it throws itself at the ship, and against a wall it is left bare. Meanwhile a turret on each wall fires, and the four of them hold its shield up.
// Designed by the author. Its numbers are in data/bosses.js; its light, in draw/mantis-show.js; its claws, in draw/limbs.js.
//   `f.head`: where its nose looks. `f.dir` and `f.tilt`: the same for its drawing, that is mirrored so as not to fly on its back. `f.m`: { s, t, open, reach, on }: what it does, since when, how far each beam is from its nose, how far its arms are stretched and how lit the beams are.
import { MANTIS as M, FIGHT } from '../data/index.js';
import { arena, solidAt, MID, TILE } from './world.js';
import { emit, aim, bullet, clamp, phase, maul, turnTo } from './game.js';
import { arriving } from './entrance.js';
const PI = Math.PI, HALF = PI / 2, { cos, sin, abs, min, max, hypot } = Math, BODY = [-140, -95, -50, 0, 50, 95, 135], ease = u => u * u * (3 - 2 * u);
const inward = { top: [0, 1], bottom: [0, -1], left: [1, 0], right: [-1, 0] };
// How far it reaches towards a wall from its middle, as it is turned.
const span = f => [abs(cos(f.head)) * M.reach + abs(sin(f.head)) * 70, abs(sin(f.head)) * M.reach + abs(cos(f.head)) * 70];
// Where each beam comes from and where it goes: its claw hangs from an arm, to one side of its nose.
export function beamsOf(f) {
  const m = f.m; if (!m) return []; const c = cos(f.tilt), s = sin(f.tilt), d = f.dir;
  return [-1, 1].map(q => { const x = 76, y = q * (45 + (M.gap / 2 - 45) * m.reach), u = cos(m.open), v = q * sin(m.open); return { x: f.x + c * d * x - s * y, y: f.y + s * d * x + c * y, a: Math.atan2(s * d * u + c * v, c * d * u - s * v), q }; });
}
// How far a beam goes: up to the wall of the room.
export function reachOf(f, b) { const a = arena(f.region), c = cos(b.a), s = sin(b.a); return max(0, min(abs(c) < 1e-6 ? 1e9 : ((c > 0 ? a.x1 : a.x0) - b.x) / c, abs(s) < 1e-6 ? 1e9 : ((s > 0 ? a.y1 : a.y0) - b.y) / s)) + 10; }
// A turret on each wall. Those of the sides are away from the door.
export function turretsOf(g, f) {
  const a = arena(f.region), cx = (a.x0 + a.x1) / 2, cy = MID * TILE, wait = i => ({ wait: 1.6 + i * M.gun.wait / 4 });
  return [['top', cx, a.y0 + 90], ['right', a.x1 - 90, cy + 190], ['bottom', cx, a.y1 - 90], ['left', a.x0 + 90, cy - 190]].map(([wall, x, y], i) => { const [u, v] = inward[wall]; if (v) x = [0, 60, -60, 120, -120, 180, -180].map(q => cx + q).find(q => !(g.world.decor[f.region] || []).some(d => d.side && Math.abs(d.x - q) < 46 && Math.abs(d.y - y) < 130)) ?? cx; let n = 0; while (n < 88 && !solidAt(g.world, x - u * n, y - v * n)) n++; n -= M.seat; return { wall, x: x - u * n, y: y - v * n, ...wait(i) }; });
}
export function stepTurret(g, f, dt, v, o) { if (o.enter > 0 || (f.wait -= dt) > 0) return; const { gun } = M; f.wait = gun.wait; f.shot = f.t; emit(g, 'battery', { x: f.x, y: f.y }); const [u, w] = inward[f.wall]; for (let i = 0; i < gun.n; i++) bullet(g, f.x + u * 9, f.y + w * 9, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v, 4); }
function pose(f) { const up = f.dir > 0 ? f.head : f.head - PI; f.tilt = Math.atan2(sin(up), cos(up)); f.hull = BODY.map(p => ({ x: f.x + cos(f.head) * p, y: f.y + sin(f.head) * p, r: 34 })); }
const to = (m, s) => { m.s = s; m.t = 0; };
// Against a wall: debris falls from the ceiling, the turret of that wall goes with it, and it is left bare.
function crash(g, f, wall) {
  const a = arena(f.region), [u, v] = inward[wall], p = g.player, at = { x: u ? (u > 0 ? a.x0 : a.x1) : f.x + cos(f.head) * M.reach, y: v ? (v > 0 ? a.y0 : a.y1) : f.y + sin(f.head) * M.reach };
  f.x += u * 12; f.y += v * 12; f.weary = M.stun; emit(g, 'impact', { ...at, wall, x0: a.x0, x1: a.x1, y0: a.y0, y1: a.y1 });
  for (const o of g.foes) if (o.of === f.id && o.wall === wall && !o.gone) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 24, kind: 'plate' }); }
  for (let i = 0; i < M.rocks; i++) { const near = i < 3; g.zones.push({ x: clamp(near ? p.x + (g.rng() - .5) * 260 : a.x0 + 60 + g.rng() * (a.x1 - a.x0 - 120), a.x0 + 30, a.x1 - 30), y: clamp(p.y + (g.rng() - .5) * (near ? 200 : 420), a.y0 + 40, a.y1 - 40), r: 26 + g.rng() * 12, warn: 1.1 + i * .14, t: 0, life: 1.5 + i * .14, look: 'rock', dmg: 18 }); }
}
export function stepMantis(g, f, dt) {
  const m = f.m ||= { s: 'track', t: 0, open: 0, reach: 0, on: 0 }, a = arena(f.region), p = g.mark || g.player; f.head ??= f.dir > 0 ? 0 : PI; phase(g, f);
  if (arriving(g, f, dt)) { f.head = PI; pose(f); return; }
  const want = aim(g, f), follow = v => { f.head = turnTo(f.head, want, v * dt); }, [w, h] = [a.x1 - a.x0, a.y1 - a.y0]; m.t += dt;
  if (m.s === 'back') { // it gets loose and leaves room to turn
    const x = clamp(f.x, a.x0 + min(w / 2, 225), a.x1 - min(w / 2, 225)), y = clamp(f.y, a.y0 + min(h / 2, 225), a.y1 - min(h / 2, 225)), k = 1 - Math.exp(-3 * dt); f.x += (x - f.x) * k; f.y += (y - f.y) * k; follow(M.turn * .6); if (m.t > M.back) to(m, 'track');
  } else if (m.s === 'track') { follow(M.turn); if (m.t > M.track) { to(m, 'charge'); emit(g, 'warn'); } }
  else if (m.s === 'charge') { follow(M.turn); const u = min(1, m.t / M.charge); m.open = HALF * ease(u); m.reach = min(1, u * 2.2); if (u >= 1) { to(m, 'close'); emit(g, 'beams'); } }
  else if (m.s === 'close') { follow(M.follow); m.on = min(1, m.t * 5); m.open = HALF * (1 - ease(min(1, m.t / M.close))); if (m.t > M.close) { to(m, 'sweep'); m.open = 0; m.way = wayOut(g, f, p); } }
  else if (m.s === 'sweep') { const v = min(M.most, M.drift / max(150, hypot(p.x - f.x, p.y - f.y))); f.head += m.way * v * min(1, m.t * 2) * dt; if (m.t > M.sweep) { to(m, 'fade'); } }
  else if (m.s === 'fade') { m.on = max(0, 1 - m.t / M.fade); if (m.t > M.fade) { m.on = 0; to(m, 'aim'); } }
  else if (m.s === 'aim') { m.reach = max(0, 1 - m.t * 2); if (m.t < M.aim - M.lock) follow(M.turn * 1.6); else if (!m.set) { m.set = true; emit(g, 'warn'); } if (m.t > M.aim) { m.set = false; to(m, 'dash'); emit(g, 'lash'); } }
  else if (m.s === 'dash') {
    f.rush = .1; const c = cos(f.head), s = sin(f.head), v = M.dash * min(1, .35 + m.t * 4); f.x += c * v * dt; f.y += s * v * dt; const [q, r] = span(f), wall = c > .02 && f.x + q > a.x1 ? 'right' : c < -.02 && f.x - q < a.x0 ? 'left' : s > .02 && f.y + r > a.y1 ? 'bottom' : s < -.02 && f.y - r < a.y0 ? 'top' : null;
    if (wall) { f.rush = 0; crash(g, f, wall); to(m, 'stun'); }
  } else if (m.s === 'stun' && !(f.weary > 0)) to(m, 'back');
  // It only goes over to its other side when it has nothing lit: a flip swaps its claws.
  if (['back', 'track', 'aim'].includes(m.s) && cos(f.head) * f.dir < -.15) f.dir *= -1;
  pose(f); if (m.on > .5 && ['close', 'sweep'].includes(m.s)) for (const b of beamsOf(f)) { const c = cos(b.a), s = sin(b.a), dx = g.player.x - b.x, dy = g.player.y - b.y, u = dx * c + dy * s; if (u > 0 && u < reachOf(f, b) && abs(dy * c - dx * s) < M.half + 5) maul(g, FIGHT.maul.ray, f.kind); }
}
// The side to turn to: the one with more room where the ship would end up.
function wayOut(g, f, p) { const a = arena(f.region), d = max(150, hypot(p.x - f.x, p.y - f.y)), turn = min(M.most, M.drift / d) * M.sweep, room = q => { const x = f.x + cos(f.head + q * turn) * d, y = f.y + sin(f.head + q * turn) * d; return min(x - a.x0, a.x1 - x, y - a.y0, a.y1 - y); }, l = room(-1), r = room(1); return min(l, r) > 70 ? g.rng() < .5 ? -1 : 1 : l > r ? -1 : 1; }
