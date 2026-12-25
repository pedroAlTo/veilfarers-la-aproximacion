// What is picked up in the Slipstream. Each thing goes from level 1 to 10 by taking the same one again. Each pair of numbers: what it is worth at level 1 and at level 10.
export const ARM_TOP = 10;
// One gun at a time; the others keep their level for when they come back. `every`: seconds between shots.
export const GUNS = {
  // More shots, a wider arc and harder shots.
  spread: { name: 'Spread Shot', icon: 'cluster', tone: 'orange', every: [.18, .14], dmg: [6, 11], n: [3, 9], arc: [.3, 1.6], v: 600 },
  // Everything to the front: harder and faster.
  focus: { name: 'Focused Shot', icon: 'cannon', tone: 'cyan', every: [.15, .075], dmg: [12, 32], n: [1, 3], v: 680 },
  // Goes through the whole screen and hits all that is on its line at once. At level 10 it does not go out while the ship fires.
  laser: { name: 'Laser', icon: 'laser', tone: 'violet', every: [.8, .3], dmg: [28, 62], w: [5, 16], beat: .08, steady: 25 },
};
// They leave with the gun, each at its own pace, and all of them can be aboard at once. `n`: how many leave.
export const MISSILES = {
  // They fall to the ground and follow it. The first goes to the floor, the second to the ceiling, and so on by turns.
  ground: { name: 'Surface Missiles', icon: 'torpedo', tone: 'gold', every: [1.3, .8], dmg: [26, 46], n: [1, 6], v: 270, r: [34, 46] },
  homing: { name: 'Homing Missiles', icon: 'missile', tone: 'rose', every: [1.2, .65], dmg: [18, 32], n: [1, 5], v: [300, 560] },
  // One every so often, and a great blast that also puts out the shots.
  atomic: { name: 'Atomic Missile', icon: 'gravbomb', tone: 'green', every: [8, 4.5], dmg: [280, 1300], n: [1, 1], v: 230, r: [110, 200], far: 300 },
};
export const HELP = { speed: { name: 'Speed', icon: 'speed', tone: 'gold', top: 5 }, shield: { name: 'Shield restored', icon: 'shield', tone: 'cyan' }, life: { name: 'Hull repaired', icon: 'repair', tone: 'green', part: .35 } };
export const LANE_ARMS = { ...GUNS, ...MISSILES, ...HELP };
// What the capsules carry, by turns. One of guns or of missiles changes of kind every `turn` seconds, until the ship is near: whoever waits, chooses.
export const BAG = ['gun', 'missile', 'gun', 'shield', 'missile', 'gun', 'speed', 'missile', 'gun', 'life'], CAPSULE = { gun: Object.keys(GUNS), missile: Object.keys(MISSILES), turn: 1.6 };
// A lost ship takes this part of the levels of each thing with it.
export const LOSS = .34;
