// The finger: how far it goes, how it starts and when it turns the ship round.
import test from 'node:test'; import assert from 'node:assert/strict';
import { FEELS, reachOf, steer, drag } from '../src/controls/touch.js';
const TURN = .35, phone = reachOf(844, 390), tablet = reachOf(1180, 820);
test('A tablet asks for more travel than a phone, and calm for more than quick', () => { assert.equal(phone, 56); assert.equal(tablet, 84); assert.equal(reachOf(390, 844), phone); const all = FEELS.map((_, i) => reachOf(1180, 820, i)); assert(all[0] > all[1] && all[1] > all[2] && all[2] > 40); });
test('A trembling finger does not move the ship, and it starts slowly', () => { for (const r of [phone, tablet]) { assert.deepEqual(steer(r * .1, 0, r), { x: 0, y: 0 }); assert.deepEqual(steer(0, 0, r), { x: 0, y: 0 }); const half = steer(0, r / 2, r).y; assert(half > .2 && half < .4); assert(Math.abs(steer(0, r, r).y - 1) < 1e-9); assert(Math.hypot(...Object.values(steer(r * 3, r * 2, r))) <= 1 + 1e-9); } });
test('Going almost straight is going straight', () => { assert(!steer(60, 6, 84).y); assert(!steer(-7, 60, 84).x); const q = steer(50, 50, 84); assert(Math.abs(q.x - q.y) < 1e-9 && q.x > .4); });
test('The ship only turns round with a clear pull', () => { assert(steer(-tablet * .4, 0, tablet).x > -TURN); assert(steer(-tablet * .7, 0, tablet).x < -TURN); assert(steer(-tablet * .3, tablet * .9, tablet).x > -TURN); });
test('Past the edge the stick follows the finger', () => { const t = drag({ x: 100, y: 100, reach: 84 }, 300, 100); assert(Math.abs(t.x - 216) < 1e-9 && Math.abs(t.dx - 84) < 1e-9); drag(t, 140, 100); assert(steer(t.dx, t.dy, t.reach).x < -TURN); const s = drag({ x: 5, y: 5, reach: 84 }, 5, 5); assert.equal(s.dx, 0); });
