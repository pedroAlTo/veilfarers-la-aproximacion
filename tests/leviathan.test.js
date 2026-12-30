// Hydros Prime: its currents, the bubble of time and the three phases of the Leviathan, as their author asked.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { TILE, LANE_X } from '../src/rules/world.js';
import { wound, touches, CY } from '../src/rules/lane.js';
import { LANE_BOSS } from '../src/rules/lane-bosses.js';
import { flows, depthOf, bubble, drag, rubble } from '../src/rules/lane-sea.js';
import { poseOf, trunk, links, rounds, within, FACE, CREST } from '../src/rules/leviathan-pose.js';
import { createLog } from '../src/rules/hangar.js';
import { RIVALS, PLAN, trial } from '../src/rules/trial.js';
import { LANE, SCRIPT, STAGE, CURRENT, LEVIATHAN as V, FOES, THEMES, CLASSIC } from '../src/data/index.js';
const stage = (seed = 5) => { const g = newGame({ seed, theme: '11', route: [0, STAGE.slipstream] }); g.pending = []; g.world.machines.length = 0; return g; };
const run = (g, secs, each, input = {}) => { const seen = []; for (let i = 0; i < secs * 60; i++) { g.pending = []; step(g, typeof input === 'function' ? input(g) : input); seen.push(...g.events); if (each?.(g, i) === false) break; } return seen; };
// In its hall, with the Leviathan already in its place.
function hall(phase = 1, seed = 5) { const g = stage(seed), L = g.lane, p = g.player; L.x = (LANE_X + LANE.stop) * TILE; L.next = SCRIPT.length; p.x = L.x - 260; run(g, 6, g => { p.inv = 9; return g.lane.boss?.s !== 'rest'; }); const f = L.boss; assert.equal(f.kind, 'hydros'); assert.equal(f.s, 'rest'); if (phase > 1) { f.phase = phase; f.hp = f.maxHp * (phase === 2 ? .57 : .35); if (phase === 3) f.was = 3; } return { g, L, p, f }; }
const until = (g, s, secs = 30, each) => { const seen = run(g, secs, g => { each?.(g); return g.lane.boss.s !== s; }); assert.equal(g.lane.boss.s, s); return seen; };

test('the currents of the way change the speed of the ship a lot, at random and never the same twice', () => {
  const wants = new Set(); for (let seed = 1; seed < 9; seed++) { const g = stage(seed), L = g.lane, p = g.player, all = flows(g); assert.equal(all.length, 9); let was = null, crossed = 0;
    for (const o of all) { L.x = o.x; L.next = SCRIPT.length; p.x = o.x; p.y = depthOf(o, p.x, L.t); p.inv = 9; g.foes.length = 0; const seen = run(g, .6, () => { p.inv = 9; p.y = depthOf(o, p.x, L.t) ?? p.y; g.foes.length = 0; }); assert.ok(seen.some(e => e.type === 'current')); assert.notEqual(L.want, was); was = L.want; wants.add(was); crossed++; assert.ok(Math.abs(L.rush - 1) > .5, `${L.rush}`); }
    assert.equal(crossed, 9); p.y += 0; run(g, 1.2, () => { p.inv = 9; p.y = 40; L.flow = null; }); }
  assert.deepEqual([...wants].sort((a, b) => a - b), CURRENT.rush); assert.ok(Math.max(...wants) / Math.min(...wants) > 15);
});

test('whoever crosses one really goes that much faster or slower', () => {
  const go = want => { const g = stage(), L = g.lane, p = g.player; L.next = SCRIPT.length; L.x = flows(g)[0].x - 900; run(g, .2, () => { p.inv = 9; }); const x = p.x - L.x, y0 = p.y; for (let i = 0; i < 20; i++) { L.rush = want; p.inv = 9; step(g, { x: 1 }); } return p.x - L.x - x; };
  const [slow, , , fast] = CURRENT.rush.map(go), plain = go(1); assert.ok(slow < plain * .4, `${slow} ${plain}`); assert.ok(fast > plain * 2, `${fast} ${plain}`);
});

