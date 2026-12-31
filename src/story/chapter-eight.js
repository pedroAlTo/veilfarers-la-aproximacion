// Chapter Eight, 14:26. The whole of it happens in one minute, the last one in which everybody could talk to everybody. The Spanish that it comes from, which is the one that the author corrects: docs/propuestas/guion-capitulo-8.md.
import { script, WHO } from './script.js';
// The crew list: what each one answers, once. During the fight nobody says anything, they do what they have said (rules/tale-eight.js, HELP).
const ROLL = {
  hask: ["hask: I've left the soup on low. Don't be long."],
  tikka: ['* To the engine.', 'tikka complicity: *Now*, honey. All of it.', '* She realizes that they can hear her.', 'tikka embarrassment: …The whole inventory, I mean.'],
  ivo: ["ivo: I'm going in front. And this time I'm looking back."],
  thread: ['thread: Congratulations.', '.gap', 'thread embarrassment: Sorry. Good luck.'],
  linden: ["linden: I've opened the lantern. One seed. Breathe."],
  odile: ["odile: It's on the house. Don't make me say it twice."],
  bram: ['bram: Behind me.'],
  caelis: ["caelis fear: I'm afraid. Half of it is yours. It's bearable."],
  lisa: ["lisa surprise: I don't know what's going to happen.", 'lisa laughter: I have no *idea*!'],
  vashti: ['vashti: I have no source for this. I say it all the same: you can do it.'],
  setsu: ['setsu: Nobody touch it.', '.gap', "setsu: I'll touch it."],
  eventide: ['eventide: You are going to get out of here.', '* He doesn\'t add "probably."'],
  imani: ['imani: Protection granted. No form.'],
  leandro: ['leandro fear: Excellencies, no! *Friends!* I am scared to death.'],
  varga: ['varga: Going.'],
  nyx: ["nyx complicity: I've opened a box. *One.* I'll tell you later."],
  celestia: ["celestia: Could we all be quiet for a moment, please? It's listening."],
  okoro: ['okoro: In people?', '* She looks at them, one by one.', 'okoro: All of them.'],
};
export const ANSWERS = Object.keys(ROLL).map(w => WHO[w]);
const NAME = { thread: 'Seventh Thread', lisa: 'Lisa Park', okoro: 'Captain Okoro' }, nameOf = w => NAME[w] || w[0].toUpperCase() + w.slice(1);
const roll = Object.entries(ROLL).map(([w, lines]) => `[up:${w}]\n${lines.join('\n')}\n[end]\n[down:${w}]\nfourteen: ${nameOf(w)}.\n.gap\nfourteen: ${nameOf(w)}. …I said it louder.\n.gap\n[end]`).join('\n');
export const EIGHT = script(`
# minute stop
* The inside of a mouth. This is where all the roads fold up: above there is a sea, below, a piece of the belt, and to one side, very far away, a dock with its lights on.
* And voices. The entire network, out loud.
juno: It's 14:26.
kai: And how long have we got?
fourteen: One minute.
kai fear: One *minute*?!
fourteen: It has been like that since we came in. It is very long in here.
.gap
network: Fine?
network: Fine. You?
network: Fine.
network: No, the key's under the flowerpot. The *other* flowerpot.
network: And buy bread.
network: You hang up.
[with:vashti]
  .gap
  vashti: I told them that the most sent message in the galaxy was "fine."
  * She doesn't look for the book.
  vashti sadness: I had never heard anybody say it.
[end]
[with:linden]
  .gap
  linden: Was it always like this?
  kai: Was what?
  linden: The noise.
  * {K} doesn't know what to answer. He had never noticed that there was any noise.
[else]
  [with:bram]
    .gap
    bram: Was it always like this?
    kai: Was what?
    bram: The noise.
    * {K} doesn't know what to answer. He had never noticed that there was any noise.
  [end]
[end]

# dated stop
* One of the voices is familiar.
network: Okoro said not to enter the gates.
network: Okoro isn't on an exploding dock!
.gap
* The two of them go very still.
kai surprise: That's us.
juno: We're on the dock. We're about to go in.
kai fear: Don't go in!
* He grabs the microphone. He grabs it upside down.
kai fear: Hey! You two! Don't go into the gate! Into *any* gate!
fourteen: For a general warning, a report has to be filled in.
kai: Then fill it in!
fourteen: "Fault in the gates. The entire network."
* He writes fast. He sends it.
fourteen: It has arrived.
.gap
fourteen: It is on file as rejected.
juno sadness: Because of the date.
fourteen: A fault cannot be reported before it happens.
.gap
* Okoro has come out of the galley. She has the cup in her hand.
okoro: I received that report.
kai surprise: What?
okoro: At 14:19. It had no sender. The gates were logging faults that hadn't happened yet.
* Her voice is the one she had that day.
okoro: I read it out loud to the whole sector.
juno: And did it do any good?
[dock=repeater]
  okoro: Six hundred ships didn't go in.
[else]
  okoro: Six hundred ships heard half of it.
  * {ME} looks at the floor.
[end]
kai: And us?
okoro: You two were on an exploding dock.

# callback stop
* In the corner of the visor there is a notice that has been there since the first day. Nobody has taken it down.
[hask]
  * HASK. "CALL ME AFTER THE GATE."
[else]
  * 1 MISSED CALL. HASK.
[end]
* {K} lowers his voice.
kai: {J}. There's a network.
.dial callback
[callback]
  * It rings. Once. Twice.
  [with:hask]
    * Hask is in the doorway, with his apron on. Nobody has ever moved so slowly on this ship.
    hask: He's next to the radio.
    kai: How do you…? Right.
    hask: He's just put out two plates. He's wiped his hands. He's going to say you're late.
    juno sadness: Does he pick up?
    .gap
    * Hask looks at his right hand. He opens it, and he closes it.
    hask: I woke up with my hand on the receiver. I thought it was from waiting.
    .gap
    hask sadness: I was picking it up.
  [else]
    juno: Does he pick up?
    kai: He always picks up.
  [end]
  .gap
  * It goes on ringing, very low, under everything else.
[else]
  * The notice stays in the corner.
  me sadness: Leave it. What were we going to say to him?
[end]

# together stop
* The bridge. The two chairs. They both sit down, because somebody has to fly.
kai: How long had you known?
juno: Since the first day.
kai: Me too.
* You can hear the network. Somebody, somewhere, is laughing at a very bad joke.
kai: And why didn't you tell me?
juno: Because you were going to tell me it was nothing. Why didn't you?
kai: Because you were going to ask me how much.
.gap
[B6]
  * {K} opens his jacket. Between the lining and the cloth, behind the button that is a different color, there is a piece of paper folded in eight. The folds have nearly worn through.
[else]
  * {K} opens his jacket. Between the lining and the cloth, where the button is missing, there is a piece of paper folded in eight. The folds have nearly worn through.
[end]
kai: I tore it out of the file. Before anybody else could read it.
* INSPECTION. FAULT: MINOR. — {J} Marrow.
.gap
* {J} looks at it. She looks at her brother. She gets up, opens the chart drawer, takes the bottom out of the drawer and, from underneath it, a strip of paper.
* 04:10. ALARM. 40 SECONDS. SILENCED BY HAND.
juno: I wiped it from the log. I kept the copy.
.gap
juno: I don't know why I kept the copy.
kai: You put down that it never went off.
juno: I put down that it wasn't on file.
* The two pieces of paper, side by side, on top of the panel.
kai: That's been in my jacket for six years.
juno: I've washed it for you. Twelve times.
kai laughter: …And what did you think it was?
juno: I knew what it was.
* She dries her face with her sleeve.
juno embarrassment: I washed it carefully.
.gap
* Fourteen has been in the doorway for a while. He has something in his hand.
fourteen: May I?
* He puts the two sheets together, lines up the edges with great care, and staples them.
fourteen: There. It is a form with two signatures.
* He looks at it.
fourteen: Number twelve. It was withdrawn because, when something went wrong, nobody knew which of the two to call.
juno: And which one were they supposed to call?
fourteen: I would have called both.

# apart stop
* They fly. They tell each other what is needed.
other: Left.
me: Got it.
.gap
* You get up to make coffee, and when you come back there is a folded piece of paper on your chair. {OTHER} isn't there.
[play:kai]
  * 04:10. ALARM. 40 SECONDS. SILENCED BY HAND.
  * And underneath, in pencil: it wasn't on file anywhere. you can throw it away now.
[else]
  * INSPECTION. FAULT: MINOR. — {J} Marrow.
  * And underneath, in pencil: nobody's read it. only me. sorry.
[end]
.gap
* Fourteen is in the doorway, with the stapler. He looks at the empty chair. He puts it away.

# nextdoor stop
contact: I am next door.
me: We know.
contact: I have spent years looking for whoever signed that. I followed that signature through every archive I found. It cost me…
* He doesn't say how much.
contact: I wanted to ask them why they did it.
me: And?
contact: You have not signed yet. I cannot ask you.
.gap
* His ears go down.
contact sadness: And I have realized that I do not need to anymore.
[capsule=shut]
  .gap
  contact: You can open it. I looked the other way for a while, so that you would not say that I do not trust you.
  contact: Her name is Nyx. Tell her that we have varnished the chair.
  * It opens. She yawns, with a great many teeth. She looks at the visor.
  = board:nyx
  nyx: And who's that, all stiff? He's got the clasp on backward.
  contact sadness: Yes. I know.
  * Nobody has ever seen him so sad, or so happy.
[end]

# roll stop
* Fourteen has the notebook open at the first page. He picks up the intercom of the whole ship.
fourteen: Crew list. It is not to count you. It is that I want to hear you.
[years=quiet]
  [with:hask]
    hask: Before that. Is there something you two want to tell us?
  [else]
    ivo: Before that. Is there something you two want to tell us?
  [end]
  juno: …Yes.
  .gap
  fourteen: It will be in the log. In the gap.
[end]
${roll}
[row=truth]
  [A3 A5]
    * Linden and Setsu have gone down to the same deck. Neither of them says that they are going together.
  [end]
  [B3 A5]
    * Bram and Vashti have gone down to the same deck. Neither of them says that they are going together.
  [end]
  [A3 B5]
    * Odile and Eventide have gone down to the same deck. Neither of them says that they are going together.
  [end]
  [B3 B5]
    * Bram and Imani have gone down to the same deck. Neither of them says that they are going together.
  [end]
[end]
[row=cover]
  [A3 A5]
    linden: Setsu? …Setsu.
  [end]
  [B3 A5]
    bram: Ma'am? …Ma'am.
  [end]
  [A3 B5]
    odile: Eventide? …Sit down where I can see you, at least.
  [end]
  [B3 B5]
    bram: Miss Imani? …Miss.
  [end]
  * You can hear it all the way down the corridor. Nobody answers.
[end]
* The last name is his own.
fourteen: Fourteen.
.gap
fourteen: Present.

# airlock stop
* The airlock beeps. There is a capsule stuck to the hull. The last one, the one they have been dragging along without knowing it since the throat. The ship has air for the ones it carries.
airlock: FULL CAPACITY. CLOSING.
* Fourteen is next to the door. Exactly where he was the other time.
fourteen fear: One, two…
.thud
* Okoro's hand stops the door. The door pushes. Okoro pushes harder.
okoro: On whose authority is this being closed?
airlock: PROTOCOL FOUR. CAPTAIN OKORO.
okoro fury: It is repealed.
* Her sleeve has torn.
okoro: Let them in.
.gap
* Fourteen pulls the capsule inside. There is no room. There is room.
okoro: How many are we now?
fourteen: I do not know.
* He thinks about it.
fourteen surprise: I do not know. I was not counting them.
.gap
* Nobody says who is in it. It isn't her. Fourteen looks, just in case, and tucks the blanket in well.

# record
celestia sadness: Don't hurt it.
celestia embarrassment: Forgive me. I know it can't be helped. I wanted it on record.

# still stop
* It doesn't burst. It stops.
.gap
* And so does the network. Half a second, the way a lot of people who are talking go quiet at the same time without having agreed on it.
kai fear: Did we kill it?
fourteen: It is holding its breath.

# color stop dim
* The visor turns on by itself.
= board:devourer
* Red scales, a crown of spines and yellow eyes. In color. It had never come out in color.
juno fear: It's *on board*.
.gap
[with:hask]
  * Nobody turns around. There is one plate too many in the galley. Hask puts it out every night. Nobody has ever asked who it is for.
[else]
  * Nobody turns around. There is one plate too many in the galley. {K} puts it out every night. Nobody has ever asked who it is for.
[end]
* It takes a long time to speak. It isn't wearing anybody's face.
devourer: Can it be interrupted safely?
.gap
* {K} hardly moves his lips.
kai: Nobody's ever said that.
fourteen: No. It is not on file.
.gap
* And then, on the emergency channel, a voice. No picture. It is elderly, it is tired, and it asks for things politely.
aurelius: This is Aurelius Magnus. Whoever you may be: can it be interrupted safely?
.gap
[play:juno echo line3 line4 line5 line6 line7]
  devourer: I hear you.
  * {J} answers very low.
  juno: I know.
  kai fear: {J}.
  juno: Give me a second.
  * She puts her hand on the glass of the visor. On the other side, slowly, a claw appears. They don't quite touch. What there is in between is a very thin piece of glass.
  celestia: It isn't lying. It has no words of its own to lie with.
  = devourer+1
  .gap
[end]
= leave:devourer
* The visor goes dark.

# waiting stop
* The last door is two doors. One next to the other. Behind one of them you can hear everybody. Behind the other you can't hear anything.
* There are people waiting.
[B5]
  .gap
  sorrel: You have arrived. Close it.
  kai: And the ones outside?
  sorrel: They stay outside.
  [with:linden]
    linden: What was the fence of your garden like?
    sorrel: High. Of thorn.
    .gap
    sorrel: My daughter plants it.
    linden: My teacher used to say that there was a gap at the bottom, on the outside. That the roots came out that way. That somebody watered them from inside, at night, without anybody seeing.
    .gap
    * Sorrel doesn't answer.
    linden: They took.
    * She holds up the lantern. There is an open seed inside.
    linden: It wasn't many of them. They left on foot. Those are my people.
    sorrel sadness: …I have to…
    * Her hands are no use to her.
    sorrel: There is a garden. Outside.
    linden: There are a lot of them.
    = flower=true
    * One of the two buds opens. It is red on the outside and white on the inside. Sorrel doesn't notice. Everybody else does.
    sorrel: There was another way.
    linden: No, sprout. There wasn't.
    .gap
    linden: But she left a gap.
  [end]
[end]
[pods=picked]
  .gap
  * There is also the biggest ship that Corvane has ever built. It is missing a piece, right in the middle.
  corvane: Good afternoon. It is to hold it. Open, naturally.
  * He points at the hole.
  corvane: Your box was going to go there. I am not asking you for it anymore.
  juno: And what are you going to put in?
  corvane: Myself. It doesn't close as well, but it is only for a while.
[end]
[with:corvane]
  .gap
  * There is also the biggest ship that Corvane has ever built. It has followed him here with nobody on board. It is missing a piece, right in the middle.
  corvane: I should like to go at the anchor. I am on the list there.
[end]
[followed]
  .gap
  * And there are more ships. Seven, twenty. With their lights on and their hulls patched. They have followed the light on the left.
  kai: Who are they?
  fourteen: They are not on file. They came along behind.
[end]

# last stop
* Two portals. The last ones. Everybody is looking at the two of them.
[with:hask]
  hask: I'm hungry in both places.
[end]
[with:lisa]
  lisa laughter: For the first time I don't know what you're going to choose. I love it.
[end]
okoro: Count them first.
[with:bram]
  bram: Give me one good order. Just the one.
[end]
[with:eventide]
  eventide: …I'd rather not say.
[end]
.gap
[tie:other>-1]
  [play:kai]
    juno: I want to take them home. These ones. The ones who've washed the dishes.
    * She counts them with her finger, and gets it wrong, and doesn't correct it.
    juno: I don't care about the number. Open the door.
    kai surprise: {J}.
  [else]
    kai: The ones in there, talking. The ones I can't see.
    * He swallows.
    kai: There's a lot of them, right? Yours. The ones you always say.
    juno surprise: {K}.
    kai: Turn it off.
  [end]
[else]
  [play:kai]
    juno: I'm staying.
  [else]
    kai: I'm going home.
  [end]
  * {OTHER} already has the helmet on.
[end]

# murmur1 chat
network: I'm on my way.
network: You're still in the shower.

# murmur2 chat
network: Did you turn off the light?
network: I think so.

# murmur3 chat
network: Happy birthday.
network: That was yesterday.
network: Happy yesterday.

# murmur4 chat
network: And buy bread.

# murmur5 chat
network: Can you hear me?
network: Yes. Can you hear me?
network: Yes.

# murmur6 chat
network: No, you hang up.

# backkai
kai laughter: 14:26! Again! Great!

# backokoro
okoro: Again. All of them. Don't make me bring the number down.

# backeventide
eventide: You are going to get out. I've already said it. Don't make me repeat it, it cost me a lot.

# backlisa
lisa: I didn't see that coming either.

# backany
fourteen: There is one minute left. There is always one minute left.
`);
