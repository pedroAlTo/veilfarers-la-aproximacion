import { BESTIARY } from './bestiary.js';
import { MID_FOES } from './midbosses.js';
import { GLASS_FOES } from './glass.js';
// How fast they rise, all of it together: a quarter slower since 0.75.0, as the author asked.
const RATE = .75;
// Threat: enemies grow stronger with the clock. One level every THREAT seconds.
export const THREAT = 45, REGION_TIME = 150 * RATE; // strength that a region adds, in seconds of this clock
// The regions are mazes and take longer than that: the clock of the enemies goes this much slower than that of the run.
export const DRAG = .45 * RATE, STRIDE = 72 * RATE; // and what each region crossed adds to it
export const LATE = 1080; // Seconds in a region before the Reaper comes for the ship. After the arrow that helps whoever is lost (rules/guide.js), so that it is of use.
// By second, and by level of threat. A small ship takes two or three blows from the start. From LONG seconds on their life grows in a straight line, and from level HARD their blows grow half as fast.
const LONG = 620, HARD = 14, life = t => 2.1 + t / 72 + (t / 128) ** 2;
// While the shield holds, this part of a blow still reaches the hull. Armour never takes off more than `armour` of a blow.
export const LEAK = .25, PLATED = .65;
// Late in a run the clock of the enemies runs faster and faster: from second SURGE.from, `k` for each second beyond, squared. A ship that lasts an hour is no longer ahead of them.
export const SURGE = { from: 900, k: 2.2e-4 * RATE };
const felt = n => n < HARD ? n : HARD + (n - HARD) * .5; // from level HARD each one counts half
export const RISE = { hp: t => t < LONG ? life(t) : life(LONG) * (1 + (t - LONG) / 260), blow: n => 1 + .056 * felt(n), swift: n => 1 + .014 * felt(n), speed: .018, haste: .035, champion: .018, most: .22, boss: .14 };

