// The enemies of each place, drawn by the author (art/bestiario). Three for each one: small, medium and large.
// `art`: its picture. `size`: width and height in units; its body comes from there. `mind`: how it moves and attacks (rules/bestiary.js).
// `spot`: only one point of it can be hurt, that turns round its hull (rules/bestiary.js). `most`: how many of them at once. `look`: colour of its shots. `lays`: what it gives birth to. `alive`: its tail moves (draw/art.js).
const foe = (art, w, h, mind, hp, dmg, speed, xp, more = {}) => {
  const r = Math.max(7, Math.round(h * .36)), half = w * .43 - r, n = Math.max(1, Math.ceil(half * 2 / (r * 1.7)) + 1);
  return { art, size: [w, h], r, hp, dmg, speed, xp, mind, ...(half > r * .5 ? { parts: Array.from({ length: n }, (_, i) => Math.round(-half + i * half * 2 / (n - 1))) } : {}), ...more };
};
const V = { veil: true, look: 'veil' };
export const BESTIARY = {
  // Threshold Station.
  redeye: foe('01-red-eye', 30, 26, 'pulse', 13, 8, 58, 2, { most: 8 }), fork: foe('02-fork', 51, 27, 'charge', 34, 11, 62, 3), rampart: foe('03-rampart', 76, 38, 'twin', 105, 13, 36, 8, { guard: true, most: 4 }),
  // Asteroid Belt.
  crusher: foe('04-crusher', 44, 22, 'charge', 32, 12, 64, 3), auger: foe('05-auger', 60, 26, 'ram', 58, 15, 50, 4, { most: 8 }), quarry: foe('06-quarry', 82, 39, 'mines', 115, 13, 34, 8, { most: 4 }),
  // Inside the Star-Eater, and the Maw.
  rasp: foe('07-rasp', 40, 16, 'wave', 15, 10, 82, 2, { ...V, alive: [6, .3] }), bonemaw: foe('08-bone-maw', 64, 32, 'charge', 56, 14, 60, 4, { ...V, alive: [6, .5], most: 9 }), hatchery: foe('09-hatchery', 83, 39, 'mother', 78, 14, 32, 9, { ...V, lays: 'rasp', most: 4, spot: true }),
  // Veil Storm.
  shardling: foe('10-shard', 47, 24, 'ram', 30, 13, 66, 3, { ...V, alive: [5, .55], most: 12 }), iris: foe('11-iris', 62, 31, 'sway', 62, 13, 46, 5, { ...V, alive: [9, .4], most: 7 }), geode: foe('12-geode', 90, 49, 'fan', 90, 16, 34, 10, { ...V, most: 4, spot: true }),
  // Crystal Hollow.
  shears: foe('13-shears', 43, 15, 'charge', 28, 12, 74, 3, { ...V, alive: [3, .5] }), glider: foe('14-glider', 63, 31, 'wave', 50, 12, 72, 4, { ...V, alive: [5, .62], most: 10 }), iceberg: foe('15-iceberg', 98, 40, 'twin', 150, 15, 34, 10, { ...V, alive: [6, .68], most: 4 }),
  // Precursor Forge.
  saw: foe('16-saw', 39, 24, 'wave', 34, 14, 80, 3, { turns: [.35, .5, .3] }), kiln: foe('17-kiln', 74, 24, 'ray', 72, 13, 42, 6, { look: 'gold', most: 5 }), smelter: foe('18-smelter', 84, 47, 'mines', 96, 16, 32, 10, { most: 4, spot: true }),
  // Orbital Garden.
  briar: foe('19-briar', 36, 19, 'ram', 17, 11, 70, 2, { most: 14 }), flytrap: foe('20-flytrap', 62, 28, 'charge', 52, 13, 56, 4, { alive: [6, .5], most: 9 }), orchard: foe('21-orchard', 81, 42, 'mother', 112, 12, 30, 8, { lays: 'briar', most: 4 }),
  // Eclipse Temple: the Frozen Hour, and visitors in the storm.
  horus: foe('22-horus', 51, 23, 'twin', 48, 13, 60, 4, { most: 8 }), umbra: foe('23-umbra', 60, 36, 'ray', 78, 14, 40, 6, { look: 'gold', most: 4 }), ziggurat: foe('24-ziggurat', 98, 49, 'fan', 102, 17, 28, 11, { most: 3, spot: true }),
  // Amber Hive.
  lancet: foe('25-lancet', 40, 21, 'ram', 24, 12, 78, 2, { most: 14 }), sickle: foe('26-sickle', 55, 30, 'charge', 54, 14, 66, 4, { most: 9 }), horn: foe('27-horn', 78, 33, 'mother', 130, 15, 34, 9, { lays: 'lancet', most: 4 }),
  // Data Vault: the Precursor Vault, and visitors in the forge.
  checksum: foe('28-checksum', 30, 23, 'pulse', 30, 11, 62, 2), vector: foe('29-vector', 66, 30, 'ray', 66, 13, 52, 5, { look: 'green', most: 4 }), stack: foe('30-stack', 86, 42, 'twin', 150, 15, 32, 10, { most: 4 }),
  // Abyssal Reef.
  urchin: foe('31-urchin', 37, 25, 'burst', 36, 13, 52, 3, { ...V, alive: [3, .66], most: 10 }), lure: foe('32-lure', 60, 29, 'charge', 62, 15, 62, 5, { ...V, alive: [6, .62], most: 9 }), helix: foe('33-helix', 91, 40, 'sway', 93, 15, 34, 10, { ...V, alive: [7, .45, true], most: 4, spot: true }),
  // Ship Graveyard.
  mauler: foe('34-mauler', 35, 20, 'ram', 18, 12, 74, 2, { most: 14 }), hook: foe('35-hook', 66, 32, 'charge', 58, 14, 54, 4, { most: 8 }), mutiny: foe('36-mutiny', 112, 50, 'barrage', 165, 16, 26, 11, { most: 3 }),
};
