// The connector of the honeycomb stage: where it stands, how it looks for the ship, and what a blow does to it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, STALK, STALK_PIECES, LANE, SCRIPT, THEMES } from '../src/data/index.js';
import { add, wound, touches } from '../src/rules/lane.js';
import { limbs, joints, grazes } from '../src/rules/lane-stalks.js';
import { surface } from '../src/rules/lane-map.js';
import { MID, TILE } from '../src/rules/world.js';
const enter = (seed = 5) => { const g = newGame({ seed, theme: '09', route: [0, STAGE.slipstream] }); g.pending = []; g.lane.next = SCRIPT.length; return g; };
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
test('la punta persigue de verdad, pero la nave se le escapa si no se queda quieta, y las articulaciones no pasan de su tope', () => {
  const [g, f] = alone(); let last = null, most = 0, hunted = 0; run(g, 14, g => { g.player.x = f.x0 - 150; g.player.y = f.y0 - 60 - 90 * (Math.sin(g.lane.t * 2) + 1); if (f.limbs) { const t = f.limbs.at(-1); if (last) most = Math.max(most, Math.hypot(t[0] - last[0], t[1] - last[1]) * 60); last = t; } if (f.hunt) hunted++; if (f.bend) f.bend.forEach((a, i) => { const [lo, hi] = i === f.links ? STALK.bend.spike : i ? STALK.bend.link : STALK.bend.root; assert.ok(a >= lo - 1e-9 && a <= hi + 1e-9); }); });
  assert.ok(most > 20 && most < LANE.speed * 1.35, String(most)); assert.ok(hunted > 200);
});
test('llega a una nave quieta y la hiere; la que ya pasó no le interesa', () => {
  const [g, f] = alone(); let hit = false; run(g, 9, g => { g.player.x = f.x0 - 130; g.player.y = f.y0 - 110; hit ||= f.bend && grazes(f, g.player.x, g.player.y, 13, 5); }); assert.ok(hit);
  const [h, q] = alone(); run(h, 9, g => { g.player.x = q.x0 + 150; g.player.y = q.y0 - 60; assert.ok(!q.hunt); });
});
test('cada golpe quita un eslabón, da igual su fuerza; vuelven de uno en uno, cada segundo y medio, hasta su máximo', () => {
  const [g, f] = alone(); run(g, .2, g => { g.player.x = f.x0 - 330; }); const hit = dmg => { const [x, y] = limbs(f).at(-3); return wound(g, f, dmg, { x, y, r: 4 }); }; assert.equal(f.links, 4); assert.ok(hit(1)); assert.equal(f.links, 3); hit(9e9); assert.equal(f.links, 3, 'una misma ráfaga cuenta una vez');
  for (const n of [2, 1, 0]) { run(g, STALK.wait + .05); assert.ok(hit(9e9)); assert.equal(f.links, n); assert.equal(f.bend.length, n + 1); } run(g, STALK.wait + .05); assert.equal(hit(9e9), false, 'la punta queda'); assert.ok(!f.gone);
  const at = []; let was = 0, t = 0; run(g, 9, () => { t += 1 / 60; if (f.links !== was) { at.push(t); was = f.links; } }); assert.equal(f.links, 4); assert.equal(at.length, 4); for (let i = 1; i < 4; i++) assert.ok(Math.abs(at[i] - at[i - 1] - STALK.grow) < .1, at.join()); assert.equal(joints(f).length, 5);
});
test('un disparo de la nave lo corta de verdad, y su raíz para los tiros sin perder nada', () => {
  const shoot = (g, f, i) => { const [x, y] = limbs(f).at(i); g.shots.push({ id: 'lane', kind: 'pulse', x: x - 60, y, vx: 600, vy: 0, r: 4, dmg: 5, pierce: 0 }); let snapped = 0; run(g, .3, g => { g.player.x = f.x0 - 330; snapped += g.events.filter(e => e.type === 'severed').length; }); return snapped; };
  const [g, f] = alone(); run(g, .2, g => { g.player.x = f.x0 - 330; }); shoot(g, f, -4); assert.equal(f.links, 3); assert.equal(g.shots.filter(q => q.kind === 'pulse').length, 0); const [x, y] = limbs(f)[1]; assert.ok(touches(g, f, { x, y, r: 4 })); run(g, .3); const n = f.links; assert.equal(wound(g, f, 50, { x: f.x0, y: f.y0 + 40, r: 4 }), false); assert.equal(f.links, n);
});
