// What the evolutions of data/evolutions.js do. Those that only change a number of a weapon or a module are read there, with `rank`.
import { FOES, MAX_LEVEL } from '../data/index.js';
import { emit, strike, near, seen, closest, blast, stats, shard, hurt, turnTo, mendShield } from './game.js';
import { rank, several, openDark, amp } from './fusions.js';
import { put, shot, ray, leap, storm, thick, throwAt, ahead, toward, each, inside, clear, small, ignite, poison, chill, freeze, stun, silence, drag, away, kinds, strength, cast } from './tools.js';
import { splinters, flames, wave, bolt, javelin, bomb, lance, pool } from './arsenal.js';
import { every, later, burst, heal } from './gear.js';
import { solidAt } from './world.js';
const TAU = Math.PI * 2, count = (g, f) => g.fx.reduce((n, q) => n + !!f(q), 0), fast = g => Math.hypot(g.player.vx, g.player.vy) > stats(g).speed * .82;
const gold = (g, x, y, a, dmg, id, v = 420, pierce = 1) => g.shots.push({ id, kind: 'pulse', x, y, ...throwAt(a, v), r: 4, dmg, pierce, gold: true });
// Goes out, and comes back hurting again.
function boomerang(g, o, dist) { const p = g.player; return shot(g, { r: 6, pierce: 1e6, life: 4, x: p.x, y: p.y, ...o, wall(q) { if (!q.home) q.hit.clear(); q.home = q.ghost = true; }, mind(q, dt) { if (!q.home && Math.hypot(q.x - p.x, q.y - p.y) > dist) { q.home = q.ghost = true; q.hit.clear(); } if (q.home) { const d = Math.hypot(p.x - q.x, p.y - q.y) || 1; if (d < 16) q.gone = true; q.vx += ((p.x - q.x) / d * 420 - q.vx) * Math.min(1, dt * 9); q.vy += ((p.y - q.y) / d * 420 - q.vy) * Math.min(1, dt * 9); } } }); }

