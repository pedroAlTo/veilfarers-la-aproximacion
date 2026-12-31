// The heart of The Gullet when its keeper has fallen, as the author asked: the way on is open, and the ship may leave and spare the beast, or shoot at its heart until it dies. Then one more portal opens, where the heart was.
// Nothing says so, and nothing attacks any more: it goes on beating, it lights up with each hit and it beats faster the less it has left; and each hit shakes everything and makes bones and flesh fall from the ceiling (lane-scraps.js). Its numbers are in data/gullet.js (HEART).
//   `L.heart`: its place among the foes, so that whatever the ship fires knows how to find it. `clock`: that of its beat, in the seconds of the viewer. `dying`: from 0 to 1 while it goes; `gone` after that. `g.world.lane.life`: 1 while the beast lives; everything that sways slows down with it.
import { HEART as H, KEEPER, THEMES, STAGE, FLESH } from '../data/index.js';
import { CELL, LEGS } from './world.js';
import { tall } from './gullet.js';
import { emit } from './game.js';
import { add, wake, CY } from './lane.js';
import { loosen } from './lane-scraps.js';
const { floor, min, abs, sin } = Math, luck = n => { const v = sin(n * 91.7 + 4.3) * 43758.5453; return v - floor(v); };
export const heartOf = L => L?.heart && !L.heart.gone ? L.heart : null;
// Whether the ship has something to shoot at.
export const engaged = L => !!L && (!L.done || !!heartOf(L));
// Left alone with the ship. False where there is none, or where nothing could open behind it.
export function bare(g, keeper) {
  const w = g.world.lane, o = w.heart && w.items.find(o => o.heart); if (!o || !g.classic && g.route.length >= LEGS - 3) return false; const high = tall(o);
  g.lane.heart = Object.assign(add(g, 'heart', w.x0 + o.x, w.top + o.y - high * .5), { hp: keeper.maxHp * H.life, maxHp: keeper.maxHp * H.life, wide: o.w, high, clock: keeper.clock || 0, pace: KEEPER.beat[(keeper.phase || 1) - 1], dying: 0, n: 0, next: 0, flash: 0 }); return true;
}
// Whether something is on it. It is as solid as the ground, and what is under its crest is the heart down to the floor that was there without it.
const on = (g, x, y) => { const w = g.world.lane, o = w.heart, c = floor((x - w.x0) / CELL), up = w.top + w.high * CELL - y; return abs(x - w.x0 - o.at) < o.wide / 2 && up <= w.line[1][c] && up >= o.under[c]; };
export const meetsHeart = (g, f, { x, y, r = 0 }) => !f.dying && [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([a, b]) => on(g, x + a, y + b));
export function hurtHeart(g, f, dmg) { if (f.dying) return false; f.hp -= dmg; f.flash = .08; loosen(g, f.x, f.y, min(1, dmg / f.maxHp / H.hard)); if (f.hp <= 0) { f.hp = 0; f.dying = 1e-6; } return true; }
export const lifeOf = f => f.gone ? 0 : f.dying ? (1 - f.dying) ** 2 : 1;
export function stepHeart(g, dt) {
  const f = g.lane.heart, was = f.clock, lost = 1 - f.hp / f.maxHp; f.t += dt; f.flash -= dt; f.clock += dt * f.pace * (1 + H.rush * lost) * lifeOf(f);
  // Each beat is heard: it is the only thing left to hear there.
  const turn = c => floor(c * FLESH.pulse / 6.2832); if (turn(f.clock) !== turn(was)) emit(g, 'beat', { x: f.x, y: f.y, k: .35 + .65 * lost });
  if (!f.dying) return; f.dying = min(1, f.dying + dt / H.die); g.world.lane.life = lifeOf(f); const u = f.dying;
  if ((f.next -= dt) <= 0) { const n = ++f.n; f.next = H.every[0] + (H.every[1] - H.every[0]) * u ** .5; let x = f.x, y = f.y; for (let i = 0; i < 9; i++) { x = f.x + (luck(n * 9 + i) - .5) * f.wide; y = f.y + (luck(n * 9 + i + 500) - .5) * f.high; if (on(g, x, y)) break; } emit(g, 'boom', { x, y, r: (H.size[0] + (H.size[1] - H.size[0]) * u * u) * (.8 + .4 * luck(n + 9)), kind: 'wreck' }); }
  if (u < 1) return; f.gone = true; g.kills++; g.world.lane.life = 0; g.world.lane.line[1] = g.world.lane.heart.under; g.lane.rays.length = g.lane.queue.length = 0; g.lane.charge = 0; wake(g); g.shots.length = 0; const w = f.wide * .3, h = f.high * .2;
  emit(g, 'boom', { x: f.x, y: f.y, r: 46, kind: 'wreck' }); emit(g, 'perish', { x: f.x, y: f.y, kind: 'heart', at: [[f.x, f.y, w, h], [f.x - w * .8, f.y + h, w, h], [f.x + w * .8, f.y + h, w, h], [f.x, f.y + h * 1.6, w * 1.6, h * .6]] });
  if (g.tale) return; const t = THEMES.find(t => t.id === H.to); // at a height where the ones in front leave the way clear
  g.portals.push({ to: STAGE.slipstream, theme: t.id, name: t.name, look: STAGE[t.place], inside: true, x: f.x, y: g.portals.length > 1 ? CY + 15 : f.y, leg: g.here, t: 0 }); emit(g, 'rift', { x: f.x, y: f.y });
}
