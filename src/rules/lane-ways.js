// More ways of flying and of firing for the common enemies of the side stages, as the author asked: they go like a snake, in a zigzag or by fits, go past the ship and fire from behind, flutter round it, throw themselves at it and leave mines behind.
// Which of them comes each time, in MIX (data/lane.js); how each shot goes, in rules/shots.js.
import { SHOT, FLIERS, FOES, LANE, MIX, THEMES } from '../data/index.js';
import { emit, clamp } from './game.js';
import { ground } from './lane-map.js';
import { solidAt } from './world.js';
import { add, fire, left, right, to, wound } from './lane.js';
import { ways } from './shots.js';
const { sin, cos, abs, hypot, PI } = Math, seen = (g, f) => f.x < right(g) - 10 && f.x > left(g) + 6;
// Between the ceiling and the floor, whatever its way is: it goes round what stands there, and never through it.
export function aloft(g, f, dt, r = FOES[f.kind].r + 10) {
  const w = g.world, a = Math.max(ground(w, f.x, -1), ground(w, f.x - 26, -1)) + r, b = Math.min(ground(w, f.x, 1), ground(w, f.x - 26, 1)) - r; if (a > b) return; const y = clamp(f.y, a, b), most = 260 * dt; f.y += clamp(y - f.y, -most, most);
}
// ── What they fire ── `a`: towards where. Each one says how long until the next.
const GUN = {
  one: (g, f, x, a) => fire(g, x, f.y, a), triple: (g, f, x, a) => { for (const q of [-.26, 0, .26]) fire(g, x, f.y, a + q); }, burst: (g, f) => { f.left = 3; f.beat = 0; },
  ring: (g, f) => { for (let i = 0; i < 8; i++) fire(g, f.x, f.y, f.seed + i * PI / 4, 120); },
  ...Object.fromEntries(['seek', 'zig', 'wait', 'split'].map(way => [way, (g, f, x, a) => ways(g, fire(g, x, f.y, way === 'wait' ? a + (f.n = -(f.n || 1)) * .5 : a, SHOT[way].v, SHOT[way].r), way)])),
};
export function gun(g, f, dt, s) {
  const x = f.x + (g.player.x > f.x ? 12 : -12); if (f.left > 0) { if ((f.beat -= dt) <= 0) { f.beat = .13; f.left--; fire(g, x, f.y, to(g, f), 190); } return; }
  if (!s?.fire || (f.wait -= dt) > 0 || !seen(g, f)) return; f.wait = s.fire; GUN[s.gun || 'one'](g, f, x, to(g, f));
}
export const NEW = {
  // One after another along the same curve, that is still while they go through it.
  snake(g, f, dt, s) { f.x -= s.v * dt; const u = (right(g) - f.x) / 58; f.y = f.y0 + sin(u) * 64 + sin(u * .43 + 1) * 30; aloft(g, f, 9); gun(g, f, dt, s); },
  zag(g, f, dt, s) { f.x -= s.v * dt; const u = (right(g) - f.x) / 150 + .5, k = abs((u % 2 + 2) % 2 - 1) * 2 - 1; f.y = f.y0 + k * 88; aloft(g, f, 9); gun(g, f, dt, s); },
  // By fits: almost still, and all at once forward.
  fits(g, f, dt, s) { const u = (f.t + f.i * .09) % 1.35; f.x -= s.v * (u < .75 ? .22 : 2.35) * dt; f.y += sin(f.t * 2 + f.i) * 22 * dt; aloft(g, f, dt); gun(g, f, dt, s); },
  // Past the ship at full speed; behind it, some shots, and away.
  rush(g, f, dt, s) {
    const p = g.player, back = Math.max(left(g) + 44, p.x - 185 - f.i * 26); if (f.s == null) { f.s = 0; if (abs(f.y - p.y) < 62) f.y = p.y + (f.i % 2 ? 1 : -1) * 74; }
    if (f.s === 0) { f.x -= s.v * dt; if (abs(f.y - p.y) < 34 && f.x > p.x) f.y += (f.y < p.y ? -1 : 1) * 150 * dt; aloft(g, f, dt); if (f.x <= back) { f.s = 1; f.dir = 1; f.shots = 3; f.wait = .45 + f.i * .22; } return; }
    if (f.s === 1) { f.dir = 1; f.x += clamp(back - f.x, -90 * dt, 90 * dt); f.y += clamp(p.y + (f.i - 1) * 40 - f.y, -58 * dt, 58 * dt); aloft(g, f, dt); if ((f.wait -= dt) <= 0) { f.wait = s.fire; if (f.shots-- > 0) fire(g, f.x + 14, f.y, to(g, f), 175); else f.s = 2; } return; }
    f.x += s.v * .8 * dt; f.y += (f.i % 2 ? -1 : 1) * 95 * dt; aloft(g, f, dt); if (f.x > right(g) + 50) f.gone = true;
  },
  // Round the ship, nearer and further, never still, and it leaves when it has had enough.
  flutter(g, f, dt, s) {
    const p = g.player; if (f.t > 9.5) { f.x -= s.v * dt; f.y += sin(f.t * 5) * 60 * dt; aloft(g, f, dt); return; } const way = f.seed > PI ? 1 : -1, a = way * f.t * 1.5 + f.i * 2.1 + sin(f.t * 1.9 + f.seed) * .7, d = 128 + sin(f.t * 2.7 + f.seed * 2) * 34;
    const dx = p.x + cos(a) * d * 1.25 - f.x, dy = p.y + sin(a) * d * .85 + sin(f.t * 9 + f.seed) * 9 - f.y, l = hypot(dx, dy) || 1, v = Math.min(s.v, l * 4.5); f.x += dx / l * v * dt; f.y += dy / l * v * dt; f.dir = p.x < f.x ? -1 : 1; aloft(g, f, dt); if (f.x < right(g) - 40) gun(g, f, dt, s);
  },
  // It takes its place, trembles while its eye is on the ship, and throws itself at it. What it meets on its way ends it.
  ram(g, f, dt, s) {
    const p = g.player, x = g.lane.x + g.view.w * (.42 + .1 * (f.i % 2)); if (f.dash) { f.x += cos(f.a) * s.v * dt; f.y += sin(f.a) * s.v * dt; if (solidAt(g.world, f.x + cos(f.a) * 8, f.y + sin(f.a) * 8)) wound(g, f, 1e9, f); return; }
    if (f.x > x) f.x -= 250 * dt; else if ((f.wait2 = (f.wait2 ?? .25 + f.i * .42) - dt) <= 0) { if (!f.mark) { f.mark = .62; f.a = to(g, f); emit(g, 'warn'); } f.mark -= dt; if (f.mark > .16) f.a = to(g, f); f.x -= cos(f.a) * 40 * dt; if (f.mark <= 0) { f.mark = 0; f.dash = true; f.dir = cos(f.a) < 0 ? -1 : 1; } }
    if (!f.dash) { f.y += clamp(p.y + (f.i - 1.5) * 54 - f.y, -46 * dt, 46 * dt); aloft(g, f, dt); }
  },
  // Along the ceiling or the floor, leaving mines.
  lay(g, f, dt, s) { f.x -= s.v * dt; f.y = f.y0 + sin(f.t * 1.7) * 26; aloft(g, f, 9); if ((f.wait -= dt) > 0 || !seen(g, f)) return; f.wait = s.fire; const all = g.foes.filter(o => o.role === 'mine' && !o.gone); if (all.length < SHOT.mine.most) add(g, 'mine', f.x + 10, f.y, { y0: f.y }); },
  // It stays where it was left. When the ship is near it blinks and bursts; broken before, it does nothing.
  mine(g, f, dt) { const M = SHOT.mine, p = g.player; f.y = f.y0 + sin(f.t * 2.1 + f.seed) * 5; if (f.mark > 0) { if ((f.mark -= dt) > 0) return; f.gone = true; emit(g, 'boom', { x: f.x, y: f.y, r: 13, kind: f.kind }); for (let i = 0; i < M.n; i++) fire(g, f.x, f.y, f.seed + i * 2 * PI / M.n, M.v, M.r); } else if (hypot(p.x - f.x, p.y - f.y) < M.near) { f.mark = M.blink; emit(g, 'warn'); } },
};
// Who comes in the place of each one: the nth time that a role comes in a stage, the nth of its row, and each stage begins at another point of it. So every stage has its own script, and always the same one.
export function whom(g, who) { const row = MIX[who]; if (!row) return who; const n = g.lane.turns ||= {}, i = n[who] = (n[who] ?? -1) + 1; return row[(i + Math.max(0, THEMES.findIndex(t => t.art === g.lane.theme.art))) % row.length]; }
export const crew = (who, n) => Math.max(1, Math.round(n * (FLIERS[who].part || 1)));
