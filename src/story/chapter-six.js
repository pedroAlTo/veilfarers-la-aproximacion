// Chapter Six, A Favor. The script is docs/propuestas/guion-capitulo-6.md. A, the temple; B, the capsule of the reef; and the way out, that is the same for both. How it is written: script.js.
import { script } from './script.js';
export const SIX = script(`
# coffee stop
* Next to the airlock there is a clean cup, upside down, with a folded piece of paper inside.
juno: What's this?
kai: I left him a coffee outside last night. Since he's right next to us…
juno: You left him a coffee *in space*?
kai: With a lid.
* {J} unfolds the paper.
[whoami=asked]
  juno: "Not applicable."
  * The cup is not empty. It has come back full, cold and with the lid on.
  kai sadness: …
  .gap
  * He takes it out again, just as full. He leaves it a little closer.
[else]
  juno: "One coffee. Received, 14:27. Returning cup. I owe you a coffee."
  kai laughter: See? He liked it.
  juno: It's an invoice backwards.
  * {K} picks up a pencil. Under "one coffee" he writes *and another*, fills the cup and takes it outside.
[end]

# cloak stop
chamberlain: WELCOME. WHOM DO I HAVE THE PLEASURE OF ANNOUNCING?
kai: {K}.
chamberlain: OF?
kai: Of… nothing. {K}.
chamberlain: {K} OF NOTHING. WOULD YOU BE SO KIND AS TO LEAVE YOUR COATS.
* By the entrance there is a wall of bronze hooks. A lot of them, in very straight rows, each one with its number.
juno: Two hundred and fourteen.
kai: Why are they so low?
* He bends down to hang up his jacket. The hook is at the height of his waist.
kai: They must have had very short guests.
fourteen: They were all hung up on the same day. Nobody has collected.
.gap
* There is a scarf left on seventy-one. It is very short. {K} touches it, and leaves it the way it was.
kai: Well, his neck must have got cold.

# foundA
fourteen: There are two, side by side. One is fine.
juno: And the other one?
fourteen: The other one has been giving power to the one that is fine.

# awakeA stop
leandro: Who has the honor of waking me?
kai: {K}.
chamberlain: OF NOTHING.
leandro surprise: That jacket. Is it from *before*?
kai: Before what?
leandro laughter: Before! When people talked! I have read everything that was ever written about you. The dinners. The night trains. How you telephoned to say that you were not going to be late.
.gap
leandro: You are missing a button.
kai: Yeah, it's just that…
leandro: Say no more. It was worn that way.
= board:leandro
* Fourteen is looking at the other capsule. The light is flickering.
juno: Who's that?
fourteen: It says "Guard. House Volkov." And underneath, "Deposit. One hundred and twelve."
* Leandro stops smiling. He looks at the wall of hooks. He looks at the capsule.
leandro fear: The court is beautiful.
kai: Huh?
leandro fear: The court is beautiful. The court is very beautiful.

# deposit stop
fourteen: He is going out. He needs a source that does not run dry. We have one.
juno: Which one?
fourteen: {BEST}. If I take it out, I cannot put it back. The capsule keeps it.
kai: And how long does he have?
fourteen: As long as it takes you to decide. I did not want to say it like that. It is just that it is like that.
(kai) fear: He's right there. I can see him breathing.
(juno): That thing has saved five people, and it would save the next ones. Somebody has to say it. I don't like it always being me.
.gap
* Leandro says nothing. He opens his mouth twice.

# paid stop
* The piece leaves your ship, and the second capsule opens. A black wolf, with a scar from one side to the other and an armor that has seen things.
varga: Permission to get up.
juno: Permission from who?
varga: From whoever is in command.
kai: Me.
juno: Me.
* Varga looks at one. Looks at the other. Stays sitting.
fourteen: We have been like this from the beginning. You can get up while they discuss it.
= board:varga

# kept stop
* The light goes out. It makes no noise.
.gap
leandro sadness: …I should have asked you to.
kai: Asked us to what?
leandro sadness: To do it. I said nothing. I have been standing here, very well dressed.

# lamp stop
kai: What does that say?
chamberlain: IT ANNOUNCES THAT SOMEBODY IS HOME. ONCE AN HOUR.
juno: Since when?
chamberlain: SINCE 14:27. NINE HUNDRED AND TWO THOUSAND EIGHT HUNDRED TIMES.
kai: And has anybody come?
chamberlain: THREE. ONE HAD THE WRONG ADDRESS.
.gap
juno fear: And every hour it tells that thing that follows us where there are people.
chamberlain: I MAKE NO DISTINCTION BETWEEN VISITORS, MISS. IT WOULD NOT BE PROPER.
(kai): Three. {J}, *three* came. And one of them wasn't even coming here.
(juno): Nine hundred thousand times, shouting into the dark that somebody's home. Would you do it? With that out there?

# beamoff stop
chamberlain: DO I SAY THEN THAT THERE IS NOBODY?
juno: Don't say anything.
.gap
chamberlain: …I DO NOT KNOW THAT I WILL KNOW HOW.

# beamon
chamberlain: SOMEBODY IS HOME.
kai complicity: That's right, sir. Go get 'em.

# beforeA
chamberlain: HIS EXCELLENCY WILL RECEIVE YOU NOW.
kai: What excellency?
leandro surprise: It is from the *good period*! I did not remember it having hands.

# afterA
chamberlain: WHOM DO I ANNOUNCE AS LEAVING?
kai: Nobody.
chamberlain: NOBODY IS LEAVING.
.gap
chamberlain: IT HAS BEEN A PLEASURE HAVING YOU.

# deposited stop
* Leandro has dressed for dinner, and one of his epaulettes has come loose. He is sewing it on himself, with his head very low.
[with:varga]
  * Varga is standing behind the chair.
  varga: Permission to eat.
  [with:hask]
    hask: No.
    varga surprise: …
    hask: Nobody gives permission here. Sit down.
    varga: It has my name on it.
    kai embarrassment: It's got fur on it too. That's how you know it's yours.
  [else]
    fourteen: I have set a plate for you. I have written your name on it. I did not know if it was with a V or with a W.
    varga: I don't know.
    .gap
    varga: I had never seen it written.
  [end]
  * No sitting down yet. Varga is looking at the crest that Leandro wears on his chest.
  varga: House Solari.
  leandro: At your service.
  varga: I'm looking for a name. There was a war, and a treaty. Eleven years of war. The treaty was signed in one afternoon.
  * Leandro cuts the thread with his teeth. He puts down the jacket. He stands up and holds himself very straight, which is how he does everything.
  leandro: Forty thousand were dying a month. In eleven years that is five million and something. Of both sides; they were counted together, so that it would come out a round number.
  leandro: And one afternoon they brought us a paper that stopped it *that very night*. It had ninety articles. All ninety were beautiful.
  varga: The name.
  leandro: Article forty had some small print. "Each pack shall hand over one cub, on deposit."
  .gap
  * Nobody chews.
  kai: On deposit? Like a coat?
  leandro: That is what I asked. I asked until when. They told me that would go in the regulations.
  juno: And the regulations?
  leandro sadness: They were never written.
  .gap
  leandro: There were two hundred and fourteen packs. Two hundred and fourteen, against five million. Do the sum. It comes out. I have done it every night, and it always comes out.
  varga: The name.
  leandro: I read it. That is what I want on the record. Nobody hid it from me. I read it twice.
  leandro sadness: And then I asked where I had to sign.
  .gap
  * Varga looks at him. Reaches in through the neck of the armor, takes out a little bronze tag with a number on it, and leaves it on the table.
  varga: I thought it was the number of my unit.
  .gap
  .gap
  varga: Permission to…
  * It doesn't get finished. Varga looks at the chair, and sits down without asking. Beside Leandro, because it is the one that was free.
  varga: Pass me the salt.
  leandro: …Yes. Yes, of course.
[else]
  * Before you jump, he asks for the line to the temple to be opened.
  leandro: Is anybody there?
  chamberlain: ONE HUNDRED AND TWELVE, EXCELLENCY. NOT IN A CONDITION TO RECEIVE.
  leandro: Read this out. "Article forty. Each pack shall hand over one cub, on deposit." It was signed by Leandro Solari. Read it slowly.
  chamberlain: DO YOU EXPECT AN ANSWER?
  leandro: No.
  .gap
  leandro sadness: No, it is late for that now.
  * He goes back to the table. He leaves room on the bench, and nobody sits there.
[end]

# follow stop
[index=whole]
  contact: Follow the light.
  .cut
  .gap
  contact fear: Follow the light. Please.
[else]
  juno: Which way?
  contact: Follow the light.
[end]
kai: What light?
* Ahead, far away, a navigation light comes on. Only one, the left one. It waits.
kai complicity: Hey! You're tiny!
contact embarrassment: It seats one.
juno: Your right one's burned out.
contact: It is not burned out. It is off. With both of them on, I can be seen.

# foundB
kai: There! Tied to that rock.
fourteen: With old rope. Somebody has hung a label on it.
kai: What does it say?
fourteen: "It is not for you."
kai: For *me*?
fourteen: For whoever reads it.

# hold stop
* They haul it up. Contact has not turned off the light.
[beacon=picked]
  contact: Leave it in the hold. Please, do not open it.
[else]
  contact: Leave it in the hold. Do not open it.
  .gap
  contact fear: Please.
[end]
* He had never said "please" before. Fourteen writes it down, and then rubs it out.

# kilos stop
* The hold. The two of them, sitting on the floor in front of the capsule. The button that opens it is lit. It is green, and quite big.
kai: It could be furniture.
juno: It weighs forty-one kilos, not counting the machine.
kai: Small furniture.
juno: It's four foot eleven. It's at a hundred and one point three. It uses air sixteen times a minute.
.gap
kai: It isn't furniture.
juno: No.
kai: So he already knows that we know there's somebody.
juno: He didn't ask us not to know. He asked us not to *look*.
kai: And what's the difference?
juno: That they're asleep. They can't say no.
.gap
* {K} looks at the button. He sits on his hands.
.cut
fourteen: The capsule is losing strength. There are two ways of fixing it. One is to open it. It does not cost anything.
juno: And the other one?
fourteen: Giving it {BEST}. It keeps it forever.
kai: So it costs us the best thing we've got, and it's for *not* doing something.
fourteen: Yes. I checked, because I also thought it was strange.
(kai) sadness: He's asked us for *one* thing.
(juno): He's asked us to carry somebody without knowing who. If they die in there because we were too embarrassed to look, what do we say to them?

# call1
contact: He follows you at seven minutes.

# call2
contact: He follows you at seven minutes and eleven seconds.
kai: Since when do you do seconds?

# call3
contact: Seven minutes and four seconds.
contact: Three.
juno: Do you want to ask us something?
contact fear: No. Two.

# opened stop
* It opens slowly. White hair with black flecks, green eyes, a gold ring and a scarf the color of rust. And two very long ears that end in a point.
= board:nyx
* A yawn, with a lot of teeth in it. And a look at {K}, who has his mouth open.
nyx: What?
kai surprise: The…
* He points at his own head.
nyx surprise: And are yours real?
nyx sadness: Poor thing. Can you hear anything with those?
.gap
nyx: Nyx, of the Closed Hand. Deliveries. I don't look, I don't ask and I don't run late. What time is it?
kai: 14:27.
nyx: Then I'm right on time.
* The visor turns on by itself.
contact fear: …
* His ears are so flat that they hardly show. Nyx looks at him, first with curiosity, and then in a different way.
nyx: And who's that one, so stiff? He's got his clasp on backwards.
nyx complicity: Honey, that clasp goes on *the other side*.
* Contact's hand goes up to his cloak. It stays there.
contact: In my house it is worn like this.
nyx: Since when?
contact: Since always.
nyx: Since always, it's been worn the way I wear it.
.gap
contact sadness: I asked you for one thing.
kai: They were dying.
contact: No.
.gap
contact sadness: There was another way. It was expensive.
.cut

# shut stop
* The piece leaves your ship, and the green light on the panel goes out. Inside, somebody turns over and goes on sleeping.
fourteen: It is done. Nothing has changed. I say so because it has cost us a lot, and it does not show.
* The visor turns on.
contact: You did not look.
juno: No.
contact: Not even a little.
kai embarrassment: I looked at the button. For a good while.
* He lowers his head. His ears too, but in a different way.
contact sadness: In my house there is a chair that nobody sits in. My grandmother varnished it every year. I asked her whose it was. She said, "It belongs to the one who went out to deliver a box."
kai: And never came back?
contact: It is a very well varnished chair.
.gap
* Nobody has paid him to tell it. He doesn't seem to have noticed.
juno: Are you taking them with you?
contact: I have no room. Mine seats one.
.gap
contact: Can they stay?
kai: Of course they can stay.
contact: Then I owe you…
.gap
contact embarrassment: Never mind. I cannot count that high.

# cup stop
* The next morning, if there is such a thing, there is a clean cup in the airlock. Inside it there is a button. It is another color, and a little bigger than the ones on {K}'s jacket.
kai: It isn't mine.
juno: No. He's looked for one like it.
.gap
* He sews it on that same night. It looks awful. He doesn't take it off again.

# beforeB
fourteen: There is a very pretty light down there.
kai: Is that Contact?
contact fear: No.
juno fear: {K}, *back*.

# afterB
contact: It had spent nine years fishing with that light. Almost always small ships. They seat one.
juno: Is that why you keep one of yours off?
contact: At first I had both of them on.

# warm stop
* Dinner. Nyx is sitting on top of the table. Nobody saw it happen.
juno: The door was closed.
nyx: It was open.
fourteen: I closed it.
nyx: Then you left it very nicely closed.
* {K} gets his watch back.
nyx: This was on the floor.
.gap
* Then, through the door, at the back of the hold, the box can be seen. Nyx's feet stop swinging.
nyx: Oh. You still have it.
juno: You know it?
nyx: I delivered it. From… I didn't ask. To dock nine. I signed here, I left, and that was that. Nice weather, isn't it?
kai: Do you know what's inside?
nyx: I don't look. It's what I'm known for. Three years delivering boxes and I haven't opened a single one.
juno: But.
.gap
nyx embarrassment: But I don't need to open them. I see heat. It's not my fault, it just shows.
nyx: Almost every box is cold. There are people who send the saddest things.
juno: And this one?
* Nyx puts both hands together, the way you do to hold water.
nyx: Like this. More or less. And it turned over.
kai fear: What do you mean, it *turned over*?
nyx: Like when you're woken up and it's still early.
.gap
nyx sadness: I signed the delivery. I didn't say anything. It wasn't my box.
* Everybody looks at the box. The box purrs.
nyx: What's for dessert?

# hum
kai: Is that you?
juno: I don't hum.
fourteen: There is a launch adrift. With curtains. Inside there is somebody who sleeps and sings.
kai: At the same time?
fourteen: Quite in tune.
[with:caelis]
  caelis fear: That note.
  kai: What about it?
  caelis: …Nothing. It can't be.
[end]

# curtains stop
* Fourteen wakes her without anybody having to get off. Silver hair up in a braid, skin crossed with veins of gold, and a purple cape without a single crease. She is sitting very straight, with a cardboard box on her lap.
celestia: …and everything else.
.gap
celestia: Forgive me. Did I finish the sentence?
kai: We didn't hear it start.
celestia: So much the better. It was a long one.
juno: What have you got in the box?
celestia: Mail. What I haven't sent.
kai: Is it a lot?
celestia: One letter a year. The first one has fourteen pages. The second, nine. The one for year twenty already fits on one sheet. The one for year forty says, "It has rained."
* She looks for it. She has them in order.
celestia: Year sixty: "It has rained again."
juno: And the last one?
celestia: "Still here."
.gap
* She folds the box shut, carefully.
kai: Who are they for?
celestia: For my brother. One morning he closed, and I never heard him again. I have thought for a hundred and three years that it was because he died, and that the last thing I said to him was something rude.
kai: What did you say?
celestia sadness: To turn the music down.
= board:celestia

# party
devourer complicity: Are you at a party?
kai fear: That's mine. I said that.
celestia surprise: It isn't mocking you.
juno: What?
celestia: It liked it. Of everything it has heard, that is what it liked best, and it has kept it to one side. It is…
.gap
celestia: Waiting. The way you wait for somebody to laugh.
juno: A trap waits too.
celestia: Yes.
celestia: From outside it feels just the same. I'm sorry. That is what there is.
[line5]
  celestia: Somebody has answered it. It remembers. That had never happened to it before.
[else]
  [line4]
    celestia: Somebody has answered it. It remembers. That had never happened to it before.
  [end]
[end]

# row
[A3 A5]
  linden: That metal on your head. What's the cable made of?
  setsu: Fiber.
  linden: Fiber of what, sprout?
  setsu: Live. Grade one. One meter does the work of six of copper. It doesn't break. If it breaks, it grows.
  linden: It grows if you water it.
  setsu: Yes.
  linden: And who were you people watering?
  .gap
  setsu: The order said "live fiber." I asked what grade.
  linden fury: And *nothing else*?
  setsu: I asked what grade, cook.
  .gap
  setsu sadness: I didn't ask anything else, because they were going to tell me.
[end]
[B3 A5]
  vashti: Now I know where I read it. Year eighty-eight. "The vessel *Good Hour* did not answer the order to stop. Fire was opened at 06:10. Four hundred and twelve people."
  bram: Four hundred and eleven.
  vashti: The archive says…
  bram: One girl never got on. She had a fever. I checked.
  vashti: "Order confirmed by sentinel B."
  .gap
  vashti fear: B.
  bram: I asked for it twice. I said, "Repeat the order." They repeated it. In good handwriting.
  vashti fury: And you fired!
  bram: Yes, ma'am. They had already repeated it.
[end]
[A3 B5]
  odile: Is it next month already?
  eventide: A little early. Sorry.
  odile: Then let's begin. A ship asked me for a pearl. I said nine thousand. They said four. I said eight. Eleven minutes like that. It's a good time; it's almost a record. They accepted at seven. I said "done," and by then nobody was answering.
  odile sadness: Eleven minutes.
  eventide: It wasn't the eleven minutes.
  odile: Of course it was the eleven minutes.
  eventide: They called me. While you were wondering about eight. They asked me whether they were going to make it home.
  odile: And what did you tell them?
  eventide sadness: It's just that I always answer.
  odile fury: I would have *given* it to them! At minute twelve, I would have…!
[end]
[B3 B5]
  imani: I asked House Joric for help on a Monday. There were sixty people, in a place that I can't say. You answered: "Received. We leave on Tuesday."
  bram: I remember the report.
  imani: On Wednesday you answered: "We leave on Tuesday."
  bram: The supplies had to be counted. There's a form. You can't leave without the form.
  imani: How many supplies were there?
  bram sadness: …The same as on Monday.
  imani: You got there on Thursday. With food for sixty. You had me sign for it. I have the receipt. It says "delivered."
[end]

# answer stop
* You are flying, and they can all hear you.
{
>play:juno sadness: I signed a paper once. I knew what it didn't say. I signed it anyway. | row=truth
>play:kai sadness: An alarm went off on me once, and I switched it off. I always say I didn't hear it. I heard it. | row=truth
>play:juno neutral: Not here. Not now. Everybody to their stations. | row=cover
>play:kai laughter: Hey, hey. Who wants dinner? | row=cover
>: - | row=on
}

# truth
[A3 A5]
  = linden+1 setsu+1
[end]
[B3 A5]
  = bram+1 vashti+1
[end]
[A3 B5]
  = odile+1 eventide+1
[end]
[B3 B5]
  = bram+1 imani+1
[end]
.gap
other surprise: …
.gap
[A3 A5]
  linden: Does it hurt when it's cold?
[end]
[B3 A5]
  vashti: What was the girl's name?
[end]
[A3 B5]
  odile: Did they say anything else?
[end]
[B3 B5]
  imani: Did you eat anything yourself, that Thursday?
[end]

# cover
.gap
fourteen: Two doors have closed. In two different corridors.
.gap
fourteen: It has worked.

# goon
[A3 A5]
  = linden-1 setsu-1
[end]
[B3 A5]
  = bram-1 vashti-1
[end]
[A3 B5]
  = odile-1 eventide-1
[end]
[B3 B5]
  = bram-1 imani-1
[end]
.thud
fourteen: They have run out of things to say. It is not the same as finishing.

# alone stop dim
[play:kai]
  * {K} has gone to bed. {J} stays in the seat, in the dark, with the line open.
  juno: Are you still there?
  contact: Forty meters away. On the left.
  juno: {K} snores.
  contact: I know. The first night I thought it was the engine. I was going to warn you.
  * She laughs. She covers her mouth, so as not to wake him.
  .gap
  juno: If we get out of here, where are you going?
  contact: I have been behind you for so long that I had not thought about it.
  juno: You're beside us.
  .gap
  contact: …Yes. Now I go beside you.
[else]
  * {J} has gone to bed. {K} stays in the seat, in the dark, with the line open.
  kai: Do you have any brothers or sisters?
  contact: I had a house with sixty people. In the morning there was a line for the bathroom.
  kai: And what number were you?
  contact: Fifty-eight.
  kai laughter: Cold water, always!
  contact: Always.
  .gap
  contact sadness: Today I would give it to anybody. The hot water.
  * {K} looks at the shower, at the end of the corridor. He says nothing. The next day there is a towel in the airlock, beside the cup.
[end]

# mess stop dim
[A5]
  * Night. Setsu is kneeling in front of the box, with a screwdriver. The lid has moved by the width of a finger. There is light coming out of the crack.
  juno fear: Nobody touch it.
  setsu: My House is building a machine. It eats. I know what it eats. I thought this was the same thing, and that it was better if I was the one who opened it.
  juno: And is it the same?
  * She puts one eye to the crack. She stays like that for a very, very long time.
  setsu: No. There's a door.
  kai: Inside the box there's a *door*?
  setsu: A small one. Closed.
  .gap
  setsu surprise: It's closed from the inside.
  * She puts the lid back. She tightens the screws one by one, and the last one gets half a turn less.
  kai: That one's loose.
  setsu: Yes.
  setsu: In case somebody wants to come out.
[else]
  * {K} is looking for a napkin. He finds a folder.
  kai: "Bram. Has slept with his back to the door since day eight." "Lisa Park. Asks twice about what she already knows, to see if they give her the same answer." "{J} Marrow. Corrects out of fear."
  .gap
  kai: "{K} Marrow. Always answers. Leaves the corridor light on and says that he forgot."
  * Imani is in the doorway.
  kai fury: Who do you send this to?
  imani: To my office. It's what we do. You write down what people are like, so that you can look after them.
  juno: And who else reads it?
  * She takes the folder. She closes it. She opens it. She closes it again.
  imani sadness: I wrote one like this once. About some very private neighbors. How they lined up for the bathroom. What day they took the rugs out.
  .gap
  imani: It's the best one I've ever written. You could see them. You could see them *perfectly*.
  * The line was open. On the visor, Contact doesn't move.
  contact sadness: …
  .cut
  * Imani tears out the pages, one by one, and drops them in the soup.
  kai: The soup!
  imani: It's rice paper. They taught me to do it like this.
  .gap
  imani: I don't know why I didn't find that strange.
[end]

# morning stop
[A5]
  [index=burned]
    * In the morning Vashti leaves a napkin in front of the two of them, and goes away without a word. There is something drawn on it.
    kai embarrassment: …
    juno fear: She knows.
  [else]
    vashti: I do not quote until I have two sources.
    * She leaves a napkin on the table.
    [box=hero]
      * Somebody has drawn a boat on it with a finger, in salt.
    [end]
    [box=heroine]
      * Somebody has corrected an R on it.
    [end]
    [box=captain]
      * Somebody has written something on it in very square handwriting.
    [end]
    vashti: Now I have two.
    juno fear: Have you told anybody?
    vashti sadness: Once I waited until I was sure, and twenty-six students left without some letters that I had in a drawer. I promised myself that I would never wait again.
    .gap
    vashti: I am sure. And I am waiting. I do not know what is wrong with me.
    kai: It got misfiled on us.
    vashti: You must be the ones to say it, children. If a book says it, it does not count.
  [end]
[else]
  juno: We're two degrees off.
  eventide: Sorry.
  juno: Did you change the heading? *You*?
  eventide: The other way went well for you. In almost all of them.
  .gap
  eventide sadness: But you didn't go by the launch with the curtains, and she went on singing.
[end]

# dinner stop
* Dinner. They are all there, for once. Celestia, who has been given a seat, folds her napkin in four. The visor in the galley turns on.
* It had never called at dinner time before.
[years=hidden]
  [play:kai]
    devourer neutral: We've known for five minutes, and we're already deciding who else gets to.
  [else]
    devourer sadness: It'll still be a hundred and three tomorrow.
  [end]
  .gap
  * Nobody moves. One by one, they look at the two of them.
  [with:odile]
    odile: You knew?
  [end]
  [with:bram]
    bram: You knew?
  [end]
  juno: …Yes.
  [with:odile]
    odile: Since when?
  [end]
  [with:bram]
    bram: Since when?
  [end]
  kai embarrassment: Since before dinner.
  * A spoon is put down beside a plate, very straight. It makes no noise.
  [with:hask]
    = hask-3
  [end]
  [with:tikka]
    = tikka-3
  [end]
  [with:thread]
    = thread-3
  [end]
  [with:ivo]
    = ivo-3
  [end]
  [with:linden]
    = linden-3
  [end]
  [with:odile]
    = odile-3
  [end]
  [with:bram]
    = bram-3
  [end]
  [with:caelis]
    = caelis-3
  [end]
[end]
[years=quiet]
  [play:kai]
    devourer neutral: We've known for five minutes, and we're already deciding who else gets to.
  [else]
    devourer sadness: It'll still be a hundred and three tomorrow.
  [end]
  .gap
  fourteen: I left the gap blank. You have all seen it. Nobody asked.
  .gap
  * They are right, and so are the others, and it shows.
  = all-1/fourteen/other
[end]
[years=told]
  [play:kai]
    devourer sadness: I don't want them reading it alone.
  [else]
    devourer: Every digit.
  [end]
  .gap
  [with:odile]
    odile: Right. We've already been told that.
  [end]
  [with:bram]
    bram: Yes. We've already been told that.
  [end]
  * And dinner goes on. On the visor it seems a little lost for words. Or it looks that way.
  = all+1
[end]
.gap
* It doesn't hang up. In front of everybody, it says its own one, the one it likes best.
devourer complicity: Are you at a party?
.ring line6
[line6]
  = gap6=true
  [play:kai]
    kai embarrassment: …Sort of. There's soup.
    devourer fear: Is that allowed?
    .gap
    * Nobody knows what to say. Whoever cooked looks at the pot. Looks at how much is left.
    celestia fear: It's really asking.
    juno: Hang up, {K}.
    .cut
  [else]
    juno: It isn't a party. It's dinner.
    devourer: Is anybody waiting for you?
    juno embarrassment: They're *all* here. Don't ask me that with everybody here.
    .cut
    * {K} stops chewing. He looks at the visor. He looks at his sister.
    kai fear: What do you mean, "don't ask me that"? How many *times* has it asked you?
  [end]
[else]
  * The whole table listens to the soup boil. After a while, it goes dark.
  .cut
[end]

# brother stop
* They meet in the corridor. Both of them stand very straight.
celestia: Brother.
caelis: Sister. You look well.
celestia: Thank you. You look the same.
caelis: For me it's been a month.
celestia: For me, somewhat longer.
* They shake hands. They shake *hands*.
kai: I think that's a hug.
juno: That's the signing of a contract.
.cut
celestia: Would you pass me the bread, if you'd be so kind?
caelis: With great pleasure.
celestia: Thank you so very much.
caelis: Not at all.
celestia: Always so…
.gap
* She drops the bread. The gold on her face has lit up.
celestia fury: YOU CLOSED!
.thud
celestia fury: I asked you to turn the music down and you *closed*! In my face! A hundred and three YEARS! I have buried forty-one ambassadors thinking that I had killed you with something RUDE!
caelis fury: IT WAS MY SONG!
celestia fury: IT WAS AWFUL!
caelis fury: I KNOW!
.gap
* They are both on their feet, crying, and breathing at the same time.
celestia sadness: …How did it go?
.gap
* Caelis hums it. It is the note from the launch. She had been falling asleep with it for a century.

# others stop
celestia: Has nobody here heard a note like this one?
* Nobody has. She goes to bed, and she can be heard singing all over the ship.
fourteen: Do I tell her that we can hear her?
kai: No.
.cut
[with:vashti]
  vashti: In year thirty there was no winter. It is documented.
  celestia: We burned the chairs.
  vashti: The archive says that it was mild.
  celestia: That would be somebody who had chairs.
[end]
[with:nyx with:odile]
  odile: Where's my key?
  nyx: It's round your neck.
  odile: *Now.*
[end]
[with:leandro with:lisa]
  leandro: Is it true that in your day people used to embrace on station platforms?
  lisa: Yeah. And then you'd miss the train.
  leandro sadness: That was not in there.
[end]

# threshold stop
emergency: THIS IS THE THRESHOLD EMERGENCY ROOM. I AM STILL ON DUTY. REQUESTING RELIEF.
kai surprise: Threshold? That's *home*!
fourteen: It was. The signal comes from inside what is following us.
.gap
.gap
contact: It swallowed it a long time ago. The whole room, with the light on.
juno: Is she alive?
contact: She is standing. She has not sat down in all this time.
* Fourteen raises a hand to the staples.
fourteen: I know that voice. I do not know what from. I do not like not knowing what from.

# backleandro
leandro: A dignified ending. Does it happen often?

# backvarga
varga: One down. Own ship. Permission to repeat.

# backnyx
nyx: Well, it wasn't that way. I'm not saying anything.

# backcelestia
celestia: Easy. Breathe. Next time, a little to the left.

# backfourteen
fourteen: 14:27. There are the same number of us. I counted again, for fun.
`);
