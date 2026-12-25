// How the bosses behave: how they come in, wake, change their body, call their own waves and choose what to do next.
// Each act is a small plan with a warning, a blow and a rest. What each boss uses is in data/bosses.js.
import { turnDome } from './ward.js';
import { BOSSES, MODULAR, FIGHT, FOES, HANGAR } from '../data/index.js';
import { arena, TILE, MAP_W, MID, SOLID, CRACKED, EMPTY, boxHits, clearTile, within } from './world.js';
import { spawn, emit, aim, bullet, clamp, phase, stats, maul, grade, shard } from './game.js';
import { partsOf } from './weakness.js';
import { board, mouthOf } from './hold.js';
const who = g => g.mark || g.player, mid = f => { const a = arena(f.region); return [(a.x0 + a.x1) / 2, MID * TILE]; };
// Towards a point, with weight: it speeds up, drifts and brakes. Returns how far it is.
export function go(f, x, y, v, dt, grip = 2.6) { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy) || 1, k = v * Math.min(1, d / 80), q = Math.min(1, dt * grip); f.mx = (f.mx || 0) + (dx / d * k - (f.mx || 0)) * q; f.my = (f.my || 0) + (dy / d * k - (f.my || 0)) * q; f.x += f.mx * dt; f.y += f.my * dt; return d; }
const inside = (f, m = 205) => { const a = arena(f.region); f.x = clamp(f.x, a.x0 + m, a.x1 - m); f.y = clamp(f.y, a.y0 + 105, a.y1 - 105); }, face = (g, f) => { f.dir = Math.sign(who(g).x - f.x) || f.dir; };
const zone = (g, x, y, r, warn, look = 'bolt', dmg = 20) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
const ray = (g, f, a, va, len, warn, life, o = {}) => { const r = { by: f, a, va, len, warn, life: warn + life, t: 0, h: 7, look: 'rose', ...o }; g.rays.push(r); return r; };
const ring = (g, f, n, v, gap, look = 'veil', turn = f.t) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) if ((i - hole + n) % n >= gap) bullet(g, f.x, f.y, turn + i / n * 6.2832, v, 4, look); };
const every = (a, id, gap, t = a.t) => { if (t < (a[id] ?? 0)) return false; a[id] = t + gap; return true; };

// ── Its own waves ──────────────────────────────────────────────────────────────────────────
export function call(g, f, more = 0) {
  const w = (BOSSES[f.kind] || MODULAR[f.kind])?.wave; if (!w) return 0; const alive = g.foes.filter(o => o.called === f.id && !o.gone).length, n = Math.min(w.n + Math.min(3, Math.floor(grade(g) / 2)) + more, FIGHT.most - alive), kind = w.who[(f.calls = (f.calls || 0) + 1) % w.who.length], p = who(g), W = g.view.w + 24; if (n <= 0) return 0; let made = 0;
  const put = (x, y, o = {}) => { if (within(f.region, x, y, 30) && !boxHits(g.world, x, y, 9, 9)) { spawn(g, kind, x, y, { plain: true, called: f.id, dir: Math.sign(p.x - x) || 1, a: Math.atan2(p.y - y, p.x - x), ...o }); made++; } };
  const side = Math.sign(p.x - f.x) || 1; for (let i = 0; i < n; i++) {
    if (w.how === 'pincer') for (const q of [-1, 1]) put(p.x + q * (W + i * 26), p.y + (i - (n - 1) / 2) * 44, { wave: 16 }); else if (w.how === 'stream') put(f.x - f.dir * (30 + i * 16), f.y + (i - (n - 1) / 2) * 24);
    else if (w.how === 'wall') { if (i !== Math.floor(n / 2) || n < 4) put(p.x + side * W, p.y + (i - (n - 1) / 2) * 58); } else { const a = i / n * 6.2832 + f.t; put(p.x + Math.cos(a) * 290, p.y + Math.sin(a) * 230); }
  }
  if (made) emit(g, 'called', { kind, x: f.x, y: f.y }); return made;
}
// When a boss arrives, everything that was in the way leaves.
export function clearField(g, f) { const a = arena(f.region); for (const o of g.foes) if (o !== f && !o.gone && !FOES[o.kind].boss && !FOES[o.kind].lone && (!FOES[o.kind].fixed || o.x > a.x0 - 60)) { o.gone = true; if (FOES[o.kind].xp) shard(g, o.x, o.y, FOES[o.kind].xp); if (Math.abs(o.x - g.player.x) < g.view.w && Math.abs(o.y - g.player.y) < g.view.h) emit(g, 'boom', { x: o.x, y: o.y, r: 6, kind: o.kind }); } g.bullets.length = g.lashes.length = g.zones.length = 0; if (g.event) g.event.t = Math.max(g.event.t, g.event.life); }

