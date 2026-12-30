// The sea of Hydros Prime: the currents, that change the speed of the ship at random; the bubble of time, that goes after it and holds it; and what falls from the ceiling. Its numbers are in data/leviathan.js and its drawing in draw/sea-show.js.
//   `L.rush`: what the currents make of the speed of the ship; `L.stasis`: the bubble in which it is caught; `L.numb`: seconds that a bite still weighs on it; `L.sea`: the currents that cross the hall of the boss; `L.fall`: the rubble; `L.quake`: how much everything trembles.
import { CURRENT as C, LEVIATHAN as V, LANE } from '../data/index.js';
import { TILE } from './world.js';
import { emit, clamp } from './game.js';
import { ground } from './lane-map.js';
import { CY, HALF, X0, add, strikeShip, left, right } from './lane.js';
const { sin, cos, abs, hypot, exp, PI } = Math, B = V.bubble, hash = n => { const v = sin(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }, mix = ([a, b], u) => a + (b - a) * u;
// The currents of the way: spread from end to end, and none in the hall. By turns: one half way between the floor and the ceiling, one with an opening and one that leaves free the other side.
export function currentsOf(w, seed, n = w.lane.theme.has.currents || 0) {
  const from = X0 + 760, to = X0 + LANE.stop * TILE - 900; return Array.from({ length: n }, (_, i) => { const r = k => hash(seed * 7.3 + i * 13 + k), x = from + (i + .2 + r(1) * .6) / n * (to - from), up = ground(w, x, -1), down = ground(w, x, 1); const high = i % 3 === 2 ? Math.abs((i % 2) - mix(C.side, r(2))) : .3 + .4 * r(2), long = mix(C.long, r(3)); return { id: i + 1, x, y: up + (down - up) * high, long, gap: i % 3 === 1 ? x + (r(7) < .5 ? -1 : 1) * long * .24 : null, amp: mix(C.amp, r(4)), lean: (r(5) - .5) * 2 * C.lean, seed: r(6) * 6.28 }; });
}
// How high the middle of a current is there (the author's own curve), or null out of it.
export function depthOf(o, x, t) { const u = (x - o.x) / o.long + .5; if (u < 0 || u > 1 || o.gap != null && abs(x - o.gap) < C.gap[0]) return null; const a = t * .65 + o.seed, r = 2 * PI * (u - .109) + o.seed; return o.y + o.lean * (x - o.x) + o.amp * (sin(r) + .17 * sin(r * 2.7 + .3 + sin(a)) + .1 * cos(5 * r + a * 2) + .3 * sin(2 * a + .19)); }
export const flows = g => [...g.world.currents ||= currentsOf(g.world, g.world.lane.seed), ...g.lane.sea || []];
// What is left of the speed of the ship, and of its hands: 1 when nothing holds it.
export const drag = L => L.stasis ? B.crawl : (L.rush || 1) * (L.numb > 0 ? V.bite.slow : 1), slowed = L => L.stasis ? B.crawl : 1;
export function calm(L) { L.stasis = L.flow = null; L.numb = 0; L.rush = 1; if (L.done) { L.quake = 0; if (L.sea) L.sea.length = L.fall.length = 0; } }
// One more current through the hall: it comes in through the floor or the ceiling and leaves by the other side. All of them have an opening, never far from that of the one before, so that there is always a way through.
export function current(g) { const L = g.lane, n = L.waves = (L.waves || 0) + 1, way = n % 2 ? -1 : 1, [a, b] = C.open, to = L.gate = clamp((L.gate ?? mix(C.open, .5)) + (hash(n + 17) < .5 ? -1 : 1) * C.step * (.45 + .55 * hash(n + 21)), a, b); if (to === a || to === b) L.gate = to === a ? a + C.step * .6 : b - C.step * .6; (L.sea ||= []).push({ gap: L.x + L.gate, id: 'h' + n, x: L.x + (hash(n) - .5) * 90, y: CY - way * (HALF + 70), long: g.view.w * 2.5, amp: mix(C.amp, hash(n + 5)), lean: (hash(n + 9) - .5) * 2 * C.lean * 3, seed: hash(n + 3) * 6.28, v: way * C.v }); }
export function rubble(g, x) { const L = g.lane, F = V.rubble; x = clamp(x ?? L.x + (g.rng() * 1.7 - .95) * g.view.w, left(g) + 30, right(g) - 30); (L.fall ||= []).push({ id: Math.floor(g.rng() * 5), x, y: ground(g.world, x, -1), r: mix(F.r, g.rng()), v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * 6, flip: g.rng() < .5, wait: F.wait * (.8 + g.rng() * .6) }); }
export function stepSea(g, dt) {
  const L = g.lane, p = g.player, k = 1 - exp(-C.ease * dt); L.sea ||= []; L.fall ||= []; L.numb = Math.max(0, (L.numb || 0) - dt);
  for (const o of L.sea) { o.y += o.v * dt; if (abs(o.y - CY) > HALF + 90) o.gone = true; } if (L.sea.some(o => o.gone)) L.sea = L.sea.filter(o => !o.gone);
  // Crossing one: its speed is another all of a sudden, much more or much less.
  const on = !(L.down > 0) && flows(g).find(o => { const y = depthOf(o, p.x, L.t); return y != null && abs(y - p.y) < C.band; }) || null;
  if (on && (L.flow !== on.id || (L.swirl -= dt) <= 0)) { const all = C.rush.filter(v => v !== L.want); L.want = all[Math.floor(g.rng() * all.length)]; L.flow = on.id; L.swirl = C.again; emit(g, 'current', { x: p.x, y: p.y, fast: L.want > 1 }); } else if (!on) L.flow = null;
  L.rush = (L.rush || 1) + ((on ? L.want : 1) - (L.rush || 1)) * k; if (abs(L.rush - 1) < .01) L.rush = 1;
  const h = L.stasis; if (h) {
    h.t += dt; if (L.down > 0) L.stasis = null; else {
      // Time stands still inside: what the ship fired crawls too, and the rubble breaks on it.
      for (const q of g.shots) if (q.id === 'lane' && hypot(q.x - h.x, q.y - h.y) < B.r + 14) { q.x -= q.vx * dt * (1 - B.crawl); q.y -= q.vy * dt * (1 - B.crawl); if (q.t != null) q.t -= dt * (1 - B.crawl); }
      if (h.t >= B.secs) { L.stasis = null; emit(g, 'pop', { x: h.x, y: h.y, r: B.r }); }
    }
  }
  for (const o of L.fall) {
    if ((o.wait -= dt) > 0) continue; o.v += V.rubble.g * dt; o.y += o.v * dt; o.a += o.va * dt; const shell = L.stasis && hypot(o.x - L.stasis.x, o.y - L.stasis.y) < o.r + B.r, hit = !shell && !(L.down > 0) && hypot(o.x - p.x, o.y - p.y) < o.r + 7;
    if (hit) strikeShip(g, LANE.hit.normal, 'rock'); if (shell || hit || o.y + o.r * .5 > ground(g.world, o.x, 1)) { o.gone = true; emit(g, 'blockfall', { x: o.x, y: o.y, size: o.r * 2, look: 'rock' }); }
  } if (L.fall.some(o => o.gone)) L.fall = L.fall.filter(o => !o.gone);
}
// ── The bubble of time ── It goes after the ship, very slowly, and only breaks after several blows.
export const bubble = (g, x, y, v) => { const f = add(g, 'bubble', x, y, { v, vx: -120, vy: 0 }); f.hp = f.maxHp = B.hits; emit(g, 'timebubble', { x, y }); return f; };
export const caughtBy = (f, q) => hypot(f.x - q.x, f.y - q.y) < B.r + q.r;
export function prick(g, f, q) { f.hp -= q.kind === 'charge' || q === f ? 4 : 1; f.flash = .1; f.hitAt = q.y != null ? Math.atan2(q.y - f.y, q.x - f.x) : 0; if (f.hp <= 0) { f.gone = true; emit(g, 'pop', { x: f.x, y: f.y, r: B.r }); } return true; }
export const BUBBLE = {
  think(g, f, dt) {
    const L = g.lane, p = g.player, a = Math.atan2(p.y - f.y, p.x - f.x), k = 1 - exp(-1.6 * dt); f.vx += (cos(a) * f.v - f.vx) * k; f.vy += (sin(a) * f.v - f.vy) * k; f.x += f.vx * dt; f.y += f.vy * dt; f.y = clamp(f.y, ground(g.world, f.x, -1) + B.r * .8, ground(g.world, f.x, 1) - B.r * .8);
    if (f.t > B.life) { f.gone = true; emit(g, 'pop', { x: f.x, y: f.y, r: B.r }); return; }
    if (!(L.down > 0) && !L.stasis && !L.done && hypot(p.x - f.x, p.y - f.y) < B.r * .72) { f.gone = true; L.stasis = { t: 0, x: p.x, y: p.y }; p.vx = p.vy = p.kx = p.ky = 0; emit(g, 'stasis', { x: p.x, y: p.y }); }
  },
  bumps: () => false,
};
