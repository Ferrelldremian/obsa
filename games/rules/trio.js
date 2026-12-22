// Trio rules: numbers 1-12, three of each. Turn cards over one at a time (a middle card, or anyone's lowest or highest) while they match.
// Three the same = a trio. Three trios win, or the trio of 7s on its own.
const TrioRules = {
  init(n) {
    const d = []; for (let k = 1; k <= 12; k++) for (let j = 0; j < 3; j++) d.push({ n: k, id: (k - 1) * 3 + j });
    for (let i = 35; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[d[i], d[j]] = [d[j], d[i]]; }
    const c = { 3: 9, 4: 7, 5: 6, 6: 5 }[n], t = Math.random() * n | 0;
    return { hands: Array.from({ length: n }, (_, i) => d.slice(i * c, i * c + c).sort((a, b) => a.n - b.n)), mid: d.slice(n * c).map(x => ({ ...x })), shown: [], trios: Array.from({ length: n }, () => []), turn: t, key: 1, game: Math.random(), mem: { mid: {}, ends: Array.from({ length: n }, () => ({ lo: [], hi: [] })) }, log: `{${t}|You start. Turn over a card.|The first player is choosing…}` };
  },
  waiting: s => s.auto ? [] : [s.turn],
  left: (s, p) => s.hands[p].filter(c => !s.shown.some(x => x.id === c.id)),
  legal(s, i, m) {
    if (!m) return false;
    if (m.k === "mid") return !!s.mid[m.i] && !s.mid[m.i].gone && !s.shown.some(x => x.id === s.mid[m.i].id);
    return m.k === "ask" && !!s.hands[m.p] && this.left(s, m.p).length > 0;
  },
  apply(s, i, m) {
    s.key++; let c;
    if (m.k === "mid") { c = s.mid[m.i]; s.shown.push({ n: c.n, id: c.id, from: "mid" }); s.mem.mid[m.i] = c.n; s.log = `{${i}} turned over a middle card: <b>${c.n}</b>.`; }
    else {
      const l = this.left(s, m.p), e = m.hi ? "hi" : "lo"; c = m.hi ? l[l.length - 1] : l[0];
      const k = s.shown.filter(x => x.from === m.p && x.end === e).length; s.shown.push({ n: c.n, id: c.id, from: m.p, end: e }); s.mem.ends[m.p][e][k] = c.n;
      s.log = `{${m.p}}: ${m.hi ? "highest" : "lowest"} card is <b>${c.n}</b>.`;
    }
    if (c.n !== s.shown[0].n) { s.auto = 2100; s.log += " No match."; } else if (s.shown.length === 3) { s.auto = 1600; s.log = `{${i}} found the trio of <b>${c.n}s</b>!`; }
  },
  step(s) {
    const n = s.shown[0].n, i = s.turn; s.key++;
    if (s.shown.length === 3 && s.shown.every(x => x.n === n)) {
      const ids = s.shown.map(x => x.id); s.hands = s.hands.map(h => h.filter(c => !ids.includes(c.id))); s.mid.forEach(c => { if (ids.includes(c.id)) c.gone = true; });
      s.mem.ends.forEach(e => { e.lo = e.lo.filter(x => x !== n); e.hi = e.hi.filter(x => x !== n); }); s.trios[i].push(n);
      if (n === 7 || s.trios[i].length === 3) { s.winner = i; s.shown = []; return; }
    }
    s.shown = []; s.turn = (i + 1) % s.hands.length; s.log = `{${s.turn}|Your turn. Turn over a card.|Next player's turn.}`;
  },
  view: (s, i) => ({ hand: s.hands[i], n: s.hands.map((h, p) => TrioRules.left(s, p).length), mid: s.mid.map(c => ({ gone: !!c.gone, n: s.shown.some(x => x.id === c.id) ? c.n : 0 })), shown: s.shown, trios: s.trios, turn: s.turn, turnKey: s.key, gameKey: s.game }),
  bot(v, i, mem) {
    // bots remember about 3 in 4 of the cards that have been shown
    const t = v.shown.length ? v.shown[0].n : 0, opts = [], ids = v.shown.map(x => x.id), rem = () => Math.random() < .75;
    v.mid.forEach((c, k) => { if (!c.gone && !c.n) opts.push({ m: { k: "mid", i: k }, n: mem.mid[k] && rem() ? mem.mid[k] : 0, g: "m" + k, run: 1 }); });
    v.n.forEach((left, p) => { if (left) ["lo", "hi"].forEach(e => {
      let seq; if (p === i) { seq = v.hand.filter(c => !ids.includes(c.id)).map(c => c.n); if (e === "hi") seq.reverse(); } else seq = mem.ends[p][e].slice(v.shown.filter(x => x.from === p && x.end === e).length);
      const n = seq[0] && (p === i || rem()) ? seq[0] : 0; let run = 0; while (n && seq[run] === n) run++;
      opts.push({ m: { k: "ask", p, hi: e === "hi" }, n, run, own: p === i, e });
    }); });
    if (t) {
      const hit = opts.find(o => o.n === t); if (hit) return hit.m;
      let un = opts.filter(o => !o.n && !o.own); if (t <= 4) { const l = un.filter(o => o.e === "lo"); if (l.length && Math.random() < .7) un = l; } else if (t >= 9) { const h = un.filter(o => o.e === "hi"); if (h.length && Math.random() < .7) un = h; } else { const m = un.filter(o => o.m.k === "mid"); if (m.length) un = m; }
      return (un.length ? un : opts)[Math.random() * (un.length || opts.length) | 0].m;
    }
    const cnt = {}; opts.forEach(o => { if (o.n) cnt[o.n] = Math.min(3, (cnt[o.n] || 0) + o.run); });
    const best = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || Math.random() - .5)[0];
    if (best && (cnt[best] >= 2 || Math.random() < .5)) return opts.find(o => o.n === best).m;
    const un = opts.filter(o => !o.n && !o.own), l = un.length ? un : opts; return l[Math.random() * l.length | 0].m;
  },
};
if (typeof module !== "undefined") module.exports = TrioRules;
