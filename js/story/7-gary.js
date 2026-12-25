/* Professor Gary's route: hearings, unprepared lectures, and a realization everybody else had years ago. */
STORY(`
== ga1
@card PROFESSOR GARY FENWICK | Just Gary. Please. Just Gary.
@bg lecture
@music class
@place Lecture hall, 9:59 AM
@cast gary:tired
> There's a love contest going on at this university. Gary isn't in it. Gary's got his *own thing*.
> Lecture 14 starts in one minute. He's got no notes. He hasn't got slides. He has a custody agreement, a banana, and a *pamphlet about jazzercise*.
gary worried: Okay, Gary. You've taught this class for eighteen years. You know this. It's the one with the... it's got *carbons* in it.
> Three hundred students open their laptops. It sounds like rain.
@game poem skin=lecture level=1 | Bluff the Lecture | You have prepared nothing. Pick the words that sound the most like a lecture.
  @great
    $ sparkle += 4; nerve += 8
    @cast gary:proud
    > They clap. They actually *clap*. A kid in the front row changes his major *to* chemistry.
    gary shock: I should not-prepare more often!
  @ok
    $ nerve += 2
    @cast gary:cringe
    > It holds together, like a chair made of *other chairs*.
  @bad
    $ nerve -= 10
    @cast gary:cry
    > You said "Diane" eleven times. It's in *everyone's notes*. It's going to be on the *test*.
@cast gary:worried walker:soft justin:soft
> Afterward, two of the students stop at his desk. They've got a casserole, a card, and very careful faces.
walker soft: That was a real good lecture, Professor. We just wanted to say you're doing *great*.
justin soft: So great! No reason! Love your *vibe!* No REASON!
gary worried: Thank you, boys. Is there... something on my face?
walker panic: No, sir.
justin panic: NOPE!
> There's glitter on his face. He went to a "networking event" on Saturday. It was called *Splash*.
> They know. The whole class knows. The whole class has a *group chat* about being supportive. It's called "GARY :)".
@goto ga2

== ga2
@card FAMILY COURT, 9 AM | Fenwick v. Fenwick v. The Honda
@bg court
@music tense
@wear gary court
@place New Haven Family Court
@cast judge:deadpan gary:worried diane:deadpan
judge deadpan: Mr. Fenwick, you were due here at nine. It's eleven-fifteen.
gary cringe: I was at the *other* court, Your Honor. I went to traffic court. I pled guilty. I don't even *have* a ticket.
> Across the aisle is Diane. She's calm. She's got a thermos. She's been *so nice* about this that it's kind of unbearable.
@cast gary:worried otis:happy beatrix:deadpan
otis happy: DAD! I LOST A TOOTH! IT'S IN MY *SHOE!*
beatrix deadpan: Hello, Father. I've prepared a *statement*.
> Otis, six. Size kids' 13 shoes, and they light up. He plays the triangle, and he plays it like he's *mad at it*.
> Beatrix, nine. She's writing a novel about a horse who's a detective. She's asked you to stop apologizing.
gary cry: I'm so sorry.
beatrix deadpan: *Dad.*
> Dinosaur Camp's already paid for. You sold your *cello*. Remember all of this. There *will* be a quiz.
@cast judge:deadpan gary:worried
"Diane's lawyer": Your Honor, I'd like to describe the *pancakes*.
@game sort skin=court level=2 stat=custody | Objection! | Swipe right to OBJECT to the lies. Swipe left to let the *true* ones go. Some of these are true, Gary.
  @great
    $ custody += 18
    @cast judge:soft gary:cry
    judge soft: Mr. Fenwick, you were a *bush?*
    gary cry: I was the BEST bush, Your Honor.
  @ok
    $ custody += 9
    @cast judge:deadpan gary:cringe
    judge deadpan: You've objected to the *weather*. But I'll allow it.
  @bad
    $ custody += 2
    @cast judge:angry gary:dead
    judge angry: Sir, that was a *compliment*. You objected to a *compliment*.
@cast diane:soft gary:tired
diane soft: You look tired, Gary. Are you eating?
gary worried: I had a banana.
diane soft: You know that you can tell me things. Right? *Any* thing.
> She looks at his shoes. They're new. They're *lavender*.
gary panic: They were on SALE.
diane smile: They're great shoes, honey.
@goto ga3

== ga3
@card THE REALIZATION | 11 PM. A bar he thought was a sports bar.
@bg bar
@music fancy
@wear gary base
@place Partners' in Lab
@cast gary:worried
> He walked in because the sign said LAB. He ordered a milk. He's been here for an hour. Everyone's been so *nice*.
gary think: What a friendly sports bar. I wonder who's playing.
"The TV": And that's another perfect score for the men's figure skating team!
gary love: *Go, sports.*
> A man sits down next to him. He's got golden hair to his waist, and lashes like two little *brooms*. He smells like a garden after it's forgiven you.
@cast gary:shock lysander:smile
lysander smile: Is this seat taken?
~gary shock: That's the most beautiful woman I've ever...
lysander wink: I'm Lysander.
~gary panic: That's a man. That's the most beautiful *man* I've ever...
~gary shock: ...
~gary shock: ...*Oh.*
@fx flash
@music night
@bg pink
@cast gary:shock
> Forty-eight years go past, very fast. The swim team. The *entire* swim team. The poster of the cowboy. "I just like his *hat*, Diane."
> The musical theater minor. The time he cried at a *cologne ad*.
gary cry: OH.
@bg bar
@music fancy
@cast gary:shock lysander:concerned
lysander concerned: Are you all right, darling?
gary panic: I think I'm GAY!
> He said it pretty loudly. The whole bar turns around.
"The whole bar": We know, sweetheart.
"The bartender": You've been coming here for two *years*, hon.
gary shock: I THOUGHT IT WAS A SPORTS BAR!
? What does he do with this information?
  - Call somebody | who do you even call?
    $ sparkle += 12; nerve += 5
    @cast gary:cry diane:smile
    gary cry: Diane? It's me. I've got to tell you something. I think I'm...
    diane soft: Gary. *Honey.* I was at our wedding. You cried at the *groomsmen*.
    gary shock: You KNEW?
    diane laugh: I'm so happy for you. Are you wearing the shoes?
  - Order something pink | commit to it
    $ sparkle += 14
    @cast gary:sparkle lysander:laugh
    > It's got an umbrella in it. It's got a *second* umbrella in it, for the *first* umbrella. It's the best thing he's ever tasted.
  - Go outside and scream | in a good way
    $ sparkle += 10; nerve += 12
    @bg quad.night
    @cast gary:happy
    gary happy (cheer): I'M GAY!
    "Every single window on campus": WE LOVE YOU, PROFESSOR GARY!
    gary shock: DID EVERYBODY KNOW?
    > There's a long, loving silence. Somebody throws down a *scarf*.
@goto ga4

== ga4
@card FIRST DATES | He's downloaded something. Beatrix set it up. She's *nine*. She has a spreadsheet.
@bg dorm
@music romance
@place Gary's temporary apartment (Lecture Hall 114, behind the podium)
@wear gary silk
@cast gary:worried beatrix:deadpan
beatrix deadpan: Your bio said "I am a man with a car." I've fixed it.
gary worried: What does it say now?
beatrix smug: "Chemist. Gentle. Was once a *bush*."
@game sort skin=dating level=2 stat=sparkle | Swipe | Swipe left for NO. Swipe right for OH MY. Watch out for the raccoons.
  @great
    $ sparkle += 14
    @cast gary:blush beatrix:smug
    > You've got four matches. Beatrix puts them in a *bracket*.
  @ok
    $ sparkle += 7
    @cast gary:cringe beatrix:deadpan
    beatrix deadpan: That one's a truck, Dad. You matched with the *truck*.
  @bad
    $ sparkle += 2
    @cast gary:dead beatrix:cringe
    > You have a date on Thursday with two raccoons in a blazer. They're *early*.
@bg cafe
@music romance
@later Three dates. One week.
@cast dominic:smirk gary:blush
> Dominic. Corset, fan, a laugh like a *chandelier falling down the stairs*. He reads your tea leaves. You ordered coffee.
dominic wink: It says here you've got gorgeous hands and *no* idea what you're doing.
gary love: That's exactly right.
@cast auguste:cry gary:cry
> Auguste. He's a retired figure skater. He cries when the bread comes. You cry because *he's* crying. The waiter joins in.
auguste cry: It's just that somebody *made* it, Gary. With their *hands*.
@cast percival:smile gary:love
> Percival. Kitten heels, a low, buttery voice, and a jar of apricot jam with your *name* on the label.
percival soft: I didn't know what to bring. So I made you a morning.
? His heart's going like a stir plate. Who does he call back?
  - Lysander, from the bar | the hair. The *garden*
    $ partner = 'lysander'; sparkle += 8
  - Dominic, with the fan | he'll never be bored again
    $ partner = 'dominic'; sparkle += 8
  - Auguste, the skater | someone to cry with
    $ partner = 'auguste'; sparkle += 8
  - Percival, with the jam | someone to eat *breakfast* with
    $ partner = 'percival'; sparkle += 8
@cast partner:blush gary:panic
gary panic: HELLO. WOULD YOU LIKE TO. HAVE A. *AGAIN?*
partner laugh: I'd love to have an *again*.
@game stare level=2 who=partner stat=sparkle | Gary's First Good Date | Hold to look into his eyes. Let go to look away. Stay in the pink. You're doing great, Gary.
  @great
    $ sparkle += 12
    @cast partner:adorer gary:adorel
    @fx hearts
    > He's forty-eight years old, and it's the first first kiss that ever felt like *one*.
  @ok
    $ sparkle += 7
    @cast partner:smile gary:blush
    > You bump noses. He says, "Try the other side." You try the other side. *Oh.*
  @bad
    $ sparkle += 3
    @cast partner:laugh gary:cringe
    > You panic, and explain *resonance* for forty minutes. He takes notes. He's *into it*.
@goto ga5

== ga5
@card THE RECITAL | 6 PM. It's on the board. It's got three exclamation points.
@bg lecture
@music tense
@wear gary base
@place Lecture hall, 5:15 PM
@cast gary:panic
> Lecture 15 runs until six. The recital's at six. It's across town. He has not, of course, prepared the *lecture*.
@game poem skin=lecture level=2 | Bluff It Faster | You have forty-five minutes of material to make up and a triangle solo to get to.
  @great
    $ nerve += 8; custody += 4
    > You finish a fifty-minute lecture in nine. It's the clearest thing you've ever said. Three hundred kids yell, "GO, GARY, GO!"
  @ok
    $ nerve += 2
    > You wrap it up with "and the rest is just *more of that*." Nobody minds. They're holding the door.
  @bad
    $ nerve -= 8
    > You wrote "LONE PAIR" on the board and had to go and stand in the *hallway* for a bit.
@bg quad.night
@music chaos
> You run. It's snowing. You've got lavender shoes, a borrowed bike and a bouquet that's *also* a cauliflower.
@game fall skin=gary level=2 stat=custody me=gary | Get to the Recital | Move left and right. Catch flowers and green lights. Avoid subpoenas, slush and *the Honda*.
  @great
    $ custody += 12
    @bg dorm
    @cast otis:sparkle gary:cry beatrix:smile diane:smile
    > You slide into the front row with four seconds left. He sees you. He lifts up the triangle. *Ting.*
    gary cry: That's my BOY!
    > It was one note. It's the best note there's *ever been*.
  @ok
    $ custody += 7
    @cast otis:happy gary:tired
    > You miss the first half, but the triangle is in the *second* half. You cry so hard that they ask you to be in it.
  @bad
    $ custody += 1
    @cast otis:sad gary:sad
    > You get there as they're stacking the chairs. Otis plays it again, just for you, in the parking lot. *Ting.*
    otis soft: It's okay, Dad. It's better outside.
@goto ga6

== ga6
@card FINAL HEARING | The right court this time.
@bg court
@music tense
@wear gary court
@cast judge:deadpan gary:worried diane:soft
judge deadpan: Mr. Fenwick, you're on time.
gary proud: I slept here, Your Honor!
judge concerned: I wish you hadn't said that.
@cast judge:deadpan beatrix:deadpan gary:worried
beatrix deadpan: Your Honor, I'd like to test the witness. I've got *questions*.
judge smile: ...I'll allow it.
@game quiz skin=kids level=2 stat=custody | How Well Do You Know Your Kids? | Beatrix wrote these herself. She will be grading in *pen*.
  @great
    $ custody += 30
    @cast beatrix:cry gary:soft otis:happy
    beatrix cry: That's... he got them all. He knows about the *horse*.
    otis happy: HE KNOWS MY SHOES!
  @ok
    $ custody += 16
    @cast beatrix:smile gary:cringe
    beatrix smile: A solid B. With *partial credit*. He taught me about partial credit.
  @bad
    $ custody += 3
    @cast beatrix:sad gary:cry
    beatrix sad: You said that I play the *tuba*, Dad.
@cast judge:deadpan gary:soft
judge deadpan: Mr. Fenwick, is there anything you'd like to tell this court?
? This is it. Lavender shoes. Deep breath.
  - "I'm a better dad now that I'm not pretending." | stand up straight. Well. *Stand up.*
    $ custody += 14; sparkle += 10
    gary soft: I spent a long time being nobody in particular. I was so busy hiding that I was late for *everything*. I'm not hiding now. I'll be on time. I'm going to be so *early*, Your Honor.
    @cast judge:cry gary:soft
    judge cry: ...I've got something in my *gavel*.
  - Perform a number | he brought a hat
    $ sparkle += 14; custody -= 8
    @cast judge:shock gary:sparkle
    > It's from *Cabaret*. He does *both parts*. The bailiff's doing the *lights*.
  - Object | to what? Just in general
    $ custody -= 10
    judge angry: It's YOUR TURN TO SPEAK, Mr. Fenwick!
    gary panic: OVERRULED!
@if custody >= 52
  @goto e_custody
@else
  @goto e_contempt

== e_custody
@bg court
@music ending
@cast judge:smile gary:cry diane:happy
judge smile: Joint custody. Every weekend, half the summer, and *both* recitals.
gary shock: There are TWO recitals?
judge deadpan: I'm in a *band*, Mr. Fenwick.
@bg bar
@music fancy
@wear gary silk
@cast beatrix:happy gary:happy partner:love otis:happy
> Sunday brunch. It's the sports bar. There still aren't any sports.
otis happy: DAD! THE NEW GUY HAS A *FAN!* CAN I HAVE A FAN? CAN I HAVE A *LAMP?*
gary panic: NOT A LAMP.
@if partner === 'percival'
  percival smile: I brought the jam.
@elif partner === 'auguste'
  auguste cry: It's just such a nice *table*, Gary.
@elif partner === 'dominic'
  dominic wink: Sit up, darling. The light *loves* you.
@else
  lysander soft: You've got a little syrup, right... there. No. I'll get it.
@cast graydon:smile justin:cry gary:shock walker:smile
> The door opens. It's his whole class. They've got a banner. It says "CONGRATULATIONS ON THE THING WE NEVER SAID ANYTHING ABOUT."
gary cry: You all KNEW?
justin cry: We're so PROUD OF YOU! We made *SHIRTS!*
graydon smile: It's on the syllabus, man.
> It *was* on the syllabus. Week nine. "Professor figures it out." He'd typed that himself. He'd thought that it was about *benzene*.
@ending custody

== e_contempt
@bg court
@music tense
@cast judge:angry gary:cringe
judge angry: Mr. Fenwick, you've cried on the evidence. You've hugged the *stenographer*. You called me "Mom" *twice*.
gary cry: You've just got such a strong *presence!*
judge deadpan: I'm holding you in contempt. With *affection*. Go home. Get some sleep. Come back in ninety days with a *lawyer* and a *lamp-free residence*.
@cast gary:sad diane:soft
diane soft: Hey. It's just ninety days. Come for dinner on Friday. The kids want pancakes, and Otis says yours are "funny."
gary cry: They ARE funny.
@bg bar
@music fancy
@wear gary silk
@cast gary:tired lysander:smile
lysander smile: You'll appeal.
gary sad: I don't know if I've got it in me.
lysander wink: Oh, darling. *I* find you very appealing.
> He laughs. He laughs so hard he gets milk on the silk. He's got ninety days, and *so* many good shoes.
@ending contempt
`);
