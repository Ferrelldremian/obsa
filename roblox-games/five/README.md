# Five new Roblox games (24 Dec 2026)
| Game | Folder | Universe / place | State on 24 Dec |
|---|---|---|---|
| Shhh! Sleeping Giant | giant | 10793896310 / 116234600808354 | public |
| Boss for a Day | boss | 10793897114 / 70901839166447 | public |
| One More Floor | floor | 10793897527 / 106159369400273 | public |
| Last Slice | slice | 10793898577 / 95426597060000 | Studio says public, Roblox's data says private |
| Don't Drop the Cake | cake | 10793900594 / 77486284544470 | private, no description |

Added later the same day, on Roblox as private games (making them public was refused with the same message):

| Game | Folder | Universe / place |
|---|---|---|
| My Pet Black Hole | hole | 10793936008 / 122481930889179 |
| Storm Train | train | 10793937208 / 124725146404734 |
| Look Busy! | busy | 10793937594 / 90417317567944 |
| Rocket Toilet | toilet | 10793935575 / 73634100090713 |
| Wall Panic! | wall | 10793934854 / 108203283874571 |
| Colour Clash | paint | 10793957569 / 112663798052330 |
| Kitchen Defence | kitchen | 10793957027 / 105768732432349 |
| Monster Hotel | hotel | 10793957292 / 92231816738350 |

