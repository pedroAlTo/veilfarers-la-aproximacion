// Chapter Eight: whoever answers the crew list, and what each one of them does in the last fight. They say nothing while it lasts, and none of it changes how the boss is fought.
// `S.crew`: { id: true when they answered, false when they did not }; whoever is not aboard is not in it. The row of faces at the bottom is screens/roll.js.
import { ANSWERS } from '../story/chapter-eight.js';
import { emit, boss, stats, mend, mendShield, strike, drop, seen, closest } from './game.js';
import { FOES } from '../data/index.js';
import { partsOf } from './weakness.js';
// Each one in turn, one every few seconds, and then again from the first. `sour`: whoever gets on with the player this badly does not answer.
export const HELP = { every: 5.2, first: 2.4, sour: -3, lit: 1.6 };
// Those who quarrelled in chapter six, by the ways taken in the third and in the fifth: when the truth was told they fight together and it lasts twice as long, and when it was covered up the second one is not there.
const PAIRS = { AA: ['bloomstrider', 'kurogane'], BA: ['joric', 'amaranth'], AB: ['valerius', 'ethereal'], BB: ['joric', 'kaelen'] };
export const pairOf = S => PAIRS[(S.ways[3] || 'A') + (S.ways[5] || 'A')];
// Those who slept a hundred years, and who would have liked to be told.
const LATE = ['kryllian', 'pilot', 'rift-spinner', 'bloomstrider', 'valerius', 'joric', 'celestiari'];
export function count(S) {
  const out = {}, here = ANSWERS.filter(w => S.has(w)); for (const w of here) out[w] = (S.ties[w] || 0) > HELP.sour; if (S.flags.row === 'cover') { const w = pairOf(S)[1]; if (w in out) out[w] = false; }
  if (S.flags.years === 'hidden') { const hurt = here.filter(w => LATE.includes(w)).sort((a, b) => (S.ties[a] || 0) - (S.ties[b] || 0)); if (hurt.length && hurt.every(w => out[w])) out[hurt[0]] = false; } S.crew = out; return out;
}
const near = (g, more = 60) => g.foes.filter(f => !f.gone && !FOES[f.kind].boss && !f.of && seen(g, f, more)), put = (g, id, o) => { g.places[id] = { t: 0, on: true, look: id, ...o }; };
// `k` is 2 for the two who do it together.
const DOES = {
  kryx: (g, k) => mend(g, stats(g).hull * .14 * k),
  kryllian: (g, k) => { g.hope = Math.min(100, g.hope + 40 * k); g.over = Math.max(g.over, 3 * k); },
  pilot: (g, k) => put(g, 'wing', { x: g.player.x - g.view.w * 1.1, y: g.player.y - 70, v: 380, left: 3.4 * k, wait: 0, dmg: 26 }),
  'rift-spinner': (g, k) => { for (const f of near(g)) f.slow = Math.max(f.slow || 0, 5 * k); put(g, 'web', { x: g.player.x, y: g.player.y, left: 1.4 }); },
  bloomstrider: (g, k) => put(g, 'bloom', { x: g.player.x, y: g.player.y, left: 9 * k }),
  valerius: g => drop(g, g.player.x + g.player.dir * 60, g.player.y, 'chest'),
  joric: g => { mendShield(g, 99); },
  celestiari: (g, k) => { g.veins = Math.max(g.veins || 0, 14 * k); },
  'lisa-park': (g, k) => { for (let i = 0; i < 3 * k; i++) drop(g, g.player.x + (g.rng() - .5) * 220, g.player.y + (g.rng() - .5) * 140, ['credit', 'repair', 'overdrive', 'credit', 'module'][Math.floor(g.rng() * 5)]); },
  amaranth: (g, k) => { g.over = Math.max(g.over, 8 * k); },
  kurogane: (g, k, b) => { const all = partsOf(g, b).slice(0, k); if (!all.length) b.stun = Math.max(b.stun || 0, 1.5 * k); for (const f of all) { f.hp = Math.min(f.hp, 1); strike(g, f, 1e6, 'nova'); } },
  ethereal: g => { g.spare = Math.max(g.spare || 0, .5); },
  kaelen: (g, k) => { g.player.inv = Math.max(g.player.inv, 3.5 * k); },
  solari: (g, k) => { const p = g.player, a = g.lure = { x: p.x - p.dir * 120, y: p.y - 60, vx: 0, vy: 0, lure: true, left: 5 * k }; g.decoy = a; },
  volkov: (g, k) => put(g, 'broadside', { x: g.player.x, y: g.player.y, left: 2.2 * k, wait: 0, dmg: 44 }),
  nyx: (g, k) => { g.draws = Math.max(g.draws || 0, 6 * k); },
  celestia: (g, k, b) => { b.stun = Math.max(b.stun || 0, 3 * k); for (const q of g.bullets) q.gone = true; },
  captain: g => { g.spare = 1; },
};
export const HELPERS = Object.keys(DOES);
const fire = (g, o, x, y, v) => { const f = closest(g, x, y, 900) || boss(g); if (!f) return; const a = Math.atan2(f.y - y, f.x - x); g.shots.push({ id: 'cannon', kind: 'pulse', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4, dmg: o.dmg * (1 + g.level * .085), pierce: 1, gold: true }); };
export function stepHelp(g, S, dt) {
  const b = boss(g), p = g.player, P = g.places, H = g.help ||= { t: HELP.every - HELP.first, i: 0, who: null, lit: 0 }; H.lit = Math.max(0, H.lit - dt); if (!H.lit) H.who = null;
  if (b && (H.t += dt) >= HELP.every) {
    H.t = 0; const all = ANSWERS.filter(w => S.crew?.[w]); if (all.length) { const w = all[H.i++ % all.length], pair = S.flags.row === 'truth' ? pairOf(S) : [], both = pair.includes(w) && pair.every(q => S.crew[q]); DOES[w](g, both ? 2 : 1, b); H.who = both ? pair : [w]; H.lit = HELP.lit; emit(g, 'help', { x: p.x, y: p.y, who: w }); }
  }
  // What takes a while.
  const w = P.wing; if (w) { w.x += w.v * dt; w.y += (p.y - 70 - w.y) * dt; if ((w.left -= dt) <= 0 || w.x > p.x + g.view.w * 1.3 && (w.x = p.x - g.view.w * 1.1, w.left < 1)) delete P.wing; else if ((w.wait -= dt) <= 0) { w.wait = .13; fire(g, w, w.x + 26, w.y, 460); } }
  const v = P.broadside; if (v) { v.x = p.x; v.y = p.y; if ((v.left -= dt) <= 0) delete P.broadside; else if ((v.wait -= dt) <= 0) { v.wait = .2; for (const y of [-34, 34]) fire(g, v, p.x - p.dir * 26, p.y + y, 420); } }
  const h = P.bloom; if (h) { if ((h.left -= dt) <= 0) delete P.bloom; else if (Math.hypot(h.x - p.x, h.y - p.y) < 110) mend(g, stats(g).hull * .03 * dt); }
  const q = P.web; if (q && (q.left -= dt) <= 0) delete P.web; if (g.veins) g.veins = Math.max(0, g.veins - dt);
  if (g.lure) { g.lure.left -= dt; g.lure.x += Math.sin(g.time * 3) * 40 * dt; if (g.lure.left <= 0) { if (g.decoy === g.lure) g.decoy = null; g.lure = null; } }
  if (g.draws) { g.draws = Math.max(0, g.draws - dt); for (const o of g.shards) o.pulled = true; for (const o of g.items) if (!o.still) { const d = Math.hypot(p.x - o.x, p.y - o.y) || 1; o.x += (p.x - o.x) / d * 260 * dt; o.y += (p.y - o.y) / d * 260 * dt; } }
}
// When it is over nothing of it is left.
export function rest(g) { for (const id of ['wing', 'broadside', 'bloom', 'web']) delete g.places[id]; if (g.lure && g.decoy === g.lure) g.decoy = null; g.lure = g.help = null; g.veins = g.draws = g.spare = 0; }
