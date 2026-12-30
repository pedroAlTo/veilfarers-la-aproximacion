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
    captain: { name: 'Captain Okoro', c: '#9fd0ff', holo: true },
    contact: { name: 'Unknown Contact', c: '#8fe9e0', holo: true },
    corsair: { name: 'Commander Corvane', c: '#ff7d7d', holo: true },
    // Nobody knows it, so the visor gives no name.
    devourer: { name: '', c: '#d8e6ea', holo: true },
  };
  // Voices that nobody sees: the visor shows a figure of static.
  const VOICES = { station: 'Station', miner: 'Beacon', buoy: 'Beacon', carrier: 'Beacon', cutter: 'Beacon', lamp: 'Lamp', launch: 'Launch' };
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

  // What each one says in flight, three ways for each thing that happens: the quick one, the one only they would say, and the one that slips out.
  // The third comes once in a chapter, and only from who gets on with the player (rules/chatter.js). Out of docs/propuestas/guion-en-vuelo.md and the tables of the two chapters.
  // `unit` is Fourteen before 14:27, when it is still a machine.
  const FLIGHT = {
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

  // What the player has decided, in order, to be looked at on the pause as a tree. Only what is already behind: nothing here says what is still to come, what each thing brought or whether it was right.
  // A branch is [value, words]. `asked`: who was there. `rare`: a branch that nobody has told the player about, so it is a question mark until it is taken.
  const CHAPTERS = [['One', 'One Box'], ['Two', 'Dead Reckoning']];
  const CALL = () => [[true, lang.tr('Picked up')], [false, lang.tr('Let it ring')]], quiet = () => lang.tr('Said nothing');
  const STEPS = [
    { id: 'box', chapter: 1, hour: '14:02', title: () => lang.tr('Who signs'), asked: 'synthetic', took: S => S.flags.box, ways: S => [...[S.me, other(S.me)].map(w => [w, S.names[w] + ' Marrow']), ['captain', quiet()]] },
    { id: 'hask', chapter: 1, hour: '14:11', title: () => lang.tr('A call from Hask'), asked: 'kryx-holo', took: S => S.flags.hask ? true : S.missed ? false : undefined, ways: CALL },
    { id: 'dock', chapter: 1, hour: '14:19', title: () => lang.tr('Two calls for help'), asked: 'captain-holo', took: S => S.flags.dock, ways: () => [['shuttle', lang.tr('Shuttle Nine')], ['repeater', lang.tr('The repeater')], ['neither', lang.tr('Neither')]], rare: 'neither' },
    { id: 'route', chapter: 1, hour: '14:27', title: () => lang.tr('Two portals'), asked: 'contact-holo', took: S => S.route, ways: () => [['belt', lang.tr('The belt')], ['graveyard', lang.tr('The graveyard')]] },
    { id: 'lamp', chapter: 2, hour: '14:27', title: () => lang.tr('The light'), asked: 'static', took: S => S.flags.lamp, ways: () => [['broken', lang.tr('Broke it')], ['left', lang.tr('Left it on')]] },
    { id: 'deal', chapter: 2, hour: '14:27', title: () => lang.tr('Corvane asks how'), asked: 'corsair-holo', took: S => S.flags.deal, ways: () => [['truth', lang.tr('The truth')], ['lie', lang.tr('A lie')], ['silence', quiet()]] },
    { id: 'echo', chapter: 2, hour: '14:27', title: () => lang.tr('An open line'), asked: 'devourer-holo', took: S => S.flags.echo, ways: CALL },
    { id: 'next', chapter: 2, hour: '14:27', title: () => lang.tr('Two portals'), asked: 'static', took: S => S.next, ways: () => [['hive', lang.tr('Seed carrier')], ['hollow', lang.tr('Rescue cutter')]] },
  ];
  const paths = S => STEPS.flatMap(q => { const took = q.took(S); return took == null ? [] : [{ id: q.id, chapter: q.chapter, hour: q.hour, title: q.title(), asked: q.asked, ways: q.ways(S).map(([v, say]) => ({ say: v === q.rare && v !== took ? null : say, on: v === took })) }]; });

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

  exports.AWAKE = AWAKE;
  exports.CAST = CAST;
  exports.CHAPTERS = CHAPTERS;
  exports.DEFAULT_NAME = DEFAULT_NAME;
  exports.DREAM = DREAM;
  exports.DUOS = DUOS;
  exports.FITTED = FITTED;
  exports.FLIGHT = FLIGHT;
  exports.GESTURES = GESTURES;
  exports.NAME_MOST = NAME_MOST;
  exports.OF = OF;
  exports.ONE = ONE;
  exports.SHORT = SHORT;
  exports.TWINS = TWINS;
  exports.TWO = TWO;
  exports.VOICES = VOICES;
  exports.other = other;
  exports.paths = paths;

}));
