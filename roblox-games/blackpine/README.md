# Blackpine (30 December 2026)
An open-world crime game for Roblox: drive, shoot, rob, get chased, work your way up. Asked by Drex after a Reel by rwaf_rblx ("like this, like GTA 6 working up the missions and shooting, and like Jailbreak"). The place, names, story, cars and code are our own; nothing was copied from that game.

**On Roblox as a PRIVATE game** (universe 10797359190, place 102463750555346). Played in Studio on 30 December: 60 pictures per second, no red errors. Not yet played on a phone or with two players.

## What is in it
- **The county**: 2.5 km wide in studs, real Terrain, a loop road over a mountain pass, town, gas station, bank, prison, farm, trailer park, quarry, sawmill, lake cabin, lookout, radio tower, jewel shop, casino, airstrip, railway with a station and two tunnels, substation. A day lasts 20 minutes
- **Story**: 22 jobs with checkpoints. 1-12: Marlow, Tess, the Kessler Boys, Sheriff Harden. 13-22: Birdie, Vivian Crane, Marlow again, Captain Voss. 10 ranks
- **Robberies**: 4 tills, empty houses (quiet at night), 4 cash machines (lock game or a grenade), Goldie's Jewels (cases, shutter, back door), the smugglers' plane, the bank, the pay train (signal lever, wagon doors, bags), the casino (staff door, 5 lasers, vault), the cash truck, stealing cars for Tess
- **The substation**: cut the power and no alarm works for 75 seconds; the lasers are off too. When it comes back, so do the stars
- **Odd jobs** without end: Contract, Hot Delivery, Getaway Driver, Demolition. Each one done makes the next harder and better paid. Street race
- **14 guns** (5 new kinds of firearm, a shotgun with a drum, grenade launcher, rocket launcher, a bat, a golden revolver for 20 hidden pinecones) and grenades, firebottles, smoke cans
- **23 vehicles**: 18 that a player can own, with 2 motorbikes, a quad, a big rig, an armoured car and a helicopter that flies; the rest is traffic and police
- **Police**: 1 to 5 stars. They go to where they last saw you, not to where you hide. A helicopter from 4 stars on. Smoke blocks their eyes. Arrest = prison: wait 45 seconds or break out
- **Deputy side**: cruiser, calls to answer, arresting wanted players. Players can only hurt each other between deputy and wanted outlaw; that also goes for explosions
- **Life**: townspeople who walk, talk, sit, get scared and jump aside; drivers, traffic lights, parked cars, honking; bar, cinema, motel, apartments; street lamps, lit windows, neon, headlights, sunrise; animals and birds
- 12 colours, 5 upgrades, codes DREX, BLACKPINE and LUCKYPINE. No Robux items

## Files
- `shared/Data.lua` map, guns, enemies, story, prices. Start here to change balance
- `shared/Cars.lua` how vehicles look, drive and fly, `shared/Guns.lua` how guns look, `shared/Make.lua` makes parts
- `server/World.lua` builds the county when the server starts (nothing is stored in the place file), `server/Main.server.lua` rules, `server/Heists.lua` the robberies, `server/Save.lua` saving
- `client/` camera and controls, `Noise.lua` engines, guns, crashes, sirens, `Draw.lua` people, traffic, forest, sky, `More.lua` train, plane, lasers, fire, smoke, pinecones, `Hud.lua` everything written on the screen
- `python3 tools/build.py` writes the .rbxlx

Roblox draws written ground 2 studs higher than the numbers: `low = 2` in `World.lua` makes up for it, the simulator does the same. Set the Workspace attribute `Hour` (0-24) in Studio to choose the time of day.

## Tests (no Roblox needed)
- `node ../tools/luau_check.mjs <folder with node_modules/luau-web> .` checks that every script starts
- `node tools/sim.mjs <same folder> <test.lua>` plays it with solid ground, walls and car physics; `tools/bot.lua` is a robot player that uses the thumb buttons
- `python3 tools/view.py <folder with node_modules/three> 844x390` draws the pictures that SHOT("name") saved
- Done on 30 Dec: the story played to the end several times with different luck, all activities, saving, random button presses, every car round the loop at 25 and 60 frames a second

- Later on 30 Dec: engine sound with gears, tyres, real shots, crashes and siren. Parked cars no longer roll downhill. Losing the same story job again makes enemies hit 14% softer each time (up to 5 times). Three robot players: two finished the story, one stayed stuck hiding from the police in the same place

- Evening of 30 Dec, after the big update: a robot did every robbery with the real button, drove all 17 land vehicles round the loop, flew and landed the helicopter, used every gun and thrown thing, shot down the police helicopter, finished jobs 1-12, jobs 13-22 (once without a break, twice in parts) and all odd jobs; random buttons and nonsense messages gave no errors

- 1 January 2027, the new look (asked with a second Reel by rwaf_rblx): blue evening light most of the time, dark layered pines up to the road, dark asphalt with gravel, people with elbows and knees who hold a gun in both hands and walk without sliding, and `client/Eyes.lua`: first person in the car (V or the eye button changes it), leaning out of the window with a red dot (right mouse or AIM), shells, fire that lights the car, red edges when hit, smaller HUD. Random buttons for 200 s, every robbery, all cars: 0 errors. **Not yet seen in Studio**: `Eyes.grips` (IKControl for the arms of real players) and the feel of the head movement must be looked at there

## Still to do
- Add it to the "github" API key and a publish workflow
- Listen to the sounds in Studio: they were chosen by title and length, nobody has heard them in the game yet. Sound numbers are at the top of `client/Noise.lua`, all from Roblox's own Reference Games and ProSoundEffects (free for every game). The old built-in sounds are the fallback
- Real phone (frame rate with the forest), two real players, a real thumbstick in a car
- Icon, thumbnail, genre, content questionnaire (it has guns and robberies)
