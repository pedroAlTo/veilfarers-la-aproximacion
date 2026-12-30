// The bench of Tikka: what is said when the ship is lost, and between one region and the next. How a line is written: chapter-one.js.
// Until she wakes up in chapter two, by the belt, she is asleep in half of a freighter, and she dreams that she works. The ships that are lost go past her bench between one 14:27 and the next,
// and nobody remembers it afterwards. That is why she asks, when she comes aboard, who did that to the engine: she did.
// What is made of gate metal stays where it was put when the clock goes back. Nothing else does.
// With people she speaks in millimeters. With machines she never stops: she flirts, asks them things and answers herself.
// `flirtation` is her face for them and for nobody else, and all that she does to them is real work of a workshop (guion-personajes.md).
// If she is caught at it, she plays dumb and changes the subject. She does the same when it is about the engine that she stopped, and there it is no joke.
// `when` gets { bought }: how many things have been bought there. The first talk of each list comes once, and the others take turns.
export const DREAM = {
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
export const OF = { hull: 'plate', armour: 'plate', shield: 'plate', regen: 'plate', damage: 'gun', haste: 'gun', crit: 'gun', area: 'gun', speed: 'engine', magnet: 'mind', learn: 'mind', luck: 'mind' };
// A piece of its own, or a short talk. `{W}`: what has just been bought.
export const FITTED = {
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
export const SHORT = [['boredom', 'That is not enough metal.'], ['neutral', 'Count them again. I did.'], ['flirtation', "Don't cry, engine. They will be back with more. They always come back to you."]];