// ── The shelters of the breath ─────────────────────────────────────────────────────────────
// Eight tiles by five: thick walls, a hollow for one ship, and an entrance of loose debris on the side away from the boss.
const WIDE = 8, TALL = 5;
export function shelter(g, f, tx, ty, side) {
  const w = g.world, s = { side, tiles: [], gate: [], x0: 1e9, x1: 0, y0: 1e9, y1: 0 }; for (let y = 0; y < TALL; y++) for (let x = 0; x < WIDE; x++) {
    const u = side > 0 ? x : WIDE - 1 - x, i = (ty + y) * MAP_W + tx + x, rim = y === 0 || y === TALL - 1; if (rim && (u === 0 || u === WIDE - 1)) continue; const loose = !rim && u >= WIDE - 2, hollow = !rim && u > 1 && !loose;
    if (hollow) { s.x0 = Math.min(s.x0, (tx + x) * TILE); s.x1 = Math.max(s.x1, (tx + x + 1) * TILE); s.y0 = Math.min(s.y0, (ty + y) * TILE); s.y1 = Math.max(s.y1, (ty + y + 1) * TILE); continue; }
    w.tiles[i] = loose ? CRACKED : SOLID; if (loose) { w.hp.set(i, 20); s.gate.push(i); } s.tiles.push(i); w.changed.push(i);
  }
  s.gx = (side > 0 ? tx + WIDE : tx) * TILE; s.cy = (ty + TALL / 2) * TILE; w.version++; const p = g.player, x0 = tx * TILE - 18, x1 = (tx + WIDE) * TILE + 18; if (p.x > x0 && p.x < x1 && p.y > ty * TILE - 10 && p.y < (ty + TALL) * TILE + 10) p.x = side > 0 ? x1 + 4 : x0 - 4; emit(g, 'fell', { x: (tx + WIDE / 2) * TILE, y: s.cy }); return s;
}
const room = (g, tx, ty) => { for (let y = -1; y <= TALL; y++) for (let x = -2; x < WIDE + 2; x++) if (g.world.tiles[(ty + y) * MAP_W + tx + x] !== EMPTY) return false; return true; };
// Where debris can fall near the ship, away from `x`; it is marked on the floor before it lands.
export function debris(g, f, from, B) { const b = arena(f.region), p = g.player, spots = []; for (let i = 0; i < 120 && spots.length < B.spots; i++) { const k = 1 + i / 30, x = clamp(p.x + (g.rng() - .5) * 420 * k, b.x0 + 110, b.x1 - 110), y = clamp(p.y + (spots.length ? 1 : -1) * (50 + g.rng() * 100 * k), b.y0 + 70, b.y1 - 70), tx = Math.round(x / TILE) - WIDE / 2, ty = Math.round(y / TILE) - 2; if ((x - from) * f.dir < 90 || spots.some(s => Math.abs(s[0] - tx) < 13 && Math.abs(s[1] - ty) < 9) || !room(g, tx, ty)) continue; spots.push([tx, ty]); for (const q of [-42, 0, 42]) zone(g, (tx + 4) * TILE + q, (ty + 2.5) * TILE, 34, B.fall - .4, 'rock', 14); } return spots; }
export function dropCover(g) { if (!g.cover) return; for (const s of g.cover.list) for (const i of s.tiles) if (g.world.tiles[i] !== EMPTY) { clearTile(g.world, i); if (i % 3 === 0) emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); } g.cover = null; }
export const covered = g => !!g.cover?.list.some(s => g.player.x > s.x0 - 8 && g.player.x < s.x1 + 8 && g.player.y > s.y0 - 2 && g.player.y < s.y1 + 2);
// The entrance falls whole as soon as one of its pieces breaks, or if the ship pushes long enough.
export function openGates(g, dt) { const p = g.player; for (const s of g.cover.list) { if (!s.gate.length) continue; const push = (p.x - s.gx) * s.side > 0 && Math.abs(p.x - s.gx) < 24 && Math.abs(p.y - s.cy) < 22 && p.dir === -s.side; s.push = push ? (s.push || 0) + dt : 0; if (s.push > .7 || s.gate.some(i => g.world.tiles[i] !== CRACKED)) { for (const i of s.gate) if (g.world.tiles[i] === CRACKED) { clearTile(g.world, i); emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); } s.gate = []; } } }

