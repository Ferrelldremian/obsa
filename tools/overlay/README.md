# The game overlay (2 January 2027)
`overlay.js` in the main folder, styles at the end of `phone.css`. Opened from `frame()` in phone.js, for games only, never in a Split Screen window.

- **Tab** at the edge (drag to move). It takes the place of Titan's button while a game is open; "Ask Titan" is in the panel
- **Cards**: `Over.tell({ from, text })` is news and goes away. `Over.ask({ from, text, acts: [{ t, go }], later })` is a question: it folds into the tab after 12 seconds and waits. `later()` runs when the game closes without an answer, so nothing gets lost
- **A game can say something itself**: `parent.postMessage({ drexTip: "Two laps left" }, location.origin)`. Games with `arcade.js` send their score live and games with `score.js` send the final one (`drexPlay`)
- **Tips** for a game: the `TIPS` list. Only write what the game's own code says
- **Settings**: Overlay in games: Everything, Only questions, Off (`drex-phone-over`)
- **Claude's agents**, for the owner only: `says.json` on the branch `claude-says`, `{"list":[{"id":"<task id>","agent":"Games","kind":"asks|done|failed","at":<ms>}]}`. Anyone can read that file, so NEVER put the question or any other words in it. The branch doesn't exist yet; without it DREX looks once every 30 minutes

Test: `node tools/overlay/test.cjs [folder for pictures]`
