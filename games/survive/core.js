// Compass Survival: the rules. No drawing and no network in here, so node can play it (tools/survive/play.mjs)
// One phone (the host) runs step(). The others send where they are and what they do (acts), and get a packed copy of the state
// A world is { m: metres per cell, w, h, g: walkable cells, base: [x, z], spots: [{ x, z, k, n }] }. Metres, x to the east, z to the south, headings in degrees from north
export const DAY = 70, NIGHT = 62, GOAL = 5, MAX = 6;
export const ARMS = [
  { n: "Bat", r: 2.6, arc: 58, dmg: 17, cd: .42, use: 0, hits: 4, d: "Never runs out" },
  { n: "Slingshot", r: 17, arc: 10, dmg: 18, cd: .46, use: 1, hits: 1, d: "Quiet and honest" },
  { n: "Blaster", r: 21, arc: 9, dmg: 13, cd: .16, use: 1, hits: 1, cost: 14, d: "Fast. Eats ammo" },
  { n: "Scatter", r: 9.5, arc: 26, dmg: 32, cd: .8, use: 2, hits: 6, cost: 22, d: "Clears a doorway" },
  { n: "Rail", r: 36, arc: 5, dmg: 80, cd: 1.05, use: 3, hits: 9, cost: 34, d: "Goes through all of them" },
];
export const MAKE = { turret: { n: "Turret", cost: 16, hp: 90, max: 6, d: "Shoots by itself. Stands where you stand" }, wall: { n: "Barricade", cost: 5, hp: 130, max: 16, d: "Bots have to break it first" }, beacon: { n: "Stronger beacon", cost: 12, d: "More light, and fully repaired" } };
export const FOES = [
  { n: "Walker", hp: 34, v: 1.55, dmg: 9, s: 1 }, { n: "Runner", hp: 20, v: 3.25, dmg: 6, s: .82 }, { n: "Tank", hp: 135, v: 1.1, dmg: 20, s: 1.5 },
  { n: "Ghost", hp: 30, v: 1.9, dmg: 9, s: 1 }, { n: "The Big One", hp: 620, v: 1.35, dmg: 30, s: 2.7 },
];
export const KINDS = ["food", "med", "ammo", "scrap", "fuel"], AMOUNT = { food: 1, med: 1, ammo: 14, scrap: 5, fuel: 1 }, WORD = { food: "food", med: "first aid", ammo: "ammo", scrap: "scrap", fuel: "fuel" };
const { min, max, hypot, floor, PI } = Math, clamp = (v, a, b) => max(a, min(b, v)), RAD = PI / 180;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const turn = (a, b) => ((b - a + 540) % 360 + 360) % 360 - 180;
export const bearing = (x0, z0, x1, z1) => (Math.atan2(x1 - x0, z0 - z1) / RAD + 360) % 360;
export const cell = (W, x, z) => { const i = floor(x / W.m), j = floor(z / W.m); return i < 0 || j < 0 || i >= W.w || j >= W.h ? -1 : j * W.w + i; };
export const open = (W, x, z) => { const c = cell(W, x, z); return c >= 0 && W.g[c] > 0; };
export function sees(W, x0, z0, x1, z1) { const d = hypot(x1 - x0, z1 - z0), n = Math.ceil(d / (W.m * .6)); for (let i = 1; i < n; i++) if (!open(W, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) return false; return true; }
export function nearest(W, x, z, R = 60) { const a = floor(x / W.m), b = floor(z / W.m); let best = null, bd = 1e9; for (let r = 0; r <= R / W.m; r++) { if (best && r > bd + 1) break; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i += Math.abs(j) === r ? 1 : 2 * r || 1) { const X = a + i, Y = b + j; if (X < 0 || Y < 0 || X >= W.w || Y >= W.h || !W.g[Y * W.w + X]) continue; const d = hypot(i, j); if (d < bd) { bd = d; best = [(X + .5) * W.m, (Y + .5) * W.m]; } } } return best; }
// moving with walls: a wall stops you only in its own direction, so you slide along it
export function slide(W, o, dx, dz) { const n = max(1, Math.ceil(hypot(dx, dz) / (W.m * .45))); for (let i = 0; i < n; i++) { const a = dx / n, b = dz / n; if (open(W, o.x + a, o.z + b)) { o.x += a; o.z += b; } else if (open(W, o.x + a, o.z)) o.x += a; else if (open(W, o.x, o.z + b)) o.z += b; } }
// walking distance in cells from a set of places to everywhere
export function flood(W, from, D, lim = 32000) { const n = W.w * W.h; D = D && D.length === n ? D : new Int16Array(n); D.fill(32001); const Q = flood.q && flood.q.length >= n ? flood.q : flood.q = new Int32Array(n); let a = 0, b = 0; from = from.filter(f => f[0] >= 0).sort((p, q) => p[1] - q[1]); let k = 0; const w = W.w;
  while (a < b || k < from.length) { if (k < from.length && (a >= b || from[k][1] <= D[Q[a]])) { const [c, d] = from[k++]; if (D[c] > d) { D[c] = d; Q[b++] = c; } continue; } const c = Q[a++], d = D[c] + 1; if (d > lim) break; const x = c % w; if (x > 0 && W.g[c - 1] && D[c - 1] > d) { D[c - 1] = d; Q[b++] = c - 1; } if (x < w - 1 && W.g[c + 1] && D[c + 1] > d) { D[c + 1] = d; Q[b++] = c + 1; } if (c >= w && W.g[c - w] && D[c - w] > d) { D[c - w] = d; Q[b++] = c - w; } if (c + w < n && W.g[c + w] && D[c + w] > d) { D[c + w] = d; Q[b++] = c + w; } if (b > n - 5) break; } return D; }

