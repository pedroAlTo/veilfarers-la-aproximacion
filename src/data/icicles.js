// The icicles of the ice stage (rules/lane-ice.js, draw/ice-show.js). Their pieces, in icicle-frames.js.
// `share`: how far down each one comes, in parts of the room there, by turns; `k`: least and most units for each pixel of its picture; `free`: units left under its tip. `flat`: how uneven the rock over its cap may be.
// `walls`: how many shut the way, in the narrow places, with `shut` units under their tip: the only way on is through them. They never fall by themselves.
// `near`: how far ahead of the ship, least and most, the others come loose; one in `stay` never does. `warn`: seconds that it trembles; `g`, `top`: how it falls.
// `cracks`: the parts of its strength at which its drawing breaks a little more; with none left, each piece falls on its own. `lag`: seconds between one piece and the next, from the tip up.
export const ICICLE = { share: [.36, .62, .47, .72, .3, .55], k: [.146, .35], free: 78, flat: 30, walls: 5, shut: 9, wide: .42, near: [80, 210], stay: 4, warn: .8, g: 620, top: 470, cracks: [.8, .5, .25], lag: .07 };
