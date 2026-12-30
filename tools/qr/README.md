# QR code games

Code City, Last Scan, Hot Code, Scan Hunt, and the "point a camera at this to join" code in every game room (`games/duo.js`).
- `games/qr/qr.js`: reading and making codes. The browser's own reader where there is one, `vendor/jsqr.js` elsewhere. **jsQR is changed**: its result also has `modules`, the squares as read. Codes we make are never the smallest size, because jsQR can only read that one from straight above.
- Never open an address from a code. Payment, Wi-Fi and ticket codes, and links that look private, are never kept or shared (`secret` in `games/codecity/core.js`).
- A city depends on the code's squares and a number made from its text (`hash`). Changing `hash`, `rng` or `build` changes everybody's cities.
- Hunts travel in the link after `#h=`, with only a fingerprint of each code.
- **Run `node tools/qr/test.mjs ink hunt` before every change**: robots play the city, measure how much ink a code survives, and fill bingo cards.
