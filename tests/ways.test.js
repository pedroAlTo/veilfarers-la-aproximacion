// The ways of flying and of firing of the common enemies: those of the side stages (rules/lane-ways.js), those of the maps (rules/bestiary.js) and their shots (rules/shots.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, bullet, spawn } from '../src/rules/game.js';
import { STAGE, SCRIPT, SHOT, MIX, FLIERS, THEMES, FOES } from '../src/data/index.js';
import { add } from '../src/rules/lane.js';
import { NEW, whom, crew } from '../src/rules/lane-ways.js';
import { ways } from '../src/rules/shots.js';
import { HABITS } from '../src/rules/bestiary.js';
import { ground } from '../src/rules/lane-map.js';
import { solidAt, MID, TILE, MAP_W, LANE_X } from '../src/rules/world.js';
const DT = 1 / 60, CY = MID * TILE;
// An empty stretch of the way, with the ship in the middle of the screen.
const lane = (theme = '09', at = 90) => { const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme }); g.pending = []; const w = g.world; for (const k of ['machines', 'mounts', 'wheels', 'jets', 'cores', 'gates', 'claws', 'magnets', 'stalks', 'currents', 'vines', 'presses', 'jaws', 'columns']) if (w[k]) w[k].length = 0; g.lane.next = SCRIPT.length; g.lane.fire = 1e9; g.lane.x = (LANE_X + at) * TILE; g.player.x = g.lane.x - 60; g.player.y = CY; step(g, {}); return g; };
const free = (g, x) => (ground(g.world, x, -1) + ground(g.world, x, 1)) / 2;
const put = (g, role, o = {}) => { const x = o.x ?? g.lane.x + g.view.w - 30; return add(g, role, x, o.y ?? free(g, x), { y0: o.y ?? free(g, x), i: 0, ...o }); };
const run = (g, secs, each) => { for (let i = 0; i < secs * 60; i++) { g.player.inv = 9; g.state = 'play'; g.pending = []; if (each?.(g) === false) return; step(g, {}); } };

