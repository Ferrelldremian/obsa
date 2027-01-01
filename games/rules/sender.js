// Return to Sender rules (3-6). Everybody has the same eight letters. Send one face down and say what it is. The other one opens it, or sends it back
// so that YOU open it, or pays 1 point to look inside and passes it on with his own words. A true word is worth 1 point.
const SenderRules = (() => {
  // 0-3 are good for whoever opens it, 4-7 are bad
  const K = [{ n: "Love letter", a: "a love letter", v: 3 }, { n: "Money", a: "money", v: 2 }, { n: "Postcard", a: "a postcard", v: 1 }, { n: "Thief", a: "a thief", v: 2, t: 2 }, { n: "Chain letter", a: "a chain letter", v: -1 }, { n: "Bill", a: "a bill", v: -2 }, { n: "Bomb", a: "a bomb", v: -3 }, { n: "Fine", a: "a fine", v: -2, t: -2 }];
  const TURNS = { 3: 7, 4: 7, 5: 6, 6: 5 }, rnd = n => Math.random() * n | 0;
  const pickBy = (l, t) => { const top = Math.max(...l.map(x => x.u)); let z = 0; const w = l.map(x => z += Math.exp((x.u - top) / t)), r = Math.random() * z; return l[w.findIndex(y => r < y)]; };
  return {
    K, TURNS, limit: () => 60000,
    init(n) {
      const t = rnd(n);
      return { n, rest: Array.from({ length: n }, () => [0, 1, 2, 3, 4, 5, 6, 7]), pts: Array(n).fill(5), true: Array(n).fill(0), t: 0, turn: t, first: t, phase: "send", env: null, res: null, key: 1, game: Math.random(), mem: { tr: Array(n).fill(2), cl: Array(n).fill(4), op: Array.from({ length: n }, () => [[2.2, 4], [1.8, 4]]) }, log: "" };
    },
    waiting: s => s.auto ? [] : [s.phase === "get" || s.phase === "fwd" ? s.env.to : s.turn],
    legal(s, i, m) {
      if (!m) return false; const to = p => Number.isInteger(p) && p >= 0 && p < s.n && p !== i, o = s.env ? s.env.had[0] : i, say = s.rest[o].includes(m.say);   // you can only say a letter the first sender may still have
      if (s.phase === "send") return m.k === "send" && s.rest[i].includes(m.c) && to(m.p) && say;
      if (s.phase === "fwd") return m.k === "fwd" && to(m.p) && !s.env.had.includes(m.p) && say;
      return m.k === "open" || m.k === "back" || (m.k === "look" && s.env.had.length < s.n && s.pts[i] > 0);
    },
    apply(s, i, m) {
      s.key++; const e = s.env;
      if (m.k === "send") { s.env = { c: m.c, say: m.say, said: [m.say], from: i, to: m.p, had: [i, m.p] }; s.phase = "get"; s.log = ""; }
      else if (m.k === "look") { s.phase = "fwd"; s.pts[i]--; s.log = `{${i}} paid 1 point to look inside, and must pass it on.`; }
      else if (m.k === "fwd") { Object.assign(e, { say: m.say, from: i, to: m.p }); e.said.push(m.say); e.had.push(m.p); s.phase = "get"; s.log = "It was passed on."; }
      else {
        const o = m.k === "open" ? i : e.from, x = m.k === "open" ? e.from : i, k = K[e.c], was = s.pts.slice(), mo = s.mem.op[i][e.say < 4 ? 0 : 1];
        mo[1]++; if (m.k === "open") mo[0]++; s.mem.cl[e.from]++;
        if (k.t) { const a = k.t > 0 ? x : o, b = k.t > 0 ? o : x, g = Math.min(2, s.pts[a]); s.pts[a] -= g; s.pts[b] += g; } else s.pts[o] = Math.max(0, s.pts[o] + k.v);
        const ok = e.say === e.c; if (ok) { s.pts[e.from]++; s.true[e.from]++; s.mem.tr[e.from]++; }
        s.rest[e.had[0]] = s.rest[e.had[0]].filter(c => c !== e.c); s.res = { o, x, c: e.c, say: e.say, from: e.from, ok, back: m.k === "back", d: s.pts.map((p, j) => p - was[j]) }; s.phase = "show"; s.auto = 3800;
        s.log = `${m.k === "back" ? `{${i}} sent it back. ` : ""}{${o}} opened <b>${k.a}</b>.`;
      }
    },
    step(s) {
      s.key++; s.env = null; s.res = null; s.t++;
      if (s.t >= TURNS[s.n] * s.n) { s.phase = "end"; s.winner = s.pts.map((p, i) => ({ i, v: p * 100 + s.true[i] + Math.random() * .9 })).sort((a, b) => b.v - a.v)[0].i; return; }
      s.turn = (s.first + Math.floor(s.t / s.n) + s.t) % s.n; s.phase = "send"; s.log = "";
    },
    view(s, i) { const e = s.env; return { n: s.n, rest: s.rest, pts: s.pts, round: Math.min(TURNS[s.n], Math.floor(s.t / s.n) + 1), rounds: TURNS[s.n], env: e && { say: e.say, said: e.said, from: e.from, to: e.to, had: e.had, c: s.phase === "show" || (e.had.includes(i) && !(s.phase === "get" && e.to === i)) ? e.c : null }, res: s.res, phase: s.phase, turn: s.phase === "get" || s.phase === "fwd" ? e.to : s.turn, turnKey: s.key, gameKey: s.game }; },
    // what it does to me and to the other one when I open kind k
    hit(k, me, ot) { const q = K[k]; if (q.t) return q.t > 0 ? [Math.min(2, ot), -Math.min(2, ot)] : [-Math.min(2, me), Math.min(2, me)]; return [Math.max(-me, q.v), 0]; },
    // how likely each letter is, from what the first sender may still have and everything that was said about it
    belief(rest, said, had, mem) { let z = 0; const w = rest.map(k => { let x = 1; said.forEach((y, a) => { const h = Math.min(.9, mem.tr[had[a]] / mem.cl[had[a]]); x *= rest.length < 2 ? 1 : k === y ? h : (1 - h) / (rest.length - 1); }); z += x; return x; }); return rest.map((k, a) => [k, w[a] / (z || 1)]); },
    care: (v, i, j) => { const top = Math.max(...v.pts.filter((_, q) => q !== i)); return (v.pts[j] === top ? .55 : .25) + (v.n === 3 ? .1 : 0); },
    // how much better opening is than sending back, for player i, when j sent it
    worth(v, i, j, rest, said, had, mem) { const a = this.care(v, i, j); let u = 0; for (const [k, q] of this.belief(rest, said, had, mem)) { const [m1, x1] = this.hit(k, v.pts[i], v.pts[j]), [m2, x2] = this.hit(k, v.pts[j], v.pts[i]); u += q * (m1 - a * x1 - x2 + a * m2); } return u; },
    bot(v, i, mem, o = {}) {
      const T = o.t ?? .7;
      if (v.phase === "get") {
        const e = v.env, d = this.worth(v, i, e.from, v.rest[e.had[0]], e.said, e.had, mem), l = [{ k: "open", u: d / 2 }, { k: "back", u: -d / 2 }]; if (e.had.length < v.n && v.pts[i] > 0) l.push({ k: "look", u: o.look ?? .2 }); return { k: pickBy(l, T).k };
      }
      const l = [], fwd = v.phase === "fwd", e = v.env, src = fwd ? e.had[0] : i, rest = v.rest[src], late = v.round / v.rounds;
      for (let p = 0; p < v.n; p++) { if (p === i || (fwd && e.had.includes(p))) continue; const a = this.care(v, i, p);
        for (const y of rest) { const q = mem.op[p][y < 4 ? 0 : 1], d = this.worth(v, p, i, rest, fwd ? [...e.said, y] : [y], fwd ? e.had : [i], mem), po = .5 / (1 + Math.exp(-d / .7)) + .5 * q[0] / q[1];
          for (const c of fwd ? [e.c] : rest) { const [m1, x1] = this.hit(c, v.pts[p], v.pts[i]), [m2, x2] = this.hit(c, v.pts[i], v.pts[p]); l.push({ c, p, say: y, u: po * (x1 - a * m1) + (1 - po) * (m2 - a * x2) + (y === c ? 1 : 0) }); } } }
      const x = pickBy(l, T * .6); return fwd ? { k: "fwd", p: x.p, say: x.say } : { k: "send", c: x.c, p: x.p, say: x.say };
    },
  };
})();
if (typeof module !== "undefined") module.exports = SenderRules;
