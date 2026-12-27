// The secret rooms: what no map shows until a wall that breaks has been broken. Nothing of what the region asks for is ever in them.
// `sides`: chances that there is one over the arena, and one under it. `holds`: how often each thing is at the end. `rooms`: chances of a second room and of a third.
// `blind`: how many of the walls that lead in look like any other wall until something hits them; the rest show their cracks. Those between two rooms always show them.
// `boss`: only from this leg on. `prize`: what waits at the end of one, two and three rooms.
export const SECRET = { sides: [.6, .45], holds: { chest: .5, ship: .17, portal: .15, boss: .18 }, rooms: [.65, .5], blind: .4, boss: 1, prize: [['relic'], ['relic', 'chest'], ['jewel', 'chest']], spoils: 'jewel', cores: 3 };
// Who may be waiting in one: the bosses of other regions whose body needs no hall of its own.
export const LURKERS = ['goliath', 'colossus', 'kraken', 'titan', 'quartz', 'sentinel', 'engine'];
// The ships that are only there, and what opened them before: whoever had them keeps them.
export const HIDDEN = { phantom: 8, amaranth: 20, dynamo: 40 };
