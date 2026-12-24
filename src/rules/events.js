// The surprises of the way: one at a time, with a pause between them. All the numbers are in src/datos.
import { EVENTS, FOES } from '../data/index.js';
import { boxHits, within, slide } from './world.js';
import { home, grade } from './routes.js';
import { spawn, emit, aim, solid, hurt, strike, turnTo, bullet, walk } from './game.js';
const zone = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
const START = {
  // A wall of fast ones that crosses the whole screen, with a gap.
  swarm(g) { const p = g.player, dir = g.rng() < .6 ? -p.dir : p.dir, rows = Math.floor(g.view.h * 2 / 26), gap = 2 + Math.floor(g.rng() * (rows - 6)), kind = home(g).rush; for (let wave = 0; wave < 3; wave++) for (let i = 0; i < rows; i++) { if (Math.abs(i - gap - wave * 2) < 3) continue; const x = p.x - dir * (g.view.w + 50 + wave * 70 + g.rng() * 20), y = p.y - g.view.h + 13 + i * 26; if (within(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) spawn(g, kind, x, y, { dir, wave: 8, phase: i, rush: true, plain: true }); } },
  // A closed ring that shrinks towards the ship.
  ring(g) { const p = g.player, n = 26 + Math.round(grade(g) * 5), R = Math.min(g.view.w, g.view.h) * .98, kind = home(g).veil ? 'swarmer' : 'scout'; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = p.x + Math.cos(a) * R * 1.15, y = p.y + Math.sin(a) * R; if (within(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) { const f = spawn(g, kind, x, y, { plain: true }); f.hp *= 1.8; f.maxHp = f.hp; } } },
  convoy(g) { const p = g.player; g.event.left = 3; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) { const x = p.x + p.dir * (g.view.w * .55 + i * 80), y = p.y + (g.rng() - .5) * g.view.h * 1.2; if (within(g.here, x, y, 60) && !boxHits(g.world, x, y, 14, 10)) { const f = spawn(g, 'cargo', x, y, { dir: p.dir, convoy: true }); f.hp *= 1.6; f.maxHp = f.hp; break; } if (k === 19) g.event.left--; } },
  // It stands ahead of the ship, where there is room.
  well(g) { const p = g.player; g.event.x = p.x + p.dir * 210; g.event.y = p.y; for (let i = 0; i < 40; i++) { const x = p.x + p.dir * (170 + g.rng() * 160), y = p.y + (g.rng() - .5) * 260; if (within(g.here, x, y, 90) && !boxHits(g.world, x, y, 26, 26)) { g.event.x = x; g.event.y = y; break; } } },
  ace(g) { const p = g.player, f = spawn(g, 'ace', p.x - p.dir * (g.view.w + 60), p.y - 60, { plain: true, a: p.dir > 0 ? 0 : Math.PI, dir: p.dir }); g.event.foe = f; },
  drop(g) { const p = g.player, m = g.flow; let n = 0; for (let i = 0; i < 160 && n < 3; i++) { const a = i * 2.4, d = 230 + n * 130 + i, x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d * .7, tx = Math.floor(x / 16) - (m?.x0 || 0), ty = Math.floor(y / 16) - (m?.y0 || 0); if (!within(g.here, x, y, 60) || boxHits(g.world, x, y, 12, 12) || m && !(tx >= 0 && ty >= 0 && tx < m.W && ty < m.H && m.dist[ty * m.W + tx] > 0)) continue; n++; g.items.push({ kind: n === 3 ? 'module' : 'repair', x, y, t: 0, still: true, pod: 13 + n * 3, region: g.here }); } if (!n) g.event.t = 99; },
  allies(g) { const p = g.player; g.allies = [0, 1].map(i => ({ x: p.x - p.dir * (g.view.w + 40), y: p.y + (i ? 60 : -60), dir: p.dir, side: i ? 1 : -1, wait: i * .2, t: 0 })); },
};
const RUN = {
  meteors(g, e) { const p = g.player; if (e.beat(.3)) { const near = g.rng() < .4; zone(g, p.x + (near ? p.vx * .8 + (g.rng() - .5) * 90 : (g.rng() - .5) * g.view.w * 1.7), p.y + (near ? p.vy * .6 + (g.rng() - .5) * 70 : (g.rng() - .5) * g.view.h * 1.7), 24 + g.rng() * 20, 1.05, 'rock', 20); } },
  acid(g, e) { const p = g.player; if (e.beat(.42)) { zone(g, p.x + p.vx * (.4 + g.rng() * .8), p.y + (g.rng() - .5) * 120, 34 + g.rng() * 14, 1, 'acid', 18); zone(g, p.x + (g.rng() - .5) * g.view.w * 1.6, p.y + (g.rng() - .5) * g.view.h * 1.6, 40, 1.2, 'acid', 18); } },
  storm(g, e) { const p = g.player; if (e.beat(.9)) for (let i = 0; i < 4; i++) zone(g, p.x + p.vx * i * .45, p.y + p.vy * i * .45 + (g.rng() - .5) * 26 * i, 26, .7 + i * .14, 'bolt', 19); },
  barrage(g, e) { const p = g.player; if (e.beat(1.9)) { const dir = g.rng() < .5 ? 1 : -1, n = 3 + Math.floor(g.rng() * 2), first = g.rng() * 60 - 30; for (let i = 0; i < n; i++) { const y = p.y + first + (i - (n - 1) / 2) * 74; g.lashes.push({ y, h: 11, t: 0, warn: 1.05 + i * .12, life: 1.6 + i * .12, x: p.x - dir * (g.view.w + 40), dir, look: 'gold' }); } emit(g, 'warn'); } },
  blackout(g, e) { g.dark = 1; if (e.beat(3.4)) for (let i = 0; i < 3; i++) { const p = g.player, a = g.rng() * 6.28, x = p.x + Math.cos(a) * g.view.w * .8, y = p.y + Math.sin(a) * g.view.h * .9; if (!solid(g, x, y)) spawn(g, home(g).veil ? 'spore' : 'seeker', x, y, { a: a + 3.14, plain: true }); } },
  well(g, e, dt) {
    const p = g.player, R = 330, grow = Math.min(1, e.t / 2); const tug = (o, k, least) => { const dx = e.x - o.x, dy = e.y - o.y, d = Math.hypot(dx, dy) || 1; if (d > R || d < least) return null; const v = k * grow * (1 - d / R * .7) * dt; return [dx / d * v, dy / d * v]; };
    const t = tug(p, 105, 8); if (t) slide(g.world, p, t[0], t[1], 15, 7); for (const f of g.foes) { const i = FOES[f.kind]; if (f.gone || i.fixed || i.boss || i.lone || i.elite) continue; const q = tug(f, 190, 4); if (q) { f.x += q[0]; f.y += q[1]; } } for (const s of g.shards) if (!s.pulled) { const q = tug(s, 150, 14); if (q) { s.x += q[0]; s.y += q[1]; } }
    if (e.beat(.25)) { if (Math.hypot(p.x - e.x, p.y - e.y) < 34) hurt(g, 14 + grade(g) * 4, 'well'); for (const f of g.foes) if (!f.gone && !FOES[f.kind].boss && Math.hypot(f.x - e.x, f.y - e.y) < 46) strike(g, f, 30 + grade(g) * 40, 'trap', true); }
    if (!e.blown && e.life - e.t < 1.2) { e.blown = true; zone(g, e.x, e.y, 150, 1, 'bolt', 26); emit(g, 'warn'); }
  },
  ace(g, e) { const f = e.foe; if (f.gone) { if (!e.paid) { e.paid = true; if (f.hp <= 0) g.items.push({ x: f.x, y: f.y, kind: 'chest', value: 1, t: 0 }); } e.t = e.life; } else if (e.t > e.life - 1) f.leaving = true; },
  drop(g, e) { const all = g.items.filter(o => o.pod); for (const o of all) if (o.t > o.pod) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 9, kind: 'crate' }); } if (!all.length) e.t = e.life; },
  fever(g) { g.fever = .2; g.heat = Math.max(g.heat, 1.35); },
};
export function startEvent(g, id) { const beats = { n: 0 }; g.event = { id, t: 0, life: EVENTS[id].life, beat: gap => { if (g.event.t < beats.n) return false; beats.n = g.event.t + gap; return true; } }; g.recent = [id, ...g.recent].slice(0, 3); emit(g, 'event', { id }); START[id]?.(g); }
export function stepEvents(g, dt, busy) {
  g.dark = Math.max(0, (g.dark || 0) - dt * .8); g.fever = Math.max(0, (g.fever || 0) - dt); const e = g.event;
  if (e) { e.t += dt; if (e.id === 'convoy') { const left = g.foes.filter(f => f.convoy && !f.gone).length; if (!left) e.t = e.life; } if (e.t < e.life && !busy) { RUN[e.id]?.(g, e, dt); return; } if (e.foe) e.foe.leaving = true; for (const o of g.items) if (o.pod) o.gone = true; g.event = null; g.eventWait = 20 + g.rng() * 14; emit(g, 'calm', { id: e.id }); }
  if (busy) return; if ((g.eventWait -= dt) <= 0) { const list = Object.entries(EVENTS).filter(([id]) => !g.recent.includes(id)); let n = g.rng() * list.reduce((s, [, v]) => s + v.odds[home(g).sky], 0); for (const [id, v] of list) if ((n -= v.odds[home(g).sky]) <= 0) { startEvent(g, id); break; } }
}
export function stepAllies(g, dt, fire) { const p = g.player; for (const a of g.allies) { a.t += dt; a.dir = p.dir; const leaving = a.t > (a.life || EVENTS.allies.life), tx = leaving ? a.x + 400 * a.dir : p.x - p.dir * (a.back || 34), ty = p.y + a.side * 52, k = 1 - Math.exp(-3.4 * dt); a.x += (tx - a.x) * k; a.y += (ty - a.y) * k; if (Math.abs(a.x - p.x) > g.view.w + 80 && leaving) a.gone = true; if (!leaving && (a.wait -= dt) <= 0) { a.wait = .3; fire(a); } } if (g.allies.some(a => a.gone)) g.allies = g.allies.filter(a => !a.gone); }
// The rival flies like the player: it never stops, comes round for another pass and dodges to one side when it is hit.
export const RIVAL = { ace(g, f, dt, v) {
  const p = g.mark || g.player, d = Math.hypot(p.x - f.x, p.y - f.y); if (f.leaving) { f.x += f.dir * 330 * dt; f.y -= 40 * dt; if (Math.abs(f.x - p.x) > g.view.w + 120) f.gone = true; return; }
  if (f.flash > 0 && !(f.roll > 0) && g.time > (f.ready || 0)) { f.roll = .34; f.side = g.rng() < .5 ? -1 : 1; f.ready = g.time + 1.8; } const past = d < 110 || f.away > 0; if (d < 110) f.away = .9; f.away = (f.away || 0) - dt;
  const goal = past ? f.a : aim(g, f); f.a = turnTo(f.a, goal, 3.1 * dt); const k = v * (d > 380 ? 1.7 : 1), roll = (f.roll = (f.roll || 0) - dt) > 0 ? f.side * 230 : 0; if (walk(g, f, (Math.cos(f.a) * k - Math.sin(f.a) * roll) * dt, (Math.sin(f.a) * k + Math.cos(f.a) * roll) * dt)) f.a = turnTo(f.a, aim(g, f) + 1.2, 8 * dt); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a));
  const { gun } = FOES.ace, off = Math.abs(Math.atan2(Math.sin(aim(g, f) - f.a), Math.cos(aim(g, f) - f.a))); if (f.burst > 0 && (f.tick = (f.tick || 0) - dt) <= 0) { f.tick = .1; f.burst--; for (let i = 0; i < 2; i++) bullet(g, f.x + f.dir * 18, f.y + (i ? 4 : -4), f.a, gun.v, 3); } if ((f.wait -= dt) <= 0 && d < 400 && off < .4) { f.wait = gun.wait; f.burst = 4; }
} };
