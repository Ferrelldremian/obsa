"use strict";
// =====================================================================
// The game overlay: what you need to know while a game is running, without
// leaving it. A small tab at the edge opens a panel (your score and the next
// person to beat, how to play, what's waiting, what's next today). Cards slide
// in at the top when Titan, Claude, a friend or the planner has something.
//   Over.tell({ from, text })            news: goes away by itself
//   Over.ask({ from, text, acts, later }) a question: after 12 seconds it folds
//     into the tab with a number and waits. later() runs if the game closes first
// A game inside DREX can send: parent.postMessage({ drexTip: "text" }, location.origin)
// With a controller: one button the game doesn't use opens the panel and presses the marked answer, see "controller" below
// Notes: tools/overlay/README.md
//   Outside a game a question stays until it is answered, because there is no tab.
// =====================================================================
const Over = (() => {
  let P = null, G = null, F = null, t0 = 0, tab = null, pan = null, box = null, now = null, timer = 0, mute = false;
  let play = null, rival = null, said = {}, bat = null, next = 0;
  const line = [], wait = [], notes = [];   // line: cards not shown yet. wait: questions without an answer. notes: news you may have missed
  const SAYS = "https://raw.githubusercontent.com/Ferrelldremian/obsa/claude-says/says.json", FOLD = 12000;
  const WHO = { Titan: ["T", "#4cc3ff", "#03121d"], Claude: ["C", "#e58a5f", "#241005"], Planner: ["✓", "#b9c8ff", "#16205a"], Battery: ["!", "#ff6b5e", "#2b0503"], Score: ["★", "#ffd34d", "#2b1f00"], Tip: ["i", "#7fe0b0", "#05261a"], Controller: ["+", "#7fe0b0", "#05261a"] };
  // only what the games' own code and help texts say
  const TIPS = {
    touge: ["Tap the handbrake as you turn in, then hold the gas to keep sliding.", "Or hold the gas and tap the clutch to kick the tail out."],
    getaway: ["Hold NITRO to go faster and ram harder.", "Pull in on the left at a safe house to keep your cash. Drive past and everything pays more."],
    king: ["Bump the others off. Only the very top pays: 2 points a second."],
    bosses: ["12 quick moves in a row win a heart back.", "Three hearts, and a big boss every ten."],
    vaultbreakers: ["Block just as a hit lands: you parry it, and your next hit does double.", "A potion washes burn and poison off."],
  };
  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem("drex-over-" + k)) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem("drex-over-" + k, JSON.stringify(v)); } catch (e) {} };
  const level = () => P ? P.opt("over", "all") : "off", outside = () => !G && typeof OverOut !== "undefined" && OverOut.on(), live = () => (!!G || outside()) && level() !== "off", num = n => Math.round(n).toLocaleString("en"), score = v => G && G.s ? G.s(v) : num(v);
  const inCall = () => !!document.querySelector(".ttcall") || (typeof Live !== "undefined" && Live.inCall && Live.inCall());
  // a tap on the overlay takes the keys away from the game, so they go back to it
  const refocus = () => { try { if (F && F.isConnected) F.contentWindow.focus(); } catch (e) {} };

  // ---------- cards ----------
  function tell(c) { if (!P || level() === "off" || c.game && !G && !outside()) return false; if (outside()) { if (level() !== "ask") OverOut.card(c); return true; } note(c); if (level() === "ask" || mute) return true; line.push(c); show(); return true; }
  function ask(c) {
    if (!P || level() === "off") return false; c.q = true; if (c.id && wait.some(w => w.id === c.id)) return true;
    if (outside()) { wait.push(c); OverOut.card(c); return true; }   // over another app or game: overlay-out.js shows it
    wait.push(c); if (pan) { P.beep(880, .07, "sine"); badge(); draw(); return true; } line.unshift(c); badge(); show(); return true;
  }
  function note(c) { notes.unshift({ from: c.from, text: c.text, at: Date.now() }); notes.length = Math.min(notes.length, 6); if (pan) draw(); }
  function show() {
    if (now && !(line[0] && line[0].q && !now.q)) return; if (pan || !line.length) return;   // a question may push news away, never the other way round
    if (inCall()) { clearTimeout(timer); timer = setTimeout(show, 4000); return; }
    hide(); const c = now = line.shift();
    box = card(c, () => close()); box.id = "gcard"; box.setAttribute("role", c.q ? "alertdialog" : "status"); document.body.append(box); sel = null; quiet = performance.now() + 350; mark();
    P.beep(c.q ? 880 : 1180, .07, "sine"); if (c.q) { setTimeout(() => P.beep(1180, .1, "sine"), 110); if (navigator.vibrate) try { navigator.vibrate(c.loud ? [200, 90, 200, 90, 200] : 60); } catch (e) {} }
    if (!c.q || tab) timer = setTimeout(() => close(), c.q ? FOLD : Math.min(9000, 3600 + c.text.length * 45 + (c.acts ? 2500 : 0)));
  }
  function hide() { clearTimeout(timer); if (box) box.remove(); box = null; now = null; }
  function close() { hide(); badge(true); setTimeout(show, 350); }
  function card(c, done) {
    const w = WHO[c.from] || [String(c.from || "?")[0].toUpperCase(), c.c || "#d9c2ff", "#1c0f33"], e = h("div", "gc" + (c.q ? " q" : "")), i = h("i", "", w[0]), m = h("div", "gm");
    i.style.background = w[1]; i.style.color = w[2]; m.append(h("b", "", c.from), h("p", "", c.text)); e.append(i, m);
    const acts = c.acts || (c.q ? [{ t: "OK" }] : []);
    if (acts.length) { const r = h("div", "ga"); acts.forEach((a, n) => { const b = h("button", n ? "" : "main", a.t); b.type = "button"; b._c = c; b._k = a.t; if (a.win) b.dataset.win = 1; b.onclick = ev => { ev.stopPropagation(); P.beep(900, .04); drop(c); done(); refocus(); if (a.go) a.go(); }; r.append(b); }); m.append(r); }
    if (!c.q && !pan) { const x = h("button", "gx", "✕"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.onclick = () => { done(); refocus(); }; e.append(x); }
    return e;
  }
  const drop = c => { for (const l of [wait, line]) { const k = l.indexOf(c); if (k >= 0) l.splice(k, 1); } badge(); };

  // ---------- the tab at the edge ----------
  function makeTab() {
    tab = h("button", ""); tab.id = "gtab"; tab.type = "button"; tab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6.500h14M5 12h14M5 17.500h8" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg><span></span>`;
    document.body.append(tab); let d = null, moved = false;
    tab.onpointerdown = e => { const r = tab.getBoundingClientRect(); d = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; moved = false; try { tab.setPointerCapture(e.pointerId); } catch (er) {} };
    tab.onpointermove = e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!moved && Math.hypot(dx, dy) < 8) return; moved = true; tab.style.left = d.l + dx + "px"; tab.style.right = "auto"; tab.style.top = d.t + dy + "px"; };
    tab.onpointerup = tab.onpointercancel = () => { if (d && moved) { const r = tab.getBoundingClientRect(); put("tab", { s: r.left + r.width / 2 < innerWidth / 2 ? "l" : "r", y: Math.max(.04, Math.min(.9, r.top / innerHeight)) }); place(); } d = null; };
    tab.onclick = () => { if (moved) { moved = false; return; } pan ? shut() : panel(); };
    place();
  }
  function place() { const d = get("tab", { s: "r", y: .24 }); tab.style.top = d.y * 100 + "%"; tab.style.left = d.s === "l" ? "0" : "auto"; tab.style.right = d.s === "l" ? "auto" : "0"; tab.classList.toggle("left", d.s === "l"); }
  function badge(hop) { if (!tab) return; const n = wait.length, was = tab.classList.contains("on"); tab.classList.toggle("on", !!n); tab.lastElementChild.textContent = n || ""; tab.setAttribute("aria-label", n ? `Game overlay, ${n} waiting` : "Game overlay"); if (n && (hop || !was)) { tab.classList.remove("hop"); void tab.offsetWidth; tab.classList.add("hop"); } }

  // ---------- the panel ----------
  function panel() { if (!G || pan) return; hide(); P.beep(1180, .05, "sine"); pan = h("div", ""); pan.id = "gpan"; pan.setAttribute("role", "dialog"); pan.setAttribute("aria-label", "Game overlay"); pan.onkeydown = e => { e.stopPropagation(); if (e.key === "Escape") shut(); }; document.body.append(pan); sel = null; quiet = performance.now() + 350; draw(); }
  function shut() { if (!pan) return; pan.remove(); pan = null; learn = ""; for (let k = line.length; k--;) if (line[k].q) line.splice(k, 1); refocus(); setTimeout(show, 350); }
  const sec = (t, ...kids) => { const s = h("section"); s.append(h("h3", "", t), ...kids); return s; };
  function today() {   // the next thing in the planner today
    try { const d = new Date(), z = v => String(v).padStart(2, "0"), T = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, n = z(d.getHours()) + ":" + z(d.getMinutes()); return (JSON.parse(localStorage.getItem("drex-plan")).tasks || []).filter(t => t.d === T && t.tm && !t.done && t.tm >= n).sort((a, b) => a.tm.localeCompare(b.tm))[0] || null; } catch (e) { return null; }
  }
  function draw() {
    const y = pan.scrollTop, top = h("div", "gt"), x = h("button", "gx", "✕"), m = Math.floor((Date.now() - t0) / 60000), un = P.unread(); pan.textContent = ""; x.type = "button"; x.setAttribute("aria-label", "Close"); x.onclick = () => { P.beep(480, .05); shut(); };
    top.append(h("b", "", G.name), x); pan.append(top);
    const f = h("div", "gf"), fact = (a, b) => { const d = h("div"); d.append(h("b", "", a), h("small", "", b)); f.append(d); };
    fact(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), "time"); if (bat) fact(Math.round(bat.level * 100) + "%", bat.charging ? "charging" : "battery"); fact(m + " min", "playing"); if (un) fact(String(un), un === 1 ? "message" : "messages"); pan.append(f);
    if (wait.length) pan.append(sec("Waiting for you", ...wait.map(c => card(c, () => pan && draw()))));
    const best = get0(), sc = []; if (play && play.on) sc.push(`Now ${score(play.s)}.`); if (best && !G.nb) sc.push(`${play && play.on && play.s > best ? "Your old best" : "Your best"}: ${score(best)}.`); if (rival) sc.push(`Next to beat: ${rival.n}, ${score(rival.b)}.`); if (sc.length) pan.append(sec("Score", h("p", "", sc.join(" "))));
    const tips = TIPS[G.id] || []; pan.append(sec("This game", h("p", "", (play && play.help) || G.d || "No tips for this one yet."), ...tips.map(t => h("p", "gl", t))));
    const t = today(); if (t) pan.append(sec("Next today", h("p", "", `${t.tm}  ${t.t}`)));
    if (notes.length) pan.append(sec("You may have missed", ...notes.map(n => h("p", "gl", `${n.from}: ${n.text}`))));
    const r = h("div", "ga"), btn = (t, go, on, to) => { const b = h("button", on ? "main" : "", t); b.type = "button"; b._k = t; b.onclick = go; (to || r).append(b); return b; };
    if (pad) { const n = bname(mine(pad), pad), a = h("div", "ga"); btn(learn ? "Cancel" : "Use another button", () => { learn = learn ? "" : "Press the button you want on your controller."; P.beep(700, .04); draw(); }, false, a)._k = "learn"; pan.append(sec("Controller", h("p", "", learn || `${n} opens this and presses the marked answer. The D-pad moves the mark. Hold ${n} to close.`), a)); }
    if (P.titan()) btn("Ask Titan", () => { shut(); P.askTitan(); }, true);
    btn(mute ? "News is off for now" : "Only questions for now", () => { mute = !mute; P.beep(700, .04); draw(); }, false); r.lastChild._k = "mute"; r.lastChild.setAttribute("aria-pressed", mute); pan.append(r, h("small", "gn", "The game keeps running behind this. Drag the tab to move it. Turn the overlay off in Settings.")); pan.scrollTop = y; mark();
  }
  const get0 = () => { try { return +(localStorage.getItem("drex-arcade-" + G.id) || 0); } catch (e) { return 0; } };

  // ---------- controller ----------
  // One button that the game doesn't use does it all. Short press: the marked answer, or open the panel. Hold: later, or close. D-pad: move the mark
  // A new game that reads a controller goes into READS, and its buttons into busy(), or the overlay may take a button the game needs
  const READS = ["touge", "rally"], HOLD = 600;
  let pad = null, held = {}, sel = null, quiet = 0, learn = "", run = 0, last = 0;
  const std = p => p.mapping === "standard", wheel = p => !std(p) && /046d|g ?29|driving force|wheel/i.test(p.id);
  const busy = p => READS.includes(G && G.id) ? [0, 1, 2, 3, 4, 5, 6, 7, 9].concat(std(p) ? [] : [12, 13, 14, 15, 16, 17, 18]) : [];   // 12 to 18 on a wheel is the gear stick
  const mine = p => { const no = busy(p), i = [get("pad", 8), 8, 11, 10].find(i => p.buttons[i] && !no.includes(i)); return i == null ? -1 : i; };
  function bname(i, p) {
    const id = p.id, xb = /xbox|xinput|045e/i.test(id), nin = /057e|nintendo|joy-?con|switch pro/i.test(id), ps = !xb && (wheel(p) || /054c|dualshock|dualsense|playstation/i.test(id));
    const L = ps ? [...(wheel(p) ? ["✕", "□", "○", "△", "the right paddle", "the left paddle", "R2", "L2"] : ["✕", "○", "□", "△", "L1", "R1", "L2", "R2"]), /0ce6|dualsense/i.test(id) ? "Create" : "Share", "Options", ...(wheel(p) ? ["R3", "L3"] : ["L3", "R3"])]
      : nin ? ["B", "A", "Y", "X", "L", "R", "ZL", "ZR", "−", "+", "the left stick", "the right stick"]
      : std(p) ? ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", xb ? "View" : "Select", xb ? "Menu" : "Start", "the left stick", "the right stick"] : [];
    return L[i] || (i === 17 && ps && std(p) ? "the touchpad" : "button " + (i + 1));
  }
  // most browsers give the controller to the whole page, some only to the frame that has the keys: the game's
  function pads() { for (const w of [() => window, () => F.contentWindow]) try { const l = [...w().navigator.getGamepads()].filter(p => p && p.connected); if (l.length) return l; } catch (e) {} return []; }
  function dir(p) { if (std(p)) { const d = i => p.buttons[i] && p.buttons[i].pressed; return d(12) || d(14) ? -1 : d(13) || d(15) ? 1 : 0; } const v = p.axes[9]; if (p.axes.length < 10 || !v || v > 1.01) return 0; const i = Math.round((v + 1) * 3.5); return i % 2 ? 0 : i === 0 || i === 6 ? -1 : 1; }
  function poll(id) {
    if (id !== run || !G) return; const l = pads(), now = performance.now(); if (now - last > 1500) held = {}; last = now;
    if (!l.length) { if (pad) { pad = null; learn = ""; held = {}; pan ? draw() : mark(); } return setTimeout(poll, 700, id); }
    for (const p of l) {
      const b = mine(p), on = p.buttons.map(x => x.pressed), v = dir(p), s = held[p.index];
      if (!s) { held[p.index] = { on, v, t: 0 }; if (!pad) meet(p); continue; }   // a button that was down already doesn't count
      const fresh = on.findIndex((x, i) => x && !s.on[i]), was = s.on; s.on = on;
      if ((fresh >= 0 || v && v !== s.v) && (pad.index !== p.index || pad.id !== p.id)) meet(p);
      if (learn) { if (fresh >= 0) pick(p, fresh); s.t = 0; s.v = v; continue; }
      if (b >= 0) { if (on[b] && !was[b]) s.t = now; else if (on[b] && s.t && now - s.t > HOLD) { const t = s.t; s.t = 0; if (t > quiet) away(); } else if (!on[b] && s.t) { const t = s.t; s.t = 0; if (t > quiet) press(); } }
      if (v && v !== s.v) move(v); s.v = v;
    }
    requestAnimationFrame(() => poll(id));
  }
  function meet(p) { pad = p; if (pan) draw(); else mark(); if (mine(p) >= 0 && level() === "all" && !get("padhi", 0)) { put("padhi", 1); tell({ from: "Controller", text: `Press ${bname(mine(p), p)} to open this overlay. It answers questions too, so you can keep playing.`, game: 1 }); } }
  const btns = () => { const r = pan || box; return !r || !pad || mine(pad) < 0 ? [] : [...r.querySelectorAll(pan ? "button" : ".ga button")]; };
  // draw the mark. It stays on the same answer when the panel is drawn again, so a press never hits a different one
  function mark() {
    const r = pan || box, L = btns(), n = pad ? bname(mine(pad), pad) : ""; if (!L.includes(sel)) sel = sel && L.find(b => b._c === sel._c && b._k === sel._k) || L.find(b => b._c) || L[0] || null;
    if (!r) return; r.querySelectorAll(".psel").forEach(b => b.classList.remove("psel")); if (sel) { sel.classList.add("psel"); sel.dataset.pad = n.replace("the ", ""); }
    if (box && !pan) { const o = box.querySelector(".gh"); if (o) o.remove(); if (L.length) box.querySelector(".gm").append(h("small", "gh", `${L.length > 1 ? "D-pad: choose. " : ""}Hold ${n}: ${now.q ? "later" : "close"}.`)); }
  }
  function move(v) { const L = btns(); if (L.length < 2) return; sel = L[(L.indexOf(sel) + v + L.length) % L.length]; P.beep(700, .03); mark(); if (pan) sel.scrollIntoView({ block: "nearest" }); else if (timer) { clearTimeout(timer); timer = setTimeout(() => close(), FOLD); } }
  function press() {
    quiet = performance.now() + 250; if (!pan && !box) return panel(); if (!sel) return pan ? shut() : close();
    // a browser may refuse to open a new page from a controller. The question must not get lost then
    if (sel.dataset.win && navigator.userActivation && !navigator.userActivation.isActive) { const e = sel.closest(".gc").querySelector("p"); e.textContent = "Your browser only opens that page when you touch the screen. Tap the button, or choose the other answer."; return; }
    sel.click();
  }
  function away() { quiet = performance.now() + 250; if (pan) shut(); else if (box) close(); }
  function pick(p, i) {
    if (std(p) && i > 11 && i < 16) learn = "The D-pad moves the mark. Press another button."; else if (std(p) && i === 16) learn = "That one belongs to the controller itself. Press another button.";
    else if (busy(p).includes(i)) learn = `${G.name} uses ${bname(i, p)}. Press another button.`; else { learn = ""; put("pad", i); P.beep(1180, .07, "sine"); } draw();
  }

  // ---------- what the game says ----------
  addEventListener("message", e => {
    if (!G || !F || e.source !== F.contentWindow || e.origin !== location.origin || !e.data) return; const d = e.data.drexPlay, tip = e.data.drexTip;
    if (typeof tip === "string" && tip) return tell({ from: "Tip", text: tip.slice(0, 160), game: 1 });
    if (!d || typeof d !== "object" || d.g !== G.id) return; const s = +d.s || 0; if (typeof d.help === "string") play = { ...play, help: d.help.slice(0, 400) };
    if (d.start) { said = {}; play = { ...play, on: true, s: 0, best: +d.best || 0 }; return; }
    if (d.end) { if (s > (+d.best || 0) && s > 0 && !said.best) tell({ from: "Score", text: `New best: ${score(s)}.`, game: 1 }); if (play) play.on = false; passed(s); said = {}; return; }
    if (!play || !play.on) return; play.s = s;
    if (play.best > 0 && s > play.best && !said.best) { said.best = 1; tell({ from: "Score", text: `That's your best ever. The old one was ${score(play.best)}.`, game: 1 }); }
    if (rival && s < rival.b && s >= rival.b * .85 && !said.near) { said.near = 1; tell({ from: "Score", text: `${num(rival.b - s)} more and you pass ${rival.n}.`, game: 1 }); }
    passed(s);
  });
  function passed(s) { if (!rival || s <= rival.b) return; const n = rival.n; rival = null; tell({ from: "Score", text: `You passed ${n} on the leaderboard.`, game: 1 }); findRival(s); }
  // the person just above you on this game's leaderboard (reading only)
  async function findRival(than) {
    const g = G, C = typeof Cloud !== "undefined" ? Cloud : null; if (!g || g.nb || !g.id || !C || !C.sb || !C.user) return;
    try { const { data } = await C.sb.from("arcade_scores").select("best,user_id,profiles(username,name)").eq("game", g.id).neq("user_id", C.user.id).gt("best", Math.max(get0(), than || 0)).order("best", { ascending: true }).limit(1); const r = (data || [])[0]; if (r && G === g) rival = { b: +r.best, n: r.profiles ? r.profiles.name || r.profiles.username : "the next player" }; } catch (e) {}
  }

  // ---------- opening and closing a game ----------
  function enter(g, f) {
    leave(); if (!P || level() === "off") return; G = g; F = f; t0 = Date.now(); play = rival = null; said = {}; notes.length = 0; mute = false; hide(); for (let k = line.length; k--;) if (line[k].q) line.splice(k, 1);
    document.documentElement.classList.add("gplay"); makeTab(); badge(); findRival(); low(); soon(); poll(++run);
  }
  function leave() {
    if (!G) return; G = F = null; run++; pad = null; held = {}; learn = ""; document.documentElement.classList.remove("gplay"); if (pan) { pan.remove(); pan = null; } hide(); if (tab) tab.remove(); tab = null; line.length = 0;
    wait.splice(0).forEach(c => { if (c.later) setTimeout(c.later, 900); });   // nobody's question gets lost when the game closes
  }

  // ---------- things to know ----------
  function low() { if (!bat || bat.charging || !G && !outside()) return; const p = Math.round(bat.level * 100), k = p <= 5 ? 5 : p <= 15 ? 15 : 0; if (!k || said["b" + k] || low.k === k) return; low.k = k; tell({ from: "Battery", text: `${p}% left. Plug in soon, or the game stops.`, game: 1 }); }
  function soon() { const t = (G || outside()) && today(); if (!t || soon.i === t.i + t.tm) return; const d = new Date(), m = +t.tm.slice(0, 2) * 60 + +t.tm.slice(3) - d.getHours() * 60 - d.getMinutes(); if (m < 1 || m > 10) return; soon.i = t.i + t.tm; tell({ from: "Planner", text: `In ${m} minute${m === 1 ? "" : "s"}: ${t.t}`, game: 1 }); }
  // a friend wrote: true when the overlay shows it, so the normal message bar isn't needed
  function message(m, who) {
    if (!live() || !m) return false; const n = who || "A friend";
    return tell({ from: n, text: String(m.body || "").replace(/\s+/g, " ").slice(0, 140), acts: [{ t: "Reply: I'm in a game", go: async () => { const er = await P.msg(m.sender, "I'm in a game, I'll write back after."); tell({ from: n, text: er ? "Your reply wasn't sent." : "Reply sent." }); } }] });
  }
  // Claude's agents (owner only): says.json on the branch claude-says holds only who, what kind and when, because anyone can read it. The question itself stays on the Control page
  async function says() {
    if (!P || !P.boss() || document.hidden && !outside() || Date.now() < next || level() === "off") return; next = Date.now() + 150000;
    try {
      const r = await fetch(SAYS + "?t=" + Math.floor(Date.now() / 60000), { cache: "no-store" }); if (!r.ok) { next = Date.now() + 18e5; return; } const j = await r.json(), seen = get("seen", []);
      const fresh = (Array.isArray(j.list) ? j.list : []).filter(x => x && typeof x.id === "string" && /^[\w ]{1,20}$/.test(x.agent || "") && ["asks", "done", "failed"].includes(x.kind) && Date.now() - x.at < 216e5 && !seen.includes(x.id + x.kind + x.at)).slice(-4);
      if (!fresh.length) return; put("seen", fresh.map(x => x.id + x.kind + x.at).concat(seen).slice(0, 60)); fresh.forEach(claude);
    } catch (e) {}
  }
  function claude(x) {
    if (x.kind === "done") return tell({ from: "Claude", text: `${x.agent} is finished. The result is on your Control page.` });
    const c = { id: x.id, from: "Claude", text: x.kind === "asks" ? `${x.agent} has a question and waits for your answer.` : `${x.agent} couldn't finish its job.`, acts: [{ t: "Open Control", go: P.control, win: 1 }, { t: live() ? "After the game" : "Later", go: () => { if (live()) after.push(x); } }], later: () => claude(x) }; ask(c);
  }
  const after = []; setInterval(() => { if (!live() && after.length) after.splice(0).forEach(claude); if (live()) { low(); soon(); } says(); }, 5000);

  return { setup(api) { P = api; if (navigator.getBattery) navigator.getBattery().then(b => { bat = b; b.onlevelchange = low; }).catch(() => {}); }, enter, leave, tell, ask, message, live, outside, level, drop, today, api: () => P, _t: { claude } };
})();
window.Over = Over;
