// The way of the Slipstream, after the last region of the map: the author's modules of floor and ceiling, all of the same place.
// What is solid follows the drawing (data/lane-masks.js). No drawing here.
import { LANE, THEMES, MACHINES, MODULE, MASKS, STAGES, TONGUE, JAWS, GROWTH, SHAPES } from '../data/index.js';
import { TILE, MAP_W, MAP_H, MID, LANE_X, SOLID, EMPTY, CRACKED, rng, shuffle, solidAt } from './world.js';
const read = {}, size = () => ({ X0: LANE_X * TILE, CY: MID * TILE, HALF: LANE.half * TILE }); // world.js and this file need each other: nothing of it is used while loading
const unpack = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export const masksOf = art => read[art] ||= { top: MASKS[art].top.map(unpack), bottom: MASKS[art].bottom.map(unpack) };
// Which place comes each time: all of them before one repeats, in an order that depends on the run.
export const themeFor = (seed, nth) => THEMES[shuffle(THEMES.map((_, i) => i), rng(seed * 31 + 5))[nth % THEMES.length]];
export const drifts = kinds => kinds.filter(k => STAGES[k]?.lane).length;
// How far a module comes out, at each of its 40 columns.
const HIGH = 42, WIDE = 40, bit = (m, u, v) => m[(v * WIDE + u) >> 3] >> (7 - ((v * WIDE + u) & 7)) & 1;
const reach = (art, side, n) => read[art + side + n] ||= Array.from({ length: WIDE }, (_, u) => { const m = masksOf(art)[side][n]; let far = 0; for (let v = 0; v < HIGH; v++) if (bit(m, u, v)) far = Math.max(far, side === 'top' ? v + 1 : HIGH - v); return far * 5; });
export function buildLane(w, region, seed = 1) {
  const { X0, CY, HALF } = size();
  const theme = w.theme ? THEMES.find(t => t.art === w.theme) : themeFor(seed, drifts(w.kinds.slice(0, region))), art = theme.art, r = rng(seed * 977 + region * 13 + 1), has = { ...MACHINES, ...theme.has }, cols = [], pick = n => Math.floor(r() * n);
  // Floor and ceiling go each on its own, and the room between them is always enough. The first ones and the hall of the boss are low.
  const total = Math.ceil(LANE.length * TILE / MODULE.wide), hall = Math.floor((LANE.stop * TILE - 480) / MODULE.wide), room = (a, b) => { const p = reach(art, 'top', a), q = reach(art, 'bottom', b); return 2 * HALF - Math.max(...p.map((v, i) => v + Math.max(...q.slice(Math.max(0, i - 4), i + 5)))); };
  const low = side => [...Array(12).keys()].filter(n => Math.max(...reach(art, side, n)) <= MODULE.quiet), calm = [low('top'), low('bottom')];
  for (let i = 0; i < total; i++) { const quiet = i < 3 || i >= hall, old = cols.slice(-3); let c; for (let k = 0; k < 60; k++) { c = quiet ? { top: calm[0][pick(calm[0].length)], bottom: calm[1][pick(calm[1].length)] } : { top: pick(12), bottom: pick(12) }; if ((quiet || !old.some(o => o.top === c.top || o.bottom === c.bottom)) && room(c.top, c.bottom) >= MODULE.room) break; } cols.push(c); }
  w.lane = { theme, cols, ...{ tops: masksOf(art).top, bottoms: masksOf(art).bottom }, wide: total, high: HALF * 2 / 5, top: CY - HALF, isles: [] };
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < LANE.length; x++) { const i = y * MAP_W + LANE_X + x; w.tiles[i] = Math.abs(y + .5 - MID) > LANE.half ? SOLID : EMPTY; w.back[i] = 0; w.hp.delete(i); }
  Object.assign(w, { tongues: [], jaws: [], growths: [], machines: [], presses: [], gates: [], cores: [], heat: [] }); const mix = ([a, b]) => a + (b - a) * r(), used = [], from = X0 + 620, to = X0 + hall * MODULE.wide - 200;
  // `n` places along the way, none of them on another, where there is room between the floor and the ceiling.
  const put = (n, wide, make, least = 230) => { for (let i = 0; i < n; i++) for (let k = 0; k < 30; k++) { const x = from + (k < 15 ? (i + .1 + r() * .8) / n : r()) * (to - from), up = ground(w, x, -1), down = ground(w, x, 1); if (down - up < least || used.some(([q, d]) => Math.abs(q - x) < d + wide)) continue; used.push([x, wide]); make(x, up, down, i); break; } };
  put(has.isles, 150, (x, up, down, i) => { const art3 = 'prop' + (i + pick(2)) % 3, S = SHAPES[`${art}/${art3}`], wide = Math.min(150 + r() * 30, S.w * MODULE.scale), high = wide * S.h / S.w, over = r() < .5, free = down - up - high; if (free < 130) return; const y = up + high / 2 + (over ? Math.min(free * .3, 44) : free - Math.min(free * .3, 44)); w.lane.isles.push({ art: art3, x, y, wide, high, flip: r() < .5, bits: shapeOf(`${art}/${art3}`) }); }, 260);
  // Blocks of 2 × 2 tiles, from the floor to the ceiling.
  put(has.walls, 120, x => { const thick = Math.round(mix(GROWTH.thick)), bx = Math.floor(x / TILE / 2) * 2; w.growths.push(x); for (let y = MID - LANE.half; y < MID + LANE.half; y += 2) for (let q = 0; q < thick; q++) { const tx = bx + (q + (Math.sin(y * .5 + seed) > .3 ? 1 : 0)) * 2; if ([0, 1, 2, 3].some(k => !solidAt(w, (tx + (k & 1) + .5) * TILE, (y + (k >> 1) + .5) * TILE))) for (let k = 0; k < 4; k++) { const at = (y + (k >> 1)) * MAP_W + tx + (k & 1); w.tiles[at] = CRACKED; w.hp.set(at, GROWTH.hp); } } });
  put(theme.tusk.length ? has.jaws : 0, 190, (x, up, down, n) => { for (let i = 0; i < JAWS.rows; i++) for (const side of [-1, 1]) { const at = x + (i - (JAWS.rows - 1) / 2) * JAWS.gap + side * 14, a = ground(w, at, -1), b = ground(w, at, 1); if (b - a > 200) w.jaws.push(tusk(theme, at, side, a, b, { phase: n * .3 + i * .16 + (side > 0 ? 0 : .5) }, i)); } });
  put(has.presses, 90, (x, up, down, i) => w.presses.push({ x, y: (up + down) / 2, up, down, phase: i * 1.7 + r() * 3 }));
  put(has.beams, 60, (x, y0, y1, i) => w.traps.push({ x, y0, y1, region, phase: (seed * .37 + i * .29) % 1 }));
  put(has.tongues, 150, (x, up, down, i) => { const side = i % 2 ? -1 : 1; w.tongues.push({ x, side, span: mix(TONGUE.span), high: (down - up) * mix(TONGUE.high), y: (side > 0 ? down : up) + side * 8, dir: r() < .65 ? -1 : 1, phase: r() }); });
  put(has.saws, 90, (x, up, down) => w.machines.push({ role: 'saw', x, up, down, phase: r() * 6 }));
  put(has.pistons, 80, (x, up, down, i) => w.machines.push({ role: 'piston', x, up, down, side: i % 2 ? -1 : 1, phase: r() * 4 }));
  put(has.serpents, 170, (x, up, down, i) => w.machines.push({ role: 'serpent', x, up, down, side: i % 2 ? 1 : -1, phase: r() * 5 }));
  put(has.gates, 70, (x, up, down) => w.gates.push({ x, y: (up + down) / 2 }), 200); put(has.cores, 34, (x, up, down) => w.cores.push({ x, y: up + (down - up) * (.3 + r() * .4) }), 150);
  // The edges that burn: only where the ground is not steep.
  if (has.heat) { const flat = []; for (let i = 4; i < hall - 2; i++) for (const side of [-1, 1]) { const line = Array.from({ length: 21 }, (_, k) => ground(w, X0 + i * MODULE.wide + k * 10 - (k === 20 ? 1 : 0), side)); if (Math.max(...line) - Math.min(...line) < 75) flat.push([i, side]); } while (flat.length && w.heat.length < has.heat) w.heat.push(...flat.splice(pick(flat.length), 1)); }
  w.machines.sort((a, b) => a.x - b.x); w.decor[region] = []; w.version++;
}
// The surface of the floor (side 1) or of the ceiling (-1) at a point, whatever floats between them.
export function ground(w, x, side) { const { CY, HALF } = size(); let y = CY + side * (HALF - 3); while (Math.abs(y - CY) < HALF && solidAt(w, x, y)) { y -= side * 4; if (y * side < CY * side) break; } return y; }
// What comes out of the floor or of the ceiling: a drawing of the place, as high as `share` of the way.
const WIDEST = 165; // so that there is always a way round it. And no piece is drawn larger than it is.
export const tusk = (theme, x, side, up, down, more, n = 0, share = JAWS.high) => { const piece = theme.tusk[n % theme.tusk.length], art = `${theme.art}/${piece}`, S = SHAPES[art], high = Math.min((down - up) * share, WIDEST * S.h / S.w, S.h * MODULE.scale); return { art, piece, x, side, y: (side > 0 ? down : up) + side * 12, high, wide: high * S.w / S.h, lean: n % 2 ? 1 : -1, ...more }; };
export const shapeOf = art => read['s' + art] ||= unpack(SHAPES[art].bits);
// Where a cannon stands, near `x`: the flattest ground, so that it neither floats nor sinks. Never inside a wall of blocks.
export function seat(w, x, side) { let best = null; for (let d = 0; d <= 130; d += 10) for (const q of d ? [x + d, x - d] : [x]) { const list = [-32, -16, 0, 16, 32].map(k => ground(w, q + k, side) * side), low = Math.max(...list), rough = low - Math.min(...list) + d * .06 + (low * side * side < (MID * TILE) * side + 50 ? 999 : 0); if (!best || rough < best.rough) best = { rough, x: q, y: low * side }; } return best; }
