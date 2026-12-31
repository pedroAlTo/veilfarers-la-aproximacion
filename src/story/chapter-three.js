// Chapter Three, A Name for It. The script is docs/propuestas/guion-capitulo-3.md. A, the hive; B, the crystal. How it is written: script.js.
import { script } from './script.js';
export const THREE = script(`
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
