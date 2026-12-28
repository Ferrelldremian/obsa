// Spellfists, the rules of a fight. No drawing here, so a test can play thousands of fights (tools/spell/test.js).
export const EL = { fire: { n: "Fire", beats: "ice", c: "#ff6b2c" }, ice: { n: "Ice", beats: "wind", c: "#5fcbff" }, wind: { n: "Wind", beats: "stone", c: "#7fdc9a" }, stone: { n: "Stone", beats: "spark", c: "#c08c5a" }, spark: { n: "Spark", beats: "fire", c: "#ffd43a" }, life: { n: "Life", c: "#ff8fb4" }, sky: { n: "Everything", c: "#b48cff" } };
// seq: the signs. d: damage. s: seconds in the air
export const SPELLS = { ember: { n: "Ember", el: "fire", seq: ["one", "fist"], d: 9, s: 1.0, t: "Quick fire." }, boulder: { n: "Boulder", el: "stone", seq: ["fist", "three"], d: 15, s: 1.7, t: "Slow and heavy. It knocks them out of their spell." }, mend: { n: "Mend", el: "life", seq: ["ring", "thumb"], heal: 13, t: "Gives you health back." }, frost: { n: "Frostbite", el: "ice", seq: ["two", "fist"], d: 8, s: 1.2, t: "Makes their hands slow for a few seconds." }, gust: { n: "Gust", el: "wind", seq: ["three", "two"], d: 6, s: .8, t: "Blows away their shield and the spell they're making." }, zap: { n: "Zap", el: "spark", seq: ["horns", "one"], d: 11, s: .45, t: "Almost too fast to block." }, mirror: { n: "Mirror", el: "life", seq: ["ring", "horns"], t: "The next hit flies back at them." }, dragon: { n: "Dragon", el: "sky", seq: ["horns", "shaka", "horns"], d: 38, s: 1.6, big: 1, t: "Needs full power. Nothing beats it." }, sun: { n: "Black Sun", el: "sky", seq: ["ring", "shaka", "fist"], d: 30, s: 2.0, big: 1, drain: 1, t: "Needs full power. It hands their health to you." } };
export const START = ["ember", "boulder", "mend"];
// hp, sign: seconds per sign, rest: seconds between spells, guard: how often he shields, use: his spells, gives: the spell you learn
export const FOES = [
  { id: "clod", n: "Clod", el: "stone", who: "Guards the gate. Has never once been in a hurry.", hp: 80, pow: 1.1, sign: 1.1, rest: 2.1, guard: 0, use: ["boulder"], gives: "frost", hi: "Clod sees you. Clod throws rock.", bye: "Clod sit down now.", tip: "Clod is slow. Throw Ember, and show your palm when his rock comes." },
  { id: "wick", n: "Wick", el: "fire", who: "A candle with a very short temper.", hp: 115, pow: 1.35, sign: .9, rest: 1.45, guard: .15, use: ["ember", "ember", "ember", "zap"], twice: .35, gives: "gust", hi: "Careful. I melt when I'm angry.", bye: "Out... I'm out...", tip: "Ice loses to fire. Use stone and quick blocks." },
  { id: "sleet", n: "Old Sleet", el: "ice", who: "Has been winter for four hundred years.", hp: 140, pow: 1.5, sign: .85, rest: 1.3, guard: .3, use: ["frost", "frost", "boulder"], mend: .3, gives: "zap", hi: "Your fingers look cold, child.", bye: "Spring... already?", tip: "Fire beats ice. Ember goes straight through his Frostbite." },
  { id: "kite", n: "Madam Kite", el: "wind", who: "You can't hit what won't stand still.", hp: 135, pow: 1.45, sign: .7, rest: 1.25, guard: .15, dodge: .28, use: ["gust", "gust", "zap", "ember"], gives: "mirror", hi: "Do try to keep up, darling.", bye: "Down I go. How dull.", tip: "Gust breaks your signs. Ice beats it in the air." },
  { id: "ampere", n: "Ampere", el: "spark", who: "Talks fast, hits faster, needs a plug.", hp: 175, pow: 1.4, sign: .6, rest: 1.1, guard: .3, use: ["zap", "zap", "ember", "boulder"], twice: .25, gives: "dragon", hi: "Three two one go I already started.", bye: "Bzz... battery... low...", tip: "You can't out-run a Zap. Watch the hands and get the palm up early." },
  { id: "titan", n: "Titan", el: "sky", who: "He taught you everything. Almost.", hp: 220, pow: 1.35, sign: .55, rest: .95, guard: .4, use: ["ember", "frost", "gust", "zap", "boulder"], twice: .3, mend: .12, big: .5, counter: .35, gives: "sun", hi: "I taught you every sign. Show me.", bye: "Well done. The student wins.", tip: "I read your hands as well as you read mine. Mix your spells." }];
