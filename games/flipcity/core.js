// Flip City: the rules, without drawing. The city is a box of four streets. u is where you are round the inside of the box (0 to 56, 14 for each street), z is how far you've come
export const S = 14, U = 56, LANE = S / 3, R = 7, { floor, abs, min, max, sin, cos, PI } = Math, clamp = (v, a, b) => max(a, min(b, v)), mod = (a, n) => ((a % n) + n) % n;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const near = (a, b) => { let d = mod(a - b, U); return d > U / 2 ? d - U : d; };   // the short way round, from b to a
export const laneU = i => (mod(i, 12) + .5) * LANE;
// a point u round the box at height h above the road: x, y and which way is up. The corners are rounded so a car can drive round them
const C = 2.2; export function at(u, h = 0) { u = mod(u, U); const w = floor(u / S), q = u - w * S - R; let x, y, a; if (abs(q) <= R - C) { x = q; y = -R; a = 0; } else { const s = Math.sign(q), k = (abs(q) - (R - C)) / C * PI / 4; x = s * (R - C + C * sin(k)); y = -R + C - C * cos(k); a = s * k; } const ux = -sin(a), uy = cos(a); x += ux * h; y += uy * h; const t = w * PI / 2, c = cos(t), n = sin(t); return { x: x * c - y * n, y: x * n + y * c, a: a + t }; }
export const speedAt = z => min(62, 26 + z / 95);
// the city ahead, made row by row. The way through is planned first, then everything else is filled in
export function city(seed) { const r = rng(seed); let z = 90, lane = 1, n = 0, calm = 0; const rows = [];
  const next = () => { const v = speedAt(z), T = max(.62, 1.25 - z / 9000), row = { z, n, c: Array(12).fill(0), hole: [0, 0, 0, 0], coin: [], up: null }, w = floor(lane / 3); let to = lane, k = r();
    if (n < 3) to = lane; else if (k < .16 && z > 500) to = mod(lane + 6, 12); else if (k < .58) to = mod((w + (r() < .5 ? 1 : 3)) * 3 + floor(r() * 3), 12); else to = w * 3 + floor(r() * 3);
    const tw = floor(to / 3), full = clamp(.3 + z / 9000, .3, .78); if (n >= 3) for (let i = 0; i < 12; i++) if (i !== to && r() < full) row.c[i] = r() < .55 ? 1 : 2;   // 1: something low, 2: a tower
    if (tw !== w && n > 4) { if (r() < .62) row.hole[w] = 1; else for (let i = 0; i < 3; i++) row.c[w * 3 + i] = i === 1 || r() < .7 ? 2 : 1; } for (let i = 0; i < 4; i++) if (i !== tw && !row.hole[i] && n > 6 && r() < clamp(z / 12000, .05, .3)) row.hole[i] = 1;
    for (let i = 0; i < 12; i++) if (row.hole[floor(i / 3)]) row.c[i] = 0; row.to = to; row.from = lane; row.T = T; row.c[to] = 0;
    // coins lead the way, a heart or a rocket now and then
    if (n > 0 && r() < .72) { const l = v * T, d = near(laneU(to), laneU(lane)), over = abs(d) > 27; for (let i = 1; i < 6; i++) { const q = i / 6, e = q * q * (3 - 2 * q); row.coin.push({ z: z - l * (1 - q) * .8, u: over ? laneU(q < .5 ? lane : to) : mod(laneU(lane) + d * e, U), got: 0 }); } } if (n % 23 === 17) row.up = { k: r() < .5 ? "heart" : "rocket", z: z + 9, u: laneU(to), got: 0 };
    lane = to; n++; z += max(24, v * T * (calm-- > 0 ? 1.5 : 1)); if (n % 14 === 0) calm = 2; rows.push(row); return row; };
  return { rows, upto(d) { while (z < d) next(); return rows; } }; }
export const HOLE = 13, LOW = 4.4, TALL = 6;
export function start(seed = 1, o = {}) { return { t: 0, z: 0, u: laneU(1), go: laneU(1), v: 0, hearts: 3, coins: 0, safe: 0, rocket: 0, jump: null, over: 0, ev: [], town: city(seed), k: o.k || 1, streak: 0, wall: 0 }; }
export const score = G => floor(G.z) + G.coins * 10;
// go: where round the box the finger or the phone wants the car. flip: fall to the other side
export function flip(G) { if (G.jump || G.over) return false; G.jump = { t: 0, from: G.u, to: mod(G.u + U / 2, U), T: .42 }; G.go = G.jump.to; G.ev.push(["flip"]); return true; }
export function tick(G, dt) { if (G.over) return; G.t += dt; G.safe = max(0, G.safe - dt); G.rocket = max(0, G.rocket - dt); const want = speedAt(G.z) * (G.rocket > 0 ? 1.55 : 1) * G.k; G.v += (want - G.v) * min(1, dt * 2.2); const z0 = G.z; G.z += G.v * dt;
  if (G.jump) { const j = G.jump; j.t += dt / j.T; if (j.t >= 1) { G.u = j.to; G.jump = null; G.ev.push(["land"]); } } else { const d = near(G.go, G.u), m = 46 * dt; G.lean = clamp(d, -m, m) / dt; G.u = mod(G.u + clamp(d * min(1, dt * 15), -m, m), U); }
  const w = floor(G.u / S); if (w !== G.wall) { G.wall = w; G.ev.push(["wall", w]); }
  for (const r of G.town.upto(G.z + 330)) { if (r.z + 20 < z0 || r.z - 60 > G.z) continue; const air = !!G.jump;
    for (const c of r.coin) if (!c.got && abs(c.z - G.z) < 2.4 && abs(near(c.u, G.u)) < 2.5) { c.got = 1; G.coins++; G.streak++; G.ev.push(["coin", G.streak]); } else if (!c.got && c.z < G.z - 3) { c.got = 2; G.streak = 0; }
    if (r.up && !r.up.got && abs(r.up.z - G.z) < 3 && abs(near(r.up.u, G.u)) < 2.9) { r.up.got = 1; if (r.up.k === "heart") G.hearts = min(5, G.hearts + 1); else { G.rocket = 3.2; G.safe = max(G.safe, 3.9); } G.ev.push([r.up.k]); }
    if (air || G.safe > 0) continue; let hit = 0; const wl = floor(G.u / S); if (r.hole[wl] && G.z > r.z - 1 && G.z < r.z + HOLE - 2.4) hit = 2;
    if (!hit) for (let i = 0; i < 12; i++) if (r.c[i]) { const L = r.c[i] > 1 ? TALL : LOW; if (G.z + 2 > r.z && G.z - 2 < r.z + (r.c[i] > 1 ? 3 : L) && abs(near(laneU(i), G.u)) < LANE / 2 + .55) { hit = 1; break; } }
    if (hit) { G.hearts--; G.safe = 1.7; G.streak = 0; G.v *= hit > 1 ? .5 : .35; G.ev.push([hit > 1 ? "fall" : "crash"]); if (G.hearts <= 0) { G.over = 1; G.ev.push(["over"]); } return; } }
  while (G.town.rows.length && G.town.rows[0].z < G.z - 60) G.town.rows.shift(); }
