define(['exports'], (function (exports) { 'use strict';

  // The regions, in no order: which ones follow each other is in routes.js. To add one, write it at the end of the list.
  //   `at`: steps of the run where a portal may lead to it (0 is the first region). Without it, only a secret way does.
  //   `crowd` and the strength of its boss depend on the step, not on the region (routes.js).
  //   `mix`: who lives there: [weight, threat from which it appears]. `rush`: who comes in a swarm.
  //   `guns`: what waits on floors, on ceilings, floating, and what explodes. `beam`: colour of its lasers.
  //   `stuff`: material (0 steel, 1 rock, 2 rusty wreck, 3 Veil crystal, 4 living flesh, 5 ice, 6 lava rock, 7 moss, 8 marble, 9 hive,
  //   10 data, 11 reef). `passages`: some of its rocks are winding passages (passages.js). `built`: made of rooms, not of caves.
  //   `wrecks`: how many of its structures are wrecks. `float`: scenery adrift. `veil`: creatures, not machines.
  //   `sky`: which of the first four lends its events. `room`: a secret room, with what is in it: [what, columns, rows] from its centre (and who, if it sleeps there).
  //   How it looks (sky, colours, what is far away) is in src/draw/places.js.
  const STAGES = [
    { id: 'threshold', at: [0], name: 'Threshold Station', text: 'The locks are rigged with lasers. Pass when they go dark.', stuff: 0, built: true, sky: 0, float: ['debris', 'debris', 'rockmid'], rush: 'blade', beam: 'red', boss: 'kryx', elites: ['walker'], guns: ['flak', 'laserturret', 'emp', 'barrel'], mix: { scout: [6, 0], redeye: [1.8, 1], fork: [1.6, 2], rampart: [.7, 4], blade: [1.2, 0], ironclad: [.32, 2], wasp: [1.1, 3], layer: [.36, 3], dart: [.72, 4], disk: [.9, 5], stalker: [.54, 6], barrier: [.45, 7] } },
    { id: 'belt', at: [1], name: 'Asteroid Belt', text: 'A rock canyon splits the belt in two.', stuff: 1, sky: 1, float: ['rockbig', 'rockmid', 'rockmid', 'debris'], large: ['dishrock', 'drillrock', 'gemmine'], rush: 'dart', beam: 'gold', boss: 'goliath', elites: ['dread', 'gunner'], guns: [['rail', 'artillery'], 'laserturret', 'emp', 'barrel'], mix: { scout: [4, 0], crusher: [2.6, 0], auger: [1.6, 0], quarry: [.8, 0], wasp: [1.1, 0], rock: [1.4, 0], dart: [1.1, 0], ironclad: [.54, 0], boulder: [.23, 0], disk: [.72, 0], mechabug: [.99, 4], sentry: [.45, 4], layer: [.27, 4], bomber: [.36, 5], skimmer: [.59, 5], strike: [.59, 7] } },
    { id: 'eater', at: [2], name: 'Inside the Star-Eater', text: 'The walls breathe. The acid rises in bursts.', stuff: 4, sky: 2, wrecks: .42, alive: true, heart: true, veil: true, float: ['cellgold', 'cellviolet', 'bone1', 'bone2', 'bone3', 'glowcell', 'glowcell', 'isle', 'isle2'], rush: 'parasite', beam: 'acid', boss: ['titan', 'titan', 'kraken'], elites: ['behemoth', 'brooder'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [6, 0], rasp: [3.4, 0], bonemaw: [2, 0], hatchery: [.8, 0], virus: [1.4, 0], parasite: [1.2, 0], finned: [1.1, 5], beetle: [.72, 0], mosquito: [.72, 5], carapace: [.32, 6], reaper: [.54, 6], spikeball: [.27, 0], weaver: [.45, 7], carrier: [.36, 8] } },
    { id: 'storm', at: [3], name: 'Veil Storm', text: 'The crystal discharges. Something huge moves inside.', stuff: 3, sky: 3, wall: 0, veil: true, float: ['gemrock', 'islemid', 'islebig', 'gemfloat', 'rockmid'], large: ['ruinisle'], rush: 'parasite', beam: 'rose', boss: 'sentinel', elites: ['frigate', 'cruiser', 'leviathan', 'golem'], guns: [['cannon', 'pillarlaser'], 'bioturret', 'crystalmine', 'sac'], mix: { swarmer: [5, 0], shardling: [3, 0], iris: [2, 0], geode: [1, 0], horus: [1, 0], umbra: [.7, 0], ziggurat: [.4, 9], finned: [1.8, 0], brood: [1.4, 0], parasite: [1.1, 0], spinner2: [.9, 0], fang: [.45, 0], xiphos: [.63, 0], reaper: [.63, 0], krill: [.36, 0], weaver: [.45, 9], carrier: [.45, 9], plasma: [.72, 10] } },
    { id: 'graveyard', at: [1], name: 'Ship Graveyard', text: 'Hundreds of hulls, and something that builds with them.', stuff: 2, sky: 0, wrecks: .78, float: ['debris', 'debris', 'debris', 'rockmid', 'cube'], large: ['dishrock'], rush: 'blade', beam: 'gold', boss: 'colossus', elites: ['walker', 'dread'], guns: [['flak', 'rail'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], mauler: [3, 0], hook: [2, 0], mutiny: [.8, 0], scout: [1.4, 0], disk: [1.1, 0], mechabug: [1.1, 0], ironclad: [.54, 0], layer: [.41, 0], boulder: [.18, 0], barrier: [.5, 4], stalker: [.59, 4], bomber: [.45, 5], sentry: [.45, 5], spinner2: [.45, 7] } },
    { id: 'hollow', at: [2], name: 'Crystal Hollow', text: 'The crystal hears you. It answers with light.', stuff: 5, sky: 3, veil: true, float: ['islemid', 'gemfloat', 'gemfloat', 'islebig', 'gemrock'], large: ['ruinisle', 'gemmine'], rush: 'dart', beam: 'rose', boss: 'quartz', elites: ['golem', 'leviathan'], guns: [['pillarlaser', 'cannon'], 'bioturret', 'crystalmine', 'sac'], mix: { brood: [5, 0], shears: [3, 0], glider: [2.2, 0], iceberg: [.9, 0], spinner2: [1.2, 0], dart: [.9, 0], disk: [.9, 0], hunter: [.72, 0], fang: [.63, 0], mosquito: [.63, 5], xiphos: [.54, 5], krill: [.32, 6], beetle: [.54, 0], plasma: [.41, 8] } },
    { id: 'forge', at: [3], name: 'Precursor Forge', text: 'The machines never stopped. They have orders about you.', stuff: 6, built: true, sky: 1, wrecks: .12, float: ['debris', 'cube', 'debris'], rush: 'dart', beam: 'red', boss: 'engine', elites: ['cruiser', 'frigate', 'gunner'], guns: [['rail', 'artillery'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], saw: [3, 0], kiln: [1.4, 0], smelter: [1, 0], checksum: [1.6, 0], vector: [.8, 0], stack: [.5, 9], disk: [1.5, 0], mechabug: [1.5, 0], wasp: [1.4, 0], stalker: [.63, 0], sentry: [.59, 0], skimmer: [.68, 0], strike: [.63, 0], barrier: [.54, 0], bomber: [.45, 9], plasma: [.54, 10] } },
    // The secret region: the way in opens where the Devourer falls. After that, a portal of the depths may lead to it.
    { id: 'maw', needs: 'devourer', name: 'The Maw', text: 'It ate a whole world once. You are inside what is left.', stuff: 4, sky: 2, wrecks: .3, alive: true, veil: true, float: ['cellviolet', 'bone1', 'bone2', 'bone3', 'glowcell', 'isle2'], rush: 'parasite', beam: 'acid', boss: 'heart', elites: ['behemoth', 'brooder', 'leviathan'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [5, 0], rasp: [3, 0], bonemaw: [2.4, 0], hatchery: [1, 0], parasite: [1.4, 0], finned: [1.4, 0], virus: [.9, 0], reaper: [.9, 0], xiphos: [.72, 0], mosquito: [.9, 0], carapace: [.36, 0], weaver: [.54, 0], carrier: [.54, 0], plasma: [.63, 0], spikeball: [.27, 0] } },
    { id: 'vault', name: 'Precursor Vault', text: 'It is on no chart. Its keepers are asleep.', stuff: 10, built: true, sky: 0, float: ['cube', 'debris'], beam: 'red', elites: ['cruiser', 'frigate'], room: [['relic', 0, 0], ['chest', -4, 0], ['chest', 4, 0], ['guard', -16, -6], ['guard', 18, 6], ['sleeper', -17, 7, 'checksum'], ['sleeper', -12, 9, 'checksum'], ['sleeper', 14, -8, 'vector'], ['sleeper', 22, -5, 'vector'], ['sleeper', 28, 0, 'stack']] },
    { id: 'hour', name: 'The Frozen Hour', text: 'Everything here has already happened. Take what was left.', stuff: 8, sky: 3, veil: true, float: ['gemfloat', 'islemid', 'gemrock'], large: ['ruinisle'], beam: 'rose', elites: ['golem'], room: [['jewel', 0, 0], ['core', -4, 0], ['core', 4, 0], ['guard', 19, 0], ['sleeper', -17, -7, 'horus'], ['sleeper', -17, 7, 'horus'], ['sleeper', 13, -9, 'umbra'], ['sleeper', 13, 9, 'umbra'], ['sleeper', 29, 0, 'ziggurat']] },
    { id: 'cradle', name: 'The Shed Skin', text: 'Something huge grew here, and left. It will be back.', stuff: 9, sky: 2, alive: true, veil: true, float: ['bone1', 'bone2', 'bone3', 'cellviolet'], beam: 'acid', elites: ['brooder', 'behemoth'], room: [['scale', 0, 0], ['chest', -4, 0], ['core', 4, 0], ['guard', -16, 6], ['guard', 18, -6]] },
    // Last in the list so that the numbers of the others, which saved games use, stay the same.
    { id: 'garden', at: [1], name: 'Orbital Garden', text: 'Nobody has pruned it in four hundred years. It has grown teeth.', stuff: 7, sky: 1, passages: true, float: ['rockmid', 'debris', 'glowcell'], rush: 'dart', beam: 'acid', boss: ['goliath', 'colossus'], elites: ['gunner', 'walker'], guns: [['flak', 'cannon'], 'bioturret', 'emp', 'sac'], mix: { scout: [4, 0], briar: [3, 0], flytrap: [2, 0], orchard: [.8, 0], wasp: [1.4, 0], beetle: [.9, 0], dart: [.99, 0], mechabug: [1.1, 0], disk: [.72, 0], ironclad: [.45, 0], layer: [.32, 3], finned: [.72, 4], sentry: [.45, 4], mosquito: [.54, 5], skimmer: [.54, 5], strike: [.5, 7] } },
    { id: 'hive', at: [2], name: 'Amber Hive', text: 'Every cell holds a sleeper. You are making noise.', stuff: 9, sky: 2, passages: true, alive: true, veil: true, float: ['cellgold', 'cellgold', 'glowcell', 'bone3'], rush: 'parasite', beam: 'gold', boss: ['titan', 'kraken'], elites: ['brooder', 'behemoth'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [5, 0], lancet: [3.2, 0], sickle: [2.2, 0], horn: [.9, 0], parasite: [1.4, 0], beetle: [1.1, 0], virus: [.9, 0], brood: [.9, 0], mosquito: [.9, 4], finned: [.72, 5], carapace: [.41, 5], hunter: [.54, 5], spikeball: [.23, 0], reaper: [.5, 6], carrier: [.41, 7], weaver: [.36, 8] } },
    { id: 'reef', at: [3], name: 'Abyssal Reef', text: 'A sea with no planet around it. Something keeps the lights on.', stuff: 11, sky: 3, passages: true, veil: true, float: ['cellviolet', 'glowcell', 'glowcell', 'rockmid'], rush: 'parasite', beam: 'rose', boss: ['kraken', 'sentinel'], elites: ['leviathan', 'behemoth', 'cruiser'], guns: [['cannon', 'pillarlaser'], 'bioturret', 'spike', 'sac'], mix: { finned: [5, 0], urchin: [2.4, 0], lure: [2.2, 0], helix: [1, 0], swarmer: [1.8, 0], krill: [.72, 0], parasite: [1.1, 0], spinner2: [.9, 0], brood: [.9, 0], xiphos: [.72, 0], reaper: [.63, 0], fang: [.45, 0], carapace: [.36, 0], weaver: [.5, 9], carrier: [.45, 9], plasma: [.68, 10] } },
    { id: 'temple', at: [2], name: 'Eclipse Temple', text: 'They worshipped a sun that is no longer there. It still answers.', stuff: 8, sky: 3, wall: 8, veil: true, float: ['gemfloat', 'islemid', 'gemrock', 'cube'], large: ['ruinisle'], rush: 'dart', beam: 'gold', boss: ['quartz', 'sentinel'], elites: ['golem', 'cruiser'], guns: [['pillarlaser', 'cannon'], 'laserturret', 'crystalmine', 'barrel'], mix: { brood: [5, 0], horus: [3.2, 0], umbra: [1.5, 0], ziggurat: [.7, 0], spinner2: [1.2, 0], disk: [1, 0], dart: [.9, 0], fang: [.63, 0], xiphos: [.6, 4], stalker: [.5, 5], hunter: [.54, 5], krill: [.32, 6], barrier: [.4, 7], plasma: [.41, 8] } },
    { id: 'datavault', at: [3], name: 'Data Vault', text: 'Everything they knew is stored here. You are being indexed.', stuff: 10, built: true, sky: 0, float: ['cube', 'cube', 'debris'], rush: 'blade', beam: 'rose', boss: ['engine', 'sentinel'], elites: ['frigate', 'cruiser', 'gunner'], guns: [['laserturret', 'rail'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], checksum: [3.2, 0], vector: [1.4, 0], stack: [.8, 0], disk: [1.6, 0], mechabug: [1.4, 0], wasp: [1.2, 0], stalker: [.68, 0], barrier: [.6, 0], sentry: [.54, 0], skimmer: [.6, 0], strike: [.54, 0], spinner2: [.6, 9], plasma: [.6, 10] } },
    // The stage of the old school (lane.js). `lane`: the screen moves on its own. Its map, its enemies and its boss are other than those of a region.
    { id: 'slipstream', lane: true, name: 'The Slipstream', text: 'The current carries you. Your arsenal sleeps: build another one with capsules.', stuff: 1, sky: 1, beam: 'red', boss: 'harvester', mix: Object.fromEntries(['scout', 'dart', 'wasp', 'blade', 'redeye', 'disk', 'ironclad', 'barrier'].map(k => [k, [1, 0]])) },
  ];
  const STAGE = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));

  // The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
  // Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow takes the last one away.
  // Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
  const LANE = {
    length: 864, scroll: 74, half: 15, stop: 806, // tiles of the way; units a second; half its height; where the screen stops for the boss
    speed: 178, faster: 26, gun: { every: .15, dmg: 11, v: 620 }, missile: { every: .85, dmg: 26 }, option: { most: 3, share: .6, gap: 15 }, laser: { every: .11, dmg: 13, pierce: 3 }, guard: 3,
    // The wave cannon: it fills on its own and leaves with the button of the power. `least`: how full it has to be.
    wave: { fill: 2.6, least: .3, dmg: [60, 420], r: [11, 34], v: 540 },
    hit: .13, crash: .16, deeper: .14, // of the hull; and how much more life its enemies have for each step of the run
    mid: { slow: .22, most: 40 },
  };
  const LADDER = ['speed', 'missile', 'spread', 'option', 'guard', 'laser', 'option', 'speed', 'option'];
  const PIECES = { speed: ['Speed', 'speed'], missile: ['Missiles', 'missile'], spread: ['Spread', 'cluster'], option: ['Option', 'option'], guard: ['Force', 'shield'], laser: ['Laser', 'laser'] };
  // Who flies there: life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
  const FLIERS = {
    scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
    disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 210, way: 'hold', v: 110, fire: 1.6, fan: 3 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
    flak: { hp: 62, way: 'ground', fire: 1.9 }, laserturret: { hp: 62, way: 'ground', fire: 1.7 }, spores: { hp: 110, way: 'hatch', fire: 1.1 }, gunner: { hp: 2600, way: 'mid', v: 70, fire: 1.5 },
  };
  // [tile where it enters, who, height, how many, more]. `red`: leaves a capsule, wherever it is alone. One squadron of four or more out of two leaves one when all of it falls.
  const W = (at, who, y, n = 1, more = {}) => ({ at, who, y, n, ...more });
  const SCRIPT = [
    W(14, 'scout', -0.45, 5), W(26, 'scout', .45, 5), W(40, 'dart', -0.55, 5), W(52, 'dart', .55, 5), W(64, 'scout', 0, 6), W(76, 'wasp', -0.6, 4), W(84, 'wasp', .6, 4), W(94, 'disk', -0.35), W(98, 'disk', .4, 1, { red: true }), W(110, 'scout', -0.6, 5), W(114, 'scout', .6, 5), W(128, 'dart', 0, 6), W(138, 'blade', .1, 3),
    W(160, 'flak', 1), W(166, 'flak', -1), W(178, 'scout', 0, 5), W(186, 'laserturret', 1, 1, { red: true }), W(196, 'flak', -1), W(204, 'redeye', .1, 3), W(214, 'spores', 1), W(224, 'laserturret', -1), W(232, 'flak', 1), W(240, 'wasp', 0, 4), W(250, 'spores', -1), W(260, 'flak', 1, 1, { red: true }), W(264, 'flak', -1), W(274, 'blade', 0, 4), W(286, 'laserturret', 1), W(290, 'laserturret', -1), W(300, 'ironclad', 0), W(312, 'spores', 1),
    ...Array.from({ length: 21 }, (_, i) => W(332 + i * 5, i % 4 === 3 ? 'boulder' : 'rock', Math.sin(i * 2.4) * .8, i % 4 === 3 ? 1 : 2, i % 7 === 6 ? { red: true } : {})), W(350, 'scout', .5, 5), W(376, 'dart', -0.5, 5), W(404, 'scout', -0.4, 6), W(426, 'wasp', .3, 5),
    W(452, 'gunner', 0),
    W(516, 'dart', .4, 5), W(530, 'laserturret', 1), W(538, 'flak', -1), W(552, 'redeye', 0, 3), W(566, 'laserturret', -1, 1, { red: true }), W(578, 'spores', 1), W(590, 'barrier', 0, 2), W(604, 'flak', 1), W(612, 'laserturret', -1), W(622, 'blade', -0.2, 4), W(636, 'ironclad', 0, 1, { red: true }), W(650, 'spores', -1), W(660, 'flak', 1), W(672, 'wasp', 0, 5), W(684, 'laserturret', 1), W(692, 'laserturret', -1), W(706, 'scout', -0.4, 5, { red: true }), W(716, 'dart', .4, 5), W(732, 'disk', -0.5, 1), W(735, 'disk', .5, 1, { red: true }), W(750, 'redeye', 0, 4),
  ];
  // Its boss. Four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
  // `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
  const HARVESTER = { hold: .4, shutter: 560, at: [-122, -92, -62, -34], core: 9000, channel: 15, body: 44, long: 146, open: 5, ram: 420 };

  // Passages between two walls, 20 × 12: '#' is solid. A ship fits through all of them. They come from the set of stages in art/entornos.
  const PASSAGES = [
    ['    ############    ', '   #####     #####  ', '                 ## ', '                 #  ', '         ##         ', '       #####        ', '      #### #        ', '      ###  # ##     ', '      ########      ', ' ## #############   ', '  #  ######## ####  ', '    ############    '],
    ['    ############    ', '  ################  ', '       ###########  ', '        ######## #  ', '       #########    ', '          #####     ', '           ##       ', '                    ', '                    ', ' ####     ##  ###   ', '  ###### #### ####  ', '    ############    '],
    ['    ############    ', '  ######    #####   ', ' ## ###      #      ', '   #                ', ' # # ###            ', '  ######       ##   ', '    ###       ####  ', '             ###### ', '             ###### ', '     #####   ###### ', '  ################  ', '    ############    '],
    ['    ############    ', '  # ############ #  ', '    #####  ####   # ', '      ###    ###    ', '              #     ', '                    ', '                    ', '            ##      ', '     ##     ##      ', ' #####   ######     ', '  ###### #########  ', '    ############    '],
    ['    ############    ', '  # ### ## ##### #  ', '     #          ### ', '                    ', '                    ', '        ##          ', '      # ####  #     ', '      ##### ##      ', '       #######      ', ' ###  ######        ', '  #  ##########  #  ', '    ############    '],
    ['    ############    ', '   ## # ##########  ', '        ##########  ', '        #######     ', '       ## #####     ', '        ######      ', '        #####       ', '                    ', '                    ', ' ##          ####   ', '  ###  #    ######  ', '    ############    '],
    ['    ############    ', '   ## #  ### #  ##  ', '          #      ## ', '                    ', '                    ', '       #######      ', '         # ##       ', '                    ', '                    ', ' ##      ###      # ', '  ##   #####     #  ', '    ############    '],
    ['    ############    ', '  #########   ###   ', ' ######        #    ', ' ######             ', ' #####              ', '  ####      #####   ', '            ######  ', '             ###### ', '               #####', ' #       ########## ', '  ###  ###########  ', '    ############    '],
    ['    ############    ', '  ### ## #########  ', '          #  ###### ', '             #####  ', '             ###### ', '  ####         #### ', ' ######        #    ', '## ####             ', '#  # ###            ', ' ###########      # ', '  ############  ##  ', '    ############    '],
    ['    ############    ', '  ######## ######   ', '      ###    ###    ', '     ###     ##     ', '    ###             ', '                    ', '                    ', '            ##      ', '     #     ##       ', '    ###    ######   ', '  ######## #######  ', '    ############    '],
    ['    ############    ', '  #########  #####  ', '                 ## ', '                 #  ', '                    ', '      #####         ', '     ######## #     ', '      ########      ', '      #######       ', '  ##  #########     ', '  ############   #  ', '    ############    '],
    ['    ############    ', '  ################  ', '        ##########  ', '        ####### ##  ', '       ########     ', '        #######     ', '         #####      ', '                    ', '                    ', ' ##         ###     ', '  ### ########   #  ', '    ############    '],
    ['    ############    ', '  ###  #### ######  ', '                 ## ', '                  # ', '                    ', '       #######      ', '         #####      ', '           #        ', '                    ', ' ##    ###       ## ', '  #  ####   ######  ', '    ############    '],
    ['    ############    ', '  ####### ########  ', ' ######   #       # ', ' ### ##             ', ' #####              ', '  ####        ####  ', '  ###        ###### ', '             ###### ', '             ###### ', '  ###       ####### ', '  ##   ###########  ', '    ############    '],
    ['    ############    ', '   ##  ## ########  ', '          # ####### ', '             #####  ', '             ###### ', '######      ####### ', '  #####      ####   ', '   #####            ', '  #####             ', ' #######            ', '  ###### #########  ', '    ############    '],
    ['    ############    ', '  ########  #####   ', '     ####    ##     ', '     ####    ###    ', '      ##            ', '                    ', '                    ', '            ###     ', '    ###    ##       ', '  #####    ###      ', '  ################  ', '    ############    '],
  ];

  // The weapons that open with the way (tiers 2 to 4). What each one does is in rules/arsenal.js; how it looks, in draw/arsenal-show.js.
  // Each column has the values of the five levels, or a single one for all of them. `code`: its name in docs/evoluciones.
  // A tier opens for good the first time a run enters the region `opens` without dying. The way counts without its secret rooms.
  const OPENS = [0, 1, 4, 7, 11];
  const tierOf = regions => OPENS.filter(n => regions >= n).length - 1;
  const table = cols => [0, 1, 2, 3, 4].map(i => Object.fromEntries(Object.entries(cols).map(([k, v]) => [k, Array.isArray(v) ? v[i] : v])));
  const w = (code, tier, name, text, cols, say, evo) => ({ code, tier, name, text, levels: table(cols), say: ['', ...say.split('|')], ...(evo && { needs: evo[0], evolution: { ...table(cols)[4], name: evo[1], text: evo[2], ...evo[3] } }) });
  const ARSENAL = {
    // Tier 2: ten weapons.
    bouncer: w('BL', 2, 'Bouncing Laser', 'Fires lasers at 60° angles that bounce off every surface.', { shots: [1, 2, 2, 3, 3], dmg: [24, 29, 29, 38, 40], bounce: [2, 2, 3, 3, 4], pierce: [1, 1, 3, 3, 99], cd: 1.05 }, '+1 laser, +20% damage|3 bounces, pierces 3 enemies|+1 laser, +30% damage|4 bounces, pierces everything'),
    saw: w('W23', 2, 'Rotary Saw', 'A saw on the bow. It grinds whatever you meet head on.', { dmg: [16, 21, 22, 24, 28], reach: [17, 17, 25, 25, 27], slow: [0, 0, 0, 1, 1], rear: [0, 0, 0, 0, 1], cd: .13 }, '+30% damage|Longer|Slows what it grinds|Another saw on the stern'),
    halo: w('W38', 2, 'Halo Drones', 'Drones shaped like a ring. Shots that cross them come out stronger.', { count: [1, 1, 2, 2, 3], gain: [.2, .35, .35, .35, .5], split: [0, 0, 0, 1, 1], dmg: [12, 16, 17, 21, 26], cd: .3 }, 'Shots gain 35% damage|+1 drone|Shots split in two when crossing|+1 drone, shots gain 50% damage'),
    plasma: w('W1', 2, 'Plasma Thrower', 'A short cone of fire. What it touches keeps burning.', { reach: [78, 90, 96, 108, 122], dmg: [6, 7.5, 9, 11, 13], burn: [2, 2, 3, 3, 4], cd: .15 }, 'Longer cone, more damage|+20% damage, burns for 3 s|Longer cone, +20% damage|Longer cone, burns for 4 s', ['area', 'Solar Breath', 'Also fires backwards and leaves flames in the air.', { rear: true, trail: true, dmg: 18, reach: 135 }]),
    mines: w('W3', 2, 'Proximity Mines', 'Leaves mines behind the ship.', { shots: [1, 1, 2, 2, 3], dmg: [34, 44, 44, 54, 64], blast: [36, 40, 40, 46, 50], cd: [1.5, 1.4, 1.4, 1.3, 1.2] }, '+10 damage, bigger blast|+1 mine|+10 damage, bigger blast|+1 mine, +10 damage', ['luck', 'Minefield', 'Each mine that blows up sows three more.', { seeds: 3, dmg: 72 }]),
    flakgun: w('W5', 2, 'Flak Cannon', 'A shell that bursts half way into fragments.', { frags: [8, 10, 12, 14, 18], dmg: [16, 18, 22, 26, 30], cd: [1.3, 1.25, 1.2, 1.1, .95] }, '+2 fragments|+2 fragments, +4 damage|+2 fragments, +4 damage|+4 fragments, faster reload', ['haste', 'Flak Curtain', 'Each fragment bursts again.', { again: true }]),
    venom: w('W25', 2, 'Venom Darts', 'Fast darts that poison. The more of them, the more it hurts.', { shots: [3, 5, 5, 5, 5], dmg: [8, 8, 9, 9, 10], dps: [5, 5, 5, 6.5, 8], life: [3, 3, 5, 5, 5], spread: [0, 0, 0, 0, 1], cd: .8 }, '+2 darts|Poison lasts 5 s|+30% poison damage|Poison spreads when they die'),
    quillburst: w('W31', 2, 'Quill Burst', 'Every few seconds, quills fly out in all directions.', { shots: [8, 12, 12, 16, 16], dmg: [22, 22, 28, 28, 32], pierce: [0, 0, 0, 0, 3], cd: 1.7 }, '+4 quills|+25% damage|+4 quills|Quills pierce'),
    shuriken: w('W33', 2, 'Ice Shuriken', 'A star of ice that slows and breaks into splinters.', { shots: [1, 1, 2, 2, 2], frags: [3, 3, 3, 5, 5], dmg: [34, 43, 43, 45, 48], ice: [0, 0, 0, 0, 1], cd: 1 }, '+25% damage|+1 star|+2 splinters|Freezes instead of slowing'),
    ricochet: w('W13', 2, 'Ricochet Rounds', 'Bullets that bounce off walls and enemies.', { shots: [1, 2, 2, 3, 3], dmg: [13, 13, 16, 16, 20], bounce: [2, 3, 3, 4, 6], cd: .5 }, '+1 bullet, 3 bounces|+3 damage|+1 bullet, 4 bounces|+4 damage, 6 bounces', ['luck', 'Chaos Rounds', 'They gain 20% damage with each bounce.', { gain: .2, bounce: 9 }]),
    // Tier 3: fifteen weapons.
    rail: w('W2', 3, 'Rail Driver', 'A slow, huge shot. It pierces everything, even walls that break.', { dmg: [115, 150, 190, 240, 310], width: [7, 8, 10, 11, 14], cd: [2.8, 2.7, 2.5, 2.3, 2] }, '+35 damage|+40 damage, wider|+50 damage, faster reload|+70 damage, wider, faster reload', ['crit', 'Planet Cracker', 'Every critical hit repeats the shot.', { again: 3, dmg: 340 }]),
    disc: w('W4', 3, 'Rift Disc', 'A disc that goes out, comes back and hits twice.', { shots: [1, 1, 2, 2, 3], dmg: [30, 42, 42, 54, 66], dist: [160, 175, 185, 210, 230], cd: 1.7 }, '+12 damage, farther|+1 disc|+12 damage, farther|+1 disc, +12 damage', ['speed', 'Rift Saws', 'The discs do not come back: they bounce all over the screen.', { loose: 5, dmg: 58 }]),
    ember: w('W35', 3, 'Ember Ring', 'A ring of fire grows from the ship and lights up all it touches.', { reach: [95, 120, 120, 125, 130], dmg: [20, 22, 24, 26, 30], burn: [2, 2, 4, 4, 4], twice: [0, 0, 0, 0, 1], cd: [3, 3, 3, 2, 2] }, '+25% reach|Fire lasts twice as long|Faster reload|Two rings in a row'),
    grenade: w('W26', 3, 'Ion Grenades', 'Grenades that hop from enemy to enemy and keep them from firing.', { shots: [1, 1, 1, 2, 2], dmg: [26, 29, 33, 35, 39], blast: [36, 45, 45, 47, 50], hush: [1, 1, 2, 2, 2], hops: [1, 1, 1, 2, 3], cd: 1.5 }, '+25% area|Silences for 2 s|+1 grenade|Hops three times'),
    sonic: w('W14', 3, 'Sonic Pulse', 'A wave that pushes enemies away and wipes out bullets.', { reach: [95, 105, 120, 130, 150], dmg: [18, 22, 26, 32, 40], push: [26, 30, 38, 44, 54], cd: [3.8, 3.5, 3.2, 2.9, 2.5] }, 'Wider, faster reload|Wider, stronger push|Wider, faster reload|Much wider, faster reload', ['area', 'Resonance', 'Two waves in a row. The second one stuns.', { twice: true }]),
    spit: w('W9', 3, 'Corrosive Spit', 'Spits acid that stays afloat in pools.', { shots: [1, 2, 2, 3, 3], dmg: [13, 13, 17, 17, 22], life: [3, 3, 4, 4, 5], blast: [30, 32, 34, 36, 40], cd: 1.4 }, '+1 pool|+4 damage, lasts 4 s|+1 pool|+5 damage, lasts 5 s', ['hull', 'Living Acid', 'Every kill inside a pool makes it grow.', { grow: true }]),
    harpoon: w('W10', 3, 'Grav Harpoon', 'Hooks the largest enemy and drags it against the others.', { shots: 1, dmg: [36, 46, 58, 72, 90], life: [2.4, 2.8, 3.2, 3.6, 4.2], reach: [230, 250, 270, 290, 320], cd: [4, 3.8, 3.6, 3.4, 3] }, '+10 damage, holds longer|+12 damage, longer reach|+14 damage, holds longer|+18 damage, faster reload', ['armour', 'Wrecking Ball', 'Hooks three and swings them around you.', { shots: 3, swing: true }]),
    splitter: w('W15', 3, 'Splitter Beam', 'A beam that divides into three when it touches the first enemy.', { shots: 1, limbs: [3, 3, 4, 4, 5], dmg: [34, 44, 50, 62, 78], reach: [150, 165, 180, 200, 230], cd: [1.2, 1.15, 1.1, 1, .9] }, '+10 damage|+1 branch|+12 damage, longer|+1 branch, +16 damage', ['damage', 'Shattered Light', 'Each branch divides again, up to nine.', { again: true }]),
    torpedo: w('W21', 3, 'Heavy Torpedo', 'Slow and heavy. It bursts with the first thing it touches and takes half the screen with it.', { shots: [1, 1, 1, 1, 2], dmg: [130, 170, 175, 185, 200], blast: [92, 92, 115, 115, 120], cd: [4, 4, 4, 3, 3] }, '+30% damage|+25% blast|Reloads in 3 s|Launches two torpedoes'),
    crescent: w('W22', 3, 'Crescent Blades', 'Two half moons of energy fly out up and down, and cross in front of the ship.', { shots: [2, 2, 2, 2, 4], dmg: [44, 55, 58, 62, 68], size: [11, 11, 15, 15, 16], back: [0, 0, 0, 1, 1], cd: 1.5 }, '+25% damage|Bigger|They cross again on the way back|Four half moons'),
    javelin: w('W24', 3, 'Javelin Rain', 'A handful of javelins goes up, turns and dives onto enemies.', { shots: [4, 6, 6, 9, 9], dmg: [36, 36, 45, 45, 50], blast: [0, 0, 0, 0, 30], cd: 1.7 }, '+2 javelins|+25% damage|+3 javelins|They stick and burst'),
    net: w('W27', 3, 'Capture Net', 'Traps a group. The damage one of them takes reaches all of them.', { most: [3, 5, 5, 5, 9], share: [.3, .3, .5, .5, .8], life: [2.5, 2.5, 2.5, 4.5, 4.5], dmg: [24, 28, 34, 40, 50], cd: 4.4 }, 'Traps 5|Shares 50% of the damage|Lasts 2 s longer|Traps 9 and shares 80%'),
    bonelance: w('W28', 3, 'Bone Lance', 'A lance that pierces and stays stuck in the air. Whoever touches it is hurt.', { shots: [1, 1, 1, 2, 2], dmg: [48, 60, 60, 62, 68], life: [2, 2, 4, 4, 4], frags: [0, 0, 0, 0, 7], cd: 1.6 }, '+25% damage|Stays for 4 s|+1 lance|Breaks into splinters'),
    jelly: w('W30', 3, 'Volt Jellyfish', 'Jellyfish drift slowly and shock whatever comes near.', { count: [1, 2, 2, 3, 3], dmg: [24, 24, 26, 28, 32], reach: [82, 82, 102, 105, 110], life: [6, 6, 6, 9, 9], link: [0, 0, 0, 0, 1], cd: 6 }, '+1 jellyfish|+25% reach|+1 jellyfish, 9 s|Shocks jump between jellyfish'),
    mortar: w('W40', 3, 'Triple Mortar', 'Three shells that fly over walls and look for hidden enemies.', { shots: [3, 3, 3, 5, 5], dmg: [44, 55, 58, 60, 66], blast: [30, 30, 38, 38, 40], fire: [0, 0, 0, 0, 1], cd: 1.9 }, '+25% damage|+25% blast|+2 shells|They leave fire where they land'),
    // Tier 4: sixteen weapons.
    gravbomb: w('W6', 4, 'Gravity Bomb', 'Gathers enemies in one point and implodes.', { dmg: [90, 120, 150, 190, 240], blast: [58, 64, 70, 76, 86], pull: [150, 170, 190, 210, 240], cd: [3.4, 3.2, 3, 2.8, 2.5] }, '+30 damage, stronger pull|+30 damage, wider|+40 damage, wider|+50 damage, wider, faster reload', ['magnet', 'Black Well', 'It implodes twice and pulls in crystals.', { twice: true }]),
    nanites: w('W7', 4, 'Nanite Swarm', 'A cloud of drones that clings to an enemy, and to the next one when it dies.', { count: [6, 9, 12, 16, 22], dmg: 4.2, speed: [190, 210, 230, 260, 300], cd: .2 }, '+3 drones|+3 drones, faster|+4 drones, faster|+6 drones, faster', ['learn', 'Grey Tide', 'The cloud multiplies with every kill.', { tide: 46 }]),
    cryoray: w('W8', 4, 'Cryo Ray', 'A ray that slows until it freezes. Frozen enemies take double damage.', { dmg: [7, 9, 11, 13, 16], reach: [170, 190, 210, 230, 260], need: [1, .85, .7, .55, .4], ice: [1.5, 1.8, 2.1, 2.5, 3], beams: [1, 1, 2, 2, 3], cd: .12 }, 'Freezes sooner, longer reach|+1 ray|Freezes sooner, for longer|+1 ray, freezes for 3 s', ['shield', 'Absolute Zero', 'Frozen enemies burst into splinters.', { shatter: 8 }]),
    orbital: w('W11', 4, 'Orbital Strike', 'A column of light falls on the thickest crowd.', { shots: [1, 1, 2, 2, 3], dmg: [95, 125, 125, 160, 200], width: [18, 20, 22, 25, 30], cd: [3, 2.8, 2.7, 2.6, 2.3] }, '+30 damage|+1 column|+35 damage, wider|+1 column, +40 damage', ['hope', 'Judgment', 'The column crosses the screen from side to side.', { sweep: true }]),
    blades: w('W12', 4, 'Phase Blades', 'Quick slashes around the ship when something comes near.', { shots: [2, 3, 4, 5, 6], dmg: [28, 32, 38, 44, 54], reach: [66, 72, 80, 88, 98], cd: .5 }, '+1 slash|+1 slash, +6 damage|+1 slash, longer reach|+1 slash, +10 damage', ['crit', 'Thousand Cuts', 'The slashes appear on any enemy in sight.', { any: true, shots: 9 }]),
    singcannon: w('W16', 4, 'Singularity Cannon', 'A black hole that moves slowly and swallows what it finds.', { shots: 1, blast: [30, 34, 38, 43, 50], dmg: [14, 17, 21, 26, 33], life: [3, 3.3, 3.6, 4, 4.6], cd: [4.6, 4.4, 4.2, 4, 3.6] }, 'Bigger, +3 damage|Bigger, +4 damage|Bigger, lasts longer|Much bigger, +7 damage', ['magnet', 'Twin Singularity', 'Two holes that turn around each other.', { twin: true }]),
    pylon: w('W17', 4, 'Precursor Pylon', 'Plants an obelisk that fires in all directions.', { rays: [4, 5, 6, 7, 8], dmg: [20, 24, 29, 35, 44], life: [6, 7, 8, 9, 10], cd: [6, 6, 5.6, 5.2, 4.8] }, '+1 ray, +4 damage|+1 ray, lasts 8 s|+1 ray, +6 damage|+1 ray, lasts 10 s', ['learn', 'Pylon Network', 'Three obelisks joined by beams.', { net: true }]),
    tear: w('W18', 4, 'Veil Tear', 'Opens a rift from side to side. Whoever crosses it is hurt.', { count: 1, dmg: [22, 28, 34, 42, 54], width: [9, 10, 12, 14, 17], life: [2.4, 2.8, 3.2, 3.6, 4.2], cd: [4.6, 4.4, 4.2, 4, 3.8] }, '+6 damage, lasts longer|+6 damage, thicker|+8 damage, thicker|+12 damage, lasts 4.2 s', ['speed', 'Broken Sky', 'Three rifts at once.', { count: 3 }]),
    timelance: w('W19', 4, 'Time Lance', 'Stops a strip of the screen. The damage they take there arrives all at once.', { life: [1.6, 1.8, 2, 2.3, 2.6], width: [60, 70, 82, 94, 110], gain: [1.5, 1.65, 1.8, 2, 2.3], dmg: [30, 36, 44, 54, 68], cd: [6, 5.8, 5.6, 5.3, 5] }, 'Wider, damage ×1.65|Wider, damage ×1.8|Wider, damage ×2|Wider, damage ×2.3', ['haste', 'Stolen Hour', 'Stops the whole screen.', { whole: true }]),
    dyingstar: w('W20', 4, 'Dying Star', 'A wave of light fills the screen. The less hull you have, the more it hurts.', { dmg: [50, 64, 80, 100, 130], cd: [5, 4.8, 4.5, 4.2, 3.8] }, '+14 damage|+16 damage, faster reload|+20 damage, faster reload|+30 damage, faster reload', ['hull', 'Last Star', 'It also repairs some hull for each kill.', { heal: .5 }]),
    mawcannon: w('W29', 4, 'Maw Cannon', 'A mouth that swallows enemy bullets and spits them back as one huge shot.', { most: [5, 8, 8, 8, 15], dmg: [26, 26, 34, 36, 40], reach: [26, 26, 26, 36, 38], pierce: [1, 1, 1, 1, 99], cd: 2 }, 'Holds 8 bullets|+30% damage for each bullet|Wider mouth|Holds 15 bullets and pierces'),
    chain: w('W32', 4, 'Crimson Chain', 'A chain of energy lashes in a half circle in front of the ship.', { reach: [100, 120, 120, 122, 126], dmg: [58, 60, 78, 80, 86], back: [0, 0, 0, 1, 1], full: [0, 0, 0, 0, 1], cd: 1.8 }, '+20% length|+30% damage|The lash goes and comes back|It goes all the way round'),
    acidwave: w('W34', 4, 'Acid Wave', 'A wave that moves on and widens. Whoever it crosses loses armor.', { dmg: [40, 44, 48, 52, 60], shred: [.1, .1, .2, .2, .2], size: [1, 1.25, 1.25, 1.25, 1.3], rear: [0, 0, 0, 1, 1], pools: [0, 0, 0, 0, 1], cd: 2.6 }, '+25% width|−20% armor|Also leaves backwards|Leaves pools behind'),
    vortex: w('W36', 4, 'Tidal Vortex', 'A whirl you leave behind. It traps and grinds whoever chases you.', { shots: [1, 1, 1, 2, 2], pull: [120, 156, 160, 165, 175], dmg: [11, 13, 14, 15, 18], life: [3, 3, 5, 5, 5], burst: [0, 0, 0, 0, 90], cd: 3.2 }, '+30% strength|Lasts 5 s|Two whirls|Bursts when it closes'),
    suns: w('W37', 4, 'Binary Suns', 'Two suns circle far from the ship and burn everything between them.', { dmg: [16, 20, 21, 23, 28], reach: [66, 66, 88, 90, 94], size: [15, 15, 16, 17, 23], ray: [0, 0, 0, 1, 1], spin: [1.7, 1.7, 1.7, 1.8, 3.4], cd: .18 }, '+25% damage|Farther apart|A beam joins them|Bigger, and twice as fast'),
    bomber: w('W39', 4, 'Stealth Bomber', 'An invisible bomber crosses the screen and leaves a row of bombs.', { bombs: [5, 7, 7, 7, 8], dmg: [80, 80, 88, 94, 105], blast: [38, 38, 50, 50, 54], shots: [1, 1, 1, 1, 2], cd: [8, 8, 8, 6, 6] }, '+2 bombs|+30% blast|Every 6 s|Two bombers'),
  };

  // Weapons and rarity. Every number to tune is in this folder.
  // Distances are in world units: a tile is 16 and the default view is 960 × 540.
  const MAX_LEVEL = 5, WEAPON_SLOTS = 4;

  // Rarity of each offer. `gain`: levels it gives. `odds`: weight in the first region.
  const TIERS = [
    { id: 'blue', name: 'Common', gain: 1, odds: 70 }, { id: 'purple', name: 'Rare', gain: 2, odds: 23.5 }, { id: 'gold', name: 'Epic', gain: 3, odds: 6 }, { id: 'diamond', name: 'Diamond', gain: 5, odds: .5 },
  ];
  // The rarest reward: any level or chest can turn into a diamond chest. More offers, and the high rarities `boost` times as likely.
  const RICH = { chance: .005, offers: 5, boost: 2 };
  const POWER = .12; // Extra damage for each level gained above the maximum.

  // `levels[i]` holds the values of level i+1 and `say[i]` what the shop shows for it.
  // A weapon at level 5 becomes its `evolution` if the ship carries the module `needs`.
  const WEAPONS = {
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
    field: { name: 'Veil Field', text: 'Damages whatever comes close.', needs: 'area',
      levels: [{ radius: 34, dmg: 6, cd: .4 }, { radius: 42, dmg: 7, cd: .4 }, { radius: 44, dmg: 11, cd: .4 }, { radius: 54, dmg: 12, cd: .36 }, { radius: 58, dmg: 17, cd: .34 }],
      say: ['', 'Wider field', '+4 damage', 'Wider field', '+5 damage'],
      evolution: { name: 'Veil Tempest', text: 'A huge field that also slows.', radius: 80, dmg: 24, cd: .32, slow: .5 } },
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

  // The modules that open with the way: five with tier 2, ten with tier 3 and five with tier 4. `at`: their value at each level; what they do is in rules/gear.js.
  const m = (code, tier, name, text, at, say) => ({ code, tier, name, text, at: [0, ...at], say: say.split('|') });
  const GEAR = {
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

  // An evolution is written with five ranks. From the sixth to the tenth it grows from the fifth by these rules, and says so by itself.
  const TOP_RANK = 10;
  const WIDE = new Set(['reach', 'area', 'blast', 'len', 'wide', 'dist', 'size', 'pull']), MORE = new Set(['shots', 'chain', 'frags', 'rays', 'jumps', 'count']), SHARE = new Set(['absorb', 'part', 'share', 'odds', 'weak']), FIXED = new Set(['splits', 'copies', 'guns', 'tails', 'kinds', 'eats', 'ice', 'cold', 'walls', 'boss', 'again', 'twice', 'guard', 'stacks', 'spread', 'born', 'end', 'elite', 'shred']);
  const trim = n => Math.abs(n) >= 20 ? Math.round(n) : +n.toPrecision(3);
  function next(key, was, v, k) {
    if (typeof v !== 'number' || !v || FIXED.has(key)) return v; if (key === 'dmg' || key === 'slam' || key === 'heal') return trim(v * (1 + .14 * k)); if (WIDE.has(key)) return trim(v * (1 + .04 * k)); if (MORE.has(key)) return v + Math.round(v * .1 * k);
    if (key === 'life') return trim(v * (1 + .1 * k)); if (SHARE.has(key)) return Math.min(1, trim(v * (1 + .06 * k))); if (key === 'cd' || v < was) return v >= 12 ? Math.round(v * (1 - .06 * k)) : trim(v * (1 - .06 * k)); return Number.isInteger(v) && v > 1 ? Math.round(v * (1 + .1 * k)) : v === 1 && was === 0 ? v : trim(v * (1 + .1 * k));
  }
  function words(a, b) {
    const out = [], keys = Object.keys(b).filter(k => b[k] !== a[k]), some = f => keys.some(f); if (some(k => k === 'dmg')) out.push(`${b.dmg} damage`); if (some(k => k === 'cd')) out.push('more often'); if (some(k => MORE.has(k))) out.push('more hits'); if (some(k => WIDE.has(k))) out.push('bigger'); if (some(k => k === 'life')) out.push('lasts longer');
    const rest = keys.filter(k => !['dmg', 'cd', 'life'].includes(k) && !MORE.has(k) && !WIDE.has(k)); if (rest.length && out.length < 3) out.push(out.length ? 'stronger effect' : `${Math.round(Math.abs(b[rest[0]] / a[rest[0]] - 1) * 100)}% stronger effect than at level 5`); const s = out.slice(0, 3).join(', '); return s[0].toUpperCase() + s.slice(1);
  }
  function grow(list) { for (const f of Object.values(list)) { const [was, top] = f.ranks.slice(3, 5); for (let k = 1; f.ranks.length < TOP_RANK; k++) { const r = Object.fromEntries(Object.entries(top).map(([key, v]) => [key, next(key, was[key], v, k)])); f.ranks.push(r); f.say.push(words(top, r)); } } return list; }

  // The evolutions that came after the first seven, in their three levels: of two upgrades, of an evolution, and of an evolution of evolutions.
  // Both parts have to be at the top. `evo_` is a weapon that has already evolved. What each one does is in rules/evolutions.js.
  const e = (code, name, a, b, text, cols, say) => ({ code, name, of: [a, b], text, ranks: table(cols), say: say.split('|') });
  const EVOLUTIONS = {
    // Two weapons, a weapon and a module, or two modules.
    vulcan: e('T2', 'Vulcan Storm', 'turret', 'haste', 'The turret speeds up while nothing hits you.', { most: [.35, .5, .65, .8, 1] }, 'Up to 35% faster|Up to 50% faster|Up to 65% faster|Up to 80% faster|Up to twice as fast'),
    firering: e('T3', 'Ring of Fire', 'turret', 'magnet', 'Four turrets circle the ship and fire outwards.', { dmg: [6, 8, 10, 13, 17], cd: [.2, .18, .16, .14, .12] }, '6 damage|8 damage, faster|10 damage, faster|13 damage, faster|17 damage, faster'),
    twin: e('A1', 'Twin Batteries', 'turret', 'cannon', 'Every so many turret rounds, the cannon fires a volley where the turret aims.', { need: [40, 35, 30, 25, 20], shots: [3, 4, 5, 6, 7], dmg: [20, 22, 25, 28, 32] }, '3 shots every 40 rounds|4 shots every 35 rounds|5 shots every 30 rounds|6 shots every 25 rounds|7 shots every 20 rounds'),
    crossfire: e('A2', 'Crossfire', 'turret', 'option', 'Wingmen aim where the turret aims. An enemy hit by both takes more damage.', { gain: [.4, .55, .7, .85, 1], rate: [.05, .1, .15, .2, .3] }, '+40% damage|+55% damage, faster wingmen|+70% damage, faster wingmen|+85% damage, faster wingmen|+100% damage, faster wingmen'),
    tesla: e('A3', 'Tesla Lance', 'laser', 'arc', 'Each enemy the laser pierces throws lightning at those around it.', { jumps: [1, 2, 3, 4, 5], dmg: [16, 19, 23, 27, 32], reach: [90, 100, 110, 120, 135] }, '1 jump, 16 damage|2 jumps, 19 damage|3 jumps, 23 damage|4 jumps, 27 damage|5 jumps, 32 damage'),
    prisms: e('A4', 'Prism Array', 'laser', 'pearl', 'The laser bounces off the pearls: each one sends a beam to the nearest enemy.', { rays: [2, 3, 4, 5, 6], dmg: [26, 30, 35, 41, 48] }, '2 beams, 26 damage|3 beams, 30 damage|4 beams, 35 damage|5 beams, 41 damage|6 beams, 48 damage'),
    horizon: e('A5', 'Event Horizon', 'field', 'pearl', 'The pearls run along the edge of the field and drag small enemies in.', { pull: [60, 80, 100, 120, 150], gain: [.1, .2, .3, .4, .55], wide: [.05, .1, .15, .2, .28] }, '+10% field damage|+20% field damage, stronger pull|+30% field damage, stronger pull|+40% field damage, stronger pull|+55% field damage, much wider'),
    emp: e('A6', 'EMP Warheads', 'missile', 'arc', 'Explosions switch enemies off. Bosses only slow down.', { life: [.4, .6, .8, 1, 1.2], wide: [0, .06, .12, .18, .25] }, '0.4 s|0.6 s, wider|0.8 s, wider|1 s, wider|1.2 s, wider'),
    staticstorm: e('A7', 'Static Storm', 'field', 'arc', 'The field charges with every hit. Full, it strikes everyone in sight.', { need: [60, 50, 42, 33, 25], dmg: [32, 38, 45, 54, 66] }, '32 damage every 60 hits|38 damage every 50 hits|45 damage every 42 hits|54 damage every 33 hits|66 damage every 25 hits'),
    pearlgun: e('A8', 'Pearl Artillery', 'cannon', 'pearl', 'The cannon launches the pearls: they pierce everything and come back.', { shots: [1, 2, 2, 3, 4], dist: [180, 200, 220, 240, 270], dmg: [40, 46, 54, 64, 78] }, '1 pearl, 40 damage|2 pearls, 46 damage|Farther, 54 damage|3 pearls, 64 damage|4 pearls, 78 damage'),
    golden: e('B1', 'Golden Salvo', 'missile', 'luck', 'Some missiles come out golden: five times the damage, and more crystals.', { odds: [.04, .06, .08, .1, .12] }, '4% of the missiles|6% of the missiles|8% of the missiles|10% of the missiles|12% of the missiles'),
    gravpearls: e('B2', 'Gravity Pearls', 'pearl', 'magnet', 'Pearls catch enemy bullets and throw them back.', { most: [1, 1, 2, 2, 3], dmg: [24, 32, 36, 46, 56] }, '1 bullet per pearl|32 damage|2 bullets per pearl|46 damage|3 bullets per pearl, 56 damage'),
    mechanics: e('B3', 'Repair Drones', 'option', 'hull', 'After a few seconds without a hit, the wingmen repair the hull.', { wait: [6, 5.2, 4.5, 3.7, 3], heal: [.002, .003, .004, .005, .006] }, '0.2% per second after 6 s|0.3% per second after 5.2 s|0.4% per second after 4.5 s|0.5% per second after 3.7 s|0.6% per second after 3 s'),
    lastlight: e('B4', 'Last Light', 'laser', 'hope', 'When you use the power of the ship, the laser sweeps the whole screen.', { dmg: [30, 38, 48, 60, 76], life: [1.2, 1.4, 1.6, 1.8, 2.2], back: [0, 5, 10, 15, 20] }, '30 damage|38 damage, returns 5% Hope|48 damage, returns 10% Hope|60 damage, returns 15% Hope|76 damage, returns 20% Hope'),
    slipstream: e('C1', 'Slipstream', 'speed', 'crit', 'Brushing past a bullet or an enemy makes every hit critical for a moment.', { life: [.6, .9, 1.2, 1.6, 2] }, '0.6 s|0.9 s|1.2 s|1.6 s|2 s'),
    phoenix: e('C2', 'Phoenix Shield', 'shield', 'hope', 'When a shield charge breaks, a wave of fire comes out.', { dmg: [60, 80, 105, 135, 175], reach: [110, 125, 140, 155, 180], hope: [3, 5, 7, 9, 12] }, '60 damage, +3 Hope|80 damage, +5 Hope|105 damage, +7 Hope|135 damage, +9 Hope|175 damage, +12 Hope'),
    secondchance: e('C3', 'Second Chance', 'hull', 'luck', 'A deadly hit may leave you with 1 hull. Once a minute at most.', { odds: [.2, .3, .4, .5, .6] }, '20% chance|30% chance|40% chance|50% chance|60% chance'),
    ram: e('C4', 'Battering Ram', 'armour', 'speed', 'At full speed you run small enemies over without being hurt.', { dmg: [40, 55, 75, 100, 135], size: [9, 11, 13, 15, 18] }, '40 damage|55 damage, larger enemies|75 damage, larger enemies|100 damage, larger enemies|135 damage, larger enemies'),
    archive: e('C5', 'Precursor Archive', 'luck', 'learn', 'Sometimes one more upgrade is offered when you level up.', { odds: [.1, .2, .3, .4, .5] }, '10% chance|20% chance|30% chance|40% chance|50% chance'),
    gravitywell: e('C6', 'Gravity Well', 'magnet', 'area', 'Crystals you have not picked up draw enemies together.', { pull: [36, 48, 60, 74, 90], reach: [70, 80, 90, 105, 125] }, 'Weak pull|Stronger pull|Stronger, wider pull|Stronger, wider pull|Strongest pull'),
    pendrone: e('N1', 'Penetration Dron', 'halo', 'saw', 'The drones hunt enemies: they shoot out at them and pierce all they cross.', { dmg: [42, 54, 68, 86, 110], reach: [220, 250, 280, 320, 370], size: [1, 1.1, 1.2, 1.35, 1.5] }, '42 damage|54 damage, farther|68 damage, bigger|86 damage, farther|110 damage, much bigger'),
    laserdrones: e('N2', 'Laser Drones', 'halo', 'laser', 'The drones discharge lasers in all directions.', { dmg: [22, 28, 35, 44, 56], len: [80, 95, 110, 130, 155], cd: [1.6, 1.45, 1.3, 1.1, .9] }, '22 damage|28 damage, longer|35 damage, faster|44 damage, longer|56 damage, much faster'),
    mirrors: e('E1', 'Hall of Mirrors', 'bouncer', 'piercing', 'At each bounce the laser is copied: one goes on, the other takes the opposite angle.', { copies: [1, 1, 2, 2, 9], gain: [0, .2, .2, .35, .35] }, 'Copies on the first bounce|+20% damage|Copies on the first two|+35% damage|Copies on every bounce'),
    reaction: e('E2', 'Chain Reaction', 'torpedo', 'unstable', 'Each enemy that dies in the torpedo blast becomes another explosion.', { odds: [.3, .45, .6, .8, 1], blast: [40, 40, 42, 44, 58] }, '30% chance|45% chance|60% chance|80% chance|Always, and bigger'),
    guillotine: e('E3', 'Guillotine', 'crescent', 'saw', 'The half moons spin like saws and stay for a moment where they cross.', { life: [1, 1, 1.5, 1.5, 2.5], dmg: [20, 25, 26, 28, 32], pull: [0, 0, 0, 90, 110], end: [0, 0, 0, 0, .1] }, 'They stay for 1 s|+25% damage|They stay for 1.5 s|They pull in small enemies|2.5 s, and finish off those below 10%'),
    skyfall: e('E4', 'Skyfall', 'javelin', 'coil', 'Javelins fall from beyond the screen and leave a burning crater.', { shots: [8, 10, 10, 13, 16], wide: [24, 24, 40, 40, 44], cd: [4, 3.8, 3.6, 3.4, 2.4] }, '8 javelins|10 javelins|Craters twice as wide|13 javelins|16 javelins, almost without a pause'),
    plague: e('E5', 'Plague', 'venom', 'longburn', 'The poison never ends, and passes to enemies nearby.', { spread: [1, 2, 2, 3, 3], gain: [0, 0, .3, .3, .3], weak: [0, 0, 0, 0, .25] }, 'Spreads to 1|Spreads to 2|+30% poison damage|Spreads to 3|The poisoned take 25% more from everything'),
    blackout: e('E6', 'Blackout', 'grenade', 'arc', 'Each grenade switches off a piece of the screen: nobody fires there, and lightning runs free.', { life: [1.5, 2, 2, 3, 4], wide: [58, 58, 76, 78, 84], boss: [0, 0, 0, 0, 1] }, '1.5 s|2 s|+30% area|3 s|4 s, and half works on bosses'),
    trawler: e('E7', 'Trawler', 'net', 'magnet', 'The net drags its catch behind the ship and sweeps up crystals.', { most: [4, 6, 6, 9, 14], slam: [0, 0, 60, 70, 90] }, 'Drags 4|Drags 6|Slams them against walls|Drags 9|Drags 14'),
    ossuary: e('E8', 'Ossuary', 'bonelance', 'armour', 'Each hit you take drives lances into the air around you.', { shots: [3, 4, 4, 6, 8], dmg: [44, 48, 62, 66, 76], guard: [0, 0, 0, 0, 1] }, '3 lances|4 lances|+30% damage|6 lances|8 lances, and they stop bullets'),
    hungrymaw: e('E9', 'Hungry Maw', 'mawcannon', 'pump', 'The mouth also bites small enemies. Each bite repairs hull.', { cd: [2, 1.5, 1.5, 1, 1], heal: [1, 1, 2, 2, 2], size: [12, 12, 12, 12, 19] }, 'One bite every 2 s|Every 1.5 s|Repairs twice as much|Every second|Bites larger enemies'),
    deepbloom: e('E10', 'Deep Bloom', 'jelly', 'lure', 'Jellyfish attract enemies. When they fade, two smaller ones are born.', { born: [1, 1, 2, 2, 3], gain: [0, 0, 0, .3, .3], wide: [0, .25, .25, .25, .25] }, 'One generation|+25% reach|Two generations|+30% damage|Three generations'),
    porcupine: e('E11', 'Porcupine Protocol', 'quillburst', 'quills', 'When you are hit all the quills fly out, and come back hurting again.', { shots: [20, 28, 28, 36, 50], dmg: [26, 28, 36, 38, 44] }, '20 quills|28 quills|+30% damage|36 quills|50 quills'),
    executioner: e('E12', 'Executioner', 'chain', 'crit', 'The lash is far stronger against whoever has lost half its health.', { gain: [2, 2.3, 2.6, 3, 3.5], again: [0, 0, 0, 0, 1] }, 'Damage ×2|Damage ×2.3|Damage ×2.6|Damage ×3|Damage ×3.5, and repeats if it kills'),
    winter: e('E13', "Winter's Edge", 'shuriken', 'coating', 'Frozen enemies become blocks that stop bullets, and break into splinters.', { ice: [1.5, 2, 2, 3, 3], frags: [4, 4, 6, 6, 10], cold: [0, 0, 0, 0, 1] }, 'Blocks for 1.5 s|2 s|6 splinters|3 s|10 splinters that freeze'),
    blacktide: e('E14', 'Black Tide', 'acidwave', 'area', 'The wave fills the screen from top to bottom and never weakens.', { gain: [.2, .2, .4, .4, .5], shred: [.2, .3, .3, .3, .35], back: [0, 0, 0, 1, 1], twice: [0, 0, 0, 0, 1] }, '+20% damage|−30% armor|+40% damage|It comes back|Two waves'),
    wildfire: e('E15', 'Wildfire', 'ember', 'haste', 'Each enemy that dies burning lets out its own ring of fire.', { reach: [42, 42, 62, 62, 95], dmg: [18, 23, 25, 27, 32], fast: [0, 0, 0, .12, .15] }, 'Small ring|+25% damage|Medium ring|Fire speeds up your weapons|Full ring'),
    supernova: e('E16', 'Supernova Pair', 'suns', 'hope', 'When you use the power of the ship, the suns crash in front of you.', { dmg: [240, 310, 320, 390, 460], blast: [130, 130, 135, 145, 420], back: [4, 4, 2, 2, 1.5] }, 'Medium burst|+30% damage|They are born again sooner|+60% damage|It fills the screen'),
    raid: e('E17', 'Carpet Raid', 'bomber', 'radar', 'The radar marks crowds and the bomber goes straight for them.', { spots: [2, 3, 3, 4, 6], gain: [0, 0, .3, .3, .4], walls: [0, 0, 0, 0, 1] }, '2 targets|3 targets|+30% damage|4 targets|6 targets, and breaks walls'),
    untouchable: e('E18', 'Untouchable', 'flywheel', 'evasion', 'Dodging no longer ends the streak: it feeds it, and leaves an image that explodes.', { gain: [.03, .04, .05, .05, .07], blast: [50, 50, 50, 100, 100], most: [.3, .4, .5, .5, 9] }, '+3% for each dodge|+4% for each dodge|+5% for each dodge|Blast twice as big|+7%, without a limit'),
    secondwind: e('E19', 'Second Wind', 'adrenal', 'medic', 'Below a third of the hull repairs multiply, and you keep the extra damage while you heal.', { gain: [2, 2.5, 2.5, 3, 4], keep: [0, 0, 5, 5, 12] }, 'Repairs ×2|Repairs ×2.5|Keeps the damage 5 s|Repairs ×3|Repairs ×4, keeps the damage 12 s'),
    magazine: e('E20', 'Infinite Magazine', 'extrabarrel', 'recycler', 'Each time a weapon reloads at once, it fires one more projectile for a few seconds.', { life: [3, 4, 4, 5, 6], most: [2, 2, 3, 3, 5] }, '3 s, up to +2|4 s|Up to +3|5 s|6 s, up to +5'),
    // Evolutions of evolutions.
    collapse: e('S1', 'Collapsing Star', 'darkmatter', 'megareload', 'Dark bursts grow with every hit. At the end they collapse and explode.', { grow: [.3, .45, .6, .8, 1.1], dmg: [60, 80, 105, 135, 180] }, '60 damage at the end|80 damage, grows more|105 damage, grows more|135 damage, grows more|180 damage, twice as wide'),
    darkmirror: e('S2', 'Dark Mirror', 'darkmatter', 'reflector', 'Each hit you take opens dark bursts on whoever is nearest.', { shots: [1, 2, 3, 4, 5], gain: [1, 1.15, 1.3, 1.5, 1.8] }, '1 burst|2 bursts|3 bursts|4 bursts|5 bursts'),
    harvest: e('S3', 'Dark Harvest', 'megamagnet', 'darkmatter', 'Enemies killed by dark energy leave crystals that open it again when you take them.', { odds: [.05, .1, .15, .2, .25] }, '5% chance|10% chance|15% chance|20% chance|25% chance'),
    reactor: e('S4', 'Living Reactor', 'megamagnet', 'lifesupport', 'Every so many crystals repairs hull and sends out a pulse that fills the screen.', { need: [100, 85, 70, 55, 40], heal: [.02, .025, .03, .035, .04], dmg: [50, 60, 75, 95, 120] }, 'Every 100 crystals, 2% hull|Every 85 crystals|Every 70 crystals, 3% hull|Every 55 crystals|Every 40 crystals, 4% hull'),
    mirrordrive: e('S5', 'Mirror Drive', 'reflector', 'dynamic', 'At full speed, the ship throws back the bullets that pass near it.', { reach: [36, 42, 48, 56, 66], rate: [4, 6, 8, 11, 16], dmg: [26, 34, 42, 52, 66] }, '4 bullets per second|6 per second, farther|8 per second, farther|11 per second, farther|16 per second, farther'),
    perpetual: e('S6', 'Perpetual Engine', 'dynamic', 'megareload', 'The distance you fly without stopping also speeds up your weapons.', { most: [.3, .4, .5, .65, .8] }, 'Up to +30%|Up to +40%|Up to +50%|Up to +65%|Up to +80%'),
    symbiotic: e('S7', 'Symbiotic Hull', 'lifesupport', 'reflector', 'Part of the damage the reflector absorbs becomes hull.', { part: [.1, .15, .2, .27, .35] }, '10% of it|15% of it|20% of it|27% of it|35% of it'),
    voidcluster: e('S8', 'Void Cluster', 'cluster', 'darkmatter', 'The last micro-missiles of each cluster leave a dark burst that pulls enemies in and hurts them.', { odds: [.1, .2, .3, .4, .5], dmg: [12, 16, 21, 28, 38], pull: 130 }, '10% of them, 12 damage|20% of them, 16 damage|30% of them, 21 damage|40% of them, 28 damage|50% of them, 38 damage'),
    endlesssalvo: e('S9', 'Endless Salvo', 'cluster', 'megareload', 'The last branch may launch a whole missile that starts again.', { odds: [.1, .15, .2, .27, .35] }, '10% chance|15% chance|20% chance|27% chance|35% chance'),
    skarrhstorm: e('S10', 'Skarrh Storm', 'evo_cannon', 'megareload', 'The fan opens until it goes all the way round the ship.', { shots: [8, 11, 14, 17, 20] }, '8 shots|11 shots|14 shots|17 shots|20 shots'),
    blacksun: e('S11', 'Black Sun Lance', 'evo_laser', 'darkmatter', 'The beam leaves a dark scar in the air that keeps exploding.', { life: [1, 1.5, 2, 2.5, 3], dmg: [12, 15, 19, 24, 31] }, '1 s, 12 damage|1.5 s, 15 damage|2 s, 19 damage|2.5 s, 24 damage|3 s, 31 damage'),
    stormskin: e('S12', 'Storm Skin', 'evo_arc', 'reflector', 'Each hit you take discharges lightning over the whole screen.', { dmg: [70, 90, 115, 145, 190], cd: [3, 2.5, 2, 1.5, 1] }, '70 damage, every 3 s|90 damage, every 2.5 s|115 damage, every 2 s|145 damage, every 1.5 s|190 damage, every second'),
    veilcrown: e('S13', 'Crown of the Veil', 'evo_pearl', 'dynamic', 'Pearls that stop bullets recharge the shield. With a full shield, the crown widens.', { charge: [.08, .12, .16, .22, .3], wide: [.1, .18, .26, .35, .5] }, 'Crown 10% wider|18% wider, recharges more|26% wider, recharges more|35% wider, recharges more|50% wider, recharges more'),
    ghosts: e('S14', 'Ghost Squadron', 'evo_option', 'dynamic', 'The wingmen leave ghosts that repeat your path and fire.', { count: [1, 2, 2, 3, 4], share: [.4, .5, .6, .7, .8] }, '1 ghost, 40% damage|2 ghosts, 50% damage|60% damage|3 ghosts, 70% damage|4 ghosts, 80% damage'),
    maelstrom: e('S15', 'Veil Maelstrom', 'evo_field', 'megamagnet', 'The field drags crystals and enemies. Each crystal widens it for a moment.', { pull: [50, 70, 90, 110, 140], most: [.15, .22, .3, .4, .55] }, 'Up to 15% wider|Up to 22% wider|Up to 30% wider|Up to 40% wider|Up to 55% wider'),
    kaleidoscope: e('F1', 'Kaleidoscope', 'mirrors', 'magazine', 'Lasers also bounce off each other. Where two cross, another one is born.', { most: [12, 16, 16, 22, 30], gain: [0, 0, .3, .3, .4] }, 'Up to 12 lasers|Up to 16 lasers|+30% damage|Up to 22 lasers|Up to 30 lasers'),
    criticalmass: e('F2', 'Critical Mass', 'reaction', 'cluster', 'Explosions add up: each one inside another makes it bigger.', { most: [5, 8, 8, 12, 20], gain: [.1, .1, .13, .13, .14] }, 'Adds up to 5|Adds up to 8|+30% damage|Adds up to 12|Adds up to 20'),
    pandemic: e('F3', 'Pandemic', 'plague', 'blacktide', 'Each enemy that dies poisoned starts a new wave of poison.', { reach: [45, 45, 65, 65, 100], dmg: [22, 28, 30, 32, 38], stacks: [1, 1, 1, 2, 2] }, 'Small waves|+25% damage|Medium waves|Poison builds twice as fast|Full waves'),
    abyss: e('F4', 'Electric Abyss', 'blackout', 'deepbloom', 'The screen goes dark and lightning hunts in it. Nobody can fire.', { life: [4, 5, 5, 5, 7], cd: [20, 20, 20, 16, 16], dmg: [36, 36, 47, 50, 58] }, '4 s every 20|5 s|+30% damage|Every 16 s|7 s'),
    leviathanheart: e('F5', 'Leviathan Heart', 'hungrymaw', 'secondwind', 'Each bite raises your maximum hull for the rest of the run.', { gain: [.2, .2, .3, .3, .5], most: [40, 60, 60, 90, 140] }, '+0.2 for each bite, up to +40|Up to +60|+0.3 for each bite|Up to +90|+0.5 for each bite, up to +140'),
    carnival: e('F6', 'Red Carnival', 'guillotine', 'executioner', 'Chains and blades spin together around the ship. Each kill speeds them up.', { most: [.3, .45, .45, .6, 1], wide: [14, 14, 20, 20, 22], dmg: [30, 33, 37, 42, 50] }, 'Up to 30% faster|Up to 45% faster|Wider|Up to 60% faster|Up to twice as fast'),
    solarcrown: e('F7', 'Solar Crown', 'wildfire', 'supernova', 'The suns stay with the ship like a crown. Each ring of fire feeds them.', { most: [.3, .45, .45, .6, 1], dmg: [26, 29, 32, 37, 46], eats: [0, 0, 1, 1, 1] }, 'They grow up to 30%|Up to 45%|They burn bullets|Up to 60%|Up to twice as big'),
    glacier: e('F8', 'Glacier Tomb', 'winter', 'ossuary', 'Lances freeze what they pierce and raise a wall of ice that moves with you.', { life: [2, 3, 3, 4, 99], dmg: [0, 0, 30, 36, 46], cd: 7 }, 'Wall for 2 s|3 s|It hurts on contact|4 s|It stays while nothing hits you'),
    ghostengine: e('F9', 'Ghost Engine', 'untouchable', 'dynamic', 'At full speed the ship turns into a ghost: it flies through bullets and enemies, and hurts them.', { life: [1, 1.5, 1.5, 2, 3], cd: [6, 6, 6, 6, 5], dmg: [50, 55, 74, 78, 92] }, '1 s every 6|1.5 s|+40% damage|2 s|3 s every 5'),
    eclipse: e('F10', 'Total Eclipse', 'raid', 'skyfall', 'It covers the light: bombs and javelins fall in the shadow all over the screen.', { life: [3, 4, 4, 4, 6], cd: [25, 25, 25, 20, 20], dmg: [60, 60, 78, 80, 95] }, '3 s every 25|4 s|+30% damage|Every 20 s|6 s'),
    // The third level.
    protocol: e('U1', 'Devourer Protocol', 'collapse', 'reflector', 'Each kill feeds the ship. Full, it turns into a devourer: it bites, runs over small enemies and heals.', { life: [6, 8, 10, 12, 14], need: [400, 350, 300, 250, 200], dmg: [70, 80, 95, 115, 140] }, '6 s, 400 kills|8 s, 350 kills|10 s, 300 kills|12 s, 250 kills|14 s, 200 kills'),
    voyage: e('U2', 'Eternal Voyage', 'reactor', 'dynamic', 'While you keep moving, crystals recharge the shield. With a full shield, they repair hull.', { charge: [.05, .07, .09, .12, .16], heal: [.05, .08, .11, .15, .2] }, '0.05 hull per crystal|0.08 hull per crystal|0.11 hull per crystal|0.15 hull per crystal|0.2 hull per crystal'),
    endlesslight: e('G1', 'Light Without End', 'kaleidoscope', 'wildfire', 'Lasers no longer fade. Each kill adds another, and those left over gather in a sun ahead of the ship.', { most: [40, 40, 50, 50, 60], gain: [0, .25, .25, .5, .6], walls: [0, 0, 0, 0, 1] }, '40 lasers|+25% damage|50 lasers|+50% damage|60 lasers, bigger sun'),
    crunch: e('G2', 'Big Crunch', 'criticalmass', 'darkmatter', 'A black hole swallows the screen and spits it out.', { cd: [40, 40, 32, 32, 24], dmg: [420, 550, 570, 700, 850] }, 'Every 40 s|+30% damage|Every 32 s|+60% damage|Every 24 s'),
    extinction: e('G3', 'Extinction', 'pandemic', 'trawler', 'One marked enemy is the origin: if it dies, all of its kind in sight die with it.', { cd: [30, 25, 25, 20, 20], dmg: [0, 0, 90, 110, 140], kinds: [1, 1, 1, 1, 2] }, 'Every 30 s|Every 25 s|Also hurts the rest|Every 20 s|Two kinds at once'),
    stormgod: e('G4', 'Storm God', 'abyss', 'megareload', 'The ship is the storm: lightning for each enemy in sight, without a pause.', { cd: [1.2, 1.2, .9, .9, .6], dmg: [30, 38, 40, 44, 50], again: [0, 0, 0, 1, 1] }, 'Every 1.2 s|+25% damage|Every 0.9 s|They jump again|Every 0.6 s'),
    livingleviathan: e('G5', 'Living Leviathan', 'leviathanheart', 'reflector', 'The ship comes alive: it grows a tail that strikes and devours larger enemies.', { tails: [1, 1, 1, 1, 2], dmg: [46, 60, 64, 70, 84], len: [90, 90, 140, 140, 150], elite: [0, 0, 0, .15, .2] }, 'Short tail|+30% damage|Long tail|Devours wounded elites|Two tails'),
    knives: e('G6', 'Dance of Knives', 'carnival', 'untouchable', 'While nothing touches you, the carnival opens to the edge of the screen.', { time: [30, 25, 25, 18, 12], gain: [0, 0, .3, .3, .4], keep: [0, 0, 0, 0, .5] }, 'Opens in 30 s|25 s|+30% damage|18 s|12 s, and a hit closes only half of it'),
    dawn: e('G7', 'Dawn', 'solarcrown', 'lifesupport', 'The sun rises: hits heal you, and everyone in sight burns.', { life: [4, 5, 5, 7, 10], cd: [30, 30, 25, 25, 20], dmg: [30, 34, 38, 44, 54] }, '4 s every 30|5 s|Every 25 s|7 s|10 s every 20'),
    frozenhorizon: e('G8', 'Frozen Horizon', 'glacier', 'horizon', 'Time freezes in a circle around the ship: bullets and enemies stop as they come in.', { reach: [70, 88, 88, 132, 136], gain: [0, 0, .5, .5, .5], burst: [0, 0, 0, 0, 70] }, 'Small circle|+25% reach|Stopped enemies take 50% more|+50% reach|They burst when they leave'),
    betweenworlds: e('G9', 'Between Worlds', 'ghostengine', 'slipstream', 'Your reflection flies on the other side of the screen and repeats all you do.', { share: [.4, .5, .5, .7, 1], swap: [0, 0, 90, 90, 45] }, 'Reflection with 40% damage|50% damage|Takes a deadly hit for you every 90 s|70% damage|100% damage, every 45 s'),
    armageddon: e('G10', 'Armageddon', 'eclipse', 'twin', 'Giant cannons come in from the edges of the screen and fire with yours.', { guns: [1, 2, 2, 3, 4], dmg: [80, 80, 104, 108, 125] }, 'One cannon|Two cannons|+30% damage|Three cannons|Four cannons'),
  };

  // Modules: they improve the whole ship while a run lasts. Each one has five levels.
  const MODULE_SLOTS = 6;
  const MODULES = {
    hull: { name: 'Hull', text: 'The ship takes more punishment.', say: Array(5).fill('+25 hull') },
    armour: { name: 'Armor', text: 'Every hit hurts less.', say: Array(5).fill('−1.5 damage taken per hit') },
    shield: { name: 'Shields', text: 'A blue bubble: absorbs one whole hit and recharges.', say: ['1 charge', 'Faster recharge', '2 charges', 'Faster recharge', '3 charges'] },
    speed: { name: 'Engines', text: 'The ship moves faster.', say: Array(5).fill('+9% speed') },
    damage: { name: 'Base Damage', text: 'All weapons hit harder.', say: Array(5).fill('+10% damage') },
    crit: { name: 'Critical', text: 'You find the weak spots.', say: Array(5).fill('+5% critical chance') },
    haste: { name: 'Fire Rate', text: 'All weapons reload sooner.', say: Array(5).fill('−7% reload time') },
    area: { name: 'Area', text: 'Bigger beams, blasts and fields.', say: Array(5).fill('+10% area') },
    magnet: { name: 'Magnet', text: 'Pulls in experience crystals.', say: ['+60% reach', '+120% reach', '+180% reach. Pulls in the whole screen every 20 s', '+240% reach. Pulls in the whole screen every 14 s', '+300% reach. Pulls in the whole screen every 8 s'] },
    luck: { name: 'Luck', text: 'Rare upgrades show up more often.', say: Array(5).fill('+15% rare upgrades') },
    learn: { name: 'Learning', text: 'You level up sooner.', say: Array(5).fill('+10% experience') },
    hope: { name: 'Hope', text: 'Your ship power charges sooner.', say: Array(5).fill('+12% Hope') },
    ...GEAR,
  };
  // Evolutions of two upgrades: modules, weapons or one of each. When both reach the top level this one is offered. They stay as they are and the
  // evolution adds a new rank of its own, from 1 to 5: `ranks[i]` holds its values at rank i+1 and `say[i]` what is shown.
  // To add one: a line here, what it does in rules/fusions.js, an icon in draw/art.js and how it looks in draw/fusion-show.js.
  const FUSIONS = grow({
    megamagnet: { name: 'Mega Magnet', of: ['luck', 'magnet'], text: 'Every experience crystal you pick up sends out a pulse that damages enemies.', ranks: [{ dmg: 9, reach: 72 }, { dmg: 14, reach: 88 }, { dmg: 20, reach: 104 }, { dmg: 28, reach: 122 }, { dmg: 38, reach: 142 }], say: ['Pulse: 9 damage', 'Pulse: 14 damage, wider', 'Pulse: 20 damage, wider', 'Pulse: 28 damage, wider', 'Pulse: 38 damage, wider'] },
    reflector: { name: 'Energy Reflector', of: ['hull', 'armour'], text: 'Absorbs part of every hit and throws it back at the nearest enemy. It chains to others.', ranks: [{ absorb: .15, chain: 4 }, { absorb: .2, chain: 8 }, { absorb: .26, chain: 12 }, { absorb: .32, chain: 16 }, { absorb: .4, chain: 20 }], say: ['Absorbs 15%, hits 4 enemies', 'Absorbs 20%, hits 8 enemies', 'Absorbs 26%, hits 12 enemies', 'Absorbs 32%, hits 16 enemies', 'Absorbs 40%, hits 20 enemies'] },
    darkmatter: { name: 'Black Matter', of: ['damage', 'crit'], text: 'Critical hits open a burst of dark energy that stays there and keeps exploding.', ranks: [{ dmg: 10, area: 34, life: 2 }, { dmg: 15, area: 40, life: 2.5 }, { dmg: 21, area: 46, life: 3 }, { dmg: 28, area: 53, life: 3.5 }, { dmg: 37, area: 60, life: 4 }], say: ['10 damage per blast for 2 s', '15 damage for 2.5 s, wider', '21 damage for 3 s, wider', '28 damage for 3.5 s, wider', '37 damage for 4 s, wider'] },
    lifesupport: { name: 'Advanced Life Support', of: ['hope', 'learn'], text: 'Every experience crystal you pick up repairs the hull.', ranks: [{ heal: .0001 }, { heal: .0002 }, { heal: .0003 }, { heal: .0004 }, { heal: .0005 }], say: ['0.01% of the hull per crystal', '0.02% of the hull per crystal', '0.03% of the hull per crystal', '0.04% of the hull per crystal', '0.05% of the hull per crystal'] },
    dynamic: { name: 'Dynamic Shields', of: ['speed', 'shield'], text: 'The farther you fly without stopping, the faster your shields recharge.', ranks: [{ most: .5 }, { most: .9 }, { most: 1.3 }, { most: 1.7 }, { most: 2.2 }], say: ['Up to 50% faster', 'Up to 90% faster', 'Up to 130% faster', 'Up to 170% faster', 'Up to 220% faster'] },
    cluster: { name: 'Cluster Launchers', of: ['missile', 'option'], text: 'Your wingmen launch missiles that burst into micro-missiles, and those burst again.', ranks: [{ dmg: 24, splits: 2, blast: 22 }, { dmg: 30, splits: 3, blast: 25 }, { dmg: 37, splits: 4, blast: 28 }, { dmg: 45, splits: 5, blast: 32 }, { dmg: 56, splits: 5, blast: 38 }], say: ['24 damage, bursts 2 times', '30 damage, bursts 3 times, wider', '37 damage, bursts 4 times, wider', '45 damage, bursts 5 times, wider', '56 damage, bursts 5 times, much wider'] },
    megareload: { name: 'Mega Reload', of: ['area', 'haste'], text: 'Each area attack that hits several enemies adds 0.1% fire rate and area for the rest of the run.', ranks: [{ most: .15 }, { most: .2 }, { most: .25 }, { most: .3 }, { most: .4 }], say: ['Up to +15%', 'Up to +20%', 'Up to +25%', 'Up to +30%', 'Up to +40%'] },
    ...EVOLUTIONS,
  });
  const FAR = 2400; // Distance without stopping at which Dynamic Shields give their most: 150 tiles.

  // The enemies of each place, drawn by the author (art/bestiario). Three for each one: small, medium and large.
  // `art`: its picture. `size`: width and height in units; its body comes from there. `mind`: how it moves and attacks (rules/bestiary.js).
  // `most`: how many of them at once. `look`: colour of its shots. `lays`: what it gives birth to. `alive`: its tail moves (draw/art.js).
  const foe = (art, w, h, mind, hp, dmg, speed, xp, more = {}) => {
    const r = Math.max(7, Math.round(h * .36)), half = w * .43 - r, n = Math.max(1, Math.ceil(half * 2 / (r * 1.7)) + 1);
    return { art, size: [w, h], r, hp, dmg, speed, xp, mind, ...(half > r * .5 ? { parts: Array.from({ length: n }, (_, i) => Math.round(-half + i * half * 2 / (n - 1))) } : {}), ...more };
  };
  const V = { veil: true, look: 'veil' };
  const BESTIARY = {
    // Threshold Station.
    redeye: foe('01-red-eye', 30, 26, 'pulse', 13, 8, 58, 2, { most: 8 }), fork: foe('02-fork', 51, 27, 'charge', 34, 11, 62, 3), rampart: foe('03-rampart', 76, 38, 'twin', 105, 13, 36, 8, { guard: true, most: 4 }),
    // Asteroid Belt.
    crusher: foe('04-crusher', 44, 22, 'charge', 32, 12, 64, 3), auger: foe('05-auger', 60, 26, 'ram', 58, 15, 50, 4, { most: 8 }), quarry: foe('06-quarry', 82, 39, 'mines', 115, 13, 34, 8, { most: 4 }),
    // Inside the Star-Eater, and the Maw.
    rasp: foe('07-rasp', 40, 16, 'wave', 15, 10, 82, 2, { ...V, alive: [6, .3] }), bonemaw: foe('08-bone-maw', 64, 32, 'charge', 56, 14, 60, 4, { ...V, alive: [6, .5], most: 9 }), hatchery: foe('09-hatchery', 83, 39, 'mother', 125, 14, 32, 9, { ...V, lays: 'rasp', most: 4 }),
    // Veil Storm.
    shardling: foe('10-shard', 47, 24, 'ram', 30, 13, 66, 3, { ...V, alive: [5, .55], most: 12 }), iris: foe('11-iris', 62, 31, 'sway', 62, 13, 46, 5, { ...V, alive: [9, .4], most: 7 }), geode: foe('12-geode', 90, 49, 'fan', 145, 16, 34, 10, { ...V, most: 4 }),
    // Crystal Hollow.
    shears: foe('13-shears', 43, 15, 'charge', 28, 12, 74, 3, { ...V, alive: [3, .5] }), glider: foe('14-glider', 63, 31, 'wave', 50, 12, 72, 4, { ...V, alive: [5, .62], most: 10 }), iceberg: foe('15-iceberg', 98, 40, 'twin', 150, 15, 34, 10, { ...V, alive: [6, .68], most: 4 }),
    // Precursor Forge.
    saw: foe('16-saw', 39, 24, 'wave', 34, 14, 80, 3, { turns: [.35, .5, .3] }), kiln: foe('17-kiln', 74, 24, 'ray', 72, 13, 42, 6, { look: 'gold', most: 5 }), smelter: foe('18-smelter', 84, 47, 'mines', 155, 16, 32, 10, { most: 4 }),
    // Orbital Garden.
    briar: foe('19-briar', 36, 19, 'ram', 17, 11, 70, 2, { most: 14 }), flytrap: foe('20-flytrap', 62, 28, 'charge', 52, 13, 56, 4, { alive: [6, .5], most: 9 }), orchard: foe('21-orchard', 81, 42, 'mother', 112, 12, 30, 8, { lays: 'briar', most: 4 }),
    // Eclipse Temple: the Frozen Hour, and visitors in the storm.
    horus: foe('22-horus', 51, 23, 'twin', 48, 13, 60, 4, { most: 8 }), umbra: foe('23-umbra', 60, 36, 'ray', 78, 14, 40, 6, { look: 'gold', most: 4 }), ziggurat: foe('24-ziggurat', 98, 49, 'fan', 165, 17, 28, 11, { most: 3 }),
    // Amber Hive.
    lancet: foe('25-lancet', 40, 21, 'ram', 24, 12, 78, 2, { most: 14 }), sickle: foe('26-sickle', 55, 30, 'charge', 54, 14, 66, 4, { most: 9 }), horn: foe('27-horn', 78, 33, 'mother', 130, 15, 34, 9, { lays: 'lancet', most: 4 }),
    // Data Vault: the Precursor Vault, and visitors in the forge.
    checksum: foe('28-checksum', 30, 23, 'pulse', 30, 11, 62, 2), vector: foe('29-vector', 66, 30, 'ray', 66, 13, 52, 5, { look: 'green', most: 4 }), stack: foe('30-stack', 86, 42, 'twin', 150, 15, 32, 10, { most: 4 }),
    // Abyssal Reef.
    urchin: foe('31-urchin', 37, 25, 'burst', 36, 13, 52, 3, { ...V, alive: [3, .66], most: 10 }), lure: foe('32-lure', 60, 29, 'charge', 62, 15, 62, 5, { ...V, alive: [6, .62], most: 9 }), helix: foe('33-helix', 91, 40, 'sway', 150, 15, 34, 10, { ...V, alive: [7, .45, true], most: 4 }),
    // Ship Graveyard.
    mauler: foe('34-mauler', 35, 20, 'ram', 18, 12, 74, 2, { most: 14 }), hook: foe('35-hook', 66, 32, 'charge', 58, 14, 54, 4, { most: 8 }), mutiny: foe('36-mutiny', 112, 50, 'barrage', 165, 16, 26, 11, { most: 3 }),
  };

  // Threat: enemies grow stronger with the clock. One level every THREAT seconds.
  const THREAT = 45, REGION_TIME = 150; // seconds that a region is expected to take
  const LATE = 390; // Seconds in a region before the Reaper comes for the ship. After the arrow that helps whoever is lost (rules/guide.js), so that it is of use.
  // By second, and by level of threat. From LONG seconds on their life grows in a straight line, and from level HARD their blows grow half as fast.
  const LONG = 620, HARD = 14, life = t => 1 + t / 92 + (t / 160) ** 2;
  const RISE = { hp: t => t < LONG ? life(t) : life(LONG) * (1 + (t - LONG) / 640), blow: n => 1 + .056 * (n < HARD ? n : HARD + (n - HARD) * .5), speed: .018, haste: .035, champion: .013 };

  // hp, r: collision radius, dmg: contact damage, xp: size of the shard it drops. `mind`: how it behaves (game.js).
  // gun: { n: bullets, fan: angle between them, v: speed, wait: seconds, gap: distance it keeps }.
  // The weak spots of the bosses. `share`: life of each piece. `open`: seconds exposed before it calls its pieces again. `stun`: seconds without firing once they fall.
  // Titan: seconds with its ribs shut and gaping. Goliath: what gets through by the front and by the back. Colossus: seconds between scrap, and what each one mends.
  // Sentinel: seconds between hourglasses, until the sand falls, dazed when it breaks, and what it wins over what it had. Heart: what each artery mends in a second.
  const WEAK = { share: { pylon: .04, plate: .035, scrap: .02, tentacle: .04, mirror: .06, hourglass: .045, sphere: .025, artery: .03 }, open: 9, stun: 1.6, shut: 5, front: .25, back: 1.5, scrap: 10, gain: .035, glass: 11, fall: 8, daze: 4.5, rewind: .03, mend: .0025 };
  const FOES = {
    ...BESTIARY,
    // Machines: the station and the belt.
    scout: { hp: 7, r: 8, dmg: 7, speed: 46, xp: 1, mind: 'brood' }, wasp: { hp: 15, r: 9, dmg: 9, speed: 72, xp: 2, mind: 'brood' }, blade: { hp: 11, r: 11, dmg: 10, speed: 104, xp: 1, mind: 'dart', group: 3 },
    ironclad: { hp: 40, r: 14, dmg: 11, speed: 46, xp: 3, mind: 'gunship', gun: { n: 2, fan: .14, v: 104, wait: 2.5, gap: 170 } }, stalker: { hp: 62, r: 13, dmg: 13, speed: 62, xp: 5, mind: 'gunship', gun: { n: 3, fan: .2, v: 122, wait: 2.3, gap: 150 } },
    barrier: { hp: 66, r: 14, dmg: 12, speed: 44, xp: 5, mind: 'gunship', guard: true, gun: { n: 1, fan: 0, v: 100, wait: 2.2, gap: 120 } }, layer: { hp: 46, r: 12, dmg: 10, speed: 36, xp: 4, mind: 'layer', drops: 1, lays: 'seeker' }, bomber: { hp: 82, r: 15, dmg: 13, speed: 40, xp: 6, mind: 'layer', drops: 3, lays: 'seeker' }, seeker: { hp: 6, r: 6, dmg: 12, speed: 98, xp: 0, mind: 'hunter', life: 7 },
    disk: { hp: 26, r: 11, dmg: 11, speed: 58, xp: 2, mind: 'brood' }, mechabug: { hp: 22, r: 10, dmg: 11, speed: 80, xp: 2, mind: 'brood' }, sentry: { hp: 80, r: 14, dmg: 12, speed: 44, xp: 6, mind: 'gunship', guard: true, gun: { n: 2, fan: .12, v: 112, wait: 2.3, gap: 130 } }, skimmer: { hp: 58, r: 13, dmg: 12, speed: 70, xp: 5, mind: 'gunship', gun: { n: 2, fan: .1, v: 132, wait: 2, gap: 180 } }, strike: { hp: 84, r: 14, dmg: 14, speed: 74, xp: 6, mind: 'gunship', gun: { n: 4, fan: .12, v: 130, wait: 2.2, gap: 190 } }, escort: { hp: 16, r: 7, dmg: 10, speed: 104, xp: 1, mind: 'hunter' },

    // Creatures: inside the Star-Eater and in the Veil.
    swarmer: { hp: 8, r: 9, dmg: 8, speed: 48, xp: 1, mind: 'brood', veil: true }, finned: { hp: 17, r: 9, dmg: 10, speed: 76, xp: 2, mind: 'brood', veil: true }, beetle: { hp: 30, r: 11, dmg: 11, speed: 66, xp: 3, mind: 'gunship', veil: true, gun: { n: 1, fan: 0, v: 118, wait: 2.6, gap: 130 } }, parasite: { hp: 10, r: 8, dmg: 9, speed: 108, xp: 1, mind: 'dart', group: 4, veil: true },
    mosquito: { hp: 24, r: 10, dmg: 11, speed: 78, xp: 3, mind: 'gunship', veil: true, gun: { n: 1, fan: 0, v: 135, wait: 2, gap: 140, look: 'veil' } }, carapace: { hp: 86, r: 14, dmg: 14, speed: 40, xp: 6, mind: 'layer', veil: true, drops: 2, lays: 'spore' }, spore: { hp: 8, r: 7, dmg: 13, speed: 92, xp: 0, mind: 'hunter', veil: true, life: 7 },
    spinner2: { hp: 32, r: 12, dmg: 12, speed: 84, xp: 3, mind: 'hunter', veil: true }, reaper: { hp: 62, r: 14, dmg: 15, speed: 54, xp: 5, mind: 'xiphos', veil: true, parts: [-16, 6] }, weaver: { hp: 74, r: 13, dmg: 13, speed: 42, xp: 6, mind: 'gunship', veil: true, gun: { n: 5, fan: .24, v: 84, wait: 3, gap: 160, look: 'veil' } }, carrier: { hp: 92, r: 15, dmg: 14, speed: 40, xp: 5, mind: 'brood', veil: true, splits: 'parasite' }, plasma: { hp: 88, r: 14, dmg: 14, speed: 64, xp: 6, mind: 'gunship', veil: true, gun: { n: 3, fan: .1, v: 138, wait: 2.2, gap: 180, look: 'veil' } },
    brood: { hp: 7, r: 8, dmg: 7, speed: 44, xp: 1, veil: true }, dart: { hp: 9, r: 9, dmg: 9, speed: 92, xp: 1, group: 4 }, fang: { hp: 58, r: 13, dmg: 12, speed: 48, xp: 4, mind: 'gunship', veil: true, gun: { n: 2, fan: .1, v: 122, wait: 2.3, gap: 170, look: 'veil' } }, hunter: { hp: 30, r: 11, dmg: 12, speed: 78, xp: 3, veil: true }, xiphos: { hp: 50, r: 11, dmg: 14, speed: 48, xp: 4, veil: true }, krill: { hp: 95, r: 15, dmg: 13, speed: 30, xp: 7, veil: true },
    // Things that drift.
    rock: { hp: 14, r: 8, dmg: 8, speed: 30, xp: 1 }, boulder: { hp: 100, r: 20, dmg: 15, speed: 20, xp: 6, mind: 'rock' }, virus: { hp: 20, r: 11, dmg: 9, speed: 34, xp: 1, mind: 'rock', veil: true }, spikeball: { hp: 105, r: 15, dmg: 18, speed: 24, xp: 6, mind: 'rock', veil: true }, crate: { hp: 14, r: 10, dmg: 0, speed: 10, xp: 0, mind: 'rock' },
    // Fixed. `seat`: half their height, to stand on a floor or hang from a ceiling.
    turret: { hp: 40, r: 9, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 8, gun: { n: 1, fan: .22, v: 92, wait: 2.1 } }, flak: { hp: 46, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 13, mind: 'turret', gun: { n: 3, fan: .2, v: 96, wait: 2.6 } }, rail: { hp: 90, r: 13, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 13, mind: 'turret', gun: { n: 1, fan: 0, v: 215, wait: 2.6, r: 5 } }, laserturret: { hp: 38, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', gun: { n: 2, fan: .08, v: 118, wait: 2.1 } },
    artillery: { hp: 84, r: 12, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 16, mind: 'turret', gun: { n: 4, fan: .14, v: 118, wait: 2.7, r: 4 } }, pillarlaser: { hp: 80, r: 12, dmg: 12, speed: 0, xp: 7, fixed: true, seat: 23, mind: 'turret', veil: true, gun: { n: 1, fan: 0, v: 230, wait: 1.9, r: 5, look: 'veil' } },
    cannon: { hp: 50, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', veil: true, gun: { n: 3, fan: .16, v: 104, wait: 2.4, look: 'veil' } }, bioturret: { hp: 44, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 9, mind: 'turret', veil: true, gun: { n: 5, fan: .3, v: 84, wait: 2.8, look: 'veil' } }, spores: { hp: 80, r: 14, dmg: 8, speed: 0, xp: 8, fixed: true, seat: 14, mind: 'nest', veil: true },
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
    devourer: { name: 'The Devourer', lone: true, hp: 6e5, r: 34, dmg: 26, speed: 74, xp: 400, mind: 'devourer', veil: true, parts: [-110, -66, -22, 22, 66, 112] },
    // What the bosses call to protect themselves (rules/weakness.js). Their life is a share of that of the boss.
    pylon: { hp: 1, r: 17, dmg: 10, speed: 0, xp: 0, fixed: true, part: true, veil: true }, plate: { hp: 1, r: 17, dmg: 12, speed: 0, xp: 0, fixed: true, part: true }, scrap: { hp: 1, r: 13, dmg: 10, speed: 54, xp: 0, fixed: true, part: true }, tentacle: { hp: 1, r: 16, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true },
    mirror: { hp: 1, r: 22, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true }, hourglass: { hp: 1, r: 20, dmg: 0, speed: 0, xp: 0, fixed: true, part: true, veil: true }, sphere: { hp: 1, r: 17, dmg: 14, speed: 0, xp: 0, fixed: true, part: true }, artery: { hp: 1, r: 19, dmg: 12, speed: 0, xp: 0, fixed: true, part: true, veil: true },
    // The boss of the Slipstream (data/lane.js): there its life is another.
    harvester: { hp: 9000, at: 0, r: 40, dmg: 20, speed: 0, xp: 0, boss: 'The Harvester', parts: [-104, -52, 0, 52, 104], veil: true },
    // Bosses. `at`: the step of the run their life is meant for; found at another, it changes (routes.js).
    kryx: { hp: 1700, at: 0, r: 20, dmg: 13, speed: 40, xp: 80, boss: 'Precursor Rift Titan', parts: [-50, -26, 0, 24, 48] },
    goliath: { hp: 17000, at: 1, r: 26, dmg: 22, speed: 36, xp: 120, boss: 'Iron Goliath', parts: [-84, -50, -14, 22, 58, 88] },
    colossus: { hp: 16500, at: 1, r: 34, dmg: 22, speed: 36, xp: 120, boss: 'Scrap Colossus', parts: [-78, -40, 0, 40, 78] },
    kraken: { hp: 46000, at: 2, r: 30, dmg: 23, speed: 36, xp: 120, boss: 'Void Kraken', parts: [-46, -12, 20], veil: true },
    titan: { hp: 48000, at: 2, r: 34, dmg: 24, speed: 34, xp: 150, boss: 'Abyssal Rift Titan', parts: [-70, -30, 12, 54, 94], veil: true },
    quartz: { hp: 46000, at: 2, r: 28, dmg: 23, speed: 40, xp: 150, boss: 'Quartz Sovereign', parts: [-74, -36, 0, 36, 74], veil: true },
    sentinel: { hp: 165000, at: 3, r: 32, dmg: 26, speed: 34, xp: 150, boss: 'Temporal Sentinel', parts: [-88, -40, 0, 40, 84], veil: true },
    engine: { hp: 160000, at: 3, r: 36, dmg: 26, speed: 34, xp: 150, boss: 'Celestial Engine', parts: [-80, -40, 0, 40, 80] },
    heart: { hp: 195000, at: 3, r: 46, dmg: 26, speed: 0, xp: 220, boss: 'Heart of the Devourer', parts: [-36, 0, 36], veil: true },
  };

  // The way of a run. After each boss two portals open and the player takes one of them.
  const OPTIONS = 2;
  // The first regions of a run: whoever crosses this many may leave for the Prosperity, or go deeper for as long as they last.
  const WAY = 4;
  // What a step asks for: enemies alive around the ship on arrival and after LENGTH seconds, and the life of its boss.
  const CROWDS = [[5, 40], [16, 90], [34, 145], [54, 230]], LENGTH = 160, BOSS_HP = [1700, 17000, 48000, 165000];
  const crowdAt = d => d < WAY ? CROWDS[d] : [54 + (d - 3) * 6, Math.min(290, 230 + (d - 3) * 6)];
  const bossAt = d => d < WAY ? BOSS_HP[d] : BOSS_HP[3] * (1 + (d - 3) * .4);
  // How hard shots, lasers and the like hit: one more for each step at first, a third of that afterwards.
  const gradeAt = d => d < WAY ? d : 3 + (d - 3) * .3;
  // The Slipstream (lane.js) opens as a third portal after the first region, and again every so many. It is an extra: it takes no step of the run.
  const DRIFT = { first: 1, every: 3 };
  // Secret ways: whoever takes these regions one after another finds that one of the two portals leads somewhere else.
  // `path`: the last regions of the run. `to`: the secret room. After it, the two portals that were due open again.
  const SECRETS = [
    { path: ['graveyard', 'hollow'], to: 'vault' },
    { path: ['belt', 'hollow', 'forge'], to: 'hour' },
    { path: ['graveyard', 'eater', 'storm'], to: 'cradle' },
    { path: ['storm', 'graveyard'], to: 'hour' },
    { path: ['forge', 'eater'], to: 'cradle' },
    { path: ['garden', 'hive'], to: 'cradle' },
    { path: ['hollow', 'reef'], to: 'vault' },
    { path: ['hive', 'reef'], to: 'hour' },
    { path: ['temple', 'datavault'], to: 'vault' },
    { path: ['garden', 'temple'], to: 'hour' },
  ];
  // The Devourer: seconds of the run when it arrives (`at`), what each region left behind adds to them (`extra`, and `perk` more for
  // each level of Cold Trail in the workshop), and how its hide works. Closed, it takes `closed` of the damage and heals.
  // Critical hits (`crit`), Black Matter (`dark`) and the Energy Reflector (`bite`) crack it; left alone, it mends by `mend` a second.
  // Full of cracks, it stays open for `open` seconds. The others keep away from it: only `crowd` of them come.
  const DEVOURER = { at: 1800, extra: 600, perk: 60, warn: 60, closed: .06, heal: .0022, crit: .011, dark: .035, bite: .05, mend: .055, open: 7, scale: 1.6, crowd: .4 };

  // What opens the way to the boss. Each run draws eight different ones; `first`: it can be the first of all.
  const MISSIONS = {
    beacons: { name: 'Beacons', first: true, text: 'Activate 3 beacons.', goal: 'Beacons', done: 'Beacon' },
    sabotage: { name: 'Sabotage', first: true, text: 'Destroy 3 generators.', goal: 'Generators', done: 'Generator' },
    rescue: { name: 'Rescue', first: true, text: 'Pick up 3 pods and take them to the shuttle. If you are hit, you drop one.', goal: 'Rescued', done: 'Rescue' },
    relay: { name: 'Transmission', text: 'Stay inside the circle of 3 antennas until they finish.', goal: 'Antennas', done: 'Antenna' },
    hunt: { name: 'Hunt', text: 'Take down 3 enemy aces. Each one carries a chest.', goal: 'Aces', done: 'Ace' },
    escort: { name: 'Escort', text: 'Stay with the freighter until the gate. It will not move without you.', goal: 'Legs', done: 'Leg' },
    defend: { name: 'Defense', text: 'Defend 3 repeaters. Hold next to each one until it charges.', goal: 'Repeaters', done: 'Repeater' },
    harvest: { name: 'Harvest', first: true, text: 'Destroy enemies inside the circle of 3 probes.', goal: 'Probes', done: 'Probe' },
    courier: { name: 'Interception', text: 'Take down 3 couriers. They run as soon as they see you.', goal: 'Couriers', done: 'Courier' },
    charge: { name: 'Unstable Cargo', text: 'Take 3 charges to the shuttle, one at a time, before they blow.', goal: 'Charges', done: 'Charge' },
    rifts: { name: 'Rifts', text: 'Close 3 Veil rifts. They only take damage while open.', goal: 'Rifts', done: 'Rift' },
  };
  const ACES = ['Red Fang', 'The Widow', 'Nameless', 'Old Iron', 'Three Moons', 'Southpaw'];

  // Things that happen on the way, one at a time. `life`: seconds. `odds`: weight by region. `good`: it helps the ship.
  const EVENTS = {
    swarm: { name: 'Swarm', text: 'They cross the screen. Find the gap.', life: 9, odds: [3, 3, 3, 3] },
    ring: { name: 'Encircled', text: 'They surround you. Break out.', life: 9, odds: [2, 3, 3, 3] },
    meteors: { name: 'Meteor Shower', text: 'Get out of the circles. They hit enemies too.', life: 13, odds: [1, 4, 0, 1] },
    barrage: { name: 'Orbital Fire', text: 'Get off the marked lines.', life: 11, odds: [2, 2, 0, 2] },
    acid: { name: 'Gastric Juices', text: 'The Star-Eater tries to digest you.', life: 13, odds: [0, 0, 5, 0] },
    storm: { name: 'Ion Storm', text: 'Shields do not recharge. Keep moving.', life: 15, odds: [0, 1, 1, 4] },
    blackout: { name: 'Blackout', text: 'You only see what glows.', life: 16, odds: [3, 1, 1, 1] },
    convoy: { name: 'Convoy', text: 'Three freighters full of credits. All three give a chest.', life: 22, odds: [2, 2, 1, 1], good: true },
    allies: { name: 'Reinforcements', text: 'Two allied fighters cover you.', life: 24, odds: [1, 1.5, 1.5, 1.5], good: true },
    well: { name: 'Gravity Well', text: 'It swallows everything near it. Drag them in, and get away before it bursts.', life: 14, odds: [1.5, 2, 1, 2] },
    ace: { name: 'Rival Ace', text: 'Another Veilfarer wants your cargo. Bring it down for a chest.', life: 32, odds: [1.6, 1.6, 1, 1.6] },
    drop: { name: 'Supply Drop', text: 'Three pods. Reach them before they burn up.', life: 20, odds: [1.5, 1.5, 1.5, 1.5], good: true },
    fever: { name: 'Crystal Tide', text: 'Double experience, and more of them coming.', life: 16, odds: [2, 2, 2, 2], good: true },
  };

  // Twenty more ships, with the same fields as those in ships.js. What they do is in rules/fleet.js and what their power looks like in draw/fleet-show.js.
  // How each one opens is a first idea, except Bubblefin's: the author will say what some of them ask for.
  const lost = (id, found, where) => ({ found, unlock: { stat: 'ship_' + id, need: 1, text: `${where}. Follow its signal and break the wall` } }), total = (stat, need, text) => ({ unlock: { stat, need, text } });
  const FLEET2 = {
    bathy: { name: 'Bathysphere', role: 'Deep explorer', tone: 'cyan', hull: 138, speed: .84, damage: 1, start: { mines: 1, cannon: 1 }, bars: [2, 6, 4], passive: 'Thick plates: every hit takes 3 less hull', power: { name: 'Depth Charges', text: 'Five seconds dropping charges above and below.', life: 5 }, ...lost('bathy', 13, 'Resting on the Abyssal Reef') },
    nacre: { name: 'Nacre', role: 'Living pearl', tone: 'violet', hull: 90, speed: 1.1, damage: 1.02, start: { pearl: 2 }, bars: [5, 3, 4], passive: 'Comes with one shield charge. Repairs 10 hull when a charge breaks', power: { name: 'String of Pearls', text: 'Five seconds of pearls that open in a ring and seek enemies.', life: 5 }, ...lost('nacre', 3, 'Drifting in the Veil Storm') },
    arsenal: { name: 'VF-16 Arsenal', role: 'Missile boat', tone: 'orange', hull: 112, speed: .94, damage: 1, start: { missile: 2, cannon: 1 }, bars: [3, 4, 6], passive: 'Explosions deal 15% more damage', power: { name: 'Empty the Racks', text: 'Three seconds of torpedoes, one after another.', life: 3 }, ...total('kills', 10000, 'Destroy 10000 enemies') },
    icebreaker: { name: 'Icebreaker', role: 'Glacier cutter', tone: 'cyan', hull: 106, speed: 1, damage: 1.02, start: { pearl: 1, laser: 1 }, bars: [4, 4, 5], passive: '+35% damage to slowed or frozen enemies', power: { name: 'Shatter', text: 'Four waves of ice that freeze, and a hail of splinters.', life: 4 }, ...lost('icebreaker', 5, 'Frozen in the Crystal Hollow') },
    corsair: { name: 'Corsair', role: 'Privateer', tone: 'orange', hull: 110, speed: 1.02, damage: 1.04, start: { cannon: 2, missile: 1 }, bars: [4, 4, 5], passive: 'Elites and bosses drop twice the cores', power: { name: 'Fire at Will', text: 'Four seconds of cannon volleys from both sides.', life: 4 }, ...lost('corsair', 4, 'Boarded in the Ship Graveyard') },
    biodome: { name: 'Biodome', role: 'Garden ship', tone: 'green', hull: 122, speed: .92, damage: 1, start: { field: 2 }, bars: [3, 5, 3], passive: 'Each repair also charges a quarter of its power', power: { name: 'Pollen Season', text: 'Six seconds: clouds of pollen poison the crowds, and the ship heals.', life: 6 }, ...lost('biodome', 11, 'Rooted in the Orbital Garden') },
    dynamo: { name: 'VF-17 Dynamo', role: 'Coil ship', tone: 'cyan', hull: 98, speed: 1, damage: 1.02, start: { arc: 2 }, bars: [4, 3, 5], passive: 'Every 3 seconds its coil strikes the three nearest enemies', power: { name: 'Thunderhead', text: 'Four seconds of lightning on everyone in sight.', life: 4 }, ...total('secrets', 40, 'Find 40 secrets') },
    obsidian: { name: 'Obsidian', role: 'Volcanic fighter', tone: 'orange', hull: 116, speed: .96, damage: 1.06, start: { missile: 1, laser: 1 }, bars: [4, 5, 5], passive: 'Erupts when it is hit and burns everyone nearby', power: { name: 'Eruption', text: 'Five seconds: craters open under the crowds and hot stone rains.', life: 5 }, ...lost('obsidian', 6, 'Cooling in the Precursor Forge') },
    ribbon: { name: 'Mobius', role: 'Endless loop', tone: 'violet', hull: 86, speed: 1.14, damage: 1.04, start: { arc: 1, pearl: 1 }, bars: [6, 2, 5], passive: 'One hit in eight passes through it', power: { name: 'Infinity', text: 'Five seconds: two suns trace an endless loop around the ship.', life: 5 }, ...total('rooms', 3, 'Enter 3 secret rooms') },
    comet: { name: 'VF-18 Comet', role: 'Interceptor', tone: 'cyan', hull: 92, speed: 1.16, damage: 1, start: { cannon: 1, laser: 1 }, bars: [6, 3, 4], passive: '+4% damage for each region left behind', power: { name: 'Meteor Shower', text: 'Four seconds of falling stars.', life: 4 }, ...total('reach', 7, 'Reach region 7 without dying') },
    triplane: { name: 'Red Triplane', role: 'Flying ace', tone: 'cyan', hull: 88, speed: 1.12, damage: 1, start: { cannon: 2 }, bars: [5, 2, 5], passive: '+5% damage every 25 kills without being hit, up to +25%', power: { name: 'Barrel Roll', text: 'Three seconds spinning untouched with every gun open.', life: 3 }, ...total('bosses', 20, 'Defeat 20 bosses') },
    raven: { name: 'Raven', role: 'Silent hunter', tone: 'cyan', hull: 82, speed: 1.18, damage: 1.04, start: { laser: 1, option: 1 }, bars: [6, 1, 5], passive: '+40% damage to enemies with full health', power: { name: 'Storm of Feathers', text: 'Four seconds of black feathers that hunt through walls.', life: 4 }, ...lost('raven', 14, 'Perched in the Eclipse Temple') },
    grappler: { name: 'Grappler', role: 'Demolition tug', tone: 'cyan', hull: 142, speed: .84, damage: 1.02, start: { cannon: 1, field: 1 }, bars: [2, 6, 4], passive: 'Collisions hurt it 40% less and wreck small enemies', power: { name: 'Wrecking Ball', text: 'Five seconds swinging a huge iron ball. It breaks weak walls.', life: 5 }, ...lost('grappler', 1, 'Working alone in the Asteroid Belt') },
    dragonfly: { name: 'Dragonfly', role: 'Light skimmer', tone: 'cyan', hull: 80, speed: 1.2, damage: 1.02, start: { pearl: 1, option: 1 }, bars: [6, 1, 4], passive: 'Bullets that only graze it charge its power', power: { name: 'Gale', text: 'Four seconds of wing beats that throw back enemies and erase bullets.', life: 4 }, ...lost('dragonfly', 12, 'Caught in the Amber Hive') },
    lancer: { name: 'VF-19 Lancer', role: 'Siege lance', tone: 'cyan', hull: 90, speed: .96, damage: 1.06, start: { laser: 2 }, bars: [3, 3, 6], passive: '+25% damage to distant enemies', power: { name: 'Long Lance', text: 'Three seconds of a beam that sweeps up and down through everything.', life: 3.4 }, ...total('wins', 3, 'Reach the Prosperity 3 times') },
    rocket: { name: 'Rocket 57', role: 'Retro pioneer', tone: 'cyan', hull: 104, speed: 1.06, damage: 1, start: { missile: 1, cannon: 1 }, bars: [5, 4, 4], passive: 'Enters each new region with its power charged', power: { name: 'Liftoff', text: 'Three seconds at full thrust, untouchable, over a trail of fire. Lands with a bang.', life: 3 }, ...total('runs', 15, 'Launch 15 runs') },
    mercy: { name: 'Mercy', role: 'Hospital ship', tone: 'cyan', hull: 128, speed: .94, damage: .96, start: { field: 1, option: 1 }, bars: [3, 6, 3], passive: 'Repairs restore 50 hull instead of 30', power: { name: 'Triage', text: 'Repairs 25 hull, and 5 more each second for five seconds. Stuns whoever comes close.', life: 5 }, ...lost('mercy', 0, 'Waiting in Threshold Station') },
    eagle: { name: 'Sun Eagle', role: 'Golden raptor', tone: 'cyan', hull: 96, speed: 1.1, damage: 1.04, start: { cannon: 1, pearl: 1 }, bars: [5, 3, 5], passive: '+1% critical chance per level, up to +20%', power: { name: 'Golden Flock', text: 'Five seconds: eagles of light cross the whole screen.', life: 5 }, ...total('diamonds', 12, 'Install 12 diamond upgrades') },
    racer: { name: 'Pink Bolt', role: 'Racer', tone: 'cyan', hull: 78, speed: 1.28, damage: 1, start: { cannon: 1, arc: 1 }, bars: [6, 1, 4], passive: 'Each level of Engines also makes it fire 5% faster', power: { name: 'Nitro', text: 'Four seconds at double speed, untouchable. The images it leaves behind explode.', life: 4 }, ...total('missions', 30, 'Complete 30 missions') },
    bubble: { name: 'Bubblefin', role: 'Bubble machine', tone: 'cyan', hull: 100, speed: 1, damage: 1.02, start: { pearl: 1, field: 1 }, bars: [4, 4, 4], passive: 'One enemy in twelve pops into extra experience', power: { name: 'Bubble Trap', text: 'Six seconds: enemies float away in bubbles that burst. Touch one to pop it.', life: 6 }, secret: 'Some very old codes still open doors in this hangar.', ...total('code', 1, 'Enter the old code in the hangar') },
  };

  // The ships. `start`: weapons it brings. `bars`: speed, armour and fire on the title screen, from 1 to 6.
  // `power` takes the place of the Nova: it is charged with Hope. `unlock`: what has to be reached, over all the games.
  // A ship with `secret` shows only that hint until it opens. A ship with `found` waits adrift in that region, behind a wall that breaks, one in each game. The others open with bosses, totals or missions (`done_` and the mission).
  const SHIPS = {
    vanguard: { name: 'VF-01 Vanguard', role: 'Balanced', tone: 'cyan', hull: 100, speed: 1, damage: 1, start: { cannon: 1 }, bars: [4, 3, 3], passive: '+10% experience', power: { name: 'Nova', text: 'Clears the screen of bullets and damages everyone.', life: 0 } },
    skarrh: { name: 'Crimson Skarrh', role: 'Assault', tone: 'gold', hull: 92, speed: 1.08, damage: 1.08, start: { cannon: 1, option: 2 }, bars: [4, 2, 4], passive: '+8% critical chance', power: { name: 'Broadside', text: 'Three seconds of fire in every direction.', life: 3.2 } },
    bastion: { name: 'VF-02 Bastion', role: 'Heavy armor', tone: 'gold', hull: 120, speed: .84, damage: .94, start: { cannon: 2 }, bars: [2, 6, 3], passive: 'Comes with one shield charge', power: { name: 'Aegis', text: 'Invulnerable for four seconds. Reflects bullets and rams.', life: 4 }, unlock: { stat: 'boss0', need: 1, text: 'Defeat the Precursor Rift Titan' } },
    phantom: { name: 'VF-03 Phantom', role: 'Speed and stealth', tone: 'green', hull: 80, speed: 1.22, damage: 1.12, start: { laser: 3 }, bars: [6, 1, 4], passive: 'Twice as long safe after a hit', power: { name: 'Phantom Jump', text: 'Vanishes for five seconds and deals double damage.', life: 5 }, unlock: { stat: 'secrets', need: 8, text: 'Find 8 secrets' } },
    solaris: { name: 'VF-04 Solaris', role: 'Thermal attack', tone: 'gold', hull: 84, speed: 1, damage: 1.18, start: { missile: 3 }, bars: [4, 2, 6], passive: '+20% area', power: { name: 'Flare', text: 'A ring of fire burns everything and melts bullets.', life: 5 }, unlock: { stat: 'boss1', need: 1, text: 'Defeat the Iron Goliath' } },
    weaver: { name: 'VF-05 Void Weaver', role: 'Void biology', tone: 'violet', hull: 100, speed: 1, damage: 1.05, start: { field: 3, cannon: 1 }, bars: [4, 3, 4], passive: 'Repairs 1 hull every 12 kills', power: { name: 'Abyss', text: 'A black hole pulls everyone in and bursts.', life: 3.2 }, unlock: { stat: 'kills', need: 4000, text: 'Destroy 4000 enemies' } },
    prism: { name: 'VF-06 Star Prism', role: 'Crystal technology', tone: 'cyan', hull: 90, speed: 1.05, damage: 1, start: { arc: 3 }, bars: [5, 3, 4], passive: 'Rare upgrades twice as often', power: { name: 'Stasis', text: 'Stops time for four and a half seconds. You keep going.', life: 4.5 }, unlock: { stat: 'wins', need: 1, text: 'Reach the Prosperity' } },
    tempest: { name: 'VF-07 Tempest', role: 'Storm fighter', tone: 'cyan', hull: 90, speed: 1.1, damage: 1.02, start: { arc: 2, cannon: 1 }, bars: [5, 2, 4], passive: 'Its arcs jump to two more enemies', power: { name: 'Overload', text: 'Four seconds of lightning at anything that comes close.', life: 4 }, found: 0, unlock: { stat: 'ship_tempest', need: 1, text: 'Adrift in Threshold Station. Follow its signal and break the wall' } },
    ironbore: { name: 'VF-08 Ironbore', role: 'Heavy drill', tone: 'orange', hull: 125, speed: .86, damage: 1, start: { cannon: 1, missile: 1 }, bars: [2, 6, 4], passive: 'Breaks cracked walls on contact. +25% damage to elites and bosses', power: { name: 'Ram', text: 'A three-second charge through enemies and weak walls, taking no damage.', life: 3 }, found: 1, unlock: { stat: 'ship_ironbore', need: 1, text: 'Buried in the Asteroid Belt. Follow its signal and break the wall' } },
    bloom: { name: 'Wandering Bloom', role: 'Living ship', tone: 'gold', hull: 104, speed: .98, damage: 1, start: { missile: 2, field: 1 }, bars: [4, 4, 3], passive: 'Repairs 1 hull every 4 seconds', power: { name: 'Blossom', text: 'Repairs 35 hull and scatters seeds in every direction.', life: 1.2 }, found: 2, unlock: { stat: 'ship_bloom', need: 1, text: 'Trapped inside the Star-Eater. Follow its signal and break the wall' } },
    ouroboros: { name: 'Ouroboros', role: 'Precursor relic', tone: 'violet', hull: 100, speed: .94, damage: 1.04, start: { pearl: 2, field: 1 }, bars: [3, 4, 4], passive: '+60% reach for pulling in crystals', power: { name: 'Horizon', text: 'Six seconds inside a sphere that swallows bullets and pushes everyone away.', life: 6 }, found: 3, unlock: { stat: 'ship_ouroboros', need: 1, text: 'Lost in the Veil Storm. Follow its signal and break the wall' } },
    bulwark: { name: 'USC Bulwark', role: 'Carrier', tone: 'orange', hull: 150, speed: .76, damage: .94, start: { option: 3 }, bars: [1, 6, 4], passive: 'Fits seven modules instead of six', power: { name: 'Open Hangars', text: 'Launches four fighters that fight by your side for twelve seconds.', life: 12 }, unlock: { stat: 'done_escort', need: 2, text: 'Complete 2 Escort missions' } },
    eclipse: { name: 'VF-09 Eclipse', role: 'Electronic warfare', tone: 'violet', hull: 84, speed: 1.14, damage: 1.02, start: { option: 1, laser: 1 }, bars: [5, 2, 4], passive: 'Enemy bullets fly 15% slower', power: { name: 'Jamming', text: 'Enemy bullets become yours. Nobody fires for five seconds.', life: 5 }, unlock: { stat: 'done_relay', need: 2, text: 'Complete 2 Transmission missions' } },
    cryos: { name: 'VF-10 Cryos', role: 'Ice fighter', tone: 'cyan', hull: 92, speed: 1.04, damage: 1, start: { cannon: 2, pearl: 1 }, bars: [5, 3, 4], passive: 'One hit in five slows the enemy', power: { name: 'Blizzard', text: 'Five seconds of cold: everything is slow but you.', life: 5 }, unlock: { stat: 'done_harvest', need: 2, text: 'Complete 2 Harvest missions' } },
    seraph: { name: 'VF-11 Seraph', role: 'Light interceptor', tone: 'cyan', hull: 86, speed: 1.18, damage: 1, start: { cannon: 2, option: 1 }, bars: [6, 2, 4], passive: 'Repairs 20 hull on level up instead of 6', power: { name: 'Wings of Light', text: 'Five seconds of feathers of light that seek enemies.', life: 5 }, unlock: { stat: 'done_rescue', need: 2, text: 'Complete 2 Rescue missions' } },
    ronin: { name: 'VF-12 Ronin', role: 'Duelist', tone: 'cyan', hull: 80, speed: 1.16, damage: 1.06, start: { cannon: 1, arc: 1 }, bars: [6, 1, 5], passive: 'Critical hits deal triple damage', power: { name: 'Thousand Cuts', text: 'Jumps from prey to prey and cuts them down.', life: 1.9 }, unlock: { stat: 'done_hunt', need: 2, text: 'Complete 2 Hunt missions' } },
    devourer: { name: 'Kryx Devourer', role: 'Biomechanical beast', tone: 'green', hull: 108, speed: .96, damage: 1.04, start: { laser: 2, cannon: 1 }, bars: [4, 4, 5], passive: 'The less hull it has, the harder it hits: up to +50%', power: { name: 'Green Breath', text: 'Three seconds of a huge beam straight ahead.', life: 3 }, secret: 'Something hunts whoever stays too long in the Veil.', unlock: { stat: 'devourer', need: 1, text: 'Kill the Devourer' } },
    scrap: { name: 'Scrapper', role: 'Built from wrecks', tone: 'orange', hull: 112, speed: .92, damage: 1.02, start: { laser: 1, missile: 1 }, bars: [3, 5, 4], passive: '+40% cores', power: { name: 'Electromagnet', text: 'Four seconds: enemy bullets turn into experience and every pickup flies to you.', life: 4 }, found: 15, unlock: { stat: 'ship_scrap', need: 1, text: 'Seized in the Data Vault. Follow its signal and break the wall' } },
    magma: { name: 'USC Forge', role: 'Flying foundry', tone: 'orange', hull: 135, speed: .82, damage: 1.02, start: { missile: 1, field: 1 }, bars: [2, 6, 4], passive: 'Whoever sticks to it burns', power: { name: 'Lava Flow', text: 'Six seconds leaving a trail of lava that burns whoever touches it.', life: 6 }, found: 1, unlock: { stat: 'ship_magma', need: 1, text: 'Buried in the Asteroid Belt. Follow its signal and break the wall' } },
    hive: { name: 'Kryx Hive', role: 'Biomechanical nest', tone: 'gold', hull: 116, speed: .9, damage: 1, start: { option: 2, field: 1 }, bars: [3, 5, 4], passive: 'Wingmen fire 25% faster', power: { name: 'Swarm', text: 'Releases ten wasps that chase enemies for eight seconds.', life: 8 }, found: 12, unlock: { stat: 'ship_hive', need: 1, text: 'Sealed in the Amber Hive. Follow its signal and break the wall' } },
    leviatan: { name: 'Leviathan', role: 'Abyssal predator', tone: 'cyan', hull: 118, speed: .96, damage: 1.02, start: { arc: 1, pearl: 1 }, bars: [4, 5, 4], passive: 'Finishes off small enemies below 20% health', power: { name: 'Abyssal Song', text: 'Three seconds of waves that push and shatter what is ahead.', life: 3 }, found: 13, unlock: { stat: 'ship_leviatan', need: 1, text: 'Sunk in the Abyssal Reef. Follow its signal and break the wall' } },
    singularity: { name: 'Singularity', role: 'Gravity fighter', tone: 'rose', hull: 90, speed: 1.06, damage: 1.05, start: { field: 2, cannon: 1 }, bars: [5, 2, 5], passive: 'One enemy in ten implodes when it dies', power: { name: 'Three Black Suns', text: 'Three black holes circle you and swallow bullets and enemies.', life: 4.5 }, found: 5, unlock: { stat: 'ship_singularity', need: 1, text: 'Lost in the Crystal Hollow. Follow its signal and break the wall' } },
    railgun: { name: 'VF-13 Railgun', role: 'Rail cannon', tone: 'cyan', hull: 94, speed: 1, damage: 1.08, start: { laser: 2 }, bars: [4, 3, 6], passive: 'Shots pierce one more enemy', power: { name: 'Rail Shot', text: 'Three shots that pierce everything, walls included.', life: 1.6 }, unlock: { stat: 'done_defend', need: 2, text: 'Complete 2 Defense missions' } },
    mantis: { name: 'VF-14 Mantis', role: 'Close combat', tone: 'green', hull: 98, speed: 1.14, damage: 1.02, start: { cannon: 1, field: 1 }, bars: [6, 3, 5], passive: '+30% damage to nearby enemies', power: { name: 'Scythes', text: 'Three seconds of huge slashes on both sides.', life: 3 }, unlock: { stat: 'done_courier', need: 2, text: 'Complete 2 Interception missions' } },
    chronos: { name: 'Chronos', role: 'Clockwork engine', tone: 'cyan', hull: 96, speed: 1.02, damage: 1, start: { pearl: 1, cannon: 1 }, bars: [4, 3, 4], passive: 'Power charges 25% sooner', power: { name: 'Rewind', text: 'Returns to where you were five seconds ago, with the hull you had. Everyone else stands still.', life: 2.6 }, unlock: { stat: 'done_charge', need: 2, text: 'Complete 2 Unstable Cargo missions' } },
    helios: { name: 'VF-15 Helios', role: 'Solar sailer', tone: 'gold', hull: 88, speed: 1.12, damage: 1.02, start: { missile: 1, laser: 1 }, bars: [5, 2, 5], passive: 'Fires 15% faster with a full hull', power: { name: 'Solar Eruption', text: 'Five seconds of flares that sweep everything nearby.', life: 5 }, unlock: { stat: 'done_beacons', need: 3, text: 'Complete 3 Beacons missions' } },
    prismatic: { name: 'Quartz Wing', role: 'Crystal resonance', tone: 'rose', hull: 88, speed: 1.1, damage: 1.02, start: { arc: 1, laser: 1 }, bars: [5, 2, 5], passive: '+10% critical chance', power: { name: 'Refraction', text: 'Four seconds of six beams turning around you.', life: 4 }, unlock: { stat: 'done_sabotage', need: 3, text: 'Complete 3 Sabotage missions' } },
    ark: { name: 'Green Ark', role: 'Wandering greenhouse', tone: 'green', hull: 124, speed: .94, damage: 1, start: { field: 1, option: 1 }, bars: [3, 5, 3], passive: 'Some enemies drop repairs', power: { name: 'Roots', text: 'Five seconds: ties down the enemies around you and drains them.', life: 5 }, found: 11, unlock: { stat: 'ship_ark', need: 1, text: 'Overgrown in the Orbital Garden. Follow its signal and break the wall' } },
    claw: { name: 'Scrap Crab', role: 'Salvage tug', tone: 'orange', hull: 132, speed: .9, damage: 1.02, start: { missile: 1, cannon: 1 }, bars: [3, 6, 4], passive: 'Credits count double', power: { name: 'Pincers', text: 'Four seconds: grabs enemies one after another and smashes them in front of you.', life: 4.5 }, found: 4, unlock: { stat: 'ship_claw', need: 1, text: 'Adrift in the Ship Graveyard. Follow its signal and break the wall' } },
    angler: { name: 'Abyss', role: 'Deep-sea hunter', tone: 'cyan', hull: 110, speed: 1, damage: 1.04, start: { pearl: 2, arc: 1 }, bars: [4, 4, 5], passive: 'Its lure shows secrets on the map', power: { name: 'Jaws', text: 'Bites whatever is ahead. Each prey repairs its hull.', life: 4 }, found: 13, unlock: { stat: 'ship_angler', need: 1, text: 'Sunk in the Abyssal Reef. Follow its signal and break the wall' } },
    nautilus: { name: 'Nautilus', role: 'Biomechanical cephalopod', tone: 'violet', hull: 114, speed: .98, damage: 1.02, start: { arc: 1, field: 1 }, bars: [4, 4, 4], passive: 'When hit, its ink slows everyone and erases bullets', power: { name: 'Tentacles', text: 'Five seconds: six tentacles strike and drag the nearest enemies.', life: 5 }, found: 14, unlock: { stat: 'ship_nautilus', need: 1, text: 'Moored in the Eclipse Temple. Follow its signal and break the wall' } },
    obelisk: { name: 'Obelisk', role: 'Precursor relic', tone: 'cyan', hull: 104, speed: 1, damage: 1, start: { laser: 1, pearl: 1 }, bars: [4, 4, 4], passive: '+2.5% damage for each mission goal completed', power: { name: 'Judgment', text: 'Four seconds: columns of light fall on the strongest enemies.', life: 4 }, found: 6, unlock: { stat: 'ship_obelisk', need: 1, text: 'Asleep in the Precursor Forge. Follow its signal and break the wall' } },
    orrery: { name: 'Astrolabe', role: 'Celestial machine', tone: 'gold', hull: 96, speed: 1.02, damage: 1, start: { pearl: 2 }, bars: [4, 3, 4], passive: 'You choose from four upgrades instead of three', power: { name: 'Alignment', text: 'Six seconds with five planets in orbit that crush everything.', life: 6 }, unlock: { stat: 'secrets', need: 24, text: 'Find 24 secrets' } },
    loco: { name: 'Void Express', role: 'Star locomotive', tone: 'orange', hull: 128, speed: .9, damage: 1, start: { missile: 1, laser: 1 }, bars: [3, 5, 5], passive: 'Builds up steam: up to +30% speed and damage while it is not hit', power: { name: 'Full Steam', text: 'A five-second charge, taking no damage, with six cars behind that run enemies over.', life: 5 }, unlock: { stat: 'missions', need: 12, text: 'Complete 12 missions' } },
    crane: { name: 'White Crane', role: 'Folding fighter', tone: 'gold', hull: 84, speed: 1.16, damage: 1.04, start: { cannon: 2 }, bars: [6, 2, 5], passive: 'Critical hits charge its power', power: { name: 'Thousand Folds', text: 'Four seconds: eight blades spin out and back around you.', life: 4 }, unlock: { stat: 'bosses', need: 10, text: 'Defeat 10 bosses' } },
    legion: { name: 'Legion', role: 'Modular swarm', tone: 'violet', hull: 100, speed: 1.04, damage: 1.02, start: { option: 2, arc: 1 }, bars: [4, 4, 4], passive: 'Below half hull: +25% speed and fire rate', power: { name: 'Dispersion', text: 'Five seconds: splits into eight modules joined by cutting lightning.', life: 5 }, unlock: { stat: 'kinds', need: 11, text: 'Complete one mission of each kind' } },
    diamond: { name: 'Diamond', role: 'Mythic', tone: 'rose', hull: 92, speed: 1.08, damage: 1.06, start: { laser: 1, arc: 1 }, bars: [5, 3, 6], passive: 'The diamond chest shows up ten times as often', power: { name: 'Spectrum', text: 'Four seconds: seven beams of color that pierce everything.', life: 4 }, unlock: { stat: 'diamonds', need: 5, text: 'Install 5 diamond upgrades' } },
    ...FLEET2,
  };

  // A ship adrift is only a silhouette until it is touched. Then a light crosses it: seconds it takes (`at`, with time almost stopped)
  // and when it leaves for the hangar (`leave`). A ship already found is not on the map any more: its place holds the cores.
  const UNVEIL = { at: .55, leave: 2.6, slow: .35 };
  // What is said when it is seen at last. One of each list, never the same twice in a row.
  const FOUND_WORDS = [
    'This is not the ship you were looking for. It will do.', 'The ship you seek is not in this galaxy. This one is.', 'Engine still warm. Nobody aboard.', 'It has been waiting longer than you have been alive.', 'Somebody left the keys in. Nobody left the crew.',
    'Wrong ship. Right time.', 'Its log ends with your name.', 'Law of the Veil: whoever finds it, flies it.', 'You came for the Prosperity. This came for you.',
  ];
  const WRECK_WORDS = ['The ship you seek is not in this galaxy.', 'Sorry, pilot. Your ship is in another galaxy.', 'You already took the good one.', 'This one will never fly again. Its cores will.', 'Not this one. Not here. Keep looking.'];

  // The workshop: what is bought between games with cores, and stays. `each`: what one level gives; `cost`: of the first level, and each one costs more.
  const PERKS = {
    hull: { name: 'Hull', say: '+10 hull', max: 5, cost: 8 }, armour: { name: 'Armor', say: '−1 damage taken per hit', max: 4, cost: 14 }, shield: { name: 'Shields', say: '+1 shield charge', max: 2, cost: 45 }, regen: { name: 'Repair', say: '+1 hull every 10 seconds', max: 3, cost: 18 },
    damage: { name: 'Base Damage', say: '+6% damage', max: 5, cost: 12 }, haste: { name: 'Fire Rate', say: '−4% reload time', max: 5, cost: 12 }, crit: { name: 'Critical', say: '+3% critical chance', max: 5, cost: 10 }, critical: { name: 'Critical Damage', say: '+20% critical damage', max: 3, cost: 16 },
    area: { name: 'Area', say: '+5% area', max: 4, cost: 10 }, speed: { name: 'Engines', say: '+4% speed', max: 3, cost: 10 }, magnet: { name: 'Magnet', say: '+25% reach', max: 4, cost: 6 }, learn: { name: 'Learning', say: '+5% experience', max: 4, cost: 12 },
    luck: { name: 'Luck', say: '+20% rare upgrades', max: 3, cost: 18 }, hope: { name: 'Hope', say: 'Power charges 10% sooner', max: 3, cost: 14 }, reroll: { name: 'Reroll', say: 'One free reroll per run', max: 3, cost: 9 }, greed: { name: 'Prospecting', say: '+15% cores', max: 3, cost: 15 }, trail: { name: 'Cold Trail', say: '+1 minute per region until the Devourer', max: 5, cost: 10 }, revive: { name: 'Second Life', say: 'Once per run, return with half hull', max: 1, cost: 90 },
    // Room for one more thing, weapon or module, on top of what the ship can carry.
    slots: { name: 'Hardpoints', say: '+1 weapon or module on board', max: 5, costs: [50, 100, 200, 400, 800] },
  };
  const perkCost = (id, level) => PERKS[id].costs?.[level] ?? Math.round(PERKS[id].cost * (1 + level * .8));
  // Cores that each thing leaves. They are kept even when the ship is lost.
  const CORES = { elite: 3, boss: 12, step: 1, mission: 4, wreck: 10, champ: .3, devourer: 60 };

  const ITEMS = {
    module: { name: 'Module', weight: 4 }, repair: { name: 'Repair', weight: 3 }, pulse: { name: 'Magnetic Pulse', weight: 2 }, overdrive: { name: 'Overdrive', weight: 2.5 },
  };
  // One for each region, in the order of regions.js.
  const LOGS = [
    'Log of the Prosperity, day 1. We brought an artifact aboard. It is not in any catalog.',
    'Log of the Prosperity, day 1. Lisa Park says she already fixed this same engine today.',
    'Log of the Prosperity, day 1. The clocks read the same time as yesterday. As always.',
    'Log of the Prosperity, day 1. If anyone reads this: do not rescue us twice.',
    'Log of the Prosperity, day 1. We passed a graveyard of ships. One of them has our name.',
    'Log of the Prosperity, day 1. The crystal hums at night. The cook hums along and does not notice.',
    'Log of the Prosperity, day 1. A machine asked for our orders. We gave it the ones it gave us yesterday.',
    'Log of the Prosperity, day 1. Something follows us. It is always thirty minutes behind.',
  ];

  // The amplifiers: they take no place on board, and each level doubles the one before: 1 %, 2 %, 4 %... up to 512 %.
  const AMP_TOP = 10, ampGain = n => n > 0 ? 2 ** (n - 1) / 100 : 0;
  // What a repair amplifier gives by itself, in hull per second: with nothing to multiply it would do nothing.
  const AMP_REPAIR = .2;
  const AMPS = {
    amp_damage: { name: 'Damage Amplifier', what: 'damage', text: 'Multiplies all your damage.' },
    amp_regen: { name: 'Repair Amplifier', what: 'hull regeneration', text: `Repairs ${AMP_REPAIR} hull per second and multiplies all your regeneration.` },
    amp_luck: { name: 'Luck Amplifier', what: 'rare upgrades', text: 'Multiplies the chance of rare, epic and diamond upgrades.' },
    amp_area: { name: 'Area Amplifier', what: 'area', text: 'Multiplies the surface that your attacks cover.' },
    amp_duration: { name: 'Duration Amplifier', what: 'duration', text: 'Multiplies how long your fires, fields, traps and states last.' },
    amp_haste: { name: 'Frequency Amplifier', what: 'fire frequency', text: 'Multiplies how often your weapons fire.' },
  };

  exports.ACES = ACES;
  exports.AMPS = AMPS;
  exports.AMP_REPAIR = AMP_REPAIR;
  exports.AMP_TOP = AMP_TOP;
  exports.ARSENAL = ARSENAL;
  exports.BESTIARY = BESTIARY;
  exports.BOSS_HP = BOSS_HP;
  exports.CORES = CORES;
  exports.DEVOURER = DEVOURER;
  exports.DRIFT = DRIFT;
  exports.EVENTS = EVENTS;
  exports.FAR = FAR;
  exports.FLIERS = FLIERS;
  exports.FOES = FOES;
  exports.FOUND_WORDS = FOUND_WORDS;
  exports.FUSIONS = FUSIONS;
  exports.GEAR = GEAR;
  exports.HARVESTER = HARVESTER;
  exports.ITEMS = ITEMS;
  exports.LADDER = LADDER;
  exports.LANE = LANE;
  exports.LATE = LATE;
  exports.LENGTH = LENGTH;
  exports.LOGS = LOGS;
  exports.MAX_LEVEL = MAX_LEVEL;
  exports.MISSIONS = MISSIONS;
  exports.MODULES = MODULES;
  exports.MODULE_SLOTS = MODULE_SLOTS;
  exports.OPENS = OPENS;
  exports.OPTIONS = OPTIONS;
  exports.PASSAGES = PASSAGES;
  exports.PERKS = PERKS;
  exports.PIECES = PIECES;
  exports.POWER = POWER;
  exports.REGION_TIME = REGION_TIME;
  exports.RICH = RICH;
  exports.RISE = RISE;
  exports.SCRIPT = SCRIPT;
  exports.SECRETS = SECRETS;
  exports.SHIPS = SHIPS;
  exports.STAGE = STAGE;
  exports.STAGES = STAGES;
  exports.THREAT = THREAT;
  exports.TIERS = TIERS;
  exports.TOP_RANK = TOP_RANK;
  exports.UNVEIL = UNVEIL;
  exports.WAY = WAY;
  exports.WEAK = WEAK;
  exports.WEAPONS = WEAPONS;
  exports.WEAPON_SLOTS = WEAPON_SLOTS;
  exports.WRECK_WORDS = WRECK_WORDS;
  exports.ampGain = ampGain;
  exports.bossAt = bossAt;
  exports.crowdAt = crowdAt;
  exports.gradeAt = gradeAt;
  exports.perkCost = perkCost;
  exports.tierOf = tierOf;

}));