test('its bite leaves the ship slow for two seconds', () => {
  const { g, L, p, f } = hall(); until(g, 'bite', 6, () => { p.inv = 9; }); p.inv = 0; p.shield = 0; L.lives = 9; let bitten = null, slow = 0; const seen = run(g, 6, g => { if (bitten == null) p.inv = 0; if (g.events.some(e => e.type === 'bitten')) bitten = g.time; if (L.numb > 0) { slow += 1 / 60; } return !(bitten && L.numb <= 0); });
  assert.ok(bitten); assert.ok(seen.some(e => e.type === 'jaws')); if (!(L.down > 0)) { assert.ok(slow > 1 && slow <= V.bite.secs + .2, `${slow}`); } L.numb = 1; L.stasis = null; L.rush = 1; assert.equal(drag(L), V.bite.slow); L.numb = 0; assert.equal(drag(L), 1); assert.equal(f.phase, 1);
});

test('whoever leaves its row is not bitten', () => {
  const { g, L, p, f } = hall(); until(g, 'bite', 6, () => { p.inv = 9; }); const seen = run(g, 4, g => { p.inv = 0; return f.s === 'bite'; }, () => ({ y: f.t0 > .7 ? (f.row > p.y ? -1 : 1) : 0 })); assert.ok(!seen.some(e => e.type === 'bitten')); assert.ok(!(L.numb > 0));
});

test('the bubble of time goes after the ship very slowly, and breaks after several blows', () => {
  const { g, p, f } = hall(); f.s = 'far'; const o = bubble(g, p.x + 300, p.y + 60, V.bubble.v[0]); f.s = 'rest'; f.wait = 99; const d = () => Math.hypot(o.x - p.x, o.y - p.y), was = d(); run(g, 3, () => { p.inv = 9; f.wait = 99; }); assert.ok(d() < was - 60 && d() > was - 260, `${was} ${d()}`); assert.ok(V.bubble.v[1] < 60);
  let n = 0; while (!o.gone && n < 50) { wound(g, o, 1, { x: o.x - 30, y: o.y, r: 3 }); n++; } assert.equal(n, V.bubble.hits); assert.ok(n >= 5);
});

test('whoever it catches stays four seconds in it, with a hundredth of its speed and of its fire', () => {
  const { g, L, p, f } = hall(); const quiet = () => { p.inv = 9; f.s = 'rest'; f.wait = 99; }; quiet(); run(g, .1, quiet); const o = bubble(g, p.x + 10, p.y, V.bubble.v[0]); run(g, .1, quiet); assert.ok(o.gone && L.stasis); const x = p.x - L.x, y = p.y; let secs = 0, fired = 0;
  run(g, 9, g => { quiet(); if (!L.stasis) return false; secs += 1 / 60; fired += g.events.filter(e => e.type === 'shot').length; }, { x: 1, y: 1, fire: true }); assert.ok(Math.abs(p.x - L.x - x) < 12 && Math.abs(p.y - y) < 12); assert.ok(fired <= 1, `${fired}`); assert.ok(secs >= V.bubble.secs * .9 && secs < V.bubble.secs * 1.8, `${secs}`); assert.equal(V.bubble.secs, 4); assert.equal(V.bubble.crawl, .01);
});

test('in its second phase it flees, crosses to the left as long as a snake, and its shadow goes back far behind', () => {
  const { g, L, p, f } = hall(2), order = ['rest']; let quake = 0, rocks = 0, sea = 0, long = 0; run(g, 24, g => { p.inv = 9; L.lives = 9; if (order.at(-1) !== f.s) order.push(f.s); if (f.s === 'cross') { const P = poseOf(f), xs = P.body.map(q => q.x), ys = P.body.map(q => q.y); if (f.t0 > .8) { long = Math.max(long, Math.max(...xs) - f.x); assert.ok(Math.max(...ys) - Math.min(...ys) < 330); assert.equal(links(P).length, 9); assert.ok(xs.every((x, i) => !i || x > xs[i - 1])); } quake = Math.max(quake, L.quake); } rocks = Math.max(rocks, L.fall.length); sea = Math.max(sea, L.sea.length); return order.length < 6; }); if (order[1] !== 'leave') order.splice(1, 1);
  assert.deepEqual(order.slice(0, 6), ['rest', 'leave', 'warn', 'cross', 'far', 'warn']); assert.ok(long > 1100, `${long}`); assert.ok(quake > 3); assert.ok(rocks > 1 && sea > 1);
});

