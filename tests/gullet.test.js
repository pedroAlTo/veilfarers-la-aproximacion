// The stage of the flesh with the author's «Garganta»: its stretches, what hangs and sways, what floats, its hall with the heart and Systole.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, THEMES, DEEP, LANE, SCRIPT, FLESH, GULLET, KEEPER, FOES, TWIN, CLASSIC } from '../src/data/index.js';
import { RIG } from '../src/data/rig-frames.js';
import { gullet, tall, swing, grown, hits, inHung } from '../src/rules/gullet.js';
import { crystal, poseSystole } from '../src/rules/lane-systole.js';
import { solidAt, boxHits, TILE, LANE_X } from '../src/rules/world.js';
import { LANE_BOSS } from '../src/rules/lane-bosses.js';
const HIGH = LANE.half * TILE * 2, WIDE = FLESH.step * FLESH.k, HEART = THEMES.find(t => t.id === '03'), CRAW = THEMES.find(t => t.id === 'craw'), SEEDS = [1, 2, 3, 4, 5, 6], enter = (o = {}) => { const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '03', ...o }); g.pending = []; return g; };
const run = (g, secs, keys = {}, each) => { for (let i = 0; i < secs * 60; i++) { g.pending = []; g.state = 'play'; step(g, keys); each?.(g); } };
const atBoss = (o = {}) => { const g = enter(o), p = g.player; g.lane.next = SCRIPT.length; g.foes.length = 0; g.lane.x = (LANE_X + LANE.stop) * TILE; p.x = g.lane.x - 330; p.y = g.world.lane.top + 260; run(g, 3.2, {}, g => { g.lane.lives = 3; p.inv = 9; }); return g; };

