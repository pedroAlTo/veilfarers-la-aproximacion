// The squares that find who is near without asking everyone: the same answer, in the same order.
import test from 'node:test'; import assert from 'node:assert/strict';
import { gatherCrowd, partCrowd, among } from '../src/rules/crowd.js'; import { near } from '../src/rules/game.js'; import { FOES } from '../src/data/index.js';
test('encuentra a los mismos que mirar a todos, y en el mismo orden', () => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, kinds = Object.keys(FOES), g = { foes: Array.from({ length: 400 }, (_, i) => ({ id: i, kind: kinds[i % kinds.length], x: r() * 3000, y: r() * 1500, dir: r() < .5 ? 1 : -1 })) }; gatherCrowd(g);
  for (let i = 0; i < 300; i++) { const x = r() * 3000, y = r() * 1500, R = r() * 160, got = []; among(g, x, y, R, f => { if (near(f, x, y, R)) got.push(f.id); }); assert.deepEqual(got, g.foes.filter(f => near(f, x, y, R)).map(f => f.id)); } partCrowd(); });
