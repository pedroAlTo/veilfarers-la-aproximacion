// The arrows: the way only for whoever is lost, and the treasures that are near.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { LATE } from '../src/data/index.js';
import { GUIDE, lost, treasure } from '../src/rules/guide.js';
const quiet = () => { const g = newGame({ seed: 5 }); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; g.foes = []; return g; }, wait = (g, secs) => { g.time += secs; g.pending = []; g.state = 'play'; g.player.hull = 100; step(g, {}); };
test('la flecha del objetivo sale a los 5 minutos sin completar nada, y se va al avanzar', () => {
  assert.equal(GUIDE.lost, 300); assert.ok(LATE >= GUIDE.lost + 60, 'the arrow comes well before the Reaper'); const g = quiet(); step(g, {}); assert.ok(!lost(g)); wait(g, 299); assert.ok(!lost(g)); wait(g, 2); assert.ok(lost(g));
  g.beacons[0] = 1; wait(g, 0); assert.ok(!lost(g)); wait(g, 200); g.cargo = 1; wait(g, 0); wait(g, 200); assert.ok(!lost(g)); g.cargo = 0; wait(g, 101); assert.ok(lost(g), 'losing a pod is no progress'); g.bossOf[0] = 1; wait(g, 0); assert.ok(!lost(g));
});
test('la flecha del tesoro solo mira los que están cerca y son tesoro', () => {
  const g = quiet(), p = g.player, put = (kind, dx, dy = 0) => { const o = { kind, x: p.x + dx, y: p.y + dy, t: 0, region: 0 }; g.items.push(o); return o; }; g.items = []; put('credit', 50); put('chest', g.view.w + GUIDE.beyond[0] + 50); assert.equal(treasure(g), null); const far = put('relic', g.view.w + 200); assert.equal(treasure(g), far); const near = put('hulk', 90); assert.equal(treasure(g), near); near.shown = 1; assert.equal(treasure(g), far);
});
