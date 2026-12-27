// The secret rooms: they are whole rock until their wall is broken, they never keep anything the region needs, and what is in them works.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step, stats, boss, strike, hitTile } from '../src/rules/game.js';
import { createWorld, flow, arena, solidAt, boxHits, TILE, MAP_W, REGION_W, MAP_H, MID, SOLID, CRACKED } from '../src/rules/world.js';
import { trial, PLAN } from '../src/rules/trial.js';
import { cross } from '../src/rules/routes.js';
import { createLog } from '../src/rules/hangar.js';
import { SECRET, LURKERS, HIDDEN, SHIPS, STAGES } from '../src/data/index.js';
const at = i => [(i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE];
const open = (holds, seed, o = {}) => { const g = trial({ ...PLAN(), boss: 'secret-' + holds, safe: 1 }, { seed, ...o }), s = g.world.secrets.find(q => q.region === g.here); g.pending = []; return { g, s }; };
const breaks = (g, q) => { for (const i of q.plug) for (let n = 0; n < 6; n++) hitTile(g, ...at(i), 40); run(g, 1); }, run = (g, n, each) => { for (let i = 0; i < n; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; each?.(i); step(g, {}); } };
const reach = g => { const f = flow(g.world, Math.floor(g.player.x / TILE), Math.floor(g.player.y / TILE), REGION_W, MAP_H); return (x, y) => f.dist[(Math.floor(y / TILE) - f.y0) * f.W + Math.floor(x / TILE) - f.x0] >= 0; };

test('en 120 regiones casi todas tienen alguna, siempre bajo roca, con su muro a la vista y sin nada que haga falta', () => {
  let n = 0, more = 0; const seen = new Set(); for (let seed = 1; seed <= 60; seed++) { const w = createWorld(seed, [seed % 8, 11 + seed % 5]); for (const r of [0, 1]) if (w.secrets.some(s => s.region === r)) n++;
    for (const s of w.secrets) { seen.add(s.holds); if (s.rooms.length > 1) more++; assert.ok(s.region || s.holds !== 'boss'); s.rooms.forEach((q, k) => { for (const i of q.tiles) assert.equal(w.tiles[i], SOLID, `${seed}: hueco antes de tiempo`); if (k) for (const i of q.plug) assert.equal(w.tiles[i], SOLID); else { assert.ok(q.plug.every(i => w.tiles[i] === CRACKED)); assert.ok(q.plug.some(i => !w.tiles[i - 1])); } }); const all = new Set(s.rooms.flatMap(q => [...q.tiles, ...q.plug])); assert.ok(!w.marks.some(m => !m.side && all.has(Math.floor(m.y / TILE) * MAP_W + Math.floor(m.x / TILE)))); const a = arena(s.region); for (const i of all) { const [x, y] = at(i); assert.ok(x < a.x0 || y < a.y0 - 40 || y > a.y1 + 40, 'toca la sala del jefe'); } } }
  assert.ok(n > 80 && n < 118, String(n)); assert.ok(more > 40, String(more)); assert.ok(Object.keys(SECRET.holds).every(k => seen.has(k)));
});
test('al romper el muro se abre la sala, y de una se pasa a la otra', () => {
  let three = 0; for (let seed = 1; seed <= 30; seed++) { const { g, s } = open('chest', seed), before = g.items.length, prize = SECRET.prize[s.rooms.length - 1]; assert.equal(g.items.filter(o => o.secret && s.rooms.at(-1).tiles.has(Math.floor(o.y / TILE) * MAP_W + Math.floor(o.x / TILE))).length, 0);
    s.rooms.forEach((q, k) => { breaks(g, q); assert.ok(q.open, `${seed}: sala ${k}`); assert.ok(!s.rooms[k + 1]?.open); const ok = reach(g); assert.ok(ok((s.region * REGION_W + q.x + .5) * TILE, (q.y + .5) * TILE), `${seed}: no se llega a la sala ${k}`); }); if (s.rooms.length > 2) three++;
    const got = g.items.slice(before).filter(o => prize.includes(o.kind)); assert.ok(got.length >= prize.length, seed + ' ' + prize); assert.ok(got.every(o => !solidAt(g.world, o.x, o.y))); }
  assert.ok(three, 'ninguna de tres salas');
});
test('las naves ocultas solo se abren ahí, y quien ya las tenía no las pierde', () => {
  const left = new Set(Object.keys(HIDDEN)); for (let seed = 1; seed < 40 && left.size; seed++) { const { g, s } = open('ship', seed); s.rooms.forEach(q => breaks(g, q)); const o = g.items.find(o => o.kind === 'hulk' && HIDDEN[o.ship]); assert.ok(o); left.delete(o.ship); Object.assign(g.player, { x: o.x, y: o.y }); let found = false; run(g, 3, () => { found ||= g.events.some(e => e.type === 'found' && e.ship === o.ship); }); assert.ok(found || g.found.includes(o.ship)); } assert.equal(left.size, 0, [...left].join());
  { const { g, s } = open('ship', 3, { found: Object.keys(HIDDEN) }); s.rooms.forEach(q => breaks(g, q)); assert.ok(!g.items.some(o => HIDDEN[o.ship])); assert.ok(g.items.some(o => ['relic', 'jewel'].includes(o.kind) && o.secret)); }
  const log = old => { let kept = JSON.stringify(old); return createLog(() => kept, v => { kept = v; }); }; assert.ok(log({ healed: 1, secrets: 21 }).open('phantom') && log({ healed: 1, secrets: 21 }).open('amaranth') && !log({ healed: 1, secrets: 21 }).open('dynamo')); const fresh = log({ healed: 1, secrets: 0, ship_phantom: 0 }); assert.deepEqual(fresh.add('secrets', 99).filter(id => HIDDEN[id]), []); assert.ok(fresh.add('ship_phantom', 1).includes('phantom') && fresh.found.includes('phantom')); assert.ok(Object.keys(HIDDEN).every(id => SHIPS[id].found == null));
});
test('el portal lleva a una fase especial, y la partida sigue', () => {
  const to = new Set(); for (let seed = 1; seed <= 12; seed++) { const { g, s } = open('portal', seed); s.rooms.forEach(q => breaks(g, q)); const o = g.portals.find(o => o.hid); assert.ok(o && STAGES[o.to].room); assert.ok(!boxHits(g.world, o.x, o.y, 20, 40)); to.add(o.to); const leg = g.here; Object.assign(g.player, { x: o.x, y: o.y, vx: 0, vy: 0 }); run(g, 150, () => { if (g.here === leg) Object.assign(g.player, { x: o.x, y: o.y, vx: 0, vy: 0 }); }); assert.equal(g.here, leg + 1); assert.ok(g.portals.length >= 2 && !g.world.secrets.some(q => q.region === leg)); cross(g, g.portals[0]); run(g, 30); assert.equal(g.here, leg + 2); } assert.ok(to.size > 1);
});
for (const [n, list] of [LURKERS.slice(0, 3), LURKERS.slice(3)].entries()) test('el jefe secreto: se encierra contigo, pelea en su sala y no cuenta como el de la región ' + (n + 1), () => {
  for (const who of list) for (const side of [-1, 1]) {
    let g, s; for (let seed = 1; !s && seed < 30; seed++) { ({ g } = open('boss', seed)); s = g.world.secrets.find(q => q.region === g.here && q.side === side); } breaks(g, s.rooms[0]); s.who = who; const a = arena(s.gate.lair), p = g.player, gate = s.gate; assert.ok(!boss(g)); Object.assign(p, { x: a.x0 + 90, y: gate.y, dir: 1 }); let shut = false, far = 0;
    run(g, 60 * 40, i => { const t = i / 60; Object.assign(p, { x: a.x0 + 330 + Math.cos(t * .5) * 200, y: (a.y0 + a.y1) / 2 + Math.sin(t * .7) * 150 }); if (g.den) return; shut ||= gate.seal && gate.shut === 1; const f = boss(g); if (f) f.hp = f.maxHp; if (f && !(f.enter > 0) && !(f.hid > 0)) far = Math.max(far, a.x0 - f.x, f.x - a.x1, a.y0 - f.y, f.y - a.y1); });
    const f = boss(g); assert.equal(f?.kind, who); assert.ok(shut, who + ': puerta'); assert.ok(far < 30, `${who} ${side}: se sale ${far}`); assert.equal(g.bossOf[g.here], 0);
    if (g.den) continue; Object.assign(f, { ward: 0, hid: 0, sleeps: false, enter: 0, morph: 0, closed: false, shy: false, dull: 0 }); let beaten = null; run(g, 1); for (let i = 0; i < 400 && boss(g); i++) run(g, 30, () => { for (const o of g.foes) if (!o.gone) strike(g, o, 1e9, 'nova'); beaten ||= g.events.find(e => e.type === 'beaten'); });
    assert.ok(!boss(g), who + ' no cae'); assert.ok(beaten?.hidden ?? true); assert.equal(g.bossOf[g.here], 0); assert.equal(g.portals.length, 0); run(g, 30); assert.ok(!gate.seal && gate.open, who + ': no se abre'); assert.ok(g.items.some(o => o.kind === SECRET.spoils) || g.secrets > 0);
  }
});
