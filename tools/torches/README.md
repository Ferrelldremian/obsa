# Torches Out
A 3D dungeon chase in the DREX Games app (`games/torches.html`): 4 runaways light 5 runes and get out while a hunter chases them. Your torch lets you see and read runes, but hunters see it too. Play either side alone with computer players, or 2 to 5 people online (`games/nearby.js` rooms, the host's phone runs the round).
- `games/torches/core.js` the dungeon maker, rules, computer players and the light (no drawing)
- `games/torches/models.js` runaways, the 4 hunters and the dungeon pieces. `main.js` drawing, controls, menus, online
- `node tools/torches/test.js 60` checks 400 dungeons can be finished and plays rounds to see who wins (aim for about half getting out)
- `python3 tools/torches/play.py 390x780` plays it in a browser with pictures in /tmp/to. `online.py` plays two people in one round. `cover.py` makes the Games app picture. All need `python3 -m http.server 8765` in the repo
