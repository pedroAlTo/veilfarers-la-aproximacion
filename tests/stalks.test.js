// The connector of the honeycomb stage: where it stands, how it looks for the ship, and what a blow does to it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, STALK, STALK_PIECES, LANE, SCRIPT, THEMES } from '../src/data/index.js';
import { add, wound, touches } from '../src/rules/lane.js';
import { limbs, joints, grazes, tipOf } from '../src/rules/lane-stalks.js';
import { surface } from '../src/rules/lane-map.js';
import { MID, TILE } from '../src/rules/world.js';
const enter = (seed = 5) => { const g = newGame({ seed, theme: '09', ship: 'racer', route: [0, STAGE.slipstream] }); g.pending = []; g.lane.next = SCRIPT.length; return g; };
// One alone, with the ship in front of it, away from the walls.
function alone(o = {}) { const g = enter(); Object.assign(g.world, { machines: [], growths: [], gates: [], cores: [], jaws: [] }); g.world.lane.isles.length = 0; step(g, {}); const x = g.lane.x + 160, f = add(g, 'stalk', x, 0, { x0: x, y0: MID * TILE + 110, side: 1, k: .25, most: 4, phase: 0, ...o }); return [g, f]; }
const run = (g, secs, each) => { for (let i = 0; i < secs * 60; i++) { g.player.inv = 9; g.lane.x -= g.lane.scroll / 60; g.state = 'play'; each?.(g); step(g, {}); } };
test('salen en el panal, la carne y la lava, en lugar de lo que subía del suelo, de varios tamaños y a los dos lados', () => {
  for (const t of THEMES) { const w = newGame({ seed: 5, theme: t.art, route: [0, STAGE.slipstream] }).world; assert.equal(!!t.has.stalks, ['03', '06', '09'].includes(t.art)); if (!t.has.stalks) { assert.equal(w.stalks.length, 0); continue; } assert.equal(w.jaws.length, 0); assert.ok(!w.machines.some(m => m.role === 'serpent')); }
  for (let seed = 1; seed < 9; seed++) { const all = enter(seed).world.stalks; assert.ok(all.length >= 8, `${seed} ${all.length}`); assert.ok(new Set(all.map(o => o.k)).size > 1); assert.ok(all.some(o => o.side > 0) && all.some(o => o.side < 0)); assert.ok(STALK.sizes.every(([k]) => k <= .42), 'nunca ampliado'); }
});
test('su base está en el borde de la pantalla, o en una ladera y girada como ella; no flota, y ni estirados del todo cierran el paso', () => {
  let slopes = 0, edges = 0; for (let seed = 1; seed < 9; seed++) { const w = enter(seed).world, H = LANE.half * TILE, B = STALK_PIECES.base; for (const o of w.stalks) {
    if (o.lean) { slopes++; assert.ok(Math.abs(o.tilt) <= STALK.steep); const h = (STALK.sole - B.at[1]) * o.k, x = o.x + h * Math.sin(o.tilt), y = o.y * o.side + h * Math.cos(o.tilt); for (let i = -10; i <= 10; i++) { const u = i * 35 * o.k; assert.ok(surface(w, x + u, o.side) * o.side <= y - Math.tan(o.tilt) * u + 1, 'no flota'); } }
    else { edges++; assert.equal(o.tilt, 0); assert.ok(Math.abs((o.y - MID * TILE) * o.side + (B.h - B.at[1]) * o.k - H) < .01); for (let i = -10; i <= 10; i++) assert.ok(surface(w, o.x + i * 20 * o.k, o.side) * o.side >= o.y * o.side - STALK.bury - .01); }
    let far = -1e9; for (let u = -190; u <= 60; u += 10) far = Math.max(far, surface(w, o.x + u, -o.side) * o.side); const f = { ...o, x0: o.x, y0: o.y, links: o.most, fresh: 1, bend: Array.from({ length: o.most + 1 }, (_, i) => i ? 0 : -o.tilt) }, top = Math.min(...limbs(f).map(([, y, r]) => y * o.side - r)); assert.ok(top - far > 45, `${seed} ${Math.round(top - far)}`); } }
  assert.ok(slopes > 16 && edges > 16, `${slopes} ${edges}`);
});
const as = (habit, o) => alone({ habit, ...o });
const watch = f => { let last = null; return () => { if (!f.limbs) return 0; const t = f.limbs.at(-1), v = last && last.n === f.links && f.fresh === 1 ? Math.hypot(t[0] - last.x, t[1] - last.y) * 60 : 0; last = { x: t[0], y: t[1], n: f.links }; return v; }; };
test('las articulaciones no pasan de su tope', () => { for (const habit of ['chase', 'sting', 'spit']) { const [g, f] = as(habit); run(g, 12, g => { g.player.x = f.x0 - 150; g.player.y = f.y0 - 60 - 90 * (Math.sin(g.lane.t * 2) + 1); f.bend?.forEach((a, i) => { const [lo, hi] = i === f.links ? STALK.bend.spike : i ? STALK.bend.link : STALK.bend.root; assert.ok(a >= lo - 1e-9 && a <= hi + 1e-9); }); }); } });
test('en la carne y la lava crecen al acercarse la nave y la persiguen; la que ya pasó no les interesa', () => {
  const [g, f] = as('chase'); run(g, 2, g => { g.player.x = f.x0 - 700; }); assert.equal(f.links, STALK.least); let hit = false, most = 0; const v = watch(f); run(g, 7, g => { g.player.x = f.x0 - 130; g.player.y = f.y0 - 110; most = Math.max(most, v()); hit ||= grazes(f, g.player.x, g.player.y, 13, 5); }); assert.equal(f.links, f.most); assert.ok(hit); assert.ok(most > 20 && most < LANE.speed * 1.35, String(most));
  const [, q] = as('chase'); const [h, r] = as('chase'); run(h, 6, g => { g.player.x = r.x0 + 150; g.player.y = r.y0 - 60; assert.ok(!r.hunt); }); assert.ok(q);
});
test('en la miel, unos se encogen hacia atrás, y luego atacan de golpe donde estaba la nave: quieta la alcanza, y moviéndose se libra', () => {
  const go = moves => { const [g, f] = as('sting'); let hit = false, back = 0, fast = 0, coil = 0; const v = watch(f), at = [f.x0 - 120, f.y0 - 90]; let x = 0; run(g, 2.6, g => { if (moves && (f.s === 'coil' && f.mark || f.s === 'dash' || f.s === 'stay')) x -= LANE.speed / 60; else if (f.s === 'rest') x = 0; g.player.x = at[0] + x; g.player.y = at[1]; const s = v(); if (f.s === 'coil') { coil += 1 / 60; back = Math.max(back, tipOf(f)[0] * -1); } if (f.s === 'dash') fast = Math.max(fast, s); if (f.s === 'dash' || f.s === 'stay') hit ||= grazes(f, g.player.x, g.player.y, 13, 5); }); return { hit, fast, coil }; };
  const still = go(false), quick = go(true); assert.ok(still.hit); assert.ok(still.fast > 300, String(still.fast)); assert.ok(still.coil > .7, 'avisa'); assert.equal(quick.hit, false); const [h, q] = as('sting'); run(h, 5, g => { g.player.x = q.x0 - 420; g.player.y = q.y0 - 100; assert.equal(q.s || 'rest', 'rest', 'fuera de su zona'); });
});
test('en la miel, otros persiguen más despacio y escupen gotas que frenan sin herir', () => {
  assert.ok(STALK.v.spit < STALK.v.chase); const [g, f] = as('spit'); let drops = 0, slow = 0; const hull = g.player.hull; run(g, 7, g => { g.player.x = f.x0 - 300; g.player.y = f.y0 - 150; drops += g.events.filter(e => e.type === 'spit').length; if (g.player.mire > 0) slow++; }); assert.ok(drops >= 2, String(drops)); assert.ok(slow > 40); assert.equal(g.player.hull, hull);
});
test('cada golpe quita un eslabón, da igual su fuerza; vuelven de uno en uno, cada segundo y medio, hasta su máximo', () => {
  const [g, f] = as('sting'); run(g, .2, g => { g.player.x = f.x0 - 330; }); const hit = dmg => { const [x, y] = limbs(f).at(-3); return wound(g, f, dmg, { x, y, r: 4 }); }; assert.equal(f.links, 4); assert.ok(hit(1)); assert.equal(f.links, 3); hit(9e9); assert.equal(f.links, 3, 'una misma ráfaga cuenta una vez');
  for (const n of [2, 1, 0]) { run(g, STALK.wait + .05); assert.ok(hit(9e9)); assert.equal(f.links, n); assert.equal(f.bend.length, n + 1); } run(g, STALK.wait + .05); assert.equal(hit(9e9), false, 'la punta queda'); assert.ok(!f.gone);
  const at = []; let was = 0, t = 0; run(g, 9, g => { g.player.x = f.x0 - 330; t += 1 / 60; if (f.links !== was) { at.push(t); was = f.links; } }); assert.equal(f.links, 4); assert.equal(at.length, 4); for (let i = 1; i < 4; i++) assert.ok(Math.abs(at[i] - at[i - 1] - STALK.grow) < .1, at.join()); assert.equal(joints(f).length, 5);
});
test('un disparo de la nave lo corta de verdad, y su raíz para los tiros sin perder nada', () => {
  const shoot = (g, f, i) => { const [x, y] = limbs(f).at(i); g.shots.push({ id: 'lane', kind: 'pulse', x: x - 60, y, vx: 600, vy: 0, r: 4, dmg: 5, pierce: 0 }); let snapped = 0; run(g, .3, g => { g.player.x = f.x0 - 330; snapped += g.events.filter(e => e.type === 'severed').length; }); return snapped; };
  const [g, f] = as('sting'); run(g, .2, g => { g.player.x = f.x0 - 330; }); shoot(g, f, -4); assert.equal(f.links, 3); assert.equal(g.shots.filter(q => q.kind === 'pulse').length, 0); const [x, y] = limbs(f)[1]; assert.ok(touches(g, f, { x, y, r: 4 })); run(g, .3); const n = f.links; assert.equal(wound(g, f, 50, { x: f.x0, y: f.y0 + 40, r: 4 }), false); assert.equal(f.links, n);
});
test('en la miel se turnan los dos: el que pica y el que escupe; en la carne y la lava, solo los que persiguen', () => {
  const sides = new Set();
  for (const [theme, kinds] of [['03', ['chase']], ['06', ['chase']], ['09', ['sting', 'spit']]]) for (let seed = 1; seed < 6; seed++) { const all = newGame({ seed, theme, route: [0, STAGE.slipstream] }).world.machines.filter(m => m.role === 'stalk'); for (const m of all) sides.add(m.habit + m.side); assert.deepEqual([...new Set(all.map(m => m.habit))].sort(), [...kinds].sort()); } for (const h of ['sting', 'spit', 'chase']) for (const side of [1, -1]) assert.ok(sides.has(h + side), h + side);
});
