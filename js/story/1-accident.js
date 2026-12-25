/* Act 1: the lab, the accident, the rubric, the first two rounds. */
STORY(`
== p_lab
@card WEEK ONE | Organic Chemistry Lab, Section 9. Nobody is in love yet. Almost nobody.
@bg lab
@place Sterling Chemistry Lab
@music class
@cast chris:smile
> Monday, 1:30 PM. SCL, third floor. This is Chris. Chris is your TA.
> He wears plaid. He loves a rubric. He has never raised his voice, not even on the Day of the Ether.
chris happy (wave): Hi, team! Goggles on, gloves on, hood sash *down*. Today is a simple recrystallization. Nothing can go wrong!
> Something was already going wrong.
@cast graydon:deadpan walker:smile justin:happy vicky:smug tony:wink colin:smirk
> Section 9. Six students, one bench, zero survivors on last week's quiz.
> And one of them is you.
@by
  colin smirk: Colin George, Charleston, South Carolina. I am here for the chemistry. The *chemistry* is six foot something and grading my lab notebook.
  graydon deadpan: Graydon. Brooklyn. I'm here because the bio section was full.
  justin sparkle (peace): Justin! Philly! I have already made friends with everyone on this floor *and* the floor below!
  vicky smug: Vicky. Mexico City. People call me Sticky. You will find out why when you look for your pen.
  walker happy: Walker, Oklahoma City. Pleasure to meet y'all. I brought everyone a biscuit. Yours is the one with your name on it.
  tony wink: Tony. Miami. It is thirty-four degrees outside and I am in linen, because I *respect myself*.
chris: Quick reminder. Professor Flexner's office hours are Monday, two to four.
@some 3
  graydon deadpan: He's never in there.
  justin laugh: I have been to nine office hours. I have never seen the man. I have only felt a *breeze*.
  vicky think: The sign says "back in five minutes." The sign has a birthday.
  walker worried: My cousin went looking for him. My cousin transferred.
  tony cringe: And we are *not* going to talk about what happened in there. Right? Right.
  colin cringe: After what happened in that office, I would not be in it either.
@cast chris:cringe
chris cringe: We don't discuss what happened in the office.
> Nobody ever discusses what happened in the office.
@cast colin:worried
@if me === 'colin'
  ~colin blush: Lord, he cleaned his glasses. I wrote eleven poems about that last week. One of them *won a prize*.
  ~colin worried: Focus. You have a batch on. In the storage closet. Which is a storage closet.
  > You have a side project. It is blue. It is sort of a felony. You were supposed to be thinking about *purity*.
  > Instead, all semester, you have been stirring it and thinking about Chris.
@else
  > At the end of the bench, Colin is humming. His hood is glowing. Hoods do not usually glow.
  @by
    graydon deadpan: Your thing is blue.
    justin worried: Hey man, is yours supposed to be blue? Mine is supposed to be white. We are doing the same lab.
    vicky smug: Colin. Why is it blue. Can I have some.
    walker concerned: Partner, I don't mean to pry. But that flask is humming "Unchained Melody."
    tony shock: Bro, that is the exact color of my cousin's jet ski.
  colin panic: It's for a *different* class.
$ f.met = 1
? Something in the air smells like honeysuckle and bad decisions. What do you do?
  - Lean in and sniff | wafting is for cowards
    $ charm += 5; chaos += 6
    me sparkle: Oh. Oh, that smells like *summer*.
  - Read the lab manual | page 4 says "do not sniff"
    $ gpa += 6
    me think: "If the solution begins to sing, leave the building." Huh. That's oddly specific.
  - Ask Chris a question you already know the answer to | flirting, technically
    $ heart += 4
    me smile: Chris, which one is the beaker?
    @cast chris:smile me
    chris smile: ...This one. That's a great question. It's week eleven.
@goto p_boom

== p_boom
@bg lab
@music tense
@place SCL, 2:17 PM
@cast colin:worried
> It starts with a small sound. The sound is *"plip."*
colin panic: Hm. That's not a sound it makes.
@if me === 'colin'
  > The batch is awake. It has absorbed a semester of longing, forty sonnets, and one photo of a man in plaid.
  ? The flask is shaking. It is also, somehow, blushing.
    - Turn down the heat | sensible
      $ lab += 5
      colin think: Easy, now. Easy. I turned it down. Why is it going *up*?
      > You have turned the knob on the wrong plate. That one is somebody's soup.
    - Recite something soothing | it responds to verse
      $ poetry += 1; chaos += 5
      colin soft: "Hush, little crystal, don't you cry..."
      > It loves this. It loves this *far* too much.
    - Stand in front of it, casually | nothing to see
      $ charm += 5
      colin smirk: Afternoon, everybody. Isn't it a nice day to look at *that* wall?
@else
  ? The flask is shaking. It is also, somehow, blushing.
    - Tell Chris | snitch, but a safe one
      $ gpa += 4; heart += 2
      me worried: Chris? Colin's flask has a pulse.
    - Take a picture | for the group chat
      $ extras += 5
      me smile: Everyone say *plip*.
    - Lift up the hood sash to get a better look | the one thing you may never do
      $ chaos += 8; lab += 3
      me sparkle: *Whoa.*
@cast chris:shock
chris panic: Everybody BACK! Sash down! SASH D...
@fx flash
@fx shake
@bg lab.blown
@sfx boom
@later BOOM.
@music chaos
@fx crystals
> A wave of warm blue mist rolls across the third floor of the Sterling Chemistry Laboratory.
> It smells like honeysuckle. It tastes like a crush. It gets into *everyone*.
@cast chris:deadpan
> Everyone except Chris, who is wearing his goggles, his gloves, his coat, a face shield, and a second coat.
chris deadpan: This is *why* we have a dress code.
@cast graydon:obsessed walker:obsessed justin:obsessed chris:worried vicky:obsessed tony:obsessed colin:blush
> The mist clears. Slowly, five heads turn toward the TA. Their pupils are heart-shaped. That is not a metaphor.
graydon love: Whoa. Chris. You're like... fine.
> Coming from {me === 'graydon' ? 'you' : 'him'}, this is a marriage proposal.
justin love (heart): Chris, I have carried a lot of people. I have never wanted to carry anyone *home*.
vicky love: Chris. I took your wallet. I'm giving it back. I have never given anything *back*.
walker love: Sir, I would like to ask your father, your mother, and your county for your hand.
tony love: Chris. Papi. I will sell the boat.
@some 1
  graydon deadpan: You don't have a boat.
  justin happy: You don't have a boat, Tony!
  vicky deadpan: He says this about the boat he does not have.
@if me === 'colin'
  > Everyone is looking at Chris exactly the way you have looked at Chris since September.
  ~colin shock: Wait. It got all of them. It did not do a thing to *me*. I feel... precisely the same as I did at lunch.
  ~colin worried: Because I was already there. Oh no. Oh, I got my *feelings* in the *product*.
  $ f.knows = 1
@else
  > You look at Chris. The fluorescent light hits his glasses. There are *violins*. Where are there violins?
  @by
    graydon love: Okay. So this is a thing now.
    justin love: My heart is doing the wave. The WHOLE stadium.
    vicky love: I have to have him. Not in my pocket. In my *life*.
    walker love: Mama was right. It does feel just like a tornado siren.
    tony love: I am going to need a nicer shirt. I am going to need a *louder* shirt.
  > Colin, oddly, looks exactly the same as he did this morning. He is also the only one holding a flask behind his back.
$ heart += 5
? Your first words to the love of your life:
  - "Your safety protocols are so beautiful." | true
    $ charm += 4; lab += 3; heart += 3
    chris blush: Thank... thank you. Nobody ever says that.
  - "Marry me." | bold
    $ charm += 6; chaos += 4
    chris shock: It's 2:19!
  - Faint. Gracefully. | a classic for a reason
    $ looks += 6; heart += 1
    > You faint directly onto {me === 'walker' ? 'Tony' : 'Walker'}, who was also fainting. He apologizes *on the way down*.
    chris panic: I'm going to need more ice packs!
  - [if me === 'colin'] "I can explain." | do not explain
    $ heart += 3; f.honest = 1
    chris worried: Explain what?
    colin panic: ...How pretty you are.
    chris blush: Oh!
@cast sterling:angry chris:panic
@music tense
> The door opens. It does not dare squeak.
sterling angry: What. Is that. *Smell.*
> This is Professor Sterling. She runs the course. She once made a fire alarm apologize.
chris panic: Professor! There was a small accident! I'm fine, the hoods are fine, everyone is just a little bit... in love with me!
sterling deadpan: How little.
@cast sterling:deadpan justin:love chris:cringe tony:love
tony love: I have named our children.
sterling dead: Hands. To. Yourselves. *All* of you. I have run this lab for twenty-six years without one Title IX report, and I will not start on a *Monday*.
> She blows a whistle. You did not know a whistle could be disappointed.
@goto p_rules

== p_rules
@bg quad.dusk
@music class
@place Outside SCL
@cast chris:tired
> By 5 PM, Chris has received four bouquets, two proposals, and a live lobster.
chris worried: Okay. Okay, okay. Health Services says it isn't toxic, it can't be reversed, and they would like me to "stop bringing them people."
> He sits on a bench. Six people sit on the same bench. It is a three-person bench.
@cast graydon:love justin:love vicky:love chris:cringe walker:love tony:love colin:love
@some 2
  justin love: He sat down so *well*.
  walker love: I'd fight that bench.
  graydon blush: I like how he, like. Breathes.
  tony love: Look at that posture. Look at that *terrible* posture.
  vicky love: I have his scarf. I don't know how. I was not near him.
  colin love: "He sat, and all the evening learned to sit..."
chris panic: PLEASE. I can't date all of you! I can't date *any* of you! I'm your TA until finals!
chris think: ...But I also can't have six people following me into the dentist again.
> And then he gets a look. It is the look of a man who has remembered that he owns a laminator.
@cast chris:sparkle
chris sparkle: What if there was a *rubric?*
@music fancy
@fx confetti
@card THE RUBRIC | Laminated. Double-sided. Legally meaningless.
> The rules are simple. Between now and finals, there will be *five rounds*.
chris happy (papers): Lab Practical! Open Mic! Tap Night! The Game! The Formal! I'll grade you on GPA, looks, brawn, poetry, extracurriculars, lab technique, and charm!
chris smile: And after final grades are in, when I am *legally nobody's TA*, whoever has the most hearts can take me out to dinner.
@cast graydon:sparkle justin:sparkle vicky:sparkle walker:sparkle tony:sparkle colin:sparkle
> Six pairs of heart-shaped pupils dilate.
@if me === 'colin'
  colin soft: And after dinner?
@else
  me soft: And after dinner?
@cast chris:blush
chris soft: I mean... I've always wanted a little cabin. Up on West Rock. With somebody. Forever, I guess? If the dinner goes *well*.
> It is now a blood sport.
@some 3
  graydon smirk: Cool. I'm gonna win that.
  justin sparkle (cheer): I'm going to win so *supportively!*
  vicky smug: I rolled for it. I got a twelve. It is a twelve-sided die.
  walker smile: May the best man win. Or Vicky. It will be me. God bless.
  tony wink: I already told my mom I won.
  colin smirk: Y'all are precious. I brought *seersucker.*
@cast sterling:deadpan chris:smile
sterling deadpan: I have read the rubric. It is well formatted. I hate it. I will be watching from the *bushes*.
@cast me:smirk
@by
  colin blush: Five rounds. I have been practicing for this since September and I did not even know there was a test.
  graydon deadpan: Guess I'm trying now. Gross.
  justin happy: Okay! Time to get *undeniable!*
  vicky smile: Good. A list. I love a list. I have already taken the list.
  walker happy: Alright, then. Let's go to work.
  tony smug: I need a gym, a haircut, and a poem. In that order. Actually, haircut first.
> You have three free periods before Round 1. Spend them on becoming a catch.
@free 3
@goto r1

== r1
@bg lab
@music tense
@wear all base
@wear chris coat
@place SCL
@card ROUND ONE | The Lab Practical
@cast graydon:neutral justin:happy vicky:smug chris:smile walker:smile tony:cringe colin:smirk
chris happy: Welcome to Round 1! The task is a titration! Stop at the faintest possible pink! I want it pink like a *secret*, not pink like a *flamingo*.
@some 2
  tony worried: What if I'm more of a flamingo guy.
  graydon deadpan: I'll just stop when it feels right.
  walker think: Same as pouring a beer for a pastor.
  vicky smug: My hands do not shake. They only *take*.
  justin worried: I put too much in already. I was waving at somebody.
  colin smirk: Pink like a secret. He is doing poetry at me. In front of everyone.
@game titrate round=1 stat=lab level=2 | The Titration | Hold to drip. Let go to stop. Press DONE at the faintest pink. Pinker is NOT better.
  @great
    @cast chris:love me:smug
    chris love: Look at that. That's barely pink at all. That's just a *rumor* of pink.
    > He holds your flask up to the light. He is a little bit out of breath.
  @ok
    @cast chris:smile me:smile
    chris smile: That's... pink! It's a confident pink. It's a pink with a job.
  @bad
    @cast chris:shock me:cringe
    chris shock: That's magenta. That is *Barbie's lawyer*.
    me cringe: I wanted you to be able to see it from far away.
@round lab gpa | Round 1: The Practical
@if f.pl === 1
  @cast chris:happy me:sparkle
  chris happy: First place! You get a sticker! It's a little flask, and it says "Solution!"
  > You put the sticker on your heart. You will be buried with this sticker.
@elif f.pl <= 3
  @cast chris:smile me:smirk
  chris smile: Really solid work! {nm(f.first)} was just a tiny bit... tinier.
@else
  @cast chris:soft me:sad
  chris soft: Hey, it's only one round. And nobody was *seriously* hurt.
  @if me === 'tony'
    > Behind him, your bench is on fire. You fan it. It looks like that's helping the *fire*.
  @else
    > Behind him, Tony's bench is on fire. He's fanning it. It looks like that's helping the fire.
@some 2
  vicky smug: Someone's burette is in my bag. Several someones.
  justin laugh: I spilled mine but the crowd LOVED it.
  graydon deadpan: Mine evaporated. I was talking.
  walker happy: I said grace over mine and it turned out just fine.
  tony laugh: Mine is orange! There is no orange in this lab! I *invented* that!
  colin soft: I got the endpoint by listening for the moment the flask fell in love.
@cast ghost:ghostly
@music night
> The lights flicker. The room goes cold. A large, shimmering figure drifts through the back wall in a striped leotard.
ghost ghostly: Has anyone... got a *spot*...
> He passes through a fume hood and is gone.
@cast graydon:shock vicky:shock chris:cringe
@some 1
  vicky shock: Was that... Professor *Flexner?*
  graydon shock: Okay, that was Flexner. I think he's dead? He looks great.
chris cringe: He does that. He's never in his office. He's in the *walls* sometimes.
@goto d1

== d1
@bg pm
@music romance
@place Pauli Murray Dining Hall
@wear chris base
@card WEEK TWO | Dinner at Pauli Murray. Chris gives each of you ninety seconds.
@cast chris:happy
> Pauli Murray Dining Hall. Dark wood. Big mosaic. Carved over the arches, it says USEFUL, DELICIOUS, LIVELY and CHRIS. Nobody remembers it saying Chris.
chris happy (nuggets): They have *nuggets* today!
> He is in his flannel. You have never seen him without the lab coat. Several people in line need to sit down.
@cast tony:love chris:smile walker:love
> Chris sets an egg timer. Everyone gets ninety seconds across the table from him. It is speed dating, but for one guy, and he has a tray.
@some 2
  tony wink: So. Chris. How do you feel about *boats?*
  walker soft: I pulled out your chair, sir. And then I pulled out everyone else's, so you'd have some peace.
  justin sparkle: What's your favorite song? I'll learn it. What's your second favorite? I'll learn *that!* NINETY SECONDS!
  vicky smug: Hold out your hand. Good. That is your watch. I am returning it. That is what love is.
  graydon deadpan: Hey. ... ... ... ... That's time. Good talk.
  colin soft: I had a dream you were the marsh, and I was the only heron.
@cast chris:soft me:blush
> *Ding.* Your turn. He looks up from his nuggets. There is a crumb on his chin. It is the best crumb.
? Ninety seconds. Go.
  - Ask about him | people forget to
    $ heart += 7; charm += 3
    me soft: How are you? Not the contest. *You.*
    chris shock: Me? I'm... huh. I'm tired. My landlord is a bat. Not a metaphor. I kind of miss *music*.
    chris blush: Nobody's asked me that since the explosion.
  - Impress him | résumé out, chin up
    $ extras += 5; heart += 4
    @by
      colin smirk: I am the only sophomore ever published in *The Quarterly Sigh*.
      graydon deadpan: I've been to every museum in New York and I didn't take a picture in any of them.
      justin happy: I know every bus driver in this city by name! Hi, Denise!
      vicky smug: I once held a pipette so still that a moth got married on it.
      walker smile: I can tell you what the weather's going to do by asking my knee.
      tony wink: Pitbull follows my aunt.
    chris smile: Wow. That's... I believe you!
  - Compete with the timer | eat a nugget in slow motion while holding eye contact
    $ looks += 4; chaos += 6; heart += 3
    > It takes the full ninety seconds. Nobody at the table breathes. A fork falls, somewhere, in slow motion too.
    chris blush: I have never seen a nugget *respected* like that.
  - [if me === 'colin'] Give him the poem | the one that won the prize
    $ heart += 9
    colin soft: It's called "Man Cleaning Glasses." It's about nobody.
    chris love: ..."The world goes soft, and only he can fix it." Colin, this is... who is this *about?*
    colin blush: Nobody. He's six foot something.
> *Ding.*
@cast gary:cry
@music night
> At the next table, a man in a sweater vest is eating soup with a fork.
gary cry: Don't mind me! Just reviewing for tomorrow's lecture!
> He is reviewing a custody agreement. There is a pink feather boa in his briefcase. He sees you see it.
gary worried: That's for... thermodynamics.
@cast gary:worried chris:concerned graydon:concerned walker:concerned
> Everybody knows about Professor Gary. Everybody loves Professor Gary. Nobody says a *word*.
walker soft: You have a blessed evening, Professor.
gary soft: You too, son. Do any of you know a good lawyer? Or a good... *salsa class?*
@chaos
@cast me:think
> Round 2 is the open mic. Three free periods. Spend them wisely, or at least attractively.
@free 3
@goto r2

== r2
@bg cafe
@music fancy
@place The Orange Side Coffeehouse
@wear all base
@wear chris base
@card ROUND TWO | Open Mic Night
@cast chris:smile
> The coffeehouse is full. There's a stool, a microphone, and a sign that says *POEMS ONLY. NO UKULELE. WE MEAN IT THIS TIME.*
chris soft: I love poems. I don't always get them. But I love when somebody *means* it.
> Behind you, five people immediately begin to mean it as hard as they can.
@cast walker:proud tony:smug justin:happy
@some 3
  walker soft (mic): "There once was a man from a lab. / His flannel was blue, and not drab. / I'd build him a porch, / I'd carry the torch, / I'd bring him a nice slice of crab." Thank y'all.
  tony proud (mic): This one is called "Chris (Remix)." *Dale.* That's the whole first verse.
  justin sparkle (mic): "When I say CHRIS, you say TALLIZE! CHRIS!" It isn't a poem, but it is a *movement!*
  graydon deadpan (mic): "Subway." ... "You weren't on it." ... That's it.
  vicky smug (mic): "I took a pen. I took a chair. / I took the moon. It wasn't there. / You only have to say the word, / and I will give you back the bird."
@if me !== 'colin'
  @cast colin:soft
  @music romance
  > Then Colin gets up. The espresso machine turns itself off out of respect.
  colin soft (mic): "I have loved you the way low tide loves the moon: / badly dressed, and all the way out."
  > A barista proposes to another barista. A dog outside begins to weep. Colin sits back down like it was *nothing*.
  @by
    graydon worried: Okay, well. That's annoying.
    justin cry: That was SO GOOD. I'm so MAD.
    vicky think: I'm taking that line. I don't care. It's in my bag.
    walker sad: I rhymed "lab" with "crab."
    tony shock: Bro did that with no *beat?*
@else
  @cast colin:smirk
  > You step up to the microphone. The room goes quiet. The espresso machine turns itself off out of respect.
  ~colin smirk: Every man has his one thing. Some men have *knots*.
@game poem round=1 stat=poetry | The Poem | Pick the words that finish each line. Choose the ones he will hear in his sleep.
  @great
    @cast chris:love me:blush
    @fx hearts
    @if me === 'colin'
      > You do not read the poem. You *release* it. A chandelier falls in love with a different chandelier.
    chris love: That was... can I have a copy of that? For grading. For *under my pillow*. For grading.
  @ok
    @cast chris:smile me:smile
    chris smile: I liked it! I liked the part in the middle! And that it had a part in the middle!
  @bad
    @cast chris:concerned me:cringe
    > There is a silence. Somewhere, very softly, somebody plays a ukulele. They're escorted out.
    chris soft: It was very... *brave*.
@round poetry charm | Round 2: Open Mic
@if f.pl === 1
  @cast chris:blush me:smug
  chris blush: First place. I'm, um. I need some air. You're using all of it.
@elif f.first === 'colin'
  @cast chris:love colin:blush
  > Chris is still staring at Colin. He has poured sugar into his own sleeve.
@else
  @cast chris:smile me:think
  chris smile: So close! {nm(f.first)} got me at the end there. Right in the couplet.
@cast sterling:deadpan
> From inside a potted fern, a whistle blows.
sterling deadpan: *Leave room for the Holy Spirit.*
@cast me:tired chris:soft
chris soft: Hey. So. There's a line on the rubric that says "Meet the Family." Next week is recess, and I sort of drew names.
chris blush: I got you. Can I... come home with you? To {city}?
> You black out for a second. When you come to, you're already holding plane tickets.
@goto home_$me
`);
