// The ways to play: how hard a run is, and the Classic mode.
// Hard and Extreme open for each region once it has been beaten one step below. `foes`: how much harder the enemies hit. `hold`: how much more they hold. `threat`: how much faster the threat rises. `walls`: whether touching a wall hurts.
export const DARES = [
  { id: 'normal', name: 'Normal', text: 'Walls only push you back.', foes: 1, hold: .85, threat: 1, walls: false },
  { id: 'hard', name: 'Hard', text: 'Walls hurt. Enemies hit 50% harder and hold 75% more. The threat rises 50% faster.', foes: 1.5, hold: 1.5, threat: 1.5, walls: true },
  { id: 'extreme', name: 'Extreme', text: 'Walls hurt. Enemies hit twice as hard and hold more than twice as much. The threat rises twice as fast.', foes: 2, hold: 2, threat: 2, walls: true },
];
// The Classic mode: the sixteen side-scrolling stages in a row, one hit for each ship, and points.
export const CLASSIC = {
  // The way, by the `id` of THEMES. What asks for more hands goes last.
  order: ['01', '02', 'choir', '13', '07', '03', 'trench', '08', '04', '09', '06', '05', 'craw', '12', '10', '11'], ships: 3, most: 9,
  // What the ship picks up is kept to the end, so its enemies go on from where those of the stage before were. For each stage, how much they hold where it starts; the next number is where it ends. `hard`: the same for its bosses.
  tough: [1.4, 3.4, 5.4, 7, 8.3, 9.4, 10.4, 11.3, 12.2, 13, 13.8, 14.6, 15.4, 16.2, 17, 17.8, 18.6], hard: [1, 1.7, 2.4, 3, 3.5, 3.9, 4.3, 4.6, 4.9, 5.2, 5.5, 5.8, 6.1, 6.4, 6.7, 7], shots: .035, // and what their shots gain in speed with each stage
  coil: .18, // how much sooner the charged shot is full with each capacitor
  // What the badges bring, by turns. A `life` is one more ship here. As nothing is lost on the way, from the second stage on only one of each `spare` is a badge, and the others leave ingots.
  bag: ['gun', 'missile', 'gun', 'option', 'shield', 'gun', 'missile', 'speed', 'gun', 'barrier', 'missile', 'gun', 'life', 'gun', 'missile', 'option', 'gun', 'coil', 'missile', 'gun', 'shield', 'missile'], spare: 2,
  // Points. `foe`: for each point of life of what falls, as its table says (FLIERS). `squad`: a whole one; each one also raises the multiplier, up to `chain`, and losing a ship puts it back to one.
  // `badge`: each one, and `spare` when it has nothing left to give. `boss`: and `deeper`, more for each stage. `clear`: at the end of a stage, for each ship left; `whole`: with none lost in it.
  points: { foe: 6, least: 50, squad: 1000, chain: 8, badge: 500, spare: 5000, credit: 250, boss: 50000, deeper: 10000, clear: 5000, whole: 30000 },
  places: 10, // of the ranking
};
