// Weapons and rarity. Every number to tune is in this folder.
// Distances are in world units: a tile is 16 and the default view is 960 × 540.
import { ARSENAL } from './arsenal.js';
import { LEVELS, climb } from './climb.js';
export const MAX_LEVEL = LEVELS, WEAPON_SLOTS = 4;

// Rarity of each offer. `gain`: levels it gives. `odds`: weight in the first region. Whoever takes a rare one draws again for that same thing alone, one rarity
// lower: `again` is its chance, and if it fails the draw is a common one, which ends it. A diamond with all the luck gives five levels: 2 + 1 + 1 + 1.
export const TIERS = [
  { id: 'blue', name: 'Common', gain: 1, again: 0, odds: 70 }, { id: 'purple', name: 'Rare', gain: 1, again: 1, odds: 23.5 }, { id: 'gold', name: 'Epic', gain: 1, again: .5, odds: 6 }, { id: 'diamond', name: 'Diamond', gain: 2, again: .5, odds: .5 },
];
// The rarest reward: any level or chest can turn into a diamond chest. More offers, and the high rarities `boost` times as likely.
export const RICH = { chance: .005, offers: 5, boost: 2 };
export const POWER = .057; // Extra damage for each level gained above the maximum.
// An evolved weapon, from its first level to the last: each one multiplies its damage by this, on top of POWER. With both, the last one hits about five times as hard as the first.
export const EVO_RISE = 1.0462;

// Each weapon is written in five steps, `levels[i]` its values and `say[i]` what each one brings; data/climb.js spreads them over its ten levels.
// A weapon at the top level becomes its `evolution` if the ship carries the module `needs`.
const STEPS = {
  cannon: { name: 'Pulse Cannon', text: 'Fires straight ahead.', needs: 'haste',
    levels: [{ shots: 1, dmg: 12, cd: .26 }, { shots: 2, dmg: 11, cd: .26 }, { shots: 2, dmg: 15, cd: .25 }, { shots: 3, dmg: 15, cd: .25 }, { shots: 3, dmg: 19, cd: .23, pierce: 1 }],
    say: ['', '+1 shot', '+4 damage', '+1 shot', '+4 damage, pierces one enemy'],
    evolution: { name: 'Skarrh Barrage', text: 'A fan of five piercing shots.', shots: 5, dmg: 22, cd: .22, pierce: 3, fan: .34 } },
  laser: { name: 'Laser', text: 'A beam that pierces everything in line.', needs: 'damage',
    levels: [{ dmg: 26, cd: 2.4, width: 6 }, { dmg: 38, cd: 2.3, width: 7 }, { dmg: 42, cd: 1.8, width: 8 }, { dmg: 54, cd: 1.8, width: 13 }, { dmg: 60, cd: 1.6, width: 13, rear: true }],
    say: ['', '+12 damage', 'Faster reload', 'Wider beam, +12 damage', 'Also fires backwards'],
    evolution: { name: 'Particle Lance', text: 'A constant beam that never shuts off.', dmg: 17, cd: .12, width: 15, steady: true } },
  missile: { name: 'Missiles', text: 'They seek targets and explode.', needs: 'crit',
    levels: [{ shots: 1, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 30, cd: 1.4, blast: 20 }, { shots: 3, dmg: 32, cd: 1.4, blast: 22 }, { shots: 4, dmg: 38, cd: 1.3, blast: 28 }],
    say: ['', '+1 missile', '+10 damage', '+1 missile', '+1 missile, bigger blast'],
    evolution: { name: 'Nova Swarm', text: 'Eight missiles per salvo.', shots: 8, dmg: 38, cd: 1.05, blast: 28 } },
  option: { name: 'Wingmen', text: 'Small ships that follow you and fire.', needs: 'speed',
    levels: [{ count: 1, dmg: 8, cd: .5 }, { count: 2, dmg: 8, cd: .5 }, { count: 2, dmg: 12, cd: .45 }, { count: 3, dmg: 13, cd: .42 }, { count: 4, dmg: 15, cd: .4 }],
    say: ['', '+1 wingman', '+4 damage', '+1 wingman', '+1 wingman, +2 damage'],
    evolution: { name: 'Red Squadron', text: 'Four wingmen that aim on their own and pierce.', count: 4, dmg: 24, cd: .34, pierce: 2, aim: true } },
  // Asked by the author (0.75.0): with each level it hurts more, covers a fifth more of what it covered at first, beats more often and takes more off every shot that hits the ship, up to 70 % (`guard`, in `hurt`).
  // With the armour it becomes the Aegis of the Veil (data/evolutions.js), that puts shots out at its edge.
  field: { name: 'Veil Field', text: 'Hurts whatever comes close and weakens the shots that hit you.', needs: 'area',
    levels: Array.from({ length: 10 }, (_, i) => ({ radius: Math.round(34 * (1 + .2 * i)), dmg: +(6 + 1.6 * i).toFixed(1), cd: +(.4 / (1 + .1 * i)).toFixed(3), guard: +(.07 * (i + 1)).toFixed(2) })),
    say: Array.from({ length: 10 }, (_, i) => i ? `+20% area, more damage, faster. Shots hurt ${7 * (i + 1)}% less` : ''),
    evolution: { name: 'Veil Tempest', text: 'A huge field that also slows. Shots hurt 70% less.', radius: 120, dmg: 30, cd: .18, slow: .5, guard: .7 } },
  pearl: { name: 'Pearl', text: 'Circles you, deals damage and stops bullets.', needs: 'shield',
    levels: [{ count: 1, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 22, radius: 40, spin: 3.3 }, { count: 3, dmg: 24, radius: 42, spin: 3.4 }, { count: 4, dmg: 30, radius: 46, spin: 3.6 }],
    say: ['', '+1 pearl', '+8 damage', '+1 pearl', '+1 pearl, +6 damage'],
    evolution: { name: 'Pearl Crown', text: 'Two rings of pearls turning opposite ways.', count: 7, dmg: 40, radius: 44, spin: 3.8, double: true } },
  arc: { name: 'Ion Arc', text: 'Lightning that jumps between enemies.', needs: 'armour',
    levels: [{ jumps: 3, dmg: 16, cd: 1.4, reach: 110 }, { jumps: 4, dmg: 18, cd: 1.4, reach: 115 }, { jumps: 4, dmg: 28, cd: 1.3, reach: 120 }, { jumps: 6, dmg: 30, cd: 1.3, reach: 125 }, { jumps: 7, dmg: 36, cd: 1.05, reach: 130 }],
    say: ['', '+1 jump', '+10 damage', '+2 jumps', 'Faster reload, +1 jump'],
    evolution: { name: 'Veil Lightning', text: 'Jumps across fourteen enemies.', jumps: 14, dmg: 46, cd: .75, reach: 170 } },
  turret: { name: 'Turret Fire', text: 'A turret runs round the hull and fires very fast where you are heading.', needs: 'learn',
    levels: [{ barrels: 1, dmg: 5, cd: .1 }, { barrels: 1, dmg: 7, cd: .1 }, { barrels: 1, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 10, cd: .072 }],
    say: ['', '+2 damage', 'Faster fire', 'Second barrel', '+2.5 damage, faster fire'],
    evolution: { name: 'Hunter Protocol', text: 'A second turret aims at the most dangerous enemy.', barrels: 2, dmg: 12, cd: .068, second: true } },
  ...ARSENAL,
};
export const WEAPONS = Object.fromEntries(Object.entries(STEPS).map(([id, w]) => [id, climb(w)]));
