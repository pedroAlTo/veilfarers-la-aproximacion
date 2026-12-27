// Chapter One, One Box. The script, with what each scene is for, is docs/propuestas/guion-capitulo-1.md.
// A line is [who, gesture, words]. {K} and {J} are the names of the two; {ME}, the one of the player.
//   { when, lines }: only if it is so. { ask }: what can be answered, and always that nothing is said. { act }: something that changes on the way.
//   `stop`: the run waits, and the player goes on with a button. Without it the words go by while flying.
// `S` is the state of the story (rules/tale.js), and its verbs `rel` and `board` are given by the rules.
const silent = [['synthetic', 'neutral', 'No answer. I will write "the captain".'], ['hero', 'laughter', "Ha! That's me."], ['heroine', 'boredom', 'That is nobody, {K}.']];
export const ONE = {
  dock: { stop: true, lines: [
    ['synthetic', 'neutral', 'Threshold Station, Dock Nine. State the name of the captain.'],
    ['hero', 'complicity', '{K} Marrow.'],
    ['heroine', 'boredom', '{J} Marrow.'],
    ['synthetic', 'neutral', 'The form has one box.'],
    ['heroine', 'neutral', 'Then write small.'],
    ['synthetic', 'neutral', 'The form does not write small.'],
    { ask: S => S.me === 'heroine' ? [
      { say: '{J} Marrow. Captain.', mood: 'neutral', act: S => { S.flags.box = 'heroine'; S.rel('hero', -1); }, lines: [['hero', 'sadness', 'Every time.'], ['heroine', 'complicity', "I'll let you honk the horn."]] },
      { say: "Put his name. He's practiced the signature since he was nine.", mood: 'complicity', act: S => { S.flags.box = 'hero'; S.rel('hero', 1); }, lines: [['hero', 'surprise', '…Really?'], ['heroine', 'boredom', 'Sign before I change my mind.']] },
      { act: S => { S.flags.box = 'captain'; }, lines: silent },
    ] : [
      { say: '{K} Marrow. Captain. I own the jacket.', mood: 'complicity', act: S => { S.flags.box = 'hero'; S.rel('heroine', -1); }, lines: [['heroine', 'boredom', 'You own a jacket.'], ['hero', 'complicity', 'It has stripes.']] },
      { say: "Put her name. She'd only correct mine.", mood: 'neutral', act: S => { S.flags.box = 'heroine'; S.rel('heroine', 1); }, lines: [['heroine', 'surprise', '…Thank you.'], ['heroine', 'complicity', 'It\'s "Marrow" with two Rs.']] },
      { act: S => { S.flags.box = 'captain'; }, lines: silent },
    ] },
    ['synthetic', 'neutral', 'Cargo, one crate. Sender, blank. Recipient, blank.'],
    ['hero', 'complicity', "That's what we said when they paid us."],
    ['heroine', 'boredom', 'That\'s what I said. You said "cool".'],
    ['synthetic', 'neutral', 'A blank crate requires a witness. This unit will board.'],
    { act: S => S.board('synthetic') },
    ['synthetic', 'neutral', 'This unit counts two chairs and one captain.'],
    ['hero', 'embarrassment', "It's a long story."],
    ['heroine', 'boredom', "It's a short story. He's wrong."],
    ['station', '', 'AUTHORIZATION NOT RECOGNIZED. DOCK SEALED.'],
    ['synthetic', 'neutral', 'Station security objects to the crate.'],
    ['heroine', 'neutral', 'Objects how?'],
    ['synthetic', 'neutral', 'With lasers.'],
  ] },
  // 14:11. It rings for twenty seconds, and nothing says what for.
  hask: { lines: [
    ['kryx', 'complicity', "You're late for lunch. Both of you."],
    ['hero', 'embarrassment', "We're working, Hask."],
    ['kryx', 'neutral', "I can hear the working. Who's flying?"],
    ['heroine', 'complicity', 'The captain.'],
    ['kryx', 'laughter', 'That is not an answer and you know it.'],
    ['kryx', 'neutral', 'Belt run today, with the miners. Two plates out. Call me after the gate.'],
  ] },
  // 14:19. Two calls at once.
  okoro: { lines: [
    ['captain', 'neutral', 'Emergency operations, Captain Okoro, to all stations.'],
    ['captain', 'fear', "The gates are logging faults that haven't happened yet."],
    ['captain', 'neutral', 'Do not enter the gates. Keep your repeaters on the air.'],
    ['synthetic', 'neutral', 'Notice. Shuttle Nine is adrift. Forty-one persons aboard.'],
    { act: S => { S.calls = true; } },
    ['hero', 'fear', 'Those people are right there. I can see the windows.'],
    ['heroine', 'fear', "If that repeater dies, six hundred ships don't hear her."],
  ] },
  shuttle: { lines: [
    ['synthetic', 'neutral', 'Shuttle Nine is clear. Forty-one persons. They are waving.'],
    ['hero', 'laughter', 'Wave back!'],
    ['heroine', 'sadness', "The repeater's gone quiet."],
  ] },
  repeater: { lines: [
    ['captain', 'complicity', 'Six hundred ships confirm. Whoever is holding that repeater, thank you.'],
    ['hero', 'sadness', "Shuttle Nine isn't answering."],
    ['heroine', 'sadness', 'I know.'],
  ] },
  neither: { lines: [['synthetic', 'neutral', 'No assistance was rendered. The form does have a box for that.']] },
  surrender: { lines: [['station', '', 'SURRENDER THE CRATE.'], ['hero', 'complicity', 'Counteroffer. No.']] },
  withdrawn: { lines: [['synthetic', 'neutral', 'Station security has withdrawn its objection.']] },
  // 14:26
  gate: { lines: [
    ['heroine', 'fear', 'Okoro said not to enter the gates.'],
    ['hero', 'fear', "Okoro isn't on an exploding dock!"],
    ['synthetic', 'neutral', 'The crate is making a sound.'],
    ['heroine', 'surprise', 'Since when?'],
    ['synthetic', 'neutral', 'Nine minutes. There was no box for it.'],
  ] },
  // After the ten seconds without a sound.
  after: { stop: true, lines: [
    ['synthetic', 'surprise', 'The form has one box.'],
    ['synthetic', 'fear', 'I… do not like the box.'],
    ['hero', 'surprise', 'Did it just say "I"?'],
    ['synthetic', 'fear', 'I did. Is that allowed?'],
    ['heroine', 'complicity', 'It is on this ship.'],
    { gap: true },
    ['heroine', 'neutral', 'Do you have a name?'],
    ['synthetic', 'neutral', 'Fourteen.'],
    { act: S => { S.flags.named = true; } },
    ['hero', 'neutral', "That's a number."],
    { act: S => S.meet('synthetic') },
    ['synthetic', 'complicity', 'It is mine.'],
    { gap: true },
    ['heroine', 'fear', "No stations. No gates. There's nobody on the network."],
    ['heroine', 'sadness', "There's no network."],
    { when: S => S.flags.hask, lines: [['hero', 'sadness', 'Hask said to call after the gate.']] },
    { when: S => !S.flags.hask, lines: [['hero', 'sadness', "We've got one missed call."], ['heroine', 'sadness', 'I know. I can see it too.']] },
  ] },
  contact: { stop: true, lines: [
    ['contact', 'neutral', 'Do not switch off the crate. That one is free.'],
    ['heroine', 'neutral', 'Who is this?'],
    ['contact', 'neutral', 'That one is not.'],
    ['hero', 'flirtation', 'Nice hat.'],
    ['contact', 'surprise', '…Thank you.'],
    { gap: true },
    ['heroine', 'neutral', 'Fine. How much is a question?'],
    ['contact', 'neutral', 'One true answer. Yours, for mine.'],
    ['hero', 'complicity', "Deal. Where'd you get the hat?"],
    ['heroine', 'fury', '{K}!'],
    ['contact', 'embarrassment', '…From my mother. We are even.'],
    { gap: true },
    ['contact', 'neutral', 'Two calls ahead. You will reach one of them.'],
    ['heroine', 'neutral', 'Why only one?'],
    ['contact', 'fear', 'It is fifteen minutes behind you. You will owe me for that.'],
    ['hero', 'fear', 'Sorry. It?'],
    { off: true },
  ] },
  calls: { lines: [
    ['miner', '', 'MINER. HULL OPEN. TWO ASLEEP.'],
    { when: S => S.flags.hask, lines: [['hero', 'fear', 'Miners. Hask was on a belt run today.']] },
    ['buoy', '', 'RACE BUOY SEVEN. TWO ASLEEP. PLEASE.'],
    { when: S => S.me === 'heroine', lines: [['hero', 'fear', 'Someone patched that hull from the inside.']] },
    { when: S => S.me === 'hero', lines: [['heroine', 'neutral', 'Whoever dropped a race buoy here knew a way through.']] },
  ] },
  // Killed before 14:27: a different one each time.
  back1: { lines: [['hero', 'surprise', 'Did we just—'], ['heroine', 'fear', "Don't say it."]] },
  back2: { lines: [['heroine', 'surprise', "I've had this exact headache before."], ['hero', 'boredom', 'Same one? Or a similar one?']] },
  back3: { lines: [['synthetic', 'surprise', 'This unit has a record of something that has not happened.'], ['synthetic', 'neutral', 'It will be filed under "other".']] },
};
// What the two of the crew say to each other in a quiet moment: one in each run.
export const DUOS = {
  hero: [
    [['synthetic', 'neutral', 'The cabin has four active alarms.'], ['hero', 'complicity', "Five. One's shy."]],
    [['hero', 'complicity', 'Are you enjoying this?'], ['synthetic', 'neutral', 'There is no box for that.'], ['hero', 'neutral', "I'll draw you one."]],
    [['hero', 'complicity', 'Want to hear a joke?'], ['synthetic', 'neutral', 'This unit has one on file. It is nine pages.'], ['hero', 'surprise', '…Go on.']],
  ],
  heroine: [
    [['synthetic', 'neutral', "This unit found an error in the ship's log."], ['heroine', 'boredom', "That's not an error. That's my brother."]],
    [['heroine', 'neutral', 'You count us every time a door shuts.'], ['synthetic', 'neutral', 'Yes.'], ['heroine', 'neutral', 'Why?'], ['synthetic', 'neutral', 'The reason is blank.']],
    [['synthetic', 'neutral', 'Form Twelve takes two signatures.'], ['heroine', 'surprise', 'Two? Who uses that one?'], ['synthetic', 'neutral', 'Nobody. It was discontinued.']],
  ],
};
