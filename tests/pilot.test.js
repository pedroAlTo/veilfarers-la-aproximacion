import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
// Whole games, in files of their own so that they run beside the other tests.
test('eligiendo con cabeza se puede ganar', () => { assert.ok([33, 50, 52, 30].some(seed => play({ seed }).state === 'win')); });
