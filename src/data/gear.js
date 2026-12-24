// The modules that open with the way: five with tier 2, ten with tier 3 and five with tier 4. `at`: their value at each level; what they do is in rules/gear.js.
const m = (code, tier, name, text, at, say) => ({ code, tier, name, text, at: [0, ...at], say: say.split('|') });
export const GEAR = {
  longburn: m('M1', 2, 'Long Burn', 'What stays in place lasts longer: fire, mines, fields, poison.', [.12, .24, .36, .48, .65], '+12% duration|+24% duration|+36% duration|+48% duration|+65% duration'),
  extrabarrel: m('M2', 2, 'Extra Barrel', 'More projectiles for the weapons that throw them.', [0, 1, 1, 1, 2], '+4% damage|+1 projectile|+1 projectile, +8% damage|+1 projectile, +12% damage|+2 projectiles, +12% damage'),
  piercing: m('M3', 2, 'Piercing Rounds', 'Shots pierce more enemies.', [1, 1, 2, 2, 4], 'Pierces 1 more|Pierces 1 more, +6% damage|Pierces 2 more, +6% damage|Pierces 2 more, +12% damage|Pierces 4 more, +12% damage'),
  quills: m('M7', 2, 'Quill Plating', 'Whoever touches you is hurt and thrown back.', [20, 35, 50, 70, 100], '20 damage|35 damage|50 damage, stronger push|70 damage|100 damage, also to those around'),
  hunter: m('M15', 2, 'Hunter Eye', 'More damage to bosses and elites.', [.08, .16, .24, .32, .45], '+8% to bosses and elites|+16% to bosses and elites|+24% to bosses and elites|+32% to bosses and elites|+45% to bosses and elites'),
  coil: m('M4', 3, 'Coil Accelerator', 'Shots fly faster and reach farther.', [.12, .24, .36, .48, .6], '+12% shot speed|+24% shot speed|+36% shot speed|+48% shot speed|+60% shot speed, +10% damage'),
  unstable: m('M5', 3, 'Unstable Charge', 'Enemies may explode when they die.', [.04, .08, .12, .16, .22], '4% chance|8% chance|12% chance|16% chance|22% chance, bigger blast'),
  coating: m('M6', 3, 'Cryo Coating', 'Any hit of yours may slow.', [.05, .1, .15, .2, .25], '5% chance|10% chance|15% chance|20% chance|25% chance, for twice as long'),
  pump: m('M8', 3, 'Crimson Pump', 'Each kill may repair some hull.', [.02, .04, .06, .08, .1], '2% to recover 1|4% to recover 1|6% to recover 1|8% to recover 1|10% to recover 2'),
  evasion: m('M9', 3, 'Evasion', 'A chance to dodge a whole hit.', [.04, .08, .12, .16, .2], '4% chance|8% chance|12% chance|16% chance|20% chance'),
  adrenal: m('M10', 3, 'Adrenal Matrix', 'The less hull you have left, the harder you hit.', [.12, .24, .36, .48, .65], 'Up to +12% damage|Up to +24% damage|Up to +36% damage|Up to +48% damage|Up to +65% damage'),
  salvage: m('M12', 3, 'Salvage Drone', 'Enemies drop credits and objects more often.', [.12, .24, .36, .48, .65], '+12% drops|+24% drops|+36% drops|+48% drops|+65% drops'),
  radar: m('M13', 3, 'Sweep Radar', 'Uncovers the map from farther away and marks secrets.', [1.25, 1.5, 1.5, 2, 2], 'Map: +25% reach|Map: +50% reach|Marks secrets nearby|Map: +100% reach|Marks every secret and chest'),
  medic: m('M14', 3, 'Medical Drone', 'Repairs the hull little by little.', [.1, .2, .3, .4, .6], '0.1 hull per second|0.2 hull per second|0.3 hull per second|0.4 hull per second|0.6 hull per second'),
  targeting: m('M17', 3, 'Targeting Relay', 'The first hit on each enemy is much stronger.', [.25, .45, .65, .85, 1.2], '+25% first hit|+45% first hit|+65% first hit|+85% first hit|+120% first hit'),
  flywheel: m('M11', 4, 'Flywheel', 'You gain damage while nothing hits you. One hit resets it.', [.1, .18, .26, .34, .45], 'Up to +10% in 30 s|Up to +18% in 30 s|Up to +26% in 30 s|Up to +34% in 30 s|Up to +45% in 20 s'),
  lure: m('M16', 4, 'Decoy', 'Now and then you drop a decoy that enemies go after.', [20, 18, 18, 14, 14], 'Every 20 s, lasts 2 s|Every 18 s|Lasts 3 s|Every 14 s|Blows up at the end'),
  calm: m('M18', 4, 'Calm Protocol', 'Fear rises more slowly.', [.08, .16, .24, .32, .45], '−8% fear|−16% fear|−24% fear|−32% fear|−45% fear'),
  stasis: m('M19', 4, 'Stasis Capsule', 'When you are hit, time stops for a moment.', [.4, .6, .8, 1, 1.4], '0.4 s|0.6 s|0.8 s|1 s|1.4 s, and clears the bullets near you'),
  recycler: m('M20', 4, 'Recycler', 'A weapon may reload at once when it fires.', [.03, .06, .09, .12, .16], '3% chance|6% chance|9% chance|12% chance|16% chance'),
};
