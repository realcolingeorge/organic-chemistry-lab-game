/* Bonus route, unlocked after any ending: you are the prize. */
STORY(`
== ch1
@card CHRIS | You're the TA. That's all you ever wanted to be.
@bg westrock.day
@music class
@place Chris's walk to work
@wear chris base
@cast chris:happy
> You are Chris. You love three things: chemistry, nuggets, and being *left alone*. You've got two of those.
@bg lab
@wear chris coat
@cast graydon:love justin:love chris:cringe vicky:love tony:love
> Six people got hit by a mist. Now they're all in love with you. One of them has put your face on a *biscuit*.
~chris worried: Stay calm. You've got a rubric. The rubric's *laminated*. Nothing bad can happen to something that's laminated.
@cast colin:blush chris:smile
colin soft: Morning, Chris. I brought your clipboard. You left it by the sink. I wiped it *down*.
chris smile: Oh! Thanks, Colin.
~chris think: Huh. That one's *nice*. That one was nice before.
? A student asks you, breathlessly, what the most beautiful molecule is.
  - "Caffeine." | safe
    $ nerve += 8
    > Within an hour you've got *ninety-one lattes*.
  - "Buckminsterfullerene." | honest
    $ nerve -= 4; charm += 6
    > Everyone goes quiet. Somebody whispers, "*Sixty carbons*." Somebody else has to be taken outside.
  - "Please go back to your hood." | firm
    $ nerve += 4
    tony love: So COMMANDING.
> At four o'clock you hang up your coat. You look out of the window. They're all in the *bushes*. The bushes are waving.
@goto ch2

== ch2
@bg quad.dusk
@music chaos
@place Between you and the nuggets
@card THE GAUNTLET | It's nugget night. The dining hall is 400 yards away.
@cast chris:panic
> There are six of them, and one of you. But you ran cross-country in high school. Well. You held the *coats*.
@game fall skin=chris level=2 me=chris | The Gauntlet | Move left and right. Catch nuggets. Avoid bouquets, rings and *mariachis*.
  @great
    $ nerve += 15
    @cast chris:proud
    chris proud: I'm FAST! I'm actually really FAST!
  @ok
    $ nerve += 4
    @cast chris:tired
    > You make it. You've got a corsage on. You don't know whose. It's *tasteful*.
  @bad
    $ nerve -= 12
    @cast chris:dead
    > You arrive wearing three rings and a *sash*. You may have been *elected* to something.
@bg pm
@music night
@cast chris:tired sterling:deadpan
> You sit down. The salad bar sits down too. It's Professor Sterling.
sterling deadpan: How are you holding up?
chris soft: I think I'm supposed to be flattered. I just feel like the last nugget on the *tray*.
sterling soft: You're allowed to stop the contest, Christopher. You're not a *raffle*.
chris think: I know. But... they're all kind of great? When they forget that I'm there?
> Across the hall, the six of them have forgotten that you're there. Walker's teaching Vicky to say grace. She's *holding his wallet*. They're laughing so hard that Graydon's *smiling*.
ghost ghostly: You going... to finish that... *protein?*
chris deadpan: Professor Flexner, I came to your office hours for *two years*.
ghost sad: ...Did you... go *in?*
chris shock: No. I saw the lamp. I *left*.
@goto ch3

== ch3
@bg cafe
@music fancy
@place A table with six chairs
@card GRADING LOVE | You've got a red pen. They've got material.
@cast chris:smile
> Some of the things people say to you are A's. Some of them are *federal*. Grade fairly.
@game sort skin=pickup level=2 | Grading Love | Swipe left for F. Swipe right for A. Points for kindness. No points for *ceilings*.
  @great
    $ nerve += 12; f.sharp = 1
    @cast chris:happy
    > You've got it now. The good ones aren't *loud*. The good ones just noticed something.
  @ok
    $ nerve += 4
    @cast chris:think
    > You gave an A to someone who fell out of the ceiling. It was a good *landing*.
  @bad
    $ nerve -= 8
    @cast chris:cringe
    > You accidentally got engaged. There's paperwork. Professor Sterling has *burned* the paperwork.
@bg lab.night
@music romance
@cast chris:think
> That night you do the math. Everyone's score went up on the day of the accident. All of them jumped at once, like fleas.
> All except one. That one was already at a hundred. It's been a hundred since *September*.
chris blush: ...Huh.
@goto ch4

== ch4
@bg westrock.dusk
@music romance
@place West Rock Ridge
@wear chris base
@card THE PORCH | There isn't one yet. There's four stones and a chimney.
@cast chris:soft
> You come up here to think. Grades are in. You're nobody's TA. The mist wore off *months* ago. They all know that now, and they're all still down there, pretending to look at birds.
chris soft: Kitchen would go here. And a porch. I'd want a really big porch.
> You can picture it so clearly. The only thing you can't see is who's in the other *chair*.
? Who is it?
  - Colin | a hundred on Monday, a hundred on Tuesday
    $ partner = 'colin'
    @goto e_choice
  - Graydon | the quiet would be so good
    $ partner = 'graydon'
    @goto e_choice
  - Justin | you'd never eat alone again
    $ partner = 'justin'
    @goto e_choice
  - Vicky | you'd never see your keys again
    $ partner = 'vicky'
    @goto e_choice
  - Walker | the porch would be *level*
    $ partner = 'walker'
    @goto e_choice
  - Tony | there'd be a pool
    $ partner = 'tony'
    @goto e_choice
  - Nobody. You put your feet up on it. | it's *your* porch
    @goto e_radical

== e_choice
@bg pm
@music romance
@wear all home
@wear colin barn
@wear chris base
@cast chris:blush partner:shock
chris blush: It's you. I'd like it to be you. I made a *chart*, but I didn't really need it.
@if partner === 'colin'
  colin cry: I've got to tell you something about that flask...
  chris smile: I know about the flask. You left your *notebook* out. Get your coat, Colin.
@elif partner === 'graydon'
  graydon blush: Oh. Nice. *Nice.* I'm going to say more in, like, an hour.
@elif partner === 'justin'
  justin cry: You don't want me to... do a *thing?* Just me? Just regular?
  chris soft: Just regular.
@elif partner === 'vicky'
  vicky cry: I have forty-one of your pens. I want you to know that before you *decide*.
  chris laugh: I've been buying *extra*.
@elif partner === 'walker'
  walker soft: I'd be honored. I'll go get the *lumber*.
@else
  tony cry: Me? Even with the *boat* thing?
  chris soft: *Especially* with the boat thing.
@cast chris:adorel partner:adorer
@fx hearts
> Behind the salad bar, five people and one professor are crying into the same *napkin*.
@ending choice

== e_radical
@bg westrock.day
@music ending
@wear chris base
@cast chris:soft
> You think about it for a long time. And then you sit down on the biggest stone, and you put your feet up on the *other* chair.
chris happy: I don't think that I want to be anybody's *prize*. I think I want a sandwich.
> You build it yourself. It takes a year. The porch leans. You *love* that it leans.
> Every Sunday six people come up the hill with a potluck. They're your friends. They're kind of the best friends you've ever had. They go home at *nine*.
chris sparkle: Unpaired! Highly reactive! *Very well rested!*
@ending radical
`);
