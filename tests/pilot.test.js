import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
import { PERKS } from '../src/data/index.js';
// Whole games, in files of their own so that they run beside the other tests.
const FULL = Object.fromEntries(Object.entries(PERKS).map(([k, p]) => [k, p.max]));
test('con el taller completo y eligiendo con cabeza el piloto pasa la primera región', () => { for (const seed of [1, 2, 3]) assert.ok(play({ seed, perks: FULL }).depth >= 1, String(seed)); });
