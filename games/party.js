// Card table for the DREX card games: 2-6 players online with a room code, or solo against bots. Bots fill the empty seats.
// The player who makes the room runs the game; everyone else gets only what their seat is allowed to see.
// A game gives: { id, title, bg, color, help, min, max, seats, bots:[{name,av}], css, rules, seat(v,i), table(v), hand(v), controls(v), wire(root,v,act,redraw) }
// rules: { init(n), waiting(s)->[seats], legal(s,i,m), apply(s,i,m), step(s), view(s,i), bot(v,i,mem) } ; s.auto = ms until step() runs, s.winner = seat when it is over
const Party = (() => {
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";
  const FAST = () => window.FAST || 1, $ = id => document.getElementById(id);
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let sb = null, lib = null, G, S = null, view = null, me = 0, seats = [], host = true, room = null, timers = [], ui = {}, seq = 0, seen = -1, paused = false;
  function ready() {
    if (sb) return Promise.resolve(sb);
    lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = "../vendor/supabase.js"; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
    return lib.then(() => { try { sb = sb || window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "drex-rooms" }, realtime: { heartbeatIntervalMs: 8000 } }); } catch (e) {} return sb; });
  }
  const css = `*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#pt{position:fixed;inset:0;display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 8px calc(8px + env(safe-area-inset-bottom))}
#pfoes{display:flex;gap:6px;flex-wrap:wrap}
.ps{flex:1 1 30%;min-width:0;padding:6px 8px;border-radius:14px;background:#0005;border:2px solid #ffffff1a;transition:border-color .2s}
.ps.on{border-color:var(--rc);box-shadow:0 0 14px color-mix(in srgb,var(--rc) 45%,transparent)}
.ps.out{opacity:.4}.ps .pt{display:flex;align-items:center;gap:6px}
.ps .av{width:30px;height:30px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:18px;background:#ffffff1f}
.ps .nm{font-weight:800;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ps .sub{font-size:11px;opacity:.85}
.ps .ex{display:flex;gap:3px;flex-wrap:wrap;margin-top:5px;align-items:center}.ps .ex:empty{display:none}
#ptable{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow-y:auto;overflow-x:hidden}
#plog{font-size:15px;line-height:1.35;text-align:center;min-height:40px;padding:0 8px}#plog b{color:var(--rc)}
#pme{background:#0006;border:2px solid #ffffff1a;border-radius:18px;padding:8px}#pme.on{border-color:var(--rc);box-shadow:0 0 16px color-mix(in srgb,var(--rc) 40%,transparent)}
#pme .pt{display:flex;align-items:center;gap:8px;font-weight:800;font-size:14px}#pme .ex{margin-left:auto;display:flex;gap:3px;align-items:center;font-weight:600}
#phand{display:flex;justify-content:center;align-items:flex-end;flex-wrap:wrap;gap:5px;padding:12px 0 4px;max-height:36dvh;overflow-y:auto}
#pctl{display:flex;gap:8px;flex-wrap:wrap}#pctl:empty{display:none}
#pt button:where(:not(.pc):not(.dc):not(.mat)),.pbox button{font:inherit;font-weight:800;border:0;border-radius:14px;padding:12px 10px;color:#111;background:var(--rc);box-shadow:inset 0 -4px 0 #0003;font-size:16px;flex:1;cursor:pointer;min-height:46px}
#pt button:where(:not(.pc):not(.dc):not(.mat)):disabled{opacity:.35}#pt button.g:where(:not(.pc):not(.dc):not(.mat)){background:#e2e8f0}#pt button.r:where(:not(.pc):not(.dc):not(.mat)){background:#f87171}#pt button.k:where(:not(.pc):not(.dc):not(.mat)){background:#4ade80}
.ppanel{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:#0009;z-index:30}.ppanel[hidden]{display:none}
.pbox{width:min(380px,100%);max-height:100%;overflow:auto;background:#171a2e;border:1px solid #ffffff26;border-radius:24px;padding:20px 18px 18px;text-align:center}
.pbox h1{font:400 34px/1.05 "Lilita One",system-ui;color:var(--rc);margin-bottom:8px}.pbox p{color:#cbd5e1;font-size:15px;line-height:1.4;margin:6px 0}
.pbox button{display:block;width:100%;margin-top:9px}.pbox button.g{background:#2f3558;color:#fff}
.pbox img.cv{width:100%;aspect-ratio:8/5;object-fit:cover;border-radius:16px;margin-bottom:12px;display:block}
.pbox ol{text-align:left;color:#cbd5e1;font-size:14px;line-height:1.45;margin:8px 0 6px 20px}.pbox li{margin-bottom:6px}.pbox b{color:#fff}
.pbox .row{display:flex;gap:8px;margin-top:9px}.pbox .row input{flex:1;min-width:0;border:0;border-radius:12px;font:inherit;font-size:18px;text-align:center;letter-spacing:.14em;text-transform:uppercase;color:#111;background:#fff}.pbox .row button{width:auto;flex:none;margin:0;padding:0 18px}
.pcode{font:400 46px "Lilita One",system-ui;letter-spacing:.12em;margin:2px 0}
.plist{display:flex;flex-direction:column;gap:6px;margin:10px 0}.plist div{background:#ffffff14;border-radius:12px;padding:9px 12px;text-align:left;font-weight:700;font-size:15px}.plist small{opacity:.7;font-weight:500}
.pstep{display:flex;align-items:center;justify-content:center;gap:16px;margin:8px 0;font-weight:800}.pstep button{width:46px;flex:none;margin:0;padding:0}
.pc{width:58px;height:82px;flex:none;border-radius:9px;background:#fffdf6;color:#1b1b1f;position:relative;box-shadow:0 3px 8px #0007;display:grid;place-items:center;font:400 26px "Lilita One",system-ui;border:0}
.pc.s{width:44px;height:62px;font-size:20px;border-radius:7px}.pc.t{width:36px;height:52px;font-size:16px;border-radius:6px}
.pc.sel{transform:translateY(-9px);box-shadow:0 0 0 3px #22c55e,0 8px 16px #0009}.pc.dim{opacity:.45}.pc.red{color:#d42a3c}.pc.new{animation:pnew .35s}
@keyframes pnew{from{transform:rotateY(90deg) scale(.8)}}
.pcs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}
@media (prefers-reduced-motion:reduce){.pc.new{animation:none}}`;
  let ac;
  function tone(f, d = .07, type = "triangle", v = .06) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.value = v; g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) {} }
  const myName = () => { try { const C = window.parent !== window && window.parent.Cloud, p = C && C.profile; if (p) return String(p.name || p.username).slice(0, 14); } catch (e) {} try { return (localStorage.getItem("drex-party-name") || "").slice(0, 14); } catch (e) { return ""; } };
  const box = html => { $("ppanel").innerHTML = `<div class="pbox">${html}</div>`; $("ppanel").hidden = false; return $("ppanel").firstChild; };
  const hide = () => { $("ppanel").hidden = true; };
  const clearUrl = () => { try { history.replaceState(null, "", location.pathname); } catch (e) {} };
  const stat = (k, d) => { try { return +(localStorage.getItem("drex-party-" + G.id + k) || d); } catch (e) { return d; } };

  // ---------- running the game (host, or solo) ----------
  const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms * FAST()));
  function begin() { stopTimers(); S = G.rules.init(seats.length); S.mem = S.mem || {}; ui = {}; hide(); push(); }
  function pack(i) {
    const v = G.rules.view(S, i);
    return Object.assign(v, { me: i, waiting: S.winner != null ? [] : G.rules.waiting(S), winner: S.winner ?? null, log: S.log || "", seq, seats: seats.map(p => ({ name: p.name, av: p.av, bot: !!p.bot })) });
  }
  function push() {
    seq++;
    if (room) { const vs = {}; seats.forEach((p, i) => { if (p.id && i !== me) vs[p.id] = pack(i); }); room.send({ t: "v", vs }); }
    show(pack(me)); drive();
  }
  function drive() {
    stopTimers();
    if (S.winner != null) return;
    if (S.auto) { const a = S.auto; later(() => { S.auto = 0; G.rules.step(S); push(); }, a); }
    const w = G.rules.waiting(S), n0 = seq, bots = shuffle(w.filter(i => seats[i].bot)), key = G.rules.view(S, me).turnKey;
    // when several bots may react at once (calling Cheat), they all make up their minds together
    if (bots.length) later(() => { if (seq !== n0) return; for (const i of bots) { if (!move(i)) break; if (G.rules.view(S, me).turnKey !== key || S.auto || S.winner != null) break; } push(); }, 800 + Math.random() * 900);
    if (!room) return;
    if (!S.due || S.due.key !== key) S.due = { key, at: Date.now() + (G.rules.limit ? G.rules.limit(S) : 60000) };
    if (w.some(i => !seats[i].bot)) later(() => { if (seq !== n0) return; w.filter(i => !seats[i].bot).forEach(i => { if (S.winner == null && G.rules.waiting(S).includes(i)) move(i); }); push(); }, Math.max(0, S.due.at - Date.now()) / FAST());   // someone went quiet: play for them
  }
  function move(i) { const m = G.rules.bot(G.rules.view(S, i), i, S.mem); if (!G.rules.legal(S, i, m)) { console.error("bot made a bad move", G.id, m); return false; } G.rules.apply(S, i, m); return true; }
  function play(i, m) { if (!S || S.winner != null || !G.rules.waiting(S).includes(i) || !G.rules.legal(S, i, m)) return; G.rules.apply(S, i, m); push(); }
  function act(m) { tone(560, .05); if (host) play(me, m); else room.send({ t: "a", id: room.me, m, key: view.turnKey }); }

  // ---------- drawing ----------
  function show(v) {
    if (!host && v.seq < seen) return; seen = v.seq;
    const mine = v.waiting.includes(v.me), was = view && view.waiting.includes(view.me) && view.turnKey === v.turnKey;
    view = v; me = v.me;
    if (!was) ui = {};
    if (mine && !was) { tone(760, .09); if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) {} }
    draw();
    if (v.winner != null) over(v); else if (!$("ppanel").hidden && $("ppanel").dataset.k === "over") hide();
  }
  function draw() {
    const v = view, n = v.seats.length; v.ui = ui; v.mine = v.waiting.includes(v.me);
    v.name = i => i === v.me ? "You" : esc(v.seats[i].name);
    const order = []; for (let k = 1; k < n; k++) order.push((v.me + k) % n);
    $("pfoes").innerHTML = order.map(i => { const x = G.seat(v, i) || {}; return `<div class="ps${v.waiting.includes(i) || v.turn === i ? " on" : ""}${x.out ? " out" : ""}" data-seat="${i}"><div class="pt"><div class="av">${v.seats[i].av}</div><div style="min-width:0"><div class="nm">${esc(v.seats[i].name)}</div><div class="sub">${x.sub || ""}</div></div></div><div class="ex">${x.extra || ""}</div></div>`; }).join("");
    $("ptable").innerHTML = G.table(v) + `<div id="plog">${v.log.replace(/<(?!\/?b>)/g, "&lt;").replace(/\{(\d)(?:\|([^|}]*)\|([^}]*))?\}/g, (_, k, a, b) => a != null ? (+k === v.me ? a : b) : v.name(+k))}</div>`;
    const x = G.seat(v, v.me) || {};
    $("pme").className = v.mine ? "on" : ""; $("pme").querySelector(".pt").innerHTML = `<span>${v.mine ? "Your turn" : esc(v.seats[v.me].name) || "You"}</span><span style="opacity:.8;font-weight:600;font-size:12px">${x.sub || ""}</span><span class="ex">${x.extra || ""}</span>`;
    const hd = $("phand"), top = hd.scrollTop; hd.innerHTML = G.hand(v); hd.scrollTop = top; $("pctl").innerHTML = G.controls(v) || "";
    G.wire($("pt"), v, act, draw);
  }
  function over(v) {
    stopTimers(); if (S && host) S.done = true;
    const won = v.winner === v.me;
    if (over.seq !== v.gameKey) {
      over.seq = v.gameKey; const w = stat("wins", 0) + (won ? 1 : 0), p = stat("played", 0) + 1;
      try { localStorage.setItem("drex-party-" + G.id + "wins", w); localStorage.setItem("drex-party-" + G.id + "played", p); if (w) localStorage.setItem("drex-arcade-" + G.id, w); } catch (e) {}
      try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) { C.sb.rpc("log_play", { g: G.id, did_win: won }).then(() => {}, () => {}); if (won) C.sb.rpc("submit_score", { g: G.id, s: w }).then(() => {}, () => {}); } } catch (e) {}
      tone(won ? 880 : 190, .35, won ? "triangle" : "sawtooth", .05);
    }
    const key = v.seq;
    setTimeout(() => {
      if (!view || view.seq !== key) return;
      const c = box(`<h1>${won ? "You win!" : esc(v.seats[v.winner].name) + " wins"}</h1>${G.summary ? G.summary(v) : ""}<p>Your wins: ${stat("wins", 0)} of ${stat("played", 0)}</p>${host ? `<button id="pA">Play again</button>` : `<p>Waiting for the host to start another…</p>`}<button class="g" id="pM">Menu</button>`);
      $("ppanel").dataset.k = "over";
      if (host) c.querySelector("#pA").onclick = begin;
      c.querySelector("#pM").onclick = () => { leave(); menu(); };
    }, 1500 * FAST());
  }

  // ---------- menu, rules and rooms ----------
  function leave() { stopTimers(); if (room) room.leave(); room = null; host = true; S = null; view = null; seen = -1; clearUrl(); }
  function fill(n) { const b = G.bots.slice(); while (seats.length < n) { const x = b.shift(); seats.push({ name: x.name, av: x.av, bot: true }); } }
  function menu() {
    delete $("ppanel").dataset.k;
    const link = new URLSearchParams(location.search).get("room");
    if (link && !menu.used) { menu.used = 1; return join(link.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5), false); }
    let n = Math.min(G.max, Math.max(G.min, stat("n", G.seats || G.min)));
    const c = box(`<img class="cv" src="covers/${G.id}.webp" alt=""><h1>${G.title}</h1><p>${G.help}</p>
      <button id="pSolo">Play against bots</button>${G.min < G.max ? `<div class="pstep"><button class="g" id="pL" aria-label="Fewer players">−</button><span id="pN"></span><button class="g" id="pR" aria-label="More players">+</button></div>` : ""}
      <button class="g" id="pNew">Play online with friends</button><div class="row"><input id="pCode" maxlength="5" placeholder="CODE" autocomplete="off" aria-label="Room code"><button class="g" id="pJ">Join</button></div><button class="g" id="pHow">How to play</button>${G.extraMenu || ""}`);
    const lab = () => { const e = c.querySelector("#pN"); if (e) e.textContent = n + " players"; }; lab();
    const set = d => { n = Math.min(G.max, Math.max(G.min, n + d)); try { localStorage.setItem("drex-party-" + G.id + "n", n); } catch (e) {} tone(600, .03); lab(); };
    if (c.querySelector("#pL")) { c.querySelector("#pL").onclick = () => set(-1); c.querySelector("#pR").onclick = () => set(1); }
    c.querySelector("#pSolo").onclick = () => { tone(520); host = true; me = 0; seats = [{ name: "You", av: "😎" }]; fill(n); begin(); };
    c.querySelector("#pNew").onclick = () => join(Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random() * 32 | 0]).join(""), true);
    c.querySelector("#pJ").onclick = () => { const v = c.querySelector("#pCode").value.trim().toUpperCase(); if (v.length === 5) join(v, false); else c.querySelector("#pCode").focus(); };
    c.querySelector("#pHow").onclick = () => { box(`<h1>How to play</h1><ol>${G.how.map(x => `<li>${x}</li>`).join("")}</ol><button id="pB">Back</button>`).querySelector("#pB").onclick = menu; };
  }
  function stopped(title, text) { leave(); box(`<h1>${title}</h1><p>${text}</p><button id="pB">Back to menu</button>`).querySelector("#pB").onclick = menu; }
  async function join(code, isHost) {
    let name = myName();
    if (!name) {
      name = await new Promise(res => { const c = box(`<h1>Your name</h1><p>So the others know who's who.</p><div class="row"><input id="pNm" maxlength="14" style="text-transform:none;letter-spacing:0;padding:12px" aria-label="Your name"><button id="pOk">OK</button></div>`), i = c.querySelector("#pNm"); const go = () => { const v = i.value.trim(); if (v) { try { localStorage.setItem("drex-party-name", v); } catch (e) {} res(v); } }; c.querySelector("#pOk").onclick = go; i.onkeydown = e => { if (e.key === "Enter") go(); }; });
    }
    box(`<h1>${G.title}</h1><p>Connecting…</p>`);
    if (!await ready()) return stopped("Offline", "Online games need an internet connection.");
    const id = "p" + Math.random().toString(36).slice(2, 10), at = Date.now(), AV = ["🦊", "🐼", "🐸", "🦁", "🐙", "🦉"];
    host = isHost; seen = -1; view = null; S = null;
    let people = [], on = false, gone = false, hostAway = 0, joined = false, hiAt = 0;
    const hi = () => { if (Date.now() - hiAt < 700) return; hiAt = Date.now(); mine.send({ t: "hi", id, name }); };
    const ch = sb.channel("party-" + G.id + "-" + code, { config: { presence: { key: id }, broadcast: { self: false } } });
    room = { me: id, send: p => ch.send({ type: "broadcast", event: "m", payload: p }), leave() { gone = true; clearTimeout(hostAway); try { sb.removeChannel(ch); } catch (e) {} } };
    const mine = room, link = location.href.split("?")[0] + "?room=" + code;
    try { history.replaceState(null, "", "?room=" + code); } catch (e) {}
    function lobby() {
      if (gone || on) return;
      const full = Math.max(G.min, people.length);
      const c = box(`<h1>${G.title}</h1><p>Room code</p><div class="pcode">${code}</div><div class="plist">${people.map(p => `<div>${esc(p.name)} <small>${p.id === id ? "(you)" : p.host ? "host" : ""}</small></div>`).join("")}${Array.from({ length: full - people.length }, () => `<div style="opacity:.6">Empty seat <small>a bot plays if nobody joins</small></div>`).join("")}</div>
        ${isHost ? `<button id="pGo" ${people.length < 2 ? "disabled style='opacity:.4'" : ""}>${people.length < 2 ? "Waiting for a friend…" : "Start with " + people.length + " players"}</button><button class="g" id="pShare">Share the link</button>` : `<p>${people.some(p => p.host) ? "Waiting for the host to start…" : "Looking for the room…"}</p>`}<button class="g" id="pX">Leave</button>`);
      c.querySelector("#pX").onclick = () => { leave(); menu(); };
      if (isHost) {
        c.querySelector("#pGo").onclick = () => { if (people.length < 2) return; on = true; seats = people.slice(0, G.max).map((p, k) => ({ id: p.id, name: p.name, av: AV[k] })); fill(G.min); me = seats.findIndex(p => p.id === id); tone(660); begin(); };
        const sh = c.querySelector("#pShare"); sh.onclick = async () => { const text = `Play ${G.title} with me on DREX. Room code ${code}`; try { if (navigator.share) await navigator.share({ title: G.title, text, url: link }); else { await navigator.clipboard.writeText(text + " " + link); sh.textContent = "Copied!"; } } catch (e) {} };
      }
    }
    ch.on("presence", { event: "sync" }, () => {
      if (gone) return;
      people = Object.entries(ch.presenceState()).map(([k, v]) => ({ id: k, at: v[0].at, host: v[0].host, name: String(v[0].name || "Player").slice(0, 14) })).sort((a, b) => (b.host - a.host) || (a.at - b.at));
      if (!on) return lobby();
      if (isHost && S) {   // someone left mid-game: a bot takes their seat until they come back
        let ch2 = false; seats.forEach(p => { if (!p.id || p.id === id) return; const here = people.some(q => q.id === p.id); if (here === !!p.bot) { p.bot = !here; ch2 = true; } });
        if (ch2) push();
      } else if (!isHost) {
        const h = people.some(p => p.host); if (h) { clearTimeout(hostAway); hostAway = 0; }
        else if (!hostAway) hostAway = setTimeout(() => { if (!gone) stopped("Game ended", "The host left the room."); }, 25000);
      }
    }).on("broadcast", { event: "m" }, ({ payload: p }) => {
      if (gone) return;
      if (isHost) { if (p.t === "a" && S && p.key === G.rules.view(S, 0).turnKey) { const i = seats.findIndex(q => q.id === p.id); if (i > 0) play(i, p.m); } else if (p.t === "hi" && S) { let i = seats.findIndex(q => q.id === p.id);
        if (i < 0) { i = seats.findIndex(q => !q.id); if (i > 0) { seats[i] = { id: p.id, name: String(p.name || "Player").slice(0, 14), av: AV[i] }; return push(); } }   // joined late: take over a bot's seat
        room.send(i > 0 ? { t: "v", vs: { [p.id]: pack(i) } } : { t: "full", id: p.id }); } }
      else if (p.t === "v" && p.vs[id]) { if (!on) { on = true; hide(); } show(p.vs[id]); }
      else if (p.t === "v" && !on) hi();   // the game started before the host saw this phone: ask for a seat
      else if (p.t === "full" && p.id === id) stopped("Already started", "That game has already started. Ask your friend for the next one.");
    }).subscribe(async s => { if (s === "SUBSCRIBED" && !gone) { joined = true; await ch.track({ at, host: isHost, name }); if (!isHost) hi(); else if (S) push(); } });   // it keeps trying by itself if the connection drops
    setTimeout(() => { if (!gone && !joined) stopped("Couldn't connect", "Check your internet and try again."); }, 20000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !gone && !isHost && joined) hi(); });
    lobby();
    if (!isHost) setTimeout(() => { if (!gone && !on && !people.some(p => p.host)) stopped("Room not found", `Nobody is hosting ${esc(code)} right now. Check the code, that you both opened ${G.title}, and that the host still has DREX open.`); }, 20000);
  }
  function start(game) {
    G = game; document.title = G.title + " — DREX";
    const st = document.createElement("style"); st.textContent = css + (G.css || "") + `:root{--rc:${G.color}}body{background:${G.bg}}`; document.head.appendChild(st);
    const f = document.createElement("link"); f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Lilita+One&display=swap"; document.head.appendChild(f);
    document.body.insertAdjacentHTML("beforeend", `<div id="pt"><div id="pfoes"></div><div id="ptable"></div><div id="pme"><div class="pt"></div><div id="phand"></div><div id="pctl"></div></div></div><div class="ppanel" id="ppanel" hidden></div>`);
    setTimeout(ready, 400); menu();
  }
  // shared helpers for the rules
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const BOTS = [{ name: "Sunny", av: "🌞" }, { name: "Gloom", av: "🌧️" }, { name: "Patrick", av: "🍀" }, { name: "Nova", av: "🌟" }, { name: "Ghost", av: "👻" }];
  return { start, shuffle, BOTS, tone, esc };
})();
if (typeof module !== "undefined") module.exports = Party;
