# Barcode Beasts

Scan any product barcode and a 3D beast hatches out of it. DREX > Games > Solo, or on its own at `games/barcode.html`.

- `games/barcode/core.js` rules: numbers, how a barcode becomes a beast, blending, levels, fights, aisles, the daily list
- `games/barcode/scan.js` camera and barcode reader (the browser's own where it exists, ours everywhere else)
- `games/barcode/beasts.js` the 3D beasts, `world.js` the shop, `main.js` the screens
- `node tools/barcode/test.js` checks everything that needs no screen. Run it before every change.

**The promise: the same barcode gives the same beast to everybody, for ever.** `frozen.json` holds five beasts as they were on the first day, and the test fails if one of them changes. Never delete that file to make the test pass. Something new on a beast needs its own `rng(hash("name of the new thing" + id))`.

- Progress is kept on the phone only (`drex-barcode`). The leaderboard gets the shelf value.
- Typing numbers is limited to 5 new ones a day; the camera has no limit.
- A shared link ends in `#vs=NUMBER.LEVEL` and lets a friend fight that beast. It only carries numbers.
- Camera pictures never leave the phone.
- Cover: open `tools/barcode/cover.html` at 960x600 and save the picture as `games/covers/barcode.webp` (480x300).

**Since v192** (30 December 2026): QR codes too, and catching.
- A QR code's beast id is `Q` and 16 signs made from its text. The text is never kept, opened or sent. QR beasts have six bodies of their own, made of blocks. 20 new ones a day.
- Common, Uncommon and Rare beasts are made up from the code, millions of them. **Legendary and Mythic codes always hold one of 16 named beasts** (`STAR` in core.js: 6 and 2 for barcodes, 6 and 2 for QR codes). `frozen2.json` guards them. Never add to `STAR`, that would move everybody's.
- Catching: `chance` in core.js, the screen in `wild()` in main.js. The first beast is always caught, and so is a Common one with the last basket. One that got away hides for 10 minutes.
- Beasts change name and look at level 10 and 25 (`title`, `stage`, `evolve`).
