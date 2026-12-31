# Party games, one phone each (1 January 2027)
- Titan Panic (2-8), Let Go (2-11), Don't Spill (2-11), Same Brain (2-11), Odd Word (3-11), Doodle Chain (3-8). No account needed, so guests can play
- `games/crowd/base.js` is shared: lobby (from `duo.js`), one phone (the host) keeps the whole game `S` and shows it to everybody, the others only send what they do. A new party game is one file with `start, act, tick, time, view, tap` and a page like `games/letgo.html`
- `S` may not use the names `n, _l, _w, d, p, q` for other things
- Secret words travel to every phone and are only hidden on the screen
- Questions, words and sentences: `games/crowd/words.js`. `doodle.js` packs a drawing into text (`pack`, at most 9,000 letters)
- Don't Spill: how much movement is allowed is in `MOOD`, what a jolt costs is in `cost`. On localhost with `?net=local`, `__move(20)` pretends a jolt
- Tests with pretend phones: `npm i playwright-core` and Google Chrome, then `node one.mjs` (11 phones), `node two.mjs [letgo|brain|oddword|doodle]`, `node three.mjs [panic|spill]`. Pictures go to /tmp/t. Covers: `python3 covers.py`

# Guest mode
- `gate.js`: "Play as a guest", only a name, kept in `drex-guest` on the phone. `.../obsa/?guest` opens it straight away. Logging in ends it
- `phone.js`: `guest()` is the name or "". Apps in `NOGUEST`, Casino, Road Radio, X-Ray, leaderboards and missions aren't there for guests. Guests have their own home screen (`drex-home-guest`)
- Guests never get a database account, so the database rules didn't change
