// Hand signs: which sign a hand is making, from the 21 points track.js gives. Shared by Spellfists and by Titan in the DREX app.
// id, name, how to make it, which fingers are up (thumb, index, middle, ring, little)
export const SIGNS = [["fist", "Fist", "Close your hand", "00000"], ["one", "Point", "One finger up", "01000"], ["two", "Two", "Two fingers up", "01100"], ["three", "Three", "Three middle fingers up", "01110"], ["horns", "Horns", "First and little finger up", "01001"], ["shaka", "Hang loose", "Thumb and little finger out", "10001"], ["ring", "Ring", "Thumb and first finger touch", "o0111"], ["thumb", "Thumb up", "Only the thumb up", "10000"], ["palm", "Palm", "Open hand, all fingers up", "11111"], ["down", "Thumb down", "Only the thumb, pointing down", "d0000"]];
export const byId = Object.fromEntries(SIGNS.map(([id, n, how, f]) => [id, { id, n, how, f }]));
const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z), ang = (a, b, c, d) => { const x = [b.x - a.x, b.y - a.y, b.z - a.z], y = [d.x - c.x, d.y - c.y, d.z - c.z], k = Math.hypot(...x) * Math.hypot(...y) || 1; return Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1] + x[2] * y[2]) / k))); };
const soft = (x, no, yes) => Math.max(0, Math.min(1, (x - no) / (yes - no)));
// 0 to 1 for every finger: is it stretched out? Both how bent it is and how far the tip has got from the wrist, so a hand tipped towards the camera still counts
export function fingers(p, r) {
  const q = p.map(a => ({ x: a.x * r, y: a.y, z: (a.z || 0) * r * .7 })), size = Math.max(D(q[0], q[9]), D(q[5], q[17]) * 1.25, .001), up = [5, 9, 13, 17].map(m => { const bend = ang(q[m], q[m + 1], q[m + 1], q[m + 3]), reach = D(q[m + 3], q[0]) / D(q[m + 1], q[0]); return soft(bend, 1.45, .55) * .5 + soft(reach, .98, 1.28) * .5; });
  const pinch = D(q[4], q[8]) / size, out = D(q[4], q[17]) / D(q[2], q[17]), away = Math.min(D(q[4], q[6]), D(q[4], q[10]), D(q[4], q[5])) / size, straight = soft(ang(q[1], q[2], q[3], q[4]), 1.2, .5); return { up, pinch, size, thumb: soft(away, .28, .6) * .6 + soft(out, .95, 1.25) * .2 + straight * .2, ty: (q[4].y - q[2].y) / size, q };
}
export function sign(p, r) {
  const f = fingers(p, r), [i, m, k, l] = f.up, t = f.thumb, n = x => 1 - x, S = {}, all = (...x) => Math.min(...x);
  const touch = soft(f.pinch, .5, .27);
  S.ring = all(touch, m, k, l); S.palm = all(i, m, k, l, n(touch)); S.three = all(i, m, k, n(l), n(touch)); S.two = all(i, m, n(k), n(l)); S.one = all(i, n(m), n(k), n(l)); S.horns = all(i, n(m), n(k), l); S.shaka = all(n(i), n(m), n(k), l, .4 + t * .6);
  const shut = all(n(i), n(m), n(k), n(l)); S.fist = all(shut, n(t)); S.thumb = all(shut, t, soft(-f.ty, .1, .4)); S.down = all(shut, t, soft(f.ty, .1, .4));
  let best = "", a = 0, b = 0; for (const s in S) if (S[s] > a) { b = a; a = S[s]; best = s; } else if (S[s] > b) b = S[s];
  return { id: a > .5 && a - b > .06 ? best : "", score: a, size: f.size };
}
// a sign counts once it has been held a moment; passing through a shape on the way to another one doesn't. need: seconds
export function steady(need = .2) { let cur = "", nd = need, since = 0, last = 0, fired = ""; return { get cur() { return cur; }, get full() { return fired === cur ? 1 : 0; }, part: t => cur && fired !== cur ? Math.min(1, (t - since) / nd) : 0, reset() { cur = fired = ""; }, rearm() { fired = ""; since = last; }, feed(id, t, n = need) { nd = n; if (id) { if (id !== cur) { if (t - last > .09 || !cur || id === this.next) { cur = id; since = t; fired = ""; this.next = ""; } else this.next = id; } else this.next = ""; if (id === cur) last = t; } else if (t - last > .28) { cur = fired = ""; } if (cur && fired !== cur && id === cur && t - since >= n) { fired = cur; return cur; } return ""; } }; }
// the sign as a picture: a mitten of rounded fingers, up or folded
export function picture(id, fill = "currentColor", line = "var(--pl,transparent)") {   // --pl: the colour behind the picture, so the fingers are drawn apart
  const f = (byId[id] || byId.fist).f, down = f[0] === "d", ring = f[0] === "o", L = [[29, 40, 12], [44, 35, 12.500], [59, 37, 12], [73, 43, 11]], top = [13, 5, 9, 21]; let s = "";
  s += `<path d="M24 58q0-10 10-10h36q10 0 10 10v14q0 20-18 20H44Q24 92 24 72z"/>`; L.forEach(([x, y, w], i) => { const up = f[i + 1] === "1"; if (ring && !i) return; s += up ? `<rect x="${x - w / 2}" y="${top[i]}" width="${w}" height="${62 - top[i]}" rx="${w / 2}"${i === 0 ? ` transform="rotate(-6 ${x} 60)"` : i === 3 ? ` transform="rotate(9 ${x} 60)"` : ""}/>` : `<rect x="${x - w / 2 - .5}" y="${y + 2}" width="${w + 1}" height="26" rx="${w / 2}"/>`; });
  s += ring ? `<path d="M33 62Q31 38 17 37Q5 38 7 51Q10 66 31 80" fill="none" style="stroke:${fill}" stroke-width="11" stroke-linecap="round"/>` : f[0] === "1" ? `<rect x="2" y="55" width="40" height="13" rx="6.500" transform="rotate(${f === "10000" ? 62 : 38} 34 66)"/>` : `<rect x="26" y="63" width="34" height="12" rx="6" transform="rotate(-8 40 68)"/>`;
  const g = f === "10000" || down ? `<g transform="rotate(${down ? -90 : 90} 50 52)">${`<path d="M26 56q0-10 10-10h34q10 0 10 10v16q0 18-18 18H44Q26 90 26 72z"/>` + [29, 44, 59, 73].map(x => `<rect x="${x - 6}" y="38" width="13" height="28" rx="6.500"/>`).join("") + `<rect x="${down ? 60 : -8}" y="58" width="48" height="14" rx="7"${down ? ' transform="rotate(0)"' : ""}/>`}</g>` : `<g${f === "00000" ? ' transform="translate(-14 -30) scale(1.280)"' : ""}>${s}</g>`;
  return `<svg class="hs" viewBox="-6 0 112 98" fill="${fill}" style="stroke:${line}" stroke-width="3.500" stroke-linejoin="round" aria-hidden="true">${g}</svg>`;
}
