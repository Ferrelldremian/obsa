// Magnet for Robots: the rules. No drawing here, so tools/magnet/test.js can play thousands of games without a screen.
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(); else root.MagnetCore = make(); })(typeof self !== "undefined" ? self : this, function () {
  const ZONES = [
    { name: "Scrapyard", c: "#ff9d4d" }, { name: "Diner Drop", c: "#ff6f91" }, { name: "Toy Town", c: "#ffd23f" },
    { name: "Sunken Lab", c: "#2ec4e6" }, { name: "The Forge", c: "#ff4d2e" }, { name: "Star Port", c: "#9b6bff" },
  ];
  const RAR = [{ n: "COMMON", c: "#dfe6ee", w: 50, v: 1 }, { n: "UNCOMMON", c: "#63e06f", w: 28, v: 2.2 }, { n: "RARE", c: "#4db5ff", w: 16, v: 5 }, { n: "EPIC", c: "#ff6bf2", w: 6, v: 14 }];
  // id, name, and the two halves used when it is mixed: "Toas" + "bin" ...
  const BOTS = [
    ["toaster", "Toastron", "Toas", "tron"], ["bin", "Binjamin", "Bin", "jamin"], ["cone", "Conrad", "Con", "rad"], ["boom", "Boomboxer", "Boom", "boxer"],
    ["kettle", "Kettlebert", "Kettle", "bert"], ["donut", "Donutello", "Donu", "tello"], ["fridge", "Fridgette", "Fridg", "ette"], ["burger", "Burgatron", "Burga", "patty"],
    ["blocky", "Blockson", "Block", "son"], ["duck", "Quackatron", "Quacka", "waddle"], ["jack", "Jacko Springs", "Jacko", "spring"], ["rocket", "Rocketta", "Rock", "etta"],
    ["tank", "Bubbles", "Bubb", "les"], ["crab", "Clawdia", "Claw", "dia"], ["diver", "Deepak Sea", "Deep", "sea"], ["shark", "Sharkimedes", "Shark", "imedes"],
    ["hammer", "Hammerick", "Hamme", "rick"], ["furnace", "Furnando", "Furn", "ando"], ["drill", "Drillbert", "Drill", "bit"], ["dragon", "Dragomatic", "Drago", "matic"],
    ["sat", "Satellina", "Sate", "llina"], ["astro", "Astrobud", "Astro", "bud"], ["saucer", "Saucerella", "Saucer", "ella"], ["king", "King Cosmo", "Cosmo", "king"],
  ].map((b, i) => ({ id: b[0], name: b[1], pre: b[2], suf: b[3], zone: i / 4 | 0, rar: i % 4, base: Math.pow(5, i / 4 | 0) * RAR[i % 4].v }));
  const BY = {}; BOTS.forEach(b => BY[b.id] = b);
  const SIZES = [{ n: "", v: 1, s: 1, w: 74 }, { n: "Big", v: 1.6, s: 1.22, w: 19 }, { n: "Huge", v: 2.6, s: 1.5, w: 6 }, { n: "Giant", v: 5, s: 1.85, w: 1 }];
  const FIN = [{ n: "", v: 1, w: 78 }, { n: "Chrome", v: 1.5, w: 14 }, { n: "Gold", v: 3, w: 6 }, { n: "Neon", v: 6, w: 1.7 }, { n: "Rainbow", v: 15, w: .3 }];
  const LANE0 = 20, STEP = 20, LANES = 18, MIX = 1.75, KEEP = 25;   // KEEP: selling pays this many seconds of work
  const UP = {
    reach: { n: "Reach", d: "Fire further down the canyon", max: 32, cost: l => 55 * Math.pow(1.78, l), show: l => reachOf(l) + " m" },
    grip: { n: "Grip", d: "Win the tug of war faster", max: 30, cost: l => 70 * Math.pow(1.74, l), show: l => "Power " + (l + 1) },
    size: { n: "Magnet size", d: "A bigger magnet is easier to hit with", max: 10, cost: l => 250 * Math.pow(4.6, l), show: l => radiusOf(l).toFixed(1) + " m wide" },
    luck: { n: "Luck", d: "More big, gold and rainbow robots", max: 14, cost: l => 400 * Math.pow(3.5, l), show: l => "x" + luckOf(l).toFixed(1) },
    slots: { n: "Work spots", d: "More robots earning at once", max: 8, cost: l => 300 * Math.pow(7, l), show: l => 4 + l + " robots" },
  };
  const reachOf = l => 40 + l * 10, radiusOf = l => 2.7 + l * .22, luckOf = l => 1 + l * .35, gripOf = l => Math.pow(1.17, l);
  const laneZ = i => LANE0 + i * STEP, zoneOfLane = i => Math.min(5, i / 3 | 0), zoneAt = d => Math.max(0, Math.min(5, (d - 10) / 60 | 0));
  const pick = (list, r) => { let t = 0; for (const x of list) t += x.w; r *= t; for (let i = 0; i < list.length; i++) if ((r -= list[i].w) < 0) return i; return 0; };
  const lucky = (list, k) => list.map((x, i) => ({ w: x.w * (i ? Math.pow(k, .6 + i * .3) : 1) }));
  const spawn = (zone, rnd) => BOTS[zone * 4 + pick(RAR, rnd())].id;
  const roll = (id, luck, rnd) => ({ a: id, s: pick(lucky(SIZES, luck), rnd()), f: pick(lucky(FIN, luck), rnd()) });
  const isMix = b => !!b.b;
  const income = b => (BY[b.a].base + (b.b ? BY[b.b].base : 0)) * (b.b ? MIX : 1) * SIZES[b.s].v * FIN[b.f].v;
  const plain = b => b.b ? BY[b.a].pre + BY[b.b].suf : BY[b.a].name;
  const name = b => [FIN[b.f].n, SIZES[b.s].n, plain(b)].filter(Boolean).join(" ");
  const key = b => b.b ? b.a + "+" + b.b : b.a;
  const mixCost = (x, y) => Math.ceil((income(x) + income(y)) * 30);
  const mix = (x, y) => ({ a: x.a, b: y.a, s: Math.max(x.s, y.s), f: Math.max(x.f, y.f) });   // the first one gives the head, the second the body
  const canMix = (x, y) => x && y && x !== y && !x.b && !y.b && x.a !== y.a;
  const fresh = () => ({ v: 1, coins: 0, total: 0, up: { reach: 0, grip: 0, size: 0, luck: 0, slots: 0 }, work: [], bag: [], found: {}, caught: 0, missed: 0, best: 0, over: 0, goal: 0, mixes: 0, at: 0 });
  const mult = s => 1 + s.over;   // each Overdrive adds +100%
  const slots = s => 4 + s.up.slots, BAG = 12;
  const rate = s => s.work.reduce((t, b) => t + income(b), 0) * mult(s);
  const upCost = (s, k) => s.up[k] >= UP[k].max ? Infinity : Math.ceil(UP[k].cost(s.up[k]));
  const buy = (s, k) => { const c = upCost(s, k); if (s.coins < c) return false; s.coins -= c; s.up[k]++; return true; };
  const earn = (s, n) => { s.coins += n; s.total += n; };
  const price = (s, b) => Math.ceil(income(b) * KEEP * mult(s));
  const canOver = s => s.up.reach >= UP.reach.max;
  const overdrive = s => { if (!canOver(s)) return false; const n = fresh(); n.over = s.over + 1; n.found = s.found; n.caught = s.caught; n.missed = s.missed; n.best = s.best; n.goal = s.goal; n.mixes = s.mixes; n.total = s.total; Object.assign(s, n); return true; };
  const away = (s, secs) => rate(s) * Math.min(Math.max(0, secs), 4 * 3600) * .5;   // half pay while you're gone, up to 4 hours
  // tug of war: hold to pull, let go before the rope snaps. p = how close it is, s = strain
  const weight = zone => Math.pow(1.95, zone);
  const tug = (ratio, rnd) => ({ p: .14, s: .1, yank: 0, next: .9 + rnd() * .9, t: 0, r: Math.max(.12, Math.min(2.6, ratio)) });
  function tugStep(g, hold, dt, rnd) {
    g.t += dt; g.next -= dt;
    if (g.yank > 0) g.yank -= dt; else if (g.next <= 0) { g.yank = .34 + Math.min(.3, g.r * .16); g.next = g.yank + 1 + rnd() * 1.1; }
    const y = g.yank > 0;
    if (hold) { g.p += dt * .62 / (.55 + .6 * g.r) * (y ? .25 : 1); g.s += dt * (.3 + .3 * g.r) * (y ? 3 : 1); }
    else { g.s -= dt * 1.15; g.p -= dt * (y ? .1 : .035) * Math.min(1.5, .6 + g.r); }
    g.s = Math.max(0, g.s);
    return g.s >= 1 ? "snap" : g.p <= 0 ? "lost" : g.p >= 1 ? "won" : "";
  }
  const flight = d => .42 + d / 170;
  const GOALS = [
    { t: "Catch a robot", n: s => s.caught, to: 1, pay: 20 }, { t: "Boost your Reach", n: s => s.up.reach + s.over * 32, to: 1, pay: 30 }, { t: "Catch 5 robots", n: s => s.caught, to: 5, pay: 60 },
    { t: "Mix two robots together", n: s => s.mixes, to: 1, pay: 120 }, { t: "Reach the Diner Drop (80 m)", n: s => reachOf(s.up.reach + s.over * 32), to: 80, pay: 250 }, { t: "Discover 8 robots", n: s => Object.keys(s.found).length, to: 8, pay: 500 },
    { t: "Reach Toy Town (140 m)", n: s => reachOf(s.up.reach + s.over * 32), to: 140, pay: 2500 }, { t: "Mix 5 robots", n: s => s.mixes, to: 5, pay: 6000 }, { t: "Reach the Sunken Lab (200 m)", n: s => reachOf(s.up.reach + s.over * 32), to: 200, pay: 30000 },
    { t: "Discover 25 robots", n: s => Object.keys(s.found).length, to: 25, pay: 1e5 }, { t: "Reach The Forge (260 m)", n: s => reachOf(s.up.reach + s.over * 32), to: 260, pay: 4e5 }, { t: "Reach the Star Port (320 m)", n: s => reachOf(s.up.reach + s.over * 32), to: 320, pay: 4e6 },
    { t: "Go into Overdrive", n: s => s.over, to: 1, pay: 1000 }, { t: "Discover 100 robots", n: s => Object.keys(s.found).length, to: 100, pay: 1e6 },
  ];
  const short = n => { if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1) : String(Math.floor(n)); const u = ["K", "M", "B", "T", "Qa", "Qi"]; let i = -1; while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; } return (n < 10 ? (Math.floor(n * 100) / 100).toFixed(2) : n < 100 ? (Math.floor(n * 10) / 10).toFixed(1) : Math.floor(n)) + u[i]; };
  const TOTAL = BOTS.length * BOTS.length;   // 24 robots + 24 x 23 mixes
  // a saved game from anywhere, made safe
  function load(j) {
    const s = fresh(); if (!j || typeof j !== "object") return s; const num = (x, d = 0) => Number.isFinite(+x) && +x >= 0 ? +x : d;
    for (const k of ["coins", "total", "caught", "missed", "best", "over", "goal", "mixes", "at"]) s[k] = num(j[k]);
    for (const k in s.up) s.up[k] = Math.min(UP[k].max, Math.floor(num(j.up && j.up[k])));
    const bot = b => b && BY[b.a] && (!b.b || (BY[b.b] && b.b !== b.a)) ? { a: b.a, ...(b.b ? { b: b.b } : {}), s: Math.min(3, num(b.s) | 0), f: Math.min(4, num(b.f) | 0) } : null;
    s.work = (Array.isArray(j.work) ? j.work : []).map(bot).filter(Boolean).slice(0, slots(s)); s.bag = (Array.isArray(j.bag) ? j.bag : []).map(bot).filter(Boolean).slice(0, BAG);
    for (const k in j.found || {}) { const [a, b] = k.split("+"); if (BY[a] && (!b || (BY[b] && a !== b))) s.found[k] = 1; }
    return s;
  }
  return { ZONES, RAR, BOTS, BY, SIZES, FIN, LANE0, STEP, LANES, UP, GOALS, BAG, TOTAL, reachOf, radiusOf, luckOf, gripOf, laneZ, zoneOfLane, zoneAt, spawn, roll, isMix, income, plain, name, key, mixCost, mix, canMix, fresh, mult, slots, rate, upCost, buy, earn, price, canOver, overdrive, away, weight, tug, tugStep, flight, short, load };
});
