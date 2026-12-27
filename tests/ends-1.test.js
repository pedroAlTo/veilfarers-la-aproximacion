// Whole games in the later regions, in files of their own so that they run beside each other.
// The Devourer is kept away: here it is the bosses that are tried.
import test from 'node:test';
import assert from 'node:assert/strict';
import { play } from './bot.js';
import { STAGE } from '../src/data/index.js';
test('las regiones y los jefes nuevos se pueden terminar', () => { for (const s of ['graveyard', 'hollow']) { const o = play({ seed: 3, bold: true, route: [0, STAGE[s]], limit: 1400, known: { devourer: 1 }, setup: g => { g.doom = 1e9; g.weapons = { cannon: 10, missile: 10, arc: 10 }; }, until: g => { g.player.inv = 9; g.player.hull = 90; return g.bossOf[1] === 2; } }); assert.equal(o.game.bossOf[1], 2, s); } });
