// Systole, before the heart of The Gullet: as in the viewer of its author (garganta.js, `guardian`), and nothing else. Its head goes round with the beat of the heart, follows the ship a little and turns towards it; its mouth opens and shuts at the same pace,
// and each bite throws a fan of blood. Only the long crystal of its brow can be hurt, and it is always there. With each phase the heart beats faster, and all of it with the heart.
// `clock`: that of the heart, in the seconds of the viewer. Its numbers are in data/gullet.js (KEEPER); its pieces, those of the Systole of the map (rig-frames.js), at their own size.
import { KEEPER as K, FLESH as F, GULLET as G } from '../data/index.js';
import { RIG } from '../data/rig-frames.js';
import { pulse } from './gullet.js';
import { emit, clamp } from './game.js';
import { fire } from './lane.js';
const { sin, cos, atan2, hypot, max, min, floor, PI } = Math, R = RIG.sistole, SIZE = R.mouth.scale, U = F.hall, ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, S = R.pieces.skull, J = R.pieces.jaw;
const turned = (f, a, x, y) => [f.x + x * cos(a) - y * sin(a), f.y + x * sin(a) + y * cos(a)], oval = (x, y, [cx, cy], a, rx, ry) => { const dx = x - cx, dy = y - cy; return ((dx * cos(a) + dy * sin(a)) / rx) ** 2 + ((dy * cos(a) - dx * sin(a)) / ry) ** 2; };
export const opening = c => ease((sin(2.625 * c - 1.6) + .5) / 1.4);
// Where all of it is: the neck, in units, and its pieces, for draw/rig-show.js.
export function poseSystole(g, f) {
  const L = g.world.lane, x0 = L.x0 + L.heart.x, p = g.player, sx = (p.x - x0) / U, sy = (p.y - L.top) / U, c = f.clock, cycle = 5.25 * c / 4, a = f.in, px = K.at[0] + 48 * cos(cycle + .26) + 385 * (1 - a) - 26 * pulse(c), py = K.at[1] + 65 * sin(cycle - .35) + f.lean;
  const tilt = clamp(atan2(py - sy, max(400, px - sx)) * .36, -.17, .17) + .038 * sin(cycle * 2 - .6), open = opening(c), M = R.mouth, jaw = tilt + M.closed[1] + (M.open[1] - M.closed[1]) * open, skull = tilt + M.closed[0] + (M.open[0] - M.closed[0]) * open;
  f.x = x0 + px * U; f.y = L.top + py * U; f.open = open; f.turn = skull; f.chin = jaw; f.shapes = [];
  for (const way of [-1, 1]) { const to = K.hold[way < 0 ? 0 : 1]; let bx = px, by = py; for (let j = 1; j <= K.links; j++) { const u = j / K.links, x = px + (to[0] - px) * u + sin(PI * u) * (25 * sin(cycle * 2 + way - 1.3) - 30), y = py + (to[1] - py) * u; f.shapes.push({ key: 'upper', free: true, face: -1, x: x0 + bx * U, y: L.top + by * U, a: atan2(y - by, x - bx) - PI, k: hypot(x - bx, y - by) * U / 195, alpha: a }); bx = x; by = y; } }
  for (const [key, turn, n] of [['jaw', jaw, 1], ['skull', skull, 0]]) f.shapes.push({ key, free: true, face: -1, x: f.x, y: f.y, a: turn, k: K.k * M.scale[n], alpha: a });
}
export const crystal = f => turned(f, f.turn, (S.crystal[0] - S.at[0]) * K.k, (S.crystal[1] - S.at[1]) * K.k);
export const maw = f => turned(f, (f.turn + f.chin) / 2, -K.maw, 14);
// Its crystal, from in front; and the bone of its skull and its jaw, that stop everything else.
const onCrystal = (f, q) => { const [x, y] = crystal(f), r = (q.r || 0) * .5 + 4, a = f.turn + S.axis; return [0, 10, 20].some(u => oval(q.x + u, q.y, [x, y], a, S.crystalRadii[0] * K.k + r, S.crystalRadii[1] * K.k + r) < 1); };
const MASKS = Object.fromEntries(Object.entries(G.arena.guard).map(([k, s]) => [k, Uint8Array.from(atob(s), c => c.charCodeAt(0))]));
const on = (f, key, P, a, k, x, y) => { const dx = x - f.x, dy = y - f.y, u = floor(((dx * cos(a) + dy * sin(a)) / k + P.at[0]) / P.w * 48), v = floor(((dy * cos(a) - dx * sin(a)) / k + P.at[1]) / P.h * 48); return u >= 0 && v >= 0 && u < 48 && v < 48 && !!(MASKS[key][v * 6 + (u >> 3)] & 128 >> (u & 7)); };
const onBone = (f, x, y, r) => [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([u, v]) => on(f, 'skull', S, f.turn, K.k * SIZE[0], x + u, y + v) || on(f, 'jaw', J, f.chin, K.k * SIZE[1], x + u, y + v));
export function createSystole({ bleed }) {
  return {
    spot: crystal, make: f => Object.assign(f, { clock: 0, in: 0, lean: 0, open: 0, turn: 0, chin: 0, size: [S.w * K.k, S.h * K.k], tip: 0, began: false }),
    meets: (g, f, q) => f.in > .6 && (onCrystal(f, q) || onBone(f, q.x, q.y, q.r * .4)),
    wound: (g, f, dmg, q) => f.in > .6 && onCrystal(f, q) && bleed(g, f, dmg, q, K.share),
    think(g, f, dt) {
      const L = g.world.lane, t = dt / K.pace; if (!f.began) { f.began = true; f.clock = L.t; } f.dir = -1; f.in = min(1, f.in + t / K.come); const was = f.clock; f.clock += t * K.beat[f.phase - 1]; f.lean += (clamp(((g.player.y - L.top) / U - 450) * .155, -49, 55) - f.lean) * min(1, t * 3); poseSystole(g, f);
      // At its widest, once in each turn of its mouth.
      const turn = c => Math.floor((2.625 * c - 1.6 - PI / 2) / (2 * PI)); if (f.in < 1 || turn(was) === turn(f.clock)) return; const [x, y] = maw(f), a = atan2(g.player.y - y, g.player.x - x), { n, apart, v, r } = K.fan; for (let i = 0; i < n; i++) fire(g, x, y, a + (i - (n - 1) / 2) * apart, v, r); emit(g, 'blast', { x, y, r: 20, small: true });
    },
    bumps: (f, p) => f.in > .6 && onBone(f, p.x, p.y, 6),
  };
}
