// Palma Sands: turns free OpenStreetMap data into one town in metres (x east, z south). No drawing here, so node can test it.
import { area, toX, toY, toLon, toLat, scaleAt, ROADS } from "../street/map.js";
export const START = [2.88534, 101.61531], IS = /\bpalma\b/i;   // the middle of Gamuda Cove (Wikipedia); the streets named Palma are looked up around it
const WIDE = { ...ROADS, motorway_link: 8, trunk_link: 7, primary_link: 7, secondary_link: 7, tertiary_link: 7, residential: 7, unclassified: 7, living_street: 6, road: 6, footway: 2, path: 1.8, cycleway: 2.5, pedestrian: 4, steps: 2, track: 3, construction: 6 };
export const FOOT = new Set(["footway", "path", "cycleway", "pedestrian", "steps", "track"]);
const len = p => { let s = 0; for (let i = 2; i < p.length; i += 2) s += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); return s; };
export const mid = p => { let h = len(p) / 2; for (let i = 2; i < p.length; i += 2) { const d = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); if (h <= d && d) { const t = h / d; return [p[i - 2] + (p[i] - p[i - 2]) * t, p[i - 1] + (p[i + 1] - p[i - 1]) * t]; } h -= d; } return [p[0], p[1]]; };
export const geo = (T, x, z) => [toLat(T.Y0 + z / T.M), toLon(T.X0 + x / T.M)], metres = (T, lat, lon) => [(toX(lon) - T.X0) * T.M, (toY(lat) - T.Y0) * T.M];
export const centre = p => { let x = 0, z = 0, n = p.length / 2; for (let i = 0; i < p.length; i += 2) { x += p[i]; z += p[i + 1]; } return [x / n, z / n]; };
export const toSeg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, q = dx * dx + dz * dz, t = q ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / q)) : 0, px = ax + dx * t, pz = az + dz * t; return [Math.hypot(x - px, z - pz), px, pz]; };
export const toLine = (x, z, p) => { let b = [1e9, 0, 0]; for (let i = 2; i < p.length; i += 2) { const d = toSeg(x, z, p[i - 2], p[i - 1], p[i], p[i + 1]); if (d[0] < b[0]) b = d; } return b; };
const inRing = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > z !== r[j + 1] > z && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
const blank = (lat, lon, src) => ({ lat, lon, X0: toX(lon), Y0: toY(lat), M: scaleAt(lat), src, roads: [], names: [], build: [], guess: [], green: [], wood: [], water: [], sand: [], pitch: [], play: [], pool: [], park: [], poi: [], trees: [], lamps: [], bench: [], gates: [], stops: [], homes: [], streets: [], found: false });

