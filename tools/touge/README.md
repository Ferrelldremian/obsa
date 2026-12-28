# DREX Touge

Top-down 3D drifting on four Japanese mountain passes. DREX > Games, or `games/touge.html`. The same game, without the online parts, is also a private page on claude.ai.

- `games/touge/track.js` the roads, `physics.js` cars and how they drive, `rival.js` the eight rivals and their driving, `world.js` the mountain, `textures.js` every surface, `fast.js` trees as flat pictures and shadows worked out once (this is what keeps phones fast), `carmodel.js` car shapes, `fx.js` light, weather, smoke, `sound.js` and `music.js` all made live, `party.js` a race with friends, `main.js` menus, camera, points, replays.
- `drex.js` is only for DREX: online rooms (Supabase to meet, WebRTC to play), leaderboard, quests, name. Without it the friends mode, tilt and video saving are hidden.
- Rooms: 4 letters, up to 4 phones, `?room=CODE` joins straight away. The first phone is the host and picks the road; if it leaves, the oldest one left takes over. Every phone drives its own car and tells the others where it is.
- Saved in `drex-touge-1` on the phone. The leaderboard uses the best drift run.
- `python3 tools/touge/build.py in FOLDER` brings changes from the Claude page, `out FOLDER` goes the other way. `cover.py` makes the card picture.
- Open the page with `?test` for `window.__g`. Two tabs on one computer: add `?test&net=local`.
