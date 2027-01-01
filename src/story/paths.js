// What the player has decided, in order, to be looked at on the pause as a tree. Only what is already behind: nothing here says what is still to come, what each thing brought or whether it was right.
// A branch is [value, words]. `asked`: who was there. `rare`: a branch that nobody has told the player about, so it is a question mark until it is taken.
import { other } from './cast.js';
import { tr } from '../lang/index.js';
export const CHAPTERS = { 1: ['One', 'One Box'], 2: ['Two', 'Dead Reckoning'], 3: ['Three', 'A Name for It'], 4: ['Four', 'Day One'], 4.5: ['Four and a Half', 'Fumes'], 5: ['Five', 'The Signature'], 6: ['Six', 'A Favor'], 7: ['Seven', 'Two Chairs'], 8: ['Eight', '14:26'] };
export const chapters = () => Object.keys(CHAPTERS).map(Number).sort((a, b) => a - b);
// «Chapter Three», and its title.
export const headOf = n => [tr('Chapter {n}', { n: CHAPTERS[n][0] }), CHAPTERS[n][1]];
const CALL = () => [[true, tr('Picked up')], [false, tr('Let it ring')]], quiet = () => tr('Said nothing');
const STEPS = [
  { id: 'box', chapter: 1, hour: '14:02', title: () => tr('Who signs'), asked: 'synthetic', took: S => S.flags.box, ways: S => [...[S.me, other(S.me)].map(w => [w, S.names[w] + ' Marrow']), ['captain', quiet()]] },
  { id: 'hask', chapter: 1, hour: '14:11', title: () => tr('A call from Hask'), asked: 'kryx-holo', took: S => S.flags.hask ?? (S.missed ? false : undefined), ways: CALL },
  { id: 'dock', chapter: 1, hour: '14:19', title: () => tr('Two calls for help'), asked: 'captain-holo', took: S => S.flags.dock, ways: () => [['shuttle', tr('Shuttle Nine')], ['repeater', tr('The repeater')], ['neither', tr('Neither')]], rare: 'neither' },
  { id: 'route', chapter: 1, hour: '14:27', title: () => tr('Two portals'), asked: 'contact-holo', took: S => S.route, ways: () => [['belt', tr('The belt')], ['graveyard', tr('The graveyard')]] },
  { id: 'lamp', chapter: 2, hour: '14:27', title: () => tr('The light'), asked: 'static', took: S => S.flags.lamp, ways: () => [['broken', tr('Broke it')], ['left', tr('Left it on')]] },
  { id: 'deal', chapter: 2, hour: '14:27', title: () => tr('Corvane asks how'), asked: 'corsair-holo', took: S => S.flags.deal, ways: () => [['truth', tr('The truth')], ['lie', tr('A lie')], ['silence', quiet()]] },
  { id: 'echo', chapter: 2, hour: '14:27', title: () => tr('An open line'), asked: 'devourer-holo', took: S => S.flags.echo, ways: CALL },
  { id: 'next', chapter: 2, hour: '14:27', title: () => tr('Two portals'), asked: 'static', took: S => S.ways[3] || S.next && (S.next === 'hive' ? 'A' : 'B'), ways: () => [['A', tr('Seed carrier')], ['B', tr('Rescue cutter')]] },
  { id: 'hive', chapter: 3, hour: '14:27', title: () => tr('Those who sleep in wax'), asked: 'bloomstrider', took: S => S.flags.hive, ways: () => [['broken', tr('Opened the capsules')], ['left', tr('Left the queen with them')]] },
  { id: 'crystal', chapter: 3, hour: '14:27', title: () => tr('The last conversations'), asked: 'joric', took: S => S.flags.crystal, ways: () => [['broken', tr('Broke it')], ['left', tr('Left them talking')]] },
  { id: 'years', chapter: 3, hour: '14:27', title: () => tr('A hundred and three'), asked: 'synthetic', took: S => S.flags.years, ways: () => [['told', tr('Wrote it down')], ['hidden', tr('Hid it')], ['quiet', quiet()]] },
  { id: 'line3', chapter: 3, hour: '14:27', title: () => tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line3, ways: CALL },
  { id: 'unsaid', chapter: 4, hour: '11:40', title: () => tr('What was said last night'), asked: 'other', took: S => S.flags.unsaid, ways: () => [['asked', tr('Asked')], ['left', tr('Let it be')], ['quiet', quiet()]] },
  { id: 'line4', chapter: 4, hour: '14:27', title: () => tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line4, ways: CALL },
  { id: 'petition', chapter: 4, hour: '18:50', title: S => S.ways[2] === 'B' ? tr('What Ivo asks for') : tr('What Hask asks for'), asked: S => S.ways[2] === 'B' ? 'pilot' : 'kryx', took: S => S.flags.petition, ways: () => [['went', tr('Went for them')], ['stayed', tr('Did not go')]] },
  { id: 'cousin', chapter: 4, hour: '23:31', title: () => tr('The box of the Prosperity'), asked: 'lisa-park', took: S => S.flags.cousin, ways: () => [['plugged', tr('Plugged it in')], ['left', tr('Left it alone')]] },
  { id: 'beacon', chapter: 4.5, hour: '14:27', title: () => tr('Two credits'), asked: 'contact-holo', took: S => S.flags.beacon, ways: () => [['picked', tr('Went down for it')], ['left', tr('Left it calling')]] },
  { id: 'fifth', chapter: 4.5, hour: '14:27', title: () => tr('Two portals'), asked: 'static', took: S => S.ways[5], ways: () => [['A', tr('Floating archive')], ['B', tr('Garden in orbit')]] },
  { id: 'signature', chapter: 5, hour: '14:27', title: () => tr('Whose signature it is'), asked: 'synthetic', took: S => S.ways[5] === 'A' ? S.flags.signature : undefined, ways: S => [['blamed', tr("Somebody else's")], ['shared', tr('Both of ours')], ['quiet', quiet()]] },
  { id: 'index', chapter: 5, hour: '14:27', title: () => tr('The index'), asked: 'contact-holo', took: S => S.flags.index, ways: () => [['burned', tr('Burned it')], ['whole', tr('Left it whole')]] },
  { id: 'promise', chapter: 5, hour: '14:27', title: () => tr('A door, further on'), asked: 'thornbind-holo', took: S => S.flags.promise, ways: () => [['yes', tr('Promised to close it')], ['no', tr('Refused')], ['quiet', quiet()]] },
  { id: 'whoami', chapter: 5, hour: '14:27', title: () => tr('A question he owes'), asked: 'contact-holo', took: S => S.flags.whoami, ways: () => [['asked', tr('Asked it')], ['no', tr('Kept it')], ['quiet', quiet()]] },
  { id: 'line5', chapter: 5, hour: '14:27', title: () => tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line5, ways: CALL },
  { id: 'sixth', chapter: 5, hour: '14:27', title: () => tr('Two portals'), asked: 'static', took: S => S.ways[6], ways: () => [['A', tr('A very polite beacon')], ['B', tr('A favor')]] },
  { id: 'varga', chapter: 6, hour: '14:27', title: () => tr('A hundred and twelve'), asked: 'solari', took: S => S.flags.varga, ways: () => [['paid', tr('Gave the best thing on board')], ['kept', tr('Kept it')]] },
  { id: 'beam', chapter: 6, hour: '14:27', title: () => tr('Somebody is home'), asked: 'static', took: S => S.flags.beam, ways: () => [['off', tr('Turned it off')], ['on', tr('Left it on')]] },
  { id: 'capsule', chapter: 6, hour: '14:27', title: () => tr('It is not for you'), asked: 'contact-holo', took: S => S.flags.capsule, ways: () => [['open', tr('Opened it')], ['shut', tr('Did not look')]] },
  { id: 'row', chapter: 6, hour: '14:27', title: () => tr('Over the intercom'), asked: 'synthetic', took: S => S.flags.row, ways: () => [['truth', tr('Said their own')], ['cover', tr('Changed the subject')], ['on', tr('Let it go on')]] },
  { id: 'line6', chapter: 6, hour: '14:27', title: () => tr('At dinner time'), asked: 'devourer-holo', took: S => S.flags.line6, ways: CALL },
  { id: 'signed', chapter: 7, hour: '14:27', title: () => tr('Whose signature it is'), asked: 'synthetic', took: S => S.ways[5] === 'B' ? S.flags.signature : undefined, ways: () => [['blamed', tr("Somebody else's")], ['shared', tr('Both of ours')], ['quiet', quiet()]] },
  { id: 'fight', chapter: 7, hour: '14:27', title: () => tr('What gets said'), asked: 'other', took: S => S.flags.fight, ways: () => [['struck', tr('Said the worst thing')], ['yield', tr('Took it')], ['quiet', quiet()]] },
  { id: 'pods', chapter: 7, hour: '14:27', title: () => tr('Eleven lights'), asked: 'corsair-holo', took: S => S.flags.pods, ways: () => [['picked', tr('Went for the capsules')], ['chase', tr('Went after Corvane')]] },
  { id: 'thirtytwo', chapter: 7, hour: '14:27', title: () => tr('The other thirty-two'), asked: 'corsair', took: S => S.flags.thirtytwo, ways: () => [['up', tr('Woke them')], ['left', tr('Left them asleep')]] },
  { id: 'heart', chapter: 7, hour: '14:27', title: () => tr('The way out'), asked: 'other', took: S => S.flags.heart, ways: () => [['left', tr('Left it beating')], ['killed', tr('Stopped it')]] },
  { id: 'line7', chapter: 7, hour: '14:27', title: () => tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line7, ways: CALL },
  { id: 'callback', chapter: 8, hour: '14:26', title: () => tr('A call to Hask'), asked: 'kryx-holo', took: S => S.flags.callback, ways: () => [[true, tr('Called him')], [false, tr('Did not call')]] },
  { id: 'door', chapter: 8, hour: '14:26', title: () => tr('Two doors'), asked: 'other', took: S => S.flags.door, ways: () => [['sound', tr('The one that sounds')], ['silent', tr('The one that does not')]] },
];
const faceFor = (S, a) => typeof a === 'function' ? a(S) : a === 'other' ? other(S.me) : a;
export const choices = S => STEPS.flatMap(q => { const took = q.took(S); return took == null ? [] : [{ ...q, took, title: q.title(S), asked: faceFor(S, q.asked), ways: q.ways(S) }]; });
export const paths = S => choices(S).map(({ id, chapter, hour, title, asked, took, rare, ways }) => ({ id, chapter, hour, title, asked, ways: ways.map(([v, say]) => ({ say: v === rare && v !== took ? null : say, on: v === took })) }));
