// The weapons, modules and evolutions that open with the regions crossed: when they open, and that each one does something.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, stats, makeOffers, buy, shard, strike, weaponStats, bullet } from '../src/rules/game.js';
import { ARSENAL, GEAR, EVOLUTIONS, WEAPONS, MODULES, FUSIONS, OPENS, MAX_LEVEL, OWN_TOP, TOP_RANK, tierOf } from '../src/data/index.js';
import { levelOf } from '../src/rules/fusions.js';
import { createLog } from '../src/rules/hangar.js';
const quiet = o => { const g = newGame({ seed: 3, known: { reach: 20 }, ...o }); g.pending = []; g.weapons = {}; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; g.player.inv = 0; return g; };
const board = (g, id) => { if (id.startsWith('evo_')) { g.weapons[id.slice(4)] = MAX_LEVEL; g.evolved[id.slice(4)] = true; } else if (WEAPONS[id]) g.weapons[id] = MAX_LEVEL; else if (MODULES[id]) g.modules[id] = MAX_LEVEL; else { FUSIONS[id].of.forEach(m => board(g, m)); g.fused[id] = MAX_LEVEL; } };
// A crowd round the ship, some seconds of play, and what is left of it: damage, kills, hull, experience.
function brawl(g, secs = 8, look, power = true, hp = 70) {
  const all = []; let hits = 0; for (let i = 0; i < secs * 60; i++) {
    g.pending = []; g.state = 'play'; g.stay = 5; g.beast = null; if (g.player.hull < 40) g.player.hull = stats(g).hull; if (i % 30 === 0) while (g.foes.filter(f => !f.gone).length < 22) { const a = g.rng() * 6.28, r = 60 + g.rng() * 190, f = spawn(g, 'scout', g.player.x + Math.cos(a) * r, g.player.y + Math.sin(a) * r * .6, { plain: true }); f.hp = f.maxHp = hp; all.push(f); }
    if (i % 20 === 0) shard(g, g.player.x + 4, g.player.y, 1); step(g, { x: Math.sin(i / 90) > 0 ? 1 : -1, y: Math.cos(i / 70), nova: power && i % 240 === 239 }); if (i % 240 === 200) g.hope = 100; assert.ok([g.player.x, g.player.y, g.player.hull, g.xp].every(Number.isFinite)); assert.ok(g.fx.length < 400); look?.(g, i); hits += g.events.length;
  } return JSON.stringify([Math.round(all.reduce((n, f) => n + f.maxHp - Math.max(0, f.hp), 0)), g.kills, Math.round(g.player.hull * 10), Math.round(g.xp), g.level, hits]);
}
test('cada nivel de arsenal se abre al superar más de 3, 6 y 10 regiones en una vida', () => {
  assert.deepEqual([1, 3, 4, 6, 7, 10, 11, 40].map(tierOf), [1, 1, 2, 2, 3, 3, 4, 4]); assert.deepEqual(OPENS.slice(2), [4, 7, 11]);
  const count = (list, t) => Object.values(list).filter(o => o.tier === t).length; assert.deepEqual([2, 3, 4].map(t => count(ARSENAL, t)), [10, 15, 16]); assert.equal(Object.keys(GEAR).length, 20); assert.equal(Object.keys(EVOLUTIONS).length, 80);
  for (const [reach, top] of [[0, 1], [4, 2], [7, 3], [11, 4]]) { const g = quiet({ known: { reach } }); assert.equal(g.tier, top); const seen = new Set(); for (let i = 0; i < 300; i++) for (const o of makeOffers(g, 6)) seen.add((WEAPONS[o.id] || MODULES[o.id] || FUSIONS[o.id])?.tier || 1); assert.equal(Math.max(...seen), top); assert.equal(seen.size, top); }
});
test('se abre en plena partida, contando solo las regiones de esta vida', () => {
  const at = (from, now) => { const g = quiet({ known: {}, stage: from }); g.depths = g.depths.map(() => now); g.kit.at = 0; step(g, {}); return [g.tier, g.events.filter(e => e.type === 'arsenal').map(e => e.tier).join()]; }; assert.deepEqual(at(0, 2), [1, '']); assert.deepEqual(at(0, 3), [2, '2']); assert.deepEqual(at(0, 10), [4, '4']); assert.deepEqual(at(2, 4), [1, '']); assert.deepEqual(at(2, 5), [2, '2']);
});
test('lo abierto se recuerda, y quien ya había llegado lejos no lo pierde', () => { let kept = JSON.stringify({ deepest: 8 }); const log = createLog(() => kept, v => { kept = v; }); assert.equal(log.totals.reach, 8); log.add('reach', 3); assert.equal(createLog(() => kept, () => {}).totals.reach, 11); });
test('lo nuevo no quita sitio a mejorar lo que se lleva', () => { const share = reach => { const g = quiet({ known: { reach } }); g.weapons = { cannon: 2, missile: 2 }; g.modules = { hull: 1, damage: 2 }; let up = 0, n = 0; for (let i = 0; i < 1500; i++) for (const o of makeOffers(g, 3)) { n++; if (o.from) up++; } return up / n; }; const a = share(0), b = share(20); assert.ok(Math.abs(a - b) < .08, `${a} ${b}`); });
test('cada arma nueva hace daño, y más al subir y al evolucionar', () => {
  for (const [id, w] of Object.entries(WEAPONS).filter(([k]) => ARSENAL[k])) { const deal = (level, evo) => { let sum = 0; for (const seed of [3, 4]) { const g = quiet({ seed }); g.weapons[id] = level; if (evo) g.evolved[id] = true; sum += JSON.parse(brawl(g, 7, null, false, 2500))[0]; } return sum; }, a = deal(1), b = deal(MAX_LEVEL); assert.ok(a > 0, `${id} level 1`); assert.ok(b > a * 1.15, `${id} ${a} ${b}`); if (w.evolution) assert.ok(deal(MAX_LEVEL, true) > b * .85, `${id} evolved`); assert.equal(w.levels.length, MAX_LEVEL); assert.equal(w.say.length, MAX_LEVEL); }
});
test('Hunter Protocol: la segunda torreta apunta sola', () => { const g = quiet(); board(g, 'evo_turret'); const f = spawn(g, 'scout', g.player.x - 80, g.player.y, { plain: true }); f.hp = f.maxHp = 1e6; for (let i = 0; i < 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 1; step(g, { x: .3 }); } assert.ok(g.turret.twin && Math.cos(g.turret.twin.a) < 0 && Math.cos(g.turret.a) > 0); assert.ok(weaponStats(g, 'turret').second); });
// Those whose effect needs something that does not happen in the crowd are looked at one by one below.
const CALM = new Set(['radar', 'archive', 'hunter']);
test('cada módulo nuevo cambia el combate', () => {
  for (const id of Object.keys(GEAR)) { if (CALM.has(id)) continue; const w = { longburn: ['plasma', 'venom'], extrabarrel: ['flakgun'], quills: ['quillburst'], hunter: ['missile'], coil: ['javelin'], unstable: ['grenade'], pump: ['venom'], coating: ['shuriken'], calm: ['cannon'], medic: ['cannon'] }[id] || ['cannon', 'missile'], fight = (on, hp) => { const g = quiet(); for (const k of w) g.weapons[k] = 8; if (on) g.modules[id] = MAX_LEVEL; if (id === 'medic' || id === 'adrenal') g.player.hull = 60; const start = JSON.stringify(stats(g)); return brawl(g, 10, null, true, hp) + g.fear.toFixed(2) + g.player.charges.toFixed(1) + start; }; assert.ok([70, 500].some(hp => fight(true, hp) !== fight(false, hp)), id); }
});
test('cada evolución nueva funciona y se nota', () => {
  for (const [id, f] of Object.entries(FUSIONS).filter(([k]) => EVOLUTIONS[k])) { if (CALM.has(id)) continue; const fight = on => { const g = quiet(); f.of.forEach(m => board(g, m)); if (!Object.keys(g.weapons).length) g.weapons.cannon = 3; if (on) g.fused[id] = MAX_LEVEL; const shots = id === 'mirrordrive' && (g => { if (g.bullets.length < 9) for (let i = 0; i < 9; i++) bullet(g, g.player.x + 40 + i * 3, g.player.y + (i - 4) * 5, Math.PI, 40); }); let pull = 0; const out = brawl(g, 9, g => { if (shots) shots(g); pull += g.fx.length + g.shards.reduce((n, q) => n + q.x % 7, 0); }); return out + Math.round(pull) + JSON.stringify(stats(g)); }; assert.notEqual(fight(true), fight(false), id); assert.equal(f.ranks.length, TOP_RANK); assert.equal(f.say.length, TOP_RANK); }
});
test('Hunter Eye: más daño a los jefes', () => { const hit = on => { const g = quiet(); if (on) g.modules.hunter = MAX_LEVEL; const f = spawn(g, 'kraken', g.player.x + 60, g.player.y, { plain: true }); f.hp = f.maxHp = 1e6; strike(g, f, 100, 'cannon', true); return 1e6 - f.hp; }; assert.ok(Math.abs(hit(true) / hit(false) - 1.45) < .01); });
test('Fate Archive: a veces hay una opción más, nunca más de cinco', () => { const g = quiet(); board(g, 'archive'); let more = 0; for (let i = 0; i < 200; i++) { g.pending = ['level']; g.state = 'play'; step(g, {}); if (g.offers.length > 3) more++; assert.ok(g.offers.length <= 5); g.pending = []; g.state = 'play'; } assert.ok(more > 10, String(more)); });
test('todo a la vez no pasa del tiempo de un fotograma', () => { const g = quiet(); for (const id of ['spit', 'suns', 'vortex', 'jelly', 'mortar']) g.weapons[id] = MAX_LEVEL; for (const id of Object.keys(EVOLUTIONS)) g.fused[id] = TOP_RANK; const t = performance.now(); brawl(g, 10); assert.ok((performance.now() - t) / 600 < 6, String((performance.now() - t) / 600)); });
test('las evoluciones llegan al nivel 20, no empeoran nunca, y desde el 10 ya sirven para la siguiente', () => {
  for (const [id, f] of Object.entries(FUSIONS)) for (let i = 9; i < TOP_RANK - 1; i++) { assert.notDeepEqual(f.ranks[i + 1], f.ranks[i - 1], id + i); assert.ok(f.say[i].length > 2 && Object.values(f.ranks[i]).every(Number.isFinite), id); }
  const g = quiet(), chance = () => { for (let i = 0; i < 80; i++) if (makeOffers(g, 40).some(o => o.id === 'voidcluster')) return true; return false; }; board(g, 'cluster'); board(g, 'darkmatter'); g.fused.cluster = MAX_LEVEL - 1; assert.ok(!chance()); g.fused.cluster = MAX_LEVEL; assert.ok(chance()); g.fused.cluster = 16; assert.ok(chance());
});
test('un arma evolucionada empieza en 1 y sube hasta 20 con más daño', () => {
  const g = quiet(); g.weapons.cannon = MAX_LEVEL; g.modules.haste = 1; g.tier = 1; const take = f => { g.offers = makeOffers(g, 40); const i = g.offers.findIndex(f); assert.ok(i >= 0); g.taken = false; g.pending = ['level']; g.state = 'shop'; g.events = []; buy(g, i); while (g.chain) buy(g, 0); return g.events; }; assert.ok(take(o => o.kind === 'evolution').some(e => e.type === 'evolve')); assert.equal(g.evolved.cannon, 1); assert.equal(levelOf(g, 'evo_cannon'), 1);
  let n = 0; while (g.evolved.cannon < TOP_RANK && n++ < 40) take(o => o.id === 'cannon'); assert.equal(g.evolved.cannon, TOP_RANK); assert.equal(g.weapons.cannon, OWN_TOP, 'la de la nave crece con ella'); assert.ok(g.power.cannon >= 9);
});
