// Magnet Hunt: a magnet pulls the compass away. The gyroscope doesn't care about magnets. So where the two don't agree any more, there's a magnet.
const wrap = d => d - Math.round(d / 360) * 360;
export function nose() { let gy = null, off = null, base = null, sm = 0, max = 0, b0 = null, field = null, bad = 0; const N = { pull: 0, raw: 0, kind: "", ready: 0, seen: 0,
  // the gyroscope's direction in degrees
  gyro(a) { gy = a; }, compass(h, acc) { if (gy === null) return; const o = wrap(h - gy); off = off === null ? o : off + wrap(o - off); bad = acc !== undefined && (acc < 0 || acc > 35) ? 1 : 0; if (N.kind !== "field") { N.kind = "turn"; N.seen++; } },
  // some phones give the real strength, in microtesla. That's even better
  field(x, y, z) { field = Math.hypot(x, y, z); N.kind = "field"; N.seen++; }, zero() { base = off; b0 = field; max = 0; sm = 0; N.pull = 0; N.ready = 1; }, learn(v) { max = v; }, get max() { return max; },
  // every frame. dt in seconds. pull is 0 to 100
  step(dt) { if (!N.ready) return 0; let r = 0; if (N.kind === "field") { r = Math.abs(field - b0) / 1.5; if (r < 5) b0 += (field - b0) * dt * .1; } else if (base !== null) { const d = Math.abs(wrap(off - base)); r = d + (bad ? 12 : 0); if (d < 7) base += wrap(off - base) * dt * .12; } N.raw = r; const full = Math.max(18, Math.min(90, (max || 60) * .85)), v = r < 5 ? 0 : Math.min(1, (r - 5) / (full - 5)); sm += (v - sm) * Math.min(1, dt * 7); return N.pull = sm * 100; } }; return N; }
// the cup trick: the strongest one wins, if it's clearly stronger than the next
export function which(v) { const s = v.map((q, i) => [q, i]).sort((a, b) => b[0] - a[0]); return s[0][0] < 7 ? { i: -1 } : { i: s[0][1], sure: s[0][0] > s[1][0] * 1.6 + 2 }; }
