// The modules of tiers 2 to 4, and the moments of the game in which modules and evolutions have something to say:
// a hit given, an enemy that falls, a hit taken. The evolutions themselves are in evolutions.js.
import { FOES, FAR, GEAR, fifth } from '../data/index.js';
import { emit, strike, near, stats, blast, drop, shard, mend } from './game.js';
import { rank } from './fusions.js';
import { put, gear, small, inside, chill, away, clear } from './tools.js';
import { onHit, onFall, onWound, onDodge, onDeadly } from './evolutions.js';
export const kit = () => ({ halos: [], suns: [], ring: [], orbit: 0, fed: 0, eaten: 0, crits: 0, top: 100, calm: 0, streak: 0, grown: 0, wait: {}, rounds: 0, hits: 0, kills: 0, meals: 0, crystals: 0, quick: 0, mul: { damage: 1, rate: 1, regen: 0, hull: 0, fear: 1 } });
// True at most once every `gap` seconds.
export const every = (g, key, gap) => { if (g.time < (g.kit.wait[key] ?? 0)) return false; g.kit.wait[key] = g.time + gap; return true; };
export const later = (g, secs, f) => put(g, 'mark', { life: secs, end: f });
// `lv`: the step a module has reached, from 1 to 5, of its ten levels.
const lv = (g, id) => fifth(g.modules[id] || 0), extra = (g, id) => GEAR[id].dmg[g.modules[id] || 0], low = g => 1 - g.player.hull / Math.max(1, g.kit.top);

// What modules and evolutions add to the ship, worked out once per step.
export function tune(g, dt) {
  const k = g.kit, m = k.mul, fly = gear(g, 'flywheel'), wind = rank(g, 'secondwind'), hurt = Math.max(0, low(g)); k.calm += dt; if (wind?.keep && hurt > .67) { k.fury = g.time + wind.keep; k.worst = Math.max(hurt, g.time < (k.fury || 0) ? k.worst || 0 : 0); } const pain = g.time < (k.fury || 0) ? Math.max(hurt, k.worst || 0) : hurt, still = lv(g, 'flywheel') === 5 ? 20 : 30;
  m.damage = 1 + extra(g, 'extrabarrel') + extra(g, 'piercing') + (lv(g, 'coil') === 5 ? .1 : 0) + gear(g, 'adrenal') * Math.min(1, pain * 1.25) + fly * Math.min(1, k.calm / still) + k.streak;
  const per = rank(g, 'perpetual'), wild = rank(g, 'wildfire'); m.rate = (1 + (per ? per.most * Math.min(1, g.run / FAR) : 0)) * (1 + (wild && g.time < (k.hot || 0) ? wild.fast : 0));
  m.regen = gear(g, 'medic') * (wind && hurt > .67 ? wind.gain : 1); m.hull = k.grown; m.fear = 1 - gear(g, 'calm'); m.sure = g.time < (k.sure || 0);
  const every = gear(g, 'lure'); if (every && !g.decoy && g.time > (k.nextLure ?? 4) && g.special?.id !== 'phantom') { k.nextLure = g.time + every; const l = lv(g, 'lure'), p = g.player, d = g.decoy = { x: p.x - p.dir * 30, y: p.y, vx: 0, vy: 0, lure: true }; later(g, l > 2 ? 3 : 2, () => { if (g.decoy === d) g.decoy = null; if (l === 5) blast(g, d.x, d.y, 80, 90, 'lure'); }); }
}
// More projectiles, and what the evolutions do to a weapon.
export function refit(g, id, w) {
  const more = gear(g, 'extrabarrel') + (rank(g, 'magazine') && g.time < (g.kit.loaded || 0) ? g.kit.quick : 0), hor = id === 'field' && rank(g, 'horizon'), mael = id === 'field' && rank(g, 'maelstrom'); if (!(more && w.shots) && !hor && !mael) return w; w = { ...w }; if (more && w.shots) w.shots += more;
  if (hor) { w.dmg *= 1 + hor.gain; w.radius *= 1 + hor.wide; } if (mael) w.radius *= 1 + Math.min(mael.most, g.kit.swell || 0); return w;
}
// A shot of the first weapons, the moment it appears.
export function ready(g, q) { q.set = true; if (!q.blast) q.pierce = (q.pierce || 0) + (lv(g, 'piercing') ? gear(g, 'piercing') : 0); const v = 1 + gear(g, 'coil'); if (q.blast) q.fast = v; else { q.vx *= v; q.vy *= v; } const gold = q.blast && rank(g, 'golden'); if (gold && g.rng() < gold.odds) { q.golden = true; q.dmg *= 5; } }

