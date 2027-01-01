// Two Flags rules (3-6). Seven treasures. Everybody has the same eight cards: 1 to 6, the Spy and the Mirror, each usable once.
// First everybody SAYS red or blue, then everybody secretly picks a card and a real flag. The stronger side shares the treasure.
const FlagRules = (() => {
  const SPY = 7, MIR = 8, CARDS = [1, 2, 3, 4, 5, 6, SPY, MIR], ROUNDS = 7, rnd = n => Math.random() * n | 0;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  // who gets what: p = [{c, f}], say = flags promised, pot = coins on the table
  function score(p, say, pot) {
    const top = [0, 0], str = [0, 0], n = p.length, got = Array(n).fill(0);
    for (const x of p) if (x.c < 7 && x.c > top[x.f]) top[x.f] = x.c;
    for (const x of p) str[x.f] += x.c < 7 ? x.c : x.c === MIR ? top[1 - x.f] : 0;
    let left = pot; const win = str[0] === str[1] ? -1 : str[0] > str[1] ? 0 : 1;
    if (win >= 0) {
      const spies = [], ws = []; p.forEach((x, i) => { if (x.f !== win && x.c === SPY) spies.push(i); else if (x.f === win && x.c !== SPY) ws.push(i); });
      if (spies.length) { const e = Math.floor(Math.floor(pot / 2) / spies.length); for (const i of spies) { got[i] += e; left -= e; } }
      const e = Math.floor(left / ws.length); for (const i of ws) { got[i] += e; left -= e; }
    }
    for (let i = 0; i < n; i++) if (p[i].f === say[i]) got[i]++;
    return { got, str, win, left };
  }
  return {
    SPY, MIR, ROUNDS, score, limit: () => 75000,
    init(n) {
      const b = (n - 3) * 2, t = rnd(n);
      return { n, prize: mix([6, 7, 8, 9, 10, 11, 12].map(x => x + b)), r: 0, carry: 0, hands: Array.from({ length: n }, () => CARDS.slice()), coins: Array(n).fill(0), say: Array(n).fill(null), pick: Array(n).fill(null), res: null, first: t, turn: t, phase: "say", key: 1, game: Math.random(), mem: { kept: Array(n).fill(2), said: Array(n).fill(3) }, log: `{${t}|You speak|They speak} first.` };
    },
    waiting: s => s.auto ? [] : s.phase === "say" ? [s.turn] : s.pick.map((p, i) => p ? -1 : i).filter(i => i >= 0),
    legal(s, i, m) { return !!m && (m.f === 0 || m.f === 1) && (s.phase === "say" ? m.k === "say" : m.k === "go" && !s.pick[i] && s.hands[i].includes(m.c)); },
    apply(s, i, m) {
      if (s.phase === "say") { s.key++; s.say[i] = m.f; s.log = `{${i}} promised <b>${m.f ? "blue" : "red"}</b>.`; s.turn = (i + 1) % s.n; if (s.say.every(x => x != null)) { s.phase = "go"; s.turn = -1; s.log = "Now pick your card and your real flag. Nobody sees it yet."; } return; }
      s.pick[i] = { c: m.c, f: m.f }; if (s.pick.some(x => !x)) return;
      s.key++; const pot = s.prize[s.r] + s.carry, q = s.res = score(s.pick, s.say, pot);
      s.pick.forEach((p, j) => { s.hands[j] = s.hands[j].filter(c => c !== p.c); s.coins[j] += q.got[j]; s.mem.said[j]++; if (p.f === s.say[j]) s.mem.kept[j]++; });
      s.carry = q.left; s.phase = "show"; s.auto = 5600;
      s.log = q.win < 0 ? `A draw. <b>All ${pot} coins</b> wait for the next round.` : `<b>${q.win ? "Blue" : "Red"}</b> wins with ${q.str[q.win]} against ${q.str[1 - q.win]}.${q.left && s.r < ROUNDS - 1 ? ` ${q.left} left over for the next round.` : ""}`;
    },
    step(s) {
      s.key++; s.r++;
      if (s.r >= ROUNDS) { s.r = ROUNDS - 1; s.phase = "end"; const left = i => { const c = s.hands[i][0]; return c < 7 ? c : .5; }, l = s.coins.map((c, i) => ({ i, v: c * 100 + left(i) * 10 + Math.random() })).sort((a, b) => b.v - a.v); s.winner = l[0].i; return; }
      s.say = s.say.map(() => null); s.pick = s.pick.map(() => null); s.res = null; s.first = (s.first + 1) % s.n; s.turn = s.first; s.phase = "say"; s.log = `Round ${s.r + 1} of 7.`;
    },
    view: (s, i) => ({ n: s.n, hand: s.hands[i], hands: s.hands, prize: s.prize, r: s.r, carry: s.carry, coins: s.coins, say: s.say, done: s.pick.map(p => !!p), my: s.pick[i], pick: s.phase === "show" || s.phase === "end" ? s.pick : null, res: s.res, phase: s.phase, turn: s.turn, turnKey: s.key, gameKey: s.game }),
    // imagines 50 ways the others may play, and takes the card and flag that do best on average (sometimes the second best, or it could be read)
    think(v, i, mem, say, o) {
      const pot = v.prize[v.r] + v.carry, left = ROUNDS - v.r, avg = v.prize.slice(v.r).reduce((a, b) => a + b, 0) / left, hot = (v.prize[v.r] + v.carry) / avg, N = o.n || 50, sims = [];
      const lead = Math.max(...v.coins.filter((_, j) => j !== i));
      for (let k = 0; k < N; k++) sims.push(v.coins.map((_, j) => { if (j === i) return null; const h = v.hands[j]; let t = 0; const w = h.map(c => { const x = c < 7 ? 1 + (c - 3.5) * .5 * (hot - 1) * 2 : 1; t += Math.max(.15, x); return t; }), z = Math.random() * t, c = h[w.findIndex(x => z < x)]; const tr = mem.kept[j] / mem.said[j]; return { c, f: say[j] == null ? rnd(2) : Math.random() < tr ? say[j] : 1 - say[j] }; }));
      const out = [];
      for (const c of v.hands[i]) for (const f of [0, 1]) {
        let u = 0; for (const q of sims) { q[i] = { c, f }; const r = score(q, say, pot); let oth = 0; r.got.forEach((g, j) => { if (j !== i) oth += g * (v.coins[j] === lead ? 1.5 : 1); }); u += r.got[i] - oth / (v.n - .5) * .8; }
        const keep = c < 7 ? .32 * c : c === SPY ? 1.5 : 1.6; out.push({ c, f, u: u / N - keep * (left > 1 ? 1 : 0) * (o.keep ?? 1) });
      }
      return out.sort((a, b) => b.u - a.u);
    },
    bot(v, i, mem, o = {}) {
      if (v.phase === "say") { const say = v.say.slice(), b = [0, 1].map(f => { say[i] = f; return this.think(v, i, mem, say, { n: 24 })[0]; }), f = b[0].u > b[1].u + Math.random() - .5 ? 0 : 1; return { k: "say", f }; }
      const l = this.think(v, i, mem, v.say, o), t = o.t ?? .45; let z = 0; const w = l.map(x => z += Math.exp((x.u - l[0].u) / t)), r = Math.random() * z, x = l[w.findIndex(y => r < y)]; return { k: "go", c: x.c, f: x.f };
    },
  };
})();
if (typeof module !== "undefined") module.exports = FlagRules;
