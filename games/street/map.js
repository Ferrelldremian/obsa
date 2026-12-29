// My Street GP: reads free map tiles (OpenFreeMap, made from OpenStreetMap) into roads, buildings, water and parks, in metres
// Nothing here draws or needs a screen, so node can test it. Tiles are zoom 14: about 2.4 km wide near the equator
const Z = 14, N = 1 << Z, EARTH = 40075016.686;
export const SRC = { tiles: "https://tiles.openfreemap.org/planet", hills: "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" };
export const toX = lon => (lon + 180) / 360, toY = lat => { const s = Math.sin(lat * Math.PI / 180); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };
export const toLon = x => x * 360 - 180, toLat = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI;
export const scaleAt = lat => EARTH * Math.cos(lat * Math.PI / 180);   // metres for one whole map width at this latitude
// ---------- reading a tile (the "vector tile" format is protobuf) ----------
class Pbf {
  constructor(b) { this.b = b; this.p = 0; this.n = b.length; }
  int() { let r = 0, s = 0, b; do { b = this.b[this.p++]; if (s < 28) r |= (b & 127) << s; else r += (b & 127) * Math.pow(2, s); s += 7; } while (b > 127); return r < 0 ? r + 4294967296 : r; }
  each(end, f) { while (this.p < end) { const t = this.int(), k = t >> 3, w = t & 7, q = this.p; if (!f(k, w)) { this.p = q; if (w === 0) this.int(); else if (w === 1) this.p += 8; else if (w === 5) this.p += 4; else { const l = this.int(); this.p += l; } } } }
  sub(f) { const l = this.int(), e = this.p + l; f(e); this.p = e; }
  str() { const l = this.int(), s = UTF.decode(this.b.subarray(this.p, this.p + l)); this.p += l; return s; }
}
const UTF = new TextDecoder(), WANT = new Set(["transportation", "transportation_name", "building", "water", "landcover", "landuse", "park", "poi"]);
export function decode(buf) {
  const P = new Pbf(buf instanceof Uint8Array ? buf : new Uint8Array(buf)), out = {}, dv = new DataView(P.b.buffer, P.b.byteOffset, P.b.byteLength);
  P.each(P.n, (k, w) => {
    if (k !== 3 || w !== 2) return false; P.sub(end => {
      const L = { name: "", keys: [], vals: [], ext: 4096, raw: [] };
      P.each(end, (k, w) => {
        if (k === 1) L.name = P.str(); else if (k === 3) L.keys.push(P.str()); else if (k === 5) L.ext = P.int();
        else if (k === 2) P.sub(e => { L.raw.push([P.p, e]); });
        else if (k === 4) P.sub(e => { let v = null; P.each(e, (k, w) => { if (k === 1) v = P.str(); else if (k === 2) { v = dv.getFloat32(P.p, true); P.p += 4; } else if (k === 3) { v = dv.getFloat64(P.p, true); P.p += 8; } else if (k === 4 || k === 5) v = P.int(); else if (k === 6) { const z = P.int(); v = z % 2 ? -(z + 1) / 2 : z / 2; } else if (k === 7) v = !!P.int(); else return false; return true; }); L.vals.push(v); });
        else return false; return true;
      });
      if (!WANT.has(L.name)) return; const list = out[L.name] = out[L.name] || [], keep = P.p;
      for (const [a, e] of L.raw) { P.p = a; const f = { t: {}, type: 0, g: [] }; P.each(e, (k, w) => { if (k === 2) P.sub(e => { while (P.p < e) { const a = P.int(), b = P.int(); f.t[L.keys[a]] = L.vals[b]; } }); else if (k === 3) f.type = P.int(); else if (k === 4) P.sub(e => { let x = 0, y = 0, cur = null; while (P.p < e) { const c = P.int(), id = c & 7; let n = c >> 3; if (id === 7) { if (cur) cur.push(cur[0], cur[1]); continue; } while (n--) { const u = P.int(), v = P.int(); x += (u >> 1) ^ -(u & 1); y += (v >> 1) ^ -(v & 1); if (id === 1) { cur = []; f.g.push(cur); } cur.push(x * 4096 / L.ext, y * 4096 / L.ext); } } }); else return false; return true; }); list.push(f); }
      P.p = keep;
    }); return true;
  });
  return out;
}
// ---------- getting tiles, kept on the phone so a place you raced opens without internet ----------
const mem = new Map(); let tpl = null, busy = 0; const wait = [];
const slot = async () => { if (busy >= 4) await new Promise(r => wait.push(r)); busy++; }, free = () => { busy--; const r = wait.shift(); if (r) r(); };
const store = () => typeof caches === "undefined" ? null : caches.open("drex-street").catch(() => null);
async function address() { if (tpl) return tpl; try { const j = await (await fetch(SRC.tiles)).json(); tpl = j.tiles[0]; try { localStorage.setItem("drex-street-src", tpl); } catch (e) {} } catch (e) { try { tpl = localStorage.getItem("drex-street-src"); } catch (er) {} if (!tpl) throw new Error("offline"); } return tpl; }
export function tile(x, y) {
  x = ((x % N) + N) % N; const id = x + "/" + y; if (mem.has(id)) return mem.get(id);
  const p = (async () => { const c = await store(), key = "https://drex.street/" + id; let r = c && await c.match(key); if (!r) { const u = (await address()).replace("{z}", Z).replace("{x}", x).replace("{y}", y); await slot(); try { r = await fetch(u); if (!r.ok) throw new Error("tile " + r.status); if (c && r.status === 200) { try { await c.put(key, r.clone()); const ks = await c.keys(); if (ks.length > 90) for (const k of ks.slice(0, ks.length - 90)) await c.delete(k); } catch (e) {} } } finally { free(); } } const b = r.status === 204 ? new ArrayBuffer(0) : await r.arrayBuffer(); return b.byteLength ? decode(b) : {}; })();
  mem.set(id, p); p.catch(() => mem.delete(id)); if (mem.size > 40) mem.delete(mem.keys().next().value); return p;
}
export const tileAt = (lat, lon) => [Math.floor(toX(lon) * N), Math.floor(toY(lat) * N)], TILES = N;
// ---------- everything within `r` metres of a place, in metres: x goes east, z goes south ----------
export const ROADS = { motorway: 14, trunk: 13, primary: 12, secondary: 10.500, tertiary: 9, minor: 7, service: 5, raceway: 12, busway: 8 };
const inside = (p, v) => v >= 0 && v < 4096;
function clip(g) { const out = []; let cur = null; for (let i = 2; i < g.length; i += 2) { let x0 = g[i - 2], y0 = g[i - 1], x1 = g[i], y1 = g[i + 1], a = 0, b = 1, ok = true; const dx = x1 - x0, dy = y1 - y0; for (const [p, q] of [[-dx, x0], [dx, 4096 - x0], [-dy, y0], [dy, 4096 - y0]]) { if (p === 0) { if (q < 0) ok = false; } else { const t = q / p; if (p < 0) a = Math.max(a, t); else b = Math.min(b, t); } } if (!ok || a >= b) { cur = null; continue; } const ax = x0 + dx * a, ay = y0 + dy * a; if (!cur || a > 0) { cur = [ax, ay]; out.push(cur); } cur.push(x0 + dx * b, y0 + dy * b); if (b < 1) cur = null; } return out; }
export async function area(lat, lon, r) {
  const M = scaleAt(lat), X0 = toX(lon), Y0 = toY(lat), d = r / M, x0 = Math.floor((X0 - d) * N), x1 = Math.floor((X0 + d) * N), y0 = Math.floor((Y0 - d) * N), y1 = Math.floor((Y0 + d) * N), jobs = [], A = { lat, lon, M, X0, Y0, r, roads: [], names: [], build: [], green: [], wood: [], water: [], sand: [], town: [], works: [], poi: [] };
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push(tile(x, y).then(t => [x, y, t]));
  for (const [tx, ty, t] of await Promise.all(jobs)) {
    const cx = g => { const o = new Float32Array(g.length); for (let i = 0; i < g.length; i += 2) { o[i] = ((tx + g[i] / 4096) / N - X0) * M; o[i + 1] = ((ty + g[i + 1] / 4096) / N - Y0) * M; } return o; }, near = o => { let a = 1e9, b = -1e9, c = 1e9, e = -1e9; for (let i = 0; i < o.length; i += 2) { a = Math.min(a, o[i]); b = Math.max(b, o[i]); c = Math.min(c, o[i + 1]); e = Math.max(e, o[i + 1]); } return a < r && b > -r && c < r && e > -r; };
    for (const f of t.transportation || []) { if (f.type !== 2 || f.t.indoor) continue; let k = f.t.class; if (!(k in ROADS) || k === "busway" || k === "service" && f.t.service && f.t.service !== "alley") continue; for (const g of f.g) for (const c of clip(g)) { const p = cx(c); if (near(p)) A.roads.push({ p, k, up: f.t.brunnel === "bridge" ? 1 : f.t.brunnel === "tunnel" ? -1 : 0, one: f.t.oneway | 0, ramp: !!f.t.ramp, lay: f.t.layer | 0 }); } }
    for (const f of t.transportation_name || []) { const n = f.t["name:latin"] || f.t.name_en || f.t.name || f.t.ref; if (f.type !== 2 || !n) continue; for (const g of f.g) for (const c of clip(g)) { const p = cx(c); if (near(p)) A.names.push({ p, n: String(n) }); } }
    for (const f of t.building || []) { if (f.type !== 3) continue; let ring = null; for (const g of f.g) { let s = 0, sx = 0, sy = 0; const m = g.length / 2 - 1; if (m < 3) continue; for (let i = 0; i < m; i++) { s += g[i * 2] * g[i * 2 + 3] - g[i * 2 + 2] * g[i * 2 + 1]; sx += g[i * 2]; sy += g[i * 2 + 1]; } if (s <= 0) continue; if (!inside(0, sx / m) || !inside(0, sy / m)) continue; const p = cx(g); if (near(p)) A.build.push({ p, h: +f.t.render_height || 0, y: +f.t.render_min_height || 0 }); } }
    for (const f of t.poi || []) { const n = f.t["name:latin"] || f.t.name_en || f.t.name; if (f.type !== 1 || !n) continue; for (const g of f.g) if (inside(0, g[0]) && inside(0, g[1])) { const p = cx(g.slice(0, 2)); if (Math.abs(p[0]) < r && Math.abs(p[1]) < r) A.poi.push({ x: p[0], z: p[1], n: String(n), k: String(f.t.class || ""), s: String(f.t.subclass || "") }); } }   // shops and such: Compass Survival hides loot there
    const poly = (list, o, ok) => { for (const f of list || []) if (f.type === 3 && ok(f.t)) { const rs = f.g.filter(g => g.length > 7).map(cx); if (rs.length && rs.some(near)) o.push(rs); } };
    poly(t.water, A.water, () => true); poly(t.landcover, A.wood, q => q.class === "wood"); poly(t.landcover, A.green, q => q.class === "grass" || q.class === "farmland" || q.class === "wetland"); poly(t.landcover, A.sand, q => q.class === "sand" || q.class === "rock"); poly(t.park, A.green, () => false); poly(t.landuse, A.green, q => ["pitch", "playground", "cemetery", "stadium", "track", "zoo"].includes(q.class)); poly(t.landuse, A.town, q => ["residential", "suburb", "neighbourhood"].includes(q.class)); poly(t.landuse, A.works, q => ["commercial", "retail", "industrial"].includes(q.class));
  }
  return A;
}
// ---------- heights of the ground, from free elevation pictures ----------
export async function hills(A, box, step, get) {
  const [x0, z0, x1, z1] = box, W = Math.ceil((x1 - x0) / step) + 1, H = Math.ceil((z1 - z0) / step) + 1, z = 13, n = 1 << z, pics = new Map(), raw = new Float32Array(W * H), px = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const X = (A.X0 + (x0 + i * step) / A.M) * n, Y = (A.Y0 + (z0 + j * step) / A.M) * n, id = Math.floor(X) + "/" + Math.floor(Y); if (!pics.has(id)) pics.set(id, get(`${SRC.hills}${z}/${id}.png`)); px.push([id, Math.min(255, (X - Math.floor(X)) * 256 | 0), Math.min(255, (Y - Math.floor(Y)) * 256 | 0)]); }
  for (const [k, p] of pics) pics.set(k, await p); px.forEach(([id, x, y], i) => { const d = pics.get(id), o = (y * 256 + x) * 4; raw[i] = d[o] * 256 + d[o + 1] + d[o + 2] / 256 - 32768; });
  // the heights are taken from space, so tall buildings show up as bumps: take a low value of the neighbourhood, then blur
  const R = Math.max(1, Math.round(90 / step)), low = new Float32Array(W * H), v = []; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { v.length = 0; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const p = Math.min(W - 1, Math.max(0, i + a)), q = Math.min(H - 1, Math.max(0, j + b)); v.push(raw[q * W + p]); } v.sort((a, b) => a - b); low[j * W + i] = v[v.length * .3 | 0]; }
  let src = low; for (let k = 0; k < 4; k++) { const o = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0, c = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= W || q >= H) continue; const w = (a ? 1 : 2) * (b ? 1 : 2); s += src[q * W + p] * w; c += w; } o[j * W + i] = s / c; } src = o; }
  return { x0, z0, step, W, H, d: src };
}
// ---------- finding a place by name ----------
export const PLACES = [["KLCC, Kuala Lumpur", 3.1575, 101.7118], ["Bukit Bintang, Kuala Lumpur", 3.1468, 101.7113], ["Putrajaya", 2.9264, 101.6964], ["George Town, Penang", 5.4177, 100.3380], ["Melaka", 2.1944, 102.2486], ["Johor Bahru", 1.4580, 103.7640], ["Ipoh", 4.5970, 101.0830], ["Kota Kinabalu", 5.9810, 116.0730], ["Kuching", 1.5575, 110.3440], ["Marina Bay, Singapore", 1.2890, 103.8580], ["Bangkok", 13.7460, 100.5340], ["Jakarta", -6.1950, 106.8230], ["Bali, Seminyak", -8.6910, 115.1680], ["Manila", 14.5540, 121.0240], ["Hanoi", 21.0310, 105.8500], ["Hong Kong", 22.2810, 114.1580], ["Taipei", 25.0400, 121.5650], ["Shibuya, Tokyo", 35.6595, 139.7005], ["Akihabara, Tokyo", 35.6990, 139.7720], ["Osaka, Dotonbori", 34.6687, 135.5013], ["Kyoto, Gion", 35.0037, 135.7750], ["Seoul, Gangnam", 37.4980, 127.0276], ["Shanghai", 31.2350, 121.4900], ["Beijing", 39.9150, 116.4100], ["Mumbai", 18.9280, 72.8320], ["Delhi", 28.6315, 77.2167], ["Dubai, Downtown", 25.1970, 55.2760], ["Makkah", 21.4180, 39.8250], ["Madinah", 24.4670, 39.6110], ["Istanbul", 41.0370, 28.9850], ["Cairo", 30.0460, 31.2360], ["Cape Town", -33.9220, 18.4230], ["Lagos", 6.4300, 3.4210], ["Nairobi", -1.2850, 36.8200], ["London, Westminster", 51.5010, -0.1300], ["London, Soho", 51.5130, -0.1330], ["Manchester", 53.4790, -2.2440], ["Edinburgh", 55.9500, -3.1900], ["Dublin", 53.3440, -6.2630], ["Paris, Eiffel Tower", 48.8570, 2.2970], ["Paris, Champs-Elysees", 48.8700, 2.3070], ["Monaco", 43.7370, 7.4240], ["Barcelona", 41.3920, 2.1640], ["Madrid", 40.4200, -3.7010], ["Lisbon", 38.7110, -9.1370], ["Rome, Colosseum", 41.8900, 12.4920], ["Venice, Mestre", 45.4910, 12.2430], ["Milan", 45.4660, 9.1900], ["Zurich", 47.3730, 8.5390], ["Vienna", 48.2050, 16.3690], ["Berlin", 52.5170, 13.3890], ["Munich", 48.1390, 11.5750], ["Amsterdam", 52.3700, 4.8960], ["Brussels", 50.8480, 4.3530], ["Copenhagen", 55.6770, 12.5700], ["Stockholm", 59.3310, 18.0680], ["Oslo", 59.9130, 10.7420], ["Helsinki", 60.1690, 24.9450], ["Prague", 50.0830, 14.4250], ["Budapest", 47.4990, 19.0500], ["Athens", 37.9760, 23.7330], ["New York, Times Square", 40.7580, -73.9855], ["New York, Wall Street", 40.7070, -74.0100], ["Brooklyn", 40.6930, -73.9870], ["Washington DC", 38.8980, -77.0280], ["Chicago", 41.8820, -87.6290], ["Miami Beach", 25.7830, -80.1320], ["Los Angeles, Downtown", 34.0480, -118.2520], ["Hollywood", 34.1010, -118.3310], ["Las Vegas Strip", 36.1130, -115.1710], ["San Francisco, Lombard Street", 37.8020, -122.4190], ["Seattle", 47.6090, -122.3350], ["Toronto", 43.6490, -79.3810], ["Vancouver", 49.2830, -123.1200], ["Mexico City", 19.4330, -99.1420], ["Havana", 23.1380, -82.3580], ["Rio de Janeiro, Copacabana", -22.9690, -43.1860], ["Sao Paulo", -23.5600, -46.6560], ["Buenos Aires", -34.6050, -58.3810], ["Lima", -12.1210, -77.0300], ["Sydney", -33.8690, 151.2080], ["Melbourne", -37.8140, 144.9630], ["Auckland", -36.8490, 174.7640], ["Queenstown", -45.0320, 168.6620], ["Reykjavik", 64.1460, -21.9380]];
const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
let asked = 0;
export async function find(q) {   // only when the person presses Search: never while typing (the free search services ask for that)
  q = q.trim(); const m = q.match(/(-?\d{1,2}\.\d+)\s*[,/ ]\s*(-?\d{1,3}\.\d+)/); if (m && Math.abs(m[1]) < 84) return [{ n: "Your spot", lat: +m[1], lon: +m[2] }];
  const w = plain(q).split(/[\s,]+/).filter(Boolean), own = PLACES.filter(p => w.every(k => plain(p[0]).includes(k))).slice(0, 4).map(p => ({ n: p[0], lat: p[1], lon: p[2] })); let web = null;
  const go = async (u, f) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 7000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw 0; return f(await r.json()); } finally { clearTimeout(t); } };
  try { web = await go(`https://photon.komoot.io/api/?limit=6&q=${encodeURIComponent(q)}`, j => j.features.map(f => { const p = f.properties, [lon, lat] = f.geometry.coordinates; return { n: [...new Set([p.name || p.street, p.city || p.county, p.state, p.country])].filter(Boolean).slice(0, 3).join(", "), lat, lon }; })); }
  catch (e) { try { const d = 1100 - (Date.now() - asked); if (d > 0) await new Promise(r => setTimeout(r, d)); asked = Date.now(); web = await go(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&q=${encodeURIComponent(q)}`, j => j.map(p => ({ n: p.display_name.split(", ").slice(0, 3).join(", "), lat: +p.lat, lon: +p.lon }))); } catch (er) {} }
  const all = own.concat(web || []).filter((p, i, a) => a.findIndex(k => Math.abs(k.lat - p.lat) < .002 && Math.abs(k.lon - p.lon) < .002) === i).slice(0, 7); all.offline = !web; return all;
}
