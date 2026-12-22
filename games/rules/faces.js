// Good Face Bad Face rules. 3 players, 10 good + 5 bad faces, 5 cards each. First to 4 good faces in their party wins.
const FacesRules = {
  ask: o => `{${o}|Pick 1 to 5 cards for your stack. Card 1 goes on top.|A new stack is being made…}`,
  init() {
    const d = []; for (let i = 0; i < 15; i++) d.push({ id: i, good: i < 10 });
    for (let i = 14; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[d[i], d[j]] = [d[j], d[i]]; }
    const o = Math.random() * 3 | 0;
    return { hands: [d.slice(0, 5), d.slice(5, 10), d.slice(10)], party: [[], [], []], trust: [.5, .5, .5], owner: o, holder: o, stack: null, claim: "", flips: 0, shown: null, phase: "build", key: 1, game: Math.random(), log: this.ask(o) };
  },
  waiting: s => s.auto ? [] : [s.phase === "build" ? s.owner : s.holder],
  legal(s, i, m) {
    if (!m) return false;
    if (s.phase === "build") return m.k === "build" && Array.isArray(m.c) && m.c.length > 0 && m.c.length < 6 && new Set(m.c).size === m.c.length && m.c.every(id => s.hands[i].some(c => c.id === id)) && ["", "good", "bad"].includes(m.say);
    return m.k === "take" || (m.k === "pass" && s.holder !== s.owner);
  },
  apply(s, i, m) {
    s.key++;
    if (m.k === "build") {
      s.stack = m.c.map(id => s.hands[i].find(c => c.id === id)); s.hands[i] = s.hands[i].filter(c => !m.c.includes(c.id)); s.claim = m.say; s.phase = "hold"; s.flips = 0; s.holder = (i + 1) % 3;
      s.log = `{${i}} put down <b>${s.stack.length}</b> card${s.stack.length > 1 ? "s" : ""}${m.say ? ` and {${i}|say|says} “${m.say === "good" ? "All good faces" : "Careful…"}”` : ""}.`;
    } else if (m.k === "take") {
      const c = s.stack.shift(); s.shown = { c, by: i }; s.auto = 1300; s.log = `{${i}} turned over a <b>${c.good ? "good" : "bad"} face</b>.`;
      if (s.claim) { const ok = (s.claim === "good") === c.good; s.trust[s.owner] = Math.max(.1, Math.min(.9, s.trust[s.owner] + (ok ? .1 : -.15))); }
    } else { s.log = `{${i}} ${s.flips ? "stopped and passed" : "passed"} the stack on.`; this.next(s); }
  },
  step(s) {
    if (s.phase === "end") return this.newStack(s);
    const { c, by: i } = s.shown, P = s.party[i]; s.shown = null; s.flips++; s.key++;
    if (c.good) {
      const b = P.findIndex(x => !x.good);
      if (b >= 0) { s.hands[i].push(P.splice(b, 1)[0], c); s.log = `The good face cheered up a bad one. Both go back to {${i}|your|their} hand.`; }
      else { P.push(c); s.log = `A <b>good face</b> joins {${i}|your|their} party.`; if (P.length >= 4) { s.winner = i; return; } }
      if (s.holder === s.owner || !s.stack.length) return this.end(s);
      return;
    }
    const g = P.filter(x => x.good);
    if (g.length) { s.party[i] = P.filter(x => !x.good); s.hands[i].push(...g); s.party[i].push(c); s.log = `The <b>bad face</b> scared off ${g.length} good face${g.length > 1 ? "s" : ""}.`; }
    else { P.push(c); if (P.length >= 3) { s.hands[i].push(...P); s.party[i] = []; s.log = `Three <b>bad faces</b>! They all go back to {${i}|your|their} hand.`; } else s.log = `A <b>bad face</b> stays in front of {${i}|you|them}.`; }
    if (s.holder === s.owner || !s.stack.length) return this.end(s);
    this.next(s);
  },
  next(s) { s.holder = (s.holder + 1) % 3; s.flips = 0; if (s.holder === s.owner) s.log += ` It's back to {${s.owner}|you|its owner}: turn one over.`; },
  end(s) { if (s.stack.length) { s.hands[s.owner].push(...s.stack); s.log += " Leftovers go back."; } s.stack = []; s.phase = "end"; s.auto = 1700; },
  newStack(s) {
    s.stack = null; s.claim = ""; s.key++; s.phase = "build";
    for (let k = 0; k < 3; k++) { s.owner = (s.owner + 1) % 3; if (s.hands[s.owner].length) break; }
    s.holder = s.owner; s.log = this.ask(s.owner);
  },
  view: (s, i) => ({ hand: s.hands[i].slice().sort((a, b) => a.id - b.id), n: s.hands.map(h => h.length), party: s.party, trust: s.trust, owner: s.owner, holder: s.holder, turn: s.phase === "build" ? s.owner : s.holder, stack: s.stack ? s.stack.length : 0, claim: s.claim, flips: s.flips, shown: s.shown, phase: s.phase, turnKey: s.key, gameKey: s.game }),
  bot(v, i) {
    if (v.phase === "build") {
      const g = v.hand.filter(c => c.good), b = v.hand.filter(c => !c.good), n = 1 + (Math.random() * Math.min(5, v.hand.length) | 0), c = [];
      if (b.length && g.length && Math.random() < .3) c.push(g.pop());
      while (c.length < n && b.length) c.push(b.pop()); while (c.length < n && g.length) c.push(g.pop());
      const bad = c.some(x => !x.good), honest = Math.random() < [.7, .8, .35][i % 3];
      return { k: "build", c: c.map(x => x.id), say: Math.random() < .3 ? "" : honest === bad ? "bad" : "good" };
    }
    if (v.holder === v.owner) return { k: "take" };
    const seen = v.hand.concat(...v.party), ub = 5 - seen.filter(c => !c.good).length, ug = 10 - seen.filter(c => c.good).length, t = v.trust[v.owner] > .55, goods = v.party[i].filter(c => c.good).length;
    let p = ub + ug ? ub / (ub + ug) : 0; if (v.stack < 3) p += .06; if (v.claim === "good") p += t ? -.08 : .08; if (v.claim === "bad") p += t ? .1 : -.05;
    const ok = p <= [.58, .52, .63][i % 3] + (goods ? 0 : .15) - goods * .05 + (Math.random() - .5) * .12;
    return { k: ok && (!v.flips || Math.random() < .8) ? "take" : "pass" };
  },
};
if (typeof module !== "undefined") module.exports = FacesRules;
