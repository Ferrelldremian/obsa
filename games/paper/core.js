"use strict";
// Paper Racers, the rules and the crash physics: no screen and no sound, so tools/paper/test.js can race without a phone.
// A car is the drawing cut into squares. Every corner is a point with weight, every edge a beam. Beams bend for good when they are pushed too
// far and snap when they are pushed further, so a car crumples where it was hit and loses the pieces that were drawn there. Metres, y goes up.
const PR = (() => {
  const GR = 15, SUB = 6, DT = 1 / 60, h = DT / SUB, CELL = .4, RN = .215, { sin, cos, abs, min, max, hypot, atan2, sqrt, floor, PI, sign } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const rng = n => { let s = n >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // ---------- things to draw and bolt on. kg slows the car down, hp is how much the part takes before it falls off ----------
  const WEAPONS = {
    blaster: { n: "Blaster", d: "One solid shot at a time", ammo: 24, cd: .27, dmg: 9, v: 44, r: .15, life: 1.5, kg: 1.2 },
    mini: { n: "Minigun", d: "A stream of tiny shots", ammo: 120, cd: .07, dmg: 2.4, v: 48, r: .1, life: 1.1, spread: .045, kg: 2 },
    shotgun: { n: "Shotgun", d: "Six at once, short range", ammo: 10, cd: .75, dmg: 5.5, v: 38, r: .11, life: .5, spread: .15, n6: 6, kick: 1.6, kg: 1.6 },
    cannon: { n: "Cannon", d: "Slow, heavy, explodes", ammo: 7, cd: 1.1, dmg: 26, v: 29, r: .3, life: 4, g: 13, boom: 2.5, kick: 3, kg: 3 },
    rocket: { n: "Rocket", d: "Follows the car ahead", ammo: 5, cd: 1, dmg: 23, v: 16, acc: 34, r: .24, life: 2.6, boom: 2.5, home: 2.6, kg: 2.4 },
    ball: { n: "Bouncer", d: "Bounces along the road", ammo: 14, cd: .4, dmg: 11, v: 27, r: .26, life: 3.6, g: 16, bounce: .82, kg: 1.6 },
    flame: { n: "Flamethrower", d: "Melts anything close", ammo: 130, cd: .05, dmg: 1.5, v: 17, r: .32, life: .42, spread: .1, thru: 1, kg: 2 },
    hook: { n: "Hook", d: "Yanks the car ahead back", ammo: 6, cd: 1.2, dmg: 5, v: 42, r: .2, life: .8, pull: 11, kg: 1.6 },
    mine: { n: "Mines", d: "Drops behind you", ammo: 6, cd: .6, dmg: 25, r: .3, life: 40, drop: 1, boom: 2.4, kg: 2 },
    oil: { n: "Spill", d: "Makes them slide", ammo: 6, cd: .8, dmg: 0, r: .3, life: 16, drop: 1, slip: 1, kg: 1.4 },
  };
  const UPGRADES = {
    bumper: { n: "Bumper", d: "Soaks up crashes", hp: 95, kg: 1.6 }, spikes: { n: "Spikes", d: "Tear pieces off others", hp: 55, kg: 1.2 }, plough: { n: "Plough", d: "Throws cars into the air", hp: 75, kg: 2 }, saw: { n: "Saw", d: "Cuts while it touches", hp: 45, kg: 1.6 },
    armour: { n: "Armour", d: "Halves damage from shots", hp: 80, kg: 2.6 }, nitro: { n: "Nitro", d: "Hold to go faster, runs out", hp: 30, kg: 1.2, use: 1, ammo: 100 }, spring: { n: "Spring", d: "Jumps, 8 times", hp: 35, kg: 1, use: 1, ammo: 8 }, wing: { n: "Wing", d: "Grip at speed, control in the air", hp: 30, kg: .8 },
  };

  // ---------- tracks ----------
  function builder(seed) {
    const R = rng(seed), H = [], T = { h: H, dx: .5, plats: [], pits: [], zones: [], picks: [], crates: [], marks: [] }; let y = 0; const X = () => H.length * .5, put = v => { H.push(v); y = v; };
    const B = { T, R, X, get y() { return y; },
      flat(l) { for (let i = 0; i < l * 2; i++) put(y); return B; }, slope(l, d) { const a = y, n = l * 2; for (let i = 1; i <= n; i++) put(a + d * (1 - cos(PI * i / n)) / 2); return B; },
      hill(l, a) { const b = y, n = l * 2; for (let i = 1; i <= n; i++) put(b + a * (1 - cos(2 * PI * i / n)) / 2); return B; }, bumps(n, w, a) { for (let i = 0; i < n; i++) B.hill(w, a * (.7 + R() * .6)); return B; },
      jump(l, up, gap, down = 0) { const b = y, n = l * 2; for (let i = 1; i <= n; i++) put(b + up * (i / n) ** 1.7); const e = y, x0 = X(); for (let i = 0; i < gap * 2; i++) put(e - 16); T.pits.push([x0, X(), e - 7]); y = e - up * .35 - down; H.push(y); return B.slope(l * .8, -(up * .65)); },
      steps(n, w, s) { for (let i = 0; i < n; i++) { for (let k = 0; k < w * 2 - 1; k++) put(y); put(y + s); } return B; },
      bridge(l, deep) { const x0 = X(), b = y; B.slope(l * .3, -deep); B.pick("ink", .5); B.flat(l * .4); B.slope(l * .3, deep); const p = [], n = floor(l / 1); for (let i = 0; i <= n; i++) p.push(b + .35 + sin(PI * i / n) * .9); T.plats.push({ x: x0 + 1.5, dx: (l - 3) / n, y: p }); return B; },
      zone(k, l) { T.zones.push({ k, a: X() - 1, b: X() + l }); return B.flat(l); }, pick(k, up = 1.1) { T.picks.push({ k, x: X(), up }); return B; }, crates(c, r) { T.crates.push({ x: X() + 1.5, c, r }); return B.flat(c * 1.3 + 3); }, mark(k, up) { T.marks.push({ k, x: X(), up }); return B; } };
    return B;
  }
  const TRACKS = {
    homework: { n: "Homework", d: "Rolling hills. Start here", theme: "ruled", make(B) { B.flat(26).hill(26, 3).pick("tape").bumps(3, 9, .9).slope(20, 5).flat(8).crates(2, 3).slope(24, -6).pick("ink").jump(13, 2.6, 6).flat(12).hill(22, 4).bridge(38, 6).flat(10).pick("tape").bumps(4, 7, .8).zone("boost", 9).jump(14, 3, 9).flat(14).slope(22, 6).pick("ink").slope(26, -8).crates(2, 4).hill(30, 5).pick("tape").bumps(3, 10, 1.2).zone("boost", 8).flat(12); } },
    desk: { n: "The Desk", d: "Rulers, books and long drops", theme: "desk", make(B) { B.flat(26).steps(3, 7, .34).pick("ink").jump(10, 2.4, 7).flat(10).bridge(44, 8).pick("tape").crates(3, 3).steps(4, 6, .36).flat(8).slope(22, -9).pick("ink").zone("boost", 9).jump(15, 4, 12, 1).flat(16).bumps(5, 6, .8).pick("tape").bridge(36, 6).crates(2, 5).slope(18, 7).jump(9, 2, 8, 3).flat(14).pick("ink").hill(28, 6).steps(3, 7, .36).slope(20, -7).pick("tape").zone("boost", 8).jump(14, 3.4, 11).flat(16); } },
    maths: { n: "Maths Test", d: "Sharp waves on graph paper", theme: "graph", make(B) { B.flat(26); for (let i = 0; i < 6; i++) B.hill(21 - i, 2.6 + i * .35); B.pick("tape").flat(8).zone("boost", 9).jump(12, 3.4, 10).flat(10).pick("ink"); for (let i = 0; i < 4; i++) B.slope(10, 2.8).slope(8, -2.3); B.pick("tape").slope(20, -5).crates(3, 4).bridge(36, 7).pick("ink"); for (let i = 0; i < 5; i++) B.hill(16, 3.2); B.jump(12, 3, 11, 1).flat(12).pick("tape").bumps(7, 5, .7).zone("boost", 8).hill(26, 6).flat(12); } },
    detention: { n: "Detention", d: "Chalkboard at night, oil and pits", theme: "chalk", make(B) { B.flat(26).bumps(4, 7, .9).pick("ink").zone("ice", 16).slope(16, 5).jump(10, 2, 9).flat(9).pick("tape").zone("ice", 12).jump(12, 3, 11).flat(10).crates(3, 4).slope(18, -7).bridge(40, 8).pick("ink").steps(4, 6, .36).zone("ice", 12).slope(14, -6).pick("tape").zone("boost", 9).jump(14, 4, 14).flat(16).bumps(5, 8, 1.2).pick("ink").jump(11, 2.4, 9).flat(8).jump(11, 2.8, 10).flat(12).pick("tape").crates(2, 5).hill(24, 5).flat(12); } },
    bowl: { n: "The Bowl", d: "Derby. Three lives, last car wins", theme: "ruled", derby: 1, make(B) { B.T.h.length = 0; const n = 128; for (let i = 0; i <= n; i++) { const u = abs(i / n - .5) * 2; B.T.h.push(u > .55 ? ((u - .55) / .45) ** 2 * 17 : 0); } B.T.plats.push({ x: 25, dx: 1, y: Array.from({ length: 15 }, (_, i) => 3.1 + sin(PI * i / 14) * .5) }); B.T.picks.push({ k: "tape", x: 32, up: 1.2, plat: 1 }, { k: "ink", x: 18, up: 1.1 }, { k: "ink", x: 46, up: 1.1 }); B.T.crates.push({ x: 27, c: 2, r: 3 }); } },
    lab: { n: "Crash Lab", d: "Wreck your car, no race", theme: "graph", lab: 1, make(B) { B.flat(34).zone("boost", 9).flat(26).crates(3, 6).flat(16).pick("tape").jump(12, 4, 9).flat(24).pick("ink").bumps(5, 5, .9).flat(20); B.T.wall = 1; } },
  };
  function track(id, line) {
    const D = id === "mine" ? { n: "My track", theme: "ruled" } : TRACKS[id] || TRACKS.homework, B = builder(id.length * 97 + id.charCodeAt(0)); let T;
    if (id === "mine") { B.flat(22); const L = line && line.length > 8 ? line : [0, 0, 0, 0, 0, 0, 0, 0, 0], n = 760; T = B.T; let last = 0; for (let i = 0; i < n; i++) { const u = i / (n - 1) * (L.length - 1), k = min(L.length - 2, floor(u)), f = u - k, y = clamp(+L[k] || 0, -30, 40) * (1 - f) + clamp(+L[k + 1] || 0, -30, 40) * f - (clamp(+L[0] || 0, -30, 40)); last += clamp(y - last, -.5, .3); T.h.push(last); } for (let i = 60; i < n; i += 120) T.picks.push({ k: i % 240 ? "ink" : "tape", x: 22 + i / 2, up: 1.1 }); T.h.push(...Array(30).fill(last)); }
    else { D.make(B); if (!D.derby && !D.lab) D.make(B); T = B.T; }
    T.id = id; T.n = D.n; T.theme = D.theme; T.derby = !!D.derby; T.lab = !!D.lab; T.len = T.derby || T.lab ? 1e9 : T.h.length * .5 - 10; T.end = T.h.length * .5; const e = T.h[T.h.length - 1]; if (!T.derby) for (let i = 0; i < 90; i++) T.h.push(e + (T.wall && i > 1 ? 14 : i > 56 ? (i - 56) * .9 : 0));
    // lightly round off corners so wheels don't catch, but never the edges of a pit
    const s = T.h.slice(); for (let i = 1; i < s.length - 1; i++) if (abs(s[i - 1] - s[i]) < 3 && abs(s[i + 1] - s[i]) < 3) T.h[i] = (s[i - 1] + s[i] * 2 + s[i + 1]) / 4;
    T.at = x => { const H = T.h, u = x * 2; if (u <= 0) return H[0] - x * 6; const i = floor(u); if (i >= H.length - 1) return H[H.length - 1] + (x - H.length / 2) * 6; const a = H[i], b = H[i + 1]; if (abs(a - b) > 4) return u - i < .5 ? a : b; return a + (b - a) * (u - i); };
    T.tilt = x => atan2(T.at(x + .4) - T.at(x - .4), .8);
    T.plat = (p, x) => { const u = (x - p.x) / p.dx; if (u < 0 || u >= p.y.length - 1) return null; const i = floor(u); return p.y[i] + (p.y[i + 1] - p.y[i]) * (u - i); };
    T.road = (x, y) => { for (const p of T.plats) { const a = T.plat(p, x), b = T.plat(p, x + .5); if (a != null && y > a - .3) return b == null ? 0 : atan2(b - a, .5); } return T.pits.some(p => x > p[0] - 3 && x < p[1]) ? .15 : T.tilt(x); };
    T.picks.forEach((q, i) => { q.i = i; let g = T.at(q.x); if (q.plat) g = T.plat(T.plats[0], q.x); q.y = g + q.up; }); return T;
  }

  // ---------- a car from its plan: { cells:[[i,j]], x, y (where square 0,0 starts), wheels:[{x,y,r}], parts:[{k,x,y,s}] } ----------
  let uid = 1;
  function car(spec, o = {}) {
    const id = new Map(), X = [], Y = [], cells = [], beams = [], seen = new Set(), n = (i, j) => { const k = i + "," + j; if (!id.has(k)) { id.set(k, X.length); X.push(spec.x + i * CELL); Y.push(spec.y + j * CELL); } return id.get(k); };
    const beam = (a, b, k = 0) => { const q = a < b ? a * 999 + b : b * 999 + a; if (seen.has(q)) return; seen.add(q); const l = hypot(X[a] - X[b], Y[a] - Y[b]); beams.push({ a, b, l, l0: l, k, on: true }); };
    for (const [i, j] of spec.cells) { const c = { i, j, n: [n(i, j), n(i + 1, j), n(i + 1, j + 1), n(i, j + 1)], on: true, hp: 32, b: [] }, [a, b, d, e] = c.n, at = beams.length; beam(a, b); beam(b, d); beam(d, e); beam(e, a); beam(a, d, 1); beam(b, e, 1); cells.push(c); }
    const NB = X.length, parts = (spec.parts || []).map((p, i) => { const D = WEAPONS[p.k] || UPGRADES[p.k]; X.push(p.x); Y.push(p.y); const me = X.length - 1, near = cells.map(c => [c, hypot((X[c.n[0]] + X[c.n[2]]) / 2 - p.x, (Y[c.n[0]] + Y[c.n[2]]) / 2 - p.y)]).sort((a, b) => a[1] - b[1])[0]; for (const q of near[0].n) beam(me, q, 2); return { ...p, i, D, w: !!WEAPONS[p.k], n: me, c: near[0], on: true, hp: D.hp || 38, hp0: D.hp || 38, ammo: D.ammo || 0, cd: 0, slot: p.slot | 0 }; });
    const NP = X.length, wheels = spec.wheels.slice(0, 4).map((w, i) => { X.push(w.x); Y.push(w.y); const me = X.length - 1, near = Array.from({ length: NB }, (_, k) => [k, hypot(X[k] - w.x, Y[k] - w.y)]).sort((a, b) => a[1] - b[1]).slice(0, 6); let s = 0; const at = near.map(([k, d]) => { const v = 1 / (d + .25); s += v; return [k, v]; }); at.forEach(q => q[1] /= s); return { i, n: me, r: w.r, x: w.x, y: w.y, at, on: true, w: 0, a: 0, hp: 60, g: 0, slide: 0 }; });
    const N = X.length, F = () => new Float64Array(N), C = { uid: uid++, ...o, spec, N, NB, NP, x: F(), y: F(), vx: F(), vy: F(), ox: F(), oy: F(), rx: F(), ry: F(), r0x: Float64Array.from(X), r0y: Float64Array.from(Y), m: F(), rad: F(), on: new Uint8Array(N).fill(1), hot: F(), cells, beams, parts, wheels, cx: 0, cy: 0, a: 0, w: 0, mvx: 0, mvy: 0, in: { g: 0, b: 0, f0: 0, f1: 0, u: 0 }, lives: 3, t: 0, dead: 0, done: 0, cp: 0, kills: 0, got: {}, slip: 0, flip: 0, stuck: 0, press: new Map(), last: null, fresh: 0 };
    for (const c of cells) for (const q of c.n) C.m[q] += .085; let kg = 0; for (let i = 0; i < NB; i++) { C.rad[i] = RN; C.m[i] += .05; }
    for (const p of parts) { C.m[p.n] = (p.D.kg || 1) * .62; C.rad[p.n] = clamp(p.s * .42, .2, .6); } for (const w of wheels) { C.m[w.n] = 1 + w.r * 1.6; C.rad[w.n] = w.r; } for (let i = 0; i < N; i++) kg += C.m[i]; C.kg = kg; let cx = 0, cy = 0, cm = 0; for (let i = 0; i < NB; i++) { cx += X[i] * C.m[i]; cy += Y[i] * C.m[i]; cm += C.m[i]; } C.bx = cx / cm; C.by = cy / cm; C.hp0 = C.hp = 84 + cells.length * 2.2;
    const r = wheels.length ? wheels.reduce((s, w) => s + w.r, 0) / wheels.length : .4; C.top = 25.5 * sqrt(clamp(r / .42, .6, 1.7)) * (1 - clamp((kg - 13) * .012, -.05, .22)); C.pull = 11.5 / sqrt(clamp(r / .42, .6, 1.7)) * clamp(13 / kg, .72, 1.12); C.arm = o.ammo0 || null; return C;
  }
  const stats = spec => { const c = car(spec); return { top: c.top, pull: c.pull, kg: c.kg, hp: c.hp0, tall: max(...c.y.length ? spec.cells.map(q => spec.y + q[1] * CELL + CELL) : [0]) }; };
  // put the whole car somewhere, new and unbent
  function place(C, x, y, a = 0) {
    const c = cos(a), s = sin(a); let mx = 0, my = 0, M = 0; for (let i = 0; i < C.NB; i++) { mx += C.r0x[i] * C.m[i]; my += C.r0y[i] * C.m[i]; M += C.m[i]; } mx /= M; my /= M; C.bx = mx; C.by = my;
    for (let i = 0; i < C.N; i++) { C.rx[i] = C.r0x[i] - mx; C.ry[i] = C.r0y[i] - my; C.x[i] = C.ox[i] = x + c * C.rx[i] - s * C.ry[i]; C.y[i] = C.oy[i] = y + s * C.rx[i] + c * C.ry[i]; C.vx[i] = C.vy[i] = 0; C.on[i] = 1; C.hot[i] = 0; }
    for (const b of C.beams) { b.l = b.l0; b.on = true; } for (const q of C.cells) { q.on = true; q.hp = 32; } for (const p of C.parts) { p.on = true; p.hp = p.hp0; } for (const w of C.wheels) { w.on = true; w.hp = 60; w.w = 0; w.sx = 0; } C.hp = C.hp0; C.dead = 0; C.flip = C.stuck = 0; C.cx = x; C.cy = y; C.a = a; C.w = 0; C.bend = 0;
  }
  const low = C => { let l = 0; for (const w of C.wheels) l = min(l, C.r0y[w.n] - w.r); for (let i = 0; i < C.NB; i++) l = min(l, C.r0y[i] - .05); return l; };

  // ---------- the world ----------
  function world(T, seed = 1) {
    const grid = [0, 1, 2, 3, 4, 5]; { const q = rng(seed + 77); for (let i = 5; i > 0; i--) { const j = floor(q() * (i + 1)); [grid[i], grid[j]] = [grid[j], grid[i]]; } }
    const W = { T, cars: [], shots: [], bits: [], junk: [], t: 0, go: 0, ev: [], R: rng(seed), over: false, order: [] }; let sid = 1; const ev = (t, o) => W.ev.push({ t, ...o });
    // stacks of light blocks to smash through: tiny cars without wheels
    for (const c of T.crates) for (let i = 0; i < c.c; i++) for (let j = 0; j < c.r; j++) { const b = car({ x: -.4, y: -.4, cells: [[0, 0], [1, 0], [0, 1], [1, 1]], wheels: [], parts: [] }, { box: 1, k: (i + j) % 3 }); for (let k = 0; k < b.N; k++) b.m[k] *= .34; b.hp = b.hp0 = 16; place(b, c.x + i * 1.32, T.at(c.x) + .66 + j * 1.24, 0); b.sleep = 1; W.junk.push(b); }

    W.add = (spec, o) => { const C = car(spec, o), i = W.cars.length; W.cars.push(C); C.i = i; const x = T.derby ? 14 + (i * 23.5) % 38 : T.lab ? 16 : 26.5 - grid[i % 6] * 4.7; C.cp = x; place(C, x, T.at(x) - low(C) + .12 + (C.by || 0)); C.free = 2.4; C.ghost = 6; return C; };
    W.back = (C, x) => { place(C, x, T.at(x) - low(C) + .5 + C.by, T.tilt(x)); C.free = 1.6; C.ghost = 4; ev("back", { c: C }); };

    // ---------- damage. A car driven by another phone only shows it: that phone decides ----------
    function shed(C, q, vx = 0, vy = 0) { if (!q.on) return; q.on = false; C.fresh++; const [a, b, d, e] = q.n, x = (C.x[a] + C.x[d]) / 2, y = (C.y[a] + C.y[d]) / 2; bit({ k: "cell", C, q, x, y, a: C.a, vx: C.mvx * .7 + vx + (W.R() - .5) * 5, vy: C.mvy * .7 + vy + W.R() * 5, w: (W.R() - .5) * 14 }); const used = new Set(); for (const c of C.cells) if (c.on) for (const n of c.n) used.add(n); for (const n of q.n) if (!used.has(n)) C.on[n] = 0; for (const m of C.beams) if (m.on && (!C.on[m.a] || !C.on[m.b])) m.on = false; for (const p of C.parts) if (p.on && p.c === q) lose(C, p); loose(C); }
    function lose(C, p) { if (!p.on) return; p.on = false; C.on[p.n] = 0; C.fresh++; for (const b of C.beams) if (b.a === p.n || b.b === p.n) b.on = false; bit({ k: "part", C, p, x: C.x[p.n], y: C.y[p.n], a: C.a, vx: C.vx[p.n] * .6 + (W.R() - .5) * 6, vy: C.vy[p.n] * .6 + 3 + W.R() * 5, w: (W.R() - .5) * 16 }); ev("lost", { c: C, p }); }
    function drop(C, w) { if (!w.on) return; w.on = false; C.on[w.n] = 0; C.fresh++; bit({ k: "wheel", C, wh: w, r: w.r, x: C.x[w.n], y: C.y[w.n], a: w.a, vx: C.vx[w.n] + 2, vy: C.vy[w.n] + 3 + W.R() * 3, w: w.w, life: 7 }); ev("lost", { c: C, wh: w }); }
    // pieces no longer joined to the biggest part of the car fall off too
    function loose(C) { const live = C.cells.filter(c => c.on); if (!live.length) return; const by = new Map(); live.forEach(c => c.n.forEach(n => { if (!by.has(n)) by.set(n, []); by.get(n).push(c); })); const seen = new Set(); let best = []; for (const c of live) { if (seen.has(c)) continue; const g = [c]; seen.add(c); for (let i = 0; i < g.length; i++) for (const n of g[i].n) for (const z of by.get(n)) if (!seen.has(z)) { seen.add(z); g.push(z); } if (g.length > best.length) best = g; } if (best.length < live.length) { const keep = new Set(best); const off = live.filter(c => !keep.has(c)).slice(0, 4); for (const c of off) shed(C, c); } }
    function bit(o) { if (W.bits.length > 90) W.bits.shift(); W.bits.push({ life: 4.5, r: .2, ...o }); }
    function hurt(C, n, dmg, by, shot) {
      if (C.dead || C.done && !T.lab) return; const p = n >= C.NB && n < C.NP ? C.parts.find(q => q.n === n && q.on) : null; if (C.remote) { C.flash = .12; return; } if (C.free > 0 && !C.box) return;
      if (shot && C.parts.some(q => q.on && q.k === "armour")) { dmg *= .5; const q = C.parts.find(q2 => q2.on && q2.k === "armour"); q.hp -= dmg * .6; if (q.hp <= 0) lose(C, q); }
      if (by) C.last = by; C.flash = .12; const w = n >= C.NP ? C.wheels.find(q => q.n === n) : null;
      if (p) { p.hp -= dmg * (p.k === "bumper" ? .8 : 1.1); C.hp -= dmg * (p.k === "bumper" ? .12 : .35); if (p.hp <= 0) lose(C, p); } else if (w) { w.hp -= dmg; C.hp -= dmg * .5; if (w.hp <= 0) drop(C, w); } else { C.hp -= dmg; const near = C.cells.filter(c => c.on && c.n.includes(n)); for (const c of near) { c.hp -= dmg * 1.1 / near.length + dmg * .25; if (c.hp <= 0 && C.cells.filter(z => z.on).length > 3) shed(C, c); } }
      if (C.hp <= 0) wreck(C);
    }
    function wreck(C, why) {
      if (C.dead) return; if (C.box) { C.gone = 1; for (const q of C.cells) if (q.on) bit({ k: "cell", C, q, x: C.x[q.n[0]], y: C.y[q.n[0]], a: C.a, vx: C.mvx + (W.R() - .5) * 8, vy: C.mvy + W.R() * 7, w: (W.R() - .5) * 15, life: 2.6 }); return; }
      C.hp = 0; C.dead = 2.5; C.fresh++; for (const q of C.cells) if (q.on && W.R() < .75) bit({ k: "cell", C, q, x: C.x[q.n[0]], y: C.y[q.n[0]], a: C.a, vx: C.mvx * .6 + (W.R() - .5) * 13, vy: C.mvy * .5 + W.R() * 12, w: (W.R() - .5) * 18, life: 3 }); for (const p of C.parts) if (p.on) bit({ k: "part", C, p, x: C.x[p.n], y: C.y[p.n], a: C.a, vx: C.mvx * .6 + (W.R() - .5) * 12, vy: 5 + W.R() * 9, w: 9, life: 3 }); for (const w of C.wheels) if (w.on) bit({ k: "wheel", C, wh: w, r: w.r, x: C.x[w.n], y: C.y[w.n], a: 0, vx: C.mvx * .8 + (W.R() - .5) * 9, vy: 4 + W.R() * 8, w: w.w, life: 5 });
      if (!C.remote) { C.lives--; if (C.last && C.last !== C) C.last.kills++; } ev("wreck", { c: C, by: C.last, why }); boom(C.cx, C.cy, 0, null, 1.8, C); C.last = null;
    }
    W.wreck = wreck; W.hurt = hurt;
    function boom(x, y, dmg, by, R, not) { ev("boom", { x, y, r: R }); for (const C of [...W.cars, ...W.junk]) { if (C === not || C.dead || C.gone || abs(C.cx - x) > R + 4) continue; let best = -1, bd = 9; for (let i = 0; i < C.N; i++) { if (!C.on[i]) continue; const dx = C.x[i] - x, dy = C.y[i] - y, d = hypot(dx, dy); if (d < R) { const f = (1 - d / R) * (C.box ? 14 : 8.5), k = 1 / max(d, .3); C.vx[i] += dx * k * f; C.vy[i] += dy * k * f + f * .5; } if (d < bd) { bd = d; best = i; } } C.sleep = 0; if (best >= 0 && bd < R && dmg) hurt(C, best, dmg * (1 - bd / R * .6) * (C === by ? .35 : 1), by, 1); } }

    // ---------- weapons ----------
    const tip = (C, p) => { const c = cos(C.a), s = sin(C.a), d = p.s * .5; return [C.x[p.n] + c * d, C.y[p.n] + s * d]; };
    W.fire = (C, p) => { // only on the phone that owns the car; others get the shot as an event
      const D = p.D; if (!p.on || p.cd > 0 || p.ammo <= 0 || C.dead || C.done) return; p.cd = D.cd; p.ammo--; let a = C.a; const [x, y] = tip(C, p), list = [];
      if (!D.drop) { let bd = 34, t = null; for (const E of W.cars) { if (E === C || E.dead || E.free > 0) continue; const dx = E.cx - x, dy = E.cy - y, d = hypot(dx, dy), q = atan2(sin(atan2(dy, dx) - C.a), cos(atan2(dy, dx) - C.a)); if (d < bd && abs(q) < .5) { bd = d; t = q; } } if (t != null) a += clamp(t, -.42, .42) + (D.g ? min(.3, bd * .008) : 0); }
      const n = D.n6 || 1; for (let i = 0; i < n; i++) { const b = a + (D.spread ? (W.R() - .5) * 2 * D.spread : 0), v = D.v ? D.v * (n > 1 ? .85 + W.R() * .3 : 1) : 0; list.push(D.drop ? { x: C.x[p.n] - cos(C.a) * (p.s * .5 + .4), y: C.y[p.n], vx: C.mvx * .25, vy: 1 } : { x, y, vx: cos(b) * v + C.mvx, vy: sin(b) * v + C.mvy * .5 }); }
      if (D.kick) for (let i = 0; i < C.N; i++) { C.vx[i] -= cos(a) * D.kick * .5; } const e = { c: C, k: p.k, slot: p.slot, s: list.map(q => [q.x, q.y, q.vx, q.vy]) }; W.shoot(e); ev("fire", { ...e, x, y, a });
    };
    W.shoot = e => { const D = WEAPONS[e.k]; for (const [x, y, vx, vy] of e.s) { if (W.shots.length > 160) W.shots.shift(); W.shots.push({ id: e.id || sid++, C: e.c, k: e.k, D, slot: e.slot, x, y, vx, vy, t: 0, r: D.r, set: 0, hit: null }); } };
    function shots() {
      for (const s of W.shots) {
        const D = s.D; s.t += DT; if (s.t > D.life) { s.gone = 1; continue; } const n = D.drop ? 1 : 3;
        if (D.home) { let t = null, bd = 40; for (const E of W.cars) if (E !== s.C && !E.dead && E.cx > s.x - 2) { const d = hypot(E.cx - s.x, E.cy - s.y); if (d < bd) { bd = d; t = E; } } const v = min(46, hypot(s.vx, s.vy) + D.acc * DT); let a = atan2(s.vy, s.vx); if (t) { const q = atan2(t.cy - s.y, t.cx - s.x) - a; a += clamp(atan2(sin(q), cos(q)), -D.home * DT, D.home * DT); } const g = T.at(s.x + 1.6); if (s.y < g + .7) a += 3.4 * DT; s.vx = cos(a) * v; s.vy = sin(a) * v; }
        for (let k = 0; k < n && !s.gone; k++) {
          if (D.g || D.drop && !s.set) s.vy -= (D.g || GR) * DT / n; if (s.set) break; s.x += s.vx * DT / n; s.y += s.vy * DT / n; if (D.slow) s.vx *= .98; let g = T.at(s.x), on = g; for (const p of T.plats) { const q = T.plat(p, s.x); if (q != null && s.y < q + s.r && s.y > q - .5 && s.vy < 0) on = q; }
          if (s.y < on + s.r) { if (D.drop) { s.y = on + s.r * .7; s.set = 1; s.vx = s.vy = 0; } else if (D.bounce) { const a = T.tilt(s.x), nx = -sin(a), ny = cos(a), v = s.vx * nx + s.vy * ny; if (v < 0) { s.vx -= (1 + D.bounce) * v * nx; s.vy -= (1 + D.bounce) * v * ny; } s.y = on + s.r + .01; if (on - s.y > 2) s.gone = 1; } else { s.gone = 1; if (D.boom) boom(s.x, s.y, D.dmg, s.C, D.boom); else ev("puff", { x: s.x, y: s.y, s }); break; } }
          for (const C of W.cars.concat(W.junk)) { if (C.dead || C.gone || C === s.C && (!D.drop || s.t < 1.1) || C.free > 0 || abs(C.cx - s.x) > 4.5 || abs(C.cy - s.y) > 4.5 || D.thru && s.hit === C) continue; let at = -1, bd = 9; for (let i = 0; i < C.N; i++) { if (!C.on[i]) continue; const d = hypot(C.x[i] - s.x, C.y[i] - s.y) - C.rad[i]; if (d < bd) { bd = d; at = i; } } if (bd > s.r) continue;
            if (D.slip) { if (!C.box && !C.remote) { C.slip = 1.5; } if (!C.box) { ev("slip", { c: C }); s.gone = 1; } break; }
            if (D.boom) { boom(s.x, s.y, D.dmg, s.C, D.boom); } else { C.sleep = 0; const f = D.pull ? -D.pull : min(5, D.dmg * .22) * (C.box ? 2 : 1), v = max(1, hypot(s.vx, s.vy)); for (let i = 0; i < C.N; i++) { const q = i === at ? 1 : hypot(C.x[i] - s.x, C.y[i] - s.y) < .8 ? .55 : D.pull ? 1 : .08; C.vx[i] += s.vx / v * f * q; C.vy[i] += (s.vy / v * f + (D.pull ? 1.5 : 0)) * q; } hurt(C, at, D.dmg, s.C, 1); ev("hit", { x: s.x, y: s.y, c: C, by: s.C, s }); }
            if (D.thru) s.hit = C; else s.gone = 1; break; }
        }
      }
      if (W.shots.some(s => s.gone)) W.shots = W.shots.filter(s => !s.gone);
    }

    // ---------- soft bodies ----------
    function frame(C) { let M = 0, x = 0, y = 0, vx = 0, vy = 0, rx = 0, ry = 0; for (let i = 0; i < C.NB; i++) { if (!C.on[i]) continue; const m = C.m[i]; M += m; x += C.x[i] * m; y += C.y[i] * m; vx += C.vx[i] * m; vy += C.vy[i] * m; rx += C.rx[i] * m; ry += C.ry[i] * m; } if (!M) return; C.cx = x / M; C.cy = y / M; C.mvx = vx / M; C.mvy = vy / M; C.qx = rx / M; C.qy = ry / M; let s = 0, c = 0, L = 0, I = 0; for (let i = 0; i < C.NB; i++) { if (!C.on[i]) continue; const m = C.m[i], ax = C.rx[i] - C.qx, ay = C.ry[i] - C.qy, bx = C.x[i] - C.cx, by = C.y[i] - C.cy; c += m * (ax * bx + ay * by); s += m * (ax * by - ay * bx); L += m * (bx * (C.vy[i] - C.mvy) - by * (C.vx[i] - C.mvx)); I += m * (bx * bx + by * by); } C.a = atan2(s, c); C.w = I > 1e-6 ? L / I : 0; }
    function ground(C, i, wh) { // push a point out of the road; gives back how hard
      const r = i < C.NB ? C.box ? RN : .05 : i < C.NP ? C.rad[i] * .7 : C.rad[i], x = C.x[i], y = C.y[i]; let g = T.at(x), a = 0, plat = null; for (const p of T.plats) { const q = T.plat(p, x); if (q != null && y - q > -.45 && C.oy[i] - q > -.2 && y - q < r + .2) { g = q; plat = p; } }
      if (y - g > r + 1.4) return 0; if (plat) { const q = T.plat(plat, x + .3), z = T.plat(plat, x - .3); a = q != null && z != null ? atan2(q - z, .6) : 0; } else { const q = T.at(x + .22), z = T.at(x - .22); a = abs(q - z) > 4 ? 0 : atan2(q - z, .44); }
      const nx = -sin(a), ny = cos(a), d = (y - g) * ny; if (d >= r) return 0; const p = min(.09, r - d); C.x[i] += nx * p; C.y[i] += ny * p; C.tx = ny; C.ty = -nx; return p;
    }
    function solve(C) {
      const { x, y, m, on } = C, fight = !C.remote;
      for (let it = 0; it < 2; it++) for (const b of C.beams) { if (!b.on) continue; const i = b.a, j = b.b, dx = x[j] - x[i], dy = y[j] - y[i], l = hypot(dx, dy) || 1e-6, wi = 1 / m[i], wj = 1 / m[j], e = (l - b.l) / l / (wi + wj) * (b.k === 2 ? .7 : .85); x[i] += dx * e * wi; y[i] += dy * e * wi; x[j] -= dx * e * wj; y[j] -= dy * e * wj;
        if (it && fight && C.free <= 0) { const q = l / b.l - 1; if (abs(q) > .028) { const old = b.l; b.l += (l - b.l) * .92; C.bend += abs(b.l - old); const s = b.l / b.l0; if (s < .42 || s > 1.5) { b.on = false; C.fresh++; if (b.k === 2) { const p = C.parts.find(z => z.n === b.a || z.n === b.b); if (p && C.beams.filter(z => z.on && (z.a === p.n || z.b === p.n)).length < 3) lose(C, p); } else for (const c of C.cells) if (c.on && c.n.includes(b.a) && c.n.includes(b.b)) { c.hp -= 9; if (c.hp <= 0) shed(C, c); } } } } }
      // the whole shape pulls itself back together, more weakly the more it is damaged
      frame(C); const co = cos(C.a), s = sin(C.a), k = C.remote ? .5 : C.box ? .35 : .05 + .07 * max(0, C.hp / C.hp0);
      for (let i = 0; i < C.NB; i++) { if (!on[i]) continue; const ax = C.rx[i] - C.qx, ay = C.ry[i] - C.qy, dx = C.cx + co * ax - s * ay - x[i], dy = C.cy + s * ax + co * ay - y[i]; x[i] += dx * k; y[i] += dy * k; const d = dx * dx + dy * dy; if (d > .0036 && fight && C.free <= 0 && !C.box) { const u = .75; C.rx[i] -= (co * dx + s * dy) * u; C.ry[i] -= (-s * dx + co * dy) * u; const px = C.rx[i] - C.r0x[i] + C.bx, py = C.ry[i] - C.r0y[i] + C.by, l = hypot(px, py); if (l > .95) { C.rx[i] -= px * (1 - .95 / l); C.ry[i] -= py * (1 - .95 / l); } } }
      // wheels: stiff front to back, springy up and down
      for (const w of C.wheels) { if (!w.on) continue; let tx = 0, ty = 0, sw = 0, wi = 0; for (const [n, q] of w.at) { if (!on[n]) continue; const ax = w.x - C.r0x[n], ay = w.y - C.r0y[n]; tx += q * (x[n] + co * ax - s * ay); ty += q * (y[n] + s * ax + co * ay); sw += q; } if (sw < .3) { if (fight) drop(C, w); continue; } tx /= sw; ty /= sw; for (const [n, q] of w.at) if (on[n]) wi += (q / sw) ** 2 / m[n]; const n = w.n, dx = tx - x[n], dy = ty - y[n], f = dx * co + dy * s, u = -dx * s + dy * co, L = 1 / (1 / m[n] + wi), hard = abs(u) > .2 ? u - sign(u) * .2 : 0; if (fight && C.free <= 0 && hypot(dx, dy) > .62) { drop(C, w); continue; }
        const kx = f * .6, ky = hard * .6, px = kx * co - ky * s, py = kx * s + ky * co; x[n] += px * L / m[n]; y[n] += py * L / m[n]; for (const [z, q] of w.at) if (on[z]) { const g = q / sw * L / m[z]; x[z] -= px * g; y[z] -= py * g; } w.u = u; w.L = L; w.sw = sw; }
    }
    const ZONE = x => { for (const z of T.zones) if (x > z.a && x < z.b) return z.k; return ""; };
    function crash(C, i, v, by) { if (v < 8 || C.hot[i] > 0 || C.remote || C.free > 0) return; C.hot[i] = .3; const p = i >= C.NB && i < C.NP ? C.parts.find(q => q.n === i) : null, soak = p && p.k === "bumper" ? .35 : C.parts.some(q => q.on && q.k === "bumper") ? .75 : 1; if (C.thud > 0 && !p) return; C.thud = .09; hurt(C, i, (v - 8) * 2.1 * soak * (i >= C.NP ? .35 : 1), by); ev("crash", { c: C, x: C.x[i], y: C.y[i], v }); }
    function touch(A, B) { // two cars, point against point
      if (abs(A.cx - B.cx) > 7 || abs(A.cy - B.cy) > 6) return; const key = B.uid, ps = A.press.get(key) || 0; if (ps < 0) return; let met = false, bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9; for (let j = 0; j < B.N; j++) if (B.on[j]) { const r = B.rad[j], a = B.x[j], b = B.y[j]; if (a - r < bx0) bx0 = a - r; if (a + r > bx1) bx1 = a + r; if (b - r < by0) by0 = b - r; if (b + r > by1) by1 = b + r; }
      for (let i = 0; i < A.N; i++) { if (!A.on[i]) continue; const xi = A.x[i], yi = A.y[i], ri = A.rad[i]; if (xi + ri < bx0 || xi - ri > bx1 || yi + ri < by0 || yi - ri > by1) continue; for (let j = 0; j < B.N; j++) { if (!B.on[j]) continue; const dx = B.x[j] - xi, dy = B.y[j] - yi, r = ri + B.rad[j]; if (dx > r || dx < -r || dy > r || dy < -r) continue; const d2 = dx * dx + dy * dy; if (d2 >= r * r || d2 < 1e-9) continue; const d = sqrt(d2), nx = dx / d, ny = dy / d, p = (r - d) * .8, wa = 1 / A.m[i], wb = 1 / B.m[j], s = p / (wa + wb); met = true; const v = (A.vx[i] - B.vx[j]) * nx + (A.vy[i] - B.vy[j]) * ny; A.x[i] -= nx * s * wa; A.y[i] -= ny * s * wa; B.x[j] += nx * s * wb; B.y[j] += ny * s * wb; if (B.sleep) B.sleep = 0; if (A.sleep) A.sleep = 0;
        crash(A, i, B.box ? v * .3 : v, B.box ? null : B); crash(B, j, A.box ? v * .3 : v, A.box ? null : A); if (B.box) B.hp -= A.box ? 0 : v > 9 ? v * .4 : .05; if (A.box) A.hp -= B.box ? 0 : v > 9 ? v * .4 : .05; bite(A, i, B, j, nx, ny); bite(B, j, A, i, -nx, -ny); } }
      if (met) { A.meet = B; B.meet = A; }
      if (met && !A.box && !B.box && W.t > .1) { const q = ps + h; A.press.set(key, q > 1.1 ? -1.3 : q); } else if (ps > 0) A.press.set(key, max(0, ps - h * .5));
    }
    function bite(A, i, B, j, nx, ny) { if (i < A.NB || i >= A.NP) return; const p = A.parts[i - A.NB]; if (!p.on || p.cd > 0 || !UPGRADES[p.k]) return; if (p.k === "spikes") { p.cd = .3; hurt(B, j, 13, A); p.hp -= 3; ev("hit", { x: A.x[i], y: A.y[i], c: B, by: A }); } else if (p.k === "saw") { p.cd = .1; hurt(B, j, 4.2, A); p.hp -= .5; ev("hit", { x: A.x[i], y: A.y[i], c: B, by: A, saw: 1 }); } else if (p.k === "plough") { p.cd = .45; for (let n = 0; n < B.N; n++) { B.vy[n] += 7 * (B.box ? 1.3 : 1); B.vx[n] += 3 * cos(A.a); } hurt(B, j, 4, A); ev("hit", { x: A.x[i], y: A.y[i], c: B, by: A }); } if (p.hp <= 0 && !A.remote) lose(A, p); }

    function drive(C) { // engine, brakes, springs and steering in the air; runs every small step
      const I = C.in, z = C.zone, gas = C.dead || C.done === 2 || W.go < 0 ? 0 : I.g, br = C.dead ? 0 : I.b || (C.done ? .6 : 0), co = cos(C.a), s = sin(C.a); let grd = 0;
      if (C.stuck > .45 && gas > 0) for (let i = 0; i < C.N; i++) { C.vx[i] += co * 17 * h; C.vy[i] += s * 17 * h + 4 * h; }   // a push when it can't get up a slope
      const nit = C.nit > 0, top = C.top * (nit ? 1.38 : 1) * (z === "boost" ? 1.3 : 1) * (C.rate || 1), wing = C.wing;
      for (const w of C.wheels) { if (!w.on) continue; const n = w.n, K = C.kg * GR / max(1, C.wheels.length) / .1, c2 = 2 * .42 * sqrt(K * C.m[n]); let bvx = 0, bvy = 0; for (const [q, k] of w.at) if (C.on[q]) { bvx += C.vx[q] * k / (w.sw || 1); bvy += C.vy[q] * k / (w.sw || 1); } const ru = -(bvx - C.vx[n]) * s + (bvy - C.vy[n]) * co, F = clamp((w.u || 0) * K + ru * c2, -900, 900); C.vx[n] += -s * F * h / C.m[n]; C.vy[n] += co * F * h / C.m[n]; for (const [q, k] of w.at) if (C.on[q]) { const g = F * h * k / (w.sw || 1) / C.m[q]; C.vx[q] -= -s * g; C.vy[q] -= co * g; }
        const wm = top / w.r, In = .5 * C.m[n] * w.r * w.r * .7, Tq = C.pull * C.kg * w.r / C.wheels.length * (nit ? 1.7 : 1); if (gas > 0) w.w += Tq * gas * max(0, 1 - max(0, w.w) / wm) / In * h; if (br > 0) { if (w.w > 1) w.w -= Tq * 1.9 * br / In * h; else w.w = max(-9 / w.r, w.w - Tq * .8 * br / In * h); } w.w *= 1 - .25 * h; w.a -= w.w * h; if (w.g > 0) grd++; w.g -= h; }
      C.grd = grd; if (!grd && !C.dead) { const t = (gas - br) * (wing ? 9.5 : 6.4); for (let i = 0; i < C.NP; i++) if (C.on[i]) { C.vx[i] += -(C.y[i] - C.cy) * t * h; C.vy[i] += (C.x[i] - C.cx) * t * h; } const q = min(1, 2.1 * h) * (wing ? 1.4 : 1); for (let i = 0; i < C.N; i++) if (C.on[i]) { C.vx[i] += (C.y[i] - C.cy) * C.w * q; C.vy[i] -= (C.x[i] - C.cx) * C.w * q; } }
      if (nit && !C.dead) for (let i = 0; i < C.N; i++) { C.vx[i] += co * 7 * h; C.vy[i] += s * 7 * h; } if (wing && grd) { const f = min(6, abs(C.mvx) * .22) * h; for (let i = 0; i < C.N; i++) C.vy[i] -= f; }
    }
    function sub() {
      const all = W.live;
      for (const C of all) { if (C.sleep || C.dead && !C.remote) continue; frame(C); if (!C.box) drive(C); const d = C.remote ? 1 : 1 - .05 * h; for (let i = 0; i < C.N; i++) { if (!C.on[i]) continue; C.vy[i] -= GR * h; C.vx[i] *= d; C.vy[i] *= d; C.ox[i] = C.x[i]; C.oy[i] = C.y[i]; C.x[i] += C.vx[i] * h; C.y[i] += C.vy[i] * h; } }
      for (let a = 0; a < all.length; a++) { const A = all[a]; if (A.dead || A.free > 0 && !A.box) continue; for (let b = a + 1; b < all.length; b++) { const B = all[b]; if (B.dead || B.free > 0 && !B.box || A.sleep && B.sleep || A.box && B.box && abs(A.cx - B.cx) > 1.7) continue; touch(A, B); } }
      for (const C of all) {
        if (C.sleep || C.dead && !C.remote) continue; solve(C); const hit = C.pen || (C.pen = new Float64Array(C.N)), tx = C.tnx || (C.tnx = new Float64Array(C.N)), ty = C.tny || (C.tny = new Float64Array(C.N)); for (let i = 0; i < C.N; i++) if (C.on[i]) { const p = ground(C, i); hit[i] = p; if (p) { tx[i] = C.tx; ty[i] = C.ty; } }
        for (let i = 0; i < C.N; i++) { if (!C.on[i]) continue; const ox = C.vx[i], oy = C.vy[i]; let vx = (C.x[i] - C.ox[i]) / h, vy = (C.y[i] - C.oy[i]) / h; if (hit[i]) { const X = tx[i], Y = ty[i], vt = vx * X + vy * Y, vn = -(ox * -Y + oy * X), N = hit[i] / h; if (i >= C.NP) { const w = C.wheels[i - C.NP], slick = C.slip > 0 ? .16 : C.zone === "ice" ? .3 : 1, lim = (1.45 * slick) * (N + .02), sl = w.w * w.r - vt, dv = clamp(sl * .5, -lim, lim), In = .5 * C.m[i] * w.r * w.r * .7; vx += X * dv; vy += Y * dv; w.w -= dv * C.m[i] * w.r / In * .5; w.g = .06; w.slide = abs(sl) > 3 ? 1 : 0; } else { const f = clamp(-vt, -.42 * N, .42 * N); vx += X * f; vy += Y * f; } if (vn > 7) crash(C, i, vn * (i >= C.NP ? .7 : 1)); } const v = hypot(vx, vy); if (v > 70) { vx *= 70 / v; vy *= 70 / v; } C.vx[i] = vx; C.vy[i] = vy; }
      }
    }

    // ---------- computer drivers ----------
    function think(C) { const I = C.in, x = C.cx, k = C.skill || .8; I.g = 1; I.b = 0; I.f0 = I.f1 = I.u = 0; const g = T.road(x + C.mvx * .25, C.cy), d = atan2(sin(C.a - g), cos(C.a - g));
      if (T.derby) { let t = null, bd = 99; for (const E of W.cars) if (E !== C && !E.dead && E.lives > 0) { const q = abs(E.cx - x); if (q < bd) { bd = q; t = E; } } C.wish = C.wish || 1; if (t) { const want = t.cx > x ? 1 : -1; if (sin(W.t * .7 + C.i * 2) > -.75) C.wish = want; } I.g = C.wish > 0 ? 1 : 0; I.b = C.wish > 0 ? 0 : 1; }
      if (!C.grd) { I.g = d < -.12 ? 1 : 0; I.b = d > .12 ? 1 : 0; } else if (d > .75) { I.g = 0; I.b = .5; } if (C.back > 0) { C.back -= DT; I.g = 0; I.b = 1; } if (C.stuck > 1.3) { C.back = .9; C.stuck = 0; }
      for (const p of C.parts) { if (!p.on) continue; if (p.w && p.ammo > 0 && W.go > 2.5) { const D = p.D; for (const E of W.cars) { if (E === C || E.dead || E.done || E.free > 0) continue; const dx = E.cx - x, dy = E.cy - C.cy, q = atan2(dy, dx) - C.a; if (D.drop ? dx < -2 && dx > -11 : dx > 2 && dx < (D.life < .6 ? 9 : 26) && abs(atan2(sin(q), cos(q))) < .4) { if (W.R() < (D.cd < .1 ? .5 : .05) * k) I[p.slot ? "f1" : "f0"] = 1; } } } if (p.k === "nitro" && C.grd && W.go > 1.5 && (sin(W.t * .5 + C.i) > .55)) I.u = 1; if (p.k === "spring" && C.grd && W.R() < .004) I.u = 1; }
    }
    // ---------- a car on somebody else's phone: glide to where they say it is ----------
    W.sync = (C, s) => { C.net = s; };
    function follow(C) { const s = C.net; if (!s) return; s.age = (s.age || 0) + DT; const lag = min(.25, s.age), tx = s.x + s.vx * lag, ty = s.y + s.vy * lag; let dx = tx - C.cx, dy = ty - C.cy, da = atan2(sin(s.a + s.w * lag - C.a), cos(s.a + s.w * lag - C.a)); const far = hypot(dx, dy) > 3.5, k = far ? 1 : .16; dx *= k; dy *= k; da *= far ? 1 : .2; const co = cos(da), si = sin(da); for (let i = 0; i < C.N; i++) { const rx = C.x[i] - C.cx, ry = C.y[i] - C.cy; C.x[i] = C.cx + co * rx - si * ry + dx; C.y[i] = C.cy + si * rx + co * ry + dy; const f = far ? 1 : .3; C.vx[i] += (s.vx - s.w * ry - C.vx[i]) * f; C.vy[i] += (s.vy + s.w * rx - C.vy[i]) * f; } if (s.age > .6) { C.in.g = C.in.b = 0; } }
    // bent shape and lost pieces, as short lists of whole numbers
    W.pack = C => ({ x: +C.cx.toFixed(2), y: +C.cy.toFixed(2), a: +C.a.toFixed(3), vx: +C.mvx.toFixed(2), vy: +C.mvy.toFixed(2), w: +C.w.toFixed(2), h: Math.round(C.hp), g: C.in.g ? 1 : 0, b: C.in.b ? 1 : 0, n: C.nit > 0 ? 1 : 0, l: C.lives, d: C.dead > 0 ? 1 : 0, f: C.free > 0 ? 1 : 0, e: C.done ? +C.doneT.toFixed(2) : 0, k: C.kills });
    W.shape = C => { const o = []; for (let i = 0; i < C.NB; i++) o.push(Math.round((C.rx[i] - C.r0x[i] + C.bx) * 50), Math.round((C.ry[i] - C.r0y[i] + C.by) * 50)); return { o, c: C.cells.map(c => c.on ? 1 : 0).join(""), p: C.parts.map(p => p.on ? 1 : 0).join(""), w: C.wheels.map(w => w.on ? 1 : 0).join("") }; };
    W.unpack = (C, s) => { C.net = { x: +s.x || 0, y: +s.y || 0, a: +s.a || 0, vx: clamp(+s.vx || 0, -80, 80), vy: clamp(+s.vy || 0, -80, 80), w: clamp(+s.w || 0, -30, 30) }; C.hp = clamp(+s.h || 0, 0, C.hp0); C.in.g = s.g ? 1 : 0; C.in.b = s.b ? 1 : 0; C.nit = s.n ? .3 : 0; C.lives = s.l | 0; C.kills = s.k | 0; if (s.e && !C.done) { C.done = 1; C.doneT = +s.e; W.order.push(C); ev("done", { c: C }); } C.free = s.f ? .3 : 0; if (s.d && !C.dead) { C.hp = 1; const l = C.lives; wreck(C); C.lives = l; C.dead = 9; } else if (!s.d && C.dead) { place(C, C.net.x, C.net.y, C.net.a); C.dead = 0; ev("back", { c: C }); } };
    W.reshape = (C, s) => { if (!s || !Array.isArray(s.o) || C.dead) return; for (let i = 0; i < C.NB && i * 2 + 1 < s.o.length; i++) { C.rx[i] = C.r0x[i] - C.bx + clamp(s.o[i * 2] / 50 || 0, -1.2, 1.2); C.ry[i] = C.r0y[i] - C.by + clamp(s.o[i * 2 + 1] / 50 || 0, -1.2, 1.2); } const c = String(s.c), p = String(s.p), w = String(s.w); C.cells.forEach((q, i) => { if (q.on && c[i] === "0") shed(C, q); else if (!q.on && c[i] === "1") { q.on = true; q.n.forEach(n => { if (!C.on[n]) { C.on[n] = 1; revive(C, n); } }); } }); C.parts.forEach((q, i) => { if (q.on && p[i] === "0") lose(C, q); }); C.wheels.forEach((q, i) => { if (q.on && w[i] === "0") drop(C, q); }); C.parts.forEach((q, i) => { if (!q.on && p[i] === "1") { q.on = true; q.hp = q.hp0; C.on[q.n] = 1; revive(C, q.n); } }); C.wheels.forEach((q, i) => { if (!q.on && w[i] === "1") { q.on = true; C.on[q.n] = 1; revive(C, q.n); } }); for (const b of C.beams) b.on = !!(C.on[b.a] && C.on[b.b]); for (const b of C.beams) if (b.on && b.a < C.NB && b.b < C.NB) b.l = hypot(C.rx[b.a] - C.rx[b.b], C.ry[b.a] - C.ry[b.b]); };

    // ---------- one frame: 1/60 of a second ----------
    W.step = () => {
      W.t += DT; if (W.go >= 0 || W.go < 0) W.go += DT;
      for (const C of W.cars) {
        C.flash = max(0, (C.flash || 0) - DT); if (C.remote) { follow(C); if (C.dead) C.dead -= 0; } else {
          if (C.dead) { C.dead -= DT; if (C.dead <= 0) { if (T.derby && C.lives <= 0) { C.dead = 1e9; C.out = 1; ev("out", { c: C }); } else W.back(C, T.derby ? 12 + W.R() * 40 : C.cp); } continue; }
          if (C.bot && W.go > 0) think(C); C.free = max(0, C.free - DT); if (C.free <= 0 && C.ghost > 0) { C.ghost -= DT; if (W.cars.some(E => E !== C && !E.dead && abs(E.cx - C.cx) < 4.6 && abs(E.cy - C.cy) < 2.6)) C.free = .1; else C.ghost = 0; }   // solid again only once there's room C.slip = max(0, C.slip - DT); C.thud = max(0, (C.thud || 0) - DT); C.zone = C.grd ? ZONE(C.cx) : ""; if (C.zone === "boost" && C.mvx < C.top * 1.35) for (let i = 0; i < C.N; i++) C.vx[i] += 17 * DT;
          for (const p of C.parts) p.cd = max(0, p.cd - DT); const I = C.in; if (W.go > 0) for (const p of C.parts) { if (!p.on) continue; if (p.w) { if (I[p.slot ? "f1" : "f0"]) W.fire(C, p); } else if (p.D.use) { if (p.k === "nitro") { const on = I.u && p.ammo > 0 && !C.done; C.nit = on ? .2 : max(0, (C.nit || 0) - DT); if (on) p.ammo = max(0, p.ammo - 34 * DT); } else if (I.u && p.cd <= 0 && p.ammo > 0 && C.grd) { p.ammo--; p.cd = .5; for (let i = 0; i < C.N; i++) C.vy[i] += 8.6; ev("jump", { c: C }); } } }
          C.wing = C.parts.some(p => p.on && p.k === "wing"); if (!C.parts.some(p => p.on && p.k === "nitro")) C.nit = 0;
          if (C.bend > .02) { const q = C.bend; C.bend = 0; if (!C.box) { C.hp -= min(6, q * 2.6); C.fresh++; if (C.hp <= 0) wreck(C); } } else C.bend = 0; if (C.dead) continue;
          const pit = T.pits.find(q => C.cx > q[0] - 1 && C.cx < q[1] + 1); if (pit && C.cy < pit[2]) { C.cp = pit[1] + 5; wreck(C, "pit"); continue; }
          if (!pit && C.grd && C.cx > C.cp + 3 && !T.pits.some(q => C.cx > q[0] - 9 && C.cx < q[1] + 5)) C.cp = C.cx - 2;
          // no way forward for 4 seconds with the pedal down: a hand picks the car up and puts it down a bit further on
          if (T.len < 1e8 && !C.done && W.go > 1) { if (C.cx > (C.far || -99) + 2.5) { C.far = C.cx; C.idle = 0; } else if (I.g || I.b) C.idle = (C.idle || 0) + DT; if (C.idle > 4) { C.idle = 0; let to = C.cx + 7; for (const q of T.pits) if (to > q[0] - 7 && to < q[1] + 4) to = q[1] + 5; C.far = to; const keep = C.hp, wh = C.wheels.map(w => w.on); W.back(C, to); C.hp = max(keep, C.hp0 * .4); ev("lift", { c: C }); } }
          const up = cos(C.a) < .2, slow = hypot(C.mvx, C.mvy) < 1.2 && W.go > 1; C.flip = up && slow ? C.flip + DT : max(0, C.flip - DT * 3); C.stuck = slow && I.g ? C.stuck + DT : max(0, C.stuck - DT); if (C.flip > 1.1) { C.flip = 0; const a = -atan2(sin(C.a), cos(C.a)), co = cos(a), s = sin(a); for (let i = 0; i < C.N; i++) { const rx = C.x[i] - C.cx, ry = C.y[i] - C.cy; C.x[i] = C.cx + co * rx - s * ry; C.y[i] = C.cy + s * rx + co * ry + 1.3; C.vx[i] = C.vy[i] = 0; } ev("flip", { c: C }); }
          if (C.wheels.length && !C.wheels.some(w => w.on)) { C.lame = (C.lame || 0) + DT; if (C.lame > 1.6) { C.lame = 0; wreck(C); continue; } } else C.lame = 0;
          for (const q of T.picks) { const l = C.got[q.i]; if (l && (!T.derby && !T.lab || W.t - l < 14)) continue; if (abs(q.x - C.cx) < 2.2 && abs(q.y - C.cy) < 2.3) { C.got[q.i] = W.t; if (q.k === "tape") { mend(C); } else for (const p of C.parts) if (p.D.ammo) p.ammo = min(p.D.ammo, p.ammo + Math.ceil(p.D.ammo * .5)); ev("pick", { c: C, k: q.k }); } }
          if (!C.done && C.cx > T.len) { C.done = 1; C.doneT = W.go; W.order.push(C); ev("done", { c: C }); }
        }
        for (const [k, v] of C.press) if (v < 0) C.press.set(k, min(0, v + DT));
      }
      W.junk = W.junk.filter(b => !b.gone && b.cy > -90); for (const b of W.junk) { b.hot.fill(0); if (b.hp <= 0) wreck(b); b.free = 0; }
      const near = W.cars.map(c => c.cx); W.live = [...W.cars.filter(c => !c.dead || c.remote && c.dead < 5), ...W.junk.filter(b => near.some(x => abs(x - b.cx) < 26))]; for (const C of W.live) for (let i = 0; i < C.N; i++) if (C.hot[i] > 0) C.hot[i] -= DT;
      for (let k = 0; k < SUB; k++) sub(); for (const C of W.live) { frame(C); if (!C.box && C.mvy > 15) { const d = (C.mvy - 15) * .5; for (let i = 0; i < C.N; i++) C.vy[i] -= d; } } shots();   // nothing gets thrown off the top of the page
      for (const b of W.bits) { b.life -= DT; b.vy -= GR * DT; b.x += b.vx * DT; b.y += b.vy * DT; b.a += b.w * DT * (b.k === "wheel" ? -1 : 1); const g = T.at(b.x) + b.r; if (b.y < g && g - b.y < 4) { b.y = g; if (b.vy < 0) b.vy *= -.42; b.vx *= b.k === "wheel" ? .995 : .82; b.w *= b.k === "wheel" ? .99 : .7; } } W.bits = W.bits.filter(b => b.life > 0);
      if (T.derby && !W.over && W.go > 3 && W.cars.length > 1) { const l = W.cars.filter(c => !c.out && !(c.remote && c.lives <= 0)); if (l.length <= 1) { W.over = true; ev("over", { c: l[0] }); } }
    };
    function mend(C) { C.hp = min(C.hp0, C.hp + C.hp0 * .45); for (let i = 0; i < C.NB; i++) { C.rx[i] += (C.r0x[i] - C.bx - C.rx[i]) * .7; C.ry[i] += (C.r0y[i] - C.by - C.ry[i]) * .7; } for (const c of C.cells) if (!c.on) { c.on = true; c.hp = 18; for (const n of c.n) if (!C.on[n]) { C.on[n] = 1; revive(C, n); } } for (const p of C.parts) if (!p.on) { p.on = true; p.hp = p.hp0 * .7; C.on[p.n] = 1; revive(C, p.n); } for (const w of C.wheels) if (!w.on) { w.on = true; w.hp = 60; w.w = 0; C.on[w.n] = 1; revive(C, w.n); } for (const b of C.beams) { b.on = !!(C.on[b.a] && C.on[b.b]); b.l += (b.l0 - b.l) * .7; } C.free = max(C.free, .25); C.fresh++; }
    function revive(C, n) { const c = cos(C.a), s = sin(C.a), x = C.r0x[n] - C.bx - (C.qx || 0), y = C.r0y[n] - C.by - (C.qy || 0); if (n < C.NB) { C.rx[n] = C.r0x[n] - C.bx; C.ry[n] = C.r0y[n] - C.by; } C.x[n] = C.ox[n] = C.cx + c * x - s * y; C.y[n] = C.oy[n] = C.cy + s * x + c * y; C.vx[n] = C.mvx; C.vy[n] = C.mvy; }
    W.rank = () => W.cars.slice().sort((a, b) => T.derby ? (b.lives - a.lives) || (b.kills - a.kills) : (a.done && b.done ? a.doneT - b.doneT : (b.done - a.done) || (b.cx - a.cx)));
    W.live = W.cars; return W;
  }
  return { WEAPONS, UPGRADES, TRACKS, CELL, DT, track, world, car, stats, place, rng, low };
})();
if (typeof module !== "undefined") module.exports = PR;
