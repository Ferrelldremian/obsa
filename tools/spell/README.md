# Spellfists and Titan's hand signs: how it was checked

- `node tools/spell/test.js` plays 400 fights against each fighter with three pretend players at two speeds, checks that no spell's signs hide another spell, and that every drawn hand (`games/spell/poses.js`) reads back as the sign it should be.
- The sign reader (`games/hands/signs.js`) was scored on photos of 17 signs from the HaGRID project (CC BY-SA 4.0, not kept here), each also mirrored, turned and shrunk: 117 of the 117 hands the tracker found were right, 2 weren't found. `games/spell.html?test` puts the fight in `window.SX`.
- A pretend camera film of those photos started a fight with the palm, cast spells, held the shield and beat Clod. The same way, Titan told the time, took a thumb up as yes and opened the game.
- `cover.html` draws the cover.

Not checked here: a real phone's camera and speed, real moving fingers, sound by ear.

Since the 36-spell version: the test also checks that every spell has its opposite (the same signs backwards) and that all of them can be learned. `burst` and `chips.add` get their numbers from the damage, so they must cope with fractions: a counter that didn't once froze the fight. In the browser every spell was thrown both ways round, and an upright camera film was played in both camera views.

## Chapter 2, one hand and duels (29 December 2026)

- `test.js` now plays all 16 fighters, the one-hand setting, the eight spell books against each other at six, seven and eight spells, and the Gauntlet with its boosts. Aim for every book between about 40% and 60%, and duels of about a minute.
- **Duels** (`duel.js`, `net.js`): the phone that made the room runs `fight()` from `core.js` with `duel` set, for both players. The other phone only sends its signs and its shield, and draws the snapshots and events it gets back. Every message is the whole state, so a lost one doesn't matter. `G.lag` holds a spell in front of the friend for as long as a message takes there and back, so their shield is as good as the host's.
- Two tabs on one computer: `games/spell.html?test&net=local`, make a room, then open `games/spell.html?test&net=local&room=CODE`. Tested that way over WebRTC and, with WebRTC switched off, through the slow path: both sides ended with the same score.
- One hand was tested with a pretend camera film of hand photos (HaGRID, not kept here): signs, the palm in between, and the shield staying up a moment after it.
- Everything a friend's phone says is checked (`goodBook`, `goodLook`, `clean`): only real spells and plain names get in.

## One phone, two people (29 December 2026)

- `pair.js`: the left half of the camera picture is one player, the right half the other, one hand each. Same rules as the online duel, `me` is left and `foe` is right. It has its own screen (`#duo`), its own camera angle and its own drawing of what happens; `main.js` only asks `PR.on`.
- A hand belongs to the half it is in and only changes sides when it is well across the middle. Both have to show a palm to start. With buttons there are nine for each player.
- Tested with a pretend camera film of two hands making different signs at the same time (every sign went to the right player), whole duels with buttons, small and sideways screens, and the online duel and solo fights again afterwards.
