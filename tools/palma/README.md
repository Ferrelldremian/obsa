# Palma Sands (Maps app)

`games/palma.html` + `games/palma/`. Opened from Maps: the "Palma Sands" button on the street map, or "Palma Sands in 3D" in the map list.

- `town.js` finds every street with "Palma" in its name near the middle of Gamuda Cove and builds the town around them, in metres. First from the small map tiles (`../street/map.js`), then once from OpenStreetMap's Overpass service (kept 14 days in the `drex-street` cache). Nothing about the layout is written down here: it always comes from the free map
- Streets where nobody has drawn the houses get plain **guessed** ones, paler, with a switch in the Map tab. Doors and windows are decoration
- `data.js`: the guide and the shop list. Facts from public pages, with the date they were read. No owners, no single houses
- Google's map can't be copied (its terms), so Street View, Directions and unknown shops open Google Maps itself
- The credit line has to stay visible
- Never write down in here who lives there

Test, from the top of the repo: `python3 tools/palma/fake.py /tmp/fake` (needs mapbox-vector-tile and shapely), then `node tools/palma/test.cjs /tmp/fake /tmp/pics`. `fake.py` makes a pretend town, NOT the real layout.
