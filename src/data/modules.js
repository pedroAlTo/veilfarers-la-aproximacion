// Modules: they improve the whole ship while a run lasts. Each one has ten levels.
import { GEAR } from './gear.js';
import { grow } from './ranks.js';
import { EVOLUTIONS } from './evolutions.js';
export const MODULE_SLOTS = 6;
// Seconds between two pulls of the magnet over the whole screen, at each of its levels.
export const SWEEP = [0, 0, 0, 0, 0, 0, 20, 17, 14, 11, 8];
export const MODULES = {
  hull: { name: 'Hull', text: 'The ship takes more punishment.', say: Array(10).fill('+12.5 hull') },
  armour: { name: 'Armor', text: 'Every hit hurts less.', say: Array(10).fill('−0.75 damage taken per hit') },
  shield: { name: 'Shields', text: 'A thicker shield: hits wear it down before they reach the hull.', say: Array(10).fill('+0.3 shield cells, recharges faster') },
  speed: { name: 'Engines', text: 'The ship moves faster.', say: Array(10).fill('+4.5% speed') },
  damage: { name: 'Base Damage', text: 'All weapons hit harder.', say: Array(10).fill('+5% damage') },
  crit: { name: 'Critical', text: 'You find the weak spots.', say: Array(10).fill('+2.5% critical chance') },
  haste: { name: 'Fire Rate', text: 'All weapons reload sooner.', say: Array(10).fill('−3.5% reload time') },
  area: { name: 'Area', text: 'Bigger beams, blasts and fields.', say: Array(10).fill('+5% area') },
  magnet: { name: 'Magnet', text: 'Pulls in experience crystals.', say: Array.from({ length: 10 }, (_, i) => `+${(i + 1) * 30}% reach${SWEEP[i + 1] ? `. Pulls in the whole screen every ${SWEEP[i + 1]} s` : ''}`) },
  luck: { name: 'Luck', text: 'Rare upgrades show up more often.', say: Array(10).fill('+7.5% rare upgrades') },
  learn: { name: 'Learning', text: 'You level up sooner.', say: Array(10).fill('+5% experience') },
  hope: { name: 'Hope', text: 'Your ship power charges sooner.', say: Array(10).fill('+6% Hope') },
  ...GEAR,
};
// Evolutions of two upgrades: modules, weapons or one of each. When both reach the tenth level this one is offered. They stay as they are and the
// evolution adds ranks of its own, written here in five and spread over twenty by data/ranks.js: `ranks[i]` holds its values at rank i+1 and `say[i]` what is shown.
// To add one: a line here, what it does in rules/fusions.js, an icon in draw/art.js and how it looks in draw/fusion-show.js.
export const FUSIONS = grow({
  megamagnet: { name: 'Mega Magnet', of: ['luck', 'magnet'], text: 'Every experience crystal you pick up sends out a pulse that damages enemies.', ranks: [{ dmg: 9, reach: 72 }, { dmg: 14, reach: 88 }, { dmg: 20, reach: 104 }, { dmg: 28, reach: 122 }, { dmg: 38, reach: 142 }], say: ['Pulse: 9 damage', 'Pulse: 14 damage, wider', 'Pulse: 20 damage, wider', 'Pulse: 28 damage, wider', 'Pulse: 38 damage, wider'] },
  reflector: { name: 'Energy Reflector', of: ['hull', 'armour'], text: 'Absorbs part of every hit and throws it back at the nearest enemy. It chains to others.', ranks: [{ absorb: .15, chain: 4 }, { absorb: .2, chain: 8 }, { absorb: .26, chain: 12 }, { absorb: .32, chain: 16 }, { absorb: .4, chain: 20 }], say: ['Absorbs 15%, hits 4 enemies', 'Absorbs 20%, hits 8 enemies', 'Absorbs 26%, hits 12 enemies', 'Absorbs 32%, hits 16 enemies', 'Absorbs 40%, hits 20 enemies'] },
  darkmatter: { name: 'Black Matter', of: ['damage', 'crit'], text: 'Critical hits open a burst of dark energy that stays there and keeps exploding.', ranks: [{ dmg: 10, area: 34, life: 2 }, { dmg: 15, area: 40, life: 2.5 }, { dmg: 21, area: 46, life: 3 }, { dmg: 28, area: 53, life: 3.5 }, { dmg: 37, area: 60, life: 4 }], say: ['10 damage per blast for 2 s', '15 damage for 2.5 s, wider', '21 damage for 3 s, wider', '28 damage for 3.5 s, wider', '37 damage for 4 s, wider'] },
  lifesupport: { name: 'Advanced Life Support', of: ['hope', 'learn'], text: 'Every experience crystal you pick up repairs the hull.', ranks: [{ heal: .0001 }, { heal: .0002 }, { heal: .0003 }, { heal: .0004 }, { heal: .0005 }], say: ['0.01% of the hull per crystal', '0.02% of the hull per crystal', '0.03% of the hull per crystal', '0.04% of the hull per crystal', '0.05% of the hull per crystal'] },
  dynamic: { name: 'Dynamic Shields', of: ['speed', 'shield'], text: 'The farther you fly without stopping, the faster your shields recharge.', ranks: [{ most: .5 }, { most: .9 }, { most: 1.3 }, { most: 1.7 }, { most: 2.2 }], say: ['Up to 50% faster', 'Up to 90% faster', 'Up to 130% faster', 'Up to 170% faster', 'Up to 220% faster'] },
  cluster: { name: 'Cluster Launchers', of: ['missile', 'option'], text: 'Your wingmen launch missiles that burst into micro-missiles, and those burst again.', ranks: [{ dmg: 24, splits: 2, blast: 22 }, { dmg: 30, splits: 3, blast: 25 }, { dmg: 37, splits: 4, blast: 28 }, { dmg: 45, splits: 5, blast: 32 }, { dmg: 56, splits: 5, blast: 38 }], say: ['24 damage, bursts 2 times', '30 damage, bursts 3 times, wider', '37 damage, bursts 4 times, wider', '45 damage, bursts 5 times, wider', '56 damage, bursts 5 times, much wider'] },
  megareload: { name: 'Mega Reload', of: ['area', 'haste'], text: 'Each area attack that hits several enemies adds 0.1% fire rate and area for the rest of the run.', ranks: [{ most: .15 }, { most: .2 }, { most: .25 }, { most: .3 }, { most: .4 }], say: ['Up to +15%', 'Up to +20%', 'Up to +25%', 'Up to +30%', 'Up to +40%'] },
  ...EVOLUTIONS,
});
export const FAR = 2400; // Distance without stopping at which Dynamic Shields give their most: 150 tiles.
