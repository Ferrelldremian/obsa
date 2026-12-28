// Spellfists, the rules of a fight. No drawing here, so a test can play thousands of fights (tools/spell/test.js).
// beats: when two spells meet in the air, the stronger one goes on
export const EL = { fire: { n: "Fire", beats: ["ice", "vine"], c: "#ff6b2c" }, ice: { n: "Ice", beats: ["wind", "water"], c: "#6fd3ff" }, wind: { n: "Wind", beats: ["stone"], c: "#a9ead0" }, stone: { n: "Stone", beats: ["spark"], c: "#c08c5a" }, spark: { n: "Spark", beats: ["fire", "water"], c: "#ffd43a" }, water: { n: "Water", beats: ["fire", "stone"], c: "#4a83ff" }, vine: { n: "Vine", beats: ["water", "stone"], c: "#79bf3c" }, life: { n: "Life", beats: [], c: "#ff8fb4" }, sky: { n: "Sky", beats: [], c: "#b48cff" } };
// d: damage each. s: seconds in the air. hits: how many fly. burn: damage over time. slow, stun, skin: seconds. brk: breaks their spell. shat: breaks their shield. pierce: half goes through a shield.
// Every spell has an opposite: the same signs backwards (inv)
const A = [
  ["ember", "Ember", "fire", "one fist", { d: 9, s: 1 }, "Quick fire.", "cinders", "Cinders", "fire", { d: 4, s: 1.1, burn: 10 }, "Small, but they keep burning."],
  ["boulder", "Boulder", "stone", "fist three", { d: 15, s: 1.7, brk: 1 }, "Slow and heavy. Knocks them out of their spell.", "sand", "Quicksand", "stone", { d: 6, s: 1.2, slow: 5 }, "Their hands sink. Slow for five seconds."],
  ["mend", "Mend", "life", "ring thumb", { heal: 13 }, "Gives you health back.", "leech", "Leech", "life", { d: 8, s: 1.2, drain: 1 }, "Takes their health and gives it to you."],
  ["frost", "Frostbite", "ice", "two fist", { d: 8, s: 1.2, slow: 4 }, "Makes their hands slow.", "wall", "Ice Wall", "ice", { armor: 22 }, "A wall that soaks up the next 22 damage."],
  ["gust", "Gust", "wind", "three two", { d: 6, s: .8, brk: 1, shat: 1 }, "Blows away their shield and their spell.", "calm", "Stillness", "wind", { clear: 1, pow: 12 }, "Every spell flying at you stops. Gives you power."],
  ["zap", "Zap", "spark", "horns one", { d: 11, s: .45 }, "Almost too fast to block.", "static", "Static", "spark", { d: 4, s: .6, stun: 2.2 }, "They can't move their hands for two seconds."],
  ["mirror", "Mirror", "life", "ring horns", { mirror: 6 }, "The next hit flies back at them.", "echo", "Echo", "life", { echo: 1 }, "Your next spell goes twice."],
  ["wave", "Wave", "water", "one two", { d: 11, s: 1.25 }, "Rolls right over fire and stone.", "rain", "Rain", "water", { d: 3.4, s: .95, hits: 4 }, "Four drops, one after the other."],
  ["thorn", "Thorns", "vine", "thumb fist", { d: 7, s: 1.05, burn: 7 }, "Scratches, and then it stings.", "roots", "Roots", "vine", { d: 5, s: 1.2, stun: 1.6, brk: 1 }, "Ties their hands together."],
  ["meteor", "Meteor", "fire", "one three", { d: 21, s: 2.3, brk: 1 }, "Takes ages to arrive. Worth the wait.", "flies", "Fireflies", "fire", { d: 2.8, s: 1.1, hits: 5, sure: 1 }, "Five sparks that never miss."],
  ["spear", "Ice Spear", "ice", "two horns", { d: 11, s: .85, pierce: 1 }, "Half of it goes through a shield.", "hail", "Hail", "ice", { d: 2.8, s: .9, hits: 5 }, "Five lumps of ice."],
  ["pool", "Whirlpool", "water", "shaka two", { d: 9, s: 1.4, slow: 4 }, "Spins them slow.", "geyser", "Geyser", "water", { d: 14, s: 1.4, brk: 1 }, "Bursts up under them and breaks their spell."],
  ["ball", "Big Bolt", "spark", "shaka one", { d: 18, s: 1.9 }, "It drifts. Then it doesn't.", "chain", "Chain Bolt", "spark", { d: 4.4, s: .5, hits: 3 }, "Three quick bolts."],
  ["bloom", "Bloom", "life", "shaka thumb", { regen: 21 }, "Heals you slowly, for more.", "seed", "Seed Bomb", "vine", { d: 24, s: 3.0 }, "Very slow, very rude."],
  ["twister", "Twister", "wind", "thumb horns", { d: 11, s: 1.1, clear: 1 }, "Throws their spells away on its way over.", "feather", "Feather", "wind", { feather: 6 }, "The next hit misses you."],
  ["slide", "Rockslide", "stone", "thumb three", { d: 4.2, s: 1.2, hits: 4 }, "Four rocks. They bounce.", "skin", "Stone Skin", "stone", { skin: 7 }, "Everything hurts half as much for seven seconds."],
  ["dragon", "Dragon", "sky", "horns shaka three", { d: 38, s: 1.6, big: 1 }, "Needs full power. Nothing beats it.", "whale", "Sky Whale", "sky", { d: 28, s: 1.9, big: 1, slow: 7, brk: 1 }, "Needs full power. Leaves them slow."],
  ["sun", "Black Sun", "sky", "ring shaka fist", { d: 30, s: 2, big: 1, drain: 1 }, "Needs full power. Hands you their health.", "moon", "White Moon", "sky", { big: 1, heal: 45, armor: 25 }, "Needs full power. Heals you and guards you."]];