// ---------- first picture: the small map tiles ----------
export async function fromTiles(get = area) {
  const S = await get(START[0], START[1], 2600), own = S.names.filter(n => IS.test(n.n)); let lat = START[0], lon = START[1];
  if (own.length) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const n of own) for (let i = 0; i < n.p.length; i += 2) { a = Math.min(a, n.p[i]); b = Math.max(b, n.p[i]); c = Math.min(c, n.p[i + 1]); d = Math.max(d, n.p[i + 1]); } lat = toLat(S.Y0 + (c + d) / 2 / S.M); lon = toLon(S.X0 + (a + b) / 2 / S.M); }
  const A = await get(lat, lon, 1500), T = blank(lat, lon, "tiles");
  T.roads = A.roads.map(r => ({ p: r.p, k: r.k, w: WIDE[r.k] || 6, up: r.up, one: r.one })); T.names = A.names;
  T.build = A.build.map(b => ({ p: b.p, h: b.h, y: b.y })); for (const k of ["green", "wood", "water", "sand"]) T[k] = A[k]; T.poi = A.poi.map(p => ({ x: p.x, z: p.z, n: p.n, k: p.s || p.k }));
  return finish(T);
}
// ---------- second picture: everything OpenStreetMap knows here, asked once and then kept on the phone ----------
export const question = (lat, lon, r = 1500) => { const a = r / 110574, b = r / (111320 * Math.cos(lat * Math.PI / 180)), box = [lat - a, lon - b, lat + a, lon + b].map(v => v.toFixed(5)).join(","); return `[out:json][timeout:40][bbox:${box}];(way[highway];way[building];wr[leisure];wr[natural~"water|wood|sand|scrub|wetland|grassland|tree_row"];wr[landuse~"grass|forest|recreation_ground|village_green|meadow"];nwr[amenity];nwr[shop];nwr[tourism];nwr[office];node[leisure];node[barrier~"gate|lift_gate|guard|entrance"];node[highway~"traffic_signals|crossing|bus_stop|street_lamp"];node[natural=tree];node["addr:housenumber"];);out geom;`; };
const join = ways => { const out = [], L = ways.map(w => w.slice()); while (L.length) { let c = L.shift(), go = true; while (go && (c[0] !== c[c.length - 2] || c[1] !== c[c.length - 1])) { go = false; for (let i = 0; i < L.length; i++) { const q = L[i], e = [c[c.length - 2], c[c.length - 1]]; let n = null; if (q[0] === e[0] && q[1] === e[1]) n = q; else if (q[q.length - 2] === e[0] && q[q.length - 1] === e[1]) { n = []; for (let j = q.length - 2; j >= 0; j -= 2) n.push(q[j], q[j + 1]); } if (n) { c = c.concat(n.slice(2)); L.splice(i, 1); go = true; break; } } } if (c.length > 7) out.push(c); } return out; };
export function fromOsm(j, lat, lon) {
  const T = blank(lat, lon, "osm"), line = g => { const o = []; for (const q of g) if (q) o.push(...metres(T, q.lat, q.lon)); return o; }, shut = p => p.length > 7 && p[0] === p[p.length - 2] && p[1] === p[p.length - 1]; T.date = (j.osm3s || {}).timestamp_osm_base || "";
  for (const e of j.elements || []) {
    const t = e.tags || {}, n = t["name:en"] || t.name || ""; let rings = null, p = null, at = null;
    if (e.type === "node") at = metres(T, e.lat, e.lon);
    else if (e.type === "way" && e.geometry) { p = line(e.geometry); if (p.length < 4) continue; if (shut(p)) rings = [p]; }
    else if (e.type === "relation" && e.members) { const m = r => join(e.members.filter(q => q.geometry && (q.role || "outer") === r).map(q => line(q.geometry))); const o = m("outer"); if (o.length) rings = [...o, ...m("inner")]; }
    if (!at && !rings && !p) continue; const c = at || centre(rings ? rings[0] : p);
    if (p && t.highway && !(t.area === "yes")) { const k = t.highway; if (k === "proposed" || !(k in WIDE)) continue; T.roads.push({ p, k, w: +t.width || WIDE[k], up: t.bridge && t.bridge !== "no" ? 1 : t.tunnel && t.tunnel !== "no" ? -1 : 0, one: t.oneway === "yes" ? 1 : 0, sp: t.maxspeed || "", lanes: t.lanes || "", top: t.surface || "", n }); if (n) T.names.push({ p, n }); continue; }
    if (t.building && rings) { const lv = parseFloat(t["building:levels"]); T.build.push({ p: rings[0], h: parseFloat(t.height) || (lv ? lv * 3.3 + .8 : 0), y: 0, n, no: t["addr:housenumber"] || "", st: t["addr:street"] || "", k: t.building }); }
    else if (rings) { const L = t.leisure, N = t.natural, U = t.landuse; if (N === "water") T.water.push(rings); else if (L === "swimming_pool") T.pool.push(rings); else if (L === "playground") T.play.push(rings); else if (L === "pitch" || L === "track") T.pitch.push(rings); else if (L === "park" || L === "garden" || U === "recreation_ground" || U === "village_green") T.park.push(rings); else if (N === "wood" || U === "forest" || N === "scrub") T.wood.push(rings); else if (N === "sand") T.sand.push(rings); else if (N === "wetland" || N === "grassland" || U === "grass" || U === "meadow" || L === "nature_reserve") T.green.push(rings); }
    if (at && t.natural === "tree") T.trees.push(at); else if (at && t.highway === "street_lamp") T.lamps.push(at); else if (at && t.amenity === "bench") T.bench.push(at); else if (at && t.barrier) T.gates.push(at); else if (at && t.highway === "bus_stop") { T.stops.push(at); T.poi.push({ x: c[0], z: c[1], n: n || "Bus stop", k: "bus_stop", h: "" }); }
    else if (at && t["addr:housenumber"] && !n) T.homes.push([...at, t["addr:housenumber"]]);
    const kind = t.shop ? t.shop === "yes" ? "shop" : t.shop : t.amenity || t.leisure || t.tourism || t.office || ""; if (kind && kind !== "bench" && kind !== "parking_space" && (n || ["playground", "pitch", "toilets", "parking", "swimming_pool", "place_of_worship", "charging_station", "fitness_station"].includes(kind)) && t.highway !== "bus_stop") T.poi.push({ x: c[0], z: c[1], n: n || kind.replace(/_/g, " ").replace(/^./, m => m.toUpperCase()), k: kind, h: t.opening_hours || "", tel: t.phone || t["contact:phone"] || "", sport: t.sport || "" });
  }
  return finish(T);
}
// ---------- what both pictures share: the list of streets, and plain houses where nobody has drawn the real ones ----------
const num = s => +(s.match(/\d+/) || [0])[0];
function finish(T) {
  const by = new Map(); for (const q of T.names) { if (q.p.length < 4) continue; const s = by.get(q.n) || { n: q.n, l: 0, lines: [], own: IS.test(q.n) }; s.l += len(q.p); s.lines.push(q.p); by.set(q.n, s); }
  T.streets = [...by.values()].map(s => ({ ...s, at: mid(s.lines.reduce((a, b) => len(a) > len(b) ? a : b)) })).sort((a, b) => b.own - a.own || a.n.replace(/\d+.*/, "").localeCompare(b.n.replace(/\d+.*/, "")) || num(a.n) - num(b.n) || a.n.localeCompare(b.n));
  const own = T.streets.filter(s => s.own && !/^persiaran/i.test(s.n)); T.found = own.length > 0; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const s of own) for (const p of s.lines) for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); c = Math.min(c, p[i + 1]); d = Math.max(d, p[i + 1]); } T.box = T.found ? [a, c, b, d] : [-600, -600, 600, 600];
  for (const r of T.roads) { if (r.own != null) continue; r.own = r.n ? IS.test(r.n) : false; if (!r.n && T.src === "tiles") { const m = mid(r.p); r.own = own.some(s => s.lines.some(l => toLine(m[0], m[1], l)[0] < 2)); } }
  T.build.forEach(q => { const m = centre(q.p); q.c = m; q.own = T.found && m[0] > a - 45 && m[0] < b + 45 && m[1] > c - 45 && m[1] < d + 45 && own.some(s => s.lines.some(l => toLine(m[0], m[1], l)[0] < 32)); });
  if (T.found) guess(T, own); return T;
}
function guess(T, own) {
  const G = 20, grid = new Map(), key = (x, z) => Math.floor(x / G) + "," + Math.floor(z / G), put = (x, z, q) => { const k = key(x, z); (grid.get(k) || grid.set(k, []).get(k)).push(q); }, around = (x, z) => { const o = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) o.push(...(grid.get(key(x + i * G, z + j * G)) || [])); return o; };
  const cars = T.roads.filter(r => !FOOT.has(r.k)), wet = [...T.water, ...T.park, ...T.play, ...T.pitch, ...T.pool], sq = []; for (const b of T.build) put(b.c[0], b.c[1], [b.c[0], b.c[1], 0]);
  for (const s of own) {
    const real = T.build.filter(b => s.lines.some(l => toLine(b.c[0], b.c[1], l)[0] < 30)).reduce((n, b) => { let w = 0; for (let i = 2; i < b.p.length; i += 2) w += Math.hypot(b.p[i] - b.p[i - 2], b.p[i + 1] - b.p[i - 1]); return n + Math.max(1, (w - 26) / 2 / 6.7); }, 0); s.real = real > s.l / 6.7 * .3; if (s.real) continue;
    for (const l of s.lines) for (const side of [-1, 1]) { let u = 0; for (let i = 2; i < l.length; i += 2) {
      const ax = l[i - 2], az = l[i - 1], L = Math.hypot(l[i] - ax, l[i + 1] - az); if (L < 7) continue; const dx = (l[i] - ax) / L, dz = (l[i + 1] - az) / L, nx = -dz * side, nz = dx * side, off = 3.5 + 1.8 + 5.5 + 5.6;
      for (let t = 3.4; t < L - 3.3; t += 6.7) { if (++u % 15 === 0) continue; const x = ax + dx * t + nx * off, z = az + dz * t + nz * off; if (cars.some(r => toLine(x, z, r.p)[0] < 10.5) || wet.some(w => inRing(x, z, w[0]))) continue; if (around(x, z).some(q => { const ex = Math.abs((x - q[0]) * dx + (z - q[1]) * dz), ez = Math.abs((x - q[0]) * nx + (z - q[1]) * nz); return ex < (q[2] === s ? 6 : q[2] ? 9 : 6.5) && ez < 11; })) continue;
        put(x, z, [x, z, s]); const c = (p, q) => [x + dx * p + nx * q, z + dz * p + nz * q]; sq.push({ p: [...c(-3.35, -5.6), ...c(3.35, -5.6), ...c(3.35, 5.6), ...c(-3.35, 5.6), ...c(-3.35, -5.6)], c: [x, z], f: [-nx, -nz], h: 7.2, own: true, g: 1 }); } } }
  }
  T.guess = sq;
}
// ---------- what is at this spot ----------
export function what(T, x, z, r = 40) {
  let poi = null, pd = Math.min(r, 25), st = null, sd = r, b = null; for (const p of T.poi) { const d = Math.hypot(p.x - x, p.z - z); if (d < pd) { pd = d; poi = p; } } for (const s of T.streets) for (const l of s.lines) { const d = toLine(x, z, l)[0]; if (d < sd) { sd = d; st = s; } } for (const q of T.build) if (Math.hypot(q.c[0] - x, q.c[1] - z) < 150 && inRing(x, z, q.p)) b = q;
  return { poi, st, sd, b, g: T.guess.find(q => inRing(x, z, q.p)), rd: st && T.roads.find(q => q.n === st.n && (q.sp || q.lanes)) };
}
// ---------- the shortest walk along streets and paths ----------
const SKIP = new Set(["motorway", "motorway_link", "trunk", "trunk_link", "construction"]);
export function paths(T) {
  if (T.net) return T.net; const L = T.roads.filter(r => !SKIP.has(r.k)).map(r => Array.from(r.p)), G = 30, grid = new Map(), cell = (x, z) => Math.floor(x / G) + "," + Math.floor(z / G);
  L.forEach((p, i) => { for (let j = 2; j < p.length; j += 2) { const n = Math.ceil(Math.hypot(p[j] - p[j - 2], p[j + 1] - p[j - 1]) / 15) || 1; let old = ""; for (let k = 0; k <= n; k++) { const c = cell(p[j - 2] + (p[j] - p[j - 2]) * k / n, p[j - 1] + (p[j + 1] - p[j - 1]) * k / n); if (c !== old) (grid.get(c) || grid.set(c, new Set()).get(c)).add(i * 1e5 + j); old = c; } } });
  const near = (x, z) => { const o = new Set(), a = Math.floor(x / G), b = Math.floor(z / G); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of grid.get(a + i + "," + (b + j)) || []) o.add(q); return o; }, cuts = new Map();
  // a line that ends on another one is joined to it there, even when the map has no corner at that spot
  L.forEach((p, i) => { for (const e of [0, p.length - 2]) for (const q of near(p[e], p[e + 1])) { const k = Math.floor(q / 1e5), j = q % 1e5; if (k === i) continue; const o = L[k], d = toSeg(p[e], p[e + 1], o[j - 2], o[j - 1], o[j], o[j + 1]); if (d[0] < 2.5) (cuts.get(q) || cuts.set(q, []).get(q)).push([p[e], p[e + 1], Math.hypot(d[1] - o[j - 2], d[2] - o[j - 1])]); } });
  const N = [], at = new Map(), E = [], id = (x, z) => { const k = Math.round(x * 2) + "," + Math.round(z * 2); let i = at.get(k); if (i == null) { at.set(k, i = N.length); N.push([x, z]); E.push([]); } return i; };
  L.forEach((p, i) => { let a = id(p[0], p[1]); const go = b => { if (a !== b) { const d = Math.hypot(N[a][0] - N[b][0], N[a][1] - N[b][1]); E[a].push([b, d]); E[b].push([a, d]); } a = b; }; for (let j = 2; j < p.length; j += 2) { for (const c of (cuts.get(i * 1e5 + j) || []).sort((q, r) => q[2] - r[2])) go(id(c[0], c[1])); go(id(p[j], p[j + 1])); } });
  return T.net = { N, E };
}
export function walk(T, a, b) {
  const { N, E } = paths(T); if (!N.length) return null; const seg = (x, z) => { let m = [1e9]; E.forEach((l, i) => { for (const [j] of l) if (j > i) { const d = toSeg(x, z, N[i][0], N[i][1], N[j][0], N[j][1]); if (d[0] < m[0]) m = [d[0], d[1], d[2], i, j]; } }); return m; }, s = seg(...a), t = seg(...b); if (s[0] > 250 || t[0] > 250) return null;
  const D = new Float64Array(N.length).fill(1e12), P = new Int32Array(N.length).fill(-1), H = [], push = (d, i) => { H.push([d, i]); let k = H.length - 1; while (k) { const q = k - 1 >> 1; if (H[q][0] <= H[k][0]) break; [H[q], H[k]] = [H[k], H[q]]; k = q; } }, pop = () => { const r = H[0], e = H.pop(); if (H.length) { H[0] = e; let k = 0; for (;;) { let m = k; for (const c of [2 * k + 1, 2 * k + 2]) if (c < H.length && H[c][0] < H[m][0]) m = c; if (m === k) break; [H[m], H[k]] = [H[k], H[m]]; k = m; } } return r; }, dd = (i, q) => Math.hypot(N[i][0] - q[1], N[i][1] - q[2]);
  for (const i of [s[3], s[4]]) { const d = dd(i, s); if (d < D[i]) { D[i] = d; push(d, i); } } while (H.length) { const [d, i] = pop(); if (d > D[i]) continue; for (const [j, w] of E[i]) if (d + w < D[j]) { D[j] = d + w; P[j] = i; push(D[j], j); } }
  const same = s[3] === t[3] && s[4] === t[4], flat = Math.hypot(s[1] - t[1], s[2] - t[2]); let e = t[3], m = D[t[3]] + dd(t[3], t); if (D[t[4]] + dd(t[4], t) < m) { e = t[4]; m = D[t[4]] + dd(t[4], t); } if (same && flat <= m) return { m: flat, p: [s[1], s[2], t[1], t[2]] }; if (m > 1e11) return null;
  const o = [t[1], t[2]]; for (let i = e; i >= 0; i = P[i]) o.unshift(N[i][0], N[i][1]); o.unshift(s[1], s[2]); return { m, p: o };
}
