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

- Studio-only test switches: player attributes `TestLevel` (hole) and `TestCoins` (toilet); workspace attributes `TestDist`, `TestBad` (train) and `TestDay` (busy)
- Studio's screenshot tool does not draw floating words (BillboardGui), so names and "!" signs look missing there
- `common/` is shared by all of them: Kit (shapes), Base (saving, coins, upgrades, quests, gifts, leaderboard), UI (menus, sounds, effects)
- `python3 tools/build.py [cake|slice|floor|boss|giant|hole|train|busy|toilet|wall]` writes the .rbxlx. Test it in Studio, then publish with File > Publish As over the existing game. No workflow publishes these
- Release limit: after three games went public in one day Roblox answered "Something went wrong. Wait a moment and try again" for the rest. Try again another day: File > Manage Audience
- `node ../tools/luau_check.mjs <folder with node_modules/luau-web> .` checks that every script starts. Run it before every publish
- Not tested on a real phone or with a second real player. No icons, thumbnails or genre yet (the genre locks for 3 months, so it is the owner's choice)
