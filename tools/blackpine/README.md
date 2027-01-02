# Blackpine for the phone (`games/blackpine.html`, 2 January 2027)
Drex: "Like any RPG game. Just for my phone, so I don't have to connect my PC. Lessons and styles, abilities, skills, equipment and resources. Good design instead of emojis. And inventory." The county, people and story are our own, from the Roblox game `roblox-games/blackpine`. This is a separate game in the browser: nothing here changes the Roblox one.

## What is in it
- The whole county in 3D: town, 12 places, a mountain road, lake, forest, day and night, traffic, townspeople, deer
- 20 story jobs, endless jobs on the board (5 kinds), 9 camps, 7 robberies with a lock game, police with 5 stars, 24 crates, 20 golden pinecones
- **Skills** (36 in six roads, a point with every level), **abilities** (12) and **fighting styles** (6): the last two are learned in 17 **lessons** from six teachers. Every lesson is a small exercise
- **Gear**: 9 places to wear it, 37 kinds, 5 rarities, 20 kinds of lines, 12 legends. Improve, change a line, take apart, lock, compare, wear best
- **Resources** (13), 21 recipes, a home with bed, bench, garden and safe, 7 cars with tuning and paint

## Files (`games/blackpine/`)
- `data.js` every number, place and text. Start here to change balance or add a job
- `rules.js` levels, items, skills, shops, saving. No drawing. `land.js` heights, roads, solid things, what grows where
- `build.js` cars and items made from simple solids, and their pictures. `world.js` everything you see. `sound.js` all sounds, made in the phone
- `game.js` you, enemies, cars, police. `quest.js` story and jobs. `lessons.js` the exercises. `ui.js`, `style.css`, `icons.js` the screens. `state.js` what they share
- Look: American road signs. Green = where to go, brown = woods and home, yellow = do this now. Each road of skills has the shape of a real sign. Font Overpass (SIL Open Font License), in the folder
- Saved on the phone as `drex-blackpine`. `mend()` in rules.js fills in what an old save doesn't have: never rename a key. Leaderboard score: `score()`
- New names for gear and resources must differ: both use the same list of pictures

## Tests
- `node tools/blackpine/test.mjs` rules, land, pictures, icons, saving, fair fights
- `node tools/blackpine/play.js 100 0` a robot plays the story. Finished all 20 on 2 January 2027
- `node tools/blackpine/monkey.js` random presses. `node tools/blackpine/indrex.js` opens it from DREX's Games screen. `node tools/blackpine/cover.js` makes the card
- Not tested: a real phone (speed, heat, sound by ear), how hard it feels to a person

## Ideas left
Two players, story told with voices, heists inside buildings, a boat on the lake, Birdie's helicopter to fly, the same skills and bag in Skyhook
