# Torches Out (Roblox)
The DREX game as a Roblox game: four runaways with torches, one hunter, a new dungeon every round. Empty seats are filled by computer players, so it can be played alone.
- `src/shared/Core.lua` and `Models.lua` are made from `games/torches/core.js` and `models.js` by `python3 roblox-games/torches-out/tools/translate.py <folder with node_modules/acorn>`. Change the JavaScript, not these
- `src/server` decides everything, `src/client` draws it. Each screen builds the dungeon itself from the seed
- `python3 roblox-games/torches-out/tools/build.py` writes `TorchesOut.rbxlx` (File > Open in Studio)
- `node roblox-games/torches-out/tools/tests/run.mjs <folder with luau-web and API-Dump.json> 844 390` plays six rounds without Roblox and must end with ALL GOOD
- On Roblox since 24 Dec 2026: universe 10793911372, place 132168439553619. Private: Roblox refused the public release (see roblox-games/five/README.md). No description or icon yet. Updates are published from Studio (File > Publish), there is no workflow
