# Night Desk

The owner's locked page in the DREX app (`MINE` in phone.js), `games/desk.html` and `games/desk/`. Opens from its icon, or by holding the small clock at the top for a second.

- **Lock**: three hand signs in order, or a 4 number code. Saved as a salted hash in localStorage `drex-desk`, next to the case files. It hides the page from friends; it isn't real security, and this repo is public, so nothing private belongs in the code. "Forgot" deletes the case files.
- **Hand signs** use `games/hands/track.js` and `signs.js`. What each one does is `TURN` in main.js.
- **Crime lookup**: Malaysia by state (api.data.gov.my, `crime_district`, or the whole CSV if that fails), England, Wales and Northern Ireland by street (data.police.uk), places from open-meteo. Only totals: no lookups of private people.
- **Agents**: a page outside claude.ai can't start Claude, so it copies the command and opens the Control page.
- **Titan**: `window.DrexDesk.titan(text)` in phone.js calls `Titan.send` in titan.js.
- `core.js` decides what a spoken or typed sentence means (`parse`).

Tests: `node tools/desk/test-core.mjs`, and `node tools/desk/test-page.js [folder for pictures]` (pretend hand, pretend police numbers, pretend owner). Not tested: a real phone, real signs, a real microphone, the real police lists (the build machine can't reach them).
