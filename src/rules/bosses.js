// The bosses of the other ways. Those of the first way are in game.js, next to the rest of the enemies.
import { FOES } from '../data/index.js';
import { arena, TILE } from './world.js';
import { spawn, emit, aim, bullet, phase, keep, clamp, grade } from './game.js';
const lane = (g, f, y, warn, h = 10, look = 'veil', from = 170, dir = f.dir) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: f.x + dir * from, dir, look }), zone = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
const ring = (g, x, y, n, v, look, gap = 0, turn = 0, extra) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) { if (gap && (i - hole + n) % n < gap) continue; const b = bullet(g, x, y, turn + i / n * 6.2832, v, 4, look); if (b && extra) Object.assign(b, extra); } };
export const ENGINES = {
  // Throws the wrecks it is made of; then turns its magnet on; at the end it fires on both sides and drops hulls.
  colossus(g, f, dt) {
    const step = phase(g, f); g.pull = step > 1 && f.t % 8 < 3.6 ? 60 : 0; if (!keep(g, f, dt, 260, 42)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, nose = f.x + f.dir * 165;
    if (n % 5 === 0) { for (let i = 0; i < 5 + step * 2; i++) zone(g, m.x + (g.rng() - .5) * 340 + (i ? 0 : m.vx || 0), m.y + (i ? (g.rng() - .5) * 240 : 0), 26 + g.rng() * 14, 1 + i * .12, 'rock', 20); f.wait = 1.5; }
    else if (step > 1 && n % 5 === 2) { emit(g, 'gravity'); ring(g, f.x, f.y, 22, 84, 'ember', 4, f.t); f.wait = 1; }
    else if (step > 2 && n % 5 === 3) { for (const d of [-46, 46]) { lane(g, f, m.y + d, 1, 11, 'gold'); lane(g, f, m.y + d, 1, 11, 'gold', 170, -f.dir); } emit(g, 'warn'); for (let i = 0; i < 2; i++) spawn(g, 'boulder', f.x, f.y + (i ? 110 : -110), { plain: true, vx: f.dir * 60, vy: (i ? 1 : -1) * 26 }); f.wait = 1.7; }
    else { const c = 5 + step; for (let i = 0; i < c; i++) bullet(g, nose, f.y + (i % 2 ? 14 : -14), aim(g, f) + (i - (c - 1) / 2) * .13, 108 + (i % 3) * 16, 4); f.wait = .8; }
  },
  // Fans of shards; then it jumps to the other side of the ship; at the end its light goes through the whole hall.
  quartz(g, f, dt) {
    const step = phase(g, f); if (!keep(g, f, dt, 260, 50)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, a = arena(f.region);
    if (step > 1 && n % 6 === 0) { emit(g, 'jump', { x: f.x, y: f.y }); const x = clamp(m.x + f.dir * 310, a.x0 + 205, a.x1 - 205); f.x = Math.abs(x - m.x) < 230 ? clamp(m.x - f.dir * 310, a.x0 + 205, a.x1 - 205) : x; f.y = clamp(m.y, a.y0 + 105, a.y1 - 105); f.dir = Math.sign(m.x - f.x) || 1; f.turning = 0; emit(g, 'jump', { x: f.x, y: f.y }); f.wait = .75; }
    else if (n % 6 === 3) { const y = m.y; (step > 2 ? [-90, -45, 0, 45, 90] : [-50, 0, 50]).forEach((d, i) => lane(g, f, y + d, .95 + i * .13, 8)); emit(g, 'warn'); f.wait = 1.7; }
    else if (step > 2 && n % 6 === 5) { ring(g, f.x, f.y, 24, 112, 'veil', 0, f.t, { warp: 1.4 }); f.wait = 1.2; }
    else if (n % 6 === 4) { for (let i = 0; i < 1 + step; i++) spawn(g, 'hunter', f.x + f.dir * 130, f.y + (i - step / 2) * 40, { a: aim(g, f) + (i - step / 2) * .7, plain: true }); f.wait = .8; }
    else { for (let i = 0; i < 7; i++) bullet(g, f.x + f.dir * 180, f.y, aim(g, f) + (i - 3) * .17, i % 2 ? 128 : 100, 4, 'veil'); f.wait = .85; }
  },
  // Its spheres throw shots that curve; then the bolts go round the ship; at the end it turns both ways at once.
  engine(g, f, dt) {
    const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 275, 38)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark; f.turn = (f.turn || 0) + .27;
    if (step === 1) { if (n % 6 === 5) { for (const d of [-36, 36]) lane(g, f, m.y + d, 1, 10, 'gold'); emit(g, 'warn'); f.wait = 1.6; } else { ring(g, f.x, f.y, 10, 104, 'ember', 0, f.turn, { curve: n % 2 ? .9 : -.9 }); f.wait = .72; } }
    if (step === 2) { if (n % 5 === 0) { for (let i = 0; i < 9; i++) { const a = f.t + i * .698; zone(g, m.x + Math.cos(a) * 78, m.y + Math.sin(a) * 78, 27, .75 + i * .13, 'bolt', 20); } f.wait = 1.6; } else { for (let i = 0; i < 6; i++) { const b = bullet(g, f.x, f.y, f.turn + i * 1.0472, 92, 4); if (b) b.curve = .7; } f.wait = .42; } }
    if (step === 3) { if (n % 7 === 0) { const y = m.y; [-84, -28, 28, 84].forEach((d, i) => lane(g, f, y + d, .85 + i * .15, 10, 'gold')); emit(g, 'warn'); f.wait = 1.7; } else if (n % 7 === 4) { for (let i = 0; i < 4; i++) spawn(g, 'escort', f.x + (i - 1.5) * 60, f.y + (i % 2 ? 120 : -120), { a: aim(g, f), plain: true }); f.wait = .7; } else { for (let i = 0; i < 12; i++) { const b = bullet(g, f.x, f.y, f.turn + i * .5236, i % 2 ? 108 : 86, 4); if (b) b.curve = i % 2 ? .8 : -.8; } f.wait = .78; } }
  },
  // It does not move: every beat of the heart is a ring. Then the walls answer, and at the end it lashes to both sides.
  heart(g, f, dt) {
    const step = phase(g, f), a = arena(f.region), m = g.mark; f.x += ((a.x0 + a.x1) / 2 - f.x) * Math.min(1, dt * 3); f.y += ((a.y0 + a.y1) / 2 - f.y) * Math.min(1, dt * 3); f.core = step > 1; g.pull = step > 1 && f.t % 10 < 3 ? 48 : 0; if (Math.abs(m.x - f.x) > 60) f.dir = Math.sign(m.x - f.x); f.wait -= dt; if (f.wait > 0 || Math.abs(m.x - f.x) > 620) return;
    const n = f.beat = (f.beat || 0) + 1; f.thump = f.t; if (n % 3 === 1) ring(g, f.x, f.y, 26 + step * 3, 96, 'veil', 5, f.t);
    if (n % 6 === 3) { for (let i = 0; i < 4 + step; i++) spawn(g, i % 2 ? 'spore' : 'parasite', f.x + (i % 2 ? 95 : -95), f.y + (i - 2) * 30, { a: aim(g, f) + (i - 2) * .5, dir: Math.sign(m.x - f.x) || 1, wave: 30, plain: true }); f.wait = 1; return; }
    if (step > 1 && n % 6 === 5) { for (let i = 0; i < 7; i++) zone(g, m.x + (m.vx || 0) * i * .22, m.y + (g.rng() - .5) * 150, 34, .9 + i * .12, 'acid', 20); f.wait = 1.4; return; }
    if (step > 2 && n % 6 === 0) { for (const d of [-60, 0, 60]) for (const q of [-1, 1]) lane(g, f, m.y + d, 1, 12, 'veil', 95, q); emit(g, 'warn'); f.wait = 1.6; return; }
    if (n % 3 === 2) for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .16, 116, 4, 'veil'); f.wait = step > 2 ? .7 : .9;
  },
};
