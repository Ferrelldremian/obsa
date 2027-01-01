// Is it fair? node tools/fox/fair.mjs <players> <games> [weights.json] [KEY=value...]: seats, animals, lies, calls, and simple plans against good players
import { createRequire } from "module"; import fs from "fs";
const R = createRequire(import.meta.url)("../../games/rules/fox.js"), n = +process.argv[2], N = +process.argv[3], f = process.argv[4]; for (const a of process.argv.slice(5)) { const [k, v] = a.split("="); R[k] = JSON.parse(v); }
const W = f && f !== "-" ? JSON.parse(fs.readFileSync(f)) : R.W[n], pct = (a, b) => (100 * a / b).toFixed(0) + "%";
function game(plan) { const s = R.init(n), me = Math.random() * n | 0, st = { said: Array(7).fill(0), lie: Array(7).fill(0), calls: 0, right: 0, ok: 0 }; let t = 0;
  while (s.winner == null && t++ < 3000) { if (s.auto) { s.auto = 0; R.step(s); continue; } const w = R.waiting(s), i = w[Math.random() * w.length | 0], v = R.view(s, i); let a;
    if (plan && i === me) a = plan(v, i); if (!a) a = R.choose(v, i, W).a;
    if (a.k === "say" || a.k === "stop") { const m = a.k === "stop" ? 6 : a.m; st.said[m]++; if (a.c !== m) st.lie[m]++; } if (a.k === "liar") st.calls++; R.apply(s, i, a); if (a.k === "liar" && s.shown.lie) st.right++; }
  return { s, me, st, t }; }
const seat = Array(n).fill(0), said = Array(7).fill(0), lie = Array(7).fill(0); let calls = 0, right = 0, dark = 0, turns = 0, stuck = 0;
for (let g = 0; g < N; g++) { const { s, st, t } = game(); if (s.winner == null) { stuck++; continue; } seat[(s.winner - s.start + n) % n]++; st.said.forEach((x, k) => { said[k] += x; lie[k] += st.lie[k]; }); calls += st.calls; right += st.right; if (R.alive(s).length < 2) dark++; turns += st.said.slice(0, 6).reduce((a, b) => a + b); }
const sum = a => a.reduce((x, y) => x + y, 0);
console.log(`${n} players | seats ${seat.map(x => pct(x, N)).join(" ")} | turns ${(turns / N).toFixed(0)} | last one standing ${pct(dark, N)} | lies ${pct(sum(lie), sum(said))} | called ${pct(calls, sum(said))}, right ${pct(right, calls)}${stuck ? " | STUCK " + stuck : ""}`);
console.log("  said: " + R.C.map((c, k) => `${c} ${pct(said[k], sum(said))} (lie ${pct(lie[k], said[k])})`).join(", "));
const only = ok => (v, i) => { const L = R.moves(v, i), K = L.filter(ok(v, i)); if (K.length === L.length || !K.length) return null; const save = R.moves; R.moves = () => K; const a = R.choose(v, i, W).a; R.moves = save; return a; };
const isLie = a => (a.k === "say" && a.c !== a.m) || (a.k === "stop" && a.c !== 6);
const P = { "never lies": only(() => a => !isLie(a)), "always lies": only(() => a => !(a.k === "say" && a.c === a.m)), "never calls": only(() => a => a.k !== "liar"), "always calls": only(() => a => a.k !== "ok" && a.k !== "stop"), "random": (v, i) => { const L = R.moves(v, i); return L[Math.random() * L.length | 0]; } };
for (let m = 0; m < 6; m++) P["never " + R.C[m]] = only(() => a => a.m !== m);
for (const m of [0, 1, 2, 5]) P["always " + R.C[m]] = only(() => a => a.k !== "say" || a.m === m);
console.log(`  plans (fair ${pct(1, n)}): ` + Object.entries(P).map(([k, p]) => { let w = 0; const Q = Math.min(N, 3000); for (let g = 0; g < Q; g++) { const r = game(p); if (r.s.winner === r.me) w++; } return `${k} ${pct(w, Q)}`; }).join(", "));
