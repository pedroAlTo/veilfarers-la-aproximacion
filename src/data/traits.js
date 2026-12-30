// What makes each ship different in the metal, before its weapons: how fast it is, how much shield it carries, and what it takes.
//   `speed`: times the common speed. `shield`: cells of CELL points each. `armour`: what every hit loses. `screen`: part of each bullet that its shield turns away.
//   `mend`: how much faster its shield comes back. `evolved`: the weapon it brings already evolved, that takes no place.
//   `tier`: from 1 to 4. Without one, ships.js works it out of the bars; here goes the one of whoever is worth more than its bars say.
const t = (speed, shield, armour = 0, more = {}) => ({ speed, shield, armour, screen: 0, mend: 1, evolved: null, ...more });
export const TRAITS = {
  vanguard: t(1, 1.4, 1), skarrh: t(1.1, 1, 1), solaris: t(1, 1), weaver: t(1, 1.4), prism: t(1.05, 1.6, 0, { mend: 1.3 }), tempest: t(1.12, 1.2), eclipse: t(1.16, 1, 0, { screen: .3 }), cryos: t(1.04, 1.5),
  // The slow ones: they cannot get out of the way, so shots matter less to them.
  bulwark: t(.62, 3, 2, { screen: .65 }), bastion: t(.72, 2.8, 3, { screen: .5 }), magma: t(.74, 1.6, 5), ironbore: t(.8, 1.4, 5), bathy: t(.76, 1.8, 4, { screen: .3 }), grappler: t(.76, 1.4, 5), claw: t(.86, 1.4, 4), loco: t(.88, 1.6, 3), hive: t(.88, 1.6, 2), scrap: t(.92, 1.4, 3), biodome: t(.88, 2.2, 1, { mend: 1.3 }), ark: t(.9, 2, 2), mercy: t(.92, 2.2, 1, { mend: 1.4 }), arsenal: t(.92, 1.2, 2), corsair: t(1.02, 1.2, 3), obsidian: t(.96, 1.4, 3), icebreaker: t(.96, 1.6, 3), leviatan: t(.94, 1.6, 2), nautilus: t(.96, 2, 1),
  // The quick ones: next to nothing between them and the void.
  phantom: t(1.32, .8), seraph: t(1.26, 1), ronin: t(1.26, .8), racer: t(1.5, .7), dragonfly: t(1.36, .8), raven: t(1.3, .8), triplane: t(1.24, 1), mantis: t(1.22, 1.1, 1), helios: t(1.2, 1), prismatic: t(1.12, 1.4), ribbon: t(1.2, 1.1), crane: t(1.24, 1), eagle: t(1.18, 1.2),
  // Those of the shield.
  nacre: t(1.08, 2.4, 0, { mend: 1.8 }), ouroboros: t(.94, 2.4, 0, { mend: 1.3 }), chronos: t(1.02, 1.6, 0, { mend: 1.6 }), legion: t(1.04, 1.8), bubble: t(1, 2.4, 0, { mend: 1.4 }), bloom: t(.98, 1.6, 1), devourer: t(.98, 1, 3, { tier: 3 }), angler: t(1, 1.6, 1), obelisk: t(.96, 2.2, 2), railgun: t(1, 1.2, 1),
  // Those that were bosses.
  ninth: t(.68, 2.6, 4, { screen: .4 }), breaker: t(.74, 1.4, 5), systole: t(1, 1.2, 2), vespera: t(1.28, 1.2, 0, { screen: .2 }), boreal: t(1.08, 1.6, 1), caldera: t(.94, 1.4, 3), dionaea: t(.98, 1.8, 1, { mend: 1.2 }), meridian: t(1, 2, 1), wasp: t(1.3, 1, 1), trench: t(.92, 1.6, 3),
  admiral: t(.64, 2.6, 3, { screen: .5 }), goliath: t(.66, 3, 3, { screen: .3 }), titan: t(.9, 1.6, 3), sentinel: t(1.04, 2.2, 0, { mend: 1.4 }), heart: t(.86, 2, 2, { mend: 1.3 }), umbra: t(1.12, 2, 2),
  // Those of the houses, the peoples and the factions.
  amaranth: t(1.08, 1.8), joric: t(.86, 2.4, 2, { screen: .3 }), kurogane: t(1.18, 1, 1), solari: t(1.06, 2, 0, { mend: 1.3 }), valerius: t(1.04, 2.2, 0, { mend: 1.2 }), volkov: t(1.02, 1.2, 3), kaelen: t(1.04, 2, 1, { screen: .3 }),
  ailuran: t(1.3, 1, 0, { screen: .2 }), bloomstrider: t(1, 1.6, 1, { mend: 1.2 }), celestiari: t(1.2, 1.4, 0, { mend: 1.4 }), ethereal: t(1.22, 1.2), human: t(1.1, 1.4, 1), kryllian: t(.76, 1.6, 5), kryx: t(1.16, 1.2, 1), riftspinner: t(1.06, 1.6, 0, { screen: .2 }), synthetic: t(1.04, 1.6, 1),
  freefleet: t(1.34, 1.2), explorers: t(1.08, 1.8, 1), solara: t(.9, 2, 2, { mend: 1.3 }), commerce: t(.74, 2.4, 3, { screen: .3 }),
  // Those of the endings of the story.
  goshawk: t(1.14, 1.4, 2, { tier: 3 }), swift: t(1.34, 1.2, 0, { screen: .2 }), aeon: t(1, 2, 1, { mend: 1.3 }),
  // Those that come with a weapon already evolved.
  lancer: t(.96, 1, 0, { evolved: 'laser' }), orrery: t(1.02, 1.2, 0, { evolved: 'pearl' }), diamond: t(1.08, 1, 0, { evolved: 'arc', tier: 4 }), singularity: t(1.06, 1, 0, { evolved: 'field' }), rocket: t(1.08, 1.2, 1, { evolved: 'missile' }), dynamo: t(1, 1.2, 0, { evolved: 'pylon' }), comet: t(1.24, .8, 0, { evolved: 'cannon' }),
};
