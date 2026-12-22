// Plays Magnet for Robots without a screen:  node tools/magnet/test.js
const C = require("../../games/magnet/core.js"), assert = require("assert");
let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
// a player who lets go when the strain passes "care", and reacts to a yank after "slow" seconds
function pull(ratio, care, slow) { const g = C.tug(ratio, rnd); let hold = true, r = "", seen = 0; while (!r && g.t < 60) { seen = g.yank > 0 ? seen + 1 / 60 : 0; if (g.s > care || seen > slow) hold = false; else if (g.s < .3 && !(g.yank > 0)) hold = true; r = C.tugStep(g, hold, 1 / 60, rnd); } return [r || "stuck", g.t]; }
for (const ratio of [.12, .3, .6, 1, 1.5, 2, 2.6]) { const k = { won: 0, snap: 0, lost: 0, stuck: 0 }; let t = 0, z = { won: 0 }; for (let i = 0; i < 800; i++) { const a = pull(ratio, .75, .28); k[a[0]]++; t += a[1]; if (pull(ratio, 2, 9)[0] === "won") z.won++; } console.log("tug", ratio, k, "avg", (t / 800).toFixed(1) + "s", "| just holding wins", (z.won / 8 | 0) + "%"); }
// whole games
function game(aim) {
  const s = C.fresh(); let t = 0, zoneT = {}, n = 0; const log = [];
  while (t < 12 * 3600 && !s.over) {
    // one shot: aim, fly, pull, look
    const far = C.reachOf(s.up.reach), lanes = Math.floor((far - C.LANE0) / C.STEP) + 1, lane = Math.max(0, lanes - 1 - (rnd() < .3 ? 1 : 0)), z = C.zoneOfLane(lane), d = C.laneZ(lane);
    let dt = 2.2 + C.flight(d), got = null;
    if (rnd() < aim + s.up.size * .02) { const p = pull(C.weight(z) / C.gripOf(s.up.grip), .75, .28); dt += p[1]; if (p[0] === "won") { got = C.roll(C.spawn(z, rnd), C.luckOf(s.up.luck), rnd); dt += 2.5; } }
    t += dt; n++; C.earn(s, C.rate(s) * dt);
    if (got) { s.caught++; s.found[C.key(got)] = 1; if (s.work.length < C.slots(s)) s.work.push(got); else { const w = s.work.reduce((a, b) => C.income(b) < C.income(a) ? b : a); if (C.income(got) > C.income(w)) { C.earn(s, C.price(s, w)); s.work[s.work.indexOf(w)] = got; } else if (s.bag.length < 4) s.bag.push(got); else C.earn(s, C.price(s, got)); } }
    const pure = s.bag.concat(s.work).filter(b => !b.b).sort((a, b) => C.income(b) - C.income(a));
    if (pure.length > 1) { const x = pure[0], y = pure.find(b => C.canMix(x, b)); if (y && s.coins > C.mixCost(x, y) * 1.5 && C.income(C.mix(x, y)) > 0) { s.coins -= C.mixCost(x, y); s.work = s.work.filter(b => b !== x && b !== y); s.bag = s.bag.filter(b => b !== x && b !== y); s.work.push(C.mix(x, y)); s.mixes++; s.found[C.key(C.mix(x, y))] = 1; while (s.work.length < C.slots(s) && s.bag.length) s.work.push(s.bag.shift()); dt += 6; t += 6; } }
    while (C.GOALS[s.goal] && C.GOALS[s.goal].n(s) >= C.GOALS[s.goal].to) C.earn(s, C.GOALS[s.goal++].pay);
    for (let i = 0; i < 6; i++) { const z2 = C.weight(C.zoneAt(C.reachOf(s.up.reach))) / C.gripOf(s.up.grip); const o = (z2 > .9 ? ["grip"] : []).concat(["reach", "slots", "size", "luck", "grip"]).filter(k => C.upCost(s, k) <= s.coins); if (!o.length) break; C.buy(s, o[0]); }
    const zz = C.zoneAt(C.reachOf(s.up.reach)); if (zoneT[zz] == null) { zoneT[zz] = t; }
    if (C.canOver(s)) { zoneT.over = t; C.overdrive(s); }
  }
  return { min: Object.fromEntries(Object.entries(zoneT).map(([k, v]) => [k, +(v / 60).toFixed(1)])), shots: n, caught: s.caught };
}
for (const aim of [.45, .65, .85]) console.log("aim", aim, JSON.stringify(game(aim)), JSON.stringify(game(aim)));
// rules
const x = { a: "toaster", s: 0, f: 2 }, y = { a: "shark", s: 1, f: 0 }, m = C.mix(x, y);
assert.equal(C.name(m), "Gold Big Toasimedes"); assert(C.canMix(x, y)); assert(!C.canMix(m, x)); assert(!C.canMix(x, x)); assert(!C.canMix(x, { a: "toaster", s: 1, f: 1 })); assert.equal(C.TOTAL, 576);
const names = new Set(); C.BOTS.forEach(a => { names.add(a.name); C.BOTS.forEach(b => a !== b && names.add(a.pre + b.suf)); }); console.log("different names", names.size, "of", C.TOTAL);
for (const bad of [null, 5, "x", {}, { coins: "NaN", up: { reach: 999, grip: -4 }, work: [{ a: "zzz" }, { a: "bin", s: 99, f: "q" }, null], found: { "a+b": 1, bin: 1 } }]) { const s = C.load(bad); assert(Number.isFinite(C.rate(s)) && s.coins >= 0 && s.up.reach <= 32); }
const s = C.fresh(); s.up.reach = 32; s.found.bin = 1; s.coins = 9; assert(C.overdrive(s) && s.over === 1 && s.coins === 0 && s.up.reach === 0 && s.found.bin && C.mult(s) === 2);
assert.equal(C.short(1234), "1.23K"); assert.equal(C.short(999), "999"); assert.equal(C.short(2.5e9), "2.50B"); console.log("rules ok");