test('cada fase lateral tiene su propio reparto de formas de venir, y todas existen', () => {
  const kinds = new Set(Object.values(MIX).flat().map(n => FLIERS[n].way)); for (const n of Object.values(MIX).flat()) { const f = FLIERS[n]; assert.ok(f && f.hp > 0, n); if (f.gun) assert.ok(['one', 'triple', 'burst', 'ring', 'seek', 'zig', 'wait', 'split'].includes(f.gun), n); } for (const way of ['snake', 'zag', 'fits', 'rush', 'flutter', 'ram', 'lay']) assert.ok(kinds.has(way) && NEW[way], way);
  const guns = new Set(Object.values(MIX).flat().map(n => FLIERS[n].gun)); for (const n of ['seek', 'zig', 'wait', 'split', 'triple', 'burst']) assert.ok(guns.has(n), n);
  const seen = new Set(THEMES.map(t => { const g = newGame({ seed: 1, route: [0, STAGE.slipstream], theme: t.id }); return ['scout', 'dart', 'wasp', 'scout', 'redeye', 'wasp', 'disk'].map(w => whom(g, w)).join(); })); assert.ok(seen.size >= 5, String(seen.size)); assert.ok(crew('wasp', 6) <= 6);
});
test('serpentean, zigzaguean o vienen a tirones, siempre entre el techo y el suelo', () => {
  for (const role of ['scout-snake', 'scout-zag', 'scout-fits'].filter(r => FLIERS[r])) for (const theme of ['02', '05', '09']) { const g = lane(theme), f = put(g, role), ys = [], vs = []; let x = f.x; run(g, 4, () => { if (f.gone) return false; ys.push(f.y); vs.push(x - f.x); x = f.x; assert.ok(!solidAt(g.world, f.x, f.y), `${role} ${theme}`); }); if (role === 'scout-fits') assert.ok(Math.max(...vs.slice(2)) > 4 * Math.max(.01, Math.min(...vs.slice(2))), 'a tirones'); else { const turns = ys.filter((y, i) => i > 1 && (y - ys[i - 1]) * (ys[i - 1] - ys[i - 2]) < 0).length; assert.ok(turns >= 1 && Math.max(...ys) - Math.min(...ys) > 40, `${role} ${theme} ${turns}`); } }
});
test('el que pasa de largo se queda detrás, dispara y se va por donde vino', () => {
  const g = lane(), f = put(g, 'dart-rush'), p = g.player; let behind = 0, shots = 0; p.x = g.lane.x + 40; run(g, 12, () => { p.x = g.lane.x + 40; p.y = free(g, p.x); if (f.gone) return false; if (f.x < p.x - 60) { behind++; shots += g.bullets.filter(b => b.vx > 0 && b.t < DT * 1.5).length; } }); assert.ok(behind > 60, String(behind)); assert.ok(shots >= 2, String(shots)); assert.ok(f.gone, 'se fue');
});
test('el que revolotea no para ni se aleja, y al final se marcha', () => {
  const g = lane(), f = put(g, 'wasp-flutter'), p = g.player, d = [], sides = new Set(); run(g, 9, () => { p.x = g.lane.x; p.y = free(g, p.x); if (f.t > 3) { d.push(Math.hypot(f.x - p.x, f.y - p.y)); sides.add(f.x < p.x); } }); assert.ok(Math.max(...d) < 290 && Math.min(...d) > 20, `${Math.min(...d)} ${Math.max(...d)}`); assert.equal(sides.size, 2, 'por los dos lados'); run(g, 6, () => !f.gone); assert.ok(f.gone || f.x < p.x - 100);
});
test('el que embiste avisa, sale recto y se estrella contra la pared', () => {
  const g = lane(), f = put(g, 'wasp-ram'), p = g.player; let warned = 0, a = null, dead = false; run(g, 9, () => { p.x = g.lane.x - 120; p.y = f.dash ? free(g, p.x) : ground(g.world, p.x, 1) - 14; if (f.mark > 0) warned++; if (f.dash) { a ??= f.a; assert.equal(f.a, a, 'no corrige'); } if (f.gone) { dead = true; return false; } }); assert.ok(warned > 25, 'avisa medio segundo'); assert.ok(a != null && dead);
});
test('las minas despiertan de cerca, avisan y revientan; si las rompes antes, nada', () => {
  const g = lane(), p = g.player, f = put(g, 'mine', { x: p.x + 60, y: p.y }); let blink = 0; run(g, 2, () => { if (f.mark > 0) blink++; return !f.gone; }); assert.ok(f.gone && blink > 25); assert.equal(g.bullets.length, SHOT.mine.n);
  const h = lane(), m = put(h, 'mine', { x: h.player.x + 260, y: h.player.y }); run(h, 1); assert.ok(!m.gone && !(m.mark > 0), 'de lejos duerme'); h.shots.push({ id: 'lane', kind: 'pulse', x: m.x - 12, y: m.y, vx: 500, vy: 0, r: 5, dmg: 1e5, pierce: 0 }); run(h, .3); assert.ok(m.gone); assert.equal(h.bullets.length, 0);
  const k = lane(), layer = put(k, 'disk-lay'); let most = 0; run(k, 20, () => { k.player.x = k.lane.x - 300; k.player.y = CY - 100; if (layer.gone) return false; most = Math.max(most, k.foes.filter(o => o.role === 'mine' && !o.gone).length); }); assert.ok(most >= 2 && most <= SHOT.mine.most, String(most));
});
test('el disparo que te sigue gira hacia la nave, se rompe contra las paredes y se puede derribar', () => {
  const g = lane(), p = g.player, mk = (vx, vy, x = p.x + 200, y = p.y) => { const b = bullet(g, x, y, Math.atan2(vy, vx), SHOT.seek.v, 4, 'ember'); return ways(g, b, 'seek'); };
  const b = mk(-1, 0, p.x + 150, p.y), y0 = p.y; let near = 1e9; run(g, 3, () => { p.y = y0 + 60; near = Math.min(near, Math.hypot(b.x - p.x, b.y - p.y)); return !b.gone; }); assert.ok(near < 30, `llega: ${near}`);
  g.bullets.length = 0; const c = mk(0, 1, p.x + 120, ground(g.world, p.x + 120, 1) - 22), events = []; run(g, 2, () => { p.y = y0; events.push(...g.events.map(e => e.type)); return !c.gone; }); assert.ok(c.gone, 'no atraviesa el suelo'); assert.ok(!solidAt(g.world, p.x, p.y));
  g.bullets.length = 0; const d = mk(-1, 0, p.x + 200, p.y); g.shots.push({ id: 'lane', kind: 'pulse', x: d.x - 14, y: d.y, vx: 300, vy: 0, r: 4, dmg: 5, pierce: 0 }); run(g, .2); assert.ok(d.gone, 'derribado');
  g.bullets.length = 0; for (let i = 0; i < SHOT.seek.most + 4; i++) mk(-1, 0, p.x + 200, p.y - 40 + i * 6); assert.ok(g.bullets.filter(q => q.way === 'seek').length <= SHOT.seek.most + 1, 'nunca demasiados a la vez');
});
test('zigzag, espera y racimo hacen lo suyo', () => {
  const g = lane(), p = g.player, mk = way => { g.bullets.length = 0; return ways(g, bullet(g, p.x + 230, p.y, Math.PI, SHOT[way].v, 4, 'ember'), way); };
  const z = mk('zig'); let turns = 0, was = z.vy; run(g, 1.2, () => { p.y = CY - 100; if (z.vy * was < 0) turns++; was = z.vy; }); assert.ok(turns >= 2, String(turns)); assert.ok(z.vx < 0, 'sigue avanzando');
  const w = mk('wait'); let slow = 1e9; run(g, SHOT.wait.go - .1, () => { slow = Math.min(slow, Math.hypot(w.vx, w.vy)); }); assert.ok(slow < 30, String(slow)); run(g, .7, () => !w.off); assert.ok(w.off && Math.hypot(w.vx, w.vy) > w.v0, 'sale de golpe');
  mk('split'); run(g, SHOT.split.at + .1); assert.equal(g.bullets.filter(b => !b.gone).length, SHOT.split.n);
});
test('en los mapas, cada especie corriente viene a su manera', () => {
  const minds = Object.fromEntries(['wasp', 'finned', 'mosquito', 'skimmer'].map(k => [k, FOES[k].mind])); assert.deepEqual(minds, { wasp: 'spurt', finned: 'weave', mosquito: 'flutter', skimmer: 'pass' }); for (const m of Object.values(minds)) assert.ok(HABITS[m], m); assert.deepEqual(new Set(Object.values(FOES).map(f => f.gun?.way).filter(Boolean)), new Set(['zig', 'seek', 'wait', 'split']));
  for (const kind of Object.keys(minds)) {
    const g = newGame({ seed: 3 }), p = g.player, cx = Math.floor(p.x / TILE) + 40, cy = 30, d = [], v = []; g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; g.world.traps = []; for (let y = 4; y < 56; y++) for (let x = cx - 34; x < cx + 34; x++) g.world.tiles[y * MAP_W + x] = 0; const home = [(cx + .5) * TILE, cy * TILE]; [p.x, p.y] = home;
    const f = spawn(g, kind, p.x + 180, p.y + 10, { wait: .4, plain: true }); f.hp = f.maxHp = 1e9; let passed = 0, side = 1, last = [f.x, f.y], shots = 0; for (let i = 0; i < 60 * 12; i++) { Object.assign(p, { x: home[0], y: home[1], vx: 0, vy: 0, inv: 9, hull: 100 }); g.weapons = {}; step(g, {}); shots += g.bullets.filter(b => b.t < DT * 1.5).length; const s = Math.sign(f.x - p.x); if (s && s !== side) { side = s; passed++; } if (i > 60) { d.push(Math.hypot(f.x - p.x, f.y - p.y)); v.push(Math.hypot(f.x - last[0], f.y - last[1]) * 60); } last = [f.x, f.y]; }
    assert.ok(d.every(Number.isFinite), kind); if (kind === 'mosquito') assert.ok(Math.max(...d) < 260 && passed >= 2 && d.filter(q => q > 60).length > d.length * .8, `revolotea ${Math.max(...d)} ${passed}`); if (kind === 'skimmer') assert.ok(passed >= 2, `pasa de largo ${passed}`); if (kind === 'wasp') assert.ok(Math.max(...v) > 3 * Math.min(...v), 'a tirones'); if (FOES[kind].gun) assert.ok(shots >= 2, `${kind} ${shots}`); }
});
