/* Act 2: Tap Night, the four paths, and The Game. */
STORY(`
== r3
@card ROUND THREE | Tap Night
@bg quad.night
@music tense
@place A courtyard, 11:58 PM
@wear chris base
@cast chris:sparkle
> At midnight, the secret societies come out to choose new members. You can tell they're secret by the robes, the torches and the *website*.
chris sparkle: This is my favorite round. It's extracurriculars! I also just really like capes.
> A bag goes over your head. It's a tote bag. It says "PUBLIC RADIO."
@bg tomb
@later Somewhere under Prospect Street.
@place The Tomb
@wear all robe
@cast elder:neutral
> When the bag comes off, you're in a tomb. There are candles and skulls. There's a hooded figure eight feet tall, holding a red stapler. Nobody explains the stapler.
elder: WELCOME, INITIATES, TO THE ORDER OF THE PRECIPITATE. *IN SOLVENT VERITAS.*
@cast graydon:deadpan justin:sparkle elder walker:smile tony:cringe
@some 2
  graydon deadpan: Is there Wi-Fi in here.
  justin sparkle: I LOVE the robes! Do we keep the ROBES?
  tony worried: This robe's got no *waist*. Who's your tailor? Is he okay?
  walker smile: It's real nice to meet you, Mr. Precipitate. I brought a biscuit.
  vicky smug: I already took a skull. I have two skulls.
  colin smirk: We had one of these in Charleston. It was called *church*.
elder: SILENCE. WE HAVE KEPT THIS UNIVERSITY'S SECRETS FOR THREE HUNDRED YEARS. WHO BUILT THE TUNNELS. WHERE THE GOOD PRINTER IS. *WHAT HAPPENED IN FLEXNER'S OFFICE.*
@cast vicky:shock elder colin:shock
@if me === 'vicky'
  vicky shock: You KNOW? What happened in there?
@else
  me shock: You KNOW? What happened in there?
elder: WE KNOW. WE WISH WE DID NOT. BROTHER ALDOUS HAS NOT SPOKEN SINCE. HE ONLY DRAWS *THE LAMP*.
> In the corner, a hooded man holds up a drawing of a lamp. Everyone looks at the floor.
elder: YOUR TRIAL IS SIMPLE. CROSS THE HALL WITHOUT BEING SEEN. CHRIS IS AT THE OTHER END. HE HAS SNACKS.
@game sneak round=1 stat=extras level=2 | Cross the Tomb | Hold to walk. Let go when the Grand Precipitate looks at you.
  @great
    @cast elder:neutral me:smug chris:happy
    elder: WE DID NOT SEE YOU. WE DO NOT SEE YOU NOW. *MAGNIFICENT.*
    chris happy: You made it! I saved you the last cookie!
  @ok
    @cast elder:neutral me:cringe chris:smile
    elder: WE SAW YOU TWICE. ONCE YOU PRETENDED TO BE A *LAMP*. IT WAS IN POOR TASTE.
  @bad
    @cast elder:neutral me:dead chris:laugh
    elder: YOU WALKED DIRECTLY INTO ME.
    me cringe: Sorry. The robe's a little long.
@round extras gpa | Round 3: Tap Night
@if f.pl === 1
  elder: THE ORDER HAS CHOSEN. HERE IS YOUR STAPLER.
  > You're given a stapler. It's *warm*.
@else
  elder: {nm(f.first).toUpperCase()} HAS IMPRESSED THE ORDER. THE REST OF YOU MAY HAVE A *TOTE BAG.*
@cast me:think
@music night
> The party thins out. You're alone in the tomb for a minute, and a minute is a long time in a place like this.
> You notice four things.
> One: a formula carved into the wall. It's titled *UNDOING, THE*.
> Two: the Grand Precipitate, beckoning, with one very long finger.
> Three: a text from Chris. *"hey did u get home ok? the capes were so good"*
@if me === 'colin'
  > Four: a blue glow in your own pocket. You still have some crystals left. They're purring.
@else
  > Four: a key on the floor. The tag says "STORAGE CLOSET. JUST STORAGE. (C.G.)"
? This is going to matter. Which one do you follow?
  - The formula | THE SCIENCE PATH. Make an antidote. The truth, probably.
    $ path = 'science'
    @goto t1
  - Chris's text | THE LOVE PATH. Ignore everything else. Win this fairly.
    $ path = 'love'
    @goto l1
  - The long finger | THE SOCIETY PATH. Power, robes, consequences.
    $ path = 'society'
    @goto s1
  - The blue glow | THE BATCH TWO PATH. What if there was *more?*
    $ path = 'batch'
    @goto x1

== t1
@card THE SCIENCE PATH | Undoing, The
@bg lab.night
@music night
@place SCL, 2 AM
@wear all base
@if me === 'colin'
  @cast colin:worried
  colin worried: If I can cure them, then it's fair. Then whatever he feels at the end is *his*. And if he doesn't pick me... well. I'll write about it for sixty years.
  > It's the first responsible thing you've done all semester. It feels *awful*.
  @cast colin:worried vicky:deadpan
  vicky deadpan: You're making an antidote. I followed you. I also have your keys.
  colin shock: You don't want to stop me?
  vicky think: I want to know what I'd feel without it. That's just good science.
  $ f.pal = 'vicky'
@else
  @cast me:think colin:panic
  > You find Colin already there, in the dark, staring at a fume hood.
  me think: Colin. What was in the flask?
  colin panic: What flask? Which flask? That's not a flask, that's a *vase.*
  me deadpan: Colin.
  colin sad: ...My feelings. I was making something I shouldn't have been, and I kept *thinking* about him, and it got in the product. It's the worst thing I've ever done, and I once wore white in *October*.
  me shock: So the rest of us are... and you were just...
  colin blush: Since the syllabus.
  > You look at him for a while. Then you hand him a pair of goggles.
  $ f.pal = 'colin'; f.toldme = 1
> The formula on the wall is three hundred years old, and most of it is about *geese*. But the color is clear enough.
@game mix stat=lab level=2 | Undoing, The | Match the target color, drop by drop. Then press SERVE.
  @great
    $ f.anti = 2; heart += 4
    @cast me:proud
    > It goes perfectly clear. It smells like a clean window. You feel, for one second, *extremely normal*.
    me proud: That's it. That's the antidote.
  @ok
    $ f.anti = 1
    @cast me:smile
    > It's a little cloudy, and it's whispering, but it's *mostly* an antidote.
  @bad
    $ f.anti = 1; chaos += 6
    @cast me:cringe
    > You've invented a new kind of mayonnaise. Underneath the mayonnaise, there's about a teaspoon of antidote.
> You pour it into a nugget-sauce packet, because that's what you have. You write DO NOT EAT on it. It's now the most powerful object in Connecticut.
@cast ghost:ghostly
ghost ghostly: You're up late... good... *muscles grow at night*...
> A shimmering man does one single, perfect pull-up on the hood sash, and dissolves.
@cast me:tired
> There are three free periods before The Game. The antidote rides in your pocket.
@free 3
@goto r4

== l1
@card THE LOVE PATH | All in.
@bg quad.dusk
@music romance
@place Cross Campus
@wear all base
@cast me:love
> You text back. You write forty drafts. You send *"home safe! u looked good in a cape."* You throw your phone into a snowbank. You go get your phone.
@phone Chris (TA) 🥽
  chris: haha thank u
  chris: i felt like a bat
  chris: a cool one
  me: the coolest
  > Chris is typing...
  > Chris stopped typing.
  > Chris is typing...
  chris: gnight :)
@cast me:love
> A smiley face. With a *nose* it would have been too much. He knows what he's doing.
me think: Okay. No tricks. No robes. No chemistry. I'm just going to become *undeniable*.
@bg gym
@place Payne Whitney Gym, 6 AM
@cast ghost:ghostly me:shock
ghost ghostly: You there... the one with the heart... *I heard a heart...*
me shock: Professor Flexner? I've been to your office hours nine times!
ghost ghostly: Then we've both... never been there...
me worried: Sir, what *happened* in that office?
> The ghost looks into the middle distance. A dumbbell rolls away all by itself.
ghost sad: ...I will teach you to *lift*.
@game lift stat=brawn level=2 | Haunted Bench Press | Press when the marker is in the green. The ghost is spotting you. His hands go through the bar.
  @great
    $ heart += 5; looks += 5
    @cast ghost:cry me:proud
    ghost cry: Beautiful... you must carry on my work... never... go to... *your office*...
  @ok
    $ heart += 3; looks += 3
    @cast ghost:smile me:tired
    ghost ghostly: Fine form... weak lats... we begin again at *dawn*...
  @bad
    $ heart += 2
    @cast ghost:worried me:dead
    > The bar comes down. The ghost says "I've got it." The ghost does not have it.
@cast me:soft
> For two weeks you train, you read, and you learn which nugget sauce he likes. It's honey mustard. It was always going to be honey mustard.
$ charm += 4; gpa += 3
@free 3
@goto r4

== s1
@card THE SOCIETY PATH | It comes with a robe.
@bg tomb
@music tense
@place The Inner Tomb
@wear me robe
@cast elder:neutral me:worried
elder: YOU WISH TO WIN THE HEART OF THE ONE IN PLAID.
me think: Is this a love thing, or, like, an *organ* thing? I'd like to be clear.
elder: ...THE FIRST ONE.
> The Grand Precipitate opens a book. It's bound in blue leather. It *barks*, softly.
elder: THIS IS THE BOOK OF DAN. HE WHO READS FROM IT GAINS THE FAVOR OF THE FIRST BULLDOG, WHO SLEEPS BENEATH THE BOWL. STRENGTH. CLOUT. *EXCELLENT COAT.*
me sparkle: What's the catch?
elder: READ ONLY THE TOP HALF OF THE PAGE.
me think: What's on the bottom half?
elder: THE BOTTOM HALF.
> But first, the chant. It's seven hundred years old, which is odd, because the university isn't.
@game simon skin=ritual stat=extras level=2 | The Chant of Dan | Watch the order. Repeat the order. Do not ask about the ham.
  @great
    $ f.robe = 2; heart += 4; chaos += 8; looks += 5; brawn += 5
    @cast elder:neutral me:smug
    elder: FLAWLESS. EVEN THE HAM.
    > Something under the city rolls over in its sleep. Your hair looks *incredible*.
  @ok
    $ f.robe = 1; chaos += 8; looks += 3; brawn += 3
    @cast elder:neutral me:smile
    elder: YOU FORGOT THE HAM. HE WILL REMEMBER THAT.
  @bad
    $ f.robe = 1; chaos += 12
    @cast elder:neutral me:cringe
    > You've accidentally ordered a pizza in Latin. It arrives. It's *cold*. It's been traveling for a very long time.
@wear me base
@cast me:smirk
> You walk out of the tomb taller. Doors open for you. A squirrel gives you its seat.
> You have the page folded in your pocket. The bottom half is *warm*.
@free 3
@goto r4

== x1
@card THE BATCH TWO PATH | What if there was more?
@bg shed
@music chaos
@place The Storage Closet
@wear all base
@if me === 'colin'
  @wear me cook
  @cast colin:worried
  colin worried: Just one more. A small one. For *courage*.
  > You put on the yellow suit. You put on the goggles. You put on a record. It's bluegrass.
@else
  @cast me:shock
  > So this is what's in the storage closet. It isn't storage.
  > There's a yellow suit, a corkboard about Chris, and a flask the size of a toddler with a little pink heart floating in the middle.
  @cast me:shock colin:panic
  colin panic: I can explain! It's a... it's a *lava lamp*. It's a lava lamp I made. From scratch. In a hood.
  me think: You cooked this, and you put your *feelings* in it.
  colin cringe: Would you believe a *little* bit of feelings?
  me smirk: Could you make more?
  colin shock: ...I beg your pardon?
  $ f.toldme = 1
> The flask gurgles. It's happy to see you. It's *always* happy to see you. That should have been a warning.
> Every scoop makes you smarter, prettier and stronger. Every scoop also makes the walls breathe a little.
@game push skin=cook stat=charm level=2 | Batch Two | Add scoops for power. Stop before it blows. You can stop. You could stop any time.
  @great
    $ f.batch = 2; chaos += 14; looks += 8; brawn += 8; gpa += 6; heart += 5
    @fx crystals
    @cast me:sparkle
    me sparkle: I can see *every* electron. They're all waving.
  @ok
    $ f.batch = 1; chaos += 12; looks += 5; brawn += 4; heart += 3
    @cast me:smirk
    > You stop at a reasonable amount, which for this substance is *none*, but still.
  @bad
    $ f.batch = 1; chaos += 20
    @fx flash
    @fx shake
    @cast me:dead
    > Your eyebrows are now on the ceiling. They look good up there.
> There's a lot left over. It's in a jug. The jug has a smiley face on it. You didn't draw that.
@wear me base
@free 3
@goto r4

== r4
@card ROUND FOUR | The Game. Yale vs. Harvard. Everyone vs. everyone.
@bg bowl
@music chaos
@place The Yale Bowl
@wear all base
@wear chris base
@wear colin mountain
@cast chris:happy
> Fifty thousand people. A wind that's personally mad at you. Chris is in Section 9, holding a foam finger and shivering in a very *protectable* way.
chris happy: I don't really understand football! But I love it when they all *hug!*
@cast graydon:tired justin:sparkle chris:smile walker:smile tony:cringe
@some 3
  justin sparkle (cheer): I've got two people on my shoulders and I'm looking for a THIRD!
  tony tired: I can't feel my face. I can't feel my *shirt*. Why do people live here.
  graydon deadpan: Which one's the football.
  walker happy: Y'all call this wind?
  vicky smug: I have the other team's whistle. I've got the other team's *playbook*. I have the other team's *bus*.
  colin wink: I dressed for it.
@if me !== 'colin'
  @cast colin:wink chris:blush
  > Colin did dress for it. Black puffer, green fleece, patterned headband. He looks like an ad for a mountain. The mountain is *flattered*.
  chris blush: Wow. Um. Is it hot out here? It's nineteen degrees.
@else
  @cast colin:wink chris:blush
  > You dressed for it. Black puffer, green fleece, patterned headband. A cameraman drops his camera. You're on the big screen. The *other team* claps.
  chris blush: Wow. Um. Is it hot out here? It's nineteen degrees.
> At halftime, there's a tradition. It's a tug-of-war across the fifty-yard line, over a pit of cold chili. Nobody remembers why.
@cast rival:smug me:proud
> Chris drew the brackets. In the final, it's you and *{nm(rival)}*.
@by
  colin smirk: No hard feelings. I'd like you to have a *soft* landing.
  graydon deadpan: I'm gonna be so chill about this. *GRAAAAH.*
  justin happy: I love you! I'm going to put you in the CHILI!
  vicky smug: My hands don't let go. It's medical.
  walker smile: I used to do this with a *calf*. You're about the same size.
  tony angry: I'm so cold that I've become *powerful*.
@game mash round=1 stat=brawn level=2 vs=rival | Tug-of-War Over Chili | Tap (or mash the space bar) as fast as you can. Do not end up in the chili.
  @great
    @cast me:proud chris:love
    @sfx win
    > SPLASH. The band plays. {nm(rival)} waves from the chili. There's a bean on {his(rival)} forehead. Fifty thousand people chant your name, and one of them is *Chris*.
  @ok
    @cast me:tired chris:happy
    > It ends in a tie, meaning everybody falls in the chili. It's warm, at least. It's the warmest you've been all day.
  @bad
    @cast me:dead chris:laugh
    > You're in the chili. A small boy asks for your autograph. He wants it in chili.
@round brawn looks | Round 4: The Game
@if f.pl === 1
  chris love: You're so STRONG! And you smell like *cumin!*
@else
  chris smile: {nm(f.first)} got first this time! You got the *chili*, though. That's sort of a prize.
@cast dan:neutral
@music tense
@fx shake
> The ground shakes. It's just the crowd. Probably.
> For a second, the old stuffed bulldog in the trophy case downtown opens *one eye*.
@cast sterling:deadpan
sterling deadpan: Everyone huddling for warmth will huddle *shoulder to shoulder*. Not cheek to cheek. I have a *ruler*.
@goto m1

== m1
@card THE ALL-NIGHTER | Problem Set 9 is due at 8 AM. It has parts (a) through (w).
@bg stacks
@music night
@place Bass Library, 3:07 AM
@wear all home
@cast graydon:tired justin:tired vicky:tired walker:tired tony:tired colin:tired
> There's a truce. It's in writing. It's on a *napkin*. For one night only, all six of you are on the same side, and the other side is part (q).
justin tired: Okay! Energy check! Woo! Did that come out? I didn't hear it come out.
walker tired: I've read this sentence so many times that it's started reading *me*.
tony dead: I drank nine cafecitos. I'm asleep AND I'm vibrating.
vicky deadpan: I stole the answer key. It just says "GOOD LUCK :)" in Chris's handwriting. I'm keeping it anyway.
> Heads are starting to drop. If anybody falls asleep now, they're gone until *March*.
@game whack skin=sleep stat=gpa level=2 | Nobody Sleeps | Tap anybody who's nodding off. Leave the ones who are actually studying alone.
  @great
    $ extras += 5; heart += 3
    @cast walker:happy me:proud justin:happy
    > Part (w), done, at 5:40 AM. You all scream. A librarian who's been asleep since the *eighties* sits up and says "shh."
  @ok
    $ extras += 3
    @cast walker:smile me:tired tony:dead justin:dead
    > You lost {me === 'tony' ? 'Justin' : 'Tony'} at part (r). You put a scarf over him. He's still humming.
  @bad
    $ chaos += 5
    @cast graydon:dead me:dead justin:dead
    > Everyone's asleep. You've written "THE CARBON IS SAD" for all twenty-three parts. It's worth *four points*.
@cast graydon:soft vicky:soft justin:soft walker:soft tony:soft colin:soft
> It gets to that hour when people say true things. Somebody asks it. *Why him?*
@some 3
  graydon soft: He never fills up the quiet. Everyone always fills up the quiet.
  justin soft: He laughed at a joke that I didn't even say loud. I said it *small*. He still heard it.
  vicky soft: He leaves his stuff out around me. He *knows*. He leaves it out anyway.
  walker soft: He holds the door for folks who are real far away. Then he just stands there. He commits to it.
  tony soft: I told him the boat story, and he asked what the boat's *name* was. Nobody ever asks its name.
  colin soft: He says "any questions?" like he really hopes there'll be one.
@by
  colin blush: I'd tell y'all why, but it's a hundred and twelve pages, and the *index* isn't finished.
  graydon blush: He's just, like. Kind to the glassware. I don't know. Shut up.
  justin blush: When he looks at you, it's like there's nobody else at the concert.
  vicky blush: He's the only thing I ever wanted that I couldn't fit in a *bag*.
  walker blush: I'd trust him with the good flashlight.
  tony blush: He makes me want to have a boat for *real*.
> Nobody makes a joke. It's a pretty big deal that nobody makes a joke.
@cast vicky:think graydon:deadpan tony:worried
tony worried: ...So does anybody *actually* know what happened in Flexner's office?
graydon deadpan: Two people went in with a lamp. Three people came out.
vicky shock: I heard it was *one* person and *three lamps*.
> Everyone gets very interested in part (s).
@cast rival:dead me:think
> By dawn everybody's out cold except for you. {nm(rival)} is asleep on {his(rival)} finished problem set. It's a *perfect* problem set. It's just lying there, under {his(rival)} cheek.
? {nm(rival)} is your biggest competition. Nobody's watching.
  - Tuck {him(rival)} in and hand in both | the high road. It's got a nice view
    $ heart += 7; charm += 3; chaos -= 5
    > Chris finds them both in his mailbox at 7:58. There's a note: "{nm(rival)} did great. {He(rival)} was just tired." Chris reads the note four times.
  - Change every "R" to an "S" | evil. Elegant. Stereochemically *devastating*
    $ riv[rival].heart = Math.max(0, riv[rival].heart - 12); chaos += 9; gpa += 3
    > Every molecule is now its own evil twin. You feel terrible. You also feel *great*.
  - Draw a mustache on {him(rival)} | a compromise
    $ riv[rival].heart = Math.max(0, riv[rival].heart - 4); looks += 4; heart += 2
    > It's a really good mustache. {He(rival)} wears it to class and gets *three compliments*.
@wear all base
@if path === 'science'
  @goto t2
@elif path === 'society'
  @goto s2
@elif path === 'batch'
  @goto x2
@else
  @goto l2

== t2
@bg lab
@music tense
@place SCL, after hours
@wear all base
@wear chris coat
@card CLINICAL TRIAL | n = 1
@cast me:think rival:love
> You need a test subject. {nm(rival)} is right there, kissing a photo of Chris on a *parking permit*.
me think: Hey. Do you want a nugget? It's got a very special sauce.
rival love: Is it from *Chris?*
me cringe: It's... adjacent to Chris.
> {nm(rival)} eats the nugget. The hearts go out of {his(rival)} eyes like somebody blew out a candle.
@cast rival:deadpan me:shock
rival deadpan: Huh. What have I been doing? What *month* is it? Why do I own *nine* flannel shirts?
me sparkle: It works! You don't love him anymore!
rival think: No. I guess I don't. That's wild. I feel completely...
@cast rival:deadpan chris:smile me:shock
chris smile: Oh, hey, guys! I made cocoa. I put the little marshmallows in the shape of a *hexagon!*
> There's a very long pause.
@cast rival:blush chris:smile me:shock
rival blush: ...Oh, no.
me shock: Did it wear off?
rival soft: No. It's still working. That's just *him*.
> You write in your notebook: "RESULTS: INCONCLUSIVE. HE MADE THE HEXAGON."
$ f.trial = 1; lab += 4; heart += 4
? You have enough antidote for everybody. What do you do with it?
  - Give it to the whole class, right now | ends the contest. Ends the game, too.
    @goto e_neutral
  - Hold on to it until finals | it might come in handy
    $ gpa += 4
    me think: Not yet. There's one more thing I want to *ask* them all first.
  - Drink it yourself | find out what's real
    $ heart += 8; chaos -= 10; f.sober = 1
    @cast me:shock
    > You drink some. The violins stop. The world goes quiet, and flat, and extremely clear.
    > You look through the hood glass. He's labeling the waste container. He's drawn a little *frowny face* on it.
    @cast me:love
    me soft: ...Yep. Okay. That's still there.
@if f.sober && me === 'colin'
  > For you, of course, nothing changed at all. You kind of figured.
@goto date_$me

== l2
@bg pm
@music romance
@place Pauli Murray Dining Hall
@wear all base
@wear chris base
@card THE GRAND GESTURE | Lunch rush. Six hundred witnesses.
@cast me:worried justin:sparkle
> You've got a plan. You've got a boom box. You have, against everyone's advice, a *flash mob*.
@if me === 'justin'
  justin sparkle: This is the best idea I've ever had, and I once put a couch in a *tree*.
@else
  justin sparkle: You asked me to help you win him over, and I'm ALSO trying to win him over, and I said YES! That's how much I love a flash mob!
@cast chris:smile me:worried
> Chris is in line. He's looking at the nuggets like they're an old friend.
> The music starts. Two hundred people put down their forks at the same time.
@game simon skin=mob stat=charm level=3 | Flash Mob | Watch the moves. Repeat the moves. Two hundred people are copying you.
  @great
    $ heart += 12; looks += 4
    @fx confetti
    @cast chris:cry me:sparkle
    chris cry: Is this for ME? Is that the *grill guy?* ARE THOSE MY PARENTS?
    > It ends with the whole dining hall spelling out LIKES YOU in lunch trays. The Y is upside down. It's perfect.
  @ok
    $ heart += 8
    @cast chris:laugh me:blush
    > You go left when everybody else goes right. You meet a tray of pudding at high speed. He laughs so hard that he has to hold on to a *pillar*.
  @bad
    $ heart += 5
    @cast chris:shock me:dead
    > Two hundred people follow your mistake with total commitment. The salad bar is *gone*.
    chris laugh: That was the worst thing I've ever seen! Nobody's ever ruined *lunch* for me before!
@cast sterling:angry
sterling angry: WHO approved this? Who ORGANIZED two hundred undergraduates in FOUR DAYS? ...And why aren't they in my *study section?*
@cast chris:soft me:soft
? It's quiet again. He's got pudding on his sleeve. So do you.
  - "I'd do it again tomorrow." | you would
    $ heart += 5; chaos += 3
    chris blush: Please don't. The salad bar has a *family*.
  - "Sorry. I just wanted you to know." | small and true
    $ heart += 8
    chris soft: I know. I've kind of known since the first nugget.
@goto date_$me

== s2
@bg bowl.dark
@music tense
@place The Yale Bowl, midnight
@wear me robe
@card THE WHOLE PAGE | Do not read the bottom half.
@cast elder:neutral me:worried
> The stadium's empty. The scoreboard says YALE 14, THEM 14, and then, underneath, *HELP*.
elder: READ THE TOP HALF, AND THE CONTEST IS YOURS. READ THE BOTTOM HALF, AND THE CONTEST IS *HIS*.
me think: His who?
> Beneath the fifty-yard line, something enormous sniffs.
> You unfold the page. The top half's about loyalty, courage and a nice firm handshake. The bottom half's in *red*.
? What do you read?
  - The top half. Only the top half. | like a grown-up
    $ extras += 10; brawn += 8; looks += 6; heart += 8; chaos += 6
    @cast me:sparkle elder:neutral
    me proud: "...and may his coat be glossy, and his jowls be proud. *Boola boola.* Amen."
    > Blue light pours up through the grass. You've never felt so well groomed. Your handshake could end a *war*.
    elder: WELL READ. TAKE THE ROBE. IT IS MACHINE WASHABLE.
    @goto date_$me
  - The whole page | nobody ever reads the whole page! (seriously, do not)
    @goto e_oldblue
  - Give the book back | there are other clubs
    $ gpa += 6; heart += 6; chaos -= 10
    @cast me:deadpan elder:neutral
    me deadpan: You know what? I'm good. I don't want a curse. I want a *boyfriend*.
    elder: ...THAT IS THE HEALTHIEST THING ANYONE HAS SAID HERE SINCE 1832.
    > The Grand Precipitate lowers the hood. It's Doug, from Dining Services.
    elder: PLEASE DO NOT TELL PEOPLE IT IS DOUG.
    @goto date_$me

== x2
@bg pm
@music chaos
@place Pauli Murray Dining Hall, the kitchen
@wear all base
@card THE PUNCH | Six gallons. Fruit flavored.
@cast me:worried
> You're standing in the dining hall with a jug of Batch Two. The jug has started *humming*. It's "Unchained Melody" again.
> In front of you is the lunch punch. It serves the whole college. It's red. It's *right there*.
~me think: If everybody loved Chris... would that be nice for Chris? People like being loved. That's just *math*.
@cast me:worried graydon:deadpan
@if me === 'graydon'
  ~graydon deadpan: This is the kind of thing people make documentaries about.
@else
  graydon deadpan: Whatever you're about to do, I didn't see it. But also, like. Don't.
? The ladle is in your hand. How did the ladle get in your hand?
  - Pour it ALL in the punch | EVERYONE should know this love. (this ends badly)
    @goto e_hug
  - Pour it down the drain | the responsible choice, sort of
    $ heart += 6; chaos -= 6; f.drain = 1
    @cast me:tired
    > You pour it out. It says "awww" on the way down.
    > Three days later, every fish in Long Island Sound is facing New Haven.
  - Put one tiny drop behind each ear | like perfume. Like *crime* perfume
    $ looks += 10; charm += 8; heart += 6; chaos += 12; f.keep = 1
    @cast me:smug
    > A vase wilts. A grandmother across the street fans herself. You're a *nine on the Mohs scale* of beauty.
  - [if me === 'colin'] Hide the jug back in the closet | nobody ever looks in there
    $ f.keep = 1; f.evidence = 1; chaos += 8
    colin worried: I'll deal with it after finals. That's what a closet is *for*.
@cast sterling:concerned
sterling concerned: What is that smell? It smells like honeysuckle and a *deposition*.
@goto date_$me
`);
