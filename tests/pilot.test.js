import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
import { PERKS } from '../src/data/index.js';
// Whole games, in files of their own so that they run beside the other tests.
const FULL = Object.fromEntries(Object.entries(PERKS).map(([k, p]) => [k, p.max]));
test('con el taller completo y eligiendo con cabeza el piloto pasa la primera región, tres de cada cuatro veces por lo menos', () => { const far = [1, 2, 3, 4].map(seed => play({ seed, perks: FULL }).depth); assert.ok(far.filter(d => d >= 1).length >= 3, String(far)); });
