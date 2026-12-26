// Inside a boss. The Trench swallows the ship (belly.js); into the hangar of the Iron Goliath it goes by itself (hold.js).
// While the ship is inside, `g.den` holds everything and the world outside waits. What is solid there is the line of its walls (`world.inside`), so shots and blasts meet it as they meet any wall.
//   `s`: 'gulp' (it is dark), 'in', 'spit' (on the way out). `x`, `y`: corner of the picture. `by`: the boss. `foe`: what has to be broken. `life`: what is left of it, from 1 to 0. `won`: it broke.
import { DEN, FAIR } from '../data/index.js';
import { arena, slide, MID, TILE } from './world.js';
import { spawn, emit, clamp, stats, crash, stepWeapons } from './game.js';
import { habits, stepPower } from './powers.js';
import { stepFusions } from './fusions.js';
import { ail } from './arsenal.js';
import { BELLY } from './belly.js';
import { tempo } from './tempo.js';
import { HOLD } from './hold.js';
const { sin, cos, max, min, hypot, abs, sign, exp } = Math, placeOf = b => b.kind === 'hangar' ? HOLD : BELLY, KEPT = ['foes', 'bullets', 'lashes', 'zones', 'rays', 'shards', 'items', 'allies', 'shots', 'lines', 'beams'], [W, H] = DEN.size; // the place, by a function: these files need each other
// `at`: where the ship is drawn to in the dark.
export function goIn(g, f, kind, at) { g.den = { kind, s: 'gulp', t: 0, by: f, phase: f.phase || 1, at }; }
function enter(g) {
  const b = g.den, P = placeOf(b), a = arena(b.by.region), p = g.player; b.kept = Object.fromEntries(KEPT.map(k => [k, g[k]])); for (const k of KEPT) g[k] = []; g.pull = 0;
  Object.assign(b, { s: 'in', t: 0, x: (a.x0 + a.x1) / 2 - W / 2, y: MID * TILE - H / 2, life: 1, hit: 0, store: 0 }); g.world.inside = (x, y) => P.wall(b, x - b.x, y - b.y); b.foe = spawn(g, 'organ', 0, 0, { plain: true, region: b.by.region }); b.foe.hp = b.foe.maxHp = b.foe.seen = 1e9;
  const [x, y] = P.start(g, b); Object.assign(p, { x: b.x + x, y: b.y + y, vx: 0, vy: 0, kx: 0, ky: 0, dir: 1, turn: 0, inv: 1.2 }); p.trail.length = 0; g.options = []; g.decoy = null; emit(g, 'inside', { kind: b.kind, x: p.x, y: p.y });
}
// What the boss loses goes down with the life of what is inside, blow by blow. `P.cost`: when it is not the common part.
function toll(b, P) { const f = b.by, owed = (P.cost?.(b) ?? P.share) * (1 - max(0, b.life)), n = owed - (b.paid || 0); if (n > 0) { b.paid = owed; f.hp = max(f.maxHp * 1e-5, f.hp - f.maxHp * n); } }
// Out again. `won`: what was inside is broken, and the boss pays for it.
export function leave(g) {
  const b = g.den, f = b.by, p = g.player, a = arena(f.region), P = placeOf(b); for (const k of KEPT) g[k] = b.kept[k]; g.bullets = []; g.lashes = []; g.world.inside = null; b.foe.shy = false; g.den = null; g.decoy = null; g.options = []; p.trail.length = 0;
  Object.assign(p, { x: clamp(f.x + f.dir * P.out[0], a.x0 + 60, a.x1 - 60), y: clamp(f.y + P.out[1], a.y0 + 60, a.y1 - 60), dir: -f.dir, turn: 0, vx: f.dir * 120, vy: 0, kx: f.dir * 520, ky: P.out[1] > 60 ? 160 : -60, inv: 1.6 }); g.flowWait = 0;
  toll(b, P); f.flash = .3; P.after(g, b, f); if (b.won) emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); emit(g, 'spat', { kind: b.kind, x: p.x, y: p.y, won: !!b.won, own: !!b.own });
}
// Everything pushes towards the way out.
export function eject(g, won, own = false) { const b = g.den, p = g.player; Object.assign(b, { s: 'spit', out: 0, won, own, from: [p.x, p.y] }); b.foe.gone = won; g.foes = []; g.shots = []; g.bullets = []; emit(g, 'retch', { kind: b.kind, x: won ? b.foe.x : p.x, y: won ? b.foe.y : p.y, won, own }); }
// One step. The world outside does not move.
export function stepDen(g, input, dt) {
  const b = g.den, p = g.player, P = placeOf(b); const late = dt * (g.tempo = tempo(stats(g).speed, FAIR.map)); b.t += b.s === 'in' ? late : dt; p.inv = max(0, p.inv - dt); p.mauled = max(0, (p.mauled || 0) - dt); p.sore = max(0, (p.sore || 0) - dt); p.scraped = max(0, (p.scraped || 0) - dt);
  if (b.s === 'gulp') { const k = 1 - exp(-9 * dt); if (b.at) { p.x += (b.at.x - p.x) * k; p.y += (b.at.y - p.y) * k; } if (b.t > DEN.dark) enter(g); return; }
  if (b.s === 'in' && !b.still) b.rise = (b.rise || 0) + late; b.u = b.s === 'in' ? min(1, (b.rise || 0) / P.hold[b.phase - 1]) : b.u; // `still`: what rises, waits
  if (b.s === 'spit') { b.out += dt; const v = min(1, b.out / 1.15), x = b.x + P.exit[0], y = b.y + P.exit[1]; p.x = b.from[0] + (x - b.from[0]) * v * v; p.y = b.from[1] + (y - b.from[1]) * Math.sqrt(v) - sin(v * 3.1416) * 14; p.dir = -1; p.inv = 1; P.calm?.(g, b, dt); if (b.out > DEN.out) leave(g); return; }
  // The ship hovers: there is no room to cruise.
  const s = stats(g); let ix = input.x || 0, iy = input.y || 0; const l = hypot(ix, iy); if (l > 1) { ix /= l; iy /= l; } g.steer = [ix, iy]; if (abs(ix) > .3 && sign(ix) !== p.dir) { p.dir = sign(ix); emit(g, 'turn'); }
  const k = 1 - exp(-13 * dt), fade = exp(-7 * dt); p.vx += (ix * s.speed - p.vx) * k; p.vy += (iy * s.speed - p.vy) * k; p.kx *= fade; p.ky *= fade; const mx = p.vx + p.kx, my = p.vy + p.ky; p.hitWall = slide(g.world, p, mx * dt, my * dt, 15, 7); if (p.hitWall && (abs(p.vx) > 12 || abs(p.vy) > 12)) crash(g, p.hitWall, mx, my);
  P.keep(b, p); const o = b.foe; Object.assign(o, P.place(b)); o.t += dt; o.flash -= dt; o.pearl -= dt; o.frozen = o.snag = 0; stepWeapons(g, dt); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); ail(g, dt); if (g.state !== 'play') return;
  // How hard it is hit matters between two bounds: nobody skips this, and nobody is left in here for being weak.
  const raw = b.guard ? 0 : o.seen - o.hp, [least, most] = b.phase > 2 && P.last || P.life; o.hp = o.seen = 1e9; o.gone = false; if (raw > 0) { b.hit = .35; b.store = min(1 / least, b.store + raw / (b.by.maxHp * P.share)); } if (b.guard) b.hit = b.store = 0; if ((b.hit -= dt) > 0) { const n = clamp(b.store, dt / most, dt / least); b.store = max(0, b.store - n); b.life -= n; toll(b, P); }
  if (b.life <= 0) { eject(g, true); return; } P.step(g, b, late, s, raw > 0); for (const key of ['foes', 'shots', 'lines', 'beams', 'bullets', 'items', 'shards']) if (g[key].some(q => q.gone)) g[key] = g[key].filter(q => !q.gone);
}
