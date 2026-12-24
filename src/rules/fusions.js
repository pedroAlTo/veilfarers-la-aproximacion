// The evolutions of two upgrades. Their numbers are in data/modules.js; the drawing, in draw/fusion-show.js.
import { FUSIONS, WEAPONS, FOES, MAX_LEVEL, TOP_RANK, FAR, ampGain } from '../data/index.js';
import { emit, strike, closest, near, stats, blast } from './game.js';
// What an evolution gives now, or null. `levelOf`: of anything on board. `ready`: its two parts have reached the fifth level and it can be offered. `mates`: what each part makes, and with whom.
export const levelOf = (g, id) => id.startsWith('evo_') ? (g.evolved[id.slice(4)] === true ? MAX_LEVEL : g.evolved[id.slice(4)] || 0) : g.weapons[id] || g.modules[id] || g.fused[id] || 0;
// How many times more an amplifier gives: 1 without it.
export const amp = (g, id) => 1 + ampGain(g.amps['amp_' + id] || 0);
export const rank = (g, id) => g.fused[id] ? FUSIONS[id].ranks[g.fused[id] - 1] : null;
// An evolution uses up its two parts: they leave their places, keep their strength inside it and serve for no other (`g.spent`: what each went into).
// The exception: a few evolutions of evolutions carry the same piece on both sides, so it may go into both.
const partsOf = id => id.startsWith('evo_') ? [id.slice(4), WEAPONS[id.slice(4)].needs] : FUSIONS[id]?.of || [], tree = id => [id, ...partsOf(id).flatMap(tree)], TWICE = new Set();
for (const { of: [a, b] } of Object.values(FUSIONS)) for (const p of tree(a)) for (const q of tree(b)) for (const m of partsOf(p)) if (partsOf(q).includes(m)) { TWICE.add(`${m} ${p} ${q}`); TWICE.add(`${m} ${q} ${p}`); }
export const free = (g, id, into) => !g.spent[id] || TWICE.has(`${id} ${g.spent[id]} ${into}`);
export const spend = (g, into) => { for (const m of partsOf(into)) g.spent[m] ??= into; };
export const ready = (g, id) => !g.fused[id] && FUSIONS[id].of.every(m => levelOf(g, m) >= MAX_LEVEL && free(g, m, id));
// The parts share the level of what they became: what it goes up, they go up too, as far as each one can.
export function raise(g, into, n) {
  for (const m of partsOf(into)) { const evo = m.startsWith('evo_'), id = evo ? m.slice(4) : m, [list, top] = evo ? [g.evolved, TOP_RANK] : g.fused[m] ? [g.fused, TOP_RANK] : [g.weapons[m] ? g.weapons : g.modules, MAX_LEVEL], was = levelOf(g, m), now = Math.min(top, was + n); if (!was) continue; if (now > was) list[id] = now; if (evo || g.fused[m]) raise(g, m, n); }
}
// What takes one of the places: neither what has evolved nor what is inside an evolution.
export const armed = g => Object.keys(g.weapons).filter(id => !g.evolved[id] && !g.spent[id]), fitted = g => Object.keys(g.modules).filter(id => !g.spent[id]);
export const mates = id => Object.keys(FUSIONS).filter(f => FUSIONS[f].of.includes(id)).map(f => [f, FUSIONS[f].of.find(m => m !== id)]);
const strength = g => 1 + g.level * .085;

