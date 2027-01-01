// The way of the stage of the crystal desert (data/glass.js): the stretches of the author, one after another, with the open sky over all of them. No drawing here: draw/glass-show.js puts the same list on the screen.
// Each stretch keeps its own sand and its own crystals, whole, and every second one is seen as in a mirror, so that the sand of one always goes on in the next. Their order depends on the run. What stands behind does not change: it is the walk of the author, from the day to the night.
// It gives `rows`: which stretch goes where; `line`: how high the sand is, every 5 units; `mirrors`: its crystals, for rules/mirrors.js, in units from the start of the way and from its upper edge.
import { GLASS as G, GLASS_MAP as M, LANE } from '../data/index.js';
import { rng, shuffle } from './world.js';
import { still } from './strip.js';
const HIGH = LANE.half * 32, LONG = LANE.length * 16, WIDE = G.step * G.k, COL = 5, { max, min, floor, ceil } = Math, read = {}, bytes = s => read[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const HALL = LANE.stop * 16; // the middle of the screen before the boss
// One crystal: its left side, its foot and its height, in units.
const crystal = (n, x, foot, h, flip) => ({ n, x, y: foot - h, w: h * M.pieces[n].w / M.pieces[n].h, h, flip });
export function glass(theme, seed) {
  const r = rng(seed * 613 + 29), count = ceil(LONG / WIDE), n = ceil(LONG / COL), all = M.route.slice(0, -1), rows = [], sand = bytes(M.ground), bag = [];
  for (let j = 0; j < count; j++) { if (!bag.length) { bag.push(...shuffle(all, r)); if (bag[0] === rows.at(-1)?.id) bag.push(bag.shift()); } rows.push({ j, x: j * WIDE, id: bag.shift(), flip: j % 2 === 1 }); }
  const line = [new Float32Array(n), new Float32Array(n)]; for (const o of rows) for (let c = floor(o.x / COL); c < min(n, (o.x + WIDE) / COL); c++) { const u = floor(((c + .5) * COL - o.x) / G.k / 4); if (u >= 0 && u < 480) line[1][c] = sand[o.flip ? 479 - u : u] * G.k; }
  const mirrors = [], foot = HIGH - (G.deep - 919) * G.k; let turn = floor(r() * G.by.length), edge = -1e9; for (const o of rows) {
    const list = M.sections[o.id].mirrors.map(q => { const w = q.h * M.pieces[q.n].w / M.pieces[q.n].h; return { ...q, mid: (o.flip ? G.step - q.x - w / 2 : q.x + w / 2) * G.k + o.x }; }).sort((a, b) => a.mid - b.mid);
    for (const q of list) {
      const h0 = q.h * G.k, calm = still(q.mid, 60); if (q.mid < G.clear[0] || q.mid > HALL - G.clear[1] || calm && h0 > G.low) continue; const by = calm ? 1 : G.by[turn++ % G.by.length];
      for (const k of by > 1 ? [by, 1] : [1]) { const h = min(G.high, h0 * k), c = crystal(q.n, 0, foot, h, o.flip); c.x = q.mid - c.w / 2; if (c.x < edge + G.apart) continue; edge = c.x + c.w; mirrors.push(c); break; }
    }
  }
  if (theme.bare !== true) { const q = G.hall; mirrors.push(crystal(q.n, HALL + q.x * G.view, HIGH - (G.deep - q.base) * G.view, q.h * G.view, false)); }
  return { rows, line, mirrors, thin: null, tight: [], isles: [], open: () => true };
}
