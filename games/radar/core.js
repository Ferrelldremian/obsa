// Two-Phone Radar: one knock, heard by two phones. Squares 0 to 8, row by row. No screen and no microphone in here
import { learn, where, check } from "../tablemoles/core.js"; export { learn, where, check };
export const NEAR = .2, { max, min, abs, floor, log, random } = Math;
// both fingerprints in one, and who heard it louder (that counts six times, because it says so much)
export const both = (a, b) => a.f.concat(b.f, Array(6).fill(log(a.l / b.l) * 1.2));
// two lists of knocks { t, l, f }. Gives back the pairs that belong together, and the lonely ones that are too old
export function pairs() { let A = [], B = []; return { a(k) { A.push(k); }, b(k) { B.push(k); }, get(now) { const out = []; for (const a of A.slice()) { const b = B.filter(q => abs(q.t - a.t) < NEAR).sort((p, q) => abs(p.t - a.t) - abs(q.t - a.t))[0]; if (b) { out.push({ t: a.t, f: both(a, b), dt: b.t - a.t }); A = A.filter(q => q !== a); B = B.filter(q => q !== b); } } let lone = 0; const old = q => { if (now - q.t > 1.3) { lone++; return false; } return true; }; A = A.filter(old); B = B.filter(old); return { out, lone }; }, clear() { A = []; B = []; } }; }
// which square, when some are more likely than others
export function guess(M, f, like) { const w = where(M, f), p = w.p.map((v, i) => v * (like ? like[i] : 1)), s = p.reduce((a, b) => a + b) || 1, q = p.map(v => v / s), m = max(...q); return { i: q.indexOf(m), sure: m, p: w.p, x: w.p.reduce((a, v, i) => a + v * (i % 3), 0), y: w.p.reduce((a, v, i) => a + v * floor(i / 3), 0) }; }
export const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], won = b => ROWS.find(r => b[r[0]] && r.every(i => b[i] === b[r[0]])) || null;
export const round9 = i => { const o = []; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const a = i % 3 + x, b = floor(i / 3) + y; if ((x || y) && a >= 0 && a < 3 && b >= 0 && b < 3) o.push(a + b * 3); } return o; };
export const mines = (n, first, r = random) => { const l = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => i !== first).map(i => [r(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(q => q[1]); return l; };