// what lies around on day n: the same on every phone, because it only depends on the place, the seed and the day
export function lootOf(W, seed, day, crew) { const r = rng(seed + day * 7919), l = W.spots.map((s, i) => [r() + (s.far > 80 ? .45 : 0) + (s.far < 9 ? 1 : 0), i]).sort((a, b) => a[0] - b[0]).slice(0, 11 + crew * 4).map(([, i]) => { const s = W.spots[i], q = r(), k = s.k && r() < .6 && s.k || (q < .3 ? "ammo" : q < .6 ? "scrap" : q < .78 ? "food" : q < .92 ? "fuel" : "med"); return { x: s.x, z: s.z, k, n: s.n || "", c: Math.round(AMOUNT[k] * (k === "ammo" ? 1 + (crew - 1) * .3 : 1)) + (k === "ammo" || k === "scrap" ? floor(r() * AMOUNT[k] * .6) : r() < .25 ? 1 : 0) }; });
  // always something of each kind, whatever shops the place has
  KINDS.forEach((k, i) => { if (k !== "med" && l.filter(q => q.k === k).length < 2) { const a = l.find(q => l.filter(p => p.k === q.k).length > 4); if (a) { a.k = k; a.c = AMOUNT[k]; } } }); const f = W.spots.map((s, i) => [s.far || 0, r(), i]).filter(q => q[0] > 45 && q[0] < 150).sort((a, b) => a[1] - b[1])[0]; if (day > 1 && f) { const s = W.spots[f[2]]; l.push({ x: s.x, z: s.z, k: "drop", n: s.n || "", c: 1 }); } return l; }

export function newGame(W, seed, crew) { const S = { seed, day: 1, night: false, tl: DAY, crew, bag: { food: 2, med: 1, ammo: 40, scrap: 6, fuel: 1 }, arms: 3, base: { x: W.base[0], z: W.base[1], hp: 200 + 60 * crew, max: 200 + 60 * crew, fuel: 70, lv: 1 }, E: [], B: [], P: {}, taken: new Set(), id: 1, ev: [], es: 0, kills: 0, over: 0, won: 0, hold: 0, left: 0, sp: 0, ft: 0, seq: {} }; S.loot = lootOf(W, seed, 1, crew); strays(S, W); return S; }
export const lightOf = S => S.base.fuel > 0 ? 11 + S.base.lv * 3 : 0;
const say = (S, ...a) => { S.ev.push([++S.es, ...a]); if (S.ev.length > 14) S.ev.shift(); };
const vit = (S, id) => S.P[id] || (S.P[id] = { hp: 100, food: 100, down: 0, rev: 0, kills: 0 });
function rnd(S) { S.r = S.r || rng(S.seed ^ 77 ^ S.id * 31); return S.r(); }
function foe(S, x, z, k, day) { const f = FOES[k], hp = Math.round(f.hp * (1 + (S.day - 1) * .09)); S.E.push({ i: S.id++, k, x, z, hp, mx: hp, a: rnd(S) * 360, cd: .5, day }); }
function strays(S, W) { const n = min(9, 2 + S.day); for (let i = 0, t = 0; i < n && t < 300; t++) { const s = W.spots[floor(rnd(S) * W.spots.length)]; if (!s || s.far < 28) continue; const p = nearest(W, s.x + rnd(S) * 6 - 3, s.z + rnd(S) * 6 - 3, 8); if (p) { foe(S, p[0], p[1], S.day > 2 && rnd(S) < .3 ? 1 : 0, 1); i++; } } }
function mix(S) { const q = rnd(S), n = S.day; return n > 1 && q < min(.32, .12 + n * .04) ? 1 : n > 2 && q > 1 - min(.22, .05 + n * .03) ? 2 : n > 2 && q > .55 && q < .55 + min(.2, n * .035) ? 3 : 0; }