// How much more a hit hurts because of who takes it and in what state.
export function weigh(g, f, id) {
  const i = FOES[f.kind]; let m = f.shred ? 1 + f.shred : 1; if (f.frozen > 0 && f.brittle) m *= 2; if (g.modules.hunter && (i.boss || i.elite)) m *= 1 + gear(g, 'hunter'); if (!f.struck) { f.struck = true; m *= 1 + gear(g, 'targeting'); }
  const pl = f.sick > 0 && rank(g, 'plague'); if (pl) m *= 1 + pl.weak; const x = rank(g, 'crossfire'); if (x && (id === 'turret' || id === 'option')) { f[id === 'turret' ? 'tagT' : 'tagO'] = g.time; if (g.time - (f.tagT ?? -9) < 1.2 && g.time - (f.tagO ?? -9) < 1.2) m *= 1 + x.gain; } if (f.held > 0) m *= 1 + (rank(g, 'frozenhorizon')?.gain || 0); return m;
}
export function given(g, f, id, crit, amount) {
  if (crit) g.kit.crits++; const c = gear(g, 'coating'); if (c && g.rng() < c) chill(f, lv(g, 'coating') === 5 ? 2.4 : 1.2);
  if (f.net && id !== 'net' && !f.net.gone) for (const o of [...f.net.catch]) if (o !== f && !o.gone) strike(g, o, amount * f.net.share, 'net', true); onHit(g, f, id, crit, amount);
}
export function felled(g, f, id) {
  const info = FOES[f.kind], k = g.kit; k.kills++; if (info.xp) {
    const u = gear(g, 'unstable'); if (u && g.rng() < u) burst(g, f.x, f.y, lv(g, 'unstable') === 5 ? 50 : 34, 34, 'unstable'); if (lv(g, 'pump') && g.rng() < gear(g, 'pump')) heal(g, lv(g, 'pump') === 5 ? 2 : 1);
    const s = gear(g, 'salvage'); if (s) { if (g.rng() < s * .08) drop(g, f.x, f.y, 'credit'); if (g.rng() < s * .006) drop(g, f.x, f.y, g.rng() < .6 ? 'pulse' : 'repair'); } if (g.golden) for (let i = 0; i < 3; i++) shard(g, f.x + (g.rng() - .5) * 20, f.y + (g.rng() - .5) * 20, info.xp * .5);
  } onFall(g, f, id);
}
export const heal = mend;
// An explosion a moment later. There are never so many waiting that the game suffers.
export function burst(g, x, y, r, dmg, id) { if (g.fx.reduce((n, q) => n + (q.k === 'pop'), 0) < 16) put(g, 'pop', { x, y, life: .07 + g.rng() * .1, end: () => blast(g, x, y, r * stats(g).area, dmg, id) }); }
export function dodge(g) { const n = gear(g, 'evasion'); if (!n || g.rng() >= n) return false; g.player.inv = Math.max(g.player.inv, .35); emit(g, 'dodge', { x: g.player.x, y: g.player.y }); onDodge(g); return true; }
export function wounded(g, loss, shield) { const k = g.kit, p = g.player, st = gear(g, 'stasis'); if (st) { k.stasis = st; if (lv(g, 'stasis') === 5) clear(g, p.x, p.y, 150); } onWound(g, loss, shield); k.calm = 0; k.streak = 0; }
export const deadly = g => onDeadly(g);
// Someone touches the ship.
export function touched(g, f) { const n = lv(g, 'quills'), p = g.player; if (!n) return; const d = gear(g, 'quills'); strike(g, f, d, 'quills'); if (small(f)) for (let i = 0; i < (n > 2 ? 5 : 3); i++) away(g, f, p.x, p.y, 9); if (n === 5) inside(g, p.x, p.y, 60, o => { if (o !== f) strike(g, o, d * .6, 'quills'); }); }
