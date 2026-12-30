# Blackpine (30 December 2026)
An open-world crime game for Roblox: drive, shoot, rob, get chased, work your way up. Asked by Drex after a Reel by rwaf_rblx ("like this, like GTA 6 working up the missions and shooting, and like Jailbreak"). The place, names, story, cars and code are our own; nothing was copied from that game.

**Not on Roblox yet.** `Blackpine.rbxlx` opens in Studio. It has never been opened in Studio or played by a person.

## What is in it
- **The county**: 2.5 km wide in studs, real Terrain, a loop road over a mountain pass, town, gas station, bank, prison, farm, trailer park, quarry, sawmill, lake cabin, lookout, radio tower. A day lasts 20 minutes
- **Story**: 12 jobs with checkpoints (Marlow, Tess, the Kessler Boys, Sheriff Harden), 8 ranks
- **Any time**: 4 tills, the bank (drill, hold, bags), the cash truck, stealing cars for Tess, street race
- **Police**: 1 to 5 stars. They go to where they last saw you, not to where you hide. Arrest = prison: wait 45 seconds or break out
- **Deputy side**: cruiser, calls to answer, arresting wanted players. Players can only hurt each other between deputy and wanted outlaw
- 8 cars to buy (plus cruiser and cash truck), 12 colours, 5 upgrades, 5 guns. Codes DREX and BLACKPINE. No Robux items
- From the Reel's comments: only half of what you carry is lost and stashed money is safe, shots land at once, jumping makes you miss

## Files
- `shared/Data.lua` map, guns, enemies, story, prices. Start here to change balance
- `shared/Cars.lua` how cars look and drive, `shared/Make.lua` makes parts
- `server/World.lua` builds the county when the server starts (nothing is stored in the place file), `server/Main.server.lua` rules, `server/Save.lua` saving
- `client/` camera and controls, `Noise.lua` engines, guns, crashes, sirens, `Draw.lua` people, traffic, forest, sky, `Hud.lua` everything written on the screen
- `python3 tools/build.py` writes the .rbxlx

## Tests (no Roblox needed)
- `node ../tools/luau_check.mjs <folder with node_modules/luau-web> .` checks that every script starts
- `node tools/sim.mjs <same folder> <test.lua>` plays it with solid ground, walls and car physics; `tools/bot.lua` is a robot player that uses the thumb buttons
- `python3 tools/view.py <folder with node_modules/three> 844x390` draws the pictures that SHOT("name") saved
- Done on 30 Dec: the story played to the end several times with different luck, all activities, saving, random button presses, every car round the loop at 25 and 60 frames a second

- Later on 30 Dec: engine sound with gears, tyres, real shots, crashes and siren. Parked cars no longer roll downhill. Losing the same story job again makes enemies hit 14% softer each time (up to 5 times). Three robot players: two finished the story, one stayed stuck hiding from the police in the same place

## Still to do
- Open in Studio, play, publish as a new private place, then add it to the "github" API key and a publish workflow
- Listen to the sounds in Studio: they were chosen by title and length, nobody has heard them in the game yet. Sound numbers are at the top of `client/Noise.lua`, all from Roblox's own Reference Games and ProSoundEffects (free for every game). The old built-in sounds are the fallback
- Real phone (frame rate with the forest), two real players, a real thumbstick in a car
- Icon, thumbnail, genre, content questionnaire (it has guns and robberies)
