// The workshop: what is bought between games with cores, and stays. `each`: what one level gives; `cost`: of the first level, and each one costs more.
// What each level of the ship gives by itself in a run: hull, and this part more damage, speed and resistance (`each`). The workshop takes each of the three to 2 % and to 3 %. `fastest`: the most speed that comes from it.
export const RAISE = { hull: 2, each: .01, fastest: 1 };
export const PERKS = {
  hull: { name: 'Hull', say: '+10 hull', max: 5, cost: 8 }, armour: { name: 'Armor', say: '−1 damage taken per hit', max: 4, cost: 14 }, shield: { name: 'Shields', say: '+1 shield cell', max: 2, cost: 45 }, regen: { name: 'Repair', say: '+1 hull every 10 seconds', max: 3, cost: 18 },
  damage: { name: 'Base Damage', say: '+6% damage', max: 5, cost: 12 }, haste: { name: 'Fire Rate', say: '−4% reload time', max: 5, cost: 12 }, crit: { name: 'Critical', say: '+3% critical chance', max: 5, cost: 10 }, critical: { name: 'Critical Damage', say: '+20% critical damage', max: 3, cost: 16 },
  area: { name: 'Area', say: '+5% area', max: 4, cost: 10 }, speed: { name: 'Engines', say: '+4% speed', max: 3, cost: 10 }, magnet: { name: 'Magnet', say: '+25% reach', max: 4, cost: 6 }, learn: { name: 'Learning', say: '+5% experience', max: 4, cost: 12 },
  luck: { name: 'Luck', say: '+20% rare upgrades', max: 3, cost: 18 }, hope: { name: 'Hope', say: 'Power charges 10% sooner', max: 3, cost: 14 }, reroll: { name: 'Reroll', say: 'One free reroll per run', max: 3, cost: 9 }, greed: { name: 'Prospecting', say: '+15% cores', max: 3, cost: 15 }, trail: { name: 'Cold Trail', say: '+1 minute per region until the Devourer', max: 5, cost: 10 }, revive: { name: 'Second Life', say: 'Once per run, return with half hull', max: 1, cost: 90 },
  // What the ship gains with every level of a run, from 1 % to 3 %.
  rise_damage: { name: 'Rising Damage', say: '+1% more damage with every ship level', max: 2, costs: [80, 200] }, rise_speed: { name: 'Rising Speed', say: '+1% more speed with every ship level', max: 2, costs: [80, 200] }, rise_armour: { name: 'Rising Resistance', say: '+1% more resistance with every ship level', max: 2, costs: [80, 200] },
  // Room for one more thing, weapon or module, on top of what the ship can carry.
  slots: { name: 'Hardpoints', say: '+1 weapon or module on board', max: 5, costs: [50, 100, 200, 400, 800] },
};
export const perkCost = (id, level) => PERKS[id].costs?.[level] ?? Math.round(PERKS[id].cost * (1 + level * .8));
// Cores that each thing leaves. They are kept even when the ship is lost.
export const CORES = { elite: 3, boss: 12, step: 1, mission: 4, wreck: 10, champ: .3, devourer: 60 };
