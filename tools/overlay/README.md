# The game overlay (2 January 2027)
`overlay.js` in the main folder, styles at the end of `phone.css`. Opened from `frame()` in phone.js, for games only, never in a Split Screen window.

- **Tab** at the edge (drag to move). It takes the place of Titan's button while a game is open; "Ask Titan" is in the panel
- **Cards**: `Over.tell({ from, text })` is news and goes away. `Over.ask({ from, text, acts: [{ t, go }], later })` is a question: it folds into the tab after 12 seconds and waits. `later()` runs when the game closes without an answer, so nothing gets lost
- **A game can say something itself**: `parent.postMessage({ drexTip: "Two laps left" }, location.origin)`. Games with `arcade.js` send their score live and games with `score.js` send the final one (`drexPlay`)
- **Tips** for a game: the `TIPS` list. Only write what the game's own code says
- **Settings**: Overlay in games: Everything, Only questions, Off (`drex-phone-over`)
- **Claude's agents**, for the owner only: `says.json` on the branch `claude-says`, `{"list":[{"id":"<code>","agent":"Games","kind":"asks|done|failed","at":<ms>}]}`. Anyone can read that file, so NEVER put the question or any other words in it. The agents of the control center write it with `node tools/overlay/say.cjs say Games asks <task id>`, and take an answered question out with `clear <task id>`. DREX looks every 2 to 3 minutes and shows news from the last 6 hours once

- **Controller**: one button the game doesn't use (View, Share, Create or Select at first). Short press: the marked answer, or open the panel. Hold: later, or close. D-pad: move the mark. The player can pick another button in the panel (`drex-over-pad`). If the open game needs that button, a free one (8, 11, 10) is taken for that game. **A new game that reads a controller must go into `READS` in overlay.js, and if it uses other buttons than 0 to 7 and 9, into `busy()` too.** In Snow Rally's own menus the D-pad moves both the menu and the mark
- An answer that opens a new page has `win: 1`, because a browser may refuse that from a controller

Tests: `node tools/overlay/test.cjs [folder for pictures]` and, with a pretend controller, `node tools/overlay/pad.cjs [folder for pictures]`
