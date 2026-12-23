// The evolutions of two modules. Their numbers are in data/modules.js; the drawing, in draw/fusion-show.js.
import { FUSIONS, MODULES, MAX_LEVEL, FAR } from '../data/index.js';
import { emit, strike, closest, near, stats } from './game.js';
// What an evolution gives now, or null. `ready`: its two modules are at the top and it can be offered.
export const rank = (g, id) => g.fused[id] ? FUSIONS[id].ranks[g.fused[id] - 1] : null;
export const ready = (g, id) => !g.fused[id] && FUSIONS[id].of.every(m => g.modules[m] === MAX_LEVEL);
export const mates = id => MODULES[id] ? Object.keys(FUSIONS).filter(f => FUSIONS[f].of.includes(id)).map(f => [f, FUSIONS[f].of.find(m => m !== id)]) : [];
const strength = g => 1 + g.level * .085;

// Mega Reload: an area attack that hits several adds 0.1 %, up to what its rank allows.
export function several(g, n) { const r = n > 1 && rank(g, 'megareload'); if (r) g.surge = Math.min(r.most, (1 + g.surge) * 1.001 - 1); }
// Black Matter: a critical hit leaves a burst that keeps exploding. Its own blasts do not open more.
export function openDark(g, f) { const r = rank(g, 'darkmatter'); if (!r || g.darks.length > 7 || g.time - g.lastDark < .25) return; g.lastDark = g.time; g.darks.push({ x: f.x, y: f.y, t: 0, beat: .12, n: 0, life: r.life, r: r.area * stats(g).area, dmg: r.dmg }); }
// Energy Reflector: what is kept from a hit goes from one enemy to the next. Returns the damage that is left.
export function reflect(g, loss) {
  const r = rank(g, 'reflector'); if (!r) return loss; const kept = loss * r.absorb, done = new Set(), path = [[g.player.x, g.player.y]]; let [x, y] = path[0];
  while (done.size < r.chain) { const f = closest(g, x, y, done.size ? 190 : 420, done); if (!f) break; done.add(f); ({ x, y } = f); path.push([x, y]); }
  for (const f of done) strike(g, f, kept * 12 * strength(g), 'reflect'); if (done.size) { g.lines.push({ path, t: 0, life: .32, gold: true }); emit(g, 'reflect', { x: g.player.x, y: g.player.y }); } return loss - kept;
}
// Dynamic Shields: how much faster they recharge for the distance flown since the last stop.
export const flight = g => { const r = rank(g, 'dynamic'); return r ? 1 + r.most * Math.min(1, g.run / FAR) : 1; };
export function travel(g, moved, dt) { if (moved < 26 * dt) { if ((g.stuck += dt) > .35) g.run = 0; } else { g.stuck = 0; g.run += moved; } }
// Every crystal picked up. The pulses of those that come together become one, stronger.
export function gather(g) { const r = rank(g, 'lifesupport'); if (r) { const p = g.player, most = stats(g).hull; p.hull = Math.min(most, p.hull + most * r.heal); } if (g.fused.megamagnet) g.gulp++; }

export function stepFusions(g, dt) {
  const magnet = rank(g, 'megamagnet'), p = g.player; g.gulpWait -= dt;
  if (magnet && g.gulp && g.gulpWait <= 0) { const reach = magnet.reach * stats(g).area, k = Math.min(5, g.gulp); g.gulp = 0; g.gulpWait = .12; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, p.x, p.y, reach)) { n++; strike(g, f, magnet.dmg * k, 'pulse', true); } several(g, n); emit(g, 'pulsing', { x: p.x, y: p.y, r: reach }); }
  for (const d of g.darks) { d.t += dt; if (d.t >= d.life) { d.gone = true; continue; } if (d.t < d.beat) continue; d.beat = d.t + .32; d.n++; d.last = d.t; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, d.x, d.y, d.r)) { n++; strike(g, f, d.dmg, 'dark', true); } several(g, n); }
  if (g.darks.some(d => d.gone)) g.darks = g.darks.filter(d => !d.gone);
}
