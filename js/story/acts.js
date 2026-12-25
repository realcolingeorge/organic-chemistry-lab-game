/* Free periods: one short scene per place on the campus map. */
STORY(`
== act_lab
@bg lab
@music class
@place SCL
@cast me:think
@if went('lab') === 1
  > The lab's open for practice. A sign says NO CRYING IN THE ACETONE.
@elif went('lab') === 2
  > You're back. The burette remembers you. It doesn't say *how*.
@else
  > You now have a favorite stool. You've named the stool. You will not be sharing the name.
@game titrate stat=lab level=1 | Practice Titration | Hold to drip. Let go to stop. Press DONE at the faintest pink.
  @great
    me smug: Faint. Pink. *Gorgeous.* I'd date me.
  @ok
    me smile: It's a bit salmon. Salmon's a color. Salmon's a *fish*.
  @bad
    me cringe: That's hot pink. That's a *bachelorette party*.

== act_library
@bg stacks
@music class
@place Bass Library
@cast me:think
@if went('library') === 1
  > You find a cubicle. Someone's carved "TERT-BUTYL WAS HERE" into it.
@elif went('library') === 2
  > The person in the next cubicle's been asleep since *October*. You check. They're fine.
@else
  > The librarian nods at you. You've got a *regular chair* now. This must be what tenure feels like.
@game quiz skin=orgo stat=gpa level=1 | Orgo Speed Round | Five questions. Beat the clock. Trust your arrows.
  @great
    me proud: I can see the electrons. They're *small* and they're *mine*.
  @ok
    me think: Okay. I know what a chair is, and I know what a boat is. That's most of a house.
  @bad
    me dead: I've learned that I'm the *leaving group*.

== act_gym
@bg gym
@music chaos
@place Payne Whitney Gym
@cast me:smile
@if went('gym') === 1
  > There's a cold spot next to the squat rack. It smells like chalk and *regret*.
@elif went('gym') === 2
  @cast me:shock ghost:ghostly
  ghost ghostly: Have you considered... *creatine*...
  me shock: Professor, are you holding office hours *in the gym?*
  ghost sad: ...I do not hold... office hours...
@else
  > The mirror fogs up. Someone writes "ELBOWS IN" on it from the other side.
@game lift stat=brawn level=1 | Lift | Press when the marker is in the green.
  @great
    me proud (flex): If he falls out of a window, I can catch him. I'm just *saying*.
  @ok
    me tired: My arms feel like *noodles*, but, like, *expensive* noodles.
  @bad
    me dead: I got pinned by the bar. The *empty* bar.

== act_quad
@bg quad.day
@music romance
@place Cross Campus
@cast me:soft
@if went('quad') === 1
  > You set up on a bench with a notebook and a scarf. A tourist takes a picture of you being *literary*.
@elif went('quad') === 2
  > A squirrel sits down to listen. It has *notes*.
@else
  > There's a small crowd now. One of them's crying already, and you haven't *started*.
@game poem stat=poetry | A Poem in Public | Pick the words that finish each line.
  @great
    @cast me:proud
    > A jogger stops jogging. She sits down in the snow and calls her *sister*.
  @ok
    @cast me:smile
    > The squirrel gives it a six. That's high, for him.
  @bad
    @cast me:cringe
    > A tour guide covers the children's ears. Not because it's rude. Because it *doesn't scan*.

== act_mirror
@bg mirror
@music fancy
@place The good bathroom
@cast me:smirk
@if went('mirror') === 1
  > Ten bottles, one mirror. You read an article that said your face is a *garden*. You've been raising goats on it.
@else
  > You know the order by now. Cleanse. Tone. Forgive. *Moisturize.*
@game simon skin=skincare stat=looks level=2 | The Ten-Step Routine | Watch the order. Repeat the order. Your pores are counting on you.
  @great
    me sparkle: I'm *glowing*. I'm a hazard to pilots.
  @ok
    me smile: Looking good. There's something green behind my ear, but it's *working for me*.
  @bad
    me shock: I put the peel on before the... can people *see* my skull?

== act_clubs
@bg quad.day
@music chaos
@place The Club Fair
@cast me:worried
@if went('clubs') === 1
  > Four hundred tables. Everybody's got a clipboard. A man in a sash is *running at you*.
@else
  > They know your name now. That's worse. "THERE THEY ARE," someone shouts, holding a *tambourine*.
@game sort skin=clubs stat=extras level=1 | Join or Run | Swipe or press left to RUN. Swipe or press right to JOIN.
  @great
    me proud: I'm treasurer of the bees, vice president of a duck, and I've got *croquet* at six.
  @ok
    me think: I might be in a pyramid scheme. But I've *also* got a beekeeping hat.
  @bad
    me cringe: I'm in *three* a cappella groups. They found out about each other. There was a *riff*.

== act_toads
@bg party
@music chaos
@place Toad's
@cast me:smirk
@if went('toads') === 1
  > The floor's sticky. {me === 'vicky' ? "You say it isn't your" : "Vicky says it isn't her"} fault. It's a *little bit* {me === 'vicky' ? 'your' : 'her'} fault.
@else
  > The DJ sees you and puts on *your song*. You didn't know that you had a song. It's mostly a siren.
@game dance stat=charm level=1 | Dance Like He's Watching | Hit each arrow as it crosses the line. Use the arrow keys, or tap the lanes.
  @great
    me wink: Three people asked for my number. I gave them the *Avogadro*.
  @ok
    me happy: I hit most of the beats. The rest of them hit *me*.
  @bad
    me cringe: I danced so badly that somebody called my *mom*.

== act_hours
@bg lab
@music romance
@place Chris's Office Hours
@wear chris coat
@cast chris:smile me:blush
@if went('hours') === 1
  chris smile: Oh, hi! Nobody ever comes to these! Well, six people do. They all bring *flowers*. What's your question?
  ~me panic: Question. You need a question. What's a question.
@elif went('hours') === 2
  chris happy: You're back! Did you figure out problem six?
  me love: There's a problem six?
@else
  chris soft: I saved you the good chair. It's the one that doesn't *lean*.
@game stare stat=heart level=1 | Office Hours | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    $ charm += 3
    chris blush: Um. I... forgot what I was explaining. It had *arrows*.
  @ok
    chris smile: Does that make sense?
    me love: *Nothing* makes sense.
  @bad
    chris worried: You haven't blinked in a while. Do you need the *eyewash station?*

== act_murray
@bg pm
@music fancy
@place Pauli Murray Dining Hall
@wear chris base
@cast me:happy chris:happy
@if went('murray') === 1
  > It's nugget day. The tray is shallow and the line's long. He's looking at the empty tray the way sailors look at the *sea*.
  me proud: I'll be right back.
@else
  > The grill guy sees you coming. "Fourteen?" he says. "Fourteen," you say. You two have an *understanding*.
@game fall skin=nuggets stat=heart level=1 | Nugget Run | Move left and right. Catch nuggets and hearts. Avoid kale, forks and the *mystery fish*.
  @great
    $ extras += 2
    chris love: You got me *fourteen?* You remembered the honey mustard?
  @ok
    chris happy: Ooh, some of these are still warm!
  @bad
    chris smile: That's... mostly kale. I like kale! I *don't*. But I like that you ran.

== act_office
@bg office
@music night
@place Outside Prof. Flexner's office
@cast me:think
@if went('office') === 1
  > You knock. You wait. The sign says BACK IN 5 MIN. It's dated 2019.
  me think: Hello? Professor? It's about problem six?
  > You look through the window. The desk is covered in dust. On the desk there's a *lamp*. You look away. You don't know why you looked away.
  $ gpa += 3; extras += 4; heart += 2
@elif went('office') === 2
  > Somebody's left flowers at the door. Somebody else has left a *subpoena*.
  @cast me:worried ghost:sad
  ghost sad: Do not... go in there...
  me worried: Sir, it's YOUR office!
  ghost sad: ...That's how I know...
  $ brawn += 6; heart += 2; chaos += 4
@else
  > You press your ear to the door. You hear, very faintly, *smooth jazz*. The power's been off in there for years.
  $ charm += 6; chaos += 6
@some 1
  tony worried: My cousin knows a guy who cleaned that office. He's a *monk* now.
  graydon deadpan: I heard it involved the swivel chair. Nobody will say how.
  justin cringe: I like everybody. I don't like that *lamp*.
  vicky shock: I once took a paperclip from in there. I mailed it back the same *day*.
  walker concerned: We've got a word for that back home. We're not allowed to *say* it back home.
  colin cringe: I started a poem about it once. The pen *stopped working*.
> You learned nothing. You feel strangely *closer to people*.

== act_closet
@bg shed
@music chaos
@place A closet. For storage.
@cast me:smirk
@if me === 'colin'
  > It's your closet. The flask purrs when you come in. It's grown. You're *so* proud, and *so* frightened.
@elif went('closet') === 1
  > The lock's broken. Inside, something's glowing. A sticky note says "PLEASE DO NOT. (C.G.)"
@else
  > You've got your own mug in here now. That's not a *good sign*.
@game push skin=cook stat=looks level=1 | Just a Little Bit | Take scoops for power. Stop before it blows.
  @great
    $ chaos += 12; brawn += 6; charm += 6; heart += 3
    me sparkle: I can taste *Thursday*. I've never been this symmetrical.
  @ok
    $ chaos += 9; charm += 4; brawn += 3
    me smirk: Just a dab. Just a *responsible dab*.
  @bad
    $ chaos += 14
    @fx shake
    me dead: My hair's *humming*.

== act_nap
@bg dorm
@music night
@place Your bed, finally
@cast me:tired
> You lie down. You close your eyes. For forty whole minutes, nobody's in love with anybody.
$ chaos -= 15; looks += 5; gpa += 2; charm += 2; heart += 1
me happy: I'm a *person* again.
@if me === 'colin' && went('nap') === 1
  > You dreamed of a porch. You woke up holding a pen. There are four new stanzas on the *wall*.
`);
