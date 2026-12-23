// node tools/go/test.js: checks DREX Go's rules
const G = require("../../games/go/core.js"), ok = (c, t) => { if (!c) { console.error("FAIL", t); process.exitCode = 1; } else console.log("ok  ", t); }, now = Date.UTC(2026, 11, 23, 4), p = [2.91995, 101.63659];
const a = G.around(p, now), b = G.around([p[0] + .0002, p[1]], now), near = a.filter(o => o.d < 200), B = new Set(b.map(o => o.key + o.id)); ok(near.length > 5 && near.every(o => B.has(o.key + o.id)), "two phones in one place see the same characters");
ok(!G.night(p[1], now) && G.night(p[1], now + 10 * 36e5) && G.night(p[1], Date.UTC(2026, 11, 23, 11, 5)) && !G.night(p[1], Date.UTC(2026, 11, 23, 10, 55)), "night starts at 7 pm in Malaysia");
let empty = 0; for (let i = 0; i < 300; i++) if (!G.around([p[0] + i * .003, p[1]], now + i * 1e6, 200).some(o => o.t === "char")) empty++; ok(empty < 3, "almost nowhere is empty: " + empty + " of 300");
const s = G.fresh(); ok(G.crate(s, "x", now) === 6 && G.crate(s, "x", now) === 0 && G.crate(s, "x", now + 46 * 6e4) === 6, "a crate opens once, then fills up again");
s.x = 0; G.tick(s, now, "d"); s.x = 0; for (let i = 0; i <= 40; i++) G.tick(s, now + i * 60e3, "d"); ok(s.x === 10, "you never stay out of cubes, but it stops at 10"); s.x = 5; G.step(s, 49); ok(s.x === 5, "49 m is not enough"); G.step(s, 2); ok(s.x === 6, "50 m finds a cube");
let r = G.caught(s, { id: "seer", f: 0 }); ok(r.first && r.xp === 140, "new characters pay double"); r = G.caught(s, { id: "seer", f: 2 }); ok(!r.first && r.shiny && s.got.seer[0] === 2, "a new finish is remembered"); ok(JSON.stringify(G.load(JSON.parse(JSON.stringify(s)), now)) === JSON.stringify(s), "saving and loading keeps everything");
ok(G.ALL.every(c => G.chance(c.id, 0, 2, 1) > .3 && G.chance(c.id, 4, 2, 99) <= .95), "everyone can be caught, nobody is certain");
for (const j of [null, 5, "x", { x: -3, got: { seer: "a", no: [1] }, keys: null }, { x: 1e9, xp: "NaN" }]) { const q = G.load(j, now); ok(q.x >= 0 && q.x <= G.FULL && q.xp === 0, "broken saves are safe"); }

// the street map: a hand-made tile with one road across the middle and one school, read back
const T = require("../../games/go/tiles.js"), vi = n => { const o = []; while (n > 127) { o.push(n % 128 | 128); n = Math.floor(n / 128); } o.push(n); return o; }, ld = (f, b) => [...vi(f * 8 + 2), ...vi(b.length), ...b], st = x => [...Buffer.from(x)], zz = n => n < 0 ? -n * 2 - 1 : n * 2, geo = a => a.flatMap(n => vi(n));
const layer = (name, cls, type, g) => ld(3, [...ld(1, st(name)), ...ld(2, [...ld(2, [0, 0]), 24, type, ...ld(4, geo(g))]), ...ld(3, st("class")), ...ld(4, ld(1, st(cls))), 40, ...vi(4096)]);
const tile = new Uint8Array([...layer("transportation", "primary", 2, [9, zz(0), zz(2048), 10, zz(4096), zz(0)]), ...layer("landuse", "school", 3, [9, zz(1000), zz(1000), 26, zz(400), zz(0), zz(0), zz(400), zz(-400), zz(0), 15])]), shp = T.shapes(T.decode(tile));
ok(shp.road.length === 1 && shp.land.length === 1 && shp.land[0].k === "school" && shp.road[0].q[1] === .5, "map tiles are read");
const X = 12816, Y = 8058, mid = [T.latOf(Y + .5, 14), T.lonOf(X + .5, 14)], D = T.near(mid, [{ x: X, y: Y, z: 14, s: shp }], 900); ok(T.banned(D, 0, 0) && T.banned(D, 300, 8) && !T.banned(D, 0, 40), "nobody stands on a road"); { const q = D.land[0].r[0]; ok(T.banned(D, (q[0] + q[4]) / 2, (q[1] + q[5]) / 2), "nobody stands in a school"); }
ok(Math.abs(T.kx(mid[0]) * 360 / 2 ** 14 - 2443) < 6 && D.road[0].q.every((v, i) => i % 2 || Math.abs(v) < 1300), "distances are in metres");
let bad = 0; for (const b of [new Uint8Array(0), new Uint8Array([26, 200]), new Uint8Array([255, 255, 3])]) try { T.shapes(T.decode(b)); } catch (e) { bad++; } ok(bad < 4, "broken tiles don't hang");
