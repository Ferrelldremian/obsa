// The computer players learn Said the Fox by playing against themselves. node tools/fox/train.mjs <players> <games> [out.json] [KEY=value rules...]
import { createRequire } from "module"; import fs from "fs";
const R = createRequire(import.meta.url)("../../games/rules/fox.js");
const [n, N, out] = [+process.argv[2], +process.argv[3], process.argv[4]]; for (const a of process.argv.slice(5)) { const [k, v] = a.split("="); R[k] = JSON.parse(v); }
export function game(R, n, pol, rec) { const s = R.init(n); let t = 0; while (s.winner == null && t++ < 3000) { if (s.auto) { s.auto = 0; R.step(s); continue; } const w = R.waiting(s), i = w[Math.random() * w.length | 0], v = R.view(s, i), a = pol(v, i, s, rec); R.apply(s, i, a); } s.t = t; return s; }
const W = new Float64Array(R.NF), M = new Float64Array(R.NF), V = new Float64Array(R.NF), A = new Float64Array(R.NF); let na = 0; const B = 400;
W[30] = 3; W[106] = -3; W[70] = -3; W[31] = -1.2; if (out && fs.existsSync(out)) W.set(JSON.parse(fs.readFileSync(out)));
const steps = N / B;
for (let it = 0; it < steps; it++) {
  const g = new Float64Array(R.NF), ent = .012 + .06 * Math.max(0, 1 - 1.6 * it / steps); let T = 0;
  for (let b = 0; b < B; b++) {
    const rec = Array.from({ length: n }, () => []);
    const s = game(R, n, (v, i, s, rec) => { const c = R.choose(v, i, W); if (c.L.length > 1) rec[i].push([v, c]); return c.a; }, rec); T += s.t;
    for (let i = 0; i < n; i++) { const adv = (s.winner === i ? 1 : 0) - 1 / n;
      for (const [v, c] of rec[i]) { const E = new Map(); let H = 0; const Fs = c.L.map(a => R.feats(v, i, a)), p = c.P.map(x => x / c.sum); p.forEach(x => { if (x > 1e-9) H -= x * Math.log(x); });
        for (let k = 0; k < p.length; k++) { const co = ((k === c.k ? 1 : 0) - p[k]) * adv + ent * (-p[k] * (Math.log(p[k] + 1e-12) + H)); const F = Fs[k]; for (let q = 0; q < F.length; q += 2) g[F[q]] += co * F[q + 1]; } } } }
  const lr = .08 * (1 - .85 * it / steps); for (let k = 0; k < R.NF; k++) { const x = g[k] / B / n; M[k] = .9 * M[k] + .1 * x; V[k] = .99 * V[k] + .01 * x * x; W[k] += lr * (M[k] / (1 - .9 ** (it + 1))) / (Math.sqrt(V[k] / (1 - .99 ** (it + 1))) + 1e-5); }
  if (it > steps * .6) { na++; for (let k = 0; k < R.NF; k++) A[k] += (W[k] - A[k]) / na; }
}
if (out) fs.writeFileSync(out, JSON.stringify([...(na ? A : W)].map(x => +x.toFixed(3))));
