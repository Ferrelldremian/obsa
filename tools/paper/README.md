# Paper Racers

Draw a car from the side, its wheels, trail, weapons, shots and upgrades, then race it. DREX > Games > With friends, or `games/paper.html`.

- `games/paper/core.js` rules and crash physics (no screen). A car is the drawing cut into 40-point squares: corners are weights, edges are beams that bend for good and snap. `node tools/paper/test.js` races cars on every track without a phone; run it before every change.
- `art.js` strokes to pictures, photo of a paper drawing, the outline and squares of a car, the ready-made cars, doodles. `clean()` is the gate for every saved or received car: keep it strict.
- `view.js` WebGL drawing, `edit.js` the drawing table, `main.js` menus, garage, race, sound, rooms.
- Garage: `drex-paper` on the phone, 24 cars.
- Online: `nearby.js` rooms, by code only (never listed, because people draw what they like). Each phone decides about its own car: position 15 times a second, bent shape when it changes, shots as events. The host runs the computer cars and passes messages on. Two tabs on one computer: add `?net=local`.
- 10 weapons, 8 upgrades, 4 races, 1 derby, a crash lab, and a track you draw as one line.