// ── A weapon has fired ─────────────────────────────────────────────────────────────────────
export function onFire(g, id, w, s) {
  const p = g.player, k = g.kit; let r;
  if (id === 'turret' && (r = rank(g, 'twin')) && (k.rounds += w.barrels) >= r.need) { k.rounds = 0; for (let i = 0; i < r.shots; i++) gold(g, p.x, p.y, g.turret.a + (i - (r.shots - 1) / 2) * .08, r.dmg, 'cannon'); emit(g, 'shot'); }
  if (id === 'cannon') {
    if ((r = rank(g, 'pearlgun')) && every(g, 'pearlgun', 1.3)) for (let i = 0; i < r.shots; i++) boomerang(g, { id: 'pearl', look: 'pearl', ...throwAt(ahead(g) + (i - (r.shots - 1) / 2) * .3, 380), dmg: r.dmg, r: 7 }, r.dist);
    if ((r = rank(g, 'skarrhstorm')) && every(g, 'skarrhstorm', .45)) for (let i = 0; i < r.shots; i++) gold(g, p.x, p.y, i / r.shots * TAU + g.time, w.dmg, 'cannon', 400, 2);
  }
  if ((id === 'cannon' || id === 'turret') && (r = rank(g, 'armageddon')) && every(g, 'armageddon', .9)) for (let i = 0; i < r.guns; i++) { const x = p.x + (i % 2 ? 1 : -1) * p.dir * (g.view.w - 30), y = p.y + (i < 2 ? -1 : 1) * g.view.h * .62, f = closest(g, x, y, 900), a = f ? Math.atan2(f.y - y, f.x - x) : (i % 2 ? ahead(g) + Math.PI : ahead(g)); k.guns ||= []; k.guns[i] = { a, t: g.time }; ray(g, { x, y, a, len: g.view.w * 2.2, w: 13, dmg: r.dmg, id: 'cannon', tone: 'red', life: .3, through: true }); }
  if (id === 'laser') {
    if ((r = rank(g, 'prisms')) && g.pearls.length && every(g, 'prisms', .55)) { const done = new Set(); for (let i = 0; i < r.rays; i++) { const q = g.pearls[i % g.pearls.length], f = closest(g, q.x, q.y, 300, done); if (!f) break; done.add(f); ray(g, { x: q.x, y: q.y, a: Math.atan2(f.y - q.y, f.x - q.x), len: 340, w: 4, dmg: r.dmg, id: 'laser', tone: 'gold' }); } }
    if ((r = rank(g, 'blacksun')) && every(g, 'blacksun', .6)) { const b = g.beams.at(-1); if (b) put(g, 'tear', { look: 'scar', x: p.x + p.dir * 16, y: p.y, a: ahead(g), len: b.len, w: 11 * s.area, dmg: r.dmg, life: r.life * amp(g, 'duration'), seed: g.rng() * 9 }); }
  }
  // The reflection of the ship, on the other side of the screen, fires too.
  if ((r = rank(g, 'betweenworlds')) && every(g, 'mirror' + id, .22)) { const x = p.x + p.dir * g.view.w * .55, a = toward(g, x, p.y, 380); shot(g, { id, look: 'echo', x, y: p.y, ...throwAt(a, 430), r: 5, dmg: Math.max(12, (w.dmg || 12) * (w.shots || 1)) * r.share, pierce: 1, ghost: true, quiet: true }); }
}
// ── A hit has been given ───────────────────────────────────────────────────────────────────
export function onHit(g, f, id) {
  let r; const k = g.kit; if (id === 'laser' && (r = rank(g, 'tesla')) && !(f.tesla > g.time) && count(g, q => q.k === 'spark') < 8) { f.tesla = g.time + .7; put(g, 'spark', { life: .2 }); const hit = leap(g, f.x, f.y, r.jumps, r.reach, r.dmg, 'tesla', new Set([f])); if (hit.length) emit(g, 'arc'); }
  if (id === 'field' && (r = rank(g, 'staticstorm')) && ++k.hits >= r.need && every(g, 'staticstorm', .5)) { k.hits = 0; storm(g, r.dmg, 'staticstorm'); } if (k.dawn > g.time && id !== 'dawn') heal(g, .05);
}
// Any explosion: how big and how strong it is in the end, and what it does to those inside.
export function swell(g, x, y, r, dmg, id) {
  const e = (id === 'missile' || id === 'cluster' || id === 'micro') && rank(g, 'emp'), m = rank(g, 'criticalmass'), k = g.kit; if (e) r *= 1 + e.wide; if (!m || id === 'nova') return [r, dmg]; k.booms = (k.booms || []).filter(b => g.time - b.t < .7); const n = Math.min(m.most, k.booms.reduce((s, b) => s + (Math.hypot(b.x - x, b.y - y) < r + 20), 0)); if (k.booms.length < 60) k.booms.push({ x, y, t: g.time }); return [r * Math.min(1.8, 1 + n * .06), dmg * (1 + n * m.gain)];
}
export function inBlast(g, f, id) { const e = (id === 'missile' || id === 'cluster' || id === 'micro') && rank(g, 'emp'); if (e) { silence(f, e.life); stun(f, e.life); } }
// A missile of a cluster that will not split any more.
export function lastBranch(g, q) {
  const v = rank(g, 'voidcluster'), n = rank(g, 'endlesssalvo'); if (v && g.rng() < v.odds && count(g, o => o.look === 'void') < 14) put(g, 'zone', { look: 'void', id: 'dark', x: q.x, y: q.y, r: 34 * stats(g).area, dmg: v.dmg, gap: .3, life: 1.5, pull: v.pull, from: 95 * stats(g).area });
  const c = rank(g, 'cluster'); if (n && c && g.rng() < n.odds && g.shots.reduce((s, o) => s + (o.id === 'cluster'), 0) < 8) g.shots.push({ id: 'cluster', kind: 'missile', x: q.x, y: q.y, a: g.rng() * TAU, speed: 110, vx: 0, vy: 0, r: 4, dmg: c.dmg, blast: c.blast, life: 3, arm: .2, left: Math.min(3, c.splits) });
}
// ── An enemy has fallen ────────────────────────────────────────────────────────────────────
export function onFall(g, f, id) {
  const info = FOES[f.kind], k = g.kit; let r; if (!info.xp) return;
  if (f.frozen > 0) { if (f.shatter) splinters(g, f.x, f.y, f.shatter, 22, 'cryoray', { look: 'ice' }); if ((r = rank(g, 'winter'))) splinters(g, f.x, f.y, r.frags, 24, 'shuriken', { look: 'ice', then: r.cold ? o => freeze(o, 1) : o => chill(o, 1) }); }
  if (f.venom > 0) { const v = g.weapons.venom && g.weapons.venom >= MAX_LEVEL; if (v && !g.fused.plague) { const o = closest(g, f.x, f.y, 90, new Set([f])); if (o) poison(g, o, Math.max(1, Math.round(f.venom / 2)), 5, f.toxin); } if ((r = rank(g, 'pandemic')) && count(g, q => q.k === 'wave') < 12) wave(g, { id: 'poison', look: 'venom', tone: 'green', x: f.x, y: f.y, reach: r.reach, dmg: r.dmg, life: .4, quiet: true, then: (o, { stacks }) => poison(g, o, stacks, 1e4, 4), stacks: r.stacks }); }
  if (f.burn > 0 && (r = rank(g, 'wildfire')) && count(g, q => q.k === 'wave') < 12) { wave(g, { id: 'burn', look: 'fire', tone: 'orange', x: f.x, y: f.y, reach: r.reach, dmg: r.dmg, life: .35, quiet: true, then: o => ignite(g, o, 2, 8) }); k.hot = g.time + 3; k.fed = Math.min(1, k.fed + .04); }
  if (id === 'torpedo' && (r = rank(g, 'reaction')) && g.rng() < r.odds) burst(g, f.x, f.y, r.blast, 60, 'torpedo');
  if (id === 'dark' && (r = rank(g, 'harvest')) && g.rng() < r.odds) { shard(g, f.x, f.y, info.xp); g.shards.at(-1).dark = true; }
  if (g.weapons.dyingstar && g.evolved.dyingstar && id === 'dyingstar') heal(g, .5);
  for (const q of g.fx) if (q.grow && q.look === 'acid' && q.r < 90 && near(f, q.x, q.y, q.r)) { q.r += 5; q.life += .25; break; }
  if (rank(g, 'carnival')) k.whirl = Math.min(1, (k.whirl || 0) + .03); if (g.time < (k.devour || 0)) heal(g, .4); else if ((r = rank(g, 'protocol')) && ++k.meals >= r.need) { k.meals = 0; k.devour = g.time + r.life * amp(g, 'duration'); emit(g, 'flare', { x: g.player.x, y: g.player.y }); }
  // Each kill is one more laser. When no more fit, they feed the sun that goes ahead.
  if ((r = rank(g, 'endlesslight')) && g.weapons.bouncer && g.rng() < .5) { const p = g.player, w = { dmg: 30, bounce: 4, pierce: 99 }; if (!bolt(g, p.x, p.y, g.rng() * TAU, w)) k.sun = Math.min(1, (k.sun || 0) + .02); }
  if (f.omen) { const kinds = new Set([f.kind]), r = rank(g, 'extinction'); if (r?.kinds > 1) { const o = g.foes.find(o => !o.gone && small(o) && o.kind !== f.kind && FOES[o.kind].xp && seen(g, o, 0)); if (o) kinds.add(o.kind); } later(g, .1, () => { emit(g, 'collapse', { x: f.x, y: f.y }); each(g, o => { if (!seen(g, o, 0)) return; if (kinds.has(o.kind) && small(o)) strike(g, o, o.hp * 4 + 9, 'omen', true); else if (r?.dmg) strike(g, o, r.dmg, 'omen', true); }); }); }
}
// ── The ship has been hit ──────────────────────────────────────────────────────────────────
export function onWound(g, loss, shield) {
  const p = g.player, k = g.kit; let r; k.wall = null;
  if (shield && (r = rank(g, 'phoenix'))) { wave(g, { id: 'phoenix', look: 'fire', tone: 'orange', reach: r.reach * stats(g).area, dmg: r.dmg, clears: true, then: f => ignite(g, f, 2, 10) }); g.hope = Math.min(100, g.hope + r.hope); }
  if ((r = rank(g, 'ossuary'))) for (let i = 0; i < r.shots; i++) lance(g, p.x, p.y, i / r.shots * TAU + g.rng() * .3, { dmg: r.dmg, life: 3, frags: 0 }, 70, { guard: r.guard });
  if ((r = rank(g, 'porcupine')) && every(g, 'porcupine', .5)) for (let i = 0; i < r.shots; i++) boomerang(g, { id: 'quillburst', look: 'quill', ...throwAt(i / r.shots * TAU, 400), dmg: r.dmg, r: 4, quiet: true }, 190);
  if ((r = rank(g, 'stormskin')) && every(g, 'stormskin', r.cd)) storm(g, r.dmg, 'arc');
  if ((r = rank(g, 'darkmirror'))) { const done = new Set(); for (let i = 0; i < r.shots; i++) { const f = closest(g, p.x, p.y, 420, done); if (!f) break; done.add(f); openDark(g, f, r.gain); } }
  const kn = rank(g, 'knives'); k.open = kn ? (k.open || 0) * kn.keep : 0;
}
export function onDodge(g) { const r = rank(g, 'untouchable'), p = g.player, k = g.kit; if (!r) return; k.streak = Math.min(r.most, k.streak + r.gain); const { x, y } = p; put(g, 'image', { x, y, dir: p.dir, life: .45, end: () => blast(g, x, y, r.blast, 50, 'image') }); }
// A hit that would be the last one. Leaves some hull when something prevents it.
export function onDeadly(g) {
  const p = g.player; let r; if ((r = rank(g, 'betweenworlds'))?.swap && every(g, 'swap', r.swap)) { p.hull = Math.max(20, stats(g).hull * .25); p.inv = 2; const x = p.x + p.dir * g.view.w * .5; if (!solidAt(g.world, x, p.y) && cast(g, p.x, p.y, ahead(g), Math.abs(x - p.x)) >= Math.abs(x - p.x) - 8) p.x = x; emit(g, 'dodge', { x: p.x, y: p.y, saved: true }); return; }
  if ((r = rank(g, 'secondchance')) && !(g.time < (g.kit.wait.chance ?? 0)) && g.rng() < r.odds) { g.kit.wait.chance = g.time + 60; p.hull = 1; p.inv = 2; emit(g, 'dodge', { x: p.x, y: p.y, saved: true }); }
}
// Whoever is run over instead of hurting the ship.
export function runOver(g, f) { const i = FOES[f.kind], ram = rank(g, 'ram'), k = g.kit; if (!small(f)) return false; if (g.time < (k.devour || 0)) { strike(g, f, 160, 'protocol'); return true; } if (ram && i.r <= ram.size && fast(g)) { strike(g, f, ram.dmg, 'ram'); return true; } return false; }

