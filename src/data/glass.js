// The stage of the crystal desert: «Mar de Vidrio», the twelve stretches of the author (glass-map.js) put one after another (rules/glass.js), what is seen behind them (draw/glass-show.js), its crystals (rules/mirrors.js) and its boss (rules/lane-reliquary.js).
import { RIGS } from './lane-rigs.js';
import { SHAPES } from './lane-solid.js';
import { foe } from './bestiary.js';
const VIEW = 544 / 960;
export const GLASS = {
  // Its sand and its crystals at 60 % of the size of his viewer, as the floors of all the other stages. What is behind, the colossi, keeps the size of the viewer (`view`): they are far away, and nobody can touch them.
  k: VIEW * .6, view: VIEW, step: 1920, deep: 960,
  // Each crystal is now and then larger than that, by one of these; `high`: units, at most. `apart`: units left between one and the next. Near the place of a ship of the middle only those up to `low` units stand. `clear`: units without any at the beginning, and in front of the boss.
  by: [1, 1.2, 1, 1.42], high: 300, apart: 44, low: 114, clear: [520, 760],
  hall: { n: 'bisel', x: 32, h: 342, base: 927 }, // the only crystal before the boss, as in his viewer: pixels from the middle of the screen to its left side
  // The light of each crystal, and its name among those of draw/energy.js.
  hues: { ambar: 'gold', corona: 'gold', rubi: 'red', ascua: 'red', bisel: 'green', jade: 'green' }, tones: { ambar: '#ffe08c', corona: '#ffb33d', rubi: '#ff3158', ascua: '#ff5d52', bisel: '#8dffbb', jade: '#43ffbd' },
};
// What a crystal does, as the author laid down: it sends back every attack made of energy, whoever fired it, at the angle at which it came, and what it has sent back hurts anybody: the ship, the one who fired it, or whoever is in the way. What it has gone through resounds in all the planes at once, so that no armour counts against it.
// `most`: times that the same one can bounce; `own`: how much more a shot of the ship does after it; `foe`: what one of the enemies does to the others, before what the stage adds; `tail`: units that a ray still goes, at least, after each bounce; `beat`: seconds between two burns of a ray; `lit`: seconds that the crystal shines.
// A torpedo blows up against it: one blast of its own and a brighter one, of the colour of the crystal, that hurts nobody.
export const MIRROR = { most: 9, own: 2, foe: 34, ray: 26, tail: 640, beat: .1, lit: .27, bright: 30 };
// Who lives there, drawn by the author. Width and height in units.
export const GLASS_FOES = {
  sunwasp: foe('glass-avispa', 40, 25, 'ram', 22, 12, 74, 2), sunlance: foe('glass-lanza', 52, 25, 'charge', 52, 14, 66, 4), warden: foe('glass-custodio', 62, 43, 'fan', 130, 16, 32, 10),
};
// The boss: a living crystal shut in a casket with a face on each side. All in the pixels of his viewer, from the middle of its upper edge, with the ship on the left; `at`: where that point is, from the middle of the screen and from its top. `come`: seconds that it takes to arrive.
// Only what hits the face that looks at the ship, on its eyes (`eyes`: how far to the left, and from where to where), wears it out. Then the casket turns, `turn` seconds, opens underneath, `gate`, and stays open for `open`; only what a crystal has sent up through that slot (`gap`: half of it, `lip`: how deep) reaches the crystal inside (`core`: its middle and its two radii).
// `face`: what each face holds, in parts of the whole life. With half of its life gone it shuts at once. `hull`: half of its width, seen from the side and from the front.
// Its rules are in rules/lane-reliquary.js and its drawing in draw/reliquary-show.js, apart: the author will change how it looks (a ring with the faces, around the crystal), not what it does.
export const RELIQUARY = {
  k: VIEW, at: [300, 43], size: [806, 542], hull: [385, 249], come: 2.6, face: .9, turn: 1.14, gate: .65, open: 5.2, rest: .9,
  eyes: [210, 124, 332], eye: [-343, 189], gap: 88, lip: 348, core: [0, 444, 34, 65],
  // From the eyes of both faces, every `every` seconds, in each of its two phases: a line that aims for `warn`, stops aiming `lock` before it fires, and burns for `hot`. `r`: how much of it hurts; `wide`: how thick it is drawn.
  ray: { every: [4.6, 3.6], warn: 1.05, lock: .4, hot: .5, r: 6, wide: 15 },
  // The face of the light. From the ground at its feet a beam combs the stage, from one angle to the other and back, in `sweep` seconds; whoever is in it (`half`: radians to each side) for `found` seconds is found: the light stops there, `aim`, and then comes the discharge, `burn` seconds, `r` units to each side. Meanwhile things fall all over the screen: one every `bomb`, announced `fuse` seconds before.
  light: { from: -425, arc: [3.2, 4.66], sweep: 4.6, half: .07, found: .26, aim: .62, burn: .55, r: 21, wide: 62, rest: 1.4, bomb: [1.1, .8], fuse: 1, blast: 31 },
  // The face of the dark. A hole that opens somewhere on the screen, grows in `grow` seconds and pulls at the ship for `life`, `pull` units a second at most, up to `reach`; its middle, `r`, hurts. Another one comes after `gap`. Its eyes fire several rays at once, `rays`, `fan` radians apart, and bursts of shots, each time in another pattern.
  dark: { life: 6.4, gap: 2.1, grow: 1.1, r: 17, see: 46, reach: 430, pull: 92, rays: [2, 3], fan: .3, shots: [2.5, 1.9] },
};
RIGS['14'] = RIGS['08']; SHAPES['14/rotor'] = SHAPES['08/rotor']; // its cannons, lent by the way of the eclipse: gold, with a sun on them