test('it crosses along the floor or along the ceiling, on the side of the ship, and always leaves room on the other one', () => {
  for (const [side, seed] of [[-1, 5], [1, 5], [-1, 9], [1, 12]]) { const { g, L, p, f } = hall(2, seed); until(g, 'leave', 9, () => { p.inv = 9; }); until(g, 'warn', 9, () => { p.inv = 9; p.y = CY + side * 120; }); assert.equal(Math.sign(f.row - CY), side); const y = CY - side * 125; let near = 1e9; run(g, 9, g => { p.inv = 9; p.y = y; p.x = L.x - 260; if (f.s === 'cross') { const P = poseOf(f); for (const q of [...trunk(P), ...rounds(P, [...FACE, ...CREST])]) near = Math.min(near, Math.abs(q.y - y) - q.r); assert.ok(!LANE_BOSS.hydros.bumps(f, p)); } return f.s !== 'far'; }); assert.ok(near > 45, `${side}: ${near}`); }
});

test('while it goes forward its arms are pressed against its body', () => {
  const { g, p, f } = hall(2); until(g, 'cross', 20, () => { p.inv = 9; }); run(g, 1.2, () => { p.inv = 9; }); const P = poseOf(f), all = trunk(P); for (const q of [...P.near, ...P.far]) assert.ok(within(all, q.x, q.y, 45), q.id);
});

test('while it crosses its whole body can be hurt, and in the background nothing', () => {
  const { g, p, f } = hall(2); until(g, 'cross', 20, () => { p.inv = 9; }); run(g, 1.6, () => { p.inv = 9; }); const q = trunk(poseOf(f))[6], hp = f.hp; assert.ok(touches(g, f, { ...q, r: 3 })); wound(g, f, 20, { ...q, r: 3 }); assert.ok(f.hp < hp); until(g, 'far', 20, () => { p.inv = 9; }); const was = f.hp; assert.ok(!touches(g, f, { x: f.x, y: f.y, r: 5 })); wound(g, f, 20, { x: f.x, y: f.y, r: 3 }); assert.equal(f.hp, was);
});

test('it goes from one phase to the next by what is left of it, and never skips one', () => {
  const { g, p, f } = hall(); const eye = () => { const e = poseOf(f).eye; return { x: e.x, y: e.y, r: 6 }; }; wound(g, f, 1e9, eye()); assert.equal(f.phase, 2); assert.ok(f.hp > 0); until(g, 'cross', 20, () => { p.inv = 9; }); run(g, 1.6, () => { p.inv = 9; }); wound(g, f, 1e9, { ...trunk(poseOf(f))[4], r: 3 }); assert.equal(f.phase, 3); assert.ok(f.hp > 0); until(g, 'come', 20, () => { p.inv = 9; }); until(g, 'rest', 20, () => { p.inv = 9; }); wound(g, f, 1e9, eye()); assert.ok(f.gone);
});

test('its breath takes the ship wherever it is, unless it is inside a bubble', () => {
  for (const [x, y] of [[-420, -200], [-260, 0], [-420, 210], [-120, 190]]) { const { g, L, p, f } = hall(3); f.s = 'breath'; f.t0 = 0; f.did = 0; L.lives = 9; let lost = 0; run(g, 12, g => { L.fall.length = L.sea.length = 0; for (const o of g.foes) if (o.role === 'bubble') o.gone = true; p.x = L.x + x; p.y = f.y + y; if (f.t0 < V.breath.fire + .05) { p.inv = 9; p.shield = 0; } else p.inv = 0; if (L.down > 0) lost++; return f.s === 'breath' && !lost; }); assert.ok(lost, `${x} ${y}`); }
  // The bubble comes out in time to be reached, and whoever goes in when the light starts is still inside at the end.
  for (const tempo of [.6, .8, 1]) { const { g, L, p, f } = hall(3); f.s = 'breath'; f.t0 = 0; f.did = 0; L.lives = 9; let saved = false, blown = false; run(g, 20, g => { g.tempo = tempo; L.fall.length = L.sea.length = 0; const o = g.foes.find(o => o.role === 'bubble'); if (f.t0 < V.breath.load) p.inv = 9; else { p.inv = 0; if (o && !L.stasis) { p.x = o.x; p.y = o.y; saved = true; } } if (f.m.wave > .5) { blown = true; assert.ok(L.stasis, 'it burst too early'); } assert.ok(!(L.down > 0)); return f.s === 'breath'; }); assert.ok(saved && blown); }
});