// pl: everyone's place, [{ id, x, z }]
export function step(S, W, pl, dt) {
  if (S.over || S.hold) return; const B = S.base, alive = pl.filter(p => !vit(S, p.id).down); S.tl -= dt; S.t = (S.t || 0) + dt;
  // hunger, falling down and getting up
  for (const p of pl) { const v = vit(S, p.id); if (v.down) { const f = alive.find(q => hypot(q.x - p.x, q.z - p.z) < 2.6); v.rev = f ? v.rev + dt / 3 : max(0, v.rev - dt / 4); if (v.rev >= 1) { Object.assign(v, { down: 0, rev: 0, hp: 50 }); say(S, "up", p.id); } continue; } v.food = max(0, v.food - dt * 100 / 250); if (!v.food) hurt(S, p.id, dt * 1.6, alive); else if (v.food > 55 && v.hp < 100) v.hp = min(100, v.hp + dt * .7); }
  // picking things up: walk over them
  S.loot.forEach((l, i) => { if (S.taken.has(i)) return; const p = alive.find(q => hypot(q.x - l.x, q.z - l.z) < 1.9); if (!p) return; S.taken.add(i); if (l.k === "drop") { const b = S.bag; b.ammo += 40; b.scrap += 14; b.med += 1; b.fuel += 1; b.food += 1; } else S.bag[l.k] += l.c; say(S, "got", p.id, i); });
  // the beacon takes fuel by itself when somebody stands next to it
  if (S.night) B.fuel = max(0, B.fuel - dt * .95); if (S.bag.fuel > 0 && B.fuel < 62) { const p = alive.find(q => hypot(q.x - B.x, q.z - B.z) < 4.5); if (p) { S.bag.fuel--; B.fuel = min(100, B.fuel + 38); say(S, "fuel", p.id); } }
  // night falls, dawn comes
  if (S.tl <= 0) { if (S.night) { S.night = false; S.tl = DAY; say(S, "dawn", S.day); S.E = []; for (const p of pl) { const v = vit(S, p.id); if (v.down) Object.assign(v, { down: 0, rev: 0, hp: 50 }); } if (S.day === GOAL && !S.won) { S.won = 1; S.hold = 1; } S.day++; S.taken = new Set(); S.crew = max(1, pl.length); S.loot = lootOf(W, S.seed, S.day, S.crew); strays(S, W); }
    else { S.night = true; S.tl = NIGHT; S.left = Math.round((5.5 + S.day * 3.8) * (.62 + .42 * max(1, pl.length))); S.sp = 1.5; S.wave = S.left; S.E = S.E.filter(e => hypot(e.x - B.x, e.z - B.z) > 14); say(S, "dusk", S.day); if (S.day % GOAL === 0) S.boss = 1; } }
  // the way to the nearest player, or to the beacon
  S.ft -= dt; if (S.ft <= 0) { S.ft = .4; S.D = flood(W, [[cell(W, B.x, B.z), S.night ? 7 : 400], ...alive.map(p => { const c = cell(W, p.x, p.z); return [c >= 0 && W.g[c] ? c : cell(W, ...(nearest(W, p.x, p.z, 6) || [B.x, B.z])), 0]; })], S.D); }
  if (S.night && S.left > 0 && S.tl > 6 && S.E.length < 44 && (S.sp -= dt) <= 0) { S.sp = (NIGHT * .74) / S.wave * (.6 + rnd(S) * .8); const n = min(S.left, rnd(S) < .3 ? 2 : 1), at = spot(S, W); if (at) for (let i = 0; i < n; i++) { const k = S.boss && S.left < S.wave * .5 ? 4 : mix(S); if (k === 4) { S.boss = 0; say(S, "boss"); } foe(S, at[0] + i * .6, at[1], k); S.left--; } }
  for (const e of S.E) walk(S, W, e, alive, dt); for (const b of S.B) if (b.k === "turret") gun(S, W, b, dt);
  S.B = S.B.filter(b => b.hp > 0); if (S.E.some(e => e.hp <= 0)) S.E = S.E.filter(e => e.hp > 0);
  if (pl.length && !pl.some(p => !vit(S, p.id).down)) { S.over = 1; say(S, "over", 1); } if (B.hp <= 0) { B.hp = 0; S.over = 2; say(S, "over", 2); }
}
function spot(S, W) { for (let t = 0; t < 260; t++) { const c = floor(rnd(S) * W.w * W.h), d = S.D[c] * W.m, far = t < 140 ? 46 : 75; if (W.g[c] && d > 22 && d < far) return [(c % W.w + .5) * W.m, (floor(c / W.w) + .5) * W.m]; } return null; }
function hurt(S, id, n, alive) { const v = vit(S, id); if (v.down) return; v.hp -= n; if (v.hp > 0) return; if (alive.length <= 1 && S.bag.med > 0) { S.bag.med--; v.hp = 55; say(S, "saved", id); return; } v.hp = 0; v.down = 1; v.rev = 0; say(S, "down", id); }
const DIR = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function walk(S, W, e, alive, dt) {
  const f = FOES[e.k], B = S.base; e.cd -= dt; if (e.st > 0) { e.st -= dt; return; } let t = null, td = 1e9; for (const p of alive) { const d = hypot(p.x - e.x, p.z - e.z); if (d < td) { td = d; t = p; } }
  if (e.day && !S.night) { if (td > 13 || !t) { if (!e.w || (e.w[2] -= dt) <= 0) { const a = rnd(S) * PI * 2; e.w = [Math.cos(a), Math.sin(a), 1 + rnd(S) * 3]; } move(S, W, e, e.w[0], e.w[1], f.v * .3, dt); return; } }
  const bd = hypot(B.x - e.x, B.z - e.z), reach = .95 + f.s * .45, aim = S.night && bd < td * .8 ? { x: B.x, z: B.z, base: 1 } : t || (S.night ? { x: B.x, z: B.z, base: 1 } : null); if (!aim) return; const d = hypot(aim.x - e.x, aim.z - e.z);
  if (d < reach + (aim.base ? .7 : 0)) { e.a = bearing(e.x, e.z, aim.x, aim.z); if (e.cd <= 0) { e.cd = 1; if (aim.base) { B.hp -= f.dmg * .4 / (.7 + .3 * alive.length); say(S, "base"); } else { hurt(S, aim.id, f.dmg, alive); say(S, "hit", aim.id); } } return; }
  let dx = 0, dz = 0; if (e.k === 3 || d < 12 && sees(W, e.x, e.z, aim.x, aim.z)) { dx = aim.x - e.x; dz = aim.z - e.z; } else { const c = cell(W, e.x, e.z); let b = c >= 0 ? S.D[c] : 32001, w = null; const x = c % W.w; for (const [i, j] of DIR) { const X = x + i, q = c + i + j * W.w; if (X < 0 || X >= W.w || q < 0 || q >= S.D.length || !W.g[q]) continue; if (i && j && (!W.g[c + i] || !W.g[c + j * W.w])) continue; const v = S.D[q] + (i && j ? -.4 : 0); if (v < b) { b = v; w = [i, j]; } } if (!w) return; const cx = (x + .5 + w[0]) * W.m, cz = (floor(c / W.w) + .5 + w[1]) * W.m; dx = cx - e.x; dz = cz - e.z; }
  let v = f.v; if (e.k === 3 && bd < lightOf(S)) v *= .45; if (S.night && !B.fuel) v *= 1.3; move(S, W, e, dx, dz, v, dt);
}
function move(S, W, e, dx, dz, v, dt) { const L = hypot(dx, dz) || 1; dx /= L; dz /= L; const ghost = e.k === 3;
  // a barricade in the way has to be broken
  for (const b of S.B) { const a = b.x - e.x, c = b.z - e.z, d = hypot(a, c); if (d < 1.15 && a * dx + c * dz > 0) { if (b.k === "wall" && ghost) continue; if (e.cd <= 0) { e.cd = 1; b.hp -= FOES[e.k].dmg; say(S, "bash", Math.round(b.x), Math.round(b.z)); } e.a = bearing(e.x, e.z, b.x, b.z); return; } }
  // they don't stand inside each other
  let px = 0, pz = 0; for (const o of S.E) if (o !== e) { const a = e.x - o.x, c = e.z - o.z, d = a * a + c * c; if (d < 1 && d > 1e-6) { px += a / d * .12; pz += c / d * .12; } } const X = (dx * v + clamp(px, -.8, .8)) * dt, Z = (dz * v + clamp(pz, -.8, .8)) * dt; if (ghost) { e.x = clamp(e.x + X, 1, W.w * W.m - 1); e.z = clamp(e.z + Z, 1, W.h * W.m - 1); } else slide(W, e, X, Z); const to = bearing(0, 0, dx, dz); e.a = (e.a + turn(e.a, to) * min(1, dt * 8) + 360) % 360; }
