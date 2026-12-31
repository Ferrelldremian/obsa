# Games for an exact number of people (1 January 2027)
Disc Duel (2), Triangle (3), Three Partners (4), Pentagon (5), Three Goals (6), Eight Up (8), Nine Meet Nine (9). Files in `games/exact/`:
- `disc.js, tri.js, ball.js, penta.js, goals.js`: only the rules, a step of 1/60 s, a snapshot, and a robot (`bot`, skill 0 to 1). `plan.js`: who plays whom with 8 and 9
- `run.js`: runs them. One phone works the game out and shows it 30 times a second. **Equal delay**: the host measures each phone's way there and back and lets the quicker ones, itself too, wait for the slowest (at most 220 ms)
- `draw.js`: the courts, always turned so that your own side is at the bottom. `games.js`: names, texts, pictures, scoring
- After every change in the rules: `node tools/exact/fair.mjs` and `node tools/exact/goals.mjs 900`. Equal robots must win equally often from every seat, and a better robot must win clearly more often than luck. A first game for six (hexagon board) was thrown away because it failed the second test
- Look out for ties: if two are exactly as far away, the order in the list must not decide
- `node tools/exact/phones.mjs delay` measures thumb to screen on three phones with 0, 40 and 120 ms of extra lag; `phones.mjs triangle` plays a whole game (see `tools/crowd/README.md` for what it needs)
- Not made: 7, 10 and 11. No schedule with everybody playing all the time and everybody meeting everybody equally often was found for these games