export const SPELLS = {}; for (const [a, n, el, q, x, t, b, n2, el2, y, t2] of A) { const seq = q.split(" "); SPELLS[a] = { n, el, seq, ...x, t, inv: b }; SPELLS[b] = { n: n2, el: el2, seq: seq.slice().reverse(), ...y, t: t2, inv: a, back: 1 }; }
export const PAIRS = A.map(a => [a[0], a[6]]), START = ["ember", "cinders", "boulder", "sand", "mend", "leech"], two = (...a) => a.flatMap(x => [x, SPELLS[x].inv]);
// hp. pow: how hard he hits. sign: seconds per sign. rest: seconds between spells. guard: how often he shields. use: his spells. gives: what you learn
export const FOES = [
  { id: "clod", n: "Clod", el: "stone", who: "Guards the gate. Has never once been in a hurry.", hp: 80, pow: 1.1, sign: 1.1, rest: 2.1, guard: 0, use: ["boulder"], gives: two("frost", "wave"), hi: "Clod sees you. Clod throws rock.", bye: "Clod sit down now.", tip: "Clod is slow. Throw Ember, and show your palm when his rock comes." },
  { id: "wick", n: "Wick", el: "fire", who: "A candle with a very short temper.", hp: 120, pow: 1.3, sign: .92, rest: 1.5, guard: .15, use: ["ember", "ember", "cinders", "meteor"], twice: .3, gives: two("gust", "thorn"), hi: "Careful. I melt when I'm angry.", bye: "Out... I'm out...", tip: "Water beats fire. Wave goes straight through his Ember." },
  { id: "puddle", n: "Puddle", el: "water", who: "It has been raining on him since Tuesday.", hp: 135, pow: 1.35, sign: .88, rest: 1.45, guard: .2, use: ["wave", "rain", "rain", "geyser"], gives: two("zap"), hi: "Lovely weather for losing.", bye: "I needed a sit down.", tip: "Ice freezes water, and vines drink it. Hold the palm up through all four drops." },
  { id: "sleet", n: "Old Sleet", el: "ice", who: "Has been winter for four hundred years.", hp: 145, pow: 1.4, sign: .85, rest: 1.35, guard: .3, use: ["frost", "hail", "boulder", "spear"], mend: .3, gives: two("spear", "meteor"), hi: "Your fingers look cold, child.", bye: "Spring... already?", tip: "Fire beats ice. Ember goes straight through his Frostbite." },
  { id: "prickle", n: "Prickle", el: "vine", who: "Hugs are free. Nobody has asked twice.", hp: 155, pow: 1.4, sign: .8, rest: 1.35, guard: .2, use: ["thorn", "roots", "slide", "seed"], mend: .25, gives: two("pool"), hi: "Come here. Come closer.", bye: "I've gone all floppy.", tip: "Fire burns vines. Don't let Roots land: it ties your hands." },
  { id: "kite", n: "Madam Kite", el: "wind", who: "You can't hit what won't stand still.", hp: 145, pow: 1.4, sign: .72, rest: 1.25, guard: .15, dodge: .28, use: ["gust", "gust", "zap", "twister"], gives: two("twister", "mirror"), hi: "Do try to keep up, darling.", bye: "Down I go. How dull.", tip: "Gust breaks your signs. Fireflies never miss her." },
  { id: "ampere", n: "Ampere", el: "spark", who: "Talks fast, hits faster, needs a plug.", hp: 180, pow: 1.35, sign: .62, rest: 1.15, guard: .3, use: ["zap", "static", "chain", "ball"], twice: .2, gives: two("ball", "dragon"), hi: "Three two one go I already started.", bye: "Bzz... battery... low...", tip: "You can't out-run a Zap. Watch the hands and get the palm up early." },
  { id: "tock", n: "Tock", el: "stone", who: "Always on time. Unfortunately for you.", hp: 195, pow: 1.5, sign: .58, rest: 1.02, guard: .35, use: ["sand", "meteor", "static", "seed", "chain"], twice: .2, mend: .12, gives: two("slide", "bloom"), hi: "You are four seconds late.", bye: "My... springs...", tip: "He makes you slow and then sends something big. Keep Ice Wall for the Meteor." },
  { id: "titan", n: "Titan", el: "sky", who: "He taught you everything. Almost.", hp: 225, pow: 1.3, sign: .55, rest: .98, guard: .4, use: ["ember", "frost", "gust", "zap", "boulder", "wave", "thorn", "spear"], twice: .3, mend: .12, big: .5, counter: .35, gives: two("sun"), hi: "I taught you every sign. Show me.", bye: "Well done. The student wins.", tip: "I read your hands as well as you read mine. Mix your spells." },
  { id: "you", n: "You, Backwards", el: "sky", who: "Knows all your spells. Does them the wrong way round.", hp: 240, pow: 1.3, sign: .5, rest: .9, guard: .45, use: ["cinders", "sand", "leech", "rain", "roots", "hail", "chain", "static", "geyser"], twice: .3, mend: .12, big: .55, bigs: "whale", counter: .4, gives: [], hi: "?em I ma ro ,uoy uoy erA", bye: ".niw uoY", tip: "It casts everything backwards. Read the last sign first." }];
