# Skyhook
A 3D story game in the DREX Games app (`games/skyhook.html`): a courier with a grapple hook goes after box 19 on the giant plane Goliath. 6 chapters, 10 hidden tapes, 3 endings. Original story and models; a Reel the owner sent (a plane shooter made in Roblox) was the style reference.
- `games/skyhook/story.js` every spoken line. `core.js` the chapters, moving, the hook, robots and rules (no drawing). `models.js` the shapes. `main.js` drawing, controls, voices, music, menus
- `games/skyhook/v/` the voices, made by `python3 tools/skyhook/voices.py` (Supertonic 3 by Supertone, Open RAIL-M, computer-made)
- `node tools/skyhook/test.js 0 normal 20` a computer player finishes every chapter 20 times. Run it after changing a chapter
- `python3 tools/skyhook/play.py 390x780` pictures of every scene, `flow.py` taps through menus and all endings, `cover.py` makes the Games app picture. They need `python3 -m http.server 8765` in the repo
