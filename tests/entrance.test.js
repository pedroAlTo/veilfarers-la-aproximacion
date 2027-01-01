// How a boss arrives: from the right, never on the ship, and it only wakes up when it reaches its place. And the veil of the pink shield, which weakens the shots first and puts them out later.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, boss, hurt } from '../src/rules/game.js';
import { trial, RIVALS, PLAN } from '../src/rules/trial.js';
import { arena } from '../src/rules/world.js';
import { veil } from '../src/rules/shots.js';
import { ARRIVE, FUSIONS, WEAPONS, MAX_LEVEL } from '../src/data/index.js';
const all = RIVALS.filter(r => r.kind && r.kind !== 'devourer' && !r.holds), inside = all.filter(r => !r.side), lanes = all.filter(r => r.side);

test('en las regiones todos los jefes entran por la derecha, esté donde esté la nave, y solo al llegar a su sitio se activan', () => {
  assert.ok(inside.length > 15); for (const r of inside) for (const at of [0, .5, .95]) {
    const g = trial({ ...PLAN(), boss: r.kind, minute: 5 }, { seed: 11 }), a = arena(g.here), p = g.player, name = `${r.kind} ${at}`; if (at) { p.x = a.x0 + (a.x1 - a.x0) * at; p.dir = -1; }  for (let i = 0; i < 9 && !boss(g); i++) step(g, {});
    const f = boss(g); assert.ok(f, name); assert.ok(f.x > p.x + g.view.w || f.x > a.x1, `${name}: empieza fuera de la vista`); g.bullets.length = 0; let was = f.x, n = 0;
    while (f.enter > 0 && n++ < 400) { step(g, {}); if (!(f.enter > 0)) break; assert.ok(f.x <= was + .01, `${name}: siempre hacia la izquierda`); was = f.x; assert.ok(Math.abs(f.x - p.x) > 150, `${name}: no se pone encima`); assert.ok(!g.lashes.length && !g.bullets.some(b => b.from === f.kind), `${name}: no dispara`); assert.equal(f.hp, f.maxHp, `${name}: no pierde vida`); assert.ok(g.state === 'play', name); }
    assert.ok(n / 60 > ARRIVE.time - .2 && n / 60 < 5, `${name}: ${n / 60} s`); assert.ok(f.x > a.x0 && f.x < a.x1, `${name}: acaba dentro`); if (f.sleeps) assert.ok(f.waking > 0, `${name}: se enciende al llegar`);
  }
});
test('en las fases laterales tampoco aparecen de golpe: hasta que se paran con la pantalla ni hieren ni se les hiere', () => {
  for (const r of lanes) { const g = trial({ ...PLAN(), boss: r.kind, minute: 5 }, { seed: 11 }), L = g.lane, p = g.player; for (let i = 0; i < 600 && !L.boss; i++) step(g, {}); const f = L.boss; assert.ok(f, r.kind); if (r.kind === 'ventricle') continue; assert.ok(f.x > L.x + g.view.w, `${r.kind} fuera de la pantalla`); p.x = L.x + g.view.w * .85; const guard = L.guard; let n = 0; while (!f.here && n++ < 600) { step(g, {}); assert.equal(f.hp, f.maxHp, r.kind); } assert.ok(f.here && n > 60, `${r.kind} ${n}`); assert.ok(g.state === 'play' && L.guard === guard, `${r.kind} no hiere al entrar`); }
});
test('el campo del Velo quita a los disparos un 7 % por nivel, hasta un 70 %, y crece en daño, tamaño y ritmo', () => {
  const S = WEAPONS.field.levels; assert.equal(S.length, MAX_LEVEL); S.forEach((l, i) => { assert.ok(Math.abs(l.guard - .07 * (i + 1)) < 1e-9); if (i) assert.ok(l.dmg > S[i - 1].dmg && l.radius > S[i - 1].radius && l.cd < S[i - 1].cd); });
  const lost = (n, why) => { const g = newGame({ seed: 3 }); g.weapons = n ? { field: n } : {}; const p = g.player; p.charges = 0; p.inv = 0; p.hull = 1e4; hurt(g, 100, why); return 1e4 - p.hull; }; const bare = lost(0, 'bullet'); assert.ok(bare > 0); for (const n of [1, 5, 10]) assert.ok(Math.abs(lost(n, 'bullet') / bare - (1 - .07 * n)) < .02, `nivel ${n}`); assert.equal(lost(10, 'scout'), bare, 'un choque no es un disparo');
});
test('su evolución con la armadura apaga disparos en el borde: del 40 % al 99 %, nunca todos', () => {
  const E = FUSIONS.aegis; assert.deepEqual([...E.of].sort(), ['armour', 'field']); const odds = n => { const g = newGame({ seed: 5 }); g.weapons = { field: MAX_LEVEL }; g.fused = { aegis: n }; const f = veil(g); assert.ok(f); let gone = 0; for (let i = 0; i < 4000; i++) gone += f({ x: g.player.x + 5, y: g.player.y }); return gone / 4000; };
  assert.ok(Math.abs(odds(1) - .4) < .04); const top = odds(E.ranks?.length || 10); assert.ok(top > .975 && top < 1, top); const g = newGame({ seed: 5 }); g.weapons = { field: MAX_LEVEL }; assert.ok(!veil(g), 'sin la evolución no apaga ninguno'); g.fused = { aegis: 1 }; const b = { x: g.player.x, y: g.player.y }; veil(g)(b); assert.ok(b.seen, 'a cada disparo se le juzga una sola vez'); assert.equal(veil(g)(b), false);
});
