// The crystals of the desert (data/glass.js, MIRROR): they send back everything that is made of energy, whoever fired it, at the angle at which it came; and what they have sent back hurts anybody.
// The outline of each one is that of its picture (glass-map.js). Here is only where a shot or a ray meets it and where it goes from there; what that does, in echoes.js.
// `L.mirrors`: all of them. In the world: `x`, `y`, `w`, `h`, its box; `edges`: its sides, with what is outside them; `lit`: when something hit it last, and `at`: where.
import { GLASS as G, GLASS_MAP as M, MIRROR } from '../data/index.js';
import { solidAt } from './world.js';
const COL = 64, { hypot, max, min, floor, abs, cos, sin } = Math;
export function setMirrors(L, list, x0, top) {
  L.mirrors = list.map(o => {
    const k = o.h / M.pieces[o.n].h, x = o.x + x0, y = o.y + top, poly = M.edges[o.n].map(([u, v]) => [x + (o.flip ? o.w - u * k : u * k), y + v * k]), area = poly.reduce((s, [a, b], i) => { const [c, d] = poly[(i + 1) % poly.length]; return s + a * d - c * b; }, 0), way = area > 0 ? 1 : -1;
    const edges = poly.map(([a, b], i) => { const [c, d] = poly[(i + 1) % poly.length], l = hypot(c - a, d - b) || 1; return [a, b, c - a, d - b, way * (d - b) / l, -way * (c - a) / l]; }), xs = poly.map(q => q[0]), ys = poly.map(q => q[1]); return { ...o, x, y, k, poly, edges, x0: min(...xs), x1: max(...xs), y0: min(...ys), y1: max(...ys), tone: G.tones[o.n], lit: -9, at: null };
  });
  L.shelf = new Map(); for (const m of L.mirrors) for (let c = floor((m.x0 - x0) / COL); c <= floor((m.x1 - x0) / COL); c++) { if (!L.shelf.has(c)) L.shelf.set(c, []); L.shelf.get(c).push(m); }
}
const NONE = [];
export function inMirror(L, x, y) {
  for (const m of L.shelf.get(floor((x - L.x0) / COL)) || NONE) { if (x < m.x0 || x > m.x1 || y < m.y0 || y > m.y1) continue; let into = false; for (const [a, b, u, v] of m.edges) if (b > y !== b + v > y && x < a + (y - b) / v * u) into = !into; if (into) return m; } return null;
}
// The side that a straight step meets first, or the last one that it goes in by: how far along it, from 0 to 1, and what is outside that side.
function facet(L, x, y, dx, dy, last) {
  let best = null; const a = floor((min(x, x + dx) - L.x0) / COL), b = floor((max(x, x + dx) - L.x0) / COL), y0 = min(y, y + dy), y1 = max(y, y + dy); let seen = null; for (let c = a; c <= b; c++) for (const m of L.shelf.get(c) || NONE) {
    if (m === seen || m.y0 > y1 || m.y1 < y0) continue; seen = m; for (const [p, q, u, v, nx, ny] of m.edges) { if (dx * nx + dy * ny >= 0) continue; const det = dx * v - dy * u; if (abs(det) < 1e-9) continue; const t = ((p - x) * v - (q - y) * u) / det, s = ((p - x) * dy - (q - y) * dx) / det; if (t < 1e-7 || t > 1 || s < 0 || s > 1 || best && (last ? t <= best.t : t >= best.t)) continue; best = { t, nx, ny, m }; }
  } return best;
}
const BACK = 74; // how far back a shot is taken that was born inside a crystal, because whoever fired it was against it
// A step of something that flies. Null when it meets no crystal; otherwise where it ends, where it goes from there (`ux`, `uy`), and each place where it was sent back.
export function bounce(w, x, y, dx, dy) {
  const L = w.lane; if (!L?.mirrors) return null; let hit = facet(L, x, y, dx, dy); const hits = [], far = hypot(dx, dy); if (!far) return null;
  if (!hit) { if (!inMirror(L, x, y)) return null; const u = dx / far, v = dy / far; hit = facet(L, x - u * BACK, y - v * BACK, u * BACK, v * BACK, true); if (!hit) return null; x -= u * BACK * (1 - hit.t); y -= v * BACK * (1 - hit.t); hit = { ...hit, t: 0 }; }
  for (let i = 0; i < MIRROR.most && hit; i++) { x += dx * hit.t; y += dy * hit.t; hits.push({ m: hit.m, x, y }); const d = 2 * (dx * hit.nx + dy * hit.ny), k = 1 - hit.t; dx = (dx - d * hit.nx) * k; dy = (dy - d * hit.ny) * k; const l = hypot(dx, dy) || 1; x += dx / l * .05 + hit.nx * .03; y += dy / l * .05 + hit.ny * .03; if (l < 1e-6) break; hit = facet(L, x, y, dx, dy); }
  const l = hypot(dx, dy) || 1; return { x: x + dx, y: y + dy, ux: dx / l, uy: dy / l, hits };
}
// The way of a ray of light: a list of points, from where it is born. `len`: how far it goes; after each crystal, at least MIRROR.tail more. The ground stops it, unless it goes `through`.
export function lightPath(w, x, y, a, len, through = false) {
  const L = w.lane, path = [[x, y]], hits = []; let u = cos(a), v = sin(a), rest = len; const free = most => { if (through) return most; let d = 4; while (d < most && !solidAt(w, x + u * d, y + v * d)) d += 8; return min(d, most); };
  if (inMirror(L, x, y)) { const o = bounce(w, x, y, u * 1e-3, v * 1e-3); if (o) { ({ x, y } = o); u = o.ux; v = o.uy; path[0] = [x, y]; path.push([x, y]); hits.push(...o.hits); rest = max(rest, MIRROR.tail); } }
  for (let i = 0; i <= MIRROR.most; i++) {
    const f = i < MIRROR.most ? facet(L, x, y, u * rest, v * rest) : null, most = f ? f.t * rest : rest, d = free(f ? max(0, most - .5) : most); if (!f || d < most - 8.5) { path.push([x + u * d, y + v * d]); break; }
    x += u * most; y += v * most; path.push([x, y]); hits.push({ m: f.m, x, y }); const k = 2 * (u * f.nx + v * f.ny); u -= k * f.nx; v -= k * f.ny; x += u * .05 + f.nx * .03; y += v * .05 + f.ny * .03; rest = max(rest - most, MIRROR.tail);
  } return { path, hits };
}
// How far it is from a point to a stretch of a ray.
export const offRay = ([x0, y0], [x1, y1], x, y) => { const u = x1 - x0, v = y1 - y0, k = max(0, min(1, ((x - x0) * u + (y - y0) * v) / (u * u + v * v || 1))); return hypot(x0 + u * k - x, y0 + v * k - y); };
