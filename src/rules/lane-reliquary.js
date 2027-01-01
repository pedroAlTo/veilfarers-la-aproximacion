// The boss of the crystal desert (data/glass.js, RELIQUARY): a living crystal in a casket with a face on each side, as its author described it. No drawing here: that is in draw/reliquary-show.js.
// `mode`: `face`, when one of the two looks at the ship and attacks, light or dark (`side`); `turn`, when that face has had enough and the casket shows its front; `gate`, `open` and `shut`, its lower side; and `back`, when it turns on and the other face comes round, whole again.
// `yaw`: how far it has turned, from 0 to PI; `gate`: how open it is, from 0 to 1. `rays`, `beam`, `bombs` and `hole`: what its faces have in the air; `fury`: how near they are to firing, from 0 to 1.
import { RELIQUARY as R, GLASS_MAP, LANE } from '../data/index.js';
import { emit } from './game.js';
import { fire, strikeShip, left } from './lane.js';
import { sand } from './lane-map.js';
import { offRay } from './mirrors.js';
import { shine } from './echoes.js';
const { PI, cos, sin, abs, min, max, hypot, atan2 } = Math, K = R.k, D = R.light, N = R.dark, ease = u => u * u * (3 - 2 * u), at = (f, u, v) => [f.x + u * K, f.top + v * K];
// Its outline: from the side, that of its picture, shut underneath; while it turns, and from the front, a box with its slot.
const SIDE = (() => { const { w, h } = GLASS_MAP.pieces.coraza, all = GLASS_MAP.edges.coraza.map(([x, y]) => [x / w * R.size[0] - R.size[0] / 2, y / h * R.size[1]]); return all.filter((_, i) => i < 27 || i > 30); })(), inside = (poly, x, y) => { let into = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < a + (y - b) / (d - b) * (c - a)) into = !into; } return into; };
export function outline(f) {
  if (!f.yaw && !f.gate) return SIDE; const w = abs(cos(f.yaw)) * R.hull[0] + abs(sin(f.yaw)) * R.hull[1], g = f.gate * R.gap, h = R.size[1], l = R.lip; return g > 1 ? [[-w, 0], [w, 0], [w, h], [g, h], [g, l], [-g, l], [-g, h], [-w, h]] : [[-w, 0], [w, 0], [w, h], [-w, h]];
}
export const eyeOf = f => at(f, ...R.eye);
export const coreOf = f => at(f, R.core[0], R.core[1] + 4 * sin(f.t * 2.8));
const onCore = (f, q) => { if (f.gate < .5) return false; const [x, y] = coreOf(f), r = q.r || 0; return ((q.x - x) / (R.core[2] * K + r)) ** 2 + ((q.y - y) / (R.core[3] * K + r)) ** 2 < 1; };
const onHull = (f, x, y, r) => { const poly = outline(f); return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([u, v]) => inside(poly, (x + u - f.x) / K, (y + v - f.top) / K)); };
const onEyes = (f, q) => { const y = (q.y - f.top) / K, r = min(q.r || 0, 12) / K; return (q.x - f.x) / K < -R.eyes[0] && y > R.eyes[1] - r && y < R.eyes[2] + r; };

