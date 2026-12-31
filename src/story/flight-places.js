// What is only said in one chapter, in flight, about the place itself (rules/chatter.js, `SIGHTS`). Three lines each, as in flight.js; a third word, when there is one, is who has to be aboard for the joke to be true.
export const PLACES = {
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
export const STAR = [['lisa-park', 'surprise', 'Has that always been there?'], ['hero', 'neutral', 'The star?'], ['lisa-park', 'surprise', '…There are more?']];
