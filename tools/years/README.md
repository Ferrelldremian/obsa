# 100 Years Apart

`games/years.html`, code in `games/years/`: `core.js` (the six rooms as rules, no drawing), `art.js` (rooms in SVG; 2026 is the same drawing through an "old" filter), `main.js` (screen and phones).

- Both phones hold the same small state: flags that only switch on (`f`) and values with a counter (`v`). `merge` puts two copies together, so a lost message never breaks a game.
- `node tools/years/check.mjs` plays 400 random houses from start to end and also tries wrong answers.
- To add a room: rules in `tap`, a drawing in `art.js`, a line each in `ROOM`, `HINT` and `WHY`, and raise the 6 in `chapter`.
