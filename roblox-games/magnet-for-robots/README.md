# Magnet for Robots (Roblox)
Fire a giant magnet at robots, win the tug of war, put them to work, and mix any two into a new one. The Roblox version of the DREX game in `games/magnet/`.

Experience 7207019886, place 87002703389836 (an old private practice game called "Loop", reused on 22 Dec 2026). **Private** until the owner says otherwise.
Pushing changes in this folder to `main` publishes it (`.github/workflows/roblox-magnet-publish.yml`).

- `src/shared/Rules.lua` rules, prices, names, saving format (started from `games/magnet/core.js`; now has 8 areas, 32 robots, training, Volts and perks, daily gift, quests, 25 goals)
- `src/shared/RobotData.lua` the robots, made by `node tools/export_models.mjs` from `games/magnet/models.js`. `Robots.lua` builds them from parts
- `src/shared/Extra.lua` the 8 robots and scenery of the Haunted Arcade and Candy Reactor (Roblox only)
- `src/shared/Sights.lua` the landmarks, wall pictures, plaza fountain and trees, and the 13 magnets players can earn (looks only, never sold)
- `src/shared/Shop.lua` the Robux shop. Put each pass or product id in here once it is made on the Creator Dashboard; 0 = hidden. Nothing random is sold
- `src/server/World.lua` the map. `Main.server.lua` the game: the server owns all coins and robots and decides every catch
- `src/client/Client.client.lua` aiming, the tug of war, menus, drawing
- `python3 tools/build.py` makes `MagnetForRobots.rbxlx`
- `tools/tests/run.mjs` plays the game outside Roblox in the real Luau engine, checking every name against Roblox's API list. `view.py` draws what it looked like

The tests can't replace playing it in Roblox: physics, sounds, real saving and speed on phones are only seen there.

Mega Bot: every 7 minutes a giant robot walks out for 75 seconds and the whole server fires at it (`BOSS` in Rules). Everyone who hit it gets coins, and 2 Volts if it goes down.

Words: every label is TextScaled inside its box (see `new` in the client), because Roblox's text size setting makes plain TextSize words bigger than their boxes.
`node tools/tests/pace.mjs /tmp/lu` plays 14 hours to check the pace: first Overdrive about 80 min, second about 200, sixth about 10 hours.

## Easy start, codes and the shop (23 Dec 2026)

- New players go straight into hunting. For the first 6 catches a green spot shows where to aim and pulls a close shot onto it (`G.lead`), and the first pulls are gentle (`Rules.pullRatio`).
- The button to press next glows yellow (`coach` in the client): BOOST, then MIX, then QUESTS.
- Free codes are in `Rules.CODES` (ROBOT, MAGNET), typed in under SHOP, once per player.
- The Robux shop is on: ids are in `src/shared/Shop.lua`, prices are read from Roblox. Managed pricing and free trials are off.

Luck is free: it grows with the number of robots caught (`Rules.LUCKY`). It must never be sold for Robux, coins or anything that Robux can buy, because Roblox treats that as a paid random item (the content form says there are none).

Store pictures in `art/` are now drawn by `tools/art/store.py` (repo root), which looks better than `pictures.py`. The world boards use the ordered data stores `MagnetTop_caught_v1` and `MagnetTop_found_v1`.
