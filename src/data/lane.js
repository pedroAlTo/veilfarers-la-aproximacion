// The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
// Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow destroys the ship and half of its pieces.
// Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
export const LANE = {
  length: 864, scroll: 60, half: 17, stop: 810, // tiles of the way; units a second; half its height; where the screen stops for the boss
  speed: 178, faster: 26, gun: { every: .15, dmg: 11, v: 620 }, missile: { every: .85, dmg: 26 }, option: { most: 3, share: .6, gap: 15 }, laser: { every: .11, dmg: 13, pierce: 3 }, guard: 3,
  // The wave cannon: it fills on its own and leaves with the button of the power. `least`: how full it has to be.
  wave: { fill: 2.6, least: .3, dmg: [60, 420], r: [11, 34], v: 540 },
  // One blow is one ship. With three of them lost, the stream throws the ship out: the run goes on with half its hull and without the prize.
  lives: 3, down: 1.3, safe: 2.6, thrown: .5,
  hit: .13, graze: .09, crash: .13, deeper: .14, // of the hull; and how much more life its enemies have for each step of the run
  mid: { from: 452, slow: .22, most: 40 },
};
// The twelve places it can go through: one for the whole stage, with its own creatures, its own machines and its own boss.
//   `art`: its modules and pieces (art/stages, lane-masks.js, lane-solid.js, lane-rigs.js). `place`: region whose sky and light it uses.
//   `tusk`: what comes out of its floor and ceiling. `has`: how many of each thing, over MACHINES. `cast`: who plays each part of SCRIPT there.
export const THEMES = [
  { art: '01', place: 'threshold', name: 'Slipstream: Drowned Docks', text: 'A shipyard that kept growing after its builders died.', boss: 'harvester', tusk: [], has: { beams: 2, saws: 3, pistons: 3, presses: 2, jaws: 0 }, cast: {} },
  { art: '02', place: 'belt', name: 'Slipstream: The Undermine', text: 'Somebody dug here for too long. The digging goes on.', boss: 'oldshaft', tusk: ['prop4'], has: { saws: 3, pistons: 2, walls: 3 }, cast: { scout: 'crusher', dart: 'auger', blade: 'crusher', redeye: 'sentry', ironclad: 'quarry' } },
  { art: '03', place: 'eater', name: 'Slipstream: The Gullet', text: 'Everything here is alive, and all of it is hungry.', boss: 'gorger', tusk: ['prop3', 'prop5'], has: { jaws: 4, serpents: 3, saws: 1, pistons: 0, walls: 3, presses: 0 }, cast: { scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'brooder' } },
  { art: '04', place: 'storm', name: 'Slipstream: The Hollow Choir', text: 'The stones remember a song. Do not listen.', boss: 'oracle', tusk: ['prop3'], has: { jaws: 2, saws: 2, serpents: 2 }, cast: { scout: 'shardling', dart: 'brood', wasp: 'finned', blade: 'fang', redeye: 'umbra', disk: 'iris', ironclad: 'geode', barrier: 'fang', rock: 'spikeball', gunner: 'leviathan' } },
  { art: '05', place: 'hollow', name: 'Slipstream: Glacier Throat', text: 'It is not the cold that moves the ice.', boss: 'observatory', tusk: ['prop3'], has: { jaws: 4, saws: 2, pistons: 1 }, cast: { scout: 'glider', dart: 'shears', wasp: 'finned', blade: 'shears', redeye: 'glider', ironclad: 'iceberg' } },
  { art: '06', place: 'forge', name: 'Slipstream: Solar Forge', text: 'The star is awake. Fly through its flares, or under them.', boss: 'crucible', tusk: ['prop6'], has: { tongues: 9, heat: 9, jaws: 1, saws: 2, pistons: 1, serpents: 1 }, cast: { scout: 'saw', dart: 'lancet', blade: 'lancet', redeye: 'kiln', disk: 'kiln', ironclad: 'smelter', gunner: 'dread' } },
  { art: '07', place: 'garden', name: 'Slipstream: The Overgrowth', text: 'Nobody has pruned it in a thousand years.', boss: 'nightbloom', tusk: ['prop3'], has: { jaws: 3, serpents: 3, walls: 3, pistons: 0 }, cast: { scout: 'briar', dart: 'beetle', wasp: 'mosquito', blade: 'briar', redeye: 'flytrap', disk: 'flytrap', ironclad: 'orchard', barrier: 'flytrap', gunner: 'behemoth' } },
  { art: '08', place: 'temple', name: 'Slipstream: Sunken Procession', text: 'They built it to keep the sun inside.', boss: 'orrery', tusk: ['prop3'], has: { jaws: 2, saws: 3, presses: 2, pistons: 2 }, cast: { scout: 'horus', dart: 'brood', wasp: 'horus', blade: 'fang', redeye: 'umbra', disk: 'umbra', ironclad: 'ziggurat', barrier: 'fang', gunner: 'dread' } },
  { art: '09', place: 'hive', name: 'Slipstream: Amber Combs', text: 'They have heard you. All of them.', boss: 'mandible', tusk: ['prop4'], has: { jaws: 3, serpents: 2, walls: 3, pistons: 0, presses: 0 }, cast: { scout: 'lancet', dart: 'beetle', wasp: 'mosquito', blade: 'sickle', redeye: 'beetle', disk: 'carapace', ironclad: 'horn', barrier: 'sickle', flak: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'behemoth' } },
  { art: '10', place: 'datavault', name: 'Slipstream: Cold Storage', text: 'Every light here is somebody it has already read.', boss: 'archivist', tusk: ['prop3'], has: { beams: 4, jaws: 1, saws: 2, pistons: 3, presses: 2 }, cast: { scout: 'checksum', dart: 'vector', wasp: 'vector', blade: 'checksum', redeye: 'vector', ironclad: 'stack', gunner: 'dread' } },
  { art: '11', place: 'reef', name: 'Slipstream: Abyssal Trench', text: 'The coral opens as you pass. It is not for you.', boss: 'shellback', tusk: ['prop6'], has: { jaws: 3, serpents: 3, walls: 2, pistons: 0, presses: 0 }, cast: { scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', rock: 'spikeball', boulder: 'virus', gunner: 'leviathan' } },
  { art: '12', place: 'graveyard', name: 'Slipstream: Red Wake', text: 'The crew left. The engines did not.', boss: 'turbine', tusk: ['prop5'], has: { jaws: 1, saws: 3, pistons: 3, presses: 2, beams: 1 }, cast: { scout: 'mauler', dart: 'hook', blade: 'mauler', redeye: 'sentry', ironclad: 'mutiny' } },
];
// What moves in a stage, unless its place says otherwise. `walls`: blocks that shut the way until they are shot. `isles`: loose ground in the middle.
// `presses`: two columns with a saw at each end; they never break, and the way between them moves. `heat`: modules whose edges burn.
export const MACHINES = { saws: 2, pistons: 2, serpents: 1, presses: 1, isles: 4, walls: 2, jaws: 2, cores: 5, gates: 1, beams: 0, tongues: 0, heat: 0 };
// A module of the author, of floor or of ceiling, is 200 units long. `room`: least height left between the two. Pieces are drawn at `scale` units for each pixel.
export const MODULE = { wide: 200, room: 165, quiet: 128, scale: .5 };
// The cannons that aim: seconds of each part of their cycle. From `lock` on it does not turn any more: the ship can leave its line.
export const AIMER = { scale: .2, turn: 2.6, warn: .55, lock: 1.15, fire: 1.5, stop: 1.95, cycle: 3.4, reach: 760, r: 7 };
export const PISTON = { period: 4.4, warn: .9, high: .62, stem: 11 }, SERPENT = { period: 6, warn: 1, parts: 15, long: 250, sway: 62 }, PRESS = { half: 27, gap: 66, swing: 34 };
// A tongue of fire: it glows, its head goes along the arch and falls on the other side. Over it, under it, or through the middle.
export const TONGUE = { period: 5.6, warn: 1, grow: 1.35, hold: .25, leave: .95, r: 13, span: [170, 260], high: [.52, .74] };
// Tusks of the floor and of the ceiling, by turns: there is always a way between them, and it moves. A wall is made of blocks of 2 × 2 tiles, that hold `hp`.
export const JAWS = { rows: 3, gap: 118, period: 3.9, high: .6 }, GROWTH = { hp: 26, thick: [2, 3] };
export const LADDER = ['speed', 'missile', 'spread', 'option', 'guard', 'laser', 'option', 'speed', 'option'];
export const PIECES = { speed: ['Speed', 'speed'], missile: ['Missiles', 'missile'], spread: ['Spread', 'cluster'], option: ['Option', 'option'], guard: ['Force', 'shield'], laser: ['Laser', 'laser'] };
// Who flies there. `spot`: only its core, this high, can be hurt; the rest stops the shots. Life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
export const FLIERS = {
  scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
  disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 130, way: 'hold', v: 110, fire: 1.6, fan: 3, spot: 9 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
  flak: { hp: 62, way: 'ground', fire: 1.9 }, aimer: { hp: 74, way: 'aimer', still: true }, saw: { kind: 'buzz', hp: 70, way: 'saw', still: true }, piston: { hp: 110, way: 'piston', still: true }, serpent: { hp: 170, way: 'serpent', still: true }, disc: { kind: 'buzz', hp: 44, way: 'disc' }, spores: { hp: 110, way: 'hatch', fire: 1.1 }, gunner: { hp: 2600, way: 'mid', v: 70, fire: 1.5 },
};
// [tile where it enters, who, height, how many, more]. `red`: leaves a capsule, wherever it is alone. One squadron of four or more out of two leaves one when all of it falls.
const W = (at, who, y, n = 1, more = {}) => ({ at, who, y, n, ...more });
export const SCRIPT = [
  W(14, 'scout', -.45, 5), W(26, 'scout', .45, 5), W(40, 'dart', -.55, 5), W(52, 'dart', .55, 5), W(64, 'scout', 0, 6), W(76, 'wasp', -.6, 4), W(84, 'wasp', .6, 4), W(94, 'disk', -.35), W(98, 'disk', .4, 1, { red: true }), W(110, 'scout', -.6, 5), W(114, 'scout', .6, 5), W(128, 'dart', 0, 6), W(138, 'blade', .1, 3),
  W(160, 'flak', 1), W(166, 'flak', -1), W(178, 'scout', 0, 5), W(186, 'aimer', 1, 1, { red: true }), W(196, 'flak', -1), W(204, 'redeye', .1, 3), W(214, 'spores', 1), W(224, 'aimer', -1), W(232, 'flak', 1), W(240, 'wasp', 0, 4), W(250, 'spores', -1), W(260, 'flak', 1, 1, { red: true }), W(264, 'flak', -1), W(274, 'blade', 0, 4), W(286, 'aimer', 1), W(290, 'aimer', -1), W(300, 'ironclad', 0), W(312, 'spores', 1),
  ...Array.from({ length: 21 }, (_, i) => W(332 + i * 5, i % 4 === 3 ? 'boulder' : 'rock', Math.sin(i * 2.4) * .8, i % 4 === 3 ? 1 : 2, i % 7 === 6 ? { red: true } : {})), W(350, 'scout', .5, 5), W(376, 'dart', -.5, 5), W(404, 'scout', -.4, 6), W(426, 'wasp', .3, 5),
  W(452, 'gunner', 0),
  W(516, 'dart', .4, 5), W(530, 'aimer', 1), W(538, 'flak', -1), W(552, 'redeye', 0, 3), W(566, 'aimer', -1, 1, { red: true }), W(578, 'spores', 1), W(590, 'barrier', 0, 2), W(604, 'flak', 1), W(612, 'aimer', -1), W(622, 'blade', -.2, 4), W(636, 'ironclad', 0, 1, { red: true }), W(650, 'spores', -1), W(660, 'flak', 1), W(672, 'wasp', 0, 5), W(684, 'aimer', 1), W(692, 'aimer', -1), W(706, 'scout', -.4, 5, { red: true }), W(716, 'dart', .4, 5), W(732, 'disk', -.5, 1), W(735, 'disk', .5, 1, { red: true }), W(750, 'redeye', 0, 4),
];
// Its bosses. The Harvester: four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
// `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
export const HARVESTER = { hold: .5, shutter: 560, at: [-176, -148, -120, -92], heart: -58, core: 9000, channel: 19, body: 78, long: 200, open: 5, shut: 2.6, ram: 420 };
// The other eleven are large ships that fill the hall. They go away through the edge of the screen and come back at another height.
// Only one point of each can be hurt, and only while it is open. What moves in front of them stops shots.
// `size`: width and height (its picture, in draw/giants.js). `core`: that point, from the centre; the ship looks to the left. `own`: what only that one does.
export const GUARDIAN = {
  hold: .5, r: 21, open: 4.4, shut: 2.2, sink: .9, heights: [-46, 46, 0],
  gorger: { size: [420, 224], core: [-150, 8], own: 'inhale', tone: 'cyan' }, mandible: { size: [420, 202], core: [-176, 30], own: 'bite', tone: 'orange' }, shellback: { size: [420, 226], core: [-104, 22], own: 'whirl', tone: 'cyan' }, crucible: { size: [410, 157], core: [-178, -4], own: 'flares', tone: 'orange' },
  oldshaft: { size: [400, 212], core: [-128, 0], own: 'rocks', tone: 'gold' }, oracle: { size: [342, 250], core: [-75, 0], own: 'whirl', tone: 'violet' }, observatory: { size: [400, 204], core: [54, 0], own: 'beams', tone: 'cyan' }, nightbloom: { size: [360, 206], core: [-155, 0], own: 'inhale', tone: 'gold' },
  orrery: { size: [340, 254], core: [26, 0], own: 'saws', tone: 'violet' }, archivist: { size: [380, 231], core: [-122, 0], own: 'beams', tone: 'cyan' }, turbine: { size: [400, 222], core: [-103, -44], own: 'inhale', tone: 'orange' },
};
// Hard: how much of the whole hull a wall takes, in any region.
export const WALL = .05;