test('la Garganta: los diez tramos del autor, primero en su orden y sin espejos, y sus piezas al 50 % de su visor', () => {
  assert.equal(Object.keys(GULLET.sections).length, 10); assert.equal(FLESH.k * 1920, 544); const names = new Set(Object.keys(GULLET.pieces));
  for (const theme of [HEART, CRAW, DEEP]) for (const seed of SEEDS) {
    const w = gullet(theme, seed); if (theme === HEART) assert.deepEqual(w.rows.slice(0, 8).map(o => o.ids), GULLET.order.slice(0, 8).map(k => [k, k]));
    for (const o of w.items) { assert.ok(names.has(o.n)); const k = o.w / GULLET.pieces[o.n].w; assert.ok(k <= FLESH.most + 1e-9 || o.j === w.rows.find(r => r.hall)?.j || o.j === (w.rows.find(r => r.hall)?.j ?? -9) + 1, `${o.n}: nunca más grande de lo que es (${k.toFixed(2)})`); }
    // The one with something in the middle always has its own floor and its own ceiling.
    for (const o of w.rows) assert.equal(o.ids[0] === '05', o.ids[1] === '05'); assert.ok(w.isles.length >= 1 && w.isles.length <= 4, String(w.isles.length));
  }
});
test('siempre hay sitio para pasar, también por encima y por debajo de lo que flota, y lo que cuelga cuenta con su balanceo', () => {
  for (const theme of [HEART, CRAW, DEEP]) for (const seed of SEEDS) {
    const w = gullet(theme, seed), [up, down] = w.line, n = up.length, stop = LANE.stop * TILE; let least = 1e9; for (let c = 0; c < n; c++) { const x = (c + .5) * 5; if (theme.heart && Math.abs(x - stop) < 560) continue; let top = up[c]; for (const o of w.hung) if (Math.abs(o.x - x) < o.far) for (const t of [0, .6, 1.1, 1.7, 2.2, 3.3, 4.4]) for (let y = top; y < HIGH; y += 4) if (hits(o, x, y, t)) top = y; least = Math.min(least, HIGH - top - down[c]); for (const o of w.isles) if (Math.abs(o.x - x) < o.wide / 2) assert.ok(o.y - o.high / 2 - top > 80 && HIGH - down[c] - o.y - o.high / 2 > 80, `${theme.name} ${seed}: por encima y por debajo en ${x}`); }
    assert.ok(least > 160, `${theme.name} ${seed}: ${least | 0}`);
  }
});
test('lo que cuelga se balancea, es tan sólido como se ve y empuja a la nave como un choque', () => {
  const g = enter(), L = g.world.lane, o = L.hung.find(o => o.way === 'sway' && o.high > 60 && o.x > 400), at = t => { const a = swing(o, t); return [L.x0 + o.x - Math.sin(a) * o.high * .6, L.top + o.y + Math.cos(a) * o.high * .6]; };
  for (const t of [0, .8, 1.9, 3.1]) { L.t = t; const [x, y] = at(t); assert.ok(solidAt(g.world, x, y), 'en su sitio'); assert.ok(inHung(L, x, y)); assert.ok(!solidAt(g.world, x, L.top + o.y + o.high + 40)); }
  const turns = [0, .5, 1, 1.5, 2, 2.5, 3].map(t => swing(o, t)); assert.ok(Math.max(...turns) - Math.min(...turns) > .08); L.t = 0; g.lane.next = SCRIPT.length; g.foes.length = 0; g.world.machines.length = 0; g.lane.x = L.x0 + o.x + 200;
  const p = g.player; let crash = 0; p.x = L.x0 + o.x - 60; p.y = L.top + o.y + o.high * .7; run(g, 2.2, {}, g => { crash += g.events.filter(e => e.type === 'crash' || e.type === 'guard' || e.type === 'shield' || e.type === 'down').length; if (!(g.lane.down > 0)) assert.ok(!boxHits(g.world, p.x, p.y, 17, 6), 'nunca se queda dentro'); }); assert.ok(crash >= 1, 'y es un choque');
});
test('lo que late crece con el corazón, y el corazón solo está en la fase de Systole', () => {
  const w = gullet(HEART, 3), heart = w.items.filter(o => o.heart); assert.equal(heart.length, 1); assert.equal(heart[0].n, 'ventriculo'); assert.equal(heart[0].way, 'beat'); const ks = Array.from({ length: 60 }, (_, i) => grown(heart[0], i / 30)); assert.ok(Math.max(...ks) > 1.02 && Math.min(...ks) >= 1 && Math.max(...ks) < 1.05);
  assert.ok(!gullet(CRAW, 3).items.some(o => o.heart)); assert.ok(tall(heart[0]) > HIGH * .6, 'en la sala final, al tamaño de su visor'); assert.ok(w.items.some(o => o.n === 'triada') && GULLET.pieces.triada.orbits.length === 3);
});
test('bajo cada boca de dientes no cuelga nada, y donde esperan los jefes de mitad de fase el paso está despejado', () => {
  for (const theme of [HEART, CRAW]) for (const seed of SEEDS) { const w = gullet(theme, seed); assert.ok(w.mouths.length >= 4, `${theme.name} ${seed}: ${w.mouths.length}`); for (const x of w.mouths) assert.ok(!w.hung.some(o => Math.abs(o.x - x) < WIDE / 2 - 60 && o.j === w.rows.find(r => Math.abs(r.x + WIDE / 2 - x) < 2).j)); for (const at of LANE.mid.from) for (let x = at * TILE - 500; x < at * TILE + 200; x += 20) { const c = Math.floor(x / 5); assert.ok(HIGH - w.line[0][c] - w.line[1][c] > 330, `${theme.name} ${seed}: ${x}`); } }
});
test('Systole: la postura de su autor, delante del corazón; muerde y lanza cinco disparos en abanico', () => {
  const g = atBoss(), f = g.lane.boss; assert.equal(f.kind, 'ventricle'); assert.equal(FOES.ventricle.boss, 'Systole'); assert.equal(RIG.ventricle, RIG.sistole); assert.equal(TWIN.ventricle, 'sistole'); assert.deepEqual([...new Set(f.shapes.map(s => s.key))], ['upper', 'jaw', 'skull']); assert.equal(f.shapes.filter(s => s.key === 'upper').length, KEEPER.links * 2);
  for (const s of f.shapes) assert.ok(s.k <= .55, `${s.key}: ${s.k}`); // never larger than they are
  // Its two chains leave the screen by above and by below.
  const ends = [f.shapes[KEEPER.links - 1], f.shapes[KEEPER.links * 2 - 1]].map(s => s.y - g.world.lane.top); let bites = 0, shots = 0, wide = 0, open = [1, 0]; run(g, 12, {}, g => { g.lane.lives = 3; g.player.inv = 9; const new_ = g.bullets.filter(b => b.from === 'ventricle' && b.t < .02).length; if (new_) { bites++; shots += new_; assert.ok(f.open > .9, 'con la boca abierta'); } open = [Math.min(open[0], f.open), Math.max(open[1], f.open)]; wide = Math.max(wide, f.x); });
  assert.ok(ends[0] < 170 && ends[1] > 330); assert.ok(bites >= 3 && bites <= 7, `${bites}`); assert.equal(shots / bites, KEEPER.fan.n); assert.ok(open[0] < .02 && open[1] > .98);
});
test('Systole: solo le duele el cristal de la frente, que está siempre a la vista; el hueso para lo demás', () => {
  const g = atBoss(), f = g.lane.boss, B = LANE_BOSS.ventricle, L = g.world.lane; let seen = 0; for (let i = 0; i < 40; i++) { f.clock = i * .31; f.in = 1; poseSystole(g, f); const [x, y] = crystal(f), at = q => { for (let u = 0; u < 400; u += 6) { const b = { x: x - 300 + u, y: q, r: 6 }; if (B.meets(g, f, b)) { const was = f.hp, hurt = B.wound(g, f, 1, b); f.hp = was; return hurt ? 'duele' : 'para'; } } return 'pasa'; }; if (at(y) === 'duele') seen++; assert.equal(at(y + 74), 'para', 'el hueso'); assert.ok(y > L.top + 60 && y < L.top + HIGH - 160, 'se llega a él'); } assert.ok(seen >= 38, `${seen} de 40`);
});
test('Systole: tres fases, cada una con el corazón más rápido, y al caer cuenta como Systole', () => {
  const g = atBoss(), f = g.lane.boss, seen = []; let was = f.clock; const pace = () => { was = f.clock; run(g, .5, {}, g => { g.lane.lives = 3; g.player.inv = 9; }); return f.clock - was; }; for (let n = 1; n < 4; n++) { assert.equal(f.phase, n); seen.push(pace()); const [x, y] = crystal(f); LANE_BOSS.ventricle.wound(g, f, 1e9, { x, y, r: 6 }); } assert.ok(seen[1] > seen[0] * 1.15 && seen[2] > seen[1] * 1.1, seen.map(v => v.toFixed(2)).join(' ')); assert.ok(f.gone && g.lane.done); assert.ok(g.wreck.parts.length >= 6, 'cae a pedazos');
});
test('el Gorger sigue en su sitio: El Buche, con la misma carne, y la fase secreta', () => {
  assert.equal(CRAW.boss, 'gorger'); assert.equal(DEEP.boss, 'gorger'); assert.equal(CRAW.art, '03'); assert.ok(CLASSIC.order.includes('craw') && CLASSIC.order.includes('03')); assert.deepEqual([...CLASSIC.order].sort(), THEMES.map(t => t.id).sort()); assert.equal(CLASSIC.tough.length, THEMES.length + 1); assert.equal(CLASSIC.hard.length, THEMES.length);
  const g = atBoss({ theme: 'craw' }); assert.equal(g.lane.boss.kind, 'gorger');
});
