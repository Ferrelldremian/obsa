// Two-player rooms for the DREX arcade: "same phone" or online with a 5-letter room code (Supabase realtime, no database needed).
const Room = (() => {
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";
  let sb = null, lib = null;
  // the Supabase library is big, so it is only fetched when someone picks online play (or straight away, quietly, after the menu is on screen)
  function ready() {
    if (sb) return Promise.resolve(sb);
    lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = "../vendor/supabase.js"; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
    return lib.then(() => { try { sb = sb || window.supabase.createClient(SB_URL, SB_KEY); } catch (e) {} return sb; });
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
    if (fromLink && opts.online) return join(opts, fromLink, false);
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
    const me = "p" + Math.random().toString(36).slice(2, 10), at = Date.now();
    const handlers = [];
    let started = false, players = [], gone = false;
    const room = {
      code, me, host, get players() { return players; },
      send(p) { ch.send({ type: "broadcast", event: "m", payload: p }); },
      on(fn) { handlers.push(fn); },
      leave() { gone = true; try { sb.removeChannel(ch); } catch (e) {} },
    };
    const link = location.href.split("?")[0] + "?room=" + code;
    const wait = () => {
      const c = card(`<h1>${opts.title}</h1><p>${host ? "Send your friend this code, or the link. The game starts when they join." : "Joining room…"}</p><div class="code">${code}</div>${host ? `<button id="rCopy">Copy link</button>` : ""}<button class="sec" id="rBack">Cancel</button><small>Waiting for another player…</small>`);
      const cp = c.querySelector("#rCopy");
      if (cp) cp.onclick = async () => {
        try { if (navigator.share) await navigator.share({ title: opts.title, text: `Play ${opts.title} with me on DREX. Room code ${code}`, url: link }); else { await navigator.clipboard.writeText(link); cp.textContent = "Copied!"; } } catch (e) { try { await navigator.clipboard.writeText(link); cp.textContent = "Copied!"; } catch (er) { cp.textContent = code; } }
      };
      c.querySelector("#rBack").onclick = () => { room.leave(); try { history.replaceState(null, "", location.pathname); } catch (e) {} menu(opts); };
    };
    wait();
    try { history.replaceState(null, "", "?room=" + code); } catch (e) {}
    const ch = sb.channel("arcade-" + opts.id + "-" + code, { config: { presence: { key: me }, broadcast: { self: false } } });
    ch.on("presence", { event: "sync" }, () => {
      if (gone) return;
      const st = ch.presenceState();
      // the first two people in the room play; the one who made it goes first
      const all = Object.entries(st).map(([k, v]) => ({ id: k, at: v[0].at, host: v[0].host })).sort((a, b) => (b.host - a.host) || (a.at - b.at));
      const now = all.slice(0, 2).map(p => p.id);
      if (started && (!now.includes(players[0]) || !now.includes(players[1]))) {
        if (players.includes(me)) { card(`<h1>Left</h1><p>Your friend left the game.</p><button id="rB">Back to menu</button>`).querySelector("#rB").onclick = () => { room.leave(); try { history.replaceState(null, "", location.pathname); } catch (e) {} menu(opts); }; }
        started = false; return;
      }
      if (!started && now.length === 2) {
        if (!now.includes(me)) { card(`<h1>Room full</h1><p>Two people are already playing in this room.</p><button id="rB">Back</button>`).querySelector("#rB").onclick = () => { room.leave(); menu(opts); }; return; }
        players = now; room.host = players[0] === me; started = true; hide(); sound(660, .1, "triangle", .06); opts.online(room);
      }
    }).on("broadcast", { event: "m" }, ({ payload }) => handlers.forEach(h => h(payload)))
      .subscribe(async s => { if (s === "SUBSCRIBED") await ch.track({ at, host }); });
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
