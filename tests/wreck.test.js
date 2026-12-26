// How a boss dies: its body falls, blows up for twenty seconds, and one great explosion takes it away.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, fell, stats } from '../src/rules/game.js';
import { FOES, STAGE, SCRIPT, LANE, WRECK } from '../src/data/index.js';
import { arena, MID, TILE, EMPTY, MAP_W } from '../src/rules/world.js';
import { LANE_X } from '../src/rules/world.js';
import { boss } from '../src/rules/game.js';
import { finish } from '../src/rules/lane.js';
const KINDS = Object.keys(FOES).filter(k => FOES[k].boss && (FOES[k].rig || !['harvester', 'gorger'].includes(k)) && !FOES[k].lane);
const watch = g => { let booms = 0, great = 0, t = 0; while (g.wreck && t < 60 * 30) { g.pending = []; g.state = 'play'; g.player.inv = 9; g.spawnWait = g.eventWait = 1e9; step(g, {}); t++; for (const e of g.events) { if (e.type === 'boom' && e.kind === 'wreck') booms++; if (e.type === 'perish') great++; } } return { booms, great, s: t / 60 }; };
const meet = kind => { const g = newGame({ seed: 4, route: [0, STAGE.belt] }); g.pending = []; g.spawnWait = g.eventWait = g.crateWait = 1e9; g.foes = []; g.weapons = {}; const a = arena(1), x = (a.x0 + a.x1) / 2; Object.assign(g.player, { x: x - 240, y: MID * TILE }); g.bossOf[1] = 1; const f = spawn(g, kind, x, MID * TILE, { region: 1 }); f.dir = -1; f.enter = 0; g.player.inv = 9; step(g, {}); return [g, f, a]; };
for (const rig of [true, false]) test(rig ? 'los jefes por piezas se separan y caen hasta el suelo' : 'los de una pieza se hunden enteros', () => {
  for (const kind of KINDS.filter(k => !!FOES[k].rig === rig)) {
    const [g, f, a] = meet(kind); fell(g, f); const w = g.wreck; assert.ok(w, kind); assert.ok(g.portals.length > 1, 'los portales no esperan'); assert.equal(rig ? w.parts.length > 2 : w.parts.length === 1, true, `${kind}: ${w.parts.length}`); const y = w.parts.map(q => q.y), r = watch(g);
    assert.ok(Math.abs(r.s - WRECK.life) < .2, `${kind} ${r.s}`); assert.equal(r.great, 1, kind); assert.ok(r.booms > 35, `${kind} ${r.booms}`); assert.ok(w.parts.every(q => q.down), kind + ' no llega al suelo'); assert.ok(w.parts.every((q, i) => q.y >= y[i] - 1 && q.y < a.y1 + 1), kind); assert.equal(g.wreck, null);
  }
});
test('también en la fase lateral, y al cruzar un portal no queda nada', () => {
  const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '09' }); g.pending = []; g.lane.x = (LANE_X + LANE.stop) * TILE; g.lane.next = SCRIPT.length; g.player.x = g.lane.x - 250; for (let i = 0; i < 300; i++) { g.player.inv = 1; step(g, {}); } finish(g, boss(g)); assert.ok(g.wreck?.lane); const r = watch(g); assert.equal(r.great, 1); assert.ok(r.booms > 35);
  const [h, f] = meet('colossus'); fell(h, f); h.here = 0; step(h, {}); assert.equal(h.wreck, null);
});
test('el láser de Bastion IX: solo en su última fase, avisa, llena el hueco y echa fuera a quien alcanza', () => {
  const see = phase => { const [g, f] = meet('bastion'); let warn = 0, on = 0, blows = 0, out = true; for (let i = 0; i < 60 * 40; i++) { g.pending = []; g.state = 'play'; g.player.hull = stats(g).hull; f.phase = phase; f.hp = f.maxHp * [1, .6, .3][phase - 1]; const q = f.gate; if (q?.ray) { q.ray.on ? on++ : warn++; assert.ok(!f.m.feint); } if (q) { g.player.x = f.x - f.dir * (q.x + 40); g.player.y = f.y + q.gap; } const lit = q?.ray?.on; g.player.inv = lit ? 0 : 9; if (lit) g.player.mauled = 0; step(g, {}); if (g.events.some(e => e.type === 'maul') && lit) { blows++; out &&= (g.player.x - f.x) * f.dir > 196; } } return { warn, on, blows, out }; };
  assert.deepEqual(see(1).warn + see(2).warn, 0); const r = see(3); assert.ok(r.warn > 120 && r.on > 100 && r.blows > 1 && r.out, JSON.stringify(r));
});
test('el láser cruza la pantalla, gira hasta 30° a un lado cualquiera y vuelve; se esquiva sin mejoras de velocidad', () => {
  const sides = new Set(); let hits = 0, tries = 0;
  for (let seed = 0; seed < 12; seed++) for (const far of [120, 260, 360]) {
    const [g, f] = meet('bastion'); for (let i = 0; i < seed * 3; i++) g.rng(); f.phase = 3; f.hp = f.maxHp * .3; const w = g.world, z = arena(1); for (let y = z.y0; y < z.y1; y += TILE) for (let x = z.x0; x < z.x1; x += TILE) w.tiles[Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE)] = EMPTY; // nothing in the way of the ship
    let most = 0, first = null, end = null, done = false, seen = 0, p = g.player;
    for (let i = 0; i < 60 * 60 && !done; i++) {
      g.pending = []; g.state = 'play'; g.bullets.length = 0; for (const o of g.foes) if (o !== f && o.of !== f.id) o.gone = true; f.phase = 3; f.hp = f.maxHp * .3; const r = f.gate?.ray; let go = {};
      if (!r) { if (end != null) done = true; p.inv = 9; if (!f.m?.still) f.x = (z.x0 + z.x1) / 2; if (f.gate) { p.x = f.x - f.dir * (f.gate.x) + f.dir * far; p.y = f.y + f.gate.gap; } }
      else {
        p.inv = p.mauled = 0; const wx = f.x - f.dir * r.x, wy = f.y + r.y, dx = (p.x - wx) * f.dir, dy = p.y - wy, off = dy * Math.cos(r.a) - dx * Math.sin(r.a), a = arena(1), q = off < 0 ? -1 : 1; seen++;
        if (r.on) { const [m, n] = f.shapes.filter(s => s.key === 'door'), ex = (m.x + n.x) / 2 - r.x, ey = (m.y + n.y) / 2 - r.y; assert.ok(Math.abs(ey * Math.cos(r.a) + ex * Math.sin(r.a)) < 4, 'siempre entre las compuertas'); first ??= r.a; end = r.a; if (Math.abs(r.a - first) > Math.abs(most)) most = r.a - first; }
        const wall = q < 0 ? p.y - a.y0 : a.y1 - p.y; if (seen > 21) go = { y: Math.abs(off) < r.h + 50 && wall > 24 ? q : 0, x: r.on && dx > 420 ? -f.dir : 0 }; // far away the beam runs faster: closer in
      }
      step(g, go); if (g.events.some(e => e.type === 'maul') && r) hits++;
    }
    tries++; assert.ok(Math.abs(Math.abs(most) - Math.PI / 6) < .1, `${most}`); assert.ok(Math.abs(end - first) < .1); sides.add(Math.sign(most));
  }
  assert.equal(sides.size, 2); assert.ok(hits === 0, `${hits} de ${tries}`);
});
