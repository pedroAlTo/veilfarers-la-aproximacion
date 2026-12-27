// The Precursor Mantis as its author designed it, and the gates that shut the room of a boss.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, strike } from '../src/rules/game.js';
import { STAGE, MANTIS as M, FOES } from '../src/data/index.js';
import { beamsOf, reachOf } from '../src/rules/mantis.js';
import { partsOf } from '../src/rules/weakness.js';
import { arena, solidAt, MID, TILE } from '../src/rules/world.js';
const PI = Math.PI, turn = a => Math.atan2(Math.sin(a), Math.cos(a));
function meet(kind = 'kryx', dx = -330, dy = 0, ship = 'vanguard') { const g = newGame({ seed: 4, route: [0, STAGE.belt], ship }); Object.assign(g, { pending: [], foes: [], weapons: {}, modules: { speed: 6 } }); g.spawnWait = g.eventWait = g.crateWait = 1e9; const a = arena(1), x = (a.x0 + a.x1) / 2; Object.assign(g.player, { x: x + dx, y: MID * TILE + dy }); g.beacons[1] = 3; g.bossOf[1] = 1; const f = spawn(g, kind, x, MID * TILE, { region: 1 }); f.dir = Math.sign(dx) || 1; f.enter = 0; return [g, f]; }
const until = (g, stop, each, max = 40) => { for (let i = 0; i < max * 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; g.player.hull = 90; each?.(); step(g, {}); if (stop()) return true; } return false; };
test('abre los haces a media vuelta uno de otro, los cierra hasta quedar paralelos y gira entera', () => {
  for (const [dx, dy] of [[-330, 0], [330, 60], [40, -320], [-30, 320]]) {
    const [g, f] = meet('kryx', dx, dy), at = { x: f.x, y: f.y }; let shut = 9; until(g, () => f.m?.s === 'close'); let [a, b] = beamsOf(f); assert.ok(Math.abs(Math.abs(turn(a.a - b.a)) - PI) < .06, 'media vuelta');
    until(g, () => f.m.s === 'sweep', () => { if (f.m.s !== 'close') return; const [q, r] = beamsOf(f), wide = Math.abs(turn(q.a - r.a)); assert.ok(wide <= shut + 1e-6); shut = wide; }); [a, b] = beamsOf(f); assert.ok(Math.abs(turn(a.a - b.a)) < 1e-6, 'paralelos'); assert.ok(Math.abs(turn(a.a - f.head)) < 1e-6, 'hacia donde mira');
    const gap = Math.abs((b.x - a.x) * -Math.sin(a.a) + (b.y - a.y) * Math.cos(a.a)); assert.ok(Math.abs(gap - M.gap) < 1, 'una nave y media: ' + gap); const h = f.head, dir = f.dir; until(g, () => f.m.s === 'fade'); assert.ok(Math.abs(turn(f.head - h)) > .3, 'gira'); assert.equal(f.dir, dir, 'sin darse la vuelta con los haces encendidos'); assert.ok(Math.hypot(f.x - at.x, f.y - at.y) < 1, 'quieta');
  }
});
test('entre los dos haces no se recibe nada, con cualquier velocidad de nave, y al tocarlos sí', () => {
  for (const ship of ['vanguard', 'bulwark', 'racer']) {
    const [g, f] = meet('kryx', -330, 0, ship); g.modules = {}; let hits = 0, n = 0; until(g, () => f.m?.s === 'fade', () => { g.foes = [f]; g.bullets = []; const p = g.player; p.inv = 0; p.mauled = 0; if (f.m?.s === 'sweep' || f.m?.s === 'close') { const d = 330; p.x = f.x + Math.cos(f.head) * d; p.y = f.y + Math.sin(f.head) * d; n++; } hits += g.events.some(e => e.type === 'maul'); }); assert.ok(n > 200); assert.equal(hits, 0, ship);
  }
  const [g, f] = meet(); until(g, () => f.m?.s === 'sweep' && f.m.t > .2); const b = beamsOf(f)[0]; assert.ok(reachOf(f, b) > 300); g.foes = [f]; Object.assign(g.player, { x: b.x + Math.cos(b.a) * 250, y: b.y + Math.sin(b.a) * 250, inv: 0, mauled: 0 }); step(g, {}); assert.ok(g.events.some(e => e.type === 'maul'));
});
test('embiste, choca, cae la torreta de esa pared y solo entonces se le hace daño', () => {
  for (const [wall, dx, dy] of [['left', -330, 0], ['right', 330, 0], ['top', 20, -330], ['bottom', -20, 330]]) {
    const [g, f] = meet('kryx', dx, dy); until(g, () => f.m?.s === 'aim'); const was = f.hp; strike(g, f, 100, 'cannon'); assert.equal(f.hp, was, 'con el escudo no'); const seen = [];
    assert.ok(until(g, () => { seen.push(...g.events); return f.m.s === 'stun'; }, () => { g.player.x = f.x + dx; g.player.y = f.y + dy; })); const e = seen.find(q => q.type === 'impact'); assert.equal(e?.wall, wall); assert.deepEqual(partsOf(g, f).map(o => o.wall).sort(), ['bottom', 'left', 'right', 'top'].filter(w => w !== wall)); assert.ok(g.zones.filter(z => z.look === 'rock').length >= M.rocks - 1, 'escombros');
    step(g, {}); strike(g, f, 100, 'cannon'); assert.ok(f.hp < was, 'expuesta'); const a = arena(1); assert.ok(f.x > a.x0 && f.x < a.x1 && f.y > a.y0 && f.y < a.y1); until(g, () => f.m.s === 'track'); step(g, {}); const now = f.hp; strike(g, f, 100, 'cannon'); assert.equal(f.hp, now, 'vuelve el escudo');
  }
});
test('cuatro torretas, una en cada pared, disparan abanicos de tres; sin ninguna no hay escudo', () => {
  const [g, f] = meet(); until(g, () => partsOf(g, f).length === 4); for (const o of partsOf(g, f)) { assert.ok(!solidAt(g.world, o.x, o.y), o.wall + ' fuera del muro'); const [u, v] = { top: [0, -1], bottom: [0, 1], left: [-1, 0], right: [1, 0] }[o.wall]; assert.ok(solidAt(g.world, o.x + u * 24, o.y + v * 24), o.wall + ' en su pared'); }
  const one = partsOf(g, f)[0]; g.foes = [f, one]; g.bullets = []; one.wait = .01; until(g, () => g.bullets.length > 0, null, 1); assert.equal(g.bullets.length, 3); const s = f.hp; strike(g, f, 50, 'cannon'); assert.equal(f.hp, s); strike(g, one, 1e9, 'cannon'); g.foes = g.foes.filter(o => !o.gone); step(g, {}); strike(g, f, 50, 'cannon'); assert.ok(f.hp < s);
  f.hp = f.maxHp * .5; until(g, () => false, null, 9.5); assert.equal(partsOf(g, f).length, 0, 'antes de diez segundos no'); until(g, () => partsOf(g, f).length > 0, null, 1); assert.deepEqual(partsOf(g, f).map(o => o.wall).sort(), ['bottom', 'left', 'right', 'top'], 'vuelven las cuatro'); f.weary = 0; const h = f.hp; strike(g, f, 50, 'cannon'); assert.equal(f.hp, h, 'y con ellas el escudo');
  // Con alguna en pie no vuelve ninguna.
  const two = partsOf(g, f).slice(0, 2); for (const o of two) strike(g, o, 1e9, 'cannon'); const n = partsOf(g, f).length; assert.equal(n, 2); g.foes = g.foes.filter(o => !o.gone); for (const o of partsOf(g, f)) o.hp = 1e9; until(g, () => false, null, 11); assert.ok(partsOf(g, f).length <= 2);
});
test('la sala se cierra al entrar y se abre al caer el jefe, salvo con Bastion IX', () => {
  for (const kind of Object.keys(FOES).filter(k => FOES[k].boss && !FOES[k].lane)) { const [g, f] = meet(kind); const d = g.world.doors.find(q => q.kind === 'arena' && q.region === 1), shut = () => solidAt(g.world, d.x - 8, d.y); until(g, () => false, null, 1.5); assert.equal(shut(), kind !== 'bastion', kind); f.gone = true; g.foes = []; g.bossOf[1] = 2; until(g, () => false, null, .1); assert.equal(shut(), false, kind); }
  const [g] = meet(); until(g, () => false, null, 1); const d = g.world.doors.find(q => q.seal); g.player.x = d.x - 300; until(g, () => false, null, .1); assert.ok(!solidAt(g.world, d.x - 8, d.y), 'nadie se queda fuera');
});
