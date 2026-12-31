define(['exports', './lang'], (function (exports, lang) { 'use strict';

  // Who speaks in the story and how each one is written on the visor. The portraits are in src/art/comms (scripts/comms.py), with their ten gestures in this order.
  const GESTURES = ['neutral', 'surprise', 'complicity', 'fear', 'laughter', 'embarrassment', 'flirtation', 'boredom', 'fury', 'sadness'];
  // `c`: the colour of the name. `holo`: it always speaks from another ship. The rest are in colour once they are on board (rules/tale.js, `aboard`).
  const CAST = {
    hero: { name: 'Kai', c: '#7fdcff' },
    heroine: { name: 'Juno', c: '#ffb27a' },
    synthetic: { name: 'Fourteen', c: '#c9d6e4' },
    kryx: { name: 'Hask', c: '#ff8f6b' },
    kryllian: { name: 'Tikka', c: '#ffd36b' },
    pilot: { name: 'Ivo', c: '#8ef0b0' },
    'rift-spinner': { name: 'Seventh Thread', c: '#cda2ff' },
    bloomstrider: { name: 'Linden', c: '#a5e07a' },
    valerius: { name: 'Odile', c: '#f0c75e' },
    joric: { name: 'Bram', c: '#e3a56b' },
    celestiari: { name: 'Caelis', c: '#b9b4ff' },
    'lisa-park': { name: 'Lisa Park', c: '#ffa94d' },
    amaranth: { name: 'Vashti', c: '#e58fc0' },
    kurogane: { name: 'Setsu', c: '#ff7a5c' },
    kaelen: { name: 'Imani', c: '#8fd9ff' },
    ethereal: { name: 'Eventide', c: '#c9b8ff' },
    solari: { name: 'Leandro', c: '#ffd76a' },
    volkov: { name: 'Varga', c: '#b8c4cf' },
    nyx: { name: 'Nyx', c: '#c18cff' },
    celestia: { name: 'Celestia', c: '#ffe6b0' },
    captain: { name: 'Captain Okoro', c: '#9fd0ff' },
    contact: { name: 'Unknown Contact', c: '#8fe9e0' },
    corsair: { name: 'Commander Corvane', c: '#ff7d7d' },
    thornbind: { name: 'Matriarch Sorrel', c: '#d06a7f', holo: true },
    // Nobody knows it, so the visor gives no name.
    devourer: { name: '', c: '#d8e6ea' },
  };
  // Voices that nobody sees: the visor shows a figure of static.
  const VOICES = { station: 'Station', miner: 'Beacon', buoy: 'Beacon', carrier: 'Beacon', cutter: 'Beacon', lamp: 'Lamp', launch: 'Launch', crystal: 'Crystal', prosperity: 'Beacon', beacon: 'Beacon', archive: 'Beacon', garden: 'Beacon' };
  // The two of the ship. The player is one, and the other one sits beside.
  const TWINS = ['hero', 'heroine'], other = me => me === 'hero' ? 'heroine' : 'hero';
  const DEFAULT_NAME = { hero: 'Kai', heroine: 'Juno' }, NAME_MOST = 12;

  // Chapter One, One Box. The script, with what each scene is for, is docs/propuestas/guion-capitulo-1.md.
  // A line is [who, gesture, words]. {K} and {J} are the names of the two; {ME}, the one of the player.
  //   { when, lines }: only if it is so. { ask }: what can be answered, and always that nothing is said. { act }: something that changes on the way.
  //   `stop`: the run waits, and the player goes on with a button. Without it the words go by while flying.
  // `S` is the state of the story (rules/tale.js), and its verbs `rel` and `board` are given by the rules.
  const silent = [['synthetic', 'neutral', 'No answer. I will write "the captain".'], ['hero', 'laughter', "Ha! That's me."], ['heroine', 'boredom', 'That is nobody, {K}.']];
  const ONE = {
    dock: { stop: true, lines: [
      ['synthetic', 'neutral', 'Threshold Station, Dock Nine. State the name of the captain.'],
      ['hero', 'complicity', '{K} Marrow.'],
      ['heroine', 'boredom', '{J} Marrow.'],
      ['synthetic', 'neutral', 'The form has one box.'],
      ['heroine', 'neutral', 'Then write small.'],
      ['synthetic', 'neutral', 'One box, one captain.'],
      ['hero', 'neutral', "What's it for, anyway?"],
      ['synthetic', 'neutral', 'To know who answers if something happens.'],
      { gap: true },
      ['hero', 'neutral', 'Then put {K} Marrow.'],
      ['heroine', 'neutral', 'Then put {J} Marrow.'],
      { ask: S => S.me === 'heroine' ? [
        { say: '{J} Marrow. Captain.', mood: 'neutral', act: S => { S.flags.box = 'heroine'; S.rel('hero', -1); }, lines: [['hero', 'sadness', 'Every time.'], ['heroine', 'complicity', "I'll let you honk the horn."]] },
        { say: "Put his name. He's practiced the signature since he was nine.", mood: 'complicity', act: S => { S.flags.box = 'hero'; S.rel('hero', 1); }, lines: [['hero', 'surprise', '…Really?'], ['heroine', 'boredom', 'Sign before I change my mind.'], ['synthetic', 'neutral', 'The captain has drawn a ship inside the box.'], ['hero', 'embarrassment', "It's part of the signature."]] },
        { act: S => { S.flags.box = 'captain'; }, lines: silent },
      ] : [
        { say: '{K} Marrow. Captain. I own the jacket.', mood: 'complicity', act: S => { S.flags.box = 'hero'; S.rel('heroine', -1); }, lines: [['heroine', 'boredom', 'You own a jacket.'], ['hero', 'complicity', 'It has stripes.'], ['heroine', 'boredom', 'I sewed them on.']] },
        { say: "Put her name. She'd only correct mine.", mood: 'neutral', act: S => { S.flags.box = 'heroine'; S.rel('heroine', 1); }, lines: [['heroine', 'surprise', '…Thank you.'], ['heroine', 'complicity', 'It\'s "Marrow" with two Rs.']] },
        { act: S => { S.flags.box = 'captain'; }, lines: silent },
      ] },
      ['synthetic', 'neutral', 'Cargo, one crate. Sender, blank. Recipient, blank.'],
      ['heroine', 'boredom', "That's what I asked when they gave it to us."],
      ['hero', 'complicity', 'And I said "cool", because they\'d already paid.'],
      ['synthetic', 'neutral', 'Where is it to be delivered?'],
      ['heroine', 'neutral', "Other side of the gate. They said somebody would come for it."],
      ['synthetic', 'neutral', 'A crate without names requires a witness.'],
      ['hero', 'surprise', 'A witness to what?'],
      ['synthetic', 'neutral', 'That it exists. There have been cases. This unit will board.'],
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
      ['kryx', 'laughter', 'That is not an answer and you know it. Did you eat?'],
      ['hero', 'embarrassment', 'Coffee.'],
      ['kryx', 'boredom', 'Nobody chews coffee.'],
      ['kryx', 'neutral', "I'm on the belt today, with the miners. I leave you two plates out. Call me after the gate."],
    ] },
    // 14:19. Two calls at once.
    okoro: { lines: [
      ['captain', 'neutral', 'Emergency operations, Captain Okoro, to all stations.'],
      ['captain', 'fear', "The gates are logging faults that haven't happened yet. Do not enter any of them."],
      ['captain', 'neutral', 'And please, keep your repeaters on. Without them, nobody hears this.'],
      ['synthetic', 'neutral', "The captain's report is on file as rejected."],
      ['heroine', 'surprise', 'Why?'],
      ['synthetic', 'neutral', 'The date. A fault cannot be reported before it happens.'],
      ['hero', 'neutral', 'Who rejected it?'],
      ['synthetic', 'neutral', 'The form.'],
      ['synthetic', 'neutral', 'Two more notices. Shuttle Nine is adrift, with forty-one persons aboard.'],
      ['synthetic', 'neutral', 'And station security is shutting down the repeater.'],
      { act: S => { S.calls = true; } },
      ['hero', 'fear', 'Those people are right there. I can see the windows.'],
      ['heroine', 'fear', 'Six hundred ships hear Okoro through that repeater. If it goes, they hear nothing.'],
      ['hero', 'sadness', "I can't see those."],
      ['heroine', 'neutral', "I know. That's why I'm telling you."],
    ] },
    shuttle: { lines: [
      ['synthetic', 'neutral', 'Shuttle Nine is clear. Forty-one persons. They are waving.'],
      ['hero', 'laughter', "They're waving at you! Wave back!"],
      ['heroine', 'sadness', "The repeater's gone quiet."],
    ] },
    repeater: { lines: [
      ['captain', 'complicity', 'Six hundred ships confirm. Whoever is holding that repeater, thank you.'],
      ['hero', 'sadness', "Shuttle Nine isn't answering."],
      ['heroine', 'sadness', 'I know.'],
    ] },
    neither: { lines: [['synthetic', 'neutral', 'No assistance was rendered. The form does have a box for that.']] },
    surrender: { lines: [['station', '', 'SURRENDER THE CRATE.'], ['hero', 'complicity', 'Counteroffer. No.']] },
    withdrawn: { lines: [['synthetic', 'neutral', 'Station security has withdrawn its objection.'], ['heroine', 'boredom', 'We blew it up.'], ['synthetic', 'neutral', 'It is on file as withdrawn.']] },
    // 14:26
    gate: { lines: [
      ['heroine', 'fear', 'Okoro said not to enter the gates.'],
      ['hero', 'fear', "Okoro isn't on an exploding dock!"],
      ['synthetic', 'neutral', 'The crate is making a sound.'],
      ['heroine', 'surprise', 'Since when?'],
      ['synthetic', 'neutral', 'Nine minutes.'],
      ['heroine', 'fury', "And you didn't say anything?"],
      ['synthetic', 'neutral', 'There was no box for it.'],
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
      ['synthetic', 'fear', 'The other ships have stopped. There are people in them.'],
      ['hero', 'fear', 'Are they…?'],
      ['synthetic', 'neutral', 'Asleep. All of them, in the same second.'],
      ['heroine', 'neutral', 'Then why not us?'],
      ['synthetic', 'surprise', 'The crate is still making the sound.'],
      { gap: true },
      ['heroine', 'fear', "No stations. No gates. There's nobody on the network."],
      ['heroine', 'sadness', "There's no network."],
      ['hero', 'neutral', 'Who do you call when the network goes down?'],
      ['heroine', 'sadness', '…You call on the network.'],
      { when: S => S.flags.hask, lines: [['hero', 'sadness', 'Hask said to call after the gate.']] },
      { when: S => !S.flags.hask, lines: [['hero', 'sadness', "We've got one missed call."], ['heroine', 'sadness', 'I know. I can see it too.']] },
    ] },
    contact: { stop: true, lines: [
      ['contact', 'neutral', 'Do not switch off the crate. That one is free.'],
      ['heroine', 'neutral', 'Who is this?'],
      ['contact', 'neutral', 'That one is not.'],
      ['hero', 'surprise', 'Is that a costume?'],
      ['contact', 'surprise', '…That one is not free either.'],
      { gap: true },
      ['heroine', 'neutral', 'Fine. How much is a question?'],
      ['contact', 'neutral', 'One true answer. Yours, for mine.'],
      ['hero', 'complicity', 'Deal. Are you at a party?'],
      ['heroine', 'fury', '{K}!'],
      ['contact', 'embarrassment', '…No. There is nobody else here.'],
      ['hero', 'surprise', 'And you dressed up anyway?'],
      ['contact', 'neutral', 'My turn to ask.'],
      { gap: true },
      ['contact', 'fear', 'Does it show?'],
      ['hero', 'complicity', "That it's a costume? Not at all. The whiskers look real."],
      ['contact', 'complicity', '…We are even.'],
      { gap: true },
      ['contact', 'neutral', 'Two calls ahead. You will reach one of them.'],
      ['heroine', 'neutral', 'Why only one?'],
      ['contact', 'fear', 'Something is fifteen minutes behind you. You will owe me for that.'],
      ['hero', 'fear', 'Sorry. Something?'],
      { off: true },
    ] },
    calls: { lines: [
      ['miner', '', 'MINER. HULL OPEN. TWO ASLEEP.'],
      { when: S => S.flags.hask, lines: [['hero', 'fear', 'Miners. Hask was on a belt run today.']] },
      ['buoy', '', 'RACE BUOY SEVEN. TWO ASLEEP. PLEASE.'],
      { when: S => S.me === 'heroine', lines: [['hero', 'fear', 'Nobody sleeps in an open hull. Someone patched it from the inside.']] },
      { when: S => S.me === 'hero', lines: [['heroine', 'neutral', "You drop a race buoy where there's a way through. Somebody knew one."]] },
    ] },
    // Killed before 14:27: a different one each time.
    back1: { lines: [['hero', 'surprise', 'Did we just—'], ['heroine', 'fear', "Don't say it."]] },
    back2: { lines: [['heroine', 'surprise', "I've had this exact headache before."], ['hero', 'boredom', 'Same one? Or a similar one?']] },
    back3: { lines: [['synthetic', 'neutral', 'This unit has a record of something that has not happened.'], ['synthetic', 'neutral', 'It will be filed under "other".']] },
  };
  // What the two of the crew say to each other in a quiet moment: one in each run.
  const DUOS = {
    hero: [
      [['synthetic', 'neutral', 'The cabin has four active alarms.'], ['hero', 'complicity', "Five. One's shy."], ['synthetic', 'neutral', 'Shall this unit turn them off?'], ['hero', 'neutral', 'No. …No, leave them on.']],
      [['hero', 'complicity', 'Are you enjoying this?'], ['synthetic', 'neutral', 'There is no box for that.'], ['hero', 'neutral', "I'll draw you one."]],
      [['hero', 'complicity', 'Want to hear a joke?'], ['synthetic', 'neutral', 'This unit has one on file. It is nine pages.'], ['hero', 'surprise', '…Go on.']],
    ],
    heroine: [
      [['synthetic', 'neutral', "This unit found an error in the ship's log."], ['heroine', 'boredom', "That's not an error. That's my brother."]],
      [['heroine', 'neutral', 'You count us every time a door shuts.'], ['synthetic', 'neutral', 'Yes.'], ['heroine', 'neutral', 'Why?'], ['synthetic', 'neutral', 'The reason is blank.']],
      [['synthetic', 'neutral', 'Form Twelve takes two signatures.'], ['heroine', 'surprise', 'Two? Who uses that one?'], ['synthetic', 'neutral', 'Nobody. When something went wrong, they never knew which of the two to call.']],
    ],
  };

  // Chapter Two, Dead Reckoning. The script is docs/propuestas/guion-capitulo-2.md. The portal taken at the end of the first one says where it is played:
  // `belt`, the miners, or `graveyard`, the buoy. How it is written: chapter-one.js.
  const A = S => S.route === 'belt', B = S => S.route === 'graveyard', knows = S => S.flags.hask;
  // Hask wakes up in either of the two, sooner or later.
  const lunch = [
    ['kryx', 'neutral', "You're late for lunch."],
    ['hero', 'laughter', 'Hask!'],
    { when: knows, lines: [['hero', 'embarrassment', 'You said to call after the gate.'], ['kryx', 'complicity', 'So. You call. Good.']] },
    { when: S => !knows(S), lines: [{ act: S => { S.missed = false; } }, ['heroine', 'complicity', 'Returning your call, Hask.'], ['kryx', 'boredom', 'You took your time.']] },
    ['kryx', 'boredom', "You have no smell on this thing. I don't like it. Open the door."],
    { act: S => S.board('kryx') },
    ['kryx', 'neutral', 'Smoke. A dock. A robot. No breakfast.'],
    ['kryx', 'neutral', 'Where is the rest of my ship?'],
  ];
  const winning = [['pilot', 'fear', "Who's behind me?"], ['synthetic', 'neutral', 'Nobody is behind you.'], ['pilot', 'complicity', "…Good. Means I'm winning."]];
  const TWO = {
    debt: { stop: true, lines: [
      ['contact', 'neutral', 'You arrived. You owe me one answer.'],
      ['hero', 'complicity', 'Put it on the tab.'],
      ['contact', 'boredom', 'There is no tab. There was a box, at the dock. What name did you put in it?'],
      { when: S => S.flags.box === 'hero', lines: [['heroine', 'surprise', '{K} Marrow. Why?']] },
      { when: S => S.flags.box === 'heroine', lines: [['heroine', 'surprise', '{J} Marrow. Why?']] },
      { when: S => S.flags.box === 'captain', lines: [['heroine', 'surprise', '"The captain." That\'s all it says. Why?']] },
      ['contact', 'surprise', '…'],
      ['contact', 'neutral', 'We are even.'],
      ['hero', 'surprise', "That's it? That's all you wanted?"],
      ['contact', 'fear', 'It was a great deal.'],
      { gap: true },
      ['hero', 'complicity', "Hey, what color's the costume? From here you're all blue."],
      ['contact', 'neutral', 'I could not tell you.'],
      ['hero', 'complicity', "Oh. It's a surprise. I won't say a word."],
    ] },
    // The still ships on the way, by what was done at the dock.
    hulls: { lines: [
      { when: S => S.flags.dock === 'repeater', lines: [['synthetic', 'neutral', 'Shuttle Nine. Forty-one persons. All asleep.'], ['hero', 'fear', 'Asleep. Not… Okay. Asleep is okay.'], ['synthetic', 'neutral', 'Many of them have one hand up, against the window.'], ['hero', 'surprise', 'Are they waving?'], ['synthetic', 'sadness', 'I do not think so.'], ['heroine', 'sadness', 'Mark it. We come back for it.']] },
      { when: S => S.flags.dock === 'shuttle', lines: [['heroine', 'sadness', "Those hulls were on the repeater's list. They never heard Okoro."], ['hero', 'sadness', 'How many?'], ['heroine', 'neutral', "I've stopped reading them out."]] },
      { when: S => S.flags.dock === 'neither', lines: [['synthetic', 'neutral', 'Shuttle Nine. And the ships that did not hear Okoro.'], ['synthetic', 'sadness', 'I still have the form where I put that we did not help. I would like to lose it.'], ['hero', 'neutral', 'Then lose it.'], ['synthetic', 'neutral', 'To lose a form, one fills in another form.']] },
    ] },
    rocks: { lines: [
      ['hero', 'embarrassment', 'Rocks. I was hoping for, you know. Home.'],
      ['heroine', 'neutral', "Half a freighter, dead ahead. That's our beacon."],
      ['hero', 'fear', "Where's the other half?"],
      ['synthetic', 'neutral', 'Not here. I looked. I looked twice.'],
    ] },
    corvane: { stop: true, lines: [
      ['corsair', 'complicity', "Good afternoon. Do mind the hulls. They're in order."],
      ['hero', 'surprise', 'In order?'],
      ['corsair', 'neutral', 'By date. I used to keep them by size, and I could never find anything.'],
      ['heroine', 'fear', 'There are people in those ships.'],
      ['corsair', 'neutral', "Asleep, yes. That's why I'd ask you to keep your voices down."],
      ['heroine', 'fury', "You're cutting up ships with people inside."],
      ['corsair', 'neutral', 'Around them, miss. Always around them. I have a man who does nothing else.'],
      ['hero', 'surprise', 'And what do they say about it?'],
      ['corsair', 'complicity', 'Not one complaint.'],
      { gap: true },
      ['corsair', 'neutral', "Might I have yours? The ship. I've already measured it."],
      ['heroine', 'boredom', 'No.'],
      ['corsair', 'complicity', 'No hurry. Nobody leaves. I merely tidy up.'],
      { off: true },
      ['hero', 'neutral', 'You can hang up now.'],
      ['heroine', 'neutral', 'I was going to.'],
    ] },
    found: { lines: [
      { when: A, lines: [
        ['synthetic', 'neutral', 'Two asleep. One is at the radio. One hand is on the receiver.'],
        ['synthetic', 'neutral', 'The table is set for two. There is a red scarf.'],
        ['hero', 'surprise', 'What kind of red scarf?'],
        ['synthetic', 'neutral', 'The kind with soup on it.'],
        ['heroine', 'fear', 'Open it. Fourteen, please. Open it.'],
        ['synthetic', 'surprise', '…You said please.'],
      ] },
      { when: B, lines: [
        ['synthetic', 'surprise', 'Two asleep. Somebody tied them together. With rope.'],
        ['heroine', 'neutral', 'Can you open it?'],
        ['synthetic', 'neutral', 'Yes. I was asking if I should.'],
        ['hero', 'complicity', 'Please.'],
        ['synthetic', 'surprise', '…You said please.'],
      ] },
    ] },
    awake: { stop: true, lines: [
      { when: A, lines: [
        ...lunch,
        ['synthetic', 'sadness', 'There is no rest. There is a patch.'],
        ['kryllian', 'fear', 'Nobody touches the patch.'],
        { gap: true },
        ['heroine', 'surprise', "You did that? From the inside? That's good work."],
        ['kryllian', 'embarrassment', 'It is not good work. It is half of it.'],
        { act: S => S.board('kryllian') },
        ['kryllian', 'flirtation', 'Good afternoon, engine. Ooh, look at you. Who did this to you, eh?'],
        ['hero', 'embarrassment', "Hi. I'm the captain."],
        ['kryllian', 'neutral', 'Yes. I can see that.'],
      ] },
      { when: B, lines: [
        ...winning,
        { gap: true },
        ['rift-spinner', 'complicity', 'Thank you for the soup.'],
        ['hero', 'surprise', 'What soup?'],
        ['rift-spinner', 'neutral', 'Ah. We have not had it yet.'],
        { act: S => { S.board('pilot'); S.board('rift-spinner'); } },
        ['pilot', 'complicity', 'Nice ship. Retro. Last one to the galley buys.'],
        ['rift-spinner', 'neutral', 'Do not run. You will have tripped.'],
        { thud: true },
        ['pilot', 'embarrassment', "I'm fine!"],
      ] },
    ] },
    day: { lines: [
      { when: A, lines: [
        ['kryllian', 'flirtation', 'Two years out of date, eh, engine? And still so warm. Nobody would ever know.'],
        ['hero', 'boredom', "It's new. We put it in this spring."],
        ['kryllian', 'surprise', 'Which spring?'],
        ['heroine', 'fear', '…What day is it, for you?'],
        ['kryllian', 'neutral', 'Two years and a month since the gates stopped.'],
        ['hero', 'fear', 'They stopped an hour ago.'],
        { gap: true },
        ['synthetic', 'surprise', 'Both clocks say 14:27. They do not agree on the year.'],
        ['kryllian', 'sadness', 'Does the cook know?'],
        ['heroine', 'sadness', 'The cook is asking if we have any salt.'],
        ['hero', 'sadness', 'Do we?'],
        ['heroine', 'neutral', 'One packet.'],
        ['hero', 'sadness', 'Soup first, then.'],
      ] },
      { when: B, lines: [
        ['pilot', 'complicity', "Nobody's flown a ship like this since the gates stopped."],
        ['hero', 'surprise', 'That was an hour ago.'],
        ['pilot', 'laughter', 'A year. Good one, though. …That was a joke, right?'],
        ['rift-spinner', 'neutral', 'What is a gate?'],
        ['hero', 'surprise', "It's… a place you go in, and you come out somewhere else."],
        ['rift-spinner', 'neutral', 'Like a door.'],
        ['hero', 'embarrassment', '…Yes.'],
        { gap: true },
        ['synthetic', 'surprise', 'Three clocks. The same hour. Three different years.'],
        ['heroine', 'fear', 'Check them again.'],
      ] },
    ] },
    crate: { lines: [
      { when: A, lines: [
        ['kryllian', 'neutral', 'I was testing an engine. Crossing without a gate.'],
        ['heroine', 'neutral', 'Did it work?'],
        ['kryllian', 'embarrassment', 'It broke. I want to know where.'],
        ['kryllian', 'neutral', 'You need a part that keeps time off you. Nobody has one.'],
        ['synthetic', 'neutral', 'The crate is purring.'],
        ['kryllian', 'flirtation', 'Is it? …Hello, you.'],
        ['heroine', 'boredom', "Tikka. That's cargo."],
        ['kryllian', 'embarrassment', 'Cargo. Yes. …What is in it?'],
      ] },
      { when: B, lines: [
        ['pilot', 'neutral', 'People jump without gates now. Some come out.'],
        ['rift-spinner', 'neutral', 'They cross without a coat. You crossed with one on.'],
        ['heroine', 'surprise', 'What coat?'],
        ['rift-spinner', 'complicity', 'It is purring, in your hold.'],
      ] },
    ] },
    lamp: { lines: [
      ['lamp', '', 'ALL CLEAR. ALL CLEAR. LAST ONE THROUGH BUYS.'],
      ['hero', 'surprise', "If they're asleep, how did they get here?"],
      ['synthetic', 'neutral', 'Autopilot. When it is lost, it looks for a light and stays beside it.'],
      { when: A, lines: [
        ['kryllian', 'neutral', 'Clean cuts on those hulls. Good saw. Somebody comes here for parts.'],
        ['kryllian', 'fury', 'A light with no keeper is a trap. Break it.'],
        ['kryx', 'neutral', 'No. If my pack is lost, it will look for a light.'],
        ['kryx', 'sadness', 'Leave it on.'],
      ] },
      { when: B, lines: [
        ['hero', 'laughter', "Hey, that's your line!"],
        ['pilot', 'embarrassment', 'Everybody says that.'],
        ['heroine', 'neutral', 'Nobody says that.'],
        ['pilot', 'fury', "It's a lie. It isn't clear. Shoot it. Just shoot it."],
        ['rift-spinner', 'sadness', 'Do not break it. It is all they are holding on to.'],
      ] },
      { when: S => S.me === 'heroine', lines: [['hero', 'fear', "It's the only light they've got."]] },
      { when: S => S.me === 'hero', lines: [['heroine', 'neutral', 'Every time it blinks, somebody else comes.']] },
    ] },
    broken: { lines: [
      { when: A, lines: [['kryx', 'sadness', 'Now it is dark for everyone.']] },
      { when: B, lines: [['rift-spinner', 'sadness', 'There they go. Last time, it was six.']] },
      ['contact', 'neutral', 'The light on the left is out. Good. You could be seen from very far away.'],
      ['heroine', 'surprise', 'And where are you seeing it from?'],
      ['contact', 'embarrassment', '…That is a question.'],
    ] },
    left: { lines: [
      { when: A, lines: [['kryllian', 'sadness', "It works perfectly. That's the problem."]] },
      { when: B, lines: [['pilot', 'sadness', "Okay. It's your ship. Okay."]] },
      ['contact', 'neutral', 'The light on the left is still on. You can be seen from very far away.'],
    ] },
    deal: { stop: true, lines: [
      { when: A, lines: [
        ['launch', '', 'MESSAGE FROM THE COMMANDER. PLEASE DO NOT SHOOT.'],
        ['corsair', 'neutral', 'Good afternoon. This is a recording. I do apologize.'],
        ['corsair', 'complicity', "You'll now say something rude. I'll wait."],
        ['hero', 'embarrassment', "…Well, now I don't want to."],
        ['corsair', 'neutral', 'Thank you. Very colorful.'],
        { when: S => S.flags.lamp === 'broken', lines: [['corsair', 'sadness', 'If you broke my lamp: that was my good lamp.']] },
        { gap: true },
        ['corsair', 'neutral', 'You cross, and you arrive awake. May I ask how?'],
        ['corsair', 'complicity', 'Tell the launch. It will leave you a guest of mine.'],
        ['corsair', 'sadness', 'A young pilot. I would rather not keep this one.'],
        ['heroine', 'neutral', 'At least he says good afternoon.'],
        ['hero', 'neutral', '…'],
      ] },
      { when: B, lines: [
        ['corsair', 'neutral', "You cross, and you arrive awake. May I ask how? I'm asking."],
        ['corsair', 'complicity', "I'd part with a guest. A cook, by the scarf."],
        ['hero', 'fear', 'Hask.'],
        ['heroine', 'fear', "Don't say the name. He'll raise the price."],
        ['corsair', 'complicity', 'A friend! How nice. No, no, the price is the same.'],
        ['corsair', 'neutral', "One doesn't charge friends more. It would look bad."],
        ['rift-spinner', 'complicity', 'Ah. The soup.'],
      ] },
      { when: S => S.me === 'heroine', lines: [['hero', 'fear', "Tell him anything. There's a person in there."]] },
      { when: S => S.me === 'hero', lines: [['heroine', 'fear', 'If he can cross, he takes that saw everywhere.']] },
      { ask: S => [
        { say: S.me !== 'heroine' ? "It's the crate. We don't know how it does it. Now let him go." : A(S) ? "It's the crate. It keeps time off us." : "It's the crate. It works like a coat.", mood: 'fear', act: S => { S.flags.deal = 'truth'; S.rel('hero', 1); S.rel('heroine', -1); }, lines: [
          { when: A, lines: [['corsair', 'surprise', 'If this one is playing, you told the truth. I recorded it last.'], ['corsair', 'neutral', "I didn't know if I'd need it."]] },
          { when: B, lines: [['corsair', 'surprise', "The truth. I'd forgotten the sound of it."], ['corsair', 'neutral', 'Your cook. The scarf is included.']] },
        ] },
        { say: S.me === 'heroine' ? "It's the engine. We built it ourselves." : "The engine. I'll draw you a diagram.", mood: 'complicity', act: S => { S.flags.deal = 'lie'; }, lines: [
          ['corsair', 'complicity', "How practical. I'll try it on one I can spare."],
          ['heroine', 'fear', 'One what?'],
          { when: B, lines: [['pilot', 'sadness', "You told him it's clear. …It isn't clear."]] },
        ] },
        { act: S => { S.flags.deal = 'silence'; S.rel('heroine', 1); S.rel('hero', -1); if (A(S)) S.rel('kryx', -1); }, lines: [
          { when: A, lines: [['corsair', 'neutral', "No answer. Quite right. I wouldn't tell me either."]] },
          { when: B, lines: [['corsair', 'neutral', "As you wish. I wouldn't tell me either."]] },
          ['corsair', 'complicity', "Don't fret. My guests keep very well."],
          { when: B, lines: [['hero', 'sadness', 'Did you see? The scarf was still on.']] },
        ] },
      ] },
      { when: S => S.flags.deal !== 'silence', lines: [
        { gap: true },
        { when: A, lines: [...winning, { act: S => S.board('pilot') }, ['pilot', 'complicity', 'Nice ship. Retro. Last one to the galley buys.'], ['heroine', 'surprise', '…What did you just say?'], ['pilot', 'surprise', "What? What'd I say?"]] },
        { when: B, lines: [...lunch, ['kryx', 'neutral', 'There is oil on me. Not mine. Someone slept near me.'], ['heroine', 'sadness', 'We only got you.'], ['kryx', 'neutral', 'Then we are not finished.']] },
      ] },
    ] },
    before: { lines: [
      { when: A, lines: [['kryx', 'neutral', 'Rock does not smell like that.'], ['hero', 'surprise', 'Like what?'], ['kryx', 'neutral', 'Hungry.']] },
      { when: B, lines: [['corsair', 'neutral', 'Well. Business is done. May I have the ship now?'], ['heroine', 'boredom', 'Still no.'], ['corsair', 'complicity', "I'm so sorry. I've already started."]] },
    ] },
    fallen: { stop: true, lines: [
      { when: A, lines: [
        ['synthetic', 'surprise', 'There are cable marks here. Somebody towed something away.'],
        ['heroine', 'neutral', 'The other half.'],
        ['kryx', 'neutral', 'Then there is another half.'],
        ['kryllian', 'fear', '…'],
      ] },
      { when: B, lines: [
        ['corsair', 'surprise', 'Oh, well flown. She was my best.'],
        ['corsair', 'sadness', 'Good night, Constancy. You were very patient.'],
        ['corsair', 'neutral', "I'll build another. There's no shortage."],
        { gap: true },
        ['hero', 'surprise', 'Did he just say good night to a ship?'],
        ['heroine', 'neutral', 'You apologize to ours.'],
        ['hero', 'embarrassment', "That's different."],
      ] },
    ] },
    table: { stop: true, dim: true, lines: [
      { when: S => S.has('kryx'), lines: [
        ['kryx', 'neutral', 'Sit. Eat. Talk after.'],
        ['synthetic', 'neutral', 'There are seven plates too many.'],
        ['kryx', 'neutral', 'No.'],
        { gap: true },
        { when: A, lines: [['kryllian', 'sadness', "I'm not hungry."], ['kryx', 'neutral', 'Nobody asked. Eat.']] },
        { when: B, lines: [['rift-spinner', 'complicity', 'You see? The soup.'], ['pilot', 'surprise', "There's hair in it."], ['kryx', 'neutral', 'It is good hair.']] },
        { gap: true },
        ['synthetic', 'surprise', 'Somebody gave me a plate. I do not eat.'],
        ['kryx', 'neutral', 'It is still your plate.'],
        ['synthetic', 'neutral', 'What do I do with it?'],
        ['kryx', 'neutral', 'Wash it. After. Like everybody.'],
        ['synthetic', 'embarrassment', '…'],
        ['hero', 'neutral', "Aren't you sitting, Hask?"],
        ['kryx', 'neutral', 'I stand.'],
      ] },
      { when: S => !S.has('kryx'), lines: [
        ['synthetic', 'neutral', 'Dinner. It is rectangular.'],
        ['pilot', 'boredom', "I've eaten seat covers better than this."],
        ['rift-spinner', 'sadness', 'There was soup. I was sure there was soup.'],
        { gap: true },
        ['heroine', 'neutral', "Who's the extra plate for?"],
        ['hero', 'sadness', 'You know who.'],
      ] },
    ] },
    // A face that nobody knows. The line stays open for twenty seconds, as the one of Hask did.
    echo: { stop: true, dim: true, lines: [
      ['devourer', 'neutral', 'The form has one box.'],
      ['hero', 'boredom', 'Fourteen, stop doing voices.'],
      ['synthetic', 'fear', 'That was not me.'],
      ['heroine', 'neutral', "It's an echo. It's our own signal, bouncing back."],
      { ring: 'echo' },
      { when: S => S.flags.echo && S.me === 'heroine', lines: [
        ['heroine', 'neutral', 'Who is this?'],
        ['devourer', 'neutral', 'Who is this?'],
        ['hero', 'boredom', 'See? Echo.'],
        ['devourer', 'neutral', 'Then write small.'],
        ['heroine', 'surprise', "That's from the dock. Echoes don't wait an hour."],
      ] },
      { when: S => S.flags.echo && S.me === 'hero', lines: [
        ['hero', 'neutral', 'You okay in there?'],
        ['devourer', 'fear', 'Is that allowed?'],
        ['hero', 'surprise', 'Is what allowed?'],
        ['heroine', 'boredom', "You're talking to static."],
        ['hero', 'neutral', 'It sounded scared.'],
      ] },
      { when: S => !S.flags.echo, lines: [['heroine', 'neutral', 'Gone. See? Echo.']] },
    ] },
    ahead: { lines: [
      ['carrier', '', 'SEED CARRIER. TWO ASLEEP. THE WALLS ARE WARM.'],
      ['cutter', '', 'RESCUE CUTTER. TWO ASLEEP. RESCUE THE RESCUE.'],
      { when: S => S.me === 'hero', lines: [['heroine', 'neutral', "Nobody ships that many seeds unless somebody's starving."]] },
      { when: S => S.me === 'heroine', lines: [['hero', 'complicity', "A rescue ship that needs rescuing. That's us."]] },
      // One of those who have just come aboard has something to add: whoever was given back, or whoever the lamp was left to.
      { when: S => A(S) && S.has('pilot'), lines: [['pilot', 'complicity', "Ten credits on whichever one you don't pick."]] },
      { when: S => A(S) && !S.has('pilot') && S.flags.lamp === 'broken', lines: [['kryllian', 'flirtation', 'Left hums. Right rings. …Where does it hurt, eh, right one? I could fix you.']] },
      { when: S => S.has('kryx') && (B(S) || !S.has('pilot') && S.flags.lamp !== 'broken'), lines: [['kryx', 'neutral', 'The left one smells of honey. Too much honey.']] },
      { when: S => B(S) && !S.has('kryx'), lines: [['rift-spinner', 'neutral', 'Your box is not lost. It follows a thread.'], ['rift-spinner', 'complicity', 'One of you is the thread.']] },
    ] },
    back1: { lines: [['hero', 'boredom', '14:27. My favorite time of day.'], ['heroine', 'boredom', "It's the only one we've got."]] },
    back2: { lines: [['synthetic', 'surprise', 'We were there. Now we are here. I would like a form.']] },
    back3: { lines: [['heroine', 'neutral', 'Log it.'], ['hero', 'surprise', "Log what? It hasn't happened."]] },
    // Only those who are already awake remember.
    backkryx: { lines: [['kryx', 'complicity', 'Again? Good. The soup is still hot.']] },
    backkryllian: { lines: [['kryllian', 'flirtation', 'Good afternoon, engine. Yes, we have met. …Every time like the first time, eh?']] },
    backpilot: { lines: [['pilot', 'complicity', 'Rematch.']] },
    'backrift-spinner': { lines: [['rift-spinner', 'neutral', 'Yes, that one hurt. You will do it better before.']] },
  };

  // A chapter written as a play, turned into the scenes that rules/tale.js knows how to say (the same ones that chapter-one.js has by hand). One thing on each line:
  //   # id stop dim          a scene. `stop` holds the run while they talk; `dim`, with the lights off
  //   kai laughter: Words.   who, with which face (none is neutral), and what they say. `me` is the player, and `other` the one of the two who sits beside
  //   (kai) fear: Words.     only if that one of the two is the one who sits beside
  //   * Words.               what is seen and nobody says
  //   .gap  .cut  .thud  .ring id     a silence, the line goes dead, a blow, and a call that may be picked up (it leaves true or false in the flag `id`)
  //   [cond]  [else]  [end]  only when it is so
  //   = acts                 what changes there
  //   {                      the player chooses
  //   >cond mood: Words. | acts      each answer, with what comes after it below. `-` instead of words is saying nothing
  //   }
  // A condition: words with a space between them, all of which have to be so, and `!` before one is the opposite. `play:kai`, who the player is; `with:hask`, who is aboard; `A3`, the way taken in chapter three;
  // `tie:hask>1`, how they get on; `flag` or `flag=value`, and `one==other`, that both hold the same. What changes: `flag=value`, `hask+1`, `other-1`, `all-1` (everybody but the player), `all-1/thread` (and but them), `board:hask`, `leave:hask`.
  // The names of the script, and the voices that they are (story/cast.js).
  const WHO = { kai: 'hero', juno: 'heroine', fourteen: 'synthetic', hask: 'kryx', tikka: 'kryllian', ivo: 'pilot', thread: 'rift-spinner', okoro: 'captain', contact: 'contact', corvane: 'corsair', devourer: 'devourer', linden: 'bloomstrider', odile: 'valerius', bram: 'joric', caelis: 'celestiari', lisa: 'lisa-park', vashti: 'amaranth', setsu: 'kurogane', imani: 'kaelen', eventide: 'ethereal', leandro: 'solari', varga: 'volkov', nyx: 'nyx', celestia: 'celestia', sorrel: 'thornbind' };
  const id = w => WHO[w] || w, value = v => v === 'true' ? true : v === 'false' ? false : /^-?\d+$/.test(v) ? +v : v;
  const one = t => {
    let m; if (t[0] === '!') { const f = one(t.slice(1)); return S => !f(S); }
    if ((m = /^play:(\w+)$/.exec(t))) return S => S.me === id(m[1]); if ((m = /^with:(\w+)$/.exec(t))) return S => S.has(id(m[1])); if ((m = /^([AB])(\d)$/.exec(t))) return S => S.ways[m[2]] === m[1];
    if ((m = /^tie:(\w+)([<>])(-?\d+)$/.exec(t))) return S => { const n = S.ties[m[1] === 'other' ? other(S.me) : id(m[1])] || 0; return m[2] === '>' ? n > +m[3] : n < +m[3]; };
    if ((m = /^(\w+)==(\w+)$/.exec(t))) return S => S.flags[m[1]] === S.flags[m[2]]; if ((m = /^(\w+)=(.+)$/.exec(t))) return S => String(S.flags[m[1]]) === m[2]; if (/^\w+$/.test(t)) return S => !!S.flags[t]; throw new Error('condition? ' + t);
  };
  const cond = text => { const all = text.trim().split(/\s+/).filter(Boolean).map(one); return S => all.every(f => f(S)); };
  const change = t => {
    let m; if ((m = /^board:(\w+)$/.exec(t))) return S => S.board(id(m[1])); if ((m = /^leave:(\w+)$/.exec(t))) return S => S.leave(id(m[1])); if ((m = /^all([+-]\d+)(?:\/(.+))?$/.exec(t))) { const but = (m[2] || '').split('/').map(id); return S => S.all(+m[1], but); }
    if ((m = /^(\w+)([+-]\d+)$/.exec(t))) return S => S.rel(m[1] === 'other' ? other(S.me) : id(m[1]), +m[2]); if ((m = /^(\w+)=(.*)$/.exec(t))) return S => { S.flags[m[1]] = value(m[2]); }; throw new Error('act? ' + t);
  };
  const acts = text => { const all = text.trim().split(/\s+/).filter(Boolean).map(change); return S => all.forEach(f => f(S)); };
  function script(text) {
    const out = {}, texts = []; let scene = null, stack = [];
    const add = q => stack.at(-1).list.push(q), line = (who, mood, say) => { const w = id(who); if (!(w in CAST) && !(w in VOICES) && !['me', 'other', 'note'].includes(w)) throw new Error('who? ' + who); texts.push([scene.id, who, mood, say]); return [w, w in VOICES || w === 'note' ? '' : mood, say]; };
    for (const raw of text.split('\n')) {
      const l = raw.trim(); let m; if (!l) continue;
      if ((m = /^# (\w+)(.*)$/.exec(l))) { if (stack.length > 1) throw new Error('open in ' + scene.id); scene = { id: m[1], lines: [] }; for (const k of m[2].trim().split(/\s+/).filter(Boolean)) scene[k] = true; out[m[1]] = scene; stack = [{ list: scene.lines }]; continue; }
      if (l === '[else]') { const q = stack.pop(), n = { when: S => !q.when(S), lines: [] }; stack.at(-1).list.push(n); stack.push({ list: n.lines, when: n.when }); continue; }
      if (l === '[end]') { stack.pop(); continue; } if ((m = /^\[(.+)\]$/.exec(l))) { const n = { when: cond(m[1]), lines: [] }; add(n); stack.push({ list: n.lines, when: n.when }); continue; }
      if (l === '{') { const ways = []; add({ ask: S => ways.filter(o => o.when(S)) }); stack.push({ ways, list: null }); continue; }
      if (l === '}') { stack.pop(); continue; }
      if (l[0] === '>') { const at = l.indexOf(': '), head = l.slice(1, at).trim().split(/\s+/), mood = GESTURES.includes(head.at(-1)) ? head.pop() : 'neutral', [say, does = ''] = l.slice(at + 2).split(' | '), o = { when: cond(head.join(' ')), mood, act: acts(does), lines: [] }; if (say !== '-') { o.say = say; texts.push([scene.id, 'answer', mood, say]); } const q = stack.at(-1); q.ways.push(o); q.list = o.lines; continue; }
      if (l[0] === '=') { add({ act: acts(l.slice(1)) }); continue; } if (l === '.gap') { add({ gap: true }); continue; } if (l === '.cut') { add({ off: true }); continue; } if (l === '.thud') { add({ thud: true }); continue; } if ((m = /^\.ring (\w+)$/.exec(l))) { add({ ring: m[1] }); continue; }
      if (l[0] === '*') { add(line('note', '', l.slice(1).trim())); continue; }
      if ((m = /^\((\w+)\)(?: (\w+))?: (.+)$/.exec(l))) { const w = id(m[1]); add({ when: S => other(S.me) === w, lines: [line(m[1], m[2] || 'neutral', m[3])] }); continue; }
      if ((m = /^(\w+)(?: (\w+))?: (.+)$/.exec(l))) { add(line(m[1], m[2] || 'neutral', m[3])); continue; } throw new Error('line? ' + l);
    }
    Object.defineProperty(out, 'texts', { value: texts }); return out;
  }
  // What the visor can hold: a long line goes in several boxes, cut at the end of a sentence.
  const BOX = 118;
  function boxes(text) {
    if (text.length <= BOX) return [text]; const out = []; let now = '';
    for (const s of text.match(/[^.!?…。！？]+(?:[.!?…。！？]+["»”’']*\s*|$)|[.!?…]+\s*/g) || [text]) { const all = now + s; if (all.trim().length > BOX && now) { out.push(now.trim()); now = s; } else now = all; }
    if (now.trim()) out.push(now.trim());
    return out.flatMap(t => { const rows = []; while (t.length > BOX) { let i = Math.max(t.lastIndexOf(', ', BOX - 1), t.lastIndexOf('; ', BOX - 1), t.lastIndexOf(': ', BOX - 1)); if (i < BOX * .4) i = t.lastIndexOf(' ', BOX - 1); if (i < 1) i = BOX - 1; rows.push(t.slice(0, i + 1).trim()); t = t.slice(i + 1).trim(); } rows.push(t); return rows; });
  }

  // Chapter Three, A Name for It. The script is docs/propuestas/guion-capitulo-3.md. A, the hive; B, the crystal. How it is written: script.js.
  const THREE = script(`
# arrive stop
[echo]
  contact: He follows you at {min} minutes. It used to be fifteen. Have you spoken to anyone? Do not tell me. I could not afford it.
[else]
  contact: He follows you at {min} minutes, the same as before. I do not know what you have done, but keep doing it.
  kai: We haven't done anything.
  contact: That.
[end]
.cut
kai complicity: The one from the party. Ten credits says the costume doesn't come off, even to sleep.
juno: I'm not going to bet on the clothes of somebody who's saving our lives.
kai laughter: There's a convention, on Cygnus. I delivered some boxes. Four thousand people with ears, and the only one getting strange looks was me.
juno surprise: So what did you do?
kai complicity: Bought a pair. Eight credits.
juno: You never told me that.
kai neutral: I had a really good time. Nobody asked me who the captain was.

# hive
kai surprise: It's a beehive. Nobody said "beehive."
juno boredom: They said the walls were warm.
kai embarrassment: I was thinking central heating.
fourteen: There are three hundred and forty-three capsules set in the wax. They are clean.
juno: Clean how?
fourteen: As in cleaned. There is a wasp licking a window. It has been at it for a while. Now it is doing the corner.
kai fear: Is it eating them?
fourteen: They are being turned, so that they do not get sores. At the station we had a protocol for that.
juno: And?
fourteen sadness: And we did not do it.
[with:tikka]
  tikka: Thirty-four degrees in every cell. Not half a degree over.
  kai complicity: You're not going to say something nice to it?
  tikka boredom: To the wall? It is alive. That would be strange.
[end]
[with:hask]
  hask: I said honey.
  kai surprise: You said honey. You didn't say *this*.
  hask: Smells of a clean kitchen. I don't trust it. A kitchen like this belongs to someone who plans to eat.
[end]

# hollow
crystal: …no, you get the bread, I'm out late today…
crystal: Can you hear me? I can hear you. And now?
crystal: You hang up. No, you. No, you hang up…
kai laughter: What is this, a switchboard?
fourteen: They are the conversations that were on the network at 14:27. The crystal kept the last thing it heard.
kai: …
crystal: Well, that was it, really. I just felt like talking.
juno sadness: Turn the speakers off.
fourteen: It is not the speakers.
[with:hask]
  crystal: Where's Hask gone? —To call those two. —Well, it's getting cold.
  * The two of them look at Hask. Hask looks at the ice.
  hask: They were eating.
  .gap
  hask: Good.
[end]
[with:ivo]
  ivo fear: Am I on there? Can you hear me, in there somewhere?
  fourteen: No.
  ivo: Better.
  .gap
  ivo embarrassment: Sure?
[end]

# foundA
fourteen: There are two asleep. One has a lantern round her neck. The other has an auction catalog. The one with the lantern is in the catalog.
juno surprise: What do you mean, she's in the catalog?
fourteen: "Lot nine. Seed freighter in good condition, with contents. Includes ornamental plant, large."

# awakeA stop
odile: Don't touch anything, it has all been inventoried. And who might you be?
fourteen: Fourteen. Rescue.
odile surprise: How marvelous. And it talks all by itself?
linden: Good morning. Am I there yet?
.gap
linden complicity: Somebody has tucked me in with wax. How thoughtful.
odile embarrassment: Oh, dear God. The plant.
linden surprise: Do we know each other?
odile embarrassment: You see, this is very awkward. I'm afraid I bought you.
* Odile shows her the catalog. Linden reads all of it, slowly, and turns it over in case there is more.
linden: "Ornamental."
odile: I didn't write the entry. I intended to complain.
linden complicity: No, no, it's very kind. And I went to sleep without combing.
linden: And who did you pay?
odile: The liquidator.
linden surprise: What liquidator?
.thud
fourteen fear: The wasps are here.
= board:linden board:odile
.gap
odile laughter: What a fine reproduction. It even smells. Which museum is it from?
kai: It's ours. The engine's from this spring.
odile complicity: Of course it is, young man. And the jacket is lovely too.
.gap
odile: What are they asking for this?
juno: The box isn't for sale. Why, what's it worth?
odile fear: I don't know.
juno: Roughly?
odile fear: I'm telling you I don't know. That has never happened to me before.

# foundB
fourteen: There are two asleep. One has a blanket. The other one put it on him, and fell asleep in the chair beside him.

# awakeB stop
bram: House Joric, Search and Rescue of Survivors. Stay calm.
* He takes a very worn card out of his breastplate, and reads.
bram: "You have been found."
kai complicity: We found you.
* He looks at the card. He turns it over. He looks at it again.
bram embarrassment: That isn't on here.
juno: Survivors of what?
.gap
bram surprise: What year is that ship?
kai: This one.
bram: I see. We'll talk later. First let's get the boy out of here.
.gap
caelis fear: Who turned it off?
fourteen: Turned what off?
caelis: There was a note. All the time, all my life. It was like hearing the neighbors through the wall: you paid no attention.
.gap
caelis sadness: The neighbors are gone.
= board:bram board:caelis
.gap
caelis: How many have you rescued, sir?
bram: Counting you, one.
caelis: This month?
* Bram is very busy with a buckle.

# sysA
fourteen: Three hundred and forty-one cells full, and eleven empty. Two were yours. The other nine are clean as well.
kai surprise: Empty why?
linden: Because the queen eats too, sprout.
kai fear: Who cleans the window of somebody they're going to eat?
linden: Anyone with a vegetable garden. I tend to see it from the lettuce's side.
odile: Nine out of three hundred and fifty-two. I've lived in cities with worse numbers.
.gap
odile embarrassment: …No. Break it.
linden: And tomorrow? They wake up in the dark, with no ship, and hungry. Here at least somebody knows when they need turning.
odile fury: It eats them.
linden sadness: Some.
odile: How many does it have to eat before it's wrong? Give me a number.
.gap
odile sadness: I haven't got one either, and it's what I do for a living.
fourteen: I have asked them.
juno: Asked who?
fourteen: Them. I sent the question to every capsule, with two boxes: yes and no.
juno sadness: Fourteen, they're asleep.
fourteen: That is why there are three hundred and forty-one abstentions.
odile: Nobody has said no.
linden: Nobody has said yes.
(kai) sadness: One of them's wearing slippers. I can see them from here.
(juno): And who's going to turn them tomorrow? You? There are three hundred and forty-one of them, {K}.

# brokeA
linden: Well. That's that. I'm going to need blankets. How many blankets are there?
kai embarrassment: Four.
linden: …Four.

# leftA
kai sadness: They were checkered. The slippers.
odile: Let the record show that I objected.
juno: What for?
odile sadness: I don't know. So that it's on the record.

# sysB
bram: Where I come from, a letter to another planet costs two months' pay. Nobody spends two months' pay telling you to buy bread. People only write when somebody has died.
bram sadness: My mother used to see the mailman coming and shut the door.
crystal: …and get some milk too…
bram sadness: It's the first time I've heard somebody spend a call on milk.
.gap
bram: It has to be broken. This can be heard from very far off, and we're not the only ones hearing it. Everything that's hungry comes this way.
caelis: They're people.
bram: They were, son. The dead are out of danger. It's the only good thing about them.
caelis fury: They're not dead. They're halfway through a sentence.
fourteen: I have answered one.
juno: Which one?
fourteen: The one about the bread. I said that I would get it.
juno sadness: Fourteen, he can't hear you.
fourteen: I know. But it did not look as if anyone was going to.
(kai) sadness: It's all that's left of them, and it's silly stuff, right? And I don't want it to get lost.
(juno): Every ship that comes by is going to stop and listen, the same as us. And that thing comes behind.
[with:hask]
  hask: Break it or leave it. I've heard them now.
[end]

# brokeB
crystal: …the milk… —can you hear… —you hang… —the bread… —well, that was…
.gap
bram: How many were there?
fourteen sadness: I did not have time to count them.
* Bram takes out a pencil, and his list.
bram: "The one about the bread." "The one out late." "The one who said you hang up."
.gap
bram sadness: "And the other half."

# leftB
fourteen: I think that it is our turn.
kai surprise: What? Mine? Uh… Hi. We're the Marrows. We're fine.
.gap
kai embarrassment: There's cake in the fridge. No, there isn't. I don't know why I said that.
juno sadness: Leave it like that.

# nameA stop
linden: You mentioned a liquidator before.
odile: Before, I had only just got up. Is there any sugar?
linden: What was being liquidated?
odile: Where were you taking those seeds?
linden complicity: To Nearly There.
kai surprise: Nearly where?
linden: That's what it's called. They voted for the name on the way, and once they got there they hadn't the heart to change it. It's small. They're expecting the seeds for spring. I'm two days late, but I sent word.
* Odile puts down her cup.
odile sadness: It was from there.
linden: What was?
odile: Lot nine. And eight. All of them. One was the houses.
linden: You don't sell houses with people in them.
odile sadness: No.
* A flower has come out behind Linden's ear. She takes it off and leaves it on the table.
juno: When was this auction?
odile: In sixty.
juno: Sixty of what?
odile: Of the Silence.
juno fear: What silence?
odile: Which one do you think? The Silence. When the gates…
.gap
odile fear: This is not a reproduction.
kai: No.
odile: When did they stop, for you?
juno sadness: This afternoon.
.gap
odile: At first it had no name. People said "that business with the gates." But then it had to go into the contracts, and you can't put "that business with the gates" in a contract.
odile: Now it's a holiday. The banks close. At two twenty-seven there's a minute's silence, and at two twenty-eight the shops open, because of the sales.
kai: Sales of what?
odile: Mattresses, mostly.
.gap
odile sadness: I don't know why I'm telling you this. Shall I go on? I'm not charging.
linden: I'll go on. I was there. The first year, nobody planted.
kai: Why not?
linden: Because it was going to get fixed. A matter of days, everybody said so. Why start digging, if the bread comes on Tuesday? They weren't stupid. It's just that somebody had always come.
linden: A sack of grain feeds a house all winter. Planted, it gives ten sacks in the fall. What you can't do is eat it and plant it. So to plant one, you need two.
linden sadness: Whoever had two had ten by the next fall. Whoever had one had a good winter, and in March you could hear the ladle hitting the wood. At night you could hear it all along the street.
kai sadness: And they didn't ask the other one?
linden: Of course. And they were given. One sack now, two in the fall. It was very reasonable. In five years, the street belonged to somebody.
* Odile has been turning the key round her neck for a while.
odile sadness: My grandfather had two sacks.
odile sadness: There's a portrait of him in the lobby. Underneath it says "Visionary."
juno fear: How many died?
odile fear: Don't ask me for a number.
.gap
kai sadness: I've got a shirt at the dry cleaner's. I was supposed to pick it up on Thursday.

# nameB stop
juno: You put a card away before.
bram: Yes, ma'am.
juno: Give it to me.
bram: It has to be read out loud. That's point one. Sit down, please. That isn't on the card. That's me.
* He puts on his reading glasses. They are too small for him.
bram: "Two. You are safe."
bram: "Three. Offer something hot." Careful, it burns.
bram: "Four. At 14:27 the gates stopped, and they never worked again. That day is known today as the Great Silence."
kai fear: Why is it called that?
bram sadness: Because nobody answered.
juno fear: It says "today."
bram: Yes. "Since then," and here there's a gap. It's filled in with a pencil, so that it can be rubbed out every year.
juno: What does it say?
bram sadness: Eighty-eight.
* The water is still boiling. Nobody gets up to turn it off.
bram: "Five. Do not say that you are sorry: they do not know yet what for."
bram: "Six. Do not leave them alone."
kai: Is there a seven?
bram: "Seven. Repeat six."
.gap
juno: Who wrote it?
bram: It isn't signed. Somebody who gave it a lot of thought.
kai: How many people have you read it to?
bram: You.
juno surprise: In eighty-eight years you haven't found anyone?
bram: It's a small department. There's me, and there's a kettle.
kai: And they don't shut it down?
bram: They try. We cost four thousand credits a year, counting the tea. In eighty-eight years, three hundred and fifty-two thousand. In Accounting they divide it by the people rescued, to see what each one comes to.
juno: And there are none.
bram complicity: And you can't divide by none. They can't say it's too expensive, because the sum doesn't come out. If I'd found somebody, they'd have closed me the next day.
kai: And now?
* Bram counts on his fingers.
bram: The boy and the two of you. Three.
fourteen: Four.
.gap
bram: Four. Eighty-eight thousand a head.
.gap
bram sadness: Well, they'll close me. Drink up, it's getting cold.
[with:hask]
  * It is five: there is one more from the same day, asleep, who does not know yet. {J} opens her mouth to correct it, looks down the hall, and shuts it.
[end]
bram: At school there's a minute's silence, every year. It never works. There's always one kid who gets the giggles.
.gap
bram embarrassment: It was me.
.gap
kai sadness: I've got a shirt at the dry cleaner's. I was supposed to pick it up on Thursday.

# truth stop
juno fury: You knew.
contact: Yes.
kai: And it didn't cross your mind to tell us?
contact: Several times. I could not find a way to charge for it.
kai fury: To charge?
contact sadness: If I give bad news for free, it looks as if I did not care. If I charge, it looks as if I were glad. I have been at it all day.
* It has lowered its head, and all that can be seen of it is the tips of the ears. Nobody mentions the costume.
juno: How many years is it? Really.
contact: The last calendar that I saw said one hundred and three.
juno: Where did you see it?
contact: That one does cost.
.gap
contact sadness: The other one does not. And I am sorry about the other one. I do not charge for that either.

# log stop
fourteen: Shall I write it down?
kai: Write what down?
fourteen: The distance. It was blank, and now we know it.
juno: Who reads the log?
fourteen: Everyone. I leave it open on the table. They like the notes.
(kai) sadness: Not today. Let them have dinner in peace for one night. It'll still be a hundred and three tomorrow.
(juno): It's theirs. We've known for five minutes, and we're already deciding who else gets to.
[B3]
  caelis fear: What happened? You all went cold, the three of you at once.
[end]
{
>play:juno neutral: Write it down. Every digit. | years=told juno+1
>play:kai sadness: Write it down. But I'll tell them. I don't want them reading it alone. | years=told juno+1
>play:juno neutral: Put "pending confirmation." | years=hidden kai+1
  [B3]
    = caelis-1
    caelis sadness: Fine. Don't tell me. But don't tell me it's nothing, because I can feel that too.
  [end]
>play:kai embarrassment: Put that we don't know. | years=hidden kai+1
  [B3]
    = caelis-1
    caelis sadness: Fine. Don't tell me. But don't tell me it's nothing, because I can feel that too.
  [end]
>: - | years=quiet all-1/thread
  * Fourteen leaves the gap as it is.
}

# beforeA
fourteen: The queen is coming.
linden: She's coming to count. She's two short.
kai fear: Which two?
linden complicity: Us, sprout.

# beforeB
bram: Get behind me.
juno: Bram, we're in a ship.
bram: Then behind me, inside the ship.
[crystal=broken]
  caelis: He isn't angry. It's just that the only thing you can hear now is us.
[else]
  caelis: He isn't angry. He's spent his whole life listening to people talk who don't answer him, and he wants to sleep.
[end]

# afterA stop
kai: It's over.
linden: I'd say not. Look over there, at the back.
fourteen: They have picked up a larva. They are feeding it.
kai: What's so special about that one?
linden: Nothing. They're feeding it better than the others.
odile surprise: And that's all it takes to make a queen?
linden: That's all it takes to make a queen.
odile sadness: …We do the same in my House.

# afterB stop
kai sadness: The neighbor downstairs.
caelis: What?
kai: The one who bangs on the ceiling with a broom. Poor guy.
* Bram takes the list out again.
juno: Are you going to write down the snake?
bram sadness: I don't know what it was called. I've put "the neighbor downstairs."

# table stop
[years=told]
  * The log is open. They read it standing up, one after another, without pushing.
  fourteen: In one hundred and three years nobody will have renewed my license. I am working without a permit.
  kai complicity: I think that doesn't matter anymore, Fourteen.
  fourteen surprise: Then, may I leave?
  juno: Whenever you want.
  .gap
  fourteen: I will stay. I wanted to know whether I could.
  [with:hask]
    * Hask looks at the seven plates.
    hask sadness: A hundred and three. Then they are late. I am late too, some time.
    * He picks them up. He stands there with them for a while, and puts them back.
  [end]
  [with:tikka]
    tikka: Then somebody must have fixed it by now. The engine. They will have had time.
    [A3]
      odile sadness: We use pearls. One burns up on every trip. No. Nobody fixed it.
    [else]
      bram sadness: We use pearls. One burns up on every trip. No. Nobody fixed it.
    [end]
    tikka sadness: Oh.
    tikka flirtation: …Then it is still you and me, engine.
  [end]
  [with:ivo]
    ivo: And who won the race?
    * Nobody knows.
    ivo sadness: Right. Well. I was in front.
  [end]
  [with:thread]
    thread sadness: It happened to me long ago. You get home and there is no one left to tell you that you are late. One gets used to it.
    .gap
    thread sadness: One does not get used to it. I always say so and it is not true.
  [end]
  [B3]
    caelis: Thank you for telling me out loud.
  [end]
  [with:hask]
    = away=kryx
    * The kitchen is cold. There is a note: "There is bread."
  [else]
    [B3]
      = away=celestiari
      * Caelis does not leave the bunk. The light under the door goes up and down.
    [else]
      [with:ivo]
        = away=pilot
        * Ivo is sitting in the shuttle, with the helmet on and the engine off.
      [end]
    [end]
  [end]
[end]
[years=hidden]
  * It is the happiest dinner that this ship has ever had. They all talk about what they will do on the first day.
  [with:hask]
    hask laughter: Tuesday the firewood man comes. I must be there.
  [end]
  [with:tikka]
    tikka embarrassment: I left my bench in a mess. Two years. The shame, whoever walks in.
  [end]
  [with:ivo]
    ivo laughter: I've got a bet to collect. They're going to hear me coming.
  [end]
  [with:thread]
    thread sadness: How well you do it. I used to make that face too.
  [end]
  [A3]
    odile: I'm not in the habit of keeping a secret without somebody buying it from me.
  [else]
    bram: The card doesn't say what to do about the others. I've looked on both sides.
    kai: Aren't you hungry?
    caelis sadness: They're all so happy…
    .gap
    caelis: All but two.
  [end]
[end]
[years=quiet]
  * The gap is still blank. They come by one at a time to look at it. Nobody asks.
  fourteen: Would anybody like me to explain it?
  * They all have something to wash.
[end]

# line stop dim
[A3]
  devourer sadness: Shall I go on?
[else]
  devourer: Can you hear me? I can hear you.
[end]
.ring line3
[line3]
  {
  >play:juno A3 neutral: Go on. | gap3=true
  >play:juno B3 neutral: I can hear you. | gap3=true
  >play:kai A3 neutral: Depends. What comes next? | gap3=true
  >play:kai B3 neutral: Yeah, I can hear you, man. Where are you? | gap3=true
  }
  [A3]
    devourer sadness: I'm not charging.
  [else]
    devourer: You hang up.
  [end]
  .gap
  .gap
  juno: Echoes don't choose.
[else]
  .gap
  [A3]
    devourer sadness: Shall I go on?
  [else]
    devourer: Can you hear me? I can hear you.
  [end]
  .cut
[end]

# ahead
prosperity: FREIGHTER PROSPERITY. ALL AWAKE. DO NOT RESCUE US TWICE.
fourteen: It is the first one that says "awake."
juno surprise: Twice?
kai: Maybe the first time went really badly.

# back1
kai boredom: Two twenty-seven.
juno: I know.

# back2
juno: How many is that?
fourteen: Would you like the number, or shall I say "a few"?

# backbloomstrider
linden: Oh. Was that dying? I've had worse winters.

# backvalerius
odile: I want it noted that I paid for the whole trip.

# backjoric
bram: "Two. You are safe."
.gap
bram: I need a word with whoever wrote this.

# backcelestiari
caelis fear: You all screamed at once. I don't know which scream was mine.
`);

  // Chapter Four, Day One. The script is docs/propuestas/guion-capitulo-4.md. The same day twice: `d1…` are the scenes of the first time, and `d2…` those of the second. How it is written: script.js.
  const FOUR = script(`
# storm stop
contact: He follows you at {min} minutes. In there it will not matter, because the minutes in there keep their own hours.
juno: What do you mean, their own?
contact: I do not know. I am telling you for free because I do not know.
.thud
* Both of Contact's ears turn to the left. First one, and then the other.
juno surprise: …
contact: What?
juno: Nothing.
.cut
juno fear: They moved.
kai: What did?
juno: The ears. They turned toward the thunder.
kai complicity: There's a motor in them. Not in mine, mine were eight credits, but they had some for forty with a motor.
juno boredom: And who pays forty credits to have their ears move?
kai laughter: Oh, man. There was a line.
.gap
kai: It's so you don't have to say things. You put them down, and people already know it's been a bad day.

# d1six
kai surprise: It's moving.
juno: Don't touch it.
kai: I haven't touched it.
fourteen: Two minutes past six. Three minutes past six.
.gap
fourteen surprise: I had forgotten that they did that.
kai: Is that a ship, up ahead?
juno: With all its lights on.
fourteen: Short and long. Six times. And then again from the start.

# d1lisa stop
lisa: You're two minutes late. Today you went to look at the buoy on the left.
kai surprise: Do we know each other?
lisa: I know you two. Lisa Park. Now you say "nice to meet you," and she asks what's nice about it.
kai: Nice to…
juno: What's nice about it?
lisa laughter: That.
.gap
juno fear: How many times have we been here?
lisa: {times}. That I know of.
juno: What do you mean, "that you know of"?
lisa: We'll get to that. Open up, I've got coffee. And watch the elbow.
kai: What elbow?
= board:lisa lisa+2
* She brings a mug with a chipped rim. She puts it on the table, looks at it, and moves it a hand to the right. {K}'s elbow goes through where the mug was.
kai: What?
lisa: Nothing. Go on.

# d1pay
lisa: It's always Tuesday here.
kai: And does the bread come?
lisa surprise: …The same one does.
.gap
lisa: At midnight the day ends and starts over. Not another one: that one. At first you say, all right, one more Tuesday. And then you just know things. At a quarter past seven an egg falls in the galley. It took me eleven days to learn to catch it.
kai surprise: Hey! And what happened?
lisa sadness: The next day it fell.
.gap
lisa: What makes me sick is the pay.
juno: What pay?
lisa: They pay us by the day. Sixty credits, and there are nine of us. We're a hundred and seventy-eight Tuesdays in.
fourteen: Ninety-six thousand one hundred and twenty.
lisa: That's what I say. But the contract says that a day is when the clock goes past midnight, and here it doesn't. So they owe us five hundred and forty.
kai surprise: For half a year?
lisa: For today.
.gap
fourteen: Then the company has a crew that works every day, eats no food, gets no older and is paid once.
lisa fear: Don't say that too loud.
[A3 with:odile]
  * Odile has taken out a notebook.
  odile: And you say that the eggs come back? The same eggs?
  * She writes. She stops. She tears the page out and puts it in her pocket.
  odile embarrassment: Forgive me. It's a habit.
[end]
[B3 with:bram]
  bram fear: Don't let Accounting hear about this.
[end]
[A3 with:linden]
  linden: And you haven't tried planting anything?
  lisa: Tomatoes. Every morning.
  linden: And how do they do?
  lisa complicity: I'm wonderful at the first day.
[end]
[B3 with:caelis]
  caelis sadness: Nobody's afraid in there. Nobody's anything. It's like a waiting room once the magazines have run out.
[end]
[with:thread]
  thread: You are welcome.
  lisa: Thank you.
  * Nobody else has understood the conversation.
[end]

# d1cups
juno: You said nine. The registry says eleven.
lisa: There were eleven of us.
* She turns the mug around on the table.
lisa sadness: Two of them didn't want another Tuesday. In the morning there they were again, sitting at the table, and so angry… And one day they weren't.
kai sadness: The day didn't give them back?
lisa: There are things it doesn't fix, I guess. But it does the mugs. Every morning there are eleven on the table.
juno: And what do you do with the other two?
lisa: I wash them.
kai: Even if nobody's used them?
lisa: Those most of all.
[with:hask]
  * A plate is heard in the galley. Nothing else.
[end]

# d1noon stop
* 14:26. Nobody says a word. They have all found somewhere to see it from.
.gap
* 14:27.
.gap
* Somebody swallows.
.gap
* 14:28.
kai laughter: Hey! Hey, look at that! And twenty-eight!
juno sadness: That was all it was.
lisa: You always do the same. I never knew why.
fourteen: It is an hour that had got stuck.

# d1paid stop
lisa: And yours, what's inside it?
kai: My what?
lisa: The box. I heard it from outside. We've got a cousin of it down in the hold.
{
>play:juno neutral: We don't know. | paid=none
>play:kai laughter: No idea. But it purrs. | paid=none
>play:juno neutral: And yours? | paid=ask
>play:kai complicity: You first. | paid=ask
>: - | paid=quiet
}
.gap
lisa: They brought it on Monday. It wasn't on the manifest. No sender, and a label written by hand, in the most beautiful writing. I was paid up front.
kai embarrassment: …How nice of them.
lisa: That's what I said.
.gap
lisa sadness: I've had a hundred and seventy-eight Tuesdays to be sorry, and not one Monday. If this started a day earlier, I'd tell him no and that'd be it.
.gap
lisa sadness: One day. It starts one day late.
* The two of them look toward the hold. They say nothing.

# d1page
[A2]
  kai: You haven't seen half a freighter, have you? About this big, without the other part.
  lisa: It's written down. Page eleven.
  fourteen: There is no page eleven. It goes from ten to twelve.
  .gap
  fourteen: It has been taken out very neatly. Then somebody ran a cloth over it.
  lisa surprise: That can't be. In a hundred and seventy-eight days, nothing has ever gone missing here.
  hask: …
  * Tikka is cleaning a wrench that was already clean.
[else]
  lisa: Racing buoys, I've seen one. It's written down, on page eleven. It says the same silly thing over and over.
  ivo surprise: What silly thing?
  lisa: "I'm following you."
  .gap
  ivo laughter: Ha.
[end]

# d1gone
fourteen: The shuttle is missing. And Ivo is missing. He has left a note: "Ten credits says I'm back before dinner."

# d1night stop
lisa: I'm off to my bunk. At twelve everybody has to be in their place.
juno: And if not?
lisa: Tomorrow.
* She hurries down. She leaves the mug on the table.
= leave:lisa
lisa: These ten minutes are the best of the day. It's going to be wiped, so people say whatever they like. The cook and the captain have made up a hundred and forty times.
.gap
lisa sadness: The ones from outside forget it too. Nearly always.
.cut
* 23:58. There is nobody left in the galley but the two of them.
(kai): Hey. Does it really get wiped?
(kai) sadness: Okay. So, that night, when it rang…
(juno) fear: {K}. If this isn't going to count…
(juno) sadness: There's a paper I signed. The inspection. I put…

# d2six
kai surprise: It's moving.
juno: Don't touch it.
kai: I haven't tou…
.gap
juno surprise: You already said that.
kai fear: So did you.
fourteen: Two minutes past six. Three minutes… No. I refuse.
* On the galley table there is a mug with a chipped rim.
kai surprise: Wasn't that supposed to get wiped?
* The two of them look at each other. {K} starts looking for the sugar. {J} tells him where it is.
[B2]
  = board:ivo
  fourteen: There is a shuttle at the door. Ivo is inside. He has his seat belt on.
  kai: Ivo doesn't wear a seat belt.
  fourteen: That is why I mention it.
  ivo embarrassment: Something enormous brought me back. It buckled me in.
  .gap
  ivo fear: It patted me on the head.
[end]

# red
kai: That ship's just like ours.
juno: It's older.
kai fear: It's got the scratch from the garage door.
juno fear: Don't look at it. Keep going.

# d2lisa stop
lisa: You're two minutes late. Today you went…
kai boredom: Nice to meet you. What's nice about it? Meeting you. Open up, you left your mug.
.gap
lisa surprise: But I've got it here.
= board:lisa
* She puts hers down next to the other one. They have the same chip.
fourteen: There are two mugs. And one.
juno: It was in here when it struck twelve, and out there they needed eleven. So another one was put there.
kai: Who put it there?
lisa: The one that tidies up. It comes by every night, and by morning everything's the way it was. It doesn't go into your ship. It must be the box.
.gap
kai surprise: So, if at twelve you're in here…
lisa: Tomorrow there'll be another me out there.
kai laughter: So we can get you out. All of you.
lisa: Get us out, yes. What you can't do is make us stop being there.
.gap
lisa embarrassment: That's why we put it on the beacon. If you rescue us twice, there are two of us.
.gap
lisa: The captain says he'd rather have a bad Tuesday that he knows. The cook says one of him is plenty.
.gap
lisa sadness: Me, I never say yes. Because if I say yes, I'm not here anymore to remember it. So maybe I say it a lot.

# unsaid stop
* A quiet while. {OTHER} is in the galley, with {me:her|his} back turned.
{
>play:juno neutral: What were you going to tell me last night? | unsaid=asked other-1
  kai embarrassment: That I was hungry.
  * He isn't hungry.
>play:kai neutral: You were going to tell me something last night. | unsaid=asked other-1
  juno embarrassment: That a filter needs changing.
  * No filter needs changing.
>play:juno neutral: Do you want some coffee? | unsaid=left other+1
  kai: Yeah.
  .gap
  kai sadness: Thanks.
  * He has never said thanks for a coffee in his life.
>play:kai neutral: Shall I make coffee? | unsaid=left other+1
  juno: Yes.
  .gap
  juno sadness: Two sugars.
  * She takes it without sugar.
>: - | unsaid=quiet
  * They both stand there looking at the coffee maker, which makes a lot of noise.
}

# d2noon stop dim
kai laughter: Look, look. Here it comes. And twenty-six…
.gap
* 14:27. The visor comes on by itself.
devourer: You already said that.
.ring line4
[line4]
  {
  >play:juno fear: To whom? What did I say? | gap4=true
  >play:kai surprise: You remember yesterday too? | gap4=true
  >: - | gap4=true
  }
  .gap
  devourer: I know you two.
[else]
  .gap
[end]
.cut
lisa fear: Who was that?
juno: You don't know him?
lisa: No.
.gap
lisa fear: No, and that means he wasn't here yesterday.
* By the time anybody remembers to look at the clock, it is 14:31. They have missed it.

# d2paid stop
lisa: And yours, what's inside it?
{
>play:juno neutral: We don't know. | paid2=none
>play:kai laughter: No idea. But it purrs. | paid2=none
>play:juno neutral: And yours? | paid2=ask
>play:kai complicity: You first. | paid2=ask
>: - | paid2=quiet
}
[paid==paid2]
  * She says it along with {ME}, at the same time, word for word. Then she shrugs.
  lisa embarrassment: Sorry. I know that one.
[else]
  = lisa+1
  lisa surprise: You never gave me that one before.
  .gap
  * She stays there a moment with her mouth open.
[end]

# d2page
[A2]
  fourteen: There is a page eleven.
  tikka fear: But I already…
  juno: You already what?
  tikka embarrassment: …Eleven. I mean, there are eleven kinds of rust.
  .gap
  fourteen: "Log of the Prosperity, day 1. Page eleven. Half a freighter, adrift, heading for the big light. That cut was not made by a saw. No answer."
  tikka sadness: It says nothing else.
  fourteen: No.
  * {J} looks at Tikka. Hask looks where the page points.
  .gap
  hask: It is close. I can smell the paint.
  juno: That's three hours out, Hask. And that thing's behind us.
  hask: Yes.
  [years=told]
    hask sadness: I know it is a hundred and three. I want to tell them myself.
  [end]
  [years=hidden]
    hask: They had to be home on Tuesday.
    .gap
    hask sadness: Today is Tuesday.
  [end]
  [years=quiet]
    hask sadness: I don't mind them being late. As long as they get there.
  [end]
[else]
  kai: How was yesterday?
  ivo: I flew in a straight line for two hours. Then I noticed I didn't know what I was going to say to her.
  juno: You took the shuttle.
  ivo embarrassment: Since it didn't count…
  juno: It counted.
  ivo embarrassment: Right.
  .gap
  ivo sadness: Will you take me?
  .gap
  ivo sadness: She jumped right behind me. I told her it was… I told her it could be done.
[end]
(kai): Let's go. How could we not go? Look at his face.
(juno) sadness: If we go, it gets sooner to wherever the next ones are. And we haven't seen their faces, but they've got them.

# went stop
[A2]
  * Half a freighter, whole and clean. A table, seven chairs, and seven capsules that are not there: the bolts are in a little bag, tidily. On the table there is a piece of paper.
[else]
  * A buoy, and a place where there was a ship. On the buoy there is a piece of paper.
  buoy: I'M FOLLOWING YOU. I'M FOLLOWING YOU. LAST ONE THROUGH PAYS.
[end]
[A2]
  fourteen: "Received: half a freighter, in fair condition. Seven guests, in very good condition. To be returned against this receipt. Kindly do not lose it. C."
[else]
  fourteen: "Received: one racing ship, in fair condition. One guest, in very good condition. To be returned against this receipt. Kindly do not lose it. C."
[end]
kai surprise: He left a *receipt*?
[A2]
  juno fury: He took seven people and he left a receipt.
  .gap
  * Hask smells the paper.
  hask: They are alive.
  kai: You can smell that?
  hask: You can read that. Nobody writes "very good" about a dead man.
  * He folds it in four and puts it away in the handkerchief. Tikka is looking at the cut. She does not touch it. She says nothing to anything.
[else]
  juno fury: He took somebody and he left a receipt.
  .gap
  ivo: Last one through pays.
  * He reads the paper again.
  ivo sadness: Well, she paid.
[end]

# stayed
[A2]
  hask: Good.
  * He wipes his hands on the apron. They are clean.
  hask sadness: Good.
[else]
  ivo laughter: No, no, you're right. It was just for the ride.
[end]

# cousin stop
* The hold of the Prosperity. Lisa's box is bigger than theirs, and it beats slowly: short, long.
lisa: It thinks it's taking care of us.
kai: Who does?
lisa: That. It came on in the storm, with the ship breaking up. And it found a day when all eleven of us were alive and nothing was happening, and it said: this one.
.gap
lisa sadness: It's a good Tuesday, if you look at it. Nothing breaks. Just the egg.
.gap
lisa: You can hear yours coughing from outside. There's enough here for both. You plug it in and that's that, it takes two minutes.
lisa: Eleven thirty-one. At thirty-three I start saying goodbye. You have time for one question. You always have time for one.
{
>play:juno neutral: How much power does it give? | price=power
>play:kai neutral: Will that get us there? | price=power
>play:juno fear: What happens to you if we plug it in? | price=told
>play:kai fear: What about you? Are you left with nothing? | price=told
>: - | price=told silent=true
}
[price=power]
  lisa: Plenty. I don't know where you're going, but you always say it's far.
  kai: And they're giving it to us for free. How nice of them, huh?
  juno: …I don't like it.
[else]
  [silent]
    .gap
    lisa surprise: You're not asking anything?
    lisa: …Okay. Then I'll tell you.
  [else]
    lisa surprise: You don't ask that one much.
  [end]
  lisa: Your box takes the time off you, right? Well, it has to go somewhere. It's carrying all of it inside, and that's why it coughs. If you plug it in, it lets go of it there.
  juno: How much is it carrying?
  fourteen: One hundred and three years.
  lisa: In Tuesdays.
  fourteen: Thirty-seven thousand six hundred and twenty. Depending on the leap years.
  kai fear: And would they notice?
  lisa: At a quarter past seven. Every day.
  .gap
  lisa: From outside you can't tell. Anybody who comes by next month will see a ship that's been lost for half a year.
  .gap
  lisa sadness: It's only on the inside.
  (kai) sadness: There are nine of them, {J}. I've seen their mugs.
  (juno) sadness: There are nine. And the ones asleep out there are thousands, and if the box goes out, none of them wakes up.
  (juno) sadness: I'm not saying it because I like it.
[end]

# plugged stop
[price=told]
  lisa sadness: Okay.
  * She goes to the galley.
  lisa sadness: Okay.
  * The water is running. She is washing the mugs.
[else]
  fourteen: The lights were going short and long six times. Now they do not stop.
  lisa: No. They don't stop now.
  juno fear: What have we done?
  lisa: Given them time. A hundred and three years, more or less.
  kai fear: Why didn't you tell us?
  lisa: Other times I did.
  .gap
  lisa sadness: And you did it just the same. Today I wanted to see if you'd ask.
[end]

# unplugged
lisa surprise: No?
kai: No.
lisa surprise: …So what do I do now with the two minutes?

# goodbye stop
* Lisa has written something in her notebook, and she tears out the page.
lisa: I'm leaving it for the other one. She'll need it more. I know it by now.
juno: And that page?
lisa: It says that I left. I don't want her to find out like that.
kai: She won't remember?
lisa: Not today. She'll get up, she'll see the notebook says a hundred and seventy-seven, and she'll write down a hundred and seventy-eight.
.gap
lisa sadness: Maybe that's why she never gets to a hundred and seventy-nine.
fourteen: Because somebody always leaves?
lisa sadness: Because it's always the one who knows that leaves.
.gap
kai: Are you leaving her anything? The other one.
lisa: I left the mugs washed. All eleven.

# before
lisa fear: That's the one. It isn't bad. It's just missing one.
kai: One what?
lisa: Me.

# over stop
kai: Is that it? Did it break? Doesn't it repeat anymore?
lisa: No. Tomorrow it'll be there again. The first thing it tidies up is itself.
juno: Then what was the point?
lisa: Today isn't going by.
.gap
* 00:00. Nobody breathes. 00:01.
.gap
lisa surprise: Oh.
* She looks at her hands. She looks at the table. The two mugs are still there.

# out stop
lisa: What time is it?
kai embarrassment: Two twenty-seven.
lisa: Okay. And after that?
juno: After that, too.
lisa surprise: What do you mean, too?
.gap
fourteen: There is no day here. There is an hour. It is quite roomy.
* Lisa has taken out a new notebook. She has written "Day" and is still holding the pencil up.
lisa: When does a hundred and seventy-nine start?
fourteen: I leave that one blank. It is very restful.
.gap
[years=told]
  lisa: Has anybody mentioned the years yet? Because other times I put my foot in it.
  fourteen: They have.
  lisa embarrassment: Phew. Thank goodness.
[end]
[years=hidden]
  lisa: Hey, that thing about the hundred years, how are you all tak…
  * {J} looks at her. {K} looks at her.
  lisa embarrassment: …The hundred tears. In the seat covers. I was wondering how you were getting on with them.
  kai: Badly.
  lisa: I thought so.
  .gap
  lisa sadness: It isn't the first time I've covered this up for you.
  .gap
  lisa: Sometimes it goes well.
[end]
[years=quiet]
  * She stops in front of the log, looks at the gap, looks at all of them, and closes it.
  lisa: Okay. So you're the kind that keeps quiet.
[end]

# table stop
[years=told]
  [away=kryx]
    * The galley is cold. The note is still there: "There is bread."
    lisa: What's for dinner?
    kai embarrassment: I don't know. It's been days since…
    lisa surprise: You don't know? *Nobody* knows?
    fourteen: It has not been decided.
    lisa laughter: It hasn't been decided!
    * A door opens in the hall. Hask stays in the doorway.
    hask: How long since you ate something different?
    lisa: A hundred and seventy-eight days.
    * He looks her up and down. He rolls up his sleeves.
    hask: Sit.
    = away=
  [end]
  [away=celestiari]
    * The door of a bunk opens.
    caelis surprise: Who's that happy? You can hear it from here. It's…
    .gap
    caelis: It's all lukewarm.
    lisa embarrassment: Sorry. It's just that I'd never seen this hallway before.
    = away=
  [end]
  [away=pilot]
    * Ivo is still in the shuttle, with the helmet on.
    lisa complicity: Ten credits if you know what I'm going to do now.
    [petition=stayed]
      .gap
    [end]
    ivo: …What are you going to do?
    lisa laughter: How should I know! How should I know!
    * He takes the helmet off to see her better.
    = away=
  [end]
[end]
* There are two mugs on the table, both the same. {K} is telling a story with both hands. Without looking, Lisa moves one of them a hand to the right.
kai: What?
lisa: Nothing. Go on.
* And {J}, who has never broken a plate in her life, gets up for the salt and knocks over the other one.
.thud
.gap
juno embarrassment: Sorry. I didn't… Sorry.
* Lisa has crouched down. She is looking at the pieces from very close, without touching them.
lisa surprise: I didn't have that one.
juno: I'll pay for it.
lisa: Is it still going to be broken tomorrow?
kai: Well… yeah. Sure.
lisa: And the day after?
fourteen: Broken mugs stay broken. I have not read anything against it.
.gap
lisa laughter: …
* It starts quietly, and she can't stop. She has to sit down on the floor. By the end nobody knows quite what it is.
[with:hask]
  * Hask puts a plate in front of her, on the floor, and gives her a fork.
[end]

# back1
lisa: {times}.
kai: What's that?
lisa: Nothing. Next time, go right.

# back2
juno boredom: At least here you die on a Tuesday too.

# back3
fourteen: I died before breakfast. I do not know whether it counts as a shift.

# backpilot
ivo surprise: It buckled me in again!

# backrift-spinner
thread: I already told you this one tomorrow.

# stars
lisa surprise: Has that always been there?
kai: The star?
lisa surprise: …There are more?

# hit
lisa: Twenty past seven. Here comes the one that hit you. From above.

# rock
lisa complicity: That rock's got your paint on it.

# fell
lisa fear: Not here. Turn around. Trust me, not this way.

# room
lisa surprise: There was a room there?
.gap
lisa surprise: I've been here half a year, and there was a room?

# clean
lisa: Well, I've got nothing to tell you today. It feels so strange.
`);

  // Between the fourth chapter and the fifth: Fumes, in Hydros Prime. The script is docs/propuestas/guion-hydros-prime.md. How it is written: script.js.
  const HYDROS = script(`
# half stop
kai: Come on, gorgeous.
.gap
kai: Come on.
juno: How long is it since the box made a sound?
fourteen: Four minutes.
.gap
fourteen: This time I said so.
[cousin=plugged]
  contact: That box has one gate left in it.
  kai surprise: But we just filled it up.
  contact: You took off it what was weighing it down. You did not feed it.
[else]
  contact: That box has half a gate left in it.
  kai: What's half a gate?
  contact: The going in.
[end]
juno: Can it be filled?
contact: Nobody knows. It can be left to rest. There is a smaller thing that does the same work.
lisa surprise: Are you talking about a pearl?
juno: What pearl?
lisa: Well… a pearl. What you put in to jump. What do you people jump with?
kai: With a gate.
lisa embarrassment: Oh, that's right.
.gap
lisa: It's a ball, about so. The time that should land on you, it eats it instead. They gave us ours in a little box with a clasp. You signed when you took it, and you signed when you gave back what was left.
juno: And what was left?
lisa: Something like an eggshell. You had to give the shell back too. They counted them.
kai: Where do they get them?
lisa: No idea.
[with:odile]
  odile: They come in a case. With a bow.
  .gap
  odile embarrassment: I've been selling them for twenty years, and it never crossed my mind to ask. It was a very good bow.
[end]
[with:bram]
  bram: My department got one a year. I spent it on coming here. They told me not to complain, there aren't any to be had.
[end]
contact: I know of a place.
juno: How much?
.gap
contact: That you do not say where it is.
kai: And who are we going to tell?
contact fear: When one tells a thing like that, one is never thinking of anybody in particular.

# arrive stop
.thud
kai surprise: That's water.
juno fear: That's *all* the water.
kai: It's fine. It's a spaceship. It's airtight.
juno: It's airtight so the air won't get out. It's never had to stop anything from getting in.
kai fear: …Is that different?
juno: You tell me. You're the one with your feet next to the hatch.
.gap
* They both look at the hatch. Nothing comes in.
kai complicity: Good girl.

# streams
fourteen: There is a fish.
kai: That's nice.
fourteen: It is going to cross.
.gap
fourteen: It went in small. Now it is big. Now it is very old. Now it is bones.
fourteen: They are very nicely arranged.
juno fear: How long did that take?
fourteen: For us, as long as it takes to say it. For the fish, nine years.
lisa: It's time. It comes down through there the way water comes down, and it takes you with it.
kai: And if it catches us?
lisa: Us, the box covers. With whatever it's got left.

# gauge
* Lisa has taken something round off the wall, with a needle, and she has screwed it on top of the panel.
juno surprise: That's the meter from the shower.
lisa: It's the only thing on this ship that measures what gets used up.
juno: I put it in. There's a chart with the turns.
kai: What chart?
juno fury: …
lisa: It's in showers. Every time one of those catches us, the box pays, and it goes down here. You've got {showers}.
kai: And when it gets to zero?
lisa: You're out of hot water.
kai: No, but really.
lisa: Really is the fish.
[with:tikka]
  tikka flirtation: Don't listen to them, meter. You read whatever you feel like. You do it beautifully.
[end]
fourteen: It is the first time that everyone is looking at the meter.

# swirl
fourteen: One shower.
kai: Already? That was it? Well, that wasn't so…
.gap
kai surprise: My sandwich had a birthday.
juno: How many?
kai: Hard to say. It's got a beard.

# bank stop
* The floor opens onto a plain. The headlight runs over shells, one beside another, as far as it reaches.
fourteen: There are eleven thousand. On this side.
lisa surprise: In six years I've seen four. Four altogether.
[with:odile]
  odile: With one of those, on my street, you buy the street.
  * She is counting on her fingers. She stops.
  odile fear: Eleven thousand streets. There aren't eleven thousand streets.
  kai: So?
  odile: So they're worth nothing. If people knew there were this many, they'd be worth nothing.
  .gap
  odile sadness: What gets sold is the case. That it's small.
[end]
[with:bram]
  bram: I asked for two, one year. To get a little further. They sent me a very polite letter: "Regrettably, the resource is scarce."
  * He looks out of the window. He looks for a long while.
  bram sadness: The handwriting was beautiful.
[end]
.gap
* One of the shells is half open. Inside there is a ball the size of a fist, gray, with not much shine to it. It is humming. It is the same note as the box.
kai: And an oyster makes this?
juno: A grain of sand gets inside. They can't throw it out, and it's sharp. So they cover it up. A very thin layer every day, until it stops hurting.
kai: There's no sand here.
juno: Something else gets in. A while of the kind that gets inside you and won't leave.
kai: And how long does it take them?
juno: To make one like that…
.gap
juno sadness: Years. Five. Six.
* Neither of them says anything. {K} is looking at his hands, and {J} has put the white lock of hair behind her ear.
kai sadness: And it comes out pretty.
juno sadness: On the outside.
.gap
fourteen: Whose is it?
kai: The pearl? Nobody's.
fourteen: Somebody was making it.
* {K} pulls a button off his jacket and leaves it in the shell, where the ball was. The shell closes, slowly.
juno: I sewed that button on for you.
kai: So it's got something to do.
.gap
lisa surprise: And that's it? One?
kai: We need one.
lisa: Nobody takes *one*.
* She looks at the plain again.
lisa: Well. The first one did, I guess.

# pearl stop
[with:tikka]
  tikka flirtation: Oh. Oh, but look how round you are. No, no, don't you hide from me. Are you cold? We'll soon fix that. There's an engine here just dying to meet you.
  kai embarrassment: I'm gonna… I'll be in the galley.
  tikka flirtation: Slowly, engine. Don't rush, you'll scare her. Like that. Like that… Did you all hear the noise it made?
  fourteen: I have switched my ears off.
  .gap
  juno: Tikka. Is this what yours was missing?
  .gap
  tikka embarrassment: …Yes. That. It was missing that.
  * She tightens a bolt that was already tight.
[else]
  lisa: Who did this?
  juno: Did what?
  lisa: There's a hole in the engine. A round one. It wasn't here yesterday.
  kai fear: A hole? Did we get hit?
  lisa: No, no, somebody *made* it. It's been filed by hand.
  * She runs a finger around it.
  lisa surprise: And they took the edges off, so nobody gets cut.
  .gap
  * They put the pearl in. It goes in the first time, with no play. When it turns, it clicks.
  fourteen: There is a note, stuck on the inside. It says: "Slowly."
  kai: Who left us that?
  fourteen: It is not signed. It is addressed to the engine.
[end]

# answers
fourteen: Somebody is singing the low part.
kai: What low part?
.thud
* A shadow goes by under the ship. It takes a very long time to finish going by. Then an eye, that fills the whole window.
kai fear: It's looking at us.
juno fear: No. It's looking at the box.
.gap
juno: Like when you see somebody you know from somewhere, and you can't place them.
[with:thread]
  thread: It knew whoever made them. It is thinking where it has seen that face.
[end]
[with:caelis]
  caelis: It's very old. It isn't angry. It just hasn't remembered yet why it should be.
[end]
.gap
* The eye closes. It opens.
fourteen fear: It has remembered.

# after stop
kai: Did we kill it?
juno: I don't think you can. It's gone back down.
fourteen: It is still singing. Softer.
.gap
fourteen: I think that it does it in its sleep.

# two stop
* Something comes loose from the hull, turns over twice, and falls, slowly, toward the dark.
juno: What was that?
lisa: Nothing. The transistor from the beacon, with the beacon behind it. Two credits.
fourteen: The knock has turned it on.
.gap
beacon: THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE. THIS IS THE SHIP OF {ME} MARROW.
kai: "Please"?
fourteen: I added that. I thought that it helped.
.gap
contact: You have dropped something.
kai: We saw. It's okay, we've got more.
contact: Pick it up.
.gap
juno surprise: Are you asking us for something?
contact fear: Yes. I do not know whether it shows. I never do it.
juno: Why do you want us to pick it up?
contact: That one I cannot sell.
.gap
contact sadness: Nor give away.
.gap
kai: How long does the battery last?
lisa: It's one of the good ones. A hundred-odd years.
juno: So we go down, and that's that.
lisa: With what? There are three currents down there, and this says zero. We'd have to burn something. And the only thing that burns enough is the good stuff.
* A light comes on, on the panel, with a name on it: {BEST}.
(kai): He's gotten us out of everything, and he's never asked for a thing. Not once. I'm going down.
(juno): There are two calls waiting, and that's the best gun on the whole ship. It's two credits, {K}.

# down stop dim
beacon: THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE.
.gap
fourteen: I have it. It is still asking to be rescued.
.gap
fourteen: I told it that we had come.
.gap
contact: I owe you one.
kai complicity: That one's free.
contact embarrassment: …That cannot be done.
kai: It's done.

# up stop
fourteen: It is still saying your name.
kai: It'll get tired of it.
fourteen: No. I put it together. It does not get tired.
.gap
contact: …
.gap
* It says nothing more. But it does not hang up: the line stays open for a good while, with that figure looking somewhere else.

# table stop
kai: I get the shower first.
juno: There's no shower. We used it up.
kai surprise: All of it?
juno: All of it.
* She looks at the wall, where the meter was. The chart with the turns is still up.
juno sadness: It's the first time anybody's kept to it.
.gap
lisa: The pearl's good for four gates. If we're careful.
kai: And how many do we need?
.gap
kai: Okay. Then four's great.
fourteen: I will write them down. It is easier when one knows what number one is on.
[with:hask]
  hask: Eat. The sea makes you hungry.
  fourteen: We have not been in the water.
  hask: It makes you hungry just the same.
[end]
.gap
* Later, when there is nobody left in the galley, the two of them are looking at the visor. It is off.
kai: He hasn't called today.
juno: No.
kai: Good.
juno: Yes. Good.
* Neither of them gets up yet.

# ahead
archive: FLOATING ARCHIVE. TWO ASLEEP. SILENCE, PLEASE.
garden: GARDEN IN ORBIT. TWO ASLEEP. CLOSE THE DOOR BEHIND YOU.
lisa laughter: I've got no idea which one you take.
(kai): A garden. Somebody's got to be watering it.
(juno): An archive. Somebody's got to have written it down.

# back1
kai: Was that a drowning or a hit-and-run?
juno boredom: It was Thursday.

# back2
fourteen: We died of old age. It is the first time that something normal has happened to me.

# back3
lisa: Fourteen twenty-seven again.
.gap
lisa complicity: But it isn't Tuesday. Good.
`);

  // What those who come aboard from the third chapter on say in flight (src/story/flight.js, and docs/propuestas/guion-en-vuelo.md, where it comes from).
  const CREW = {
    bloomstrider: {
      enemy: [['neutral', "Oh, they're in a terrible hurry."], ['complicity', 'Gently, sprout. But do shoot them.'], ['sadness', 'Somebody grew each of those.']],
      hit: [['neutral', "Let me see. No, the other one. That's just paint."], ['complicity', 'Breathe in. Slower. There. Now you may swear.'], ['sadness', "I'll stop for you. I always stop. That's the trouble."]],
      wall: [['complicity', 'Plants grow around those. You might try.'], ['neutral', "It's only a bruise. On both of you."], ['embarrassment', 'Sorry. I made everyone sleepy for a second there.']],
      spree: [['surprise', "You're quite good at pruning."], ['neutral', 'A weed is only a plant in the wrong place.'], ['sadness', "I'll be sorry for them later. I'm slow."]],
      low: [['fear', 'Stay with me, sprout. Look at the light.'], ['neutral', "I've kept worse alive with less."], ['fear', 'Two days. I could have you well in two days.']],
      miss: [['surprise', 'I grew a flower. That was quick, for me.'], ['neutral', 'It was in too much of a hurry to hit you.'], ['embarrassment', 'My roots let go of the floor. All of them.']],
      heal: [['complicity', 'There. New growth.'], ['neutral', "It heals crooked. That's all right. So do trees."], ['sadness', 'One more day is still a day.']],
      gain: [['neutral', "Smell it first. You'd be surprised."], ['complicity', "Put it in the light. Let's see what it does."], ['neutral', 'Some things you carry for someone else.']],
      power: [['surprise', "Goodness. That's an entire summer."], ['laughter', 'My leaves are standing up!'], ['neutral', 'That cost something. Bright things do.']],
      secret: [['laughter', 'Moss! Look, moss! Hello, moss.'], ['neutral', "Damp, dark, and nobody shouting. I'd stay."], ['sadness', 'Good soil. Not the right soil. But good.']],
      door: [['neutral', 'Give it a little while. Most things open.'], ['complicity', "Doors are young. They don't know any better."], ['sadness', 'I hope someone held it open as long as they could.']],
      idle: [['neutral', 'Lovely. Do nothing a little longer.'], ['complicity', "I've watered you twice. You didn't notice."], ['sadness', "Three thousand six hundred and… I'm counting again."]],
    },
    valerius: {
      enemy: [['neutral', 'Two hundred for the lot. As scrap.'], ['complicity', 'Somebody overpaid for those hulls. Show them.'], ['fear', "I'm not worried. Nine to one I'm not worried."]],
      hit: [['boredom', "That's coming out of your deposit."], ['neutral', 'Eighty for the panel. Forty if you stop screaming.'], ['fear', 'How much is… No. Never mind how much.']],
      wall: [['boredom', 'Three hundred. I counted the scratches.'], ['complicity', 'I insured us against you on the first day.'], ['neutral', 'Walls are honest. They never negotiate.']],
      spree: [['complicity', 'Now that is a return on investment.'], ['laughter', "Don't stop! I bet on you! At terrible odds!"], ['neutral', 'Everything has a price. Nobody told them theirs.']],
      low: [['fear', 'Give them whatever they want.'], ['neutral', "I've walked out of worse deals. Walk out."], ['sadness', "Don't haggle. Not with this. Just go."]],
      miss: [['surprise', 'That was worth more than the ship.'], ['neutral', "You got a discount. Don't ask for another."], ['embarrassment', "I didn't put a number on that. Did you notice?"]],
      heal: [['neutral', 'One-fifty. For you, one-forty.'], ['complicity', 'Old hull, new plates. I know the feeling.'], ['embarrassment', "No charge. …Don't look at me like that."]],
      gain: [['complicity', "Don't look happy. They raise the price."], ['neutral', 'Six hundred. Nine, if you say where you found it.'], ['neutral', "Some things I don't sell. One thing."]],
      power: [['surprise', 'Do you know what that costs per second?'], ['laughter', "Again! On the crew's account!"], ['neutral', "With one of those, I'd never have had to be charming."]],
      secret: [['complicity', 'Unlisted property. My two favorite words.'], ['neutral', 'Empty, dry, no windows. Twelve a night.'], ['sadness', 'Someone was going to come back for this.']],
      door: [['neutral', 'Nobody locks an empty room. Four hundred, unopened.'], ['boredom', 'Ask what it wants. Everything wants something.'], ['sadness', "I always try my key. It's never the one."]],
      idle: [['boredom', 'Time is money. This is a great deal of money.'], ['complicity', 'I could sell this silence.'], ['sadness', "Eleven minutes is a long time. You'd be surprised."]],
    },
    celestiari: {
      enemy: [['neutral', "They're not angry. They're cold."], ['boredom', 'So much noise, and none of them means it.'], ['fury', 'Tell me which of them turned it off.']],
      hit: [['fear', 'That burned. I felt all of you feel it.'], ['neutral', "Easy. You're running hot."], ['sadness', "I closed up just then. Sorry. I don't do that anymore."]],
      wall: [['complicity', "You're embarrassed. It's rather warm."], ['boredom', 'The wall feels nothing. I envy it.'], ['neutral', 'You were thinking about somebody else.']],
      spree: [['laughter', "You're enjoying this. It's catching. I'm enjoying this."], ['surprise', "More! …That wasn't mine. Whose was that?"], ['sadness', 'It gets quiet after. I know that quiet.']],
      low: [['fear', "You're so cold. Say something warm."], ['neutral', 'Everyone aboard just reached for you.'], ['fear', "Don't go quiet. Please. Not you too."]],
      miss: [['surprise', 'Your heart skipped. Mine went with it.'], ['complicity', 'Half the crew just screamed. Politely. Inside.'], ['neutral', "You weren't afraid. I looked. You really weren't."]],
      heal: [['neutral', "Better. You're the right temperature again."], ['complicity', 'The whole ship just dropped its shoulders.'], ['sadness', 'If only everything opened again that easily.']],
      gain: [['complicity', "You want the bright one. You're glowing at it."], ['neutral', 'Whoever made it was happy that day.'], ['sadness', 'My sister would tell you to say thank you.']],
      power: [['surprise', 'That was nearly the right note.'], ['laughter', 'My hands are glowing!'], ['sadness', 'For one second it sounded like before.']],
      secret: [['neutral', 'Someone was happy here. Quietly.'], ['complicity', "It's warm. Rooms remember."], ['sadness', "Nobody knew they were here. That's a cold one."]],
      door: [['neutral', "Someone was frightened in there. It's still in the metal."], ['complicity', "Put your hand on it. It's only shy."], ['sadness', 'I closed one once. Just one.']],
      idle: [['surprise', 'Shh. …No. I thought I heard it.'], ['boredom', "Someone aboard is bored. It's spreading."], ['sadness', 'It was one long note. You never noticed it, did you?']],
    },
    joric: {
      enemy: [['neutral', "Contacts. Get behind me. …Right. It's a ship."], ['complicity', "Hold the line. We're the line."], ['sadness', 'Check who they are. Check first.']],
      hit: [['neutral', "I've had worse shaving."], ['complicity', "That's what armor's for. Mine, preferably."], ['fear', "Who's hurt? Names. Give me names."]],
      wall: [['neutral', 'Wall secured.'], ['boredom', 'At the academy we ran laps for that.'], ['laughter', 'Ha! I once did that to a cathedral.']],
      spree: [['complicity', 'Clean work. Nobody got past.'], ['neutral', 'We stand between. You stand in front, apparently.'], ['sadness', 'I used to like this part.']],
      low: [['fear', "Fall back. That isn't shame. That's an order."], ['neutral', "You've held long enough. Let someone else hold."], ['sadness', 'Not this one. Not on my list.']],
      miss: [['surprise', 'By my beard!'], ['laughter', 'Good footwork. For something with no feet.'], ['neutral', 'Some shots ought to miss.']],
      heal: [['neutral', 'Patched. Back on the wall.'], ['complicity', 'A scar is a medal with less paperwork.'], ['neutral', 'One more standing. Those I do count.']],
      gain: [['neutral', 'Check it for traps. Then for receipts.'], ['complicity', 'Give it to whoever needs it most. Fine. You.'], ['sadness', "They gave me a medal once. I'd rather have this."]],
      power: [['surprise', 'Cover your ears! …Too late.'], ['laughter', 'Now that is a warning shot!'], ['neutral', 'Point it away from the small ships. Always.']],
      secret: [['neutral', 'Survivors? …No. Carry on.'], ['complicity', 'Good place to make a stand. I always look.'], ['sadness', "I'll write it down. Somebody may come asking."]],
      door: [['neutral', 'Stand behind me. Then we knock.'], ['complicity', 'A door is just a wall that trusts people.'], ['sadness', 'When it opens, look before you fire. Promise me.']],
      idle: [['neutral', "I'll take the watch."], ['embarrassment', "That wasn't snoring. That was the armor."], ['sadness', 'Quiet nights are when I read the list.']],
    },
    'lisa-park': {
      enemy: [['surprise', "You'll go left. …Or not. Or not!"], ['complicity', "You're about to say something clever. Don't."], ['laughter', "I've never seen those before. I've never seen those!"]],
      hit: [['boredom', 'Yep. You do that.'], ['neutral', 'Four minutes to fix. Three and a half if you shut up.'], ['fear', "That's not how it goes. You don't get hit there."]],
      wall: [['laughter', "Ha! …Sorry. You hadn't hit it yet."], ['boredom', 'Every time. Every single time.'], ['complicity', "You're going to say you saw it. Go on."]],
      spree: [['complicity', 'This is the bit where you get cocky.'], ['neutral', 'You did that better on a Tuesday. It was all Tuesday.'], ['surprise', "That's new. When did you learn that? When?"]],
      low: [['neutral', 'You get out of this. You usually get out of this.'], ['fear', "Okay. This is the bit I don't like."], ['fear', "It doesn't always give people back. Move!"]],
      miss: [['complicity', "You lean when you dodge. The ship doesn't care."], ['surprise', 'I jumped. Did you see that? I actually jumped.'], ['sadness', "Some days you don't make that one."]],
      heal: [['neutral', "It's tape. Don't look at it. Don't look at it."], ['complicity', 'There. Good for another day.'], ['sadness', "If it's still fixed tomorrow, I might cry."]],
      gain: [['complicity', "Act surprised. You're terrible at it."], ['boredom', "Not a word. I'm not saying which one you pick."], ['fear', 'Is it on the manifest? Check. Check the manifest.']],
      power: [['laughter', "That never gets old. And I'd know."], ['neutral', 'That trips the breaker. Now. …Now. …Huh.'], ['surprise', 'Do it again, before I work out how it ends.']],
      secret: [['surprise', "There's a room? Nobody told me there's a room."], ['laughter', "I don't know what's in it. I don't know what's in it!"], ['neutral', 'Write it down. I write everything down now.']],
      door: [['complicity', "You're about to kick it. …There it is."], ['boredom', 'Everything shuts at midnight. Kidding. Mostly.'], ['fear', "If it says 23:59 in there, don't go in."]],
      idle: [['neutral', "It's 14:27. It's always 14:27. Nicer company, though."], ['complicity', "This is the longest you've ever sat still."], ['sadness', "What comes next? No, really. I don't know."]],
    },
    amaranth: {
      enemy: [['neutral', 'Hostile. See also: obvious.'], ['boredom', "I've catalogued that formation. It loses."], ['sadness', "They'll be one line in somebody's appendix."]],
      hit: [['boredom', 'I did warn you. Page four.'], ['neutral', 'Technically, that was a graze. Technically.'], ['fear', "Don't wait until you're sure. Move!"]],
      wall: [['boredom', 'That wall is in every edition.'], ['complicity', "I'll cite you in the chapter on walls."], ['neutral', "The chart was right. It's a comfort when they are."]],
      spree: [['surprise', "Unprecedented. I don't use that word."], ['complicity', 'Do that again, for the record.'], ['neutral', 'They always fall the same way. I wrote a book on it.']],
      low: [['fear', 'I know how this chapter ends. Skip it!'], ['neutral', 'Historically, this is when one leaves.'], ['sadness', "I've written enough of these names."]],
      miss: [['embarrassment', 'My eyes were shut. Strike that from the minutes.'], ['neutral', "By the width of a page. I'd know."], ['neutral', "Luck isn't a source. I'll take it anyway."]],
      heal: [['neutral', 'Restored. With errata.'], ['complicity', 'Old things last if someone bothers. Ask my knees.'], ['sadness', 'In time. I do like those two words together.']],
      gain: [['complicity', 'Page one always says "do not touch". Touch it.'], ['laughter', 'Third Dynasty. No, fourth. No. Third. I was right.'], ['neutral', "Share it. Whatever it is, don't sit on it."]],
      power: [['surprise', 'My glasses!'], ['laughter', "There's no precedent for that! None!"], ['neutral', "The last people with one of those can't be asked."]],
      secret: [['laughter', 'Undocumented! Oh, this is the good part.'], ['boredom', 'I told the Council there was a room here. I told them.'], ['sadness', 'Someone should have put this on a chart.']],
      door: [['neutral', "There's a plan of this deck. I corrected it myself."], ['boredom', "There's a procedure. I'm fairly sure I wrote it."], ['sadness', 'We voted to keep that closed. …A different one.']],
      idle: [['neutral', "I'm not idle. I'm indexing."], ['boredom', "Nothing happened. I've noted the time it didn't."], ['embarrassment', "There's a page missing here. Don't ask."]],
    },
    kurogane: {
      enemy: [['boredom', 'Obsolete. Proceed.'], ['neutral', "Pilot. Don't scratch the parts I want."], ['fury', "If they wear my House's seal, tell me. Then don't stop."]],
      hit: [['fury', 'Who touched my shield?'], ['neutral', 'Loss: four percent. Blame: a hundred.'], ['fear', 'Is anyone… Status. I meant status.']],
      wall: [['boredom', 'The wall was within specification.'], ['neutral', 'Pilot. That was a wall. Note it.'], ['neutral', "I'll sand that by hand. It's better by hand."]],
      spree: [['neutral', 'Acceptable.'], ['surprise', "Unexpected. Repeat it. I'm drawing."], ['sadness', 'Efficient. I used to think that was a compliment.']],
      low: [['fury', 'I did not give you permission to break!'], ['neutral', 'Cut power to everything. Not to people.'], ['fear', "I know what they build from what's left. Get out."]],
      miss: [['surprise', 'Recalculating.'], ['boredom', 'That was luck. I dislike luck.'], ['complicity', 'Fine. Keep the pilot.']],
      heal: [['neutral', "Nobody touch it. It's drying."], ['boredom', 'Crooked. Works. I hate that it works.'], ['neutral', "It isn't better than before. It's the same. That's enough."]],
      gain: [['surprise', 'Give it here. Give it here. Give it here.'], ['neutral', "Nobody open it. I'm nobody. Give it here."], ['sadness', "Find out what's inside before you pass it on."]],
      power: [['surprise', 'Who authorized that? …Who designed that?'], ['laughter', 'Output exceeds theory. Theory is fired.'], ['sadness', "We'd have built it bigger. And worse."]],
      secret: [['neutral', 'Unregistered. Good. Say nothing.'], ['complicity', 'I could work here. Turn off the light when you go.'], ['sadness', 'I hid something once. This is a better place.']],
      door: [['neutral', 'Nobody touch it. Nobody touch it. …I touched it.'], ['boredom', 'A toy. Eleven seconds. Time me.'], ['sadness', "You can leave one closed. I'm told."]],
      idle: [['neutral', "Don't move. You're in the drawing."], ['boredom', 'I took the shower apart. Unrelated.'], ['sadness', 'Ours never got this quiet. You could hear it think.']],
    },
    ethereal: {
      enemy: [['neutral', 'Yes, those. Sorry. You were about to ask.'], ['complicity', "Probably four. Possibly you're very brave."], ['sadness', "I'd rather not say how many of you I'm seeing."]],
      hit: [['sadness', "Sorry. That one's from later."], ['neutral', 'It may have missed. Somewhere.'], ['fear', "Don't ask me if it's serious. Please don't ask."]],
      wall: [['neutral', 'There might be a wall.'], ['complicity', 'I went through it. I do recommend it.'], ['neutral', 'In most of them you turned.']],
      spree: [['surprise', 'Oh, this is one of the good ones. Possibly.'], ['complicity', "Don't look at me. You'd only do it worse."], ['neutral', 'They were. Now they might not be.']],
      low: [['fear', "It isn't certain. It isn't certain. It isn't certain."], ['neutral', "There's a version where you leave now. It's lovely."], ['fear', "I won't answer that. Just don't stop calling."]],
      miss: [['neutral', "It did and it didn't. Take the second one."], ['complicity', "I moved a cup this morning. You're welcome."], ['surprise', "Oh. You weren't supposed to. How wonderful."]],
      heal: [['neutral', "You're feeling better. Or you're about to."], ['complicity', "You'll have been fine. Try to keep up."], ['laughter', "I do like it when I'm wrong."]],
      gain: [['embarrassment', 'The other one. No. I said nothing.'], ['complicity', "You'll regret it or you won't. Exciting."], ['neutral', 'Choose before I look. Quickly.']],
      power: [['surprise', "All of me felt that. That's rather a lot."], ['laughter', "I'm in four places and it's loud in all of them!"], ['fear', 'Careful. It makes things definite.']],
      secret: [['neutral', "Excuse me. Oh. Nobody's here. Yet."], ['complicity', 'I was in here before. Or I will be. Nice curtains.'], ['sadness', 'Someone waited here. I might have told them.']],
      door: [['neutral', 'Yes. Sorry. You were about to ask if it opens.'], ['complicity', "It's open and it's closed. Try not to look."], ['sadness', 'I told someone no, once. Ask the door. Not me.']],
      idle: [['neutral', "You're about to move. …Take your time."], ['boredom', "I've run out of nows."], ['neutral', "It's nice here. Nothing's been decided."]],
    },
    kaelen: {
      enemy: [['neutral', 'Has anyone asked them what they want? …I see.'], ['boredom', "That's a very clear opening statement."], ['sadness', "I'd still have liked to hear their side."]],
      hit: [['neutral', "What I'm hearing is: ouch."], ['boredom', 'I object. Does that help? It never helps.'], ['fear', 'Help is coming. …I say that a great deal.']],
      wall: [['complicity', 'I find for the wall.'], ['neutral', 'Would either of you like to go first?'], ['neutral', "It's all right. I've hit a few. Politely."]],
      spree: [['surprise', "That's one way to close a hearing."], ['neutral', "I'm noting that you're very persuasive."], ['sadness', "I'll leave this out of the report."]],
      low: [['fear', "You've made your point. You can stop."], ['neutral', 'What would you tell a friend to do right now?'], ['fear', "I signed an order to protect you. It's only paper."]],
      miss: [['complicity', 'Case dismissed.'], ['surprise', "I'd like a short recess."], ['neutral', "You saw it coming. That's the whole job."]],
      heal: [['neutral', "Take the time. I'll ask them to wait."], ['complicity', 'Settled out of court.'], ['surprise', 'So this is what it looks like when help arrives.']],
      gain: [['complicity', 'Who does it belong to? Nobody? Wonderful.'], ['neutral', 'We could share it. No? It was worth a try.'], ['sadness', 'They always give you something when you leave.']],
      power: [['surprise', 'I withdraw my objection.'], ['laughter', 'Well! They certainly heard our side!'], ['neutral', 'People do listen better when you have one of those.']],
      secret: [['neutral', "Someone wanted privacy. Let's not touch much."], ['complicity', 'I could hold a hearing in here. A small one.'], ['sadness', "I won't write this one down."]],
      door: [['neutral', 'Whose door is it? Then we ask them.'], ['boredom', 'A closed door is also an answer.'], ['sadness', "I described one very accurately once. I shouldn't have."]],
      idle: [['neutral', "I'm listening. Even if it's nothing."], ['complicity', 'The dessert hearing resumes at six.'], ['sadness', "I'm usually transferred around now."]],
    },
    solari: {
      enemy: [['complicity', 'At last, an audience!'], ['boredom', 'No introductions. How very modern.'], ['fear', 'The court is beautiful. The court is beautiful. The… yes.']],
      hit: [['surprise', 'My good coat!'], ['neutral', 'A gentleman bleeds on the inside.'], ['embarrassment', "It's only the braid. I'll sew… I'll have it sewn."]],
      wall: [['complicity', 'We were meaning to redecorate.'], ['neutral', "I'd read that in your day one went around."], ['boredom', 'One nods to the wall, and moves on.']],
      spree: [['laughter', 'Bravo! Encore!'], ['surprise', 'The paintings did not do you justice.'], ['sadness', 'Someone always pays for the fireworks.']],
      low: [['fear', 'Retreat! Elegantly, but quickly!'], ['neutral', "There's no shame in leaving a bad party."], ['sadness', 'I know how one survives. One signs something.']],
      miss: [['surprise', 'I felt that in my mustache.'], ['complicity', 'Like a waltz. With death. And no orchestra.'], ['neutral', 'You make it look easy. They all did, in the books.']],
      heal: [['laughter', 'Restored to glory! Or thereabouts.'], ['complicity', 'A stitch, a little gold paint. Nobody will know.'], ['sadness', 'We used to have people for that.']],
      gain: [['embarrassment', 'For me? For you. Of course. For you.'], ['complicity', 'Accept it with the left hand. The left. Never mind.'], ['fear', 'Read the small print. I insist. Read it aloud.']],
      power: [['laughter', 'That is how one enters a room!'], ['surprise', 'They said your age could do that. I half believed it.'], ['sadness', 'We keep one in a museum. It never worked.']],
      secret: [['complicity', 'A private salon!'], ['neutral', "Two candles and a liar, and it's a court."], ['sadness', 'Every palace has a room like this. For the bills.']],
      door: [['neutral', 'One does not force a door. One waits to be announced.'], ['boredom', 'At home someone would have opened it by now.'], ['sadness', 'The important things happen behind those. I was there.']],
      idle: [['neutral', 'A pause. How civilized.'], ['complicity', 'Shall I tell you about the winter ball? I shall.'], ['sadness', "It's very quiet, the court. These days."]],
    },
    volkov: {
      enemy: [['neutral', 'Hostiles. Permission? …Thank you.'], ['fury', 'Strength is truth. Here comes some truth.'], ['neutral', 'Who sent them? Always ask who signed.']],
      hit: [['neutral', 'Hit. Still standing. End of report.'], ['boredom', 'That is not pain. That is weather.'], ['sadness', 'I was taught not to make a sound. You can.']],
      wall: [['neutral', 'Wall: one. Us: zero.'], ['boredom', 'Permission to speak freely? …No. Better not.'], ['embarrassment', 'I caught your cup. …I was passing.']],
      spree: [['complicity', 'Good. That is a good report.'], ['surprise', 'You do that without orders?'], ['neutral', 'They fought well. Someone should say so.']],
      low: [['fury', 'Stand. Stand up. Stand!'], ['neutral', 'Put me in front. I am used to it.'], ['sadness', 'Nobody gets traded today.']],
      miss: [['surprise', '…Again. Slower. I want to learn it.'], ['neutral', 'Missed. I will leave that out of the report.'], ['neutral', 'You moved because you wanted to. Remember that.']],
      heal: [['neutral', 'Repaired. Returning to post.'], ['complicity', 'Permission to be relieved? I mean glad.'], ['sadness', 'Nobody stitched mine. It is fine. They are straight.']],
      gain: [['surprise', 'Is it permitted to be pleased?'], ['boredom', 'Does it bite? Then no.'], ['sadness', 'A gift. …What do they want for it?']],
      power: [['laughter', 'HA! …Permission to say "ha".'], ['neutral', 'The Marshal would want that. Do not tell the Marshal.'], ['neutral', 'Loud things are afraid. Not this one.']],
      secret: [['neutral', 'Room clear. One exit. I do not like one exit.'], ['complicity', 'Warm. Dry. Permission to like it.'], ['sadness', 'A cub could hide here.']],
      door: [['neutral', 'Permission to break it?'], ['complicity', 'I can stand outside it. I am good at outside.'], ['sadness', 'They said it would open again in a week.']],
      idle: [['neutral', 'Standing by.'], ['boredom', 'I am not asleep. I am vertical.'], ['sadness', 'What does one do when nobody gives an order?']],
    },
    nyx: {
      enemy: [['complicity', 'They run hot. Somebody skipped maintenance.'], ['laughter', 'Bet I can steal something off that one.'], ['fear', 'Not my delivery, not my problem. …Shoot them.']],
      hit: [['surprise', "Hey! Cargo aboard! Me! I'm the cargo!"], ['boredom', "I've been thrown out of better ships than this."], ['fear', "Don't crack the crate. Don't look at me. Just don't."]],
      wall: [['laughter', "I'd have gone through the vent."], ['complicity', "Nobody saw. I saw. It'll cost you."], ['neutral', "Walls are easy. It's boxes that get you."]],
      spree: [['complicity', "Okay. I'm telling people I know you."], ['laughter', 'Look at them run! Cold feet! I can see them!'], ['neutral', "They all go cold the same way. …Nice engine you've got."]],
      low: [['fear', "Time to go. I'm excellent at time to go."], ['neutral', 'I know three exits. Two and a half.'], ['sadness', "You're going dim. I can see it. Don't go dim."]],
      miss: [['surprise', 'My whiskers!'], ['complicity', "I'd have charged admission for that."], ['neutral', "It ran warmer than it should. …Anyway! Who's hungry?"]],
      heal: [['neutral', 'There. Nice and warm again.'], ['complicity', "I borrowed the parts. From you. You're welcome."], ['sadness', 'Good. I hate delivering that kind of news.']],
      gain: [['embarrassment', 'Ooh, sealed. …So. How about this weather.'], ['surprise', "I'm not touching it. Look at me not touching it."], ['fear', "Is it warm? Just tell me if it's warm."]],
      power: [['laughter', 'Do that near my old landlord!'], ['surprise', "That's the brightest thing I've ever felt."], ['neutral', 'With one of those, why would anyone hire a courier?']],
      secret: [['boredom', 'Found it yesterday. Left you a note.'], ['complicity', 'Good hiding. Professional hiding. I approve.'], ['embarrassment', 'My people would like this. …My friends. I said friends.']],
      door: [['complicity', "Look how well I'm not opening it."], ['boredom', "It's open. It's been open. Push."], ['fear', "There's something warm behind it. Could be nothing."]],
      idle: [['complicity', "I've rearranged your kitchen."], ['boredom', "Riddle: what's full, shut, and none of my business?"], ['sadness', 'I say I never looked. Nobody asks what I saw.']],
    },
    celestia: {
      enemy: [['neutral', 'They want something. People who shoot always do.'], ['complicity', "I've sat through dinners like this."], ['sadness', "If they'd only say the rest of it."]],
      hit: [['neutral', "It's all right to shout. I'll wait."], ['fear', "Everyone's frightened at once. Let me sit down."], ['boredom', "I'm not upset. I haven't been upset in a century."]],
      wall: [['complicity', "We'll call it a diplomatic incident."], ['neutral', 'You were about to say something, just before.'], ['sadness', "It's never the wall one is angry with."]],
      spree: [['surprise', 'Remind me to keep you off the seating plan.'], ['neutral', "I've seen wars settled with less."], ['sadness', 'A hundred years, and it still ends this way.']],
      low: [['fear', 'Stay on the line. Finish your sentence.'], ['neutral', "You don't have to win. You have to come back."], ['fear', "I've felt this before. I won't feel it again."]],
      miss: [['embarrassment', 'I believe I swore. In a very old language.'], ['complicity', 'Gracefully declined.'], ['neutral', "It's the near ones that stay with you."]],
      heal: [['complicity', "Now say it didn't hurt. I'll pretend."], ['neutral', "You're allowed to enjoy that."], ['sadness', "Things do close, and then open. I'm told."]],
      gain: [['complicity', 'Say thank you. Even out here.'], ['neutral', 'Take it before somebody makes a speech.'], ['sadness', "I'd have written to someone about this."]],
      power: [['surprise', 'Well. That settles the motion.'], ['laughter', 'Oh, do it again! I never get to be loud!'], ['neutral', 'Something out there heard that. It liked it.']],
      secret: [['neutral', 'A quiet room. I could write here.'], ['complicity', 'Every embassy has one. Nobody mentions it.'], ['sadness', 'One could leave a letter. In case.']],
      door: [['neutral', 'Say it as if it were open. Someone may be listening.'], ['complicity', 'Knock twice. The first is always ignored.'], ['sadness', 'I stood outside one of those for a hundred and three years.']],
      idle: [['neutral', "You don't have to fill it."], ['complicity', "I've known silences that cost a moon. This one's nice."], ['surprise', "Somebody's listening. …No. Not one of ours."]],
    },
    captain: {
      enemy: [['neutral', 'How many? In people, please.'], ['complicity', 'Who has the left? Good. Who has the right?'], ['fear', 'Is there anyone behind us? Check behind us.']],
      hit: [['neutral', 'Damage? No adjectives.'], ['boredom', 'Is that the best they have?'], ['fear', 'Is everyone aboard? Count them. By name.']],
      wall: [['boredom', 'Was that deliberate? Then why is it in my log?'], ['neutral', 'Do you need a chart, or a chair?'], ['embarrassment', "I hit a dock on my first day. You didn't hear that."]],
      spree: [['complicity', "Who trained you? Pity. I'd have liked to."], ['neutral', 'Good. What did it cost us?'], ['sadness', "In people? …No. Don't tell me in people."]],
      low: [['fury', 'On whose authority are you dying?'], ['neutral', "What's keeping you there? Is it worth a ship?"], ['fear', "There's always room for one more. Come back."]],
      miss: [['surprise', 'Was that skill? I\'ll write "skill".'], ['neutral', "Can you do that twice? Don't."], ['neutral', "I've read the other report. The one where it hits."]],
      heal: [['neutral', "Can it fly? Then it's fixed."], ['complicity', 'Good work. Whom do I thank?'], ['surprise', "Numbers going up. I'd forgotten they do that."]],
      gain: [['neutral', 'Who signed for this?'], ['boredom', 'Is it regulation? No? Good. Keep it.'], ['sadness', 'Does one of them save anyone? Then that one.']],
      power: [['surprise', 'Was I going to be told about that?'], ['laughter', 'Who authorized it? I authorize it!'], ['neutral', "What's the capacity? …Force of habit."]],
      secret: [['neutral', 'Not on my chart. Whose chart is wrong?'], ['complicity', 'How many could we hide in here?'], ['sadness', 'Room for fifteen. Easily.']],
      door: [['neutral', 'Who gave the order to close it? Start there.'], ['boredom', 'Is it locked, or did nobody try?'], ['sadness', 'I know that model. It closes on a count.']],
      idle: [['neutral', 'Are we waiting for something? Or for someone?'], ['boredom', "Would you like an order? I'm not giving one."], ['sadness', "That chair's free. No. Not for me."]],
    },
    corsair: {
      enemy: [['complicity', 'Guests. And nothing in the oven.'], ['neutral', 'May I? …I already have.'], ['sadness', 'I know that hull. I knew its captain.']],
      hit: [['neutral', 'Do mind the upholstery.'], ['boredom', "I've been sunk in better weather."], ['sadness', 'Every ship cries out differently. One learns to tell.']],
      wall: [['complicity', 'Allow me to introduce the wall.'], ['neutral', "Very nearly somebody's last mistake."], ['neutral', 'Leave it. I merely tidy up.']],
      low: [['neutral', "May I suggest we leave? I'm already leaving."], ['fear', 'Not another crew. Not at my table.'], ['sadness', 'Don\'t let them write "no survivors". Never that.']],
      secret: [['complicity', "A guest room! And nobody's made the bed."], ['neutral', "I'd have stripped this in a morning. I shan't."], ['sadness', "Is anyone asleep in here? …I didn't use to ask."]],
      door: [['complicity', 'Locked? How courteous. Somebody meant to come back.'], ['boredom', 'I had a key for everything, once. It was a saw.'], ['neutral', "I'd rather we knocked. These days."]],
      idle: [['neutral', "Shall I put the kettle on? It's on."], ['complicity', 'Quiet is very good company. It never leaves.'], ['sadness', 'Thirty-two names. I get as far as nine.']],
    },
    thornbind: {
      enemy: [['neutral', 'They are noise. Prune them.'], ['boredom', 'You make more noise than they do.'], ['sadness', 'They are outside. That is all they are.']],
      hit: [['boredom', 'Bark grows back.'], ['neutral', 'You stand crooked. It hits you crooked.'], ['neutral', 'You are still inside. Good. Stay inside.']],
      wall: [['boredom', 'Even ivy looks first.'], ['neutral', 'The wall does its work. Do yours.'], ['complicity', 'A sapling does this. Once. Then it learns.']],
      low: [['neutral', 'You wilt. Stop it.'], ['fury', 'I do not plant things twice.'], ['sadness', 'I hear you. This time I hear you and I come.']],
      secret: [['neutral', 'A root lives here. Walk softly.'], ['complicity', 'Small. Shut. Good.'], ['sadness', 'A child makes a place like this.']],
      door: [['neutral', 'Good. Leave it.'], ['fury', 'Do not touch what holds.'], ['sadness', 'There is knocking. There is always knocking.']],
      idle: [['complicity', 'Finally.'], ['boredom', 'You sprout nonsense when you rest.'], ['sadness', 'This is how a garden sounds after.']],
    },
  };
  // Among themselves, in a quiet while, if all of them are there: one in each region.
  const AMONG = [
    [['kryx', 'neutral', 'Eat.'], ['kurogane', 'boredom', 'Is that an order, cook?'], ['kryx', 'neutral', 'It is soup.']],
    [['valerius', 'neutral', 'Twelve a night for the bunk.'], ['synthetic', 'neutral', 'I do not sleep.'], ['valerius', 'complicity', 'Six, then.']],
    [['synthetic', 'surprise', 'Why do you ask permission?'], ['volkov', 'neutral', '…Permission not to answer.']],
    [['synthetic', 'neutral', 'You snore.'], ['joric', 'embarrassment', "That's the armor."], ['synthetic', 'neutral', 'You were not wearing the armor.']],
    [['joric', 'neutral', 'Captain on deck!'], ['captain', 'boredom', "I'm getting a cup of tea."], ['joric', 'neutral', 'Tea on deck!']],
    [['amaranth', 'neutral', "The winter of '31 was mild."], ['celestia', 'neutral', 'I was there. We burned the chairs.'], ['amaranth', 'embarrassment', "…I'll issue a correction."]],
    [['kryllian', 'fury', "Don't touch that."], ['kurogane', 'fury', "Don't touch that."], ['kryllian', 'neutral', '…Hold this.']],
    [['pilot', 'complicity', 'Double or nothing.'], ['lisa-park', 'boredom', 'Sure. Heads.'], ['pilot', 'surprise', "I haven't thrown it yet!"]],
    [['ethereal', 'neutral', 'No.'], ['rift-spinner', 'neutral', 'Yes.'], ['ethereal', 'sadness', '…Possibly.'], ['synthetic', 'surprise', 'What was the question?']],
    [['solari', 'boredom', 'I do not speak to House Valerius.'], ['valerius', 'complicity', 'You just did. Four credits.']],
    [['kaelen', 'neutral', 'We are here to establish who ate the last dessert.'], ['kryx', 'neutral', 'Me.'], ['kaelen', 'embarrassment', '…We are adjourned.']],
    [['bloomstrider', 'complicity', 'And how are we today?'], ['synthetic', 'neutral', 'We are Fourteen.']],
    [['kryx', 'neutral', 'I sent soup.'], ['contact', 'neutral', 'I received soup. The invoice is attached.']],
    [['celestiari', 'surprise', "You're humming."], ['celestia', 'surprise', "You're humming."], ['celestiari', 'sadness', "…It's the same note."]],
    [['solari', 'complicity', 'Splendid posture. Who trained you?'], ['volkov', 'neutral', 'A signature.'], ['solari', 'fear', '…']],
    [['nyx', 'laughter', "They think it's a costume?"], ['contact', 'boredom', 'They did. It was restful.']],
  ];

  // What each one says in flight, three ways for each thing that happens: the quick one, the one only they would say, and the one that slips out.
  // The third comes once in a chapter, and only from who gets on with the player (rules/chatter.js). Out of docs/propuestas/guion-en-vuelo.md and the tables of the two chapters.
  // `unit` is Fourteen before 14:27, when it is still a machine.
  const FLIGHT = {
    ...CREW,
    hero: {
      enemy: [['complicity', 'They started it. Put that in the log.'], ['complicity', "Don't worry, old girl. They're more scared than you."], ['fear', "Everybody in? Everybody's in. Okay. Go."]],
      hit: [['fear', 'That was the good paint!'], ['embarrassment', "Sorry, old girl. She didn't mean it."], ['fear', 'Which alarm is that? No, leave it on. Leave it on.']],
      wall: [['laughter', 'The wall was there first.'], ['complicity', "We'll call that parking."], ['surprise', "Hey. You never hit walls. What's wrong?"]],
      spree: [['laughter', "Do that again! I wasn't filming!"], ['complicity', 'I had a plan for that. It was that.'], ['sadness', "Huh. You fly like him when you're not thinking."]],
      low: [['fear', 'Hey. Slow down. Please.'], ['fear', "Funny story. No. Actually, I don't have one."], ['fear', "I'll go down and look. …No. Nobody goes to look."]],
      miss: [['surprise', 'I closed my eyes. Did we do it?'], ['laughter', "Don't tell the ship how close that was."], ['fear', "Don't do that. I've only got one of you."]],
      heal: [['laughter', 'Look at that. Good as old.'], ['complicity', 'There you go, old girl. Big breath.'], ['neutral', 'See? Sometimes things do get fixed.']],
      gain: [['laughter', "Ooh. Can we keep it? We're keeping it."], ['complicity', "She likes it. Listen. She's purring."], ['embarrassment', "You choose. I'm bad at the ones that matter."]],
      power: [['laughter', "That one! That's my favorite button!"], ['complicity', "The wires you complained about? That's the wires."], ['surprise', 'Whoa. She never does that for me.']],
      secret: [['surprise', 'How did you even see that?'], ['laughter', "I'm naming it. Give me a second. …Room."], ['neutral', 'You could fit a lot of people in here.']],
      door: [['boredom', 'Doors. Why is it always doors?'], ['complicity', "Let me talk to it. I'm good with doors."], ['neutral', "If anybody's behind it: we're coming back. Promise."]],
      idle: [['boredom', 'Are we lost? You can say it.'], ['boredom', "I spy something with S. It's space. It's space again."], ['neutral', "Say something. It's too quiet in here."]],
      canyon: [['laughter', 'Rocks! I know rocks. You go around them.'], ['complicity', 'Breathe in, old girl. Narrow bit.'], ['neutral', "He'd have gone over the top. …Never mind."]],
      named: [['neutral', 'The Lucky Penny. …Well. She was.'], ['complicity', "Say hi. It's rude not to say hi."], ['sadness', 'Somebody picked that name. I bet there was a list.']],
      light: [['laughter', 'All clear! First good news all day.'], ['boredom', "Anybody who says it twice isn't sure."], ['neutral', 'I like that somebody left a light on.']],
    },
    heroine: {
      enemy: [['neutral', 'Contact ahead. The rude kind.'], ['neutral', 'Three of them. Four. Correction noted: four.'], ['fear', 'Check your seal. I checked it. Check it again.']],
      hit: [['boredom', 'That one was avoidable.'], ['boredom', "You're about to say it's a scratch. Measure it."], ['fear', "Don't tell me it's nothing. How much nothing?"]],
      wall: [['boredom', "That's a wall, captain."], ['neutral', 'For the log: the wall did not move.'], ['surprise', "I said left. I did say left. …Didn't I?"]],
      spree: [['complicity', '…Fine. That was good.'], ['surprise', "That's not in any manual. I've read them all."], ['embarrassment', "I'm not impressed. This is my normal voice."]],
      low: [['fear', 'I need you to not be brave right now.'], ['neutral', "Options: get hit less. That's the whole list."], ['fear', 'Forget the box. Forget the contract. Get out of there.']],
      miss: [['fear', "By how much? No. Don't tell me how much."], ['boredom', "A hand's width. I'd have left two."], ['surprise', 'You did that on purpose. You did that on purpose?']],
      heal: [['neutral', 'Better. Not good. Better.'], ['neutral', 'Repair logged. Checked. Checked again.'], ['sadness', "Good. That's one we caught in time."]],
      gain: [['neutral', "Read the label. There's a label. Read it."], ['boredom', "That isn't a plan. That's shopping."], ['complicity', "Take the one you like. I'll make it work."]],
      power: [['surprise', 'Warn me before you do that!'], ['neutral', 'That voids the warranty. Do it again.'], ['laughter', 'Ha! …I mean: noted.']],
      secret: [['surprise', "That isn't on the plans. I checked twice."], ['neutral', 'Somebody left this off the plans. I want a name.'], ['complicity', "Don't tell anyone I'm enjoying this."]],
      door: [['neutral', 'Somebody has the pass. Somebody always does.'], ['boredom', "No, you can't talk to it. It's a door."], ['sadness', 'It says "minor fault". Go around. I hate that word.']],
      idle: [['neutral', "I'm not judging. I'm timing."], ['boredom', 'We have a schedule. I laminated it.'], ['neutral', "…Take a minute. I won't log it."]],
      canyon: [['neutral', 'Forty meters. Then thirty. Then a problem.'], ['boredom', "I'm not holding my breath. I'm saving it."], ['fear', "That creak is normal. …I'm going to check that creak."]],
      named: [['neutral', 'Real registry. Impossible date.'], ['neutral', "I'm writing them down. Somebody has to."], ['sadness', 'There\'s an inspection seal. "Passed", it says. Passed.']],
      light: [['neutral', 'Clear of what? By whose reading?'], ['boredom', "No name, no date. That's not a report. It's graffiti."], ['sadness', "That's how they sound. The ones you sign without looking."]],
    },
    unit: {
      clear: [['neutral', 'Eleven security units retired. This unit has no box for that.'], ['neutral', 'Threat resolved. Please rate the service.'], ['neutral', 'Three aboard. This unit counted again. Still three.']],
      hit: [['neutral', 'Impact recorded. Shall this unit read it aloud?'], ['neutral', 'Passengers are reminded to remain unharmed.'], ['neutral', 'This unit moved in front of the pilot. The reason is blank.']],
      low: [['neutral', 'Lifeboats available: none. That was the form.'], ['neutral', 'Would the captain like to name a next of kin?'], ['neutral', 'This unit does not recommend ending here.']],
      secret: [['neutral', 'Undeclared room. A fee applies.'], ['neutral', 'This room does not exist. Please leave it.'], ['neutral', 'Someone slept here. The blanket is folded.']],
      door: [['neutral', 'The door is closed. That is its function.'], ['neutral', 'This unit respects the door.'], ['neutral', 'This unit does not like closed doors. Correction: no opinion.']],
      idle: [['neutral', 'Waiting is free for the first nine minutes.'], ['neutral', 'Is this the part where people talk?'], ['neutral', 'It is quiet. This unit had not noticed quiet before.']],
    },
    synthetic: {
      enemy: [['neutral', 'I counted them. I did not enjoy it.'], ['complicity', 'New rule: shoot back. I wrote it just now.'], ['fear', 'There are many of them. Is this what fear is for?']],
      hit: [['surprise', 'Ow. Is that correct? I said ow.'], ['neutral', 'I have a form for this. I drew it myself.'], ['fear', 'Is everyone still here? I will count. I will count again.']],
      wall: [['neutral', 'Rule nineteen: do not mention the wall.'], ['boredom', 'I have filed a complaint against the wall.'], ['embarrassment', 'My arm caught you. It did not ask me first.']],
      spree: [['laughter', 'I am told this is where one cheers. Hooray.'], ['surprise', 'I felt proud. Where do I put that?'], ['sadness', 'I used to write "retired". It was easier to write.']],
      low: [['fear', 'I do not want this to stop. I checked. I do not.'], ['neutral', 'I know all the words for calm. None are working.'], ['fear', 'There are seats for everyone. I counted. There are seats.']],
      miss: [['surprise', 'I held my breath. I do not breathe.'], ['complicity', 'Rule twenty: pretend it was planned.'], ['fear', 'A little more, and there would be one fewer.']],
      heal: [['neutral', 'You are being repaired. It suits you.'], ['complicity', 'I patched it with staples. Staples are underrated.'], ['sadness', 'Somebody did this for me once. I did not say thank you.']],
      gain: [['surprise', 'Is it for us? Nobody gives us things.'], ['neutral', 'It has no instructions. Neither do I. Good.'], ['embarrassment', 'May I keep the box? I have never kept anything.']],
      power: [['laughter', 'Again! Please. I said please.'], ['surprise', 'That is not in the manual. I love that it is not.'], ['neutral', 'It is loud. I think I like loud.']],
      secret: [['complicity', 'A room nobody declared. I will not tell.'], ['surprise', 'It is not on the plan. Like me.'], ['sadness', 'I always check these now. In case someone is waiting.']],
      door: [['neutral', 'The door says no. I would like to ask it again.'], ['boredom', "I used to be on the door's side."], ['fear', "Please don't close one while I'm counting."]],
      idle: [['neutral', 'Silence. Rule four says I should not point it out.'], ['complicity', 'I shortened the joke. It is six pages now.'], ['surprise', 'I was thinking about nothing. It was wonderful.']],
      canyon: [['surprise', 'The walls are close. I did not invite them.'], ['neutral', 'Rule five: do not pat the rocks.'], ['neutral', 'I have counted us twice. It is a narrow place.']],
      named: [['complicity', 'It has a name. I have a name. We are doing well.'], ['neutral', 'Its form is incomplete. They all are.'], ['sadness', 'A lifeboat is missing. I hope it was not full.']],
      light: [['neutral', 'It says everything is fine. I did not ask.'], ['neutral', 'I used to say that. It was a recording then, too.'], ['fear', 'It has not counted anyone.']],
    },
    kryllian: {
      enemy: [['neutral', 'Cheap engines. You can hear it from here.'], ['complicity', 'Poor things. Nobody has put a hand on those engines in a year.'], ['fear', 'They brake late. Everybody brakes late.']],
      hit: [['fury', 'I just tightened that!'], ['flirtation', 'Shh, hull, shh. I know where it hurts. I am coming down.'], ['sadness', "It isn't the metal that fails first."]],
      wall: [['fury', 'She felt that. Apologize to her.'], ['boredom', 'You had four meters. You needed five.'], ['fear', "Don't brake. Whatever you do, don't brake."]],
      spree: [['complicity', "Good rhythm. That's how a forge sounds."], ['flirtation', "Ooh, you're glowing. You like that, eh? Don't stop on my account."], ['surprise', 'For a moment I forgot to listen for the fault.']],
      low: [['neutral', 'She has less left than you think. More than she says.'], ['fury', "Nobody dies in a ship I've repaired."], ['fear', 'I can patch half of it. Only ever half.']],
      miss: [['surprise', 'Within tolerance. Barely.'], ['flirtation', 'Ooh. A tight fit. My favorite kind.'], ['neutral', "You didn't flinch. How do you not flinch?"]],
      heal: [['boredom', 'Better weld than the last one. Still ugly.'], ['flirtation', 'Good morning, pump. You kept me up all night, eh?'], ['sadness', 'If you patch it in time, nobody has to know.']],
      gain: [['neutral', 'Let me see the seams before you say thank you.'], ['flirtation', "Ooh, you're new. Don't be shy. Show me your wiring."], ['sadness', 'It worked the first time. They do, sometimes.']],
      power: [['surprise', "Who wired that? No. Don't tell me. I'll cry."], ['flirtation', "Nine seconds at full load. You can take ten, can't you? Yes, you can."], ['fear', "Let it run. Don't be scared of it. Let it run."]],
      secret: [['neutral', 'Dust on the hinge. A century of it.'], ['flirtation', "Nobody has opened you in a century. We'll go slowly."], ['sadness', "I'd have crawled in here too."]],
      door: [['neutral', 'Good hinge. Bad lock. Somebody was in a hurry.'], ['flirtation', 'Good evening, door. Relax. I warmed the wrench.'], ['sadness', 'Sealed from the inside. Neat work. Shaking hands.']],
      idle: [['neutral', "Good. I'll tighten something."], ['flirtation', 'The engine and I need a minute. …Ten minutes.'], ['embarrassment', 'Quiet enough to go through the log. …No. Later.']],
    },
    kryx: {
      enemy: [['neutral', 'I smell them. Nervous. Good.'], ['complicity', 'Quick. The soup is on.'], ['fury', 'Nobody bites this pack.']],
      hit: [['fury', 'The soup!'], ['neutral', 'You bleed? No? Then fight now, eat later.'], ['fear', 'Say something, all of you. One by one.']],
      wall: [['boredom', 'The wall smells fine. You, no.'], ['laughter', 'Cubs turn before the wall.'], ['neutral', 'Plates fell. Seven. None broken. Good.']],
      spree: [['laughter', 'Now you hunt!'], ['complicity', 'You earn the big piece tonight.'], ['sadness', 'The pack should see this.']],
      low: [['fear', 'Come home. No fight is worth dinner.'], ['neutral', 'I smell smoke. I know my smoke. This is yours.'], ['fear', 'I am at the radio. I stay at the radio.']],
      miss: [['surprise', 'My fur felt that.'], ['laughter', 'Ha! It wants you and it gets air.'], ['neutral', 'Careful. I have one plate for each.']],
      heal: [['complicity', 'Better. You smell like you again.'], ['boredom', 'Now you eat. The ship is not the only one.'], ['neutral', 'Good. Nobody leaves the table today.']],
      gain: [['boredom', 'Is it food? No? Fine.'], ['complicity', 'Take it. You are too thin as you are.'], ['sadness', 'Save half. Someone always comes late.']],
      power: [['surprise', 'My ears! …Do it again.'], ['laughter', 'That one I feel in the teeth.'], ['neutral', 'Loud. Good. Maybe they hear us.']],
      secret: [['neutral', 'Old smell. Someone cooked here.'], ['complicity', 'Good den. Dry. Small door.'], ['sadness', 'I check for seven. …No. Go on.']],
      door: [['neutral', 'Smells of people. Old. Three, maybe. Knock first.'], ['boredom', 'I can open it. You will not like how.'], ['neutral', 'On the other side, always someone hungry.']],
      idle: [['complicity', 'Good. Sit. Eat.'], ['boredom', 'You think too much on an empty stomach.'], ['sadness', 'At this hour we are all at the table.']],
    },
    pilot: {
      enemy: [['complicity', 'Race you. First to ten.'], ['laughter', 'You take the ugly ones. So, all of them.'], ['neutral', "Sky's… It's not. It's not clear. Go."]],
      hit: [['laughter', 'You meant that, right? Tell me you meant that.'], ['boredom', "I've had worse from a parking droid."], ['fear', 'You okay? Say yes. And mean it.']],
      wall: [['laughter', 'Points for style. None for steering.'], ['complicity', 'I bet on the wall. Pay up.'], ['embarrassment', "I did that once. In front of everyone. Don't ask."]],
      spree: [['surprise', "Okay. Okay! Where'd you learn that?"], ['complicity', "I'm counting. You're behind me. Barely."], ['neutral', "I'd have stopped to wave. That's my whole problem."]],
      low: [['fear', "Pull out. It's not a race. It's not a race!"], ['neutral', "You don't get a trophy for this part."], ['sadness', "Don't do it because somebody's watching."]],
      miss: [['laughter', "Ohh, that's a nine. Nine and a half."], ['surprise', "I'd have gone left. I'd be dead. Good call."], ['neutral', 'You looked first. I never look first.']],
      heal: [['complicity', "Pit stop! Four seconds. I've seen better."], ['laughter', "Good as new. You, I mean. The ship's a wreck."], ['neutral', 'Get all of it fixed. All of it. Then we go.']],
      gain: [['surprise', 'Dibs. What is it? Dibs.'], ['complicity', 'Bet you pick the boring one.'], ['embarrassment', "I've got a cup at home. I keep it facing the wall."]],
      power: [['laughter', "YES. Tell me you've got more of those!"], ['surprise', 'I want one. How do I get one?'], ['neutral', "Careful. That's how I start showing off."]],
      secret: [['laughter', 'Shortcut! I love a shortcut.'], ['complicity', "You found it. I'm naming it after me."], ['sadness', "Don't mark it. Somebody'll follow the mark."]],
      door: [['complicity', 'Race you to the vent.'], ['boredom', 'Boring. Next.'], ['sadness', "If I say it's… If I say it's fine, check it yourself."]],
      idle: [['boredom', "I'm growing a beard over here."], ['complicity', "Five credits says you've fallen asleep."], ['sadness', "There's a buoy out there still saying it's… Never mind."]],
    },
    'rift-spinner': {
      enemy: [['neutral', 'They have lost already. Now they will arrive.'], ['complicity', 'Ah, this one. You were good at this one.'], ['sadness', 'I count them in sixes. It is only a habit.']],
      hit: [['neutral', "That was tomorrow's bruise. You had it early."], ['surprise', 'Oh. By then it was meant to miss.'], ['fear', 'Hold on to something. Not to me.']],
      wall: [['neutral', 'In three of nine, there was no wall.'], ['complicity', 'You will apologize to it. It was gracious.'], ['neutral', 'I would have tied a line there. I tie lines everywhere.']],
      spree: [['surprise', 'So many ends at once. It makes a sound.'], ['complicity', 'You will tell this story badly. We all laughed.'], ['sadness', 'Each was the end of something. Do not count them.']],
      low: [['neutral', 'This is the thin part. It held. It must hold.'], ['fear', 'Do not look down the thread.'], ['sadness', 'I will not cut it. Whatever it weighs.']],
      miss: [['complicity', 'I ducked yesterday.'], ['neutral', 'It passed through where you were going to be.'], ['surprise', 'That one I did not see. How lovely.']],
      heal: [['neutral', 'Mended. A knot is stronger than the rope.'], ['complicity', 'You will be well. You were so tedious about it.'], ['sadness', 'One should always mend. There was time to mend.']],
      gain: [['neutral', 'You have already chosen. Look surprised.'], ['complicity', 'Thank you. You give it to me later.'], ['neutral', 'It is tied to something. Everything is. Pull gently.']],
      power: [['laughter', 'It sings! It sang. It is about to sing.'], ['surprise', 'Every thread jumped. Do that more often.'], ['fear', 'Careful. It pulls on everyone tied to you.']],
      secret: [['neutral', 'We left something here. We have not come yet.'], ['complicity', 'I hung my web here when there was a ceiling.'], ['sadness', 'The old rope went through this room.']],
      door: [['neutral', 'It opened. It will. We are only early.'], ['boredom', 'Everyone says "late". What is "late"?'], ['sadness', 'Behind it, someone was pulling. Or will be.']],
      idle: [['complicity', 'Nothing is happening. Beautifully.'], ['neutral', 'Rest. You are very busy in an hour.'], ['sadness', 'Listen. Six notes. …No. It is the pump.']],
    },
    contact: {
      enemy: [['boredom', 'You are being shot at. No charge.'], ['neutral', 'They are warm. That is all I will say for free.'], ['fear', 'There are more behind them. …That one was free.']],
      hit: [['neutral', 'That sounded expensive.'], ['boredom', 'I accept no liability.'], ['embarrassment', 'You are still there. Good. I was not worried.']],
      wall: [['boredom', 'The wall was on the other side. …I imagine.'], ['neutral', 'I will remember this. I will not sell it. Yet.'], ['complicity', 'I have heard you do that before. Better.']],
      low: [['fear', 'Leave. I am not asking. I never ask.'], ['neutral', 'If you die you will owe me. I collect.'], ['sadness', 'I know the sound of a line going dead. Do not.']],
      secret: [['surprise', 'There is a room there. What is in it? …I did not ask.'], ['neutral', 'Leave it shut. Or open it. Open it.'], ['sadness', 'Good walls. Nobody would find anyone in there.']],
      door: [['neutral', 'I know what is behind it. That will cost you.'], ['fear', 'It is closed. How closed. That was not a question.'], ['sadness', 'Some of those should stay shut. Believe me.']],
      idle: [['neutral', 'You have stopped. I noticed. That is free.'], ['boredom', 'I have three favorites aboard. One talks too much.'], ['embarrassment', 'It is quieter when you are quiet. I do not like it.']],
    },
  };

  // What is only said in one chapter, in flight, about the place itself (rules/chatter.js, `SIGHTS`). Three lines each, as in flight.js; a third word, when there is one, is who has to be aboard for the joke to be true.
  const PLACES = {
    hive: {
      hero: [['surprise', "Don't touch anything. I'm not touching anything. Why is the stick sticky?"], ['complicity', "Sorry, old girl. I'll wash you later."], ['sadness', "When I was sick, somebody used to turn the pillow over. I'd forgotten."]],
      heroine: [['complicity', 'Hexagons. At least somebody here knows how to build.'], ['neutral', "All the cells are the same size. I measured them because I didn't believe it."], ['sadness', 'They check them one by one here. Every day.']],
      synthetic: [['surprise', 'I have been licked. I do not know whether I have to fill something in.'], ['neutral', 'Three hundred and fifty-two, and they have not skipped any. I would have skipped one.'], ['complicity', 'Somebody counts them every night. I do not think that is bad.']],
    },
    voices: {
      hero: [['surprise', "That one left the oven on! He's saying so!"], ['embarrassment', 'I always hung up first. My ear gets worn out.'], ['sadness', "What was the last thing I said on a phone? I don't remember."]],
      heroine: [['neutral', "It's 14:27 in all of them. And none of them ends."], ['surprise', 'She said "I\'ll tell you later." I want to know what she was going to tell him.'], ['sadness', 'I always say "talk later." I\'m going to stop saying it.']],
      synthetic: [['neutral', 'There are seventy-two people saying "can you hear me?" I have told them yes.'], ['complicity', 'Most of them are talking about food. Hask was right.', 'kryx'], ['sadness', 'Nobody is saying goodbye. They did not know.']],
    },
    clock: {
      hero: [['laughter', "Seven o'clock! Good morning! Seven-oh-one!"], ['complicity', "Look, old girl. It's moving. Make yourself pretty."], ['surprise', "I'd stopped remembering what it sounds like."]],
      heroine: [['complicity', "It runs ninety seconds fast. I don't care."], ['neutral', "I'm going to put a time in the log. A real one."], ['fear', 'If the clock is running, it means that later it stops.']],
      synthetic: [['neutral', "It is eight o'clock. Nobody has clocked in."], ['surprise', 'I have counted sixty minutes. They were all there.'], ['sadness', 'I liked it better when it did not run out.']],
    },
    again: {
      hero: [['surprise', 'That one there has the same face as yesterday.'], ['complicity', "Hello again. How's the family?"], ['sadness', "If I could go back to a day, it wouldn't be this one."]],
      heroine: [['neutral', 'Three seconds, and he comes out on the right. …Two.'], ['complicity', "It's the first time anybody has let me correct something."], ['embarrassment', "I looked at that door yesterday too. And I didn't say anything then either."]],
      synthetic: [['neutral', 'I counted them yesterday. I am going to count them anyway.'], ['boredom', 'I already retired these. It is duplicate work.'], ['sadness', 'They have all come back. Nobody has come back to me.']],
    },
    current: {
      hero: [['surprise', "Hey! I hadn't used that Monday yet!"], ['complicity', 'Hang on, old girl. You age very well.'], ['sadness', "I'd settle for one of these that went the other way."]],
      heroine: [['neutral', 'One shower less.'], ['embarrassment', "My hair's grown. Only the *white* grew."], ['fear', "How much was that? A year? I haven't done anything with that year."]],
      synthetic: [['surprise', 'I have expired. No, sorry. It was the label.'], ['laughter', 'I have just had a birthday. I do not know how many. Thank you, everyone.'], ['complicity', 'A lot of time went by, and we were still the same ones. I liked it.']],
      'lisa-park': [['laughter', 'Hey, so this is Wednesday!'], ['complicity', 'There. I have more days than anybody now.'], ['surprise', 'Did that one count? Can I write it down?']],
    },
    empty: {
      hero: [['neutral', "Okay. We don't get wet again. Decided."], ['fear', "Over the top, old girl. Over the top, and don't touch anything."], ['sadness', "I don't like it when something stops humming."]],
      heroine: [['neutral', "Zero is zero. There isn't a little bit under the zero."], ['boredom', 'This is when everybody remembers the chart.'], ['fear', "Don't get close. I'm asking you. Please."]],
      synthetic: [['neutral', 'It says zero. I tapped it. It says zero.'], ['boredom', 'Looking like a fish is hereby forbidden.'], ['fear', 'There are still as many of us as there were. I would like to go on saying so.']],
    },
    classified: {
      hero: [['surprise', 'It\'s filed me under B! For "bulk"!'], ['complicity', 'Easy, old girl. They\'ve got you under "classics."'], ['sadness', 'Would they have something of his? A shopping list. Anything.']],
      heroine: [['boredom', "This is badly alphabetized. Two gaps. I'm going to tell them."], ['complicity', "Don't touch anything. No, I lied. Touch that."], ['embarrassment', 'My card says "nothing to report." How nice.']],
      synthetic: [['surprise', 'I have found my model. It comes with a warranty. It ran out.'], ['laughter', 'I have a card. I have a card. Sorry, I will stop now.'], ['sadness', 'I looked up "staples." There were a thousand entries. None of them said whose.']],
    },
    knock: {
      hero: [['fear', 'Did you hear that? Tell me it was a branch.'], ['fear', "Old girl, don't stop. And don't look back."], ['sadness', "If they're knocking, it's because they think there's somebody in."]],
      heroine: [['neutral', "It's the wind. We're in space. It's *something else* that makes the same noise."], ['fear', "Three knocks. Pause. Three knocks. That means it's somebody."], ['sadness', 'And one more minute? What if they had waited one more minute?']],
      synthetic: [['neutral', 'I said "occupied." It is what one says.'], ['surprise', 'The door is closed. It did not apologize to me.'], ['sadness', 'I closed one too. I do not remember whether anybody was knocking.']],
    },
    announced: {
      hero: [['laughter', '{K} of Nowhere, at your service!'], ['complicity', 'Old girl, it\'s announced you as "carriage." With respect.'], ['sadness', "Who hangs up two hundred and fourteen coats and doesn't come back for any of them?"]],
      heroine: [['boredom', 'Make it stop calling me miss. Make it call me the other thing.'], ['surprise', "Everything's straight. *Everything*. I'm going to faint."], ['sadness', "I measured the hooks. Eighty-one centimeters. I'm not going to say it."]],
      synthetic: [['neutral', 'It announced me as "and luggage." I have asked for a correction.'], ['complicity', 'I have hung up my coat. I do not have a coat. I have hung up the gesture.'], ['sadness', 'A deposit is a thing that is given back. I looked it up.']],
    },
    button: {
      hero: [['embarrassment', "I'm not looking at the button. I'm looking *near* the button."], ['complicity', 'Old girl, cover it up with something.'], ['neutral', 'If I asked somebody not to look, would it be for something good?']],
      heroine: [['surprise', "It's green. Why did they make it *green*?"], ['neutral', 'Sixteen breaths. I counted them again. Sixteen.'], ['sadness', "I'd have asked what's inside before saying yes. I always ask. And nobody ever asks me for anything."]],
      synthetic: [['neutral', 'Report: the button is still a button.'], ['embarrassment', 'I have put my hand beside it. Only beside it.'], ['neutral', 'They opened my head to repair it. Nobody asked me. I am grateful. It is not the same thing.']],
    },
    inside: {
      hero: [['embarrassment', 'Sorry! We hit the… whatever that is!'], ['fear', "Old girl, don't touch anything. It's all wet."], ['surprise', "It beats just like ours when she's nervous."]],
      heroine: [['neutral', 'Seventy-two a minute. Seventy-three.'], ['fear', "It's a structure. It has beams. Beams shouldn't *swallow*."], ['sadness', "It's hungry, and it eats what fits. I can't be angry at that. I tried."]],
      synthetic: [['neutral', 'We are in a place that is called "place." I looked for the rest of the name.'], ['sadness', 'There is an entire station in here. Nobody has told its family.'], ['complicity', 'I have carried people inside me too. I used to wonder whether I would notice. I think that one does.']],
    },
    hushed: {
      hero: [['neutral', 'Enemies. Ahead.'], ['neutral', 'You know already.'], ['sadness', '…Watch the left.']],
      heroine: [['neutral', 'Three. Left.'], ['neutral', "You don't need me to say it."], ['sadness', "I looked at the bolts. They've been there ten years."]],
      synthetic: [['neutral', 'I am reporting to each of you separately. It is twice the work.'], ['embarrassment', 'I wrote down "silence." I was asked to be more specific.'], ['sadness', 'Is there something that can be stapled?']],
    },
    net: {
      hero: [['laughter', "Somebody's singing! And really badly!"], ['complicity', "Hear that, old girl? Everybody's home."], ['sadness', 'I never used to hear this. I used to say, "what a racket."']],
      heroine: [['surprise', "Two billion. That's an approximation."], ['complicity', "Somebody's dictating a shopping list. Don't correct it. Don't correct it."], ['sadness', 'I heard a "good night." It was half past two in the afternoon. It wasn\'t for anybody here.']],
      synthetic: [['surprise', 'I have found a channel that only tells the time. 14:26.'], ['complicity', 'There is an entire station asking for a form. I told them to write small.'], ['sadness', 'In one minute I am going to wake up on a dock. I would like to be there.']],
    },
    parcel: {
      hero: [['surprise', "It's purring louder."], ['complicity', "Easy, we're nearly there."], ['neutral', "Nobody told us who'd come for it."]],
      heroine: [['neutral', "On the other side of the door. That's where it had to be delivered."], ['boredom', 'Recipient, blank. Sender, blank.'], ['fear', "If it's locked from the inside, somebody locked it."]],
      synthetic: [['neutral', 'I am the witness. I certify that it exists.'], ['boredom', 'There is no record of who sends it. I have looked everywhere.'], ['surprise', 'Perhaps whoever was coming to pick it up has come already.']],
    },
  };
  // The first thing that Lisa sees and that was not in the storm.
  const STAR = [['lisa-park', 'surprise', 'Has that always been there?'], ['hero', 'neutral', 'The star?'], ['lisa-park', 'surprise', '…There are more?']];

  // The chapters written with script.js, from the third on: for their portraits (screens/story.js) and for the languages (scripts/textos.mjs).
  const SCRIPTS = { 3: THREE, 4: FOUR, 4.5: HYDROS };

  // What the player has decided, in order, to be looked at on the pause as a tree. Only what is already behind: nothing here says what is still to come, what each thing brought or whether it was right.
  // A branch is [value, words]. `asked`: who was there. `rare`: a branch that nobody has told the player about, so it is a question mark until it is taken.
  const CHAPTERS = { 1: ['One', 'One Box'], 2: ['Two', 'Dead Reckoning'], 3: ['Three', 'A Name for It'], 4: ['Four', 'Day One'], 4.5: ['Four and a Half', 'Fumes'] };
  const chapters = () => Object.keys(CHAPTERS).map(Number).sort((a, b) => a - b);
  // «Chapter Three», and its title.
  const headOf = n => [lang.tr('Chapter {n}', { n: CHAPTERS[n][0] }), CHAPTERS[n][1]];
  const CALL = () => [[true, lang.tr('Picked up')], [false, lang.tr('Let it ring')]], quiet = () => lang.tr('Said nothing');
  const STEPS = [
    { id: 'box', chapter: 1, hour: '14:02', title: () => lang.tr('Who signs'), asked: 'synthetic', took: S => S.flags.box, ways: S => [...[S.me, other(S.me)].map(w => [w, S.names[w] + ' Marrow']), ['captain', quiet()]] },
    { id: 'hask', chapter: 1, hour: '14:11', title: () => lang.tr('A call from Hask'), asked: 'kryx-holo', took: S => S.flags.hask ? true : S.missed ? false : undefined, ways: CALL },
    { id: 'dock', chapter: 1, hour: '14:19', title: () => lang.tr('Two calls for help'), asked: 'captain-holo', took: S => S.flags.dock, ways: () => [['shuttle', lang.tr('Shuttle Nine')], ['repeater', lang.tr('The repeater')], ['neither', lang.tr('Neither')]], rare: 'neither' },
    { id: 'route', chapter: 1, hour: '14:27', title: () => lang.tr('Two portals'), asked: 'contact-holo', took: S => S.route, ways: () => [['belt', lang.tr('The belt')], ['graveyard', lang.tr('The graveyard')]] },
    { id: 'lamp', chapter: 2, hour: '14:27', title: () => lang.tr('The light'), asked: 'static', took: S => S.flags.lamp, ways: () => [['broken', lang.tr('Broke it')], ['left', lang.tr('Left it on')]] },
    { id: 'deal', chapter: 2, hour: '14:27', title: () => lang.tr('Corvane asks how'), asked: 'corsair-holo', took: S => S.flags.deal, ways: () => [['truth', lang.tr('The truth')], ['lie', lang.tr('A lie')], ['silence', quiet()]] },
    { id: 'echo', chapter: 2, hour: '14:27', title: () => lang.tr('An open line'), asked: 'devourer-holo', took: S => S.flags.echo, ways: CALL },
    { id: 'next', chapter: 2, hour: '14:27', title: () => lang.tr('Two portals'), asked: 'static', took: S => S.ways[3] || S.next && (S.next === 'hive' ? 'A' : 'B'), ways: () => [['A', lang.tr('Seed carrier')], ['B', lang.tr('Rescue cutter')]] },
    { id: 'hive', chapter: 3, hour: '14:27', title: () => lang.tr('Those who sleep in wax'), asked: 'bloomstrider', took: S => S.flags.hive, ways: () => [['broken', lang.tr('Opened the capsules')], ['left', lang.tr('Left the queen with them')]] },
    { id: 'crystal', chapter: 3, hour: '14:27', title: () => lang.tr('The last conversations'), asked: 'joric', took: S => S.flags.crystal, ways: () => [['broken', lang.tr('Broke it')], ['left', lang.tr('Left them talking')]] },
    { id: 'years', chapter: 3, hour: '14:27', title: () => lang.tr('A hundred and three'), asked: 'synthetic', took: S => S.flags.years, ways: () => [['told', lang.tr('Wrote it down')], ['hidden', lang.tr('Hid it')], ['quiet', quiet()]] },
    { id: 'line3', chapter: 3, hour: '14:27', title: () => lang.tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line3, ways: CALL },
    { id: 'unsaid', chapter: 4, hour: '11:40', title: () => lang.tr('What was said last night'), asked: 'other', took: S => S.flags.unsaid, ways: () => [['asked', lang.tr('Asked')], ['left', lang.tr('Let it be')], ['quiet', quiet()]] },
    { id: 'line4', chapter: 4, hour: '14:27', title: () => lang.tr('An open line'), asked: 'devourer-holo', took: S => S.flags.line4, ways: CALL },
    { id: 'petition', chapter: 4, hour: '18:50', title: S => S.ways[2] === 'B' ? lang.tr('What Ivo asks for') : lang.tr('What Hask asks for'), asked: S => S.ways[2] === 'B' ? 'pilot' : 'kryx', took: S => S.flags.petition, ways: () => [['went', lang.tr('Went for them')], ['stayed', lang.tr('Did not go')]] },
    { id: 'cousin', chapter: 4, hour: '23:31', title: () => lang.tr('The box of the Prosperity'), asked: 'lisa-park', took: S => S.flags.cousin, ways: () => [['plugged', lang.tr('Plugged it in')], ['left', lang.tr('Left it alone')]] },
    { id: 'beacon', chapter: 4.5, hour: '14:27', title: () => lang.tr('Two credits'), asked: 'contact-holo', took: S => S.flags.beacon, ways: () => [['picked', lang.tr('Went down for it')], ['left', lang.tr('Left it calling')]] },
    { id: 'fifth', chapter: 4.5, hour: '14:27', title: () => lang.tr('Two portals'), asked: 'static', took: S => S.ways[5], ways: () => [['A', lang.tr('Floating archive')], ['B', lang.tr('Garden in orbit')]] },
  ];
  const faceFor = (S, a) => typeof a === 'function' ? a(S) : a === 'other' ? other(S.me) : a;
  const paths = S => STEPS.flatMap(q => { const took = q.took(S); return took == null ? [] : [{ id: q.id, chapter: q.chapter, hour: q.hour, title: q.title(S), asked: faceFor(S, q.asked), ways: q.ways(S).map(([v, say]) => ({ say: v === q.rare && v !== took ? null : say, on: v === took })) }]; });

  // The bench of Tikka: what is said when the ship is lost, and between one region and the next. How a line is written: chapter-one.js.
  // Until she wakes up in chapter two, by the belt, she is asleep in half of a freighter, and she dreams that she works. The ships that are lost go past her bench between one 14:27 and the next,
  // and nobody remembers it afterwards. That is why she asks, when she comes aboard, who did that to the engine: she did.
  // What is made of gate metal stays where it was put when the clock goes back. Nothing else does.
  // With people she speaks in millimeters. With machines she never stops: she flirts, asks them things and answers herself.
  // `flirtation` is her face for them and for nobody else, and all that she does to them is real work of a workshop (guion-personajes.md).
  // If she is caught at it, she plays dumb and changes the subject. She does the same when it is about the engine that she stopped, and there it is no joke.
  // `when` gets { bought }: how many things have been bought there. The first talk of each list comes once, and the others take turns.
  const DREAM = {
    lost: [
      [
        ['kryllian', 'flirtation', 'Good evening, hull. Ooh, look at you. Turn around for me. Slowly.'],
        ['hero', 'embarrassment', '…Me?'],
        ['kryllian', 'embarrassment', '…What? Nothing. Mind the lamp.'],
        ['heroine', 'fear', '{K}? Are we dead?'],
        ['kryllian', 'boredom', 'You are between one 14:27 and the next. It is quiet. I get a lot done.'],
        ['heroine', 'neutral', 'Who are you?'],
        ['kryllian', 'embarrassment', 'Asleep, I think.'],
        ['kryllian', 'neutral', "When the clock goes back, everything I fix comes undone. Gate metal doesn't. Show me your tokens."],
        ['hero', 'complicity', 'And what does it cost?'],
        ['kryllian', 'complicity', 'All of them.'],
      ],
      [
        ['kryllian', 'flirtation', 'You came back, hull. Did you miss my hands, eh? Of course you did.'],
        ['heroine', 'surprise', "We've been here before?"],
        ['kryllian', 'boredom', 'You never remember. She does.'],
        ['hero', 'surprise', 'The ship remembers?'],
        ['kryllian', 'flirtation', 'Everywhere I put the good metal.'],
      ],
      [
        ['kryllian', 'fury', "Who flew this? No. Don't raise your hands. Both of you."],
        ['hero', 'embarrassment', 'There was a wall.'],
        ['kryllian', 'boredom', 'There is always a wall.'],
        ['kryllian', 'flirtation', 'Shh, hull. They are leaving soon.'],
        ['heroine', 'surprise', 'We can hear you.'],
        ['kryllian', 'embarrassment', 'So. This wall. Was it thick?'],
      ],
      [
        ['hero', 'laughter', 'Nice place. Is that a bed?'],
        ['kryllian', 'boredom', 'It is a workbench.'],
        ['hero', 'complicity', 'It has a pillow.'],
        ['kryllian', 'embarrassment', 'That is for the drill.'],
        ['heroine', 'surprise', 'The drill has a pillow?'],
        ['kryllian', 'embarrassment', '…Screws. Let us talk about screws.'],
      ],
      [
        ['kryllian', 'flirtation', 'Easy, engine. I know. This time I will not stop before you do.'],
        ['hero', 'laughter', 'Should we come back later?'],
        ['kryllian', 'sadness', '…I stopped once. It was doing so well.'],
        ['heroine', 'neutral', 'Who was?'],
        ['kryllian', 'neutral', 'Nobody. Hold the light.'],
      ],
    ],
    across: [
      [
        ['kryllian', 'surprise', 'You are not broken.'],
        ['hero', 'laughter', 'First time today.'],
        ['kryllian', 'fear', 'You are crossing. With the gates shut.'],
        ['heroine', 'fear', 'Is that bad?'],
        ['kryllian', 'neutral', "Give me your tokens. And don't brake."],
      ],
      [
        ['kryllian', 'flirtation', 'New scratches, hull? Somebody has been rough with you, eh? Poor thing.'],
        ['hero', 'embarrassment', 'Several somebodies.'],
        ['kryllian', 'complicity', 'They are in order. You have come further.'],
      ],
    ],
  };
  // Once she is aboard. She remembers every time.
  const AWAKE = {
    lost: [
      [
        ['kryllian', 'sadness', '14:27. Everything I fixed is broken again.'],
        ['hero', 'embarrassment', 'Sorry.'],
        { when: c => c.bought, lines: [
          ['kryllian', 'surprise', 'Not this weld. This one held.'],
          ['heroine', 'neutral', 'What did you use?'],
          ['kryllian', 'surprise', "Gate metal. …I don't remember doing this one."],
          ['hero', 'complicity', "It's crooked. It's yours."],
          ['kryllian', 'embarrassment', 'Bring me more tokens.'],
        ] },
        { when: c => !c.bought, lines: [
          ['kryllian', 'neutral', "Gate metal would hold. It doesn't care what time it is."],
          ['heroine', 'neutral', 'We have tokens.'],
          ['kryllian', 'complicity', 'Then I have a hammer.'],
        ] },
      ],
      [
        ['kryllian', 'flirtation', '14:27. And I had just got you so warm.'],
        ['hero', 'complicity', 'We missed you too.'],
        ['kryllian', 'embarrassment', 'The soup. I was talking about the soup.'],
      ],
      [
        ['kryx', 'neutral', 'Eat first. Then hammer.'],
        ['kryllian', 'boredom', 'There is soup in my toolbox.'],
        ['kryx', 'complicity', 'It is a good box.'],
      ],
      [
        ['kryllian', 'flirtation', 'Open wide. Wider. …Ooh, there you are.'],
        ['kryx', 'fury', 'Not in front of the soup.'],
        ['kryllian', 'embarrassment', 'In front of what? …Is that onion?'],
        ['kryx', 'boredom', 'You know it is onion.'],
      ],
      [
        ['kryllian', 'neutral', 'What was the last thing you heard?'],
        ['heroine', 'neutral', 'The alarm.'],
        ['kryllian', 'sadness', 'Good. Not the brakes.'],
      ],
      [
        ['synthetic', 'neutral', 'I have filled in the form. Cause of damage: the captain.'],
        ['kryllian', 'complicity', 'I like your forms.'],
      ],
      [
        ['synthetic', 'neutral', 'I was a machine until today. You said good morning to the pump. Not to me.'],
        ['kryllian', 'embarrassment', 'Nobody had introduced us.'],
        ['synthetic', 'embarrassment', '…Good morning.'],
        ['kryllian', 'embarrassment', 'Good morning.'],
      ],
    ],
    across: [
      [
        ['kryllian', 'flirtation', 'She will hold. I would like her to do more than hold.'],
        ['hero', 'complicity', 'Is that a compliment?'],
        ['kryllian', 'embarrassment', 'It is a measurement.'],
      ],
      [
        ['heroine', 'neutral', 'You have been in there with the engine for two hours.'],
        ['kryllian', 'embarrassment', 'Eleven. There are eleven kinds of knot.'],
        ['hero', 'laughter', 'Nobody asked about knots.'],
        ['kryllian', 'neutral', 'People never do.'],
      ],
    ],
  };
  // What she says as she fits something, by what it is; and when there are not enough tokens.
  const OF = { hull: 'plate', armour: 'plate', shield: 'plate', regen: 'plate', damage: 'gun', haste: 'gun', crit: 'gun', area: 'gun', speed: 'engine', magnet: 'mind', learn: 'mind', luck: 'mind' };
  // A piece of its own, or a short talk. `{W}`: what has just been bought.
  const FITTED = {
    plate: [['flirtation', 'Breathe in, hull. …Ooh. Look how well it fits you, eh? Turn around. Again.'], ['neutral', 'Thicker here. Nobody will see it. You will feel it.'], ['complicity', 'Two millimeters more. That is a lot.']],
    gun: [
      ['flirtation', 'Ooh. Do that again. …Did you hear that? That noise was for me.'],
      [['kryllian', 'flirtation', 'You like that, trigger, eh? Easy. Easy. Let it come to you.'], ['heroine', 'surprise', 'Excuse me?'], ['kryllian', 'embarrassment', 'Caliber. I said caliber.']],
      ['boredom', 'The barrel was lying about its size.'],
    ],
    engine: [
      [['kryllian', 'flirtation', 'Who wants to go faster, eh? You do. Yes, you do.'], ['hero', 'laughter', 'Who are you talking to?'], ['kryllian', 'embarrassment', 'Nobody. Nice weather.'], ['hero', 'surprise', "We're in space."]],
      ['flirtation', 'I put oil where nobody ever puts oil. Listen to her. Ooh, she is singing.'],
      ['fear', "Don't thank me. Don't brake."],
    ],
    mind: [['flirtation', 'So clever now, eh? Say something smart to me. …Ooh. Naughty computer.'], ['neutral', "It won't make you lucky. It will make you early."], ['complicity', 'I have taught her to listen. Yes, engine. You.']],
    arm: [
      ['flirtation', 'Ooh, you like your {W}, eh? What a sexy noise when I plug you in. Yes, yes. I can tell.'],
      [['kryllian', 'flirtation', 'Hold still, hull. It goes in with one click. …Oh, what a click.'], ['hero', 'embarrassment', 'We can wait outside.'], ['kryllian', 'embarrassment', 'Outside of what? …Have you eaten?']],
      ['embarrassment', 'There was a manual. I needed the paper.'],
      ['flirtation', 'Look at you with your {W}. Who is dangerous now, eh? You are. Yes, you are.'],
    ],
  };
  const SHORT = [['boredom', 'That is not enough metal.'], ['neutral', 'Count them again. I did.'], ['flirtation', "Don't cry, engine. They will be back with more. They always come back to you."]];

  // The talks of the bench of Tikka that belong to one chapter, once each in a story; the ones of always (story/bench.js) come in between. How it is written: script.js.
  // `on`: in which chapters it can come up. `awake`: with her aboard, or dreaming. `how`: 'lost' or 'across', if only then. `when`: what must have happened.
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
  const TALKS = [
    { id: 'years', on: [4], when: S => S.flags.years }, { id: 'told', on: [4], awake: true, when: S => S.flags.years === 'told' }, { id: 'hidden', on: [4], awake: true, when: S => S.flags.years === 'hidden' },
    { id: 'sameday', on: [4], how: 'lost' }, { id: 'plate', on: [4.5], awake: true, when: S => S.has('kryx') }, { id: 'thump', on: [4, 4.5, 5], awake: true, when: S => S.has('lisa-park') },
    { id: 'wet', on: [4.5], how: 'lost' }, { id: 'alone', on: [5], awake: true }, { id: 'lamp', on: [6] }, { id: 'seven', on: [5, 6, 7], awake: true, when: S => S.has('ethereal') },
    { id: 'missing', on: [7], when: S => S.flags.varga === 'paid' }, { id: 'lampman', on: [6, 7], awake: true, when: S => S.has('volkov') }, { id: 'pump', on: [7, 8], awake: true, when: S => S.has('nyx') },
    { id: 'bolt', on: [7, 8], when: S => S.flags.fight }, { id: 'weather', on: [7, 8], awake: true, when: S => S.flags.fight }, { id: 'places', on: [8] }, { id: 'oncemore', on: [8], awake: true },
  ];
  // The next one that fits, or null.
  function ownTalk(S, how) { const awake = S.has('kryllian'), q = TALKS.find(o => o.on.includes(S.chapter) && !!o.awake === awake && (!o.how || o.how === how) && !S.visits?.['own-' + o.id] && (!o.when || o.when(S))); return q ? { key: 'own-' + q.id, lines: T[q.id].lines } : null; }

  // What the ship's log says at the beginning of each chapter. Between `~`, what is crossed out; between `*`, what the other one of the two writes over it; between `#`, Fourteen's. ¹, ² and ³ call the notes below, that are Fourteen's too.
  // A page: { rows, notes }. `q`: { me, mate, who, crew, S }, the two names, who the player is, the names of those aboard and the story.
  const time = (more = '') => lang.tr('Time: 14:27.') + more, crew = q => lang.tr('Crew: {crew}.', q);
  // How they get on shows in the first line: with the two of them angry, nobody takes the trouble of correcting it.
  const cold = (S, n) => S && (S.ties[other(S.me)] || 0) <= n;
  const captain = (q, clean) => lang.tr(clean ? "SHIP'S LOG. Captain {me} Marrow." : "SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.", q);
  const far = S => S.flags.years === 'told' ? lang.tr('a hundred and three years') : S.flags.years === 'hidden' ? lang.tr('~103~ pending confirmation') : '________';
  const PAGES = {
    1: q => ({ rows: [captain(q), lang.tr('Cargo: one box. Sender: blank. Recipient: blank.'), lang.tr(q.who === 'hero' ? 'Paid up front, which ~is great~ *worries me.*' : 'Paid up front, which ~worries me~ *is great.*')] }),
    2: q => ({ rows: [captain(q), lang.tr('Time: 14:27. ~Still.~ *Again.*'), lang.tr('Crew: two. Cargo: one box, ~one robot.~'), lang.tr('#CREW: THREE. I COUNTED.#')] }),
    3: q => ({
      rows: [captain(q), time('¹'), crew(q) + '²', lang.tr('Cargo: one box. It purrs.'), lang.tr('Destination: home. Distance: {far}', { far: '________' }) + ' ³'],
      notes: [lang.tr('I have proposed that we stop writing down the time. They told me that it gets written down in case it changes.'), lang.tr('I counted twice. The first time I was one short, and it was me.'), lang.tr('The form asks for the distance. I said so at the table, and everybody started talking about the food.')],
    }),
    4: q => ({
      rows: [captain(q), time(), lang.tr('Crew: {crew}, and one more.', q) + '¹', lang.tr('Cargo: one box. ~It purrs.~ It coughs.'), lang.tr('Destination: home. Distance: {far}', { far: far(q.S) }) + ' ³', lang.tr('Do not throw away the cup.') + '²'],
      notes: [lang.tr('I have counted. There is not one more.'), lang.tr('This page was written already when I went to write it. It is my handwriting. I had done it very well, so I left it.'),
        q.S.flags.years === 'told' ? lang.tr('{me} wrote it by hand. I asked whether I should make a clean copy, and I was told no.', q) : q.S.flags.years === 'hidden' ? lang.tr('I crossed it out myself. It is the first time that I cross out something that is true. I looked for a form for that, and I looked for quite a while.') : lang.tr('Four people have come to look at the gap. None of them asked. All of them said good night, and it is not night.')],
    }),
    4.5: q => ({
      rows: [captain(q), time(), lang.tr('Fault: none. It does not start.') + '¹', lang.tr('Fuel: it does not use any.') + '²'],
      notes: [lang.tr('I looked up in the manual what to do when it does not start and there is no fault. It says "wait." It does not say what for.'), lang.tr('That is what we all thought about the box. It is just that it had never run out on us.')],
    }),
    5: q => ({
      rows: [captain(q, cold(q.S, -2)), time(), lang.tr('Gates: ~four~ three.') + '¹', crew(q) + '²'],
      notes: [lang.tr('There is a line on the pearl now. Lisa says that it is normal. She says it looking somewhere else.'), lang.tr('They asked me whether it bores me to always count the same people. I told them that it is the good part.'), ...cold(q.S, -2) ? [lang.tr('Nobody corrected the name today. I left the page open all night, just in case.')] : []],
    }),
    6: q => ({
      rows: [captain(q), time(), lang.tr('Gates: ~three~ two.'), crew(q), lang.tr('Informant: unknown. Tall. In a costume.') + '¹'],
      notes: [lang.tr('I have been asked not to add anything. I add that I have been asked.'), ...q.S.flags.index === 'whole' ? [lang.tr('Somebody has consulted the archive from outside. They asked for one card only. Number thirty-two.')] : []],
    }),
    7: q => ({
      rows: [captain(q, cold(q.S, -2)) + (cold(q.S, -2) ? '²' : ''), time(), lang.tr('Gates: ~two~ one.'), lang.tr('Destination: ~home~ inside.'), lang.tr('Place: the esophagus.') + '¹'],
      notes: [lang.tr('I asked. They told me to put "a place," period. There is no place called "a place, period."'), ...cold(q.S, -2) ? [lang.tr('Nobody has corrected this line. I waited.')] : []],
    }),
    8: q => ({
      rows: [captain(q, cold(q.S, -1)), lang.tr('Time: 14:26.') + '¹', lang.tr('Gates: none. It was this one.'), lang.tr('Destination: to be decided.'), lang.tr('Crew: everyone.') + '²'],
      notes: [lang.tr('I tapped the clock a few times. It is working.'), lang.tr('I have not counted them.'), ...cold(q.S, -1) ? [lang.tr('I crossed out a name myself, in case it helped. I have been asked not to do it again. By both of them.')] : []],
    }),
  };

  exports.AMONG = AMONG;
  exports.AWAKE = AWAKE;
  exports.CAST = CAST;
  exports.CHAPTERS = CHAPTERS;
  exports.DEFAULT_NAME = DEFAULT_NAME;
  exports.DREAM = DREAM;
  exports.DUOS = DUOS;
  exports.FITTED = FITTED;
  exports.FLIGHT = FLIGHT;
  exports.FOUR = FOUR;
  exports.GESTURES = GESTURES;
  exports.HYDROS = HYDROS;
  exports.NAME_MOST = NAME_MOST;
  exports.OF = OF;
  exports.ONE = ONE;
  exports.PAGES = PAGES;
  exports.PLACES = PLACES;
  exports.SCRIPTS = SCRIPTS;
  exports.SHORT = SHORT;
  exports.STAR = STAR;
  exports.THREE = THREE;
  exports.TWINS = TWINS;
  exports.TWO = TWO;
  exports.VOICES = VOICES;
  exports.WHO = WHO;
  exports.boxes = boxes;
  exports.chapters = chapters;
  exports.headOf = headOf;
  exports.other = other;
  exports.ownTalk = ownTalk;
  exports.paths = paths;

}));
