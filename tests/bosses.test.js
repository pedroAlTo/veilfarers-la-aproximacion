// Each boss has its own rule: what protects it, how it falls, and that no phase can be skipped.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, strike, boss, stats } from '../src/rules/game.js';
import { DOME, FOES, STAGE, WEAK, EVENTS } from '../src/data/index.js';
import { partsOf, soak, isPart } from '../src/rules/weakness.js';
import { breaks, domeOf } from '../src/rules/ward.js';
import { startEvent } from '../src/rules/events.js';
import { arena, MID, TILE } from '../src/rules/world.js';
const ALL = ['kryx', 'goliath', 'colossus', 'kraken', 'titan', 'quartz', 'sentinel', 'engine', 'heart'];
function meet(kind, side = -1) { const g = newGame({ seed: 4, route: [0, STAGE.belt] }); g.pending = []; g.spawnWait = g.eventWait = g.crateWait = 1e9; g.foes = []; g.modules = {}; /* the common ship is already fast enough for the boss to go at its full pace (rules/tempo.js) */ g.weapons = {}; const a = arena(1), x = (a.x0 + a.x1) / 2; g.player.x = x + side * 240; g.player.y = MID * TILE - 212; g.bossOf[1] = 1; const f = spawn(g, kind, x, MID * TILE, { region: 1 }); f.dir = side; return [g, f]; }
const run = (g, s, each) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; g.player.hull = 90; each?.(); step(g, {}); } }, hit = (g, f, n = 100) => { const was = f.hp; strike(g, f, n, 'cannon'); return was - f.hp; };
test('ninguna fase se salta, por muy fuerte que sea el golpe, y todos se pueden matar', () => {
  assert.deepEqual(Object.keys(FOES).filter(k => FOES[k].boss && !FOES[k].lane && !FOES[k].rig).sort(), [...ALL].sort());
  for (const kind of ALL) { const [g, f] = meet(kind), seen = new Set(); let t = 0; run(g, .1); while (!f.gone && t++ < 60 * 60) { run(g, 1 / 60); seen.add(f.phase || 1); for (const o of partsOf(g, f)) if (t % 40 === 0) strike(g, o, 1e9, 'cannon'); strike(g, f, 1e9, 'cannon'); } assert.ok(f.gone, `${kind} no cae`); assert.deepEqual([...seen], [1, 2, 3], kind); assert.ok(!g.foes.some(o => o.of === f.id && !o.gone) || (run(g, .1), !g.foes.some(o => o.of === f.id)), kind); }
});
test('los que se protegen no reciben nada hasta que cae lo que los protege', () => {
  for (const kind of ['kryx', 'colossus', 'kraken', 'quartz', 'engine', 'heart']) { const [g, f] = meet(kind); run(g, .1); strike(g, f, 1e9, 'cannon'); f.morph = 0; f.phase = 1; f.hp = f.maxHp * (kind === 'engine' ? .9 : .6); run(g, .1); const parts = partsOf(g, f); assert.ok(parts.length >= 2 && parts.every(isPart), kind); assert.equal(hit(g, f), 0, kind); const a = arena(1); if (!['plate', 'sphere'].includes(parts[0].kind)) assert.ok(parts.every(o => o.x > a.x0 && o.x < a.x1 && o.y > a.y0 && o.y < a.y1), kind); for (const o of parts) strike(g, o, 1e9, 'cannon'); run(g, .1); assert.ok(hit(g, f) > 0, kind); }
});
test('el Goliath se abre por detrás, el Titán a ratos, y el Centinela vuelve atrás si no se rompe su ancla', () => {
  const [g, f] = meet('goliath'); f.dir = -1; assert.equal(soak(g, f), WEAK.front); g.player.x = f.x + 200; assert.equal(soak(g, f), WEAK.rear);
  const [h, t] = meet('titan'); let open = 0, shut = 0; run(h, 20, () => { h.foes = h.foes.filter(o => o === t); if (t.gape > WEAK.snap + .2) { h.player.x = t.x + t.dir * WEAK.chest[0]; h.player.y = t.y + WEAK.chest[1]; } const k = soak(h, t); if (k === WEAK.inside) open++; else if (!k) shut++; }); assert.ok(open > 200 && shut > 300, open + ' ' + shut);
  const [k, s] = meet('sentinel'); run(k, 7.3); const glass = partsOf(k, s)[0]; assert.equal(glass.kind, 'hourglass'); const memo = s.hp; s.hp = s.maxHp * .8; run(k, WEAK.fall + .1); assert.ok(s.hp >= memo - 1, 'recupera lo perdido'); run(k, WEAK.glass + .2); const again = partsOf(k, s)[0]; strike(k, again, 1e9, 'cannon'); s.hp = s.maxHp * .8; run(k, .1); assert.equal(soak(k, s), WEAK.back); run(k, 3); assert.ok(s.hp <= s.maxHp * .8 + 1);
});
test('la chatarra que llega al Coloso lo cura', () => { const [g, f] = meet('colossus'); f.phase = 2; f.tried = 2; f.plant = .1; f.hp = f.maxHp * .5; run(g, .3); assert.equal(partsOf(g, f).filter(o => o.kind === 'scrap').length, 2); run(g, 14); assert.ok(f.hp > f.maxHp * .5); assert.ok(f.hp <= f.maxHp * .66); });
test('los eventos nuevos: el pozo arrastra, el rival deja un cofre y los suministros caducan', () => {
  const calm = () => { const g = newGame({ seed: 6 }); g.pending = []; g.foes = []; g.spawnWait = g.eventWait = g.crateWait = 1e9; g.weapons = {}; return g; };
  const g = calm(); startEvent(g, 'well'); const e = g.event, f = spawn(g, 'scout', e.x + 120, e.y, { plain: true }); f.hp = 1e9; const d = Math.hypot(f.x - e.x, f.y - e.y); run(g, 3); assert.ok(Math.hypot(f.x - e.x, f.y - e.y) < d); run(g, EVENTS.well.life); assert.equal(g.event, null);
  const h = calm(); startEvent(h, 'ace'); const ace = h.event.foe; run(h, 1); strike(h, ace, 1e9, 'cannon'); run(h, .1); assert.equal(h.items.filter(o => o.kind === 'chest' && !o.still).length, 1); assert.equal(h.event, null); const q = calm(); startEvent(q, 'ace'); run(q, EVENTS.ace.life + 6); assert.ok(!q.foes.some(o => o.kind === 'ace'), 'se marcha');
  const k = calm(); run(k, .3); startEvent(k, 'drop'); assert.equal(k.items.filter(o => o.pod).length, 3); run(k, EVENTS.drop.life + 1, () => { k.player.x = 200; k.player.y = 512; }); assert.equal(k.items.filter(o => o.pod).length, 0); assert.ok(stats(k).hull > 0);
});
test('la cúpula de un jefe mira a la nave, para los disparos en su borde y deja pasar los que van a lo que la sostiene', () => {
  assert.deepEqual(Object.keys(DOME.size).filter(k => !FOES[k].lane).sort(), [...ALL].sort());
  const fire = o => { const q = { id: 'cannon', vx: 600, vy: 0, r: 4, dmg: 50, life: 2, pierce: 9, set: true, ...o }; return q; }, [g, f] = meet('kryx'); f.enter = 0; f.act = null; run(g, 2); f.ward = 9; run(g, .1); const o = domeOf(f), q = fire({ x: o.x - o.r - 40, y: g.player.y }), was = f.hp; assert.ok(Math.abs(Math.cos(o.a - Math.atan2(g.player.y - f.y, g.player.x - f.x)) - 1) < .02);
  q.x = o.x + Math.cos(o.a) * (o.r + 30); q.y = o.y + Math.sin(o.a) * (o.r + 30); q.vx = -Math.cos(o.a) * 600; q.vy = -Math.sin(o.a) * 600; g.foes = [f]; g.shots.push(q); run(g, .12); assert.ok(q.gone); assert.equal(f.hp, was); assert.ok(Math.abs(Math.hypot(q.x - o.x, q.y - o.y) - o.r) < 25, 'se rompe en la cúpula');
  const [h, e] = meet('engine'); e.enter = 0; e.sleeps = false; run(h, .2); const part = partsOf(h, e)[0], d = domeOf(e), a = d.a, x = d.x + Math.cos(a) * (d.r - 2), y = d.y + Math.sin(a) * (d.r - 2); Object.assign(part, { x: d.x, y: d.y }); const to = { x, y, vx: -Math.cos(a) * 600, vy: -Math.sin(a) * 600, r: 4 }; assert.equal(breaks(h, e, to, 1 / 60), false, 'pasa hacia la esfera'); h.foes = [e]; assert.equal(breaks(h, e, to, 1 / 60), true);
});
