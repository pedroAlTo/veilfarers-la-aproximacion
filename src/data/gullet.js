import { RIG } from './rig-frames.js';
// The stage of the flesh: «Garganta», the ten stretches of the author (gullet-map.js) put one after another (rules/gullet.js) and what moves on them (draw/gullet-show.js).
const K = 544 / 1920;
export const FLESH = {
  // The author asked for its pieces at half the size of his viewer, larger now and then: two of his screens fit in the height of the way. `hall`: the last stretch is one of those times, at the size of the viewer, as in his picture of the heart. `most`: no piece is drawn larger than this, or it would lose its detail.
  k: K, step: 1920, deep: 960, hall: K * 2, most: 544 / 1152,
  room: 172, around: 92, // least height left between the floor and what hangs, and over and under what floats
  // Where a ship of the middle waits, and in front of a boss that has no heart: `low`, how far the floor and the ceiling come out, and what hangs; a piece that would be smaller than `least` of itself is not there. Those of `base` only sink.
  low: [58, 82], least: .34, base: ['colmillos', 'membrana', 'arterias', 'paladar', 'glandulas', 'vertebras'],
  // Under a mouth nothing hangs, its floor and its ceiling are `gums` times larger, as gums are, and nothing stands higher than this,
  bare: 78, gums: 1.6, holes: ['triada', 'bulbo', 'puente', 'costillas'], crest: 40, // nor any of those, that are open under their crest; `crest`: units under the ground that have to be whole for something to stand on it
  // Now and then, in this part of the stretches, one of these is larger, between these two times.
  large: { share: .42, by: [1.3, 1.66], of: ['bulbo', 'costillas', 'alveolos', 'triada', 'espolon', 'vesicula', 'intestino', 'capullo'], island: 1.5 },
  // How it sways, as in the viewer: degrees and pace of its two swings. `beat`: how much what beats grows; `pulse`: beats a second, in radians.
  sway: [[3.4, 1.41], [.7, 2.7]], beat: .027, pulse: 5.25,
};
// Systole, before its heart (rules/lane-systole.js), as in the viewer: where its neck is, in the pixels of that stretch, a little further to the right than there, for the ship needs room; `hold`: where its two chains end, and `links`: the pieces of each one (three there; one more here, so that none is drawn larger than it is); `maw`: units from the neck to its mouth.
// `k`: units for each pixel of its pieces, never larger than they are. `fan`: the blood of each bite, as in its viewer of the bosses. `beat`: how fast its heart goes in each phase; `share`: the life where each one ends; `come`: seconds to come out; `pace`: that of the bosses of these stages, that here does not count.
export const KEEPER = { at: [1206, 439], hold: [[1368, -46], [1319, 1005]], links: 4, k: .5, maw: 118, fan: { n: 5, apart: .25, v: 187, r: 5 }, beat: [1, 1.25, 1.5], share: [.66, .33], come: 1.8, pace: .85 };
// That heart once Systole has fallen, as the author asked: it goes on beating, and the ship leaves and spares it or shoots at it until the beast dies (rules/lane-heart.js). `life`: what it holds, in parts of what its keeper held. `rush`: how much faster it beats at its last. `die`: seconds that it takes to go,
// with explosions as those of a boss (WRECK): `every`, from the first ones to the last, and their `size`. `to`: the stage behind the portal that opens where it was.
// Each blow to it shakes the whole screen, `shake`, from the least one to the one that takes `hard` of its life, and makes `scraps` fall from the ceiling (rules/lane-scraps.js): `bits` small ones with each blow, or twice as many, and a large one, at least `every` seconds apart, that trembles `wait` seconds first. `r`, `bit`: their sizes; `g`, `top`: how they fall; `most`: how many there are at once.
export const HEART = { life: .15, rush: 1.2, die: 4.6, every: [.42, .09], size: [9, 26], to: 'craw', shake: [11, 19], hard: .05, scraps: { bits: 2, every: .34, wait: .5, r: [20, 35], bit: [6, 12], g: 560, top: 640, most: 48 } };
// One boss in two places: what the second one is made of, and what beating it counts as.
export const TWIN = { ventricle: 'sistole', blockade: 'goliath' }; for (const [kind, of] of Object.entries(TWIN)) if (RIG[of]) RIG[kind] = RIG[of];
