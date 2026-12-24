# Cats vs Dogs 1v1 (Roblox)

A 1v1 game with 12 modes, 19 weapons, 8 small maps and 10 pets. Everything is built by the scripts, so the place file only holds code and lighting.

- **Play:** press PLAY and pick a mode. If nobody joins in 8 seconds, a bot does (its name says so). FRIENDS asks somebody in the server.
- **Chests:** one on each side. Walk up and it gives a random weapon that suits the mode, then refills after 13 seconds. Both players get the same rarity in the same order, so it is fair. Three weapons at most, plus Paws.
- **Inventory:** WEAPONS (stats, KOs, and paint earned at 10, 30 and 80 KOs, and a loadout of 3 for My Loadout), PETS (bought with coins you earn, looks only), STATS.
- **Controls:** phone: FIRE, DASH, JUMP, RELOAD, drag to look. Computer: mouse, left click, 1 to 4, R, Q to dash, right click to zoom the Laser Pointer. Pad: R2, L2, bumpers, X, B.
- **Coming back:** six ranks (Bronze to Champion; losing never drops you out of one), three daily quests, a daily gift that grows for 7 days, and MEOW / WOOF (T on a computer). Bots get better as your rank goes up.
- Nothing costs Robux.

| File | What it holds |
|---|---|
| `src/shared/Data.lua` | weapons, modes, pets, saving. Change numbers here |
| `src/shared/Maps.lua` | the 8 maps. One half is written, the other is the same turned around |
| `src/shared/Kit.lua` | turns lists of shapes into parts |
| `src/server/World.lua` | the lobby and the arenas |
| `src/server/Main.server.lua` | finding a player, matches, every hit, bots, saving |
| `src/client/Client.client.lua` | menus, match screen, controls, camera, effects |

`python3 tools/build.py` writes `CatsVsDogs.rbxlx`. `node tools/tests/run.mjs <folder with luau-web and API-Dump.json> 851 393` plays every mode against a bot outside Roblox and must end with ALL GOOD; `tools/tests/view.py 851x393` draws what it saw. Real Roblox physics can only be checked in Studio.

**Lava Island** is Drex's own Studio map ("Dogs and Cats", terrain). It joins the 8 maps only when the scripts run inside that place. The lava hurts and throws you up.

Not published. There is no publish workflow for this folder on purpose.
