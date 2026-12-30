// The shots of the common enemies that do something else than go straight (rules/shots.js). In units and seconds.
// `seek`: it goes after the ship, turning `turn` radians a second, until its `life` ends, and then straight on; the walls, the ceiling and the floor break it, and so does any shot. `most`: how many at once.
// `zig`: it goes in a zigzag: `wide`, how far it leans to each side, in radians, and `beat`, how long each leg is. `wait`: it stops in the air, and at `go` it leaves for where the ship is, at `after`.
// `split`: at `at` it opens in `n`. `mine`: what is left behind: how many may be there, from how near it wakes up, how long it blinks, and in how many it bursts.
export const SHOT = {
  seek: { v: 132, turn: 1.75, life: 3.8, r: 5.5, most: 7 }, zig: { v: 178, r: 4.5, wide: .82, beat: .27 }, wait: { v: 270, r: 5, brake: 3.6, go: 1.15, after: 285 }, split: { v: 150, r: 6.5, at: .85, n: 5, fan: .3, after: 170 },
  mine: { most: 9, near: 92, blink: .6, n: 7, v: 118, r: 4 },
};
