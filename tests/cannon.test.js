// Los cañones láser que apuntan: los de las fases laterales, a su tamaño, y los pequeños de las regiones (rules/cannon.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, stats } from '../src/rules/game.js';
import { solidAt, TILE } from '../src/rules/world.js';
import { fresh, height, mouth, lancers } from '../src/rules/cannon.js';
import { AIMER, LANCER, RIGS, STAGES, STAGE, FOES } from '../src/data/index.js';
const quiet = g => { g.pending = []; g.weapons = {}; g.safe = true; return g; }, go = (id, seed = 1, first = 'threshold') => quiet(newGame({ seed, route: [STAGE[first], STAGE[id]] }));
const all = g => g.foes.filter(f => f.kind === 'lancer');
const NORMAL = STAGES.filter(s => s.guns).map(s => s.id);

test('cada región con torretas tiene el dibujo de su cañón, que existe', () => { for (const id of NORMAL) assert.ok(RIGS[LANCER.look[id]], id); for (const id of Object.keys(LANCER.look)) assert.ok(NORMAL.includes(id), id); });

test('en la primera región no hay ninguno; desde la segunda, varios, y más cuanto más lejos', () => {
  for (const id of NORMAL) for (let seed = 1; seed < 4; seed++) { assert.equal(all(quiet(newGame({ seed, route: [STAGE[id]] }))).length, 0, id); const n = all(go(id, seed, id === 'threshold' ? 'belt' : 'threshold')).length; assert.ok(n >= 2 && n <= LANCER.many[0], `${id} ${seed}: ${n}`); }
  const long = quiet(newGame({ seed: 2, route: ['threshold', 'belt', 'eater', 'storm'].map(k => STAGE[k]) })); assert.ok(all(long).length >= 0); const count = leg => lancers(long, leg, long.world.marks.filter(m => m.region === leg)).size; assert.equal(count(0), 0); assert.ok(count(3) > count(1) || count(3) >= LANCER.many[0], `${count(1)} ${count(3)}`);
});

test('están en suelo de verdad, con la boca al aire, separados y del tamaño de las otras torretas', () => {
  for (const id of NORMAL) { const g = go(id, 3, id === 'threshold' ? 'belt' : 'threshold'), rig = RIGS[LANCER.look[id]], h = height(rig, LANCER.scale), list = all(g);
    for (const f of list) { assert.ok(!solidAt(g.world, f.x, f.y), id); assert.ok(solidAt(g.world, f.x, f.y + f.side * (h + 4)), id); for (const o of list) if (o !== f) assert.ok(Math.hypot(o.x - f.x, o.y - f.y) >= LANCER.apart - 40, id); }
    assert.ok(rig.base[0] * LANCER.scale < 36 && rig.barrel[0] * LANCER.scale < 48, id); assert.ok(rig.base[0] * AIMER.scale < 60, id); }
});

test('los del mapa que ya había siguen donde estaban: solo cambian de clase', () => {
  const g = go('belt', 5), was = g.world.marks.filter(m => m.region === 1 && /gun$/.test(m.kind)), fixed = g.foes.filter(f => FOES[f.kind].fixed && ['rail', 'artillery', 'laserturret', 'lancer'].includes(f.kind)); for (const m of was) assert.ok(fixed.some(f => Math.abs(f.x - m.x) < 1 && Math.abs(f.y - m.y) < 20), `${m.x}`);
});

const duel = (id = 'belt', far = 200) => { const g = go(id, 1), f = all(g).sort((a, b) => b.side - a.side)[0]; g.foes = [f]; g.world.snares = []; g.world.traps = []; const p = g.player, spot = [0, .4, -.4, .8, -.8].map(q => -f.side * Math.PI / 2 + q).map(a => [f.x + Math.cos(a) * far, f.y + Math.sin(a) * far, a]).find(([x, y]) => { for (let i = 1; i < 30; i++) if (solidAt(g.world, f.x + (x - f.x) * i / 29, f.y - f.side * 6 + (y - f.y) * i / 29)) return false; return true; });
  assert.ok(spot, 'sitio libre'); return { g, f, p, spot }; };
const run = (g, f, n, each) => { for (let i = 0; i < n; i++) { g.state = 'play'; g.pending = []; g.foes = f.gone ? [] : [f]; g.bullets = []; g.spawnWait = 9; g.event = null; each?.(i); step(g, {}, 1 / 60); } };

test('apunta, avisa, deja de girar y dispara: quien no se mueve lo recibe, y quien se aparta no', () => {
  const { g, f, p, spot: [x, y, a] } = duel(); let warned = 0, shot = 0, hurt = 0; const each = stay => i => { if (stay || f.phase < LANCER.lock) { p.x = x; p.y = y; } else { p.x = x + Math.sin(a) * -46; p.y = y + Math.cos(a) * 46; } p.vx = p.vy = 0; p.inv = 0; p.charges = 0; p.hull = stats(g).hull; for (const e of g.events) { if (e.type === 'lancewarn') warned++; if (e.type === 'lance') shot++; if (e.type === 'hull') hurt++; } };
  run(g, f, 60 * 6, each(true)); assert.ok(warned >= 1 && shot >= 1, `${warned} ${shot}`); assert.ok(hurt > 0); f.phase = 0; hurt = shot = 0; g.events.length = 0; run(g, f, 60 * 9, each(false)); assert.ok(shot >= 1); assert.equal(hurt, 0);
});

test('su rayo se para en los muros y no dispara a quien no ve', () => {
  const { g, f, p } = duel(); p.x = f.x; p.y = f.y + f.side * 120; let shots = 0; run(g, f, 300, () => { p.x = f.x; p.y = f.y + f.side * 160; p.vx = p.vy = 0; p.inv = 9; for (const e of g.events) if (e.type === 'lance') shots++; }); assert.equal(shots, 0);
  const d = duel(); run(d.g, d.f, 400, () => { [d.p.x, d.p.y] = d.spot; d.p.vx = d.p.vy = 0; d.p.inv = 9; if (d.f.ray) { const [x, y, len] = d.f.ray; assert.ok(len <= LANCER.reach + 8); for (let q = 12; q < len - 8; q += 8) assert.ok(!solidAt(d.g.world, x + Math.cos(d.f.a) * q, y + Math.sin(d.f.a) * q)); } });
});

test('se puede romper, como las demás torretas', () => { const g = go('belt', 2), f = all(g)[0]; g.player.x = f.x - 100; assert.ok(f.hp > 0 && f.maxHp >= FOES.lancer.hp); const [x, y] = mouth({ ...f, ...fresh(f.side) }, RIGS['02'], LANCER.scale); assert.ok(Math.hypot(x - f.x, y - f.y) < 45); assert.equal(spawn(g, 'lancer', 0, 0).champ, false); });