// The waves start slow and far away. With each level of threat, up to the last of PACE.full, the enemies fly faster, come closer, fire more often and are more.
// Each pair: at the first level, and at that one. `fly`: their speed. `shot`: that of their bullets. `gap`: the distance they keep. `rest`: time between attacks. `crowd`: how many.
export const PACING = { full: 15, fly: [.46, 1], shot: [.55, 1], gap: [1.5, .85], rest: [2, .85], crowd: [.42, 1] };
export const paceOf = (what, threat) => { const [a, b] = PACING[what]; return a + (b - a) * Math.min(1, (threat - 1) / (PACING.full - 1)); };
// How much harder every blow of theirs is than what its own number says. CELL: points of a cell of shield; it grows half as much as their blows do.
// The bosses follow the clock and the level of the ship. There are two values, one of each, and what counts is the middle of both; when one is much greater than the other, the middle between that and the greater.
// `life`: that of the level is its cube by this. `blow`: what its hits grow with each level past `calm`, up to `most` times. `apart`: from how many times one is greater the change begins, and where it is complete.
export const RIVAL = { life: 8, calm: 10, blow: .024, most: 3, apart: [2, 4] };
export const BLOW = 1.5, CELL = 26, TRAPPED = .5;
// hp, r: collision radius, dmg: contact damage, xp: size of the shard it drops. `mind`: how it behaves (game.js).
// gun: { n: bullets, fan: angle between them, v: speed, wait: seconds, gap: distance it keeps, way: what its shots do instead of going straight (data/shots.js) }.
// The weak spots of the bosses. `share`: life of each piece. `open`: seconds exposed before it calls its pieces again. `stun`: seconds without firing once they fall.
// Titan: seconds with its ribs shut and gaping. Goliath: what gets through by the front and by the back. Colossus: seconds between scrap, and what each one mends.
// Sentinel: seconds between hourglasses, until the sand falls, dazed when it breaks, and what it wins over what it had. Heart: what each artery mends in a second.
export const WEAK = { share: { pillbox: .04, pylon: .04, plate: .035, scrap: .02, tentacle: .04, mirror: .06, hourglass: .045, sphere: .025, artery: .03 }, open: 9, stun: 1.6, shut: 6, gape: 6.5, snap: 1.2, chest: [2, 7, 54, 34], inside: 2, outside: .12, front: .25, back: 1.5, rear: .8, bare: .45, scrap: 10, gain: .035, glass: 11, fall: 8, daze: 4.5, rewind: .03, mend: .0025 };
export const FOES = {
  ...BESTIARY, ...GLASS_FOES, ...MID_FOES,
  // Machines: the station and the belt.
  scout: { hp: 7, r: 8, dmg: 7, speed: 46, xp: 1, mind: 'brood' }, wasp: { hp: 15, r: 9, dmg: 9, speed: 72, xp: 2, mind: 'spurt' }, blade: { hp: 11, r: 11, dmg: 10, speed: 104, xp: 1, mind: 'dart', group: 3 },
  ironclad: { hp: 40, r: 14, dmg: 11, speed: 46, xp: 3, mind: 'gunship', gun: { n: 2, fan: .14, v: 104, wait: 2.5, gap: 170 } }, stalker: { hp: 62, r: 13, dmg: 13, speed: 62, xp: 5, mind: 'gunship', gun: { n: 3, fan: .2, v: 122, wait: 2.3, way: 'zig', gap: 150 } },
  barrier: { hp: 66, r: 14, dmg: 12, speed: 44, xp: 5, mind: 'gunship', guard: true, gun: { n: 1, fan: 0, v: 100, wait: 3.2, way: 'seek', gap: 120 } }, layer: { hp: 46, r: 12, dmg: 10, speed: 36, xp: 4, mind: 'layer', drops: 1, lays: 'seeker' }, bomber: { hp: 82, r: 15, dmg: 13, speed: 40, xp: 6, mind: 'layer', drops: 3, lays: 'seeker' }, seeker: { hp: 6, r: 6, dmg: 12, speed: 98, xp: 0, mind: 'hunter', life: 7 },
  disk: { hp: 26, r: 11, dmg: 11, speed: 58, xp: 2, mind: 'brood' }, mechabug: { hp: 22, r: 10, dmg: 11, speed: 80, xp: 2, mind: 'weave' }, sentry: { hp: 80, r: 14, dmg: 12, speed: 44, xp: 6, mind: 'gunship', guard: true, gun: { n: 1, fan: 0, v: 112, wait: 2.9, way: 'seek', gap: 130 } }, skimmer: { hp: 58, r: 13, dmg: 12, speed: 70, xp: 5, mind: 'pass', gun: { n: 2, fan: .1, v: 132, wait: 2, gap: 180 } }, strike: { hp: 84, r: 14, dmg: 14, speed: 74, xp: 6, mind: 'gunship', gun: { n: 4, fan: .12, v: 130, wait: 2.2, gap: 190 } }, escort: { hp: 16, r: 7, dmg: 10, speed: 104, xp: 1, mind: 'hunter' },

  // Creatures: inside the Star-Eater and in the Veil.
  swarmer: { hp: 8, r: 9, dmg: 8, speed: 48, xp: 1, mind: 'brood', veil: true }, finned: { hp: 17, r: 9, dmg: 10, speed: 76, xp: 2, mind: 'weave', veil: true }, beetle: { hp: 30, r: 11, dmg: 11, speed: 66, xp: 3, mind: 'gunship', veil: true, gun: { n: 2, fan: 0.5, v: 118, wait: 2.6, way: 'wait', gap: 130 } }, parasite: { hp: 10, r: 8, dmg: 9, speed: 108, xp: 1, mind: 'dart', group: 4, veil: true },
  mosquito: { hp: 24, r: 10, dmg: 11, speed: 78, xp: 3, mind: 'flutter', veil: true, gun: { n: 1, fan: 0, v: 135, wait: 2, gap: 140, look: 'veil' } }, carapace: { hp: 86, r: 14, dmg: 14, speed: 40, xp: 6, mind: 'layer', veil: true, drops: 2, lays: 'spore' }, spore: { hp: 8, r: 7, dmg: 13, speed: 92, xp: 0, mind: 'hunter', veil: true, life: 7 },
  spinner2: { hp: 32, r: 12, dmg: 12, speed: 84, xp: 3, mind: 'hunter', veil: true }, reaper: { hp: 62, r: 14, dmg: 15, speed: 54, xp: 5, mind: 'xiphos', veil: true, parts: [-16, 6] }, weaver: { hp: 74, r: 13, dmg: 13, speed: 42, xp: 6, mind: 'gunship', veil: true, gun: { n: 5, fan: .24, v: 84, wait: 3, gap: 160, look: 'veil' } }, carrier: { hp: 92, r: 15, dmg: 14, speed: 40, xp: 5, mind: 'brood', veil: true, splits: 'parasite' }, plasma: { hp: 88, r: 14, dmg: 14, speed: 64, xp: 6, mind: 'gunship', veil: true, gun: { n: 1, fan: 0, v: 138, wait: 2.2, way: 'split', gap: 180, look: 'veil' } },
  brood: { hp: 7, r: 8, dmg: 7, speed: 44, xp: 1, veil: true }, dart: { hp: 9, r: 9, dmg: 9, speed: 92, xp: 1, group: 4 }, fang: { hp: 58, r: 13, dmg: 12, speed: 48, xp: 4, mind: 'gunship', veil: true, gun: { n: 2, fan: .1, v: 122, wait: 2.3, way: 'zig', gap: 170, look: 'veil' } }, hunter: { hp: 30, r: 11, dmg: 12, speed: 78, xp: 3, veil: true }, xiphos: { hp: 50, r: 11, dmg: 14, speed: 48, xp: 4, veil: true }, krill: { hp: 95, r: 15, dmg: 13, speed: 30, xp: 7, veil: true },
  // Things that drift.
  rock: { hp: 14, r: 8, dmg: 8, speed: 30, xp: 1 }, boulder: { hp: 100, r: 20, dmg: 15, speed: 20, xp: 6, mind: 'rock' }, virus: { hp: 20, r: 11, dmg: 9, speed: 34, xp: 1, mind: 'rock', veil: true }, spikeball: { hp: 105, r: 15, dmg: 18, speed: 24, xp: 6, mind: 'rock', veil: true }, crate: { hp: 14, r: 10, dmg: 0, speed: 10, xp: 0, mind: 'rock' },
  // Fixed. `seat`: half their height, to stand on a floor or hang from a ceiling.
  turret: { hp: 40, r: 9, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 8, gun: { n: 1, fan: .22, v: 92, wait: 2.1 } }, flak: { hp: 46, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 13, mind: 'turret', gun: { n: 3, fan: .2, v: 96, wait: 2.6 } }, rail: { hp: 90, r: 13, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 13, mind: 'turret', gun: { n: 1, fan: 0, v: 215, wait: 2.6, r: 5 } }, laserturret: { hp: 38, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', gun: { n: 2, fan: .08, v: 118, wait: 2.1 } },
  artillery: { hp: 84, r: 12, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 16, mind: 'turret', gun: { n: 4, fan: .14, v: 118, wait: 2.7, r: 4 } }, pillarlaser: { hp: 80, r: 12, dmg: 12, speed: 0, xp: 7, fixed: true, seat: 23, mind: 'turret', veil: true, gun: { n: 1, fan: 0, v: 230, wait: 1.9, r: 5, look: 'veil' } },
  cannon: { hp: 50, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', veil: true, gun: { n: 3, fan: .16, v: 104, wait: 2.4, look: 'veil' } }, bioturret: { hp: 44, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 9, mind: 'turret', veil: true, gun: { n: 5, fan: .3, v: 84, wait: 2.8, look: 'veil' } }, spores: { hp: 80, r: 14, dmg: 8, speed: 0, xp: 8, fixed: true, seat: 14, mind: 'nest', veil: true },
  // The laser cannon of the Slipstream, small, in the regions (rules/cannon.js, LANCER).
  lancer: { hp: 84, r: 11, dmg: 10, speed: 0, xp: 7, fixed: true },
  crystalmine: { hp: 30, r: 10, dmg: 14, speed: 0, xp: 2, fixed: true, mind: 'mine', veil: true, look: 'veil' }, emp: { hp: 22, r: 9, dmg: 12, speed: 0, xp: 2, fixed: true, mind: 'mine' }, spike: { hp: 26, r: 9, dmg: 12, speed: 0, xp: 2, fixed: true, mind: 'mine', veil: true, look: 'veil' }, barrel: { hp: 8, r: 8, dmg: 0, speed: 0, xp: 0, fixed: true, seat: 15, mind: 'still', blast: 52 }, sac: { hp: 8, r: 8, dmg: 0, speed: 0, xp: 0, fixed: true, seat: 14, mind: 'still', veil: true, blast: 52 },
  // Elites: each one carries a chest.
  walker: { name: 'Siege Walker', hp: 420, r: 20, dmg: 16, speed: 42, xp: 25, elite: true, parts: [-22, 14], gun: { n: 5, fan: .2, v: 104, wait: 2.6 }, brings: 'seeker' }, dread: { name: 'Dreadnought', hp: 600, r: 18, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 50], gun: { n: 7, fan: .17, v: 100, wait: 2.6 } },
  gunner: { name: 'Iron Gunship', hp: 660, r: 19, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 48], gun: { n: 6, fan: .13, v: 116, wait: 2.3 }, brings: 'escort' },
  behemoth: { name: 'Behemoth', hp: 640, r: 20, dmg: 20, speed: 42, xp: 30, elite: true, veil: true, parts: [-42, -12, 18, 44], gun: { n: 5, fan: .26, v: 92, wait: 3, look: 'veil' }, brings: 'swarmer' }, brooder: { name: 'Abyssal Broodcarrier', hp: 700, r: 22, dmg: 20, speed: 38, xp: 32, elite: true, veil: true, parts: [-36, -8, 24], gun: { n: 7, fan: .24, v: 88, wait: 3, look: 'veil' }, brings: 'spore' },
  leviathan: { name: 'Void Leviathan', hp: 760, r: 18, dmg: 21, speed: 52, xp: 34, elite: true, veil: true, parts: [-46, -16, 16, 46], gun: { n: 6, fan: .2, v: 110, wait: 2.4, look: 'veil' } }, golem: { name: 'Crystal Titan', hp: 860, r: 24, dmg: 22, speed: 32, xp: 36, elite: true, veil: true, parts: [-24, 0, 24], gun: { n: 9, fan: .18, v: 104, wait: 2.7, look: 'veil' }, brings: 'hunter' },
  frigate: { name: 'Rift Frigate', hp: 680, r: 19, dmg: 20, speed: 38, xp: 30, elite: true, veil: true, parts: [-46, -14, 18, 50], gun: { n: 7, fan: .2, v: 104, wait: 2.6, look: 'veil' } }, cruiser: { name: 'Precursor Harvester', hp: 820, r: 18, dmg: 20, speed: 36, xp: 34, elite: true, veil: true, parts: [-50, -18, 14, 46], gun: { n: 9, fan: .15, v: 112, wait: 2.7, look: 'veil' } },
  // Pieces of the missions and events.
  generator: { hp: 210, r: 19, dmg: 10, speed: 0, xp: 12, fixed: true, mind: 'generator', gun: { n: 10, fan: .628, v: 88, wait: 2.6 } }, cargo: { hp: 95, r: 16, dmg: 0, speed: 74, xp: 4, mind: 'cargo' },
  courier: { hp: 74, r: 11, dmg: 9, speed: 122, xp: 10, mind: 'courier' }, rift: { hp: 190, r: 22, dmg: 12, speed: 0, xp: 14, fixed: true, mind: 'rift', veil: true },
  ace: { name: 'Rival Ace', hp: 620, r: 15, dmg: 14, speed: 150, xp: 25, mind: 'ace', gun: { n: 3, fan: .09, v: 190, wait: 1.5 } },
  // `lone`: nothing holds it, slows it or finishes it off, walls do not stop it, and it follows through the portals.
  keeper: { name: 'The Reaper', lone: true, hp: 1e9, r: 24, dmg: 34, speed: 84, xp: 0, mind: 'keeper', veil: true, parts: [-30, 10] },
  devourer: { name: 'The Devourer', lone: true, hp: 6e5, r: 44, dmg: 26, speed: 74, xp: 400, mind: 'devourer', veil: true, parts: [-140, -90, -40, 20, 80, 140] },
  // What the bosses call to protect themselves (rules/weakness.js). Their life is a share of that of the boss.
  pylon: { hp: 1, r: 17, dmg: 10, speed: 0, xp: 0, fixed: true, part: true, veil: true }, plate: { hp: 1, r: 17, dmg: 12, speed: 0, xp: 0, fixed: true, part: true }, scrap: { hp: 1, r: 13, dmg: 10, speed: 54, xp: 0, fixed: true, part: true }, tentacle: { hp: 1, r: 16, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true },
  mirror: { hp: 1, r: 34, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true }, hourglass: { hp: 1, r: 20, dmg: 0, speed: 0, xp: 0, fixed: true, part: true, veil: true }, sphere: { hp: 1, r: 17, dmg: 14, speed: 0, xp: 0, fixed: true, part: true }, artery: { hp: 1, r: 19, dmg: 12, speed: 0, xp: 0, fixed: true, part: true, veil: true },
  // The boss of the Slipstream (data/lane.js): there its life is another.
  harvester: { hp: 9000, at: 0, r: 56, dmg: 20, speed: 0, xp: 0, boss: 'The Harvester', lane: true, parts: [-30, 30, 90, 140], veil: true },
  gorger: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Gorger', lane: true, parts: [-50, 0, 50], veil: true },
  ventricle: { hp: 6400, at: 0, r: 60, dmg: 20, speed: 0, xp: 0, boss: 'Systole', lane: true, parts: [-120, -60, 0], veil: true },
  blockade: { hp: 7600, at: 0, r: 60, dmg: 20, speed: 0, xp: 0, boss: 'Iron Goliath', lane: true, parts: [-120, -60, 0, 60, 120] }, // in the sky city, until it has a boss of its own
  reliquary: { hp: 1700, at: 0, r: 90, dmg: 20, speed: 0, xp: 0, boss: 'The Reliquary', lane: true, parts: [-120, -60, 0, 60, 120] }, // of the crystal desert: only that of its crystal; each face has as much again (data/glass.js)
  mandible: { hp: 8600, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Hive Queen', lane: true, parts: [-50, 0, 50], veil: true },
  shellback: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Lurker', lane: true, parts: [-50, 0, 50], veil: true },
  hydros: { hp: 7400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Leviathan', lane: true, parts: [-50, 0, 50], veil: true },
  crucible: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Crucible', lane: true, parts: [-50, 0, 50] },
  oldshaft: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Old Shaft', lane: true, parts: [-50, 0, 50] },
  oracle: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Oracle', lane: true, parts: [-50, 0, 50] },
  observatory: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Glacier Lance', lane: true, parts: [-50, 0, 50] },
  nightbloom: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Nightbloom', lane: true, parts: [-50, 0, 50] },
  orrery: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Ouroboros', lane: true, parts: [-50, 0, 50] },
  archivist: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Archivist', lane: true, parts: [-50, 0, 50] },
  turbine: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Last Engine', lane: true, parts: [-50, 0, 50] },
  // Machines of the Slipstream, made of the pieces of each place (rules/lane-machines.js).
  aimer: { hp: 60, at: 0, r: 11, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  buzz: { hp: 60, at: 0, r: 30, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  piston: { hp: 60, at: 0, r: 28, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  serpent: { hp: 60, at: 0, r: 19, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  tooth: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  icicle: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  stalk: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
  // Bosses: all of them large, between 340 and 445 units long (their pictures, in draw/giants.js). `at`: the step of the run their life is meant for; found at another, it changes (routes.js).
  // The bosses in pieces (data/rigs.js). `rig`: their bodies stop every shot. `node`: a place of theirs that can be hit.
  node: { hp: 1, r: 30, dmg: 0, speed: 0, xp: 0, fixed: true, part: true }, pillbox: { hp: 1, r: 17, dmg: 10, speed: 0, xp: 0, fixed: true, part: true }, // a turret of the Mantis
  organ: { hp: 1, r: 48, dmg: 0, speed: 0, xp: 0, fixed: true, lone: true },
  bastion: { hp: 1200, at: 0, r: 90, dmg: 13, speed: 60, xp: 80, boss: 'Bastion IX', rig: true }, quebranta: { hp: 13000, at: 1, r: 80, dmg: 20, speed: 60, xp: 120, boss: 'Quebranta', rig: true }, sistole: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 90, xp: 120, boss: 'Systole', rig: true, veil: true },
  vespera: { hp: 12500, at: 1, r: 80, dmg: 18, speed: 80, xp: 120, boss: 'Vespera', rig: true, veil: true }, boreal: { hp: 11000, at: 1, r: 80, dmg: 20, speed: 70, xp: 120, boss: 'Boreal', rig: true }, caldera: { hp: 13000, at: 1, r: 80, dmg: 20, speed: 110, xp: 120, boss: 'Caldera', rig: true },
  dionea: { hp: 11000, at: 1, r: 80, dmg: 18, speed: 45, xp: 120, boss: 'Dionaea', rig: true }, meridiano: { hp: 11500, at: 1, r: 90, dmg: 20, speed: 45, xp: 120, boss: 'Meridian', rig: true }, vespa: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 90, xp: 120, boss: 'The Wasp Queen', rig: true },
  fosa: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 60, xp: 120, boss: 'The Trench', rig: true }, almirante: { hp: 12000, at: 1, r: 90, dmg: 20, speed: 45, xp: 120, boss: 'The Red Admiral', rig: true },
  kryx: { hp: 1530, at: 0, r: 34, dmg: 13, speed: 40, xp: 80, boss: 'Precursor Mantis', parts: [-120, -70, -20, 30, 80, 120] },
  goliath: { hp: 15300, at: 1, r: 58, dmg: 22, speed: 36, xp: 120, boss: 'Iron Goliath', parts: [-120, -60, 0, 60, 120] },
  colossus: { hp: 14850, at: 1, r: 54, dmg: 22, speed: 36, xp: 120, boss: 'Scrap Colossus', parts: [-120, -60, 0, 60, 120] },
  kraken: { hp: 41400, at: 2, r: 72, dmg: 23, speed: 36, xp: 120, boss: 'Void Kraken', parts: [-110, -60, -10], veil: true },
  titan: { hp: 43200, at: 2, r: 52, dmg: 24, speed: 34, xp: 150, boss: 'Abyssal Rift Titan', parts: [-90, -40, 20, 80, 140], veil: true },
  quartz: { hp: 41400, at: 2, r: 44, dmg: 23, speed: 40, xp: 150, boss: 'Quartz Sovereign', parts: [-130, -80, -30, 30, 80, 130], veil: true },
  sentinel: { hp: 148500, at: 3, r: 54, dmg: 26, speed: 34, xp: 150, boss: 'Temporal Sentinel', parts: [-80, -20, 40, 100], veil: true },
  engine: { hp: 144000, at: 3, r: 88, dmg: 26, speed: 34, xp: 150, boss: 'Celestial Engine', parts: [-50, 10] },
  heart: { hp: 175500, at: 3, r: 84, dmg: 26, speed: 0, xp: 220, boss: 'Heart of the Devourer', parts: [-18, 18], veil: true },
};
