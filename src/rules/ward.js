// The shield of a boss that cannot be hurt now: a dome of energy between it and the ship. It turns to face the ship, and shots break on it.
// The dome is a piece of a sphere, seen from the side. Its light is in draw/ward-show.js.
import { DOME, FOES } from '../data/index.js';
import { turnTo } from './game.js';
const toShip = (g, f) => Math.atan2(g.player.y - f.y, g.player.x - f.x);
// { x, y, r, a }: middle and radius of the sphere, and where the dome looks. Just large enough to cover the boss from that side.
export function domeOf(f) {
  const [w, h] = DOME.size[f.kind], a = f.facing ?? 0, c = Math.cos(a), s = Math.sin(a), u = Math.cos(a - (f.head || 0)), v = Math.sin(a - (f.head || 0)), far = Math.hypot(w / 2 * u, h / 2 * v) * DOME.near + DOME.gap, tall = Math.hypot(w / 2 * v, h / 2 * u), r = (tall + DOME.gap) / Math.sin(DOME.half);
  return { x: f.x + c * (far - r), y: f.y + s * (far - r), r, a };
}
export function turnDome(g, f, dt) { f.facing = f.facing == null ? toShip(g, f) : turnTo(f.facing, toShip(g, f), DOME.turn * dt); }
// Whether a shot breaks on the dome in this step. What flies towards a piece that holds the shield up goes through: that is how it falls.
export function breaks(g, f, q, dt) {
  const o = domeOf(f), x = q.x - o.x, y = q.y - o.y, now = Math.hypot(x, y); if (now > o.r + (q.r || 0) || Math.hypot(x - q.vx * dt, y - q.vy * dt) < o.r - 4) return false;
  if (Math.abs(Math.atan2(Math.sin(Math.atan2(y, x) - o.a), Math.cos(Math.atan2(y, x) - o.a))) > DOME.half) return false; if (q.target?.of === f.id) return false;
  const v = Math.hypot(q.vx, q.vy) || 1, ux = q.vx / v, uy = q.vy / v; return !g.foes.some(p => { if (p.of !== f.id || p.gone) return false; const dx = p.x - q.x, dy = p.y - q.y; return dx * ux + dy * uy > 0 && Math.abs(dx * uy - dy * ux) < FOES[p.kind].r + 34; });
}
