import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
test('eligiendo al azar se pierde', () => { for (const seed of [1, 2, 3, 4, 5, 6]) assert.equal(play({ seed, wise: false }).state, 'over', String(seed)); });
