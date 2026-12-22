# Magnet for Robots
A 3D game in the DREX Games app (`games/magnet.html`). Everything in it is original: the idea, the 24 robots and the art are made from code.
- `games/magnet/core.js` rules, prices, names and saving (no drawing)
- `games/magnet/models.js` robots, props and the player, built from simple shapes. Every robot has a head and a body, so any two can be mixed
- `games/magnet/main.js` the canyon, the shot, the tug of war, the workshop and the menus
- `node tools/magnet/test.js` plays whole games without a screen to check how long each area takes
- `python3 tools/magnet/play.py 390x780` plays it in a browser and saves pictures to /tmp/mg (needs `python3 -m http.server 8765` in the repo)
- `python3 tools/magnet/cover.py` makes the Games app picture

A new robot: one line in `BOTS` (core.js) and one in `PARTS` (models.js). There are 4 for each area.
