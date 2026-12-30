// The connector of the honeycomb stage (rules/lane-stalks.js, draw/stalk-show.js): a root on the ground, links joined by balls and a spike. Its pieces, in stalk-frames.js.
// `sizes`: units for each pixel of its picture, never enlarged, and the most and the least links of each size: how many, the room of the place says. `turn`: which size comes each time: most of them are small, and one out of ten is enormous. `free`: units left open when it stands straight.
// `bury`: how much higher than its first joint the ground may be, at the edge of the screen. On a slope: `sole`, where the ground is in the picture of its root; `flat`, how uneven the slope may be, in its pixels; `steep`, how much, in radians;
// `hollow`, the part of what is `under` it, at those depths, that may be empty. `grow`: seconds until it gets a link back; `wait`: while a blow cannot take another one.
// `habits`: what they do in each stage. In the flesh and the lava they only grow, link by link, and go after the ship. In the honey there are two kinds, by turns: some draw back, like the sting of a scorpion, and strike at once where the ship was;
// others go after it like those of the flesh, slower, and spit drops of honey. `v`: speed of the tip, in units a second. `far`: how much further than its own length it notices the ship. `sway`: how much and how fast it moves about at rest.
// `sprout`: seconds for each link the first time that it grows, from `least` of them. `sting`: seconds that it is `coil`ed before the blow and how fast it draws `back`, how long before the blow the place is chosen (`lock`), the speed of the blow, how long it lasts (`dash`), what it stays out (`stay`) and what it `rest`s; `near`: how much further than its length it strikes.
// `spit`: seconds between drops, what one takes to swell (`load`), its speed and radius, how far it is spat, and for how long it slows the ship.
// `bend`: how far each joint turns, back and forth, in radians: the first one, the others and the spike. `pose`: how it stands at rest, as the author mounted it.
// `skins`: the stages where it is drawn in other colours.
export const STALK = { skins: { '03': 'flesh', '06': 'lava' },
  sizes: [[.11, 9, 4], [.14, 8, 4], [.18, 7, 3], [.24, 6, 2], [.31, 5, 1]], turn: [1, 2, 0, 1, 4, 0, 2, 1, 3, 0], free: 62, bury: 24, sole: 245, flat: 150, steep: .35, hollow: .1, under: [8, 22, 36, 50, 66, 84], grow: 1.5, wait: .22, out: .4,
  habits: { '03': ['chase'], '06': ['chase'], '09': ['sting', 'spit'] }, v: { chase: 100, sting: 46, spit: 62 }, far: 210, sway: [.2, 2.2], sprout: .5, least: 1,
  sting: { coil: .85, back: 1150, lock: .12, v: 1700, dash: .32, stay: .3, rest: 1.1, near: 30, pose: { root: -.55, low: -.45, high: .8, spike: 1 } }, spit: { every: 2.8, load: .55, v: 165, r: 9, far: 430, secs: 1.6 },
  bend: { root: [-.55, .7], link: [-.5, .8], spike: [-.6, 1] }, pose: { root: .08, link: .4, spike: .6 },
  // What can be touched, in pixels from the joint of each piece: x, y and radius. The spike follows its curve down to the tip.
  body: { link: [[-20, -45, 72], [-8, -100, 62]], spike: [[-22, -45, 74], [-45, -130, 58], [-72, -225, 44], [-88, -320, 32], [-82, -400, 20], [-70, -460, 9]], root: [[-30, 30, 78], [-30, 105, 120]] },
};
