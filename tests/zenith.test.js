// The stage of the sky city: its way, made with the stretches of the author at half their size, and the trains that cross it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, SCRIPT, LANE, CITY, ZENITH, TRAIN, THEMES, TWIN, FOES, RIGS } from '../src/data/index.js';
import { LANE_X, TILE, MAP_W, solidAt } from '../src/rules/world.js';
import { ground, openAt } from '../src/rules/lane-map.js';
import { zenith } from '../src/rules/zenith.js';
import { still } from '../src/rules/strip.js';
import { CY, HALF, left, right } from '../src/rules/lane.js';
const X0 = LANE_X * TILE, SEEDS = Array.from({ length: 24 }, (_, i) => i + 1), ART = new URL('../src/art/stages/13/', import.meta.url), WIDE = CITY.step * CITY.k;
const enter = (seed = 5) => { const g = newGame({ seed, route: [0, STAGE.slipstream], theme: '13' }); g.pending = []; g.lane.next = SCRIPT.length; Object.assign(g.world, { machines: [], cores: [], gates: [], traps: [] }); return g; };
// The ship just before a train comes in, with nothing else round it.
const before = (g, pick = () => true) => { const o = g.world.trains.find(pick); g.lane.x = o.x - g.view.w - 1; g.player.x = g.lane.x; g.player.y = CY; for (let i = 0; i < 120 && o.t == null; i++) { g.foes.length = 0; step(g, {}); } assert.ok(o.t != null); return o; };
const run = (g, secs, each, y) => { for (let i = 0; i < secs * 60; i++) { g.foes.length = 0; g.state = 'play'; if (y != null) { g.player.y = y; g.player.x = g.lane.x; } step(g, {}); each?.(); } };

