/* Random events. Add another by copying one, naming it chaos_something, and listing it in DATA.chaos in js/data.js. */
STORY(`
== chaos_goose
@bg quad.day
@music chaos
@cast gull:angry me:shock
> A seagull is standing on Cross Campus. He's wearing a tiny lanyard. His name's Gerald, and he's *faculty*.
gull angry: *HEUGH.*
? Gerald wants something.
  - Give him your lunch | respect the hierarchy
    $ charm += 5; heart += 2
    > He takes it. He nods. You've been *approved for tenure*, in his eyes.
  - Stand your ground | you're a person. He's a bird
    $ brawn += 5; chaos += 7
    > It lasts four minutes. There are no winners. There's a *plaque* now.

== chaos_firedrill
@bg quad.night
@music tense
@cast chris:cringe me:tired
> It's 3 AM. The alarm goes off in every building at once. Everyone's outside in their pajamas.
> Chris is wearing a matching set. It has *little beakers* on it.
@cast chris:cringe justin:love vicky:love me:love
> Four people faint into the same bush.
? He's cold. He's right there.
  - Offer your blanket | it's a good blanket
    $ heart += 6
    chris blush: It's so warm. It smells like... are you *sure?* You're in shorts.
  - Offer a compliment | about the beakers
    $ charm += 5; heart += 3
    chris happy: Thank you! They're to *scale!*

== chaos_tour
@bg quad.day
@music class
@cast me:worried
"Tour guide": And here we see a student in their natural habitat! Notice the *bags under the eyes!*
> Forty high schoolers and their parents turn to look at you. A dad waves.
? A mom raises her hand. "Is it worth it?"
  - "I've met the love of my life here." | technically a chemical event
    $ charm += 5; extras += 3; heart += 2
    > Everybody goes *awww*. Applications rise by nine percent.
  - "What's your favorite color? Forget it. It's gray now." | honesty
    $ gpa += 4; looks += 2
    > Two kids cross Yale off their lists. One of them writes you a thank-you note in *six years*.

== chaos_dean
@bg hq
@music tense
@cast me:panic sterling:deadpan
"The Dean": We've had reports of a *blue mist*, a *lobster*, and a *laminated document*.
> Everybody in the room looks at the ceiling.
? The dean's looking directly at you.
  - Blame the geese | there's always geese
    $ charm += 6; chaos += 5
    "The Dean": ...It *is* always the geese.
  - Tell a small, boring truth | the best kind
    $ gpa += 5; chaos -= 5
    me deadpan: There was a lab accident. It was handled. Would you like to see the *ventilation logs?*
    "The Dean": God, no.
  - Let Professor Sterling talk | step back. Farther
    $ lab += 5; heart += 2
    sterling deadpan: Dean. *Sit.*
    > The dean sits. The dean's not sure when it happened.

== chaos_acapella
@bg quad.dusk
@music fancy
@cast me:shock
> You hear a snap. Then another snap. You're *surrounded*.
"Twelve men in blazers": *Doo-wop. Doo-wop. Shoo-be-doo-Chris.*
? They're closing in, in harmony.
  - Take the solo | it's the only way out
    $ poetry += 5; extras += 5; chaos += 4
    > You hit a note that you didn't know you owned. They let you live. They let you live *forever*, on the alumni newsletter.
  - Run | they can't hold the note and chase you
    $ brawn += 6
    > They can. They *trained* for this. But you're faster than a baritone.

== chaos_gary
@bg lecture
@music night
@cast gary:cry me:concerned
> You walk into lecture early. Professor Gary is alone at the board. He's written *"WHO AM I"* and then, under it, *"(chapter 9)"*.
gary worried: Oh! Hello! I was just preparing! For the lecture! That I've *prepared!*
> He's wearing one earring. He sees you see it.
? What do you say?
  - "It looks really good on you." | nothing else
    $ charm += 6; heart += 2
    gary cry: ...Thank you. It's for *thermodynamics*.
  - Quietly erase the board for him | and leave a granola bar
    $ gpa += 4; extras += 3
    > He'll tell that story at his wedding. The *second* one.

== chaos_squirrel
@bg quad.day
@music chaos
@cast me:shock
> The squirrels got into some of the blue stuff. They've got a *leader* now. They have a *flag*.
@cast me:shock colin:panic
@if me === 'colin'
  colin panic: I locked that closet! I locked it *twice!*
@else
  colin cringe: I've no idea how that could've happened. Nice flag, though.
? The squirrels present their demands: acorns, and a *meeting with Chris*.
  - Negotiate | they've got a point about the acorns
    $ charm += 5; extras += 4; chaos += 4
    > You sign a treaty. It's legally stronger than your *housing contract*.
  - Fight the leader in single combat | his name is Bradley
    $ brawn += 6; chaos += 8
    > You win on points. Bradley becomes your *advisor*. He's better than your last one.

== chaos_double
@bg dorm
@music chaos
@cast me:shock
> Your psych class has assigned everyone a *flour baby*. You have to keep a sack of flour alive for one week.
@cast me:worried chris:love
chris love: Is that your BABY? What's its NAME?
? You didn't have a name until right now.
  - "Christopher Junior." | bold
    $ heart += 6; chaos += 4
    chris cry: He has my *eyes*.
  - "Self-Rising." | it's on the bag
    $ charm += 5; heart += 4
    chris laugh: What a STRONG name!
> By Friday the baby's a *loaf*. You're told that it's normal. They grow up so fast.

== chaos_podcast
@bg cafe
@music fancy
@cast me:deadpan justin:sparkle
> Somebody's started a podcast about the contest. It's called *"Bond, Covalent Bond."* It's number two in the country.
@if me === 'justin'
  justin sparkle: It was me! I started it! I'm the host AND the *scandal!*
@else
  justin sparkle: It's ME! I'm the HOST! You're on in FOUR, THREE...
? The microphone's live. Four million people are listening.
  - Be charming | you're good at this
    $ charm += 6; extras += 4
    > You get a mattress sponsorship. You're now *forty percent off*.
  - Say what you actually like about him | oops
    $ heart += 7
    me soft: He puts the caps back on *other people's* pens.
    > There's silence. Four million people pull over.

== chaos_swan
@bg cafe
@music class
@cast me:smile
> Nothing happens. You have a nice sandwich. The sun's out. Someone holds a door.
~me worried: This is the most *frightening* thing that's happened all year.
$ looks += 3; charm += 3; chaos -= 5
`);
