// The story mode: its checkpoints, what coming back to them costs, and leaving and coming back to the same point.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step, boss, newGame, hitTile } from '../src/rules/game.js';
import { story, skipTo, press, stepTalk, PURSE } from '../src/rules/tale.js';
import { snap, toll, fallBack, goOn, TOLL } from '../src/rules/tale-save.js';
import { TILE, MAP_W, REGION_W, EMPTY, arena, MID } from '../src/rules/world.js';
import { tell } from './tale-bot.js';
const disk = o => JSON.parse(JSON.stringify(o)), posts = g => g.items.filter(o => o.kind === 'post'), pass = g => { for (let i = 0; i < 4000 && g.state === 'talk'; i++) { stepTalk(g, 1 / 30); press(g, 0); } };
const run = (g, n, f) => { for (let i = 0; i < n; i++) { g.player.inv = 9; g.player.hull = Math.max(g.player.hull, 50); if (g.state === 'shop') { g.state = 'play'; g.pending = []; } if (g.state === 'talk') pass(g); step(g, {}); f?.(g); } };
const put = (g, x, y) => Object.assign(g.player, { x, y, vx: 0, vy: 0 }), touch = (g, o) => { put(g, o.x - 300, o.y - 40); run(g, 1); put(g, o.x, o.y - 40); run(g, 1); assert.ok(o.on, 'se enciende al pasar'); };
const flying = way => { const g = way ? skipTo(2, way === 'graveyard' ? 'B' : 'A', 'hero', 'Ada') : story('hero', 'Ada'); run(g, 60); assert.equal(g.tale.at, 'fly'); return g; }, leave = g => { const now = snap(g); assert.ok(now); g.saved.spot = now; return goOn(disk(g.saved)); };
test('hay puntos de control repartidos por cada zona, en suelo firme y uno de ellos ante el jefe', () => {
  for (const way of [null, 'belt', 'graveyard']) {
    const g = flying(way), all = posts(g), X0 = g.here * REGION_W; assert.equal(all.length, 4, String(way)); assert.ok(all.some(o => arena(g.here).x0 - o.x < 220 && o.x < arena(g.here).x0)); assert.ok(all.every(o => !o.lit));
    for (const o of all) { const i = Math.floor((o.y + 24) / TILE) * MAP_W + Math.floor(o.x / TILE); for (const k of [-1, 0, 1]) { assert.notEqual(g.world.tiles[i + k], EMPTY, 'pisa el suelo'); assert.equal(g.world.tiles[i + k - MAP_W], EMPTY); } assert.ok(o.x / TILE > X0 + 20); }
    for (const a of all) for (const b of all) assert.ok(a === b || Math.hypot(a.x - b.x, a.y - b.y) > 400);
  }
  assert.ok(!newGame({ seed: 7 }).items.some(o => o.kind === 'post'), 'solo en la historia');
});
test('al caer se vuelve al último punto tocado, por 1, 2, 4 y 8 créditos, y los conseguidos no se pierden', () => {
  let g = flying(); const [a, b] = posts(g); assert.equal(toll(g), null, 'sin haber tocado ninguno no cuesta nada'); assert.equal(g.credits, PURSE); touch(g, b); touch(g, a); assert.ok(b.lit && !b.on, 'cuenta el último'); const level = g.level, at = { ...g.saved.check.at };
  g.credits += 20; let purse = g.credits; for (const n of [1, 2, 4, 8]) { g.level += 3; g.weapons.arc = 7; g.credits += 5; purse += 5; assert.deepEqual(toll(g), { cost: n, purse, can: true }); g = fallBack(g); purse -= n; assert.equal(g.credits, purse); assert.equal(g.level, level); assert.ok(!g.weapons.arc, 'lo que se tenía al tocarlo'); assert.ok(Math.hypot(g.player.x - at.x, g.player.y - at.y) < 1); assert.equal(g.state, 'play'); assert.ok(g.player.hull > 50); run(g, 3); }
  assert.equal(g.tale.deaths, 4); assert.ok(posts(g).find(o => o.on), 'sigue encendido'); assert.equal(TOLL(4), 16);
  // Una compra que se deshace devuelve lo que costó.
  g.credits = 0; assert.equal(toll(g).purse, purse);
});
test('sin créditos se vuelve a la entrada de la zona, y la cuenta empieza de nuevo', () => {
  let g = flying(); touch(g, posts(g)[1]); g.credits = 0; g.saved.check.credits = 0; assert.equal(toll(g).can, false); const from = g.player.x; g = fallBack(g); assert.ok(g.player.x < from - 500); assert.equal(toll(g), null); assert.equal(g.tale.paid, 0); assert.ok(posts(g).every(o => !o.lit)); assert.equal(g.credits, PURSE, 'lo que tenía al entrar'); run(g, 30); touch(g, posts(g)[0]); assert.equal(toll(g).cost, 1);
  // Lo conseguido se queda también en este caso.
  g.credits = 2; g.tale.paid = 5; g.saved.check.credits = 2; g.saved.credits = 0; assert.equal(fallBack(g).credits, 2);
});
test('la cuenta se olvida al cambiar de zona, pero no al salir al menú', () => {
  let g = flying(); touch(g, posts(g)[0]); g.credits = 50; g = fallBack(g); g = fallBack(g); run(g, 300); assert.equal(toll(g).cost, 4); g = leave(g); assert.equal(toll(g).cost, 4, 'salir no la borra'); assert.equal(g.tale.paid, 2);
  const h = story('hero', 'Ada'); tell(h, { until: q => q.here === 1 }); assert.equal(h.here, 1); h.tale.paid = 3; tell(h, { until: q => q.here === 2 && q.tale.at === 'fly' }); assert.equal(h.here, 2); assert.equal(h.tale.paid, 0); assert.equal(toll(h), null);
});
test('salir y volver: el mismo punto, con lo abierto, lo roto y lo recogido', () => {
  const g = flying('belt'), w = g.world, secret = w.secrets.find(s => s.region === g.here); touch(g, posts(g)[2]);
  for (const i of [...secret.rooms[0].plug]) hitTile(g, (i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE, 999); run(g, 2); assert.ok(secret.rooms[0].open); const door = w.doors.find(d => d.kind === 'pass'), card = g.items.find(o => o.kind === 'pass'); put(g, card.x, card.y); run(g, 2); assert.equal(g.pass, g.here); put(g, door.front.x, door.front.y); run(g, 2); assert.ok(door.open);
  const gun = g.foes.find(f => f.nth != null); gun.gone = true; const coin = g.items.find(o => o.kind === 'credit'); coin.gone = true; g.items.push({ kind: 'chest', x: g.player.x + 400, y: g.player.y, t: 0, value: 1 }); run(g, 1);
  Object.assign(g, { level: 23, xp: 5, credits: 77, stay: 200 }); g.weapons.arc = 4; put(g, posts(g)[1].x + 30, posts(g)[1].y - 200); g.player.dir = -1; g.player.hull = 41; g.player.charges = 0;
  const now = snap(g), b = leave(g), same = (k, x, y) => assert.deepEqual(x, y, k); assert.equal(b.here, g.here); assert.ok(Math.hypot(b.player.x - g.player.x, b.player.y - g.player.y) < 1); same('rumbo', b.player.dir, -1); same('casco', b.player.hull, 41); same('escudo', b.player.charges, 0); for (const k of ['level', 'xp', 'credits', 'stay', 'weapons', 'modules', 'time', 'doom', 'pass', 'secrets']) same(k, b[k], g[k]);
  same('mapa', [...b.world.tiles], [...w.tiles]); assert.ok(b.world.doors.find(d => d.id === door.id).open); assert.ok(b.world.secrets.find(s => s.region === b.here).rooms[0].open); assert.ok(!b.foes.some(f => f.nth === gun.nth)); assert.equal(b.foes.length, g.foes.filter(f => f.nth != null).length); same('objetos', b.items.map(o => o.kind).sort(), g.items.map(o => o.kind).sort()); assert.ok(posts(b)[2].on);
  same('historia', disk(b.tale), disk(g.leaf.tale)); run(b, 3); const more = snap(b); assert.ok(more, 'se puede volver a guardar'); assert.equal(more.place.cells.length, now.place.cells.length); assert.ok(JSON.stringify(g.saved).length < 2e5);
});
test('salir en medio de una conversación la empieza otra vez, y nada de lo decidido se cobra dos veces', () => {
  const g = flying('belt'); run(g, 400); const q = g.places.sleepers; put(g, q.x, q.y - 30); let n = 0; run(g, 60 * 60, h => { put(h, q.x, q.y - 30); if (h.tale.at === 'awake' && !n) { n++; } if (n) h.stopped ||= snap(h); }); assert.ok(g.stopped); g.saved.spot = g.stopped; const b = goOn(disk(g.saved)); assert.equal(b.tale.at, 'waking'); assert.ok(b.places.sleepers.charge > .9 && !b.places.sleepers.open); assert.equal(b.beacons[2], 0); const had = b.credits; assert.ok(!b.talk && !b.talks.length);
  run(b, 60 * 8, h => put(h, b.places.sleepers.x, b.places.sleepers.y - 30)); assert.equal(b.beacons[2], 1); assert.ok(b.credits - had < 10);
});
test('caer ante el jefe: se vuelve al punto de delante, con el jefe entero y sin repetir lo hablado', () => {
  for (const way of [null, 'belt']) {
    let g = way ? skipTo(2, way === 'graveyard' ? 'B' : 'A', 'hero', 'Ada') : story('hero', 'Ada'); const door = () => posts(g).reduce((a, b) => a.x > b.x ? a : b); tell(g, { until: q => q.tale.at === (way ? 'arena' : 'gate') && !q.talk && !q.talks.length }); g.state = 'play'; g.pending = []; g.credits = 100; run(g, 40); touch(g, door()); const a = arena(g.here);
    for (let i = 0; i < 60 * 90 && !boss(g); i++) { if (g.tale.at !== 'ready') put(g, a.x0 + 200, MID * TILE); run(g, 1); } assert.ok(boss(g), String(way)); const kind = boss(g).kind; run(g, 200); boss(g).hp *= .4; const was = g.credits; assert.equal(g.saved.check.tale.at, 'ready', 'lo hablado ya cuenta');
    const mid = leave(g); assert.equal(mid.tale.at, 'ready'); run(mid, 30); assert.ok(boss(mid), 'al volver, el jefe está ahí'); assert.equal(boss(mid).kind, kind); assert.ok(boss(mid).hp > boss(mid).maxHp * .9, 'entero');
    const lost = g; g = fallBack(g); assert.equal(g.credits, was - 1); assert.ok(!boss(g) && !g.bossOf[g.here]); assert.ok(g.player.x < a.x0); assert.ok(g.hold); run(g, 500, h => put(h, h.saved.check.at.x, h.saved.check.at.y)); assert.ok(g.world.doors.find(d => d.kind === 'arena' && d.region === g.here).open); put(g, a.x0 + 200, MID * TILE); run(g, 30); assert.equal(boss(g).kind, kind); assert.notEqual(boss(g), boss(lost)); assert.ok(!g.talk?.stop);
  }
});
// Una de cada tres veces se sale a mitad de lo que se esté diciendo.
test('la historia entera se puede jugar saliendo y volviendo a cada rato', () => {
  for (const [who, door, help, lamp] of [['hero', 0, 'shuttle', 'break'], ['heroine', 1, 'repeater', 'pass']]) {
    let g = story(who, 'Ada'), n = 0; const seen = new Set(); for (; n < 140 && g.tale.chapter < 3; n++) { const from = g.time; tell(g, { help, lamp, door, until: q => q.time - from > 23 && (n % 3 === 2 || !q.talk && !q.ring) && !!snap(q) }); if (g.tale.chapter > 2) break; seen.add(g.tale.at); g = leave(g); }
    assert.equal(g.tale.chapter, 3, `${who}: ${g.tale.at} en ${g.here}`); assert.ok(n > 15); assert.equal(g.tale.flags.dock, help); assert.equal(g.tale.flags.lamp, lamp === 'break' ? 'broken' : 'left'); assert.equal(g.tale.aboard.length, new Set(g.tale.aboard).size); assert.ok(Object.values(g.tale.ties).every(v => Math.abs(v) <= 5));
  }
});
test('lo guardado con la versión anterior sirve', () => {
  const g = flying('graveyard'), old = disk(g.saved); delete old.leg; delete old.tale.paid; delete old.tale.earned; const b = goOn(old); run(b, 60); assert.equal(b.here, 2); assert.equal(b.tale.deaths, 0); touch(b, posts(b)[0]); assert.equal(toll(b).cost, 1); assert.ok(snap(b)); assert.equal(fallBack(b).tale.paid, 1);
});
test('volver no es caer: nadie lo comenta; caer, sí', () => { const g = flying('belt'); touch(g, posts(g)[0]); const b = leave(g); assert.equal(b.talks.length, 0); assert.equal(b.tale.deaths, 0); const c = fallBack(b); assert.equal(c.talks.length, 1); assert.equal(c.tale.deaths, 1); });