- Studio-only test switches: player attributes `TestLevel` (hole) and `TestCoins` (toilet); workspace attributes `TestDist`, `TestBad` (train) `TestDay` (busy), `TestWave` (kitchen), `TestCoins` (hotel), `TestCut` (paint)
- Studio's screenshot tool does not draw floating words (BillboardGui), so names and "!" signs look missing there
- `common/` is shared by all of them: Kit (shapes), Base (saving, coins, upgrades, quests, gifts, leaderboard), UI (menus, sounds, effects)
- `python3 tools/build.py [cake|slice|floor|boss|giant|hole|train|busy|toilet|wall|paint|kitchen|hotel]` writes the .rbxlx. Test it in Studio, then publish with File > Publish As over the existing game. Or push to main: `roblox-new-games-publish.yml` publishes the ones that changed
- Release limit: after three games went public in one day Roblox answered "Something went wrong. Wait a moment and try again" for the rest. Try again another day: File > Manage Audience
- `node ../tools/luau_check.mjs <folder with node_modules/luau-web> .` checks that every script starts. Run it before every publish
- Not tested on a real phone or with a second real player. No icons, thumbnails or genre yet (the genre locks for 3 months, so it is the owner's choice)

## Upgrade of 24 December, evening (NOT published yet)
- `common/` now has pets (Pets.lua), levels, trophies, presents for playing, codes (DREX, MYGAMES), a friend bonus, music (`music` in each Data.lua), an opening curtain, clouds and dust
- New games written, not on Roblox yet: Sky Fishing (`fish`), Cart Crash (`cart`), Giant Garden (`garden`)
- Sky Fishing was played by a script in Studio without errors, but nobody has seen it on screen. Cart Crash and Giant Garden have only been checked for broken scripts
- Before publishing: look at each new game and at two or three older ones in Studio, then publish every game by hand from the Actions tab (the commits used [skip ci], so nothing goes out by itself)
- Studio-only switches: `TestCoins` (fish, garden), `TestGrow` (garden)

## Party games of 24 December, late evening (NOT on Roblox yet)
| Game | Folder | What it is |
|---|---|---|
| Spot the Human! | spot | Everybody looks like a robot, some are players. One Inspector looks for them; orders (freeze, dance) make people slip up |
| Pass the Bomb! | bomb | Tag with a ticking bomb, last one standing wins. Three maps; people who are out drop gifts |
| Hamster Sumo! | sumo | Bonk each other off a falling floor. Damage makes hamsters fly further. Three kinds of rounds |
| Dragon Thieves! | thief | Carry treasure from a sleeping dragon to your den, steal from the other dens. Too much noise wakes the dragon |
| Pillow War! | pillow | Pink against Blue, five a side. Pillows put people to sleep; the teddy is worth 5 points |
| Slime Rising! | climb | A race up a tower that is new every round, with slime coming up from below |
| Disco Drop! | disco | A colour is called; stand on it before the rest of the floor falls. Faster every time |
| Goo Tag! | goo | One player is a goo monster and everybody it touches joins in. Soap washes monsters clean |

- Made for up to 12 players (Dragon Thieves has 8 dens, so 8 players: set that in Studio); bots fill the empty places, so they also work alone
- `common/Arena.lua` is shared by these eight (bots, list of players, clock, the vote for the next round, emojis, the winner's crown, win streaks). `build.py` only puts it in them
- `node tests/run.mjs <folder with luau-web and API-Dump.json> <spot|bomb|sumo|thief|pillow|climb|disco|goo>` plays four rounds outside Roblox, with bots and three pretend players. Then `cats-vs-dogs/tools/tests/view.py` draws the pictures
- `common/UI.lua`: things added after the start are now the right size on phones at once. That changes every game, so look at one or two older ones before publishing
- `node tests/tower.mjs <same folder>` measures every jump in 250 towers of Slime Rising
- Not played inside Roblox yet, and not with real people. After the first publish by hand, add their ids to `roblox-new-games-publish.yml`
- Every game has 5 or more modes or places (lists in each Data.lua), and people vote between three of them. `MODES=0` or `MODES=3` in front of the test plays them all in order

## Checked on 25 December (published the same night to the 13 games that have a place)
- `../tools/sim/shots.mjs` draws all 22 games and their menus without Roblox, at any screen size. On a phone held upright the score box covered QUESTS and the numbers in most games: `fit` in `common/UI.lua` now moves whatever a game shows along the top to under the corner buttons, and the corner buttons are bigger on phones
- FISH BOOK, PLACES and START WAVE had two UIScales (one for size, one for the press effect), so their size was wrong: `UI.scaled` now uses the one that is there
- All eight party games are on main now. They have no Roblox place yet

## 25 December 2026, evening: Headwind (`wind`) and the first real Studio test
- **Headwind** is the Roblox version of the browser game. A sand desert made with Terrain, a crawler you drive and shoot from, five guns, a dome, an EMP and a dash, five missions (salvage, stop the Colossus, hold the rig, shoot down the Vulture, the Salt King), three bosses, capes and flags that move in the wind. Missions are co-op for everybody in the server and work alone
- Ground height is one sum in `wind/Data.lua` (`D.h`), used by the server and by every screen. Raiders are numbers on the server and are drawn by each screen
- Studio-only switches: workspace attributes `TestMission` (1 to 5) and `TestTouch` (thumb buttons)
- It needs real Terrain, so `tools/sim` can't play it. Test it in Studio
- Played in Studio by a script: missions 1, 2, 4 and 5 were won, mission 3 was watched up to wave 2. Seen on a simulated Galaxy A16. Not played by real people, with two players or on a real phone
- The eight party games, Sky Fishing, Cart Crash and Giant Garden were opened and played in Studio: no errors
- `common/UI.lua`: on small phones held sideways, whatever a game shows at the top now stands beside the corner buttons and not over them

## 1 January 2027: one shared update for every small game (branch `roblox-games-tab`, NOT published until it is merged to main)
- **GAMES tab** and a 🎮 button: 20 public games, one tap (and a second one to be sure) and you are there. The list is `common/Games.lua`; add a game when it goes public. Somebody who comes from another game gets welcome coins, once for each game
- **Weekly goal**: ten times a daily quest, pays eight times as much, new every Monday (UTC). **Seven days of gifts** are drawn in QUESTS
- **Weekend party**: 50% more coins on Saturday and Sunday (UTC), by itself
- **INVITE** button in GIFTS: coins for a brand new player who joins from an invite, and for the friend who sent it
- Two new pets (Panda, Unicorn), code HAPPY2027, and one question about favourites after eight minutes, once in a lifetime
- Saves: only new fields (`wk`, `wq`, `from`, `fav`), old saves load as before
- `node ../tools/sim/shared_test.mjs cake,hole` checks all of this, with an old save too. Teleports, invites and the favourite window can only be seen in the real Roblox app, not in Studio

## 1 January 2027, evening: Wall Panic! and Colour Clash upgrade (branch `roblox-wall-and-clash`, NOT published until it is merged to main)
- **Wall Panic!**: two new poses (HERO from wall 8, SPLITS from wall 10, keys 7 and 8), three new walls (`fast` express wall, `one` hole for everybody, `dark` lights out), every fifth wall is gold and pays 3x, perfect poses in a row pay 25% more each time (up to double), five studios that change after every game (`D.STAGES`). What is special about a wall is now shown in the pose box, so words no longer lie on top of each other on phones
- **Colour Clash**: two new power-ups (`roller` paints a long cross, `ice` slows everybody else down), three new rounds (Snip Hunt, Power Party, Land Barons), a crown on the leader (cutting that line pays 4x), three new sheets of paper
- One new look each, at the end of the list, so old saves keep what they bought
