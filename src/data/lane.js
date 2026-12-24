// The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
// Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow takes the last one away.
// Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
export const LANE = {
  length: 864, scroll: 74, half: 15, stop: 806, // tiles of the way; units a second; half its height; where the screen stops for the boss
  speed: 178, faster: 26, gun: { every: .15, dmg: 11, v: 620 }, missile: { every: .85, dmg: 26 }, option: { most: 3, share: .6, gap: 15 }, laser: { every: .11, dmg: 13, pierce: 3 }, guard: 3,
  // The wave cannon: it fills on its own and leaves with the button of the power. `least`: how full it has to be.
  wave: { fill: 2.6, least: .3, dmg: [60, 420], r: [11, 34], v: 540 },
  hit: .13, crash: .16, deeper: .14, // of the hull; and how much more life its enemies have for each step of the run
  mid: { from: 452, slow: .22, most: 40 },
};
export const LADDER = ['speed', 'missile', 'spread', 'option', 'guard', 'laser', 'option', 'speed', 'option'];
export const PIECES = { speed: ['Speed', 'speed'], missile: ['Missiles', 'missile'], spread: ['Spread', 'cluster'], option: ['Option', 'option'], guard: ['Force', 'shield'], laser: ['Laser', 'laser'] };
// Who flies there: life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
export const FLIERS = {
  scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
  disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 210, way: 'hold', v: 110, fire: 1.6, fan: 3 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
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
// Its boss. Four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
// `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
export const HARVESTER = { hold: .4, shutter: 560, at: [-122, -92, -62, -34], core: 9000, channel: 15, body: 44, long: 146, open: 5, shut: 2.6, ram: 420 };
