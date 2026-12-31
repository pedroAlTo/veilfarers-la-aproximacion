// What comes after any of the three endings: the log goes on by itself, a page for each thing that was decided, and then whoever got to the hearts. The Spanish that it comes from: docs/propuestas/guion-finales.md.
// One page on each line: year | what has to be so (as in script.js) | the region behind it | the words. The year may be empty.
import { cond, WHO } from './script.js';
import { STAGE } from '../data/index.js';
const pages = (id, text) => {
  const out = text.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [year, when, place, ...rest] = l.split('|').map(t => t.trim()); if (!rest.length || place && !(place in STAGE)) throw new Error('page? ' + l); return { year: year && +year, when: when ? cond(when) : () => true, place, text: rest.join('|') }; });
  Object.defineProperty(out, 'texts', { value: out.map(q => [id, 'note', '', q.text]) }); return out;
};
export const YEARS = pages('years', `
1 | hask | belt | Hask puts out two plates. Then, one more. He has sat down.
1 | !hask | belt | Hask puts out two plates. He has written our number on the wall, in case we forget that he has a phone.
40 | box=hero | threshold | A historian maintains that the signature belongs to a nine-year-old child.
40 | box=heroine | threshold | A historian writes "Marow." A letter arrives.
40 | box=captain | threshold | A historian concludes that it was nobody. Fourteen requests a hearing.
8 | dock=shuttle | threshold | Forty-one people rent a restaurant. There is one chair too many. They don't know who to invite.
1 | dock=repeater | threshold | Six hundred ships come back, pushing and shoving. They all say the same thing: "We were warned."
1 | dock=neither | threshold | No assistance was rendered. *There was a box for this.*
2 | lamp=broken | graveyard | Somebody goes past a tower that has gone dark. Doesn't stop. Gets home.
5 | lamp=left | graveyard | There is a town around a light. It is forty ships tied together with rope. They call it The Left.
12 | deal=truth | graveyard | A drawing turns up: how to hold a door. It is very well done.
27 | deal=lie | graveyard | Perrin, stoker, comes out of a door. He asks what time it is. He is given three different answers.
11 | hive=broken | hive | Of the ones who got out, nine got somewhere. They write to each other.
103 | hive=left | hive | There are fourteen cells still full. Somebody goes on feeding them.
88 | crystal=broken | hollow | In a barracks they read out a list every year. "The one with the bread. The one who was out late. The one with you-hang-up. And the other one."
100 | crystal=left | hollow | Somebody hears in the ice that there's cake in the fridge. Goes to look. There isn't. Bakes one.
60 | years=told | storm | "They told us before dinner." It gets told with a laugh.
60 | years=hidden | storm | "It was a very quiet dinner." It doesn't get told with a laugh.
103 | cousin=left | storm | Somebody walks up to the door of the *Prosperity*. Lisa opens it before they can knock. It isn't out of habit: she heard footsteps. *Day 179.*
103 | cousin=plugged | storm | Somebody finds a notebook. It ends on day 178.
1 | petition=went receipt=hask | slipstream | Seven plates. Dirty.
6 | petition=went receipt=ivo | slipstream | Two racers cross the line at the same time. They are still arguing about who pays.
1 | petition=stayed | slipstream | There is a receipt on a table, in an empty ship. "Kindly do not lose it."
3 | index=burned | datavault | A ship gets lost two days from home. Then another one.
103 | index=burned | datavault | There are forty-one places that still don't appear anywhere.
3 | index=whole | datavault | A ship finds its route on shelf nine. Then a thousand do.
71 | index=whole | datavault | Somebody visits place thirty-two. *It is not on file whether they called first.*
1 | flower | garden | There is a gap in the fence of the garden. On the inside, somebody has put a bench.
1 | B5 !flower | garden | The garden is closed. There are new knuckle marks on the door. They are on the inside.
41 | varga=paid | temple | A diplomat asks for the floor and reads article forty out loud. They take away his epaulettes.
75 | varga=paid | temple | A little tag arrives at House Volkov, with a note. "End of the deposit." There are two hundred and thirteen left.
76 | varga=paid | temple | There are a hundred and ninety left.
41 | varga=kept | temple | A diplomat reads article forty out loud. They take away his epaulettes. He goes back to the temple. There is a jacket of his on hook one hundred and twelve.
104 | beam=on | temple | A fourth one has come. They have stayed.
104 | beam=off | temple | The chamberlain says that nobody is home. He says it once an hour.
0 | capsule=open | reef | A very famous messenger turns down a job. She says that it's warm.
103 | capsule=shut | reef | In a house with a line for the bathroom, somebody sits down in the varnished chair. She says that it's sticky.
1 | thirtytwo=left | graveyard | In Red Wake there are thirty-two hulls in the dark. In one of them somebody has made tea. There are two cups.
1 | thirtytwo=up | graveyard | Corvane does the dishes. He counts them. He makes it thirty-three.
20 | heart=left | eater | A ship hears something coughing in the dark. Inside there is a light on, a telephone, and a chair that nobody has used.
20 | heart=killed | eater | Nobody goes that way anymore. The other way takes nine days longer.
101 | row=truth A3 A5 | garden | House Kurogane discontinues live fiber. Somebody had asked whose it was, out loud, in a meeting.
97 | row=truth B3 A5 | datavault | The record of the *Good Hour* is corrected: four hundred and eleven people. Next to it there is a name, of a girl who had a fever.
60 | row=truth A3 B5 | slipstream | A merchant answers a distress call in four seconds.
103 | row=truth B3 B5 | hollow | House Joric abolishes a form.
`);
// The last line of the log is always the same box.
export const INFORMANT = pages('informant', `
 | !whoami=asked | slipstream | Informant: unknown. Tall. In a costume.
 | whoami=asked | slipstream | Informant: ~███~.
 | whoami=asked | slipstream | I crossed it out myself. Not well enough.
71 | whoami=asked | slipstream | Somebody has lifted the ink with steam.
`);
// One Box: the notebook of whoever went home. Without footnotes, because Fourteen was not there.
export const JOURNAL = {
  heroine: pages('journal', `
1 | | threshold | Captain {J} Marrow.
 | | threshold | Nobody has crossed it out.
1 | | threshold | I've put the date again. In case somebody wants to correct it.
3 | | belt | I fix ships. Without the network they aren't going anywhere, but people want them fixed.
9 | | belt | Today I wrote "major" on an inspection. They got very angry. The ship didn't go out. They're all having dinner.
20 | | belt | I silenced an alarm by mistake. I sat down on the floor. I thought: forty seconds is nothing, {K}. A person doesn't even have time to wake up.
31 | | slipstream | I've stopped dyeing the streak. It's all of it now.
44 | | slipstream | I bought a cushion for the chair. Yes, I know.
52 | | slipstream | There are two chairs. I kept yours for you.
 | | slipstream | An R, gone over twice.
`),
  hero: pages('journal', `
1 | | threshold | Captain {K} Marrow!
 | | threshold | And smaller, underneath: It looks terrible when it isn't crossed out.
1 | | threshold | Hask keeps asking about you. I told him you're late.
4 | | belt | I carry people. Just around here, there isn't anything else. They all ask why I have an empty chair. I say it's reserved.
9 | | belt | I looked at a report twice. TWICE. I haven't told anybody. I'm telling you.
20 | | belt | They asked me to sign off on a minor fault. I asked how much. I asked *how much*, {J}!
31 | | slipstream | I told the nine-page joke wrong. It's better without the commas.
44 | | slipstream | The old girl won't start. I've got her in the garden. The kids play inside. I don't let them sit in the second chair. Sometimes I do.
52 | | slipstream | There are two chairs. I kept yours for you.
 | | slipstream | A boat, drawn next to it.
`),
};
// Whoever got to the hearts: a moment, and that is all. [who, gesture, words]
const LAST = [
  ['contact', 'fear', 'There is a question that you have never asked him. It is written on a piece of paper, folded, in the kitchen drawer. He has seen it. He hasn\'t opened it. That night he turns off the engine of his ship and crosses the forty meters.'],
  ['lisa', 'surprise', 'You make coffee for her. She takes it without looking. She stops. "What?" "Nothing. It\'s just that I didn\'t know you were going to make it for me."'],
  ['ivo', 'embarrassment', '"Last one to the door…" You get there at the same time. He is left without the rest of the sentence. It is the first time.'],
  ['hask', 'complicity', 'There are eight plates. He puts yours in the place next to his, which is a place now.'],
  ['linden', 'complicity', 'She doesn\'t say anything. The next morning there is a flower behind your ear, and nobody has put it there.'],
  ['caelis', 'embarrassment', '"You\'re nervous." "No." "One of us is." "It\'s you." "…Oh."'],
  ['setsu', 'embarrassment', 'She takes apart your alarm clock, the lamp and one boot. She doesn\'t find what she is looking for. She looks at you. "There are no plans for you," she says, and it sounds like the most beautiful thing she has ever said.'],
  ['imani', 'complicity', 'There is a form for this. It is forbidden. She fills it in by hand, in triplicate, in very clear handwriting, and eats the three copies.'],
];
export const HEARTS = LAST.map(([w, mood, text]) => ({ who: WHO[w], mood, text }));
// The rare one. Nothing announces it.
export const CHANNEL = pages('channel', `
1 | | hour | There is a closed channel that doesn't go anywhere. {J} opens it at night. She says how the day went. It isn't much.
2 | | hour | It was sunny today.
30 | | hour | My knee hurt today.
51 | | hour | Fine. You?
52 | | hour | …
53 | | hour | …
103 | | hour | "Fine?"
`);
export const AFTER = [YEARS, INFORMANT, JOURNAL.hero, JOURNAL.heroine, CHANNEL].flatMap(p => p.texts).concat(LAST.map(([, , text]) => ['last', 'note', '', text]));
// The pages of a run, in the order of the years.
const fit = (list, S) => list.filter(q => q.when(S));
export const yearsOf = S => fit(YEARS, S).map((q, i) => [q, i]).sort((a, b) => a[0].year - b[0].year || a[1] - b[1]).map(([q]) => q);
export const heartsOf = S => HEARTS.filter(q => (S.ties[q.who] || 0) >= 5);
// She answered every time that it called.
export const always = S => S.me === 'heroine' && ['echo', 'line3', 'line4', 'line5', 'line6', 'line7'].every(k => S.flags[k]);
// Everything between the ending and the credits.
export const pagesOf = S => [...yearsOf(S), ...fit(INFORMANT, S), ...heartsOf(S), ...(always(S) && S.done !== 'order' && (S.done === 'home' || S.flags.stays !== 'heroine') ? CHANNEL.map(q => ({ ...q, eyes: true })) : [])];
