// The workshop of the story: Tikka's bench. It opens when the ship is lost and between one region and the next, and it is paid with gate tokens, which only exist in the story.
// What is bought there stays for every run of the story, on top of what the other workshop gives: its names, words and pictures are those of PERKS.
// Each one: how many levels, and what the first one costs. Every level after it costs `BENCH_RISE` more of the same.
export const BENCH = { hull: [5, 5], armour: [2, 10], shield: [1, 24], regen: [2, 11], damage: [5, 6], haste: [5, 6], crit: [3, 6], area: [3, 5], speed: [3, 6], magnet: [3, 4], learn: [4, 6], luck: [2, 11] }, BENCH_RISE = .6;
// The weapons that the way opens in the other modes, one by one. What each one costs, by its Mark.
export const ARMS_COST = [0, 0, 8, 12, 18];
// Where the tokens come from. In the story everything that leaves cores leaves the same tokens; besides, any enemy may carry one (`odds`), and so does each thing that is done for somebody.
export const TOKENS = { odds: .012, step: 4, mission: 7 };