// One of its rays, now. Where a crystal sends it, it burns anybody, itself too.
function burn(g, f, o, dt, x, y, hot, r) { const p = g.player; o.path = shine(g, o, dt, x, y, o.a, g.view.w * 2.6, { hot, w: r, why: f.kind }); if (hot && offRay(o.path[0], o.path[1], p.x, p.y) < r + 8) strikeShip(g, LANE.hit.strong, f.kind); }
function eyes(g, f, dt) {
  const Y = R.ray, p = g.player, [x, y] = eyeOf(f); if ((f.next -= dt) <= 0) { f.next = Y.every[f.phase - 1]; const n = f.side ? N.rays[f.phase - 1] : 1, way = g.rng() < .5 ? 1 : -1; for (let i = 0; i < n; i++) f.rays.push({ t: 0, off: [0, way, -way][i] * N.fan }); emit(g, 'lancewarn', { x, y }); }
  f.fury = 0; for (const o of f.rays) { const was = o.t; o.t += dt; if (o.t < Y.warn - Y.lock) o.a = atan2(p.y - y, p.x - x) + o.off; o.warn = min(1, o.t / Y.warn); o.hot = o.t >= Y.warn; if (!o.hot) f.fury = max(f.fury, o.warn); if (was < Y.warn && o.hot && o === f.rays.find(q => q.t >= Y.warn)) emit(g, 'lash', { x, y }); o.k = o.hot ? min(1, (o.t - Y.warn) * 12, (Y.warn + Y.hot - o.t) * 9) : 0; burn(g, f, o, dt, x, y, o.hot, Y.r); } f.rays = f.rays.filter(o => o.t < Y.warn + Y.hot);
}
// ── The light ──
function light(g, f, dt) {
  const p = g.player, x = f.x + D.from * K, y = sand(g.world, x, 1) - 2, b = f.beam ||= { s: 'comb', t: 0, seen: 0, a: D.arc[0] }; b.t += dt; b.x = x; b.y = y; const to = (atan2(p.y - y, p.x - x) + PI * 2) % (PI * 2);
  if (b.s === 'comb') { b.a = D.arc[0] + (D.arc[1] - D.arc[0]) * (.5 - .5 * cos(PI * b.t / D.sweep)); b.seen = abs(to - b.a) < D.half && p.inv <= 0 ? b.seen + dt : max(0, b.seen - dt * 2); burn(g, f, b, dt, x, y, false, 1); if (b.seen >= D.found) { Object.assign(b, { s: 'aim', t: 0, a: to }); emit(g, 'charged'); emit(g, 'lancewarn', { x, y }); } }
  else if (b.s === 'aim') { burn(g, f, b, dt, x, y, false, 1); if (b.t >= D.aim) { Object.assign(b, { s: 'burn', t: 0 }); emit(g, 'lash', { x, y }); emit(g, 'slam', { x, y }); } }
  else if (b.s === 'burn') { b.k = min(1, b.t * 14, (D.burn - b.t) * 8); burn(g, f, b, dt, x, y, true, D.r); if (b.t >= D.burn) Object.assign(b, { s: 'rest', t: 0, path: null }); } else if (b.t > D.rest) f.beam = null;
  if ((f.drop -= dt) <= 0) { f.drop = D.bomb[f.phase - 1]; f.bombs.push({ t: 0, x: left(g) + 40 + g.rng() * (g.view.w * 2 - 80), y: g.world.lane.top + 60 + g.rng() * 400 }); }
}
// What it lets fall goes on falling although the face has turned away.
function bombs(g, f, dt) { const p = g.player; for (const b of f.bombs) { b.t += dt; if (b.t < D.fuse) continue; b.gone = true; emit(g, 'blast', { x: b.x, y: b.y, r: D.blast }); if (hypot(p.x - b.x, p.y - b.y) < D.blast + 4) strikeShip(g, LANE.hit.normal, f.kind); } f.bombs = f.bombs.filter(b => !b.gone); }
// ── The dark ──
function hole(g, f, dt) {
  const p = g.player, h = f.hole; if (!h) { if ((f.void -= dt) > 0) return; let best = null; for (let i = 0; i < 8; i++) { const q = { x: left(g) + 90 + g.rng() * (g.view.w * 1.15), y: g.world.lane.top + 90 + g.rng() * 330 }, d = hypot(q.x - p.x, q.y - p.y); if (d > 150 && (!best || g.rng() < .4)) best = q; } if (best) { f.hole = { ...best, t: 0, k: 0 }; emit(g, 'gravity', { x: best.x, y: best.y }); } return; }
  h.t += dt; h.k = min(1, h.t / N.grow, (N.life - h.t) / .6); if (h.t >= N.life) { f.hole = null; f.void = N.gap; return; } const dx = h.x - p.x, dy = h.y - p.y, d = hypot(dx, dy) || 1; if (g.lane.down > 0) return;
  if (d < N.reach) { const v = N.pull * h.k * (1 - d / N.reach) ** .5 * min(1, d / 14); p.kx += dx / d * v * 7 * dt; p.ky += dy / d * v * 7 * dt; } if (h.k > .6 && d < N.r + 7) strikeShip(g, LANE.hit.strong, f.kind);
}
const PATTERN = [
  (g, x, y, a) => { for (let i = -2; i < 3; i++) fire(g, x, y, a + i * .17, 170, 4); },
  (g, x, y) => { for (let i = 0; i < 17; i++) if (i % 6 !== 3) fire(g, x, y, PI / 2 + (i + .5) / 17 * PI, 125, 4); },
  (g, x, y, a, f) => { f.spin = { t: 0, n: 0, a: PI / 2 + .25 }; },
  // A curtain that opens on its way, with a hole in it: when it gets to the ship it is a wall from top to bottom.
  (g, x, y) => { const p = g.player, T = max(1.4, (x - p.x) / 150), n = 12, gap = 1 + Math.floor(g.rng() * (n - 3)), top = g.world.lane.top; for (let i = 0; i < n; i++) if (i !== gap && i !== gap + 1) { const vx = (p.x - x) / T, vy = (top + 24 + i * 40 - y) / T; fire(g, x, y, atan2(vy, vx), hypot(vx, vy), 4); } },
];
function dark(g, f, dt) {
  const [x, y] = eyeOf(f), p = g.player; if (f.spin) { const s = f.spin; s.t += dt; while (s.n < 15 && s.t > s.n * .1) { s.n++; fire(g, x, y, s.a += .185, 140, 4); } if (s.n >= 15) f.spin = null; }
  if ((f.wait -= dt) > 0) return; f.wait = N.shots[f.phase - 1]; PATTERN[f.beat++ % PATTERN.length](g, x, y, atan2(p.y - y, p.x - x), f); emit(g, 'blast', { x, y, r: 18, small: true });
}
const calmDown = f => { f.rays = []; f.beam = f.hole = f.spin = null; f.fury = 0; };
const rested = f => Object.assign(f, { mode: 'face', clock: 0, yaw: 0, gate: 0, next: 2, wait: 1.4, drop: .6, void: .8 });
export function createReliquary({ bleed }) {
  const go = (f, mode) => { f.mode = mode; f.clock = 0; };
  return {
    spot: eyeOf,
    make(f) { Object.assign(rested(f), { in: 0, side: 0, beat: 0, faces: [1, 1], rays: [], bombs: [], beam: null, hole: null, spin: null, fury: 0, lit: 0, glare: 0, top: 0, size: [R.size[0] * K, R.size[1] * K], tip: 0 }); },
    meets: (g, f, q) => f.in >= 1 && (onCore(f, q) || onHull(f, q.x, q.y, min(q.r || 0, 10) * .5)),
    wound(g, f, dmg, q) {
      if (f.in < 1) return false; if (f.mode === 'face') { if (!onEyes(f, q)) return false; f.glare = .12; f.faces[f.side] -= dmg / (f.maxHp * R.face); if (f.faces[f.side] <= 0) { f.faces[f.side] = 0; calmDown(f); g.bullets.length = 0; go(f, 'turn'); emit(g, 'unseal', { x: f.x, y: f.y }); } return true; }
      if (f.mode !== 'open' || !q.echo || !(q.vy < 0) || !onCore(f, q)) return false; const was = f.phase; f.lit = .16; bleed(g, f, dmg, q, [.5]); if (!f.gone && f.phase !== was) { go(f, 'shut'); emit(g, 'seal', { x: f.x, y: f.y }); } return true;
    },
    think(g, f, dt) {
      const L = g.lane, p = g.player, was = f.in; f.dir = -1; f.in = min(1, f.in + dt / R.come); f.x = L.x + R.at[0] * K + (1 - ease(f.in)) * (g.view.w + 120); f.top = g.world.lane.top + R.at[1] * K; f.y = f.top + R.size[1] * K / 2; f.glare -= dt; f.lit -= dt; bombs(g, f, dt); if (f.in < 1) return; if (was < 1) emit(g, 'slam', { x: f.x, y: f.top + R.size[1] * K }); f.clock += dt;
      if (f.mode === 'face') { if (p.inv > 1.5 && L.down > 0) return; eyes(g, f, dt); if (f.side) { hole(g, f, dt); dark(g, f, dt); } else light(g, f, dt); return; }
      if (f.mode === 'turn') { f.yaw = ease(min(1, f.clock / R.turn)) * PI / 2; if (f.clock >= R.turn) { go(f, 'gate'); } }
      else if (f.mode === 'gate') { f.gate = ease(min(1, f.clock / R.gate)); if (f.clock >= R.gate) { go(f, 'open'); emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } }
      else if (f.mode === 'open') { f.gate = 1; if (f.clock >= R.open) { go(f, 'shut'); emit(g, 'seal', { x: f.x, y: f.y }); } }
      else if (f.mode === 'shut') { f.gate = 1 - ease(min(1, f.clock / R.gate)); if (f.clock >= R.gate) { f.gate = 0; go(f, 'back'); } }
      else if (f.mode === 'back') { f.yaw = PI / 2 * (1 + ease(min(1, f.clock / R.turn))); if (f.clock >= R.turn) { f.side = 1 - f.side; f.faces[f.side] = 1; rested(f); } }
    },
    bumps: (f, p) => f.in >= 1 && (onHull(f, p.x, p.y, 8) || onCore(f, { x: p.x, y: p.y, r: 8 })),
  };
}
