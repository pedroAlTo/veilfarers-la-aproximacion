// The evolutions of two modules: when they are offered, what each one does, and what is remembered of them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, hurt, stats, makeOffers, openShop, buy, strike, shard } from '../src/rules/game.js';
import { FUSIONS, MODULES, PERKS, WEAPONS, MAX_LEVEL } from '../src/data/index.js';
import { several, travel, ready } from '../src/rules/fusions.js';
import { createLog } from '../src/rules/hangar.js';
const quiet = o => { const g = newGame({ seed: 3, ...o }); g.pending = []; g.weapons = {}; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; g.player.inv = 99; return g; };
const run = (g, s, ask = {}) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; step(g, ask); } };
const still = (g, dx, dy = 0, hp = 1e6) => { const f = spawn(g, 'scout', g.player.x + dx, g.player.y + dy, { plain: true }); f.hp = f.maxHp = hp; return f; };
const lost = f => f.maxHp - f.hp;

test('cada evolución sale de dos módulos que existen, y cada módulo sirve para una', () => {
  const used = Object.values(FUSIONS).flatMap(f => f.of); assert.equal(Object.keys(FUSIONS).length, 6); assert.deepEqual([...used].sort(), Object.keys(MODULES).sort()); for (const f of Object.values(FUSIONS)) { assert.equal(f.ranks.length, MAX_LEVEL); assert.equal(f.say.length, MAX_LEVEL); }
  for (const w of Object.values(WEAPONS)) assert.ok(MODULES[w.needs], w.name);
});
test('una evolución solo se ofrece con los dos módulos al máximo, los conserva y sube de rango', () => {
  for (const [id, f] of Object.entries(FUSIONS)) {
    const g = quiet(), has = () => { for (let i = 0; i < 60; i++) if (makeOffers(g, 5).some(o => o.kind === 'fusion')) return true; return false; }, [a, b] = f.of; g.modules = { [a]: 5, [b]: 4 }; assert.ok(!has() && !ready(g, id), id); g.modules[b] = 5; assert.ok(has(), id);
    for (let i = 0; i < 400 && g.fused[id] !== MAX_LEVEL; i++) { g.pending = ['level']; openShop(g); const k = g.offers.findIndex(o => o.kind === 'fusion'); if (!g.fused[id] && k >= 0) assert.deepEqual([g.offers[k].from, g.offers[k].to], [0, 1]); buy(g, k >= 0 ? k : 0); g.state = 'play'; } assert.equal(g.fused[id], MAX_LEVEL, id); assert.equal(g.modules[a], 5); assert.equal(g.modules[b], 5); for (let i = 0; i < 60; i++) assert.ok(!makeOffers(g, 5).some(o => o.kind === 'fusion' && o.id === id), id);
  }
});
test('Mega Magnet: cada cristal recogido suelta un pulso, mayor con el rango', () => {
  const hit = rank => { const g = quiet(); if (rank) g.fused.megamagnet = rank; const f = still(g, 50), far = still(g, 125); shard(g, g.player.x, g.player.y, 0); step(g, {}); step(g, {}); return [lost(f), lost(far)]; }; assert.equal(hit(0)[0], 0); const a = hit(1), b = hit(5); assert.ok(a[0] > 0 && a[1] === 0); assert.ok(b[0] > a[0] * 2 && b[1] > 0);
});
test('Energy Reflector: quita parte del golpe y lo devuelve en cadena, hasta 20', () => {
  const blow = rank => { const g = quiet(); if (rank) g.fused.reflector = rank; const all = Array.from({ length: 30 }, (_, i) => still(g, 40 + i * 6, (i % 3) * 8)); g.player.inv = 0; const was = g.player.hull; hurt(g, 20, 'test'); return [was - g.player.hull, all.filter(f => lost(f) > 0).length]; }; const [full, none] = blow(0); assert.equal(none, 0); const a = blow(1), b = blow(5); assert.equal(a[1], 4); assert.equal(b[1], 20); assert.ok(Math.abs(a[0] - full * .85) < 1e-6 && Math.abs(b[0] - full * .6) < 1e-6);
});
test('Black Matter: los críticos dejan una explosión que sigue y no se reproduce sola', () => {
  const g = quiet({ ship: 'ronin' }); g.fused.darkmatter = 1; g.modules.crit = 5; const f = still(g, 60); for (let i = 0; i < 60 && !g.darks.length; i++) strike(g, f, 1); assert.equal(g.darks.length, 1); const before = lost(f); f.x = g.darks[0].x; const at = [f.x, f.y]; let most = 0; for (let i = 0; i < 90; i++) { [f.x, f.y] = at; run(g, 1 / 60); most = Math.max(most, g.darks.length); } assert.ok(lost(f) > before + 20); assert.equal(most, 1); run(g, 1); assert.equal(g.darks.length, 0);
});
test('Advanced Life Support: un 0,01 % del casco por cristal y por rango', () => {
  for (const rank of [1, 5]) { const g = quiet(); g.fused.lifesupport = rank; g.player.hull = 50; for (let i = 0; i < 100; i++) shard(g, g.player.x, g.player.y, 0); step(g, {}); assert.ok(Math.abs(g.player.hull - 50 - stats(g).hull * .0001 * rank * 100) < 1e-6, String(g.player.hull)); }
});
test('Dynamic Shields: más distancia sin parar, recarga más rápida; al parar se pierde', () => {
  const wait = (rank, far) => { const g = quiet(); g.modules.shield = 5; if (rank) g.fused.dynamic = rank; g.run = far; g.player.charges = 0; g.player.recharge = 3; let t = 0; while (!g.player.charges && t < 10) { run(g, 1 / 60, { x: 1 }); g.run = far; t += 1 / 60; } return t; }; assert.ok(Math.abs(wait(0, 5000) - 3) < .1); assert.ok(wait(1, 5000) < 2.1); assert.ok(wait(5, 5000) < 1.1); assert.ok(wait(5, 0) > 2.9);
  const g = quiet(); for (let i = 0; i < 60; i++) travel(g, 2, 1 / 60); assert.equal(g.run, 120); for (let i = 0; i < 30; i++) travel(g, 0, 1 / 60); assert.equal(g.run, 0);
});
test('Mega Reload: cada golpe de área a varios suma un 0,1 % hasta el tope del rango', () => {
  const g = quiet(), s = stats(g); several(g, 5); assert.equal(g.surge, 0); g.fused.megareload = 1; several(g, 1); assert.equal(g.surge, 0); several(g, 2); assert.ok(Math.abs(g.surge - .001) < 1e-9); for (let i = 0; i < 999; i++) several(g, 3); assert.equal(g.surge, .15); assert.ok(Math.abs(stats(g).area / s.area - 1.15) < 1e-6); assert.ok(Math.abs(s.cooldown / stats(g).cooldown - 1.15) < 1e-6);
});
test('la colección recuerda lo que se ha llevado y no enseña lo demás', () => {
  let saved = null; const log = createLog(() => saved, v => { saved = v; }), g = quiet(); g.weapons = { cannon: 2 }; assert.deepEqual(log.meet(g), [['weapon', 'cannon']]); assert.deepEqual(log.meet(g), []); g.modules = { luck: 5, magnet: 5 }; g.fused.megamagnet = 2; g.evolved.cannon = true; assert.equal(log.meet(g).length, 4); g.weapons.cannon = 5; log.meet(g); const back = createLog(() => saved, () => {}); assert.equal(back.totals.weapon_cannon, 5); assert.equal(back.totals.fusion_megamagnet, 2); assert.equal(back.totals.evolution_cannon, 1); assert.equal(back.totals.fusion_reflector, 0); assert.ok(Object.keys(PERKS).every(id => back.level(id) === 0));
});