export const beats = (a, b) => a === "sky" && b !== "sky" || !!EL[a] && EL[a].beats.includes(b);
const PACE = { calm: 1.35, normal: 1, fast: .78 };
// on(what, data) tells the drawing and the sound what happened
export function fight(foe, known, on = () => {}, { pace = "normal", rnd = Math.random, lesson = false } = {}) {
  const k = PACE[pace] || 1, mk = hp => ({ hp, max: hp, guard: 100, up: false, upAt: -9, broke: 0, slow: 0, stun: 0, mirror: 0, feather: 0, skin: 0, armor: 0, echo: 0, burn: 0, regen: 0, power: 0, seq: [], seqAt: 0 });
  const G = { t: 0, me: mk(100), foe: mk(foe.hp), shots: [], over: "", foeSeq: [], foeSpell: null, perfect: 0, cast: 0, lesson, state: "rest", wait: 2.2 * k, id: 1, again: false, usedBig: false, mends: 0, pulse: 0 };
  const { me, foe: F } = G, spd = () => (F.slow > 0 ? 1.8 : 1) * k, power = (a, n) => { a.power = Math.max(0, Math.min(100, a.power + n)); };
  function shoot(w, id, late = 0) { const s = SPELLS[id], m = w === "foe" ? foe.pow || 1 : 1, v = 1 / (s.s * (w === "foe" ? Math.max(.85, k) * 1.25 : 1)); for (let i = 0; i < (s.hits || 1); i++) { const q = { id: G.id++, from: w, spell: id, el: s.el, d: s.d * m, burn: (s.burn || 0) * m, p: -(i * .24 + late) * v, v, i, big: !!s.big, back: false }; G.shots.push(q); on("shoot", q); } }
  function heal(w, n) { const a = G[w]; a.hp = Math.min(a.max, a.hp + n); on("heal", { who: w, n }); }
  function done(w, id, late = 0) {
    const s = SPELLS[id], a = G[w], big = w === "foe" ? foe.hp / 130 : 1; on("cast", { who: w, id, late }); if (s.big && !late) a.power = 0; if (s.heal) heal(w, w === "me" ? s.heal : Math.min(foe.hp * .1, 30)); if (s.regen) { a.regen = s.regen; on("regen", { who: w }); } if (s.armor) { a.armor = Math.min(60, a.armor + s.armor * big); on("armor", { who: w }); } if (s.skin) { a.skin = s.skin; on("skin", { who: w }); } if (s.mirror) { a.mirror = s.mirror; on("mirror", { who: w }); } if (s.feather) { a.feather = s.feather; on("feather", { who: w }); } if (s.pow) power(a, s.pow);
    if (s.clear) { const gone = G.shots.filter(q => q.from !== w && !q.big && q.p > -.5); if (gone.length) { G.shots = G.shots.filter(q => !gone.includes(q)); on("clear", { who: w, shots: gone }); } } if (s.d) shoot(w, id, late); if (a.echo && !s.echo && !s.big && !late) { a.echo = 0; on("echoed", { who: w }); done(w, id, .4); } if (s.echo) { a.echo = 1; on("echo", { who: w }); }
  }
  const can = () => known.filter(s => !SPELLS[s].big || me.power >= 100); G.fits = (q = me.seq) => can().filter(s => q.every((x, i) => SPELLS[s].seq[i] === x));
  // you made a sign. Says what it did: "add", "cast", "miss" or ""
  G.sign = id => {
    if (G.over || me.stun > 0 || id === "palm" || id === "down") return ""; let q = me.seq.concat(id), f = G.fits(q), out = "add"; if (!f.length) { out = me.seq.length ? "miss" : "none"; q = [id]; f = G.fits(q); if (!f.length) { me.seq = []; on("sign", { id, out, seq: [] }); return out; } }
    const hit = f.find(s => SPELLS[s].seq.length === q.length); me.seqAt = G.t; if (hit) { me.seq = []; G.cast++; on("sign", { id, out: "cast", seq: q, spell: hit }); done("me", hit); return "cast"; } me.seq = q; on("sign", { id, out, seq: q }); return out;
  };
  G.shield = up => { if (up && (me.broke > 0 || G.over)) up = false; if (up === me.up) return; me.up = up; if (up) me.upAt = G.t; on("guard", { who: "me", up }); };
  function fall(w) { if (G[w].hp > 0 || G.over) return; G.over = w === "foe" ? "win" : "lose"; G.shots.length = 0; G.foeSeq = []; on("over", { won: w === "foe" }); }
  function hurt(w, n, q) { const a = G[w]; if (a.skin > 0) n *= .5; if (a.armor > 0 && n > 0) { const x = Math.min(a.armor, n); a.armor -= x; n -= x; on("soak", { who: w, left: a.armor }); if (n <= 0) return 0; } a.hp = Math.max(0, a.hp - n); power(me, n * (w === "foe" ? .95 : .5)); if (SPELLS[q.spell].drain) heal(q.from, Math.min(n, 30)); on("hurt", { who: w, n, q }); fall(w); return n; }
  function breakSpell(w) { if (w === "foe") { if (G.state === "sign") { on("broken", { who: "foe" }); G.state = "rest"; G.wait = 1.3 * spd(); G.foeSeq = []; G.foeSpell = null; } } else if (me.seq.length) { me.seq = []; on("broken", { who: "me" }); } }
  function land(q) {
    const w = q.from === "me" ? "foe" : "me", a = G[w], s = SPELLS[q.spell], flip = () => { q.from = w; q.p = 0; q.back = true; return true; };
    if (a.feather > 0 && !s.sure) { if (q.i === (s.hits || 1) - 1) a.feather = 0; on("dodge", { who: w, q }); return false; } if (a.mirror > 0 && !q.big) { a.mirror = 0; on("bounce", { who: w, q }); return flip(); }
    if (w === "foe" && foe.dodge && !q.big && !q.back && !s.sure && rnd() < foe.dodge) { on("dodge", { who: "foe", q }); return false; }
    if (a.up) { if (s.shat) { a.up = false; a.guard = 0; a.broke = 2.4; on("shatter", { who: w }); breakSpell(w); return false; }
      if (w === "me" && G.t - a.upAt < .5 && !q.big) { G.perfect++; power(me, 14 / (s.hits || 1)); on("perfect", { q }); return flip(); }
      a.guard -= q.d * (q.big ? 3 : 2.1); on("block", { who: w, q }); if (s.pierce) hurt(w, q.d * .5, q); if (a.guard <= 0) { a.guard = 0; a.up = false; a.broke = 2.6; on("shatter", { who: w }); if (q.big) hurt(w, q.d * .4, q); } return false; }
    if (!hurt(w, q.d, q) || G.over) return false; if (q.burn) { a.burn = Math.max(a.burn, q.burn); a.burnEl = q.el; on("burning", { who: w, el: q.el }); } if (s.slow) { a.slow = Math.max(a.slow, s.slow); on("slow", { who: w, el: q.el }); }
    if (s.stun) { on("stun", { who: w, el: q.el }); breakSpell(w); if (w === "foe") { G.wait = Math.max(G.wait, s.stun); a.stun = s.stun; } else a.stun = s.stun * .75; } else if (s.brk || s.shat || q.big) breakSpell(w); return false;
  }
  const pick = a => a[rnd() * a.length | 0];
  function choose() { if (foe.big && !G.usedBig && F.hp < foe.hp * foe.big) { G.usedBig = true; return foe.bigs || "dragon"; } if (foe.mend && G.mends < 3 && F.hp < foe.hp * .5 && rnd() < foe.mend) { G.mends++; return "mend"; } if (foe.counter && rnd() < foe.counter) { const mine = G.shots.find(q => q.from === "me"), s = mine && foe.use.find(x => beats(SPELLS[x].el, mine.el)); if (s) return s; } return pick(foe.use); }
  G.step = dt => {
    if (G.over) return; G.t += dt;
    for (const [w, a] of [["me", me], ["foe", F]]) { for (const x of ["slow", "stun", "mirror", "feather", "skin"]) a[x] = Math.max(0, a[x] - dt); if (a.broke > 0) { a.broke -= dt; if (a.broke <= 0) a.guard = 45; } else a.guard = a.up ? Math.max(0, a.guard - dt * (w === "me" ? 9 : 0)) : Math.min(100, a.guard + dt * 16); if (a.up && a.guard <= 0) { a.up = false; a.broke = 1.6; on("guard", { who: w, up: false }); } }
    if ((G.pulse += dt) >= .5) { G.pulse -= .5; for (const [w, a] of [["me", me], ["foe", F]]) { if (a.regen > 0) { a.regen -= 1.75; a.hp = Math.min(a.max, a.hp + 1.75); on("tick", { who: w, n: 1.75, el: "life" }); } if (a.burn > 0) { const n = Math.min(a.burn, 1.3); a.burn -= n; a.hp = Math.max(0, a.hp - n); if (w === "foe") power(me, n * .8); on("tick", { who: w, n: -n, el: a.burnEl }); fall(w); if (G.over) return; } } }
    if (me.seq.length && G.t - me.seqAt > 5) { me.seq = []; on("sign", { id: "", out: "late", seq: [] }); }
    // spells that meet in the middle: the stronger kind goes on, equals cancel out
    for (const a of G.shots) if (a.from === "me" && !a.dead && a.p > 0) for (const b of G.shots) if (b.from === "foe" && b.p > 0 && !b.dead && !a.dead && a.p + b.p >= 1) { const x = beats(a.el, b.el), y = beats(b.el, a.el); if (!x) a.dead = 1; if (!y) b.dead = 1; if (x) power(me, 10 / (SPELLS[b.spell].hits || 1)); on("clash", { a, b, won: x ? "me" : y ? "foe" : "" }); }
    G.shots = G.shots.filter(q => !q.dead); for (const q of G.shots) q.p += q.v * dt; const keep = []; for (const q of G.shots.slice()) { if (q.p < 1) keep.push(q); else if (!G.over && land(q)) keep.push(q); } if (G.over) return; G.shots = keep;
    if (G.lesson) return;
    // the other side
    if (F.up) { G.hold -= dt; if (G.hold <= 0) { F.up = false; on("guard", { who: "foe", up: false }); } }
    const coming = G.shots.find(q => q.from === "me" && !q.seen && q.p > .25); if (coming) { for (const q of G.shots) if (q.spell === coming.spell && q.from === "me") q.seen = 1; if (G.state === "rest" && F.broke <= 0 && F.stun <= 0 && !F.up && rnd() < foe.guard) { F.up = true; G.hold = .9; on("guard", { who: "foe", up: true }); } }
    G.wait -= dt; if (G.wait > 0) return;
    if (G.state === "rest") { if (F.up) return; G.foeSpell = choose(); G.state = "sign"; G.foeSeq = []; }
    const s = SPELLS[G.foeSpell]; if (G.foeSeq.length < s.seq.length) { G.foeSeq.push(s.seq[G.foeSeq.length]); on("foesign", { seq: G.foeSeq.slice(), spell: G.foeSpell, left: s.seq.length - G.foeSeq.length }); G.wait = foe.sign * spd() * (s.big ? 1.35 : 1); return; }
    const id = G.foeSpell; G.state = "rest"; G.foeSpell = null; G.foeSeq = []; on("foesign", { seq: [], spell: null }); done("foe", id); G.again = !G.again && !!foe.twice && rnd() < foe.twice; G.wait = G.again ? .15 : foe.rest * spd() * (.75 + rnd() * .5);
  };
  return G;
}
export const stars = G => G.over !== "win" ? 0 : 1 + (G.me.hp >= 40 ? 1 : 0) + (G.me.hp >= 75 ? 1 : 0);
