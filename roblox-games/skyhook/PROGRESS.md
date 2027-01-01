# Skyhook on Roblox: where things stand (1 Jan 2027)
**New, 1 Jan 2027: mission 9, the extra job "The Flying Bank"** (the owner's Reel by itsnezz.dev: a plane robbery). Open from the start, in both versions. Hook on to the bank's tail, clear the roof, blow a hole in it, fight through the cabin while papers fly out, blow the vault, take three bags, two jets tear the side open, shoot them down, hook on to Dot's plane. Height and speed at the top, four things you carry at the bottom. Code: `jack()` and `raptor()` in `core.js`; `C.STORY` is the number of story missions, and the mission after them is the extra job. 17 new lines (q0 to q16): `art/voices2.ogg` is made but NOT uploaded to Roblox, so there they are words only until its id is in `Ids.lua` (VOICES2). Checked outside Roblox only: 9 of 9 missions end the same in both versions, all played on the screen with no errors, at computer and phone sizes. Never seen in real Studio.

## Older notes (23 Dec 2026, 5pm)
Published to Roblox: universe 7273780240, place 124758117988603 (the old practice game "Loops Timer bridge"). A push to main that changes this folder publishes it. The DREX app on main still has the older rules (v135), so `same.mjs` only matches on the `skyhook-upgrade` branch.

## Done
- 100 sculpted models (`tools/skyhook/hi/`: `people.py`, `machines.py`; `pack.py pbr` bakes and packs them). Uploaded to the owner's account; ids in `art/ids.json`. Studio's importer turned them 180 degrees, `Rig.mesh` turns them back.
- Music: 7 original pieces (`tools/skyhook/music/make.py`, FluidR3 sounds, MIT). Voices: all 131 lines in one file (`voices_roblox.py`). Uploaded; ids in `src/shared/Ids.lua`, cut points in `src/shared/Sound.lua`.
- 3 painted skies (`tools/skyhook/sky/sky.c`), 18 pictures uploaded, ids in `Ids.lua`.
- Seen working in real Studio: menu, mission 3 from start to finish, start of mission 2. Fixed there: empty menu, lamps too bright, haze.
- 23 Dec evening: three side jobs in every mission (24 tokens) and Dot's workshop with 8 pieces of gear, in both versions. Rules in `core.js` (`JOBS`, `GEAR`), checked the same in Luau. Tested outside Roblox only.
## Not checked yet
- Test copy 7 was never opened: the swap of the left and right sky sides, and the rail material. Roblox missions 1, 4, 5, 6, 7 and 8 with the new models. Music and voices have never been listened to. Phones.
- The mouse stays in the middle after playing when Claude controls the PC (Roblox's own menu too), so a person with a real mouse must check the pause menu.
## Next
1. `python3 tools/make_test_copy.py 8` makes a self-playing test (N next mission, K fast, M normal speed). Open it in Studio and look at every mission.
2. Open `Skyhook.rbxlx`, File > Publish to Roblox as a new private game, then add a publish workflow like Magnet's.
3. DREX: use `games/skyhook/models.bin` and `games/skyhook/m/*.mp3` in `main.js` (made, not wired in yet). Then a new version number and a yes from the owner.
4. Better missions: side jobs and gear are in; the missions' own layouts are still the old ones.
