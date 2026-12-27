// The connector of the honeycomb stage (rules/lane-stalks.js, draw/stalk-show.js): a root on the ground, links joined by balls and a spike. Its pieces, in stalk-frames.js.
// `sizes`: units for each pixel of its picture, never enlarged, and the most and the least links of each size: how many, the room of the place says. `free`: units left open when it stands straight.
// `bury`: how much higher than its first joint the ground may be, at the edge of the screen. On a slope: `sole`, where the ground is in the picture of its root; `flat`, how uneven the slope may be, in its pixels; `steep`, how much, in radians;
// `hollow`, the part of what is `under` it, at those depths, that may be empty. `grow`: seconds until it gets a link back; `wait`: while a blow cannot take another one.
// `v`: speed of its tip, in units a second: a little more than that of a slow ship while it looks for it, but its cycle lets go. `rest`, `reach`: seconds of each part of its cycle; `far`: how much further than its own length it notices the ship. `sway`: how much and how fast it moves about at rest.
// `bend`: how far each joint turns, back and forth, in radians: the first one, the others and the spike. `pose`: how it stands at rest, as the author mounted it.
// `skins`: the stages where it is drawn in other colours.
export const STALK = { skins: { '03': 'flesh', '06': 'lava' },
  sizes: [[.19, 7, 3], [.25, 6, 2], [.31, 5, 1]], free: 62, bury: 24, sole: 245, flat: 150, steep: .35, hollow: .1, under: [8, 22, 36, 50, 66, 84], grow: 1.5, wait: .22, out: .4,
  v: 96, rest: .7, reach: 5.2, far: 210, sway: [.2, 2.2], bend: { root: [-.55, .7], link: [-.5, .8], spike: [-.6, 1] }, pose: { root: .08, link: .4, spike: .6 },
  // What can be touched, in pixels from the joint of each piece: x, y and radius. The spike follows its curve down to the tip.
  body: { link: [[-20, -45, 72], [-8, -100, 62]], spike: [[-22, -45, 74], [-45, -130, 58], [-72, -225, 44], [-88, -320, 32], [-82, -400, 20], [-70, -460, 9]], root: [[-30, 30, 78], [-30, 105, 120]] },
};
