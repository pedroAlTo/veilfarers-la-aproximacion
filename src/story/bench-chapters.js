// The talks of the bench of Tikka that belong to one chapter, once each in a story; the ones of always (story/bench.js) come in between. How it is written: script.js.
// `on`: in which chapters it can come up. `awake`: with her aboard, or dreaming. `how`: 'lost' or 'across', if only then. `when`: what must have happened.
import { script } from './script.js';
const T = script(`
# years
juno: What year is it with you?
tikka: Two. And with you?
juno: We haven't got one. We missed it.
tikka flirtation: Bring me that wing, hull. *You* haven't changed a bit, eh? I wouldn't give you a year.
kai: A hundred and three.
tikka embarrassment: …Two. I said two. Millimeters.
# told
tikka flirtation: A hundred and three, engine? Who would have thought. You ought to be in a display case.
[A3]
kai: Odile said the same thing.
tikka: Odile meant the price.
[else]
kai: Bram saluted it.
tikka: Good. It earned that.
[end]
# hidden
tikka: When we get back we stop at my bench, and I'll finish all of this properly. I have the good wrench there.
juno: Tikka.
tikka: What?
juno sadness: …Thanks. That's all.
# sameday
tikka: You again. And the same things broken.
juno: It's always the same day over there.
tikka flirtation: Did you hear that, hull? Every day, the first date. Don't look at me like that, I get lost.
kai: Lost in what?
tikka embarrassment: …Threads. You have to count them. I get lost.
# plate
* She says nothing to the engine today. Hask leaves a plate on top of the toolbox.
tikka sadness: I haven't earned it.
hask: I did not ask.
* He doesn't know. She doesn't touch it until he has gone.
# thump
lisa: You give it a thump there, and it starts. …Oh, no. That was the other one.
tikka surprise: You used to *thump* it?
lisa: Once. Every day at ten.
tikka fury: Don't listen to her, engine. Nobody here is going to do that to you.
# wet
tikka: You're wet.
kai: We're going to look for a pearl.
tikka: How big?
* {K} closes his fist. Tikka measures it with two fingers, as if it were a bolt.
tikka flirtation: Did you hear that, engine? They're bringing you company. Hold still, I'm going to make some room.
juno: What's she doing?
tikka embarrassment: Filing. I'm filing. Have you had dinner?
# alone
tikka: It doesn't need anything else. It runs on its own.
kai: And aren't you happy?
tikka: Very.
* She keeps her hand on top of the engine for a while. She says nothing to it.
# lamp
tikka: You've changed the light.
kai: The left one. It had burned out.
tikka flirtation: Ooh, hull. With both of them on. It'll go to your head.
juno: It was like that since the dock. It took somebody to tell us.
tikka: A good friend.
* The two of them look at each other. That word hadn't occurred to them.
# seven
eventide: Yes, it's the seven.
* Tikka looks at the wrench in her hand. It is the seven. She hadn't asked for it yet.
tikka flirtation: Don't get jealous, engine.
# missing
tikka: There's a part missing here. The good one.
kai: We gave it away.
tikka: Who to?
kai: We don't know what he's called.
tikka sadness: It's all right, hull. I'm missing half a ship too, and look at me.
# lampman
varga: Permission to hold the lamp.
tikka: Higher.
* He holds it for three hours. Nobody has told him that it's done. He knows, and he goes on.
# pump
tikka flirtation: Oh, how tight this is. Who did you up so tight?
nyx: Me. Turn it the other way.
tikka: …You've been unfaithful to me.
# bolt
tikka: There's been a row in here. This bolt was put in by somebody who didn't know how. With a lot of strength. He stripped it. Oh, you poor thing. The way that man tightened you.
kai embarrassment: He was nineteen.
tikka flirtation: He was nineteen, he says.
# weather
tikka: Are you being serious too? Come here. Somebody shouted at this one, and it shut. You mustn't force it. You talk to it about something else.
juno: About what?
tikka: The weather.
# places
* The bench is clean, for the first time. There are two mugs where they always sit down.
tikka: I don't know who you are. But you always come. And you always come together.
juno: How do you know it's "always," if you don't remember?
* Tikka points at the floor. In front of the bench there are two worn places.
tikka: Because of that.
# oncemore
tikka: You've run so far. You don't have to run anymore.
* She has her forehead against the plate.
tikka: Well. Once more.
`);
export const TALKS = [
  { id: 'years', on: [4], when: S => S.flags.years }, { id: 'told', on: [4], awake: true, when: S => S.flags.years === 'told' }, { id: 'hidden', on: [4], awake: true, when: S => S.flags.years === 'hidden' },
  { id: 'sameday', on: [4], how: 'lost' }, { id: 'plate', on: [4.5], awake: true, when: S => S.has('kryx') }, { id: 'thump', on: [4, 4.5, 5], awake: true, when: S => S.has('lisa-park') },
  { id: 'wet', on: [4.5], how: 'lost' }, { id: 'alone', on: [5], awake: true }, { id: 'lamp', on: [6] }, { id: 'seven', on: [5, 6, 7], awake: true, when: S => S.has('ethereal') },
  { id: 'missing', on: [7], when: S => S.flags.varga === 'paid' }, { id: 'lampman', on: [6, 7], awake: true, when: S => S.has('volkov') }, { id: 'pump', on: [7, 8], awake: true, when: S => S.has('nyx') },
  { id: 'bolt', on: [7, 8], when: S => S.flags.fight }, { id: 'weather', on: [7, 8], awake: true, when: S => S.flags.fight }, { id: 'places', on: [8] }, { id: 'oncemore', on: [8], awake: true },
];
export const BENCH_TALKS = T;
// The next one that fits, or null.
export function ownTalk(S, how) { const awake = S.has('kryllian'), q = TALKS.find(o => o.on.includes(S.chapter) && !!o.awake === awake && (!o.how || o.how === how) && !S.visits?.['own-' + o.id] && (!o.when || o.when(S))); return q ? { key: 'own-' + q.id, lines: T[q.id].lines } : null; }
