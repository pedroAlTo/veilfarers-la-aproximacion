// What bosses do: their own waves, how they wake, how they change, the breath and its shelters; and the foes with one weak point.
import test from 'node:test';
import assert from 'node:assert/strict';
import { comeIn } from '../src/rules/entrance.js';
import { newGame, step, spawn, strike, boss, stats } from '../src/rules/game.js';
import { BOSSES, FOES, STAGE } from '../src/data/index.js';
import { ACT_NAMES, begin, covered } from '../src/rules/acts.js';
import { spotAngle } from '../src/rules/bestiary.js';
import { arena, MID, TILE } from '../src/rules/world.js';
function meet(kind, form) { const g = newGame({ seed: 4, route: [0, STAGE.belt] }); g.pending = []; g.eventWait = g.crateWait = 1e9; g.foes = []; g.modules = {}; /* the common ship is already fast enough for the boss to go at its full pace (rules/tempo.js) */ g.weapons = {}; const a = arena(1), x = (a.x0 + a.x1) / 2; Object.assign(g.player, { x: x - 220, y: MID * TILE }); g.bossOf[1] = 1; const f = spawn(g, kind, x, MID * TILE, { region: 1 }); f.dir = -1; if (form) Object.assign(f, { phase: 2, form: 2, hp: f.maxHp * .6 }); return [g, f]; }
const run = (g, s, each, input = {}) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 1; g.player.hull = 90; step(g, input); each?.(); } };
test('cada jefe tiene dos ataques o más por fase, sus oleadas, y al menos dos se activan y cambian de forma', () => {
  for (const [kind, b] of Object.entries(BOSSES)) { assert.equal(b.acts.length, 3, kind); for (const l of b.acts) { assert.ok(l.length >= 2, kind); assert.ok(l.every(id => ACT_NAMES.includes(id)), kind); } assert.ok(new Set(b.acts.flat()).size >= 3, kind); assert.ok([b.wave.who].flat().every(k => FOES[k]), kind); }
  assert.ok(Object.values(BOSSES).filter(b => b.sleeps).length >= 2); assert.ok(Object.values(BOSSES).filter(b => b.form).length >= 2);
});
test('con un jefe delante solo vienen los que él llama', () => {
  for (const kind of Object.keys(BOSSES)) { const [g, f] = meet(kind); assert.notEqual(kind, 'kryx', 'la Mantis no llama a nadie'); f.enter = 0; f.sleeps = false; let called = 0; run(g, 24, () => { f.hp = f.maxHp; called = Math.max(called, g.foes.filter(o => o.called === f.id).length); }); assert.ok(called > 0, kind); assert.ok(g.foes.every(o => o === f || o.called || o.of || FOES[o.kind].fixed || o.plain || o.born || FOES[o.kind].part), `${kind}: ${g.foes.filter(o => o !== f && !o.called && !o.of).map(o => o.kind)}`); }
});
test('todos los ataques empiezan y acaban', () => { for (const [kind, b] of Object.entries(BOSSES)) for (const id of new Set(b.acts.flat())) { const [g, f] = meet(kind); f.enter = 0; f.sleeps = false; run(g, .1); begin(g, f, id); const a = f.act; let t = 0; while (f.act === a && t++ < 20) run(g, 1, () => { f.hp = Math.max(f.hp, f.maxHp * .9); }); assert.ok(t < 20, `${kind} ${id}`); } });
test('el que duerme no recibe nada hasta que despierta, y el que cambia sale con otra forma', () => {
  const [g, f] = meet('engine'); comeIn(g, f, arena(1)); assert.ok(f.sleeps && f.enter > 0); const was = f.hp; strike(g, f, 100, 'cannon'); assert.equal(f.hp, was); run(g, 1); strike(g, f, 100, 'cannon'); assert.equal(f.hp, was); const seen = new Set(); run(g, 6, () => g.events.forEach(e => seen.add(e.type))); assert.ok(seen.has('activate') && !f.sleeps); f.act = null; f.hp = f.maxHp * .5; run(g, 12, () => g.events.forEach(e => seen.add(e.type))); assert.ok(seen.has('morph') && seen.has('transform')); assert.equal(f.form, 2);
});
test('el aliento alcanza toda la sala, menos dentro de un refugio, que antes hay que abrir', () => {
  const blow = hide => { const [g, f] = meet('titan', true); f.enter = 0; run(g, .1); begin(g, f, 'breath'); let hurt = 0, shut = false; for (let i = 0; i < 60 * 10 && f.act?.id === 'breath'; i++) { if (g.cover) { shut ||= g.cover.list.every(s => s.gate.length); if (hide) { const s = g.cover.list[0]; Object.assign(g.player, { x: (s.x0 + s.x1) / 2, y: s.cy }); assert.ok(covered(g)); } } g.pending = []; g.state = 'play'; g.player.inv = f.blast > 0 ? 0 : 1; g.player.hull = 90; g.bullets = []; g.lashes = []; g.foes = [f]; step(g, {}); if (f.blast > 0 && g.events.some(e => e.type === 'hull' || e.type === 'shield')) hurt++; } assert.ok(shut); assert.equal(g.cover, null); return hurt; };
  assert.ok(blow(false) > 0); assert.equal(blow(true), 0);
});
test('hay enemigos con un solo punto vulnerable: por los demás lados no se les hace nada', () => {
  const list = Object.keys(FOES).filter(k => FOES[k].spot); assert.ok(list.length >= 5); for (const kind of list) { const [g] = meet('kryx'), f = spawn(g, kind, g.player.x + 100, 512, { region: 1 }); f.shield = 0; const hit = a => { g.blow = { x: f.x + Math.cos(a) * 60, y: f.y + Math.sin(a) * 60 }; const was = f.hp; strike(g, f, 1, 'cannon'); g.blow = null; return was - f.hp; }; assert.ok(hit(spotAngle(f)) > 0, kind); assert.equal(hit(spotAngle(f) + Math.PI), 0, kind); }
});
test('las paredes empujan hacia atrás: en Normal rozan un medio por ciento del casco, y en Hard un diez', () => {
  const push = (hard, ship) => { const g = newGame({ seed: 4, dare: +hard, ship }); let n = 0, back = 0; for (let i = 0; i < 60 * 16; i++) { g.pending = []; g.state = 'play'; g.foes = []; g.bullets = []; g.spawnWait = g.eventWait = 1e9; g.player.charges = 0; g.player.hull = 90; g.player.inv = 0; step(g, { x: 1, y: 1 }); if (g.events.some(e => e.type === 'crash')) { n = Math.max(n, (90 - g.player.hull) / stats(g).hull); back = Math.max(back, Math.abs(g.player.kx) + Math.abs(g.player.ky)); } } return [n, back]; };
  const [soft, away] = push(false), [hard] = push(true); assert.ok(Math.abs(soft - .005) < .001 && away > 50, `${soft} ${away}`); assert.ok(Math.abs(hard - .1) < .02, String(hard)); assert.deepEqual(push(true, 'ironbore'), [0, 0]);
});
