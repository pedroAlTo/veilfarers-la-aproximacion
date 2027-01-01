// The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
// Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow destroys the ship and half of its pieces.
// Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
export const LANE = {
  pace: { fly: .78, shot: .72, boss: .85, wind: .6 }, // how fast everything else goes there: what flies, its shots, the bosses, and what they drag with
  length: 864, scroll: 48, half: 17, stop: 810, // tiles of the way; units a second; half its height; where the screen stops for the boss
  speed: 116, faster: 14, option: { most: 4, share: .5, gap: 15 }, burst: 3, press: .42, // what one press of the button lasts, at least `burst` rounds
  // How much harder everything there is at the start and at the end of the way, over FLIERS; `bulk`: part of it for the ships of the middle; `boss`: the same for the bosses.
  tough: [1.4, 4.2], bulk: .4, boss: 1.6, gives: .6, // and the part of a squadron that has to fall for it to leave its capsule
  // The fire button: each press is a `burst` of rounds, and holding it fills the charged shot of the ship (lane-shots.js), that leaves when it is let go. `least`: how full it has to be.
  // What the ship brings with it: what its upgrades are worth here (rules/lane.js, `worth`). `soft`: the power to which its damage is raised, so that a long
  // run does not sweep the stage; `power`: part of the blow of the ship power that gets through; `bare`: the same when nobody aims it at the open spot of a boss. `cells`: each so many cells of shield, one more hit; `most`: hits, at most.
  // `plate`: what a point of armour takes off a blow, and `least`, what is left of it at best. `hope`: what each enemy charges the ship power.
  aboard: { soft: .4, top: 1.9, power: .8, bare: .6, open: .5, cells: 2, most: 3, plate: .02, least: .6, hope: 1.6, pace: [.75, 1.4], mend: .4 },
  // `force`: what part of it there is with the gun at level 1 and at the last one: the charged shot grows with the gun. `size`: the same, for how large it is.
  wave: { fill: 2.6, least: .3, dmg: [60, 420], force: [.2, 1], size: [.6, 1], r: [11, 34], v: 540 },
  // Three ships, each with its whole hull. With the three of them lost, the stream throws the ship out: the run goes on with half its hull and without the prize.
  lives: 3, down: 1.3, safe: 2.6, thrown: .5,
  // Part of the hull that a blow takes: small shots and small ships; the rest of what flies, and machines; rays and bosses. The shield takes one blow, whatever it is, and is back after `mend` seconds.
  hit: { minor: 1 / 4, normal: 1 / 3, strong: 1 / 2 }, pause: 1.2, mend: 120, deeper: .14, // and how much more life its enemies have for each step of the run
  mid: { from: [322, 452], room: [900, 330], keep: [700, 300], slow: .22 }, // where the two of midbosses.js come in, in tiles; how far before and after it the floor and the ceiling are low, and nothing stands; and what is left of the current while one is there
};
// The sixteen places it can go through: one for the whole stage, with its own creatures, its own machines and its own boss.
//   `id`: its name in the code, the same as `art` unless two of them share their pieces: the reef has two, with the Leviathan and with the Lurker, and so do the flesh, with Systole and its heart and with the Gorger, and the desert, with the Reliquary and with the Oracle.
//   `art`: its modules and pieces (art/stages, lane-masks.js, lane-solid.js, lane-rigs.js). `place`: region whose sky and light it uses.
//   `tusk`: what comes out of its floor and ceiling. `has`: how many of each thing, over MACHINES. `cast`: who plays each part of SCRIPT there.
//   `strip`: its floor and its ceiling are one drawing from end to end (strip.js); `flesh`: they are those of the flesh (gullet.js), and with `heart` its last hall has one; `zenith`: they are the buildings of a city (zenith.js), and `trains` cross it; `glass`: there is only sand, with crystals that send back all light (glass.js), `back`: from the night to the day, and `bare`: none before the boss; `far`: in which order its three backdrops come; `swarm`: which bee plays each part of SCRIPT; `bales`: its walls are bales of scrap.
//   `open`: it begins in the open air, over an avenue (avenue.js), with these things; `has` is then for what is left, under a roof.
export const THEMES = [
  { art: '01', place: 'threshold', name: 'Drowned Docks', text: 'A shipyard that kept growing after its builders died.', boss: 'harvester', tusk: [], strip: true, bales: true, has: { claws: 7, magnets: 5, walls: 2, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: {} },
  { art: '02', place: 'belt', name: 'The Undermine', text: 'Somebody dug here for too long. The digging goes on.', boss: 'oldshaft', tusk: ['colmillo-jefe'], strip: true, has: { icicles: 14, wheels: 9, saws: 4, jets: 4, walls: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'crusher', dart: 'auger', blade: 'crusher', redeye: 'sentry', ironclad: 'quarry' } },
  { art: '03', place: 'eater', name: 'The Gullet', text: 'Everything here is alive, and all of it is hungry.', boss: 'ventricle', tusk: [], strip: true, flesh: true, heart: true, has: { teeth: 5, stalks: 14, saws: 0, serpents: 0, jaws: 0, pistons: 0, walls: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
  { id: '04', art: '14', place: 'storm', name: 'Sea of Glass', text: 'The tide went out and the light stayed.', boss: 'reliquary', tusk: [], strip: true, glass: true, has: { cores: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0, gates: 0 }, cast: { mine: 'crystalmine', scout: 'sunwasp', dart: 'sunwasp', wasp: 'sunlance', blade: 'sunlance', redeye: 'sunwasp', disk: 'warden', ironclad: 'warden', barrier: 'warden', rock: 'spikeball' } },
  { art: '05', place: 'hollow', name: 'Glacier Throat', text: 'It is not the cold that moves the ice.', boss: 'observatory', tusk: ['colmillo-jefe'], strip: true, has: { icicles: 18, wheels: 12, walls: 0, saws: 4, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'crystalmine', scout: 'glider', dart: 'shears', wasp: 'finned', blade: 'shears', redeye: 'glider', ironclad: 'iceberg' } },
  { art: '06', place: 'forge', name: 'Solar Forge', text: 'The star is awake. Fly through its flares, or under them.', boss: 'crucible', tusk: ['colmillo-jefe'], strip: true, has: { jets: 14, icicles: 6, stalks: 7, tongues: 6, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'saw', dart: 'lancet', blade: 'lancet', redeye: 'kiln', disk: 'kiln', ironclad: 'smelter' } },
  { art: '07', place: 'garden', name: 'The Overgrowth', text: 'Nobody has pruned it in a thousand years.', boss: 'nightbloom', tusk: [], strip: true, has: { snaps: 11, thorns: 9, vines: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'briar', dart: 'beetle', wasp: 'mosquito', blade: 'briar', redeye: 'flytrap', disk: 'flytrap', ironclad: 'orchard', barrier: 'flytrap' } },
  { art: '08', place: 'temple', name: 'The Eclipse Way', text: 'They built it to keep the sun inside.', boss: 'orrery', tusk: ['prop3'], open: { isles: 8, columns: 6, saws: 2, pistons: 1, serpents: 1, presses: 0, walls: 0, jaws: 0, cores: 4 }, has: { columns: 1, saws: 1, presses: 1, pistons: 0, serpents: 0, isles: 0, walls: 0, jaws: 0, cores: 1, gates: 0 }, cast: { scout: 'horus', dart: 'brood', wasp: 'horus', blade: 'fang', redeye: 'umbra', disk: 'umbra', ironclad: 'ziggurat', barrier: 'fang' } },
  { art: '09', place: 'hive', name: 'Amber Combs', text: 'They have heard you. All of them.', boss: 'mandible', tusk: [], strip: true, swarm: { scout: 'exploradora', dart: 'obrera', wasp: 'recolectora', blade: 'guardiana' }, has: { stalks: 16, walls: 3, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'lancet', dart: 'beetle', wasp: 'mosquito', blade: 'sickle', redeye: 'beetle', disk: 'carapace', ironclad: 'horn', barrier: 'sickle', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
  { art: '10', place: 'datavault', name: 'Cold Storage', text: 'Every light here is somebody it has already read.', boss: 'archivist', tusk: ['colmillo-jefe'], strip: true, has: { beams: 6, grips: 6, rods: 6, rams: 5, claps: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'checksum', dart: 'vector', wasp: 'vector', blade: 'checksum', redeye: 'vector', ironclad: 'stack' } },
  { art: '11', place: 'reef', name: 'Hydros Prime', text: 'The coral opens as you pass. It is not for you.', boss: 'hydros', tusk: ['espina'], strip: true, sea: true, has: { currents: 9, morays: 8, stars: 7, combs: 5, blocks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
  { id: 'trench', art: '11', place: 'reef', name: 'Abyssal Trench', text: 'There is one light down here, and it is moving.', boss: 'shellback', tusk: ['espina'], strip: true, has: { morays: 8, stars: 7, combs: 5, blocks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
  { art: '12', place: 'graveyard', name: 'Red Wake', text: 'The crew left. The engines did not.', boss: 'turbine', tusk: ['mandibula'], strip: true, has: { arms: 3, orbits: 4, rams: 3, combs: 2, mills: 3, beams: 2, blocks: 3, wrecks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'mauler', dart: 'hook', blade: 'mauler', redeye: 'sentry', ironclad: 'mutiny' } },
  { id: 'craw', art: '03', place: 'eater', name: 'The Craw', text: 'What the Gullet swallows waits here to be sorted.', boss: 'gorger', tusk: [], strip: true, flesh: true, far: [1, 0, 2], has: { teeth: 5, stalks: 16, saws: 0, serpents: 0, jaws: 0, pistons: 0, walls: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
  // The same desert the other way round, from the night to the day, with the boss that the place had before.
  { id: 'choir', art: '14', place: 'storm', name: 'The Hollow Choir', text: 'The stones remember a song. Do not listen.', boss: 'oracle', tusk: [], strip: true, glass: true, back: true, bare: true, has: { cores: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0, gates: 0 }, cast: { mine: 'crystalmine', scout: 'sunwasp', dart: 'shardling', wasp: 'sunlance', blade: 'fang', redeye: 'umbra', disk: 'warden', ironclad: 'geode', barrier: 'warden', rock: 'spikeball' } },
  { art: '13', place: 'threshold', name: 'The Zenith', text: 'The trains run on time. They will not wait for you.', boss: 'blockade', tusk: [], strip: true, zenith: true, has: { trains: 13, beams: 3, cores: 6, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: {} },
];
for (const t of THEMES) t.id ??= t.art;
// The other Gullet, at the end of the long throat (throat.js), and much harder. `deep`: how many times more life has all of it (`hold`), how much larger its squadrons are (`more`) and how much faster its ships and its shots go (`haste`); what stands on the way keeps to the pace of the ship, as everywhere.
// Its tentacles are never at rest. What it leaves when its boss falls: `prize`, `cores` (times those of any other) and `credits`.
export const DEEP = { ...THEMES.find(t => t.id === 'craw'), id: 'deep', far: [2, 2, 0], name: 'The Under-Gullet', text: 'What gets this far is not chewed any more.', has: { ...THEMES.find(t => t.id === 'craw').has, teeth: 8, stalks: 18 }, deep: { hold: 1.8, more: .5, haste: 1.3, prize: ['jewel', 'elite', 'relic'], cores: 3, credits: 200 } };
// What moves in a stage, unless its place says otherwise. `walls`: blocks that shut the way until they are shot. `isles`: loose ground in the middle.
// `claws`: hooks that are shot from the floor or the ceiling and drag the ship; `magnets`: they come down and go back (strip.js, lane-claws.js).
// `presses`: two columns with a saw at each end; they never break, and the way between them moves. `heat`: modules whose edges burn. `stalks`: tentacles that look for the ship (stalks.js). `icicles`: they hang and fall, of ice or of lava rock (icicles.js). `teeth`: mouths, open or closed, of teeth or of roots; `columns`: of energy, from the ground (teeth.js).
export const MACHINES = { saws: 2, pistons: 2, serpents: 1, presses: 1, isles: 4, walls: 2, jaws: 2, cores: 5, gates: 1, beams: 0, tongues: 0, heat: 0, stalks: 0, icicles: 0, teeth: 0, columns: 0, claws: 0, magnets: 0, jets: 0, wheels: 0,
  // Those of mounts.js: arms of the wreck and morays of the reef, saws that go round, stars on their stem, saws and grippers on a rod, rams, mouths and wheels of thorns; blades or spines by threes (`combs`), presses (`mills`, `claps`), walls of blocks, brambles that grow (`vines`) and pieces of hull that float (`wrecks`). `currents`: of the sea (leviathan.js). `trains`: they cross the screen (zenith.js).
  arms: 0, morays: 0, orbits: 0, stars: 0, rods: 0, rams: 0, grips: 0, snaps: 0, thorns: 0, combs: 0, mills: 0, claps: 0, blocks: 0, vines: 0, wrecks: 0, currents: 0, trains: 0 };
// A module of the author, of floor or of ceiling, is 200 units long. `room`: least height left between the two. Pieces are drawn at `scale` units for each pixel.
// `step`, `cell`, `size`: those of the temple, a floor and a ceiling 40 % smaller (STRIP.wall): how far one module is from the next, what each point of its mask is, and units for each pixel.
export const MODULE = { wide: 200, room: 165, quiet: 128, scale: .5, step: 120, cell: 3, size: .3 };
// The cannons that aim (rules/cannon.js): seconds of each part of their cycle. From `lock` on it does not turn any more: the ship can leave its line.
// `scale`: units for each pixel of the drawing. The author asked for 60 % of what they were. `beam`: how thick its light is drawn, and `r`, how much of it hurts.
export const AIMER = { scale: .12, turn: 2.6, warn: .55, lock: 1.15, fire: 1.5, stop: 1.95, cycle: 3.4, reach: 760, r: 5, beam: 12 };
// The same ones in the regions, from the second one of a run on: some of the turrets of the map are one of these. They are as small as the other turrets, and break like them. `look`: the drawings of each region (RIGS).
// `many`: how many in the second region, how many more in each one after it, and the most there are; `apart`: units between one and the next; `room`: free line they need to be worth it, in some direction. `sees`: from where they aim. `rest`: seconds more between two shots. `dmg`: of its beam, and more for each step of the run, as the lasers of the bosses.
export const LANCER = { ...AIMER, scale: .075, reach: 520, sees: 390, r: 4, beam: 8, rest: .8, dmg: [22, 4], many: [5, 1, 8], apart: 300, room: 190,
  look: { threshold: '01', belt: '02', eater: '03', maw: '03', storm: '04', hollow: '05', forge: '06', garden: '07', temple: '08', hive: '09', datavault: '10', reef: '11', graveyard: '12' } };
export const PISTON = { period: 4.4, warn: .9, high: .62, stem: 11 }, SERPENT = { period: 6, warn: 1, parts: 15, long: 250, sway: 62 }, PRESS = { half: 27, gap: 66, swing: 34 };
// A tongue of fire: it glows, its head goes along the arch and falls on the other side. Over it, under it, or through the middle.
export const TONGUE = { period: 5.6, warn: 1, grow: 1.35, hold: .25, leave: .95, r: 13, span: [170, 260], high: [.52, .74] };
// Tusks of the floor and of the ceiling, by turns: there is always a way between them, and it moves. A wall is made of blocks of 2 × 2 tiles, that hold `hp`.
export const JAWS = { rows: 3, gap: 118, period: 3.9, high: .6 }, GROWTH = { hp: 26, thick: [2, 3] };
// Who flies there. `spot`: only its core, this high, can be hurt; the rest stops the shots. Life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
export const FLIERS = {
  scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
  disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 130, way: 'hold', v: 110, fire: 1.6, fan: 3, spot: 9 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
  flak: { hp: 62, way: 'ground', fire: 1.9 }, aimer: { hp: 74, way: 'aimer', still: true }, bubble: { kind: 'buzz', hp: 10, way: 'bubble', still: true }, heart: { kind: 'organ', hp: 1, way: 'heart', still: true, shaped: true }, saw: { kind: 'buzz', hp: 70, way: 'saw', still: true }, piston: { hp: 110, way: 'piston', still: true }, serpent: { hp: 170, way: 'serpent', still: true }, stalk: { hp: 1, way: 'stalk', still: true, shaped: true }, tooth: { hp: 10, way: 'tooth', still: true, shaped: true }, icicle: { hp: 180, way: 'icicle', still: true, shaped: true }, disc: { kind: 'buzz', hp: 44, way: 'disc' },
  // What stands on its foot (mounts.js): only its head can be broken.
  ...Object.fromEntries([['arm', 170, 'buzz'], ['moray', 170, 'serpent'], ['orbit', 70, 'buzz'], ['star', 130, 'buzz'], ['rod', 110, 'buzz'], ['ram', 110, 'buzz'], ['cell', 110, 'buzz'], ['grip', 150, 'buzz'], ['snap', 150, 'serpent'], ['thorn', 130, 'serpent']].map(([id, hp, kind]) => [id, { kind, hp, way: 'rig', still: true, shaped: true }])), spores: { hp: 110, way: 'hatch', fire: 1.1 }, bee: { kind: 'mosquito', hp: 26, way: 'bee', v: 92 }, first: { hp: 2100, way: 'mid', mid: 0 }, second: { hp: 2100, way: 'mid', mid: 1 },
};
// What the common ones may do instead of what they always did, as the author asked (rules/lane-ways.js): the same enemy and the same life, another way of flying (`way`) or of firing (`gun`). `part`: how many of them come, over those of the script.
const ALT = {
  snake: { way: 'snake', v: 140 }, zag: { way: 'zag', v: 175 }, fits: { way: 'fits', v: 122 }, rush: { way: 'rush', v: 460, fire: .5, part: .6 }, flutter: { way: 'flutter', v: 265, fire: 2.2, part: .6 }, ram: { way: 'ram', v: 480, part: .8 }, lay: { way: 'lay', v: 112, fire: .95 },
  triple: { gun: 'triple', fire: 2.5 }, seek: { gun: 'seek', fire: 3 }, zig: { gun: 'zig', fire: 1.7 }, wait: { gun: 'wait', fire: 1 }, split: { gun: 'split', fire: 2.2 }, burst: { gun: 'burst', fire: 2.1 },
};
// Who comes each time that the script calls for one of these, by turns; each stage begins at another point of the row, so that no two are the same.
export const MIX = Object.fromEntries(Object.entries({
  scout: 'snake - fits zag snake - fits', dart: '- rush zag - rush', wasp: 'ram flutter - ram', blade: 'snake - ram flutter', redeye: 'zig triple seek -', disk: 'lay wait - burst', ironclad: 'split - seek zig', flak: '- triple - seek burst',
}).map(([who, row]) => [who, row.split(' ').map(id => { if (id === '-') return who; const name = who + '-' + id; FLIERS[name] = { ...FLIERS[who], fan: undefined, ...ALT[id], as: who }; return name; })]));
FLIERS.mine = { kind: 'emp', hp: 16, way: 'mine', still: true };
// [tile where it enters, who, height, how many, more]. `red`: leaves a capsule, wherever it is alone. One squadron of four or more out of two leaves one when all of it falls.
const W = (at, who, y, n = 1, more = {}) => ({ at, who, y, n, ...more });
export const SCRIPT = [
  W(14, 'scout', -.45, 5), W(26, 'scout', .45, 5), W(40, 'dart', -.55, 5), W(52, 'dart', .55, 5), W(64, 'scout', 0, 6), W(76, 'wasp', -.6, 4), W(84, 'wasp', .6, 4), W(94, 'disk', -.35), W(98, 'disk', .4, 1, { red: true }), W(110, 'scout', -.6, 5), W(114, 'scout', .6, 5), W(128, 'dart', 0, 6), W(138, 'blade', .1, 3),
  W(160, 'flak', 1), W(166, 'flak', -1), W(178, 'scout', 0, 5), W(186, 'aimer', 1, 1, { red: true }), W(196, 'flak', -1), W(204, 'redeye', .1, 3), W(214, 'spores', 1), W(220, 'aimer', -1), W(228, 'flak', 1), W(236, 'wasp', 0, 4), W(240, 'spores', -1), W(250, 'flak', 1, 1, { red: true }), W(262, 'aimer', 1), W(267, 'aimer', -1), W(274, 'blade', 0, 4), W(284, 'ironclad', 0),
  W(322, 'first', 0),
  ...Array.from({ length: 19 }, (_, i) => W(342 + i * 5, i % 4 === 3 ? 'boulder' : 'rock', Math.sin(i * 2.4) * .8, i % 4 === 3 ? 1 : 2, i % 7 === 6 ? { red: true } : {})), W(354, 'scout', .5, 5), W(376, 'dart', -.5, 5), W(404, 'scout', -.4, 6), W(426, 'wasp', .3, 5),
  W(452, 'second', 0),
  W(500, 'flak', -1), W(516, 'dart', .4, 5), W(530, 'aimer', 1), W(538, 'flak', -1), W(552, 'redeye', 0, 3), W(566, 'aimer', -1, 1, { red: true }), W(578, 'spores', 1), W(590, 'barrier', 0, 2), W(604, 'flak', 1), W(612, 'aimer', -1), W(622, 'blade', -.2, 4), W(636, 'ironclad', 0, 1, { red: true }), W(650, 'spores', -1), W(660, 'flak', 1), W(672, 'wasp', 0, 5), W(684, 'aimer', 1), W(692, 'aimer', -1), W(706, 'scout', -.4, 5, { red: true }), W(716, 'dart', .4, 5), W(732, 'disk', -.5, 1), W(735, 'disk', .5, 1, { red: true }), W(750, 'redeye', 0, 4),
];
// Its bosses. The Harvester: four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
// `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
export const HARVESTER = { hold: .5, shutter: 560, at: [-176, -148, -120, -92], heart: -58, core: 9000, channel: 19, body: 78, long: 200, open: 5, shut: 2.6, ram: 420 };
// The other ten are large ships that fill the hall. They go away through the edge of the screen and come back at another height.
// Only one point of each can be hurt, and only while it is open. What moves in front of them stops shots.
// `size`: width and height (its picture, in draw/giants.js). `core`: that point, from the centre; the ship looks to the left. `own`: what only that one does.
export const GUARDIAN = {
  hold: .5, r: 21, open: 4.4, shut: 2.2, sink: .9, heights: [-46, 46, 0],
  gorger: { size: [420, 224], core: [-150, 8], own: 'inhale', tone: 'cyan' }, shellback: { size: [420, 226], core: [-104, 22], own: 'whirl', tone: 'cyan' }, crucible: { size: [410, 157], core: [-178, -4], own: 'flares', tone: 'orange' },
  oldshaft: { size: [400, 212], core: [-128, 0], own: 'rocks', tone: 'gold' }, oracle: { size: [342, 250], core: [-75, 0], own: 'whirl', tone: 'violet' }, observatory: { size: [400, 204], core: [54, 0], own: 'beams', tone: 'cyan' }, nightbloom: { size: [360, 206], core: [-155, 0], own: 'inhale', tone: 'gold' },
  archivist: { size: [380, 231], core: [-122, 0], own: 'beams', tone: 'cyan' }, turbine: { size: [400, 222], core: [-103, -44], own: 'inhale', tone: 'orange' },
  blockade: { size: [400, 200], core: [-68, 13], own: 'beams', tone: 'orange' }, // the fleet of the Goliath, lent until this place has its own
};
// The Ouroboros (rules/lane-ring.js), from the middle of its sun, `core`: radii of its ring (`inner`, `mid`, `outer`) and of its sun (`orb`). `gap`: half of its opening, in radians.
// `open`, `shut`, `warn`: seconds that the gap is open, that it is not, and of its last warning. `turn`: radians a second, for each phase; `start`: how far to one side it opens. `arcs`: where its arcs are, from the gap; `load`: seconds that they take, `thick`: half of each one. `hurt`: how much of each blow it feels.
export const RING = { size: [420, 313], core: [30.6, 0], tone: 'violet', hold: .46, inner: 91, mid: 110, outer: 133, orb: 38, gap: .5, open: [10, 9.2, 8.4], shut: 3, warn: 1.3, turn: [.34, .43, .52], start: .9, arcs: [Math.PI, 1.75, -1.75], load: 1.6, thick: .2, hurt: 1.7 };
// The Hive Queen (rules/lane-queen.js). `pic`: size of her picture, `k`: its scale, and points in it: her `eyes`, her `combs` and her `gun`.
// `open`: seconds until her next wave. `bees`: how many, and one more for each phase. `beat`: seconds between blows to the ceiling.
// `honey`: what it leaves of the speed of the ship and for how long, its gravity, where the six drops fall between the edge and her, when each comes loose, and the radius of each kind.
// `laser`: seconds until her eyes stop turning (`lock`), until they fire (`load`), that they `burn` and that she waits.
export const QUEEN = {
  hold: .27, size: [420, 202],
  honey: { slow: .3, secs: 2.5, g: 640, lanes: [.21, .02, .42, .64, .82, .97], wait: [.55, 1.08, .72, 1.3, .9, .38], r: [26, 19, 29, 23, 12, 31] }, pic: [1050, 504], k: .4, eyes: [[895, 305], [846, 272]], gun: [1015, 350], combs: [[600, 288], [695, 338], [485, 398], [580, 420], [430, 430], [510, 455], [225, 298], [365, 300]],
  open: 7, bees: 10,
  // Her charge: seconds that the first one takes to leave, that each pass is announced, and that she takes to come back; how fast she flies, and from which side each pass comes (-1, left).
  charge: { wind: .9, warn: 1.25, back: 1.1, v: 2300, from: [-1, 1, -1, 1] },
  // Rubble: what each blow to the ceiling brings down, seconds that its dust announces it, seconds between two while she charges in her last phase, and its size.
  rubble: { n: 3, wait: .7, every: .5, r: [19, 29], g: 620 },
  // Her bees, in the order in which they come out. `v`: speed, `hp`: times the common life, `k`: units for each pixel, `turn`: how fast it changes its way. The guard stops, aims and dashes; the forager leaves a drop of honey when it dies.
  breeds: { obrera: { v: 150, hp: 1, k: .4, turn: 3.4 }, exploradora: { v: 205, hp: .5, k: .36, turn: 4.4 }, recolectora: { v: 120, hp: 1.1, k: .4, turn: 2.8 }, guardiana: { v: 125, hp: 2, k: .42, turn: 2.8, dash: 480, every: 2.6 } },
  beat: 3.2, laser: { lock: 1.15, load: 1.6, burn: .75, rest: 1.1, half: 7, len: 900, wide: .3 },
};
// What a wall takes of the whole hull, in any region, and how hard it throws the ship back. In normal the shield has nothing to do with it.
export const WALL = { every: .5, normal: .005, hard: .1, back: 150, side: 95 };
