// How a boss arrives. It never appears in its place: it comes in from the right, goes on until the place where it starts, and only there it wakes up.
// Until then it does nothing, nothing hurts it, and it hurts nobody: whoever is in its way is pushed out of it.
import { ARRIVE, BOSSES, FOES } from '../data/index.js';
import { MODULAR } from '../data/rigs.js';
import { arena, boxHits } from './world.js';
import { emit, clamp } from './game.js';
const wideOf = kind => FOES[kind].rig ? ARRIVE.rig : ARRIVE.wide;
// From out of the screen, or from behind the last wall of its hall, whatever is nearer. `a`: its hall.
export function comeIn(g, f, a) {
  const p = g.player, wide = f.wide = wideOf(f.kind), mid = (a.x0 + a.x1) / 2, { level } = MODULAR[f.kind] || {}; f.dir = -1; if (level) f.y = a.y0 + (a.y1 - a.y0) * level;
  f.from = Math.min(a.x1 + wide, p.x + g.view.w + wide + ARRIVE.out); f.berth = BOSSES[f.kind]?.sleeps ? mid : f.kind === 'sistole' ? Math.max(a.x1 - MODULAR.sistole.home - ARRIVE.chain, Math.min(a.x1 - MODULAR.sistole.home, p.x + ARRIVE.ahead)) : clamp(p.x + ARRIVE.ahead, mid - ARRIVE.before, a.x1 - ARRIVE.wall);
  f.from = Math.max(f.from, f.berth + ARRIVE.least); f.x = f.from; f.enter = f.coming = Math.max(ARRIVE.time, (f.from - f.berth) / ARRIVE.v); if (BOSSES[f.kind]?.sleeps) f.sleeps = true;
}
// One step of it. True while it is still on its way.
export function arriving(g, f, dt) {
  if (!(f.enter > 0)) return false; f.enter -= dt; const u = clamp(1 - f.enter / f.coming, 0, 1); f.x = f.from + (f.berth - f.from) * (1 - (1 - u) ** 2); f.dir = -1; f.wait = Math.max(f.wait, 1); push(g, f.x - f.wide * ARRIVE.nose, dt);
  if (f.enter > 0) return true; f.enter = 0; f.x = f.berth; if (f.sleeps) f.waking = .01; emit(g, 'activate', { kind: f.kind, x: f.x, y: f.y }); return false;
}
// The ship cannot stay where a hull is going to be: the air in front of it takes it along. A wall stops it.
export function push(g, line, dt) { const p = g.player, past = p.x - line; if (past <= 0) return; const x = p.x - Math.min(past, ARRIVE.push * dt); if (!boxHits(g.world, x, p.y, 15, 7)) { p.x = x; p.inv = Math.max(p.inv, .1); } }
// The same in a side-scrolling stage, where each boss has its own way of coming in (rules/lane-bosses.js): it has arrived the first time that it stops with the screen. `mid`: the middle of the screen.
export function settling(g, f, dt, mid) {
  if (f.here) return false; const at = f.x - mid, v = (f.gapped == null ? 0 : f.gapped - at) / dt; f.gapped = at; if (f.t > ARRIVE.lane || at < g.view.w * .9 && v < 8) { f.here = true; return false; } return true;
}
