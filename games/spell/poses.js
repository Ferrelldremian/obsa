// A hand made of 21 points for every sign, worked out from finger joints (same order as the hand tracker). x right, y up, z towards the person it is shown to. Wrist at 0,0,0, about 1 tall
import { byId } from "../hands/signs.js";
const F = [[-.2, .5, .34, .2, .16, 9], [-.055, .54, .38, .22, .17, 2], [.085, .51, .35, .2, .16, -4], [.21, .45, .27, .16, .14, -12]];
export function pose(id) {
  const f = (byId[id] || byId.palm).f, P = [[0, 0, 0]], T = f[0], thumb = T === "1" ? id === "shaka" ? [[-.13, .1, .05], [-.27, .22, .08], [-.41, .32, .08], [-.54, .4, .07]] : id === "thumb" ? [[-.13, .13, .06], [-.29, .25, .08], [-.48, .3, .08], [-.66, .32, .07]] : [[-.13, .1, .05], [-.27, .23, .07], [-.38, .36, .07], [-.47, .48, .06]] : T === "d" ? [[-.13, .13, .06], [-.29, .25, .08], [-.48, .3, .08], [-.66, .32, .07]] : T === "o" ? [[-.13, .1, .07], [-.26, .24, .17], [-.29, .42, .25], [-.25, .55, .3]] : [[-.12, .12, .08], [-.2, .27, .19], [-.1, .38, .28], [.02, .41, .29]]; P.push(...thumb);
  F.forEach(([x, y, a, b, c, tilt], i) => { const up = f[i + 1] === "1", ring = T === "o" && !i, w = -tilt * Math.PI / 180 * (id === "palm" ? 1.5 : id === "two" && i === 1 ? -3 : id === "horns" ? 1.3 : 1), bend = up ? [.06, .1, .12] : ring ? [.75, 1.0, .55] : [1.35, 1.65, 1.1]; let q = [x, y, 0], an = 0; P.push(q); [a, b, c].forEach((l, j) => { an += bend[j]; const r = Math.cos(an) * l; q = [q[0] + Math.sin(w) * r, q[1] + Math.cos(w) * r, q[2] + Math.sin(an) * l]; P.push(q); }); });
  if (T === "o") { const m = [0, 1, 2].map(k => (P[4][k] + P[8][k]) / 2); P[4] = m.map((v, k) => v + (k === 0 ? -.01 : 0)); P[8] = m.map((v, k) => v + (k === 1 ? .03 : 0)); }
  // the hand lies on its side, so the thumb points straight up or straight down
  if (id === "thumb") return P.map(([x, y, z]) => [y - .3, .3 - x, z]);
  if (id === "down") return P.map(([x, y, z]) => [.3 - y, x + .5, z]);
  return P;
}
