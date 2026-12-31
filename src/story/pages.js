// What the ship's log says at the beginning of each chapter. Between `~`, what is crossed out; between `*`, what the other one of the two writes over it; between `#`, Fourteen's. ¹, ² and ³ call the notes below, that are Fourteen's too.
// A page: { rows, notes }. `q`: { me, mate, who, crew, S }, the two names, who the player is, the names of those aboard and the story.
import { other } from './cast.js';
import { tr } from '../lang/index.js';
const time = (more = '') => tr('Time: 14:27.') + more, crew = q => tr('Crew: {crew}.', q);
// How they get on shows in the first line: with the two of them angry, nobody takes the trouble of correcting it.
const cold = (S, n) => S && (S.ties[other(S.me)] || 0) <= n;
const captain = (q, clean) => tr(clean ? "SHIP'S LOG. Captain {me} Marrow." : "SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.", q);
const far = S => S.flags.years === 'told' ? tr('a hundred and three years') : S.flags.years === 'hidden' ? tr('~103~ pending confirmation') : '________';
export const PAGES = {
  1: q => ({ rows: [captain(q), tr('Cargo: one box. Sender: blank. Recipient: blank.'), tr(q.who === 'hero' ? 'Paid up front, which ~is great~ *worries me.*' : 'Paid up front, which ~worries me~ *is great.*')] }),
  2: q => ({ rows: [captain(q), tr('Time: 14:27. ~Still.~ *Again.*'), tr('Crew: two. Cargo: one box, ~one robot.~'), tr('#CREW: THREE. I COUNTED.#')] }),
  3: q => ({
    rows: [captain(q), time('¹'), crew(q) + '²', tr('Cargo: one box. It purrs.'), tr('Destination: home. Distance: {far}', { far: '________' }) + ' ³'],
    notes: [tr('I have proposed that we stop writing down the time. They told me that it gets written down in case it changes.'), tr('I counted twice. The first time I was one short, and it was me.'), tr('The form asks for the distance. I said so at the table, and everybody started talking about the food.')],
  }),
  4: q => ({
    rows: [captain(q), time(), tr('Crew: {crew}, and one more.', q) + '¹', tr('Cargo: one box. ~It purrs.~ It coughs.'), tr('Destination: home. Distance: {far}', { far: far(q.S) }) + ' ³', tr('Do not throw away the cup.') + '²'],
    notes: [tr('I have counted. There is not one more.'), tr('This page was written already when I went to write it. It is my handwriting. I had done it very well, so I left it.'),
      q.S.flags.years === 'told' ? tr('{me} wrote it by hand. I asked whether I should make a clean copy, and I was told no.', q) : q.S.flags.years === 'hidden' ? tr('I crossed it out myself. It is the first time that I cross out something that is true. I looked for a form for that, and I looked for quite a while.') : tr('Four people have come to look at the gap. None of them asked. All of them said good night, and it is not night.')],
  }),
  4.5: q => ({
    rows: [captain(q), time(), tr('Fault: none. It does not start.') + '¹', tr('Fuel: it does not use any.') + '²'],
    notes: [tr('I looked up in the manual what to do when it does not start and there is no fault. It says "wait." It does not say what for.'), tr('That is what we all thought about the box. It is just that it had never run out on us.')],
  }),
  5: q => ({
    rows: [captain(q, cold(q.S, -2)), time(), tr('Gates: ~four~ three.') + '¹', crew(q) + '²'],
    notes: [tr('There is a line on the pearl now. Lisa says that it is normal. She says it looking somewhere else.'), tr('They asked me whether it bores me to always count the same people. I told them that it is the good part.'), ...cold(q.S, -2) ? [tr('Nobody corrected the name today. I left the page open all night, just in case.')] : []],
  }),
  6: q => ({
    rows: [captain(q), time(), tr('Gates: ~three~ two.'), crew(q), tr('Informant: unknown. Tall. In a costume.') + '¹'],
    notes: [tr('I have been asked not to add anything. I add that I have been asked.'), ...q.S.flags.index === 'whole' ? [tr('Somebody has consulted the archive from outside. They asked for one card only. Number thirty-two.')] : []],
  }),
  7: q => ({
    rows: [captain(q, cold(q.S, -2)) + (cold(q.S, -2) ? '²' : ''), time(), tr('Gates: ~two~ one.'), tr('Destination: ~home~ inside.'), tr('Place: the esophagus.') + '¹'],
    notes: [tr('I asked. They told me to put "a place," period. There is no place called "a place, period."'), ...cold(q.S, -2) ? [tr('Nobody has corrected this line. I waited.')] : []],
  }),
  8: q => ({
    rows: [captain(q, cold(q.S, -1)), tr('Time: 14:26.') + '¹', tr('Gates: none. It was this one.'), tr('Destination: to be decided.'), tr('Crew: everyone.') + '²'],
    notes: [tr('I tapped the clock a few times. It is working.'), tr('I have not counted them.'), ...cold(q.S, -1) ? [tr('I crossed out a name myself, in case it helped. I have been asked not to do it again. By both of them.')] : []],
  }),
};
