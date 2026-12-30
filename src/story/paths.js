// What the player has decided, in order, to be looked at on the pause as a tree. Only what is already behind: nothing here says what is still to come, what each thing brought or whether it was right.
// A branch is [value, words]. `asked`: who was there. `rare`: a branch that nobody has told the player about, so it is a question mark until it is taken.
import { other } from './cast.js';
export const CHAPTERS = [['One', 'One Box'], ['Two', 'Dead Reckoning']];
const CALL = [[true, 'Picked up'], [false, 'Let it ring']], QUIET = 'Said nothing';
const STEPS = [
  { id: 'box', chapter: 1, hour: '14:02', title: 'Who signs', asked: 'synthetic', took: S => S.flags.box, ways: S => [...[S.me, other(S.me)].map(w => [w, S.names[w] + ' Marrow']), ['captain', QUIET]] },
  { id: 'hask', chapter: 1, hour: '14:11', title: 'A call from Hask', asked: 'kryx-holo', took: S => S.flags.hask ? true : S.missed ? false : undefined, ways: () => CALL },
  { id: 'dock', chapter: 1, hour: '14:19', title: 'Two calls for help', asked: 'captain-holo', took: S => S.flags.dock, ways: () => [['shuttle', 'Shuttle Nine'], ['repeater', 'The repeater'], ['neither', 'Neither']], rare: 'neither' },
  { id: 'route', chapter: 1, hour: '14:27', title: 'Two portals', asked: 'contact-holo', took: S => S.route, ways: () => [['belt', 'The belt'], ['graveyard', 'The graveyard']] },
  { id: 'lamp', chapter: 2, hour: '14:27', title: 'The light', asked: 'static', took: S => S.flags.lamp, ways: () => [['broken', 'Broke it'], ['left', 'Left it on']] },
  { id: 'deal', chapter: 2, hour: '14:27', title: 'Corvane asks how', asked: 'corsair-holo', took: S => S.flags.deal, ways: () => [['truth', 'The truth'], ['lie', 'A lie'], ['silence', QUIET]] },
  { id: 'echo', chapter: 2, hour: '14:27', title: 'An open line', asked: 'devourer-holo', took: S => S.flags.echo, ways: () => CALL },
  { id: 'next', chapter: 2, hour: '14:27', title: 'Two portals', asked: 'static', took: S => S.next, ways: () => [['hive', 'Seed carrier'], ['hollow', 'Rescue cutter']] },
];
export const paths = S => STEPS.flatMap(q => { const took = q.took(S); return took == null ? [] : [{ id: q.id, chapter: q.chapter, hour: q.hour, title: q.title, asked: q.asked, ways: q.ways(S).map(([v, say]) => ({ say: v === q.rare && v !== took ? null : say, on: v === took })) }]; });
