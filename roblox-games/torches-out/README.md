# Torches Out (Roblox)
The DREX game as a Roblox game: four runaways with torches, one hunter, a new dungeon every round. Empty seats are filled by computer players, so it can be played alone.
- `src/shared/Core.lua` and `Models.lua` are made from `games/torches/core.js` and `models.js` by `python3 roblox-games/torches-out/tools/translate.py <folder with node_modules/acorn>`. Change the JavaScript, not these
- `src/server` decides everything, `src/client` draws it. Each screen builds the dungeon itself from the seed
- `python3 roblox-games/torches-out/tools/build.py` writes `TorchesOut.rbxlx` (File > Open in Studio)
- `node roblox-games/torches-out/tools/tests/run.mjs <folder with luau-web and API-Dump.json> 844 390` plays six rounds without Roblox and must end with ALL GOOD
- Not published: it needs a Roblox place to go into