// ── What they can do ───────────────────────────────────────────────────────────────────────
// Each act keeps its notes in `a` and returns true when it is over.
const dash = (rounds, v, trail) => (g, f, dt, a) => {
  const p = who(g), b = arena(f.region); a.left ??= typeof rounds === 'function' ? rounds(f) : rounds; a.s ??= 0;
  if (a.s === 0) { face(g, f); const side = p.x - f.x > 0 ? -1 : 1; go(f, clamp(p.x + side * 370, b.x0 + 205, b.x1 - 205), p.y, 290, dt, 4); inside(f); a.k = (a.k || 0) + dt; if (a.k > .9 && Math.abs(p.y - f.y) < 26 || a.k > 1.7) { a.s = 1; a.k = .75; a.d = f.dir; a.y = f.y; f.mx = f.my = 0; emit(g, 'warn'); } return false; }
  if (a.s === 1) { a.band = { y: f.y, dir: a.d, u: 1 - a.k / .75 }; f.x -= a.d * 34 * dt; if ((a.k -= dt) <= 0) { a.s = 2; a.x = f.x; a.band = null; emit(g, 'lash'); } return false; }
  f.x += a.d * v * dt; f.rush = .1; if (trail && Math.abs(f.x - a.x) > (a.n = a.n || 0)) { a.n += 62; zone(g, f.x - a.d * 120, f.y, 34, .45, 'rock', 16); } if (Math.abs(f.x - a.x) > 640 || f.x < b.x0 + 195 || f.x > b.x1 - 195) { inside(f, 195); a.s = 0; a.k = .2; a.n = 0; if (--a.left <= 0) { f.weary = 1.9; return true; } } return false;
};
const ACTS = {
  charge: dash(f => (f.phase || 1) > 2 ? 2 : 1, 560), ram: dash(f => (f.phase || 1), 500, true),
  // Curls up: nothing hurts it, and it throws back part of what hits it.
  coil(g, f, dt, a) { const p = who(g); f.ward = .1; face(g, f); go(f, p.x - f.dir * 320, p.y, 70, dt); inside(f); if (f.parry > 0 && every(a, 'back', .42)) { f.parry = 0; bullet(g, f.x + f.dir * 160, f.y, aim(g, f), 135, 4, 'veil'); } if (a.t < 3.2) return false; ring(g, f, 18, 120, 4); f.weary = 1.5; return true; },
  // Its tail (or its whips) sweeps the space in front.
  tail(g, f, dt, a) { if (!a.on) { a.on = true; face(g, f); const up = g.rng() < .5 ? 1 : -1, c = f.dir > 0 ? 0 : Math.PI; ray(g, f, c - up * f.dir * 1.15, up * f.dir * .95, 400, .8, 2.4); emit(g, 'warn'); } return a.t > 3.4; },
  whips(g, f, dt, a) { if (!a.on) { a.on = true; face(g, f); const c = f.dir > 0 ? 0 : Math.PI, up = g.rng() < .5 ? 1 : -1; for (let i = 0; i < 3; i++) ray(g, f, c + up * f.dir * (-1.5 + i * .75), up * f.dir * (.62 + i * .16), 430 - i * 30, .9 + i * .3, 2.1, { whip: true }); emit(g, 'warn'); } go(f, f.x, who(g).y, 40, dt); inside(f); if (a.t < 3.8) return false; f.weary = 1.2; return true; },
  brood(g, f, dt, a) { const p = who(g); go(f, p.x - f.dir * 360, p.y - 60, 80, dt); inside(f); if (a.t > .5 && !a.on) { a.on = true; for (let i = 0; i < 5; i++) spawn(g, 'spore', f.x + Math.cos(i * 1.2566) * 90, f.y + Math.sin(i * 1.2566) * 80, { a: aim(g, f) + (i - 2) * .55, plain: true, called: f.id }); } return a.t > 2; },
  // Flies over the ship and lets a row of bombs fall under it, once each way.
  carpet(g, f, dt, a) { const p = who(g), b = arena(f.region), top = clamp(p.y - 215, b.y0 + 105, b.y1 - 105); a.d ??= Math.sign(p.x - f.x) || 1; if (!a.on) { f.dir = a.d; if (go(f, clamp(p.x - a.d * 340, b.x0 + 205, b.x1 - 205), top, 230, dt, 4) < 40 || a.t > 2.2) { a.on = true; a.x = f.x; emit(g, 'warn'); } inside(f); return false; } f.dir = a.d; f.x += a.d * 210 * dt; f.y += (top - f.y) * Math.min(1, dt); if (every(a, 'drop', .2)) zone(g, f.x, clamp(p.y + (g.rng() - .5) * 170, b.y0 + 20, b.y1 - 20), 32, .95, 'rock', 20); if (Math.abs(f.x - a.x) < 600 && f.x > b.x0 + 195 && f.x < b.x1 - 195) return false; inside(f, 195); a.left = (a.left ?? 2) - 1; a.d *= -1; a.on = false; a.t = 0; return a.left <= 0; },
  // Opens its hangar and launches its fighters. It hardly moves meanwhile, and the ship can go in: what there is inside, in hold.js.
  hangar(g, f, dt, a) {
    const p = who(g), m = mouthOf(f); f.bay = .1; f.guard = false; if (!a.on) { a.on = true; face(g, f); emit(g, 'hangar', { x: m.x, y: m.y }); } if (a.t < 1) go(f, p.x - f.dir * 300, p.y - 15, 60, dt); inside(f); if (a.t > .6 && every(a, 'out', 2.1)) call(g, f);
    if (a.t > .5 && Math.hypot(g.player.x - m.x, g.player.y - m.y) < HANGAR.near) { board(g, f); return false; } return a.t > HANGAR.open;
  },
  // The bare reactor runs wild, and then it has to cool.
  overload(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 120, dt); if (a.t < 1) { f.glow = a.t; if (every(a, 'w', 9)) emit(g, 'warn'); return false; } f.glow = 1; if (every(a, 'fire', .16)) { a.turn = (a.turn || 0) + .33; for (let i = 0; i < 4; i++) bullet(g, f.x, f.y, a.turn + i * 1.5708, 104, 4); } if (a.t < 4.2) return false; f.glow = 0; f.weary = 3.2; return true; },
  // Its magnet drags the ship and the wrecks, and then throws them.
  magnet(g, f, dt, a) { g.pull = 74; const p = who(g); go(f, p.x - f.dir * 340, p.y, 40, dt); inside(f); if (!a.on) { a.on = true; emit(g, 'gravity'); } if (every(a, 'rock', .3)) { const q = g.rng() * 6.2832; zone(g, p.x + Math.cos(q) * 95 + (p.vx || 0) * .6, p.y + Math.sin(q) * 95, 27, 1, 'rock', 18); } if (a.t < 3.6) return false; g.pull = 0; ring(g, f, 26, 150, 5, 'ember'); emit(g, 'lash'); f.weary = 1.4; return true; },
  // Four arms turn like a wheel while the water pulls towards them.
  wheel(g, f, dt, a) { g.pull = a.t > 1 ? 40 : 0; if (!a.on) { a.on = true; const va = g.rng() < .5 ? .72 : -.72; for (let i = 0; i < 4; i++) ray(g, f, f.t + i * 1.5708, va, 390, 1.1, 3.6, { whip: true }); emit(g, 'warn'); } if (a.t < 4.8) return false; g.pull = 0; f.weary = 1.3; return true; },
  // Sinks into its own ink, out of reach, and comes out behind the ship.
  dive(g, f, dt, a) { const p = who(g), b = arena(f.region); g.pull = 0; if (a.t < 2) { f.hid = .1; if (!a.on) { a.on = true; emit(g, 'inked', { x: f.x, y: f.y }); } if (a.t > .7 && every(a, 'ink', .4)) zone(g, p.x + (p.vx || 0) * .7, p.y + (p.vy || 0) * .5, 34, .85, 'acid', 16); return false; } if (!a.out) { a.out = { x: clamp(p.x - p.dir * 300, b.x0 + 205, b.x1 - 205), y: clamp(p.y, b.y0 + 105, b.y1 - 105) }; zone(g, a.out.x, a.out.y, 120, .9, 'bolt', 26); } if (a.t < 2.9) { f.hid = .1; f.x = a.out.x; f.y = a.out.y; return false; } face(g, f); f.mx = f.my = 0; ring(g, f, 14, 118, 3); emit(g, 'jump', { x: f.x, y: f.y }); f.weary = 1.6; return true; },
  // Rings of blows close on the ship: out before the last one.
  squeeze(g, f, dt, a) { const p = who(g); if (!a.on) { a.on = true; a.x = p.x; a.y = p.y; [[150, 12, .8], [92, 8, 1.35]].forEach(([r, n, w]) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) if (i !== hole && (i + 1) % n !== hole) zone(g, a.x + Math.cos(i / n * 6.2832) * r, a.y + Math.sin(i / n * 6.2832) * r, 30, w); }); zone(g, a.x, a.y, 66, 2.1, 'bolt', 24); emit(g, 'warn'); } return a.t > 2.5; },
  // Jumps three times, and each time its light goes out to both sides.
  blink(g, f, dt, a) { const p = who(g), b = arena(f.region); if (every(a, 'jump', .95)) { a.n = (a.n || 0) + 1; if (a.n > 3) { f.weary = 1.7; return true; } emit(g, 'jump', { x: f.x, y: f.y }); const q = [[-1, -90], [1, 90], [-1, 0]][a.n - 1]; f.x = clamp(p.x + q[0] * p.dir * 330, b.x0 + 205, b.x1 - 205); f.y = clamp(p.y + q[1], b.y0 + 105, b.y1 - 105); f.mx = f.my = 0; face(g, f); emit(g, 'jump', { x: f.x, y: f.y }); for (const d of [-1, 1]) g.lashes.push({ y: f.y, h: 10, t: 0, warn: .7, life: 1.1, x: f.x + d * 90, dir: d, look: 'veil' }); emit(g, 'warn'); } return false; },
  prism(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 160, dt); if (a.t > .8 && !a.on) { a.on = true; const c = aim(g, f) + 1.05, va = g.rng() < .5 ? .4 : -.4; for (let i = 0; i < 3; i++) ray(g, f, c + i * 2.0944, va, 620, 1, 4, { look: ['rose', 'gold', 'cyan'][i] }); emit(g, 'warn'); } if (a.t < 5.9) return false; f.weary = 1.6; return true; },
  // The two hands of a clock.
  hands(g, f, dt, a) { const p = who(g); if (!a.on) { a.on = true; const c = aim(g, f) + 2; ray(g, f, c, .95, 370, 1, 5, { h: 9 }); ray(g, f, c + 1.6, .3, 560, 1, 5); emit(g, 'warn'); } go(f, f.x, p.y, 26, dt); inside(f); if (a.t < 6) return false; f.weary = 1.5; return true; },
  // Shots appear round the ship, stopped in time. Out through the gap before they move.
  stop(g, f, dt, a) { const p = who(g); if (every(a, 'ring', 1.7) && (a.n = (a.n || 0) + 1) < 3) { const n = 22, hole = Math.floor(g.rng() * n), R = 170; emit(g, 'gravity'); for (let i = 0; i < n; i++) if ((i - hole + n) % n > 5) { const q = i / n * 6.2832, b = bullet(g, p.x + Math.cos(q) * R, p.y + Math.sin(q) * R, 0, 0, 4, 'veil'); if (b) b.warp = 1.5 + (i % 2) * .25; } } go(f, p.x - f.dir * 340, p.y, 60, dt); inside(f); return a.t > 4; },
  volley(g, f, dt, a) { const list = partsOf(g, f); if (!list.length) return true; const p = who(g); go(f, p.x - f.dir * 350, p.y, 70, dt); inside(f); if (every(a, 'fire', .24)) { const o = list[(a.i = (a.i || 0) + 1) % list.length]; for (const q of [-.09, .09]) bullet(g, o.x, o.y, aim(g, o) + q, 150, 4); } return a.t > 2.6; },
  cross(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 170, dt); if (a.t > .9 && !a.on) { a.on = true; const c = aim(g, f) + .78; a.rays = [0, 1, 2, 3].map(i => ray(g, f, c + i * 1.5708, .42, 620, 1.1, 5.2, { look: 'gold', h: 9 })); emit(g, 'warn'); } if (a.on && !a.back && a.t > 4.6) { a.back = true; for (const r of a.rays) r.va *= -1; } if (a.t < 7.3) return false; f.weary = 2.2; return true; },
  // Falls in on itself, throws its light out, and has to cool down.
  flare(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 170, dt); if (a.t < 1.5) { g.pull = 70; f.glow = a.t / 1.5; if (!a.on) { a.on = true; emit(g, 'gravity'); } return false; } g.pull = 0; f.glow = 1; if (every(a, 'ring', .7) && (a.n = (a.n || 0) + 1) < 5) { ring(g, f, 28, 128, 6, 'ember', a.n * .11); emit(g, 'lash'); } if (a.t < 4.4) return false; f.glow = 0; f.weary = 4.2; return true; },
  // Two walls of blood close in, with one gap.
  walls(g, f, dt, a) { const p = who(g); if (every(a, 'wall', 1.9) && (a.n = (a.n || 0) + 1) < 4) { const gap = p.y + (g.rng() - .5) * 150; f.thump = f.t; for (const q of [-1, 1]) for (let y = -8; y <= 8; y++) { const at = p.y + y * 30; if (Math.abs(at - gap) > 48) { const b = bullet(g, p.x + q * 330, at, q > 0 ? Math.PI : 0, 104, 5, 'veil'); if (b) b.dmg *= .9; } } emit(g, 'warn'); } return a.t > 5.4; },
  // The breath. Debris falls and makes shelters: break in through the loose side, away from it, and stay in the hollow until it ends.
  breath(g, f, dt, a) {
    const B = FIGHT.breath, b = arena(f.region), p = g.player; g.pull = 0; if (!a.on) { a.on = true; a.side = p.x > (b.x0 + b.x1) / 2 ? -1 : 1; a.x = a.side < 0 ? b.x0 + 225 : b.x1 - 225; a.spots = []; emit(g, 'breath', { x: f.x, y: f.y }); }
    f.dir = -a.side; if (a.t < B.fall + B.load) { go(f, a.x, MID * TILE, 330, dt, 4); inside(f); }
    if (a.t > .35 && !a.fell) { a.fell = true; for (let i = 0; i < 90 && a.spots.length < B.spots; i++) { const k = 1 + i / 30, x = clamp(p.x + (g.rng() - .5) * 420 * k, b.x0 + 110, b.x1 - 110), y = clamp(p.y + (a.spots.length ? 1 : -1) * (50 + g.rng() * 100 * k), b.y0 + 70, b.y1 - 70), tx = Math.round(x / TILE) - WIDE / 2, ty = Math.round(y / TILE) - 2; if (Math.abs(x - a.x) < 330 || a.spots.some(s => Math.abs(s[0] - tx) < 13 && Math.abs(s[1] - ty) < 9) || !room(g, tx, ty)) continue; a.spots.push([tx, ty]); for (const q of [-42, 0, 42]) zone(g, (tx + 4) * TILE + q, (ty + 2.5) * TILE, 34, B.fall - .4, 'rock', 14); } if (!a.spots.length) return true; }
    if (a.t > B.fall && !g.cover && !a.burnt) g.cover = { t: 0, list: a.spots.map(([x, y]) => shelter(g, f, x, y, -a.side)) }; if (g.cover) { g.cover.t += dt; openGates(g, dt); }
    if (a.t < B.fall + B.load) { f.maw = clamp((a.t - .3) / (B.fall + B.load - .3), 0, 1); g.bullets.length = Math.min(g.bullets.length, 24); return false; }
    if (!f.blast) emit(g, 'inferno', { x: f.x, y: f.y }); f.maw = 0; f.blast = a.t - B.fall - B.load + .01; a.burnt = true; g.bullets.length = 0; for (const o of g.foes) if (o.called === f.id) o.gone = true;
    if (!a.hit && f.blast > .12 && !covered(g)) a.hit = maul(g, B.share, 'breath'); if (f.blast < B.burn) return false; f.blast = 0; dropCover(g); f.weary = B.tired; return true;
  },
};
export const ACT_NAMES = Object.keys(ACTS);
export function endAct(g, f) { f.act = null; g.rays.length = 0; f.maw = f.blast = f.glow = 0; dropCover(g); g.pull = 0; }
// Begins an act by its name. Also for the tests and for the console.
export function begin(g, f, id) { f.act = { id, t: 0 }; f.last = id; f.parry = 0; f.mark = 0; }

