// The evolutions of two upgrades: when they are offered, what each one does, and what is remembered of them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, hurt, stats, makeOffers, openShop, buy, strike, shard } from '../src/rules/game.js';
import { FUSIONS, MODULES, PERKS, WEAPONS, MAX_LEVEL, TOP_RANK } from '../src/data/index.js';
import { several, travel, ready, mates, armed, fitted, free, spend, levelOf } from '../src/rules/fusions.js';
import { createLog } from '../src/rules/hangar.js';
const quiet = o => { const g = newGame({ seed: 3, ...o }); g.pending = []; g.weapons = {}; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; g.player.inv = 99; return g; };
const run = (g, s, ask = {}) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; step(g, ask); } };
const still = (g, dx, dy = 0, hp = 1e6) => { const f = spawn(g, 'scout', g.player.x + dx, g.player.y + dy, { plain: true }); f.hp = f.maxHp = hp; return f; };
const lost = f => f.maxHp - f.hp;

// Puts a part on board as an evolution wants it, with everything it comes from.
const board = (g, id, level = MAX_LEVEL) => { if (id.startsWith('evo_')) { g.weapons[id.slice(4)] = MAX_LEVEL; if (level === MAX_LEVEL) g.evolved[id.slice(4)] = true; } else if (WEAPONS[id]) g.weapons[id] = level; else if (MODULES[id]) g.modules[id] = level; else { FUSIONS[id].of.forEach(m => board(g, m)); g.fused[id] = level; } };
test('cada evolución sale de dos piezas que existen, y todas las piezas sirven para algo', () => {
  const used = new Set(Object.values(FUSIONS).flatMap(f => f.of)), real = id => MODULES[id] || WEAPONS[id] || FUSIONS[id] || id.startsWith('evo_') && WEAPONS[id.slice(4)].evolution; assert.equal(Object.keys(FUSIONS).length, 7 + 79); assert.ok([...used].every(real)); assert.deepEqual(Object.keys(MODULES).filter(id => !used.has(id) && !Object.values(WEAPONS).some(w => w.needs === id)), ['hunter', 'salvage', 'targeting', 'calm', 'stasis']); assert.equal(new Set(Object.values(FUSIONS).map(f => [...f.of].sort().join())).size, 86); assert.ok(mates('missile').some(m => m.join() === 'cluster,option')); for (const f of Object.values(FUSIONS)) { assert.equal(f.ranks.length, TOP_RANK); assert.equal(f.say.length, TOP_RANK); }
  for (const w of Object.values(WEAPONS)) assert.equal(!!MODULES[w.needs], !!w.evolution, w.name);
});
test('una evolución solo se ofrece con sus dos piezas al máximo, los conserva y sube de rango', () => {
  for (const [id, f] of Object.entries(FUSIONS)) {
    const g = quiet({ known: { reach: 20 } }), mine = o => o.kind === 'fusion' && o.id === id, has = () => { for (let i = 0; i < 60; i++) if (makeOffers(g, 40).some(mine)) return true; return false; }, [a, b] = f.of; board(g, a); board(g, b, 9); assert.ok(!has() && !ready(g, id), id); board(g, b); assert.ok(has(), id); const now = () => JSON.stringify([Object.entries(g.weapons).map(([k, n]) => [k, k === 'cannon' ? Math.min(MAX_LEVEL, n) : n]), g.modules]), kept = now(); // The weapon of the ship goes on growing.
    for (let i = 0; i < 400 && g.fused[id] !== TOP_RANK; i++) { g.pending = ['level']; openShop(g); g.offers = makeOffers(g, 40); const k = g.offers.findIndex(mine); if (!g.fused[id] && k >= 0) assert.deepEqual([g.offers[k].from, g.offers[k].to], [0, 1]); if (k >= 0) buy(g, k); while (g.chain) buy(g, 0); g.taken = false; g.state = 'play'; } assert.equal(g.fused[id], TOP_RANK, id); assert.equal(now(), kept); assert.ok(!has(), id);
  }
});
test('Mega Magnet: cada cristal recogido suelta un pulso, mayor con el rango', () => {
  const hit = rank => { const g = quiet(); if (rank) g.fused.megamagnet = rank; const f = still(g, 50), far = still(g, 125); shard(g, g.player.x, g.player.y, 0); step(g, {}); step(g, {}); return [lost(f), lost(far)]; }; assert.equal(hit(0)[0], 0); const a = hit(1), b = hit(10); assert.ok(a[0] > 0 && a[1] === 0); assert.ok(b[0] > a[0] * 2 && b[1] > 0);
});
test('Energy Reflector: quita parte del golpe y lo devuelve en cadena, hasta 20', () => {
  const blow = rank => { const g = quiet(); if (rank) g.fused.reflector = rank; const all = Array.from({ length: 30 }, (_, i) => still(g, 40 + i * 6, (i % 3) * 8)); g.player.inv = 0; g.player.charges = 0; const was = g.player.hull; hurt(g, 20, 'test'); return [was - g.player.hull, all.filter(f => lost(f) > 0).length]; }; const [full, none] = blow(0); assert.equal(none, 0); const a = blow(1), b = blow(10); assert.equal(a[1], 4); assert.equal(b[1], 20); assert.ok(Math.abs(a[0] - full * .85) < 1e-6 && Math.abs(b[0] - full * (1 - FUSIONS.reflector.ranks[9].absorb)) < 1e-6);
});
test('Black Matter: los críticos dejan una explosión que sigue y no se reproduce sola', () => {
  const g = quiet({ ship: 'ronin' }); g.fused.darkmatter = 1; g.modules.crit = 10; const f = still(g, 60); for (let i = 0; i < 60 && !g.darks.length; i++) strike(g, f, 1); assert.equal(g.darks.length, 1); const before = lost(f); f.x = g.darks[0].x; const at = [f.x, f.y]; let most = 0; for (let i = 0; i < 90; i++) { [f.x, f.y] = at; run(g, 1 / 60); most = Math.max(most, g.darks.length); } assert.ok(lost(f) > before + 20); assert.equal(most, 1); run(g, 1); assert.equal(g.darks.length, 0);
});
test('Advanced Life Support: un 0,01 % del casco por cristal y cada dos rangos', () => {
  for (const rank of [1, 5]) { const g = quiet(); g.fused.lifesupport = rank === 1 ? 1 : 10; g.player.hull = 50; for (let i = 0; i < 100; i++) shard(g, g.player.x, g.player.y, 0); step(g, {}); assert.ok(Math.abs(g.player.hull - 50 - stats(g).hull * FUSIONS.lifesupport.ranks[rank === 1 ? 0 : 9].heal * 100) < 1e-6, String(g.player.hull)); }
});
test('Dynamic Shields: más distancia sin parar, recarga más rápida; al parar se pierde', () => {
  const wait = (rank, far) => { const g = quiet(); g.modules.shield = 10; if (rank) g.fused.dynamic = rank; g.run = far; g.player.charges = 0; g.player.calm = 9; const one = stats(g).recharge; let t = 0; while (g.player.charges < 1 && t < 40) { run(g, 1 / 60, { x: 1 }); g.run = far; t += 1 / 60; } return t / one; }; assert.ok(Math.abs(wait(0, 5000) - 1) < .05); assert.ok(wait(1, 5000) < .7); assert.ok(wait(10, 5000) < .37); assert.ok(wait(10, 0) > .95);
  const g = quiet(); for (let i = 0; i < 60; i++) travel(g, 2, 1 / 60); assert.equal(g.run, 120); for (let i = 0; i < 30; i++) travel(g, 0, 1 / 60); assert.equal(g.run, 0);
});
test('Mega Reload: cada golpe de área a varios suma un 0,1 % hasta el tope del rango', () => {
  const g = quiet(), s = stats(g); several(g, 5); assert.equal(g.surge, 0); g.fused.megareload = 1; several(g, 1); assert.equal(g.surge, 0); several(g, 2); assert.ok(Math.abs(g.surge - .001) < 1e-9); for (let i = 0; i < 999; i++) several(g, 3); assert.equal(g.surge, .15); assert.ok(Math.abs(stats(g).area / s.area - 1.15) < 1e-6); assert.ok(Math.abs(s.cooldown / stats(g).cooldown - 1.15) < 1e-6);
});
test('la colección recuerda lo que se ha llevado y no enseña lo demás', () => {
  let saved = null; const log = createLog(() => saved, v => { saved = v; }), g = quiet(); g.weapons = { cannon: 2 }; assert.deepEqual(log.meet(g), [['weapon', 'cannon']]); assert.deepEqual(log.meet(g), []); g.modules = { luck: 10, magnet: 10 }; g.fused.megamagnet = 2; g.evolved.cannon = 3; assert.equal(log.meet(g).length, 4); g.weapons.cannon = 10; log.meet(g); const back = createLog(() => saved, () => {}); assert.equal(back.totals.weapon_cannon, 10); assert.equal(back.totals.fusion_megamagnet, 2); assert.equal(back.totals.evolution_cannon, 3); assert.equal(back.totals.fusion_reflector, 0); assert.ok(Object.keys(PERKS).every(id => back.level(id) === 0));
});
test('Cluster Launchers: el misil se divide tantas veces como dice su rango, y solo si acierta', () => {
  const chain = (rank, foes) => { const g = quiet(); g.fused.cluster = rank; g.options = [{ x: g.player.x, y: g.player.y }]; const all = Array.from({ length: foes }, (_, i) => still(g, 60 + (i % 6) * 26, (i / 6 | 0) * 24 - 40)); let deep = 0, most = 0; run(g, 1.05); for (let i = 0; i < 240; i++) { g.salvoWait = 9; g.pending = []; g.state = 'play'; step(g, {}); for (const q of g.shots) if (q.id === 'micro') deep = Math.max(deep, FUSIONS.cluster.ranks[rank - 1].splits - q.left); most = Math.max(most, g.shots.length); } return [deep, all.reduce((n, f) => n + lost(f), 0), most]; };
  assert.equal(chain(1, 24)[0], 2); assert.equal(chain(6, 24)[0], 4); const a = chain(1, 24), b = chain(10, 24); assert.equal(b[0], 5); assert.ok(b[1] > a[1] * 3 && b[2] <= 76, `${a} ${b}`); assert.equal(chain(10, 0)[0], 0);
});
test('Turret Fire: apunta a donde va la nave y gira por el casco', () => {
  const g = quiet(); g.weapons = { turret: 10 }; run(g, 1, { x: 1 }); assert.ok(Math.abs(g.turret.a) < .1 && g.turret.x > g.player.x + 15); assert.ok(g.shots.length > 8); run(g, .5, { y: 1 }); assert.ok(g.turret.a > .8 && g.turret.y > g.player.y + 8, String(g.turret.a)); run(g, .6, { x: -1 }); assert.ok(Math.cos(g.turret.a) < -.8 && g.turret.x < g.player.x - 12);
});
test('evolucionar consume las dos piezas: dejan su sitio, no sirven para otra y conservan su fuerza', () => {
  const take = (g, id) => { for (let i = 0; i < 80; i++) { g.pending = ['level']; openShop(g); g.offers = makeOffers(g, 60); g.taken = false; const k = g.offers.findIndex(o => o.id === id && (o.kind === 'evolution' || o.kind === 'fusion')); if (k >= 0) { buy(g, k); g.chain = null; g.state = 'play'; g.pending = []; return true; } } return false; };
  const g = quiet({ known: { reach: 20 } }); g.weapons = { laser: 10, arc: 10, cannon: 10, missile: 10 }; g.modules = Object.fromEntries([WEAPONS.missile.needs, 'calm', 'stasis', 'hunter', 'salvage', 'learn'].map(id => [id, 10])); const power = stats(g).damage;
  const fresh = kind => { for (let i = 0; i < 80; i++) if (makeOffers(g, 60).some(o => o.kind === kind && !o.from)) return true; return false; }; assert.ok(!fresh('weapon') && !fresh('module')); assert.ok(take(g, 'tesla')); assert.ok(g.spent.laser && g.spent.arc); assert.deepEqual(armed(g), ['cannon', 'missile']); assert.ok(fresh('weapon')); assert.equal(g.weapons.laser, 10); assert.equal(stats(g).damage, power);
  for (const [f, m] of mates('laser')) if (f !== 'tesla') { board(g, m); assert.ok(!ready(g, f), f); }
  const h = quiet({ known: { reach: 20 } }); h.weapons = { missile: 10 }; h.modules = { [WEAPONS.missile.needs]: 10 }; assert.ok(take(h, 'missile')); assert.deepEqual([armed(h), fitted(h)], [[], []]);
});
test('todas las evoluciones se pueden montar de verdad, también las que llevan la misma pieza dos veces', () => {
  const make = (g, id) => { if (id.startsWith('evo_')) { const w = id.slice(4), m = WEAPONS[w].needs; g.weapons[w] = 10; g.modules[m] ??= 10; assert.ok(free(g, m, id) && free(g, w, id), id); g.evolved[w] = 10; spend(g, id); } else if (FUSIONS[id]) { if (g.fused[id]) return; FUSIONS[id].of.forEach(m => make(g, m)); assert.ok(ready(g, id), id); g.fused[id] = 10; spend(g, id); } else if (WEAPONS[id]) g.weapons[id] = 10; else g.modules[id] = 10; };
  for (const id of Object.keys(FUSIONS)) { make(quiet(), id); const g = quiet(); FUSIONS[id].of.slice().reverse().forEach(m => make(g, m)); assert.ok(ready(g, id), id); }
});
test('al subir una evolución suben sus dos piezas lo mismo, hasta su tope', () => {
  const up = (g, id, to) => { const from = levelOf(g, FUSIONS[id] ? id : 'evo_' + id); g.pending = ['level']; openShop(g); g.offers = [{ kind: FUSIONS[id] ? 'fusion' : 'weapon', id, tier: 1, from, to, power: 0 }]; g.taken = false; buy(g, 0); };
  const g = quiet(), m = WEAPONS.cannon.needs; g.weapons = { cannon: 10 }; g.modules = { [m]: 1 }; g.evolved.cannon = 1; spend(g, 'evo_cannon'); up(g, 'cannon', 3); assert.equal(g.modules[m], 3); up(g, 'cannon', 19); assert.equal(g.modules[m], 10); assert.equal(g.weapons.cannon, 20, 'la de la nave llega a 20');
  // Of an evolution of evolutions, down to the last piece.
  const [id, f] = Object.entries(FUSIONS).find(([, q]) => FUSIONS[q.of[0]] && !FUSIONS[q.of[0]].of.some(x => FUSIONS[x] || x.startsWith('evo_'))), h = quiet(), [a, b] = f.of; board(h, a); board(h, b); spend(h, a); h.fused[id] = 1; spend(h, id); up(h, id, 4); assert.equal(h.fused[a], 13); up(h, id, 20); assert.equal(h.fused[a], 20); assert.ok(armed(h).length + fitted(h).length <= 2);
});
