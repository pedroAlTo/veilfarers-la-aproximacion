// The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
// Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow takes the last one away.
// Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
export const LANE = {
  length: 864, scroll: 74, half: 15, stop: 810, // tiles of the way; units a second; half its height; where the screen stops for the boss
  speed: 178, faster: 26, gun: { every: .15, dmg: 11, v: 620 }, missile: { every: .85, dmg: 26 }, option: { most: 3, share: .6, gap: 15 }, laser: { every: .11, dmg: 13, pierce: 3 }, guard: 3,
  // The wave cannon: it fills on its own and leaves with the button of the power. `least`: how full it has to be.
  wave: { fill: 2.6, least: .3, dmg: [60, 420], r: [11, 34], v: 540 },
  hit: .13, graze: .09, crash: .13, deeper: .14, // of the hull; and how much more life its enemies have for each step of the run
  mid: { from: 452, slow: .22, most: 40 },
};
// The five places it can go through: one place for the whole stage, with its own creatures and its own boss.
//   `art`: its sections (art/stages) and what is solid in them (lane-masks.js). `place`: region whose sky and light it uses.
//   `cast`: who plays each part of SCRIPT there. `grow`: what its growths are made of. `tusk`: what comes out of its floor and ceiling (lane-solid.js).
//   `tongues`: how many flares come out of the ground in an arch. `jaws`: rows of tusks that chew. `walls`: growths that shut the way until they are shot.
export const THEMES = [
  { art: '01', place: 'threshold', name: 'Slipstream: Drowned Docks', text: 'A shipyard that kept growing after its builders died.', boss: 'harvester', grow: ['cube', 'crateface', 'barrel'], tusk: ['column'], beams: 5, walls: 2, jaws: 1, cast: {} },
  { art: '06', place: 'forge', name: 'Slipstream: Solar Forge', text: 'The star is awake. Fly through its flares, or under them.', boss: 'crucible', grow: ['rubble', 'rockbig', 'rockmid'], tusk: ['spear'], tongues: 12, walls: 2, cast: { scout: 'saw', dart: 'lancet', blade: 'lancet', redeye: 'kiln', disk: 'kiln', ironclad: 'smelter', gunner: 'dread' } },
  { art: '03', place: 'eater', name: 'Slipstream: The Gullet', text: 'Everything here is alive, and all of it is hungry.', boss: 'gorger', grow: ['grapes', 'cellviolet', 'sac'], tusk: ['fangs', 'thorn'], jaws: 5, walls: 3, cast: { scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', laserturret: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'brooder' } },
  { art: '11', place: 'reef', name: 'Slipstream: Abyssal Trench', text: 'The coral opens as you pass. It is not for you.', boss: 'shellback', grow: ['cellviolet', 'grapes', 'glowcell'], tusk: ['coral'], jaws: 3, walls: 3, cast: { scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', laserturret: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'leviathan' } },
  { art: '09', place: 'hive', name: 'Slipstream: Amber Combs', text: 'They have heard you. All of them.', boss: 'mandible', grow: ['cellgold', 'sac', 'cellgold'], tusk: ['scythe'], jaws: 3, walls: 3, cast: { scout: 'lancet', dart: 'beetle', wasp: 'mosquito', blade: 'sickle', redeye: 'beetle', disk: 'carapace', ironclad: 'horn', barrier: 'sickle', flak: 'bioturret', laserturret: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'behemoth' } },
];
// A section of the author is 60 tiles long. Which ones, in order: the numbers of a list go shuffled; 10 is a hall without obstacles.
export const SECTION = 60, SECTIONS = [[1], [2, 3, 4, 5, 6, 9], [10], [7, 8, 3, 2, 5], [10], [1]];
// A tongue of fire: it glows, its head goes along the arch and falls on the other side. Over it, under it, or through the middle.
export const TONGUE = { period: 5.6, warn: 1, grow: 1.35, hold: .25, leave: .95, r: 13, span: [170, 260], high: [.52, .74] };
// Tusks of the floor and of the ceiling, by turns: there is always a way between them, and it moves. A growth holds `hp` in each tile.
export const JAWS = { rows: 3, gap: 118, period: 3.9, high: .6 }, GROWTH = { hp: 9, thick: [4, 7] };
export const LADDER = ['speed', 'missile', 'spread', 'option', 'guard', 'laser', 'option', 'speed', 'option'];
export const PIECES = { speed: ['Speed', 'speed'], missile: ['Missiles', 'missile'], spread: ['Spread', 'cluster'], option: ['Option', 'option'], guard: ['Force', 'shield'], laser: ['Laser', 'laser'] };
// Who flies there. `spot`: only its core, this high, can be hurt; the rest stops the shots. Life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
export const FLIERS = {
  scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
  disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 130, way: 'hold', v: 110, fire: 1.6, fan: 3, spot: 9 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
  flak: { hp: 62, way: 'ground', fire: 1.9 }, laserturret: { hp: 62, way: 'ground', fire: 1.7 }, spores: { hp: 110, way: 'hatch', fire: 1.1 }, gunner: { hp: 2600, way: 'mid', v: 70, fire: 1.5 },
};
// [tile where it enters, who, height, how many, more]. `red`: leaves a capsule, wherever it is alone. One squadron of four or more out of two leaves one when all of it falls.
const W = (at, who, y, n = 1, more = {}) => ({ at, who, y, n, ...more });
export const SCRIPT = [
  W(14, 'scout', -.45, 5), W(26, 'scout', .45, 5), W(40, 'dart', -.55, 5), W(52, 'dart', .55, 5), W(64, 'scout', 0, 6), W(76, 'wasp', -.6, 4), W(84, 'wasp', .6, 4), W(94, 'disk', -.35), W(98, 'disk', .4, 1, { red: true }), W(110, 'scout', -.6, 5), W(114, 'scout', .6, 5), W(128, 'dart', 0, 6), W(138, 'blade', .1, 3),
  W(160, 'flak', 1), W(166, 'flak', -1), W(178, 'scout', 0, 5), W(186, 'laserturret', 1, 1, { red: true }), W(196, 'flak', -1), W(204, 'redeye', .1, 3), W(214, 'spores', 1), W(224, 'laserturret', -1), W(232, 'flak', 1), W(240, 'wasp', 0, 4), W(250, 'spores', -1), W(260, 'flak', 1, 1, { red: true }), W(264, 'flak', -1), W(274, 'blade', 0, 4), W(286, 'laserturret', 1), W(290, 'laserturret', -1), W(300, 'ironclad', 0), W(312, 'spores', 1),
  ...Array.from({ length: 21 }, (_, i) => W(332 + i * 5, i % 4 === 3 ? 'boulder' : 'rock', Math.sin(i * 2.4) * .8, i % 4 === 3 ? 1 : 2, i % 7 === 6 ? { red: true } : {})), W(350, 'scout', .5, 5), W(376, 'dart', -.5, 5), W(404, 'scout', -.4, 6), W(426, 'wasp', .3, 5),
  W(452, 'gunner', 0),
  W(516, 'dart', .4, 5), W(530, 'laserturret', 1), W(538, 'flak', -1), W(552, 'redeye', 0, 3), W(566, 'laserturret', -1, 1, { red: true }), W(578, 'spores', 1), W(590, 'barrier', 0, 2), W(604, 'flak', 1), W(612, 'laserturret', -1), W(622, 'blade', -.2, 4), W(636, 'ironclad', 0, 1, { red: true }), W(650, 'spores', -1), W(660, 'flak', 1), W(672, 'wasp', 0, 5), W(684, 'laserturret', 1), W(692, 'laserturret', -1), W(706, 'scout', -.4, 5, { red: true }), W(716, 'dart', .4, 5), W(732, 'disk', -.5, 1), W(735, 'disk', .5, 1, { red: true }), W(750, 'redeye', 0, 4),
];
// Its bosses. The Harvester: four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
// `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
export const HARVESTER = { hold: .4, shutter: 560, at: [-122, -92, -62, -34], core: 9000, channel: 15, body: 44, long: 146, open: 5, shut: 2.6, ram: 420 };
// Four guardians that grow in the hall itself, from the floor or from the ceiling, and that sink to come out somewhere else.
// Only the inside of their mouth can be hurt, and only while it is open. What moves in front of them stops shots.
// `size`: width and height. `core`: where the mouth is, from the centre, when it grows from the floor. `own`: what only that one does.
export const GUARDIAN = {
  hold: .4, r: 21, open: 4.4, shut: 2.2, sink: .8,
  gorger: { size: [226, 224], core: [-3, -28], own: 'inhale' }, mandible: { size: [232, 220], core: [-42, -32], own: 'bite' }, shellback: { size: [228, 226], core: [-62, 12], own: 'whirl' }, crucible: { size: [232, 217], core: [-14, 22], own: 'flares' },
};
// Hard: how much of the whole hull a wall takes, in any region.
export const WALL = .05;
