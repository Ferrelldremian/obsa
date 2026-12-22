// No Thanks! rules: cards 3-35 with 9 hidden away. Take the card (and its chips) or pay a chip to say no. Runs only count their lowest card. Low score wins.
const NoThanksRules = {
  init(n) { const d = []; for (let i = 3; i <= 35; i++) d.push(i); for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[d[i], d[j]] = [d[j], d[i]]; } d.length = 24; const t = Math.random() * n | 0; return { deck: d, card: d.pop(), pot: 0, chips: Array(n).fill(n > 5 ? 9 : 11), cards: Array.from({ length: n }, () => []), turn: t, key: 1, game: Math.random(), log: "Take the card, or pay a chip to say no thanks." }; },
  waiting: s => [s.turn],
  legal: (s, i, m) => !!m && (m.k === "take" || (m.k === "no" && s.chips[i] > 0)),
  sum(c) { const a = c.slice().sort((x, y) => x - y); return a.reduce((t, x, k) => t + (a[k - 1] === x - 1 ? 0 : x), 0); },
  apply(s, i, m) {
    s.key++;
    if (m.k === "no") { s.chips[i]--; s.pot++; s.turn = (i + 1) % s.chips.length; s.log = `{${i}} said <b>no thanks</b>.`; return; }
    s.cards[i].push(s.card); s.cards[i].sort((a, b) => a - b); s.chips[i] += s.pot; s.log = `{${i}} took the <b>${s.card}</b>${s.pot ? ` and ${s.pot} chip${s.pot > 1 ? "s" : ""}` : ""}.`; s.pot = 0; s.card = s.deck.pop() || 0;
    if (!s.card) { s.score = s.cards.map((c, k) => this.sum(c) - s.chips[k]); let w = 0; s.score.forEach((x, k) => { if (x < s.score[w]) w = k; }); s.winner = w; s.turn = -1; }
  },
  step() {},
  view: (s, i) => ({ card: s.card, pot: s.pot, left: s.deck.length, chips: s.winner != null ? s.chips : s.chips.map((c, k) => k === i ? c : -1), cards: s.cards, score: s.score || null, turn: s.turn, turnKey: s.key, gameKey: s.game }),
  bot(v, i) {
    if (!v.chips[i]) return { k: "take" };
    const cost = NoThanksRules.sum(v.cards[i].concat(v.card)) - NoThanksRules.sum(v.cards[i]) - v.pot;
    if (cost <= 0) return { k: v.cards.some((c, k) => k !== i && (c.includes(v.card - 1) || c.includes(v.card + 1))) || v.chips[i] < 4 || Math.random() < .5 || cost < -4 ? "take" : "no" };
    return { k: cost < 5 + Math.max(0, 7 - v.chips[i]) * 1.6 + Math.random() * 4 ? "take" : "no" };
  },
};
if (typeof module !== "undefined") module.exports = NoThanksRules;