// ── The power of the ship, crystals and pearls ─────────────────────────────────────────────
export function onPower(g) {
  const p = g.player, k = g.kit; let r; if ((r = rank(g, 'lastlight'))) { g.hope = Math.max(g.hope, r.back); put(g, 'sweep', { life: r.life * amp(g, 'duration'), dmg: r.dmg }); }
  if ((r = rank(g, 'supernova')) && k.suns.length) { for (const q of k.suns) q.out = r.back; const x = p.x + p.dir * 120, y = p.y; blast(g, x, y, r.blast, r.dmg, 'suns'); inside(g, x, y, r.blast, f => ignite(g, f, 3, 16)); emit(g, 'collapse', { x, y }); }
}
kinds.sweep = (g, q, dt) => { if ((q.beat = (q.beat ?? 0) - dt) > 0) return; q.beat = .05; const p = g.player, a = q.t / q.life * TAU; for (const b of [a, a + Math.PI]) ray(g, { x: p.x, y: p.y, a: b, len: g.view.w * 1.2, w: 14, dmg: q.dmg * .5, id: 'laser', tone: 'gold', life: .1, through: true, quiet: true }); };
export function onCrystal(g, q) {
  const p = g.player, k = g.kit, s = stats(g); let r; if (q.dark) openDark(g, p, 1); if ((r = rank(g, 'maelstrom'))) k.swell = Math.min(r.most, (k.swell || 0) + .02);
  if ((r = rank(g, 'reactor')) && ++k.crystals >= r.need) { k.crystals = 0; heal(g, s.hull * r.heal); wave(g, { id: 'pulse', look: 'sound', tone: 'green', reach: Math.hypot(g.view.w, g.view.h), dmg: r.dmg, life: .6, with: p, quiet: true }); }
  if ((r = rank(g, 'voyage')) && g.run > 60) { if (p.charges < s.charges) mendShield(g, r.charge * 4 / s.recharge); else heal(g, r.heal); }
}
export function onPearl(g, b, q) {
  const r = rank(g, 'gravpearls'), c = rank(g, 'veilcrown'), k = g.kit, p = g.player; if (c && p.charges < stats(g).charges) mendShield(g, c.charge * 3 / stats(g).recharge); if (!r) return; k.caught = (k.caught || []).filter(t => g.time - t < 1); if (k.caught.length >= r.most * g.pearls.length) return; k.caught.push(g.time); shot(g, { id: 'pearl', look: 'back', x: q.x, y: q.y, ...throwAt(toward(g, q.x, q.y, 360), 380), r: 4, dmg: r.dmg, pierce: 1, quiet: true });
}
export const crown = g => { const c = rank(g, 'veilcrown'), s = stats(g).charges; return c && s && g.player.charges >= s ? 1 + c.wide : 1; };

