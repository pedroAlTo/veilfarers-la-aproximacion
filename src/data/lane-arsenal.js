// What is picked up in the Slipstream. Each thing goes from level 1 to 15 by taking the same one again. Each pair of numbers: what it is worth at level 1 and at the last one.
export const ARM_TOP = 15;
// One gun at a time: another one starts at level 1, and the one before is lost. `every`: seconds between shots. `size`: how large each one is drawn. All of them start slow, weak and narrow, and grow with each badge.
export const GUNS = {
  // More shots, a wider arc and harder shots.
  spread: { name: 'Spread Shot', tag: 'Spread', icon: 'cluster', tone: 'orange', every: [.38, .14], dmg: [5, 11], n: [2, 9], arc: [.1, 1.6], size: [.4, .8], v: 600 },
  // Everything to the front: harder and faster.
  focus: { name: 'Focused Shot', tag: 'Focused', icon: 'cannon', tone: 'cyan', every: [.34, .075], dmg: [9, 32], n: [1, 3], size: [.5, 1.25], v: 680 },
  // Goes through the whole screen and hits all that is on its line at once. At the last level it does not go out while the ship fires.
  laser: { name: 'Laser', tag: 'Laser', icon: 'laser', tone: 'violet', every: [1.15, .3], dmg: [18, 62], w: [2.5, 16], beat: .08, steady: 25 },
};
// They leave with the gun, at their own pace. One kind at a time, as with the guns. `n`: how many leave.
export const MISSILES = {
  // They fall to the ground and follow it. The first goes to the floor, the second to the ceiling, and so on by turns.
  ground: { name: 'Surface Missiles', tag: 'Surface', icon: 'torpedo', tone: 'gold', every: [1.3, .8], dmg: [26, 46], n: [1, 6], v: 270, r: [34, 46] },
  homing: { name: 'Homing Missiles', tag: 'Homing', icon: 'missile', tone: 'rose', every: [1.2, .65], dmg: [18, 32], n: [1, 5], v: [300, 560] },
  // One every so often, and a great blast that also puts out the shots.
  atomic: { name: 'Atomic Missile', tag: 'Atomic', icon: 'gravbomb', tone: 'green', every: [8, 4.5], dmg: [280, 1300], n: [1, 1], v: 230, r: [110, 200], far: 300 },
};
export const HELP = { speed: { name: 'Speed', tag: 'Speed', icon: 'speed', tone: 'gold', top: 5 }, shield: { name: 'Shield restored', icon: 'shield', tone: 'cyan' }, life: { name: 'Hull repaired', icon: 'repair', tone: 'green', part: .35 },
  // Only in the Classic mode. An option goes behind the ship and fires with it; a barrier is one more hit for the shield; a capacitor fills the charged shot sooner.
  option: { name: 'Option', tag: 'Option', icon: 'suns', tone: 'orange', top: 4 }, barrier: { name: 'Barrier', tag: 'Barrier', icon: 'field', tone: 'violet', top: 3 }, coil: { name: 'Capacitor', tag: 'Capacitor', icon: 'perk-hope', tone: 'cyan', top: 4 } };
export const LANE_ARMS = { ...GUNS, ...MISSILES, ...HELP };
// What the capsules carry, by turns. One of guns or of missiles changes of kind every `turn` seconds, and does not change while the ship is near: whoever waits, chooses.
export const BAG = ['gun', 'missile', 'gun', 'shield', 'missile', 'gun', 'speed', 'gun', 'missile', 'life', 'gun', 'missile'], CAPSULE = { gun: Object.keys(GUNS), missile: Object.keys(MISSILES), turn: 4.5 };
// How a badge goes about the screen: its speed, its turn, how far from the edges it turns back, and the seconds until it leaves by the left.
export const ROAM = { v: [38, 30], spin: .7, edge: 26, stay: 26, leave: 60 };
// A lost ship takes this part of the levels of each thing with it.
export const LOSS = .34;
