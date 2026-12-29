# KL Underground

`games/klu.html`, code in `games/klu/`: `core.js` (city as roads and a grid, driving, traffic, police, jobs; no drawing), `city.js` (night city in three.js, built in 200 m squares), `main.js` (menus, controls, garage, map, friends).

- The map is OpenFreeMap (free, credit must stay visible). Centre 3.1520, 101.7120, 1,150 m each way: KLCC, Bukit Bintang, TRX, KL Tower.
- `play.mjs [lat] [lon] [tile server]`: a robot drives the jobs and prints how many it finishes, how often it gets caught and how long a step takes.
- For testing without the internet: `klu.html?at=47.373,8.539` with a local tile server; `&kl=1` also shows KL's own towers. `?probe` prints what the real map holds.
- Saved in `localStorage` as `klu` (bank, cars, upgrades, tags, level, daily jobs). Cash in the pocket is not saved on purpose.
