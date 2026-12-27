// The teeth of the flesh stage: mouths of several, one from the floor and the next from the ceiling. A closed one is opened by shooting its teeth, that go down for a while, tremble and shut at once; an open one shuts, tooth by tooth, on the ship that goes through. They never break. Numbers in data/teeth.js.
import { TOOTH as T, TEETH } from '../data/index.js';
import { emit } from './game.js';
import { left, right } from './lane.js';
export const toothOf = f => TEETH['tooth' + f.shape];
// Where its tip is now.
export const tipOf = f => f.out - f.side * f.high * (f.up ?? 1);
export function touchesTooth(f, x, y, w = 0, h = 0) {
  const B = toothOf(f), n = B.rows.length, one = B.long * f.k / n, v = (y - tipOf(f)) * f.side; for (let i = Math.max(0, Math.floor((v - h) / one)); i <= Math.min(n - 1, Math.floor((v + h) / one)); i++) { const [a, b] = B.rows[i], u = (x - f.x0) * f.flip; if (u + w > a * f.k && u - w < b * f.k) return true; } return false;
}
export function moveTooth(g, f, dt) {
  f.s ||= f.trap ? 'open' : 'up'; f.up ??= f.trap ? T.rest : 1; const p = g.player; f.wind = (f.wind || 0) + dt; const say = type => emit(g, type, { x: f.x0, y: f.out, side: f.side, k: f.k });
  if (f.s === 'open') { if (f.x0 - p.x < T.near && f.x0 - p.x > -T.near && !(g.lane.down > 0)) { f.s = 'warn'; f.wind = T.warn - T.trap; f.from = T.rest; say('toothwarn'); } }
  else if (f.s === 'sink') { f.up = 1 - (1 - T.left) * Math.min(1, f.wind / T.sink) ** .7; if (f.wind >= T.sink) { f.s = 'low'; f.wind = 0; f.from = T.left; } }
  else if (f.s === 'low' && f.wind >= T.low) { f.s = 'warn'; f.wind = 0; say('toothwarn'); }
  else if (f.s === 'warn' && f.wind >= T.warn) { f.s = 'snap'; f.wind = 0; }
  else if (f.s === 'snap') { f.up = f.from + (1 - f.from) * Math.min(1, f.wind / T.snap); if (f.wind >= T.snap) { f.s = 'up'; f.up = 1; f.hp = f.maxHp; emit(g, 'toothsnap', { x: f.x0, y: tipOf(f), side: f.side, k: f.k }); } }
  f.x = f.x0; f.y = tipOf(f) + f.side * f.high * f.up * .4; if (f.x0 < left(g) - 120) f.gone = true;
}
// A blow. Down, it feels nothing: it does not stay there for ever.
export function hitTooth(g, f, dmg) {
  if (f.s !== 'up' || f.x0 > right(g) + 6) return false; f.flash = .08; f.hp -= dmg; if (f.hp <= 0) { f.s = 'sink'; f.wind = 0; emit(g, 'toothdown', { x: f.x0, y: f.out, side: f.side, k: f.k }); } return true;
}