// ── One step of a boss ─────────────────────────────────────────────────────────────────────
// `think`: how it moves and fires between two acts.
export function stepBoss(g, f, dt, think) {
  turnDome(g, f, dt); const plan = BOSSES[f.kind]; for (const k of ['ward', 'hid', 'bay', 'rush', 'weary']) f[k] = Math.max(0, (f[k] || 0) - dt); if (!plan) return think();
  if (f.sleeps) { f.wait = 1; const p = g.player; f.dozed = (f.dozed || 0) + dt; if (!f.waking && (Math.hypot(p.x - f.x, p.y - f.y) < FIGHT.near || f.parry > 0 || f.dozed > FIGHT.patience)) { f.waking = .01; emit(g, 'activate', { kind: f.kind, x: f.x, y: f.y }); } if (f.waking && (f.waking += dt) > FIGHT.wake) { f.sleeps = false; f.waking = 0; ring(g, f, 24, 90, 5); } return; }
  if (f.enter > 0) { f.enter -= dt; f.x += f.dir * 80 * dt; return; }
  if (f.gape > 0) { f.wait = Math.max(f.wait, .4); return; } // with its ribs open it does nothing else
  const was = f.phase || 1; if (!f.act && phase(g, f) !== was) { endAct(g, f); f.rest = 2.4; if (plan.form === f.phase) { f.morph = FIGHT.morph; emit(g, 'morph', { kind: f.kind, x: f.x, y: f.y }); } else call(g, f, 2); }
  if (f.morph > 0) { const [x, y] = mid(f); go(f, x, y, 130, dt); f.wait = 1; const half = FIGHT.morph / 2, before = f.morph; f.morph -= dt; if (before > half && f.morph <= half) { f.form = 2; emit(g, 'transform', { kind: f.kind, x: f.x, y: f.y }); } if (f.morph <= 0) { ring(g, f, 26, 110, 6); call(g, f); f.rest = 1.6; } return; }
  if (g.spawnWait < 1e6 && f.act?.id !== 'breath' && (f.call = (f.call ?? 4) - dt) <= 0) { f.call = plan.wave.every * (g.foes.some(o => o.called === f.id && !o.gone) ? .6 : 1); call(g, f); }
  if (f.act) { const a = f.act; a.t += dt; f.wait = .5; if (ACTS[a.id](g, f, dt, a)) { f.act = null; f.maw = f.blast = f.glow = 0; f.rest = FIGHT.rest[(f.phase || 1) - 1]; f.toll = f.hp; } return; }
  // Whoever hits very hard does not skip its attacks: each part of its life brings the next one at once.
  f.toll ??= f.hp; if (f.toll - f.hp > f.maxHp * FIGHT.toll) f.rest = 0;
  if (f.weary > 0) { f.y += Math.sin(f.t * 9) * 12 * dt; f.wait = Math.max(f.wait, .3); return; }
  if ((f.rest = (f.rest ?? 3.2) - dt) <= 0 && Math.abs(g.player.x - f.x) < 620) { const list = plan.acts[(f.phase || 1) - 1], free = list.filter(id => id !== (f.last ?? plan.last)); begin(g, f, free[Math.floor(g.rng() * free.length)] || list[0]); return; } think();
}
// Beams that turn with their owner.
export function stepRays(g, dt) { const p = g.player; for (const r of g.rays) { r.t += dt; if (r.by.gone) { r.gone = true; continue; } r.x = r.by.x; r.y = r.by.y; if (r.t > r.warn * .6) r.a += r.va * dt; if (r.t > r.warn) { if (!r.hot) { r.hot = true; emit(g, 'ray'); } const c = Math.cos(r.a), s = Math.sin(r.a), dx = p.x - r.x, dy = p.y - r.y, u = dx * c + dy * s; if (u > 20 && u < r.len && Math.abs(dy * c - dx * s) < r.h + 5) maul(g, FIGHT.maul.ray, r.by.kind); } if (r.t > r.life) r.gone = true; } if (g.rays.some(r => r.gone)) g.rays = g.rays.filter(r => !r.gone); }
// What the bar says during an act, and how much reaches a boss because of what it is doing (null: as always).
export const actTell = (g, f) => f.sleeps ? f.waking ? 'It wakes up' : 'Asleep' : f.morph > 0 ? 'It is changing' : f.act?.id === 'breath' && !f.blast ? covered(g) ? 'Stay inside' : g.cover ? 'Break into the wreckage and take cover' : 'It gathers its breath: look for cover' : f.ward > 0 ? 'It throws your shots back' : f.hid > 0 ? 'It is under the ink' : f.weary > 0 ? 'Worn out: hit it now' : f.bay > 0 ? 'Hangar open: fly into it' : ACT_SAYS[f.act?.id] || null;
const ACT_SAYS = { charge: 'It is going to charge: get out of its line', ram: 'It is going to charge: get out of its line', carpet: 'Bombs: do not stay under it', tail: 'Its tail sweeps: keep ahead of it', whips: 'Three whips: slip between them', wheel: 'Turn with the gaps of its wheel', prism: 'Three beams: turn with the gap', hands: 'Two hands: keep between them', cross: 'Turn with the gaps, and then back', overload: 'It overloads: keep away', magnet: 'It drags you in: fly the other way', flare: 'It drags you in: fly the other way', dive: 'It comes up under you: move', squeeze: 'The ring shuts: find its gap', walls: 'Fly through the gap of each wall', blink: 'Leave its row each time it appears', stop: 'Frozen shots: find the gap', volley: 'Its spheres fire: break them' };
export const actSoak = f => f.sleeps || f.enter > 0 || f.morph > 0 || f.ward > 0 || f.hid > 0 ? 0 : f.weary > 0 ? FIGHT.weary : null;
