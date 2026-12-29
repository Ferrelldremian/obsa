// Spellfists duels: one against one with a book of six, seven or eight spells. Against a friend on their own phone, next to you on the same phone (pair.js), or against the computer to practise.
// One phone (the one that made the room) works out the fight with the same rules as always (core.js). The other one draws what it's told, and sends its signs and its shield.
import { EL, SPELLS, FOES, PAIRS, COMBO, BOOKS, SIZES, bookWrong, fight, rival } from "./core.js";
import { join, newCode, invite } from "./net.js";
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), clean = t => String(t == null ? "" : t).replace(/[^\p{L}\p{N} _.'-]/gu, "").trim().slice(0, 14), r2 = x => Math.round((+x || 0) * 100) / 100, swap = w => w === "me" ? "foe" : w === "foe" ? "me" : w, { min, max } = Math;
const STAT = ["hp", "guard", "power", "broke", "slow", "stun", "mirror", "feather", "skin", "armor", "echo", "burn", "regen", "blind", "doom", "markT"], TELL = new Set(["cast", "bounce", "perfect", "clash", "hurt", "block", "guard", "shatter", "broken", "dodge", "slow", "heal", "mirror", "stun", "burning", "tick", "soak", "clear", "armor", "skin", "feather", "echo", "regen", "undo", "cure", "combo", "blind", "sap", "doom", "boom", "over"]);
const PLACES = ["kite", "clod", "bong", "sleet", "moth", "prickle", "titan", "knot", "wick", "copy"];

export function duels(X) {
  // X: what main.js lends: S (saved things), save, $, pic, toast, clack, tone, titan, event, begin, menu, hands(then), stopCam, isTouch, gloves
  const { S, save, $, pic, toast, clack } = X;
  if (!S.book) { S.book = BOOKS[Math.random() * BOOKS.length | 0].id; save(); }
  let R = null, D = null, tick = 0;   // R: the room (or the practice). D: the fight that is on
  // i: 1 is the player on the right when two people share a phone
  const slot = i => i ? ["book2", "look2"] : ["book", "look"], myBook = (i = 0) => { const id = S[slot(i)[0]]; const m = /^my(\d)$/.exec(id || ""); if (m && S.books[m[1]]) return { id, n: S.books[m[1]].n, el: SPELLS[S.books[m[1]].s[0]].el, t: "Your own book.", spells: S.books[m[1]].s }; return BOOKS.find(b => b.id === id) || BOOKS[i ? 1 : 0]; };
  // what a phone says about itself can be anything, so only good spells get through
  const goodBook = l => { const b = [...new Set(Array.isArray(l) ? l.filter(k => typeof k === "string" && Object.hasOwn(SPELLS, k)) : [])].slice(0, 8); return b.length === 8 && !SIZES.some(n => bookWrong(b, n)) ? b : BOOKS[0].spells; };
  const looks = () => ["you", ...FOES.filter(f => S.beat[f.id] && f.id !== "you").map(f => f.id)], goodLook = l => FOES.some(f => f.id === l) ? l : "you";
  const myName = () => { try { const C = parent !== window && parent.Cloud, p = C && C.profile; if (p) return clean(p.name || p.username) || "Player"; } catch (e) {} return clean(S.name) || ""; };

  // ---------- the first screen ----------
  function open() {
    leave(); X.pair.stop(); const m = $("menu"); m.hidden = true; const e = $("end"); e.hidden = false; $("hud").hidden = true;
    e.innerHTML = `<h2 class="big ink">1v1 duel</h2><p class="ink left">Bring a book of six, seven or eight spells. Only the spells in your book can be cast. First to win two rounds.</p><div class="sp"></div><div class="col"><button class="go" id="dN">Two phones, online</button><div class="row"><input id="dC" class="inp" maxlength="5" placeholder="Code" aria-label="Room code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="al" id="dJ" style="max-width:130px">Join</button></div><button class="go" id="d2">One phone, side by side</button><button class="al" id="dP">Practise against the computer</button><button class="al" id="dB">Choose my spell book</button><button class="al" id="dX">Back</button></div>`;
    $("dN").onclick = () => { clack(); enter(newCode(), true); }; const go = () => { const v = $("dC").value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (v.length === 5) enter(v, false); else { toast("A code has five letters or numbers."); $("dC").focus(); } }; $("dJ").onclick = go; $("dC").onkeydown = q => { if (q.key === "Enter") go(); };
    $("dP").onclick = () => { clack(); practise(); }; $("d2").onclick = () => { clack(); X.audio(); sofa(); }; $("dB").onclick = () => { clack(); shelf(open); }; $("dX").onclick = () => { clack(); X.menu(); };
  }
  const base = o => ({ size: S.size || 6, one: false, sc: [0, 0], rounds: 0, ready: "", next: "", going: "", phase: "room", ...o });
  function practise() { const foe = () => { const l = FOES.filter(f => f.id !== "you" && f.id !== "first"), f = l[Math.random() * l.length | 0], b = BOOKS[Math.random() * BOOKS.length | 0]; return { nm: f.n, lk: f.id, gl: 0, bk: b.spells, bn: b.n }; }; R = base({ bot: true, host: true, foe: foe(), again: foe }); room(); }

  // ---------- two people, one phone: one hand each ----------
  function sofa() { if (!S.book2 || S.book2 === S.book) { const l = BOOKS.filter(b => b.id !== S.book); S.book2 = l[Math.random() * l.length | 0].id; } if (!S.look2) S.look2 = looks().find(l => l !== goodLook(S.look)) || "clod"; save(); R = base({ pair: true, host: true, foe: {} }); room(); }
  const who2 = () => [0, 1].map(i => { const l = goodLook(S[slot(i)[1]]); return { look: l, gl: X.GLOVES[(S.glove + (i ? 2 : 0)) % X.GLOVES.length] }; });
  function sofaRoom() {
    const e = $("end"), won = R.last, done = R.sc[0] >= 2 || R.sc[1] >= 2; if (!$("bk").hidden) return; e.hidden = false; $("hud").hidden = $("ready").hidden = true; X.pair.show(...who2(), place());
    const side = i => { const b = myBook(i); return `<div class="pl2"><h3 class="ink">${i ? "Right" : "Left"}</h3><span class="pips big2">${[0, 1].map(n => `<u class="${n < R.sc[i] ? "on" : ""}"></u>`).join("")}</span><button class="mybk" data-w="${i}" style="--c:${EL[b.el].c}"><b>${esc(b.n)}</b>${cards(b.spells, R.size)}<small>Change</small></button></div>`; };
    e.innerHTML = `<h2 class="ink rh">${won == null ? "One phone" : `${won ? "Left" : "Right"} wins the ${done ? "duel" : "round"}`}</h2><div class="sp" style="min-height:min(150px,15vh)"></div><div class="col"><div class="two2">${side(0)}${side(1)}</div><div class="row sz">${SIZES.map(n => `<button class="al${n === R.size ? " on" : ""}" data-n="${n}" aria-pressed="${n === R.size}">${n} spells</button>`).join("")}</div><button class="go" id="dH">${won == null ? "Fight" : done ? "Rematch" : "Next round"} with your hands</button><div class="row"><button class="al" id="dT">Use buttons</button><button class="al" id="dX">Leave</button></div></div>`;
    e.querySelectorAll("[data-n]").forEach(q => q.onclick = () => { R.size = S.size = +q.dataset.n; save(); clack(); room(); }); e.querySelectorAll("[data-w]").forEach(q => q.onclick = () => { clack(); shelf(() => { $("end").hidden = false; room(); }, +q.dataset.w); });
    $("dH").onclick = () => X.hands(() => go(false), () => { $("ready").hidden = true; room(); }); $("dT").onclick = () => { X.stopCam(); go(true); }; $("dX").onclick = () => { clack(); X.stopCam(); open(); };
  }
  const place = () => PLACES[(R.sc[0] + R.sc[1] + R.rounds) % PLACES.length];

  // ---------- meeting a friend ----------
  async function enter(code, made) {
    leave(); const e = $("end"); $("menu").hidden = true; e.hidden = false; const my = R = base({ code, made, foe: null });
    e.innerHTML = `<div class="sp"></div><h2 class="big ink" style="text-align:center">Connecting</h2><div class="sp"></div><div class="col"><button class="al" id="dX">Back</button></div>`; $("dX").onclick = () => { leave(); open(); };
    let net; try { net = await join(code, made); } catch (x) { if (R !== my) return; R = null; url(""); e.innerHTML = `<div class="sp"></div><h2 class="big ink" style="text-align:center">${x.message === "full" ? "Room full" : "No connection"}</h2><p class="ink">${x.message === "full" ? "Two people are in this room already. If one of them was you, wait half a minute and try again." : "Duels need the internet. Check your connection and try again."}</p><div class="sp"></div><div class="col"><button class="go" id="d1">Try again</button><button class="al" id="dX">Back</button></div>`; $("d1").onclick = () => enter(code, made); $("dX").onclick = open; return; }
    if (R !== my) return net.leave(); my.net = net; my.host = net.host; fresh(); url("?room=" + code); net.on(hear, who); tick = setInterval(beat, 50); room();
  }
  const url = q => { try { history.replaceState(null, "", location.pathname + (q || location.search.replace(/([?&])room=[^&]*&?/, "$1").replace(/[?&]$/, ""))); } catch (e) {} };
  function leave() { clearInterval(tick); if (R && R.net) { R.net.leave(); url(""); } R = D = null; }
  const fresh = () => { R.next = Math.random().toString(36).slice(2, 8); };   // the name of the next round. "Ready" means ready for that one
  const mine = () => { const b = myBook(); return { nm: R.name = myName() || (R.host ? "Player 1" : "Player 2"), gl: S.glove, lk: goodLook(S.look), bk: b.spells, bn: clean(b.n) }; };
  let lastSent = "", sentAt = 0;
  function beat() {   // twenty times a second at most, and only when something changed or it has been a while
    if (!R || !R.net || document.hidden) return; const now = performance.now(), f = R.net.friend, l = { ...mine(), rd: R.ready, ...(R.host ? { sz: R.size, one: R.one, sc: R.sc, rn: R.rounds, nx: R.next, go: R.going } : {}) }, st = D && D.pack ? D.pack() : null;
    const o = { l, g: st }, key = JSON.stringify(st && { ...st, t: 0 }) + JSON.stringify(l); if (key !== lastSent || now - sentAt > 250) { if (R.net.send({ ...o, ts: now, te: R.te || 0, tw: R.te ? now - R.at : 0 })) { lastSent = key; sentAt = now; } }
    if (D) D.still = !f || now - f.heard > 2500;
  }
  function who() {
    if (!R || !R.net) return; const h = R.net.host, f = R.net.friend; if (h !== R.host && R.phase === "room") { R.host = h; R.ready = ""; fresh(); }
    if (!f && R.foe) { const n = R.foe.nm; R.foe = null; R.sc = [0, 0]; R.ready = R.going = ""; R.last = null; R.rounds = 0; R.host = true; fresh(); if (D) { D = null; R.phase = "room"; X.quit(); } toast(`${n} left.`); room(); } else if (R.phase === "room") room();
  }
  function hear(s, p) {
    if (!R) return; if (typeof s.ts === "number") { R.te = s.ts; R.at = performance.now(); } if (s.te) { const rtt = (performance.now() - s.te - s.tw) / 1000; if (rtt >= 0 && rtt < 3) R.rtt = R.rtt == null ? rtt : R.rtt * .85 + rtt * .15; }
    const l = s.l || {}, was = JSON.stringify([R.foe, R.size, R.one, R.sc, R.next]); R.foe = { nm: clean(l.nm) || "Friend", gl: (+l.gl | 0) % 6, lk: goodLook(l.lk), bk: goodBook(l.bk), bn: clean(l.bn) || "A secret book", rd: String(l.rd || "") };
    if (!R.host) { if (SIZES.includes(l.sz)) R.size = l.sz; R.one = !!l.one; if (Array.isArray(l.sc) && l.rn >= R.rounds) R.sc = [+l.sc[1] | 0, +l.sc[0] | 0]; if (l.nx && l.nx !== R.next) { R.next = String(l.nx); if (R.ready && R.ready !== l.go) R.ready = ""; } if (R.phase === "room" && R.ready && l.go === R.ready) return start(); }
    else if (R.phase === "room" && R.ready && R.foe.rd === R.next) { R.going = R.next; fresh(); return start(); }
    if (R.phase === "room" && was !== JSON.stringify([R.foe, R.size, R.one, R.sc, R.next])) room(); if (D && D.hear && s.g) D.hear(s.g);
  }

  // ---------- the room: who's here, how many spells, which book ----------
  const cards = (l, n) => `<span class="mini">${l.map((k, i) => `<i style="--c:${EL[SPELLS[k].el].c}"${i >= n ? ' class="no"' : ""}>${SPELLS[k].n}</i>`).join("")}</span>`;
  function room() {
    if (!R) return; R.phase = "room"; if (R.pair) return sofaRoom(); const e = $("end"), f = R.foe, b = myBook(), me = !!R.ready, won = R.last, typing = document.activeElement && document.activeElement.id === "dY"; if (typing && !$("end").hidden) { R.stale = true; return; }
    if (!$("bk").hidden) { R.stale = true; return; } e.hidden = false; $("hud").hidden = $("ready").hidden = true;
    const pip = (n, r) => [0, 1].map(i => `<u class="${i < n ? "on" : ""}"></u>`).join(""), side = (o, n, ok, you) => `<div class="pl${ok ? " ok" : ""}"><b${o.length > 9 ? ' class="lo"' : ""}>${o}</b><span class="pips">${pip(n)}</span><small>${ok ? "Ready" : you}</small></div>`;
    const done = R.sc[0] >= 2 || R.sc[1] >= 2, head = won == null ? (R.bot ? "Practice" : "Room " + R.code) : done ? (won ? "You win the duel" : `${esc(f ? f.nm : "They")} win${f && f.nm === "They" ? "" : "s"} the duel`) : won ? "Your round" : `${esc(f ? f.nm : "Their")}'s round`;
    e.innerHTML = `<h2 class="ink rh">${head}</h2><div class="vs">${side(esc(myName() || "You"), R.sc[0], me, myName() ? "You" : "")}<em class="ink">v</em>${f ? side(esc(f.nm), R.sc[1], R.bot || f.rd && f.rd === R.next, R.bot ? "" : "Getting ready") : `<div class="pl wait"><b>Nobody yet</b><small>Send them the code</small></div>`}</div>
      ${f ? `<p class="ink">${R.bot && done ? "Somebody else is up next." : `${esc(f.nm)} brings ${esc(f.bn)}.`}</p>` : `<button class="go" id="dI">Invite a friend</button><p class="ink">They open the link, or go to Spellfists, 1v1 duel, and type ${R.code}.</p>`}
      ${myName() || R.bot ? "" : `<input id="dY" class="inp nm" maxlength="14" placeholder="Your name" aria-label="Your name" autocomplete="off" value="${esc(S.name || "")}">`}
      <div class="sp"></div><div class="col"><div class="row sz">${R.host ? SIZES.map(n => `<button class="al${n === R.size ? " on" : ""}" data-n="${n}" aria-pressed="${n === R.size}">${n} spells</button>`).join("") : `<p class="ink" style="margin:0 auto">${R.size} spells each${R.one ? ", one hand" : ""}</p>`}</div>
      <button class="mybk" id="dB" style="--c:${EL[b.el].c}"><b>${esc(b.n)}</b><small>Change</small>${cards(b.spells, R.size)}</button>${R.host ? `<button class="al${R.one ? " on" : ""}" id="dO" aria-pressed="${R.one}">One hand only: ${R.one ? "yes, both of you" : "no"}</button>` : ""}
      ${me ? `<button class="go" id="dU">Ready. Waiting for ${esc(f ? f.nm : "a friend")}</button>` : `<button class="go" id="dH">${won == null ? "Fight" : done ? "Rematch" : "Next round"} with my hands</button><div class="row"><button class="al" id="dT">Use buttons</button><button class="al" id="dX">Leave</button></div>`}</div>`;
    const on = (id, fn) => { if ($(id)) $(id).onclick = fn; }; e.querySelectorAll("[data-n]").forEach(q => q.onclick = () => { R.size = S.size = +q.dataset.n; save(); R.ready = ""; fresh(); clack(); room(); });
    on("dO", () => { R.one = !R.one; R.ready = ""; fresh(); clack(); room(); }); on("dB", () => { clack(); R.ready = ""; shelf(() => { $("end").hidden = false; room(); }); }); on("dX", () => { clack(); leave(); X.stopCam(); open(); }); on("dU", () => { R.ready = ""; clack(); room(); });
    on("dH", () => X.hands(() => go(false), () => { $("ready").hidden = true; room(); })); on("dT", () => { X.stopCam(); go(true); });
    on("dI", async () => { const link = invite(R.code), t = { title: "Spellfists", text: `Duel me in Spellfists. Room ${R.code}`, url: link }; try { if (navigator.share) return void await navigator.share(t); } catch (x) { if (x.name === "AbortError") return; } try { await navigator.clipboard.writeText(link); toast("Link copied. Paste it to your friend."); } catch (x) { toast(link); } });
    const y = $("dY"); if (y) { y.oninput = () => { S.name = clean(y.value); save(); }; y.onblur = () => { if (R && R.stale) { R.stale = false; setTimeout(room, 60); } }; y.onkeydown = q => { if (q.key === "Enter") y.blur(); }; }
  }
  function go(touch) {
    if (!R) return; X.audio(); X.setTouch(touch); if (bookWrong(myBook().spells, R.size)) S.book = "hot"; if (R.pair && bookWrong(myBook(1).spells, R.size)) S.book2 = "cold"; if (R.bot || R.pair) { R.going = "x"; return start(); }
    R.ready = R.next; R.phase = "room"; if (R.host && R.foe && R.foe.rd === R.next) { R.going = R.next; fresh(); return start(); } room();
  }

  // ---------- the fight ----------
  function start() {
    if (!R.foe) return; if (R.sc[0] >= 2 || R.sc[1] >= 2) { R.sc = [0, 0]; if (R.bot) R.foe = R.again(); } R.phase = "fight"; R.last = null; R.stale = false; if (R.pair) { const books = [0, 1].map(i => myBook(i).spells.slice(0, R.size)); D = { pair: true, sc: R.sc, books, known: books[0], looks: who2(), one: false, still: false, count: performance.now() + 2700, F: { id: "", n: "Right", el: "sky", duel: true, combo: 1, hi: "", bye: "", tip: "", gives: [], place: place() } }; D.G = fight({ hp: 100, n: "Right" }, books[0], X.pair.event, { duel: { known: books[1] } }); return X.begin(D.F, D); } if (R.host) R.ready = "";
    const my = myBook().spells.slice(0, R.size), their = R.foe.bk.slice(0, R.size), F = { id: R.foe.lk, n: R.foe.nm, el: "sky", hp: 100, duel: true, combo: 1, hi: "", bye: "", tip: "", gives: [], gl: R.foe.gl, place: place() };
    D = { F, known: my, one: R.one, go: 0, still: false, count: performance.now() + 2700 }; D.G = R.host ? hostFight(my, their) : guestFight(my); X.begin(F, D);
  }
  function hostFight(my, their) {
    const ev = []; let n = 0, heardSign = 0, bot = null, up = false; const id = q => q ? [q.id, q.spell, q.el] : 0;
    const tell = (w, d) => {   // the friend sees everything the other way round
      if (w === "sign") ev.push([++n, "foesign", { seq: d.seq, spell: d.spell || null, left: d.out === "cast" ? 0 : 1, out: d.out }, G.t]); else if (TELL.has(w) && !(w === "cast" && d.late) && !(w === "tick" && d.n < 0 && Math.random() < .5)) { const o = {}; for (const k in d) { const v = d[k]; if (k === "who") o.who = swap(v); else if (k === "won") o.won = typeof v === "boolean" ? !v : swap(v); else if (k === "q") o.q = id(v); else if (k === "a") o.b = id(v); else if (k === "b") o.a = id(v); else if (k === "shots") o.shots = v.map(id); else o[k] = typeof v === "number" ? r2(v) : v; } ev.push([++n, w, o, G.t]); }
      while (ev.length && (ev.length > 40 || G.t - ev[0][3] > 1.5)) ev.shift(); X.event(w, d);
    };
    const G = fight({ hp: 100, n: R.foe.nm }, my, tell, { duel: { known: their } }), step = G.step; if (R.bot) bot = rival(G, their, "foe", { calm: 0, normal: 1, fast: 2 }[S.pace] || 0);
    G.step = dt => { if (bot) bot(); else { G.lag = min(.35, R.rtt || 0); G.shield(up, "foe"); } step(dt); };
    if (!R.bot) { const st = a => STAT.map(k => r2(a[k])).concat(a.up ? 1 : 0, a.mark || "");
      D.pack = () => ({ t: r2(G.t), me: st(G.foe), foe: st(G.me), sh: G.shots.filter(q => q.p > -.6).map(q => [q.id, q.from === "me" ? 1 : 0, q.spell, r2(q.p), r2(q.v), q.i, q.big ? 1 : 0]), ev: ev.map(e => e.slice(0, 3)), ak: heardSign, ov: G.over ? (G.over === "win" ? "lose" : "win") : "" });
      D.hear = g => { up = !!g.up; if (performance.now() < D.count) return; if (Array.isArray(g.sg)) for (const [k, s] of g.sg) if (k > heardSign && k < heardSign + 40) { heardSign = k; if (typeof s === "string") G.sign(s, "foe"); } }; }
    return G;
  }
  function guestFight(my) {
    const mk = () => Object.assign(Object.fromEntries(STAT.map(k => [k, 0])), { hp: 100, max: 100, guard: 100, up: false, seq: [], mark: "" }), sg = []; let n = 0, last = 0, T = -1, heldUp = false; const old = new Map();
    const G = { t: 0, me: mk(), foe: mk(), shots: [], over: "", perfect: 0, combos: 0, cast: 0, lesson: false, last: "" }, can = () => my.filter(s => !SPELLS[s].big || G.me.power >= 100);
    G.fits = (q = G.me.seq) => can().filter(s => q.every((x, i) => SPELLS[s].seq[i] === x));
    G.sign = id => { const a = G.me; if (G.over || a.stun > 0 || id === "palm" || id === "down") return ""; sg.push([++n, id]); if (sg.length > 10) sg.shift(); let q = a.seq.concat(id), out = "add", f = G.fits(q); if (!f.length) { out = a.seq.length ? "miss" : "none"; q = [id]; f = G.fits(q); if (!f.length) { a.seq = []; X.event("sign", { id, out, seq: [] }); return out; } } const hit = f.find(s => SPELLS[s].seq.length === q.length); a.at = G.t; a.seq = hit ? [] : q; if (hit) { G.cast++; if (SPELLS[hit].big) a.power = 0; } X.event("sign", { id, out: hit ? "cast" : out, seq: q, spell: hit }); return hit ? "cast" : out; };
    G.shield = up => { heldUp = up; if (!up) G.me.up = false; else if (!(G.me.broke > 0)) G.me.up = true; };
    G.step = dt => { G.t += dt; for (const q of G.shots) q.p = min(1, q.p + q.v * dt); if (G.me.seq.length && G.t - G.me.at > 5) { G.me.seq = []; X.event("sign", { id: "", out: "late", seq: [] }); } };
    const shot = x => { if (!x) return null; const q = G.shots.find(q => q.id === x[0]) || old.get(x[0]); return q || (Object.hasOwn(SPELLS, x[1]) ? { id: x[0], spell: x[1], el: SPELLS[x[1]].el, from: "foe", p: 1, v: 1, i: 0 } : null); };
    D.pack = () => ({ sg: sg.slice(), up: heldUp });
    D.hear = g => {
      if (!Array.isArray(g.me) || !(g.t >= T)) return; T = g.t; const was = G.me.up; for (const w of ["me", "foe"]) { STAT.forEach((k, i) => { G[w][k] = +g[w][i] || 0; }); G[w].up = !!g[w][STAT.length]; G[w].mark = Object.hasOwn(COMBO, g[w][STAT.length + 1]) ? g[w][STAT.length + 1] : ""; } if (heldUp && !(G.me.broke > 0)) G.me.up = true; else if (!heldUp) G.me.up = false;
      const now = [], ev = (Array.isArray(g.ev) ? g.ev : []).filter(e => e[0] > last); for (const x of Array.isArray(g.sh) ? g.sh : []) { if (!Object.hasOwn(SPELLS, x[2])) continue; const from = x[1] ? "foe" : "me"; let q = G.shots.find(q => q.id === x[0]); if (!q) { q = { id: x[0], from, spell: x[2], el: SPELLS[x[2]].el, p: x[3], v: x[4], i: x[5], big: !!x[6] }; } else if (q.from !== from) { q.from = from; q.a = null; q.p = x[3]; q.back = true; } else q.p = Math.abs(x[3] - q.p) > .15 ? x[3] : q.p + (x[3] - q.p) * .25; now.push(q); }
      for (const q of G.shots) if (!now.includes(q)) { old.set(q.id, q); if (old.size > 30) old.delete(old.keys().next().value); } const gone = G.shots; G.shots = now.concat(gone.filter(q => ev.some(e => e[2] && e[2].q && e[2].q[0] === q.id) && !now.includes(q)));
      for (const [k, w, d] of ev) { last = k; if (!d || typeof d !== "object") continue; for (const f of ["q", "a", "b"]) if (f in d && d[f]) { d[f] = shot(d[f]); } if (d.shots) d.shots = d.shots.map(shot).filter(Boolean); if (d.seq && !(d.seq.every(s => typeof s === "string" && /^[a-z]{2,6}$/.test(s)))) continue; if (d.spell && !Object.hasOwn(SPELLS, d.spell)) continue; if (w === "over") { G.over = d.won ? "win" : "lose"; X.event(w, d); continue; } if (w !== "foesign" && !TELL.has(w)) continue; if (["hurt", "block", "bounce", "perfect", "clash"].includes(w) && !(d.q || d.a && d.b)) continue; if (w === "broken" && d.who === "me") G.me.seq = []; if (w === "perfect" && d.who === "me") G.perfect++; if (w === "combo" && d.who === "foe") G.combos++; X.event(w, d); }
      G.shots = now; if (g.ov && !G.over) { G.over = g.ov === "win" ? "win" : "lose"; X.event("over", { won: G.over === "win" }); }
    };
    return G;
  }
  // a round is over: count it, then back to the room, where the book can be changed before the next one
  function finish(won) {
    if (!R) return X.menu(); R.last = won; R.rounds++; R.sc = R.sc.map((n, i) => n + (won === (i === 0) ? 1 : 0)); D = null; R.ready = ""; const end = R.sc[0] >= 2 || R.sc[1] >= 2;
    if (end && R.pair) X.titan.say(R.sc[0] >= 2 ? "Left wins the duel." : "Right wins the duel."); else if (end) { if (R.sc[0] >= 2) S.duelWins = (S.duelWins || 0) + (R.bot ? 0 : 1); save(); if (!R.bot) try { const C = parent !== window && parent.Cloud; if (C && C.sb && C.user) C.sb.rpc("log_play", { g: "spell", did_win: R.sc[0] >= 2 }).then(() => {}, () => {}); } catch (e) {} X.titan.say(R.sc[0] >= 2 ? "You win the duel." : "They win the duel. Change your book and try again."); }
    room();
  }

  // ---------- the bookshelf: eight ready books, and three you fill yourself ----------
  function shelf(back, i = 0) {
    const [bk, lk] = slot(i), cur = S[bk] || "hot";
    const b = $("bk"), n = R ? R.size : S.size || 6, one = (o, id) => `<button class="mybk${cur === id ? " pin" : ""}" data-b="${id}" style="--c:${EL[o.el].c}"><b>${esc(o.n)}</b><small>${cur === id ? "Yours now" : ""}</small><span class="say">${esc(o.t)}</span>${cards(o.spells, n)}</button>`; b.hidden = false; $("end").hidden = true;
    b.innerHTML = `<h2>${R && R.pair ? (i ? "Right: " : "Left: ") : ""}Spell books</h2><p>In a duel only the spells in your book can be cast. A duel uses the first six, seven or eight, so the ones after that are crossed out.</p><div class="col" style="gap:10px"><p style="margin:0">Your own</p>${[0, 1, 2].map(i => { const q = S.books[i]; return q ? `<div class="own">${one({ n: q.n, el: SPELLS[q.s[0]].el, t: "", spells: q.s }, "my" + i)}<button class="al" data-e="${i}">Change the spells</button></div>` : `<button class="al" data-e="${i}">Make your own book</button>`; }).filter((x, i) => i === 0 || S.books[i - 1] || S.books[i]).join("")}<p style="margin:10px 0 0">Ready to go</p>${BOOKS.map(o => one(o, o.id)).join("")}<p style="margin:12px 0 0">You look like</p><div class="row wrap">${looks().map(l => `<button class="al sm${goodLook(S[lk]) === l ? " on" : ""}" data-l="${l}">${l === "you" ? "A cloak" : FOES.find(f => f.id === l).n}</button>`).join("")}</div>${looks().length < FOES.length ? "<p style=\"margin:0\">Beat a fighter and you can dress up as them.</p>" : ""}<button class="go" id="bC" style="margin-top:10px">Done</button></div>`; b.scrollTop = 0;
    const redo = () => { const y = b.scrollTop; clack(); shelf(back, i); b.scrollTop = y; }; b.querySelectorAll("[data-b]").forEach(q => q.onclick = () => { S[bk] = q.dataset.b; save(); redo(); }); b.querySelectorAll("[data-l]").forEach(q => q.onclick = () => { S[lk] = q.dataset.l; save(); redo(); }); b.querySelectorAll("[data-e]").forEach(q => q.onclick = () => { clack(); make(+q.dataset.e, back, i); }); $("bC").onclick = () => { clack(); b.hidden = true; back(); };
  }
  function make(i, back, who = 0) {
    const b = $("bk"); let L = S.books[i] ? S.books[i].s.filter(k => S.known.includes(k)) : [], nm = S.books[i] ? S.books[i].n : "My book" + (i ? " " + (i + 1) : "");
    const draw = () => {
      const y = b.scrollTop, bad = L.length < 6 ? `Pick ${6 - L.length} more.` : SIZES.map(n => L.length >= n ? bookWrong(L, n) : "").find(Boolean) || (L.length < 8 ? `Pick ${8 - L.length} more.` : "");
      b.innerHTML = `<h2>Your own book</h2><p>Tap eight spells you know. The number is the order: a duel with six spells uses the first six. Two in a row can make a combo: ${Object.entries(COMBO).slice(0, 3).map(([a, c]) => `${EL[a].n.toLowerCase()} then ${EL[c[0]].n.toLowerCase()}`).join(", ")} and more.</p><div class="col" style="gap:10px"><input class="inp" id="mN" maxlength="14" aria-label="Name of the book" autocomplete="off" value="${esc(nm)}"><div class="pick">${PAIRS.flat().filter(k => S.known.includes(k)).map(k => { const s = SPELLS[k], n = L.indexOf(k) + 1; return `<button class="e${n ? " pin" : ""}" data-k="${k}" aria-pressed="${!!n}" style="--c:${EL[s.el].c}"><span>${s.seq.map(pic).join("")}</span><b>${s.n}</b>${n ? `<em>${n}</em>` : ""}</button>`; }).join("")}</div></div><div class="stick"><p>${bad || "Ready."}</p><div class="row"><button class="al" id="mX">Back</button><button class="go" id="mS" ${bad ? 'disabled style="opacity:.45"' : ""}>Save</button></div></div>`;
      b.scrollTop = y; $("mN").oninput = e => { nm = e.target.value; }; b.querySelectorAll("[data-k]").forEach(q => q.onclick = () => { const k = q.dataset.k; if (L.includes(k)) L = L.filter(x => x !== k); else if (L.length < 8) L.push(k); else return toast("Eight fit in a book. Tap one to take it out."); X.tone(500 + L.length * 60, .07, .14, 0, "triangle"); draw(); }); $("mX").onclick = () => { clack(); shelf(back, who); }; $("mS").onclick = () => { S.books[i] = { n: clean(nm) || "My book", s: L.slice() }; S[slot(who)[0]] = "my" + i; save(); clack(); shelf(back, who); };
    }; b.scrollTop = 0; draw();
  }
  return { open, enter, leave, finish, go, get D() { return D; }, get R() { return R; }, room, quitFight() { D = null; }, shelf };
}
