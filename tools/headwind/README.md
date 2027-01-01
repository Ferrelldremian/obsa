# Headwind

3D cyberpunk desert game: 8 story chapters, raids, a big battle and endless waves. DREX > Games, or `games/headwind.html`. The same game is also a private page on claude.ai.

- `games/headwind/engine.js` picture, sound and effects, `models.js` everything you see (all made in code), `maps.js` places, `actors.js` fighters and big machines, `raid.js` the desert, crawlers and chapters 1, 3 and 8, `story.js` cutscenes and the other chapters, `deploy.js` the war table, `net.js` what players tell each other, `game.js` controls, missions and menus.
- `drex.js` is only for DREX: online rooms (Supabase to meet, WebRTC to play) and the log for quests. `addons/` are files from three.js 0.170 (MIT); three itself is `vendor/three.module.min.js`.
- Codes: T raid together, V raid against each other, W big battle. `?room=CODE` opens the menu with the code filled in.
- Big machines are solid through `pushOut` in `actors.js`. `unstick` in `game.js` is the last resort when someone is boxed in.
- Saved in `headwind` on the phone.
- `python3 tools/headwind/build.py in FOLDER` brings changes from the Claude page, `out FOLDER` goes the other way. `cover.py` makes the card picture.
- Open the page with `#test` for `window.HW` (step, load, G). Two tabs on one computer: add `?net=local`.
- Plane heist `jack` (1 Jan 2027, look of a Reel Drex sent): `jet.js` has the plane, the clouds, flying paper, the jets, the item bar with the height pill and the mission. Checkpoints 0-3.
