// Plays thousands of games between robots: node tools/hightable/sim.mjs <game> <players> <games> [plan for seat X, see PLANS]
import { createRequire } from "module"; const req = createRequire(import.meta.url);
export const load = g => req(`../../games/rules/${g}.js`);
const rnd = n => Math.random() * n | 0;
// seat plans that are not the normal bot: fn(v, i, mem, R) => move or null (null = the normal bot)
export const PLANS = {
  twoflags: {
    random: (v, i, m, R) => v.phase === "say" ? { k: "say", f: rnd(2) } : { k: "go", f: rnd(2), c: v.hand[rnd(v.hand.length)] },
    highest: (v, i, m, R) => v.phase === "say" ? null : { k: "go", f: v.say[i], c: Math.max(...v.hand.filter(c => c < 7), 0) || v.hand[0] },
    honest: (v, i, m, R) => v.phase === "say" ? null : { k: "go", f: v.say[i], c: R.bot(v, i, m).c },
    liar: (v, i, m, R) => v.phase === "say" ? null : { k: "go", f: 1 - v.say[i], c: R.bot(v, i, m).c },
    sharp: (v, i, m, R) => R.bot(v, i, m, { n: 200, t: .15 }),
  },
  sender: {
    random: (v, i, m, R) => v.phase === "get" ? { k: Math.random() < .5 ? "open" : "back" } : rs(v, i, ra(v, i)),
    honest: (v, i, m, R) => { if (v.phase === "get") return null; const x = R.bot(v, i, m); return { ...x, say: v.phase === "fwd" ? v.env.c : x.c }; },
    liar: (v, i, m, R) => { if (v.phase === "get") return null; const x = R.bot(v, i, m), c = v.phase === "fwd" ? v.env.c : x.c; for (let g = 0; x.say === c && g < 99; g++) x.say = ra(v, i); return x; },
    opens: v => v.phase === "get" ? { k: "open" } : null, returns: v => v.phase === "get" ? { k: "back" } : null, looks: (v, i) => v.phase === "get" && v.env.had.length < v.n && v.pts[i] ? { k: "look" } : null,
    believes: v => v.phase === "get" ? { k: v.env.say < 4 ? "open" : "back" } : null,
    sharp: (v, i, m, R) => R.bot(v, i, m, { t: .2 }), look0: (v, i, m, R) => R.bot(v, i, m, { look: -9 }), look1: (v, i, m, R) => R.bot(v, i, m, { look: .6 }),
  },
  noluck: {
    random: (v, i, m, R) => v.phase === "pick" ? rp(v) : [{ k: "call" }, { k: "call" }, { k: "fold" }, { k: "raise", x: 0 }][rnd(4)],
    calls: v => v.phase === "bet" ? { k: "call" } : null, folds: v => v.phase === "bet" ? { k: v.toCall ? "fold" : "call" } : null,
    raises: v => v.phase === "bet" ? { k: "raise", x: 1 } : null, badpicks: v => v.phase === "pick" ? rp(v) : null,
    nobluff: (v, i, m, R) => R.bot(v, i, m, { bluff: 0 }), sharp: (v, i, m, R) => R.bot(v, i, m, { n: 400, noise: 0 }),
  },
  cups: { mem50: (v, i, m, R) => R.bot(v, i, m, { rec: .5 }), mem99: (v, i, m, R) => R.bot(v, i, m, { rec: 1 }), threeonly: (v, i, m, R) => R.bot(v, i, m, { min: 3 }), fewbeans: (v, i, m, R) => R.bot(v, i, m, { bu: 1, bp: 0 }), nobeans: (v, i, m, R) => R.bot(v, i, m, { nobean: 1 }), greedy: (v, i, m, R) => R.bot(v, i, m, { min: 2, rush: 1 }), notrace: (v, i, m, R) => R.bot(v, i, m, { blind: 1 }) },
  mytrap: {
    random: v => v.phase === "pick" ? { k: "pick", c: two(v) } : { k: Math.random() < .6 ? "on" : "out" }, stays: v => v.phase === "walk" ? { k: "on" } : null, leaves: v => v.phase === "walk" ? { k: v.pot ? "out" : "on" } : null,
    goldonly: (v, i, m, R) => v.phase === "pick" ? { k: "pick", c: v.hand.filter(c => c < 7).slice(0, 2).concat(v.hand.filter(c => c > 6)).slice(0, 2) } : null,
    traps: (v, i, m, R) => v.phase === "pick" ? { k: "pick", c: v.hand.slice().sort((a, b) => (b === 9) - (a === 9)).slice(0, 2) } : null, sharp: (v, i, m, R) => R.bot(v, i, m, { t: .05 }), push: (v, i, m, R) => R.bot(v, i, m, { push: 1 }), shy: (v, i, m, R) => R.bot(v, i, m, { push: 0 }), w1: (v, i, m, R) => R.bot(v, i, m, { w: [.2, .7, 2] }), w2: (v, i, m, R) => R.bot(v, i, m, { w: [3, 1, 2] }),
  },
};
const two = v => { const a = rnd(v.hand.length); let b = rnd(v.hand.length - 1); if (b >= a) b++; return [v.hand[a], v.hand[b]]; };
const rp = v => { const [a, b] = two(v); return { k: "pick", up: a, down: b }; };
const ra = (v, i) => { const l = v.rest[v.env ? v.env.had[0] : i]; return l[rnd(l.length)]; };
const rs = (v, i, say) => { const o = []; for (let p = 0; p < v.n; p++) if (p !== i && !(v.phase === "fwd" && v.env.had.includes(p))) o.push(p); const p = o[rnd(o.length)]; return v.phase === "fwd" ? { k: "fwd", p, say } : { k: "send", p, say, c: ra(v, i) }; };
export function play(R, n, plans = {}, watch) {
  const s = R.init(n); s.mem = s.mem || {}; let g = 0;
  while (s.winner == null) {
    if (++g > 5000) throw new Error("never ends");
    if (s.auto) { s.auto = 0; R.step(s); continue; }
    const w = R.waiting(s); if (!w.length) throw new Error("nobody to move in " + s.phase);
    const i = w[rnd(w.length)], v = R.view(s, i), m = (plans[i] && plans[i](v, i, s.mem, R)) || R.bot(v, i, s.mem);
    if (!R.legal(s, i, m)) { if (plans[i]) { const b = R.bot(v, i, s.mem); if (R.legal(s, i, b)) { R.apply(s, i, b); continue; } } throw new Error("bad move " + JSON.stringify(m) + " in " + s.phase); }
    if (watch) watch(s, i, m, v); R.apply(s, i, m);
  }
  s.steps = g; return s;
}
if (process.argv[1].endsWith("sim.mjs")) {
  const [, , g, n = 4, N = 1000, only] = process.argv, R = load(g), pc = x => (100 * x / N).toFixed(1) + "%";
  const first = Array(+n).fill(0); let steps = 0; for (let k = 0; k < N; k++) { const s = play(R, +n); first[(s.winner - (s.first0 ?? s.first ?? 0) + 2 * n) % n]++; steps += s.steps; }
  console.log(`${g} ${n} players, by place in turn order: ${first.map(pc).join(" ")}  (fair ${(100 / n).toFixed(1)}%), ${(steps / N).toFixed(0)} steps`);
  for (const [k, f] of Object.entries(PLANS[g] || {})) { if (only && !only.split(",").includes(k)) continue; let w = 0; for (let j = 0; j < N; j++) { const p = j % n; if (play(R, +n, { [p]: f }).winner === p) w++; } console.log("  one player " + k.padEnd(10), pc(w)); }
}
