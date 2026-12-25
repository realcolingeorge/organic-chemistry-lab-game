/* Professor Flexner's route: entirely disconnected from the plot, as he'd want. How the ghost came to be. */
STORY(`
== fl1
@card PROFESSOR FLEXNER | Meanwhile. Extremely meanwhile.
@bg gym
@music chaos
@place Payne Whitney Gym, 4:30 AM
@wear flexner b0
@cast flexner:smirk
> There's a love contest going on. There's been an explosion. There's a lobster.
> Professor Ludo Flexner doesn't know about any of that. He's at the *gym*.
flexner smirk: Good morning, *legs*.
> His phone buzzes. It's got 4,112 unread emails. The oldest one's from 2019. It says, "Are you coming back from lunch?"
flexner deadpan: I'll get to it.
> He won't get to it. He hasn't set foot in his office since *the thing that happened in his office*.
? He should probably check on that.
  - Don't think about the office | don't think about the *lamp*
    > He thinks about the lamp. He does forty squats. He doesn't think about the lamp.
    $ buff += 4
  - Think about it for one second | just one
    @bg office
    @cast flexner:shock
    > ...
    @bg gym
    flexner panic: NOPE. LEG DAY.
    $ buff += 6
@game lift level=1 skin=flex stat=buff | Leg Day | Press when the marker is in the green. Every rep is a year he will not be in his office.
  @great
    $ buff += 18
    flexner proud (flex): YES. I heard something *tear*. I think it was my trousers. I think it was *time*.
  @ok
    $ buff += 11
    flexner happy: Decent. The left one's jealous of the right one. Good. *Compete.*
  @bad
    $ buff += 6
    flexner tired: I've disappointed the leg. I'll have to write it a *letter*.
@wear flexner b1
@cast flexner:proud
> He looks in the mirror. He's a little bit bigger. The mirror's a little bit *nervous*.
flexner think: ...One more set.
@goto fl2

== fl2
@card A NEW SUPPLEMENT | It is not approved by anybody.
@bg gym
@music tense
@place The locker room
@cast flexner:think
> There's a man in the locker room who's been there as long as anyone can remember. He sells *things* out of a violin case. His name is Randall.
"Randall": Psst. Professor. You want the *good* stuff?
flexner sparkle: What have you got?
"Randall": I got Whey Too Much. I got Pre-Pre-Workout. That's what you take *before* the thing you take before. I got Vitamin Q.
flexner think: There's no vitamin Q.
"Randall": *Not anymore.*
> Randall opens the bottom of the case. It glows a little.
"Randall": And I got this. It's called HORSE THOUGHTS. It fell off the back of a *racetrack*.
flexner love: How much?
"Randall": How much ya *got?*
@game push skin=gear level=2 stat=buff | Supplement Responsibly | Take another scoop to get bigger. Stop before your heart files a complaint.
  @great
    $ buff += 34
    @fx flash
    flexner sparkle: I can hear my *hair*. I can lift my own *shadow*.
  @ok
    $ buff += 22
    flexner smirk: I feel fine! I feel like *two* fine guys!
  @bad
    $ buff += 40; nerve -= 25
    @fx shake
    flexner shock: My heart just did the *Charleston*. The whole dance. It had a *partner*.
@wear flexner b2
@cast flexner:proud
> His neck's gone. Nobody saw it leave. His phone buzzes from very far away, down around his *thigh*.
"Voicemail": Professor Flexner, this is the department. It's about your office. There's a *smell*. And there's *jazz*.
flexner panic (flex): CAN'T HEAR YOU. TRAPS TOO HIGH.
@goto fl3

== fl3
@card MIRROR MATCH | There can only be one of him.
@bg gym
@music chaos
@cast flexner:angry
> He's alone. It's 3 AM. It's just him and the mirror. The mirror's been *looking* at him.
flexner angry: What are YOU looking at?
> The reflection flexes *first*.
flexner shock: ...Oh, it's like *that*.
@game simon skin=pose level=2 stat=buff | Out-Pose Yourself | Watch the reflection. Match the reflection. Then *beat* the reflection.
  @great
    $ buff += 26
    @fx flash
    > The mirror cracks. Then it *applauds*. It's seven years' bad luck, but it's seven years of *gains*.
  @ok
    $ buff += 16
    > It's a draw. You and the reflection shake hands. It's got a *very* firm grip.
  @bad
    $ buff += 9
    > The reflection wins. It leaves with your *towel*.
@wear flexner b3
@cast flexner:sad
> He sits down on a bench. The bench sits down on the *floor*.
flexner sad: I used to teach. Didn't I? There were... molecules. There was a boy who asked me what a chair was. I said, "It's the *stable* one."
> It's quiet. For a moment, there's a man in there.
? What does he do with the feeling?
  - Lift it | put it on the bar with the rest
    $ buff += 14
    flexner angry: FORTY-FIVE POUNDS OF *REGRET* ON EACH SIDE.
  - Write it down | on the back of a protein label
    $ sparkle += 1; buff += 3
    > He writes: *"I miss the chair."* He puts it in his sock. He can't *reach* his sock. A kind stranger puts it in his sock.
@goto fl4

== fl4
@card THE TRAPEZIUS BARRIER | No man has crossed it. Randall advises against it.
@bg gym
@music tense
@cast flexner:proud
> At this size, things are different. He doesn't use doors now. He uses *walls*. Small objects have started to orbit him.
"Randall": Professor. I gotta be honest. I made up the *horse* thing. I don't know what that was. I found it in a *closet* by the chemistry lab. It was blue.
flexner smirk: It's *working*.
"Randall": You're *humming*. You're humming "Unchained Melody."
@game push skin=gear level=3 stat=buff | Past the Barrier | More scoops. More size. Physics is getting *concerned*.
  @great
    $ buff += 60
    @fx crystals
    flexner sparkle: I can feel my *skeleton* cheering.
  @ok
    $ buff += 40
    flexner happy: There's a second set of abs. They're *behind* the first set. They're *shy*.
  @bad
    $ buff += 75; nerve -= 30
    @fx shake
    > His heart stops. He *flexes* it. It starts again. It's *scared of him*.
@wear flexner b4
@cast flexner:proud
@phone Department of Chemistry
  "Dept. Chair": Ludo, where are you
  "Dept. Chair": Students say there is a "ghost" at your office
  "Dept. Chair": Are you the ghost
  flexner: NEW PHONE WHO DIS
  "Dept. Chair": It is the same phone
  flexner: NEW *THUMBS*
@goto fl5

== fl5
@card MISTER NEW HAVEN | A pageant. A reckoning. A spray tan.
@bg party
@music fancy
@place The Mister New Haven Invitational
@cast flexner:sparkle
> It's a bodybuilding competition in the back of a *seafood restaurant*. There are nine men, a trophy and a bucket of crabs.
"Announcer": And now, weighing in at... the scale has *resigned*, folks. It's LUDO FLEXNER!
@game dance skin=pose level=2 stat=buff | The Pose-Off | Hit each pose as it crosses the line. The crabs are the judges.
  @great
    $ buff += 40
    @fx confetti
    @cast flexner:cry
    > The crabs lift up a tiny card. It says TEN. The crowd weeps butter. He's *Mister New Haven*.
    flexner cry (flex): I'd like to thank the *deltoids*. Both of you.
  @ok
    $ buff += 26
    @cast flexner:happy
    > Second place. First place goes to a *very* large man named Tiny. They hug. There's a small earthquake.
  @bad
    $ buff += 20
    @cast flexner:cringe
    > He tears his shorts, the curtain and the *building code*. He gets a participation crab.
@wear flexner b5
@cast flexner:think
> Afterward, a kid comes up with a notebook. She looks about nineteen.
"A student": Professor Flexner? I've been to your office every Monday for three years. I just had one question. About *chairs*.
@cast flexner:shock
> The whole room goes quiet. A crab puts down its card.
? He looks at the notebook. He looks at his hands. They're the size of *hams*.
  - "It's the stable one." | he remembers
    $ sparkle += 2; buff += 5
    flexner soft: The chair, it's the *stable* one. You put the big groups out to the side, where they've got some room.
    "A student": ...Thank you. That's all I needed.
    > She leaves. Something in his enormous chest does a very small, very unfamiliar *rep*.
  - "NO QUESTIONS. ONLY *CALVES*." | he does not
    $ buff += 20
    > She writes that down. She gets a B-plus.
@goto fl6

== fl6
@card ONE MORE SET | There is always one more set.
@bg gym
@music tense
@place Payne Whitney Gym, the end
@wear flexner b6
@cast flexner:tired
> It's him, the bar, and every plate in Connecticut. Light's bending around his shoulders. A pigeon flies past his bicep and *ages*.
"Randall": Professor. Don't. You're about one curl away from being a *weather event*.
flexner soft: How much do I weigh, Randall?
"Randall": In pounds, or in *suns?*
> His office key falls out of his sock. It lands on the mat between his feet. He'd forgotten that he had it.
? There's the bar. There's the key.
  - One more set | he's so close to *something*
    @goto e_buff
  - Pick up the key | it's time to go to the office
    @if sparkle >= 1
      > He bends down. It takes four minutes. He picks up the key.
    @else
      > He can't bend down. He asks Randall. Randall, crying, *picks up the key*.
    @goto e_office

== e_buff
@bg gym
@music chaos
@cast flexner:proud
@game lift level=3 skin=flex | The Final Curl | Press when the marker is in the green. For glory. For *lats*. For no reason at all.
  @great
    > Perfect form. That's the *tragedy* of it.
  @ok
    > The bar bends. Then the room bends. Then it's sort of *Thursday* in one corner.
  @bad
    > Terrible form. It doesn't matter now. Nothing matters. There's only *mass*.
@fx shake
@cast flexner:love
flexner love (flex): I can see it. It's beautiful. It's a *pump*... that never... goes... *down*...
@fx flash
@bg gym.void
@music night
> At 4:31 AM, Professor Ludo Flexner became too buff to live. He collapsed inward, mid-curl, with excellent form.
> The hole is the size of a golf ball. It weighs as much as *Vermont*. They've put a cone next to it.
@later A little while later.
@bg lab
@cast ghost:shock
ghost shock: Hello?... Is this... the *gym?*...
> He drifts through a wall. There's a lab on the other side. Six students are staring at a TA like he invented the sun.
ghost ghostly: Has anyone... got a *spot*...
> Nobody does. He floats off down the hall. He passes his own office. He *speeds up*.
@ending buff

== e_office
@bg office
@music night
@place Outside his own office
@cast flexner:worried
> He hasn't been in this hallway for six years. He has to go sideways. The BACK IN 5 MIN note is still up. It's in his own handwriting. It's *so* hopeful.
flexner worried: Okay, Ludo. It's just a room.
> From behind the door comes smooth jazz.
@wear flexner scholar
> He puts on his old tweed jacket. He hasn't got into it. He's *wearing it like a hat*. It's the gesture that counts.
@cast flexner:tired ghost:shock
ghost shock: Don't... *go in there*...
flexner shock: Who are YOU?
ghost cringe: I'm the one who... did the other set... it's a whole *branching thing*...
@cast flexner:soft
flexner soft: No. No more sets. Somebody's got a question about chairs.
> He turns the key.
@bg office.open
@fx flash
@cast flexner:shock
flexner shock: Oh.
flexner shock: Oh, the *lamp's* still on.
flexner cringe: Is that... are they STILL...
> *[The next eleven minutes have been removed at the request of the university, the lamp and a man named Todd.]*
@bg black
> The door closes. The jazz gets a little louder. The sign on the door now says OFFICE HOURS: YES.
@ending office
`);
