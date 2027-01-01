// Said the Fox rules. Everybody owns the same seven animals. Pick three of them in secret, lay one face down each turn and SAY which animal it is: you get the power of what you said.
// The last three animals that were said may not be said again, and animals nobody says get eggs in their nest: whoever says them next gets those too. Nobody checks unless somebody calls it. There are no dealt hands, no dice and no draws: the only thing nobody knows is what the others are thinking.
const FoxRules = {
  C: ["Hen", "Fox", "Goose", "Owl", "Mouse", "Badger", "Hedgehog"], PICK: 3, CANDLES: 3, GOAL: 20, HEN: 2, FOX: 3, GOOSE: 2, OWL: 2, MOUSE: 1, PAY: 0, GROW: 1, TIP: 2, BAN: 3, LIGHT: 2,
  init(n) { const t = Math.random() * n | 0; return { n, hand: Array.from({ length: n }, () => []), laid: Array.from({ length: n }, () => []), eggs: Array(n).fill(0), fire: Array(n).fill(this.CANDLES), nest: Array(7).fill(0), quiet: Array(7).fill(0), ban: [], caught: Array(n).fill(0), proved: Array(n).fill(0), start: t, turn: t, phase: "pick", pick: [...Array(n).keys()], ok: [], pend: null, todo: [], who: -1, key: 1, game: Math.random(), log: "Everybody picks three animals in secret." }; },
  alive: s => s.fire.map((f, i) => f > 0 ? i : -1).filter(i => i >= 0),
  waiting(s) { return s.auto ? [] : s.phase === "pick" ? s.pick : s.phase === "say" ? [s.turn] : s.phase === "back" ? [s.who] : this.alive(s).filter(i => i !== (s.phase === "call" ? s.pend.by : s.pend.p) && !s.ok.includes(i)); },
  limit: s => s.phase === "call" || s.phase === "stop" ? 20000 : 75000,
  aimed: m => m === 1 || m === 3 || m === 5,
  legal(s, i, m) {
    if (!m) return false; const has = c => s.hand[i].includes(c);
    if (s.phase === "pick") return m.k === "pick" && Array.isArray(m.c) && m.c.length === this.PICK && new Set(m.c).size === this.PICK && m.c.every(c => Number.isInteger(c) && c >= 0 && c < 7);
    if (s.phase === "back") return m.k === "back" && Number.isInteger(m.x) && !!s.laid[i][m.x] && !s.laid[i][m.x].now;
    if (s.phase === "call") return m.k === "liar" || m.k === "ok" || (m.k === "stop" && s.pend.p === i && has(m.c));
    if (s.phase === "stop") return m.k === "liar" || m.k === "ok";
    if (m.k !== "say" || !has(m.c) || !Number.isInteger(m.m) || m.m < 0 || m.m > 5 || s.ban.includes(m.m)) return false;
    if (!this.aimed(m.m)) return true;
    if (!Number.isInteger(m.p) || m.p === i || !(s.fire[m.p] > 0)) return false;
    return m.m === 1 ? s.eggs[m.p] > 0 : m.m === 5 ? s.eggs[i] >= this.PAY : !!s.laid[m.p][m.x] && !s.laid[m.p][m.x].up;
  },
  apply(s, i, m) {
    if (m.k === "pick") { s.hand[i] = m.c.slice().sort(); s.laid[i] = []; s.pick = s.pick.filter(x => x !== i); if (!s.pick.length) { s.key++; s.phase = "say"; s.log = `{${s.turn}} {${s.turn}|have|has} ${s.begun ? "three new cards" : "the first word"}.`; s.begun = 1; } return; }
    if (m.k === "ok") { s.ok.push(i); if (s.ok.length < this.alive(s).length - 1) return; s.key++; s.log = ""; s.todo = s.phase === "stop" ? [["stopped"], ["next"]] : [["do"], ["next"]]; return this.run(s); }
    s.key++;
    if (m.k === "say") { s.hand[i].splice(s.hand[i].indexOf(m.c), 1); s.laid[i].push({ c: m.c, m: m.m, now: 1 }); s.pend = { by: i, m: m.m, p: this.aimed(m.m) ? m.p : -1, x: m.m === 3 ? m.x : -1 }; s.ok = []; s.ban = this.BAN ? [...s.ban, m.m].slice(-this.BAN) : []; s.phase = "call"; s.log = ""; return; }
    if (m.k === "stop") { s.hand[i].splice(s.hand[i].indexOf(m.c), 1); s.laid[i].push({ c: m.c, m: 6, now: 1 }); s.ok = []; s.phase = "stop"; s.log = ""; return; }
    if (m.k === "back") { const [x] = s.laid[i].splice(m.x, 1); s.hand[i].push(x.c); s.hand[i].sort(); s.log = `{${i}} took a card back.`; return this.run(s); }
    // liar
    const st = s.phase === "stop", p = st ? s.pend.p : s.pend.by, l = s.laid[p][s.laid[p].length - 1], lie = l.c !== l.m; l.up = 1; s.shown = { p, c: l.c, m: l.m, lie, by: i }; s.phase = "show"; s.auto = 2800;
    s.log = `{${i}}: <b>“Liar!”</b> ` + (lie ? `It's the ${this.C[l.c]}.` + (this.TIP ? ` {${i}} {${i}|get|gets} ${this.TIP} eggs.` : "") : `It really is the ${this.C[l.c]}.`);
    if (lie) { s.caught[p]++; s.eggs[i] += this.TIP; } else s.proved[p]++;
    const hurt = lie ? ["hurt", p, 1] : ["hurt", i, !st && l.m === 2 ? 2 : 1];
    s.todo = lie ? [hurt, ...(st ? [["do"]] : []), ["next"]] : [hurt, [st ? "stopped" : "do"], ["next"]];
  },
  nestTo(s, i, m) { const g = s.nest[m]; s.nest[m] = 0; s.quiet[m] = -1; s.eggs[i] += g; return g; },
  run(s) {
    while (s.todo.length) {
      const [k, p, c] = s.todo.shift(), q = s.pend, i = q && q.by;
      if (k === "hurt") { if (!s.fire[p]) continue; s.fire[p] = Math.max(0, s.fire[p] - c); s.log += ` {${p}} {${p}|lose|loses} ${c > 1 ? c + " candles" : "a candle"}.` + (s.fire[p] ? "" : ` {${p}} {${p}|are|is} in the dark: out.`); if (!s.fire[p]) { s.hand[p] = []; s.laid[p].forEach(x => { x.up = 1; }); } if (this.alive(s).length < 2) { s.winner = this.alive(s)[0]; return; } }
      if (k === "stopped") { const g = this.nestTo(s, q.p, 6); s.log += ` The Hedgehog stopped the ${this.C[q.m]}.` + (g ? ` {${q.p}} found ${g} in the nest.` : ""); }
      if (k === "do" && s.fire[i]) {
        const m = q.m, n = this.nestTo(s, i, m); let g = 0;
        if (m === 0) g = this.HEN; if (m === 2) g = this.GOOSE; if (m === 3) g = this.OWL; if (m === 4) g = this.MOUSE;
        if (m === 1) { g = Math.min(this.FOX, s.eggs[q.p]); s.eggs[q.p] -= g; }
        s.eggs[i] += g; if (g + n) s.log += ` {${i}} {${i}|get|gets} ${g + n} egg${g + n > 1 ? "s" : ""}${m === 1 && g ? ` and {${q.p}} {${q.p}|lose|loses} ${g}` : ""}.`;
        if (m === 5) { s.eggs[i] -= this.PAY; s.todo.unshift(["hurt", q.p, 1]); s.log += ` The Badger blows.`; }
        if (m === 3) { const l = s.laid[q.p][q.x]; if (l && !l.up) { l.up = 1; const lie = l.c !== l.m; s.log += ` The Owl sees: “${this.C[l.m]}” was ${lie ? "the " + this.C[l.c] + ". A lie!" : "true."}`; if (lie) { s.caught[q.p]++; s.todo.unshift(["hurt", q.p, 1]); } s.shown = { p: q.p, c: l.c, m: l.m, lie, by: i, owl: 1 }; s.auto = 2600; s.phase = "show"; } }
        if (s.eggs[i] >= this.GOAL && !s.last) { s.last = 1; s.rang = i; s.log += ` <b>${this.GOAL} eggs!</b> Everybody else gets one more turn.`; }
        if (m === 4 && s.laid[i].length > 1) { s.phase = "back"; s.who = i; return; }
        if (s.auto) return;
      }
      if (k === "next") return this.next(s);
    }
  },
  // somebody had 20 eggs and everybody else has had one more turn: most eggs, then most candles, then whoever spoke earlier
  count(s) { const a = this.alive(s), r = i => (s.eggs[i] + s.fire[i] * this.LIGHT) * 100 + s.fire[i] * 10 - (i - s.start + s.n) % s.n; s.winner = a.sort((x, y) => r(y) - r(x))[0]; },
  step(s) { s.key++; if (!s.shown || !s.shown.owl) s.log = ""; s.shown = null; this.run(s); },
  next(s) {
    s.laid.forEach(l => l.forEach(x => { delete x.now; })); s.pend = null; s.ok = []; let lap = false;
    for (let k = 1; k <= s.n; k++) { const j = (s.turn + k) % s.n; if (s.last && j === s.rang) lap = true; if (s.fire[j]) { s.turn = j; break; } }
    // counted for each animal by itself, so that no seat is always the first to find the new eggs
    const n = this.alive(s).length; for (let m = 0; m < 7; m++) if (++s.quiet[m] >= n) { s.quiet[m] = 0; s.nest[m] += this.GROW; }
    if (lap) return this.count(s);
    if (s.hand[s.turn].length) s.phase = "say"; else { s.phase = "pick"; s.pick = [s.turn]; }
  },
  view(s, i) {
    return { n: s.n, hand: s.hand[i], left: s.hand.map(h => h.length), laid: s.laid.map((l, p) => l.map(x => ({ m: x.m, up: x.up ? 1 : 0, now: x.now ? 1 : 0, c: x.up || p === i ? x.c : -1 }))), eggs: s.eggs, fire: s.fire, nest: s.nest, ban: s.ban, caught: s.caught, proved: s.proved, last: s.last || 0, pend: s.pend, shown: s.shown || null, phase: s.phase, pick: s.pick, who: s.who, okn: s.ok.length, turn: s.turn, turnKey: s.key, gameKey: s.game };
  },

  // ---- computer players. Every possible move gets points: features times weights. The weights were learned by playing against itself (tools/fox/train.mjs)
  NF: 170,
  moves(v, i) {
    const L = [], H = v.hand;
    if (v.phase === "pick") { const go = (k, a) => { if (a.length === this.PICK) return L.push({ k: "pick", c: a }); for (let c = k; c < 7; c++) go(c + 1, [...a, c]); }; go(0, []); return L; }
    if (v.phase === "back") { v.laid[i].forEach((l, x) => { if (!l.now) L.push({ k: "back", x }); }); return L; }
    if (v.phase === "call" || v.phase === "stop") { L.push({ k: "ok" }, { k: "liar" }); if (v.phase === "call" && v.pend.p === i) H.forEach(c => L.push({ k: "stop", c })); return L; }
    for (const c of H) for (let m = 0; m < 6; m++) { if (v.ban.includes(m)) continue; if (!this.aimed(m)) { L.push({ k: "say", m, c }); continue; }
      if (m === 5 && v.eggs[i] < this.PAY) continue;
      for (let p = 0; p < v.n; p++) { if (p === i || !v.fire[p]) continue; if (m === 1 && !v.eggs[p]) continue; if (m !== 3) L.push({ k: "say", m, c, p }); else v.laid[p].forEach((l, x) => { if (!l.up) L.push({ k: "say", m, c, p, x }); }); } }
    return L;
  },
  dup: (l, m) => l.filter(x => x.m === m && !x.up && !x.now).length, gone: (l, m) => l.some(x => x.up && x.c === m),
  feats(v, i, a) {
    const F = [], f = (k, x = 1) => { if (x) F.push(k, x); }, G = this.GOAL, me = v.fire[i], eg = v.eggs[i] / G;
    if (a.k === "ok") return F;
    if (a.k === "pick") { for (const c of a.c) { f(c); f(7 + c, eg); if (me === 1) f(14 + c); } return F; }   // 0-20
    if (a.k === "back") { const l = v.laid[i][a.x]; f(21 + l.c); if (l.c !== l.m && !l.up) f(28); if (l.up) f(29); return F; }   // 21-29
    if (a.k === "liar") {   // 30-69
      const st = v.phase === "stop", p = st ? v.pend.p : v.pend.by, m = st ? 6 : v.pend.m, L = v.laid[p], t = !st && v.pend.p === i, g = [this.HEN, this.FOX, this.GOOSE, this.OWL, this.MOUSE, -this.PAY, 0][m] + v.nest[m];
      if (this.gone(L, m)) { f(30); return F; }
      f(31); f(32 + m); f(39, this.dup(L, m)); f(40, L.length - 1); if (me === 1) f(41); if (me === 2) f(42); if (me < 3 && m === 2) f(43); if (v.fire[p] === 1) f(44); if (t) f(45 + (m === 1 ? 0 : m === 3 ? 1 : 2)); if (t && m === 5 && me === 1) f(48);
      if (!st && v.eggs[p] + g >= G) f(49); f(50, v.nest[m] / 3); f(51, v.eggs[p] / G); f(52, eg); if (st && v.pend.by === i) f(53); f(54, (this.alive(v).length - 2 - v.okn) / 4); f(55, v.caught[p]);
      if (this.alive(v).length === 2) f(56); if (this.dup(L, m) && v.fire[p] === 1) f(57); if (t && m === 3) { const x = v.laid[i][v.pend.x]; if (x && x.c !== x.m) f(58); }
      if (st && v.pend.by === i && v.pend.m === 5) f(59); f(61, v.proved[p]); f(60, L.filter(x => x.up && x.c === x.m).length); return F; }
    const lie = a.c !== (a.k === "stop" ? 6 : a.m), L = v.laid[i];
    if (a.k === "stop") {   // 70-89
      if (lie && this.gone(L, 6)) f(70); f(lie ? 71 : 72); const m = v.pend.m; f(73 + (m === 1 ? 0 : m === 3 ? 1 : 2)); if (m === 5 && me === 1) f(76); if (lie && me === 1) f(77); if (lie && me === 2) f(78); if (this.dup(L, 6)) f(lie ? 79 : 80); if (m === 3) { const x = L[v.pend.x]; if (x && x.c !== x.m) f(81); } f(82, v.nest[6] / 3); if (lie) f(83 + a.c); return F; }
    // say: 90-169
    const m = a.m, gain = [this.HEN, m === 1 ? Math.min(this.FOX, v.eggs[a.p]) : 0, this.GOOSE, this.OWL, this.MOUSE, 0][m] + v.nest[m], win = m !== 5 && v.eggs[i] + gain >= G;
    f(90 + m); f(96, gain / 3); if (win) f(97); if (lie) { f(98 + m); if (me === 1) f(104); if (me === 2) f(105); if (this.gone(L, m)) f(106); if (win) f(107); f(108 + a.c); const d = this.dup(L, m); f(115, d); f(116, L.length); f(165, v.caught[i]); f(166, v.proved[i]); } else { f(117, this.dup(L, m)); if (v.nest[m] > 1) f(118); }
    f(119 + m, eg); if (me === 1) f(125 + m);
    if (m === 4) { f(131, L.filter(x => !x.up && x.c !== x.m).length); if (!L.length) f(132); f(133, v.hand.length === 1 ? 1 : 0); }
    if (a.p != null) { const p = a.p, k = m === 1 ? 0 : m === 3 ? 1 : 2, pe = v.eggs[p] / G; f(134 + k, pe); if (v.fire[p] === 1) f(137 + k); if (v.fire[p] === 2) f(140 + k); if (!v.left[p]) f(143 + k); if (this.gone(v.laid[p], 6)) f(146 + k); if (v.eggs.every((e, j) => e <= v.eggs[p] || !v.fire[j])) f(149 + k); if (this.dup(v.laid[p], 6)) f(152 + k);
      if (m === 3) { const l = v.laid[p][a.x]; f(155 + l.m); if (this.gone(v.laid[p], l.m)) f(162); f(163, this.dup(v.laid[p], l.m) - 1); f(164, v.caught[p]); } }
    return F;
  },
  W: {
    3: [.19,-.62,-1.16,.6,-.15,-1.15,1.71,1.93,3.39,1.39,-.07,.15,-8.66,.65,.45,1.55,2.44,1.13,.73,1.77,-8.14,-.99,.54,-1.26,-.1,-1.01,-1.1,2.13,1.08,.22,3.28,-7.41,-2.48,-2.23,-10.95,-1.01,-6.61,-6.21,1.46,9.81,2.36,8.74,8.58,-10.17,-3.61,-2.81,.81,-1.81,-2.72,-4.21,7.1,-16.8,-2.14,2.66,5.71,15.19,1.2,9.36,6.41,-1,-2.57,-22.26,0,0,0,0,0,0,0,0,-13.7,3.24,17.84,8.87,5.76,6.64,.93,9.07,8.52,-12.71,.22,2,-11.49,.06,1.39,.62,1.47,.45,.97,0,6.2,1.25,6.26,-.02,.05,-14.46,-23.63,19.77,.95,-2.84,3,-3.63,-1.5,-10.56,-.24,-4.25,-12.62,-.76,-1.83,-1.91,-1.62,-2.44,-1.37,-.73,-2.93,-12.93,-14.44,.72,-8.11,8.71,3.01,7.77,-1.63,-2.07,-19.11,3.68,2.39,.79,.55,-2.27,-7.58,-.04,-1.1,4.82,-5.05,-4.39,-13.57,1.2,-3.97,-7.5,2.93,-5.46,-2.04,16.04,10.88,7.12,4.45,.95,1.34,3.99,6.81,20.6,2.5,5.42,3.09,.46,-.12,-.06,.38,-.06,-.29,.5,.04,2.58,13.02,-14.85,-1.38,0,0,0],
    4: [-.27,-.46,-1.08,.58,-.05,-.39,1.15,1.16,2.86,.59,.72,-.57,-8.18,2.12,-.89,.61,.43,.46,-1.24,2.32,-2.14,-.84,.59,-.73,-.43,-1.01,-.83,1.86,.8,.34,3.11,-7.14,-3.57,-2.15,-12.05,-2.18,-4.02,-4.55,1.62,11.68,1.26,12.28,4.97,-11.16,-3.61,-2.34,1.69,-1.23,-2.02,-4.75,9.14,-17.49,-.14,1.76,3.98,16.71,4.86,7.42,7,-.49,-3.73,-22.3,0,0,0,0,0,0,0,0,-14.9,2.62,19.85,8.66,6.51,7.97,-.13,7.22,5.75,-13.28,.55,5.35,-15.11,.84,.84,1.59,.39,.18,.57,0,5.98,1.02,5.84,.25,-.07,-12.73,-24.39,18.18,.85,-1.59,1.75,-3.06,-1.14,-9.14,-.4,-6.08,-14.6,-4.49,-1.59,-2.06,-1.04,-1.98,-1.38,-1.02,-2.12,-14.31,-15.01,.85,-8.91,8.42,2.87,6.92,-1.29,-2.29,-17.1,2.93,3,-.12,.76,-2.98,-4.84,.55,-.21,5.33,-2.54,-3.3,-12.59,3.06,-4.82,-3.43,4.55,-4.35,-2.33,15.51,10.71,6.04,2.2,.36,1.25,8.5,9.3,21.48,1.52,2.05,1.28,-.3,-.26,.6,-.17,.45,.51,.15,.31,2.37,13.43,-12.31,-2.71,0,0,0],
    5: [-.33,-.41,-.5,.07,.03,.45,.14,-.1,1.32,-1.12,-.15,-.92,-2.49,1.42,.46,.24,-.28,.37,-1.03,.77,-.91,-.71,.1,-1.1,-.11,-.54,.29,1.56,.74,.69,2.5,-4.2,-2.25,-.2,-7.14,-.75,-1.14,-1,.09,11.12,.58,1.1,-3.97,-6.63,-.96,-.28,1.41,2.83,-1.13,-.15,4.46,-6.5,-4.67,.07,2.84,5.24,.68,8.8,6.73,.94,1.6,-10.49,0,0,0,0,0,0,0,0,-9.18,1.48,6.61,4.58,2.6,5.51,.94,1.21,3.17,-7.71,1.95,5.29,-7.18,.62,1.11,.65,.23,.28,.35,0,3.58,1.04,2.86,.29,.11,-6.94,-14.84,7.82,.09,-1.42,1.56,-3.22,-.63,-6.11,-5.96,-7.62,-9.04,-7.89,-1.52,-1.54,-1.27,-1.71,-1.75,-1.27,-1.63,-12.69,-8.14,1.14,-5.41,4.73,3.91,3.96,-.62,-1.59,-8.29,.49,2.5,1.99,-.65,-1.8,-3.16,.69,-.03,3.45,-4.03,-2.07,-5.25,6.2,-2.82,-.48,6.97,-3.68,-.3,7.68,7.47,6.47,-.24,-.91,1.28,4.9,9.51,12.51,1.5,.99,1.4,.33,-.23,.3,.53,-.09,.77,-.19,.28,1.92,5.93,-4.61,-2.74,0,0,0],
    6: [-.33,-.43,-.48,-.07,.09,-.04,.46,-.5,1.19,-.9,.24,-.77,-2.7,1.42,-.24,-.24,-.27,.32,-.32,.28,-.12,-.49,-.08,-.6,-.3,-.66,.25,1.76,.8,-.28,1.61,-3.91,-1.12,-.31,-7.22,-.62,-.94,-.84,-.2,10.47,.8,-.64,-5.31,-6.21,.08,-.6,1.98,2.36,-2.17,.7,3.9,-5.39,-5.3,.28,2.64,4.21,-.9,9.1,6.15,1.54,2,-9.45,0,0,0,0,0,0,0,0,-9.21,1.03,6.74,2.89,2.85,5.21,1.34,.53,3.39,-6.7,1.24,5.55,-7.1,.39,.72,.29,.97,-.01,.41,0,3.43,.54,2.3,.16,.06,-6.03,-13.78,6.35,-.01,-1.51,1.19,-3.18,-.83,-3.9,-5.24,-8.54,-8.46,-10.06,-1.38,-1.51,-1.12,-1.53,-1.5,-1.35,-1.52,-11.35,-6.98,1.3,-5.63,3.99,2.31,3.51,-.74,-.95,-7.01,.78,1.88,1.28,.04,-2.21,-2.61,.61,-.15,3.08,-5.59,-1.78,-6.45,6.08,-2.49,-1.02,6.82,-3.34,-.81,6.14,7.18,6.39,-1.37,-.26,1.09,5.43,8.73,11.99,.76,1.16,1.62,.19,.08,.32,-.27,.26,.06,.05,-.66,1.3,5.7,-3.17,-1.76,0,0,0],
  },
  choose(v, i, W, heat = 1, tweak) {
    const L = this.moves(v, i); let top = -1e9; const S = L.map(a => { const F = this.feats(v, i, a); let x = 0; for (let k = 0; k < F.length; k += 2) x += W[F[k]] * F[k + 1]; if (tweak) x += tweak(a); x /= heat; if (x > top) top = x; return x; });
    let sum = 0; const P = S.map(x => { const e = Math.exp(x - top); sum += e; return e; }); let r = Math.random() * sum, k = 0; while (k < P.length - 1 && (r -= P[k]) > 0) k++; return { a: L[k], k, L, P, sum };
  },
  bot(v, i, mem, st = {}) {
    const W = this.W[v.n], lie = Math.log(st.lie || 1), call = Math.log(st.call || 1) * 1.2;
    return this.choose(v, i, W, .8, a => a.k === "liar" ? (this.gone(v.laid[v.phase === "stop" ? v.pend.p : v.pend.by], v.phase === "stop" ? 6 : v.pend.m) ? 0 : call) : (a.k === "say" && a.c !== a.m) || (a.k === "stop" && a.c !== 6) ? lie : 0).a;
  },
};
if (typeof module !== "undefined") module.exports = FoxRules;
