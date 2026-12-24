// The bosses of the side-scrolling stage. Each one has a single place where it can be hurt.
//   `make`: what it needs. `meets`: whether a shot touches it. `wound`: false when the blow does nothing. `think`: what it does. `tell`: what its bar says. `bumps`: whether it touches the ship.
import { HARVESTER, GUARDIAN, FOES } from '../data/index.js';
import { TILE } from './world.js';
import { ground, tusk } from './lane-map.js';
import { place } from './lane-machines.js';
import { emit, clamp } from './game.js';
import { CY, HALF, left, right, fire, to, add, finish } from './lane.js';
const phaseTo = (g, f, n) => { f.phase = n; f.wait = 1.6; g.bullets.length = 0; emit(g, 'phase', { kind: f.kind, level: n, x: f.x, y: f.y }); };
// Life goes down by thirds: a phase never runs over into the next one.
function bleed(g, f, dmg, q, cuts) { const cut = f.maxHp * (cuts[f.phase - 1] ?? 0); f.hp = Math.max(cut, f.hp - dmg); f.flash = .08; if (q.kind === 'wave') emit(g, 'number', { x: f.x, y: f.y - 40, value: Math.round(dmg), crit: true }); if (f.hp <= 0) finish(g, f); else if (f.hp <= cut) phaseTo(g, f, f.phase + 1); return true; }
const row = (g, f, v, dt, m = 110) => { f.y = clamp(f.y + clamp(g.player.y - f.y, -v * dt, v * dt), CY - HALF + m, CY + HALF - m); };
const ray = (g, f, h, warn, life, off = 0) => { g.lashes.push({ y: f.y + off, off, h, t: 0, warn, life: warn + life, x: f.x - f.tip, dir: -1, look: 'rose', by: f, tied: true }); f.sweep = warn + life; emit(g, 'warn'); };

// ── The Harvester: four shutters in a channel, and a core that opens and shuts behind them ──
const H = HARVESTER, harvester = {
  make: (f, hard) => Object.assign(f, { shutters: H.at.map(() => H.shutter * hard), open: 0, tip: H.long }),
  // The rest of its hull stops the shots.
  meets(g, f, q) { const x = q.x - f.x, y = Math.abs(q.y - f.y); if (y < H.channel + q.r * .4) { const at = f.shutters.length ? H.at[H.at.length - f.shutters.length] : H.heart - 14; return x >= at && x < at + 40; } return x > -H.long * .92 && x < H.long && y < H.body * (x < -60 ? 1 : .8) && y > (x < -60 ? H.channel : -1); },
  wound(g, f, dmg, q) {
    const x = q.x - f.x; if (Math.abs(q.y - f.y) >= H.channel + q.r * .4 || f.t < 2) return false; f.flash = .08;
    if (f.shutters.length) { f.shutters[0] -= dmg; if (f.shutters[0] <= 0) { f.shutters.shift(); emit(g, 'boom', { x: f.x + x, y: f.y, r: 13, kind: 'plate' }); if (!f.shutters.length) { f.open = H.open; phaseTo(g, f, 2); } } return true; }
    return f.open > 0 && bleed(g, f, dmg, q, [1, .5]);
  },
  think(g, f, dt) {
    const L = g.lane, place = L.x + g.view.w * H.hold; f.dir = -1; if (f.phase > 1 && (f.open -= dt) < -H.shut) f.open = H.open; f.core = f.phase > 1 && f.open > 0; if (f.sweep > 0) f.sweep -= dt;
    if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = 1; emit(g, 'lash'); } return; } if (f.dash) { f.x -= H.ram * f.dash * dt; if (f.x < left(g) + 210) f.dash = -.45; if (f.dash < 0 && f.x >= place) { f.x = place; f.dash = 0; f.open = H.open; } return; }
    if (f.x > place) { f.x -= 150 * dt; return; } if (!(f.sweep > 0) || !f.still) row(g, f, f.sweep > 0 ? 28 : 58, dt); if ((f.wait -= dt) > 0) return; const n = f.beat++;
    if (f.phase > 2 && n % 5 === 4) { f.mark = 1; f.wait = 1.6; emit(g, 'warn'); return; }
    if (n % 4 === 3) { f.still = f.phase < 2; ray(g, f, 15, 1.1, f.phase > 1 ? 1.5 : .6); f.wait = f.phase > 1 ? 3 : 2.2; return; }
    if (f.phase > 1 && n % 4 === 1) { for (const q of [-1, 1]) for (let i = 0; i < 2; i++) add(g, 'wasp', f.x + 60, f.y + q * (90 + i * 26)); f.wait = 1.6; return; }
    for (const y of [-84, -52, 52, 84]) fire(g, f.x - 196, f.y + y, Math.PI, 260, 4); if (f.phase > 2) for (const q of [-.5, .5]) fire(g, f.x - 190, f.y, to(g, f) + q, 150); f.wait = f.phase > 1 ? 1.05 : 1.35;
  },
  bumps: (f, p) => FOES.harvester.parts.some(q => Math.abs(f.x + q * f.dir - p.x) < FOES.harvester.r + 10) && Math.abs(f.y - p.y) < FOES.harvester.r + 4,
  tell: f => f.shutters.length ? 'Fly in front of its mouth: break the shutters' : f.open > 0 ? 'Core open' : 'Core shut',
};

