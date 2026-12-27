// Which pairs of modules of the forest stage have a place for two roots, one on the floor and one on the ceiling, without touching: src/data/root-pairs.js, [top, bottom, x of the first, x of the second].
// `1`: the first is on the floor; `-1`: on the ceiling. To run again if the modules of the stage or ROOT (data/teeth.js) change.
import { writeFileSync } from 'node:fs';
import { newGame } from '../src/rules/game.js';
import { STAGE, ROOT, MODULE } from '../src/data/index.js';
import { rootAt, apart } from '../src/rules/lane-map.js';
import { LANE_X, TILE } from '../src/rules/world.js';
const w = newGame({ seed: 2, theme: '07', route: [0, STAGE.slipstream] }).world, x0 = LANE_X * TILE + 10 * MODULE.wide, out = { 1: [], '-1': [] }; w.stalks = []; w.posts = []; w.icicles = []; w.lane.isles = [];
for (let top = 0; top < 12; top++) for (let bottom = 0; bottom < 12; bottom++) { w.lane.cols[10] = { top, bottom }; const all = {}; for (const side of [1, -1]) { all[side] = []; for (let u = 25; u <= 175; u += 10) { const o = rootAt(w, x0 + u, side, 0); if (o) all[side].push([u, o]); } }
  for (const first of [1, -1]) { let best = null; for (const [u, a] of all[first]) for (const [v, b] of all[-first]) { if (!apart(a, b)) continue; const cost = a.rough + b.rough; if (!best || cost < best.cost) best = { cost, u, v }; } if (best) out[first].push([top, bottom, best.u, best.v]); } }
writeFileSync(new URL('../src/data/root-pairs.js', import.meta.url), `// Written by scripts/roots.mjs.\nexport const ROOT_PAIRS = ${JSON.stringify(out)};\n`); for (const f of [1, -1]) console.log(f, out[f].length, 'tops', new Set(out[f].map(p => p[0])).size, 'bottoms', new Set(out[f].map(p => p[1])).size);
