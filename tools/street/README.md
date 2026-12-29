# My Street GP

`games/street.html` + `games/street/`. Pick any place, get a race course on its real streets, race it in 3D.

- `map.js` reads free vector tiles (OpenFreeMap, zoom 14, no key) into roads, buildings, water and parks in metres. Heights of the ground come from the free "terrarium" elevation pictures on AWS. No map = the saved tiles in the `drex-street` cache (sw.js must not delete it)
- `route.js` cuts the road lines where they meet (the map doesn't mark junctions), finds loops and a sprint, smooths them, and packs a course into a link. **Don't change `course()`, `pack()` or `unpack()` lightly: old links and saved tracks go through them**
- `core.js` is the driving and the rivals, without any drawing
- `world.js` builds the town. Where the map has no houses, `fill` adds plain ones along the streets
- `picker.js` is the flat map, `main.js` the screens, buttons and sound
- The credit line (OpenFreeMap © OpenMapTiles Data from OpenStreetMap) has to stay visible, in videos too
- Place search only runs when Search is pressed, never while typing: the free search services ask for that
- `race.mjs` races bots with node. It needs a local tile server: the Zurich sample from the tileserver-gl project (release v1.3.0) served as `/planet` and `/planet/v/{z}/{x}/{y}.pbf` on port 8766
- `cars.js` holds the 27 cars and which part of the world each comes from (`placeOf`). No real brands
- `net.js` + `../live.js`: rooms for up to 6. The host picks the track, every phone drives its own car and sends where it is 15 times a second. Test with two tabs on localhost: `?net=local`
- `real.js`: the "Real 3D map" scenery. Google Photorealistic 3D Tiles through Cesium ion (asset 2275207), with the player's own free key (`drex-street` in localStorage, never sent to friends). `vendor/tiles3d` loads the tiles. The street heights are measured from the map once, then the map's own street is cut away in the shader so parked cars and trees don't stand on the race road
- Google's and Cesium's rules: don't store or copy anything of the map, keep the credit line, free account = 1,000 map loads a month and personal use only, promo videos of it 30 seconds at most
