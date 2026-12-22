// Crazy Eights rules: match the suit or the number. 8 = pick any suit, 2 = next player draws two, Q = skip, A = change direction. First to empty their hand wins.
const EightsRules = {
  R: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"],
  init(n) {
    const d = []; for (let r = 0; r < 13; r++) for (let u = 0; u < 4; u++) d.push({ r, u, id: r * 4 + u }); this.mix(d);
    const c = n === 2 ? 7 : 5, h = Array.from({ length: n }, () => d.splice(0, c)); let k = d.findIndex(x => ![0, 1, 7, 11].includes(x.r)); const top = d.splice(k, 1)[0], t = Math.random() * n | 0;
    return { hands: h, deck: d, pile: [top], suit: top.u, dir: 1, turn: t, drew: null, key: 1, game: Math.random(), log: "Match the suit or the number." };
  },
  mix(d) { for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[d[i], d[j]] = [d[j], d[i]]; } },
  waiting: s => [s.turn],
  fits: (c, top, suit) => c.r === 7 || c.u === suit || c.r === top.r,
  legal(s, i, m) {
    if (!m) return false; if (m.k === "draw") return s.drew == null; if (m.k === "pass") return s.drew != null;
    const c = s.hands[i].find(x => x.id === m.c); return m.k === "play" && !!c && (s.drew == null || s.drew === c.id) && this.fits(c, s.pile[s.pile.length - 1], s.suit) && (c.r !== 7 || [0, 1, 2, 3].includes(m.u));
  },
  take(s, i, n) { let got = 0; while (n--) { if (!s.deck.length) { const top = s.pile.pop(); s.deck = s.pile; s.pile = [top]; this.mix(s.deck); } const c = s.deck.pop(); if (!c) break; s.hands[i].push(c); s.lastDraw = c.id; got++; } return got; },
  go(s, k) { const n = s.hands.length; s.turn = ((s.turn + s.dir * k) % n + n) % n; s.drew = null; },
  apply(s, i, m) {
    s.key++; const n = s.hands.length;
    if (m.k === "draw") { const g = this.take(s, i, 1), c = s.hands[i][s.hands[i].length - 1]; s.log = g ? `{${i}} drew a card.` : "No cards left to draw."; if (g && this.fits(c, s.pile[s.pile.length - 1], s.suit)) s.drew = c.id; else this.go(s, 1); return; }
    if (m.k === "pass") { s.log = `{${i}} kept the card.`; return this.go(s, 1); }
    const c = s.hands[i].find(x => x.id === m.c); s.hands[i] = s.hands[i].filter(x => x !== c); s.pile.push(c); s.suit = c.r === 7 ? m.u : c.u; s.log = `{${i}} played <b>${this.R[c.r]}${"♠♥♣♦"[c.u]}</b>.`;
    if (!s.hands[i].length) { s.winner = i; return; }
    if (c.r === 7) s.log = `{${i}} played an <b>8</b> and chose <b>${"♠♥♣♦"[m.u]}</b>.`;
    if (c.r === 0) { s.dir = -s.dir; if (n > 2) s.log += " Direction changes."; else { s.log += " Go again."; return this.go(s, 2); } }
    if (c.r === 11) { s.log += " Next player is skipped."; return this.go(s, 2); }
    if (c.r === 1) { const p = ((i + s.dir) % n + n) % n; this.take(s, p, 2); s.log += ` {${p}} drew two.`; return this.go(s, 2); }
    this.go(s, 1);
  },
  step() {},
  view: (s, i) => ({ hand: s.hands[i].slice().sort((a, b) => a.u - b.u || a.r - b.r), n: s.hands.map(h => h.length), top: s.pile[s.pile.length - 1], suit: s.suit, deck: s.deck.length, dir: s.dir, drew: s.turn === i ? s.drew : s.drew != null ? -1 : null, turn: s.turn, turnKey: s.key, gameKey: s.game }),
  bot(v, i) {
    const ok = v.hand.filter(c => (v.drew == null || v.drew === c.id) && EightsRules.fits(c, v.top, v.suit)); if (!ok.length) return { k: v.drew == null ? "draw" : "pass" };
    const nx = v.n[((i + v.dir) % v.n.length + v.n.length) % v.n.length]; ok.sort((a, b) => sc(b) - sc(a)); const c = ok[0]; function sc(x) { return x.r === 7 ? -5 : ([1, 11, 0].includes(x.r) ? (nx < 3 ? 5 : 1) : 2) + v.hand.filter(y => y.u === x.u).length * .3; }
    const cnt = [0, 0, 0, 0]; v.hand.forEach(x => { if (x !== c && x.r !== 7) cnt[x.u]++; }); return { k: "play", c: c.id, u: cnt.indexOf(Math.max(...cnt)) };
  },
};
if (typeof module !== "undefined") module.exports = EightsRules;
