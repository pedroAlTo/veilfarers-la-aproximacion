// Weapons, modules, enemies and stages: all the numbers to tune are here.
// Distances are in world units: a tile is 16 and the default view is 960 × 540.
export const MAX_LEVEL = 5, WEAPON_SLOTS = 4, MODULE_SLOTS = 4;

// Rarity of each offer. `gain`: levels it gives. `odds`: weight in the first region.
export const TIERS = [
  { id: 'blue', name: 'Azul', gain: 1, odds: 70 }, { id: 'purple', name: 'Morado', gain: 2, odds: 23.5 }, { id: 'gold', name: 'Dorado', gain: 3, odds: 6 }, { id: 'diamond', name: 'Diamante', gain: 5, odds: .5 },
];
export const POWER = .12; // Extra damage for each level gained above the maximum.

// `levels[i]` holds the values of level i+1 and `say[i]` what the shop shows for it.
// A weapon at level 5 becomes its `evolution` if the ship carries the module `needs`.
export const WEAPONS = {
  cannon: { name: 'Cañón de pulsos', text: 'Dispara recto hacia delante.', needs: 'coolant',
    levels: [{ shots: 1, dmg: 12, cd: .26 }, { shots: 2, dmg: 11, cd: .26 }, { shots: 2, dmg: 15, cd: .25 }, { shots: 3, dmg: 15, cd: .25 }, { shots: 3, dmg: 19, cd: .23, pierce: 1 }],
    say: ['', '+1 disparo', '+4 de daño', '+1 disparo', '+4 de daño y atraviesa un enemigo'],
    evolution: { name: 'Andanada Skarrh', text: 'Abanico de cinco disparos que atraviesan.', shots: 5, dmg: 22, cd: .22, pierce: 3, fan: .34 } },
  laser: { name: 'Láser', text: 'Rayo que atraviesa toda la línea.', needs: 'reactor',
    levels: [{ dmg: 26, cd: 2.4, width: 6 }, { dmg: 38, cd: 2.3, width: 7 }, { dmg: 42, cd: 1.8, width: 8 }, { dmg: 54, cd: 1.8, width: 13 }, { dmg: 60, cd: 1.6, width: 13, rear: true }],
    say: ['', '+12 de daño', 'Recarga más rápida', 'Rayo más ancho y +12 de daño', 'Dispara también hacia atrás'],
    evolution: { name: 'Lanza de partículas', text: 'Rayo continuo que nunca se apaga.', dmg: 17, cd: .12, width: 15, steady: true } },
  missile: { name: 'Misiles', text: 'Buscan solos y explotan.', needs: 'telemetry',
    levels: [{ shots: 1, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 30, cd: 1.4, blast: 20 }, { shots: 3, dmg: 32, cd: 1.4, blast: 22 }, { shots: 4, dmg: 38, cd: 1.3, blast: 28 }],
    say: ['', '+1 misil', '+10 de daño', '+1 misil', '+1 misil y explosión mayor'],
    evolution: { name: 'Enjambre nova', text: 'Ocho misiles por salva.', shots: 8, dmg: 38, cd: 1.05, blast: 28 } },
  option: { name: 'Escoltas', text: 'Naves pequeñas que te siguen y disparan.', needs: 'thrusters',
    levels: [{ count: 1, dmg: 8, cd: .5 }, { count: 2, dmg: 8, cd: .5 }, { count: 2, dmg: 12, cd: .45 }, { count: 3, dmg: 13, cd: .42 }, { count: 4, dmg: 15, cd: .4 }],
    say: ['', '+1 escolta', '+4 de daño', '+1 escolta', '+1 escolta y +2 de daño'],
    evolution: { name: 'Escuadrón rojo', text: 'Cuatro escoltas que apuntan solas y atraviesan.', count: 4, dmg: 24, cd: .34, pierce: 2, aim: true } },
  field: { name: 'Campo del Velo', text: 'Zona que daña a lo que se te acerca.', needs: 'amplifier',
    levels: [{ radius: 34, dmg: 6, cd: .4 }, { radius: 42, dmg: 7, cd: .4 }, { radius: 44, dmg: 11, cd: .4 }, { radius: 54, dmg: 12, cd: .36 }, { radius: 58, dmg: 17, cd: .34 }],
    say: ['', 'Zona mayor', '+4 de daño', 'Zona mayor', '+5 de daño'],
    evolution: { name: 'Tormenta del Velo', text: 'Zona enorme que además frena.', radius: 80, dmg: 24, cd: .32, slow: .5 } },
  pearl: { name: 'Perla', text: 'Gira a tu alrededor, daña y para balas.', needs: 'shield',
    levels: [{ count: 1, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 22, radius: 40, spin: 3.3 }, { count: 3, dmg: 24, radius: 42, spin: 3.4 }, { count: 4, dmg: 30, radius: 46, spin: 3.6 }],
    say: ['', '+1 perla', '+8 de daño', '+1 perla', '+1 perla y +6 de daño'],
    evolution: { name: 'Corona de perlas', text: 'Dos anillos de perlas en sentidos opuestos.', count: 7, dmg: 40, radius: 44, spin: 3.8, double: true } },
  arc: { name: 'Arco iónico', text: 'Rayo que salta de un enemigo a otro.', needs: 'plating',
    levels: [{ jumps: 3, dmg: 16, cd: 1.4, reach: 110 }, { jumps: 4, dmg: 18, cd: 1.4, reach: 115 }, { jumps: 4, dmg: 28, cd: 1.3, reach: 120 }, { jumps: 6, dmg: 30, cd: 1.3, reach: 125 }, { jumps: 7, dmg: 36, cd: 1.05, reach: 130 }],
    say: ['', '+1 salto', '+10 de daño', '+2 saltos', 'Recarga más rápida y +1 salto'],
    evolution: { name: 'Relámpago del Velo', text: 'Salta entre catorce enemigos.', jumps: 14, dmg: 46, cd: .75, reach: 170 } },
};
export const MODULES = {
  shield: { name: 'Escudo', text: 'Burbuja azul: absorbe un golpe entero y se recarga.', say: ['1 carga', 'Recarga más rápida', '2 cargas', 'Recarga más rápida', '3 cargas'] },
  plating: { name: 'Blindaje', text: 'Más casco y menos daño por golpe.', say: Array(5).fill('+20 de casco y −1 al daño recibido') },
  reactor: { name: 'Reactor', text: 'Todas las armas hacen más daño.', say: Array(5).fill('+10 % de daño') },
  coolant: { name: 'Refrigerante', text: 'Todas las armas recargan antes.', say: Array(5).fill('−7 % de recarga') },
  amplifier: { name: 'Amplificador', text: 'Rayos, explosiones y zonas mayores.', say: Array(5).fill('+10 % de área') },
  thrusters: { name: 'Propulsores', text: 'La nave se mueve más rápido.', say: Array(5).fill('+9 % de velocidad') },
  telemetry: { name: 'Telemetría', text: 'Aprendes antes y aciertas en los puntos débiles.', say: Array(5).fill('+8 % de experiencia y +4 % de críticos') },
  magnet: { name: 'Imán', text: 'Atrae los cristales de experiencia.', say: ['+60 % de alcance', '+120 % de alcance', '+180 % de alcance. Cada 20 s atrae toda la pantalla', '+240 % de alcance. Cada 14 s atrae toda la pantalla', '+300 % de alcance. Cada 8 s atrae toda la pantalla'] },
};

