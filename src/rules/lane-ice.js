// The icicles of the ice stage and the spines of the lava stage. They come out from behind the ceiling at different heights; when the ship comes near some tremble, with small rubble, and then come loose and fall; others only tremble, and others do nothing. Some shut the way.
// Shots crack them in three steps, and then they come apart: each piece falls on its own, turning, and breaks against the ground.
import { ICICLE as I, HANG } from '../data/index.js';
import { emit } from './game.js';
import { solidAt, sight } from './world.js';
import { right, left } from './lane.js';
export const bodyOf = f => HANG[f.skin]['body' + f.shape];
export const cracksOf = f => Math.max(I.cracks.filter(v => f.hp / f.max <= v).length, f.s === 'shake' ? 1 : f.s === 'fall' ? 2 : 0);
export const bitsOf = ({ shape, skin }) => Object.keys(HANG[skin]).filter(k => k.startsWith(`bit${shape}_`));
// The piece that something of this size touches.
const bitAt = (f, x, y, w = 0, h = 0) => f.bits.find(b => !b.gone && ((x - b.x) / (HANG[f.skin][b.id].w * f.k * .42 + w)) ** 2 + ((y - b.y) / (HANG[f.skin][b.id].h * f.k * .45 + h)) ** 2 < 1);
// Whether it touches something of this size: strip by strip, as its drawing.
export function touchesIce(f, x, y, w = 0, h = 0) {
  if (f.s === 'bare') return false; if (f.s === 'apart') return !!bitAt(f, x, y, w, h); const B = bodyOf(f), n = B.rows.length, one = B.long * f.k / n, v = y - f.y0 - f.drop;
  for (let i = Math.max(0, Math.floor((v - h) / one)); i <= Math.min(n - 1, Math.floor((v + h) / one)); i++) { const [a, b] = B.rows[i], u = (x - f.x0) * f.flip; if (u + w > a * f.k && u - w < b * f.k) return true; } return false;
}
export function moveIce(g, f, dt) {
  f.s ||= 'hang'; f.drop ||= 0; f.max ||= f.hp; const long = bodyOf(f).long * f.k, p = g.player;
  if (f.s === 'hang' && !f.stay && f.x0 < right(g) - 10 && f.x0 - p.x < f.near && f.x0 > p.x - (f.free ? f.near : 30) && (!f.free || p.y > f.out && sight(g.world, f.x0, f.out + long + 8, p.x, p.y))) { f.s = 'shake'; f.wind = 0; emit(g, 'icecrack', { skin: f.skin, x: f.x0, y: f.out, k: f.k }); }
  else if (f.s === 'shake' && (f.wind += dt) >= I.warn) { if (f.fate === 'scare') { f.s = 'hang'; f.stay = true; } else { f.s = 'fall'; f.v = 0; emit(g, 'loose', { skin: f.skin, x: f.x0, y: f.out, k: f.k }); } }
  else if (f.s === 'fall') { f.v = Math.min(I.top, f.v + I.g * dt); f.drop += f.v * dt; if (solidAt(g.world, f.x0 + (bodyOf(f).rows.at(-1)[0] + 6) * f.k * f.flip, f.y0 + f.drop + long - 5) && f.drop + f.y0 + long > f.out + 20) comeApart(g, f, f.v * .35); }
  else if (f.s === 'apart') {
    for (const b of f.bits) { if (b.gone || (b.wait -= dt) > 0) continue; b.v = Math.min(I.top, b.v + I.g * dt); b.y += b.v * dt; b.x += b.vx * dt; b.a += b.w * dt; const foot = b.y + HANG[f.skin][b.id].h * f.k * .4; if (foot > f.out + 16 && solidAt(g.world, b.x, foot)) crumble(g, f, b); }
    if (f.bits.every(b => b.gone)) f.s = 'bare';
  }
  f.x = f.x0; f.y = f.y0 + f.drop + long * .45; if (f.x0 < left(g) - 120) f.gone = true;
}
// The pieces, where they were in the whole one.
export function comeApart(g, f, v = 0) {
  const ids = bitsOf(f), spin = () => (g.rng() - .5) * 2.4; f.bits = ids.map((id, i) => ({ id, x: f.x0 + HANG[f.skin][id].off[0] * f.k * f.flip, y: f.y0 + f.drop + HANG[f.skin][id].off[1] * f.k, v, vx: (i % 2 ? 1 : -1) * (6 + g.rng() * 16), a: 0, w: spin(), wait: (ids.length - 1 - i) * I.lag }));
  f.s = 'apart'; f.hp = 1; emit(g, 'shatter', { skin: f.skin, x: f.x0, y: f.y0 + f.drop, k: f.k, long: bodyOf(f).long * f.k, all: true });
}
function crumble(g, f, b) { b.gone = true; emit(g, 'shatter', { skin: f.skin, x: b.x, y: b.y - HANG[f.skin][b.id].h * f.k * .4, k: f.k, long: HANG[f.skin][b.id].h * f.k * .8 }); }
export function hitIce(g, f, dmg, q) {
  if (!f.s || f.s === 'bare') return false; f.flash = .08; if (f.s === 'apart') { const b = bitAt(f, q.x, q.y, q.r + 2, q.r + 2); if (b) crumble(g, f, b); return !!b; }
  const was = cracksOf(f); f.hp -= dmg; if (f.hp <= 0) comeApart(g, f, f.v || 0); else if (cracksOf(f) > was) emit(g, 'icecrack', { skin: f.skin, x: f.x0, y: q?.y ?? f.y, k: f.k, hit: true }); return true;
}
