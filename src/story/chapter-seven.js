// Chapter Seven, Two Chairs. The script is docs/propuestas/guion-capitulo-7.md. Nobody chooses the way here: it is the same for everybody, and everything that was done before comes back at once. How it is written: script.js.
import { script } from './script.js';
export const SEVEN = script(`
# room stop
* Flesh, ribs, a red light that beats. And in the middle of it all, wedged in sideways, a room. With its door, its doormat and a sign.
kai: "In case of emergency, please notify the emergency room."
juno: It *is* the emergency room.
kai: And if the emergency is the room's?
fourteen: There is a telephone.
* He picks it up.
fourteen: Busy.
.gap
* The light is on. Inside there are six desks with six cups, a wall clock stopped at 14:27, and a large leather chair with a cushion on it. Nobody has ever sat in it.
* Standing at the panel, with her hands behind her back, there is a woman. Very short gray hair, a small scar on her chin, a blue coat with gold braid. Her eyes are closed.
* She isn't in any capsule. The Veil caught her working.
fourteen: She is asleep. Standing up.
kai: How long has she been like that?
fourteen: One shift.
.gap
* She opens her eyes before anybody touches her.
okoro: Report.
kai: Uh… Hi. We've come to…
okoro: Are you my relief?
kai: No.
okoro: Then good afternoon. I have six hundred ships on the line.
* She looks at the panel. She touches it.
okoro: Had. How many are left?
juno: One.
okoro: In people?
* {J} counts them.
juno: …As many as we had time for.
* Okoro nods, as if it were a normal answer. She straightens the collar of her coat.
kai: Ma'am, sit down for a minute.
okoro: I'm on duty.
kai: There's a chair.
okoro: That's the captain's.
juno: And who's the captain?
okoro: I am.
* She picks up her cup and comes aboard.
= board:okoro
okoro: In all this time I haven't let anybody have it. Me neither.
[dock=repeater]
  .gap
  okoro: I know that voice.
  * She is looking at {ME}.
  okoro: Somebody held a repeater, at 14:19. Thanks to that repeater, six hundred of them heard me. Was that you?
[end]
[dock=shuttle]
  .gap
  okoro: At 14:21 I lost six hundred ships in one go. A repeater went down.
  .gap
  okoro: And a shuttle got away. Forty-one people. I wrote it down in the column for good news. It was the only thing in it.
[end]

# tenths stop
* Fourteen has stayed in the doorway. He hasn't come in to count. It is the first time.
okoro: Rescue unit. Your complement?
fourteen fear: Fourteen.
okoro: Who sewed up your head?
fourteen: They are staples.
okoro: They're very badly put in.
fourteen: Yes. With great care.
[with:setsu]
  * Setsu raises her head. That is exactly what she said.
[end]
.gap
fourteen: I fell on a ramp. There was a woman with an office stapler. She said, "Don't move, honey." I was not moving. She put in nine. Her hand was shaking, and all nine of them hold.
.gap
fourteen: Then there was an evacuation. I was at the door of the boat. One, two, three. At fourteen, the door closes. The protocol says so.
okoro: I know what the protocol says.
fourteen: She was next.
.gap
* Nobody moves. Okoro puts her cup down on a desk, very slowly, on top of a sheet of paper, so as not to leave a ring.
okoro: A class nine boat carries air for fourteen people and three tenths. Three tenths of a person don't exist. So you take them off.
* She is talking to the wall.
okoro: I worked it out in an office. It was a Tuesday. I had a heater at my feet. It took me one morning, and it came out very clean.
.gap
okoro: There are four thousand class nine boats in service. Four thousand times three tenths is twelve hundred people. Whole ones.
.gap
okoro: I did that sum later. It isn't hard either. It took me another morning.
juno: Somebody could have told you.
okoro: They gave me a medal. That was how they told me.
.gap
okoro: How many were left outside your boat?
fourteen: One.
okoro: In people?
fourteen: One.
* Okoro looks at the staples. She raises a hand, as if she were going to touch them, and doesn't finish raising it.
okoro: What was her name?
fourteen: There was no box for it.
okoro sadness: No. I took it out. It was quicker.

# strip stop
* It is quieter here. Okoro takes a small roll of paper out of her inside pocket. It has been folded a great many times.
okoro: The last thing that came out of my printer. At 14:26 and fifty-eight seconds. Ever since then I've been looking for whoever signed it.
* She smooths it out on the table.
* SHUTDOWN ORDER. ENTIRE NETWORK. ORIGIN: SMALL SHIP, RED. ON BOARD, ONE PRECURSOR BOX. AUTHORIZED BY: THE CAPTAIN.
.gap
* Underneath there is a signature.
[box=hero]
  * With a little boat inside it.
[end]
[box=heroine]
  * A very clear name, with both its Rs.
[end]
[box=captain]
  * Two words, in square handwriting. "The captain."
[end]
.gap
* Nobody says anything. {K} has put his hands in his pockets. {J} is reading the time. She reads it again.
okoro: You have a small red ship.
kai: There are lots of them.
okoro: And a box.
* The box purrs in the hold. It could not have picked a worse moment.
okoro: Which one of you is the captain?
kai: She is.
juno: He is.
.gap
* They have said it at the same time. They look at each other. They have been fighting over it this whole time, and it is the first time that neither of them wants it.

# yet stop
juno: We didn't do it.
okoro: It's signed.
juno: I know what I've signed and what I haven't. It says 14:26 here. At 14:26 we were on a dock that was blowing up.
fourteen: Both things are on record.
kai: Then it wasn't us.
fourteen: Or it has not been us *yet*.
* He looks at his clock.
fourteen: The last door comes out one minute before. It is 14:27.
.thud
* You can hear the wall beat.
.thud
kai fear: What do you mean, "yet"?
.gap
[A5]
  okoro: What nobody has explained to me is the reason. One minute before, the stations out on the edge started to go quiet. One, then the one next to it. In a straight line. Inward.
  * She puts a finger on the table, and moves it.
  okoro: At 14:26 there were two billion people talking at once. And something was heading for wherever it was loudest.
  [with:vashti]
    vashti fear: A cycle. It's a *cycle*. It had happened before, to others.
  [end]
  juno: And somebody told them to be quiet.
[else]
  kai: "Somebody closes it. They do well." She said that. The one with the thorns.
  juno: "Your hands are cold tonight."
  .gap
  * {K} takes his sister's hand, without asking permission. It is freezing.
[end]

# whose stop
[B5]
  okoro: I'll repeat the question. Who signs for this ship?
  {
  >play:kai box=hero: I let her have the pen for a minute. | signature=blamed other-2
  >play:juno box=heroine: I let him have the pen for a minute. | signature=blamed other-2
  >play:kai box=heroine: It wasn't me. There's her name. | signature=blamed other-2
  >play:juno box=hero: It wasn't me. There's his boat. | signature=blamed other-2
  >box=captain: The robot put that. | signature=blamed fourteen-2 other-1
  >box=hero play:kai complicity: Both of us. Even if it doesn't fit. | signature=shared other+1
  >box=heroine play:juno complicity: Both of us. Even if it doesn't fit. | signature=shared other+1
  >box=heroine play:kai complicity: Both of us. I let her have it. | signature=shared other+1
  >box=hero play:juno complicity: Both of us. I let him have it. | signature=shared other+1
  >box=captain sadness: Both of us. Neither of us said anything. | signature=shared other+1
  >: - | signature=quiet
  }
  [signature=blamed]
    other sadness: Okay.
  [end]
  [signature=quiet]
    * Okoro reads it out loud, in front of everybody. All of it.
  [end]
[else]
  okoro: Who signs for this ship?
  [signature=blamed]
    other: Ask {ME}. {me:He's|She's} very sure about it.
  [end]
  [signature=shared]
    other complicity: Both of us. Write small.
  [end]
  [signature=quiet]
    .gap
    [with:vashti]
      * Nobody answers. Vashti reads it, in the voice of somebody who would rather not read it.
    [else]
      * Nobody answers. Okoro reads it out loud, in front of everybody. All of it.
    [end]
  [end]
[end]
.gap
okoro: I came to arrest somebody.
* She rolls up the strip.
okoro: You can't arrest anybody for what they're going to do. I looked it up in the regulations once. It was about something else.

# fight stop
* The bridge. Four walls, two chairs, and the box, that they have brought up to have a look at it. The others are behind the door. All of them.
* It starts with a plate.
kai: Did you do the dishes?
juno: It was your turn.
kai: I've been saving people.
juno: So have I, and I did the dishes. Never mind. Leave it.
kai: That box opens the last door. On the other side it's 14:26, and then it's 14:28, and we're *home*. We're going home, {J}.
juno: It's right behind us.
kai: So we close it fast.
juno: It goes toward whatever makes a noise. On the other side there are two billion people talking about dinner. We're going to open the kitchen door for it.
kai fury: Well, then let them be quiet!
.gap
* He hears himself. He looks at the strip of paper, still there on the table.
juno sadness: Yeah.
kai fear: No. No, no, no. Don't say it.
juno: You said it.
.gap
kai: How many people stay in the Veil if you shut it down?
juno: I don't know.
kai: You do know. You always know. You're rounding it.
juno fear: Millions.
.thud
* And then one of the two says the sentence that cannot be said.
[signature=blamed]
  other fury: And of course, it was *somebody else*. It's always somebody else.
  * That was in your voice, and very well done.
[end]
[play:juno]
  kai fury: Well, write it down, then! You're terrific at it! "Minor." Go on. "Minor fault in the entire network." It's your word.
  [row=truth]
    kai fury: I read it, {J}. I read it six years ago. It says "minor," and underneath it says…
    * He stops. You can hear him swallow the rest. It does almost the same damage.
  [else]
    kai fury: I read it, {J}. I read it six years ago. It says "minor," and underneath it says your name, with both its Rs. It's written *beautifully*.
  [end]
[else]
  juno fury: You don't hear things until it's too late.
  * She doesn't shout. It is worse.
  [row=truth]
    juno fury: It went off, {K}. It went off at ten past four. It went off for…
    * She stops. You can hear her swallow the rest. It does almost the same damage.
  [else]
    juno fury: It went off, {K}. It went off at ten past four. It went off for forty seconds, and you switched it off with your own hand. It's in the log. I looked six years ago. I looked twice.
  [end]
[end]
.gap
* On the other side of the door, somebody has stopped breathing.
{
>play:juno fury: And you switched it off. It called you for forty seconds. | fight=struck other-3
>play:kai fury: You signed that it could fly. All I did was fall asleep. | fight=struck other-3
>: You take the ship. | fight=yield other+3
>: - | fight=quiet other-1
}
.gap
[fight=struck]
  * It is true. Both things are true.
  * {OTHER} doesn't answer. Takes a cup from the shelf. Looks for somewhere to put it, and carries it off.
[end]
[fight=yield]
  * You get up from the chair.
  other surprise: What?
  * The chair goes on turning, slowly. Neither of the two stops it.
[end]
[fight=quiet]
  other: Say something.
  .thud
  * You can hear the wall beat.
  other sadness: Say *something*.
[end]
.gap
juno fury: You don't want to go home. You never have. What you wanted was a ship with a chair!
* {K} opens his mouth. He closes it. He looks at the floor of the bridge, where there are four new bolts next to four old ones.
kai sadness: There are two chairs.
juno: I know there are…
kai: She came with one. I put in the second one.
.gap
kai: Before you asked me to come.
.gap
* {J} looks at the bolts. She has swept them a thousand times. She had never asked why they were different.
.gap
* She doesn't say anything. There is nothing written for this.

# behind stop
* Behind the door.
[with:hask with:tikka]
  hask: Nobody listen.
  tikka: You're listening.
  hask: I am *cooking*.
  * There is nothing on the stove.
[end]
[with:hask !with:tikka]
  hask: Nobody listen.
  fourteen: You are listening.
  hask: I am *cooking*.
  * There is nothing on the stove.
[end]
[with:linden]
  * Linden has a hand on the lantern, closed very tight.
  linden: If I let a little of this out, they'll both calm down.
  fourteen: And why do you not let it out?
  linden: Because this one was needed, sprout.
[end]
[with:vashti]
  * Vashti is holding her pen. She looks at it. She puts it away.
  vashti: This isn't on record.
[end]
.gap
contact: …I believe that this one is not mine to hear.
.cut
* He had never hung up out of politeness before.

# board stop
.thud
* The ship lurches. Something enormous has just wedged itself into her side.
corvane: Good afternoon. Am I interrupting?
kai fury: YES!
juno fury: YES!
corvane: I am so very sorry. May I board you?
juno: No!
corvane: It's just that I've already begun.
* A man in a red coat, with a careful mustache and a gold anchor. Behind him, through the window, his ship. It has grown. It has pieces stuck to it from every place that you have been through.
fourteen: That is a girder from the belt.
[A5]
  fourteen: That is a shelf from the archive.
[else]
  fourteen: That is the gate of the garden.
[end]
fourteen: That is our mailbox.
kai fury: He stole our *mailbox*!
corvane: I picked it up. It was loose.
.gap
[deal=truth]
  corvane: I've come for the box. You told me the truth, and you have no idea how much that obliges a man. With that box, and a sufficiently large ship, a door can be held. *Open*. So that everybody gets through.
[end]
[deal=lie]
  corvane sadness: I built your engine. I followed the drawing. I tried it on a hull that I believed was empty, and I crossed.
  * He adjusts a glove.
  corvane sadness: It wasn't empty. His name was Perrin. He was a stoker. I don't know what time it is for him now. I wanted you to know. It seemed good manners to tell you in person.
  = corvane-3 all-1
  [with:ivo]
    = ivo-2
    * Ivo has been told once that a passage was clear. He looks at the two of you, one after the other.
  [end]
  .gap
  * They have all heard it.
[end]
[deal=silence]
  corvane: You told me nothing, and I have thought about you a great deal. The people who don't answer me, I remember every one of them.
[end]
.thud
* An airlock gives way, and a chair goes out through it. Not yours. The other one. It catches on the girder, outside, and stays there, spinning.
kai fear: The chair.
juno: Hold on!
.gap
* You get it back. It is the first thing that they do together after the fight, and neither of them mentions it.
corvane: Forgive me. I shall go out the way I came in.

# seatA
[with:ivo]
  * {OTHER} has gone aft. Ivo has sat down in the second seat before anybody could offer it.
  ivo laughter: Finally! Where's the turbo?
  fourteen: There is no turbo.
  ivo surprise: Then what do you *go fast* with?
[else]
  [with:varga]
    varga: Permission to…
    me: Yes!
    varga: …I was going to say "to keep quiet." I have the flank.
  [else]
    fourteen: The second seat is empty. I am only reporting it.
  [end]
[end]

# passage
lighthouse: PASSAGE CLEAR! LAST ONE THROUGH PAYS!
.gap
* It is a young voice, and very sure of itself. Ivo has gone white. His mouth moves at the same time as the voice.
ivo fear: That's me.
me: Is it clear?
ivo: I said it to win. I said it, and there was somebody behind me.
.gap
ivo fear: It wasn't… It wasn't…

# clear stop
* The passage is getting closer. There are marks on the walls, left by others. Ivo takes the ship's microphone. He opens the line to everybody.
ivo: This is Ivo. Passage *not* clear. I repeat. It's not clear. It wasn't clear then. DON'T FOLLOW MY VOICE!
* His own voice gave out on the "not." His hands are shaking, and he hasn't noticed.
.gap
corvane sadness: …Ah. It was you.
.gap
* He doesn't light any more beacons. And for a good while he doesn't fire.

# aft
other: Left.
.gap
other: Now up.
.gap
other: More.
* Only directions. Nothing else is said. The intercom stays open the whole time.

# receipt stop
* Corvane's hold opens. They don't fall: he lets them go one by one, with a light on in every capsule, so that they can be seen.
[receipt=hask]
  * Hask unfolds the paper. He reads it on the open line, very slowly, because he doesn't want to skip anything.
  hask: "Received: half a freighter, in fair condition. Seven guests, in very good condition."
  corvane surprise: You kept it?
  hask: It said "kindly do not lose it."
[else]
  * Ivo unfolds the paper. He reads it on the open line, very slowly, which is not how he does things.
  ivo: "Received: one racing ship, in fair condition. One guest, in very good condition."
  corvane surprise: You kept it?
  ivo: It said "kindly do not lose it."
[end]
.gap
* The enormous ship stops firing.
corvane: A receipt is a receipt.
[receipt=hask]
  * Seven capsules come out of the hold, slowly, in a line. Somebody has put a blanket on each one.
  hask sadness: One, two…
  * He doesn't go on counting. He is smelling them.
  hask: They are all here.
  .gap
  * There have been seven plates on the table since the day he came aboard. Tonight they get used.
[else]
  * One capsule comes out of the hold, slowly. Somebody has put a blanket on it.
  * Ivo presses his face against the glass.
  ivo: Hey. Hey, you came in last.
  * He laughs. It isn't laughter.
  ivo sadness: I'm paying.
[end]

# release stop
* Then he lets the others go. The ones that nobody has asked for.
corvane: I'm carrying rather too much. I beg you to excuse me.
.gap
* They go one way. He goes the other.
(kai) fear: They've got the light on! He left them with the light *on*!
(juno) fury: If he gets away, tomorrow he cuts another one. And the day after, another. We don't see those either, {K}. We never see those.

# picked stop
corvane: Thank you. They weighed a great deal.
* Perhaps he was talking about something else. He is gone.
.gap
[!with:thread]
  = board:thread
  * One of the capsules opens from the inside. Lilac crystal, and more eyes than you would expect. They look at every light on the panel, one at a time.
  thread complicity: Thank you for coming back for us.
  kai: We haven't gone anywhere yet.
  thread: Ah. You will have.
[else]
  [!with:tikka]
    = board:tikka
    * One of the capsules opens from the inside. Two long antennae, and a lens over one eye. She goes past everybody without saying hello.
    tikka flirtation: Ooh, look at you. Who did this to you, eh?
    * She was asking the engine.
  [end]
[end]
[with:hask]
  hask: How many?
  fourteen: Eleven.
  hask: Then eleven more plates.
[end]

# chased stop
* The capsules stay behind. They go out, very far away, one by one.
.gap
fourteen: Eleven.
* Nobody had asked.
[with:hask]
  * Hask takes off his apron. He folds it, and he puts it away.
[end]

# defend
corvane: May I defend myself?

# tea stop
* Corvane's bridge. Wood, bronze, and a table laid for thirty-two, with its napkins. Nobody has used it. On the wall, thirty-two names of ships, by date.
corvane: I would offer you something. I have nothing but tea.
juno: Who were they?
corvane: My fleet. They followed a voice.
* He sets out the cups.
corvane: I arrived the next day. I looked through a porthole. They were all very still. I made out the report. I wrote "no survivors," I signed it, and I started picking up, because somebody has to pick up.
* The tea runs over the edge of the cup. He goes on pouring.
.gap
corvane: I was on the ninth hull when one of them moved.
.gap
* Nobody says anything. He puts the lid back on the teapot.
kai: And why don't you wake them up?
corvane sadness: And what do I tell them?
.gap
* {J} doesn't look up from the table.
(kai) sadness: He can't stay here on his own, with the table laid.
(juno): There are people on board who lost their own because of this. Who explains it to them? You?
{
>play:juno: Get your coat. You're going to have to talk to them. | thirtytwo=up
>play:kai: Come with us. And bring the cups. | thirtytwo=up
>play:juno: Stay with them. Wake them up. | thirtytwo=left
>play:kai: They're yours. You wake them up. | thirtytwo=left
>: - | thirtytwo=left
}
[thirtytwo=up]
  = kai+1 juno-1 board:corvane
  [with:hask]
    = hask-1
  [end]
  [with:ivo]
    = ivo-1
  [end]
  [with:thread]
    = thread-1
  [end]
  .gap
  * He is carrying the report, folded. At the table, {OTHER} reads it out loud. Name by name. Thirty-two.
  corvane: Present.
  * He says it himself, for each of them. By the twentieth nobody can hear him.
  .gap
  juno: "*Constancy*."
  corvane sadness: …
  .gap
  kai: Present.
  .gap
  * Afterwards he does the dishes. The plates, the glasses and everybody's cups. He counts them twice.
  fourteen: How many do you make it?
  corvane: Thirty-two.
  fourteen: There are not thirty-two of us.
  corvane: No.
[else]
  = juno+1 kai-1
  .gap
  corvane fear: In the morning, perhaps. When I've cleared up.
  * You can see him through the window as you leave. He is standing in front of the first capsule, with his hand on the catch. He doesn't move it. He doesn't take it away either.
[end]

# thorns
fourteen: The way out is all the way down. Somebody has got here before us.
[promise=yes]
  * Thorns, from wall to wall. They draw aside before you reach them. They brush the left wing, where one of them already is, like somebody checking something.
[end]
[promise=no]
  * Thorns, from wall to wall.
  sorrel: The noise goes to the door.
  kai: Are you helping us or getting in our way?
  sorrel: I close it. It's what I do.
[end]
[promise=quiet]
  * Thorns, from wall to wall, with a gap in the middle. It looks as if somebody had stopped halfway.
[end]
[A5]
  * Thorns, from wall to wall.
  fourteen: It is closed from this side. Whoever closed it is *in here*.
  .gap
[end]

# near
okoro: What is that noise?
fourteen: A heart. Seventy-two beats a minute.
okoro: Whose?
fourteen: The one we are in.

# heart
kai sadness: Listen. It swallowed us. It hasn't *done* anything to us.
juno: It swallowed a station.
kai: Yeah. With the light on.

# spared stop
* It lets you go. On your way out, it coughs. Three more capsules come out. They have no name on them.
fourteen: Three. In very good condition.

# killed stop
* It stops. The red light stops with it. The silence is much larger than the room was.
.gap
celestia sadness: It has stopped, behind us.
me: Who has?
celestia: The other one. It is with her. I don't know if it's eating.
* She closes her eyes.
celestia: I don't know.

# plates stop
* Nobody has laid the table for a meal, and yet the galley is empty and there are sixteen plates on it, because somebody has put them out anyway. Everybody has had dinner wherever they were.
fourteen: Dinner was ready at 14:27. I wish to report that it is still ready.

# letters stop
* Okoro goes through the ship with the strip in her hand. She doesn't ask anything. She stops at the door of the bridge.
[box=hero]
  * There is a boat drawn in the mist on a window.
[end]
[box=heroine]
  * There is the shower schedule, with "Marrow" written twice and corrected once.
[end]
[box=captain]
  * There is Fourteen, writing the log in square letters.
[end]
* She compares them. It doesn't take her any time at all.
okoro: I've been looking for this for a shift a hundred years long.
[box=hero]
  kai: So now what?
[end]
[box=heroine]
  juno: So now what?
[end]
[box=captain]
  fourteen: And now what?
[end]
okoro: Now I'd like to know whether they did the right thing.
* She stays on her feet, next to the empty chair.
okoro: I closed a door once, and I was told I'd done the right thing. It was no use to me. I was told by people who weren't there.
[box=hero]
  kai: What would you do?
[end]
[box=heroine]
  juno: What would you do?
[end]
[box=captain]
  fourteen: What would you do?
[end]
okoro: Count them.
* She hands over the strip.
okoro: Before. Not after.

# line stop dim
* The ship, with the lights off. You are on the bridge. {OTHER} is in the hold, with the box.
.gap
devourer sadness: There are two chairs.
.ring line7
[line7]
  = gap7=true other+1
  [play:kai]
    kai: Yeah. I know. I know.
    * He runs a hand over his face.
    kai: Tell her.
    .gap
    * It changes faces. Now it is wearing {J}'s. She is embarrassed.
    devourer embarrassment: {K}, about before. No.
    .gap
    devourer embarrassment: {K}. About before. No.
    .cut
    * {K} looks at the visor. He looks at the door.
    kai surprise: Fourteen. When did she say that?
    fourteen: Nine minutes ago. In the hold. To the wall. She is on her fourth version.
  [else]
    juno: One of them is his.
    .gap
    * It changes faces. Now it is wearing {K}'s, and he isn't smiling.
    devourer sadness: Old girl, you tell her. It comes out wrong when I do it.
    [echo line3 line4 line5 line6]
      * And then its own, that isn't anybody's. It takes a little longer than usual to go dark.
      = devourer+1
    [else]
      * {J} goes on looking at the visor until it goes dark.
    [end]
    .cut
    juno: Fourteen. Who did he say that to?
    fourteen: To the engine. Nine minutes ago. The engine has not said anything.
    .gap
    fourteen: I was going to tell you myself.
  [end]
[else]
  .gap
  * It stays there for the whole twenty seconds. It goes dark.
  .cut
[end]

# goodnight stop dim
* Celestia is in the corridor, sitting on the floor next to the intercom. Nobody has seen her.
celestia: Good night.
* The intercom makes a very small noise.
.gap
* Fourteen was at the corner.
fourteen: It is answering you.
celestia embarrassment: When it hangs up, it doesn't hang up right away. It stays for a moment, waiting, just in case.
* She gets up, and smooths her cape.
celestia: I have written one letter a year, and I haven't sent any. I know what that moment is.
fourteen: Does it make a noise?
celestia: Very little.
.gap
celestia: Are you going to write it down?
* Fourteen looks at the notebook. He closes it.
fourteen: There was no box for it.

# door stop
* There is no next call. The red ship reaches the bottom. Ahead is the last door. It has no lock and no sign, and it doesn't ask for anything. It is ajar, and light is coming through the crack.
.gap
* Something can be heard.
kai fear: What's that?
* At first it sounds like rain. It isn't rain. It is voices. Thousands, millions. Somebody laughs. Somebody asks where the keys are. Somebody says to buy bread.
.gap
* They haven't heard so many people talking at once since all this began.
juno sadness: They don't know anything.
fourteen: It is 14:26.

# backokoro
okoro: 14:27. How many?
.gap
okoro: Good. All of them. Again.

# backcorvane
corvane: That was a very dignified ending. I speak as a professional.

# backivo
ivo: That one doesn't count. We were winning.

# backfourteen
fourteen: It is 14:27. You are still angry. That has not gone back.

# backany
fourteen: It is 14:27. We are in a place that is called a place, period.
`);
