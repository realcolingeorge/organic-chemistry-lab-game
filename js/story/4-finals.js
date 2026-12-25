/* Act 3: the date, the formal, the final, the decision, and every student ending. */
STORY(`
== date_colin
@card THE DATE | One evening. No contest. Just him.
@bg westrock.dusk
@music romance
@place West Rock Ridge
@wear colin barn
@wear chris base
@cast colin:soft chris:soft
> The rubric allows one private date each. Most people picked restaurants. You brought him up *here*.
> The whole city's down there, with its lights coming on. The rock's gone red. You planned that. You called ahead to the *sun*.
chris soft: This is it. This is the place I was talking about. How did you know?
colin soft: You said it on a bench, the day of the accident. I wrote it down.
chris blush: You were listening? Everybody else was fighting a *lobster*.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast colin:adorer chris:adorel
    > Neither of you says anything for a whole minute. An owl leaves, to give you some *privacy*.
  @ok
    @cast colin:blush chris:blush
    > You both look away at the same time, and then look back at the same time, and then you both say "what?"
  @bad
    @cast colin:cringe chris:laugh
    chris laugh: You're squinting at me like I'm a *menu*.
> There's an old foundation up here, just four stones and a chimney. He stands in the middle of it.
chris smile: Kitchen would go here. And a porch. I'd want a really big porch.
? He's standing in a house that isn't there. You can already see it.
  - Step inside | wipe your feet
    $ heart += 9
    colin soft: Sorry I'm late, darling. Traffic on the ridge.
    chris blush: ...Dinner's almost ready. It's nuggets.
  - Tell him you haven't been honest | about something. Not what. Just *something*
    $ heart += 7; f.honest = (f.honest || 0) + 1
    colin worried: There's something I need to tell you, and I'm a coward, and I need until the end of finals.
    chris soft: Okay. I can wait. I'm really good at *waiting for things to crystallize*.
  - Give him your jacket | it has a sherpa lining
    $ heart += 7; looks += 4
    > He puts it on. It fits him. It fits him so well that you forget the name of your *state*.
@goto r5

== date_graydon
@card THE DATE | One evening. No contest. Just him.
@music night
@place Wooster Street, New Haven, 1 AM
@wear graydon home
@wear chris base
@bg cafe
@cast graydon:neutral chris:smile
> The line for pizza is two hours long. You didn't wait in it. You just stood near the door until somebody assumed you *owned the place*.
chris happy: How did you DO that?
graydon deadpan: Do what?
> It's a white clam pie. It's perfect. You say it's "fine." The chef sees your left eyebrow move, and he *weeps*.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast graydon:adorer chris:adorel
    > You look at him the way you've only ever looked at a *parking spot*.
  @ok
    @cast graydon:blush chris:blush
    > You glance. He glances. In your language, that's a sonnet.
  @bad
    @cast graydon:cringe chris:laugh
    chris laugh: Are you okay? Is there something *behind* me?
chris think: Can I tell you something? I kind of like that you're quiet. Everybody else is always *performing*.
? He's giving you an opening. It's the size of a barn.
  - "It takes me a while. I'm not bored. I'm careful." | whoa
    $ heart += 9
    chris love: ...Graydon. That was *thirteen words*. I counted. I'm going to need a minute.
  - Slide him the last slice | the ultimate act
    $ heart += 8
    > In New York, that's binding.
  - "You've got sauce on your face." | he does
    $ charm += 5; heart += 6
    > You wipe it off with your thumb. You both forget how to be alive. The *oven* blushes.
@goto r5

== date_justin
@card THE DATE | One evening. No contest. Just him.
@bg party
@music romance
@place A karaoke bar, on a Tuesday
@wear justin home
@wear chris base
@cast justin:happy chris:smile
> You booked the whole karaoke place. Then you did something you've *never done before*. You didn't invite anybody.
chris shock: It's just us?
justin worried: It's just us! Is that weird? It's really quiet. I can hear my own *jacket*.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast justin:adorer chris:adorel
    > There's no crowd and there's no cheering. It turns out you didn't need it. It turns out this is *louder*.
  @ok
    @cast justin:blush chris:laugh
    > You last about nine seconds, and then you high-five him by *reflex*.
  @bad
    @cast justin:cringe chris:laugh
    chris laugh: You're looking at me like there's a *jumbotron* on my forehead!
> The next song comes on. It's a slow one. There's only one microphone, and it isn't working.
? No crowd. One song.
  - Sing it quietly, just to him | no hands, no hype
    $ heart += 9; poetry += 4
    > You're not a very good singer. You've never let anyone *find out*. He closes his eyes and smiles through the entire thing.
  - Ask him to sing it to you | sit down, for once
    $ heart += 9
    chris worried: I only know the *periodic table* one.
    > It's the most beautiful periodic table you've ever heard. You cry at *manganese*.
  - Put him on your shoulders | it's how you say it
    $ brawn += 5; heart += 6
    > He hits the disco ball. He says it's fine. He says it's *so* fine. He's a little bit concussed, and very happy.
@goto r5

== date_vicky
@card THE DATE | One evening. No contest. Just him.
@bg stacks
@music romance
@place The rare books library, after closing
@wear vicky home
@wear chris base
@cast vicky:smug chris:worried
chris worried: Are we *allowed* to be in here?
vicky smug: The guard gave me his key.
chris worried: He gave it to you?
vicky think: He will feel that he did.
> A tower of old books glows in the dark. You don't touch a single one. It's the hardest thing you've ever done.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast vicky:adorer chris:adorel
    > You could take anything in this room. You're only looking at *him*. The books are a little offended.
  @ok
    @cast vicky:blush chris:blush
    > You blink first. You steal the blink *back*.
  @bad
    @cast vicky:cringe chris:laugh
    chris laugh: Are you looking at me, or at my *watch?*
    vicky cringe: ...It's a nice watch.
> You unhook an earring. It's the twelve-sider. You hold it out to him.
vicky soft: You roll it. I always roll it. *You* do it.
@cast vicky:soft chris:soft
> It bounces down the marble steps. It takes forever. It lands on *twelve*.
chris blush: You said I'd know. What twelve means.
? It's a twelve.
  - "It means I give you something, and I don't take it back." | hand him the earring
    $ heart += 10
    > You put it in his palm and close his fingers. It *sticks* a little. It was always going to stick a little.
  - "It means kiss me, dummy." | direct
    $ heart += 8; charm += 5; chaos += 3
    @fx hearts
    > An alarm goes off. It isn't a security alarm. It's Professor Sterling, in the *vents*.
  - "It means it's a loaded die." | honest
    $ heart += 8
    chris laugh: It's LOADED?
    vicky smug: It's been loaded since *September*.
@goto r5

== date_walker
@card THE DATE | One evening. No contest. Just him.
@bg quad.night
@music romance
@place East Rock Park, in the rain
@wear walker home
@wear chris base
@cast walker:worried chris:laugh
> You planned a picnic. You packed a quilt, a pie and a lantern. The sky took a look at all that and decided to *participate*.
walker worried: I checked my knee this morning, and it said *clear*. I'm real sorry. I'm going to have a word with it.
chris laugh: Walker, it's fine! It's just rain!
> You hold the quilt over the both of you with one arm. It's been an hour. You could do this until *spring*.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast walker:adorer chris:adorel
    > You've looked straight into a funnel cloud and felt calmer than *this*.
  @ok
    @cast walker:blush chris:blush
    walker blush: Pardon me. I was looking at you. I'll do it again in a minute, if that's all right.
  @bad
    @cast walker:cringe chris:laugh
    chris laugh: You look like you're trying to guess my *weight*.
    walker cringe: One sixty-two. Sorry. It's a county fair thing.
> The thunder rolls in. He scoots under your arm. It might be the thunder. It isn't the thunder.
? He's under your arm.
  - Tell him about the cabin you'd build | board by board
    $ heart += 9
    walker soft: White oak. Tin roof, so you'd hear this all night. And a cellar, with a shelf that's just for *pie*.
    chris love: ...You've already drawn it, haven't you?
    > You've already drawn it. It's in your *wallet*.
  - Say nothing. Hold up the quilt. | steady
    $ heart += 8; brawn += 4
    > Two hours. He falls asleep there. You don't wobble *once*.
  - Challenge the storm to a fight | for his honor
    $ chaos += 8; heart += 6
    walker angry (fist): YOU WANT TO RAIN ON HIM, YOU GO THROUGH *ME!*
    > The rain stops. The rain says *sorry*.
@goto r5

== date_tony
@card THE DATE | One evening. No contest. Just him.
@bg river
@music romance
@place Lighthouse Point, in the dead of winter
@wear tony home
@wear chris base
@cast tony:tired chris:happy
> You brought him to the beach. It's *a* beach. It's in Connecticut. It's nineteen degrees, and you're wearing linen, because you gave him your coat.
chris worried: Tony, your lips are blue.
tony wink: It's *fashion*.
> There's an old carousel here. It's closed for the season. But you know a guy. His name is Gus, and he's *so* happy that somebody called.
@game stare stat=heart level=2 | Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. Do not enter FELONY.
  @great
    @cast tony:adorer chris:adorel
    > You stop talking. It's the first time since 2004. Gus, up in the booth, *takes off his hat*.
  @ok
    @cast tony:blush chris:laugh
    > You wink. He winks back. He can't really wink. He does both eyes. You're *finished*.
  @bad
    @cast tony:cringe chris:laugh
    tony cringe: I'm not crying, my eyes are *freezing*. They're freezing SHUT, Chris.
> The carousel creaks around and around in the snow. He's on a painted horse. You're on a painted *fish*.
? You've got one move left, and it isn't a move.
  - "I'm loud because I'm scared nobody's listening." | wow, okay
    $ heart += 9
    chris soft: I'm listening. I've been listening. You said "boat" ninety-one times this semester. I *counted*.
  - Bet him a kiss that it snows at midnight | double or nothing
    $ charm += 6; heart += 7
    > It's already snowing. He takes the bet *anyway*.
    @fx hearts
  - Teach him the ventanita order | the sacred words
    $ heart += 7; extras += 3
    chris happy: *Un cafecito, por favor, mi amor!*
    tony love: You don't have to say "mi amor" to the... no. No, you know what? Keep that in.
@goto r5

== r5
@chaos
@card ROUND FIVE | The Orgo Formal(al)
@bg ball
@music fancy
@place Commons, after dark
@wear all formal
@wear colin tux
@wear chris tux
@cast chris:blush
> Chandeliers. Balloons. A banner with a chemistry pun that took a committee *six weeks*.
> Chris walks down the stairs in a tuxedo. Somebody screams. It might be the stairs.
@cast graydon:smug justin:sparkle vicky:smug chris:blush walker:love tony:proud colin:wink
@some 3
  graydon deadpan: I wore black.
  justin sparkle: Whose shoulders need a person? I'm in a SUIT and I'm READY!
  vicky smug: I came with nothing in my pockets. I'll be leaving with a *candelabra*.
  walker blush: You look like a church window, sir.
  tony proud: This is VELVET. In WINTER. I finally understand this place.
  colin wink: Evenin', Christopher. You clean up like a *miracle*.
@if me === 'colin'
  > You're in a tuxedo. A chandelier dims itself, to be polite. Two people who've never met you update their *wills*.
@else
  > Colin is in a tuxedo. A chandelier dims itself, to be polite. It's *unbelievably* annoying.
@cast sterling:deadpan
sterling deadpan: There will be twelve inches between all dancers. I have brought a *yardstick*. I've brought *several*.
@cast me:worried chris:smile
chris smile: This is the last round. Will you... do you want to dance?
@game dance round=1 stat=charm level=2 | The Last Dance | Hit each arrow as it crosses the line. Use the arrow keys, or tap the lanes.
  @great
    @cast me:love chris:love
    @fx hearts
    > You don't step on him once. You *dip* him. His glasses fog up. The band forgets it's a band, and just watches.
  @ok
    @cast me:happy chris:laugh
    > You step on his foot twice, and he says "thank you" both times.
  @bad
    @cast me:cringe chris:laugh
    > You take out a table, a cellist and an ice sculpture of *benzene*. He hasn't laughed this hard since the salad bar.
@round looks charm | Round 5: The Formal
@if f.pl === 1
  @cast chris:love me:sparkle
  chris love: First place. It wasn't... it wasn't very close.
@else
  @cast chris:soft me:soft
  chris soft: {nm(f.first)} took it. But I liked ours. I liked the part where you *hummed*.
@cast gary:love lysander:wink
> By the punch bowl, Professor Gary is dancing with a man who has hair down to his *waist*. Nobody says anything. Everybody's thrilled.
gary worried: We're just... discussing resonance!
lysander wink: He's *very* resonant.
@cast graydon:smile justin:cry walker:smile vicky:smile
@some 2
  graydon smile: Good for him.
  justin cry: I'm not saying ANYTHING! I'm just so HAPPY about whatever it ISN'T!
  walker soft: We won't say a word. We'll just clap a *little* louder.
  vicky soft: I put a boutonniere in his pocket. That's the first time I've ever gone *in* that direction.
> At midnight the music stops. Tomorrow is the final. You've got three free periods left. They're the *last* ones.
@free 3
@goto fin

== fin
@card THE FINAL | Organic Chemistry. 180 minutes. Bring a pencil and a next of kin.
@bg lecture
@music tense
@wear all base
@wear chris coat
@place Lecture hall
@cast gary:worried chris:smile
gary worried: Good morning. I've just been told that this is a final. I, too, am *surprised*.
chris happy: You've all got this! There's partial credit! There's always *partial credit!*
@if me === 'colin'
  ~colin soft: That's the most romantic thing anyone's ever said in this building.
@game quiz skin=orgo stat=gpa level=2 | The Orgo Final | Five questions. The clock is real. The chemistry is, unfortunately, also real.
  @great
    $ heart += 8
    @cast chris:love me:proud
    chris love: You got the *mechanism* right. You drew all the little arrows. They're so... *tidy*.
  @ok
    $ heart += 4
    @cast chris:smile me:tired
    chris smile: You passed! There's a smiley face on page six, and I don't think it's an *answer*, but I gave you a point!
  @bad
    $ heart += 1
    @cast chris:concerned me:dead
    chris soft: On question three you just drew a *horse*. It's a really good horse.
> Pencils down. It's over. You walk out into the cold, free, and smelling very faintly of *honeysuckle*.
@bg lab.night
@music tense
@place SCL, 9 PM
@cast me:worried
> You follow the smell to the storage closet. The door's glowing around the edges.
@cast me:shock colin:panic
@if me === 'colin'
  > The original batch has been in there all semester. It's been *growing*. It's got a little sweater on now. You don't know who gave it a sweater.
@else
  colin panic: It's the original batch! It's been growing all semester! I think it learned to *knit!*
> There's a dial. There's a scoop. There's a flask the size of a *Buick*, and it's asking, in a small voice, for one more.
? What do you do with the thing in the closet?
  - Turn it off and go find Chris | you have somewhere to be
    $ chaos -= 10; heart += 3
    @cast me:proud
    me proud: You had a good run, little guy. Go to sleep.
    > It says "okay." It says "tell him I said hi." It goes dark.
    @goto decide
  - "One more scoop." | it's asking so nicely. (everyone will die)
    @goto e_exo
  - [if f.anti] Call everybody here and ask what they actually want | you've got the antidote. Use it like a grown-up
    @goto e_polymer
  - [if me === 'colin' && (f.evidence || f.keep || f.batch)] Hear a knock. Open the door. It's the dean. | oh no, it's the dean
    @goto e_bond

== decide
@card CHRIS DECIDES | Pauli Murray Dining Hall, 7 PM. Grades are in. He is legally nobody's TA.
@bg pm
@music romance
@place Pauli Murray Dining Hall
@wear all home
@wear colin barn
@wear chris base
@cast graydon:worried justin:worried vicky:worried chris:worried walker:worried tony:worried colin:worried
> The hall's empty except for the six of you. The chandeliers are low. He's holding a laminated sheet, and his hands are *shaking*.
chris worried: Okay. So. Before I read this. Health Services called.
chris cringe: They finally finished the lab tests. They said the mist has a half-life of about... *one day*.
> You can hear the soft-serve machine.
@some 1
  justin shock: One DAY? That was TEN WEEKS ago!
  walker think: So it wore off by, what. That Friday?
  vicky think: ...Interesting.
chris blush: So whatever anybody's been feeling since then is, um. *Regular*.
@cast graydon:blush justin:shock vicky:smug chris:blush walker:blush tony:shock colin:blush
@some 3
  graydon blush: Huh. Okay. Well, that's embarrassing.
  justin cry: So I just LIKE him? That was just ME?
  tony shock: I wrote a man *eleven remixes* for FREE?
  walker soft: Well, I'll be. I thought it felt an awful lot like church.
  vicky smug: I knew. I rolled for it in October.
  colin soft: I could have told y'all what regular feels like.
chris soft: Anyway. I added it all up. Twice. I color coded it.
@cast me:worried chris:soft
@if place() === 1
  @if me === 'colin'
    chris love: And it's you, Colin. It's you by... kind of a *lot*.
    @cast colin:shock chris:love
    @fx hearts
    > The room tilts. Five people who love him clap for *you*, and they mean it, mostly.
    > He's holding out his hand. There's a cabin in it. There's a whole life in it. And there's one thing in your chest that's been there since the *plip*.
    ? He's smiling at you. He doesn't know.
      - [best] Tell him the truth about the flask | all of it
        @goto e_true
      - Take his hand. Say nothing. | win now, hum later
        @goto e_colin
      - Step aside. {nm(rival)} needs this more. | the most Southern thing you could possibly do
        $ partner = rival
        colin soft: Christopher, I'd be honored. But I've seen how {nm(rival)} looks at you when you label things. *That's* your person.
        ~colin cry: That was the *nicest* thing I've ever done, and I'd like to lie down in the road.
        @goto e_best
  @else
    chris love: And it's... it's *you*, {nm(me)}.
    @cast me:shock chris:love
    @fx hearts
    @goto e_$me
@elif riv[rival].heart - heart <= 14 && !f.last
  chris worried: It's... oh, wow. It's *really* close. It's you and {nm(rival)}, and I can't tell. I've done the math four times.
  $ f.last = 1; partner = rival
  @cast rival:worried chris:worried me:worried
  chris soft: Could you both just... look at me? For a second?
  @game stare level=3 | Sudden Death Eye Contact | Hold to look into his eyes. Let go to look away. Stay in the pink. This is for *everything*.
    @great
      $ heart = Math.max(heart, riv[rival].heart + 1)
      @cast me:love chris:love
      chris love: Oh. *Oh.* It's you. It's been you.
      @if me === 'colin'
        ? He's smiling at you. He doesn't know what was in the flask.
          - [best] Tell him the truth | all of it
            @goto e_true
          - Take his hand. Say nothing. | win now, hum later
            @goto e_colin
      @else
        @goto e_$me
    @ok
      chris soft: ...I'm so sorry. It's {nm(partner)}. It was *this* close.
      @goto e_best
    @bad
      chris soft: You looked at the *nuggets*. I saw you look at the nuggets. It's {nm(partner)}.
      @goto e_best
@else
  $ partner = rival
  chris soft: And it's... {nm(partner)}.
  @goto e_best

== e_true
@bg pm
@music romance
@wear colin barn
@wear chris base
@cast chris:soft colin:worried
colin worried: Wait. Before you say anything else. I have to tell you what was in the flask.
colin sad: It was me. The accident. I was making something I had no business making, in a closet I'd no business having, and the whole time I was thinking about *you*. And it got in.
colin cry: I didn't mean for it to hit anybody. But that's what they breathed, Chris. It wasn't a love potion. It was just... how I *felt*. I spilled it on five people, and it knocked them flat.
> He doesn't say anything. The mosaic glows. Over the arch, it says *DELICIOUS*, which isn't helping.
colin worried: And it never did a thing to me. Because I'd already... since September. Since "any questions?"
@cast chris:soft colin:cry
chris soft: Colin. I know.
colin shock: You *what?*
chris smile: I'm a chemistry TA. You left your lab notebook on the bench the day it happened. It says "YIELD: 94%. NOTE TO SELF: HIS LAUGH."
@cast chris:smile colin:shock
> He turns the rubric over. It's double-sided. You never looked at the back. *Nobody* ever looks at the back.
> It's dated the week *before* the accident.
chris blush: I started grading early. Everybody else's score jumped the day of the explosion. Yours didn't move. It was a hundred on Monday, and it was a hundred on *Tuesday*.
chris blush: I kept adding rounds, because I wanted to see if it ever went down.
colin cry: Did it?
chris love: Not *once*.
@cast chris:adorel colin:adorer
@fx hearts
@music ending
> You're both standing in the middle of the dining hall, in the last of the light, looking at each other like there's nobody else in it. He has his hands in his pockets. Yours are saying *what do I even do with these*.
> There are five people pretending not to watch. Tony is filming. Vicky has stolen Tony's phone to film it *better*.
chris soft: You're going to clean out that closet.
colin laugh: Yes, sir.
chris soft: And you're going to take me out to dinner.
colin soft: Darling, we're *in* the dining hall.
chris laugh: Then get me some *nuggets*, Colin.
@bg westrock.dusk
@place West Rock, always
@cast chris:happy colin:happy
@later Later. And then a lot later.
> You build it on the old foundation. Four stones and a chimney. The kitchen goes where he said the kitchen goes.
> The porch is enormous. On clear nights you can see the lab. You both wave.
> There's a binder on the shelf. Mama George had it rebound. You've added to it every day. He still pretends he doesn't read it. He's got a *favorite*.
@cast chris:adorel colin:adorer
chris soft: Any questions?
colin soft: Only the one.
@ending true

== e_colin
@bg westrock.dusk
@music romance
@wear colin seer
@wear chris base
@cast chris:happy colin:happy
> You take his hand. You don't say a word about the flask. You've never been so happy, or so *moist*.
> Dinner is lovely. The cabin's lovely. There's a porch, a view, a dog, and a small shed out back.
chris smile: Hey, Colin? What's in the shed?
@cast chris:smile colin:panic
colin panic: Storage.
> At night the shed hums "Unchained Melody." You turn up the radio. It learns the *harmony*.
chris think: It's kind of a nice hum.
colin worried: It's the *wind*, darling.
> You won. You really did. And one of these days you're going to tell him.
~colin sad: One of these days.
@ending colin

== e_graydon
@bg westrock.day
@music ending
@wear graydon home
@wear chris base
@cast graydon:shock chris:love
graydon shock: ...Me?
chris love: You.
graydon blush: Oh. Cool. *Cool.* That's, um. I'm gonna go stand outside for a second.
> You go stand outside. You do one single jump, with both feet. A security camera gets it. It has nine million views.
@cast graydon:smile chris:happy
> You take him to dinner. You move up to West Rock. It's quiet. You get *quieter*. He understands every bit of it.
> Deborah the bodega cat comes with you. She rides up front. She's never paid rent in her life, and she's not about to start.
chris soft: Are you happy up here?
graydon soft: Yeah.
> It hangs in the air, over the whole valley. He writes it down in a little book. It's the longest poem *either* of you owns.
@ending graydon

== e_justin
@bg westrock.day
@music ending
@wear justin home
@wear chris base
@cast justin:shock chris:love
justin shock: ME? You pick ME? In front of EVERYBODY?
chris laugh: I pick you! Even when there's *nobody!*
> You don't cheer. You don't chant. You sit down on the floor of the dining hall and cry into your own jacket for a while. It's *great*.
@cast justin:sparkle chris:laugh
> Then you put him up on your shoulders and carry him to West Rock. It's four miles. People come out of their houses. There's a *band*. You didn't plan the band.
chris happy: I can see New Jersey!
justin laugh: IS IT NICE?
chris smile: ...It's trying its best!
> On weekends the cabin's packed. On Tuesdays it's just the two of you. Tuesdays are your *favorite*.
@ending justin

== e_vicky
@bg westrock.dusk
@music ending
@wear vicky home
@wear chris base
@cast vicky:shock chris:love
vicky shock: You're giving me... no. I didn't *take* it?
chris soft: No. I'm just giving it to you.
> You don't know what to do with your hands. Nobody's ever handed you the thing you wanted. You check him for a *security tag*.
@cast vicky:love chris:happy
> You kiss him, and there's a small problem, which is that you had adhesive on your sleeve from the lab.
chris laugh: Are we... stuck?
vicky smug: Twelve hours. Maybe forever. I didn't read the *tube*.
> You go to dinner like that. You move into the cabin like that. By the time it wears off, nobody notices.
> Over the years, everything you ever took shows up on the porch, with a note. *"Came to find you."* Everyone's pens. Everyone's watches. One whole *bus*.
@ending vicky

== e_walker
@bg westrock.dusk
@music ending
@wear walker home
@wear chris base
@cast walker:shock chris:love
walker shock: Well, I'll be. I had a whole speech ready for *losing*.
chris soft: Can I hear it anyway?
walker blush: It just says "I'd still like to build you the porch."
> You take the drawing out of your wallet. It's gone soft at the folds. You start on *Monday*.
@cast walker:happy chris:happy
> White oak. Tin roof. Storm cellar, with a shelf for pie. Your whole family drives up in nine trucks and raises the frame by noon. They bring forty casseroles.
> The first time the sky goes green over New Haven, everybody else runs inside. The two of you carry out the lawn chairs.
chris soft: Is that one heading for us?
walker soft: Naw. She's just saying *hey*.
@ending walker

== e_tony
@bg westrock.day
@music ending
@wear tony home
@wear chris base
@cast tony:shock chris:love
tony shock: Wait. For real? Not, like, a *bit?*
chris love: For real.
tony cry: I gotta call my mom. I gotta call my *guy*. I'm going to call EVERYBODY WHO EVER BLOCKED ME.
@cast tony:sparkle chris:laugh
> You move up to West Rock. You last one winter. Then you decide that the *mountain* is the problem.
> You put in a pool. You put in a second pool, for the first pool's friends. You put in a ventanita. It's now eighty-four degrees on that rock all year. There's a *flamingo*. He just showed up.
> And one day, in the driveway, there's a trailer with a tarp on it.
chris smile: I got you something. It's small. I still get seasick. We can just sit in it. *Here.*
@cast tony:cry chris:smile
> It's a boat.
@ending tony

== e_best
@bg chapel
@music romance
@wear all formal
@wear colin tux
@wear chris tux
@cast chris:happy partner:love
> It's a spring wedding on West Rock. {nm(partner)} looks radiant. You look *fine*. You look like a person who's fine.
@cast me:sad ghost:cry
@if me === 'vicky'
  > You are the best man. Nobody gave you the title. You *took* it. It's a very specific kind of pain.
@else
  > You are the best man. It's a lovely title, and a *very* specific kind of pain.
ghost cry: I always cry... at *weddings*...
@cast me:cringe
me cringe (mic): Hi. For those who don't know me, I came in *second*.
> The toast runs forty minutes. There are slides. Slide nine is just a photo of Chris that says "WHAT IF THOUGH."
@cast me:soft chris:soft
chris soft: That was... really long. Thank you. You know you're coming over for dinner on Sunday, right? You're *always* coming over on Sunday.
@by
  colin cry: "I loved him first, and I'll love him last, / and I'll bring the potato salad."
  graydon soft: Sure. Yeah. I'd like that.
  justin cry: Can I bring EVERYBODY?
  vicky soft: I already took a key.
  walker soft: I'd be honored. I'll fix that porch while I'm there. It's *leaning*.
  tony soft: Sunday. Okay. I'm bringing my *mom*.
> It isn't the ending you wanted. But it's a good table, and there's a chair at it with your name on it. In *laminate*.
@ending best

== e_polymer
@bg lab.night
@music romance
@place SCL
@wear all base
@wear chris coat
@cast graydon:worried justin:worried vicky:worried chris:worried walker:worried tony:worried colin:worried
> You call everybody to the lab. You put the sauce packet of antidote on the bench. You take a breath.
me worried: This'll undo it. All of it. But before anyone takes it... I want to know what you *actually* want. Not the contest. You.
> Nobody talks for a while. A hood ticks. Then:
@cast justin:sad graydon:soft tony:sad
justin sad: I just didn't want the semester to be over.
graydon soft: This is, like. The most I've hung out with people. Ever.
tony sad: You guys came to my *mom's house*.
@cast vicky:soft walker:soft colin:soft
vicky soft: I've been giving things back. I don't know who I *am* anymore. I like it.
walker soft: I don't believe I need to win him. I'd just like to be on the porch.
colin soft: ...I'd like the porch too.
@cast chris:cry me:soft
chris cry: You guys. I don't want to pick. I didn't want to pick the *whole time*. I only made the rubric because I panicked, and I had a *laminator*.
@bg westrock.day
@music ending
@wear all home
@wear chris base
@later So nobody picks.
@cast colin:happy justin:laugh chris:laugh vicky:smug tony:wink walker:happy graydon:smile
> Walker frames it. Tony adds a pool. Justin fills it with people. Vicky furnishes it, and nobody asks how. Colin writes the welcome mat. Graydon picks the *couch*, and it's perfect, and you'll never hear the end of how little he had to say about it.
> One bathroom. Seven people. A chore wheel that's been to *arbitration*.
chris happy: A polymer! We're a *polymer!* It's a bunch of little units that are stuck together!
vicky smug: Mostly that's me.
> It's the best year of anybody's life. Then it's the best *ten*.
@ending polymer

== e_neutral
@bg lab
@music class
@place SCL
@wear all base
@wear chris coat
@cast graydon:love vicky:love chris:worried walker:love tony:love justin:love
> You put the antidote in the nuggets. Everybody eats a nugget. One by one, the hearts go out.
@fx flash
@cast graydon:deadpan vicky:deadpan chris:worried walker:smile tony:deadpan justin:shock
graydon deadpan: Huh.
walker smile: Well. That was a real nice eleven weeks. Anybody want to study?
tony think: I'm out four thousand dollars in *shirts*.
vicky think: I'm keeping the scarf.
justin sad: Wait, are we still... are we all still *friends*, though?
> There's a pause. Then {me === 'walker' ? 'you hand' : 'Walker hands'} out biscuits, and it turns out that you are.
@if me !== 'colin'
  > You check your own chest. It's quiet in there. It's a good quiet. You look at Chris and think: *nice guy*. That's all. You feel about nine pounds lighter.
@cast chris:smile colin:blush
chris smile: So that's everybody! It worked! Everyone's back to... Colin? You ate one, right?
colin blush: I had four.
chris concerned: And you feel normal?
colin soft: Oh, I feel *exactly* like I always do.
> Everybody looks at Colin. Colin looks at Chris. Chris is trying to remember how to hold a *clipboard*.
@some 2
  vicky smug: Oh my God. He was never *infected*.
  graydon smirk: There it is.
  justin sparkle: OH. OHHHH. Oh, this is the REAL one!
  walker smile: Y'all, let's go get some air. *All* of us. Not you, Colin.
> There might be another version of this story. One where he just *says* it.
@ending neutral

== e_hug
@bg pm
@music chaos
@place Pauli Murray Dining Hall
@cast me:sparkle
> You pour in the whole jug. The punch turns blue. Then it winks.
> The whole college drinks it. Then the college next door comes over. Then the hospital. It's *very* good punch.
@later 12:40 PM.
@cast chris:panic
chris shock: Why's everybody... looking at me?
> Six thousand forks go down at once.
"Six thousand people": Hi, *Chris*.
chris panic: Oh no. Oh no, they all look so *supportive*.
@fx hearts
@fx shake
> They're not angry. That's the terrible part. They only want a hug. It's six thousand people, and they *all want to go first*.
@cast justin:love chris:panic walker:love
justin love: BRING IT IN, EVERYBODY!
walker love: Come on in here! There's room! There's *no room!* Come on in!
@fx flash
@bg black
> It could be seen from space. It was warm. It was so, so warm. Seismologists called it "a very nice event."
@bg heaven
@music romance
@cast justin:happy chris:dead colin:love
chris dead: Everyone's dead.
justin happy: Yeah, but we were all so CLOSE!
"Saint Peter": Next six thousand, please. Goggles *off*, sir.
@ending hug

== e_oldblue
@bg bowl.dark
@music tense
@cast elder:neutral me:smirk
me smirk: I mean, how bad can it be? It's just the bottom half.
elder: NO.
me think: "...and when he hath woken, he shall ask, in a voice like gravel..."
elder: STOP READING. *STOP READING.*
me worried: "...*WHO'S A GOOD BOY?* ...and there shall be no right answer."
@fx shake
@fx flash
> The fifty-yard line opens. Two green eyes come on, like headlights in a garage. He's been down there since 1889. He's *not* on a leash.
@cast dan:angry elder:neutral
"HANDSOME DAN THE FIRST": *WHO'S A GOOD BOY?*
elder: ...YOU ARE?
"HANDSOME DAN THE FIRST": *WRONG.*
@fx shake
> He eats the scoreboard. He eats the band. He eats Harvard, all of it, in one bite, and for one moment both sides of the stadium *cheer*.
> Then he turns around three times, lies down on Connecticut, and goes back to sleep.
@cast ghost:dead me:dead chris:dead
chris dead: What did I say about reading the *whole page?*
me dead: You literally always tell us to read the whole page.
chris dead: ...Okay, that's fair.
@ending oldblue

== e_exo
@bg shed
@music chaos
@cast me:love
> It's asking so nicely. It's got a little *sweater* on.
me love: Okay. Okay, buddy. *One* more scoop.
@cast colin:panic graydon:shock walker:concerned chris:shock
@some 2
  graydon shock: Dude. No.
  walker concerned: Friend, my knee just went *numb*.
  colin panic: THAT'S NOT A SCOOP! THAT'S A *BUCKET!*
  justin shock: Is that thing getting BIGGER?
chris panic: SASH DOWN! *SASH DO...*
> *Plip.*
@fx flash
@fx shake
@bg westrock.gone
@sfx boom
> It takes out the closet. It takes out the lab, the hill, the pizza, both good pizzas, and most of the *Merritt Parkway*.
> The rock goes last. It hangs in the air for a second, very red, like it's *embarrassed for you*.
@later Everyone is dead.
@cast ghost:happy
@bg heaven
@music night
ghost happy: Oh... hello... so many of you... does anybody... want to *work in?*
@cast chris:deadpan me:dead ghost:happy
chris deadpan: What was the yield?
me dead: ...Ninety-nine point nine percent.
chris soft: That's... I mean, that's *publishable*.
@ending exo

== e_bond
@bg shed
@music tense
@cast colin:panic
> *Knock, knock.*
"The Dean": Mr. George? We've had a noise complaint. Someone says your storage is singing the *Righteous Brothers*.
colin panic: It's a radio!
"The closet": *Ohhhhhh, my looooove...*
"The Dean": That's not a radio.
@bg court
@music tense
@place Superior Court
@wear colin seer
@wear chris cardigan
@cast judge:deadpan colin:proud
judge deadpan: Mr. George, you've waived your right to an attorney.
colin proud (heart): I have, Your Honor. I'll be defending myself in *iambic pentameter*.
judge deadpan: Oh, for the love of...
colin soft: "Shall I compare me to a common thief? / I am more pretty, and more full of grief."
> The jury's crying. The bailiff's crying. The stenographer has *quit to paint*.
@cast judge:cry colin:soft chris:cry
chris cry: He put his feelings in it, Your Honor! It's the most irresponsible thing anyone's ever done for me!
judge cry: Eleven years! With a *book deal!*
> You get eleven years. Then four, on appeal, for meter. Then a parade.
> He visits every Sunday. He brings nuggets. There's a file in one of the nuggets. It's a *nail* file. He thought your hands looked dry.
@ending bond
`);
