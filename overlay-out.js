"use strict";
// =====================================================================
// The overlay for games and apps OUTSIDE DREX. overlay.js decides what is worth
// telling; this file puts it on top of the other game:
//   Android app (DrexApp/5 and newer): a tab, cards and a panel drawn by the app
//     itself (OverService.java). The page talks to it with prompt("drex-over:...")
//     and the app answers with DrexOver_on(event, text)
//   Chrome or Edge on a computer: a small window that stays on top of everything
// A website can't do it any other way, and iPhones don't allow it at all.
// Notes: tools/overlay/README.md
// =====================================================================
const OverOut = (() => {
  const UA = navigator.userAgent, APP = +(/ DrexApp\/(\d+)/.exec(UA) || [])[1] || 0, DROID = /Android/.test(UA), PC = "documentPictureInPicture" in window && !DROID;
  const cards = new Map(); let n = 0, up = false, win = null, t0 = 0, now = null, timer = 0, bat = null;
  const app = q => { try { return prompt("drex-over:" + q) || ""; } catch (e) { return ""; } };
  // on the phone: while the app shows its tab. On a computer: while the small window is open and DREX itself isn't being used
  const on = () => APP >= 5 ? up : !!win && !document.hasFocus();
  const acts = c => c.acts || (c.q ? [{ t: "OK" }] : []);

  function card(c) {
    const k = ++n; cards.set(k, c); for (const [i, x] of cards) { if (cards.size <= 30) break; if (!x.q) cards.delete(i); }
    if (APP >= 5) { info(); return app("card:" + JSON.stringify({ k, from: String(c.from || "?"), text: String(c.text || "").slice(0, 400), q: !!c.q, loud: !!c.loud, acts: acts(c).slice(0, 3).map(a => a.t) })); }
    Over.api().beep(c.q ? 880 : 1180, .09, "sine"); if (!now || !now.c.q) put(k); else paint();
  }
  // an answer that opens a page: the page is in the background, so the app or the small window has to open it
  function answer(k, i) {
    const c = cards.get(k); if (!c) return; cards.delete(k); Over.drop(c); const a = acts(c)[i]; if (!a || !a.go) return;
    const o = window.open; window.open = u => { if (APP >= 5) app("open:" + u); else if (win) win.open(u, "_blank", "noopener"); return null; }; try { a.go(); } finally { window.open = o; }
  }
  // back in DREX: what wasn't answered is asked again there
  function back() { const l = [...cards.values()].filter(c => c.q); cards.clear(); l.forEach(c => { Over.drop(c); if (c.later) setTimeout(c.later, 900); }); }
  const facts = () => { const P = Over.api(), t = Over.today(); return { next: t ? `${t.tm}  ${t.t}` : "", unread: P ? P.unread() : 0, titan: !!(P && P.titan()) }; };

  // ---------- the Android app ----------
  const info = () => app("info:" + JSON.stringify(facts()));
  if (APP >= 5) {
    window.DrexOver_on = (ev, text) => {
      if (ev === "up") { up = true; info(); } else if (ev === "down") { up = false; back(); }
      else if (ev === "act") { const [k, i] = String(text).split(":").map(Number); answer(k, i); } else if (ev === "titan") { const P = Over.api(); if (P && P.titan()) P.askTitan(); }
    };
    up = app("state") === "up"; setInterval(() => { if (up) info(); }, 30000);
  }

  // ---------- the small window on a computer ----------
  const CSS = `*{box-sizing:border-box}html,body{height:100%}body{margin:0;padding:12px 14px;background:#12151f;color:#fff;font:15px/1.35 system-ui,sans-serif;display:flex;flex-direction:column;gap:8px;overflow:auto}body.q{background:#2b2408}
.f{display:flex;gap:16px;align-items:baseline;color:#b4bbd0;font-size:13px}.f b{color:#fff;font-size:19px;font-variant-numeric:tabular-nums}.f .n{margin-left:auto;background:#ffd34d;color:#2b1f00;border-radius:9px;padding:1px 9px;font-weight:800}
p{margin:0;overflow-wrap:anywhere}h1{margin:0;font-size:13px;color:#ffd34d}.a{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}button{min-height:38px;padding:6px 14px;border:0;border-radius:12px;background:#ffffff24;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer}button.m{background:#fff;color:#12151f}button:focus-visible{outline:3px solid #4cc3ff}`;
  async function open() {
    const w = win = await documentPictureInPicture.requestWindow({ width: 360, height: 210 }), d = w.document, s = d.createElement("style"); s.textContent = CSS; d.head.append(s); d.title = "DREX"; d.documentElement.lang = "en"; t0 = Date.now(); now = null; paint();
    // this window is always in sight, so its clock runs on time even when the browser slows down the page behind the game
    w.setInterval(paint, 10000); w.addEventListener("pagehide", () => { if (win !== w) return; win = null; now = null; clearTimeout(timer); back(); });
    if (navigator.getBattery) navigator.getBattery().then(b => { bat = b; paint(); }).catch(() => {});
  }
  function put(k) { now = { k, c: cards.get(k) }; if (!now.c) now = null; clearTimeout(timer); if (now && !now.c.q) timer = win.setTimeout(() => { cards.delete(k); next(); }, Math.min(15000, 6000 + now.c.text.length * 50)); paint(); }
  function next() { let k = 0; for (const [i, c] of cards) if (c.q || !k) { k = i; if (c.q) break; } if (k) put(k); else { now = null; paint(); } }
  function paint() {
    if (!win) return; const d = win.document, e = (t, c, x) => { const o = d.createElement(t); if (c) o.className = c; if (x != null) o.textContent = x; return o; }, b = d.body, f = e("div", "f"), s = facts(), q = [...cards.values()].filter(c => c.q).length;
    const had = d.activeElement && d.activeElement.dataset ? d.activeElement.dataset.i : null, fact = (x, y) => { const o = e("span"); o.append(e("b", "", x), " " + y); f.append(o); }; b.textContent = ""; b.className = now && now.c.q ? "q" : "";
    fact(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), ""); fact(Math.floor((Date.now() - t0) / 60000), "min"); if (bat && !bat.charging) fact(Math.round(bat.level * 100) + "%", "battery"); if (s.unread) fact(s.unread, s.unread === 1 ? "message" : "messages"); if (q > 1) f.append(e("span", "n", q + " waiting")); b.append(f);
    if (!now) { b.append(e("h1", "", s.next ? "Next today" : "DREX"), e("p", "", s.next || "Nothing new. Questions and news show up here while you play.")); return; }
    const k = now.k, a = e("div", "a"), l = acts(now.c), m = e("div"); m.setAttribute("role", now.c.q ? "alert" : "status"); m.append(e("h1", "", now.c.from), e("p", "", now.c.text)); b.append(m, a);
    (l.length ? l : [{ t: "OK" }]).forEach((x, i) => { const o = e("button", i ? "" : "m", x.t); o.type = "button"; o.dataset.i = i; o.onclick = () => { answer(k, i); cards.delete(k); next(); }; a.append(o); if (had === String(i)) o.focus(); });
  }

  // ---------- Settings ----------
  const can = () => APP || DROID || PC, state = () => APP >= 5 ? app("state") : win ? "up" : "off";
  function row() { if (!can() || Over.level() === "off") return ""; const s = state(); return `<button class="row" id="phOvGames">Overlay over other games<span class="val">${APP && APP < 5 ? "Update the app" : DROID && !APP ? "Get the app" : s === "off" ? "Off" : s === "ask" ? "Needs permission" : "On"}</span></button>`; }
  async function toggle(say) {
    if (APP < 5 && DROID) { say(APP ? "Download the new DREX app and turn this on there. If Android won't install it over the old one, keep the old one: removing it erases what is saved in it." : "Only the DREX Android app can do this. Download it, open it, and turn this on there."); window.open("https://github.com/Ferrelldremian/obsa/releases/download/nearby/DREX-Nearby.apk", "_blank", "noopener"); return; }
    if (APP >= 5) { const s = state(); if (s === "off" || s === "ask") say(app("on") === "ask" ? "Find DREX in this list and allow it. Then come back." : "On. Leave DREX and open any game: the tab is at the edge."); else app("off"); return; }
    if (win) { win.close(); return; }
    try { await open(); say("This window stays on top. Put it in a corner and start your game. In the game's settings choose borderless or windowed."); } catch (e) { console.warn("overlay window", e); win = null; say("Your browser didn't open the window. Try it in Chrome or Edge."); }
  }
  return { on, card, row, toggle, _t: { cards } };
})();
window.OverOut = OverOut;
