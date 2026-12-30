# Compass Arena

DREX > Games > Solo, or on its own at `games/compass.html`. Rebuilt on 28 December 2026 from the page of the same name.

- `games/compass/core.js` rules (bots, city directions), `main.js` screens, compass and sound games. Online rooms come from `games/nearby.js`.
- `node tools/compass/test.js` checks everything that needs no screen.
- Only the true compass is used. Phones send a second reading that starts at a made-up north; mixing the two made the old dial jump.
- Two phones with the same seed meet the same bots, because `bot(seed, number)` decides everything about a bot.
- Without a compass (computers), drag the dial or use the arrow keys, Space fires.
- **Bat ears** (`sonar.js` hears, `bat.js` shows): a 6 ms chirp from 3.5 to 9.5 kHz seven times a second. The microphone's sound is compared with the chirp, so the echo's delay gives the distance. The map takes away whatever sounds the same in every direction (you). `node tools/compass/sonar.js` checks it in pretend rooms with hiss and echoes. The screen is turned round while listening, because the speaker is at the bottom edge.
