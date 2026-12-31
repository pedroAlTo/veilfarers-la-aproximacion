// The bosses in pieces: only their own rule hurts them, no blow skips it, and whoever ignores it pays.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, strike, stats, maul } from '../src/rules/game.js';
import { FOES, STAGE, STAGES, MODULAR, TWIN } from '../src/data/index.js';
import { RIG } from '../src/data/rig-frames.js';
import { arena, MID, TILE } from '../src/rules/world.js';
import { swallow } from '../src/rules/belly.js';
import { weakOf } from '../src/rules/weakness.js';
const ALL = Object.keys(MODULAR);
function meet(kind) { const g = newGame({ seed: 4, route: [0, STAGE.belt] }); g.pending = []; g.spawnWait = g.eventWait = g.crateWait = 1e9; g.foes = []; g.modules = {}; /* the common ship is already fast enough for the boss to go at its full pace (rules/tempo.js) */ g.weapons = {}; const a = arena(1); g.player.x = (a.x0 + a.x1) / 2 - 240; g.player.y = MID * TILE; g.bossOf[1] = 1; const f = spawn(g, kind, g.player.x + 330, MID * TILE, { region: 1 }); f.dir = -1; return [g, f]; }
const run = (g, s, each, ask = {}) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; g.player.hull = 90; each?.(i); step(g, ask); } }, safe = g => () => { g.player.inv = 9; };
// From its second phase on, The Trench asks for its jellyfish, its mouth and its stomach.
const trench = (g, f) => { if (g.den) { if (g.den.s === 'in') strike(g, g.den.foe, 1e9, 'cannon'); } else if (f.m.s === 'brood') for (const o of f.m.brood) strike(g, o, 1e9, 'cannon'); else if (f.m.s === 'feast' && f.sink.k > .5) { g.player.inv = g.player.mauled = 0; swallow(g, f); } };
const open = f => Object.values(f.nodes || {}).filter(n => !n.gone && !n.shy);
test('los once tienen sus piezas, su región y su dibujo sin ampliar', () => {
  assert.deepEqual(ALL.sort(), Object.keys(RIG).filter(k => !TWIN[k]).sort()); assert.deepEqual(ALL.sort(), Object.keys(FOES).filter(k => FOES[k].rig).sort());
  for (const kind of ALL) { assert.ok(STAGES.some(s => [s.boss].flat()[0] === kind), kind); const [g, f] = meet(kind); let most = 0; run(g, 6, safe(g)); for (const s of f.shapes) { const p = RIG[kind].pieces[s.key]; assert.ok(p, kind + ' ' + s.key); if (['skull', 'body', 'factory', 'scale', 'thorax', 'mantle'].includes(s.key)) assert.ok(s.k <= .51, `${kind} ${s.key} se amplía`); most = Math.max(most, s.k * Math.max(p.w, p.h)); } assert.ok(most > 120, kind); assert.ok(weakOf(g, f)); }
});
test('el cuerpo no recibe nada, y ningún golpe se salta la mecánica: todos caen, por sus tres fases', () => {
  for (const kind of ALL) {
    const [g, f] = meet(kind); run(g, .2, safe(g)); const was = f.hp; strike(g, f, 1e9, 'cannon'); assert.equal(f.hp, was, kind); const seen = new Set(); let t = 0, breaks = 0;
    while (!f.gone && t++ < 60 * 150) { run(g, 1 / 60, safe(g)); seen.add(f.phase || 1); if (t % 20 === 0) { for (const n of open(f)) { strike(g, n, 1e9, 'cannon'); breaks++; } if (kind === 'fosa') trench(g, f); } } assert.ok(f.gone, kind + ' no cae'); assert.deepEqual([...seen], [1, 2, 3], kind); assert.ok(breaks >= 5, `${kind}: ${breaks} roturas`); assert.ok(kind === 'quebranta' || t > 60 * 4, `${kind} cae en ${t / 60} s`); assert.ok(!g.foes.some(o => o.kind === 'node' && !o.gone), kind); assert.ok(g.portals.length >= 2);
  }
});
test('quien se queda quieto delante recibe el castigo de cada uno, y los escudos no lo paran', () => {
  for (const kind of ALL) { const [g, f] = meet(kind); let blows = 0; run(g, 40, () => { for (const e of g.events) if (e.type === 'maul') blows++; f.hp = f.maxHp; g.player.inv = 0; const n = kind === 'bastion' && f.gate ? { x: f.x - f.dir * f.gate.x, y: f.y + f.gate.gap } : open(f)[0]; if (n && kind !== 'fosa') { g.player.x += Math.sign(n.x - g.player.x) * 2.5; g.player.y += Math.sign(n.y - g.player.y) * 2; } }); if (!['vespera', 'boreal'].includes(kind)) assert.ok(blows > 0, kind); }
  const [g] = meet('bastion'), p = g.player, full = p.hull = stats(g).hull, r = stats(g).resist; p.charges = 1; p.inv = 0; assert.ok(maul(g, .4)); assert.equal(p.charges, 0); assert.ok(Math.abs(full * (1 - .6 * .6 / r) - p.hull) < 1.5); assert.equal(maul(g, .4), false, 'no dos seguidos'); p.mauled = 0; p.charges = 0; const now = p.hull; assert.ok(maul(g, .4), 'la pausa tras un golpe no lo evita'); assert.ok(Math.abs(now - full * .6 / r - p.hull) < 1.5); p.mauled = 0; p.inv = 5; p.sore = 0; assert.equal(maul(g, .4), false, 'un poder sí');
});
test('las obreras que llegan curan a la reina, y los trozos de Quebranta se vuelven a juntar', () => {
  const [g, f] = meet('vespa'); run(g, .5, safe(g)); f.hp = f.maxHp * .5; run(g, 14, safe(g)); assert.ok(f.hp > f.maxHp * .55); const [h, q] = meet('quebranta'); run(h, .5, safe(h)); for (let i = 0; i < 3; i++) { strike(h, open(q)[0], 1e9, 'cannon'); run(h, .1, safe(h)); } const small = q.m.rocks.filter(o => o.k === 2).length; assert.ok(small >= 2); run(h, 22, safe(h)); assert.ok(q.m.rocks.filter(o => o.k === 2).length < small);
});
test('de la garra del Meridian se sale tirando en contra, y si no, aplasta', () => {
  const caught = ask => { const [g, f] = meet('meridiano'); run(g, .2, safe(g)); f.grip = { arm: 0, t: 0, free: 0 }; g.player.inv = 0; let out = ''; run(g, 2, () => { for (const e of g.events) if (e.type === 'maul' || e.type === 'freed') out ||= e.type; }, ask); return out; }; assert.equal(caught({ x: -1 }), 'freed'); assert.equal(caught({ x: 1 }), 'maul');
});
test('el rayo de Systole barre del suelo al techo: fuera alcanza, y dentro del refugio no', () => {
  const sweep = hide => { const [g, f] = meet('sistole'); run(g, .2, safe(g)); f.m.s = 'charge'; f.m.t = 0; let hit = 0, seen = [], inside = false, shelters = 0; run(g, 9.2, () => { if (f.m.s !== 'sweep' && f.m.s !== 'charge') return; g.player.inv = f.m.s === 'sweep' ? 0 : 9; if (g.cover) { shelters = g.cover.list.length; if (hide) { const q = g.cover.list[0]; g.player.x = (q.x0 + q.x1) / 2; g.player.y = q.cy; inside = true; } } if (f.sweep?.on) seen.push(f.sweep.a); for (const e of g.events) if (e.type === 'maul') hit++; }); assert.ok(shelters > 0); assert.equal(inside, hide); assert.ok(!g.cover); return [hit, Math.max(...seen.map(a => Math.sin(a))), Math.min(...seen.map(a => Math.sin(a)))]; };
  const [out, down, up] = sweep(false), [safeIn] = sweep(true); assert.ok(down > .99 && up < -.99, 'media vuelta entera'); assert.ok(out >= 1, 'fuera'); assert.equal(safeIn, 0, 'dentro');
});