// Mega Reload: an area attack that hits several adds 0.1 %, up to what its rank allows.
export function several(g, n) { const r = n > 1 && rank(g, 'megareload'); if (r) g.surge = Math.min(r.most, (1 + g.surge) * 1.001 - 1); }
// Black Matter: a critical hit leaves a burst that keeps exploding. Its own blasts do not open more.
export function openDark(g, f, more) { const r = rank(g, 'darkmatter'); if (!r || g.darks.length > (more ? 12 : 7) || !more && g.time - g.lastDark < .25) return; g.lastDark = g.time; g.darks.push({ x: f.x, y: f.y, t: 0, beat: .12, n: 0, life: r.life * amp(g, 'duration'), r: r.area * stats(g).area, dmg: r.dmg * (more || 1) }); }
// Energy Reflector: what is kept from a hit goes from one enemy to the next. Returns the damage that is left.
export function reflect(g, loss) {
  const r = rank(g, 'reflector'); if (!r) return loss; const kept = loss * r.absorb, done = new Set(), path = [[g.player.x, g.player.y]]; let [x, y] = path[0];
  while (done.size < r.chain) { const f = closest(g, x, y, done.size ? 190 : 420, done); if (!f) break; done.add(f); ({ x, y } = f); path.push([x, y]); }
  for (const f of done) strike(g, f, kept * 12 * strength(g), 'reflect'); if (done.size) { g.lines.push({ path, t: 0, life: .32, gold: true }); emit(g, 'reflect', { x: g.player.x, y: g.player.y }); } const s = rank(g, 'symbiotic'); return loss - kept * (1 + (s?.part || 0));
}
// Dynamic Shields: how much faster they recharge for the distance flown since the last stop.
export const flight = g => { const r = rank(g, 'dynamic'); return r ? 1 + r.most * Math.min(1, g.run / FAR) : 1; };
export function travel(g, moved, dt) { if (moved < 26 * dt) { if ((g.stuck += dt) > .35) g.run = 0; } else { g.stuck = 0; g.run += moved; } }
// Every crystal picked up. The pulses of those that come together become one, stronger.
export function gather(g) { const r = rank(g, 'lifesupport'); if (r) { const p = g.player, most = stats(g).hull; p.hull = Math.min(most, p.hull + most * r.heal); } if (g.fused.megamagnet) g.gulp++; }

// Cluster Launchers: two wingmen in turn launch a missile each. What it hits makes it burst into two smaller ones, which seek
// another enemy and burst too, as many times as its rank allows (`left`). There is a limit to how many fly at once.
const SALVO = 2.4, MICRO = { most: 70, dmg: .5, blast: .72, fade: .85 };
function launch(g, r) { const p = g.player; for (let i = 0; i < 2; i++) { const o = g.options[(g.salvo + i) % g.options.length] || p; g.shots.push({ id: 'cluster', kind: 'missile', x: o.x, y: o.y, a: (p.dir > 0 ? 0 : Math.PI) + (i ? 1 : -1) * .8, speed: 110, vx: 0, vy: 0, r: 4, dmg: r.dmg, blast: r.blast, life: 3.4, left: r.splits }); } g.salvo += 2; emit(g, 'missile'); }
export function split(g, q) {
  if (g.shots.reduce((n, o) => n + (o.id === 'micro'), 0) >= MICRO.most) return; const first = q.id !== 'micro', turn = g.rng() * 6.2832, near = closest(g, q.x, q.y, 60), skip = new Set(near && FOES[near.kind].hp < 900 ? [near] : []);
  for (let i = 0; i < 2; i++) g.shots.push({ id: 'micro', kind: 'missile', x: q.x, y: q.y, a: turn + i * 3.1416, speed: 190, vx: 0, vy: 0, r: 3, dmg: q.dmg * (first ? MICRO.dmg : MICRO.fade), blast: q.blast * (first ? MICRO.blast : 1), life: 1.1, arm: .16, left: q.left - 1, skip });
}
export function stepFusions(g, dt) {
  const cluster = rank(g, 'cluster'); if (cluster && (g.salvoWait -= dt) <= 0) { g.salvoWait = SALVO * stats(g).cooldown; launch(g, cluster); }
  const magnet = rank(g, 'megamagnet'), p = g.player; g.gulpWait -= dt;
  if (magnet && g.gulp && g.gulpWait <= 0) { const reach = magnet.reach * stats(g).area, k = Math.min(5, g.gulp); g.gulp = 0; g.gulpWait = .12; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, p.x, p.y, reach)) { n++; strike(g, f, magnet.dmg * k, 'pulse', true); } several(g, n); emit(g, 'pulsing', { x: p.x, y: p.y, r: reach }); }
  const fall = rank(g, 'collapse'); for (const d of g.darks) { d.t += dt; if (d.t >= d.life) { d.gone = true; if (fall) blast(g, d.x, d.y, d.r * (fall.dmg > 170 ? 1.6 : 1.1), fall.dmg, 'dark'); continue; } if (d.t < d.beat) continue; d.beat = d.t + .32; d.n++; d.last = d.t; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, d.x, d.y, d.r)) { n++; strike(g, f, d.dmg, 'dark', true); } several(g, n); if (fall && n) { d.r0 ??= d.r; d.r = Math.min(d.r0 * (1 + fall.grow), d.r + d.r0 * fall.grow * .16); } }
  if (g.darks.some(d => d.gone)) g.darks = g.darks.filter(d => !d.gone);
}
