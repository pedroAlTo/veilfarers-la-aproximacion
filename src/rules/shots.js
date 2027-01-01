// The shots that turn, wait or open on their way, of the common enemies, in the side stages and in the maps. Their numbers are in data/shots.js.
import { SHOT } from '../data/index.js';
import { emit, stats, weaponStats } from './game.js';
import { rank } from './fusions.js';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), turn = (b, a, v = Math.hypot(b.vx, b.vy)) => { b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; };
// Gives a shot its way. With too many already after the ship, it goes straight.
export function ways(g, b, way) {
  if (!b || way === 'seek' && g.bullets.filter(o => o.way === 'seek' && !o.gone).length > SHOT.seek.most) return b; b.way = way; b.v0 = Math.hypot(b.vx, b.vy); b.r = Math.max(b.r, SHOT[way].r);
  if (way === 'zig') { b.side = g.bullets.length % 2 ? 1 : -1; b.beat = SHOT.zig.beat / 2; turn(b, Math.atan2(b.vy, b.vx) + b.side * SHOT.zig.wide); } return b;
}
// One step of one of them, before it moves. `at`: the ship. `dt`: with the pace of the shots already in it.
export function steer(g, b, at, dt) {
  const S = SHOT[b.way], a = Math.atan2(b.vy, b.vx), aim = Math.atan2(at.y - b.y, at.x - b.x);
  if (b.way === 'seek') { if (b.t < S.life) { const d = wrap(aim - a), most = S.turn * dt; turn(b, a + Math.max(-most, Math.min(most, d))); } }
  else if (b.way === 'zig') { if ((b.beat -= dt) <= 0) { b.beat += S.beat; turn(b, a - b.side * S.wide * 2); b.side *= -1; } }
  else if (b.way === 'wait') { if (b.off) return; if (b.t < S.go) { const k = Math.exp(-S.brake * dt); b.vx *= k; b.vy *= k; } else { b.off = true; turn(b, aim, b.v0 * S.after / S.v); } }
  else if (b.way === 'split' && b.t > S.at) { b.gone = true; emit(g, 'opened', { x: b.x, y: b.y }); const v = b.v0 * S.after / S.v; for (let i = 0; i < S.n; i++) { const q = aim + (i - (S.n - 1) / 2) * S.fan; g.bullets.push({ ...b, gone: false, way: null, r: 4, t: 0, vx: Math.cos(q) * v, vy: Math.sin(q) * v }); } }
}
// What goes after the ship can be shot down.
export function intercept(g) { for (const b of g.bullets) if (b.way === 'seek' && !b.gone) { const q = g.shots.find(q => !q.gone && Math.abs(q.x - b.x) < b.r + 9 + (q.wide ? q.r : 0) && Math.abs(q.y - b.y) < b.r + 7 + (q.wide ? q.r : 0)); if (q) { fizzle(g, b); if (!q.wide && !(q.pierce > 0) && !q.boom) q.gone = true; } } }
export function fizzle(g, b) { b.gone = true; if (b.way === 'seek') emit(g, 'blast', { x: b.x, y: b.y, r: 15, small: true }); }
// The Aegis of the Veil puts out what comes into the field, not always: each shot is judged once, at its edge. Gives who judges them, or nothing without it.
export function veil(g) {
  const k = !g.lane && g.weapons.field && rank(g, 'aegis'); if (!k) return null; const p = g.player, r = weaponStats(g, 'field').radius * stats(g).area;
  return b => { if (b.seen || (b.x - p.x) ** 2 + (b.y - p.y) ** 2 > r * r) return false; b.seen = true; if (g.rng() >= k.odds) return false; emit(g, 'veiled', { x: b.x, y: b.y }); return true; };
}
