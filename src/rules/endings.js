// The powers of the three ships of the story (data/endings.js), and what they do by themselves.
import { emit, blast, closest } from './game.js';
import { put, shot, ray, inside, clear, stun, thick, throwAt, strength } from './tools.js';
const NEAR = 190, CROWD = { each: .015, top: .24 }, HOURS = { each: .01, top: .3 }, FIRST = 1.5;
export const ENDING_POWERS = {
  goshawk(g, s, beat) { const p = g.player; if (!beat(.17)) return; const at = thick(g, 4, 60), q = at.length ? at[s.n = ((s.n || 0) + 1) % at.length] : closest(g, p.x, p.y, 520) || { x: p.x + p.dir * 180, y: p.y }, h = g.view.h * .9, lean = p.dir * h * .55; shot(g, { look: 'sun', id: 'nova', x: q.x - lean, y: q.y - h, ...throwAt(Math.atan2(h, lean), 780), r: 9, life: .95, high: 900, steady: true, ghost: true, pierce: 6, dmg: 38 * strength(g), mind(o) { if (o.y < q.y) return; o.gone = true; blast(g, o.x, o.y, 66, 40 * strength(g), 'nova'); } }); },
  swift(g, s, beat) { const p = g.player; clear(g, p.x + p.dir * 50, p.y, 60); if (!beat(.07)) return; const u = .06 + Math.abs(Math.sin(s.t * 4.2)) * .8, front = p.dir > 0 ? 0 : Math.PI; for (const k of [-1, 1]) ray(g, { x: p.x + p.dir * 18, y: p.y, a: front + k * u, len: 430, w: 8, dmg: 21 * strength(g), id: 'nova', tone: 'rift', life: .1, through: true, quiet: true }); if (u < .12 && g.time > (s.cut || 0)) { s.cut = g.time + .4; emit(g, 'slash'); } },
  // Whoever it holds gets, at the end, everything at once.
  aeon(g, s, beat) { const p = g.player, held = s.held ||= new Set(); clear(g, p.x, p.y, 210); if (s.t > s.life - .12) { if (!s.done) { s.done = true; for (const f of [...held].slice(0, 40)) if (!f.gone) blast(g, f.x, f.y, 34, 120 * strength(g), 'nova'); emit(g, 'collapse', { x: p.x, y: p.y }); } return; } if (!beat(.25)) return; inside(g, p.x, p.y, 330, f => { stun(f, .5); held.add(f); }); if ((s.n = (s.n || 0) + 1) % 4 === 1) put(g, 'wave', { look: 'sound', id: 'nova', x: p.x, y: p.y, with: p, reach: 330, life: .9, dmg: 8 * strength(g), quiet: true }); },
};
export const told = g => g.ship === 'goshawk' ? 1 + Math.min(CROWD.top, (g.crowd || 0) * CROWD.each) : g.ship === 'aeon' ? 1 + Math.min(HOURS.top, Math.floor(g.time / 60) * HOURS.each) : 1;
export const first = (g, f) => g.ship === 'swift' && f.hp >= f.maxHp ? FIRST : 1;
export function endingHabits(g, dt) { if (g.ship !== 'goshawk' || (g.counting = (g.counting || 0) - dt) > 0) return; g.counting = .2; g.crowd = inside(g, g.player.x, g.player.y, NEAR, () => {}); }
