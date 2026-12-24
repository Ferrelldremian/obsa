// Two-player rooms for the DREX arcade: "same phone" or online with a 5-letter room code (Supabase realtime, no database needed).
const Room = (() => {
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";
  let sb = null, lib = null;
  // the Supabase library is big, so it is only fetched when someone picks online play (or straight away, quietly, after the menu is on screen)
  function ready() {
    if (sb) return Promise.resolve(sb);
    lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = "../vendor/supabase.js"; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
    return lib.then(() => { try { // its own guest connection: sharing the DREX login here meant an expired login could stop a room from opening
      sb = sb || window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "drex-rooms" }, realtime: { heartbeatIntervalMs: 8000 } }); } catch (e) {} return sb; });
  }
  setTimeout(ready, 300);
  const css = document.createElement("style");
  css.textContent = `*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
  html,body{height:100%;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}
  .rpanel{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);z-index:20}
  .rpanel[hidden]{display:none}
  .rcard{width:min(340px,100%);background:linear-gradient(180deg,#1a1f3a,#0f1226);border:1px solid #ffffff1f;border-radius:24px;padding:26px 20px 20px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.65),inset 0 1px 0 #ffffff14;animation:rin .35s cubic-bezier(.2,1.3,.4,1)}@keyframes rin{from{transform:translateY(20px) scale(.94);opacity:0}}
  .rcard h1{font-family:"Lilita One",system-ui;font-weight:400;font-size:38px;color:var(--rc)}
  .rcard p{color:#b9bce0;margin:6px 0 14px;line-height:1.45;font-size:14px}
  .rcard button{display:block;width:100%;padding:13px;margin-top:8px;border:0;border-radius:14px;background:var(--rc);color:#111;font:inherit;font-weight:800;font-size:17px;cursor:pointer;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
  .rcard button.sec{background:#262a50;color:#fff}
  .rcard .row{display:flex;gap:8px;margin-top:8px}.rcard .row input{flex:1;min-width:0;padding:12px;border:0;border-radius:12px;font:inherit;font-size:18px;text-transform:uppercase;letter-spacing:.15em;text-align:center}
  .rcard .row button{width:auto;margin:0;padding:0 16px}
  .rcard .code{font-family:"Lilita One",system-ui;font-size:46px;letter-spacing:.12em;color:#fff;margin:4px 0}
  .rcard small{display:block;color:#8a8db5;margin-top:10px;font-size:12px}
  .rbar{position:fixed;top:0;left:0;right:0;display:flex;justify-content:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 10px 6px;z-index:5;font-weight:700;font-size:14px;pointer-events:none}
  .rbar span{padding:7px 14px;border-radius:14px;background:rgba(0,0,0,.4);backdrop-filter:blur(6px);border:1px solid #ffffff1a}`;
  document.head.appendChild(css);
  const f = document.createElement("link"); f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Lilita+One&display=swap"; document.head.appendChild(f);
  const panel = document.createElement("div"); panel.className = "rpanel"; document.body.appendChild(panel);
  let ac;
  function sound(freq, dur = .08, type = "square", vol = .05) {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(vol, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + dur); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur); } catch (e) {}
  }
  const newCode = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random() * 32 | 0]).join("");
  function card(html) { panel.innerHTML = `<div class="rcard">${html}</div>`; panel.hidden = false; return panel.firstChild; }
  function hide() { panel.hidden = true; }

  // opts: { id, title, color, help, local(), online(room), online: false to hide online }
  function menu(opts) {
    document.documentElement.style.setProperty("--rc", opts.color);
    document.title = opts.title + " — DREX";
    const fromLink = new URLSearchParams(location.search).get("room");
    if (fromLink && opts.online) return join(opts, fromLink.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5), false);
    const c = card(`<h1>${opts.title}</h1><p>${opts.help}</p><button id="rLocal">Same phone</button>${opts.online ? `<button class="sec" id="rNew">Play online with a friend</button><div class="row"><input id="rCode" maxlength="5" placeholder="CODE" autocomplete="off"><button class="sec" id="rJoin">Join</button></div>` : ""}`);
    c.querySelector("#rLocal").onclick = () => { hide(); sound(520, .06); opts.local(); };
    if (opts.online) {
      c.querySelector("#rNew").onclick = () => join(opts, newCode(), true);
      const go = () => { const v = c.querySelector("#rCode").value.trim().toUpperCase(); if (v.length === 5) join(opts, v, false); else c.querySelector("#rCode").focus(); };
      c.querySelector("#rJoin").onclick = go; c.querySelector("#rCode").onkeydown = e => { if (e.key === "Enter") go(); };
    }
  }

  function join(opts, code, host) {
    if (!sb) { card(`<h1>${opts.title}</h1><p>Connecting…</p>`); return ready().then(ok => ok ? join(opts, code, host) : offline(opts)); }
    return go(opts, code, host);
  }
  function offline(opts) { card(`<h1>Offline</h1><p>Online games need an internet connection.</p><button id="rB">Back</button>`).querySelector("#rB").onclick = () => menu(opts); }
  function go(opts, code, host) {
    if (!sb) { card(`<h1>Offline</h1><p>Online games need an internet connection.</p><button id="rB">Back</button>`).querySelector("#rB").onclick = () => menu(opts); return; }
    const me = "p" + Math.random().toString(36).slice(2, 10), at = Date.now(), GRACE = 25000;
    const handlers = [], inbox = [];
    let started = false, players = [], gone = false, joined = false, away = 0, awayCard = 0, there = [];
    // Every message is numbered. If one is missed (a phone lost its signal for a moment) it is asked for again, so both boards stay the same.
    let sent = 0, got = 0, askedAt = 0; const log = [];
    const raw = p => { ch.send({ type: "broadcast", event: "m", payload: p }); };
    const deliver = p => { if (handlers.length) handlers.forEach(h => h(p)); else inbox.push(p); };   // the friend may start a moment before this phone does: keep what they say until then
    const take = p => { if (p._n) { if (p._n <= got) return; got = p._n; } deliver(p); };
    const ask = () => { if (Date.now() - askedAt < 400) return; askedAt = Date.now(); raw({ _want: got, _f: me }); };
    function hear(p) {
      if (gone || !p || (p._f && started && !players.includes(p._f))) return;
      if (p._want != null) { const m = log.filter(x => x._n > p._want); if (m.length) raw({ _re: m, _f: me }); return; }
      if (p._re) return p._re.forEach(take);
      if (p._last != null) { if (p._last > got) ask(); return; }
      if (p._n > got + 1) return ask();
      take(p);
    }
    const beat = setInterval(() => { if (started && joined && !away) raw({ _last: sent, _f: me }); }, 3000);   // catches a last message that got lost
    const room = {
      code, me, host, get players() { return players; },
      send(p) { const m = Object.assign({}, p, { _n: ++sent, _f: me }); log.push(m); if (log.length > 80) log.shift(); if (joined) raw(m); },
      on(fn) { handlers.push(fn); inbox.splice(0).forEach(fn); },
      leave() { if (gone) return; if (started && joined) raw({ _bye: 1, _f: me }); gone = true; [away, awayCard, slow].forEach(clearTimeout); clearInterval(beat); try { sb.removeChannel(ch); } catch (e) {} },
    };
    const clearUrl = () => { try { history.replaceState(null, "", location.pathname); } catch (e) {} };
    const quit = () => { room.leave(); clearUrl(); };
    const link = location.href.split("?")[0] + "?room=" + code;
    const note = t => { const n = panel.querySelector("#rNote"); if (n) n.textContent = t; };
    const wait = () => {
      const c = card(`<h1>${opts.title}</h1><p>${host ? "Send your friend this code, or the link. The game starts when they join." : "Joining room…"}</p><div class="code">${code}</div>${host ? `<button id="rCopy">Copy link</button>` : ""}<button class="sec" id="rBack">Cancel</button><small id="rNote">${joined ? "Waiting for another player…" : "Connecting…"}</small>`);
      const cp = c.querySelector("#rCopy");
      if (cp) cp.onclick = async () => {
        try { if (navigator.share) await navigator.share({ title: opts.title, text: `Play ${opts.title} with me on DREX. Room code ${code}`, url: link }); else { await navigator.clipboard.writeText(link); cp.textContent = "Copied!"; } } catch (e) { try { await navigator.clipboard.writeText(link); cp.textContent = "Copied!"; } catch (er) { cp.textContent = code; } }
      };
      c.querySelector("#rBack").onclick = () => { quit(); menu(opts); };
    };
    wait();
    try { history.replaceState(null, "", "?room=" + code); } catch (e) {}
    // say what's wrong instead of waiting without a word
    const slow = setTimeout(() => { if (gone || started) return; if (!joined) note("Still connecting. Check your internet."); else if (!host && there.length < 2) note(`Nobody is in room ${code} yet. Check the code, and that you both opened ${opts.title}.`); }, 10000);
    function left() {   // they're really gone
      if (gone || !started) return; started = false; clearTimeout(awayCard);
      const c = card(`<h1>Left</h1><p>Your friend left the game.</p><button id="rW">Wait for them here</button><button class="sec" id="rB">Back to menu</button>`);
      c.querySelector("#rW").onclick = () => { room.leave(); location.reload(); };   // the code is still in the address, so this opens the same room again
      c.querySelector("#rB").onclick = () => { quit(); location.reload(); };
    }
    let cover = null;   // sits on top of the game while someone reconnects, and leaves the card underneath alone
    const uncover = () => { clearTimeout(away); clearTimeout(awayCard); away = awayCard = 0; if (cover) { cover.remove(); cover = null; } };
    const missing = mine => {
      if (away || gone || !started) return;
      awayCard = setTimeout(() => { cover = document.createElement("div"); cover.className = "rpanel"; cover.style.zIndex = 30; cover.innerHTML = `<div class="rcard"><h1>Hold on</h1><p>${mine ? "Your connection dropped. Getting you back in…" : "Your friend lost connection. Waiting for them to come back…"}</p><button class="sec">Leave</button></div>`; cover.querySelector("button").onclick = () => { quit(); location.reload(); }; document.body.appendChild(cover); }, 2500);
      away = setTimeout(() => { uncover(); left(); }, GRACE);
    };
    const ch = sb.channel("arcade-" + opts.id + "-" + code, { config: { presence: { key: me }, broadcast: { self: false } } });
    ch.on("presence", { event: "sync" }, () => {
      if (gone) return;
      const st = ch.presenceState();
      // the first two people in the room play; the one who made it goes first
      const all = Object.entries(st).map(([k, v]) => ({ id: k, at: v[0].at, host: v[0].host })).sort((a, b) => (b.host - a.host) || (a.at - b.at));
      const now = all.slice(0, 2).map(p => p.id); there = all;
      if (started) {
        if (players.every(p => all.some(a => a.id === p))) { if (away) { uncover(); ask(); } } else if (joined) missing(!all.some(a => a.id === me));
        return;
      }
      if (now.length === 2 && all.some(a => a.id === me)) {
        // full: stay at the door. A phone that crashed or lost signal can hold a seat for up to a minute
        if (!now.includes(me)) { card(`<h1>Room full</h1><p>Two people are in this room. If one of them was you, stay here: you'll get in as soon as the old one disconnects.</p><button id="rB">Back</button>`).querySelector("#rB").onclick = () => { quit(); menu(opts); }; return; }
        players = now; room.host = players[0] === me; started = true; clearTimeout(slow); hide(); sound(660, .1, "triangle", .06); opts.online(room);
      } else if (!panel.querySelector(".code") && !panel.querySelector("#rW")) wait();
    }).on("broadcast", { event: "m" }, ({ payload }) => { if (payload && payload._bye) { if (started && players.includes(payload._f)) { uncover(); left(); } return; } hear(payload); })
      .subscribe(async s => {
        if (gone) return;
        if (s === "SUBSCRIBED") { joined = true; if (!started) note("Waiting for another player…"); await ch.track({ at, host }); if (started) { log.length && raw({ _last: sent, _f: me }); ask(); } }
        else if (s !== "CLOSED") { joined = false; if (started) missing(true); else note("Connecting again…"); }   // the library keeps trying by itself
      });
  }

  // end-of-round card with a rematch button; in online games both players have to tap it
  function result(title, sub, again, room) {
    // log the finished game for quests and achievements (the DREX page next door is signed in)
    try { const C = window.parent !== window && window.parent.Cloud, g = location.pathname.split("/").pop().replace(".html", "");
      if (C && C.sb && C.user) C.sb.rpc("log_play", { g, did_win: room ? /you win/i.test(title) : false }).then(() => {}, () => {}); } catch (e) {}
    const c = card(`<h1>${title}</h1><p>${sub || ""}</p><button id="rA">Play again</button><button class="sec" id="rM">Menu</button>`);
    c.querySelector("#rA").onclick = () => { if (room) { c.querySelector("#rA").textContent = "Waiting for your friend…"; again(true); } else { hide(); again(); } };
    c.querySelector("#rM").onclick = () => { if (room) room.leave(); try { history.replaceState(null, "", location.pathname); } catch (e) {} location.reload(); };
  }
  return { menu, sound, card, hide, result };
})();
