// The bench of Tikka: what is said when the ship is lost, and between one region and the next. How a line is written: chapter-one.js.
// Until she wakes up in chapter two, by the belt, she is asleep in half of a freighter, and she dreams that she works. The ships that are lost go past her bench between one 14:27 and the next,
// and nobody remembers it afterwards. That is why she asks, when she comes aboard, who did that to the engine: she did.
// What is made of gate metal stays where it was put when the clock goes back. Nothing else does.
// `when` gets { bought }: how many things have been bought there. The first talk of each list comes once, and the others take turns.
export const DREAM = {
  lost: [
    [
      ['kryllian', 'neutral', 'Good evening, hull. Bring her in. Mind the lamp.'],
      ['hero', 'fear', '{J}? Are we dead?'],
      ['kryllian', 'boredom', 'You are between one 14:27 and the next. It is quiet. I get a lot done.'],
      ['heroine', 'neutral', 'Who are you?'],
      ['kryllian', 'embarrassment', 'Asleep, I think.'],
      ['kryllian', 'neutral', "When the clock goes back, everything I fix comes undone. Gate metal doesn't. Show me your tokens."],
      ['hero', 'complicity', 'And what does it cost?'],
      ['kryllian', 'complicity', 'All of them.'],
    ],
    [
      ['kryllian', 'neutral', 'Good evening, hull. Again.'],
      ['heroine', 'surprise', "We've been here before?"],
      ['kryllian', 'boredom', 'You never remember. She does.'],
      ['hero', 'surprise', 'The ship remembers?'],
      ['kryllian', 'complicity', 'Wherever I used the good metal.'],
    ],
    [
      ['kryllian', 'fury', "Who flew this? No. Don't raise your hands. Both of you."],
      ['hero', 'embarrassment', 'There was a wall.'],
      ['kryllian', 'boredom', 'There is always a wall.'],
      ['heroine', 'complicity', 'I like this one.'],
    ],
    [
      ['hero', 'laughter', 'Nice place. Is that a bed?'],
      ['kryllian', 'boredom', 'It is a workbench.'],
      ['hero', 'complicity', 'It has a pillow.'],
      ['kryllian', 'embarrassment', 'It is a soft workbench.'],
    ],
    [
      ['kryllian', 'neutral', 'Hold the light. No, higher. Thank you.'],
      ['heroine', 'neutral', 'What are you building?'],
      ['kryllian', 'sadness', 'An engine that does not stop when I am afraid.'],
      ['hero', 'surprise', '…What?'],
      ['kryllian', 'neutral', 'A bracket. I am building a bracket.'],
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
      ['kryllian', 'neutral', 'Good evening, hull. You have come further.'],
      ['heroine', 'surprise', 'You can tell?'],
      ['kryllian', 'complicity', 'New scratches. They are in order.'],
    ],
  ],
};
// Once she is aboard. She remembers every time.
export const AWAKE = {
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
      ['kryllian', 'boredom', '14:27. I had just put the tools away.'],
      ['hero', 'complicity', 'We missed you too.'],
      ['kryllian', 'neutral', 'I was talking to the engine.'],
    ],
    [
      ['kryx', 'neutral', 'Eat first. Then hammer.'],
      ['kryllian', 'boredom', 'There is soup in my toolbox.'],
      ['kryx', 'complicity', 'It is a good box.'],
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
  ],
  across: [
    [
      ['kryllian', 'neutral', 'She will hold. I would like her to do more than hold.'],
      ['hero', 'complicity', 'Is that a compliment?'],
      ['kryllian', 'boredom', 'It was for the ship.'],
    ],
  ],
};
// What she says as she fits something, by what it is; and when there are not enough tokens.
export const OF = { hull: 'plate', armour: 'plate', shield: 'plate', regen: 'plate', damage: 'gun', haste: 'gun', crit: 'gun', area: 'gun', speed: 'engine', magnet: 'mind', learn: 'mind', luck: 'mind' };
export const FITTED = {
  plate: [['neutral', 'Thicker here. Nobody will see it. You will feel it.'], ['complicity', 'Two millimeters more. That is a lot.'], ['neutral', 'Now she can be hit without apologizing.']],
  gun: [['neutral', "Louder. You're welcome."], ['boredom', 'The barrel was lying about its size.'], ['complicity', 'Listen to that. That is a healthy gun.']],
  engine: [['complicity', 'She wanted to run. I took off the part that said no.'], ['neutral', 'Faster. The walls are not.'], ['fear', "Don't thank me. Don't brake."]],
  mind: [['complicity', 'I have taught her to listen. Yes, engine. You.'], ['neutral', "It won't make you lucky. It will make you early."], ['boredom', 'It was loose. Now it is clever.']],
  arm: [['neutral', "Somebody left this with me. They won't be back for it."], ['embarrassment', 'There was a manual. I needed the paper.'], ['complicity', 'Good morning, trigger. Point it away from us.']],
};
export const SHORT = [['boredom', 'That is not enough metal.'], ['neutral', 'Count them again. I did.'], ['boredom', 'You are short. So is the bracket.']];
