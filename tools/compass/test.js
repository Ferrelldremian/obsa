// node tools/compass/test.js : checks everything in Compass Arena that needs no screen
const C = require("../../games/compass/core.js"), ok = (n, v) => { if (!v) { console.error("FAIL", n); process.exitCode = 1; } else console.log("ok  ", n); };
ok("turning the short way", C.turn(350, 10) === 20 && C.turn(10, 350) === -20 && C.turn(0, 180) === -180);
const kl = C.HOMES[0], city = n => C.CITIES.find(c => c[0] === n), dir = n => C.bearing(kl[1], kl[2], city(n)[1], city(n)[2]);
ok("Singapore is south-east of Kuala Lumpur, about 310 km", dir("Singapore") > 120 && dir("Singapore") < 150 && Math.abs(C.km(kl[1], kl[2], 1.35, 103.82) - 309) < 15);
ok("Tokyo is north-east, London north-west", dir("Tokyo") > 30 && dir("Tokyo") < 60 && dir("London") > 300 && dir("London") < 335);
ok("points", C.points(0) === 1000 && C.points(90) === 0 && C.points(-20) === C.points(20));
const play = (seed, race, skill) => { const g = C.hunt(seed, race); let h = 0, n = 0; while (!g.over && n++ < 60 * 1200) { C.step(g, 1 / 60); const b = g.bots.slice().sort((a, b) => a.d - b.d)[0]; if (b) { const q = C.turn(h, b.b); h = (h + Math.sign(q) * Math.min(Math.abs(q), skill / 60) + 360) % 360; if (C.aimed(g, h)) C.fire(g, h); } g.ev.length = 0; } return g; };
const a = C.hunt(5, true), b = C.hunt(5, true); for (let i = 0; i < 1800; i++) C.step(a, 1 / 60); for (let i = 0; i < 900; i++) C.step(b, 1 / 30); ok("two phones at different speeds meet the same bots", a.i === b.i && a.i > 20 && a.bots.every((x, i) => Math.abs(x.d - b.bots[i].d) < .02));
const slow = [1, 2, 3, 4, 5].map(s => play(s, false, 90)), quick = [1, 2, 3, 4, 5].map(s => play(s, false, 260)); console.log("     slow turner", slow.map(g => [g.score, g.t | 0]).join(" / "), " quick", quick.map(g => [g.score, g.t | 0]).join(" / "));
ok("everybody loses in the end, and quick beats slow", [...slow, ...quick].every(g => g.over) && quick.reduce((n, g) => n + g.score, 0) > slow.reduce((n, g) => n + g.score, 0) * 1.5);
ok("a race lasts 60 seconds", Math.abs(play(9, true, 200).t - 60) < .1);
