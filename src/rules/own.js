// What the weapon of the ship does from its tenth level on, more and more often and stronger. Its numbers are in data/own.js.
// It goes on when the weapon has evolved: what is inside an evolution keeps its level and goes up with it.
import { EVO_RISE, OWN, OWN_RISE, FOES, MAX_LEVEL, OWN_TOP, SHIPS, ownOf } from '../data/index.js';
import { emit, closest, stats, strike } from './game.js';
import { put, shot, ray, leap, thick, fan, throwAt, ahead, toward, ignite, poison, chill, stun, silence } from './tools.js';
export const ownLevel = g => g.weapons[ownOf(g.ship)] || 0;
// The levels that only the weapon of the ship has, also once it has evolved; and those of any other weapon that has evolved.
export const lift = (g, id, w) => { const n = id === ownOf(g.ship) ? g.weapons[id] - MAX_LEVEL : 0; if (n > 0) return { ...w, dmg: w.dmg * (1 + OWN_RISE.more * n) }; const e = id !== ownOf(g.ship) && Number(g.evolved[id]); return e > 1 ? { ...w, dmg: w.dmg * EVO_RISE ** (e - 1) } : w; };

const TOUCH = {
  cyan: (g, f, k) => chill(f, 1 + k * .2), violet: (g, f, k) => silence(f, 1 + k * .3, true), orange: (g, f, k, force) => ignite(g, f, 2.5, 8 * force), green: (g, f, k, force) => poison(g, f, 1 + (k >> 1), 4, 2.5 * force), rose: (g, f, k) => stun(f, .35 + k * .08),
  gold(g, f, k, force, dmg, id) { const i = FOES[f.kind]; if (!f.gone && (i.elite || i.boss || i.lone)) strike(g, f, dmg * .5, id, true); },
}, BEAM = { cyan: 'rift', violet: 'rose', orange: 'red', gold: 'gold', rose: 'rose', green: 'green' };
// `k`: 1 at the tenth level, 6 at the last one.
const DO = {
  cannon(g, k, o) { const p = g.player; fan(g, 2 + k, .13, a => shot(g, { ...o, x: p.x + p.dir * 14, y: p.y, ...throwAt(ahead(g) + a, 430), r: 6, pierce: 1 + k })); emit(g, 'shot'); },
  laser(g, k, o) { const p = g.player, n = 1 + (k + 1 >> 1); for (let i = 1; i <= n; i++) for (const s of [1, -1]) ray(g, { ...o, x: p.x + p.dir * 10, y: p.y, a: ahead(g) + s * i * .3, len: 460, w: 5 + k, tone: BEAM[o.tone], life: .24 }); emit(g, 'laser'); },
  missile(g, k, o) { const p = g.player; fan(g, 2 + k, .5, a => shot(g, { ...o, x: p.x, y: p.y, ...throwAt(ahead(g) + Math.PI + a, 260), turn: 7, r: 5, blast: 24 + k * 2 })); emit(g, 'missile'); },
  field(g, k, o) { put(g, 'wave', { ...o, with: g.player, x: g.player.x, y: g.player.y, look: 'own', reach: (100 + k * 20) * stats(g).area, life: .5, quiet: true }); emit(g, 'laser'); },
  arc(g, k, o) { const p = g.player, skip = new Set(); for (let i = 0; i < 1 + (k >> 1); i++) for (const f of leap(g, p.x, p.y, 3 + k, 230 * stats(g).area, o.dmg, o.id, skip)) o.then(f); emit(g, 'arc'); },
  option(g, k, o) { for (const q of g.options) fan(g, 1 + (k > 2) + (k > 5), .5, a => shot(g, { ...o, x: q.x, y: q.y, ...throwAt(toward(g, q.x, q.y) + a, 330), turn: 6, r: 5, ghost: false })); emit(g, 'shot'); },
  pearl(g, k, o) { const p = g.player; for (const q of g.pearls) fan(g, 1 + (k > 3), .6, a => shot(g, { ...o, x: q.x, y: q.y, ...throwAt(Math.atan2(q.y - p.y, q.x - p.x) + a, 300), turn: 6, r: 5 })); emit(g, 'shot'); },
  mines(g, k, o) { const p = g.player; for (const f of thick(g, 1 + k)) shot(g, { ...o, x: p.x, y: p.y, ...throwAt(Math.atan2(f.y - p.y, f.x - p.x), 300), prey: f, turn: 9, r: 6, blast: 40 + k * 4 }); emit(g, 'missile'); },
};
export function stepOwn(g, dt) {
  const id = ownOf(g.ship), u = 1 + (Math.min(OWN_TOP, ownLevel(g)) - MAX_LEVEL) * (OWN_RISE.force.length - 1) / (OWN_TOP - MAX_LEVEL), k = Math.floor(u + 1e-9); if (k < 1) return; g.timers.own = (g.timers.own ?? 1) - dt; if (g.timers.own > 0) return;
  if (!closest(g, g.player.x, g.player.y, 420)) { g.timers.own = .2; return; }
  const [slow, fast] = OWN_RISE.wait, low = OWN_RISE.force[k - 1], force = low + ((OWN_RISE.force[k] ?? low) - low) * (u - k), dmg = OWN[id].dmg * force, tone = SHIPS[g.ship].tone; g.timers.own = (slow + (fast - slow) * (u - 1) / (OWN_RISE.force.length - 1)) * stats(g).cooldown;
  DO[id](g, k, { id, tone, dmg, look: 'own', own: true, then: f => TOUCH[tone](g, f, k, force, dmg, id) });
}
