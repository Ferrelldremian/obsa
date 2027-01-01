// My Trap, Your Gold rules (3-6). Everybody has the same eight cards: gold 1 to 5, a lantern and two traps. Four tunnels, two secret cards from everybody in each.
// Before every next card everybody still inside secretly decides: deeper or out. Whoever gets out shares the gold lying there.
// A trap ends the tunnel: its owner takes all the gold if still inside, and 2 more from everybody else who is.
const TrapRules = (() => {
  const LAMP = 7, TRAP = 9, CARDS = [1, 2, 3, 4, 5, LAMP, TRAP, TRAP], WILD = [2, 3, 4], TUN = 4, FINE = 2, rnd = n => Math.random() * n | 0;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const less = (h, l) => { h = h.slice(); for (const c of l) { const k = h.indexOf(c); if (k < 0) return null; h.splice(k, 1); } return h; };
  const pickW = l => { let z = 0; const w = l.map(x => z += x.w), r = Math.random() * z; return l[w.findIndex(y => r < y)]; };
  return {
    LAMP, TRAP, TUN, FINE, limit: () => 45000,
    init(n) { return { n, r: 0, hands: Array.from({ length: n }, () => CARDS.slice()), gold: Array(n).fill(0), pick: Array(n).fill(null), pile: [], open: [], pot: 0, ins: Array(n).fill(true), go: Array(n).fill(null), got: Array(n).fill(0), rest: null, peek: null, phase: "pick", key: 1, game: Math.random(), mem: { brave: Array(n).fill(1.5), ask: Array(n).fill(3) }, log: "First tunnel. Hide <b>two cards</b> in it." }; },
    waiting: s => s.auto ? [] : s.phase === "pick" ? s.pick.map((p, i) => p ? -1 : i).filter(i => i >= 0) : s.ins.map((x, i) => x && s.go[i] == null ? i : -1).filter(i => i >= 0),
    legal(s, i, m) { if (!m) return false; if (s.phase === "pick") return m.k === "pick" && Array.isArray(m.c) && m.c.length === 2 && !!less(s.hands[i], m.c) && !s.pick[i]; return s.phase === "walk" && (m.k === "on" || m.k === "out") && s.ins[i] && s.go[i] == null; },
    apply(s, i, m) {
      if (s.phase === "pick") {
        s.pick[i] = m.c.slice(); if (s.pick.some(x => !x)) return;
        s.key++; s.pile = mix(s.pick.flatMap((l, j) => l.map(c => ({ c, o: j }))).concat(WILD.map(c => ({ c, o: -1 })))); s.pick.forEach((l, j) => { s.hands[j] = less(s.hands[j], l); });
        s.phase = "flip"; s.auto = 1500; s.log = `${s.pile.length} cards, well mixed. In you go!`; return;
      }
      s.go[i] = m.k === "on"; s.mem.ask[i]++; if (s.go[i]) s.mem.brave[i]++; if (this.waiting(s).length) return;
      s.key++; const out = s.go.map((g, j) => g === false ? j : -1).filter(j => j >= 0); s.peek = null;
      if (out.length) { const e = Math.floor(s.pot / out.length); for (const j of out) { s.ins[j] = false; s.got[j] += e; s.gold[j] += e; } s.pot -= e * out.length; s.log = `${out.map(j => `{${j}}`).join(", ")} went out with <b>${e}</b> gold${out.length > 1 ? " each" : ""}.`; } else s.log = "<b>Everybody</b> goes deeper.";
      s.gone = out; if (!s.ins.some(Boolean)) return this.done(s, "The tunnel is empty now."); s.phase = "flip"; s.auto = out.length ? 2300 : 1200;
    },
    done(s, t) { s.rest = s.pile.slice(); s.phase = "show"; s.auto = 6000; s.log += " " + t; },
    step(s) {
      s.key++; s.go = s.go.map(() => null); s.gone = null;
      if (s.phase === "show") {
        s.r++; if (s.r >= TUN) { s.r = TUN - 1; s.phase = "end"; s.winner = s.gold.map((g, i) => ({ i, v: g + Math.random() * .9 })).sort((a, b) => b.v - a.v)[0].i; return; }
        Object.assign(s, { pick: s.pick.map(() => null), pile: [], open: [], pot: 0, ins: s.ins.map(() => true), got: s.got.map(() => 0), rest: null, peek: null, phase: "pick", log: s.r === TUN - 1 ? "Last tunnel. Everybody's last two cards go in." : `Tunnel ${s.r + 1} of 4. Hide <b>two cards</b> in it.` }); return;
      }
      const x = s.pile.pop(); s.open.push(x); const inn = s.ins.map((q, i) => q ? i : -1).filter(i => i >= 0);
      if (x.c === TRAP) {
        const o = x.o; if (s.ins[o]) { let t = s.pot; for (const j of inn) if (j !== o) { const f = Math.min(FINE, s.gold[j]); s.gold[j] -= f; s.got[j] -= f; t += f; } s.gold[o] += t; s.got[o] += t; s.log = `<b>A trap!</b> {${o}} set it and got <b>${t}</b> gold.`; }
        else s.log = `<b>A trap!</b> {${o}} set it, but left too early to collect. ${s.pot ? `The ${s.pot} gold is buried.` : ""}`; s.pot = 0; return this.done(s, "");
      }
      if (x.c === LAMP) { if (s.ins[x.o] && s.pile.length) s.peek = { i: x.o, c: s.pile[s.pile.length - 1] }; s.log = `{${x.o}|Your|A} lantern.${s.peek ? "" : " Nobody is holding it."}`; }
      else { s.pot += x.c; s.log = `<b>${x.c}</b> gold. ${s.pot} ${s.pot === 1 ? "lies" : "lie"} there now.`; }
      if (!s.pile.length) { const e = Math.floor(s.pot / inn.length); for (const j of inn) { s.gold[j] += e; s.got[j] += e; } s.pot = 0; return this.done(s, `The end of the tunnel: ${e} for everybody inside.`); }
      s.phase = "walk";
    },
    view(s, i) { const all = s.phase === "show" || s.phase === "end"; return { n: s.n, r: s.r, hand: s.hands[i], hands: s.hands.map((h, j) => j === i || s.phase === "pick" || all ? h : h.concat(s.pick[j] || []).sort((a, b) => a - b)), my: s.pick[i], picked: s.pick.map(p => !!p), gold: s.gold, got: s.got, ins: s.ins, pot: s.pot, open: s.open, num: s.pile.length, peek: s.peek && s.peek.i === i ? s.peek.c : null, lit: s.peek ? s.peek.i : -1, gone: s.gone || [], my_go: s.go[i], rest: all ? s.rest : null, phase: s.phase, turn: -1, turnKey: s.key, gameKey: s.game }; },
    bot(v, i, mem, o = {}) {
      const T = o.t ?? .3;
      if (v.phase === "pick") { const l = [], W = o.w || [.25, .65, 2]; for (let a = 0; a < v.hand.length; a++) for (let b = a + 1; b < v.hand.length; b++) { const c = [v.hand[a], v.hand[b]], tr = c.filter(x => x === TRAP).length, la = c.includes(LAMP); l.push({ c, w: (tr === 2 ? W[0] : tr ? W[1] : 1) * (la && tr ? W[2] : 1) }); } return { k: "pick", c: pickW(l).c }; }
      if (v.peek) return { k: v.peek.c === TRAP && v.peek.o !== i ? "out" : v.peek.c === TRAP || v.num > 1 || Math.random() < .5 ? "on" : "out" };
      // what may still lie in there: my own cards I know, for the others guess from what they still have
      const inn = v.ins.map((q, j) => q ? j : -1).filter(j => j >= 0), by = j => v.open.filter(x => x.o === j).map(x => x.c), M = o.m || 40, share = v.pot, liv = inn.length; let on = 0;
      const mineLeft = less(v.my, by(i)) || [], wild = less(WILD, by(-1)) || [];
      const stay = inn.reduce((a, j) => j === i ? a : a + mem.brave[j] / mem.ask[j], 0), leave = 1 + (liv - 1 - stay), a = .8 / v.n;
      for (let t = 0; t < M; t++) {
        const pile = mineLeft.map(c => ({ c, o: i })).concat(wild.map(c => ({ c, o: -1 })));
        for (let j = 0; j < v.n; j++) if (j !== i) { const seen = by(j); let h = less(v.hands[j], seen) || []; for (let k = seen.length; k < 2 && h.length; k++) { const q = pickW(h.map(c => ({ c, w: c === TRAP ? (v.ins[j] ? 1 + .25 * v.open.length : .6) : 1 }))).c; h = less(h, [q]); pile.push({ c: q, o: j }); } }
        const x = pile[rnd(pile.length)], go = Math.max(1, 1 + stay);
        if (x.c === TRAP) on += x.o === i ? share + FINE * (go - 1) : v.ins[x.o] ? -Math.min(FINE, v.gold[i]) - a * share : 0; else { const g = x.c === LAMP ? (x.o === i ? 2 : 0) : x.c; on += (share * .9 + g) / Math.max(1, go * .75) + (mineLeft.includes(TRAP) ? 1.2 : 0); }
      }
      const u = on / M - share / leave * .95 + (o.push ?? .5); return { k: Math.random() < 1 / (1 + Math.exp(-u / T)) ? "on" : "out" };
    },
  };
})();
if (typeof module !== "undefined") module.exports = TrapRules;
