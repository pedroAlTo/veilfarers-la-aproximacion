// The climb. Every weapon, module and evolution is written with a few steps, and goes up in twice as many levels: the first level is
// the first step and the last level the last one, so at the top it is worth the same as always and each level on the way gives half as much.
//   What is counted (shots, jumps, flags) changes when its step is reached; what is measured (damage, reach, seconds) grows with every level.
export const LEVELS = 10;
// The step where level n is, from 1 to `steps`, with its part of the way to the next one.
export const stepAt = (n, steps = 5, levels = LEVELS) => 1 + (n - 1) * (steps - 1) / (levels - 1);
// The last whole step reached at level n: what used to be called its level, from 1 to 5. 0 if it is not on board.
export const fifth = n => n > 0 ? Math.floor(stepAt(n) + 1e-9) : 0;
export const trim = n => Math.abs(n) >= 20 ? Math.round(n) : +n.toPrecision(3);
const COUNT = new Set(['shots', 'count', 'jumps', 'pierce', 'bounce', 'barrels', 'split', 'splits', 'frags', 'twice', 'hush', 'hops', 'limbs', 'back', 'most', 'link', 'beams', 'rays', 'bombs', 'chain', 'copies', 'guns', 'tails', 'kinds', 'again', 'stacks', 'born', 'walls', 'spots', 'seeds', 'spread']);
// Two levels in a row may be worth the same when all they do is count: an offer never stops at one that brings nothing.
export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const flag = v => typeof v !== 'number' || v === 0;
export function between(key, list, u) {
  const i = Math.min(list.length - 1, Math.floor(u + 1e-9) - 1), a = list[i], b = list[Math.min(list.length - 1, i + 1)], k = u - 1 - i; if (k < 1e-6 || a === b) return a; if (typeof b !== 'number' || typeof a !== 'number') return a;
  if (COUNT.has(key) && list.every(v => Number.isInteger(v)) || list.some(flag) && list.every(v => Number.isInteger(v) && v < 3)) return a; const v = a + (b - a) * k; return Number.isInteger(a) && Number.isInteger(b) && Math.max(a, b) >= 20 ? Math.round(v) : trim(v);
}
const row = (rows, key) => rows.map(r => r[key] ?? 0), keysOf = rows => [...new Set(rows.flatMap(r => Object.keys(r)))];
const put = (o, k, v) => { if (v !== 0 || k in o) o[k] = v; return o; };
const cap = s => s && s[0].toUpperCase() + s.slice(1);

