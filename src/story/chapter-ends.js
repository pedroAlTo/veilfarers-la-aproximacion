// The three endings: Home, The Captain's Order and One Box. What comes after any of them is in after.js. The Spanish that they come from, which is the one that the author corrects: docs/propuestas/guion-finales.md.
import { script } from './script.js';
// Those who are not there to say goodbye. `who` as in the script, and their name.
const gone = (who, name) => `[down:${who}]\n  * ${name} has already gone through, without saying anything.\n[end]`;
export const ENDS = script(`
# open stop
* There is a corridor of light, with a great many ways out, and a date over each one.
fourteen: Year 10. Year 60. Year 88. They are yours.
* He says it to the others.
fourteen: I do not know how long it stays open.
juno: Who's holding it?
[holder]
  corvane: I am, if you don't mind.
  * He has put on his good gloves.
  corvane: Go through. Slowly, please. No pushing. There is enough for everybody.
  * His ship fits into the frame. It creaks. He is saying names of ships under his breath, by date. He knows all of them.
[else]
  * The red ship is. Sideways across the door, with the engines in reverse.
  kai: Hold on, old girl. Hold on a bit longer. There's a lot of them.
[end]
.gap
* Each one goes to their own year. Nobody makes a speech.

# byeone stop
[up:linden]
  linden: Water it when you remember to. And when you don't remember to, water it.
  * She leaves a cup with soil in it, and a very small leaf.
[end]
${gone('linden', 'Linden')}
[up:odile]
  odile: How much do I owe you?
  .gap
  * Nobody answers.
  odile sadness: No. Don't tell me.
  * She leaves the key that wasn't for sale.
[end]
${gone('odile', 'Odile')}
[up:bram]
  bram: Give me an order, Captain.
  me: Go home. And when they tell you to fire, sit down.
  bram: At once.
  * He leaves the list.
  bram: I know them by heart.
[end]
${gone('bram', 'Bram')}
[up:vashti]
  vashti: This is a page that I tore out myself. Source: me. Publish it.
  * She leaves the page that was missing from her book.
[end]
${gone('vashti', 'Vashti')}
[up:setsu]
  * Setsu looks at one of them.
  setsu: {K}.
  * She looks at the other one.
  setsu: {J}.
  * She doesn't say anything else. She had never called them by their names.
  * She leaves a drawing in pencil: two chairs, to scale.
[end]
${gone('setsu', 'Setsu')}
[up:eventide]
  * Eventide has already said goodbye. This morning, at breakfast. Nobody understood why he was crying.
  * He leaves a chair, with its back a little singed.
[end]
${gone('eventide', 'Eventide')}
[up:imani]
  imani: I haven't written down where you live.
  * She leaves an empty folder.
[end]
${gone('imani', 'Imani')}
= leave:linden leave:odile leave:bram leave:vashti leave:setsu leave:eventide leave:imani

# byetwo stop
[up:leandro]
  leandro: It has been…
  * He looks for a beautiful word. He doesn't find one. He hugs the two of them. He does it terribly.
  * He leaves an epaulette. He has sewn it onto {K}'s jacket, crooked.
[end]
${gone('leandro', 'Leandro')}
[up:varga]
  varga: I'm leaving.
  * It wasn't a question. Varga realizes it at the door, and keeps walking.
  * On the hook in the shower there is a little tag, number one hundred and twelve.
[end]
${gone('varga', 'Varga')}
[up:nyx]
  nyx: Don't look at what's inside.
  * She leaves a small box, closed. It has a label on it. "It is for you."
[end]
${gone('nyx', 'Nyx')}
[up:celestia]
  celestia: I'll say all of it, for once. I am going to miss you both very much.
  [up:caelis]
    * She leaves a letter. It is blank.
    caelis: I'm coming with you.
    celestia: It's a hundred and three years.
    caelis: That way you don't have to spend them waiting for me.
    celestia: I already spent them.
    caelis: Then I won't tell you a thing.
    * He takes the box of letters from her.
    caelis: I have a lot to read.
  [else]
    * She leaves a hundred and three letters, and one that is blank.
  [end]
[end]
${gone('celestia', 'Celestia')}
[up:lisa]
  lisa: Goodbye!
  * She comes back in.
  lisa embarrassment: Sorry. It's just that I'd never said a real one.
  lisa laughter: Goodbye!
  * She leaves the broken mug, glued back together.
[end]
${gone('lisa', 'Lisa')}
[up:ivo]
  ivo: Last one through…
  * He stops. He laughs.
  ivo: Never mind. You go. I'll watch.
  * He leaves what he owed. In a coin that still exists.
[end]
${gone('ivo', 'Ivo')}
[up:thread]
  * Seventh Thread unties a thread from the first chair. Looks at it. Ties it to the second one.
  thread: This one holds.
[end]
${gone('thread', 'Seventh Thread')}
= leave:leandro leave:varga leave:nyx leave:celestia leave:caelis leave:lisa leave:ivo leave:thread

# forty stop
* Contact doesn't go down the corridor. He is outside, forty meters away.
contact: My door is the last one. I will close it myself on the way out.
me: Will we see each other?
contact: It is a hundred years from now.
me: That isn't a no.
contact embarrassment: …No. It is not a no.
.gap
* He turns on the light on the right. For one second, both of them at once. Then he is gone.

# burning stop
* The door begins to burn around the edges.
fourteen fear: The network is holding it. The entire network. It is burning.
juno fear: {K}!
kai fear: I'm coming, I'm coming, I'm *coming*!
* The voices go on talking. They don't know anything.
network: Fine?
[callback]
  network: Fine. You?
  * The phone rings one more time. Somebody picks up. You can hear a kitchen. A chair.
  kitchen: You're l
[else]
  network: Fine. And y
[end]
.cut
* All of it, at once, in the middle of a word.
.gap
* Behind them, a long way off, in the noise, something goes from one voice to another. It doesn't find any that go on.
devourer: Are you at a party?
* Farther away.
devourer: Are you at a party?
devourer: Are you…
.cut
kai sadness: Not anymore.

# dock stop
* The clock has made a noise as it moved. The three of them look at it. It is 14:28.
.gap
* Dock nine, in the dark. There are people standing there with lights in their hands, looking up. An elderly woman has a phone pressed to her ear, although there is nothing to hear.
woman: I was talking to my son. He's a long way away.
* She shows them the phone, as if there were something on it to see.
woman: I asked him if he was fine, he said "fine," and it went dead.
.gap
* The two of them look at each other. They are the only two people in the universe who know what has happened.
kai: Did he have time to say "fine"?
woman: Yes.
juno: Then it's fine.
.gap
* The woman nods. She puts the phone away in her pocket, very carefully, so that it doesn't hang up.
somebody: And when is it coming back?
somebody: Tomorrow, for sure.
* Nobody corrects them.

# captain stop
* Fourteen has a form. He found it on the dock.
fourteen: The arrival has to be registered. Name of the captain.
kai: {J} Marrow.
juno: {K} Marrow.
* They said it at the same time.
fourteen: I will write small.

# supper stop
* There is a light at Hask's door. It is a candle. Inside, a table and two plates.
hask: You're late.
kai: Yeah.
hask: Both of you.
juno: Yeah.
* He puts out another plate. And another one for Fourteen, who doesn't eat. And another one for Okoro, who stays on her feet until Hask points at a chair.
okoro: Whose is it?
hask: Whoever sits in it.
* She sits down. She closes her eyes for a moment. It is the first time.
.gap
* And Hask takes off his apron, looks at the table, pulls out the last chair, and sits down too.

# missing stop
fourteen: I am missing one thing.
* He puts down the fork. He didn't know what to do with it.
fourteen: At 14:27, the ones who were in the Veil fell asleep. Somebody put them to sleep so that they would not die.
juno: Yes.
fourteen: It was not us.
kai: No.
.gap
* Fourteen takes out Okoro's strip of paper and smooths it out next to the bread.
fourteen: It is still signed.
[box=hero]
  * They look at the signature. It is a little boat.
[end]
[box=heroine]
  * They look at the signature. It is a name, with both its Rs.
[end]
[box=captain]
  * They look at the signature. It is two words, in square handwriting.
[end]
.gap
[A5]
  * Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore. There is a screw on the floor beside it.
[else]
  * Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore.
[end]
hask: It's getting cold.
* And they eat.

# lever stop
* On the other side there is a small room. You can't hear anything. There is a lamp, a panel with a lever, and an open channel.
kai: Is this it?
juno: What were you expecting?
kai: I don't know. Something bigger.
.gap
aurelius: I am still here. Did you hear me? Can it be interrupted safely?
juno sadness: No, sir.
* {K} looks at the lever. He looks at his sister.
kai: But it can be done carefully.
aurelius: On whose authority?
.gap
* They look at each other. It has taken them the whole way here.
juno: The captain's.

# print stop
* Fourteen puts the paper on top of the panel. The two sheets, stapled. There is room underneath.
fourteen: Form number twelve. It can be written on the back.
kai: Put that it's to be turned off.
fourteen: "To be turned off."
juno: Put *in order*. The gates close first, and then the lights. So nobody gets caught in the middle.
fourteen: "In order."
kai: Put that it mustn't hurt the ones who are inside.
juno: The ones who are where?
kai: In the Veil. The ones now, and the ones who get lost later. All the ones who fall in there, whatever year it is.
* He is talking very fast.
kai: It's always 14:27 in there, right? So let them stay at 14:27. Just as they are. In the middle of the sentence. Until somebody goes and gets them.
.gap
* He stops. He has heard himself.
juno surprise: {K}.
kai: What?
juno: Hask. Asleep, next to the radio.
kai fear: …
juno: The miner with the patched hull.
[with:linden]
  juno: The one with the seeds.
[end]
[with:varga]
  juno: Varga.
[end]
juno: The one who sings. Who put them to sleep? We've been asking that the whole way.
.gap
* The ones on board are in the doorway. None of them moves.
friend: Then put down that the blanket slips off a bit. I got a little cold.
* Nobody knows whether to laugh. Everybody laughs.
kai laughter: Write down the part about the blanket.
[with:leandro]
  * Leandro is reading over Fourteen's shoulder.
  leandro: This is small print.
  juno: Yes.
  leandro sadness: I didn't know that it was good for this too.
[end]

# people stop
okoro: I'm missing the number.
juno: The ones in the Veil fall asleep. The others… there are places that depend on other places. Without the network the food doesn't get there. Or the medicine. Or the heat.
okoro: How many?
juno: Millions.
okoro: In people?
.gap
* {J} doesn't round it. She says the whole number, down to the last digit. It takes a while. You can't hear it: you can see her lips move.
* {K} listens to her to the end. It is the longest he has ever listened to anything without interrupting.
.gap
okoro: Counted before. Not after.
* She stands to attention. She hadn't stood to attention for anybody.
okoro: Captains.

# pen stop
fourteen: To be signed by whoever is in command.
* They both sign. On the same line, because there is no other. {K} draws the boat. {J} corrects one of the sails, and writes *Marrow* inside it, with both Rs.
[box=captain]
  * Fourteen writes "the captain" on top, in square letters.
  fourteen: That is how it was.
[end]
* The lever is heavy. It takes the two of them.
juno: Ready?
kai: No.
juno: Me neither.

# goodnight stop dim
* It isn't all at once. It goes out one neighborhood at a time, like a building when people are going to bed. The gates close first. Then the lights.
network: Well, I'll let you go, it looks like they're closing.
network: Okay. You hang up.
network: No, you.
* This time they both hang up.
.gap
* The voices aren't cut off. They finish. There are a thousand left. There are a hundred left. There is one left, reading somebody a story, and it gets to the end.
[callback]
  .gap
  * The phone rings one more time. Somebody picks up. You can hear a kitchen.
  kitchen: You're late for lunch.
  kai sadness: Yeah.
  * His voice breaks.
  kai sadness: Yeah, a bit. Go lie down for a while, will you? We're on our way.
[end]
.gap
* 14:27.

# passing stop dim
* Something very large goes by outside. It takes a very long time to go by. It stops. It listens.
* Nobody breathes.
.gap
[play:juno echo line3 line4 line5 line6 line7]
  * It is on the other side of the glass. {J}, half asleep, raises a hand.
  .gap
  * It moves aside.
[else]
  devourer: Good night.
  .gap
  * And it goes on its way.
[end]

# relief stop
* There is no going back. The door that you could hear can't be heard anymore, and inside the Veil there is only one hour.
fourteen: It is closing here too. We are going to fall asleep.
* He looks at everybody.
fourteen: The box does not have any more than that in it.
kai: All of us?
fourteen: I do not need to. I am standing guard.
juno: For how long?
fourteen: One shift.
.gap
* Okoro is standing on the bridge, with her hands behind her back.
okoro: Requesting relief.
fourteen: Relief granted.
* Okoro looks at the chair. She sits down. She is asleep before her head touches it.

# asleep stop dim
* Everybody, in their place.
[with:thread]
  * Seventh Thread, on the ceiling.
[end]
[with:varga]
  * Varga in a bed, lying down, for the first time.
[end]
[with:caelis]
  * Celestia and Caelis in the same corridor, both of them humming the same song, which is awful.
[end]
[with:corvane]
  * Corvane has left the plates in a row, and has fallen asleep with the cloth in his hand.
[end]
.gap
contact: It is time for me to go back to my year. It is on the other side of this.
kai: You're going to leave us here?
contact: I am going to come and get you.
.gap
contact: I will take a hundred and three years. At my house that is eight minutes, if I do not stop on the way.
* He turns on the light on the right. He doesn't turn it off.
.gap
* The two of them are the last. The two chairs. The light of the panel, going down.
juno: Did you do the dishes?
kai: It was your turn.
.gap
kai: {J}.
juno: What?
kai: Nothing. Just that you're there.
.gap
* Fourteen turns off the lamp. The hour stays on the wall. You can hear a stapler, very low: he has stapled the form to the first page of the log.
fourteen: Time: 14:27. Crew: everyone.
.gap
fourteen: There is no need to count them.

# split stop
me: Where are you going?
other: You mind your own business.
.gap
* Fourteen is in the middle. He looks at one door. He looks at the other.
fourteen fear: One.
* He turns his head.
fourteen fear: One.
* No other number comes out.
.gap
fourteen sadness: A box without names needs a witness.
* He lowers his head.
fourteen: I am going with whoever signs.
* The crew splits up. The ones from other years go home, by the door that you can hear. The ones from today go with whoever they like best.
[with:hask]
  * Hask is the last one, with a pot in his hands, and he doesn't know who to give it to.
[end]
.gap
* There is no goodbye. Both of them think that the other one is going to look back in.

# halves stop dim
* On one side, whoever is going home holds the door so that the others can get through, and it burns. On the other, whoever is staying stands in front of the lever, with a form that has only one box.
aurelius: Can it be interrupted safely?
[stays=hero]
  kai: No, sir. But it can be done carefully.
  aurelius: On whose authority?
  * He looks at the chair next to him. It is empty.
  kai sadness: The captain's.
  * He signs. Almost the whole box is left over.
  .gap
  * The line between the two of them is still open. They can hear each other breathe. They have eight seconds left, and neither of them hangs up.
  juno: Left.
  kai: Got it.
  juno: {K}. About before.
  * She takes a breath. This time she doesn't say "no."
  juno sadness: About before, I…
[else]
  juno: No, sir. But it can be done carefully.
  aurelius: On whose authority?
  * She looks at the chair next to her. It is empty.
  juno sadness: The captain's.
  * She signs. Almost the whole box is left over.
  .gap
  * The line between the two of them is still open. They can hear each other breathe. They have eight seconds left, and neither of them hangs up.
  kai: Did you have dinner?
  juno: No.
  kai: There's…
  * His voice goes.
  kai sadness: Old girl, you tell her. When I do it, it…
[end]
.cut
* 14:27.
.gap
* Half of the galaxy goes dark at once, in the middle of a word. The other half goes out in order, one neighborhood at a time. In the same second. Nobody will ever understand why.
.gap
* And on the empty line, to nobody:
devourer sadness: There are two chairs.
.cut

# field
[stays=hero]
  fourteen: Year 103. Dock nine is not on file. There is a field.
  .gap
  kai: What's that, over there?
[else]
  fourteen: Year 103. Dock nine is not on file. There is a field.
  .gap
  juno: What's that, over there?
[end]

# cushion stop
[mine]
  * In the middle of the field, rusted, with grass inside, there is a ship made out of pieces, so that it would look like the red one.
[else]
  * In the middle of the field, rusted, with grass inside, there is the red ship.
[end]
* On the bridge, two chairs. One is worn out. The other one has a cushion, never used.
* The notebook is on top.
.gap
[stays=hero]
  * {K} reads the first year standing up, and then he sits down. He reads all of it. You can't hear anything. You can see the pages turn.
  .gap
  * At the end he takes out a pencil. He looks for the first line, the one from year 1.
  * Captain {J} Marrow.
  * He crosses it out, and writes his own name on top.
[else]
  * {J} reads the first year standing up, and then she sits down. She reads all of it. You can't hear anything. You can see the pages turn.
  .gap
  * At the end she takes out a pencil. She looks for the first line, the one from year 1.
  * Captain {K} Marrow!
  * She crosses it out, and writes her own name on top.
[end]
.gap
* Fourteen comes over and adds a footnote, very small.
fourteen: "They both disagree."

# extra stop
* Year 103. 14:27. A station with flowers in the windows. Everybody is minding their own business. Somebody is watering. A child is dragging a piece of rope.
* In front of them, without a sound, a bit of sky opens. A ship comes out of it. Red, small, with the light on the left just changed.
* The clocks of the station make a noise. It is 14:28.
* The child lets go of the rope. Looks at the clock. Looks at the ship.
.gap
kai: Are we there?
juno: You look, you're closer.
fourteen: Dock nine.
* He looks toward the dock.
fourteen: There is somebody.
.gap
* There is somebody. On his feet, very straight, with his cape on right and the clasp on the other side. He has a cup in each hand.
= board:contact
* It is the first time that they have seen him in color. All of him.
.gap
* {K} looks at him. He looks him up and down. For a long time.
kai complicity: Are you at a party?
* He looks behind him. People are coming out to look. Everybody's ears are very high.
contact embarrassment: …I believe so.
* He gives them the coffees.
contact: I owed you two.
juno: So we're even?
contact: No.
* He thinks about it. It is the best answer that he has ever given.
contact complicity: No, not at all.
.gap
* Fourteen is the last one off. On the dock there is a small table and somebody very young, with a notebook, who doesn't know what to do. Nobody has ever arrived at that dock.
clerk: Um… Name of the captain, please.
.gap
* The two of them open their mouths at the same time.

# callin stop
first: Do you hear that?
second: Hear what?
first: There's somebody calling for help.
second: *We're* calling for help.
first: They're closer.
second: …Who is it?
first: It just says "{ME}."
second: How far?
first: Down.
second: It's all water.
first: Then we'll get wet.
.gap
.cut
.gap
first: There's nobody here. Just this.
second: We came all the way down here for a transistor?
first: Well, it said please.
second: Turn it off and come up.
first: Wait.
second: What?
first: There's something shining.
.cut

# passby stop
first: Do you hear that?
second: Hear what?
first: …Nothing. I thought somebody was calling for help.
second: *We're* calling for help.
first: Right.
second: What's down there?
first: Water.
second: Write it down.
first: Write what down? "Water"?
second: …Never mind.
.cut
`);
