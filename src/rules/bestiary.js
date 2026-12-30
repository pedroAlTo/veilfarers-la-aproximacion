// How the enemies of each place attack. All of them give a warning: a pause, a line or a light that grows.
import { FOES, RISE, paceOf } from '../data/index.js';
import { aim, bullet, chase, emit, heading, seen, spawn, walk } from './game.js';
import { rayLength } from './world.js';
const nose = f => f.x + f.dir * FOES[f.kind].size[0] * .42, look = f => FOES[f.kind].look === 'veil' ? 'veil' : 'ember', quick = g => RISE.swift(g.threat);
const ready = (g, f, dt) => (f.wait -= dt) < 0 && f.clear && seen(g, f, -50);
const face = (g, f) => { f.dir = Math.sign(g.mark.x - f.x) || 1; };
// The large ones leave room to each other, so that each can be told apart.
function spread(g, f, dt) { const [w, h] = FOES[f.kind].size; if (w < 60) return; for (const o of g.foes) { const s = FOES[o.kind].size; if (o === f || o.gone || !s || s[0] < 60) continue; const dx = f.x - o.x, dy = f.y - o.y, X = (w + s[0]) * .45, Y = (h + s[1]) * .55; if (Math.abs(dx) < X && Math.abs(dy) < Y) walk(g, f, (Math.sign(dx) || 1) * 16 * dt, (Math.sign(dy) || (f.id > o.id ? 1 : -1)) * 52 * dt); } }
// Goes near the ship and stays at `gap` from it, on its height.
function hover(g, f, dt, v, far) { const gap = far * paceOf('gap', g.threat); spread(g, f, dt); const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > gap || !f.clear) { chase(g, f, v, dt); return; } face(g, f); heading(g, f); walk(g, f, d < gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .45 * dt); }
// Those that shoot. `wind`: seconds of warning; then `n` rounds, one every `beat`; then it rests.
const shoot = (g, f, a, v, r, y = 0, back = 0) => bullet(g, nose(f) - f.dir * back, f.y + y, a, v * quick(g), r, look(f));
const GUNS = {
  pulse: { gap: 135, wind: .5, n: 1, beat: 0, rest: 3.8, round: (g, f) => shoot(g, f, aim(g, f), 150, 4) },
  // Two at a time, over and under its axis: between them there is room.
  twin: { gap: 165, wind: .45, n: 2, beat: .28, rest: 3, round: (g, f) => { for (const y of [-1, 1]) shoot(g, f, f.a, 128, 3.5, y * FOES[f.kind].size[1] * .36); } },
  fan: { gap: 185, wind: .8, n: 1, beat: 0, rest: 3.3, round: (g, f) => { for (let i = -2; i < 3; i++) shoot(g, f, aim(g, f) + i * .22, 112, 4); } },
  sway: { gap: 170, wind: .5, n: 3, beat: .3, rest: 3.2, round: (g, f) => { const b = shoot(g, f, f.a, 98, 4.5); if (b) b.sway = 95; } },
  barrage: { gap: 200, wind: .6, n: 3, beat: .2, rest: 3.2, round: (g, f, i) => shoot(g, f, aim(g, f), 145, 5, -14, i * 18) },
  burst: { gap: 95, wind: .6, n: 1, beat: 0, rest: 3.6, round: (g, f) => { for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.seed, 86 * quick(g), 3, look(f)); } },
  // They stop in the air and stay there for a while.
  mines: { gap: 160, wind: .4, n: 3, beat: .25, rest: 4.6, round: (g, f, i) => { const b = bullet(g, f.x, f.y + 10, aim(g, f) + (i - 1) * .55, 190, 5.5, look(f)); if (b) b.brake = 1.7; } },
};
const gunner = k => (g, f, dt, v) => {
  if (f.wind > 0) { face(g, f); if ((f.wind -= dt) <= 0) { f.a = aim(g, f); f.left = k.n; f.beat = 0; } return; }
  if (f.left > 0) { if ((f.beat -= dt) <= 0) { f.beat = k.beat; k.round(g, f, k.n - f.left); f.left--; } return; }
  hover(g, f, dt, v, k.gap); if (ready(g, f, dt)) { f.wait = k.rest; f.wind = f.full = k.wind; }
};
// Those that throw themselves at the ship: a line shows the way, they step back and go.
const rusher = ({ mark, back, speed, time, rest }) => (g, f, dt, v) => {
  if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * speed * dt, Math.sin(f.a) * speed * dt)) f.dash = 0; return; }
  if (f.mark > 0) { walk(g, f, -Math.cos(f.a) * back * dt, -Math.sin(f.a) * back * dt); if ((f.mark -= dt) <= 0) f.dash = time; return; }
  chase(g, f, v, dt, .2); if (ready(g, f, dt)) { f.wait = rest; f.mark = mark; f.a = aim(g, f); face(g, f); }
};
// Of the common ones of every place, as the author asked: each kind has its own way of coming.
const PASS = { fast: 4.4, over: 170, stay: 1.9, n: 3, rest: 1.3 };
export const HABITS = {
  // In wide curves, like a snake, or by fits: almost still, and all at once forward.
  weave(g, f, dt, v) { chase(g, f, v * 1.12, dt, 1.25); }, spurt(g, f, dt, v) { const u = (f.t + f.seed) % 1.5; chase(g, f, v * (u < .8 ? .3 : 2), dt, u < .8 ? .9 : .12); },
  // Round the ship, nearer and further, never still, and it fires from there.
  flutter(g, f, dt, v) {
    const m = g.mark, d = Math.hypot(m.x - f.x, m.y - f.y), { gun } = FOES[f.kind], far = 112 * paceOf('gap', g.threat); heading(g, f); if (d > far * 2.1 || !f.clear) { chase(g, f, v * 1.15, dt, .5); return; }
    const way = f.seed > Math.PI ? 1 : -1, a = Math.atan2(f.y - m.y, f.x - m.x) + way * (.55 + Math.sin(f.t * 2.3 + f.seed) * .35), r = far + Math.sin(f.t * 1.7 + f.seed * 2) * 34, x = m.x + Math.cos(a) * r - f.x, y = m.y + Math.sin(a) * r + Math.sin(f.t * 8 + f.seed) * 10 - f.y, l = Math.hypot(x, y) || 1; walk(g, f, x / l * v * 1.5 * dt, y / l * v * 1.5 * dt); face(g, f);
    if (ready(g, f, dt)) { f.wait = gun.wait; bullet(g, f.x + f.dir * 10, f.y, aim(g, f), gun.v * 1.12 * quick(g), 3, gun.look); }
  },
  // Past the ship at full speed, some shots from behind it, and it goes away to come again.
  pass(g, f, dt, v) {
    const m = g.mark, dx = m.x - f.x, { gun } = FOES[f.kind]; heading(g, f); if (f.dash > 0) { f.dash -= dt; const past = Math.sign(dx) !== f.dir && Math.abs(dx) > PASS.over; if (walk(g, f, f.dir * v * PASS.fast * dt, Math.sin(f.t * 3) * 30 * dt) & 1 || past || f.dash <= 0) { f.dash = 0; f.stay = PASS.stay; f.left = PASS.n; f.beat = .35; face(g, f); } return; }
    if (f.stay > 0) { f.stay -= dt; face(g, f); walk(g, f, -f.dir * v * .35 * dt, Math.sign(m.y - f.y) * v * .5 * dt); if (f.left > 0 && f.clear && (f.beat -= dt) <= 0) { f.beat = .42; f.left--; for (let i = 0; i < gun.n; i++) bullet(g, f.x + f.dir * 14, f.y, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v * 1.12 * quick(g), 3, gun.look); } return; }
    if (Math.abs(dx) > 250 || !f.clear) { chase(g, f, v * 1.2, dt); f.rest = Math.max(f.rest || 0, .3); return; } face(g, f); const off = f.y - m.y; walk(g, f, -f.dir * v * .25 * dt, ((Math.abs(off) < 46 ? Math.sign(off) || 1 : Math.abs(off) > 90 ? -Math.sign(off) : 0) * v * 1.1 + Math.sin(f.t * 5 + f.seed) * 26) * dt); if ((f.rest = (f.rest ?? .4) - dt) <= 0) { f.rest = PASS.rest; f.dash = 2.6; }
  },
  ...Object.fromEntries(Object.entries(GUNS).map(([id, k]) => [id, gunner(k)])),
  charge: rusher({ mark: .6, back: 42, speed: 265, time: .62, rest: 3.1 }), ram: rusher({ mark: .7, back: 0, speed: 205, time: 1.5, rest: 3.8 }),
  // Crosses the screen in wide curves and comes back.
  wave(g, f, dt, v) { heading(g, f); if (!f.clear) { chase(g, f, v, dt); return; } const d = g.mark.x - f.x; if (Math.sign(d) !== f.dir && Math.abs(d) > 170) f.dir *= -1; if (walk(g, f, f.dir * v * dt, (Math.cos(f.t * 3.1 + f.seed) * 105 + Math.max(-1, Math.min(1, (g.mark.y - f.y) / 40)) * 34) * dt) & 1) f.dir *= -1; },
  // Gives birth to three, and not for ever.
  mother(g, f, dt, v) { if (f.wind > 0) { if ((f.wind -= dt) <= 0 && g.foes.length < 400) for (let i = -1; i < 2; i++) spawn(g, FOES[f.kind].lays, f.x, f.y + i * 13, { dir: f.dir, wait: .8 + i * .3, plain: true, child: true }); return; } hover(g, f, dt, v, 190); if (ready(g, f, dt) && (f.born || 0) < 4) { f.wait = 5.4; f.wind = f.full = .7; f.born = (f.born || 0) + 1; } },
  // A thin line first, and then the beam. The walls stop it, and to destroy it in time puts it out.
  ray(g, f, dt, v) { if (f.wind > 0) { f.wind -= dt; return; } hover(g, f, dt, v, 230); if (Math.abs(g.mark.y - f.y) < 26 && g.lashes.length < 5 && ready(g, f, dt)) { const x = nose(f), len = rayLength(g.world, x, f.y, f.dir, 620); if (len < 60) return; f.wait = 4.6; f.wind = f.full = 1.2; g.lashes.push({ x, y: f.y, h: 6, dir: f.dir, len, by: f, t: 0, warn: .85, life: 1.25, dmg: .6, look: FOES[f.kind].look }); } },
};
// Those with a single weak point: it goes round them, and only what comes from its side does something. `from`: where the blow comes from.
export const spotAngle = f => f.t * .55 + f.seed;
export const guarded = (f, from) => { const a = Math.atan2(from.y - f.y, from.x - f.x) - spotAngle(f); return Math.cos(a) < .3; };
