// The three enemies of each place: their pictures, where they live and what each attack does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGame, step, spawn } from '../src/rules/game.js';
import { BESTIARY, STAGES, FOES } from '../src/data/index.js';
import { TILE, MAP_W, solidAt } from '../src/rules/world.js';
// An empty place: the ship does not move from it, and nobody else comes.
const open = () => { const g = newGame({ seed: 3 }); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; g.world.traps = []; const cx = Math.floor(g.player.x / TILE) + 40, cy = 30; for (let y = 4; y < 56; y++) for (let x = cx - 34; x < cx + 34; x++) g.world.tiles[y * MAP_W + x] = 0; g.home = [(cx + .5) * TILE, cy * TILE]; return g; };
const run = (g, s, look) => { for (let i = 0; i < s * 60; i++) { [g.player.x, g.player.y] = g.home; g.player.inv = 9; g.weapons = {}; g.player.hull = 100; step(g, {}); if (look?.(g)) return true; } return false; };
const put = (g, kind, dx = 130, dy = 0) => { [g.player.x, g.player.y] = g.home; const f = spawn(g, kind, g.home[0] + dx, g.home[1] + dy, { wait: .4, plain: true }); f.hp = f.maxHp = 1e6; return f; };
test('los 36 tienen dibujo, sitio donde vivir y lo que paren existe', () => {
  const art = JSON.parse(readFileSync(new URL('../src/art/pieces.json', import.meta.url)))['sheets/bestiary'], homes = STAGES.flatMap(s => [...Object.keys(s.mix || {}), ...(s.room || []).map(q => q[3])]); assert.equal(Object.keys(BESTIARY).length, 36);
  for (const [id, f] of Object.entries(BESTIARY)) { const p = art['foe_' + f.art]; assert.ok(p, id); assert.ok(Math.abs(p[2] / p[3] - f.size[0] / f.size[1]) < .12, `${id}: proportions`); assert.ok(homes.includes(id), id + ' lives nowhere'); if (f.lays) assert.ok(FOES[f.lays]); }
  for (const s of STAGES) if (s.mix && !s.lane) assert.ok(Object.keys(s.mix).filter(k => BESTIARY[k]).length >= 3, s.id);
});
test('cada uno ataca a su manera', () => {
  const shots = { pulse: 1, twin: 4, fan: 5, sway: 3, barrage: 3, burst: 8, mines: 3 };
  for (const [id, f] of Object.entries(BESTIARY)) {
    const g = open(), e = put(g, id, 130, f.mind === 'ray' ? 0 : 20), x = e.x; let far = 0, n = new Set();
    const done = run(g, 6, () => { g.bullets.forEach(b => n.add(b)); far = Math.max(far, e.dash > 0 ? 1 : 0); return f.mind in shots ? n.size >= shots[f.mind] : f.mind === 'ray' ? g.lashes.some(l => l.t > l.warn) : f.mind === 'mother' ? g.foes.filter(o => o.kind === f.lays).length === 3 : f.mind === 'wave' ? Math.abs(e.x - x) > 200 : far; }); assert.ok(done, `${id} (${f.mind}) does not attack: ${n.size}`);
  }
});
test('el rayo se para en los muros y se apaga si cae quien lo lanza', () => {
  const g = open(), f = put(g, 'kiln', 190), wall = Math.floor((g.home[0] + 60) / TILE); assert.ok(run(g, 4, () => g.lashes.length)); const l = g.lashes[0]; assert.ok(l.len > 150); f.gone = true; run(g, .05); assert.equal(g.lashes.length, 0);
  for (let y = 4; y < 56; y++) g.world.tiles[y * MAP_W + wall] = 1; put(g, 'umbra', 230); assert.ok(solidAt(g.world, (wall + .5) * TILE, g.home[1])); assert.ok(!run(g, 3, () => g.lashes.some(q => q.len > 230)));
});
test('las minas se quedan quietas y las crías no se acaban nunca de golpe', () => {
  const g = open(); put(g, 'quarry', 150); run(g, 2.2); const b = g.bullets.filter(q => q.brake); assert.equal(b.length, 3); run(g, 2.6); assert.ok(b.every(q => Math.hypot(q.vx, q.vy) < 6)); const m = open(), e = put(m, 'orchard', 170); for (let i = 0; i < 9; i++) { run(m, 6); m.foes = m.foes.filter(f => f === e); } assert.equal(e.born, 4);
});
test('los grandes no llenan la pantalla', () => { const g = newGame({ seed: 4, route: [6] }); g.pending = []; let most = {}; for (let i = 0; i < 60 * 50; i++) { g.player.inv = 9; g.pending = []; g.state = 'play'; step(g, {}); for (const id of ['smelter', 'kiln', 'vector']) most[id] = Math.max(most[id] || 0, g.foes.filter(f => f.kind === id).length); } for (const id in most) assert.ok(most[id] <= FOES[id].most, `${id} ${most[id]}`); });
