# Blueprints (games/blueprints.html)
Gadgets to build, drawn as blueprints. An app of its own on the DREX phone (`blue` in phone.js).
- `data.js`: parts with rough prices (shared by all projects, so "I have it" counts everywhere), wires, steps, texts, and the word lists of "Invent one".
- `models.js`: 3D shapes in millimetres, where each part flies when pulled apart, what moves and what the screens show when switched on.
- `sheet.js`: the drawing engine (three.js): lines that overshoot, dashed hidden edges, four views, hologram, thumbnails. `main.js`: the pages.
- `explain.js`: the How page and the longer part and wire texts, each as "Very simple" and "A bit more". Its numbers come from `code/*.py`, so change both together. Check with `node tools/blueprints/explain_test.mjs`.
- `code/*.py`: the real programs. **Run `python3 tools/blueprints/test.py` after every change**: it plays them on pretend hardware. Nothing was tried on real parts yet, and the app says so.
- A new project needs: an entry in `B`, a story in `FLOW` (explain.js), a model with the same id, and its pins must match the code.
- `nw: 1` in an entry shows the label New. Remove it from old ones when you add more.
- Plane Radar asks api.adsb.lol (free, no key, 500 questions a day per address: the code asks every 30 s for 15 minutes after a button press, then every 5 minutes). Space Station Pointer asks api.wheretheiss.at (no key, one question a second). The Balancing Robot's numbers come from the simulation in test.py.
- Wall Artist: the test works the pen's place out from the magnets of both motors, so a wrong sign or a bent line shows. Speed Radar listens to 24 GHz echoes as tones (44.7 Hz per km/h). Treasure Box keeps places in millionths of a degree, because small boards round decimals to about 10 metres.
- Limits on purpose: the multitool reads a tag number but cannot copy or fake tags. The Wi-Fi and Bluetooth gadgets only listen. No jamming, no attacks. Keep it that way. Own designs only, no copied product or logo (the label "Like a Flipper Zero" is only a comparison).
