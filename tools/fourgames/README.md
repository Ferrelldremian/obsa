# Camera 9, Half a Car, Crew of Me, Night Guard

- **Camera 9** (`games/camera9/`, 2 phones): `core.js` builds each job from a seed and holds all rules. The sneaker's phone runs the game, the watcher sends taps. `node tools/fourgames/camera9.mjs` lets a robot pair play all nine jobs
- **Half a Car** (`games/halfcar/`, 2 to 4 phones): the driver's phone runs the car, the others send pedals and buttons. Who has what: `SEATS` in `main.js`. `node tools/fourgames/halfcar.mjs` drives every stage with slower and slower co-drivers
- **Crew of Me** (`games/crewofme/`): vaults are drawn as text in `core.js`. `sol` is the best plan. Run `node tools/fourgames/crewofme.mjs` after every change: it proves each vault can be solved and that no shorter plan works
- **Night Guard** (`games/nightguard/`): the walk is on Level 3 of the Tamarind model. Everything strange is one line in `ODD` in `props.js`. To see one: `__N.force = 5` in the console
- `games/duo.js` + `duo.css`: rooms, lobby, jobs and sounds for small teamwork games. Try with two tabs on localhost and `?net=local`. The lobby's buttons are called `lob-...` so they can't clash with a game's own ids
