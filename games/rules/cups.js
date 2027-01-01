// Twelve Cups rules (2-6). Twelve cups with beans under them. Two moves a turn: look under a cup (only you see it), move one bean, swap two cups, or lift.
// Lift two or more cups at once: exactly 15 beans together gives a point for each cup. A wrong lift shows everybody the cups and costs a point. 10 points ends it.
const CupsRules = (() => {
  const N = 12, GOAL = 15, END = 10, rnd = n => Math.random() * n | 0;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bits = []; for (let b = 0; b < 4096; b++) { const l = []; for (let k = 0; k < 12; k++) if (b >> k & 1) l.push(k); if (l.length > 1) bits.push(l); }
  return {
    GOAL, END, limit: () => 75000,
    init(n) {
      const bag = mix(Array.from({ length: 96 }, (_, k) => k % 8 + 1)), t = rnd(n), deal = mix([...Array(N).keys()]);
      const s = { n, bag, cups: bag.splice(0, N), pts: Array(n).fill(0), best: Array(n).fill(0), turn: t, first: t, left: 2, t: 0, look: {}, seen: Array.from({ length: n }, () => []), last: null, phase: "start", res: null, key: 1, game: Math.random(), auto: 6500, mem: { b: Array.from({ length: n }, () => Array(N).fill(null)), c: Array.from({ length: n }, () => Array(N).fill(null)) }, log: "Everybody may look under two cups. <b>Remember yours.</b>" };
      for (let i = 0; i < n; i++) { s.look[i] = deal.splice(0, 2); for (const c of s.look[i]) this.learn(s, i, c); } return s;
    },
    learn(s, i, c) { s.mem.b[i][c] = s.mem.c[i][c] = s.cups[c]; },
    waiting: s => s.auto ? [] : [s.turn],
    legal(s, i, m) {
      const ok = c => Number.isInteger(c) && c >= 0 && c < N; if (!m || s.phase !== "play") return false;
      if (m.k === "look") return ok(m.a); if (m.k === "bean" || m.k === "swap") return ok(m.a) && ok(m.b) && m.a !== m.b;
      return m.k === "lift" && Array.isArray(m.l) && m.l.length > 1 && m.l.every(ok) && new Set(m.l).size === m.l.length;
    },
    apply(s, i, m) {
      s.key++; s.left--; s.look = {};
      if (m.k === "look") { s.look[i] = [m.a]; this.learn(s, i, m.a); s.seen[i] = s.seen[i].filter(c => c !== m.a).concat(m.a).slice(-4); s.last = { k: "look", a: m.a, i, key: s.key }; s.log = `{${i}} looked under a cup.`; s.phase = "peek"; s.auto = 2600; return; }
      if (m.k === "bean") {
        const none = !s.cups[m.a]; s.last = { k: "bean", a: m.a, b: m.b, i, none, key: s.key };
        if (none) { s.log = `{${i}} wanted a bean from a cup, but <b>that cup is empty</b>.`; for (let j = 0; j < s.n; j++) this.learn(s, j, m.a); }
        else { s.cups[m.a]--; s.cups[m.b]++; for (const b of s.mem.b) { if (b[m.a] != null) b[m.a]--; if (b[m.b] != null) b[m.b]++; } s.log = `{${i}} moved <b>one bean</b> to another cup.`; }
      }
      if (m.k === "swap") { const sw = l => { [l[m.a], l[m.b]] = [l[m.b], l[m.a]]; }; sw(s.cups); s.mem.b.forEach(sw); s.seen = s.seen.map(l => l.map(c => c === m.a ? m.b : c === m.b ? m.a : c)); s.last = { k: "swap", a: m.a, b: m.b, i, key: s.key }; s.log = `{${i}} swapped two cups.`; }
      if (m.k === "lift") {
        const sum = m.l.reduce((a, c) => a + s.cups[c], 0), hit = sum === GOAL; s.last = null; s.phase = "lift"; s.auto = hit ? 3800 : 4600; s.res = { l: m.l, sum, hit, by: i, show: m.l.map(c => s.cups[c]) };
        if (hit) { s.pts[i] += m.l.length; s.best[i] = Math.max(s.best[i], m.l.length); } else { s.pts[i] = Math.max(0, s.pts[i] - 1); for (let j = 0; j < s.n; j++) for (const c of m.l) this.learn(s, j, c); }
        s.log = hit ? `{${i}} lifted ${m.l.length} cups: <b>exactly 15</b>! ${m.l.length} points.` : `{${i}} lifted ${m.l.length} cups: <b>${sum}</b>, not 15. That costs a point.`; return;
      }
      s.phase = "move"; s.auto = 1300;
    },
    step(s) {
      s.key++; s.look = {};
      if (s.phase === "start") { s.phase = "play"; s.log = `{${s.turn}|You start. Two moves.|They start.}`; return; }
      if (s.phase === "lift") { if (s.res.hit) for (const c of s.res.l) { s.cups[c] = s.bag.length ? s.bag.pop() : rnd(8) + 1; s.mem.b.forEach(b => b[c] = null); s.mem.c.forEach(b => b[c] = null); s.seen = s.seen.map(l => l.filter(x => x !== c)); } s.res = null; s.left = 0; }
      s.phase = "play"; if (s.left > 0) { s.log = `{${s.turn}|One move left.|One move left.}`; return; }
      s.t++; s.left = 2; s.turn = (s.first + Math.floor(s.t / s.n) + s.t) % s.n; s.last = null;
      if (s.t % s.n === 0 && (Math.max(...s.pts) >= END || s.t >= s.n * 40)) { s.phase = "end"; s.winner = s.pts.map((p, i) => ({ i, v: p * 100 + s.best[i] + Math.random() * .9 })).sort((a, b) => b.v - a.v)[0].i; return; }
      s.log = `{${s.turn}|Your turn. Two moves.|Their turn.}`;
    },
    view: (s, i) => ({ n: s.n, left: s.left, pts: s.pts, best: s.best, seen: s.seen, look: (s.look[i] || []).map(c => [c, s.cups[c]]), last: s.last, res: s.res, phase: s.phase, turn: s.phase === "start" ? -1 : s.turn, ending: Math.max(...s.pts) >= END, turnKey: s.key, gameKey: s.game }),
    // bots only use what they saw themselves, and they forget
    bot(v, i, mem, o = {}) {
      const b = mem[o.blind ? "c" : "b"][i], rec = o.rec ?? .94; for (let c = 0; c < N; c++) if (b[c] != null && Math.random() > rec) b[c] = null;
      const top = Math.max(...v.pts.filter((_, j) => j !== i)), rush = o.rush || top >= 7 || v.ending, min = o.min ?? (rush ? 2 : 3), know = b.map((x, c) => x == null ? -1 : c).filter(c => c >= 0), un = b.map((x, c) => x == null ? c : -1).filter(c => c >= 0);
      const gapOK = o.nobean ? 0 : v.left - 1; let now = null, plan = null;
      for (const l of bits) { let s = 0, bad = false; for (const c of l) { if (b[c] == null) { bad = true; break; } s += b[c]; } if (bad) continue; const g = Math.abs(s - GOAL), q = { l, s, g, u: l.length - g * .35 + Math.random() * .2 };
        if (g <= gapOK && (!now || l.length > now.l.length || (l.length === now.l.length && g < now.g))) now = q; if (g <= 3 && l.length < 11 && (!plan || q.u > plan.u)) plan = q; }
      const shift = q => { const out = [...Array(N).keys()].filter(c => !q.l.includes(c)); if (!out.length) return null; if (q.s > GOAL) return { k: "bean", a: mix(q.l.filter(c => b[c] > 0))[0], b: mix(out)[0] }; const f = out.filter(c => b[c] == null || b[c] > 0); return f.length ? { k: "bean", a: mix(f.some(c => b[c] == null) ? f.filter(c => b[c] == null) : f)[0], b: mix(q.l.slice())[0] } : null; };
      if (now && (now.l.length >= min + (!rush && v.left === 2 && un.length > 3 && now.l.length < 4 ? 1 : 0) || v.pts[i] + now.l.length >= END)) { if (!now.g) return { k: "lift", l: now.l }; const m = shift(now); if (m) return m; }
      if (!o.nobean && plan && plan.l.length >= 4 && plan.g && (un.length < (o.bu ?? 5) || Math.random() < (o.bp ?? .3))) { const m = shift(plan); if (m) return m; }
      if (now && !now.g && now.l.length >= min && v.left === 1) return { k: "lift", l: now.l };
      if (un.length) { const hot = v.seen.flatMap((l, j) => j === i ? [] : l); if (v.left === 1 && hot.length > 1 && Math.random() < .07) { const a = mix(hot.slice())[0]; return { k: "swap", a, b: (a + 1 + rnd(11)) % 12 }; } return { k: "look", a: mix(un)[0] }; }
      const m = plan && plan.g && !o.nobean ? shift(plan) : null; return m || (now && !now.g ? { k: "lift", l: now.l } : { k: "look", a: rnd(N) });
    },
  };
})();
if (typeof module !== "undefined") module.exports = CupsRules;
