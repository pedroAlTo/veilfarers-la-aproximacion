// Who is near a point, without asking every enemy one by one. The map is cut into squares and each enemy is noted in those
// that it touches, once for each step, while the weapons work. Late in a run there are hundreds of shots and hundreds of enemies.
// It only says who may be near, in the same order as `g.foes`: whoever asks still has to look (near, in game.js).
import { FOES } from '../data/index.js';
const SIZE = 64, HEADS = 4096, SLACK = 14, none = [], head = new Int32Array(HEADS), wide = [];
let next = new Int32Array(8192), item = new Int32Array(8192), mark = new Int32Array(1024), used = 0, turn = 0, count = 0, owner = null, list = null;
const slot = (cx, cy) => (Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663)) & HEADS - 1;
function note(f, i) {
  if (f.hull) { wide.push(i); return; } const info = FOES[f.kind], r = (f.r ?? info.r) + SLACK, w = info.parts ? r + Math.max(...info.parts.map(Math.abs)) : r; f.noted = [f.x, f.y];
  if (w > 400) { wide.push(i); return; }
  for (let cy = Math.floor((f.y - r) / SIZE), y1 = Math.floor((f.y + r) / SIZE); cy <= y1; cy++) for (let cx = Math.floor((f.x - w) / SIZE), x1 = Math.floor((f.x + w) / SIZE); cx <= x1; cx++) {
    if (used === item.length) { const a = new Int32Array(used * 2), b = new Int32Array(used * 2); a.set(next); b.set(item); next = a; item = b; } const h = slot(cx, cy); item[used] = i; next[used] = head[h]; head[h] = used++;
  }
}
export function gatherCrowd(g) { owner = g; list = g.foes; count = list.length; used = wide.length = 0; head.fill(-1); if (mark.length < count) mark = new Int32Array(count * 2); for (let i = 0; i < count; i++) if (!list[i].gone) note(list[i], i); }
export const partCrowd = () => { owner = list = null; };
// A weapon has pushed or pulled an enemy: beyond what the squares allow, it is noted again.
export function shifted(g, f) { if (owner !== g || !f.noted || Math.abs(f.x - f.noted[0]) + Math.abs(f.y - f.noted[1]) < SLACK - 4) return; const i = list.indexOf(f); if (i >= 0 && i < count) note(f, i); }
function around(x, y, r) {
  let out = none; turn++; const add = i => { if (mark[i] === turn) return; mark[i] = turn; if (out === none) out = [i]; else out.push(i); }; for (const i of wide) add(i);
  for (let cy = Math.floor((y - r) / SIZE), y1 = Math.floor((y + r) / SIZE); cy <= y1; cy++) for (let cx = Math.floor((x - r) / SIZE), x1 = Math.floor((x + r) / SIZE); cx <= x1; cx++) for (let k = head[slot(cx, cy)]; k >= 0; k = next[k]) add(item[k]);
  return out.length > 1 ? out.sort((a, b) => a - b) : out;
}
// Calls `f` with each one that may be within `r`, until it answers true. `live`: also with those born meanwhile.
export function among(g, x, y, r, f, live = false) {
  const foes = g.foes, n = foes.length; let i = 0; if (owner === g && list === foes && n >= count && r < 700) { i = count; for (const k of around(x, y, r)) if (f(foes[k])) return; }
  for (; i < (live ? foes.length : n); i++) if (f(foes[i])) return;
}