test('its breath goes out of its open mouth, the way its mouth looks', () => {
  const { g, p, f } = hall(3); f.s = 'breath'; f.t0 = 0; f.did = 0; const seen = []; run(g, 12, () => { p.inv = 9; if (f.m.wave > .9) { const P = poseOf(f), J = P.jet; seen.push(Math.atan2(-J.dy, -J.dx)); assert.ok(P.skull - P.jaw > .85, `${P.skull - P.jaw}`); const a = Math.atan2(J.dy, J.dx), up = P.at(-255, 48, P.skull), low = P.at(-228, 104, P.jaw), to = q => Math.atan2(Math.sin(Math.atan2(q.y - J.y, q.x - J.x) - a), Math.cos(Math.atan2(q.y - J.y, q.x - J.x) - a)); assert.ok(to(up) > .15 && to(low) < -.15, `${to(up)} ${to(low)}`); } return f.s === 'breath'; }); assert.ok(seen.length > 20); assert.ok(seen.every(a => Math.abs(a) < .5), `${seen[0]}`);
});

test('what falls from the ceiling warns first with its dust, hurts and breaks on the floor', () => {
  const { g, L, p, f } = hall(); f.wait = 99; L.fall = []; rubble(g, p.x); const o = L.fall[0], y = o.y; run(g, V.rubble.wait * .5, () => { p.inv = 9; f.wait = 99; }); assert.equal(o.y, y); p.inv = 0; p.shield = 0; L.lives = 9; const seen = run(g, 3, () => { f.s = 'rest'; f.wait = 99; }); assert.ok(o.gone); assert.ok(seen.some(e => e.type === 'blockfall')); assert.ok(L.down > 0 || seen.some(e => ['hull', 'shield', 'lost', 'fallen'].includes(e.type)));
});

test('the Leviathan and the Lurker are two bosses, each with its stage', () => {
  const of = boss => THEMES.filter(t => t.boss === boss); assert.deepEqual([of('hydros').map(t => t.id), of('shellback').map(t => t.id)], [['11'], ['trench']]); assert.ok(of('hydros')[0].sea && !of('shellback')[0].sea); assert.ok(!FOES.shellback.idle);
  for (const kind of ['hydros', 'shellback']) { const r = RIVALS.find(r => r.kind === kind), g = trial({ ...PLAN(), boss: kind, safe: 1 }); assert.ok(r.side && r.place !== 'Slipstream', kind); for (let i = 0; i < 90; i++) { g.pending = []; step(g, {}); } assert.equal(g.foes.find(f => f.boss)?.kind || g.lane.boss.kind, kind); assert.ok(CLASSIC.order.includes(r.theme)); }
});
test('each of the two gives its ship, and whoever won the one of the Lurker from the Leviathan keeps it', () => {
  let kept = JSON.stringify({ beat_hydros: 2 }); const log = createLog(() => kept, v => { kept = v; }); assert.ok(log.open('angler')); assert.ok(log.open('umbra'), 'and it did beat the Leviathan');
  let now = '{}'; const fresh = createLog(() => now, v => { now = v; }); assert.ok(!fresh.open('angler') && !fresh.open('umbra')); assert.deepEqual(fresh.add('beat_hydros'), ['umbra']); const later = createLog(() => now, () => {}); assert.ok(later.open('umbra') && !later.open('angler'), 'the Lurker still has to be beaten'); assert.ok(later.add('beat_shellback').includes('angler'));
});
