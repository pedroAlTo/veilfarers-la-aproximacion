// The surprises of the way: one at a time, with a pause between them. All the numbers are in src/datos.
import { EVENTS, STAGES } from '../data/index.js';
import { boxHits, WORLD_W, WORLD_H } from './world.js';
import { spawn, emit, aim, solid } from './game.js';
const zone = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
const START = {
  // A wall of fast ones that crosses the whole screen, with a gap.
  swarm(g) { const p = g.player, dir = g.rng() < .6 ? -p.dir : p.dir, rows = Math.floor(g.view.h * 2 / 26), gap = 2 + Math.floor(g.rng() * (rows - 6)), kind = STAGES[g.here].rush; for (let wave = 0; wave < 3; wave++) for (let i = 0; i < rows; i++) { if (Math.abs(i - gap - wave * 2) < 3) continue; const x = p.x - dir * (g.view.w + 50 + wave * 70 + g.rng() * 20), y = p.y - g.view.h + 13 + i * 26; if (x > 30 && x < WORLD_W - 30 && y > 30 && y < WORLD_H - 30 && !boxHits(g.world, x, y, 7, 7)) spawn(g, kind, x, y, { dir, wave: 8, phase: i, rush: true, plain: true }); } },
  // A closed ring that shrinks towards the ship.
  ring(g) { const p = g.player, n = 26 + g.here * 5, R = Math.min(g.view.w, g.view.h) * .98, kind = g.here < 2 ? 'scout' : 'swarmer'; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = p.x + Math.cos(a) * R * 1.15, y = p.y + Math.sin(a) * R; if (x > 30 && x < WORLD_W - 30 && y > 30 && y < WORLD_H - 30 && !boxHits(g.world, x, y, 7, 7)) { const f = spawn(g, kind, x, y, { plain: true }); f.hp *= 1.8; f.maxHp = f.hp; } } },
  convoy(g) { const p = g.player; g.event.left = 3; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) { const x = p.x + p.dir * (g.view.w * .55 + i * 80), y = p.y + (g.rng() - .5) * g.view.h * 1.2; if (x > 60 && x < WORLD_W - 60 && !boxHits(g.world, x, y, 14, 10)) { const f = spawn(g, 'cargo', x, y, { dir: p.dir, convoy: true }); f.hp *= 1.6; f.maxHp = f.hp; break; } if (k === 19) g.event.left--; } },
  allies(g) { const p = g.player; g.allies = [0, 1].map(i => ({ x: p.x - p.dir * (g.view.w + 40), y: p.y + (i ? 60 : -60), dir: p.dir, side: i ? 1 : -1, wait: i * .2, t: 0 })); },
};
const RUN = {
  meteors(g, e) { const p = g.player; if (e.beat(.3)) { const near = g.rng() < .4; zone(g, p.x + (near ? p.vx * .8 + (g.rng() - .5) * 90 : (g.rng() - .5) * g.view.w * 1.7), p.y + (near ? p.vy * .6 + (g.rng() - .5) * 70 : (g.rng() - .5) * g.view.h * 1.7), 24 + g.rng() * 20, 1.05, 'rock', 20); } },
  acid(g, e) { const p = g.player; if (e.beat(.42)) { zone(g, p.x + p.vx * (.4 + g.rng() * .8), p.y + (g.rng() - .5) * 120, 34 + g.rng() * 14, 1, 'acid', 18); zone(g, p.x + (g.rng() - .5) * g.view.w * 1.6, p.y + (g.rng() - .5) * g.view.h * 1.6, 40, 1.2, 'acid', 18); } },
  storm(g, e) { const p = g.player; if (e.beat(.9)) for (let i = 0; i < 4; i++) zone(g, p.x + p.vx * i * .45, p.y + p.vy * i * .45 + (g.rng() - .5) * 26 * i, 26, .7 + i * .14, 'bolt', 19); },
  barrage(g, e) { const p = g.player; if (e.beat(1.9)) { const dir = g.rng() < .5 ? 1 : -1, n = 3 + Math.floor(g.rng() * 2), first = g.rng() * 60 - 30; for (let i = 0; i < n; i++) { const y = p.y + first + (i - (n - 1) / 2) * 74; g.lashes.push({ y, h: 11, t: 0, warn: 1.05 + i * .12, life: 1.6 + i * .12, x: p.x - dir * (g.view.w + 40), dir, look: 'gold' }); } emit(g, 'warn'); } },
  blackout(g, e) { g.dark = 1; if (e.beat(3.4)) for (let i = 0; i < 3; i++) { const p = g.player, a = g.rng() * 6.28, x = p.x + Math.cos(a) * g.view.w * .8, y = p.y + Math.sin(a) * g.view.h * .9; if (!solid(g, x, y)) spawn(g, g.here < 2 ? 'seeker' : 'spore', x, y, { a: a + 3.14, plain: true }); } },
  fever(g) { g.fever = .2; g.heat = Math.max(g.heat, 1.35); },
};
export function startEvent(g, id) { const beats = { n: 0 }; g.event = { id, t: 0, life: EVENTS[id].life, beat: gap => { if (g.event.t < beats.n) return false; beats.n = g.event.t + gap; return true; } }; g.recent = [id, ...g.recent].slice(0, 3); emit(g, 'event', { id }); START[id]?.(g); }
export function stepEvents(g, dt, busy) {
  g.dark = Math.max(0, (g.dark || 0) - dt * .8); g.fever = Math.max(0, (g.fever || 0) - dt); const e = g.event;
  if (e) { e.t += dt; if (e.id === 'convoy') { const left = g.foes.filter(f => f.convoy && !f.gone).length; if (!left) e.t = e.life; } if (e.t < e.life && !busy) { RUN[e.id]?.(g, e); return; } g.event = null; g.eventWait = 20 + g.rng() * 14; emit(g, 'calm', { id: e.id }); }
  if (busy) return; if ((g.eventWait -= dt) <= 0) { const list = Object.entries(EVENTS).filter(([id]) => !g.recent.includes(id)); let n = g.rng() * list.reduce((s, [, v]) => s + v.odds[g.here], 0); for (const [id, v] of list) if ((n -= v.odds[g.here]) <= 0) { startEvent(g, id); break; } }
}
export function stepAllies(g, dt, fire) { const p = g.player; for (const a of g.allies) { a.t += dt; a.dir = p.dir; const leaving = a.t > (a.life || EVENTS.allies.life), tx = leaving ? a.x + 400 * a.dir : p.x - p.dir * (a.back || 34), ty = p.y + a.side * 52, k = 1 - Math.exp(-3.4 * dt); a.x += (tx - a.x) * k; a.y += (ty - a.y) * k; if (Math.abs(a.x - p.x) > g.view.w + 80 && leaving) a.gone = true; if (!leaving && (a.wait -= dt) <= 0) { a.wait = .3; fire(a); } } if (g.allies.some(a => a.gone)) g.allies = g.allies.filter(a => !a.gone); }