export const beats = (a, b) => a === "sky" && b !== "sky" || !!EL[a] && EL[a].beats === b;
const PACE = { calm: 1.35, normal: 1, fast: .78 };
// on(what, data) tells the drawing and the sound what happened
export function fight(foe, known, on = () => {}, { pace = "normal", rnd = Math.random, lesson = false } = {}) {
  const k = PACE[pace] || 1, mk = hp => ({ hp, max: hp, guard: 100, up: false, upAt: -9, broke: 0, slow: 0, mirror: 0, power: 0, seq: [], seqAt: 0, stagger: 0 });
  const G = { t: 0, me: mk(100), foe: mk(foe.hp), shots: [], over: "", foeSeq: [], foeSpell: null, perfect: 0, cast: 0, lesson, state: "rest", wait: 2.2 * k, id: 1, again: false, usedBig: false, mends: 0 };
  const { me, foe: F } = G, spd = () => (F.slow > 0 ? 1.8 : 1) * k;
  function shoot(from, id, m = 1) { const s = SPELLS[id], q = { id: G.id++, from, spell: id, el: s.el, d: s.d * m * (from === "foe" ? foe.pow || 1 : 1), p: 0, v: 1 / (s.s * (from === "foe" ? Math.max(.85, k) * 1.25 : 1)), big: !!s.big, back: false }; G.shots.push(q); on("shoot", q); return q; }
  function heal(w, n) { const a = G[w]; a.hp = Math.min(a.max, a.hp + n); on("heal", { who: w, n }); }
  function done(w, id) { const s = SPELLS[id], a = G[w]; on("cast", { who: w, id }); if (s.big) a.power = 0; if (id === "mend") return heal(w, w === "me" ? s.heal : foe.hp * .1); if (id === "mirror") { a.mirror = 6; return on("mirror", { who: w }); } shoot(w, id); }
  // you made a sign. Says what it did: "add", "cast", "miss" or ""
  G.sign = id => {
    if (G.over || id === "palm" || id === "down") return ""; const can = Object.keys(SPELLS).filter(s => known.includes(s) && (!SPELLS[s].big || me.power >= 100)), fits = q => can.filter(s => q.every((x, i) => SPELLS[s].seq[i] === x)); let q = me.seq.concat(id), f = fits(q); let out = "add"; if (!f.length) { out = me.seq.length ? "miss" : "none"; q = [id]; f = fits(q); if (!f.length) { me.seq = []; on("sign", { id, out, seq: [] }); return out; } }
    const hit = f.find(s => SPELLS[s].seq.length === q.length); me.seqAt = G.t; if (hit) { me.seq = []; G.cast++; on("sign", { id, out: "cast", seq: q, spell: hit }); done("me", hit); return "cast"; } me.seq = q; on("sign", { id, out, seq: q }); return out;
  };
  G.shield = up => { if (up && (me.broke > 0 || G.over)) up = false; if (up === me.up) return; me.up = up; if (up) me.upAt = G.t; on("guard", { who: "me", up }); };
  function hurt(w, n, q) { const a = G[w], o = w === "me" ? G.foe : me; a.hp = Math.max(0, a.hp - n); if (w === "foe" && q) me.power = Math.min(100, me.power + n * 1.15); if (w === "me") me.power = Math.min(100, me.power + n * .5); if (q && SPELLS[q.spell].drain) { const x = Math.min(n, 30); (w === "foe" ? heal("me", x) : heal("foe", x)); } on("hurt", { who: w, n, q }); if (a.hp <= 0 && !G.over) { G.over = w === "foe" ? "win" : "lose"; G.shots.length = 0; G.foeSeq = []; on("over", { won: w === "foe" }); } }
  function breakSpell(w) { if (w === "foe") { if (G.state === "sign") { on("broken", { who: "foe" }); G.state = "rest"; G.wait = 1.3 * spd(); G.foeSeq = []; G.foeSpell = null; } } else if (me.seq.length) { me.seq = []; on("broken", { who: "me" }); } }
  function land(q) {
    const w = q.from === "me" ? "foe" : "me", a = G[w], s = SPELLS[q.spell];
    if (a.mirror > 0 && !q.big) { a.mirror = 0; on("bounce", { who: w, q }); q.from = w; q.p = 0; q.back = true; return true; }
    if (w === "foe" && foe.dodge && !q.big && !q.back && rnd() < foe.dodge) { on("dodge", { who: "foe", q }); return false; }
    if (a.up) { if (q.spell === "gust") { a.up = false; a.guard = 0; a.broke = 2.4; on("shatter", { who: w }); breakSpell(w); return false; }
      if (w === "me" && G.t - a.upAt < .5 && !q.big) { G.perfect++; me.power = Math.min(100, me.power + 14); on("perfect", { q }); q.from = "me"; q.p = 0; q.back = true; return true; }
      a.guard -= q.d * (q.big ? 3 : 2.1); on("block", { who: w, q }); if (a.guard <= 0) { a.guard = 0; a.up = false; a.broke = 2.6; on("shatter", { who: w }); if (q.big) hurt(w, q.d * .4, q); } return false; }
    hurt(w, q.d, q); if (G.over) return false; if (q.spell === "frost") { a.slow = 4; on("slow", { who: w }); } if (q.spell === "gust" || q.spell === "boulder" || q.big) breakSpell(w); return false;
  }
  const pick = a => a[rnd() * a.length | 0];
  function choose() { if (foe.big && !G.usedBig && F.hp < foe.hp * foe.big) { G.usedBig = true; return "dragon"; } if (foe.mend && G.mends < 3 && F.hp < foe.hp * .5 && rnd() < foe.mend) { G.mends++; return "mend"; } if (foe.counter && rnd() < foe.counter) { const mine = G.shots.find(q => q.from === "me"), e = mine && Object.keys(EL).find(x => EL[x].beats === mine.el), s = e && foe.use.find(x => SPELLS[x].el === e); if (s) return s; } return pick(foe.use); }
  G.step = dt => {
    if (G.over) return; G.t += dt;
    for (const [w, a] of [["me", me], ["foe", F]]) { a.slow = Math.max(0, a.slow - dt); a.mirror = Math.max(0, a.mirror - dt); if (a.broke > 0) { a.broke -= dt; if (a.broke <= 0) a.guard = 45; } else a.guard = a.up ? Math.max(0, a.guard - dt * (w === "me" ? 9 : 0)) : Math.min(100, a.guard + dt * 16); if (a.up && a.guard <= 0) { a.up = false; a.broke = 1.6; on("guard", { who: w, up: false }); } }
    if (me.seq.length && G.t - me.seqAt > 5) { me.seq = []; on("sign", { id: "", out: "late", seq: [] }); }
    // shots that meet in the middle: the stronger kind goes on, equals cancel out
    for (const a of G.shots) if (a.from === "me" && !a.dead) for (const b of G.shots) if (b.from === "foe" && !b.dead && !a.dead && a.p + b.p >= 1) { const x = beats(a.el, b.el), y = beats(b.el, a.el); if (!x) a.dead = 1; if (!y) b.dead = 1; if (x) me.power = Math.min(100, me.power + 10); on("clash", { a, b, at: b.p, won: x ? "me" : y ? "foe" : "" }); }
    G.shots = G.shots.filter(q => !q.dead); for (const q of G.shots) q.p += q.v * dt; const keep = []; for (const q of G.shots) { if (q.p < 1) keep.push(q); else if (!G.over && land(q)) keep.push(q); } if (!G.over) G.shots = keep; if (G.over) return;
    if (G.lesson) return;
    // the other side
    if (F.up) { G.hold -= dt; if (G.hold <= 0) { F.up = false; on("guard", { who: "foe", up: false }); } }
    const coming = G.shots.find(q => q.from === "me" && !q.seen && q.p > .25); if (coming) { coming.seen = 1; if (G.state === "rest" && F.broke <= 0 && !F.up && rnd() < foe.guard) { F.up = true; G.hold = .9; on("guard", { who: "foe", up: true }); } }
    G.wait -= dt; if (G.wait > 0) return;
    if (G.state === "rest") { if (F.up) return; G.foeSpell = choose(); G.state = "sign"; G.foeSeq = []; }
    const s = SPELLS[G.foeSpell]; if (G.foeSeq.length < s.seq.length) { G.foeSeq.push(s.seq[G.foeSeq.length]); on("foesign", { seq: G.foeSeq.slice(), spell: G.foeSpell, left: s.seq.length - G.foeSeq.length }); G.wait = foe.sign * spd() * (s.big ? 1.35 : 1); return; }
    const id = G.foeSpell; G.state = "rest"; G.foeSpell = null; G.foeSeq = []; on("foesign", { seq: [], spell: null }); done("foe", id); G.again = !G.again && !!foe.twice && rnd() < foe.twice; G.wait = G.again ? .15 : foe.rest * spd() * (.75 + rnd() * .5);
  };
  return G;
}
export const stars = G => G.over !== "win" ? 0 : 1 + (G.me.hp >= 40 ? 1 : 0) + (G.me.hp >= 75 ? 1 : 0);
