// Group rooms for DREX: one host, everyone else joins them. Used by Dungeon Party, Place Map, Werewolf at the Table, Big Screen and Nearby Chat.
//  - online: found with a room code (Supabase realtime sets it up, then the phones talk directly over WebRTC when they can)
//  - Bluetooth: only inside the DREX Nearby Android app, which provides window.DrexBLE (web pages can't do phone-to-phone Bluetooth)
// Everything goes through the host: a guest's message reaches the host, the host's messages reach the guests.
const Nearby = (() => {
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]net=local/.test(location.search);   // for testing with two tabs
  const BLE = window.DrexBLE || null, MAX = 8;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rid = () => "p" + Math.random().toString(36).slice(2, 10);
  const newCode = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b & 31]).join("");
  const store = { get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const cleanName = s => String(s || "").replace(/\s+/g, " ").trim().slice(0, 12);
  let sb = null, lib = null;
  function ready() {
    if (LOCAL || sb) return Promise.resolve(true);
    lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = "../vendor/supabase.js"; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
    return lib.then(() => { try { sb = sb || window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "drex-nearby" }, realtime: { heartbeatIntervalMs: 8000 } }); } catch (e) {} return !!sb; });
  }

  // ---------- a shared channel: say things to everyone on it and see who's there ----------
  function bus(topic, key, onMsg, onWho) {
    if (LOCAL) {
      const bc = new BroadcastChannel(topic), who = new Map(); let mine = null;
      const tell = () => onWho && onWho(new Map([...who, ...(mine ? [[key, mine]] : [])]));
      bc.onmessage = ({ data: d }) => { if (d.w) { who.set(d.k, d.w); if (d.hi && mine) bc.postMessage({ k: key, w: mine }); tell(); } else if (d.bye) { who.delete(d.k); tell(); } else if (d.ask) { if (mine) bc.postMessage({ k: key, w: mine }); } else onMsg && onMsg(d.m); };
      setTimeout(() => bc.postMessage({ ask: 1 }), 20);
      return { ok: Promise.resolve(true), send: m => bc.postMessage({ m }), track: w => { const hi = !mine; mine = w; bc.postMessage({ k: key, w, hi }); tell(); }, close() { try { bc.postMessage({ k: key, bye: 1 }); bc.close(); } catch (e) {} } };
    }
    const ch = sb.channel(topic, { config: { presence: { key }, broadcast: { self: false } } });
    let up, mine = null, joined = false; const ok = new Promise(r => up = r); setTimeout(() => up(false), 15000);
    if (onWho) ch.on("presence", { event: "sync" }, () => onWho(new Map(Object.entries(ch.presenceState()).map(([k, v]) => [k, v[0]]))));
    if (onMsg) ch.on("broadcast", { event: "m" }, ({ payload }) => onMsg(payload));
    // after a dropped connection the library joins again by itself, but the room forgets who you are: say it again every time, or nobody can find the host
    ch.subscribe(s => { joined = s === "SUBSCRIBED"; if (joined) { up(true); if (mine) ch.track(mine); } });
    return { ok, send: m => { ch.send({ type: "broadcast", event: "m", payload: m }); }, track: w => { mine = w; if (joined) ch.track(w); }, close() { try { sb.removeChannel(ch); } catch (e) {} } };
  }

  // ---------- what a game gets ----------
  function makeNet(kind, host, name, code) {
    const on = [], net = {
      kind, host, name, code, me: rid(), peers: new Map(), closed: false,
      on(f) { on.push(f); }, direct: () => true, onJoin: null, onLeave: null, onEnd: null,
      send() {}, setInfo() {}, leave() {},
      _msg(m, from) { if (!m || typeof m !== "object") return; for (const f of on) { try { f(m, from); } catch (e) { console.error(e); } } },
      _add(id, nm) { if (net.peers.has(id)) return; const n = cleanName(nm) || "Player"; net.peers.set(id, n); net.onJoin && net.onJoin(id, n); },
      _del(id) { if (!net.peers.has(id)) return; const n = net.peers.get(id); net.peers.delete(id); net.onLeave && net.onLeave(id, n); },
      _end(why) { if (net.closed) return; net.leave(); net.onEnd && net.onEnd(why); },
    };
    return net;
  }

  const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
  async function online(opts, name, code, host) {
    if (!await ready()) throw new Error("No internet. Online rooms need a connection.");
    const net = makeNet("online", host, name, code), links = new Map(); let hostId = null, list = null, info = "", found; const lost = new Map();   // people whose connection dropped: they get a few seconds to come back
    const waitHost = new Promise(r => found = r);
    const link = id => { let l = links.get(id); if (!l) links.set(id, l = { pc: null, dc: null, ice: [] }); return l; };
    const wire = (id, dc) => { const l = link(id); dc.onopen = () => { l.dc = dc; }; dc.onclose = () => { if (l.dc === dc) l.dc = null; }; dc.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (net.peers.has(id)) net._msg(m, id); }; };
    const peer = id => { const l = link(id), pc = l.pc = new RTCPeerConnection({ iceServers: ICE });
      pc.onicecandidate = e => { if (e.candidate) room.send({ sig: 1, to: id, from: net.me, ice: e.candidate.toJSON() }); };
      pc.ondatachannel = e => wire(id, e.channel);
      // a direct link that goes quiet hands over to the room until it's back
      pc.onconnectionstatechange = () => { const s = pc.connectionState; if (l.pc !== pc) return; if (s === "connected") { if (!l.dc && l.kept && l.kept.readyState === "open") l.dc = l.kept; } else if (s === "disconnected" || s === "failed") { if (l.dc) l.kept = l.dc; l.dc = null; } }; return pc; };
    async function signal(m) {
      const l = link(m.from);
      try {
        if (m.sdp && m.sdp.type === "offer" && !host) { const pc = peer(m.from); await pc.setRemoteDescription(m.sdp); await pc.setLocalDescription(await pc.createAnswer()); room.send({ sig: 1, to: m.from, from: net.me, sdp: { type: "answer", sdp: pc.localDescription.sdp } }); }
        else if (m.sdp && m.sdp.type === "answer" && host && l.pc) await l.pc.setRemoteDescription(m.sdp);
        else if (m.ice) { if (l.pc && l.pc.remoteDescription) return void await l.pc.addIceCandidate(m.ice); l.ice.push(m.ice); return; }
        for (const c of l.ice.splice(0)) await l.pc.addIceCandidate(c);
      } catch (e) {}   // no direct link: messages keep going through the room instead
    }
    async function offer(id) { try { const pc = peer(id); wire(id, pc.createDataChannel("d")); await pc.setLocalDescription(await pc.createOffer()); room.send({ sig: 1, to: id, from: net.me, sdp: { type: "offer", sdp: pc.localDescription.sdp } }); } catch (e) {} }
    const forget = id => { clearTimeout(lost.get(id)); lost.delete(id); };
    const drop = id => { const l = links.get(id); if (l) { links.delete(id); try { l.pc && l.pc.close(); } catch (e) {} } };
    const room = bus("party-" + opts.id + "-" + code, net.me, m => {
      if (net.closed || !m || m.to && m.to !== net.me) return;
      if (m._bye) { if (host) { if (net.peers.has(m.from)) { forget(m.from); drop(m.from); net._del(m.from); } } else if (m.from === hostId) net._end("The host left."); return; }
      if (m.sig) { if (host ? net.peers.has(m.from) : m.from === hostId) signal(m); return; }
      if (host ? net.peers.has(m.from) : m.from === hostId) net._msg(m.m, m.from);
    }, who => {
      if (net.closed) return;
      if (host) {
        for (const id of [...net.peers.keys()]) if (who.has(id)) forget(id); else if (!lost.has(id)) lost.set(id, setTimeout(() => { lost.delete(id); if (net.closed) return; drop(id); net._del(id); }, 8000));
        for (const [id, w] of who) if (id !== net.me && !w.h && !net.peers.has(id)) {
          if (net.peers.size >= MAX - 1) { room.send({ to: id, from: net.me, m: { _full: 1 } }); continue; }
          net._add(id, w.n); offer(id);
        }
      } else {
        const h = [...who].filter(([, w]) => w.h).sort((a, b) => a[1].at - b[1].at)[0];
        if (!hostId && h) { hostId = h[0]; net._add(hostId, h[1].n); found(true); }
        else if (hostId && !who.has(hostId)) { clearTimeout(net._gone); net._gone = setTimeout(() => { if (!net._who.has(hostId)) net._end("The host left."); }, 20000); }
        net._who = who;
      }
    });
    net._who = new Map();
    net.on(m => { if (m._full && !host) net._end("That room is full."); });
    net.send = (m, o = {}) => {
      if (net.closed) return; const s = JSON.stringify(m), ids = o.to ? [o.to] : [...net.peers.keys()], rest = [];
      for (const id of ids) { const l = links.get(id); if (l && l.dc && l.dc.readyState === "open") { if (o.lossy && l.dc.bufferedAmount > 60000) continue; l.dc.send(s); } else rest.push(id); }
      if (rest.length === ids.length && !o.to && ids.length) room.send({ from: net.me, m }); else rest.forEach(id => room.send({ from: net.me, to: id, m }));
    };
    // how full the pipe is, so big things like map pictures can be sent in steps
    net.busy = id => { const l = links.get(id); return !!(l && l.dc && l.dc.bufferedAmount > 200000); };
    net.chunk = 12000; net.direct = () => [...net.peers.keys()].every(id => { const l = links.get(id); return !!(l && l.dc && l.dc.readyState === "open"); });   // false while messages still go through the room
    net.leave = () => { if (net.closed) return; try { room.send({ _bye: 1, from: net.me }); } catch (e) {} net.closed = true; clearTimeout(net._gone); [...lost.keys()].forEach(forget); room.close(); list && list.close(); [...links.keys()].forEach(drop); };
    if (!await room.ok) { net.leave(); throw new Error("Couldn't reach the room. Check your internet."); }
    room.track({ n: name, h: host ? 1 : 0, at: Date.now() });
    if (host) {
      if (opts.listed && !(opts.unlisted && opts.unlisted())) { const put = () => list && list.track({ code, n: name, c: net.peers.size + 1, i: info }); net.setInfo = i => { if (i === info) return; info = i; put(); }; list = bus("party-list-" + opts.id, net.me, null, null); put();
        let last = 1; net._t = setInterval(() => { if (net.closed) return clearInterval(net._t); if (net.peers.size + 1 !== last) { last = net.peers.size + 1; put(); } }, 2500); }
    } else {
      const ok = await Promise.race([waitHost, new Promise(r => setTimeout(() => r(false), 20000))]);
      if (!ok) { net.leave(); throw new Error("No open room with the code " + code + ". Check the code, that you both opened " + opts.title + ", and that the host still has DREX open."); }
    }
    return net;
  }

  // ---------- Bluetooth (DREX Nearby Android app) ----------
  // The app calls DrexBLE_on(event, address, text). Events: found, up (linked), down (link lost), msg, err, state
  let bleOn = null;
  window.DrexBLE_on = (ev, a, b) => { bleOn && bleOn(ev, a, b); };
  function bleHost(opts, name) {
    const net = makeNet("bluetooth", true, name, ""), ids = new Map();   // address -> true once they've said hello
    let info = "";
    bleOn = (ev, a, b) => {
      if (ev === "msg") { let m; try { m = JSON.parse(b); } catch (e) { return; } if (m._hi) { if (net.peers.size >= MAX - 1) return BLE.send(a, '{"_full":1}', ""); ids.set(a, 1); BLE.send(a, JSON.stringify({ _hi: net.name }), ""); net._add(a, m._hi); } else if (ids.has(a)) net._msg(m, a); }
      else if (ev === "down") { ids.delete(a); net._del(a); }
      else if (ev === "err") net._end(b);
    };
    net.send = (m, o = {}) => { if (net.closed) return; const s = JSON.stringify(m); for (const id of o.to ? [o.to] : ids.keys()) BLE.send(id, s, o.lossy || ""); };
    net.busy = id => BLE.queued(id) > 6000; net.chunk = 1500;
    const advert = () => BLE.host(opts.id.slice(0, 1) + name + (info ? "\t" + info : ""));
    net.setInfo = i => { i = String(i).slice(0, 8); if (i !== info) { info = i; advert(); } };
    net.leave = () => { if (net.closed) return; net.closed = true; bleOn = null; BLE.stop(); };
    advert(); return net;
  }
  function bleJoin(name, addr) {
    return new Promise((res, rej) => {
      const net = makeNet("bluetooth", false, name, ""); let done = false;
      const fail = why => { if (done) return net._end(why); done = true; net.leave(); rej(new Error(why)); };
      const t = setTimeout(() => fail("Couldn't connect. Stand closer and try again."), 15000);
      bleOn = (ev, a, b) => {
        if (ev === "up") BLE.send("host", JSON.stringify({ _hi: name }), "");
        else if (ev === "msg") { let m; try { m = JSON.parse(b); } catch (e) { return; } if (m._full) fail("That room is full."); else if (m._hi && !done) { done = true; clearTimeout(t); net._add("host", m._hi); res(net); } else if (done) net._msg(m, "host"); }
        else if (ev === "down") fail("Bluetooth link lost. Move closer and join again.");
        else if (ev === "err") fail(b);
      };
      net.send = (m, o = {}) => { if (!net.closed) BLE.send("host", JSON.stringify(m), o.lossy || ""); };
      net.busy = () => BLE.queued("host") > 6000; net.chunk = 1500;
      net.leave = () => { if (net.closed) return; net.closed = true; clearTimeout(t); bleOn = null; BLE.stop(); };
      BLE.connect(addr);
    });
  }

  // ---------- menu ----------
  const css = document.createElement("style");
  css.textContent = `.nb{position:fixed;inset:0;z-index:50;overflow:auto;background:var(--nbg,#0d1117);color:#f3f4f6;font:16px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:calc(22px + env(safe-area-inset-top)) 18px 30px;-webkit-user-select:none;user-select:none}
  .nb[hidden]{display:none}.nb *{box-sizing:border-box}.nb .in{max-width:420px;margin:0 auto}.nb h1{font:400 38px/1.05 "Lilita One",system-ui;color:var(--nc);margin:0 0 6px}.nb p{color:#b6bcc8;margin:0 0 16px;font-size:15px}
  .nb h2{font-size:15px;margin:22px 0 8px;color:#e5e7eb}.nb button{font:inherit;font-weight:700;border:0;border-radius:12px;min-height:48px;padding:0 16px;background:#252c38;color:#fff;cursor:pointer}.nb button.go{background:var(--nc);color:#12100a}.nb button.full{display:block;width:100%;margin-top:8px}
  .nb input{font:inherit;width:100%;min-height:48px;border-radius:12px;border:1px solid #3b4453;background:#161b24;color:#fff;padding:0 14px;-webkit-user-select:text;user-select:text}.nb label{display:block;font-size:13px;color:#b6bcc8;margin:0 0 5px}
  .nb .r{display:flex;gap:8px}.nb .r>*{flex:1;min-width:0}.nb .r>button.s{flex:0 0 auto}.nb .rm{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin-top:8px;padding:9px 14px}.nb .rm span{flex:1;min-width:0}.nb .rm small{display:block;font-weight:500;color:#b6bcc8}.nb .rm i{font-style:normal;color:var(--nc)}
  .nb .none{color:#98a1b0;font-size:14px;padding:4px 0}.nb .er{background:#4c1519;border-radius:12px;padding:11px 14px;color:#fecaca;margin-bottom:12px;font-size:14px}.nb a{color:var(--nc)}`;
  document.head.appendChild(css);
  const f = document.createElement("link"); f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Lilita+One&display=swap"; document.head.appendChild(f);
  const el = document.createElement("div"); el.className = "nb"; el.hidden = true; document.body.appendChild(el);
  const myName = () => { let n = store.get("drex-nearby-name", ""); if (!n) try { const C = window.parent !== window && window.parent.Cloud; n = C && C.me && (C.me.username || C.me.name) || ""; } catch (e) {} return cleanName(n); };
  const APK = "https://github.com/Ferrelldremian/obsa/releases/download/nearby/DREX-Nearby.apk";

  // opts: { id, title, color, help, solo(name) or null, start(net), listed, hostLabel, codeLen, extra: html, wire(el) }
  function menu(opts, error) {
    document.title = opts.title + " — DREX"; el.style.setProperty("--nc", opts.color); el.hidden = false;
    let list = null, scan = false; const rooms = new Map(), L = opts.codeLen || 5;
    const android = /Android/i.test(navigator.userAgent);
    el.innerHTML = `<div class="in"><h1>${opts.title}</h1><p>${opts.help}</p>${error ? `<div class="er">${esc(error)}</div>` : ""}
      <label for="nbN">Your name</label><input id="nbN" maxlength="12" autocomplete="off" value="${esc(myName())}">
      ${opts.extra || ""}${opts.solo ? `<button class="full" id="nbS">${opts.soloLabel || "Play alone"}</button>` : ""}
      ${BLE ? `<h2>Bluetooth, no internet needed</h2><button class="go full" id="nbBH">${opts.hostLabel} over Bluetooth</button><div id="nbBL"><button class="full" id="nbBS">Find people near me</button></div>` : ""}
      <h2>Online</h2><button class="${BLE ? "" : "go "}full" id="nbH">${opts.hostLabel}</button>
      <div class="r" style="margin-top:8px"><input id="nbC" maxlength="${L}" placeholder="Room code" aria-label="Room code" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase"><button class="s" id="nbJ">Join</button></div>
      ${opts.listed ? `<h2>Open right now</h2><div id="nbL"><div class="none">Looking…</div></div>` : ""}
      ${BLE || !android ? "" : `<h2>Bluetooth</h2><p style="margin:0">${opts.offline || "To play with no internet, everyone nearby"} needs the <a href="${APK}" target="_blank" rel="noopener">DREX Nearby app</a> (Android).</p>`}</div>`;
    const $ = s => el.querySelector(s);
    const shut = () => { list && list.close(); list = null; if (scan) { BLE.stop(); scan = false; } };
    const name = () => { const n = cleanName($("#nbN").value); if (!n) { $("#nbN").focus(); $("#nbN").placeholder = "Type a name first"; return null; } store.set("drex-nearby-name", n); return n; };
    $("#nbN").oninput = () => store.set("drex-nearby-name", cleanName($("#nbN").value));
    const busy = t => { el.innerHTML = `<div class="in"><h1>${opts.title}</h1><p>${esc(t)}</p></div>`; };
    const run = (t, go, dflt) => { const n = dflt && !cleanName($("#nbN").value) ? dflt : name(); if (!n) return; shut(); busy(t); Promise.resolve().then(() => go(n)).then(net => { el.hidden = true; opts.start(net); }, e => { bleOn = null; menu(opts, e.message); }); };
    if (opts.solo) $("#nbS").onclick = () => { const n = name(); if (!n) return; shut(); el.hidden = true; opts.solo(n); };
    $("#nbH").onclick = () => run("Opening your room…", n => online(opts, n, newCode(L), true), opts.hostName);
    const join = code => run("Joining " + code + "…", n => online(opts, n, code, false));
    const typed = () => { const c = $("#nbC").value.trim().toUpperCase(); if (c.length === L) join(c); else $("#nbC").focus(); };
    $("#nbJ").onclick = typed; $("#nbC").onkeydown = e => { if (e.key === "Enter") typed(); };
    if (BLE) {
      const perm = BLE.ready.bind(BLE), asked = go => { const why = perm(); if (why) menu(opts, why); else go(); };
      $("#nbBH").onclick = () => asked(() => run("Starting Bluetooth…", n => bleHost(opts, n), opts.hostName));
      $("#nbBS").onclick = () => asked(() => {
        const n = name(); if (!n) return; scan = true; const seen = new Map(), box = $("#nbBL"); box.innerHTML = `<div class="none">Searching nearby…</div>`;
        bleOn = (ev, a, b) => {
          if (ev === "err") { scan = false; return menu(opts, b); }
          if (ev !== "found" || b[0] !== opts.id[0] || !box.isConnected) return; seen.set(a, b.slice(1).split("\t"));
          box.innerHTML = [...seen].map(([ad, [nm, i]]) => `<button class="rm" data-a="${esc(ad)}"><span>${esc(nm)}<small>${esc(i || "Nearby")}</small></span><i>Join</i></button>`).join("");
          box.querySelectorAll("button").forEach(x => x.onclick = () => run("Connecting over Bluetooth…", nn => { BLE.stopScan(); return bleJoin(nn, x.dataset.a); }));
        };
        BLE.scan();
      });
    }
    if (opts.listed) ready().then(ok => {
      const box = $("#nbL"); if (!box || el.hidden) return; if (!ok) { box.innerHTML = `<div class="none">You're offline.</div>`; return; }
      list = bus("party-list-" + opts.id, rid(), null, who => {
        const r = [...who.values()].filter(w => w && w.code); if (!box.isConnected) return;
        box.innerHTML = r.length ? r.slice(0, 20).map(w => `<button class="rm" data-c="${esc(w.code)}"><span>${esc(cleanName(w.n))}'s ${esc(opts.roomWord || "dungeon")}<small>${esc(w.i || "Just started")} · ${+w.c || 1} of ${MAX} players</small></span><i>Join</i></button>`).join("") : `<div class="none">Nobody has one open. Start yours and it shows up here for others.</div>`;
        box.querySelectorAll("button").forEach(x => x.onclick = () => join(String(x.dataset.c).slice(0, 8)));
      });
      list.ok.then(y => { if (!y && box.isConnected) box.innerHTML = `<div class="none">Couldn't load the list. You can still use a code.</div>`; else setTimeout(() => { if (box.isConnected && /Looking/.test(box.textContent)) box.innerHTML = `<div class="none">Nobody has one open. Start yours and it shows up here for others.</div>`; }, 1500); });
    });
    if (opts.wire) opts.wire(el);
    const q = new URLSearchParams(location.search).get("room");
    if (q && !menu.linked) { menu.linked = 1; $("#nbC").value = q.toUpperCase().slice(0, L); if (myName()) typed(); }
  }
  async function share(opts, net) {
    const url = location.href.split("?")[0] + "?room=" + net.code, text = `Join me in ${opts.title} on DREX. Code: ${net.code}`;
    try { if (navigator.share) { await navigator.share({ title: opts.title, text, url }); return ""; } } catch (e) { if (e.name === "AbortError") return ""; }
    try { await navigator.clipboard.writeText(text + " " + url); return "Link copied"; } catch (e) { return "Code: " + net.code; }
  }
  // reads lines out loud: Titan (only on the owner's phone), else the phone's own voice. Resolves when it's done; false if there is no voice
  const NAT = window.DrexSay || null; let saying = null, vox = null; window.DrexSay_on = () => { if (saying) { const r = saying; saying = null; r(true); } };
  try { speechSynthesis.getVoices(); } catch (e) {}
  const talker = {
    async who() { try { const T = window.parent !== window && window.parent.DrexNarrator; if (T && await T.ok()) return vox = "titan"; } catch (e) {} return vox = NAT || window.speechSynthesis ? "phone" : ""; },
    async say(text) {
      if (vox === null) await talker.who(); talker.stop();
      if (vox === "titan") { try { if (await window.parent.DrexNarrator.say(text)) return true; } catch (e) {} }
      if (NAT) return new Promise(r => { saying = r; const t = setTimeout(() => { if (saying === r) { saying = null; r(true); } }, 3000 + text.length * 110); NAT.say(text, .92, .75); });
      if (!window.speechSynthesis) return false;
      return new Promise(r => { const u = talker.u = new SpeechSynthesisUtterance(text), en = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)), v = en.find(x => /daniel|arthur|google uk english male|ryan|george/i.test(x.name)) || en.find(x => /GB/.test(x.lang)) || en[0]; if (v) u.voice = v; u.lang = v ? v.lang : "en-GB"; u.rate = .92; u.pitch = .75;
        const t = setTimeout(() => r(true), 3000 + text.length * 110), ok = () => { clearTimeout(t); r(true); }; u.onend = ok; u.onerror = () => { clearTimeout(t); r(false); }; speechSynthesis.speak(u); });
    },
    stop() { saying = null; try { if (NAT) NAT.stop(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} },
  };
  let lock = null; const awake = async () => { try { if (navigator.wakeLock && document.visibilityState === "visible") lock = await navigator.wakeLock.request("screen"); } catch (e) {} };
  document.addEventListener("visibilitychange", () => { if (lock) awake(); });
  return { talker, awake, cleanName, menu, hide() { el.hidden = true; }, share, esc, makeNet, store, get ble() { return !!BLE; } };
})();
