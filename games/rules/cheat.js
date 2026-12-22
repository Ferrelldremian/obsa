// Cheat rules: say the next rank and put 1-4 cards face down. Anyone can call Cheat. Whoever was wrong takes the pile. First to empty their hand wins.
// The number of ranks never shares a factor with the number of players, so everyone gets a turn at every rank.
const CheatRules = {
  R: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"],
  init(n) {
    const rs = { 3: 8, 4: 9, 5: 9, 6: 11 }[n], d = []; for (let r = 0; r < rs; r++) for (let u = 0; u < 4; u++) d.push({ r, u, id: r * 4 + u });
    for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[d[i], d[j]] = [d[j], d[i]]; }
    const h = Array.from({ length: n }, () => []); d.forEach((c, k) => h[k % n].push(c)); const t = Math.random() * n | 0;
    return { rs, hands: h, pile: [], last: null, rank: 0, turn: t, phase: "play", ok: [], key: 1, game: Math.random(), log: "Start with aces. Play them, or pretend to." };
  },
  waiting: s => s.auto ? [] : s.phase === "play" ? [s.turn] : s.hands.map((_, i) => i).filter(i => i !== s.last.by && !s.ok.includes(i)),
  limit: s => s.phase === "call" ? 10000 : 60000,
  legal(s, i, m) { if (!m) return false; if (s.phase === "call") return m.k === "call" || m.k === "ok"; return m.k === "play" && Array.isArray(m.c) && m.c.length > 0 && m.c.length < 5 && new Set(m.c).size === m.c.length && m.c.every(id => s.hands[i].some(c => c.id === id)); },
  apply(s, i, m) {
    if (m.k === "play") { s.key++; const c = m.c.map(id => s.hands[i].find(x => x.id === id)); s.hands[i] = s.hands[i].filter(x => !m.c.includes(x.id)); s.pile.push(...c); s.last = { by: i, n: c.length, c, rank: s.rank }; s.ok = []; s.phase = "call"; s.log = `{${i}} played <b>${c.length} × ${this.R[s.rank]}</b>. True?`; return; }
    if (m.k === "ok") { s.ok.push(i); if (s.ok.length === s.hands.length - 1) this.next(s); return; }
    s.key++; const lie = s.last.c.some(c => c.r !== s.last.rank); s.phase = "show"; s.caller = i; s.lie = lie; s.auto = 2600; s.log = `{${i}} called <b>Cheat</b>! ${lie ? "It was a lie." : "It was true."}`;
  },
  next(s) { s.key++; const b = s.last.by; if (!s.hands[b].length) { s.winner = b; return; } s.phase = "play"; s.turn = (b + 1) % s.hands.length; s.rank = (s.last.rank + 1) % s.rs; s.log = `{${s.turn}|Your turn|Next turn}: <b>${this.R[s.rank]}</b>.`; },
  step(s) { const to = s.lie ? s.last.by : s.caller, k = s.pile.length; s.hands[to].push(...s.pile); s.pile = []; this.next(s); if (s.winner == null) s.log = `{${to}} picked up ${k} card${k > 1 ? "s" : ""}. ` + s.log; },
  view: (s, i) => ({ hand: s.hands[i].slice().sort((a, b) => a.r - b.r || a.u - b.u), n: s.hands.map(h => h.length), pile: s.pile.length, rank: s.rank, rs: s.rs, last: s.last ? { by: s.last.by, n: s.last.n, rank: s.last.rank, c: s.phase === "show" ? s.last.c : null } : null, lie: s.phase === "show" ? s.lie : null, phase: s.phase, turn: s.phase === "play" ? s.turn : s.last.by, turnKey: s.key, gameKey: s.game }),
  bot(v, i) {
    if (v.phase === "call") {
      const have = v.hand.filter(c => c.r === v.last.rank).length; if (have + v.last.n > 4) return { k: "call" };
      const p = (v.n[v.last.by] === 0 ? .45 : .03) + (v.last.n - 1) * .07 + have * .06; return { k: Math.random() < p ? "call" : "ok" };
    }
    const t = v.hand.filter(c => c.r === v.rank), o = v.hand.filter(c => c.r !== v.rank);
    // when lying, get rid of the cards whose turn is furthest away
    o.sort((a, b) => ((b.r - v.rank + v.rs) % v.rs) - ((a.r - v.rank + v.rs) % v.rs));
    if (t.length) { const c = t.slice(); if (c.length < 3 && o.length && Math.random() < .15) c.push(o[0]); return { k: "play", c: c.map(x => x.id) }; }
    return { k: "play", c: o.slice(0, Math.random() < .25 ? 2 : 1).map(x => x.id) };
  },
};
if (typeof module !== "undefined") module.exports = CheatRules;
