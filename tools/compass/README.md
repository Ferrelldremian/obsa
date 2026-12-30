# Compass Arena

DREX > Games > Solo, or on its own at `games/compass.html`. Rebuilt on 28 December 2026 from the page of the same name.

- `games/compass/core.js` rules (bots, city directions), `main.js` screens, compass and sound games. Online rooms come from `games/nearby.js`.
- `node tools/compass/test.js` checks everything that needs no screen.
- Only the true compass is used. Phones send a second reading that starts at a made-up north; mixing the two made the old dial jump.
- Two phones with the same seed meet the same bots, because `bot(seed, number)` decides everything about a bot.
- Without a compass (computers), drag the dial or use the arrow keys, Space fires.
- **Bat ears** (`sonar.js` hears, `bat.js` shows): a 6 ms chirp from 3.5 to 9.5 kHz seven times a second. The microphone's sound is compared with the chirp, so the echo's delay gives the distance. The screen is turned round while listening, because the speaker is at the bottom edge.
  - **Walls are mirrors for sound.** The echo comes from the spot straight opposite, never along the line you point at. So the map (`box`) looks for echoes that swell as you turn towards them, and fits four walls at right angles. The first version (v191) drew one dot for each direction and got about half the real size.
  - `room.js` is the pretend room: mirror walls, floor, ceiling, furniture, a body, the phone held out in front. `node tools/compass/sonar.js` tries 160 of them. Test there first.
  - Nothing may buzz while it listens, and sounds must stay below about 1.5 kHz (`"sine"`), or they drown the echoes.
  - "Check my phone" tells whether the phone hears itself, and copies numbers to send on.