function gun(S, W, b, dt) { b.cd = (b.cd || 0) - dt; if (b.cd > 0) return; let t = null, bd = 13; for (const e of S.E) { const d = hypot(e.x - b.x, e.z - b.z); if (e.hp > 0 && d < bd && sees(W, b.x, b.z, e.x, e.z)) { bd = d; t = e; } } if (!t) { b.cd = .2; return; } b.cd = .55; b.a = bearing(b.x, b.z, t.x, t.z); b.f = (b.f || 0) + 1 & 255; strike(S, t, 9, null); }
function strike(S, e, dmg, id) { if (e.hp <= 0) return; e.hp -= dmg; e.st = max(e.st || 0, e.k === 4 || e.k === 2 ? 0 : .12); if (e.hp <= 0) { S.kills++; if (id) vit(S, id).kills++; if (rnd(S) < (e.k === 2 ? .8 : e.k === 4 ? 1 : .15)) S.bag.scrap += e.k === 4 ? 20 : e.k === 2 ? 4 : 1; if (e.k === 4) { S.bag.ammo += 40; say(S, "bossdown"); } } }

// who gets hit when somebody at (x, z) facing `a` pulls the trigger. The phone of the shooter works it out, so it feels quick
export function targets(W, E, x, z, a, arm) { const w = ARMS[arm], l = []; for (const e of E) { const d = hypot(e.x - x, e.z - z); if (d > w.r + FOES[e.k].s * .4) continue; const off = Math.abs(turn(a, bearing(x, z, e.x, e.z))), wide = w.arc + Math.atan2(FOES[e.k].s * .55, max(.6, d)) / RAD; if (off > wide && d > .8) continue; if (e.k !== 3 && d > 1.5 && !sees(W, x, z, e.x, e.z)) continue; l.push([d + off * .12, e]); } return l.sort((p, q) => p[0] - q[0]).slice(0, w.hits).map(q => q[1]); }
// something a player did: ["shot", arm, [ids]], ["eat"], ["heal"], ["arm", i], ["make", kind, x, z]
export function act(S, W, id, a) {
  if (S.over || !Array.isArray(a)) return false; const v = vit(S, id), b = S.bag; if (v.down) return false;
  if (a[0] === "shot") { const w = ARMS[a[1] | 0]; if (!w || !(S.arms >> (a[1] | 0) & 1) || b.ammo < w.use) return false; b.ammo -= w.use; const ids = Array.isArray(a[2]) ? a[2].slice(0, w.hits) : []; for (const i of ids) { const e = S.E.find(q => q.i === i); if (e) strike(S, e, w.dmg, id); } return true; }
  if (a[0] === "eat") { if (b.food < 1 || v.food > 95) return false; b.food--; v.food = min(100, v.food + 50); return true; }
  if (a[0] === "heal") { if (b.med < 1 || v.hp > 95) return false; b.med--; v.hp = min(100, v.hp + 60); return true; }
  if (a[0] === "arm") { const w = ARMS[a[1] | 0]; if (!w || !w.cost || S.arms >> (a[1] | 0) & 1 || b.scrap < w.cost) return false; b.scrap -= w.cost; S.arms |= 1 << (a[1] | 0); b.ammo += 20; say(S, "arm", id, a[1] | 0); return true; }
  if (a[0] === "make") { const q = MAKE[a[1]]; if (!q || b.scrap < q.cost) return false; const x = +a[2], z = +a[3]; if (a[1] === "beacon") { S.base.lv = min(5, S.base.lv + 1); S.base.max += 60; S.base.hp = S.base.max; } else { if (!open(W, x, z) || S.B.filter(p => p.k === a[1]).length >= q.max || S.B.some(p => hypot(p.x - x, p.z - z) < .9)) return false; S.B.push({ i: S.id++, k: a[1], x, z, hp: q.hp, a: +a[4] || 0 }); } b.scrap -= q.cost; say(S, "made", id, a[1]); return true; }
  if (a[0] === "on") { if (S.hold) { S.hold = 0; return true; } } return false;
}
// ---------- the copy for the other phones ----------
const r1 = v => Math.round(v * 10) / 10;
export const pack = S => ({ s: S.seed, d: S.day, n: S.night ? 1 : 0, t: r1(S.tl), c: S.crew, b: KINDS.map(k => S.bag[k]), w: S.arms, h: [Math.round(S.base.hp), S.base.max, Math.round(S.base.fuel), S.base.lv], e: S.E.map(e => [e.i, e.k, r1(e.x), r1(e.z), Math.max(1, Math.round(e.hp)), e.mx, Math.round(e.a), e.day ? 1 : 0]), g: S.B.map(b => [b.i, b.k === "turret" ? 1 : 0, r1(b.x), r1(b.z), Math.round(b.hp), Math.round(b.a || 0), b.f || 0]), p: Object.fromEntries(Object.entries(S.P).map(([k, v]) => [k, [Math.ceil(v.hp), Math.round(v.food), v.down, r1(v.rev), v.kills]])), l: [...S.taken], v: S.ev, k: S.kills, o: S.over, x: S.won, z: S.hold, i: S.id, f: S.left, q: S.seq });
const N = v => Number.isFinite(+v) ? +v : 0;
export function unpack(q, W, old) { if (!q || typeof q !== "object" || !Array.isArray(q.e) || !Array.isArray(q.b)) return null; const S = old && old.seed === N(q.s) ? old : { seed: N(q.s) }, day = N(q.d), crew = clamp(N(q.c), 1, MAX); if (S.day !== day || S.crew !== crew || !S.loot) S.loot = lootOf(W, S.seed, day, crew); Object.assign(S, { day, night: !!q.n, tl: N(q.t), crew, bag: Object.fromEntries(KINDS.map((k, i) => [k, N(q.b[i])])), arms: N(q.w) | 3, base: { x: W.base[0], z: W.base[1], hp: N(q.h[0]), max: N(q.h[1]) || 1, fuel: N(q.h[2]), lv: N(q.h[3]) }, taken: new Set((q.l || []).map(N)), ev: (q.v || []).filter(Array.isArray), kills: N(q.k), over: N(q.o), won: N(q.x), hold: N(q.z), id: N(q.i), left: N(q.f), seq: q.q || {} }); S.es = S.ev.length ? N(S.ev[S.ev.length - 1][0]) : S.es || 0; S.wave = S.wave || max(1, S.left); S.sp = S.sp || 1; S.ft = 0;
  S.P = {}; for (const [k, v] of Object.entries(q.p || {})) if (Array.isArray(v)) S.P[k] = { hp: N(v[0]), food: N(v[1]), down: N(v[2]), rev: N(v[3]), kills: N(v[4]) };
  S.E = q.e.slice(0, 60).map(e => ({ i: N(e[0]), k: clamp(N(e[1]) | 0, 0, 4), x: N(e[2]), z: N(e[3]), hp: N(e[4]), mx: N(e[5]) || 1, a: N(e[6]), day: N(e[7]), cd: .5 })); S.B = (q.g || []).slice(0, 30).map(b => ({ i: N(b[0]), k: b[1] ? "turret" : "wall", x: N(b[2]), z: N(b[3]), hp: N(b[4]), a: N(b[5]), f: N(b[6]) })); return S; }
