// Skull rules: 3 roses and 1 skull each. Stack cards face down, then bid how many roses you can turn over (your own stack first). Win two bids.
const SkullRules = {
  init(n) { const t = Math.random() * n | 0; return { have: Array.from({ length: n }, () => ["r", "r", "r", "s"]), down: Array.from({ length: n }, () => []), up: Array.from({ length: n }, () => []), wins: Array(n).fill(0), passed: Array(n).fill(false), bid: 0, bidder: -1, turn: t, phase: "put", key: 1, game: Math.random(), log: "Everyone puts one card face down." }; },
  alive: s => s.have.map((h, i) => h.length ? i : -1).filter(i => i >= 0),
  after(s, i, ok = () => true) { const n = s.have.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (s.have[j].length && ok(j)) return j; } return i; },
  total: s => s.down.reduce((a, d) => a + d.length, 0),
  inHand(s, i) { const h = s.have[i].slice(); s.down[i].forEach(c => h.splice(h.indexOf(c), 1)); return h; },
  waiting: s => s.auto ? [] : [s.turn],
  legal(s, i, m) {
    if (!m) return false;
    if (s.phase === "put") { if (m.k === "put") return this.inHand(s, i).includes(m.c); return m.k === "bid" && this.alive(s).every(j => s.down[j].length) && Number.isInteger(m.n) && m.n >= 1 && m.n <= this.total(s); }
    if (s.phase === "bid") return m.k === "pass" || (m.k === "bid" && Number.isInteger(m.n) && m.n > s.bid && m.n <= this.total(s));
    if (s.phase === "flip") return m.k === "flip" && m.p !== i && !!s.down[m.p] && s.up[m.p].length < s.down[m.p].length;
    return s.phase === "lose" && m.k === "lose" && s.have[i].includes(m.c);
  },
  apply(s, i, m) {
    s.key++;
    if (m.k === "put") { s.down[i].push(m.c); s.log = `{${i}} added a card.`; s.turn = this.after(s, i); }
    else if (m.k === "bid") { s.bid = m.n; s.bidder = i; s.log = `{${i}} bid <b>${m.n}</b> rose${m.n > 1 ? "s" : ""}.`; s.phase = "bid"; if (m.n === this.total(s)) return this.flipOwn(s); s.turn = this.after(s, i, j => !s.passed[j]); if (s.turn === i) this.flipOwn(s); }
    else if (m.k === "pass") { s.passed[i] = true; s.log = `{${i}} passed. The bid is <b>${s.bid}</b>.`; s.turn = this.after(s, i, j => !s.passed[j]); if (s.turn === s.bidder) this.flipOwn(s); }
    else if (m.k === "flip") this.flip(s, m.p);
    else if (m.k === "lose") { s.have[i].splice(s.have[i].indexOf(m.c), 1); this.fresh(s, i); }
  },
  flipOwn(s) { s.turn = s.bidder; s.phase = "own"; s.auto = 1100; s.log = `{${s.bidder}} must find <b>${s.bid}</b> rose${s.bid > 1 ? "s" : ""}, own cards first.`; },
  count: s => s.up.reduce((a, u) => a + u.length, 0),
  flip(s, p) {
    const c = s.down[p][s.down[p].length - 1 - s.up[p].length], b = s.bidder; s.up[p].push(c);
    if (c === "s") { s.phase = "skull"; s.hit = p; s.auto = 2200; s.log = `<b>Skull!</b> {${p}} put it there.`; return; }
    if (this.count(s) >= s.bid) { s.phase = "won"; s.auto = 2000; s.wins[b]++; s.log = `<b>${s.bid}</b> rose${s.bid > 1 ? "s" : ""}! {${b}} won the bid.`; return; }
    if (s.up[b].length < s.down[b].length) { s.phase = "own"; s.auto = 850; } else s.phase = "flip";
    s.log = `A rose. <b>${s.bid - this.count(s)}</b> to go.`;
  },
  step(s) {
    s.key++; const b = s.bidder;
    if (s.phase === "own") return this.flip(s, b);
    if (s.phase === "won") { if (s.wins[b] >= 2) { s.winner = b; return; } return this.fresh(s, b); }
    if (s.phase === "skull") {
      if (s.hit === b && s.have[b].length > 1) { s.phase = "lose"; s.turn = b; s.log = `{${b}} hit {${b}|your|their} own skull and must lose a card.`; return; }
      s.have[b].splice(Math.random() * s.have[b].length | 0, 1); this.fresh(s, s.have[b].length ? b : s.hit === b ? this.after(s, b) : s.hit);
    }
  },
  fresh(s, first) {
    const a = this.alive(s); if (a.length === 1) { s.winner = a[0]; return; }
    const out = !s.have[s.bidder].length; s.down = s.down.map(() => []); s.up = s.up.map(() => []); s.passed = s.have.map(h => !h.length); s.bid = 0; s.phase = "put"; s.turn = s.have[first].length ? first : this.after(s, first);
    s.log = (out ? `{${s.bidder}} {${s.bidder}|are|is} out. ` : "") + "New round. Everyone puts one card down."; s.bidder = -1;
  },
  view: (s, i) => ({ hand: SkullRules.inHand(s, i), have: s.have.map(h => h.length), cards: s.have[i], myDown: s.down[i], down: s.down.map(d => d.length), up: s.up, wins: s.wins, passed: s.passed, bid: s.bid, bidder: s.bidder, turn: s.turn, phase: s.phase, canBid: SkullRules.alive(s).every(j => s.down[j].length), total: SkullRules.total(s), turnKey: s.key, gameKey: s.game }),
  bot(v, i) {
    if (v.phase === "lose") return { k: "lose", c: v.cards.includes("s") && Math.random() < .35 ? "s" : v.cards[0] };
    if (v.phase === "flip") { const o = v.down.map((d, p) => p !== i && v.up[p].length < d ? p : -1).filter(p => p >= 0).sort((a, b) => (v.passed[b] - v.passed[a]) * .3 + (v.down[a] - v.down[b]) * .3 + Math.random() - .5); return { k: "flip", p: o[0] }; }
    const skull = v.myDown.includes("s"), own = v.myDown.length, others = v.have.filter((h, p) => h && p !== i).length, safe = own + Math.round(others * (.3 + Math.random() * .35));
    if (v.phase === "bid") { const n = v.bid + 1; if (n > v.total) return { k: "pass" }; return (skull ? n < own + 2 && Math.random() < .3 : n <= safe && Math.random() < .8) ? { k: "bid", n } : { k: "pass" }; }
    if (v.canBid && (!v.hand.length || Math.random() < .16 + own * .16)) return { k: "bid", n: Math.max(1, Math.min(v.total, skull ? 1 + (Math.random() * 2 | 0) : Math.max(1, own - (Math.random() < .3 ? 1 : 0)))) };
    const canS = v.hand.includes("s"), canR = v.hand.includes("r");
    return { k: "put", c: canS && (!canR || Math.random() < (own ? .22 : .3)) ? "s" : "r" };
  },
};
if (typeof module !== "undefined") module.exports = SkullRules;
