// Blackpine: the shape of the county. Heights, roads, what stands where. No drawing, so it can be tested in node
import { HALF, ROADS, RAIL, PLACES, LAKE, WATER } from "./data.js";
export const CELL = 8, N = HALF * 2 / CELL + 1;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const P = new Uint8Array(512); { const r = rng(7), a = Array.from({ length: 256 }, (_, i) => i); for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
const GX = [1, -1, 1, -1, 1, -1, 0, 0], GY = [1, 1, -1, -1, 0, 0, 1, -1];
export function noise(x, y, s = 0) { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, f = t => t * t * t * (t * (t * 6 - 15) + 10), h = (i, j) => { const q = P[P[(X + i + s * 37) & 255] + ((Y + j) & 255)] & 7; return GX[q] * (u - i) + GY[q] * (v - j); }, a = f(u), b = f(v); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; }
// the middle of a road as points 8 studs apart: [x, height, z]
export function line(r) {
  if (r.pts) return r.pts; const p = r.p, n = p.length, raw = [], at = i => r.loop ? p[(i + n) % n] : p[clamp(i, 0, n - 1)], sp = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  for (let i = 0; i < (r.loop ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); for (let s = 0; s < 40; s++) { const t = s / 40; raw.push(r.straight ? [b[0] + (c[0] - b[0]) * t, b[2], b[1] + (c[1] - b[1]) * t] : [sp(a[0], b[0], c[0], d[0], t), sp(a[2], b[2], c[2], d[2], t), sp(a[1], b[1], c[1], d[1], t)]); } }
  const l = at(r.loop ? 0 : n - 1); raw.push([l[0], l[2], l[1]]); const out = [raw[0]]; let need = 8;
  for (let i = 1; i < raw.length; i++) { const a = raw[i - 1], b = raw[i], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); let done = 0; while (L - done >= need) { done += need; const k = done / L; out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); need = 8; } need -= L - done; }
  if (r.loop) { if (Math.hypot(out.at(-1)[0] - out[0][0], out.at(-1)[2] - out[0][2]) < 5) out.pop(); } else out.push(raw.at(-1)); return r.pts = out;
}
export const ground = new Float32Array(N * N), roadD = new Float32Array(N * N).fill(1e6);
export function H(x, z) { const a = clamp((x + HALF) / CELL, 0, N - 1.001), b = clamp((z + HALF) / CELL, 0, N - 1.001), i = a | 0, k = b | 0, u = a - i, v = b - k, q = i * N + k; return (ground[q] * (1 - u) + ground[q + N] * u) * (1 - v) + (ground[q + 1] * (1 - u) + ground[q + N + 1] * u) * v; }
export const offRoad = (x, z) => roadD[clamp(Math.round((x + HALF) / CELL), 0, N - 1) * N + clamp(Math.round((z + HALF) / CELL), 0, N - 1)];
export const inLake = (x, z) => H(x, z) < WATER - .6 && Math.hypot(x - LAKE[0], z - LAKE[1]) < LAKE[2] + 90;
export function shape() {
  const all = [...ROADS, RAIL], C = 33, step = HALF * 2 / (C - 1), net = [], pts = []; for (const r of all) line(r).forEach((p, i) => { if (i % 3 === 0) pts.push(p); });
  for (let a = 0; a < C; a++) { net[a] = []; for (let b = 0; b < C; b++) { const x = -HALF + a * step, z = -HALF + b * step; let s = 0, t = 0; for (const p of pts) { const d = (p[0] - x) ** 2 + (p[2] - z) ** 2 + 400, q = 1 / (d * d); s += p[1] * q; t += q; } net[a][b] = s / t; } }
  const roadY = new Float32Array(N * N);
  for (const r of all) { const ex = r.w / 2 - 20; for (const p of line(r)) { const ci = Math.round((p[0] + HALF) / CELL), ck = Math.round((p[2] + HALF) / CELL); for (let i = Math.max(0, ci - 34); i <= Math.min(N - 1, ci + 34); i++) for (let k = Math.max(0, ck - 34); k <= Math.min(N - 1, ck + 34); k++) { const d = Math.hypot(-HALF + i * CELL - p[0], -HALF + k * CELL - p[2]) - ex, q = i * N + k; if (d < roadD[q]) { roadD[q] = d; roadY[q] = p[1]; } } } }
  const pads = Object.values(PLACES).filter(p => p.r), [lx, lz, lr] = LAKE;
  for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) {
    const x = -HALF + i * CELL, z = -HALF + k * CELL, fa = (x + HALF) / step, fb = (z + HALF) / step, a = Math.min(Math.floor(fa), C - 2), b = Math.min(Math.floor(fb), C - 2), u = smooth(fa - a), v = smooth(fb - b), q = i * N + k, d = roadD[q], r = Math.hypot(x, z);
    let h = (net[a][b] * (1 - u) + net[a + 1][b] * u) * (1 - v) + (net[a][b + 1] * (1 - u) + net[a + 1][b + 1] * u) * v; const far = clamp((d - 30) / 220, 0, 1);
    h += (noise(x / 210, z / 210, 3) * 40 + noise(x / 70, z / 70, 9) * 11 + noise(x / 26, z / 26, 1) * 2.4) * (.12 + .88 * far) + far * 10; h += clamp((-z - 150) / 500, 0, 1) * far * (26 + 46 * Math.abs(noise(x / 160, z / 160, 5)));
    if (r > 1010) { const e = (r - 1010) / 270; h += Math.pow(e, 1.35) * (120 + 190 * (1 - Math.abs(noise(x / 190, z / 190, 2)) * 1.5)) * clamp((d - 26) / 90, 0, 1); }
    const ld = Math.hypot(x - lx, z - lz) + noise(x / 50, z / 50, 7) * 30; if (ld < lr + 70) { const t = smooth((ld - lr) / 70), bed = WATER + 1.5 - 17 * smooth((lr - ld) / 90); h = bed * (1 - t) + h * t; }
    for (const p of pads) { const e = Math.hypot(x - p.x, z - p.z) - p.r; if (e < 60) { const t = smooth(e / 60); h = p.h * (1 - t) + h * t; } }
    if (d < 78) { const t = smooth((d - 26) / 52); h = (roadY[q] - .3) * (1 - t) + h * t; } ground[q] = h;
  }
}
export function near(x, z, only) { let d = 1e9, r = null, i = 0; ROADS.forEach((R, n) => { if (only !== undefined && n !== only) return; const l = line(R); for (let k = 0; k < l.length; k++) { const e = (l[k][0] - x) ** 2 + (l[k][2] - z) ** 2; if (e < d) { d = e; r = n; i = k; } } }); return { d: Math.sqrt(d), r, i }; }
// ---------- solid things: boxes turned on the spot and round posts, sorted into squares so that few are checked ----------
const SQ = 64, grid = new Map(), key = (a, b) => a * 1000 + b; export const solids = [];
export function solid(o) { const r = o.r || Math.hypot(o.w, o.d) / 2; solids.push(o); o.s = Math.sin(o.a || 0); o.c = Math.cos(o.a || 0); for (let a = Math.floor((o.x - r) / SQ); a <= Math.floor((o.x + r) / SQ); a++) for (let b = Math.floor((o.z - r) / SQ); b <= Math.floor((o.z + r) / SQ); b++) { const k = key(a, b); grid.has(k) ? grid.get(k).push(o) : grid.set(k, [o]); } return o; }
export function push(p, r) { // moves p out of everything solid. true if it touched something
  let hit = null; for (let a = Math.floor((p.x - r) / SQ); a <= Math.floor((p.x + r) / SQ); a++) for (let b = Math.floor((p.z - r) / SQ); b <= Math.floor((p.z + r) / SQ); b++) for (const o of grid.get(key(a, b)) || []) {
    const dx = p.x - o.x, dz = p.z - o.z; if (o.off) continue;
    if (o.r) { const d = Math.hypot(dx, dz), m = o.r + r; if (d < m) { const k = d > .01 ? m / d : 0; p.x = o.x + (k ? dx * k : m); p.z = o.z + dz * k; hit = o; } continue; }
    const u = dx * o.c - dz * o.s, v = dx * o.s + dz * o.c, hw = o.w / 2 + r, hd = o.d / 2 + r; if (Math.abs(u) >= hw || Math.abs(v) >= hd) continue; const pu = hw - Math.abs(u), pv = hd - Math.abs(v), nu = pu < pv ? Math.sign(u || 1) * hw : u, nv = pu < pv ? v : Math.sign(v || 1) * hd; p.x = o.x + nu * o.c + nv * o.s; p.z = o.z - nu * o.s + nv * o.c; hit = o;
  } return hit;
}
export function wall(ax, az, bx, bz) { // how far along a line (0 to 1) the first tall solid thing is, 1 if nothing
  let best = 1; const seen = new Set(), L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 32) + 1; for (let i = 0; i <= n; i++) { const t = i / n; for (const o of grid.get(key(Math.floor((ax + (bx - ax) * t) / SQ), Math.floor((az + (bz - az) * t) / SQ))) || []) { if (seen.has(o) || o.low || o.off || o.r) continue; seen.add(o);
    const f = (x, z) => [(x - o.x) * o.c - (z - o.z) * o.s, (x - o.x) * o.s + (z - o.z) * o.c], [u, v] = f(ax, az), [p, q] = f(bx, bz); let a = 0, b = 1, ok = 1; for (const [s, e, h] of [[u, p, o.w / 2], [v, q, o.d / 2]]) { const d = e - s; if (Math.abs(d) < 1e-6) { if (Math.abs(s) > h) ok = 0; } else { let c = (-h - s) / d, g = (h - s) / d; if (c > g) [c, g] = [g, c]; a = Math.max(a, c); b = Math.min(b, g); } } if (ok && a <= b && a < best) best = a; } } return best;
}
// ---------- what grows and lies about. The same for everybody ----------
export function scatter() {
  const r = rng(41), trees = [], rocks = [], nodes = [], clear = (x, z, m) => Object.values(PLACES).every(p => !p.r || Math.hypot(x - p.x, z - p.z) > p.r + m);
  for (let t = 0; t < 30000 && trees.length < 4200; t++) { const x = (r() * 2 - 1) * 1215, z = (r() * 2 - 1) * 1215, d = offRoad(x, z), h = H(x, z); if (d < 30 || h > 330 || h < WATER + 3.5 || !clear(x, z, 8)) continue; if (r() > (noise(x / 130, z / 130, 8) + .3 + (z < -150 ? .2 : 0)) * 1.6) continue; if (Math.abs(H(x + 4, z) - H(x - 4, z)) + Math.abs(H(x, z + 4) - H(x, z - 4)) > 11) continue; trees.push({ x, z, y: h, s: .75 + r() * .8, k: r() < .8 ? 0 : 1, a: r() * 6.3 }); }
  for (let t = 0; t < 1600 && rocks.length < 260; t++) { const x = (r() * 2 - 1) * 1150, z = (r() * 2 - 1) * 1150; if (offRoad(x, z) < 34 || !clear(x, z, 6) || H(x, z) < WATER || z > 0 && r() < .6) continue; rocks.push({ x, z, y: H(x, z), s: 2.5 + r() * 7, a: r() * 6.3 }); }
  const put = (k, n, ok) => { for (let t = 0, c = 0; t < 9000 && c < n; t++) { const x = (r() * 2 - 1) * 1120, z = (r() * 2 - 1) * 1120, d = offRoad(x, z); if (d < 24 || H(x, z) < WATER + 1 || !ok(x, z, d)) continue; nodes.push({ k, x, z, y: H(x, z), a: r() * 6.3 }); c++; } };
  const at = (k, n, p, w, o = {}) => { for (let i = 0; i < n; i++) { const a = r() * 6.3, e = Math.sqrt(r()) * w, x = PLACES[p].x + Math.cos(a) * e, z = PLACES[p].z + Math.sin(a) * e; nodes.push({ k, x, z, y: H(x, z), a: r() * 6.3, ...o }); } }, wild = (x, z, d) => clear(x, z, 4) && d < 190;
  put("wood", 90, wild); put("herb", 90, (x, z, d) => wild(x, z, d) && H(x, z) < 110); put("shroom", 70, (x, z, d) => wild(x, z, d) && noise(x / 130, z / 130, 8) > -.1); put("ore", 46, (x, z, d) => wild(x, z, d) && z < -100); put("scrap", 26, (x, z, d) => d < 70 && clear(x, z, 4));
  at("ore", 12, "quarry", 78); at("scrap", 7, "quarry", 70); at("scrap", 9, "park", 70); at("scrap", 6, "farm", 60); at("wood", 12, "mill", 76); at("scrap", 8, "air", 100); at("wire", 5, "tower", 50); at("wire", 4, "power", 26); at("scrap", 5, "power", 30); at("herb", 6, "camp", 40); at("wood", 4, "camp", 36); at("shroom", 5, "cabin", 60); at("wire", 4, "casino", 84); at("scrap", 6, "prison", 120);
  for (const [x, z] of [[-232, 236], [-246, 262], [-300, 84], [-470, 62], [-556, 240]]) nodes.push({ k: "fish", x, z, y: WATER, a: 0 });
  nodes.forEach((n, i) => { n.id = i; n.t = 0; });
  const boxes = [[-236, 660], [226, 674], [-470, 410], [452, 596], [-720, 380], [-610, 700], [560, 90], [180, -262], [110, -180], [-1060, -400], [60, -960], [-30, -770], [330, 360], [470, 250], [-420, -240], [-520, -130], [880, 760], [760, 900], [-150, 276], [-380, 50], [300, -640], [-560, -560], [820, 60], [-60, 820]].map(([x, z], i) => ({ x, z, y: H(x, z), id: i }));
  return { trees, rocks, nodes, boxes };
}
