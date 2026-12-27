// An evolution is written with five ranks. From the sixth to the tenth it grows from the fifth by these rules, and those ten are spread over its twenty levels (climb.js).
import { climbRanks, trim } from './climb.js';
export const TOP_RANK = 20;
const RANKS = 10;
const WIDE = new Set(['reach', 'area', 'blast', 'len', 'wide', 'dist', 'size', 'pull']), MORE = new Set(['shots', 'chain', 'frags', 'rays', 'jumps', 'count']), SHARE = new Set(['absorb', 'part', 'share', 'odds', 'weak']), FIXED = new Set(['splits', 'copies', 'guns', 'tails', 'kinds', 'eats', 'ice', 'cold', 'walls', 'boss', 'again', 'twice', 'guard', 'stacks', 'spread', 'born', 'end', 'elite', 'shred']);
function next(key, was, v, k) {
  if (typeof v !== 'number' || !v || FIXED.has(key)) return v; if (key === 'dmg' || key === 'slam') return trim(v * 1.2 ** k); if (key === 'heal') return trim(v * (1 + .14 * k)); if (WIDE.has(key)) return trim(v * (1 + .04 * k)); if (MORE.has(key)) return v + Math.round(v * .1 * k);
  if (key === 'life') return trim(v * (1 + .1 * k)); if (SHARE.has(key)) return Math.min(1, trim(v * (1 + .06 * k))); if (key === 'cd' || v < was) return v >= 12 ? Math.round(v * (1 - .06 * k)) : trim(v * (1 - .06 * k)); return Number.isInteger(v) && v > 1 ? Math.round(v * (1 + .1 * k)) : v === 1 && was === 0 ? v : trim(v * (1 + .1 * k));
}
const effect = by => by > 1.01 && by < 1.6 || by < .99 && by > .5 ? `${Math.round(Math.abs(by - 1) * 100)}% stronger effect` : 'stronger effect';
function words(a, b) {
  const out = [], keys = Object.keys(b).filter(k => b[k] !== a[k]), some = f => keys.some(f); if (some(k => k === 'dmg')) out.push(`${b.dmg} damage`); if (some(k => k === 'cd')) out.push('more often'); if (some(k => MORE.has(k))) out.push('more hits'); if (some(k => WIDE.has(k))) out.push('bigger'); if (some(k => k === 'life')) out.push('lasts longer');
  const rest = keys.filter(k => !['dmg', 'cd', 'life'].includes(k) && !MORE.has(k) && !WIDE.has(k)); if (rest.length && out.length < 3) out.push(out.length ? 'stronger effect' : effect(b[rest[0]] / a[rest[0]])); const s = out.slice(0, 3).join(', ') || 'stronger effect'; return s[0].toUpperCase() + s.slice(1);
}
export function grow(list) { for (const [id, f] of Object.entries(list)) { const [was, top] = f.ranks.slice(3, 5); for (let k = 1; f.ranks.length < RANKS; k++) { const r = Object.fromEntries(Object.entries(top).map(([key, v]) => [key, next(key, was[key], v, k)])); f.ranks.push(r); f.say.push(words(top, r)); } list[id] = climbRanks(f, TOP_RANK, words); } return list; }
