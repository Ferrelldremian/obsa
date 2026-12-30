# Live Wire: how it was made and checked

From a Reel (30 December 2026): pinch with both hands, pull a glowing string out of the air, flick it to play a note. Own name, look, code and rules.

- `games/livewire/core.js` rules, `songs.js` songs, `sound.js` all sounds (worked out on the phone), `hands.js` pinches and flicks, `draw.js` painting, `main.js` the rest. The camera part is `games/hands/track.js`, which got two extras: `rest` (how long it rests between pictures) and `snap` (the exact picture the points belong to, so the bones sit on the hands).
- `node tools/livewire/test.mjs`: every song has whole bars, a chart for three levels and no two fast notes for the same hand; three pretend players play 200 games of Blackout each. Aim for one to two minutes a game.
- `games/livewire.html?test` puts everything in `window.LW`. `LW.feed(list, ratio)` takes lists of 21 points, so made-up hands can play. That is how pulling, flicking, bending, snapping, the lesson, Blackout and songs were played by script.
- The real tracker ran on a camera film of hand photos (fingerpose 0.1.0, MIT): the points sit on the hands. That test computer reads 2 pictures a second, a phone reads many more.
- A melody is only free to use when its maker died long ago. Don't add newer songs.

Not checked: a real phone, a real pinch (there was no photo of one), how late a flick feels, sound by ear, filming on a phone.

## X-ray (30 December 2026)
From a second Reel: frames pulled open with two hands, with bones inside. Own look and code. `xray.js` frames, looks and bones, `face.js` turns six points of the face into where the skull is and which way it looks, `skull.py` makes `skull.bin` from formulas. `livewire.html?mode=xray` puts X-ray first (Trick Cam links to it). Tested with a film of a public test photo and made-up hands. Not tested: a real phone.
