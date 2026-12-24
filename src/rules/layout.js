// The way through a region: halls and small chambers joined by corridors and shafts, in a grid of COLS × ROWS cells.
// A tree joins them all, so there is a single way to each dead end, and a few more links make loops. Some dead ends are
// shut by a door. What opens it is never behind another door, so nobody can be left without a way. No drawing here.
export const COLS = 4, ROWS = 5, CELL_W = 41, CELL_H = 31;
const cellAt = (c, r) => r * COLS + c, START = cellAt(0, 2), LAST = cellAt(COLS - 1, 2);
const mix = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
const near = i => { const c = i % COLS, l = Math.floor(i / COLS), out = []; if (c) out.push(i - 1); if (c < COLS - 1) out.push(i + 1); if (l) out.push(i - COLS); if (l < ROWS - 1) out.push(i + COLS); return out; };
export const far = (a, b) => Math.abs(a % COLS - b % COLS) * 1.3 + Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS));
// Grows from the start: mostly on from the last cell, sometimes from an older one, which makes a fork.
function tree(r) {
  const links = [], held = new Set([START]), open = [START]; while (open.length) { const k = r() < .62 ? open.length - 1 : Math.floor(r() * open.length), a = open[k], free = near(a).filter(n => !held.has(n)); if (!free.length) { open.splice(k, 1); continue; } const b = free[Math.floor(r() * free.length)]; held.add(b); open.push(b); links.push([a, b]); }
  return links;
}
// { links: [a, b, kind], use: what each cell holds, doors: [{ kind, cell, from, key }] }. Kind of link: way, wide, cracked.
export function layout(r) {
  let links, ends; for (let i = 0; i < 60; i++) { links = tree(r); const n = Array(COLS * ROWS).fill(0); for (const [a, b] of links) { n[a]++; n[b]++; } ends = n.flatMap((q, k) => q === 1 && k !== START && k !== LAST ? [k] : []); if (ends.length >= 4 && ends.length <= 7) break; }
  mix(ends, r); const doors = ['pass', 'console', 'guard'].slice(0, Math.min(3, ends.length)).map((kind, i) => ({ kind, cell: ends[i], from: links.find(l => l[1] === ends[i])[0] })), shut = new Set(doors.map(d => d.cell)), use = Array(COLS * ROWS).fill(null), joined = new Set(links.map(([a, b]) => a * 99 + b));
  links = links.map(([a, b]) => [a, b, !shut.has(b) && r() < .4 ? 'wide' : 'way']); use[START] = 'start'; use[LAST] = 'dock';
  // Loops: some are open, and some have a wall that has to be broken.
  const more = mix(use.flatMap((_, a) => near(a).filter(b => b > a && !shut.has(a) && !shut.has(b) && !joined.has(a * 99 + b) && !joined.has(b * 99 + a)).map(b => [a, b])), r).slice(0, 5); more.forEach(([a, b], i) => links.push([a, b, i % 2 ? 'cracked' : 'way']));
  for (const d of doors) use[d.cell] = { pass: 'second', console: 'relic', guard: 'chest' }[d.kind];
  // Three places for each of the two missions, far from each other.
  const spread = (name, n, seen) => { const taken = [...seen]; for (let i = 0; i < n; i++) { const free = mix(use.flatMap((u, k) => u ? [] : [k]), r), best = free.reduce((a, b) => { const f = k => Math.min(2.6, ...taken.map(t => far(t, k))) + r() * .8; return f(b) > f(a) ? b : a; }); use[best] = name; taken.push(best); } };
  spread('beacon', 3, [START]); spread('second', 3 - (doors.length ? 1 : 0), doors.length ? [doors[0].cell] : []);
  const free = mix(use.flatMap((u, k) => u ? [] : [k]), r); free.sort((a, b) => far(b, doors[0]?.cell ?? START) - far(a, doors[0]?.cell ?? START)); if (doors.length) { use[free[0]] = 'pass'; free.shift(); } mix(free, r);
  for (const kind of [doors.length < 3 && 'chest', doors.length < 2 && 'relic', 'log', 'hulk']) if (kind && free.length) use[free.shift()] = kind; free.forEach((k, i) => { use[k] = i % 3 === 2 ? 'node' : 'build'; }); return { links, use, doors };
}