// ── Weapons ────────────────────────────────────────────────────────────────────────────────
// Half of the damage follows its steps and half goes straight up, so that no level hits less than the one before.
const HARD = (list, n) => { const a = list[0], z = list.at(-1), u = stepAt(n); return trim((between('', list, u) + a + (z - a) * (n - 1) / (LEVELS - 1)) / 2); };
const EVEN = new Set(['dmg', 'dps', 'cd', 'reach', 'radius', 'width', 'blast', 'size', 'life', 'dist', 'push', 'pull', 'speed', 'spin', 'need', 'shred', 'share', 'gain', 'burn', 'ice', 'count']);
const NAMES = { cd: 'faster reload', reach: 'longer reach', radius: 'wider', width: 'wider', blast: 'bigger blast', size: 'bigger', life: 'lasts longer', dist: 'farther', push: 'stronger push', pull: 'stronger pull', speed: 'faster', burn: 'burns longer', need: 'freezes sooner', share: 'shares more damage', gain: 'stronger boost', dps: 'stronger poison', shred: 'less armor', ice: 'freezes for longer' };
const MEASURED = /damage$|damage ×|damage for each|reload|^(much )?(wider|longer|bigger|farther|faster)|reach|area$|blast$|stronger|\blast|width|strength|length|sooner|thicker|holds longer|^for longer|freezes for|every \d+ s|for \d+ s$|\d s$|gain \d+%|shares \d+%|armor$|twice as fast/i;
export function climb(w) {
  const old = w.levels; if (old.length !== 5) return w; const keys = keysOf(old), levels = [], say = ['']; let last = 1;
  for (let n = 1; n <= LEVELS; n++) {
    const u = stepAt(n), r = {}; for (const k of keys) { const list = row(old, k), whole = COUNT.has(k) && list.every(Number.isInteger) && !(k === 'count' && list.at(-1) > 9); put(r, k, n === 1 || n === LEVELS ? list[n === 1 ? 0 : 4] : typeof list[4] !== 'number' ? list[Math.floor(u) - 1] : whole ? list[Math.floor(u + 1e-9) - 1] : k === 'count' ? Math.round((between('', list, u) + list[0] + (list[4] - list[0]) * (n - 1) / 9) / 2) : EVEN.has(k) && list.every(v => v > 0) ? HARD(list, n) : between(k, list, u)); }
    levels.push(r); if (n === 1) continue; const was = levels[n - 2], at = Math.floor(u + 1e-9), out = [], more = (r.dmg / was.dmg - 1) * 100;
    const many = old[4].count > 9; if (at > last) { out.push(...w.say[at - 1].split(', ').filter(t => !MEASURED.test(t) && !(many && /drones$/.test(t)))); last = at; }
    if (many && r.count > was.count) out.push(`+${r.count - was.count} drone${r.count - was.count > 1 ? 's' : ''}`); if (more > .5) out.push(`+${Math.round(more)}% damage`);
    // Of what is measured, only what is noticed; if nothing is, whatever changes the most.
    const grown = keys.filter(k => NAMES[k] && typeof r[k] === 'number' && r[k] !== was[k]).map(k => [NAMES[k], Math.abs(r[k] / (was[k] || r[k]) - 1)]).sort((a, b) => b[1] - a[1]); for (const [name, by] of grown) if (out.length < 3 && (by > .045 || !out.length) && !out.includes(name)) out.push(name); say.push(cap(out.slice(0, 3).join(', ')));
  }
  return { ...w, levels, say };
}

// ── What is said of a module or an evolution ───────────────────────────────────────────────
// The words of the last step reached, with the numbers of the level: each number of the text is looked up among the values it was written from.
const round = v => +v.toFixed(Math.abs(v) < 1 ? 2 : Math.abs(v) < 10 ? 1 : 0);
export function retell(text, from, now) {
  return text.replace(/\d+(?:\.\d+)?/g, d => { const n = Number(d), fits = Object.keys(from).filter(k => typeof from[k] === 'number' && [1, 100].some(m => Math.abs(Math.abs(from[k]) * m - n) < 1e-6)), hit = fits.some(k => from[k] === now[k]) ? null : fits[0]; if (hit) return round(Math.abs(now[hit]) * (Math.abs(Math.abs(from[hit]) - n) < 1e-6 ? 1 : 100)); return d; });
}
// A module of the way: `at` and `say` with five values become ten; those already written with ten stay as they are.
export function climbGear(m) {
  const old = m.at.slice(1); if (old.length !== 5) return m; const at = Array.from({ length: LEVELS }, (_, i) => between('', old, stepAt(i + 1)));
  return { ...m, at: [0, ...at], say: at.map((v, i) => { const s = Math.floor(stepAt(i + 1) + 1e-9) - 1; return retell(m.say[s], { v: old[s] }, { v }); }) };
}
// The ranks of an evolution, spread over `top` levels.
export function climbRanks(f, top, words) {
  const old = f.ranks, keys = keysOf(old), ranks = [], say = []; for (let n = 1; n <= top; n++) {
    const u = stepAt(n, old.length, top), s = Math.floor(u + 1e-9) - 1, r = {}; for (const k of keys) put(r, k, between(k, row(old, k), u)); ranks.push(r); const said = retell(f.say[s], old[s], r); say.push(n > 1 && (say.includes(said) || s >= 5 && !f.whole) ? words(ranks[n - 2], r) : said);
  } return { ...f, ranks, say };
}
