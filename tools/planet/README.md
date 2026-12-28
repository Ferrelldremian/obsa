# The Echo Planet

DREX > Games > Solo, or `games/planet.html`. One file, no libraries, no server.

- Order inside the script: land and rivers, languages, 10,000 years, legends, plates and ores, views, close-up tiles (a worker), airship game, start-up.
- The same word must always give the same planet. Don't change the order or number of `R()` calls in `terrain`, `history` or `geology`. `node tools/planet/test.js` guards this.
- If the history code ever does change on purpose, raise the `'1/'` key in `grow()`: phones keep the last planet's history in IndexedDB (`echo-planet`).
- Best score is saved as `drex-arcade-planet` and sent with `submit_score` (game `planet`): (31 - days) x 1000 + coins / 10.
