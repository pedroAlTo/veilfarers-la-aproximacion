// The powers of the ships that were bosses (data/flagships.js), and what they do by themselves.
import { FOES } from '../data/index.js';
import { emit, strike, blast, closest } from './game.js';
import { heal } from './gear.js';
import { put, shot, ray, inside, clear, chill, freeze, stun, ignite, poison, away, small, thick, throwAt, strength } from './tools.js';
const TAU = Math.PI * 2, rnd = (g, n) => (g.rng() - .5) * n, front = p => p.dir > 0 ? 0 : Math.PI;
const down = (g, x, y, w, dmg, tone, then) => ray(g, { x, y: y - g.view.h - 60, a: Math.PI / 2, len: g.view.h * 2 + 160, w, dmg, id: 'nova', tone, life: .28, through: true, quiet: true, then });
export const FLAG_POWERS = {
  // The green light looks first; where it has looked, the gates fall.
  ninth(g, s, beat) { const p = g.player, a = front(p); ray(g, { x: p.x + p.dir * 30, y: p.y, a: a + Math.sin(s.t * 5) * .3, len: 260, w: 5, dmg: 1.6 * strength(g), id: 'nova', tone: 'green', life: .1, through: true, quiet: true }); if (!beat(.8)) return; const x = p.x + p.dir * (90 + (s.n = (s.n || 0) + 1) % 3 * 70); down(g, x, p.y, 26, 104 * strength(g), 'gold', f => stun(f, .8)); emit(g, 'clank'); },
  breaker(g, s, beat) { const p = g.player; if (beat(.2)) { s.n = (s.n || 0) + .55; for (let i = 0; i < 4; i++) shot(g, { look: 'hot', id: 'nova', x: p.x, y: p.y, ...throwAt(s.n + i / 4 * TAU, 350), r: 8, life: 2.4, pierce: 3, bounce: 3, dmg: 34 * strength(g) }); } },
  systole(g, s, beat) { const p = g.player; if (s.t < .4 || !beat(.07)) return; const u = Math.min(1, (s.t - .4) / 2.3), a = p.dir > 0 ? (.5 - u) * Math.PI : (.5 + u) * Math.PI; ray(g, { x: p.x + Math.cos(a) * 30, y: p.y + Math.sin(a) * 18, a, len: g.view.w * 2, w: 20, dmg: 44 * strength(g), id: 'nova', tone: 'rose', life: .13, through: true, quiet: true }); for (const b of g.bullets) { const x = b.x - p.x, y = b.y - p.y; if (x * Math.cos(a) + y * Math.sin(a) > 0 && Math.abs(y * Math.cos(a) - x * Math.sin(a)) < 24) b.gone = true; } },
  vespera(g, s, beat) { const p = g.player; if (beat(.16)) shot(g, { look: 'bolt', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU, 430), r: 6, life: 3.4, pierce: 6, bounce: 9, cage: true, dmg: 30 * strength(g) }); clear(g, p.x, p.y, 46); },
  boreal(g, s, beat) { const p = g.player; if (beat(.1)) shot(g, { look: 'lance', id: 'nova', x: p.x + rnd(g, g.view.w * 2), y: p.y - g.view.h - 30, vx: p.dir * 60, vy: 470, r: 9, life: 2.2, ghost: true, steady: true, high: 90, pierce: 2, dmg: 46 * strength(g), then: f => freeze(f, 1.4) }); },
  caldera(g, s, beat) { const p = g.player; if (!beat(.13)) return; const a = front(p) + rnd(g, .7), v = throwAt(a, 190 + g.rng() * 120); put(g, 'zone', { look: 'fire', id: 'nova', x: p.x + p.dir * 34, y: p.y, ...v, r: 28, life: 1.9, gap: .28, dmg: 17 * strength(g), then: f => ignite(g, f, 2.5, 9 * strength(g)) }); for (const b of g.bullets) if ((b.x - p.x) * p.dir > 0 && (b.x - p.x) * p.dir < 190 && Math.abs(b.y - p.y) < 60) b.gone = true; },
  dionaea(g, s, beat) { const p = g.player; if (!beat(.85)) return; const at = thick(g, 3, 80); for (const q of at.length ? at : [{ x: p.x + p.dir * 90, y: p.y }]) put(g, 'zone', { look: 'acid', id: 'nova', x: q.x, y: q.y, r: 40, life: 1.8, gap: .3, pull: 90, from: 110, dmg: 18 * strength(g), then: f => { poison(g, f, 1, 3, 4 * strength(g)); heal(g, .12); } }); },
  meridian(g, s, beat) { const p = g.player; if ((s.n || 0) >= 12 || !beat(.31)) return; const a = -Math.PI / 2 + (s.n = (s.n || 0) + 1) / 12 * TAU; ray(g, { x: p.x, y: p.y, a, len: g.view.w * 1.4, w: 17, dmg: 118 * strength(g), id: 'nova', tone: 'gold', life: .3, through: true, quiet: true }); clear(g, p.x, p.y, 70); emit(g, 'slash'); },
  wasp(g, s, beat) { const p = g.player; if (beat(.09)) shot(g, { look: 'dart', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU, 330), turn: 7, r: 5, life: 2.4, pierce: 1, dmg: 24 * strength(g), then: f => poison(g, f, 1, 3, 3 * strength(g)) }); },
  trench(g, s, beat) { const p = g.player; if (s.on) return; s.on = true; put(g, 'zone', { look: 'whirl', id: 'nova', x: p.x, y: p.y, with: p, r: 74, life: s.life, gap: .16, pull: 120, from: 250, eats: true, dmg: 17 * strength(g) }); },
  admiral(g, s, beat) { const p = g.player; if (!beat(.42)) return; const at = thick(g, 3, 60); for (const q of at.length ? at : [{ x: p.x + p.dir * 130, y: p.y }]) { down(g, q.x, p.y, 13, 62 * strength(g), 'red'); blast(g, q.x, q.y, 40, 24 * strength(g), 'nova'); } },
  goliath(g, s, beat) { const p = g.player, W = g.view.w * .95; if (!beat(.1)) return; const n = s.n = (s.n || 0) + 1, u = (n % 14) / 13; if (n % 14 === 1) s.row = rnd(g, g.view.h * 1.1); blast(g, p.x + p.dir * (u * 2 - 1) * W, p.y + (s.row || 0) + rnd(g, 30), 58, 74 * strength(g), 'nova'); },
  titan(g, s, beat) { const p = g.player; if (beat(.24)) put(g, 'zone', { look: 'void', id: 'nova', x: p.x + p.dir * 40, y: p.y, ...throwAt(front(p) + rnd(g, .5), 230), r: 42, life: 1.7, gap: .16, pull: 60, from: 90, eats: true, dmg: 21 * strength(g) }); },
  sentinel(g, s, beat) { const p = g.player; clear(g, p.x, p.y, 120); inside(g, p.x, p.y, 330, f => stun(f, .3)); if (beat(.5)) put(g, 'wave', { look: 'star', id: 'nova', x: p.x, y: p.y, with: p, reach: 330, life: .45, dmg: 42 * strength(g), quiet: true }); },
  heart(g, s, beat) { const p = g.player; if (!beat(.72)) return; heal(g, 3); emit(g, 'beat', { k: .9 }); put(g, 'wave', { look: 'fire', id: 'nova', x: p.x, y: p.y, with: p, reach: 250, life: .5, dmg: 60 * strength(g), clears: true, quiet: true, then: f => away(g, f, p.x, p.y, 20) }); },
};
// How much more a hit does, by whom it finds; how much more all of them do; and how much sooner it fires.
export const aimed = (g, f) => { const p = g.player, x = (f.x - p.x) * p.dir; return g.ship === 'ninth' ? x > 0 && x < 210 && Math.abs(f.y - p.y) < 46 ? 1.3 : 1 : g.ship === 'trench' && x < -10 ? 1.35 : 1; };
export const seasoned = g => g.ship === 'meridian' ? 1 + Math.min(.3, g.time / 60 * .03) : 1;
export const pace = g => g.ship === 'heart' ? 1 - .2 * (g.crowd || 0) : 1;
export function sting(g, f, crit) { if (g.ship === 'caldera' && g.rng() < .125) ignite(g, f, 2.5, 8 * strength(g)); if (g.ship === 'dionaea' && crit) poison(g, f, 2, 3, 3 * strength(g)); if (g.ship === 'sentinel' && g.rng() < .05) stun(f, 1); }
export function fallen(g, f) {
  const i = FOES[f.kind]; if (g.ship === 'titan' && (i.elite || i.boss)) heal(g, 25); if (!i.xp) return;
  if (g.ship === 'breaker' && g.rng() < 1 / 7) for (let k = 0; k < 5; k++) shot(g, { look: 'hot', id: 'nova', x: f.x, y: f.y, ...throwAt(g.rng() * TAU, 330), r: 4, life: .7, dmg: 18 * strength(g), quiet: true });
  if (g.ship === 'systole' && (g.pulse = (g.pulse || 0) + 1) % 12 === 0) { emit(g, 'beat', { k: .5 }); put(g, 'wave', { look: 'fire', id: 'nova', x: g.player.x, y: g.player.y, with: g.player, reach: 130, life: .4, dmg: 34 * strength(g), quiet: true }); }
  if (g.ship === 'wasp' && g.rng() < .1) put(g, 'zone', { look: 'acid', id: 'nova', x: f.x, y: f.y, r: 30, life: 3, gap: .4, dmg: 7 * strength(g), then: o => chill(o, .6) });
}
export function broken(g) { const p = g.player; if (g.ship === 'goliath') { put(g, 'wave', { look: 'star', id: 'nova', x: p.x, y: p.y, reach: 170, life: .5, dmg: 55 * strength(g), clears: true, then: f => { if (small(f)) away(g, f, p.x, p.y, 40); } }); emit(g, 'collapse', { x: p.x, y: p.y }); } }
export function flagHabits(g, dt) {
  const p = g.player, wait = secs => { if ((g.tick = (g.tick ?? secs) - dt) > 0) return false; g.tick = secs; return true; };
  if (g.ship === 'heart') { if (wait(.5)) { let n = 0; inside(g, p.x, p.y, 300, f => { if (FOES[f.kind].xp) n++; }); g.crowd = Math.min(1, n / 20); } }
  else if (g.ship === 'boreal') { if (wait(.25)) inside(g, p.x, p.y, 95, f => chill(f, .5)); }
  else if (g.ship === 'admiral') { if (wait(4)) { const f = closest(g, p.x, p.y, 380); if (!f) { g.tick = .5; return; } for (const k of [-1, 0, 1]) shot(g, { look: 'shell', id: 'nova', x: p.x + k * 14, y: p.y - 14, ...throwAt(Math.atan2(f.y - p.y + 14, f.x - p.x) + k * .09, 380), r: 6, life: 1.4, dmg: 34 * strength(g), blast: 36 }); emit(g, 'flare', { x: p.x, y: p.y }); } }
  else if (g.ship === 'vespera' && wait(2)) { let b = null, d = 150 ** 2; for (const q of g.bullets) { const e = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (!q.gone && e < d) { d = e; b = q; } } if (!b) { g.tick = .15; return; } b.gone = true; shot(g, { look: 'bolt', id: 'nova', x: b.x, y: b.y, ...throwAt(Math.atan2(-b.vy, -b.vx), 460), r: 5, life: 1.4, pierce: 2, dmg: 40 * strength(g) }); emit(g, 'reflect', { x: b.x, y: b.y }); }
}