// Threat: enemies grow stronger with the clock. One level every THREAT seconds.
export const THREAT = 45, REGION_TIME = 150; // seconds that a region is expected to take
export const LATE = 270; // Seconds in a region before the Reaper comes for the ship.
export const RISE = { hp: t => 1 + t / 95 + (t / 215) ** 2, dmg: .05, speed: .018, haste: .035, champion: .013 }; // by second, and by level of threat

// hp, r: collision radius, dmg: contact damage, xp: size of the shard it drops. `mind`: how it behaves (game.js).
// gun: { n: bullets, fan: angle between them, v: speed, wait: seconds, gap: distance it keeps }.
export const FOES = {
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
  walker: { name: 'Caminante de asedio', hp: 420, r: 20, dmg: 16, speed: 42, xp: 25, elite: true, parts: [-22, 14], gun: { n: 5, fan: .2, v: 104, wait: 2.6 }, brings: 'seeker' }, dread: { name: 'Acorazado', hp: 600, r: 18, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 50], gun: { n: 7, fan: .17, v: 100, wait: 2.6 } },
  gunner: { name: 'Cañonera de hierro', hp: 660, r: 19, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 48], gun: { n: 6, fan: .13, v: 116, wait: 2.3 }, brings: 'escort' },
  behemoth: { name: 'Behemoth', hp: 640, r: 20, dmg: 20, speed: 42, xp: 30, elite: true, veil: true, parts: [-42, -12, 18, 44], gun: { n: 5, fan: .26, v: 92, wait: 3, look: 'veil' }, brings: 'swarmer' }, brooder: { name: 'Portacrías abisal', hp: 700, r: 22, dmg: 20, speed: 38, xp: 32, elite: true, veil: true, parts: [-36, -8, 24], gun: { n: 7, fan: .24, v: 88, wait: 3, look: 'veil' }, brings: 'spore' },
  leviathan: { name: 'Leviatán del vacío', hp: 760, r: 18, dmg: 21, speed: 52, xp: 34, elite: true, veil: true, parts: [-46, -16, 16, 46], gun: { n: 6, fan: .2, v: 110, wait: 2.4, look: 'veil' } }, golem: { name: 'Titán cristalino', hp: 860, r: 24, dmg: 22, speed: 32, xp: 36, elite: true, veil: true, parts: [-24, 0, 24], gun: { n: 9, fan: .18, v: 104, wait: 2.7, look: 'veil' }, brings: 'hunter' },
  frigate: { name: 'Fragata de la grieta', hp: 680, r: 19, dmg: 20, speed: 38, xp: 30, elite: true, veil: true, parts: [-46, -14, 18, 50], gun: { n: 7, fan: .2, v: 104, wait: 2.6, look: 'veil' } }, cruiser: { name: 'Cosechador precursor', hp: 820, r: 18, dmg: 20, speed: 36, xp: 34, elite: true, veil: true, parts: [-50, -18, 14, 46], gun: { n: 9, fan: .15, v: 112, wait: 2.7, look: 'veil' } },
  // Pieces of the missions and events.
  generator: { hp: 210, r: 19, dmg: 10, speed: 0, xp: 12, fixed: true, mind: 'generator', gun: { n: 10, fan: .628, v: 88, wait: 2.6 } }, cargo: { hp: 95, r: 16, dmg: 0, speed: 74, xp: 4, mind: 'cargo' },
  keeper: { name: 'El Segador', hp: 1e9, r: 24, dmg: 34, speed: 84, xp: 0, mind: 'keeper', veil: true, parts: [-30, 10] },
  kryx: { hp: 1300, r: 20, dmg: 13, speed: 40, xp: 80, boss: 'Precursor Rift Titan', parts: [-50, -26, 0, 24, 48] },
  goliath: { hp: 9500, r: 26, dmg: 22, speed: 36, xp: 120, boss: 'Goliath de Hierro', parts: [-84, -50, -14, 22, 58, 88] },
  kraken: { hp: 25000, r: 30, dmg: 23, speed: 36, xp: 120, boss: 'Void Kraken', parts: [-46, -12, 20], veil: true },
  titan: { hp: 27000, r: 34, dmg: 24, speed: 34, xp: 150, boss: 'Titán Abisal de la Grieta', parts: [-70, -30, 12, 54, 94], veil: true },
  sentinel: { hp: 88000, r: 32, dmg: 26, speed: 34, xp: 150, boss: 'Centinela Temporal', parts: [-88, -40, 0, 40, 84], veil: true },
};