// ── The guardians: only the inside of the mouth, and only while it is open. What grows in front of them guards it ──
const M = GUARDIAN, mouth = f => [f.x + f.own.core[0], f.y + f.own.core[1]], hidden = f => f.sunk > .5;
// It floats at its height, and leaves through the right edge.
const seat = (g, f, dt) => { const y = CY + (f.high ?? 0) + Math.sin(f.t * 1.1) * 9; f.y = f.sunk > .5 ? y : f.y + (y - f.y) * Math.min(1, dt * 2); };
const grow = (g, x, side, more, share, n) => { const o = tusk(g.lane.theme, x, side, ground(g.world, x, -1), ground(g.world, x, 1), more, n, share); g.world.jaws.push(o); return o; };
// What comes out under the ship and round it, by turns from the floor and from the ceiling.
const strike = (g, f) => { for (let i = -1; i < 2; i++) grow(g, g.player.x + 24 + i * 165, i ? -f.side : f.side, { from: g.lane.t + Math.abs(i) * .35 }, .56, i + 1); emit(g, 'warn'); };
// One more in front of it for each phase, that goes up and down across its mouth.
const guard = (g, f) => { while (f.wall.length < Math.min(2, f.phase)) { const n = f.wall.length; f.wall.push(grow(g, f.x - f.own.size[0] / 2 - 26 - n * 62, n ? -f.side : f.side, { phase: n * .5 }, .5, n)); } };
const unguard = (g, f) => { g.world.jaws = g.world.jaws.filter(o => !f.wall.includes(o)); f.wall = []; };
const OWN = {
  // It breathes in, and the ship with it. Its mouth is wide open meanwhile.
  inhale(g, f) { f.open = Math.max(f.open, .4); g.lane.wind = f.busy > .3 ? 118 : 0; if (f.busy < .1 && !f.spat) { f.spat = true; g.lane.wind = 0; const [x, y] = mouth(f); for (let i = 0; i < 17; i++) if (i % 6 !== 3) fire(g, x, y, Math.PI / 2 + (i + .5) / 17 * Math.PI, 165, 4); emit(g, 'lash'); } },
  // It throws itself along the hall, and goes back.
  bite(g, f) { const u = 1 - f.busy / 2.6; f.lunge = u < .3 ? -u * 40 : u < .55 ? -12 + (u - .3) / .25 * 250 : 238 * (1 - (u - .55) / .45); if (u > .3 && !f.spat) { f.spat = true; emit(g, 'lash'); } },
  // Its light comes out turning, by the only way out it has.
  whirl(g, f, dt) { f.open = Math.max(f.open, .4); if ((f.drip = (f.drip || 0) - dt) > 0) return; f.drip = .14; const [x, y] = mouth(f), a = Math.PI + Math.sin(f.t * 3.1) * 1.15; fire(g, x, y, a, 150, 4); fire(g, x, y, 2 * Math.PI - a, 120, 4); },
  // Saws that cross the hall, one after another, each by its own way.
  saws(g, f) { if (f.busy > 2.4 - (f.thrown = f.thrown || 0) * .6 || f.thrown > f.phase) return; const y = CY + [-70, 70, 0, -110][f.thrown] * f.side; add(g, 'disc', f.x - 150, y, { wide: 70, phase: f.thrown * 2 }); f.thrown++; emit(g, 'slash'); },
  // Two cannons come up beside it, and stay until they fall.
  beams(g, f) { if (f.spat) return; f.spat = true; const near = g.foes.filter(o => o.role === 'aimer' && !o.gone).length; for (const side of [1, -1].slice(near)) { const o = place(g, 'aimer', f.x - f.own.size[0] / 2 - 40 - (side > 0 ? 0 : 40), side); o.hp = o.maxHp = 60 * g.lane.hard; emit(g, 'fell', { x: o.x, y: o.y }); } },
  // It spits what it has been digging out.
  rocks(g, f, dt) { f.open = Math.max(f.open, .4); if ((f.drip = (f.drip || 0) - dt) > 0) return; f.drip = .34; const [x, y] = mouth(f); add(g, g.rng() < .25 ? 'boulder' : 'rock', x - 30, y, { vy: (g.rng() < .5 ? -1 : 1) * (20 + g.rng() * 110) }); emit(g, 'blast', { x, y, r: 26, small: true }); },
  // Tongues of fire, one after another, over the whole hall.
  flares(g, f) { if (f.spat) return; f.spat = true; emit(g, 'warn'); const way = g.rng() < .5 ? 1 : -1; for (let i = 0; i < 2 + f.phase; i++) { const x = g.lane.x + way * (-.75 + i * .42) * g.view.w * .8, side = i % 2 ? -f.side : f.side, up = ground(g.world, x, -1), down = ground(g.world, x, 1); g.world.tongues.push({ x, side, span: 210, high: (down - up) * .62, y: (side > 0 ? down : up) + side * 8, dir: -way, from: g.lane.t + i * .55 }); } },
};
const guardian = {
  make: f => Object.assign(f, { own: M[f.kind], side: 1, sunk: 1, open: -.5, busy: 0, lunge: 0, tip: -M[f.kind].core[0] + 20, wall: [] }),
  meets(g, f, q) { if (hidden(f)) return false; const [x, y] = mouth(f), [w, h] = f.own.size; if (Math.abs(q.y - y) < M.r + q.r * .5 && q.x < x + 8) return q.x > x - 26; return ((q.x - f.x) / (w * .4)) ** 2 + ((q.y - f.y) / (h * .43)) ** 2 < 1; },
  wound(g, f, dmg, q) { const [x, y] = mouth(f); if (!(f.open > 0) || f.sunk > .1 || Math.abs(q.y - y) > M.r + q.r * .5 || q.x < x - 40 || q.x > x + 34) return false; const was = f.phase; bleed(g, f, dmg, q, [.66, .33]); if (f.phase !== was && !f.gone) { f.open = -.6; f.busy = f.lunge = 0; g.lane.wind = 0; f.move = true; unguard(g, f); } return true; },
  think(g, f, dt) {
    const L = g.lane, home = L.x + g.view.w * M.hold; f.dir = -1; f.seat ??= home; f.x = f.seat - f.lunge + f.sunk * f.sunk * (g.view.w * .5 + f.own.size[0]); seat(g, f, dt); if (f.sweep > 0) f.sweep -= dt;
    if (f.move) { f.open = Math.min(f.open, 0); if ((f.sunk += dt / M.sink) >= 1) { f.sunk = 1; f.move = false; f.side *= -1; f.turn = ((f.turn || 0) + 1) % 3; f.high = M.heights[f.turn]; f.seat = home - 10 - g.rng() * 60; f.wait = 1.4; f.pause = .5; } return; }
    if (f.sunk > 0) { if ((f.pause = (f.pause || 0) - dt) < 0) { f.sunk = Math.max(0, f.sunk - dt / M.sink); if (!f.sunk) { guard(g, f); } } return; }
    if (f.open > 0) { if ((f.open -= dt) <= 0) f.open = 0; } else if ((f.open -= dt) < -M.shut) { f.open = M.open; f.wait = Math.min(f.wait, .6); } f.core = f.open > 0;
    if (f.busy > 0) { f.busy -= dt; OWN[f.own.own](g, f, dt); if (f.busy <= 0) { f.lunge = 0; L.wind = 0; } return; } if ((f.wait -= dt) > 0) return;
    const n = f.beat++ % 8, [x, y] = mouth(f), a = Math.atan2(g.player.y - y, g.player.x - x), quick = f.phase > 1 ? .8 : 1;
    if (n === 1 || n === 5) { strike(g, f); f.wait = 2.2 * quick; } else if (n === 3) { f.busy = 2.6; f.spat = false; f.thrown = 0; emit(g, f.own.own === 'inhale' ? 'gravity' : 'warn'); f.wait = .8; }
    else if (n === 6) { for (let i = 0; i < 2 + f.phase; i++) add(g, 'dart', f.x - 60, f.y - f.side * 90 + i * 30); f.wait = 2.2; } else if (n === 7) { f.move = true; unguard(g, f); f.wait = 1.2; }
    else { if (n % 4) for (let i = -2; i < 3; i++) fire(g, x, y, a + i * .2, 165, 4); else for (let i = 0; i < 15; i++) if (i % 5 !== 2) fire(g, x, y, Math.PI / 2 + (i + .5) / 15 * Math.PI, 118, 4); if (f.phase > 2) ray(g, f, 11, 1, .8, f.own.core[1]); f.wait = 1.7 * quick; }
  },
  bumps: (f, p) => !hidden(f) && ((p.x - f.x) / (f.own.size[0] * .42)) ** 2 + ((p.y - f.y) / (f.own.size[1] * .45)) ** 2 < 1,
  tell: f => f.sunk > 0 ? 'It is coming back at another height' : f.busy > 0 && f.own.own === 'inhale' ? 'It breathes in: fly away, and shoot into it' : f.busy > 0 && f.own.own === 'flares' ? 'Fire from the ground: over it, or through the arch' : f.open > 0 ? 'It is open: shoot into its light' : 'It is shut. Wait for it to open.',
};
export const LANE_BOSS = { harvester, gorger: guardian, mandible: guardian, shellback: guardian, crucible: guardian, ...Object.fromEntries(['oldshaft', 'oracle', 'observatory', 'nightbloom', 'orrery', 'archivist', 'turbine'].map(k => [k, guardian])) };
export const laneTell = f => LANE_BOSS[f.kind].tell(f);
