/* Recess: Chris comes home with you. One chapter per student. */
STORY(`
== home_colin
@card CHARLESTON, SC | Recess. Population: cousins.
@bg charleston
@music romance
@place Charleston, South Carolina
@wear colin seer
@wear chris base
@cast colin:happy chris:sparkle
> You get off the plane, and the air hugs you. It doesn't ask first. It's eighty-one degrees and it's *wearing* you.
chris sparkle: Colin, the houses are all different colors! Why is that one *pink?*
colin smirk: So the drunk sailors could find their way home. That, or so I'd have something to rhyme with "drink."
> Four strangers say hello to you by your full name. A carriage horse nods. The horse went to school with your daddy.
"Mama George": COLIN! Is this him? Is this the one from the *poems?*
colin panic: Mama.
chris blush: ...There are more poems?
"Mama George": Honey, there's a *binder*.
> She feeds him she-crab soup. She feeds him shrimp and grits. She looks at him over a deviled egg the way a general looks at a map.
"Mama George": And what are your *intentions*, Christopher?
chris worried: I'm... just his TA, ma'am.
"Mama George": Mm-hm. So was his father.
@cast colin:shock
> There's no time to unpack that, because it's high tide.
@later Which means King Street is now a river.
chris shock: The road is... *wet?*
colin smirk: It does that. Take off your shoes. Hold my hand. Don't let go, and do *not* pet the manhole covers.
@game fall skin=charleston stat=brawn level=2 | High Tide on King Street | Move left and right. Catch the good stuff. Dodge potholes, palmetto bugs and floating Hondas.
  @great
    $ heart += 8
    @cast colin:proud chris:love
    > You carry him the last block. A palmetto bug the size of a clutch purse salutes you.
    chris love: You're not even *sweating.*
    colin wink: I'm glowing, darling. We don't sweat. We *glow*.
  @ok
    $ heart += 5
    @cast colin:happy chris:laugh
    > You both arrive soaked to the knee and laughing. You have caught, somehow, a full peach cobbler.
  @bad
    $ heart += 3
    @cast colin:cringe chris:laugh
    > A Honda gets you. It was going about two miles an hour. It honked, politely, the whole time.
> That evening you sit on the joggling board on the porch. The marsh goes gold. It's showing off.
@cast colin:soft chris:soft
chris soft: You're different here. You're quieter. It's like you've got something you want to say.
~colin worried: I love you, I have always loved you, and I put it in the drugs by accident.
? The light is perfect. The porch is perfect. Say something.
  - Almost tell him | "Chris, about the accident..."
    $ heart += 7; f.honest = (f.honest || 0) + 1
    colin worried: Chris... that blue stuff. It wasn't for a different class.
    > A firework goes off. It's nobody's birthday. The timing in this town is *criminal*.
    chris smile: Sorry, what did you say?
    colin soft: I said you've got grits on your chin.
  - Read him one from the binder | page 1, dated September 4
    $ heart += 9
    colin soft: "He said, *Any questions?* / and I had only one."
    chris blush: September fourth. Colin... that was the first day of class.
    colin blush: Was it? Huh. What a *coincidence*.
  - Teach him to shag | it's a DANCE. it's the STATE DANCE
    $ charm += 6; heart += 6
    chris shock: Teach me to WHAT?
    colin laugh: It's a dance, Christopher! It's on the *license plate!* Practically!
> Mama George watches from the window. She has already called the florist. She called him in *October*.
@scene home_out

== home_graydon
@card BROOKLYN, NY | Recess. Nobody is impressed.
@bg brooklyn
@music night
@place Brooklyn, New York
@wear graydon home
@wear chris base
@cast graydon:neutral chris:sparkle
> You take the train down. You do not say "we're here." You simply stand up one second before the doors open.
chris sparkle: Is that THE BRIDGE?
graydon deadpan: It's a bridge.
chris happy: Is this your *neighborhood?*
graydon deadpan: It was. It's different now. It was different before, too.
> You point out where you grew up. It's a candle store. It sells one candle.
@cast graydon:smirk chris:smile
> But there's one place that never changed. The bodega. And in the bodega, on the bread, there's *the cat*.
graydon soft: That's Deborah.
chris blush: You just *smiled.*
graydon deadpan: No, I didn't.
> Deborah looks at Chris for a long time. Deborah has ended relationships. Deborah once ended a *lease*.
"Hassan, behind the counter": Yo, Gray! She doesn't like anybody. If she lets him hold the sandwich, he's family.
graydon worried: ...No pressure.
> Then a delivery bike clips the display, and the whole shelf comes down.
@game fall skin=brooklyn stat=charm level=2 | Save the Bodega | Move left and right. Catch bagels, coffee and Deborah. Avoid rats, cabs and a man on one wheel.
  @great
    $ heart += 8
    @cast graydon:proud chris:love
    > You catch nine bagels, a coffee, and a cat without changing your expression. The coffee is still hot.
    chris love: That was the coolest thing I have ever *seen*.
    graydon smirk: What was?
  @ok
    $ heart += 5
    @cast graydon:smile chris:laugh
    > You save most of the bagels. Deborah saves herself. She lands on Chris. She *stays*.
  @bad
    $ heart += 3
    @cast graydon:deadpan chris:laugh
    > You are now standing in forty bagels. You act like that's where you were going.
> Later, on the roof. Water towers. A thousand windows. Somebody, somewhere, is practicing the saxophone badly.
@cast graydon:soft chris:soft
chris soft: Can I ask you something? Do you actually like me? I can't tell. I *really* can't tell.
? Say something with your actual mouth.
  - "...Yeah." | the longest speech of your life
    $ heart += 9; charm += 3
    graydon blush: Yeah.
    > It hangs in the air. A pigeon stops. Chris puts a hand on his heart like you wrote him an opera.
    chris love: That's the most you've *ever* said.
  - Show him the playlist | it's just called "ok"
    $ heart += 7; poetry += 5
    > It's four hours long. You've been adding to it since the mist. It starts with a train announcement. It's *devastating*.
    chris cry: Track nine is just rain.
    graydon soft: It's rain from the day you said my Rf value was good.
  - Shrug | but, like, warmly
    $ looks += 6; heart += 5
    > It's a small shrug. Only the left shoulder. In Brooklyn, that's second base.
"Your mom, through the roof door": GRAYDON! DOES YOUR FRIEND EAT FISH?
graydon cringe: MOM.
chris happy: I LOVE FISH!
> He's in. He's *so* in. Deborah has fallen asleep in his hood.
@scene home_out

== home_justin
@card PHILADELPHIA, PA | Recess. Everyone is yelling, with love.
@bg philly
@music chaos
@place Philadelphia, Pennsylvania
@wear justin home
@wear chris base
@cast justin:sparkle chris:happy
justin sparkle (cheer): PHILLYYYY!
"Everybody on the street": YOOOOO!
> You don't know any of them. You know *all* of them.
chris laugh: Do they always do that?
justin laugh: Do what?
"A bus": YOOOO, JUSTIN!
> First stop: the steps. You make him run up the steps. Halfway up he sits down. You carry him. The crowd *erupts*. There was no crowd a second ago.
@cast justin:proud chris:laugh
chris laugh: I can see everything from up here!
justin happy: That's what everybody says!
> Second stop: cheesesteaks. This is the real test. There is a line. There's a man at the window. He's seen weakness before.
justin worried: Okay, listen. You have to order *fast*. Do NOT say "um." My friend Kyle said "um" in 2019.
chris worried: What happened to Kyle?
justin sad: He lives in Delaware now.
> The man at the window leans out. The orders are flying. Somebody has to run the counter.
@game fall skin=philly stat=extras level=2 | Wiz Wit | Move left and right. Catch cheesesteaks, bells and pretzels. Avoid pigeons, tires and pineapples.
  @great
    $ heart += 8
    @cast justin:laugh chris:love
    "The man at the window": ...Kid's all right.
    > In forty years he has never said that. A woman takes off her hat. You're given a *key to the grill*.
    chris love: You're a *celebrity*.
  @ok
    $ heart += 5
    @cast justin:happy chris:laugh
    > You feed most of the line. Chris says "um," but he says it *so nicely* that they let it go.
  @bad
    $ heart += 3
    @cast justin:cringe chris:laugh
    > There is Wiz on everything. There's Wiz on the *Bell*. The crowd boos you, then buys you a beer. That's how it works here.
> Sundown. You're both on the stadium wall with your feet hanging over. For once it's quiet. It's Philly quiet, so there's only one siren.
@cast justin:soft chris:soft
chris soft: You make everyone feel like the main character. Who does that for *you?*
@cast justin:shock
> Huh. Nobody has ever asked you that. You reach for a joke. There isn't one there.
? Say the real thing.
  - "I guess I'm scared that if I stop, they'll go home." | oof
    $ heart += 9; charm += 4
    justin sad: If I'm not being *a lot*, I kind of don't know what I am.
    chris soft: I'm still here. You've been quiet for a whole minute. I liked the minute.
  - "You could sit up here with me." | offer him the wall
    $ heart += 7; brawn += 3
    > He scoots closer. Your knees touch. Forty thousand people in your head go *ohhhhh*.
  - Start a chant | it's a reflex
    $ extras += 8; heart += 5
    justin sparkle: When I say CHRIS...
    "The whole city, from their windows": TALLIZE!
    chris laugh: HOW DO THEY KNOW THAT?
> Your grandmother sends him home with eleven containers of food. She labeled them all "SKINNY."
@scene home_out

== home_vicky
@card CIUDAD DE MÉXICO | Recess. 7,350 feet up, and sinking a little.
@bg cdmx
@music fancy
@place Mexico City
@wear vicky home
@wear chris base
@cast vicky:happy chris:sparkle
> You land. Chris takes one step off the plane and has to sit down.
chris tired: Where did the *air* go?
vicky smug: We don't use that much of it here. Breathe small. Eat big.
> You take him to the market. You don't pay for anything, and nobody minds, because at the end you put everything back in *slightly better places*.
chris worried: Vicky, that man just thanked you for robbing him.
vicky wink: I reorganized his mangoes.
"Abuela Lupita": ¡MI AMOR! Is this the boy with the glasses? He's too thin. Is he *supposed* to look like that?
> Your grandmother is four foot nine. She is a retired *luchadora*. Her name in the ring was "La Factura," because everyone paid.
@cast vicky:proud chris:shock
"Abuela Lupita": Sit. Eat. Then we will see if you can *fall*.
chris panic: If I can WHAT?
> But first there's lunch. She's making tacos for sixty. The orders come at you like fists.
@game fall skin=cdmx stat=charm level=2 | Tacos for Sixty | Move left and right. Catch tacos, corn and mangoes. Avoid buses, cones and the stray soccer ball.
  @great
    $ heart += 8
    @cast vicky:smug chris:love
    > Sixty tacos, zero on the floor. Two of them are in your sleeves. That's called *a system*.
    chris love: I had eleven. I can see *time*.
  @ok
    $ heart += 5
    @cast vicky:happy chris:laugh
    > Most of them land. Chris wears one as a hat for a while. No one tells him.
  @bad
    $ heart += 3
    @cast vicky:cringe chris:laugh
    "Abuela Lupita": Who taught you to *catch?*
    vicky cringe: YOU did!
    "Abuela Lupita": Then who taught you to catch *badly?*
> Sunset, on a trajinera in Xochimilco. The boat has your name on it, in flowers. It has always had your name on it. You didn't ask.
@cast vicky:soft chris:soft
> A mariachi boat drifts by. Then a second mariachi boat. They're clearly in a feud.
chris soft: Can I ask why you take things? It's never anything *big*. It's just... pens. Watches. My left glove.
? He's asking for real.
  - "So that people have to come back." | the true one
    $ heart += 9; charm += 4
    vicky sad: People leave places. Cities sink. If I've got your pen, you have to come find me.
    chris soft: You don't have to take anything. I'd come find you anyway.
    > You give him his glove. You give him his keys. You give him, after a moment, his *other shoe*.
  - Roll the earring for it | d12 of truth
    $ chaos += 5; heart += 7
    > You unhook one earring and roll it across the deck. Seven.
    vicky smug: Seven means I have to tell you that you're pretty.
    chris blush: What's twelve?
    vicky wink: You'll know.
  - Steal the mariachi's hat | he'll thank you
    $ extras += 5; heart += 6; chaos += 3
    > He thanks you. You've returned it with *better angles*.
"Abuela Lupita": Okay. He can stay. But he sleeps on the *roof*.
@scene home_out

== home_walker
@card OKLAHOMA CITY, OK | Recess. The sky is a color.
@bg okc
@music tense
@place Oklahoma City, Oklahoma
@wear walker home
@wear chris base
@cast walker:happy chris:worried
chris worried: Walker, why is the sky *green?*
walker happy: Oh, she's just thinking.
> You drive him past the pumpjack, past the other pumpjack, and past a church shaped like an egg. You wave at every truck. Every truck waves back. It takes four hours.
"Your dad": You must be Chris. *Firm handshake.*
> He says the words "firm handshake" while doing one. That's how you know he likes him.
"Your mom": Y'all want ice cream before or after the sirens?
chris panic: BEFORE OR AFTER THE WHAT?
@fx shake
> The sirens go. Everyone in your family picks up a lawn chair and walks *outside*.
@cast walker:proud chris:panic
chris panic: Shouldn't we go IN?
walker smile: In a minute. You don't want to miss the good part.
> The good part is about a half mile wide. It's got a cow in it. The cow seems fine. It's not her first one.
walker think: Well, shoot. That's headed for the ice cream stand.
? There's a tornado heading for the ice cream stand.
  - Run toward it | it's what you do
    $ brawn += 5; chaos += 8; heart += 3
    walker proud: Y'all hold my biscuit.
  - Ask it, politely, to move | "Ma'am."
    $ charm += 6; heart += 4
    walker smile (wave): Ma'am? Ma'am. There's folks here.
    > It hesitates. It really does. It moves *half a block*.
  - Get Chris to the cellar first | then go
    $ heart += 8
    walker soft: You take the good flashlight. There's a quilt, and a radio, and pie.
    chris love: You have cellar *pie?*
@game fall skin=okc stat=brawn level=3 | Half a Mile Wide | Move left and right. Rescue ice cream and biscuits. Dodge tractors, sheds and Linda (the cow).
  @great
    $ heart += 8
    @cast walker:happy chris:love
    > You walk out of the dust with nine gallons of ice cream, two toddlers and a mailbox. Not a hair moved.
    chris love: *Who ARE you?*
    walker smile: Section 9, sir.
  @ok
    $ heart += 5
    @cast walker:smile chris:laugh
    > You save the vanilla. The rocky road is in Kansas now. It lives a new life.
  @bad
    $ heart += 3
    @cast walker:cringe chris:shock
    > You got hit by a shed. You apologized to the shed.
> Afterward the whole sky goes pink. Everybody comes out with rakes, casseroles and gossip. Nobody even mentions it.
@cast walker:soft chris:soft
chris soft: You're not afraid of anything, are you?
? You're looking at the horizon. He's looking at you.
  - "I'm afraid of you, a little." | honest
    $ heart += 9
    walker blush: I know what to do with a storm. You get low and hold on. I don't know what to do with... *you*.
    chris blush: You could still hold on.
  - "Just the dentist." | deflect, but cute
    $ charm += 5; heart += 6
    chris laugh: The DENTIST?
    walker worried: He's got *little hooks*, Chris.
  - Hand him a rake | the highest honor
    $ heart += 7; extras += 4
    > He rakes. He's terrible at it. Your father watches from the porch and wipes one eye with a *wrench*.
@scene home_out

== home_tony
@card MIAMI, FL | Recess. It is a lifestyle.
@bg miami
@music chaos
@place Miami, Florida
@wear tony home
@wear chris base
@cast tony:sparkle chris:happy
tony sparkle (cheer): THREE-OH-FIIIIIVE!
> The plane hasn't landed. You've been doing this since Georgia.
> Your cousin picks you up in a car with no roof and no license plate. He's not *that* cousin. That one's in the trunk, asleep, he's fine.
chris worried: Is he fine?
tony wink: He's *so* fine, he's in *real estate*.
> First stop: the ventanita. You get Chris a cafecito. It's the size of a thimble. He drinks it all at once.
@cast tony:laugh chris:shock
chris panic: I CAN HEAR THE COLOR OF THIS BUILDING.
tony laugh: He's from HERE now!
"Your mom": Tony! Is this the doctor?
tony cringe: He's a TA, Mami.
"Your mom": *Almost* doctor! Sit down! Why's he so pale? Is he a *ghost?* Do they have ghosts up there?
chris cringe: ...One.
> Then a cold front rolls in. It's fifty-eight degrees. People are screaming. And up in the palm trees, the iguanas start to *let go*.
@cast tony:shock chris:panic
chris panic: Is it raining LIZARDS?
tony proud: Welcome to WINTER, baby! COVER YOUR CAFECITO!
@game fall skin=miami stat=looks level=2 | It's Raining Iguanas | Move left and right. Save the cafecitos and mangoes. Do NOT catch an iguana.
  @great
    $ heart += 8
    @cast tony:smug chris:love
    > Not one drop spilled. Not one lizard. Your shirt is *still tucked*. A stranger hands you a phone number, and a different stranger takes it away, out of respect.
    chris love: You moved like a *dolphin*.
    tony blush: That's the nicest thing anybody's ever said about me, and people say things about me *constantly*.
  @ok
    $ heart += 5
    @cast tony:happy chris:laugh
    > You save most of the coffee. One iguana rides on your shoulder for the rest of the day. His name is Raúl. He's got opinions.
  @bad
    $ heart += 3
    @cast tony:dead chris:laugh
    > You're wearing four iguanas. You're making it work. It's kind of a *look*.
> Night. The beach. Someone's playing music three blocks away and it's still too loud. It's perfect.
@cast tony:soft chris:soft
chris soft: Tony... is there really a boat?
? Moment of truth.
  - "...No." | the hardest word in Miami
    $ heart += 9; charm += 3
    tony sad: There's no boat. There was never a boat. I've got a *guy* with a boat, and he blocked me.
    chris soft: I don't care about a boat. I get seasick.
    tony cry: You get SEASICK? This whole TIME?
  - "The boat is a feeling." | technically true
    $ poetry += 7; heart += 6
    tony soft: The boat is when you're with somebody and you don't check your phone.
    chris blush: ...Then I think we're on the boat.
  - Steal a boat | borrow! borrow a boat!
    $ chaos += 10; heart += 7
    > It's a paddle boat. It's shaped like a swan. The police give chase, also in a swan. It's the slowest crime in Dade County.
"Your mom": He's a good boy. He ate three plates. When's the *wedding?*
@scene home_out

== home_out
@later Back to New Haven.
@bg quad.night
@music night
@wear me base
@wear chris base
@cast chris:soft me:soft
> The train gets in late. He's half asleep on your shoulder. You don't move for two hours. You've lost all feeling in the arm. You don't *need* the arm.
chris tired: That was the best break I've had in... ever. Thanks for bringing me home.
$ heart += 4
> He walks off into the snow. He's still wearing something of yours. You decide never to mention it.
@cast sterling:deadpan
> A snowbank blows a whistle.
sterling deadpan: Eleven o'clock. *Bed.* Separate ones. In separate *zip codes*.
@goto r3
`);
