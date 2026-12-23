import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
// Whole games, in a file of their own so that they run beside the other tests.
test('eligiendo con cabeza se puede ganar', () => { assert.ok([8, 13, 14, 15, 16].some(seed => play({ seed }).state === 'win')); });
test('eligiendo al azar se pierde', () => { for (const seed of [1, 2, 3, 4, 5, 6]) assert.equal(play({ seed, wise: false }).state, 'over'); });
