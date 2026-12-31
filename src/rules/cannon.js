// The cannon that aims: it turns after the ship, draws its line, stops turning, and fires a beam. The one of the Slipstream (lane-machines.js) and the small one of the regions go by the same rule. Numbers: AIMER and LANCER, in data/lane.js.
import { LANCER, RIGS, SNARE } from '../data/index.js';
import { solidAt, sight, TILE } from './world.js';
import { tempo } from './tempo.js';
import { emit, hurt, stats } from './game.js';
import { grade, home, depth } from './routes.js';
const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), away = side => side > 0 ? PI * 1.12 : PI * .88;
// Where it looks before it has seen anybody, and its drawings.
export const fresh = side => ({ side, a: away(side), look: 0, phase: 0 }), look = g => LANCER.look[home(g).id] || '01';
// How far its axis is from the ground.
export const height = (rig, k) => (rig.base[1] - rig.base[3] - 7) * k;
export function mouth(f, rig, k) { const [, , px, py, mx, my] = rig.barrel, d = Math.hypot(mx - px, my - py) * k; return [f.x + Math.cos(f.a) * d, f.y + Math.sin(f.a) * d]; }
// `q`: the ship, or its decoy. `armed`: it has it within reach. `say`: what it tells as it warns and as it fires. True while its beam touches the ship.
export function aimAt(g, f, dt, A, rig, q, armed, say) {
  const p = g.player, dx = q.x - f.x, dy = q.y - f.y, end = A.cycle + (A.rest || 0); let goal = away(f.side); f.look += ((armed ? 1 : 0) - f.look) * Math.min(1, dt * 7); f.armed = armed;
  if (armed) { goal = Math.atan2(dy, dx); if (f.side > 0) { goal = goal > 0 ? goal < PI / 2 ? PI * 2 : PI : goal + PI * 2; goal = clamp(goal, PI + .05, PI * 2 - .05); } else { goal = goal < 0 ? goal < -PI / 2 ? PI : 0 : goal; goal = clamp(goal, .05, PI - .05); } }
  const d = goal - f.a; if (f.phase < A.lock) f.a += clamp(d, -A.turn * dt, A.turn * dt); const was = f.phase; f.phase = !armed && f.phase < A.warn || Math.abs(d) > .4 && f.phase < A.warn ? 0 : (f.phase + dt) % end; f.warn = f.phase > A.warn && f.phase < A.fire ? (f.phase - A.warn) / (A.fire - A.warn) : 0; f.hot = f.phase >= A.fire && f.phase < A.stop;
  if (was < A.warn && f.warn) emit(g, say[0], { x: f.x, y: f.y }); if (was < A.fire && f.hot) emit(g, say[1], { x: f.x, y: f.y }); f.ray = null; if (!f.warn && !f.hot) return false;
  const [x, y] = mouth(f, rig, A.scale), c = Math.cos(f.a), s = Math.sin(f.a); let len = 4; while (len < A.reach && !solidAt(g.world, x + c * len, y + s * len)) len += 8; f.ray = [x, y, len];
  if (!f.hot) return false; const u = clamp((p.x - x) * c + (p.y - y) * s, 0, len); return Math.hypot(x + c * u - p.x, (y + s * u - p.y) * 1.4) < A.r + 9;
}
// ── In the regions ── It goes at the pace of the ship, as everything there that must be dodged (tempo.js).
export function lancer(g, f, dt) {
  const q = g.mark || g.player, L = LANCER, d = Math.hypot(q.x - f.x, q.y - f.y), rig = RIGS[look(g)]; f.dir = Math.sign(q.x - f.x) || 1;
  const armed = d < L.sees && (q.y - f.y) * f.side < 34 && sight(g.world, f.x, f.y - f.side * 6, q.x, q.y); if (aimAt(g, f, dt * tempo(stats(g).speed, SNARE.pace.full, SNARE.pace.least), L, rig, q, armed, ['lancewarn', 'lance'])) hurt(g, L.dmg[0] + grade(g) * L.dmg[1], 'lash');
}
// Which turrets of a map are one of these: those with the longest line in front of them, away from one another. None in the first region of the run. It throws no dice, so nothing else of the map moves.
export function lancers(g, leg, marks) {
  const L = LANCER, step = depth(g, leg), out = new Set(); if (step < 1 || !L.look[home(g, leg).id]) return out; const many = Math.min(L.many[2], L.many[0] + L.many[1] * (step - 1));
  const free = m => { const y = m.y - m.side * 12; let best = 0; for (let i = 1; i < 8; i++) { const a = -m.side * i * PI / 8, c = Math.cos(a) * 8, s = Math.sin(a) * 8; let n = 1; while (n < 45 && !solidAt(g.world, m.x + c * n, y + s * n)) n++; best += Math.min(n * 8, L.sees); } return best / 7; };
  const list = marks.filter(m => (m.kind === 'floorgun' || m.kind === 'ceilgun') && !solidAt(g.world, m.x, m.y - m.side * TILE)).map(m => [free(m), m]).filter(([n]) => n > L.room).sort((a, b) => b[0] - a[0]);
  for (const [, m] of list) { if (out.size >= many) break; if (![...out].some(o => Math.hypot(o.x - m.x, o.y - m.y) < L.apart)) out.add(m); } return out;
}
