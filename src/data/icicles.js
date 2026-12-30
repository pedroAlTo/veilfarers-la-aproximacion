import { ICE } from './icicle-frames.js';
import { SPINE } from './spine-frames.js';
// What hangs from the ceiling and breaks (rules/lane-ice.js, draw/ice-show.js): the icicles of the ice stage and the spines of rock of the lava stage, that behave the same. Their pieces, in icicle-frames.js and spine-frames.js.
// `skins`: which of the two each stage has, by its look.
// `share`: how far down each one comes, in parts of the room there, by turns; `k`: least and most units for each pixel of its picture; `free`: units left under its tip. `bury`: how much of its upper end is behind the rock, as the author asked, and `holes`: how much of that the rock may leave to be seen.
// `walls`: how many shut the way in each stage, in the narrow places, with `shut` units under their tip (less than none: it goes behind the ground): the only way on is through them. They never fall by themselves.
// `near`: how far ahead of the ship, least and most, the others stir. `fates`: what becomes of each four of them, in any order: it falls, it only trembles and lets some rubble go, or nothing (`stay`). `warn`: seconds that it trembles, while small splinters fall that do no harm; `g`, `top`: how it falls.
// `cracks`: the parts of its strength at which its drawing breaks a little more; with none left, each piece falls on its own. `lag`: seconds between one piece and the next, from the tip up.
export const HANG = { ice: ICE, lava: SPINE, crystal: ICE, rock: SPINE }; // the last two, the same in other colours (scripts/dress.py)
export const ICICLE = { skins: { '02': 'rock', '04': 'crystal', '05': 'ice', '06': 'lava' }, share: [.36, .62, .47, .72, .3, .55], k: [.146, .35], free: 78, bury: .12, holes: .04, walls: { ice: 5, lava: 3, crystal: 4, rock: 4 }, shut: -6, wide: .46, near: [80, 210], fates: ['fall', 'fall', 'scare', 'stay'], warn: 1, g: 620, top: 470, cracks: [.8, .5, .25], lag: .07 };
