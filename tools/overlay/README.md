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

## Outside DREX (`overlay-out.js`, v223)
`overlay.js` decides what is worth telling, `overlay-out.js` shows it over other games and apps. Same cards, same "Everything / Only questions / Off". The switch is Settings > Overlay over other games (`#phOvGames`; `#phOut` is Log out, don't mix them up).

- **Android app 2.7 (DrexApp/5)**: `OverService.java` draws the tab, cards and panel over any app, only after the switch and Android's "Display over other apps", and only while DREX is out of sight. The page talks to it with `prompt("drex-over:state|on|off|info:{}|card:{}|open:https://...")`, it answers with `DrexOver_on("up"|"down"|"act"|"titan")`. Unanswered questions are asked again in DREX. It can't read the game and gets no keys or controller. If DREX is closed completely, the overlay goes too
- **Computer, Chrome or Edge**: a small window that stays on top (Document Picture-in-Picture). Works over windowed and borderless games, not over exclusive full screen. DREX has to stay open in its tab
- **iPhone, iPad, consoles**: not possible, so there is no switch
- The app's signing key is only kept in GitHub's build cache, which is emptied after about a week without a build (the last one before this was 23 December). If the key is gone, the new app can't be installed over the old one, and removing the old one erases what is saved in it
- Android's own Settings and some bank apps hide every overlay

Tests: `xvfb-run -a node tools/overlay/out.cjs [folder for pictures]`, and the real app in an emulator with `.github/workflows/over-test.yml`. pad.cjs can fail in Snow Rally on a slow machine, because a short press then counts as holding
