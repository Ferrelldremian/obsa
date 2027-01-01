// No Luck Poker rules (2-6). Nobody is dealt anything: everybody owns the same cards 1 to 14 and the same 60 chips. Six hands, each with its own rule,
// all known from the start. In each hand pick two cards: one everybody sees, one secret. Bet. Used cards are gone. Most chips after six hands wins.
const NoLuckRules = (() => {
  const KIND = [
    { n: "High", d: "Highest total wins", s: (a, b) => a + b },
    { n: "Low", d: "Lowest total wins", s: (a, b) => -a - b },
    { n: "Far apart", d: "Biggest gap between your two cards", s: (a, b) => Math.abs(a - b) },
    { n: "Neighbours", d: "Smallest gap. Same gap: higher total", s: (a, b) => -Math.abs(a - b) + (a + b) / 100 },
    { n: "Fifteen", d: "Closest to 15. Same distance: higher top card", s: (a, b) => -Math.abs(a + b - 15) + Math.max(a, b) / 100 },
    { n: "Second best", d: "The SECOND highest total wins", s: (a, b) => a + b, second: 1 }];
  const ANTE = [1, 2, 2, 3, 3, 4], MAXR = 4, rnd = n => Math.random() * n | 0;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  // l = [{i, a, b}] still in: who wins, as a list of seats (more than one = they share)
  function best(kind, l) {
    const q = KIND[kind], p = l.map(x => ({ i: x.i, s: Math.round(q.s(x.a, x.b) * 100), t: Math.max(x.a, x.b) })); let m = Math.max(...p.map(x => x.s));
    if (q.second) { const u = p.filter(x => x.s < m); if (u.length) m = Math.max(...u.map(x => x.s)); }
    let w = p.filter(x => x.s === m); if (!(kind === 1)) { const t = Math.max(...w.map(x => x.t)); w = w.filter(x => x.t === t); } else { const t = Math.min(...w.map(x => x.t)); w = w.filter(x => x.t === t); }
    return w.map(x => x.i);
  }
  const live = s => s.st.map((x, i) => x === 1 ? i : -1).filter(i => i >= 0), need = (s, i) => Math.max(0, s.bet - s.in[i]);
  const size = (s, x) => x ? Math.max(4, s.in.reduce((a, b) => a + b, 0)) : Math.max(2, ANTE[s.r] * 2);
  return {
    KIND, ANTE, best, limit: s => s.phase === "pick" ? 90000 : 45000,
    init(n) {
      const t = rnd(n), s = { n, kinds: mix([0, 1, 2, 3, 4, 5]), r: 0, chips: Array(n).fill(60), hands: Array.from({ length: n }, () => Array.from({ length: 14 }, (_, k) => k + 1)), up: Array(n).fill(null), down: Array(n).fill(null), seen: Array.from({ length: n }, () => []), first: t, first0: t, key: 1, game: Math.random(), mem: { act: Array(n).fill(1), raise: Array(n).fill(.3) }, past: [], log: "" };
      this.deal(s); return s;
    },
    deal(s) { s.phase = "pick"; s.st = s.chips.map(c => c > 0 ? 1 : 0); s.in = s.chips.map((c, i) => { const a = Math.min(c, ANTE[s.r]); s.chips[i] -= a; return a; }); s.bet = ANTE[s.r]; s.raises = 0; s.up = s.up.map(() => null); s.down = s.down.map(() => null); s.acted = s.st.map(() => false); s.res = null; s.turn = -1; s.say = s.st.map(() => ""); s.log = `Hand ${s.r + 1} of 6: <b>${KIND[s.kinds[s.r]].n}</b>. Pick one card to show and one to hide.`; },
    waiting: s => s.auto ? [] : s.phase === "pick" ? live(s).filter(i => s.up[i] == null) : [s.turn],
    legal(s, i, m) {
      if (!m) return false; if (s.phase === "pick") return m.k === "pick" && m.up !== m.down && s.hands[i].includes(m.up) && s.hands[i].includes(m.down) && s.up[i] == null;
      return m.k === "call" || (m.k === "fold" && need(s, i) > 0) || (m.k === "raise" && s.raises < MAXR && [0, 1, 2].includes(m.x) && s.chips[i] > need(s, i));
    },
    apply(s, i, m) {
      if (s.phase === "pick") {
        s.up[i] = m.up; s.down[i] = m.down; if (live(s).some(j => s.up[j] == null)) return;
        s.key++; for (const j of live(s)) { s.hands[j] = s.hands[j].filter(c => c !== s.up[j] && c !== s.down[j]); s.seen[j].push(s.up[j]); }
        s.phase = "bet"; s.turn = this.next(s, (s.first + s.r - 1 + s.n) % s.n); s.log = `Cards are down. {${s.turn}|You begin|They begin}.`; return;
      }
      s.key++; const d = need(s, i), pay = x => { x = Math.min(x, s.chips[i]); s.chips[i] -= x; s.in[i] += x; return x; }; s.acted[i] = true; s.mem.act[i]++;
      if (m.k === "fold") { s.st[i] = 2; s.say[i] = "Fold"; s.log = `{${i}} folded.`; }
      else if (m.k === "call") { const p = pay(d); s.say[i] = d ? "Call" : "Check"; s.log = d ? `{${i}} called with <b>${p}</b>.` : `{${i}} checked.`; }
      else { const by = m.x === 2 ? 1e4 : size(s, m.x), p = pay(d + by), up = s.in[i] - s.bet; if (up > 0) { s.bet = s.in[i]; s.acted = s.acted.map((_, j) => j === i); } s.raises++; s.mem.raise[i]++; s.say[i] = s.chips[i] ? "Raise" : "All in"; s.log = s.chips[i] ? `{${i}} raised by <b>${up}</b>.` : `{${i}} went <b>all in</b> with ${p}.`; }
      const l = live(s); if (l.length === 1) return this.show(s);
      s.turn = this.next(s, i); if (s.turn < 0) this.show(s);
    },
    // the next one who still has something to decide, or -1 when the betting is over
    next(s, i) { const l = live(s), can = l.filter(j => s.chips[j] > 0); for (let k = 1; k <= s.n; k++) { const j = (i + k) % s.n; if (!can.includes(j)) continue; if (need(s, j) > 0) return j; if (!s.acted[j] && (can.length > 1)) return j; } return -1; },
    show(s) {
      const l = live(s), total = s.in.reduce((a, b) => a + b, 0), got = s.in.map(() => 0), kind = s.kinds[s.r], W = new Set(); s.turn = -1;
      const inn = s.in.slice(); while (inn.some(x => x > 0)) { const m = Math.min(...inn.filter(x => x > 0)); let pot = 0; const who = []; inn.forEach((x, i) => { if (x > 0) { pot += m; inn[i] -= m; if (l.includes(i)) who.push(i); } }); const el = who.length ? who : l, w = el.length === 1 ? el : best(kind, el.map(i => ({ i, a: s.up[i], b: s.down[i] }))); w.forEach((i, k) => { const g = Math.floor(pot / w.length) + (k < pot % w.length ? 1 : 0); got[i] += g; if (el.length > 1 || l.length === 1) W.add(i); }); }
      got.forEach((g, i) => { s.chips[i] += g; }); const open = l.length > 1; if (open) l.forEach(i => s.seen[i].push(s.down[i]));
      s.res = { got, win: [...W], open, pot: total, all: l }; s.past.push({ k: kind, w: [...W], pot: total }); s.phase = "show"; s.auto = open ? 6000 : 2600;
      s.log = open ? `${[...W].map(i => `{${i}}`).join(" and ")} won <b>${[...W].reduce((a, i) => a + got[i], 0)}</b> chips.` : `Everybody else folded. {${l[0]}} won <b>${total}</b>, and nobody sees the secret card.`;
    },
    step(s) {
      s.key++; const alive = s.chips.filter(c => c > 0).length; s.r++;
      if (s.r > 5 || alive < 2) { s.r = Math.min(5, s.r); s.phase = "end"; s.winner = s.chips.map((c, i) => ({ i, v: c * 100 + s.hands[i].reduce((a, b) => a + b, 0) + Math.random() * .9 })).sort((a, b) => b.v - a.v)[0].i; return; }
      this.deal(s);
    },
    view(s, i) { const open = s.phase === "show" && s.res.open; return { n: s.n, hand: s.hands[i], kinds: s.kinds, r: s.r, chips: s.chips, st: s.st, in: s.in, pot: s.in.reduce((a, b) => a + b, 0), up: s.phase === "pick" ? s.up.map((c, j) => j === i ? c : null) : s.up, down: s.down.map((c, j) => c != null && (j === i || (open && s.res.all.includes(j))) ? c : null), ready: s.up.map(c => c != null), seen: s.seen, say: s.say, past: s.past, res: s.res, phase: s.phase, turn: s.turn, first: s.first, toCall: Math.min(need(s, i), s.chips[i]), raises: s.raises < MAXR && s.chips[i] > need(s, i) ? [0, 1, 2].map(x => Math.min(s.chips[i], need(s, i) + (x === 2 ? 1e4 : size(s, x)))) : null, turnKey: s.key, gameKey: s.game }; },
    // how good a pair is in a hand, 0 to 1, against somebody who plays this hand fairly well
    power(kind, a, b) { const q = KIND[kind]; if (q.second) { const t = a + b; return Math.max(0, 1 - Math.abs(t - 20) / 9); } return { 0: (a + b - 3) / 24, 1: (27 - a - b) / 24, 2: (Math.abs(a - b) - 1) / 12, 3: 1 - (Math.abs(a - b) - 1) / 5 + (a + b - 15) / 60, 4: 1 - Math.abs(a + b - 15) / 7 + Math.max(a, b) / 70 - .15 }[kind]; },
    bot(v, i, mem, o = {}) {
      if (v.phase === "pick") {
        // try many ways to spread the cards left over the hands left, take a good one (not always the best)
        const kinds = v.kinds.slice(v.r); let top = null;
        for (let t = 0; t < (o.plans || 220); t++) { const h = mix(v.hand.slice()); let u = 0; const pr = kinds.map((k, j) => { const a = h[2 * j], b = h[2 * j + 1], p = Math.max(0, Math.min(1.05, this.power(k, a, b))); u += p * p * p * (ANTE[v.r + j] + 2); return [a, b, p]; }); u += Math.random() * (o.noise ?? 1.2); if (!top || u > top.u) top = { u, a: pr[0][0], b: pr[0][1] }; }
        // show the card that gives less away: mostly the one that makes the hand look as good as it gets
        const k = v.kinds[v.r], look = c => { let s = 0, n = 0; for (let x = 1; x < 15; x++) if (x !== c) { s += this.power(k, c, x); n++; } return s / n; }, hi = look(top.a) >= look(top.b); return (Math.random() < .68) === hi ? { k: "pick", up: top.a, down: top.b } : { k: "pick", up: top.b, down: top.a };
      }
      const k = v.kinds[v.r], foes = v.st.map((x, j) => x === 1 && j !== i ? j : -1).filter(j => j >= 0), N = o.n || 90; let win = 0;
      const opt = foes.map(j => { const c = [], ag = v.say[j] === "Raise" || v.say[j] === "All in" ? 5 : v.say[j] === "Call" ? 3.6 : 2.4; let z = 0; for (let x = 1; x < 15; x++) if (!v.seen[j].includes(x)) { z += Math.exp(ag * Math.max(0, Math.min(1, this.power(k, v.up[j], x)))); c.push([x, z]); } return { j, c, z }; });
      for (let t = 0; t < N; t++) { const l = [{ i, a: v.up[i], b: v.down[i] }]; for (const q of opt) { const r = Math.random() * q.z; l.push({ i: q.j, a: v.up[q.j], b: q.c.find(x => r < x[1])[0] }); } const w = best(k, l); if (w.includes(i)) win += 1 / w.length; }
      const eq = win / N + (Math.random() - .5) * (o.noise ?? .08), fair = 1 / (foes.length + 1), d = v.toCall, odds = d / (v.pot + d), last = v.r === 5, behind = last && v.chips[i] + v.in[i] < Math.max(...v.chips) * .8, B = o.bluff ?? .13;
      if (v.raises) { if (eq > fair + .3 || (behind && eq > fair + .1)) { const x = eq > .8 && (foes.length < 2 || eq > .88) && (v.r > 1 || eq > .93) ? (Math.random() < .3 ? 2 : 1) : Math.random() < .5 ? 1 : 0; if (Math.random() < .85) return { k: "raise", x }; } else if (eq > fair + .14 && Math.random() < .5) return { k: "raise", x: 0 }; else if (Math.random() < B * (d ? .35 : 1)) return { k: "raise", x: Math.random() < .5 ? 1 : 0 }; }
      if (!d) return { k: "call" };
      return eq > odds + .03 + Math.min(.1, d / 400) ? { k: "call" } : { k: "fold" };
    },
  };
})();
if (typeof module !== "undefined") module.exports = NoLuckRules;
