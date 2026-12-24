// What opens the way to the boss. Each run draws eight different ones; `first`: it can be the first of all.
export const MISSIONS = {
  beacons: { name: 'Beacons', first: true, text: 'Activate 3 beacons.', goal: 'Beacons', done: 'Beacon' },
  sabotage: { name: 'Sabotage', first: true, text: 'Destroy 3 generators.', goal: 'Generators', done: 'Generator' },
  rescue: { name: 'Rescue', first: true, text: 'Pick up 3 pods and take them to the shuttle. If you are hit, you drop one.', goal: 'Rescued', done: 'Rescue' },
  relay: { name: 'Transmission', text: 'Stay inside the circle of 3 antennas until they finish.', goal: 'Antennas', done: 'Antenna' },
  hunt: { name: 'Hunt', text: 'Take down 3 enemy aces. Each one carries a chest.', goal: 'Aces', done: 'Ace' },
  escort: { name: 'Escort', text: 'Stay with the freighter until the gate. It will not move without you.', goal: 'Legs', done: 'Leg' },
  defend: { name: 'Defense', text: 'Defend 3 repeaters. Hold next to each one until it charges.', goal: 'Repeaters', done: 'Repeater' },
  harvest: { name: 'Harvest', first: true, text: 'Destroy enemies inside the circle of 3 probes.', goal: 'Probes', done: 'Probe' },
  courier: { name: 'Interception', text: 'Take down 3 couriers. They run as soon as they see you.', goal: 'Couriers', done: 'Courier' },
  charge: { name: 'Unstable Cargo', text: 'Take 3 charges to the shuttle, one at a time, before they blow.', goal: 'Charges', done: 'Charge' },
  rifts: { name: 'Rifts', text: 'Close 3 Veil rifts. They only take damage while open.', goal: 'Rifts', done: 'Rift' },
};
export const ACES = ['Red Fang', 'The Widow', 'Nameless', 'Old Iron', 'Three Moons', 'Southpaw'];

// Things that happen on the way, one at a time. `life`: seconds. `odds`: weight by region. `good`: it helps the ship.
export const EVENTS = {
  swarm: { name: 'Swarm', text: 'They cross the screen. Find the gap.', life: 9, odds: [3, 3, 3, 3] },
  ring: { name: 'Encircled', text: 'They surround you. Break out.', life: 9, odds: [2, 3, 3, 3] },
  meteors: { name: 'Meteor Shower', text: 'Get out of the circles. They hit enemies too.', life: 13, odds: [1, 4, 0, 1] },
  barrage: { name: 'Orbital Fire', text: 'Get off the marked lines.', life: 11, odds: [2, 2, 0, 2] },
  acid: { name: 'Gastric Juices', text: 'The Star-Eater tries to digest you.', life: 13, odds: [0, 0, 5, 0] },
  storm: { name: 'Ion Storm', text: 'Shields do not recharge. Keep moving.', life: 15, odds: [0, 1, 1, 4] },
  blackout: { name: 'Blackout', text: 'You only see what glows.', life: 16, odds: [3, 1, 1, 1] },
  convoy: { name: 'Convoy', text: 'Three freighters full of credits. All three give a chest.', life: 22, odds: [2, 2, 1, 1], good: true },
  allies: { name: 'Reinforcements', text: 'Two allied fighters cover you.', life: 24, odds: [1, 1.5, 1.5, 1.5], good: true },
  well: { name: 'Gravity Well', text: 'It swallows everything near it. Drag them in, and get away before it bursts.', life: 14, odds: [1.5, 2, 1, 2] },
  ace: { name: 'Rival Ace', text: 'Another Veilfarer wants your cargo. Bring it down for a chest.', life: 32, odds: [1.6, 1.6, 1, 1.6] },
  drop: { name: 'Supply Drop', text: 'Three pods. Reach them before they burn up.', life: 20, odds: [1.5, 1.5, 1.5, 1.5], good: true },
  fever: { name: 'Crystal Tide', text: 'Double experience, and more of them coming.', life: 16, odds: [2, 2, 2, 2], good: true },
};
