// The tier of everything that can be flown or carried, from 1 to 4: blue, purple, gold and diamond, the same colours as the rarities. The screens draw a thin border with it (styles/tiers.css).
// Ships: `tier` in ships.js, out of their four bars, unless traits.js says another one.
// Weapons and modules bring theirs (arsenal.js). What is evolved is one above its weapon, and an evolution, one above the best of its two parts.
// The permanent upgrades, of the workshop and of the bench of the story: by what one of their levels costs, on average.
import { WEAPONS } from './weapons.js';
import { MODULES, FUSIONS } from './modules.js';
import { PERKS, perkCost } from './workshop.js';
export const TOP_TIER = 4, ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'], PERK_MARKS = [27, 41, 101]; // from this price on, tier 2, 3 and 4
const known = new Map(), work = id => id.startsWith('evo_') ? 1 + (WEAPONS[id.slice(4)].tier || 1) : FUSIONS[id] ? 1 + Math.max(...FUSIONS[id].of.map(gradeOf)) : (WEAPONS[id] || MODULES[id])?.tier || 1;
export function gradeOf(id) { if (!known.has(id)) known.set(id, Math.min(TOP_TIER, work(id))); return known.get(id); }
export const perkGrade = id => { const { max } = PERKS[id]; let all = 0; for (let i = 0; i < max; i++) all += perkCost(id, i); return 1 + PERK_MARKS.filter(n => all / max >= n).length; };
