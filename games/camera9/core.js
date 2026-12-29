// Camera 9: the building and its rules, without drawing. The sneaker's phone runs step(); the watcher sends acts
// A cell is 1.2 m. 0 floor, 1 wall, 2 furniture you can't see over, 3 low furniture (hides you when you crouch)
export const N = 25, R = 3, M = 1.2, ROOM = 8;
const { min, max, hypot, floor, abs, PI } = Math; export const RAD = PI / 180;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const SYM = ["star", "moon", "bolt", "heart", "drop", "key"];
// see: how many of the nine cameras can be on together
export const JOBS = [
  { n: "The toy shop", want: "The golden robot", guards: 1, see: 9, locks: 1, beams: 0, codes: 0, gems: 2, seed: 11 },
  { n: "The bakery", want: "The secret recipe", guards: 1, see: 5, locks: 2, beams: 0, codes: 1, gems: 2, seed: 24 },
  { n: "The cinema", want: "The lost film", guards: 2, see: 4, locks: 2, beams: 1, codes: 0, gems: 3, seed: 32 },
  { n: "The school", want: "The exam answers", guards: 2, see: 4, locks: 2, beams: 1, codes: 1, gems: 3, seed: 47 },
  { n: "The museum", want: "The sun mask", guards: 2, see: 3, locks: 3, beams: 2, codes: 1, gems: 3, seed: 58 },
  { n: "The casino", want: "The lucky chip", guards: 3, see: 3, locks: 3, beams: 2, codes: 1, gems: 4, seed: 63 },
  { n: "The laboratory", want: "The blue serum", guards: 3, see: 3, locks: 3, beams: 3, codes: 2, gems: 4, seed: 79 },
  { n: "The palace", want: "The crown", guards: 3, see: 2, locks: 4, beams: 3, codes: 2, gems: 4, seed: 85 },
  { n: "The bank", want: "The black diamond", guards: 4, see: 2, locks: 4, beams: 3, codes: 2, gems: 5, seed: 991 },
];
export const roomOf = (x, z) => { const a = min(2, max(0, floor((x - .5) / ROOM))), b = min(2, max(0, floor((z - .5) / ROOM))); return b * 3 + a; };
export const mid = r => [r % 3 * ROOM + 4.5, floor(r / 3) * ROOM + 4.5];
const at = (g, i, j) => i < 0 || j < 0 || i >= N || j >= N ? 1 : g[j * N + i];
export function build(job, seed = job.seed) {
  for (let t = 0; t < 60; t++) { const L = plan(job, seed + t * 1009); if (L) return L; } throw new Error("no plan");
}
function plan(job, seed) {
  const r = rng(seed), g = new Uint8Array(N * N), set = (i, j, v) => { g[j * N + i] = v; }, D = [], pick = a => a[floor(r() * a.length)];
  for (let k = 0; k < N; k++) for (const w of [0, 8, 16, 24]) { set(w, k, 1); set(k, w, 1); }
  // a spanning tree keeps every room reachable, a few more doors make loops
  const link = [], par = [...Array(9).keys()], root = a => par[a] === a ? a : par[a] = root(par[a]), all = []; for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) { const q = b * 3 + a; if (a < 2) all.push([q, q + 1]); if (b < 2) all.push([q, q + 3]); } all.sort(() => r() - .5);
  for (const e of all) if (root(e[0]) !== root(e[1])) { par[root(e[0])] = root(e[1]); link.push(e); } for (const e of all) if (!link.includes(e) && link.length < 10 && r() < .62) link.push(e);
  for (const [a, b] of link) { const v = b - a === 1, k = 2 + floor(r() * 4), i = v ? (a % 3 + 1) * 8 : a % 3 * 8 + 1 + k, j = v ? floor(a / 3) * 8 + 1 + k : (floor(a / 3) + 1) * 8; D.push({ i, j, v, a, b, k: "gap", open: 1 }); set(i, j, 0); set(v ? i : i + 1, v ? j + 1 : j, 0); }   // two cells wide
  // start in a corner or side room, the prize in the room furthest away
  const near = q => D.filter(d => d.a === q || d.b === q), dist = from => { const o = { [from]: 0 }, Q = [from]; while (Q.length) { const q = Q.shift(); for (const d of near(q)) { const n = d.a === q ? d.b : d.a; if (o[n] === undefined) { o[n] = o[q] + 1; Q.push(n); } } } return o; };
  const start = pick([6, 7, 8]), ds = dist(start), prize = Object.keys(ds).map(Number).sort((a, b) => ds[b] - ds[a] || r() - .5)[0]; if (ds[prize] < 3) return null;
  // the way in has nothing locked with a code that can't be read, so all doors can always be opened: kinds only change who opens them
  const way = D.slice().sort((a, b) => r() - .5), pd = near(prize); let codes = job.codes, locks = job.locks, beams = job.beams; for (const d of pd) { if (codes > 0) { d.k = "code"; d.open = 0; codes--; } else { d.k = "lock"; d.open = 0; locks--; } } for (const d of way) { if (d.k !== "gap" || d.a === start && d.b === start) continue; if (codes > 0 && d.a !== start && d.b !== start) { d.k = "code"; d.open = 0; codes--; } else if (locks > 0) { d.k = "lock"; d.open = 0; locks--; } else if (beams > 0) { d.k = "beam"; d.open = 0; beams--; } }
  const sy = SYM.slice().sort(() => r() - .5); let c = 0; const book = SYM.map(s => [s, String(100 + floor(r() * 900))]); for (const d of D) if (d.k === "code") d.sym = sy[c++ % 6];
  // furniture: never in front of a door, never closing a room
  const door = (i, j) => D.some(d => hypot(d.i + (d.v ? 0 : .5) - i, d.j + (d.v ? .5 : 0) - j) < 2.3); for (let q = 0; q < 9; q++) { const [mx, mz] = mid(q), n = 3 + floor(r() * 3); for (let t = 0, m = 0; t < 40 && m < n; t++) { const w = 1 + floor(r() * 2.6), h = r() < .5 ? 1 : w > 1 ? 1 : 2, i = q % 3 * 8 + 1 + floor(r() * (8 - w)), j = floor(q / 3) * 8 + 1 + floor(r() * (8 - h)); let ok = 1; for (let b = -1; b <= h && ok; b++) for (let a = -1; a <= w && ok; a++) { const I = i + a, J = j + b, inn = a >= 0 && b >= 0 && a < w && b < h; if (inn && (I > q % 3 * 8 + 7 || J > floor(q / 3) * 8 + 7 || at(g, I, J) || door(I, J) || hypot(I + .5 - mx, J + .5 - mz) < 1.1)) ok = 0; if (!inn && at(g, I, J) > 1) ok = 0; } if (!ok) continue; const v = r() < .45 ? 2 : 3; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) set(i + a, j + b, v); m++; } }
  const L = { job, seed, g, D, start, prize, book, S: mid(start) }, F = field(L, [L.S], true); for (let i = 0; i < N * N; i++) if (g[i] === 0 && F[i] > 9000) return null; const free = q => { const l = []; for (let j = 1; j < 8; j++) for (let i = 1; i < 8; i++) { const I = q % 3 * 8 + i, J = floor(q / 3) * 8 + j; if (!at(g, I, J) && !door(I, J)) l.push([I + .5, J + .5]); } return l; };
  L.prizeAt = pick(free(prize)); const rooms = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(q => q !== start && q !== prize).sort(() => r() - .5); L.gems = Array.from({ length: job.gems }, (_, i) => pick(free(rooms[i % rooms.length])));
  // guards walk between three or four rooms that touch each other
  L.guards = []; for (let k = 0; k < job.guards; k++) { let q = rooms[k % rooms.length]; const route = [q]; for (let s = 0; s < 3; s++) { const n = near(q).map(d => d.a === q ? d.b : d.a).filter(x => x !== start); if (!n.length) break; q = pick(n); route.push(q); } const p = route.map(x => pick(free(x))); L.guards.push(p.length > 1 ? p : [p[0], pick(free(rooms[k % rooms.length])), pick(free(rooms[k % rooms.length]))]); }
  return L;
}
export const doorCells = d => [[d.i, d.j], d.v ? [d.i, d.j + 1] : [d.i + 1, d.j]];
// steps to walk from a set of places. ghost: ignore closed doors
export function field(L, from, ghost, S) { const o = new Float32Array(N * N).fill(9999), Q = [], shut = new Set(); if (!ghost) for (const [k, d] of L.D.entries()) if (!(S ? S.D[k].open : d.open)) for (const [i, j] of doorCells(d)) shut.add(j * N + i); for (const [x, z] of from) { const c = floor(z) * N + floor(x); o[c] = 0; Q.push(c); } for (let q = 0; q < Q.length; q++) { const c = Q[q], i = c % N, j = floor(c / N); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = (j + b) * N + i + a; if (at(L.g, i + a, j + b) || shut.has(n) || o[n] <= o[c] + 1) continue; o[n] = o[c] + 1; Q.push(n); } } return o; }
export const solid = (L, S, x, z) => { const i = floor(x), j = floor(z); if (at(L.g, i, j)) return true; for (const [k, d] of L.D.entries()) if (!S.D[k].open && d.k !== "beam") for (const [a, b] of doorCells(d)) if (a === i && b === j) return true; return false; };
export function sees(L, S, x0, z0, x1, z1, low) { const d = hypot(x1 - x0, z1 - z0), n = Math.ceil(d / .2); for (let q = 1; q < n; q++) { const x = x0 + (x1 - x0) * q / n, z = z0 + (z1 - z0) * q / n, c = at(L.g, floor(x), floor(z)); if (c === 1 || c === 2 || c === 3 && low) return false; if (!c) for (const [k, D] of L.D.entries()) if (!S.D[k].open && D.k !== "beam") for (const [a, b] of doorCells(D)) if (a === floor(x) && b === floor(z)) return false; } return true; }
export const start = L => ({ t: 0, p: { x: L.S[0], z: L.S[1], a: 0, low: 0, v: 0 }, D: L.D.map(d => ({ open: d.open, t: 0 })), G: L.guards.map((r, i) => ({ x: r[0][0], z: r[0][1], a: 0, k: 1, m: 0, st: "walk", see: 0, w: 0 })), gems: L.gems.map(() => 0), prize: 0, lives: 3, cut: 0, ring: 0, ev: [], es: 0, over: 0, noise: 0 });
const say = (S, ...a) => { S.ev.push([++S.es, ...a]); if (S.ev.length > 10) S.ev.shift(); };
export const VIEW = 6.2, CONE = 38;
// inp: { x, z: how to move (already turned to the building), a: where you look, low, run }
export function step(L, S, inp, dt) {
  if (S.over) return; const p = S.p; S.t += dt; S.cut = max(0, S.cut - dt); S.ring = max(0, S.ring - dt); p.a = inp.a; p.low = inp.low ? 1 : 0; S.safe = max(0, (S.safe || 0) - dt);
  const l = hypot(inp.x, inp.z), k = l > 1 ? 1 / l : 1, v = (p.low ? 1.25 : 2.7); const mx = inp.x * k * v * dt, mz = inp.z * k * v * dt, x0 = p.x, z0 = p.z, W = .26, bad = (x, z) => solid(L, S, x - W, z - W) || solid(L, S, x + W, z - W) || solid(L, S, x - W, z + W) || solid(L, S, x + W, z + W); if (!bad(p.x + mx, p.z)) p.x += mx; if (!bad(p.x, p.z + mz)) p.z += mz; p.v = hypot(p.x - x0, p.z - z0) / max(dt, 1e-4); S.noise = p.v > 2 ? 3.1 : p.v > 1.6 ? 2 : 0;
  // doors: locks close by themselves after a while, unless somebody stands in them. Beams come back
  for (const [q, d] of S.D.entries()) { const D = L.D[q]; if (d.open && D.k !== "gap" && D.k !== "code" && (d.t -= dt) <= 0) { const busy = [p, ...S.G].some(o => doorCells(D).some(([i, j]) => abs(o.x - i - .5) < .9 && abs(o.z - j - .5) < .9)); if (!busy) { d.open = 0; say(S, "shut", q); } } if (D.k === "beam" && !d.open && !S.safe && doorCells(D).some(([i, j]) => D.v ? abs(p.x - i - .5) < .3 && floor(p.z) === j : abs(p.z - j - .5) < .3 && floor(p.x) === i)) { say(S, "beam"); alarm(L, S, [p.x, p.z], 9); S.safe = 2; } }
  L.gems.forEach((g, i) => { if (!S.gems[i] && hypot(g[0] - p.x, g[1] - p.z) < .75) { S.gems[i] = 1; say(S, "gem", i); } }); if (!S.prize && hypot(L.prizeAt[0] - p.x, L.prizeAt[1] - p.z) < .85) { S.prize = 1; say(S, "prize"); for (const g of S.G) g.fast = 1; }
  if (S.prize && hypot(L.S[0] - p.x, L.S[1] - p.z) < 1) { S.over = 1; say(S, "won"); return; }
  for (const [i, g] of S.G.entries()) guard(L, S, g, L.guards[i], dt);
}
export function alarm(L, S, to, r = 99) { for (const g of S.G) if (g.st !== "chase" && hypot(g.x - to[0], g.z - to[1]) < r + 3) { g.st = "look"; g.to = [to[0], to[1]]; g.w = 3.2; g.f = null; } }
function guard(L, S, g, route, dt) { const p = S.p, dx = p.x - g.x, dz = p.z - g.z, d = hypot(dx, dz), fast = g.fast ? 1.18 : 1; g.ft = (g.ft || 0) - dt;
  // seeing you: closer is quicker, crouching behind low things hides you
  let hit = 0; if (!S.safe && d < VIEW + (g.st === "chase" ? 2 : 0)) { const off = abs(((Math.atan2(dx, -dz) / RAD - g.a) % 360 + 540) % 360 - 180); if ((off < CONE || d < .9) && sees(L, S, g.x, g.z, p.x, p.z, p.low)) hit = (1.5 + (VIEW - d) * .55) * (p.low ? .55 : 1); } if (hit) g.see = min(1, g.see + hit * dt); else g.see = max(0, g.see - dt * .5);
  if (!hit && S.noise && d < S.noise && g.st === "walk" && !S.safe) { g.st = "look"; g.to = [p.x, p.z]; g.w = 2.4; g.f = null; say(S, "heard"); }
  if (g.see >= 1 && g.st !== "chase") { g.st = "chase"; say(S, "seen"); g.lost = 0; } let v = 1.15 * fast, to = null;
  if (g.st === "chase") { v = 2.95 * fast; g.lost = hit ? 0 : (g.lost || 0) + dt; to = [p.x, p.z]; if (g.lost > 3.2) { g.st = "look"; g.to = [p.x, p.z]; g.w = 2.5; g.see = 0; g.f = null; } if (d < .72 && !S.safe) return caught(L, S); }
  else if (g.st === "look") { v = 1.75 * fast; to = g.to; if (hypot(to[0] - g.x, to[1] - g.z) < .7) { to = null; g.a += Math.sin(S.t * 2.4) * 95 * dt; if ((g.w -= dt) <= 0) { g.st = "walk"; g.f = null; } } g.tm = (g.tm || 0) + dt; if (g.tm > 14) { g.tm = 0; g.st = "walk"; g.f = null; } }
  else { g.tm = 0; to = route[g.k]; if (hypot(to[0] - g.x, to[1] - g.z) < .35) { to = null; g.a += Math.sin(S.t * 1.7) * 55 * dt; if ((g.w -= dt) <= 0) { g.k = (g.k + 1) % route.length; g.w = 1.6; g.f = null; } } }
  if (!to) return; if (!g.f || g.ft <= 0) { g.f = field(L, [to], true, S); g.ft = g.st === "chase" ? .25 : 9; } let i = floor(g.x), j = floor(g.z), b = g.f[j * N + i], w = null; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { if (at(L.g, i + a, j + c) || a && c && (at(L.g, i + a, j) || at(L.g, i, j + c))) continue; const q = g.f[(j + c) * N + i + a] + (a && c ? .4 : 0); if (q < b) { b = q; w = [i + a + .5, j + c + .5]; } } if (!w) w = to; const ax = w[0] - g.x, az = w[1] - g.z, q = hypot(ax, az) || 1, want = Math.atan2(ax, -az) / RAD, da = ((want - g.a) % 360 + 540) % 360 - 180; g.a += da * min(1, dt * 7); if (abs(da) < 70 || g.st === "chase") { g.x += ax / q * min(q, v * dt); g.z += az / q * min(q, v * dt); }
  // guards have keys: a closed door opens for them and shuts behind them
  for (const [e, D] of L.D.entries()) if (!S.D[e].open && D.k !== "beam" && doorCells(D).some(([a, c]) => a === floor(g.x) && c === floor(g.z))) { S.D[e].open = 1; S.D[e].t = 1.2; S.D[e].g = D.k === "code" ? 1 : 0; } if (g.k === undefined) g.k = 0; }
