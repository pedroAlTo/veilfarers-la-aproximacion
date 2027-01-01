// The fleet, the workshop, the missions one by one and the diamond chest.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, hurt, mend, fell, stats, openShop, makeOffers, unveiling } from '../src/rules/game.js';
import { FOES, PRIZES, HOUSES, SHIPS, PERKS, MISSIONS, RICH, WEAPONS, STAGES, UNVEIL, CORES, FOUND_WORDS, WRECK_WORDS, TWIN } from '../src/data/index.js';
import { arena, boxHits, MID, TILE } from '../src/rules/world.js';
import { createLog } from '../src/rules/hangar.js';
import { TOTALS, BESTS, clean } from '../src/rules/deeds.js';
import { readFileSync, existsSync } from 'node:fs';
import { FLEET } from '../src/draw/ships.js';
const quiet = o => { const g = newGame(o); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; return g; };
const run = (g, s, ask = {}) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; step(g, ask); } };
const memory = () => { let saved = null; return createLog(() => saved, v => { saved = v; }); };

test('las 96 naves tienen dibujo, datos completos y una forma de conseguirse', () => {
  const ids = Object.keys(SHIPS), log = memory(); assert.equal(ids.length, 96);
  for (const id of ids) { const s = SHIPS[id]; assert.ok(FLEET[id], id + ' sin dibujo'); assert.ok(s.name && s.role && s.passive && s.power.name && s.power.text && s.bars.length === 4 && s.bars.every(n => n >= 1 && n <= 6) && s.hull > 0, id); for (const w of Object.keys(s.start)) assert.ok(WEAPONS[w], id); if (s.unlock) assert.ok(s.unlock.stat in log.totals && s.unlock.text, id); if (s.found != null) assert.equal(s.unlock.stat, 'ship_' + id); }
  assert.equal(new Set(ids.map(id => SHIPS[id].name)).size, 96); assert.equal(new Set(ids.map(id => SHIPS[id].power.name)).size, 96); assert.equal(new Set(ids.map(id => SHIPS[id].passive)).size, 96);
  STAGES.forEach((s, r) => { if (s.room || s.lane) assert.ok(ids.every(id => SHIPS[id].found !== r), s.name); }); const secret = ids.filter(id => SHIPS[id].secret); assert.deepEqual(secret, ['devourer', 'bubble']); assert.equal(SHIPS.devourer.unlock.stat, 'devourer');
});
test('cada poder hace daño o protege, se gasta y termina', () => {
  for (const ship of Object.keys(SHIPS)) {
    const g = quiet({ ship, seed: 3 }); g.weapons = {}; for (let i = 0; i < 10; i++) spawn(g, 'scout', g.player.x + 60 + i * 11, g.player.y + (i % 3 - 1) * 12); const all = [...g.foes], hp = () => all.reduce((n, f) => n + (f.gone ? 0 : Math.max(0, f.hp)), 0), before = hp(); g.hope = 100; step(g, { nova: true }); assert.ok(g.hope < 60, ship); assert.equal(!!g.special, SHIPS[ship].power.life > 0, ship);
    let safe = false; for (let i = 0; i < SHIPS[ship].power.life * 60 + 30; i++) { g.pending = []; g.state = 'play'; step(g, {}); safe ||= g.player.inv > 0 || !!g.decoy || g.player.shield > 0; } assert.equal(g.special, null, ship); assert.ok(hp() < before || safe, ship);
  }
});
test('una nave perdida aparece en cada región hasta que se encuentran todas', () => {
  for (let r = 0; r < STAGES.length; r++) { if (STAGES[r].room || STAGES[r].lane) continue; const here = Object.keys(SHIPS).filter(id => SHIPS[id].found === r), seen = []; for (;;) { const g = newGame({ seed: 4, route: [r], found: seen }), hulk = g.items.find(o => o.kind === 'hulk'); if (!hulk) { assert.ok(g.items.some(o => o.kind === 'core' && o.value === CORES.wreck)); break; } assert.ok(here.includes(hulk.ship) && !seen.includes(hulk.ship)); seen.push(hulk.ship); } assert.equal(seen.length, here.length); }
});
test('una nave perdida es una silueta hasta que se toca: se desvela, se guarda y se va', () => {
  const g = quiet({ seed: 4, route: [1] }), o = g.items.find(q => q.kind === 'hulk'), seen = [], go = n => { for (let i = 0; i < n; i++) { g.pending = []; g.state = 'play'; g.player.x = o.x; g.player.y = o.y; step(g, {}); seen.push(...g.events.map(e => e.type)); g.events = []; } };
  assert.equal(o.shown, undefined); assert.ok(!unveiling(g)); go(1); assert.ok(g.found.includes(o.ship) && unveiling(g) && seen.includes('found')); assert.ok(!seen.includes('unveil')); go(Math.ceil(UNVEIL.at * 60) + 1); assert.ok(seen.includes('unveil') && !unveiling(g) && g.items.includes(o)); go(Math.ceil(UNVEIL.leave * 60)); assert.ok(seen.includes('depart') && !g.items.includes(o)); assert.equal(seen.filter(t => t === 'found').length, 1);
});
test('una nave ya encontrada no vuelve al mapa: en su sitio quedan los núcleos', () => {
  const g = quiet({ seed: 4, route: [1], found: Object.keys(SHIPS) }), o = g.items.find(q => q.kind === 'core' && q.value === CORES.wreck); let given = 0; assert.ok(o && !g.items.some(q => q.kind === 'hulk'));
  for (let i = 0; i < 300; i++) { g.pending = []; g.state = 'play'; g.player.x = o.x; g.player.y = o.y; step(g, {}); for (const e of g.events) if (e.type === 'cores') given += e.n; g.events = []; } assert.equal(given, CORES.wreck); assert.ok(!g.items.includes(o)); assert.ok(FOUND_WORDS.length > 3 && WRECK_WORDS.length > 3);
});
test('las pasivas de las naves nuevas', () => {
  const offers = quiet({ ship: 'orrery' }); offers.pending = ['level']; openShop(offers); assert.equal(offers.offers.length, offers.rich ? 5 : 4);
  const loco = quiet({ ship: 'loco' }), slow = stats(loco).speed; loco.player.inv = 99; run(loco, 20); assert.ok(stats(loco).speed > slow * 1.1); loco.player.inv = 0; loco.player.charges = 0; hurt(loco, 5, 'test'); assert.ok(loco.steam < .001);
  const legion = quiet({ ship: 'legion' }), calm = stats(legion).speed; legion.player.hull = 10; assert.ok(stats(legion).speed > calm * 1.2);
  const ink = quiet({ ship: 'nautilus' }); for (let i = 0; i < 5; i++) ink.bullets.push({ x: ink.player.x + 40, y: ink.player.y, vx: 0, vy: 0, t: 0 }); ink.player.inv = 0; ink.player.charges = 0; hurt(ink, 5, 'test'); assert.ok(ink.bullets.every(b => b.gone));
});
test('el cofre diamante sale un 0,5 % de las veces, con cinco opciones distintas y mejores', () => {
  assert.equal(RICH.chance, .005); let rich = 0; const n = 24000, g = quiet({ seed: 11 }); for (let i = 0; i < n; i++) { g.pending = ['level']; openShop(g); if (g.rich) { rich++; assert.equal(g.offers.length, 5); assert.equal(new Set(g.offers.map(o => o.kind + o.id)).size, 5); } else assert.equal(g.offers.length, 3); } assert.ok(rich / n > .0035 && rich / n < .0066, String(rich / n));
  const high = boost => { let k = 0, all = 0; for (let i = 0; i < 3000; i++) for (const o of makeOffers(g, 3, 0, boost)) { all++; k += o.tier >= 2; } return k / all; }, a = high(1), b = high(RICH.boost); assert.ok(b > a * 1.35 && b < a * 2.4, `${a} ${b}`);
});
test('el taller cobra, mejora de verdad y devuelve todo', () => {
  const log = memory(); assert.equal(log.buy('hull'), false); log.add('cores', 6000); for (const id of Object.keys(PERKS)) { for (let i = 0; i < PERKS[id].max; i++) assert.ok(log.buy(id), id); assert.equal(log.buy(id), false); assert.equal(log.cost(id), 0); }
  const a = stats(newGame({})), b = stats(newGame({ perks: log.perks })); for (const k of ['hull', 'damage', 'speed', 'reach', 'area']) assert.ok(b[k] > a[k], k); const spent = log.spent; assert.equal(spent + log.totals.cores, 6000); log.refund(); assert.equal(log.totals.cores, 6000); assert.equal(log.level('hull'), 0);
  const g = quiet({ perks: { revive: 1 } }); g.player.inv = 0; g.player.shield = 0; hurt(g, 999, 'test'); assert.notEqual(g.state, 'over'); assert.ok(g.player.hull > 0); g.player.inv = 0; g.player.shield = 0; hurt(g, 999, 'test'); assert.equal(g.state, 'over');
});
test('hacer misiones abre las naves que las piden', () => {
  const log = memory(), byMission = Object.keys(SHIPS).filter(id => SHIPS[id].unlock?.stat.startsWith('done_')); assert.equal(byMission.length, 13); for (const id of byMission) { const u = SHIPS[id].unlock; assert.ok(MISSIONS[u.stat.slice(5)], id); assert.ok(log.add(u.stat, u.need).includes(id), id); }
});
test('la nave de las burbujas se abre con el código, y las ventajas de las veinte últimas', () => {
  const log = memory(); assert.ok(!log.open('bubble')); assert.deepEqual(log.add('code', 1), ['bubble']);
  const base = quiet({ ship: 'comet' }), a = stats(base).damage; base.depths = base.depths.map(() => 3); assert.ok(stats(base).damage > a * 1.1);
  const ace = quiet({ ship: 'triplane' }), b = stats(ace).damage; ace.streak = 60; assert.ok(stats(ace).damage > b * 1.09); ace.player.inv = 0; ace.player.charges = 0; hurt(ace, 5, 'test'); assert.equal(ace.streak, 0);
  const pearl = quiet({ ship: 'nacre' }); assert.ok(pearl.player.charges > 1); pearl.player.hull = 50; pearl.player.inv = 0; pearl.player.charges = .1; hurt(pearl, 1.7, 'test'); assert.ok(pearl.player.hull > 59 && pearl.player.hull <= 60);
  const hit = ship => { const g = quiet({ ship }); g.player.inv = 0; g.player.charges = 0; const h = g.player.hull; hurt(g, 20, 'test'); return h - g.player.hull; }; assert.ok(hit('bathy') < hit('comet'));
  const fly = quiet({ ship: 'dragonfly' }); fly.weapons = {}; fly.bullets.push({ x: fly.player.x + 22, y: fly.player.y + 16, vx: 0, vy: 0, t: 0, r: 2 }); step(fly, {}); assert.ok(fly.hope > 0);
  const lift = quiet({ ship: 'rocket' }); step(lift, {}); assert.ok(lift.hope < 50); lift.pad = -1; step(lift, {}); assert.equal(lift.hope, 100);
});
test('ningún salto lleva la nave detrás de una puerta cerrada, y nadie queda encerrado', () => {
  let jumps = 0; for (let seed = 1; seed < 7; seed++) { const g = quiet({ seed, ship: 'ronin' }); for (const d of g.world.doors.filter(d => d.region === 0)) {
    g.foes = []; const p = g.player, [a, b] = d.way; for (const q of [p]) { q.x = d.x - a * 60; q.y = d.y - b * 60; q.vx = q.vy = 0; } if (boxHits(g.world, p.x, p.y, 15, 7)) continue; g.special = null; g.hope = 100; p.inv = 99; for (let i = 0; i < 4; i++) { const f = spawn(g, 'scout', d.x + a * (70 + i * 34), d.y + b * (70 + i * 34), { plain: true }); f.hp = f.maxHp = 1e6; f.still = true; }
    for (let i = 0; i < 150; i++) { step(g, { nova: i === 0 }); g.pending = []; g.state = 'play'; for (const f of g.foes) f.vx = f.vy = 0; if (!d.open) assert.ok((p.x - d.x) * a + (p.y - d.y) * b < 10, `${seed} ${d.kind}`); } } }
  // It still jumps where the way is free.
  { const g = quiet({ ship: 'ronin' }), p = g.player; g.foes = []; g.hope = 100; p.inv = 99; const f = spawn(g, 'scout', p.x + 160, p.y, { plain: true }); f.hp = f.maxHp = 1e6; const x = p.x; for (let i = 0; i < 30; i++) step(g, { nova: i === 0 }); assert.ok(p.x > x + 90); jumps++; } assert.equal(jumps, 1);
  // Whatever moves it, the step puts it back; and inside the arena with the gate shut, the gate opens.
  const g = quiet({ ship: 'chronos' }), p = g.player, a = arena(0), x = p.x; run(g, .5); g.past = [{ x: a.x0 + 200, y: MID * TILE, hull: 1 }]; g.hope = 100; step(g, { nova: true }); assert.ok(Math.abs(p.x - x) < 200); p.x = a.x0 + 200; p.y = MID * TILE; step(g, {}); assert.ok(g.world.doors.find(d => d.kind === 'arena' && d.region === 0).open); assert.equal(g.bossOf[0], 0, 'el jefe sigue esperando a las misiones');
});
test('cada jefe es una nave: se gana al vencerlo, y ninguna está perdida por el mapa', () => {
  const bosses = Object.keys(FOES).filter(k => FOES[k].boss && !FOES[k].idle && k !== 'devourer' && k !== 'reliquary' /* its ship is still to be drawn by the author */ && !TWIN[k]).sort(); assert.deepEqual(Object.values(PRIZES).sort(), bosses); assert.equal(SHIPS.devourer.unlock.stat, 'devourer');
  for (const [id, kind] of Object.entries(PRIZES)) { const log = memory(); assert.ok(SHIPS[id].found == null && !log.open(id), id); assert.ok(log.add('beat_' + kind, 1).includes(id), id); }
  const g = quiet({ seed: 4, route: [0] }), f = spawn(g, 'kryx', g.player.x + 120, g.player.y, { region: 0 }); g.events = []; fell(g, f); assert.ok(f.gone); assert.equal(g.events.filter(e => e.type === 'beaten' && e.kind === 'kryx').length, 1);
});
test('la nave hospital se abre al reparar 10 000 de casco, y solo cuenta lo reparado de verdad', () => {
  const log = memory(); assert.ok(SHIPS.mercy.found == null); assert.deepEqual(log.add('healed', 9999.5), []); assert.deepEqual(log.add('healed', 1), ['mercy']);
  const g = quiet({}), full = g.player.hull; mend(g, 50); assert.equal(g.healed, 0); g.player.hull = full - 10; mend(g, 50); assert.equal(g.healed, 10); assert.equal(g.player.hull, full);
});
test('un registro de antes conserva las naves que tenía', () => {
  const log = createLog(() => JSON.stringify({ ship_claw: 1, done_harvest: 2, done_courier: 1, ship_mercy: 1 }), () => {}); assert.ok(log.open('claw') && log.open('cryos') && log.open('mercy')); assert.ok(!log.open('mantis') && !log.open('nautilus'));
});
test('todas las naves traen sus siete posturas y su ilustración, y las de casas, ancestros y facciones no están perdidas por el mapa', () => {
  const where = JSON.parse(readFileSync(new URL('../src/art/pieces.json', import.meta.url), 'utf8')), art = f => existsSync(new URL('../src/art/' + f, import.meta.url)); assert.equal(Object.keys(HOUSES).length, 20);
  for (const id of Object.keys(SHIPS)) { const list = Object.entries(where['wings/' + id]); assert.deepEqual(list.map(e => e[0]).sort(), ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6'], id); assert.equal(new Set(list.map(e => e[1].slice(2).join())).size, 1, id + ': todas del mismo tamaño, con el mismo centro'); assert.deepEqual(list.map(e => e[0]), ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6'], id); for (const f of [`wings/${id}.webp`, `interface/ship-${id}.webp`, `interface/small-${id}.webp`]) assert.ok(art(f), f); if (HOUSES[id]) assert.ok(SHIPS[id].found == null && SHIPS[id].unlock, id); }
});
test('las hazañas se cuentan en la partida, se suman en el hangar y abren su nave', () => {
  const total = Object.values(HOUSES).map(s => s.unlock).filter(u => TOTALS.includes(u.stat)), best = Object.entries(HOUSES).filter(([, s]) => s.unlock.stat in BESTS); assert.deepEqual(total.map(u => u.stat).sort(), [...TOTALS].filter(k => k !== 'regions').concat('regions').sort());
  for (const [id, s] of Object.entries(HOUSES)) if (TOTALS.includes(s.unlock.stat)) { const log = memory(), { stat, need } = s.unlock; assert.deepEqual(log.deeds({ level: 1, time: 0, deeds: { [stat]: need - 1 } }), []); const g = { level: 1, time: 0, deeds: { [stat]: 1 } }; assert.deepEqual(log.deeds(g), [id]); log.deeds(g); assert.equal(log.totals[stat], need, 'no se cuenta dos veces'); }
  assert.equal(best.length, 3); const log = memory(); assert.deepEqual(log.deeds({ level: 49, time: 1799, streak: 299 }), []); assert.deepEqual(log.deeds({ level: 50, time: 1801, streak: 300 }).sort(), ['ailuran', 'solara', 'synthetic']); log.deeds({ level: 3, time: 60, streak: 0 }); assert.equal(log.totals.level, 50, 'solo cuenta la mejor partida');
  const g = quiet({ seed: 4, route: [0] }), beat = () => { const f = spawn(g, 'kryx', g.player.x + 120, g.player.y, { region: 0 }); return f; }; g.time = 5; let f = beat(); g.time = 9; clean(g, f); assert.equal(g.deeds.clean, 1); f = beat(); g.time = 12; g.player.inv = 0; g.player.charges = .1; hurt(g, 60, 'test'); g.time = 14; clean(g, f); assert.equal(g.deeds.clean, 1);
  const e = quiet({ seed: 4 }), elite = Object.keys(FOES).find(k => FOES[k].elite && !FOES[k].lone); fell(e, spawn(e, elite, e.player.x + 90, e.player.y)); assert.equal(e.deeds.elites, 1); e.player.inv = 0; e.player.charges = 0; e.player.hull = 1; hurt(e, 999, 'test'); assert.equal(e.state, 'over'); assert.equal(e.deeds.falls, 1);
});
test('las ventajas de las casas, los ancestros y las facciones', () => {
  const dmg = g => stats(g).damage, more = (ship, change, k = 1.05) => { const g = quiet({ ship }), a = dmg(g); change(g); assert.ok(dmg(g) > a * k, ship); };
  more('valerius', g => { g.credits = 200; }, 1.24); more('synthetic', g => { g.kills = 3000; }, 1.24); more('explorers', g => { g.secrets = 7; }, 1.27); more('amaranth', g => { for (const m of ['damage0', 'a', 'b', 'c', 'd']) g.fused[m] = 0; }, 1.05); more('solari', g => { run(g, .1); g.player.charges = stats(g).charges; run(g, .1); }, 1.19); more('freefleet', g => { g.wind = 1; }, 1.19); more('kryx', g => { for (let i = 0; i < 10; i++) fell(g, spawn(g, 'scout', g.player.x + 200, g.player.y, { plain: true })); }, 1.24);
  const smith = quiet({ ship: 'kurogane' }), slow = stats(smith).cooldown; smith.modules.magnet = smith.modules.learn = 1; assert.ok(stats(smith).cooldown < slow * .97); const cat = quiet({ ship: 'ailuran' }), dull = stats(cat).crit; run(cat, 3.2); assert.ok(stats(cat).crit > dull + .19);
  const man = quiet({ ship: 'human' }), die = g => { g.player.inv = 0; g.player.charges = 0; hurt(g, 9999, 'test'); }; die(man); assert.equal(man.player.hull, 1); assert.equal(man.state, 'play'); die(man); assert.equal(man.state, 'over', 'una vez en cada región');
  const mist = quiet({ ship: 'ethereal' }); mist.player.inv = 0; const h = mist.player.hull, c = mist.player.charges; assert.equal(hurt(mist, 30, 'test'), false); assert.ok(mist.player.hull === h && mist.player.charges === c); mist.player.inv = 0; assert.ok(hurt(mist, 30, 'test'));
  const star = quiet({ ship: 'celestiari' }); star.player.inv = 0; star.player.charges = .1; hurt(star, 60, 'test'); run(star, 1.5); { const h = star.player.hull; assert.ok(!hurt(star, 60, 'test') && star.player.hull === h); run(star, .8); assert.ok(hurt(star, 60, 'test')); } const sun = quiet({ ship: 'solara' }); run(sun, 5); assert.ok(sun.hope > 3); const vault = quiet({ ship: 'commerce' }); vault.player.hull = 50; vault.items.push({ kind: 'chest', x: vault.player.x, y: vault.player.y, value: 1, t: 0 }); step(vault, {}); assert.ok(vault.player.hull >= 74 && vault.deeds.chests === 1);
  const near = (ship, n) => { const g = quiet({ ship, seed: 2 }), f = spawn(g, 'scout', g.player.x + 60, g.player.y, { plain: true }); f.hp = f.maxHp = 1e6; g.weapons = {}; return [g, f]; }; { const [g, f] = near('joric'); g.player.inv = 0; hurt(g, 3, 'test'); assert.ok(f.hp < 1e6); } { const [g, f] = near('volkov'); f.hp = 4e5; const a = f.hp; g.special = null; assert.ok(a < f.maxHp / 2); }
});
