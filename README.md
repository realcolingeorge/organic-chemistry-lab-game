# Chris-tallization: An Organic Chemistry Love Story

Double-click `index.html` to play. No install, no internet needed. It saves by itself.

Keys: Space or click = next, 1-9 = pick an option, A = auto, S = skip, M = story map, L = log, Esc = menu.
In minigames: Space to hold/tap, arrow keys to move, 1-5 to pick. Any minigame can be skipped for a C.

## What's in it

- 10 playable characters: the six students (about 35 to 45 minutes each), three professors (about 10 minutes each), and Chris, who unlocks after your first ending.
- 23 endings, 4 of them fatal. The true one is Colin's: win, then tell Chris the truth about the flask.
- A story map of every branch. Tap any scene you have found to jump back to it.
- 14 minigames, and a shareable picture of your ending and stats.

## Changing the story

The script is plain text in `js/story/`. The cheat sheet is at the top of `js/engine.js`.

- **Change a joke:** find the line, edit it, refresh.
- **Change a name, stat, quiz question, poem, ending or map label:** `js/data.js`.
- **Add a random event:** copy one in `js/story/chaos.js`, name it `chaos_something`, and list it under `chaos` in `js/data.js`.
- **Change how somebody looks:** `js/cast.js`, under "who's who".

## Checking your changes

- `node tools/test.mjs` plays thousands of random games in a few seconds and lists anything broken: typos in the script, missing scenes, endings nobody can reach. It also prints how often each character wins.
- `tools/gallery.html` shows the art. Add `?m=all`, `?m=fits&c=colin`, `?m=expr&c=chris`, `?m=poses` or `?m=bg`. (Needs a local server or just open the file.)

## Putting it online

Upload this folder. Leave out `AVATAR INSPIRATION`, which holds private photos. The game never loads them.

The professors are invented: names, faces, divorces, lamps. Please keep it that way if this goes on a public page.

Font: Rounded M+ 1c (SIL Open Font License).
