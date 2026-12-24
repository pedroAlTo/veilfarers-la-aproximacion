// The way of the Slipstream, after the last region of the map: the author's sections, one after another, all of the same place.
// What is solid follows the drawing (data/lane-masks.js). No drawing here.
import { LANE, THEMES, SECTION, SECTIONS, MASKS, STAGES, TONGUE, JAWS, GROWTH, SHAPES } from '../data/index.js';
import { TILE, MAP_W, MAP_H, MID, LANE_X, SOLID, EMPTY, CRACKED, rng, shuffle, solidAt } from './world.js';
const read = {}, size = () => ({ X0: LANE_X * TILE, CY: MID * TILE, HALF: LANE.half * TILE }); // world.js and this file need each other: nothing of it is used while loading
const unpack = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export const masksOf = art => read[art] ||= MASKS[art].map(unpack);
// Which place comes each time: all of them before one repeats, in an order that depends on the run.
export const themeFor = (seed, nth) => THEMES[shuffle(THEMES.map((_, i) => i), rng(seed * 31 + 5))[nth % THEMES.length]];
export const drifts = kinds => kinds.filter(k => STAGES[k]?.lane).length;
export function buildLane(w, region, seed = 1) {
  const { X0, CY, HALF } = size();
  const theme = w.theme ? THEMES.find(t => t.art === w.theme) : themeFor(seed, drifts(w.kinds.slice(0, region))), r = rng(seed * 977 + region * 13 + 1), masks = masksOf(theme.art);
  const order = SECTIONS.flatMap(list => shuffle([...list], r)); w.lane = { theme, order, masks: order.map(n => masks[n - 1]), wide: order.length, high: 96, top: CY - HALF };
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < LANE.length; x++) { const i = y * MAP_W + LANE_X + x; w.tiles[i] = Math.abs(y + .5 - MID) > LANE.half ? SOLID : EMPTY; w.back[i] = 0; w.hp.delete(i); }
  w.tongues = []; w.jaws = []; w.growths = []; const free = [...Array(order.length).keys()].filter(i => i && i < 13 && order[i] !== 10), mix = ([a, b]) => a + (b - a) * r(), used = [];
  // `n` places along the way, none of them on another, where there is room between the floor and the ceiling.
  const put = (n = 0, wide, from, make) => { for (let i = 0; i < n; i++) for (let k = 0; k < 14; k++) { const x = X0 + (free[0] + from + (i + .15 + r() * .7) / n * (free.at(-1) + 1 - free[0] - from)) * SECTION * TILE, up = ground(w, x, -1), down = ground(w, x, 1); if (order[Math.floor((x - X0) / TILE / SECTION)] === 10 || down - up < 270 || used.some(([q, d]) => Math.abs(q - x) < d + wide)) continue; used.push([x, wide]); make(x, up, down, i); break; } };
  put(theme.walls, 170, .8, x => { const thick = Math.round(mix(GROWTH.thick)), tx = Math.floor(x / TILE); w.growths.push(x); for (let y = MID - LANE.half; y < MID + LANE.half; y++) { const a = Math.round(Math.sin(y * .7 + seed) * 1.6 + Math.sin(y * .31) * 1.4), i0 = y * MAP_W + tx + a; for (let q = 0; q < thick; q++) if (!solidAt(w, (tx + a + q + .5) * TILE, (y + .5) * TILE)) { w.tiles[i0 + q] = CRACKED; w.hp.set(i0 + q, GROWTH.hp); } } });
  put(theme.jaws, 210, .3, (x, up, down, n) => { for (let i = 0; i < JAWS.rows; i++) for (const side of [-1, 1]) { const at = x + (i - (JAWS.rows - 1) / 2) * JAWS.gap + side * 14, a = ground(w, at, -1), b = ground(w, at, 1); if (b - a > 200) w.jaws.push(tusk(theme, at, side, a, b, { phase: n * .3 + i * .16 + (side > 0 ? 0 : .5) }, i)); } });
  put(theme.beams, 60, .5, (x, y0, y1, i) => w.traps.push({ x, y0, y1, region, phase: (seed * .37 + i * .29) % 1 }));
  put(theme.tongues, 150, .4, (x, up, down, i) => { const side = i % 2 ? -1 : 1; w.tongues.push({ x, side, span: mix(TONGUE.span), high: (down - up) * mix(TONGUE.high), y: (side > 0 ? down : up) + side * 8, dir: r() < .65 ? -1 : 1, phase: r() }); });
  w.decor[region] = []; w.version++;
}
// The surface of the floor (side 1) or of the ceiling (-1) at a point, whatever floats between them.
export function ground(w, x, side) { const { CY, HALF } = size(); let y = CY + side * (HALF - 3); while (Math.abs(y - CY) < HALF && solidAt(w, x, y)) { y -= side * 4; if (y * side < CY * side) break; } return y; }
// What comes out of the floor or of the ceiling: a drawing of the place, as high as `share` of the way.
const WIDEST = 165; // so that there is always a way round it
export const tusk = (theme, x, side, up, down, more, n = 0, share = JAWS.high) => { const art = theme.tusk[n % theme.tusk.length], S = SHAPES[art], high = Math.min((down - up) * share, WIDEST * S.h / S.w); return { art, x, side, y: (side > 0 ? down : up) + side * 12, high, wide: high * S.w / S.h, lean: n % 2 ? 1 : -1, ...more }; };
export const shapeOf = art => read['s' + art] ||= unpack(SHAPES[art].bits);
