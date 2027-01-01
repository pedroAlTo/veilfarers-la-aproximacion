// What the glass says: the shield in short bars and the lives in ships.
import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
import { newGame, stats } from '../src/rules/game.js';
import { SHIPS } from '../src/data/index.js';
import { barsOf } from '../src/screens/bars.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} y no ${b}`);
test('hay una barra por cada escudo y se llenan una detrás de otra', () => {
  for (let all = 1; all < 13; all++) assert.equal(barsOf(all, 0).length, all); assert.deepEqual(barsOf(3, 3).map(q => q.full), [1, 1, 1]); assert.deepEqual(barsOf(3, 1.5).map(q => q.full), [1, .5, 0]); assert.deepEqual(barsOf(1, 0), [{ size: 1, full: 0 }]);
});
test('un escudo y medio es una barra entera y otra más corta, y llenas están las dos', () => {
  const [a, b] = barsOf(1.4, 1.4); near(a.size, 1); near(b.size, .4); near(a.full, 1); near(b.full, 1); near(barsOf(1.4, 1.2)[1].full, .5); assert.equal(barsOf(2.0000001, 2).length, 2, 'los decimales perdidos no abren otra');
});
test('con lo que lleva cada nave, las barras suman justo su escudo', () => {
  for (const ship of Object.keys(SHIPS)) for (const level of [0, 4, 10]) { const g = newGame({ seed: 1, ship }); g.modules.shield = level; const all = stats(g).charges, bars = barsOf(all, all); assert.ok(Math.abs(bars.reduce((n, q) => n + q.size, 0) - all) <= .0501, `${ship} ${level}`); for (const q of bars) assert.ok(q.full > .995); }
});
test('cada nave tiene el dibujo pequeño que cuenta las vidas', () => {
  const art = readFileSync(new URL('../src/draw/art.js', import.meta.url), 'utf8'); for (const ship of Object.keys(SHIPS)) { const file = new URL(`../src/art/interface/small-${ship}.webp`, import.meta.url); assert.ok(existsSync(file) || art.includes(`S.poster.${ship} =`), ship); }
});