// One region each. `crowd`: enemies kept alive around the ship on arrival and after `length` seconds (the director
// refills it, so the faster they fall the more come). `mix`: [weight, threat from which it appears]. `rush`: who comes in a swarm. `guns`: what waits on floors, on ceilings, floating, and what explodes.
export const STAGES = [
  { name: 'Estación Umbral', text: 'Las esclusas llevan láseres. Pasa cuando se apaguen.', crowd: [5, 40], length: 160, rush: 'blade', beam: 'red', boss: 'kryx', elites: ['walker'], guns: ['flak', 'laserturret', 'emp', 'barrel'], mix: { scout: [6, 0], blade: [2.6, 0], ironclad: [.7, 2], wasp: [2.5, 3], layer: [.8, 3], dart: [1.6, 4], disk: [2, 5], stalker: [1.2, 6], barrier: [1, 7] } },
  { name: 'Cinturón de asteroides', text: 'Un cañón de roca parte el cinturón en dos.', crowd: [16, 90], length: 160, rush: 'dart', beam: 'gold', boss: 'goliath', elites: ['dread', 'gunner'], guns: [['rail', 'artillery'], 'laserturret', 'emp', 'barrel'], mix: { scout: [4, 0], wasp: [2.5, 0], rock: [3, 0], dart: [2.4, 0], ironclad: [1.2, 0], boulder: [.5, 0], disk: [1.6, 0], mechabug: [2.2, 4], sentry: [1, 4], layer: [.6, 4], bomber: [.8, 5], skimmer: [1.3, 5], strike: [1.3, 7] } },
  { name: 'Dentro del Star-Eater', text: 'Las paredes respiran. El ácido sube a golpes.', crowd: [34, 145], length: 160, rush: 'parasite', beam: 'acid', boss: ['titan', 'titan', 'kraken'], elites: ['behemoth', 'brooder'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [6, 0], virus: [3, 0], parasite: [2.6, 0], finned: [2.5, 5], beetle: [1.6, 0], mosquito: [1.6, 5], carapace: [.7, 6], reaper: [1.2, 6], spikeball: [.6, 0], weaver: [1, 7], carrier: [.8, 8] } },
  { name: 'Tormenta del Velo', text: 'El cristal descarga. Algo enorme se mueve dentro.', crowd: [54, 230], length: 160, rush: 'parasite', beam: 'rose', boss: 'sentinel', elites: ['frigate', 'cruiser', 'leviathan', 'golem'], guns: [['cannon', 'pillarlaser'], 'bioturret', 'crystalmine', 'sac'], mix: { swarmer: [5, 0], finned: [4, 0], brood: [3, 0], parasite: [2.4, 0], spinner2: [2, 0], fang: [1, 0], xiphos: [1.4, 0], reaper: [1.4, 0], krill: [.8, 0], weaver: [1, 9], carrier: [1, 9], plasma: [1.6, 10] } },
];
// What opens the way to the boss. Each run draws four different ones; `first`: it can be the first of all.
export const MISSIONS = {
  beacons: { name: 'Balizas', first: true, text: 'Activa 3 balizas.', goal: 'Balizas', done: 'Baliza' },
  sabotage: { name: 'Sabotaje', first: true, text: 'Destruye 3 generadores.', goal: 'Generadores', done: 'Generador' },
  rescue: { name: 'Rescate', first: true, text: 'Recoge 3 cápsulas y llévalas a la lanzadera. Si te dan, sueltas una.', goal: 'Rescatados', done: 'Rescate' },
  relay: { name: 'Transmisión', text: 'Quédate dentro del círculo de 3 antenas hasta que terminen.', goal: 'Antenas', done: 'Antena' },
  hunt: { name: 'Cacería', text: 'Derriba a 3 ases enemigos. Cada uno lleva un cofre.', goal: 'Ases', done: 'As' },
  escort: { name: 'Escolta', text: 'Acompaña al carguero hasta el portal. Sin ti no avanza.', goal: 'Tramos', done: 'Tramo' },
};
export const ACES = ['Colmillo Rojo', 'La Viuda', 'Sin Nombre', 'Hierro Viejo', 'Tres Lunas', 'El Zurdo'];

