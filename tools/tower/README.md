# DREX Tower

`games/tower.html`, code in `games/tower/`: `floors.js` (14 tiny games), `main.js` (lift, lives, race).

- A tiny game is `{ id, n, how, t, live, c, make(r, k, S) }`. `make` returns `{ tick(dt, inp) -> 1 won / -1 lost, draw(g, c) }` in a 390 x 560 area. `live` means that staying alive until the time is up wins. `k` is the speed.
- `node tools/tower/robots.mjs` lets robots play every floor at four speeds. Run it after any change.