test('están las doce láminas del autor, con todas sus piezas, y ningún edificio pasa de la mitad de su visor ni se amplía', () => {
  assert.equal(Object.keys(ZENITH.sections).length, 12); const all = Object.values(ZENITH.sections).flatMap(s => s.items); for (const o of all) { assert.ok(ZENITH.pieces[o.n] && existsSync(new URL(o.n + '.webp', ART)), o.n); assert.ok(o.w * CITY.k * 1080 / 544 <= ZENITH.pieces[o.n].w * 1.01, `${o.n} se amplía`); }
  const files = readdirSync(ART).map(f => f.replace('.webp', '')), used = [...Object.keys(ZENITH.pieces), ...ZENITH.far, 'base', 'barrel', 'core', 'rotor', 'gate']; assert.deepEqual(files.sort(), used.sort()); assert.ok(Math.abs(CITY.k * CITY.deep - HALF) < .01, 'dos pantallas del visor caben en el alto del camino'); assert.equal(RIGS['13'], RIGS['01']);
});
test('el camino pasa por las tres horas del día, siempre deja sitio, y es bajo y despejado donde hay jefe', () => {
  for (const seed of SEEDS) {
    const z = zenith(seed), [a, b] = z.line; assert.deepEqual(z.zones.map(q => q.mood), ZENITH.far); assert.equal(z.zones.at(-1).to, z.rows.length * WIDE); for (const q of z.zones) assert.ok(q.to - q.from > 4000);
    for (const id of ZENITH.order) assert.ok(z.rows.some(r => r.ids[1] === id), `${seed}: falta la lámina ${id}`); let hall = 1e9, room = 1e9; for (let c = 0; c < a.length; c++) { const free = HALF * 2 - a[c] - b[c], x = c * 5; if (x > LANE.stop * TILE - 700 || still(x)) hall = Math.min(hall, free); room = Math.min(room, free); } assert.ok(room >= 200, `${seed} ${room}`); assert.ok(hall >= 370, `${seed} ${hall}`);
    for (const o of z.isles) { assert.ok(!still(o.x, o.wide / 2) && o.x < LANE.stop * TILE - 700); for (let c = Math.ceil((o.x - o.wide / 2) / 5); c < (o.x + o.wide / 2) / 5; c++) { assert.ok(o.y - o.high / 2 - a[c] >= CITY.around - 1, `${seed} por encima`); assert.ok(HALF * 2 - b[c] - o.y - o.high / 2 >= CITY.around - 1, `${seed} por debajo`); } }
  }
  assert.notDeepEqual(zenith(1).rows.map(r => r.ids), zenith(2).rows.map(r => r.ids));
});
test('lo sólido es lo que se ve: el perfil de los edificios y lo que flota', () => {
  const w = enter().world, z = w.lane; for (const i of w.hp.keys()) if (i % MAP_W >= LANE_X) w.tiles[i] = 0; const o = z.isles[0]; assert.ok(solidAt(w, o.x, o.y)); assert.ok(!solidAt(w, o.x, o.y - o.high / 2 - 20)); z.isles.length = 0;
  for (let x = X0 + 7; x < X0 + LANE.stop * TILE; x += 45) { const c = Math.floor((x - X0) / 5); assert.ok(Math.abs(ground(w, x, 1) - (CY + HALF - z.line[1][c])) < 10, String(c)); assert.ok(Math.abs(ground(w, x, -1) - (CY - HALF + z.line[0][c])) < 10, String(c)); }
});
test('nada cuelga del cielo abierto: lo que iba en el techo sale del suelo', () => {
  const w = enter().world; let sky = 0; for (let x = X0 + 400; x < X0 + LANE.stop * TILE - 400; x += 130) if (openAt(w, x)) { sky++; assert.ok(w.lane.line[0][Math.floor((x - X0) / 5)] < 30); } assert.ok(sky > 10); for (const m of newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '13' }).world.machines) if (m.side < 0) assert.ok(!openAt(w, m.x), m.role);
});
test('hay trenes por todo el camino, ninguno donde hay jefe, y por su línea no chocan con ningún edificio', () => {
  for (const seed of SEEDS) {
    const g = enter(seed), w = g.world, all = w.trains; assert.ok(all.length >= 11, `${seed}: ${all.length}`); assert.ok(all.some(o => o.mate) && all.some(o => !o.mate)); for (const o of all) {
      const x = o.x - X0; assert.ok(LANE.mid.from.every(at => x <= at * 16 - 260 || x >= at * 16 + TRAIN.quiet)); assert.ok(x < LANE.stop * TILE); for (const [p, q] of o.free) for (const y of [p, q]) for (const v of [-1, 1]) for (let u = o.x - 1000; u < o.x + 120; u += 24) if (u > X0 + 40) { const i = Math.floor((y + v * TRAIN.high / 2) / TILE) * MAP_W + Math.floor(u / TILE); if (w.hp.has(i)) continue; assert.ok(!solidAt(w, u, y + v * TRAIN.high / 2), `${seed} ${Math.round(x)} ${Math.round(u - o.x)}`); }
    } }
});
test('el tren avisa antes en el borde derecho, a la altura por la que viene, y cruza la pantalla rapidísimo', () => {
  const g = enter(), o = before(g, o => o.own == null), seen = []; let inside = 0, y = o.at[0]; assert.ok(Math.abs(y - CY) < 190); run(g, 4, () => { for (const e of g.events) if (/^train/.test(e.type)) seen.push([e.type, o.t]); if (o.t >= TRAIN.warn && !o.gone) inside++; g.events.length = 0; g.player.y = o.at[0] > CY ? CY - 150 : CY + 150; });
  assert.deepEqual(seen.map(s => s[0]).slice(-1), ['train']); assert.ok(seen.at(-1)[1] >= TRAIN.warn && TRAIN.warn > 1.2, 'da tiempo a apartarse'); assert.equal(o.at[0], y, 'no cambia de línea'); assert.ok(inside / 60 < 1.2, `cruza en ${inside / 60}`); assert.ok(o.gone); assert.ok(TRAIN.v > LANE.speed * 12);
});
test('quien empieza más adelante no se encuentra de golpe todos los trenes de atrás', () => { const g = enter(); g.lane.x = X0 + 9000; g.player.x = g.lane.x; let most = 0; run(g, 3, () => { most = Math.max(most, g.world.trains.filter(o => o.t != null && !o.gone).length); }); assert.ok(most <= 1, String(most)); assert.ok(g.world.trains.filter(o => o.gone).length > 3); });
test('mientras avisa no toca a nadie; chocar con él quita el escudo entero, o la nave si no hay; fuera de su línea no pasa nada', () => {
  const go = (guard, off) => { const g = enter(), o = before(g, o => o.own == null && !o.mate), was = g.lane.lives; Object.assign(g.lane, { guard, back: 99 }); g.player.inv = 0; let hurt = null; run(g, 2.6, () => { if (g.lane.guard !== guard || g.lane.lives !== was) hurt ??= o.t; }, o.at[0] + off); return { hurt, lost: was - g.lane.lives, guard: g.lane.guard }; };
  const hit = go(2, 0); assert.ok(hit.hurt > TRAIN.warn && hit.lost === 0 && hit.guard === 0, JSON.stringify(hit)); const dead = go(0, 0); assert.equal(dead.lost, 1); assert.ok(dead.hurt > TRAIN.warn); for (const off of [-34, 34]) assert.equal(go(1, off).hurt, null, 'pasa a su lado');
});
test('cuando vienen dos queda sitio para la nave entre ellos, y a los lados', () => {
  let two = 0; for (const seed of SEEDS.slice(0, 10)) for (const o of enter(seed).world.trains.filter(o => o.mate)) { const g = enter(seed), q = before(g, t => t.x === o.x); if (q.at.length < 2) continue; two++; const gap = Math.abs(q.at[0] - q.at[1]); assert.ok(gap >= TRAIN.apart[0] && gap <= TRAIN.apart[1]); assert.ok(gap - TRAIN.high > 50); } assert.ok(two > 11, String(two));
});
test('su jefe es prestado: la flota de Iron Goliath, sin tocar la suya, y no regala otra nave', () => {
  const t = THEMES.find(t => t.id === '13'); assert.equal(TWIN[t.boss], 'goliath'); assert.equal(FOES[t.boss].boss, FOES.goliath.boss); const g = enter(); g.lane.x = X0 + LANE.stop * TILE; for (let i = 0; i < 400 && !g.lane.boss; i++) { g.state = 'play'; g.player.inv = 9; step(g, {}); } const f = g.lane.boss; assert.equal(f.kind, 'blockade'); let open = 0, guns = 0;
  for (let i = 0; i < 60 * 40; i++) { g.state = 'play'; g.lane.lives = 3; g.player.inv = 9; g.player.x = left(g) + 80; g.player.y = CY; step(g, {}); if (f.open > 0) open++; for (const o of g.foes) if (o.role === 'aimer') { guns++; assert.equal(o.side, 1, 'no cuelgan del cielo'); } assert.ok(isFinite(f.x) && f.x < right(g) + 500); assert.equal(g.world.jaws.length, 0, 'aquí no sale nada del suelo'); } assert.ok(open > 200 && guns > 0);
});
