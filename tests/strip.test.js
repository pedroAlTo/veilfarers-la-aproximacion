// The four side stages that are one drawing from end to end (the ice, the forge, the hive and the scrapyard): their way, and the hook and the magnet of the last one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats } from '../src/rules/game.js';
import { STAGE, SCRIPT, LANE, MACHINES, STRIP, STRIPS, CLAW, MAGNET, THEMES } from '../src/data/index.js';
import { LANE_X, TILE, MID, MAP_W, solidAt, boxHits } from '../src/rules/world.js';
import { ground, surface } from '../src/rules/lane-map.js';
import { strip } from '../src/rules/strip.js';
import { along, jaw, magnetAt, magnetic, clawed } from '../src/rules/lane-claws.js';
import { CY, HALF } from '../src/rules/lane.js';
const X0 = LANE_X * TILE, FOUR = THEMES.filter(t => t.strip), line0 = l => l.length, enter = (o = {}) => { const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '01', ...o }); g.pending = []; return g; };
// An empty stretch of the scrapyard with a hook `side`, and the ship in the middle of the way, before it. The scroll goes on.
const face = (side = -1, seed = 5) => { const g = enter({ seed }), w = g.world, o = w.claws.find(q => q.side === side && q.x > X0 + 1200); g.lane.next = SCRIPT.length; w.machines.length = w.magnets.length = w.cores.length = w.gates.length = 0; w.claws = [o]; g.lane.x = o.x + 160; g.player.x = o.x - 150; g.player.y = CY; o.ready = 0; step(g, {}); return { g, o, p: g.player }; };
const until = (g, o, s, ask = {}, most = 6) => { for (let i = 0; i < most * 60 && o.s !== s; i++) step(g, typeof ask === 'function' ? ask() : ask); return o.s === s; };
// The ship stands still in front of the hook until it is caught.
const caught = (side, seed) => { const all = face(side, seed), { g, o } = all; g.lane.guard = 1; assert.ok(until(g, o, 'hold'), 'a quien no se mueve lo atrapa'); return all; };

