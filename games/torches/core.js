// Torches Out: the dungeon, the rules and the computer players. No drawing in here, so tools/torches/test.js can play it without a screen.
(root => {
  const T = 2.2, RW = 5, RH = 4, W = RW * 6 + 1, H = RH * 6 + 1;   // tiles are 2.2 m. 5 by 4 rooms of 5 by 5 tiles with walls between
  const WALL = 1, HOLE = 2, GATE = 3, SOLID = 4, EXIT = 5;           // 0 floor. HOLE: only runaways fit through. SOLID: something low you can see over
  const SP = { run: 5, boost: 6.6 }, NEED = 5, PICKS = 12, CAGE = 45, R = .42;
  const HUNTERS = {
    warden: { n: "The Warden", sp: 5.5, see: 22, p: "BELL", cd: 24, d: "Rings a bell that shows every lit torch through the walls" },
    hound: { n: "The Hound", sp: 5.6, see: 17, p: "POUNCE", cd: 11, d: "The fastest one. Leaps forward and grabs whoever it hits" },
    moth: { n: "The Moth", sp: 5.35, see: 27, p: "GUST", cd: 20, d: "Sees light from far away, and blows out every torch near it" },
    mimic: { n: "The Mimic", sp: 5.6, see: 23, p: "HIDE", cd: 15, d: "Turns into a treasure chest and waits. Grabs from further away when it jumps out" },
  };
  const ITEMS = { smoke: "A cloud the hunter can't see through, and it slows it down", decoy: "Drops a torch that keeps burning, to fool the hunter", dash: "Run much faster for 3 seconds" }, KINDS = Object.keys(ITEMS), THEMES = 4;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const id = (x, z) => z * W + x, mid = q => (q + .5) * T, tile = v => Math.floor(v / T), hyp = Math.hypot;
  // ---------- a new dungeon every round ----------
  function dungeon(seed) {
    const r = rng(seed), g = new Uint8Array(W * H).fill(WALL), pick = a => a[r() * a.length | 0], shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const rooms = [], room = (i, j) => rooms[j * RW + i];
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) rooms.push({ i, j, x: i * 6 + 3, z: j * 6 + 3, kind: "hall" });
    const kinds = shuffle([...Array(6).fill("cross"), ...Array(5).fill("pillars"), ...Array(4).fill("nook"), ...Array(5).fill("hall")]); rooms.forEach((q, n) => q.kind = kinds[n]);
    for (const q of rooms) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) {
      let w = 0; if (q.kind === "cross") w = Math.abs(a) > 0 && Math.abs(b) > 0 && !(Math.abs(a) === 1 && Math.abs(b) === 1 && (q.i + q.j) % 2); else if (q.kind === "pillars") w = Math.abs(a) === 1 && Math.abs(b) === 1; else if (q.kind === "nook") w = Math.abs(a) === 2 && Math.abs(b) === 2;
      if (!w) g[id(q.x + a, q.z + b)] = 0;
    }
    const edges = []; for (const q of rooms) { if (q.i < RW - 1) edges.push([q, room(q.i + 1, q.j), 1, 0]); if (q.j < RH - 1) edges.push([q, room(q.i, q.j + 1), 0, 1]); }
    // first join every room, then add loops so there is always a way round
    const up = new Map(rooms.map(q => [q, q])), top = q => up.get(q) === q ? q : top(up.get(q)), gates = [], holes = []; shuffle(edges); const spare = [];
    const open = ([a, , dx, dz], kind) => { const x = a.x + dx * 3, z = a.z + dz * 3; g[id(x, z)] = kind; if (kind === HOLE) holes.push({ x, z, dx, dz }); else if (kind === GATE) gates.push({ x, z, dx, dz }); return [x, z]; };
    const wide = e => { const [a, b, dx, dz] = e; if (a.kind === "cross" || b.kind === "cross") return; const x = a.x + dx * 3, z = a.z + dz * 3; g[id(x + dz, z + dx)] = g[id(x - dz, z - dx)] = 0; };
    const doors = []; for (const e of edges) { const a = top(e[0]), b = top(e[1]); if (a !== b) { up.set(a, b); doors.push(e); } else spare.push(e); }
    let nh = 0; for (const e of spare) { const k = r(); if (k < .5) doors.push(e); else if (k < .85 || nh < 2) { open(e, HOLE); nh++; } }
    shuffle(doors).forEach((e, n) => { open(e, n < 8 ? GATE : 0); if (n >= 8 && r() < .5) wide(e); });
    // what goes in the rooms: 7 runes, 4 cages, a start each, two ways out
    const free = shuffle(rooms.filter(q => q.kind !== "cross")), far = (q, l, d) => l.every(o => Math.abs(o.i - q.i) + Math.abs(o.j - q.j) >= d), runes = [], cages = [];
    for (const d of [2, 1]) for (const q of free) if (runes.length < 7 && !q.use && far(q, runes, d)) { q.use = "rune"; runes.push(q); }
    for (const d of [3, 2, 1]) for (const q of free) if (cages.length < 4 && !q.use && far(q, cages, d)) { q.use = "cage"; cages.push(q); }
    for (const q of [...runes, ...cages]) g[id(q.x, q.z)] = SOLID;
    const props = []; for (const q of rooms) if (q.kind === "hall") for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) if (r() < .7) { g[id(q.x + a, q.z + b)] = SOLID; props.push({ x: q.x + a, z: q.z + b, k: r() * 5 | 0, a: r() * 6 }); }
    const rim = shuffle(rooms.filter(q => q.i === 0 || q.i === RW - 1 || q.j === 0 || q.j === RH - 1)), exits = [];
    for (const d of [5, 4, 3]) for (const q of rim) if (exits.length < 2 && far(q, exits.map(e => e.q), d)) { const dx = q.i === 0 ? -1 : q.i === RW - 1 ? 1 : 0, dz = dx ? 0 : q.j === 0 ? -1 : 1; g[id(q.x + dx * 3, q.z + dz * 3)] = EXIT; exits.push({ q, x: q.x + dx * 3, z: q.z + dz * 3, dx, dz }); }
    const beg = shuffle(rooms.filter(q => q.use !== "rune")).sort((a, b) => (a.use ? 1 : 0) - (b.use ? 1 : 0))[0], den = rooms.slice().sort((a, b) => hyp(b.i - beg.i, b.j - beg.j) - hyp(a.i - beg.i, a.j - beg.j))[0];
    const near = q => { const l = []; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (g[id(q.x + a, q.z + b)] === 0) l.push([mid(q.x + a), mid(q.z + b)]); return shuffle(l); };
    const drops = []; for (const q of shuffle(rooms.filter(q => q !== beg))) { const l = near(q); if (drops.length < 6 && l.length) drops.push({ x: l[0][0], z: l[0][1], k: KINDS[drops.length % 3] }); }
    const lamps = []; for (const q of rooms) if (r() < .4) lamps.push({ x: mid(q.x), z: mid(q.z), q });
    return { seed, theme: seed % THEMES, drops, g, rooms, gates, holes, props, lamps, runes: runes.map(q => ({ x: mid(q.x), z: mid(q.z) })), cages: cages.map(q => ({ x: mid(q.x), z: mid(q.z) })), exits: exits.map(e => ({ x: mid(e.x), z: mid(e.z), tx: e.x, tz: e.z, dx: e.dx, dz: e.dz })), starts: near(beg).sort((a, b) => hyp(a[0] - mid(beg.x), a[1] - mid(beg.z)) - hyp(b[0] - mid(beg.x), b[1] - mid(beg.z))), den: near(den) };
  }
  // ---------- a round ----------
  // who: list of { id, name, role: "run" or "hunt", bot, c }
  function round(seed, hunter, who, level = 1) {
    const M = dungeon(seed), G = { M, seed, t: 0, hunter, level, runes: M.runes.map(() => 0), gates: M.gates.map(() => ({ shut: 0, cd: 0 })), exits: M.exits.map(() => 0), power: false, items: M.drops.map(() => 1), fx: [], reveal: 0, ev: [], over: null, r: rng(seed ^ 0x5bd1e995), p: [] };
    let s = 0, d = 0; who.forEach((w, n) => { const [x, z] = w.role === "hunt" ? M.den[d++ % M.den.length] : M.starts[s++ % M.starts.length]; G.p.push({ ...w, n, x, z, a: 0, mv: 0, st: "run", torch: w.role !== "hunt", dark: 0, cage: -1, cageT: 0, safe: 0, fast: 0, slow: w.role === "hunt" ? 6 : 0, rune: -1, q: null, lock: 0, use: false, hold: 0, cd: 6, grab: 0, dash: 0, hide: 0, item: "", tp: 0, did: { runes: 0, saves: 0, caught: 0 }, ai: { t: 0 } }); });
    return G;
  }
  const say = (G, k, o) => G.ev.push({ k, ...o });
  function solid(G, x, z, hunt) { if (x < 0 || z < 0 || x >= W || z >= H) return true; const k = G.M.g[id(x, z)]; if (!k) return false; if (k === HOLE) return hunt; if (k === GATE) return G.gates.some((q, i) => q.shut > 0 && G.M.gates[i].x === x && G.M.gates[i].z === z); if (k === EXIT) return hunt || !G.M.exits.some((e, i) => e.tx === x && e.tz === z && G.exits[i] >= 1); return true; }
  // can you see from a to b? Low things don't block, bars don't either
  function clear(G, ax, az, bx, bz) { const d = hyp(bx - ax, bz - az), n = Math.ceil(d / .5); for (let i = 1; i < n; i++) { const k = G.M.g[id(tile(ax + (bx - ax) * i / n), tile(az + (bz - az) * i / n))]; if (k === WALL || k === HOLE || k === EXIT) return false; } return true; }
  function slide(G, p, dx, dz, hunt, r = R) {   // walk, and slide along walls
    const step = (x, z) => { for (let k = 0; k < 2; k++) for (let tz = tile(z - r); tz <= tile(z + r); tz++) for (let tx = tile(x - r); tx <= tile(x + r); tx++) if (solid(G, tx, tz, hunt)) { const nx = Math.max(tx * T, Math.min(x, tx * T + T)), nz = Math.max(tz * T, Math.min(z, tz * T + T)), ex = x - nx, ez = z - nz, d = hyp(ex, ez); if (d < r) { if (d > .0001) { x = nx + ex / d * r; z = nz + ez / d * r; } else { x = p.x; z = p.z; } } } return [x, z]; };
    const n = Math.max(1, Math.ceil(hyp(dx, dz) / .3)); for (let i = 0; i < n; i++) { const q = step(p.x + dx / n, p.z + dz / n); p.x = q[0]; p.z = q[1]; }
  }
  const smoky = (G, x, z) => G.fx.some(f => f.k === "smoke" && hyp(f.x - x, f.z - z) < 3.4);
  // can the hunter see this spot? Smoke is in the way too
  const spots = (G, h, x, z) => clear(G, h.x, h.z, x, z) && !G.fx.some(f => { if (f.k !== "smoke") return false; const dx = x - h.x, dz = z - h.z, l = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((f.x - h.x) * dx + (f.z - h.z) * dz) / l)); return hyp(h.x + dx * t - f.x, h.z + dz * t - f.z) < 2.7; });
  const speed = (G, p) => { if (p.role === "hunt") { const h = HUNTERS[G.hunter]; if (p.hide > 0) return 1.6; const fog = smoky(G, p.x, p.z) ? .5 : 1; return fog * (p.dash > 0 ? 12.5 : p.slow > 0 ? (G.t < 6 ? 0 : 2.2) : h.sp * (p.bot ? .93 + Math.min(6, G.level) * .015 : 1) * (G.t > 240 ? 1.08 : 1)); } return p.fast > 0 ? SP.boost : SP.run; };
  const hunterOf = G => G.p.find(p => p.role === "hunt"), dist = (a, b) => hyp(a.x - b.x, a.z - b.z);
  // what the USE button would do right now
  function near(G, p) {
    if (p.st !== "run" || p.role === "hunt") return null; let b = null;
    G.p.forEach(o => { if (o.st === "caged" && dist(p, o) < 2.6) b = { k: "cage", i: o.n }; }); if (b) return b;
    G.M.runes.forEach((q, i) => { if (G.runes[i] < 1 && !G.power && dist(p, q) < 2.5) b = { k: "rune", i }; }); if (b) return b;
    if (G.power) G.M.exits.forEach((q, i) => { if (G.exits[i] < 1 && dist(p, q) < 2.9) b = { k: "exit", i }; }); if (b) return b;
    G.M.gates.forEach((q, i) => { const g = G.gates[i]; if (g.cd <= 0 && hyp(mid(q.x) - p.x, mid(q.z) - p.z) < 3.1 && (tile(p.x) !== q.x || tile(p.z) !== q.z)) b = { k: "gate", i }; }); return b;
  }
  const ask = G => { const o = []; while (o.length < 4) { const k = G.r() * 12 | 0; if (!o.includes(k)) o.push(k); } return { g: o[G.r() * 4 | 0], o }; };
  const leave = p => { p.rune = -1; p.q = null; };
  function act(G, n, k, v) {
    const p = G.p[n]; if (!p || G.over) return;
    if (p.st !== "run") return;
    if (p.role === "hunt") {
      if (k === "grab" && p.grab <= 0 && p.slow <= 0) { p.leap = p.hide > 0; p.hide = 0; p.grab = 1.15; say(G, p.leap ? "leap" : "swing", { n }); }
      if (k === "power" && p.cd <= 0 && p.slow <= 0) {
        p.cd = HUNTERS[G.hunter].cd; say(G, "power", { n, x: p.x, z: p.z });
        if (G.hunter === "warden") G.reveal = 5; else if (G.hunter === "hound") p.dash = .62; else if (G.hunter === "mimic") p.hide = 9;
        else for (const o of G.p) if (o.role === "run" && o.st === "run" && dist(o, p) < 14) { if (o.torch) { o.torch = false; o.ai.seen = 1; } o.dark = 4; leave(o); }
      }
      return;
    }
    if (k === "torch") { if (p.torch) { p.torch = false; leave(p); say(G, "snuff", { n }); } else if (p.dark <= 0) { p.torch = true; say(G, "light", { n }); } }
    else if (k === "use") {
      p.use = !!v; const b = near(G, p); if (!v || !b) return;
      if (b.k === "gate") { const q = G.M.gates[b.i], g = G.gates[b.i]; if (G.p.some(o => o.st === "run" && Math.abs(o.x - mid(q.x)) < T * .62 + R && Math.abs(o.z - mid(q.z)) < T * .62 + R)) return; g.shut = 5; g.cd = 32; say(G, "gate", { i: b.i, x: mid(q.x), z: mid(q.z) }); G.noise = { x: mid(q.x), z: mid(q.z), t: G.t }; p.use = false; }
      else if (b.k === "rune" && p.rune < 0) { if (!p.torch) { if (p.dark > 0) return; p.torch = true; say(G, "light", { n }); } p.rune = b.i; p.q = ask(G); p.lock = .3; }
    }
    else if (k === "pick" && p.rune >= 0 && p.q && p.lock <= 0) {
      if (v === p.q.g) { work(G, p, 1 / PICKS); p.lock = .3; say(G, "right", { n }); if (p.rune >= 0) p.q = ask(G); }
      else { p.lock = 1.5; G.runes[p.rune] = Math.max(0, G.runes[p.rune] - .05); say(G, "wrong", { n, x: p.x, z: p.z }); G.noise = { x: p.x, z: p.z, t: G.t }; p.q = ask(G); }
    }
    else if (k === "stop") leave(p);
    else if (k === "item" && p.item) { const i = p.item; p.item = ""; if (i === "dash") p.fast = Math.max(p.fast, 3); else G.fx.push({ k: i, x: p.x, z: p.z, t: i === "smoke" ? 6 : 14, f: p.f || 0 }); say(G, "item", { n, i, x: p.x, z: p.z }); }
  }
  function work(G, p, k) {
    const i = p.rune; if (G.runes[i] >= 1) return leave(p); G.runes[i] = Math.min(1, G.runes[i] + k);
    if (G.runes[i] >= .9999) { G.runes[i] = 1; p.did.runes++; say(G, "rune", { n: p.n, i }); for (const o of G.p) if (o.rune === i) leave(o); if (G.runes.filter(q => q >= 1).length >= NEED && !G.power) { G.power = true; say(G, "open", {}); for (const o of G.p) leave(o); } }
  }
  function capture(G, h, p) {
    const used = new Set(G.p.filter(o => o.st === "caged").map(o => o.cage)); let best = -1, bd = 1e9; G.M.cages.forEach((c, i) => { const d = dist(c, h); if (!used.has(i) && d < bd) { bd = d; best = i; } }); if (best < 0) best = 0;
    leave(p); p.st = "caged"; p.cage = best; p.x = G.M.cages[best].x; p.z = G.M.cages[best].z; p.torch = false; p.use = false; p.hold = 0; p.tp++; h.slow = 2.2; h.dash = 0; h.did.caught++; say(G, "caught", { n: p.n, x: h.x, z: h.z });
  }
  // everyone moves with move(); then the rules run
  function move(G, p, dx, dz, dt) { if (p.st !== "run") { p.mv = 0; return; } const l = hyp(dx, dz); p.mv = Math.min(1, l); if (p.dash > 0 && p.role === "hunt") { dx = Math.sin(p.a); dz = Math.cos(p.a); } else if (l < .05) return; else { if (l > 1) { dx /= l; dz /= l; } p.a = Math.atan2(dx, dz); } if (p.rune >= 0 && l > .35) leave(p); const s = speed(G, p) * dt; slide(G, p, dx * s, dz * s, p.role === "hunt", p.role === "hunt" ? .55 : R); }
  function step(G, dt) {
    if (G.over) return; G.t += dt; G.reveal = Math.max(0, G.reveal - dt); for (const g of G.gates) { g.shut = Math.max(0, g.shut - dt); g.cd = Math.max(0, g.cd - dt); }
    if (G.fx.length) { for (const f of G.fx) f.t -= dt; G.fx = G.fx.filter(f => f.t > 0); }
    for (const p of G.p) if (p.bot && p.st === "run") (p.role === "hunt" ? hunt : flee)(G, p, dt);
    for (const p of G.p) {
      for (const k of ["dark", "safe", "fast", "slow", "lock", "cd", "dash", "hide"]) p[k] = Math.max(0, p[k] - dt);
      if (p.st === "caged") { const h = hunterOf(G); p.cageT += dt * (h && dist(h, p) < 8 ? .45 : 1); if (p.cageT >= CAGE) { p.st = "out"; p.cage = -1; say(G, "out", { n: p.n }); } continue; }
      if (p.st !== "run") continue;
      if (p.role === "hunt") {
        const was = p.grab; p.grab = Math.max(0, p.grab - dt); const live = was > .7 || p.dash > 0;
        if (live && p.slow <= 0) for (const o of G.p) if (o.role === "run" && o.st === "run" && o.safe <= 0 && dist(o, p) < (p.dash > 0 ? 1.45 : p.leap ? 3 : 1.85) && (G.M.g[id(tile(o.x), tile(o.z))] === HOLE || clear(G, p.x, p.z, o.x, o.z)))   /* a rat hole is no place to hide, only to get through */ { const f = Math.sin(p.a) * (o.x - p.x) + Math.cos(p.a) * (o.z - p.z); if (f > -.3) { capture(G, p, o); break; } }
        continue;
      }
      if (!p.item) G.M.drops.forEach((q, i) => { if (G.items[i] && !p.item && hyp(q.x - p.x, q.z - p.z) < 1) { G.items[i] = 0; p.item = q.k; say(G, "found", { n: p.n, i: q.k }); } });
      if (p.rune >= 0) { if (!p.torch || dist(p, G.M.runes[p.rune]) > 2.9) leave(p); else if (p.bot) work(G, p, dt / 34); }
      const b = p.use ? near(G, p) : null;
      if (b && b.k === "cage") { p.hold += dt / 2.2; if (p.hold >= 1) { const o = G.p[b.i]; p.hold = 0; p.use = false; o.st = "run"; o.cage = -1; o.safe = 3; o.fast = 3; o.tp++; const l = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(q => [tile(o.x) + q[0], tile(o.z) + q[1]]).filter(q => !solid(G, q[0], q[1], false)); const q = l.sort((a, c) => hyp(mid(a[0]) - p.x, mid(a[1]) - p.z) - hyp(mid(c[0]) - p.x, mid(c[1]) - p.z))[0]; if (q) { o.x = mid(q[0]); o.z = mid(q[1]); } p.did.saves++; say(G, "saved", { n: o.n, by: p.n }); } }
      else if (b && b.k === "exit") { G.exits[b.i] = Math.min(1, G.exits[b.i] + dt / 6); p.hold = G.exits[b.i]; if (G.exits[b.i] >= 1) { p.use = false; say(G, "exit", { i: b.i }); } }
      else p.hold = 0;
      for (const e of G.M.exits) if (tile(p.x) === e.tx && tile(p.z) === e.tz) { p.st = "free"; p.torch = false; say(G, "free", { n: p.n }); }
    }
    const run = G.p.filter(p => p.role === "run"); if (run.every(p => p.st !== "run")) { for (const p of run) if (p.st === "caged") p.st = "out"; G.over = { free: run.filter(p => p.st === "free").length, of: run.length }; say(G, "over", {}); }
    if (!G.over && G.p.length && !hunterOf(G)) { G.over = { free: run.length, of: run.length }; say(G, "over", {}); }
  }
  // ---------- computer players ----------
  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function field(G, tx, tz, hunt, touch) {   // steps to a place from everywhere. touch: the place itself is solid, standing next to it is enough
    const f = new Int16Array(W * H).fill(-1), q = []; if (touch) { for (const [a, b] of D4) if (!solid(G, tx + a, tz + b, hunt)) { f[id(tx + a, tz + b)] = 0; q.push(tx + a, tz + b); } } else { f[id(tx, tz)] = 0; q.push(tx, tz); }
    for (let i = 0; i < q.length; i += 2) { const x = q[i], z = q[i + 1], d = f[id(x, z)]; for (const [a, b] of D4) { const X = x + a, Z = z + b; if (X >= 0 && Z >= 0 && X < W && Z < H && f[id(X, Z)] < 0 && !solid(G, X, Z, hunt)) { f[id(X, Z)] = d + 1; q.push(X, Z); } } } return f;
  }
  const free = (G, ax, az, bx, bz, hunt) => { const d = hyp(bx - ax, bz - az), n = Math.ceil(d / .4), r = hunt ? .6 : .48; for (let i = 0; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; for (const [a, b] of [[r, r], [-r, r], [r, -r], [-r, -r]]) if (solid(G, tile(x + a), tile(z + b), hunt)) return false; } return true; };
  function follow(G, p, f, dt) {   // walk down a field, cutting corners when there's room. true = arrived
    const hu = p.role === "hunt"; let x = tile(p.x), z = tile(p.z), d = f[id(x, z)]; if (d < 0) { move(G, p, mid(x) - p.x, mid(z) - p.z, dt); return false; }
    if (d === 0) { const ex = mid(x) - p.x, ez = mid(z) - p.z; if (hyp(ex, ez) < .25) { p.mv = 0; return true; } move(G, p, ex * 4, ez * 4, dt); return false; }
    let gx = mid(x), gz = mid(z); for (let i = 0; i < 7 && d > 0; i++) { let ok = 0; for (const [a, b] of D4) if (f[id(x + a, z + b)] === d - 1) { x += a; z += b; d--; ok = 1; break; } if (!ok) break; if (i === 0 || free(G, p.x, p.z, mid(x), mid(z), hu)) { gx = mid(x); gz = mid(z); } else break; }
    if (!free(G, p.x, p.z, gx, gz, hu)) { const cx = mid(tile(p.x)), cz = mid(tile(p.z)); if (hyp(cx - p.x, cz - p.z) > .15 && !p.ai.cut) { p.ai.cut = 1; } if (p.ai.cut) { if (hyp(cx - p.x, cz - p.z) < .15) p.ai.cut = 0; else { gx = cx; gz = cz; } } } else p.ai.cut = 0;
    const ex = gx - p.x, ez = gz - p.z, l = hyp(ex, ez) || 1; move(G, p, ex / l, ez / l, dt); return false;
  }
  function flee(G, p, dt) {
    const a = p.ai, h = hunterOf(G), d = dist(p, h), sees = clear(G, p.x, p.z, h.x, h.z), danger = h.slow <= 0 && (h.hide <= 0 || d < 2) && (d < 5 || sees && d < 12); a.t -= dt; p.use = false;
    if (danger) a.run = 1.6; a.run = Math.max(0, (a.run || 0) - dt);
    if (a.run > 0) {
      if (danger && p.item && G.r() < dt * 1.5 && (p.item === "decoy" ? !sees || d > 7 : d < 6)) act(G, p.n, "item");
      leave(p); if (p.torch && (!sees || d > 6)) act(G, p.n, "torch");
      if (d < 7 && !a.drop) { const b = near(G, p); if (b && b.k === "gate") { const q = G.M.gates[b.i], x = mid(q.x), z = mid(q.z); if (hyp(h.x - x, h.z - z) > 1.8 && (h.x - x) * (p.x - x) + (h.z - z) * (p.z - z) < 0 && G.r() < .06) { act(G, p.n, "use", true); p.use = false; } } }
      if (a.t <= 0 || !a.f) { a.t = .45; const hf = field(G, tile(h.x), tile(h.z), true), mf = field(G, tile(p.x), tile(p.z), false); let best = -1e9, bx = 0, bz = 0; for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { const m = mf[id(x, z)], q = hf[id(x, z)] < 0 ? 40 : hf[id(x, z)]; if (m < 1 || m > 16 || q - m < 1) continue; const s = q - m * .55 + G.r() * 2; if (G.M.g[id(x, z)] === HOLE) continue; if (s > best) { best = s; bx = x; bz = z; } } a.f = best > -1e8 ? field(G, bx, bz, false) : null; }
      if (a.f && follow(G, p, a.f, dt)) a.t = 0; else if (!a.f) { const l = d || 1; move(G, p, (p.x - h.x) / l, (p.z - h.z) / l, dt); } a.job = null; return;
    }
    if (!p.torch && p.dark <= 0 && d > 9) act(G, p.n, "torch");
    if (a.job && a.job.k === "rune" && (G.runes[a.job.i] >= 1 || G.power)) a.job = null; if (a.job && a.job.k === "cage" && G.p[a.job.i].st !== "caged") a.job = null;
    if (!a.job || a.t <= 0) {
      a.t = 1.5 + G.r(); const mates = G.p.filter(o => o.role === "run" && o.st === "run" && o !== p), stuck = G.p.filter(o => o.st === "caged" && dist(h, o) > 9 && !mates.some(m => m.ai.job && m.ai.job.k === "cage" && m.ai.job.i === o.n && dist(m, o) < dist(p, o))); let job = null;
      if (stuck.length) { const o = stuck.sort((x, y) => dist(p, x) - dist(p, y))[0]; if (dist(p, o) / 5 + o.cageT < CAGE + 4) job = { k: "cage", i: o.n, x: o.x, z: o.z }; }
      if (!job && G.power) { const e = G.M.exits.map((q, i) => ({ k: "exit", i, x: q.x, z: q.z, q })).sort((x, y) => (dist(p, x) - dist(h, x) * .5 - G.exits[x.i] * 9) - (dist(p, y) - dist(h, y) * .5 - G.exits[y.i] * 9))[0]; job = e; }
      if (!job) { if (a.job && a.job.k === "rune") job = a.job; else { const l = G.M.runes.map((q, i) => ({ k: "rune", i, x: q.x, z: q.z, s: dist(p, q) + mates.filter(m => m.ai.job && m.ai.job.k === "rune" && m.ai.job.i === i).length * 16 - dist(h, q) * .45 - G.runes[i] * 14 + G.r() * 6 })).filter(q => G.runes[q.i] < 1); job = l.sort((x, y) => x.s - y.s)[0]; } }
      if (job && (!a.job || job.k !== a.job.k || job.i !== a.job.i || !a.f)) { a.job = job; a.f = null; }
    }
    const j = a.job; if (!j) return; if (!a.f || a.gt < G.t) { a.gt = G.t + 1.2; const open = j.k === "exit" && G.exits[j.i] >= 1; a.f = field(G, tile(j.x), tile(j.z), false, !open); }
    if (p.rune >= 0) return;
    if (follow(G, p, a.f, dt)) { p.a = Math.atan2(j.x - p.x, j.z - p.z); if (j.k === "rune") act(G, p.n, "use", true); p.use = true; }
  }
  function hunt(G, p, dt) {
    const a = p.ai, I = HUNTERS[G.hunter]; a.t -= dt; if (p.slow > 0) return; let best = null, bd = 1e9;
    for (const o of G.p) if (o.role === "run" && o.st === "run" && o.safe <= 0 && !(a.skip === o.n && G.t < a.skipT)) { const d = dist(o, p), see = o.torch ? I.see * (.72 + Math.min(6, G.level) * .06) : 5 + Math.min(6, G.level) * .3; if (d < see && (d < 2.2 || spots(G, p, o.x, o.z)) || G.reveal > 0 && o.torch && d < 30) { const w = d + (a.who === o.n ? -4 : 0); if (w < bd) { bd = w; best = o; } } }
    // a decoy looks just like a torch until it gets there
    for (const f of G.fx) if (f.k === "decoy") { const d = hyp(f.x - p.x, f.z - p.z); if (d < 1.7) { f.t = 0; say(G, "fooled", { x: f.x, z: f.z }); a.seen = null; } else if (d < I.see && d < bd && (!best || best.torch || bd > 5) && spots(G, p, f.x, f.z)) { if (!a.fake || a.ft < G.t) { a.ft = G.t + .5; a.fake = field(G, tile(f.x), tile(f.z), true); } follow(G, p, a.fake, dt); a.goal = null; return; } }
    if (G.hunter === "mimic" && p.hide > 0) { if (best && dist(best, p) < 2.8 && p.grab <= 0) { p.a = Math.atan2(best.x - p.x, best.z - p.z); act(G, p.n, "grab"); } p.mv = 0; return; }
    if (best) { a.who = best.n; a.seen = { x: best.x, z: best.z }; a.lost = 0; const d = dist(best, p); const here = field(G, tile(best.x), tile(best.z), true)[id(tile(p.x), tile(p.z))]; a.stall = d < 6 && (here < 0 || here * T > d * 2.5 + 4) ? (a.stall || 0) + dt : 0; if (a.stall > 1.6) { a.stall = 0; a.skip = best.n; a.skipT = G.t + 7; a.seen = a.go = a.who = a.goal = a.f = null; return; }
      if (d < 1.75 && p.grab <= 0) { p.a = Math.atan2(best.x - p.x, best.z - p.z); act(G, p.n, "grab"); }
      if (p.cd <= 0 && (G.hunter === "hound" ? d < 6.5 && d > 2.5 && free(G, p.x, p.z, best.x, best.z, true) : G.hunter === "moth" ? d < 9 && best.torch && G.r() < dt : false)) { p.a = Math.atan2(best.x - p.x, best.z - p.z); act(G, p.n, "power"); }
      if (d < 5 && free(G, p.x, p.z, best.x, best.z, true)) { move(G, p, best.x - p.x, best.z - p.z, dt); a.f = null; return; }
      if (a.t <= 0 || !a.f) { a.t = .3; const f = field(G, tile(best.x), tile(best.z), true); a.f = f[id(tile(p.x), tile(p.z))] < 0 ? a.f : f; } if (a.f) follow(G, p, a.f, dt); a.goal = null; return; }
    if (a.seen) { a.lost += dt; if (a.lost < 5) { if (!a.go) a.go = field(G, tile(a.seen.x), tile(a.seen.z), true); if (!follow(G, p, a.go, dt)) return; } a.seen = a.go = a.who = null; a.goal = null; }
    if (G.hunter === "warden" && p.cd <= 0) act(G, p.n, "power");
    if (G.noise && G.t - G.noise.t < 2) { a.goal = field(G, tile(G.noise.x), tile(G.noise.z), true); G.noise = null; a.until = G.t + 12; }
    if (!a.goal || G.t > a.until) { const l = [...G.M.runes.filter((q, i) => G.runes[i] < 1 && !G.power), ...(G.power ? G.M.exits : []), ...(G.r() < .3 ? G.M.cages : [])], o = l[G.r() * l.length | 0]; a.goal = field(G, tile(o.x), tile(o.z), true, true); a.until = G.t + 14; }
    if (follow(G, p, a.goal, dt)) { if (G.hunter === "mimic" && p.cd <= 0) { if (G.r() < .35) { act(G, p.n, "power"); p.hide = 5.5; a.goal = null; return; } p.cd = 6; } a.wait = (a.wait || 0) + dt; p.a += dt * 2.2; if (a.wait > 1.1) { a.wait = 0; a.goal = null; } }
  }
  // ---------- light: how bright every spot is, blocked by walls. n texels for each tile ----------
  function shine(G, out, n, x, z, rad, r, g, b) {
    const w = W * n, h = H * n, k = T / n, x0 = Math.max(0, Math.floor((x - rad) / k)), x1 = Math.min(w - 1, Math.ceil((x + rad) / k)), z0 = Math.max(0, Math.floor((z - rad) / k)), z1 = Math.min(h - 1, Math.ceil((z + rad) / k)), M = G.M.g;
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) { const px = (i + .5) * k, pz = (j + .5) * k, d = hyp(px - x, pz - z); if (d > rad) continue; const kd = M[(j / n | 0) * W + (i / n | 0)]; if (kd === WALL) continue; if (d > .6 && !clear(G, x, z, px, pz)) continue; let f = 1 - d / rad; f = f * f * (1.6 / (1 + d * .22)) * (.5 + .5 * Math.min(1, d / 2.4)); const o = (j * w + i) * 4; out[o] += r * f; out[o + 1] += g * f; out[o + 2] += b * f; }
  }
  const C = { ITEMS, THEMES, smoky, spots, T, W, H, R, NEED, PICKS, CAGE, HUNTERS, SP, WALL, HOLE, GATE, SOLID, EXIT, rng, id, mid, tile, dungeon, round, act, step, move, near, clear, solid, slide, speed, field, shine, hunterOf, dist, leave };
  if (typeof module !== "undefined") module.exports = C; else root.TorchCore = C;
})(typeof window !== "undefined" ? window : globalThis);
