// Chapter Four, Day One. The script is docs/propuestas/guion-capitulo-4.md. The same day twice: `d1…` are the scenes of the first time, and `d2…` those of the second. How it is written: script.js.
import { script } from './script.js';
export const FOUR = script(`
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
