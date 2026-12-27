// The teeth of the flesh stage, and the roots of the forest one: mouths of several, one from the floor and the next from the ceiling. A closed one is opened by shooting its teeth, that go down for a while, tremble and shut at once; an open one shuts, tooth by tooth, on the ship that goes through. They never break. Those of the long throat (`firm`, throat.js) shut one after another behind the ship and do not open again, whatever hits them. Numbers in data/teeth.js.
import { TOOTH as T, SNARE, TEETH, ROOT, ROOTS } from '../data/index.js';
import { emit } from './game.js';
import { left, right } from './lane.js';
// The numbers of its kind, and its picture now: a root has one for each moment.
const kind = f => f.skin ? ROOT : T;
export const poseOf = f => { const n = ROOT.poses.length - 1; if (f.s === 'up') return n + Math.min(ROOT.vines, Math.floor((f.old ?? 9) * ROOT.fps)); let i = 0; while (i < n && ROOTS['root' + i].tall / ROOTS['root' + n].tall < (f.up ?? 1) - .02) i++; return i; };
export const toothOf = f => f.skin ? ROOTS['root' + poseOf(f)] : TEETH['tooth' + f.shape];
// Where its tip is now.
export const tipOf = f => f.out - f.side * (f.skin ? toothOf(f).tall * f.k * Math.cos(f.tilt) : f.high * (f.up ?? 1));
export function touchesTooth(f, x, y, w = 0, h = 0) {
  const B = toothOf(f), n = B.rows.length, one = (B.tall ?? B.long) * f.k / n; let v = (y - tipOf(f)) * f.side, side = x - f.x0; if (f.skin) { const c = Math.cos(f.tilt), s = Math.sin(f.tilt), d = (y - f.out) * f.side; v = d * c - side * s + B.tall * f.k; side = side * c + d * s; }
  for (let i = Math.max(0, Math.floor((v - h) / one)); i <= Math.min(n - 1, Math.floor((v + h) / one)); i++) { const [a, b] = B.rows[i], u = side * f.flip; if (u + w > a * f.k && u - w < b * f.k) return true; } return false;
}
export function moveTooth(g, f, dt) {
  f.s ||= f.trap ? 'open' : 'up'; f.up ??= f.trap ? kind(f).rest : 1; const p = g.player, { left: down, rest } = kind(f); f.old = f.s === 'up' ? (f.old ?? 9) + dt / (f.pace || 1) : 0; f.wind = (f.wind || 0) + dt; const say = type => emit(g, type, { x: f.x0, y: f.out, side: f.side, k: f.k, skin: f.skin });
  if (f.s === 'open') { if (f.firm ? f.x0 < (g.snares.front ?? -1e9) + g.snares.lead : !f.calm && f.x0 - p.x < T.near && f.x0 - p.x > -T.near && !(g.lane?.down > 0) && (!f.free || (f.out - p.y) * f.side > -10 && (f.out - p.y) * f.side < f.high + 50)) { f.s = 'warn'; f.wind = T.warn - T.trap; f.from = rest; say('toothwarn'); } }
  // In a normal map, a mouth that shut opens again when the ship is away, so that it can always come back.
  else if (f.free && f.trap && f.s === 'up' && !f.firm) { if (f.old - 9 > SNARE.reopen || f.old < 9 && f.old > SNARE.reopen) if (Math.hypot(f.x0 - p.x, f.y - p.y) > SNARE.away) { f.s = 'sink'; f.wind = 0; f.back = true; } }
  else if (f.s === 'sink') { f.up = 1 - (1 - down) * Math.min(1, f.wind / T.sink) ** .7; if (f.wind >= T.sink) { f.s = f.back ? 'open' : 'low'; f.wind = 0; f.from = down; if (f.back) { f.up = rest; f.back = false; } } }
  else if (f.s === 'low' && f.wind >= T.low) { f.s = 'warn'; f.wind = 0; say('toothwarn'); }
  else if (f.s === 'warn' && f.wind >= T.warn && !(f.firm && f.x0 > g.snares.front)) { f.s = 'snap'; f.wind = 0; }
  else if (f.s === 'snap') { f.up = f.from + (1 - f.from) * Math.min(1, f.wind / T.snap); if (f.wind >= T.snap) { f.s = 'up'; f.up = 1; f.hp = f.maxHp; emit(g, 'toothsnap', { x: f.x0, y: tipOf(f), side: f.side, k: f.k, skin: f.skin }); } }
  f.x = f.x0; f.y = tipOf(f) + f.side * f.high * f.up * .4; if (f.x0 < left(g) - 120) f.gone = true;
}
// A blow. Down, it feels nothing: it does not stay there for ever.
export function hitTooth(g, f, dmg) {
  if (f.s !== 'up' || f.x0 > right(g) + 6) return false; if (f.firm) return true; f.flash = .08; f.hp -= dmg; if (f.hp <= 0) { f.s = 'sink'; f.wind = 0; emit(g, 'toothdown', { x: f.x0, y: f.out, side: f.side, k: f.k, skin: f.skin }); } return true;
}