// Things that happen on the way, one at a time. `life`: seconds. `odds`: weight by region. `good`: it helps the ship.
export const EVENTS = {
  swarm: { name: 'Enjambre', text: 'Cruzan la pantalla. Busca el hueco.', life: 9, odds: [3, 3, 3, 3] },
  ring: { name: 'Cerco', text: 'Te rodean. Abre una salida.', life: 9, odds: [2, 3, 3, 3] },
  meteors: { name: 'Lluvia de meteoritos', text: 'Sal de los círculos. A ellos también les dan.', life: 13, odds: [1, 4, 0, 1] },
  barrage: { name: 'Fuego orbital', text: 'Sal de las líneas marcadas.', life: 11, odds: [2, 2, 0, 2] },
  acid: { name: 'Jugos gástricos', text: 'El Star-Eater intenta digerirte.', life: 13, odds: [0, 0, 5, 0] },
  storm: { name: 'Tormenta iónica', text: 'Los escudos no se recargan. No te quedes quieto.', life: 15, odds: [0, 1, 1, 4] },
  blackout: { name: 'Apagón', text: 'Solo ves lo que brilla.', life: 16, odds: [3, 1, 1, 1] },
  convoy: { name: 'Convoy', text: 'Tres cargueros con créditos. Los tres dan un cofre.', life: 22, odds: [2, 2, 1, 1], good: true },
  allies: { name: 'Refuerzos', text: 'Dos cazas aliados te cubren.', life: 24, odds: [1, 1.5, 1.5, 1.5], good: true },
  fever: { name: 'Marea de cristal', text: 'Experiencia doble, y vienen más.', life: 16, odds: [2, 2, 2, 2], good: true },
};