function caught(L, S) { S.lives--; say(S, "caught"); if (S.lives <= 0) { S.over = 2; return; } Object.assign(S.p, { x: L.S[0], z: L.S[1] }); S.safe = 4; for (const g of S.G) { g.see = 0; g.st = "walk"; g.f = null; } }
// what the watcher can do: ["door", i], ["ring", room], and the sneaker types ["code", i, "123"]
export function act(L, S, a) { if (S.over) return false; const [k, i, v] = a;
  if (k === "door") { const D = L.D[i], d = S.D[i]; if (!D) return false; if (D.k === "lock") { d.open = d.open ? 0 : 1; if (!d.open && doorCells(D).some(([a, c]) => [S.p, ...S.G].some(o => abs(o.x - a - .5) < .8 && abs(o.z - c - .5) < .8))) { d.open = 1; return false; } d.t = 9; say(S, d.open ? "open" : "shut", i); return true; } if (D.k === "beam") { if (S.cut > 0 || d.open) return false; S.cut = 11; d.open = 1; d.t = 5; say(S, "cut", i); return true; } return false; }
  if (k === "ring") { if (S.ring > 0 || !(i >= 0 && i < 9)) return false; S.ring = 14; const m = mid(i); alarm(L, S, m, 13); say(S, "ring", i); return true; }
  if (k === "code") { const D = L.D[i]; if (!D || D.k !== "code" || S.D[i].open) return false; if (L.book.find(b => b[0] === D.sym)[1] === String(v)) { S.D[i].open = 1; S.D[i].t = 1e9; say(S, "open", i); return true; } say(S, "wrong", i); return false; }
  return false; }
export const nearCode = (L, S) => { for (const [k, d] of L.D.entries()) if (d.k === "code" && !S.D[k].open && hypot(S.p.x - d.i - (d.v ? .5 : 1), S.p.z - d.j - (d.v ? 1 : .5)) < 1.9) return k; return -1; };
const r2 = v => Math.round(v * 100) / 100; export const pack = S => ({ t: Math.round(S.t), p: [r2(S.p.x), r2(S.p.z), Math.round(S.p.a), S.p.low], d: S.D.map(d => d.open), g: S.G.map(g => [r2(g.x), r2(g.z), Math.round(g.a), g.st === "chase" ? 2 : g.st === "look" ? 1 : 0, r2(g.see)]), j: S.gems, z: S.prize, l: S.lives, c: r2(S.cut), r: r2(S.ring), e: S.ev, o: S.over });
export const stars = (S, L) => (S.gems.every(Boolean) ? 1 : 0) + (S.lives === 3 ? 1 : 0) + 1;
