# Magnet for Robots (Roblox)
Fire a giant magnet at robots, win the tug of war, put them to work, and mix any two into a new one. The Roblox version of the DREX game in `games/magnet/`.

Experience 7207019886, place 87002703389836 (an old private practice game called "Loop", reused on 22 Dec 2026). **Private** until the owner says otherwise.
Pushing changes in this folder to `main` publishes it (`.github/workflows/roblox-magnet-publish.yml`).

- `src/shared/Rules.lua` rules, prices, names, saving format (same numbers as `games/magnet/core.js`)
- `src/shared/RobotData.lua` the robots, made by `node tools/export_models.mjs` from `games/magnet/models.js`. `Robots.lua` builds them from parts
- `src/server/World.lua` the map. `Main.server.lua` the game: the server owns all coins and robots and decides every catch
- `src/client/Client.client.lua` aiming, the tug of war, menus, drawing
- `python3 tools/build.py` makes `MagnetForRobots.rbxlx`
- `tools/tests/run.mjs` plays the game outside Roblox in the real Luau engine, checking every name against Roblox's API list. `view.py` draws what it looked like

The tests can't replace playing it in Roblox: physics, sounds, real saving and speed on phones are only seen there.
