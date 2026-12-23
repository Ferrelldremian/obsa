// DREX Go: the rules. Who appears where, how hard they are to catch, and what's saved. No drawing here, so tools/go/test.js can check it without a screen.
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(require("../magnet/core.js")); else root.GoCore = make(root.MagnetCore); })(typeof self !== "undefined" ? self : this, function (Magnet) {
  const RAR = [{ n: "Common", c: "#cfd8e3", w: 50, ok: .74, run: .05, xp: 20 }, { n: "Uncommon", c: "#6fe07b", w: 28, ok: .6, run: .07, xp: 35 }, { n: "Rare", c: "#5bb8ff", w: 15, ok: .45, run: .09, xp: 70 }, { n: "Epic", c: "#f07bff", w: 6, ok: .32, run: .11, xp: 140 }, { n: "Legendary", c: "#ffc93d", w: 1.3, ok: .22, run: .12, xp: 300 }];
  const SETS = [{ id: "wolf", n: "Werewolf", c: "#8f7bff" }, { id: "bot", n: "Magnet for Robots", c: "#ff9d4d" }, { id: "torch", n: "Torches Out", c: "#ffb347" }, { id: "vault", n: "Vaultbreakers", c: "#e2b33a" }, { id: "dung", n: "Dungeon Party", c: "#5fce8a" }];
  const L = [ // id, name, set, rarity, a line about them
    ["villager", "Villager", 0, 0, "Sleeps all night. Blames everyone in the morning."], ["troublemaker", "Troublemaker", 0, 0, "Swaps things around while nobody is looking."], ["insomniac", "Insomniac", 0, 0, "Still awake. Knows exactly what you did."], ["tanner", "Tanner", 0, 0, "Wants to lose, and is very good at it."],
    ["robber", "Robber", 0, 1, "Takes your card and leaves you his."], ["hunter", "Hunter", 0, 1, "If he goes down, somebody goes with him."], ["minion", "Minion", 0, 1, "Works for the wolves. They don't know his name."],
    ["seer", "Seer", 0, 2, "Sees everything. Nobody believes her."], ["witch", "Witch", 0, 2, "One potion helps. The other one doesn't."], ["dreamwolf", "Dream Wolf", 0, 2, "A werewolf who never wakes up."], ["werewolf", "Werewolf", 0, 3, "\"I'm just a villager,\" he says."], ["alphawolf", "Alpha Wolf", 0, 4, "Turns one player into a wolf every night."],
    ...Magnet.BOTS.map(b => ["bot-" + b.id, b.name, 1, b.id === "king" ? 4 : b.rar, "From " + Magnet.ZONES[b.zone].name + " in Magnet for Robots."]),
    ["mimic", "Mimic", 2, 1, "That chest wasn't there a minute ago."], ["hound", "Hound", 2, 2, "It can smell your torch smoke."], ["warden", "Warden", 2, 3, "Keeps the keys, and the lantern."], ["moth", "Moth Queen", 2, 4, "Drawn to every light you carry."],
    ["husk", "Gilded Husk", 3, 0, "A guard who never left his post."], ["sentinel", "Crown Sentinel", 3, 2, "The king's own bodyguard, in full plate."], ["brute", "Gilded Brute", 3, 3, "Two guards fused into one. They argue."], ["seal", "Warden of the Seal", 3, 4, "Keeps the vault shut."],
    ["slime", "Slime", 4, 0, "Mostly harmless. Very sticky."], ["bones", "Bones", 4, 0, "Falls apart easily, and gets back up."], ["archer", "Bone Archer", 4, 1, "Great aim for someone with no eyes."], ["boneking", "Bone King", 4, 4, "Guards the stairs down."],
  ];
  const ALL = L.map(([id, n, set, rar, d]) => ({ id, n, set, rar, d })), BY = {}; ALL.forEach(c => BY[c.id] = c);
  const FIN = [{ n: "", w: 88, x: 1 }, { n: "Chrome", w: 7, x: 1.5 }, { n: "Gold", w: 3.4, x: 2.5 }, { n: "Neon", w: 1.3, x: 4 }, { n: "Rainbow", w: .3, x: 8 }];
  const name = (id, f) => (f ? FIN[f].n + " " : "") + BY[id].n;
  // the same numbers on every phone, so friends standing together see the same characters
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const rng = s => { let a = hash(s); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const pick = (list, w, r) => { let t = 0; for (const x of list) t += w(x); r *= t; for (const x of list) if ((r -= w(x)) < 0) return x; return list[list.length - 1]; };
  const hour = (lon, now) => ((now / 3600e3 + (lon > 99 && lon < 120 ? 8 : Math.round(lon / 15))) % 24 + 24) % 24, night = (lon, now) => { const h = hour(lon, now); return h >= 19 || h < 6; };   // Malaysia's clocks run an hour ahead of the sun
  function who(r, dark, max = 4, boost = 1) { // wolves and dungeon things come out more at night, robots more by day
    const rar = RAR.indexOf(pick(RAR.slice(0, max + 1), x => x.w * (RAR.indexOf(x) > 1 ? boost : 1), r())), set = q => q.set === 1 ? (dark ? .35 : .8) : q.set === 0 ? (dark ? 2.6 : 1.3) : dark ? 2 : 1.2, c = pick(ALL.filter(q => q.rar === rar), set, r()), f = FIN.indexOf(pick(FIN, x => x.w, r()));
    return { id: c.id, f };
  }
  const CELL = 65, TURN = 15 * 60e3, REACH = 45, CRATE = 45;
  const grid = lat => { const band = Math.round(lat), dLat = CELL / 110574, dLon = CELL / (111320 * Math.max(.05, Math.cos(band * Math.PI / 180))); return { band, dLat, dLon }; };
  const metres = (a, b) => Math.hypot((b[0] - a[0]) * 110574, (b[1] - a[1]) * 111320 * Math.cos(a[0] * Math.PI / 180));
  // everyone and everything within `far` metres. avoid(spot) says no to roads and schools. spots: named places [lat, lon, name], which always have a supply crate and draw rarer characters
  function around(p, now, far = 260, spots = [], avoid = null) {
    const G = grid(p[0]), out = [], n = Math.ceil(far / CELL), ci = Math.floor(p[0] / G.dLat), cj = Math.floor(p[1] / G.dLon);
    for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) {
      const id = G.band + "_" + i + "_" + j, c = rng("crate" + id); if (c() < .13) { const q = [(i + .2 + c() * .6) * G.dLat, (j + .2 + c() * .6) * G.dLon]; if (!spots.some(s => metres(q, s) < 60)) out.push({ t: "crate", key: "c" + id, p: q, n: "Supply crate" }); }
      const off = hash(id) % TURN, turn = Math.floor((now + off) / TURN), r = rng(id + "@" + turn); if (r() > .42) continue; const w = who(r, night(p[1], now)), q = [(i + .1 + r() * .8) * G.dLat, (j + .1 + r() * .8) * G.dLon]; out.push({ t: "char", key: id + "@" + turn, p: q, ends: (turn + 1) * TURN - off, ...w });
    }
    for (const s of spots) { if (metres(p, s) > far + 40) continue; const id = "s" + s[2], off = hash(id) % TURN, turn = Math.floor((now + off) / TURN), r = rng(id + "@" + turn); out.push({ t: "crate", key: "c" + id, p: [s[0], s[1]], n: s[2] }); if (r() < .7) { const a = r() * 6.283, d = 6 + r() * 12; out.push({ t: "char", key: id + "@" + turn, p: [s[0] + Math.cos(a) * d / 110574, s[1] + Math.sin(a) * d / (111320 * Math.cos(s[0] * Math.PI / 180))], ends: (turn + 1) * TURN - off, by: s[2], ...who(r, night(p[1], now), 4, 2) }); } }
    return out.map(o => ({ ...o, d: metres(p, o.p) })).filter(o => o.d <= far && !(avoid && avoid(o.p))).sort((a, b) => a.d - b.d);
  }
  const level = xp => Math.floor(Math.sqrt(xp / 60)) + 1, need = l => 60 * (l - 1) * (l - 1);
  const chance = (id, f, aim, lv) => Math.min(.95, RAR[BY[id].rar].ok * [1, 1.25, 1.55][aim] * (f ? .85 : 1) + Math.min(.15, (lv - 1) * .01));
  const CALL = 10 * 60e3, FULL = 200;
  const fresh = () => ({ v: 1, x: 40, xp: 0, got: {}, keys: {}, crates: {}, walk: 0, paid: 0, call: 0, day: "", drip: 0, thrown: 0, caught: 0, ran: 0 });
  const num = (v, d = 0, m = 1e15) => { v = +v; return Number.isFinite(v) && v >= 0 ? Math.min(m, v) : d; };
  function load(j, now) { const s = fresh(); if (!j || typeof j !== "object") return s; for (const k of ["xp", "walk", "paid", "call", "drip", "thrown", "caught", "ran"]) s[k] = num(j[k]); s.x = Math.floor(num(j.x, 40, FULL)); s.day = String(j.day || "").slice(0, 10); for (const k in j.got || {}) if (BY[k] && Array.isArray(j.got[k])) s.got[k] = [Math.max(1, Math.floor(num(j.got[k][0], 1, 1e6))), num(j.got[k][1], 1, 31) | 0, num(j.got[k][2])]; for (const k in j.keys || {}) if (num(j.keys[k]) > now) s.keys[String(k).slice(0, 60)] = num(j.keys[k]); for (const k in j.crates || {}) if (num(j.crates[k]) > now) s.crates[String(k).slice(0, 60)] = num(j.crates[k]); return s; }
  const give = (s, n) => { const b = s.x; s.x = Math.min(FULL, s.x + n); return s.x - b; };
  function tick(s, now, day) { // a daily gift, and never stuck with nothing to throw
    let gift = 0; if (s.day !== day) { s.day = day; gift = give(s, 15); } if (s.x < 10) { if (!s.drip) s.drip = now; const n = Math.floor((now - s.drip) / 90e3); if (n > 0) { s.x = Math.min(10, s.x + n); s.drip = now; } } else s.drip = 0; return gift; }
  function step(s, m) { s.walk += m; const n = Math.floor(s.walk / 50) - s.paid; if (n > 0) { s.paid += n; return give(s, n); } return 0; }
  function crate(s, key, now) { if (s.crates[key] > now || s.x >= FULL) return 0; s.crates[key] = now + CRATE * 60e3; s.xp += 10; return give(s, 6); }
  function caught(s, o) { const g = s.got[o.id], first = !g, bit = 1 << o.f, shiny = !!o.f && !(g && g[1] & bit); s.got[o.id] = [(g ? g[0] : 0) + 1, (g ? g[1] : 0) | bit, g ? g[2] : Date.now()]; const xp = Math.round(RAR[BY[o.id].rar].xp * FIN[o.f].x * (first ? 2 : 1)), was = level(s.xp); s.xp += xp; s.caught++; const up = level(s.xp) - was; if (up) give(s, up * 10); return { first, shiny, xp, up }; }
  return { RAR, SETS, ALL, BY, FIN, name, around, metres, who, rng, night, level, need, chance, fresh, load, tick, step, crate, caught, give, REACH, CALL, TURN, FULL };
});
