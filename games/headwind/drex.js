// What Headwind needs inside DREX: online rooms (the Claude version has its own) and a note in the player's log after each game.
// Phones find each other in a Supabase room, then talk straight to each other over WebRTC. If two phones can't, messages go through the room, slower.
(() => {
  window.DREX = true;
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx", MAX = 8, GONE = 7000;
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]net=local/.test(location.search);   // for testing with two tabs
  const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
  let sb = null, lib = null;
  function ready() {
    if (LOCAL || sb) return Promise.resolve(true);
    lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = "../vendor/supabase.js"; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
    return lib.then(() => { try { sb = sb || window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "drex-headwind" }, realtime: { heartbeatIntervalMs: 8000 } }); } catch (e) {} return !!sb; });
  }
  // everyone in the room can hear a message; who() says which phones are there
  function bus(topic, me, onMsg, onWho) {
    const at = Date.now();
    if (LOCAL) {
      const bc = new BroadcastChannel(topic), who = new Map([[me, at]]), hi = ask => bc.postMessage({ hi: me, at, ask });
      bc.onmessage = ({ data: d }) => { if (d.hi) { who.set(d.hi, d.at); if (d.ask) hi(); onWho(who); } else if (d.bye) { who.delete(d.bye); onWho(who); } else onMsg(d.m); };
      return { ok: new Promise(r => setTimeout(() => { hi(1); onWho(who); r(true); }, 30)), send: m => bc.postMessage({ m }), close() { bc.postMessage({ bye: me }); bc.close(); } };
    }
    const ch = sb.channel(topic, { config: { presence: { key: me }, broadcast: { self: false } } }); let up; const ok = new Promise(r => up = r); setTimeout(() => up(false), 12000);
    ch.on("presence", { event: "sync" }, () => onWho(new Map(Object.entries(ch.presenceState()).map(([k, v]) => [k, +v[0].at || 0]))))
      .on("broadcast", { event: "m" }, ({ payload }) => onMsg(payload))
      .subscribe(async s => { if (s === "SUBSCRIBED") { await ch.track({ at }); up(true); } });   // said again after a dropped connection too
    return { ok, send: m => { ch.send({ type: "broadcast", event: "m", payload: m }); }, close() { try { sb.removeChannel(ch); } catch (e) {} } };
  }
  async function join(code) {
    if (!await ready()) throw new Error("offline");
    if (sb) await Promise.all(sb.getChannels().filter(c => c.topic === "realtime:headwind-" + code).map(c => sb.removeChannel(c)));   // back into a room you just left
    const me = "p" + Math.random().toString(36).slice(2, 10), P = new Map(), subs = new Set(); let mine = {}, shut = false, slow = 0, order = [me], first;
    const seen = new Promise(r => first = r), tell = () => subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
    const got = (id, s) => { const p = P.get(id); if (!p || !s || typeof s !== "object") return; p.presence = s; tell(); };
    const wire = (p, dc) => { dc.onopen = () => { p.dc = dc; }; dc.onclose = () => { if (p.dc === dc) p.dc = null; }; dc.onmessage = e => { try { got(p.id, JSON.parse(e.data)); } catch (x) {} }; };
    const link = p => { const pc = p.pc = new RTCPeerConnection({ iceServers: LOCAL ? [] : ICE });
      pc.onicecandidate = e => { if (e.candidate) room.send({ f: me, to: p.id, ice: e.candidate.toJSON() }); }; pc.ondatachannel = e => wire(p, e.channel);
      pc.onconnectionstatechange = () => { if (/failed|closed/.test(pc.connectionState)) p.dc = null; }; return pc; };
    async function signal(p, m) {
      try {
        if (m.sdp && m.sdp.type === "offer") { const pc = link(p); await pc.setRemoteDescription(m.sdp); await pc.setLocalDescription(await pc.createAnswer()); room.send({ f: me, to: p.id, sdp: { type: "answer", sdp: pc.localDescription.sdp } }); }
        else if (m.sdp && p.pc) await p.pc.setRemoteDescription(m.sdp);
        else if (m.ice) { if (!p.pc || !p.pc.remoteDescription) return void p.ice.push(m.ice); await p.pc.addIceCandidate(m.ice); return; }
        for (const c of p.ice.splice(0)) await p.pc.addIceCandidate(c);
      } catch (e) {}   // no direct link: the room carries the messages
    }
    async function call(p) { try { const pc = link(p); wire(p, pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); room.send({ f: me, to: p.id, sdp: { type: "offer", sdp: pc.localDescription.sdp } }); } catch (e) {} }
    const drop = id => { const p = P.get(id); if (!p) return; clearTimeout(p.bye); P.delete(id); try { p.pc && p.pc.close(); } catch (e) {} tell(); };
    const room = bus("headwind-" + code, me, m => {
      if (shut || !m || !m.f || m.f === me || m.to && m.to !== me) return; if (m.out) return drop(m.f); const p = P.get(m.f); if (!p) return; if (m.s) got(m.f, m.s); else signal(p, m);
    }, who => {
      if (shut) return; order = [...who].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]);
      for (const id of order.slice(0, MAX)) { if (id === me) continue; const p = P.get(id); if (p) { clearTimeout(p.bye); p.bye = 0; continue; } const n = { id, presence: {}, ice: [], pc: null, dc: null, bye: 0 }; P.set(id, n); if (me < id) call(n); }
      for (const [id, p] of P) if (!who.has(id) && !p.bye) p.bye = setTimeout(() => drop(id), GONE);   // a phone that lost its signal gets a few seconds to come back
      first(); tell();
    });
    const leave = async () => { if (shut) return; try { room.send({ f: me, out: 1 }); } catch (e) {} shut = true; subs.clear(); [...P.keys()].forEach(drop); setTimeout(() => room.close(), 150); };
    if (!await room.ok) { await leave(); throw new Error("offline"); }
    await Promise.race([seen, new Promise(r => setTimeout(r, 2500))]); if (order.indexOf(me) >= MAX) { await leave(); throw new Error("full"); }
    addEventListener("pagehide", leave, { once: true });
    return {
      peers: () => [{ peer: me, kind: "viewer", sameTab: true, presence: mine }, ...[...P.values()].map(p => ({ peer: p.id, kind: "viewer", sameTab: false, presence: p.presence }))],
      onPeers(f) { subs.add(f); return () => subs.delete(f); },
      async presence(o) {
        if (shut) return; mine = { ...o }; const s = JSON.stringify(mine); let rest = 0;
        for (const p of P.values()) if (p.dc && p.dc.readyState === "open") { if (p.dc.bufferedAmount < 60000) try { p.dc.send(s); } catch (e) { rest++; } } else rest++;
        if (rest && Date.now() - slow > 220) { slow = Date.now(); room.send({ f: me, s: mine }); }
      },
      leave,
    };
  }
  window.claude = window.claude || { use: async k => k === "room" ? { join } : null };
  addEventListener("headwind-end", e => { try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) C.sb.rpc("log_play", { g: "headwind", did_win: !!e.detail }).then(() => {}, () => {}); } catch (x) {} });
})();
