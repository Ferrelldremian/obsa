// DREX Go: the real streets, buildings, parks and water around you, from OpenStreetMap (free map tiles by openfreemap.org, no key).
// No drawing here. read() turns a map tile into lists of shapes; Tiles() fetches them and near() gives everything round a spot in metres (x east, y north).
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(); else root.GoTiles = make(); })(typeof self !== "undefined" ? self : this, function () {
  const M = 110574, kx = lat => 111320 * Math.cos(lat * Math.PI / 180), Z = 14;
  // ---------- the tile format (Mapbox vector tile, a small protobuf) ----------
  function reader(b) {
    let i = 0; const dv = new DataView(b.buffer, b.byteOffset, b.byteLength), td = new TextDecoder(), v = () => { let r = 0, s = 1, c; do { c = b[i++]; r += (c & 127) * s; s *= 128; } while (c > 127); return r; };
    const each = (end, f) => { while (i < end) { const t = v(), n = Math.floor(t / 8), w = t & 7; if (w === 2) { const e = v() + i; f(n, 2, e); i = e; } else if (w === 0) f(n, 0, v()); else if (w === 5) { f(n, 5, dv.getFloat32(i, true)); i += 4; } else if (w === 1) { f(n, 1, dv.getFloat64(i, true)); i += 8; } else throw Error("not a map tile"); } };
    return { v, each, text: e => { const s = td.decode(b.subarray(i, e)); i = e; return s; }, list: e => { const a = []; while (i < e) a.push(v()); return a; }, len: b.length };
  }
  const zig = n => n % 2 ? -(n + 1) / 2 : n / 2;
  function decode(bytes) { // { layer: [{ t: 1 point, 2 line, 3 area, g: [[x, y, ...]], p: {} }] } with x, y from 0 to 1 across the tile
    const R = reader(bytes), out = {};
    R.each(R.len, (n, w, e) => { if (n !== 3) return; const L = { name: "", keys: [], vals: [], ext: 4096, f: [] };
      R.each(e, (n, w, e) => { if (n === 1) L.name = R.text(e); else if (n === 3) L.keys.push(R.text(e)); else if (n === 5) L.ext = e; else if (n === 4) { let x = null; R.each(e, (n, w, q) => { x = w === 2 ? R.text(q) : n === 6 ? zig(q) : n === 7 ? !!q : q; }); L.vals.push(x); } else if (n === 2) { const f = { t: 0, tags: [], g: [] }; R.each(e, (n, w, q) => { if (n === 2) f.tags = R.list(q); else if (n === 3) f.t = q; else if (n === 4) f.g = R.list(q); }); L.f.push(f); } });
      out[L.name] = L.f.map(f => { const p = {}; for (let i = 0; i + 1 < f.tags.length; i += 2) p[L.keys[f.tags[i]]] = L.vals[f.tags[i + 1]]; const g = []; let x = 0, y = 0, a = null; for (let i = 0; i < f.g.length;) { const c = f.g[i++], op = c & 7; let k = Math.floor(c / 8); if (op === 7) continue; while (k--) { x += zig(f.g[i++]); y += zig(f.g[i++]); if (op === 1) g.push(a = []); a.push(x / L.ext, y / L.ext); } } return { t: f.t, g, p }; }); });
    return out;
  }
  const area = q => { let s = 0; for (let i = 0, n = q.length; i < n; i += 2) { const j = (i + 2) % n; s += q[i] * q[j + 1] - q[j] * q[i + 1]; } return s / 2; };
  const inside = (q, x, y) => { let r = false; for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) if (q[i + 1] > y !== q[j + 1] > y && x < (q[j] - q[i]) * (y - q[i + 1]) / (q[j + 1] - q[i + 1]) + q[i]) r = !r; return r; };
  // cut an area to a box, so a huge field doesn't cost anything
  function clip(q, x0, y0, x1, y1) { for (const [ax, lim, s] of [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]]) { const o = []; for (let i = 0, n = q.length; i < n; i += 2) { const j = (i + 2) % n, a = (q[i + ax] - lim) * s, b = (q[j + ax] - lim) * s; if (a >= 0) o.push(q[i], q[i + 1]); if (a >= 0 !== b >= 0) { const k = a / (a - b); o.push(q[i] + (q[j] - q[i]) * k, q[i + 1] + (q[j + 1] - q[i + 1]) * k); } } q = o; if (q.length < 6) return null; } return q; }
  // what we call things. land: [kind, drawn in this order]
  const LAND = { residential: "town", commercial: "town", retail: "town", industrial: "town", railway: "rail", school: "school", university: "school", college: "school", kindergarten: "school", hospital: "care", military: "keep", cemetery: "quiet", pitch: "pitch", track: "pitch", playground: "play", stadium: "pitch", garages: "town", bus_station: "town", wood: "wood", forest: "wood", grass: "grass", farmland: "farm", sand: "sand", wetland: "grass", rock: "sand", ice: "sand", park: "park" };
  const ORDER = ["town", "care", "keep", "rail", "farm", "school", "grass", "park", "quiet", "wood", "sand", "play", "pitch", "water"], KEEP = { school: 1, care: 1, keep: 1, quiet: 1, rail: 1, water: 1 };   // KEEP: nobody ever appears in these
  const ROAD = { motorway: [15, 5], trunk: [13, 5], primary: [11, 4], secondary: [9.5, 4], tertiary: [8, 3], minor: [6.4, 2], busway: [6, 2], service: [4.2, 1], track: [3, 1], path: [2, 0], pedestrian: [3.6, 0], raceway: [8, 3] };
  function shapes(d) { // one decoded tile as our own lists, still 0 to 1 across the tile
    const o = { land: [], road: [], bld: [], stream: [], spot: [], name: [] }, get = n => d[n] || [];
    const rings = (g, f) => { let cur = null; for (const q of g) { if (q.length < 6) continue; if (area(q) > 0 || !cur) f(cur = [q]); else cur.push(q); } };
    for (const n of ["landcover", "landuse", "park"]) for (const f of get(n)) { const k = LAND[f.p.subclass === "park" ? "park" : f.p.class]; if (f.t === 3 && k && n !== "park") rings(f.g, r => o.land.push({ k, r })); }
    for (const f of get("water")) if (f.t === 3 && f.p.brunnel !== "tunnel") rings(f.g, r => o.land.push({ k: "water", r })); o.land.sort((a, b) => ORDER.indexOf(a.k) - ORDER.indexOf(b.k));
    for (const f of get("transportation")) { const c = String(f.p.class || "").replace("_construction", ""), w = ROAD[c]; if (f.p.brunnel === "tunnel" || f.p.indoor) continue; if (f.t === 2 && w) for (const q of f.g) o.road.push({ q, w: w[0] * (f.p.ramp ? .7 : f.p.oneway && w[1] > 2 ? .82 : 1), k: w[1], one: !!f.p.oneway, up: f.p.brunnel === "bridge" ? 1 : 0 }); else if (f.t === 2 && (c === "rail" || c === "transit")) for (const q of f.g) o.road.push({ q, w: 3, k: -1 }); }
    for (const f of get("building")) if (f.t === 3 && !f.p.hide_3d) rings(f.g, r => o.bld.push({ r, h: +f.p.render_height || 5, b: +f.p.render_min_height || 0 }));
    for (const f of get("waterway")) if (f.t === 2 && f.p.brunnel !== "tunnel") for (const q of f.g) o.stream.push({ q, w: f.p.class === "river" ? 12 : f.p.class === "canal" ? 7 : 3 });
    for (const f of get("transportation_name")) { const n = f.p["name:latin"] || f.p.name; if (f.t === 2 && n) for (const q of f.g) o.name.push({ q, n: String(n).slice(0, 40), k: (ROAD[f.p.class] || [0, 0])[1] }); }
    for (const f of get("poi")) { const n = f.p["name:latin"] || f.p.name; if (f.t === 1 && n && f.g[0]) o.spot.push({ x: f.g[0][0], y: f.g[0][1], n: String(n).slice(0, 34), rank: +f.p.rank || 99, k: f.p.class }); }
    return o;
  }
  const tx = (lon, z) => (lon + 180) / 360 * 2 ** z, ty = (lat, z) => { const r = lat * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 2 ** z; }, lonOf = (x, z) => x / 2 ** z * 360 - 180, latOf = (y, z) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
  // everything within `far` metres of c = [lat, lon] out of these tiles [{ x, y, z, s: shapes }]
  function near(c, tiles, far) {
    const K = kx(c[0]), out = { land: [], road: [], bld: [], stream: [], spot: [], name: [] }, bx = q => { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < q.length; i += 2) { a = Math.min(a, q[i]); b = Math.max(b, q[i]); d = Math.min(d, q[i + 1]); e = Math.max(e, q[i + 1]); } return a < far && b > -far && d < far && e > -far; };
    for (const T of tiles) {
      const la0 = latOf(T.y, T.z), la1 = latOf(T.y + 1, T.z), ax = (lonOf(T.x, T.z) - c[1]) * K, sx = 360 / 2 ** T.z * K, ay = (la0 - c[0]) * M, sy = (la1 - la0) * M, P = q => { const o = new Array(q.length); for (let i = 0; i < q.length; i += 2) { o[i] = ax + q[i] * sx; o[i + 1] = ay + q[i + 1] * sy; } return o; }, x0 = Math.max(-far, ax), x1 = Math.min(far, ax + sx), y0 = Math.max(-far, ay + sy), y1 = Math.min(far, ay);
      if (x0 >= x1 || y0 >= y1) continue; const mine = (x, y) => x >= ax && x < ax + sx && y <= ay && y > ay + sy;
      for (const l of T.s.land) { const r = P(l.r[0]); if (!bx(r)) continue; const a = clip(r, x0, y0, x1, y1); if (a) out.land.push({ k: l.k, r: [a, ...l.r.slice(1).map(q => clip(P(q), x0, y0, x1, y1)).filter(Boolean)] }); }
      for (const l of T.s.bld) { const r = P(l.r[0]); let x = 0, y = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; } x /= r.length / 2; y /= r.length / 2; if (Math.hypot(x, y) < far && (mine(x, y))) out.bld.push({ r: [r, ...l.r.slice(1).map(P)], h: l.h, b: l.b, x, y }); }
      for (const k of ["road", "stream", "name"]) for (const l of T.s[k]) { const q = P(l.q); if (bx(q)) out[k].push({ ...l, q }); }
      for (const l of T.s.spot) { const [x, y] = P([l.x, l.y]); if (Math.hypot(x, y) < far && mine(x, y)) out.spot.push({ ...l, x, y }); }
    }
    out.spot.sort((a, b) => a.rank - b.rank); return out;
  }
  // may somebody appear at x, y? Not on a road, in water, or at a school, hospital, graveyard, base or railway
  function banned(d, x, y) { for (const l of d.land) if (KEEP[l.k] && inside(l.r[0], x, y) && !l.r.slice(1).some(h => inside(h, x, y))) return true; for (const r of d.road) { if (!r.k) continue; const w = r.w / 2 + (r.k < 0 ? 12 : r.k > 1 ? 6 : 2.5), q = r.q; for (let i = 0; i + 3 < q.length; i += 2) { const vx = q[i + 2] - q[i], vy = q[i + 3] - q[i + 1], k = Math.max(0, Math.min(1, ((x - q[i]) * vx + (y - q[i + 1]) * vy) / (vx * vx + vy * vy || 1))); if (Math.hypot(x - q[i] - vx * k, y - q[i + 1] - vy * k) < w) return true; } } return false; }
  function Tiles(get) { // get(url) gives a fetch-like answer; kept so tests can stand in
    get = get || (u => fetch(u)); let url = null, asked = null; const have = new Map();
    const link = () => asked = asked || get("https://tiles.openfreemap.org/planet").then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(j => url = j.tiles[0]).catch(e => { asked = null; throw e; });
    async function one(x, y) { const k = x + "/" + y; if (!have.has(k)) { have.set(k, (async () => { await link(); const r = await get(url.replace("{z}", Z).replace("{x}", x).replace("{y}", y)); if (r.status === 404 || r.status === 204) return { x, y, z: Z, s: shapes({}) }; if (!r.ok) throw Error(r.status); return { x, y, z: Z, s: shapes(decode(new Uint8Array(await r.arrayBuffer()))) }; })().catch(e => { have.delete(k); throw e; })); if (have.size > 12) have.delete(have.keys().next().value); } return have.get(k); }
    return { async around(c, far) { const K = kx(c[0]), a = far / K, b = far / M, x0 = Math.floor(tx(c[1] - a, Z)), x1 = Math.floor(tx(c[1] + a, Z)), y0 = Math.floor(ty(c[0] + b, Z)), y1 = Math.floor(ty(c[0] - b, Z)), W = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) W.push(one(x, y)); return near(c, await Promise.all(W), far); } };
  }
  return { decode, shapes, near, banned, clip, area, inside, Tiles, KEEP, M, kx, tx, ty, latOf, lonOf };
});
