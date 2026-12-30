`make.mjs` searches for rooms that can't be done without undo and where everything in them is needed. `pack.mjs` puts them in order, finds the way with the fewest steps and writes `games/undo/rooms.js`.
`node tools/undo/make.mjs 99999999 1 1700 > found.json`, then `node tools/undo/pack.mjs found.json 28 > games/undo/rooms.js`
