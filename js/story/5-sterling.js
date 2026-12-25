/* Professor Sterling's route: keep Incidents down. Terrible stats. Incredible woman. */
STORY(`
== st1
@card PROFESSOR STERLING | One course. One whistle. Zero incidents.
@bg hq
@music tense
@place The Command Center (Room 204)
@cast sterling:deadpan
> This is Professor Opal Sterling. Her stats are the worst in the game. She's got a nine in Brawn. She has a four in Poetry.
> Last year, a hawk landed on her car. She looked at it. It *paid the meter*.
sterling deadpan: Twenty-six years. One hundred and four sections. *Zero* Title IX reports.
> She doesn't say it like a boast. She says it like a man in a movie says the name of his *dead partner*.
sterling think: And today is a Monday, and I smell honeysuckle.
@fx shake
@sfx boom
@later BOOM.
@bg lab.blown
@place SCL
@cast graydon:obsessed justin:obsessed sterling:angry chris:panic tony:obsessed walker:obsessed
> Six students. One TA. Heart-shaped pupils. A lobster has *already* been ordered.
chris panic: Professor! They're all in love with me! I'm making a *rubric!*
sterling dead: You are making a *what*.
> She understands the whole semester in about one second. It's like watching a chess computer get *indigestion*.
? How does she open?
  - The whistle | a classic
    $ order += 10
    @sfx win
    > Everyone in the room stops. Everyone in the *building* stops. In New Jersey, a dog sits.
  - The Look | above the glasses
    $ order += 14; nerve -= 5
    > Tony apologizes for something he did in *2011*.
  - A calm, reasonable email | subject line: "HANDS"
    $ order += 5; nerve += 8
    > It's one line long. It's cc'd to their *parents*.
sterling deadpan: Hands to yourselves. All of you. I don't care what you breathed. I have breathed *Newark*.
> A bar appears at the top of the screen. It says INCIDENTS. If it fills up, it *happens*. It can't happen.
@goto st2

== st2
@bg lecture
@music class
@place Mandatory Training
@card POLICY NIGHT | Attendance is not optional. Attendance was never optional.
@cast sterling:smug colin:worried vicky:deadpan justin:happy
sterling smug: Good evening. This training is four hours. There's a snack. The snack is a *raisin*.
@some 2
  colin worried: Ma'am, is a sonnet considered *contact?*
  justin happy: What about a GROUP hug?
  vicky deadpan: If I'm already holding his watch, is that *grandfathered in?*
  walker smile: Ma'am, I just want to say that I respect you, and I'm *terrified*.
  graydon deadpan: Is there a version of this that's shorter.
  tony worried: What if he falls, and I catch him, and there's a *sunset?*
sterling deadpan: I will read out a behavior. You'll tell me whether it's allowed. If you're wrong, we begin *again*.
@game sort skin=policy level=2 | Policy Night | Swipe or press left for NOPE. Swipe or press right for FINE.
  @great
    $ order += 15; incident -= 5
    sterling smirk: Perfect. You may each have a *second* raisin.
  @ok
    $ order += 7; incident += 8
    sterling deadpan: We'll be revisiting "mariachi."
  @bad
    $ incident += 18
    sterling dead: Nobody's leaving. I've *canceled* Tuesday.
> Afterward, Chris stays behind to stack the chairs. He stacks them by *height*.
@cast sterling:think chris:smile
chris smile: That was great. Really clear slides. I liked the one that just said "NO."
sterling think: ...It's my favorite too.
> She notices the plaid. She files that away in a drawer. She *locks* the drawer.
$ sparkle += 5
@goto st3

== st3
@bg lab
@music chaos
@place SCL
@card HOOD PATROL | Round 1. Six fume hoods. Six suspects.
@cast sterling:deadpan chris:worried
chris worried: They're all supposed to be titrating.
sterling deadpan: *One* of them is titrating. That one's a coat rack.
> From behind every fume hood, somebody pops up. Some of them have homework. Some have *flowers*.
@game whack level=2 | Hood Patrol | Tap anybody with flowers, chocolates or a ring. Leave the ones with homework alone.
  @great
    $ order += 15; incident -= 8
    @cast sterling:proud chris:happy
    > Nineteen bouquets confiscated in under a minute. She's not even breathing hard. She's not sure she *breathes*.
    chris happy: You're like a *ninja!*
    sterling smirk: I'm like an *administrator*.
  @ok
    $ order += 6; incident += 10
    @cast sterling:deadpan chris:cringe
    > You got most of them. One got through. It was a haiku. It was *brief*.
  @bad
    $ incident += 20
    @cast sterling:angry chris:panic
    > You blew the whistle at three people who were *doing chemistry*. Walker proposed twice. Tony released *doves*.
sterling worried: Where does one even *buy* doves on a Tuesday?
@cast sterling:think ghost:ghostly
ghost ghostly: Opal... have you seen... my *protein*...
sterling deadpan: Ludo. You're dead. You're also late with your *grades*.
ghost sad: ...I cannot go... into the office...
sterling concerned: No. I don't suppose *any* of us can. Not after the lamp.
> For one second, on Professor Sterling's face, there's something like fear. Then she *writes it up*.
@goto st4

== st4
@bg pm
@music fancy
@place Pauli Murray Dining Hall
@card DINNER WATCH | She's in the salad bar. *Inside* the salad bar.
@cast sterling:deadpan
> She's been behind the croutons for two hours. She's got binoculars. She's having a very good time and would *never* say so.
@cast colin:love chris:smile sterling:deadpan
> At table four, Colin's reaching for a poem. At table six, Justin's reaching for a *trumpet*. Love notes are falling out of the balcony like snow.
@game fall skin=notes level=2 me=sterling | Intercept the Notes | Move left and right. Catch every love letter. Let the homework and the nuggets go by.
  @great
    $ order += 12; incident -= 8
    @cast sterling:smug chris:smile
    > You catch forty-one love letters. You correct them, in red, and *send them back*.
  @ok
    $ order += 5; incident += 8
    @cast sterling:think chris:blush
    > A few get by. Chris reads one. He turns the color of a *stop sign*. He puts it in his pocket.
  @bad
    $ incident += 18
    @cast sterling:angry chris:panic
    > You're holding a tray of nuggets and somebody's *lab report*. Behind you, a balcony is singing.
? Vicky's sitting alone, putting forks back into the fork bin. She *never* puts things back.
  - Sit down with a tray | off duty, for four minutes
    $ incident -= 12; nerve += 10; order += 3
    @cast sterling:soft vicky:sad
    vicky sad: I don't think I know how to like someone without *taking* something.
    sterling soft: I was married to a man for nine years, and the only thing I took was his *stapler*.
    sterling soft: You're allowed to feel it. You're allowed to feel it from *six feet away*.
    vicky soft: ...You're kind of awesome.
    sterling deadpan: I'm aware.
  - Write up the forks | procedure
    $ order += 6; incident += 4
    @cast sterling:deadpan vicky:deadpan
    > Form 11-C, Unexplained Returning of Cutlery. It's the first one *ever filed*.
@goto st5

== st5
@bg quad.night
@music tense
@place A van that says FLOWERS
@card THE STAKEOUT | Tap Night. 11:58 PM.
@cast sterling:deadpan gary:worried
> She needed backup. The only person awake was Gary.
gary worried: Is this about my lecture? I *had* a lecture. It just didn't have any... *in* it.
sterling deadpan: It's not about your lecture, Gary. Hold the binoculars.
gary sad: Diane had binoculars.
sterling think: Gary. How *are* you?
gary panic: I'm fine! I'm not anything! I'm just a man who's recently bought some *silk!*
> She knows. Everybody knows. She looks out of the window, very hard, at nothing.
sterling soft: It's a good color on you.
gary cry: ...Thank you, Opal.
> Then robed figures come out of the trees. Six of them have hearts for eyes. They have *grappling hooks*. Chris's window is on the third floor.
? They're going up the wall.
  - Grease the drainpipe | she brought grease
    $ order += 10; incident -= 4
    > It's silent. One by one, they slide back down into the hedge, looking *thoughtful*.
  - Turn on the sprinklers | it's twenty-two degrees
    $ order += 12; incident += 5
    > You've made six sculptures. They're quite good. A museum *calls*.
  - Climb up and stand in the window yourself | just stand there
    $ order += 16; nerve -= 8; sparkle += 6
    > They reach the top. They see her. She's holding a *candle*. Nobody ever speaks of it.
    @cast sterling:deadpan chris:shock
    chris shock: Professor? Are you in my *curtains?*
    sterling deadpan: Go back to sleep, Christopher.
    chris smile: ...Okay. Thanks. I sleep better when you're in the curtains.
    > The drawer in her mind rattles. She puts a *chair* against it.
@game sneak level=2 me=sterling skin=patrol | Back to the Van | Hold to walk. Let go whenever the campus cops look over. She does *not* have a permit for the grease.
  @great
    $ order += 8; incident -= 6
    sterling smug: Twenty-six years, Gary. They've never once seen my *face*.
  @ok
    $ incident += 5
    sterling deadpan: I told them I was a *tree*. They thanked me for my service.
  @bad
    $ incident += 14
    > She has to show her ID. The officer was in her section in 2009. He starts to *cry*.
@goto st6

== st6
@bg bowl
@music romance
@place The Yale Bowl, after The Game
@card ONE NIGHT AT THE BOWL | Everyone else has gone home.
@wear chris base
@cast sterling:tired chris:smile
> It's late, and the stands are empty. She's picking up foam fingers. Nobody asked her to. He's picking them up too. Nobody asked *him*, either.
chris smile: You know, nobody ever says thank you. For all of this. So. *Thank you.*
sterling concerned: It's my job.
chris soft: I know. But you're really, really good at it. I've got your syllabus on my *wall*. Not in a weird way. I just like the margins.
> Nobody has ever noticed the margins. They're one and one-eighth inches. She did it for *herself*.
@cast sterling:blush chris:soft
> The drawer opens. All by itself. It's *full of plaid*.
~sterling panic: No. Absolutely not. He's your TA. You wrote the policy. You wrote the policy *in pen*.
@cast sterling:panic chris:soft
? He offers her half of a nugget. It's shaped a little bit like a heart.
  - Decline. Hand him a trash bag. | this is what integrity looks like
    $ order += 15; incident -= 10; nerve += 10
    @cast sterling:soft chris:smile
    sterling soft: You're a fine young man, Christopher. Go home. *Call your mother.*
    > She stands alone on the fifty-yard line for a while. Her stats go up by zero. She's never been *taller*.
    @goto st7
  - Take the nugget | against policy 4, 7, 9, 11, and all of 12
    $ sparkle += 40; incident += 30
    @goto e_conflict

== st7
@bg ball
@music fancy
@place The Orgo Formal(al)
@card CHAPERONE | The last night. Everything ends here.
@wear all formal
@wear colin tux
@wear chris tux
@wear sterling riot
@cast sterling:deadpan
> She's in a tactical vest over a gown. The vest says NO. She's brought *four yardsticks*.
@cast graydon:love justin:love chris:panic sterling:angry walker:love tony:love
> A slow song comes on. Six students cross the floor from six directions. It's a *pincer movement*. She trained them too well.
@game whack level=3 | Leave Room for the Holy Spirit | Tap anybody with flowers, chocolates or a ring. Leave the innocent alone. This is the big one.
  @great
    $ order += 20; incident -= 15
    > You're everywhere. You're a red blur. Six slow dances, twelve inches each, *measured*.
  @ok
    $ order += 8; incident += 6
    > There's one dip. It's a brief dip. You allow the dip. You've got to *live* in this world.
  @bad
    $ incident += 20
    > The yardsticks are down. The *doves* are back. Somebody has gotten hold of a *priest*.
@cast sterling:tired chris:soft
> The song ends. The lights come up. She looks at the bar at the top of the screen.
? One last thing she can do.
  - Speak from the heart | four sentences, no slides
    $ incident -= 15; nerve += 5
    @cast justin:cry sterling:soft walker:cry
    sterling soft: You're good kids. Liking somebody isn't the problem. The problem's when you forget he's a *person* and not a *prize*. Now drink some water.
    > It's completely silent. Then Tony starts clapping, slowly, and for once in his life it's the *right moment*.
  - One more whistle | the loud one. The *forbidden* one
    $ order += 20; incident += 4
    @fx shake
    > Windows crack. The moon *flinches*.
@if incident < 45
  @goto e_zero
@else
  @goto e_filed

== e_zero
@bg hq
@music ending
@wear sterling base
@cast sterling:deadpan
> Monday morning. She walks over to the sign that says DAYS WITHOUT AN INCIDENT. She flips a number.
> It says 9,497.
@cast graydon:smile vicky:smile sterling:deadpan justin:happy colin:happy
justin happy: We made you a CARD!
> It's a big card. Everyone signed it. They signed it exactly *six feet* from each other.
colin soft: There's a poem in it, ma'am. It's appropriate. I had it *notarized*.
@cast sterling:cry
sterling cry: This is a very well formatted card.
> They name a hallway after her. She patrols it. If you walk there at night, and your intentions are good, you'll hear nothing at all.
@ending zero

== e_filed
@bg hq
@music tense
@wear sterling riot
@cast sterling:dead
> It happened. We won't say what *it* was. It involved the doves.
"The Dean": Opal. There's going to have to be a report.
sterling dead: I know how reports work. I *invented* the staple.
> Form 9-A. In triplicate. Four hundred and twelve pages. She fills out every single one of them, in pen, without blinking, over one long night.
@cast sterling:deadpan chris:worried
chris worried: Professor, are you okay?
sterling deadpan: Is there a comma on page two hundred and six?
chris think: ...Yes?
sterling smirk: Then I'm *fine*.
> The report wins a literary prize. The sign goes back to zero. She looks at it for a moment.
sterling deadpan: Again.
@ending filed

== e_conflict
@bg bowl.dark
@music romance
@cast sterling:blush chris:blush
> She takes the nugget. Their hands touch. Somewhere on campus, a filing cabinet *falls down the stairs*.
@fx hearts
sterling shock: I have to report this.
chris shock: To who?
sterling dead: To *me*.
@bg hq
@music tense
@wear sterling base
@cast sterling:angry
@later One hour later.
sterling angry: Professor Sterling, are you aware of policy 12?
sterling sad: I *am* policy 12.
> She conducts the hearing herself. She's thorough. She objects twice. She finds herself guilty, and *thanks herself for her honesty*.
"The Dean": Opal, we could maybe just give you a warn...
sterling deadpan: You'll have my badge, my whistle and my stapler by noon. Get *out* of my office. It's *your* office.
> She escorts herself off campus. She holds herself by the elbow. She doesn't let herself take any *pens*.
@bg westrock.dusk
@music ending
@later Three weeks later. Final grades are in.
@wear sterling leather
@wear chris base
@cast chris:shock
> Chris hears an engine. It's coming up West Rock. It isn't slowing down for the *turns*.
@cast sterling:smirk chris:love
sterling smirk: You're nobody's TA. I'm nobody's professor. I've read the regulations *twice*.
chris love: Did you bring me a helmet?
sterling deadpan: I brought you *two*.
> She lost everything she'd spent twenty-six years building. Next fall she starts a consulting firm. It's called NO. It's worth *nine million dollars*.
@ending conflict
`);