// ── Each instant ───────────────────────────────────────────────────────────────────────────
export function stepEvolutions(g, dt) {
  const p = g.player, k = g.kit, F = g.fused; if (!Object.keys(F).length) return; const s = stats(g), A = s.area, on = id => F[id] ? rank(g, id) : null; let r;
  if ((r = on('firering'))) { k.orbit += dt * 1.6; k.ring = [0, 1, 2, 3].map(i => { const a = k.orbit * 1.2 + i * TAU / 4; return { a, x: p.x + Math.cos(a) * 46, y: p.y + Math.sin(a) * 38 }; }); if (every(g, 'firering', r.cd * s.cooldown)) for (const q of k.ring) if (!solidAt(g.world, q.x, q.y)) g.shots.push({ id: 'turret', kind: 'round', x: q.x, y: q.y, ...throwAt(q.a, 480), r: 2.5, dmg: r.dmg }); } else k.ring.length = 0;
  if ((r = on('horizon')) && g.weapons.field) { const R = weaponField(g) * A; if (g.pearls.length) g.pearls.forEach((q, i) => { const a = Math.atan2(q.y - p.y, q.x - p.x); q.x = p.x + Math.cos(a) * R; q.y = p.y + Math.sin(a) * R; }); inside(g, p.x, p.y, R * 1.7, f => { if (Math.hypot(f.x - p.x, f.y - p.y) > R * .9) drag(g, f, p.x, p.y, r.pull * dt); }); }
  if ((r = on('mechanics')) && k.calm > r.wait && g.options.length) heal(g, s.hull * r.heal * dt);
  if ((r = on('slipstream')) && p.inv <= 0 && (g.bullets.some(b => !b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 900) || g.foes.some(f => !f.gone && FOES[f.kind].dmg && near(f, p.x, p.y, 22)))) k.sure = g.time + r.life * amp(g, 'duration');
  if ((r = on('gravitywell')) && every(g, 'gravitywell', .1)) for (let i = 0; i < 14 && g.shards.length; i++) { const q = g.shards[Math.floor(g.rng() * g.shards.length)]; if (!q.pulled) inside(g, q.x, q.y, r.reach, f => drag(g, f, q.x, q.y, r.pull * .1)); }
  if ((r = on('pendrone'))) for (const h of k.halos) dash(g, h, r, dt); if ((r = on('laserdrones')) && k.halos.length && every(g, 'laserdrones', r.cd * s.cooldown)) { const a = g.rng() * TAU; for (const h of k.halos) for (let i = 0; i < 6; i++) ray(g, { x: h.x, y: h.y, a: a + i / 6 * TAU, len: r.len * A, w: 3, dmg: r.dmg, id: 'laser', tone: 'rift', quiet: true }); emit(g, 'laser'); }
  if ((r = on('skyfall')) && every(g, 'skyfall', r.cd * s.cooldown)) { const all = thick(g, r.shots, 30); for (let i = 0; i < r.shots; i++) { const f = all[i % Math.max(1, all.length)], x = f ? f.x + (g.rng() - .5) * 30 : p.x + (g.rng() - .5) * g.view.w * 1.5, y = f ? f.y : p.y + (g.rng() - .5) * g.view.h; const { wide } = r; later(g, i * .05, () => fallen(g, x, y, 46, wide * A)); } }
  if ((r = on('hungrymaw')) && k.mouth) { const m = k.mouth; if (every(g, 'bite', r.cd)) { const f = g.foes.find(f => !f.gone && FOES[f.kind].r <= r.size && small(f) && near(f, m.x, m.y, m.r)); if (f) bite(g, f, r.heal); else k.wait.bite = g.time + .1; } }
  if ((r = on('mirrordrive')) && fast(g)) { k.back = Math.min(2, (k.back || 0) + r.rate * dt); for (const b of g.bullets) if (k.back >= 1 && !b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < r.reach ** 2) { k.back--; b.gone = true; shot(g, { id: 'reflect', look: 'back', x: b.x, y: b.y, ...throwAt(Math.atan2(-b.vy, -b.vx), 380), r: 4, dmg: r.dmg, pierce: 1, quiet: true }); emit(g, 'block', { x: b.x, y: b.y }); } }
  if ((r = on('ghosts')) && p.trail.length > 30 && every(g, 'ghosts', .4)) { const w = 24 * r.share; for (let i = 0; i < r.count; i++) { const [x, y] = p.trail[Math.min(p.trail.length - 1, 22 + i * 20)]; shot(g, { id: 'option', look: 'echo', x, y, ...throwAt(toward(g, x, y, 340), 400), r: 4, dmg: w * 1.6, pierce: 1, quiet: true }); } }
  if ((r = on('maelstrom'))) { k.swell = Math.max(0, (k.swell || 0) - dt * .06); const R = weaponField(g) * A * 2.2; for (const q of g.shards) if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < R * R) q.pulled = true; inside(g, p.x, p.y, R, f => drag(g, f, p.x, p.y, r.pull * .5 * dt)); }
  if ((r = on('kaleidoscope')) && !F.endlesslight && every(g, 'kaleidoscope', .12)) { const all = g.fx.filter(q => q.id === 'bouncer' && q.k === 'shot' && !q.born); for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j]; if ((a.x - b.x) ** 2 + (a.y - b.y) ** 2 > 200 || a.met === b || a.t < .15) continue; a.met = b; b.met = a; const o = bolt(g, (a.x + b.x) / 2, (a.y + b.y) / 2, Math.atan2(a.vy + b.vy, a.vx + b.vx) + 1.57, { dmg: a.dmg * .6, bounce: 2, pierce: 3 }); if (o) { o.born = true; o.life = 1.6; } } }
  if ((r = on('abyss'))) { if (every(g, 'abyss', r.cd)) k.dark = g.time + r.life * amp(g, 'duration'); if (g.time < (k.dark || 0)) { each(g, f => silence(f, .2, true)); if (every(g, 'abyssbolt', .3)) for (let i = 0; i < 3; i++) { const f = pick(g); if (f) leap(g, f.x + 20, f.y - 90, 4, 150, r.dmg, 'arc'); } } }
  if ((r = on('carnival'))) carnival(g, r, dt, A);
  if ((r = on('glacier'))) { if (every(g, 'glacier', r.cd) && !k.wall) k.wall = { until: g.time + r.life * amp(g, 'duration') }; if (k.wall && g.time > k.wall.until) k.wall = null; if (k.wall) { const R = k.wall.r = 58; k.wall.turn = g.time * .7; for (const b of g.bullets) { const d = Math.hypot(b.x - p.x, b.y - p.y); if (d < R + 9 && d > R - 14) b.gone = true; } each(g, f => { const d = Math.hypot(f.x - p.x, f.y - p.y), q = FOES[f.kind].r; if (d < R + q + 6 && d > R - q - 10) { away(g, f, p.x, p.y, 200 * dt); chill(f, .5); if (r.dmg && !(f.iced > g.time)) { f.iced = g.time + .4; strike(g, f, r.dmg, 'glacier', true); } } }); } }
  if ((r = on('ghostengine'))) { if (fast(g) && every(g, 'ghostengine', r.cd)) k.ghost = g.time + r.life * amp(g, 'duration'); if (g.time < (k.ghost || 0)) { p.inv = Math.max(p.inv, .12); inside(g, p.x, p.y, 16, f => { if (!(f.ghosted > g.time)) { f.ghosted = g.time + .4; strike(g, f, r.dmg, 'ghost'); } }); } }
  if ((r = on('eclipse'))) { if (every(g, 'eclipse', r.cd)) { k.shade = g.time + r.life * amp(g, 'duration'); emit(g, 'warn'); } if (g.time < (k.shade || 0) && every(g, 'eclipsefall', .11)) { const f = g.rng() < .6 && pick(g), x = f ? f.x : p.x + (g.rng() - .5) * g.view.w * 1.8, y = f ? f.y : p.y + (g.rng() - .5) * g.view.h * 1.8; if (g.rng() < .5) bomb(g, x, y, r.dmg, 40); else fallen(g, x, y, r.dmg, 26); } }
  if ((r = on('protocol')) && g.time < (k.devour || 0) && every(g, 'maw', .2)) { const x = p.x + p.dir * 40; clear(g, x, p.y, 44); several(g, inside(g, x, p.y, 44, f => strike(g, f, r.dmg * .6, 'protocol', true))); }
  if ((r = on('endlesslight')) && k.sun > .05) { const R = (12 + 26 * k.sun) * (r.walls ? 1.4 : 1); k.sunAt = { x: p.x + p.dir * 74, y: p.y, r: R }; if (every(g, 'sun', .2)) several(g, inside(g, k.sunAt.x, p.y, R, f => strike(g, f, 30 + 50 * k.sun, 'bouncer', true))); } else k.sunAt = null;
  if ((r = on('crunch')) && every(g, 'crunch', r.cd)) { const x = p.x + p.dir * 90, y = p.y; const { dmg } = r; put(g, 'crunch', { x, y, life: 1.9, end() { emit(g, 'collapse', { x, y }); let n = 0; each(g, f => { if (seen(g, f, 0)) { n++; strike(g, f, dmg, 'crunch'); } }); several(g, n); emit(g, 'blast', { x, y, r: 130 }); g.bullets.length = 0; } }); emit(g, 'gravity'); }
  if ((r = on('extinction')) && every(g, 'extinction', r.cd)) { const by = new Map(); each(g, f => { if (small(f) && FOES[f.kind].xp && seen(g, f, -20)) by.set(f.kind, (by.get(f.kind) || 0) + 1); }); const [kind] = [...by].sort((a, b) => b[1] - a[1])[0] || [], f = g.foes.find(f => f.kind === kind && !f.gone && seen(g, f, -20)); if (f) { f.omen = true; emit(g, 'warn'); } else k.wait.extinction = g.time + 1; }
  if ((r = on('stormgod')) && every(g, 'stormgod', r.cd * s.cooldown)) { storm(g, r.dmg, 'arc', 26); if (r.again) for (let i = 0; i < 4; i++) { const f = pick(g); if (f) leap(g, f.x, f.y, 3, 120, r.dmg * .6, 'arc', new Set([f])); } }
  if ((r = on('livingleviathan'))) tails(g, r, dt);
  if ((r = on('dawn'))) { if (every(g, 'dawn', r.cd)) { k.dawn = g.time + r.life * amp(g, 'duration'); emit(g, 'flare', { x: p.x, y: p.y }); } if (g.time < (k.dawn || 0) && every(g, 'dawnburn', .5)) { let n = 0; each(g, f => { if (seen(g, f, 0)) { n++; strike(g, f, r.dmg, 'dawn', true); } }); several(g, n); } }
  if ((r = on('frozenhorizon'))) { const R = r.reach * A; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < R * R) { b.x -= b.vx * dt * .92; b.y -= b.vy * dt * .92; } each(g, f => { if (near(f, p.x, p.y, R - 8)) { f.held = 2; if (small(f)) f.snag = Math.max(f.snag || 0, .1); else chill(f, .2); } else if (f.held > 0 && --f.held <= 0 && r.burst) strike(g, f, r.burst, 'horizon'); }); }
}
const weaponField = g => g.kit.field || 58, pick = g => { for (let i = 0; i < 8; i++) { const f = g.foes[Math.floor(g.rng() * g.foes.length)]; if (f && !f.gone && f.kind !== 'keeper' && seen(g, f, -30)) return f; } return null; };
const fallen = (g, x, y, dmg, r) => put(g, 'fall', { x, y, life: .32, end() { blast(g, x, y, r, dmg, 'javelin'); if (count(g, q => q.look === 'fire' && q.k === 'zone') < 18) flames(g, x, y, r * .8, 9, 1.6, 'javelin'); } });
function bite(g, f, n) { const l = rank(g, 'leviathanheart'); strike(g, f, f.hp * 4 + 9, 'bite', true); if (!f.gone) return; heal(g, n); if (l) g.kit.grown = Math.min(l.most, g.kit.grown + l.gain); emit(g, 'bite', { x: f.x, y: f.y }); }
// A drone goes straight through whatever is ahead of its prey, and comes back.
function dash(g, h, r, dt) {
  if (!h.out) { if ((h.rest = (h.rest ?? 0) - dt) > 0) return; const f = closest(g, h.x, h.y, r.reach); if (!f) return; const a = Math.atan2(f.y - h.y, f.x - h.x); h.out = { a, left: r.reach * 1.1, hit: new Set() }; h.size = r.size; }
  const o = h.out, p = g.player; if (o.left > 0) { h.x += Math.cos(o.a) * 560 * dt; h.y += Math.sin(o.a) * 560 * dt; o.left -= 560 * dt; inside(g, h.x, h.y, 11 * r.size, f => { if (!o.hit.has(f)) { o.hit.add(f); strike(g, f, r.dmg, 'halo'); emit(g, 'spark', { x: h.x, y: h.y }); } }); return; } const d = Math.hypot(p.x - h.x, p.y - h.y) || 1; h.x += (p.x - h.x) / d * 480 * dt; h.y += (p.y - h.y) / d * 480 * dt; o.a = Math.atan2(p.y - h.y, p.x - h.x); if (d < 70) { h.out = null; h.rest = .45 * stats(g).cooldown; }
}
// Blades and chains that turn round the ship.
function carnival(g, r, dt, A) {
  const k = g.kit, p = g.player, kn = rank(g, 'knives'); k.whirl = Math.max(0, (k.whirl || 0) - dt * .06); k.open = kn ? Math.min(1, (k.open || 0) + dt / kn.time) : 0; const speed = 1 + r.most * k.whirl; k.spin = (k.spin || 0) + dt * 3.4 * speed; const R = (66 + k.open * (g.view.w * .8 - 66)) * A, n = 4 + Math.round(k.open * 6); k.knives = Array.from({ length: n }, (_, i) => { const a = k.spin / (1 + k.open * 1.6) + i / n * TAU, q = kn && i % 2 ? R * .55 : R; return { x: p.x + Math.cos(a) * q, y: p.y + Math.sin(a) * q * .85, a, r: r.wide * A }; });
  for (const q of k.knives) inside(g, q.x, q.y, q.r, f => { if (f.cut > g.time) return; f.cut = g.time + .28 / speed; strike(g, f, r.dmg * (1 + (kn?.gain || 0)), 'carnival', true); });
}
// The tail of the living ship: a chain of points that follow one another and strike.
function tails(g, r, dt) {
  const k = g.kit, p = g.player; k.tails ||= []; while (k.tails.length < r.tails) k.tails.push([]); const n = Math.round(r.len / 13); k.tails.forEach((t, j) => { while (t.length < n) t.push({ x: p.x, y: p.y }); let x = p.x - p.dir * 20, y = p.y + (j ? 8 : k.tails.length > 1 ? -8 : 0); t.forEach((q, i) => { const a = (p.dir > 0 ? Math.PI : 0) + Math.sin(g.time * 7 - i * .5 + j * 2) * (.25 + i * .09), tx = x + Math.cos(a) * 13, ty = y + Math.sin(a) * 13; q.x += (tx - q.x) * Math.min(1, dt * 20); q.y += (ty - q.y) * Math.min(1, dt * 20); ({ x, y } = q); }); for (let i = 1; i < t.length; i += 2) inside(g, t[i].x, t[i].y, 9, f => { if (f.lashed > g.time) return; f.lashed = g.time + .4; strike(g, f, r.dmg, 'tail'); if (r.elite && FOES[f.kind].elite && !f.gone && f.hp < f.maxHp * r.elite) bite(g, f, 6); }); });
}
// The black hole of the Big Crunch: it takes everything in sight to one point before it bursts.
kinds.crunch = (g, q, dt) => { clear(g, q.x, q.y, 60); each(g, f => { if (seen(g, f, 0)) { drag(g, f, q.x, q.y, 260 * dt); if (small(f)) f.slow = Math.max(f.slow, .2); } }); };
