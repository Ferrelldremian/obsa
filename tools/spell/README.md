# Spellfists and Titan's hand signs: how it was checked

- `node tools/spell/test.js` plays 400 fights against each fighter with three pretend players at two speeds, checks that no spell's signs hide another spell, and that every drawn hand (`games/spell/poses.js`) reads back as the sign it should be.
- The sign reader (`games/hands/signs.js`) was scored on photos of 17 signs from the HaGRID project (CC BY-SA 4.0, not kept here), each also mirrored, turned and shrunk: 117 of the 117 hands the tracker found were right, 2 weren't found. `games/spell.html?test` puts the fight in `window.SX`.
- A pretend camera film of those photos started a fight with the palm, cast spells, held the shield and beat Clod. The same way, Titan told the time, took a thumb up as yes and opened the game.
- `cover.html` draws the cover.

Not checked here: a real phone's camera and speed, real moving fingers, sound by ear.