test('las nueve fases en tira son un solo dibujo: el suelo y el techo del autor, con sitio siempre y la sala del jefe despejada', () => {
  assert.deepEqual(FOUR.map(t => t.id), ['01', '05', '06', '07', '09', '10', '11', 'trench', '12']); for (const t of FOUR) { const T = STRIPS[t.art]; assert.ok(T.rows.length >= 12, 'los tramos del autor'); for (const k of ['presses', 'isles', 'heat']) assert.ok(!{ ...MACHINES, ...t.has }[k], `${t.art}: ${k} se dibuja con los módulos de antes`); for (const [n, p] of Object.entries(T.parts)) { assert.equal(atob(p.out).length, Math.ceil(p.w / 4), n); assert.equal(atob(p.thin).length, Math.ceil(atob(p.out).length / 8), n); }
    for (const seed of [1, 2, 3, 4, 5, 9]) { const { rows, line: [a, b], parts, thin } = strip(t.art, seed, 27); assert.ok(rows.length > 27); let hall = 1e9, room = 1e9; for (let c = 0; c < a.length; c++) { const free = HALF * 2 - a[c] - b[c]; if (c * 5 > LANE.stop * TILE - 480) hall = Math.min(hall, free); else room = Math.min(room, free); } assert.ok(room >= STRIP.room * STRIP.k - 6, `${t.art} ${seed} ${room}`); assert.ok(hall >= 330, `sala ${t.art} ${seed} ${hall}`); assert.ok(new Set(rows.map(o => o.ids.join())).size > 4, 'no se repite siempre lo mismo');
      for (const s of [0, 1]) { assert.ok(parts[s].every(o => T.parts[o.n] && o.w > 0 && o.d <= T.parts[o.n].h * o.w / T.parts[o.n].w + 12), 'nadie asoma más de lo que mide'); assert.equal(thin[s].length, line0(a)); } } }
  assert.notDeepEqual(strip('01', 1, 27).rows[3], strip('01', 2, 27).rows[3]);
});
test('lo sólido es el perfil: nada flota, y suelo y techo son macizos hasta el borde', () => {
  for (const t of FOUR) { const w = enter({ theme: t.id }).world, [a, b] = w.lane.line; assert.ok(w.lane.isles.every(o => o.float), 'ninguna pieza suelta del juego de antes'); w.lane.isles.length = 0; for (const i of w.hp.keys()) if (i % MAP_W >= LANE_X) w.tiles[i] = 0; for (let x = X0 + 7; x < X0 + LANE.stop * TILE; x += 45) { const c = Math.floor((x - X0) / 5); assert.ok(Math.abs(ground(w, x, -1) - (CY - HALF + a[c])) < 9 && Math.abs(ground(w, x, 1) - (CY + HALF - b[c])) < 9, `${t.art} ${x}`); assert.ok(Math.abs(ground(w, x, 1) - surface(w, x, 1)) < 9); } }
});
test('los muros cierran el paso y caen a disparos', () => {
  for (const t of FOUR.filter(t => t.has.walls || t.has.blocks)) for (const seed of [1, 2, 3, 4, 5, 6]) { const g = enter({ theme: t.id, seed }), w = g.world; assert.ok(w.growths.length >= 2, t.art + seed);
    for (const x of w.growths) { const tx = Math.floor(x / TILE / 2) * 2, open = []; for (let y = CY - HALF + 8; y < CY + HALF; y += 16) if (![0, 1, 2, 3, 4, 5, 6, 7].some(k => solidAt(w, (tx + k + .5) * TILE, y))) open.push(y); assert.deepEqual(open, [], `${t.art} ${seed}: el muro cierra`); } }
  const g = enter(), w = g.world, [i, first] = [...w.bales].find(([k, v]) => k === v && Math.floor(k / MAP_W) === MID - 1); assert.ok(w.bales.size > 10 && i === first); assert.equal(w.bales.get(first + 2), first); step(g, {}); g.shots.push({ id: 'lane', kind: 'pulse', x: (first % MAP_W + 1) * TILE, y: (Math.floor(first / MAP_W) + 1) * TILE, vx: 1, vy: 0, r: 4, dmg: 1e6, pierce: 0 }); g.lane.x = (first % MAP_W) * TILE; g.player.x = g.lane.x - 200; g.lane.next = SCRIPT.length; step(g, {}); assert.equal(w.tiles[first], 0); assert.equal(w.tiles[first + 3], 0, 'la bala cae entera'); assert.ok(!w.bales.has(first));
});
test('en el desguace hay ganchos en el suelo y en el techo, bien asentados, e imanes que dejan paso por debajo', () => {
  for (const seed of [1, 2, 3, 4, 5, 6]) { const w = enter({ seed }).world; assert.ok(w.claws.length >= 6 && w.magnets.length >= 4, `${seed}`); assert.ok(w.claws.some(o => o.side > 0) && w.claws.some(o => o.side < 0)); for (const o of w.claws) assert.ok(solidAt(w, o.x, o.y + o.side * 8) && !solidAt(w, o.x, o.y - o.side * 40), 'pegado a la pared'); for (const o of w.magnets) { assert.ok(solidAt(w, o.x, o.y - 6)); for (const u of [-40, 0, 40]) assert.ok(surface(w, o.x + u, 1) - o.y - o.low - MAGNET.high >= MAGNET.free - 8); } }
  assert.equal(enter({ theme: '09' }).world.claws.length, 0);
});
test('el gancho avisa, deja de apuntar y sale recto: quien se aparta lo esquiva', () => {
  for (const side of [-1, 1]) { const { g, o, p } = face(side); assert.ok(until(g, o, 'aim', {}, 3)); let a = null, warned = 0; while (o.s === 'aim') { if (o.t > CLAW.aim - CLAW.lock + .02) { a ??= o.a; assert.equal(o.a, a, 'fijado'); } warned++; step(g, { x: o.t > CLAW.aim - CLAW.lock ? 1 : 0, y: 0 }); } assert.ok(warned >= CLAW.aim * 59); assert.equal(o.s, 'fly'); assert.ok(until(g, o, 'reel', { x: 1, y: 0 }, 3)); assert.ok(!g.lane.caught && p.hull === stats(g).hull); assert.ok(until(g, o, 'rest', { x: 1 }, 5)); }
});
test('el golpe no hace daño ni toca el escudo, pero deja la nave torpe y se la lleva a su pared', () => {
  for (const side of [-1, 1]) { const { g, o, p } = caught(side); assert.equal(g.lane.caught, o); assert.equal(p.hull, stats(g).hull); assert.equal(g.lane.guard, 1, 'el escudo sigue'); const y = p.y, x = p.x - g.lane.x; for (let i = 0; i < 30; i++) step(g, { x: 0, y: 0 }); assert.ok((p.y - y) * side > 8, 'hacia donde salió'); const [u, v] = jaw(o); assert.ok(Math.hypot(u - p.x, v - p.y) < 6, 'la pinza va con la nave'); assert.ok(Math.abs(p.x - g.lane.x - x) < 60);
    // Nobody resists: it ends against the wall, that takes the whole shield, and it lets go.
    let struck = 0, t = 0; for (; t < 6 && g.lane.caught; t += 1 / 60) { step(g, {}); struck += g.events.filter(e => e.type === 'shield' || e.type === 'hull').length; } assert.ok(t < 4.5 && struck === 1 && g.lane.guard < 1, `${side} ${t} ${struck}`); assert.ok(Math.abs(p.y - o.y) < 60, 'contra su pared'); }
  // Without a shield, that costs the ship.
  const { g, p } = caught(-1); g.lane.guard = 0; g.lane.back = 99; p.inv = 0; const n = g.lane.lives; for (let i = 0; i < 60 * 6 && g.lane.lives === n; i++) step(g, {}); assert.equal(g.lane.lives, n - 1); assert.equal(g.lane.caught, null, 'al morir la suelta');
});
test('empujando al lado contrario se aguanta, cediendo poco a poco, y al poco tiempo suelta', () => {
  for (const side of [-1, 1]) { const { g, o, p } = caught(side), y = p.y, away = () => { const dx = p.x - o.x, dy = p.y - o.y, l = Math.hypot(dx, dy); return { x: dx / l, y: dy / l }; }; let t = 0; const near = Math.abs(p.y - o.y); while (g.lane.caught && t < 6) { step(g, away()); t += 1 / 60; } assert.ok(t > CLAW.free * .9 && t < CLAW.free * 1.4, String(t)); const lost = near - Math.abs(p.y - o.y); assert.ok(lost > 2 && lost < 70, `cede poco: ${lost}`); assert.equal(p.hull, stats(g).hull); assert.equal(o.s, 'reel'); assert.ok(g.lane.spare > 1, 'un respiro antes del siguiente'); }
  // Pushing sideways, or giving up halfway, is not enough.
  const { g, o } = caught(-1); for (let i = 0; i < 40; i++) step(g, { x: 0, y: 1 }); const was = o.strain; assert.ok(was > .2); for (let i = 0; i < 20; i++) step(g, {}); assert.ok(o.strain < was);
});
test('quien está atrapado apenas puede moverse, y el imán golpea a quien toca y para los disparos', () => {
  const { g, p } = caught(1), x = p.x; for (let i = 0; i < 30; i++) step(g, { x: 1, y: 0 }); const slow = p.x - x, { g: h, p: q } = face(1); h.world.claws = []; const x1 = q.x; for (let i = 0; i < 30; i++) step(h, { x: 1, y: 0 }); assert.ok(slow < (q.x - x1) * .75, `${slow} ${q.x - x1}`);
  const m = enter(), w = m.world, o = w.magnets[1]; m.lane.next = SCRIPT.length; w.machines.length = w.claws.length = 0; m.lane.guard = 0; m.lane.back = 99; let low = -1e9, high = 1e9; for (let t = 0; t < MAGNET.cycle; t += .1) { m.lane.t = t; low = Math.max(low, magnetAt(m, o)); high = Math.min(high, magnetAt(m, o)); } assert.equal(high, o.y); assert.ok(Math.abs(low - o.y - o.low) < 2 && o.low >= 90); m.lane.x = o.x + 100; m.player.x = o.x; m.lane.t = 3 - o.phase + MAGNET.cycle * 2; m.player.y = magnetAt(m, o) + 30; m.player.inv = 0; assert.ok(magnetic(m, m.player.x, m.player.y)); step(m, {}); const share = 1 - m.player.hull / stats(m).hull; assert.ok(share > 0 && share < .9, `un golpe normal ${share}`); assert.ok(!magnetic(m, o.x, magnetAt(m, o) + MAGNET.high + 30) && !boxHits(w, o.x, magnetAt(m, o) + MAGNET.high + 40, 17, 6), 'debajo se pasa');
  const shot = (x, y) => { m.shots.length = 0; m.shots.push({ id: 'lane', kind: 'pulse', x, y, vx: 1, vy: 0, r: 4, dmg: 9, pierce: 0 }); const s = m.shots[0]; step(m, {}); return s.gone; }; assert.ok(shot(o.x, magnetAt(m, o) + 25)); const c = caught(1); assert.equal(clawed(c.g, ...jaw(c.o)), false, 'quien está dentro puede disparar'); assert.ok(along(c.o, 0).every(Number.isFinite));
});