// The ships. `start`: weapons it brings. `bars`: speed, armour and fire on the title screen, from 1 to 6.
// `power` takes the place of the Nova: it is charged with Hope. `unlock`: what has to be reached, over all the games.
export const SHIPS = {
  vanguard: { name: 'VF-01 Vanguard', role: 'Equilibrada', tone: 'cyan', hull: 100, speed: 1, damage: 1, start: { cannon: 1 }, bars: [4, 3, 3], passive: '+10 % de experiencia', power: { name: 'Nova', text: 'Limpia la pantalla de balas y daña a todos.', life: 0 } },
  skarrh: { name: 'Crimson Skarrh', role: 'Asalto', tone: 'gold', hull: 92, speed: 1.08, damage: 1.08, start: { cannon: 1, option: 2 }, bars: [4, 2, 4], passive: '+8 % de críticos', power: { name: 'Andanada', text: 'Tres segundos de fuego en todas las direcciones.', life: 3.2 } },
  bastion: { name: 'VF-02 Bastion', role: 'Pesada acorazada', tone: 'gold', hull: 120, speed: .84, damage: .94, start: { cannon: 2 }, bars: [2, 6, 3], passive: 'Un escudo de serie', power: { name: 'Égida', text: 'Invulnerable cuatro segundos. Devuelve las balas y embiste.', life: 4 }, unlock: { stat: 'boss0', need: 1, text: 'Vence al Precursor Rift Titan' } },
  phantom: { name: 'VF-03 Phantom', role: 'Velocidad y sigilo', tone: 'green', hull: 80, speed: 1.22, damage: 1.12, start: { laser: 3 }, bars: [6, 1, 4], passive: 'El doble de tiempo a salvo tras un golpe', power: { name: 'Salto fantasma', text: 'Desaparece cinco segundos y hace el doble de daño.', life: 5 }, unlock: { stat: 'secrets', need: 8, text: 'Encuentra 8 secretos' } },
  solaris: { name: 'VF-04 Solaris', role: 'Ataque térmico', tone: 'gold', hull: 84, speed: 1, damage: 1.18, start: { missile: 3 }, bars: [4, 2, 6], passive: '+20 % de área', power: { name: 'Llamarada', text: 'Un anillo de fuego quema todo y derrite las balas.', life: 5 }, unlock: { stat: 'boss1', need: 1, text: 'Vence al Goliath de Hierro' } },
  weaver: { name: 'VF-05 Void Weaver', role: 'Biológica del vacío', tone: 'violet', hull: 100, speed: 1, damage: 1.05, start: { field: 3, cannon: 1 }, bars: [4, 3, 4], passive: 'Recupera 1 de casco cada 12 enemigos', power: { name: 'Abismo', text: 'Un agujero negro atrae a todos y revienta.', life: 3.2 }, unlock: { stat: 'kills', need: 4000, text: 'Destruye 4000 enemigos' } },
  prism: { name: 'VF-06 Star Prism', role: 'Tecnología cristalina', tone: 'cyan', hull: 90, speed: 1.05, damage: 1, start: { arc: 3 }, bars: [5, 3, 4], passive: 'Mejoras raras el doble de veces', power: { name: 'Estasis', text: 'Para el tiempo cuatro segundos y medio. Tú sigues.', life: 4.5 }, unlock: { stat: 'wins', need: 1, text: 'Llega hasta el Prosperity' } },
};
export const ITEMS = {
  module: { name: 'Módulo', weight: 4 }, repair: { name: 'Reparación', weight: 3 }, pulse: { name: 'Pulso magnético', weight: 2 }, overdrive: { name: 'Sobrecarga', weight: 2.5 },
};
export const LOGS = [
  'Diario del Prosperity, día 1. Hemos subido a bordo un artefacto. No sale en ningún catálogo.',
  'Diario del Prosperity, día 1. Lisa Park dice que ya ha reparado hoy este mismo motor.',
  'Diario del Prosperity, día 1. Los relojes marcan la misma hora que ayer. Que siempre.',
  'Diario del Prosperity, día 1. Si alguien lee esto: no nos rescatéis dos veces.',
];
