define(['exports'], (function (exports) { 'use strict';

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
  // A weapon at level 5 becomes its `evolution` if the ship carries the module `needs`. Turret Fire has none yet.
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
    turret: { name: 'Turret Fire', text: 'A turret runs round the hull and fires very fast where you are heading.',
      levels: [{ barrels: 1, dmg: 5, cd: .1 }, { barrels: 1, dmg: 7, cd: .1 }, { barrels: 1, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 10, cd: .072 }],
      say: ['', '+2 damage', 'Faster fire', 'Second barrel', '+2.5 damage, faster fire'] },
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
  };
  // Evolutions of two upgrades: modules, weapons or one of each. When both reach the top level this one is offered. They stay as they are and the
  // evolution adds a new rank of its own, from 1 to 5: `ranks[i]` holds its values at rank i+1 and `say[i]` what is shown.
  // To add one: a line here, what it does in rules/fusions.js, an icon in draw/art.js and how it looks in draw/fusion-show.js.
  const FUSIONS = {
    megamagnet: { name: 'Mega Magnet', of: ['luck', 'magnet'], text: 'Every experience crystal you pick up sends out a pulse that damages enemies.', ranks: [{ dmg: 9, reach: 72 }, { dmg: 14, reach: 88 }, { dmg: 20, reach: 104 }, { dmg: 28, reach: 122 }, { dmg: 38, reach: 142 }], say: ['Pulse: 9 damage', 'Pulse: 14 damage, wider', 'Pulse: 20 damage, wider', 'Pulse: 28 damage, wider', 'Pulse: 38 damage, wider'] },
    reflector: { name: 'Energy Reflector', of: ['hull', 'armour'], text: 'Absorbs part of every hit and throws it back at the nearest enemy. It chains to others.', ranks: [{ absorb: .15, chain: 4 }, { absorb: .2, chain: 8 }, { absorb: .26, chain: 12 }, { absorb: .32, chain: 16 }, { absorb: .4, chain: 20 }], say: ['Absorbs 15%, hits 4 enemies', 'Absorbs 20%, hits 8 enemies', 'Absorbs 26%, hits 12 enemies', 'Absorbs 32%, hits 16 enemies', 'Absorbs 40%, hits 20 enemies'] },
    darkmatter: { name: 'Black Matter', of: ['damage', 'crit'], text: 'Critical hits open a burst of dark energy that stays there and keeps exploding.', ranks: [{ dmg: 10, area: 34, life: 2 }, { dmg: 15, area: 40, life: 2.5 }, { dmg: 21, area: 46, life: 3 }, { dmg: 28, area: 53, life: 3.5 }, { dmg: 37, area: 60, life: 4 }], say: ['10 damage per blast for 2 s', '15 damage for 2.5 s, wider', '21 damage for 3 s, wider', '28 damage for 3.5 s, wider', '37 damage for 4 s, wider'] },
    lifesupport: { name: 'Advanced Life Support', of: ['hope', 'learn'], text: 'Every experience crystal you pick up repairs the hull.', ranks: [{ heal: .0001 }, { heal: .0002 }, { heal: .0003 }, { heal: .0004 }, { heal: .0005 }], say: ['0.01% of the hull per crystal', '0.02% of the hull per crystal', '0.03% of the hull per crystal', '0.04% of the hull per crystal', '0.05% of the hull per crystal'] },
    dynamic: { name: 'Dynamic Shields', of: ['speed', 'shield'], text: 'The farther you fly without stopping, the faster your shields recharge.', ranks: [{ most: .5 }, { most: .9 }, { most: 1.3 }, { most: 1.7 }, { most: 2.2 }], say: ['Up to 50% faster', 'Up to 90% faster', 'Up to 130% faster', 'Up to 170% faster', 'Up to 220% faster'] },
    cluster: { name: 'Cluster Launchers', of: ['missile', 'option'], text: 'Your wingmen launch missiles that burst into micro-missiles, and those burst again.', ranks: [{ dmg: 24, splits: 2, blast: 22 }, { dmg: 30, splits: 3, blast: 25 }, { dmg: 37, splits: 4, blast: 28 }, { dmg: 45, splits: 5, blast: 32 }, { dmg: 56, splits: 5, blast: 38 }], say: ['24 damage, bursts 2 times', '30 damage, bursts 3 times, wider', '37 damage, bursts 4 times, wider', '45 damage, bursts 5 times, wider', '56 damage, bursts 5 times, much wider'] },
    megareload: { name: 'Mega Reload', of: ['area', 'haste'], text: 'Each area attack that hits several enemies adds 0.1% fire rate and area for the rest of the run.', ranks: [{ most: .15 }, { most: .2 }, { most: .25 }, { most: .3 }, { most: .4 }], say: ['Up to +15%', 'Up to +20%', 'Up to +25%', 'Up to +30%', 'Up to +40%'] },
  };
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
  const LATE = 270; // Seconds in a region before the Reaper comes for the ship.
  // By second, and by level of threat. From LONG seconds on their life grows in a straight line, and from level HARD their blows grow half as fast.
  const LONG = 620, HARD = 14, life = t => 1 + t / 92 + (t / 160) ** 2;
  const RISE = { hp: t => t < LONG ? life(t) : life(LONG) * (1 + (t - LONG) / 640), blow: n => 1 + .056 * (n < HARD ? n : HARD + (n - HARD) * .5), speed: .018, haste: .035, champion: .013 };

  // hp, r: collision radius, dmg: contact damage, xp: size of the shard it drops. `mind`: how it behaves (game.js).
  // gun: { n: bullets, fan: angle between them, v: speed, wait: seconds, gap: distance it keeps }.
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
    // `lone`: nothing holds it, slows it or finishes it off, walls do not stop it, and it follows through the portals.
    keeper: { name: 'The Reaper', lone: true, hp: 1e9, r: 24, dmg: 34, speed: 84, xp: 0, mind: 'keeper', veil: true, parts: [-30, 10] },
    devourer: { name: 'The Devourer', lone: true, hp: 6e5, r: 34, dmg: 26, speed: 74, xp: 400, mind: 'devourer', veil: true, parts: [-110, -66, -22, 22, 66, 112] },
    // Bosses. `at`: the step of the run their life is meant for; found at another, it changes (routes.js).
    kryx: { hp: 1300, at: 0, r: 20, dmg: 13, speed: 40, xp: 80, boss: 'Precursor Rift Titan', parts: [-50, -26, 0, 24, 48] },
    goliath: { hp: 9500, at: 1, r: 26, dmg: 22, speed: 36, xp: 120, boss: 'Iron Goliath', parts: [-84, -50, -14, 22, 58, 88] },
    colossus: { hp: 9200, at: 1, r: 34, dmg: 22, speed: 36, xp: 120, boss: 'Scrap Colossus', parts: [-78, -40, 0, 40, 78] },
    kraken: { hp: 25000, at: 2, r: 30, dmg: 23, speed: 36, xp: 120, boss: 'Void Kraken', parts: [-46, -12, 20], veil: true },
    titan: { hp: 27000, at: 2, r: 34, dmg: 24, speed: 34, xp: 150, boss: 'Abyssal Rift Titan', parts: [-70, -30, 12, 54, 94], veil: true },
    quartz: { hp: 25500, at: 2, r: 28, dmg: 23, speed: 40, xp: 150, boss: 'Quartz Sovereign', parts: [-74, -36, 0, 36, 74], veil: true },
    sentinel: { hp: 88000, at: 3, r: 32, dmg: 26, speed: 34, xp: 150, boss: 'Temporal Sentinel', parts: [-88, -40, 0, 40, 84], veil: true },
    engine: { hp: 86000, at: 3, r: 36, dmg: 26, speed: 34, xp: 150, boss: 'Celestial Engine', parts: [-80, -40, 0, 40, 80] },
    heart: { hp: 105000, at: 3, r: 46, dmg: 26, speed: 0, xp: 220, boss: 'Heart of the Devourer', parts: [-36, 0, 36], veil: true },
  };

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
  ];
  const STAGE = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));

  // The way of a run. After each boss two portals open and the player takes one of them.
  const OPTIONS = 2;
  // The first regions of a run: whoever crosses this many may leave for the Prosperity, or go deeper for as long as they last.
  const WAY = 4;
  // What a step asks for: enemies alive around the ship on arrival and after LENGTH seconds, and the life of its boss.
  const CROWDS = [[5, 40], [16, 90], [34, 145], [54, 230]], LENGTH = 160, BOSS_HP = [1300, 9500, 27000, 88000];
  const crowdAt = d => d < WAY ? CROWDS[d] : [54 + (d - 3) * 6, Math.min(290, 230 + (d - 3) * 6)];
  const bossAt = d => d < WAY ? BOSS_HP[d] : BOSS_HP[3] * (1 + (d - 3) * .4);
  // How hard shots, lasers and the like hit: one more for each step at first, a third of that afterwards.
  const gradeAt = d => d < WAY ? d : 3 + (d - 3) * .3;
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
    fever: { name: 'Crystal Tide', text: 'Double experience, and more of them coming.', life: 16, odds: [2, 2, 2, 2], good: true },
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
    scrap: { name: 'Scrapper', role: 'Built from wrecks', tone: 'orange', hull: 112, speed: .92, damage: 1.02, start: { laser: 1, missile: 1 }, bars: [3, 5, 4], passive: '+40% cores', power: { name: 'Electromagnet', text: 'Four seconds: enemy bullets turn into experience and every pickup flies to you.', life: 4 }, found: 0, unlock: { stat: 'ship_scrap', need: 1, text: 'Adrift in Threshold Station. Follow its signal and break the wall' } },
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
    nautilus: { name: 'Nautilus', role: 'Biomechanical cephalopod', tone: 'violet', hull: 114, speed: .98, damage: 1.02, start: { arc: 1, field: 1 }, bars: [4, 4, 4], passive: 'When hit, its ink slows everyone and erases bullets', power: { name: 'Tentacles', text: 'Five seconds: six tentacles strike and drag the nearest enemies.', life: 5 }, found: 2, unlock: { stat: 'ship_nautilus', need: 1, text: 'Trapped inside the Star-Eater. Follow its signal and break the wall' } },
    obelisk: { name: 'Obelisk', role: 'Precursor relic', tone: 'cyan', hull: 104, speed: 1, damage: 1, start: { laser: 1, pearl: 1 }, bars: [4, 4, 4], passive: '+2.5% damage for each mission goal completed', power: { name: 'Judgment', text: 'Four seconds: columns of light fall on the strongest enemies.', life: 4 }, found: 6, unlock: { stat: 'ship_obelisk', need: 1, text: 'Asleep in the Precursor Forge. Follow its signal and break the wall' } },
    orrery: { name: 'Astrolabe', role: 'Celestial machine', tone: 'gold', hull: 96, speed: 1.02, damage: 1, start: { pearl: 2 }, bars: [4, 3, 4], passive: 'You choose from four upgrades instead of three', power: { name: 'Alignment', text: 'Six seconds with five planets in orbit that crush everything.', life: 6 }, unlock: { stat: 'secrets', need: 24, text: 'Find 24 secrets' } },
    loco: { name: 'Void Express', role: 'Star locomotive', tone: 'orange', hull: 128, speed: .9, damage: 1, start: { missile: 1, laser: 1 }, bars: [3, 5, 5], passive: 'Builds up steam: up to +30% speed and damage while it is not hit', power: { name: 'Full Steam', text: 'A five-second charge, taking no damage, with six cars behind that run enemies over.', life: 5 }, unlock: { stat: 'missions', need: 12, text: 'Complete 12 missions' } },
    crane: { name: 'White Crane', role: 'Folding fighter', tone: 'gold', hull: 84, speed: 1.16, damage: 1.04, start: { cannon: 2 }, bars: [6, 2, 5], passive: 'Critical hits charge its power', power: { name: 'Thousand Folds', text: 'Four seconds: eight blades spin out and back around you.', life: 4 }, unlock: { stat: 'bosses', need: 10, text: 'Defeat 10 bosses' } },
    legion: { name: 'Legion', role: 'Modular swarm', tone: 'violet', hull: 100, speed: 1.04, damage: 1.02, start: { option: 2, arc: 1 }, bars: [4, 4, 4], passive: 'Below half hull: +25% speed and fire rate', power: { name: 'Dispersion', text: 'Five seconds: splits into eight modules joined by cutting lightning.', life: 5 }, unlock: { stat: 'kinds', need: 11, text: 'Complete one mission of each kind' } },
    diamond: { name: 'Diamond', role: 'Mythic', tone: 'rose', hull: 92, speed: 1.08, damage: 1.06, start: { laser: 1, arc: 1 }, bars: [5, 3, 6], passive: 'The diamond chest shows up ten times as often', power: { name: 'Spectrum', text: 'Four seconds: seven beams of color that pierce everything.', life: 4 }, unlock: { stat: 'diamonds', need: 5, text: 'Install 5 diamond upgrades' } },
  };

  // A ship adrift is only a silhouette until it is touched. Then a light crosses it: seconds it takes (`at`, with time almost stopped)
  // and when it leaves for the hangar (`leave`). If the ship of that region was found in another run, a wreck waits there, with cores.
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
  };
  const perkCost = (id, level) => Math.round(PERKS[id].cost * (1 + level * .8));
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

  exports.ACES = ACES;
  exports.BESTIARY = BESTIARY;
  exports.BOSS_HP = BOSS_HP;
  exports.CORES = CORES;
  exports.DEVOURER = DEVOURER;
  exports.EVENTS = EVENTS;
  exports.FAR = FAR;
  exports.FOES = FOES;
  exports.FOUND_WORDS = FOUND_WORDS;
  exports.FUSIONS = FUSIONS;
  exports.ITEMS = ITEMS;
  exports.LATE = LATE;
  exports.LENGTH = LENGTH;
  exports.LOGS = LOGS;
  exports.MAX_LEVEL = MAX_LEVEL;
  exports.MISSIONS = MISSIONS;
  exports.MODULES = MODULES;
  exports.MODULE_SLOTS = MODULE_SLOTS;
  exports.OPTIONS = OPTIONS;
  exports.PASSAGES = PASSAGES;
  exports.PERKS = PERKS;
  exports.POWER = POWER;
  exports.REGION_TIME = REGION_TIME;
  exports.RICH = RICH;
  exports.RISE = RISE;
  exports.SECRETS = SECRETS;
  exports.SHIPS = SHIPS;
  exports.STAGE = STAGE;
  exports.STAGES = STAGES;
  exports.THREAT = THREAT;
  exports.TIERS = TIERS;
  exports.UNVEIL = UNVEIL;
  exports.WAY = WAY;
  exports.WEAPONS = WEAPONS;
  exports.WEAPON_SLOTS = WEAPON_SLOTS;
  exports.WRECK_WORDS = WRECK_WORDS;
  exports.bossAt = bossAt;
  exports.crowdAt = crowdAt;
  exports.gradeAt = gradeAt;
  exports.perkCost = perkCost;

}));
