// Los mecanismos de las cuatro fases del autor: jardín (07), archivo (10), arrecife (11) y pecio (12). Dónde van, cómo se mueven, qué se rompe y que siempre se pueda pasar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats } from '../src/rules/game.js';
import { STAGE, THEMES, STRIP, MOUNT, FLIERS, PRESS, SCRIPT, LANE, BRAMBLES } from '../src/data/index.js';
import { add, wound, chip, touches, biting } from '../src/rules/lane.js';
import { pressed } from '../src/rules/lane-machines.js';
import { poseOf, meetsRig, worldOf, pressEdges, grown } from '../src/rules/lane-mounts.js';
import { edge, limits } from '../src/rules/mounting.js';
import { solidAt, boxHits, MAP_W, TILE, MID, CRACKED } from '../src/rules/world.js';
const K = STRIP.k, SEEDS = [1, 2, 3, 4, 5, 6], ARTS = ['07', '10', '11', '12'], KIND = { arms: ['arm'], morays: ['moray'], grips: ['grip'], snaps: ['snap'], thorns: ['thorn'], rams: ['ram', 'cell'], rods: ['rod'], stars: ['star'], orbits: ['orbit'] };
const enter = (theme, seed = 5) => { const g = newGame({ seed, theme, route: [0, STAGE.slipstream] }); g.pending = []; g.lane.next = SCRIPT.length; return g; }, theme = art => THEMES.find(t => t.art === art);
// One of them, alone, with the ship in front of it.
function alone(art, kind, seed = 5) { const g = enter(art, seed), w = g.world, o = w.mounts.find(q => q.kind === kind); w.machines = []; w.gates = []; w.cores = []; w.growths = []; w.jaws = []; w.traps = []; w.presses = []; w.vines = []; g.lane.x = o.x + 60; g.player.x = o.x - 300; g.player.y = w.lane.top + 272; g.player.inv = 99; step(g, {}); const f = add(g, kind, o.x, o.y, { mount: o }); step(g, {}); return { g, w, o, f }; }
test('cada fase lleva los suyos, sobre el suelo o el techo, sin montarse unos en otros ni asomar en la sala del jefe', () => {
  for (const art of ARTS) for (const seed of SEEDS) { const w = enter(art, seed).world, has = theme(art).has; for (const [n, kinds] of Object.entries(KIND)) { const q = w.mounts.filter(o => kinds.includes(o.kind)).length; assert.ok(q >= (has[n] || 0) - 1 && q <= (has[n] || 0), `${art} ${seed} ${n} ${q}`); }
    assert.ok(w.presses.length >= (has.mills || has.claps || 0) - 1); assert.ok(w.vines.length >= (has.vines || 0) - 1); assert.equal(w.jaws.filter(o => o.foot).length % 6, 0);
    for (const o of w.mounts) { assert.ok(o.x > w.lane.x0 && o.x < w.lane.x0 + LANE.stop * TILE - 300, 'la sala, despejada'); if (o.kind !== 'orbit') { const y = edge(w, o.x, o.side); assert.ok(Math.abs(y - o.y) < 34, `${art} ${seed} ${o.kind}: el pie en su sitio, a ${Math.round(y - o.y)}`); assert.ok(Math.abs(o.tilt) < .3); } }
    const all = [...w.mounts, ...w.presses, ...w.traps, ...w.vines].map(o => o.x).sort((a, b) => a - b); for (let i = 1; i < all.length; i++) assert.ok(all[i] - all[i - 1] > 95, `${art} ${seed} ${Math.round(all[i] - all[i - 1])}`); }
});
test('ninguno llega a la otra pared: por el otro lado siempre queda paso', () => {
  for (const art of ARTS) for (const seed of SEEDS) { const w = enter(art, seed).world; for (const o of w.mounts) { const [a, b] = limits(w, o.x, 30); let top = 1e9, low = -1e9; for (let t = 0; t < 24; t += .15) { const p = poseOf(o, t); if (p.head) for (const [u, v, r] of [p.head, ...p.spots]) { const y = worldOf(o, u, v)[1]; top = Math.min(top, y - r * K); low = Math.max(low, y + r * K); } } if (o.kind === 'orbit') continue; const free = o.side > 0 ? top - a : b - low; assert.ok(free > 44, `${art} ${seed} ${o.kind} ${Math.round(free)}`); } }
});
test('cada uno avisa antes de salir, y al volver deja otra vez el sitio', () => {
  for (const [art, kind] of [['12', 'arm'], ['11', 'moray'], ['12', 'ram'], ['10', 'cell'], ['10', 'rod'], ['10', 'grip'], ['07', 'snap'], ['07', 'thorn']]) { const o = enter(art).world.mounts.find(q => q.kind === kind); let warned = 0, was = 0, seen = false; const outs = []; for (let t = 0; t < 12; t += 1 / 60) { const p = poseOf(o, t); if (p.warn) { warned += 1 / 60; assert.ok(p.out < .2, 'mientras avisa, apenas asoma'); } if (was < .3 && p.out >= .3) { assert.ok(warned > .8, `${kind} ${warned}`); warned = 0; seen = true; } was = p.out; outs.push(p.out); } assert.ok(seen && Math.max(...outs) > .95 && Math.min(...outs) < .12, kind); }
});
test('solo se rompe la cabeza; el tallo para los disparos, y al caer queda el pie', () => {
  for (const [art, kind] of [['12', 'arm'], ['11', 'moray'], ['07', 'snap'], ['10', 'cell'], ['11', 'star']]) {
    const { g, w, o, f } = alone(art, kind); let k = 0; while (!(f.pose.out > .9) && k++ < 900) { g.lane.x -= g.lane.scroll / 60; g.player.inv = 99; step(g, {}); } assert.ok(k < 900, kind); const p = f.pose, [hx, hy] = worldOf(o, p.head[0], p.head[1]), low = p.spots.length ? p.spots[Math.floor(p.spots.length / 3)] : [0, p.stem[2] * .4], [bx, by] = worldOf(o, low[0], low[1]);
    assert.equal(meetsRig(f, hx, hy, 2, 2), 'head'); assert.equal(meetsRig(f, bx, by, 2, 2), 'body', kind); assert.ok(touches(g, f, { x: bx, y: by, r: 3 })); const hp = f.hp; assert.equal(wound(g, f, 5, { x: bx, y: by, r: 3 }), false); assert.equal(f.hp, hp); assert.ok(wound(g, f, 5, { x: hx, y: hy, r: 3 })); assert.equal(f.hp, hp - 5);
    g.events.length = 0; wound(g, f, 1e6, { x: hx, y: hy, r: 3 }); assert.ok(f.gone && g.events.some(e => e.type === 'rigfall' && e.at.length)); assert.ok(w.mounts.includes(o)); }
  assert.ok(Object.values(KIND).flat().every(k => FLIERS[k].way === 'rig'));
});
test('tocar cualquiera de sus partes golpea la nave, y el pie no', () => {
  for (const [art, kind] of [['12', 'orbit'], ['10', 'rod'], ['07', 'thorn']]) { const { g, o, f } = alone(art, kind), p = g.player, hull = stats(g).hull; p.inv = 0; g.lane.guard = 0; g.lane.back = 99; [p.x, p.y] = worldOf(o, ...f.pose.head); step(g, {}); assert.ok(p.hull < hull, kind); }
});
test('las prensas dejan siempre un hueco: las sierras lo suben y bajan, y las placas vienen de las paredes', () => {
  for (const [art, clap] of [['12', false], ['10', true]]) for (const seed of SEEDS) { const g = enter(art, seed); for (const o of g.world.presses) { let least = 1e9, most = 0; for (let t = 0; t < 12; t += .1) { g.lane.t = t; const [a, b] = pressEdges(g, o); assert.ok(a > o.up && b < o.down, 'salen de su pared'); least = Math.min(least, b - a); most = Math.max(most, b - a); assert.ok(!pressed(g, o.x, (a + b) / 2, 13, 5)); assert.ok(pressed(g, o.x, a - 4, 13, 5) && pressed(g, o.x, b + 4, 13, 5)); } assert.ok(least > 60, `${art} ${least}`); if (clap) assert.ok(most > least * 1.3, 'se abren del todo'); else assert.ok(most - least < 1); } }
  const g = enter('01'); g.world.presses.push({ x: 500, y: 0, phase: 0 }); g.lane.t = 0; assert.ok(!pressed(g, 500, PRESS.gap - 6) && pressed(g, 500, PRESS.gap + 6), 'las de antes, igual');
});
test('las púas de tres en tres salen por turnos, y entre las de arriba y las de abajo se pasa', () => {
  for (const [art, piece] of [['11', 'espina'], ['12', 'mandibula']]) for (const seed of SEEDS) { const g = enter(art, seed), all = g.world.jaws.filter(o => o.foot); assert.ok(all.length >= 6); for (const o of all) { assert.equal(o.piece, piece); const other = edge(g.world, o.x, -o.side); assert.ok((o.y - o.side * o.high - other) * o.side > 40, 'no llega'); } g.lane.t = 3; const six = all.slice(0, 6).map(o => biting(g, o)); assert.ok(new Set(six.map(v => v.toFixed(1))).size > 3); }
});
test('el muro de bloques cierra, y cada bloque cae entero cuando no puede más', () => {
  for (const art of ['11', '12']) { const g = enter(art), w = g.world, o = w.blocks.find(q => q.look === 'block' && Math.abs(q.y - MID * TILE) < 40), i = o.tiles.find(n => w.tiles[n] === CRACKED), x = (i % MAP_W + .5) * TILE, y = (Math.floor(i / MAP_W) + .5) * TILE; assert.ok(solidAt(w, x, y)); g.events.length = 0; chip(g, x, y, o.hp - 1); assert.ok(solidAt(w, x, y) && !o.gone); chip(g, x, y, 2); assert.ok(o.gone != null && o.tiles.every(n => w.tiles[n] !== CRACKED) && !solidAt(w, x, y)); assert.ok(g.events.some(e => e.type === 'blockfall')); assert.ok(w.blocks.filter(q => q !== o).every(q => q.gone == null)); }
});
test('la zarza crece cuando se ve, del suelo al techo; cierra el paso y se abre camino a tiros, con sus ramas', () => {
  for (const seed of SEEDS) { const w = enter('07', seed).world; for (const v of w.vines) { assert.ok(v.n >= 3 && v.n <= 6 && v.blocks.length === v.n); for (const o of v.blocks) for (const b of o.branches) assert.ok(!solidAt(w, b.x1, b.y1 - 2), 'ninguna rama acaba dentro del terreno'); } }
  const g = enter('07'), w = g.world, v = w.vines[1], still = () => { g.lane.x -= g.lane.scroll / 60; g.player.inv = 99; g.foes.length = 0; g.state = 'play'; step(g, {}); }; w.machines = []; assert.ok(v.blocks.every(o => !o.up), 'antes de verla no hay nada'); g.lane.x = v.x - 100; g.player.x = v.x - 340; g.player.y = w.lane.top + 272; g.lane.guard = 0; still(); assert.ok(v.from != null); assert.ok(!v.blocks.at(-1).up);
  let t = 0; while (!v.blocks.every(o => o.up) && t < 8) { still(); t += 1 / 60; } assert.ok(t > MOUNT.vine.each * (v.n - 1) && t < 5, `crece en ${t}`); assert.ok(grown(g, v) > v.n - 1); const open = []; for (let y = edge(w, v.x, -1) + 6; y < edge(w, v.x, 1); y += 12) if (![-60, -45, -30, -15, 0, 15, 30, 45, 60].some(u => solidAt(w, v.x + u, y))) open.push(y); assert.deepEqual(open, [], 'cierra');
  const o = v.blocks[2]; chip(g, (o.tiles[0] % MAP_W + .5) * TILE, (Math.floor(o.tiles[0] / MAP_W) + .5) * TILE, 1e6); assert.ok(o.gone != null && o.branches.every(b => b.cut)); assert.ok(!boxHits(w, o.x, o.y, 13, 5), 'por ahí se pasa'); for (const q of v.blocks) if (!q.gone) for (const b of q.branches) if (!b.cut) assert.ok(Math.abs((b.y + b.y1) / 2 - o.y) >= o.size / 2, 'nada cuelga sobre el hueco');
  // A branch hurts whoever flies into it.
  const b = v.blocks.flatMap(q => q.gone ? [] : q.branches).find(q => !q.cut); if (b) { const p = g.player; for (let i = 0; i < 60; i++) still(); p.inv = 0; g.lane.guard = 0; g.lane.back = 99; p.hull = stats(g).hull; p.x = b.x + (b.x1 - b.x) * .7; p.y = b.y + (b.y1 - b.y) * .7; g.lane.x -= g.lane.scroll / 60; step(g, {}); assert.ok(p.hull < stats(g).hull); }
  assert.ok(BRAMBLES.stem.length >= 12 && BRAMBLES.tip.length >= 3);
});
