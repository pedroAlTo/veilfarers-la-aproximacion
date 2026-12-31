// The Classic mode: the side stages in a row. What the ship picks up goes on to the next one, a blow without a shield is a ship less, and everything gives points. Its numbers are in data/modes.js.
import { CLASSIC, FLIERS, STAGE, THEMES } from '../data/index.js';
import { emit } from './game.js';
const P = CLASSIC.points, themeOf = (c, n) => THEMES.find(t => t.id === c.order[n]);
export const LAST = CLASSIC.order.length;
export const record = () => ({ order: [...CLASSIC.order], stage: 0, score: 0, chain: 1, ships: CLASSIC.ships, kit: null, left: 0, aside: {} });
// `chained`: what the multiplier counts for.
export function gain(g, n, chained = false) { const c = g.classic; if (c) c.score += Math.round(n * (chained ? c.chain : 1)); }
// What falls. While the boss is there it calls more and more: those give nothing.
export function downed(g, f) { if (g.classic && !g.lane.boss) gain(g, Math.max(P.least, Math.round(FLIERS[f.role].hp * P.foe / 50) * 50), true); }
export function squad(g) { const c = g.classic; if (!c || g.lane.boss) return; gain(g, P.squad, true); if (c.chain < P.chain) { c.chain++; emit(g, 'chain', { n: c.chain }); } }
// Whether what has just fallen leaves a badge.
export const thrifty = g => { const c = g.classic; return c.stage > 0 && c.left++ % CLASSIC.spare > 0; };
// A badge: a ship more, or points when there is nothing left to raise.
export function badge(g, full) { gain(g, full ? P.spare : P.badge, true); }
export function another(g) { const L = g.lane; if (L.lives >= CLASSIC.most) return false; L.lives++; return true; }
export function broken(g) { if (g.classic) g.classic.chain = 1; }
// How much its enemies hold: they go on from where the stage before left them.
export const holds = (g, along) => { const n = g.classic.stage, [a, b] = [CLASSIC.tough[n], CLASSIC.tough[n + 1]]; return a + (b - a) * along; };
export const chief = g => CLASSIC.hard[g.classic.stage], swift = g => g.classic ? 1 + CLASSIC.shots * g.classic.stage : 1;
// The end of a stage, and the only way on: the next one, or the end.
export function cleared(g) { const c = g.classic, L = g.lane; gain(g, P.boss + P.deeper * c.stage + P.clear * L.lives + (L.fell ? 0 : P.whole)); }
export function wayOn(g) { const t = themeOf(g.classic, g.classic.stage + 1); return t ? { to: STAGE.slipstream, name: t.name, look: STAGE[t.place] } : { to: 'win' }; }
// What the ship takes with it from one stage to the next.
// A portal with a `theme` of its own brings that stage forward: all of them are gone through once, whatever the way.
export function pack(g, o) { const c = g.classic, L = g.lane, at = o?.theme ? c.order.indexOf(o.theme) : -1; if (at > c.stage) c.order.splice(c.stage + 1, 0, ...c.order.splice(at, 1)); c.kit = { gun: L.gun, arms: L.arms, guard: L.guard, back: L.back, bag: L.bag }; c.ships = L.lives; c.stage++; g.world.theme = c.order[c.stage]; }
export const unpack = g => ({ ...g.classic.kit, lives: g.classic.ships });
// The name of each stage gone through, for the screens.
export const stagesOf = (c, n) => c.order.slice(0, n).map((_, i) => themeOf(c, i).name);
