// Runs inside the 3D page (see nav.py): works out where you can walk, how far lifts, stairs and escalators are from each other, and some strolls for the shoppers.
(() => {
  const place = DREX_PLACES[0], N = A.nav(2), { w, h, c } = N, m = place.m / 1000, note = [];
  // only keep floor that joins up with a lift, stairs or an escalator
  N.lev = N.lev.map((a, l) => { const keep = new Uint8Array(w * h), st = []; for (const q of N.nodes) if (q[0] === l) for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const k = (Math.floor(q[2] / c) + j) * w + Math.floor(q[1] / c) + i; if (a[k] && !keep[k] && Math.hypot(i, j) < 4) { keep[k] = 1; st.push(k); } } while (st.length) { const k = st.pop(); for (const v of [k - 1, k + 1, k - w, k + w]) if (v >= 0 && v < w * h && a[v] && !keep[v]) { keep[v] = 1; st.push(v); } } return keep; });
  // floors joined only to themselves (no way to the rest of the building) are left out too
  const packed = { c, w, h, nodes: N.nodes, links: N.links, lev: N.lev.map(DrexRoute.pack) }, R = DrexRoute.make(packed, m);
  const main = R.snap(2, 420, 580).i, start = { l: 2, x: R.mid(main)[0], y: R.mid(main)[1] };
  packed.doors = N.doors.map((D, l) => D.map((d, i) => { const r = place.levels[l].rooms[i], nm = (r[0] || "") + " " + (r[7] || ""); if (d) { const s = R.snap(l, d[0], d[1], 16); if (s && R.find(start, { l, x: d[0], y: d[1] })) { const p = R.mid(s.i); return [Math.round(p[0]), Math.round(p[1])]; } } if (r[0]) note.push(place.levels[l].name + ":" + nm); return 0; }));
  // strolls between shop doors for the pretend shoppers
  let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; const paths = packed.doors.map((D, l) => { const P = D.filter(Boolean), out = [], k = l < 2 ? 12 : 26; for (let t = 0; t < 400 && out.length < k && P.length > 1; t++) { const a = P[rnd() * P.length | 0], b = P[rnd() * P.length | 0], A2 = R.snap(l, ...a), B2 = R.snap(l, ...b); if (a === b) continue; const F = R.field(l, B2.i); if (F[A2.i] >= 1e9) continue; const d = R.metres(F[A2.i]); if (d < 18 || d > 170) continue; out.push(R.trace(l, F, A2.i)); } return out; });
  const near = N.nodes.filter(q => !R.snap(q[0], q[1], q[2], 14)).length;
  return { file: "// Where you can walk in Tamarind Square, made by tools/real3d/nav.py from the 3D model. Run that again after changing the map or the model.\nwindow.DREX_NAV = " + JSON.stringify({ [place.id]: { ...packed, paths } }) + ";\n", note, lost: near, nodes: N.nodes.length, links: N.links.map(q => q[0]).join().slice(0, 300), paths: paths.map(p => p.length) };
})()
