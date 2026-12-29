# Compass Survival

`games/survive.html` + `games/survive/`. Co-op survival for 1 to 6 phones in real places, flat or in 3D.

- `core.js`: all the rules, no drawing. The host's phone runs `step()`, the others get `pack()` seven times a second and send back what they did (`act`)
- `place.js`: the places. Tamarind Square comes from the Maps app (`tamarind.js`, `tamarind_nav.js`), streets come from `street/map.js` (OpenFreeMap; its credit has to stay on screen). What a shop is called decides its loot
- `view3.js`: people, bots, loot and the beacon in 3D, plus `buildTown()` for streets. Tamarind uses `real3d.js`: its `kit` gives us the scene and lets the game hold the camera
- `net.js`: the room, on top of `../live.js`. If the host leaves or its screen goes dark, the next phone carries on from its last copy
- `main.js`: screens, thumbs, compass, sound. `icons.js`: the little pictures
- `play.mjs`: robots play it to check the balance: `node tools/survive/play.mjs [players] [games] [0 garden, 1 walkways, 2 car park]`. They shoot badly, so about half of them should die on night 4 or 5
- Try two players on one computer: open `games/survive.html?net=local` in two tabs on localhost
