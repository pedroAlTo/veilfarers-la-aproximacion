// The nozzles of the forge and the saws of the ice (rules/lane-jets.js), and that nothing hangs from what is hollow.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats } from '../src/rules/game.js';
import { STAGE, SCRIPT, LANE, STRIP, JET, SAW } from '../src/data/index.js';
import { TILE, LANE_X, solidAt, boxHits } from '../src/rules/world.js';
import { surface } from '../src/rules/lane-map.js';
import { jetAt, burns, sawn } from '../src/rules/lane-jets.js';
import { CY, HALF } from '../src/rules/lane.js';
const X0 = LANE_X * TILE, SEEDS = [1, 2, 3, 4, 5, 6], enter = (theme, seed = 5) => { const g = newGame({ seed, route: [0, STAGE.slipstream], theme }); g.pending = []; return g; };
// The ship before a trap, alone with it, without its shield.
const alone = (theme, list, seed) => { const g = enter(theme, seed), w = g.world, o = w[list].find(q => q.x > X0 + 1000); for (const k of ['machines', 'jets', 'wheels', 'cores', 'gates', 'tongues', 'columns']) w[k].length = 0; w.traps.length = 0; w[list].push(o); g.lane.next = SCRIPT.length; g.lane.guard = 0; g.lane.back = 99; g.lane.x = o.x + 60; g.player.x = o.x; g.player.inv = 0; return { g, o, p: g.player }; };
const at = (g, o, t) => { g.lane.t = JET.period * 9 - o.phase % JET.period + t; }, C = JET.cycle, BURN = C.wait + C.warn + C.light;

test('la forja tiene boquillas en el suelo y en el techo, bien asentadas, y su llama siempre deja paso', () => {
  for (const seed of SEEDS) { const w = enter('06', seed).world; assert.ok(w.jets.length >= 10, `${seed}: ${w.jets.length}`); assert.ok(w.jets.some(o => o.side > 0) && w.jets.some(o => o.side < 0)); assert.equal(w.wheels.length, 0); for (const o of w.jets) { assert.ok(solidAt(w, o.x, o.y + o.side * 9), 'pegada a la pared'); const free = Math.abs(surface(w, o.x, -o.side) - o.y) - o.long; assert.ok(free >= JET.free * STRIP.k - 6, `${seed} ${free}`); assert.ok(o.long > 60); } }
});
test('la llama avisa antes, dura lo que dura y vuelve; quien está dentro recibe un golpe normal', () => {
  const { g, o, p } = alone('06', 'jets'); at(g, o, .5); assert.equal(jetAt(g, o).out, 0); let warned = 0, burnt = 0; for (let t = 0; t < JET.period; t += .02) { at(g, o, t); const s = jetAt(g, o); if (s.warn) { warned += .02; assert.equal(s.out, 0, 'mientras avisa no quema'); } if (s.out > .12) burnt += .02; } assert.ok(warned > 1 && burnt > 1.5 && burnt < JET.period / 2, `${warned} ${burnt}`);
  const mid = o.y - o.side * o.long * .5; at(g, o, C.wait + .3); assert.equal(burns(g, o, o.x, mid), false); at(g, o, BURN + .5); assert.ok(burns(g, o, o.x, mid)); assert.equal(burns(g, o, o.x, o.y - o.side * (o.long + 30)), false, 'pasada la punta no quema'); assert.equal(burns(g, o, o.x + 60, mid), false, 'al lado tampoco');
  p.y = mid; at(g, o, BURN + .3); step(g, {}); const share = 1 - p.hull / stats(g).hull; assert.ok(share > 0 && share < .9, `un golpe normal ${share}`);
  const { g: h, o: q, p: r } = alone('06', 'jets'), seen = []; r.y = q.y - q.side * (q.long + 40); at(h, q, C.wait - .05); for (let i = 0; i < 60 * (C.warn + C.light + .2); i++) { r.x = q.x; h.lane.x = q.x + 60; step(h, {}); seen.push(...h.events.filter(e => e.type.startsWith('jet')).map(e => e.type)); } assert.deepEqual(seen, ['jetwarn', 'jet']); assert.equal(r.hull, stats(h).hull);
});
test('las sierras del hielo salen del suelo, dejan sitio por encima, cortan a quien las toca y paran los disparos', () => {
  for (const seed of SEEDS) { const w = enter('05', seed).world; assert.ok(w.wheels.length >= 7, `${seed}: ${w.wheels.length}`); assert.equal(w.jets.length, 0); for (const o of w.wheels) { assert.ok(solidAt(w, o.x, o.y + o.r * .8), 'media sierra está dentro'); assert.ok(!boxHits(w, o.x, o.y - o.r - 40, 17, 6) && o.y - o.r - surface(w, o.x, -1) >= SAW.least - 1, 'encima se pasa'); } }
  const { g, o, p } = alone('05', 'wheels'); p.y = o.y - o.r + 2; assert.ok(sawn(g, p.x, p.y, 13, 5)); step(g, {}); const share = 1 - p.hull / stats(g).hull; assert.ok(share > 0 && share < .9, `un golpe normal ${share}`); assert.equal(sawn(g, o.x, o.y - o.r - 30, 13, 5), false);
  const s = { id: 'lane', kind: 'pulse', x: o.x, y: o.y - o.r * .5, vx: 1, vy: 0, r: 4, dmg: 9, pierce: 0 }; g.shots.push(s); step(g, {}); assert.ok(s.gone);
});
test('lo que va en el terreno guarda las distancias: ni sierras, ni boquillas, ni ganchos se montan unos en otros', () => {
  for (const [art, list, least] of [['05', 'wheels', 130], ['06', 'jets', 110], ['12', 'claws', 250]]) for (const seed of SEEDS) { const xs = enter(art, seed).world[list].map(o => o.x).sort((a, b) => a - b); for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= least, `${art} ${seed} ${Math.round(xs[i] - xs[i - 1])}`); }
});
test('nada cuelga de lo que se ve hueco ni se posa en ello', () => {
  for (const [art, seeds] of [['05', SEEDS], ['06', SEEDS], ['09', SEEDS], ['12', SEEDS]]) for (const seed of seeds) { const w = enter(art, seed).world, bare = (o, side) => { const l = w.lane.thin[side > 0 ? 1 : 0], c = Math.floor((o.x - X0) / 5); return l[c] === 1; }; for (const o of w.icicles) assert.ok(!bare(o, -1), `carámbano ${art} ${seed} ${Math.round(o.x - X0)}`); }
});
