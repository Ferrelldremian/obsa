# DREX Code

DREX's own little programming language, with fifteen games written in it. DREX > Games > Solo, or `games/code.html`.

- `games/code/lang.js` the language: reader, parser, compiler and the machine that runs it. No screen, no libraries. A loop that never rests can't freeze the page: the machine stops after a set number of steps and carries on in the next frame.
- `games/code/games.js` the starter games, in the language itself, and the notes for their pictures on the shelf.
- `games/code/app.js` shelf, Play screen, sliders, editor, shell and word list.
- `node tools/code/test.js` checks the language, `node tools/code/bots.js` plays every game and then taps at random with every slider at both ends (about 40 seconds). Run both before every change.
- Saved on the phone only, under `drexcode.`: `files` (people's programs), `file`, `seen` (starter games already handed out, so a deleted one stays deleted) and `save.` (what programs remember). Never rename these.
- A plain number set once at the top of a program becomes a slider.
- Not on the leaderboards, because anyone can change the games.
- `tools/code/cover.html` draws the cover from the games themselves.
