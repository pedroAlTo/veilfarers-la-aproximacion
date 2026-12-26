// The Hive Queen, boss of the Amber Combs. Her whole body can be hurt, but only while none of her bees is alive.
// By turns: she charges rays in her eyes and lets go of them; then her honeycombs open and a wave of small bees comes out.
// While one of them lives a dome covers her, and she beats the ceiling until it rains honey. Its light is in draw/queen-show.js. Her bees are of four kinds, each with its own ways (QUEEN.breeds).
import { QUEEN, DOME, LANE } from '../data/index.js';
import { ground } from './lane-map.js';
import { emit, clamp } from './game.js';
import { domeOf, turnDome } from './ward.js';
import { CY, HALF, fire, add, strikeShip } from './lane.js';
const Q = QUEEN, ease = u => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u;
// From a point of her picture to the world. She looks to the left, and her picture to the right.
const spot = (f, [x, y]) => ({ x: f.x - (x - Q.pic[0] / 2) * Q.k, y: f.y + (y - Q.pic[1] / 2) * Q.k });
const inside = (f, x, y, more = 0) => ((x - f.x) / (Q.size[0] * .42 + more)) ** 2 + ((y - f.y - 6) / (Q.size[1] * .36 + more)) ** 2 < 1;
const bees = g => g.foes.filter(o => o.role === 'bee' && !o.gone).length;
const swarm = (g, f) => { Object.assign(f, { s: 'hive', t0: 0, left: Q.bees + f.phase * 2, next: .8, hit: true, eye: null, lasers: null, due: false, warded: true }); emit(g, 'trial', { kind: f.kind }); };
export function createQueen({ bleed }) {
  return {
    make: f => Object.assign(f, { own: { size: Q.size }, s: 'open', t0: 0, eye: null, rain: [], bits: [], drips: [], rocks: [], turn: 0, dash: null, lane: null, wait: 1.6, warded: true, facing: Math.PI, tip: Q.size[0] / 2 }),
    // Shielded, shots break on the dome; what flies past it, towards a bee, goes on.
    meets(g, f, q) { if (f.warded) { const o = domeOf(f), x = q.x - o.x, y = q.y - o.y, d = Math.hypot(x, y); if (Math.abs(Math.atan2(Math.sin(Math.atan2(y, x) - o.a), Math.cos(Math.atan2(y, x) - o.a))) < DOME.half && d < o.r + q.r * .5 && d > o.r - 30) return true; } return inside(f, q.x, q.y, q.r * .5); },
    wound(g, f, dmg, q) { if (f.warded) { if (q.x != null) f.struck = { x: q.x, y: q.y }; return false; } const was = f.phase; bleed(g, f, dmg, q, [.66, .33]); if (f.phase !== was && !f.gone) { if (f.dash) f.due = true; else swarm(g, f); } return true; },
    think(g, f, dt) {
      const L = g.lane, p = g.player, home = L.x + g.view.w * Q.hold; if (f.dash) { honey(g, f, dt); charge(g, f, dt, home); return; } f.dir = -1; f.t0 += dt; f.wait -= dt; f.seat = f.seat ?? f.x; f.seat = f.seat > home ? Math.max(home, f.seat - 150 * dt) : home; f.x = f.seat; const here = f.seat <= home, roof = ground(g.world, f.x, -1);
      f.core = !f.warded; honey(g, f, dt); if (!here) return; if (!f.begun) { f.begun = true; swarm(g, f); return; } // She arrives covered: first, her bees.
      if (f.s === 'hive') {
        // She sinks, gathers strength and shoots up like a missile. When she hits the ceiling the hall shakes, and only then its honey and some rubble come down.
        const u = f.t0 % Q.beat / Q.beat, top = Math.max(CY - HALF, roof) + Q.size[1] * .42, low = Math.max(top + 150, CY + 20), y = u < .5 ? mix(top, low, ease(clamp((u - .1) / .4, 0, 1))) : u < .66 ? low + 16 * ease((u - .5) / .16) + 2.5 * Math.sin(f.t * 70) : u < .71 ? mix(low + 16, top, ((u - .66) / .05) ** 1.6) : top; f.y += clamp(y - f.y, -2600 * dt, 420 * dt); f.shoot = u > .66 && u < .73;
        if (u < .5) f.hit = f.sprung = false; else if (u > .66 && !f.sprung) { f.sprung = true; if (!f.hit) emit(g, 'lash'); } if (u > .71 && !f.hit && f.y - top < 6) { f.hit = true; emit(g, 'slam', { x: f.x, y: f.y - Q.size[1] * .42 }); shed(g, f); for (let i = 0; i < Q.rubble.n; i++) rock(g, f, i ? null : g.player.x); }
        if (f.left > 0 && (f.next -= dt) <= 0) { const o = spot(f, Q.combs[f.left % Q.combs.length]); f.next = .2; f.left--; hatch(g, BREEDS[f.left % 4], o, { vx: -60 - g.rng() * 120, vy: (g.rng() - .5) * 260 }); emit(g, 'burst', { x: o.x, y: o.y, r: 12, look: 'orange' }); }
        f.plates = Q.combs.map((c, i) => ({ ...spot(f, c), u: f.left > 0 ? .5 + .5 * Math.sin(f.t * 9 + i) : 0 })); turnDome(g, f, dt);
        if (f.left <= 0 && !bees(g)) { Object.assign(f, { s: 'open', t0: 0, warded: false, wait: 1.2, plates: null, shoot: false }); if (f.phase > 1) f.turn = 3; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } return;
      }
      f.y += clamp(clamp(p.y, CY - HALF + 100, CY + HALF - 100) + Math.sin(f.t * 1.1) * 16 - f.y, -(f.eye == null ? 62 : 14) * dt, (f.eye == null ? 62 : 14) * dt);
      if (f.eye != null) { rays(g, f, dt); return; }
      if (f.t0 > Q.open) { swarm(g, f); return; } if (f.wait > 0) return; const n = f.turn++ % 4;
      if (n === 0 || n === 2) { f.eye = 0; f.lit = false; emit(g, 'warn'); } else if (n === 3 && f.phase > 1) { f.dash = { s: 'wind', n: -1, t: 0, dir: -1, y: row(p) }; emit(g, 'warn'); }
      else { const o = spot(f, Q.gun), a = Math.atan2(p.y - o.y, p.x - o.x); for (let i = -2; i < 3; i++) fire(g, o.x, o.y, a + i * .2, 165, 4); f.wait = 1.3; }
    },
    bumps: (f, p) => inside(f, p.x, p.y, 6),
  };
}
// Her charge. She leaves the screen by the left, and then crosses the whole of it at full speed: from the left, from the right, from the left and from the right again. The row she is going to take lights up first.
// In her last phase the ceiling falls to pieces meanwhile.
const row = p => clamp(p.y, CY - HALF + 66, CY + HALF - 66);
function charge(g, f, dt, home) {
  const C = Q.charge, L = g.lane, p = g.player, d = f.dash, out = g.view.w + Q.size[0] * .6; d.t += dt * (p.mire > 0 && (d.s === 'wind' || d.s === 'warn') ? Q.honey.slow : 1); /* a ship covered in honey gets the time that the honey takes from it */ f.lane = null; const next = (s, o) => Object.assign(d, { s, t: 0, ...o });
  if (f.phase > 2 && d.s !== 'back' && (f.fall = (f.fall ?? .3) - dt) <= 0) { f.fall = Q.rubble.every; rock(g, f, g.rng() < .4 ? p.x + (g.rng() - .5) * 120 : null); }
  if (d.s === 'wind') { const u = Math.min(1, d.t / C.wind); f.dir = -1; f.y += clamp(d.y - f.y, -260 * dt, 260 * dt); f.x = home + 46 * ease(u); f.lane = { y: d.y, from: 1, u, near: f.x - 190 }; if (u >= 1) { emit(g, 'lash'); next('fly'); } }
  else if (d.s === 'warn') { f.x = L.x + d.from * out; f.y = d.y; f.dir = -d.from; f.lane = { y: d.y, from: d.from, u: Math.min(1, d.t / C.warn) }; if (d.t > C.warn) { emit(g, 'lash'); if (f.phase > 2) emit(g, 'slam', { x: L.x + (g.rng() - .5) * g.view.w, y: CY - HALF + 10 }); next('fly'); } }
  else if (d.s === 'fly') { f.x += f.dir * C.v * dt; f.y = d.y; if ((f.x - L.x) * f.dir > out) { const n = d.n + 1; if (n < C.from.length) { next('warn', { n, from: C.from[n], y: row(p) }); emit(g, 'warn'); } else { f.x = L.x + out; f.y = CY; next('back'); } } }
  else { const u = Math.min(1, d.t / C.back); f.dir = -1; f.x = mix(L.x + out, home, 1 - (1 - u) ** 2); if (u >= 1) { f.seat = home; f.dash = f.lane = null; f.wait = .9; if (f.due) swarm(g, f); } }
}
// A piece of the ceiling. Its dust falls first.
function rock(g, f, x) { const R = Q.rubble, L = g.lane; x = clamp(x ?? L.x + (g.rng() * 1.7 - .95) * g.view.w, L.x - g.view.w + 30, L.x + g.view.w - 30); f.rocks.push({ id: g.rng() < .6 ? 'panal' : 'arco', x, y: ground(g.world, x, -1), r: mix(R.r[0], R.r[1], g.rng()), v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * 7, wait: R.wait * (.8 + g.rng() * .7) }); }
// Two rays, one from each eye. They look for the ship, stop looking, and burn. From her second phase on they open like scissors.
function rays(g, f, dt) {
  const p = g.player, R = Q.laser, eyes = Q.eyes.map(e => spot(f, e)); f.eye += dt; if (f.eye < R.lock) { const want = Math.atan2(p.y - eyes[0].y, Math.min(-60, p.x - eyes[0].x)), d = Math.atan2(Math.sin(want - (f.a ?? want)), Math.cos(want - (f.a ?? want))); f.a = f.eye < .1 || f.a == null ? want : f.a + clamp(d, -1.6 * dt, 1.6 * dt); }
  const on = f.eye > R.load, v = on ? (f.eye - R.load) / R.burn : 0; if (on && !f.lit) { f.lit = true; emit(g, 'ray'); } f.lasers = eyes.map((e, i) => ({ ...e, a: f.a + (i ? 1 : -1) * (f.phase > 1 ? R.wide * v : 0), on, u: Math.min(1, f.eye / R.load), lock: f.eye > R.lock, len: R.len }));
  if (on) for (const q of f.lasers) { const dx = p.x - q.x, dy = p.y - q.y, l = dx * Math.cos(q.a) + dy * Math.sin(q.a); if (l > 0 && l < q.len && Math.abs(dy * Math.cos(q.a) - dx * Math.sin(q.a)) < R.half + 7) strikeShip(g, LANE.hit.strong, 'eyes'); } if (f.eye > R.load + R.burn) { f.eye = f.lasers = null; f.wait = R.rest; }
}
// The honey, as in the author's kit «Lluvia de miel»: each blow brings six drops of six kinds out of the ceiling, and pieces of honeycomb that only fall.
// A drop swells, stretches and comes loose. Its bulb takes no life: it leaves the ship covered in honey, very slow for a while. A second one starts the time again, it does not slow it more.
const KINDS = ['ambar', 'espiral', 'gema', 'doble', 'hilo', 'esfera'], BITS = ['panal', 'arco', 'astilla', 'cera'], hash = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
function shed(g, f) {
  const H = Q.honey, L = g.lane, p = g.player, from = L.x - g.view.w * .9, to = f.x - Q.size[0] * .42, lanes = H.lanes.map(u => from + (to - from) * u), turn = f.blow = (f.blow || 0) + 1, here = clamp(p.x, from, to); let near = 0; lanes.forEach((x, i) => { if (Math.abs(x - here) < Math.abs(lanes[near] - here)) near = i; }); lanes[near] = here;
  lanes.forEach((x, i) => { const k = (i + turn) % 6; f.rain.push({ id: KINDS[k], x, y: ground(g.world, x, -1), r: H.r[k], v: 30, t: 0, wait: H.wait[i], delay: H.wait[i] }); });
  for (let i = 0; i < 24; i++) { const u = n => hash(turn * 97 + i * 7 + n) - .5, x = i < 8 ? f.x + u(1) * 230 : lanes[i % 6] + u(1) * 70; f.bits.push({ id: BITS[i % 4], x, y: ground(g.world, x, -1), vx: u(2) * 170, vy: u(3) * 80, a: u(4) * 6.28, va: u(5) * 12, size: 7 + (u(6) + .5) * 13, t: -(u(7) + .5) * .22 }); }
}
function honey(g, f, dt) {
  const H = Q.honey, p = g.player, go = g.lane.scroll * dt; for (const list of [f.rain, f.bits, f.drips]) for (const o of list) o.x += go;
  for (const o of f.bits) { if ((o.t += dt) < 0) continue; o.vy += H.g * 1.2 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.va * dt; if (o.t > 2.6 || o.y > ground(g.world, o.x, 1) + o.size * .4) o.gone = true; }
  for (const o of f.rocks) {
    o.x += go; if ((o.wait -= dt) > 0) continue; o.v += Q.rubble.g * dt; o.y += o.v * dt; o.a += o.va * dt; const hit = Math.hypot(o.x - p.x, o.y - p.y) < o.r + 7 && !(g.lane.down > 0);
    if (hit) strikeShip(g, LANE.hit.normal, 'rock'); if (hit || o.y + o.r * .6 > ground(g.world, o.x, 1)) { o.gone = true; emit(g, 'crumble', { x: o.x, y: o.y }); }
  }
  for (const o of f.drips) { o.t += dt; if (o.vx != null) { o.vy += H.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; } if (o.t > o.life) o.gone = true; }
  for (const o of f.rain) {
    if ((o.wait -= dt) > 0) { o.y = ground(g.world, o.x, -1); continue; } if (!o.t) o.y += o.r * 1.9; o.t += dt; o.v += H.g * dt; o.y += o.v * dt; const low = ground(g.world, o.x, 1), hit = Math.hypot(o.x - p.x, o.y - p.y) < o.r + 9 && !(g.lane.down > 0); if (!hit && o.y + o.r < low) continue;
    o.gone = true; if (hit) { p.mire = H.secs; p.mired = H.secs; } f.drips.push({ id: hit ? 'impacto' : 'suelo', x: hit ? p.x : o.x, y: hit ? p.y : low, t: 0, life: hit ? .39 : .57, k: o.r / 71 }); for (let j = 0; j < 4; j++) f.drips.push({ id: 'perlas', x: o.x, y: o.y, t: 0, life: .39, k: .12 + j * .012, vx: (j - 1.5) * 90, vy: -120 + Math.sin(j * 4) * 66 }); emit(g, 'splash', { x: o.x, y: o.y, hit });
  }
  for (const k of ['rain', 'bits', 'drips', 'rocks']) if (f[k].some(o => o.gone)) f[k] = f[k].filter(o => !o.gone);
}
const BREEDS = Object.keys(Q.breeds), hatch = (g, breed, o, more) => { const f = add(g, 'bee', o.x, o.y, { breed, ...more }); f.hp = f.maxHp *= Q.breeds[breed].hp; };
// The forager lets go of the honey it was carrying.
export function spill(g, f) { const b = g.lane.boss; if (f.breed === 'recolectora' && b?.rain) b.rain.push({ id: 'hilo', x: f.x, y: f.y, r: 12, v: -40, t: .01, wait: 0, delay: 1 }); }
// A bee: it goes after the ship, and never leaves.
export function bee(g, f, dt, s) {
  s = Q.breeds[f.breed] || s; const p = g.player; if (s.dash) { f.rush = (f.rush ?? s.every) - dt; if (f.rush < 0) { if (f.rush + dt >= 0) { const a = Math.atan2(p.y - f.y, p.x - f.x); f.vx = Math.cos(a) * s.dash; f.vy = Math.sin(a) * s.dash; } if (f.rush < -.7) f.rush = s.every; } else if (f.rush < .55) { f.vx *= .86; f.vy *= .86; f.dir = p.x > f.x ? 1 : -1; } if (f.rush < .55) return move(g, f, dt); }
  const k = Math.atan2(p.y + 14 * Math.sin(f.t * 2 + f.seed) - f.y, p.x + 14 * Math.cos(f.t * 1.7 + f.seed) - f.x), v = f.t < .5 ? 0 : s.v, q = Math.min(1, dt * (s.turn || 2.4)); if (v) { f.vx += (Math.cos(k) * v - f.vx) * q; f.vy += (Math.sin(k) * v - f.vy) * q; } f.dir = f.vx > 0 ? 1 : -1; move(g, f, dt);
}
function move(g, f, dt) {
  f.x = clamp(f.x + f.vx * dt, g.lane.x - g.view.w * .95, g.lane.x + g.view.w * .95); f.y = clamp(f.y + f.vy * dt, ground(g.world, f.x, -1) + 12, ground(g.world, f.x, 1) - 12);
}
