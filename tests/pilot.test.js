import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
import { PERKS } from '../src/data/index.js';
// Whole games, in files of their own so that they run beside the other tests.
const HALF = Object.fromEntries(Object.entries(PERKS).map(([k, p]) => [k, Math.round(p.max / 2)]));
test('con medio taller y eligiendo con cabeza se puede ganar', () => { assert.ok([2, 3, 4].some(seed => play({ seed, perks: HALF }).state === 'win')); });
