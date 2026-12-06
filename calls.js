"use strict";
// =====================================================================
// Live: who's online right now, and voice calls between DREX accounts.
// Presence and call set-up go through Supabase Realtime (no extra tables).
// The call itself is a direct WebRTC voice connection between the two phones.
// =====================================================================
const Live = (() => {
  const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
  const online = new Map();          // user id -> { id, username, name, pic }
  let chan = null, myId = null, call = null, ui = null, tone = null, ac = null;

  // ---------- presence ----------
  function sync() {
    const u = Cloud.user, me = Cloud.me;
    if (!u || !me) { stop(); return; }
    if (chan && myId === u.id) return;
    stop(); myId = u.id;
    chan = Cloud.sb.channel("drex-live", { config: { presence: { key: u.id }, broadcast: { self: false } } });
    chan.on("presence", { event: "sync" }, () => {
      online.clear();
      const st = chan.presenceState();
      for (const id in st) { const m = st[id][0]; if (m && id !== myId) online.set(id, m); }
      dispatchEvent(new CustomEvent("drex-online"));
    });
    chan.on("broadcast", { event: "call" }, ({ payload }) => { if (payload && payload.to === myId) onSignal(payload); });
    chan.subscribe(async s => {
      if (s === "SUBSCRIBED") await chan.track({ id: u.id, username: me.username, name: me.name || me.username, pic: (state.me && state.me.pic) || "", at: Date.now() });
    });
  }
  function stop() { if (chan) { try { Cloud.sb.removeChannel(chan); } catch (e) {} } chan = null; myId = null; online.clear(); dispatchEvent(new CustomEvent("drex-online")); }
  function send(to, data) { if (chan) chan.send({ type: "broadcast", event: "call", payload: Object.assign({ to, from: myId, id: call && call.id }, data) }); }
  function meCard() { const m = Cloud.me || {}; return { id: myId, username: m.username, name: m.name || m.username, pic: (state.me && state.me.pic) || "" }; }

  // ---------- sounds ----------
  function beep(f, d) {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.type = "sine";
      g.gain.setValueAtTime(.08, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) {}
  }
  function ringing(incoming) {
    stopTone();
    const play = () => { if (incoming) { beep(880, .25); setTimeout(() => beep(660, .25), 300); if (navigator.vibrate) navigator.vibrate([300, 200, 300]); } else { beep(440, .5); setTimeout(() => beep(480, .5), 50); } };
    play(); tone = setInterval(play, incoming ? 1600 : 3000);
  }
  function stopTone() { clearInterval(tone); tone = null; }

  // ---------- call screen ----------
  function avHTML(u) { return u.pic ? `<span class="cav" style="background-image:url(${u.pic})"></span>` : `<span class="cav">${esc(initials(u.name || u.username || "?"))}</span>`; }
  function showUI(u, status, buttons) {
    if (!ui) { ui = document.createElement("div"); ui.id = "callUI"; document.body.appendChild(ui); }
    ui.innerHTML = `${avHTML(u)}<b>${esc(u.name || u.username)}</b><small>@${esc(u.username || "")}</small><span id="cSt">${esc(status)}</span>
      <div class="cbtns">${buttons.map(([id, label, cls, icon]) => `<button id="${id}" class="${cls}" aria-label="${label}"><i>${icon}</i><em>${label}</em></button>`).join("")}</div><audio id="cAudio" autoplay playsinline></audio>`;
    ui.hidden = false;
    const map = { cEnd: () => hangup(), cNo: () => decline(), cYes: () => accept(), cMute: () => mute(), cMsg: () => { const id = call && call.peer.id; hangup(); if (id) openMsg(id); } };
    buttons.forEach(([id]) => { const b = ui.querySelector("#" + id); if (b) b.onclick = map[id]; });
  }
  function status(t) { const s = ui && ui.querySelector("#cSt"); if (s) s.textContent = t; }
  function hideUI(after) { if (!ui) return; setTimeout(() => { if (!call && ui) ui.hidden = true; }, after || 0); }
  const PHONE = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  const MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const MSG = '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>';
  function openMsg(id) { if ((typeof Phone !== "undefined") && Phone.isOpen()) Phone.close(); setTimeout(() => Cloud.openChat(id), 320); }

  // ---------- WebRTC ----------
  function makePC() {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    pc.onicecandidate = e => { if (e.candidate && call) send(call.peer.id, { t: "ice", c: e.candidate.toJSON() }); };
    pc.ontrack = e => { const a = ui && ui.querySelector("#cAudio"); if (a) { a.srcObject = e.streams[0]; a.play().catch(() => {}); } };
    pc.onconnectionstatechange = () => {
      if (!call) return;
      if (pc.connectionState === "connected" && !call.start) { call.start = Date.now(); stopTone(); clearTimeout(call.timer); tick(); }
      if (pc.connectionState === "failed") end("Call failed. The connection couldn't get through.");
    };
    return pc;
  }
  function tick() { if (!call || !call.start) return; const s = Math.floor((Date.now() - call.start) / 1000); status(`${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`); call.tk = setTimeout(tick, 1000); }
  async function mic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("nomic");
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false });
  }

  async function callUser(u) {
    if (!Cloud.user) return Cloud.openAuth("login");
    if (call) return toast("You're already on a call.");
    if (!online.has(u.id)) return toast(`${u.username} is offline. Send them a message instead.`);
    call = { id: Math.random().toString(36).slice(2), peer: u, out: true, queue: [] };
    showUI(u, "Calling…", [["cEnd", "End", "red", PHONE]]);
    let stream;
    try { stream = await mic(); } catch (e) { end("Allow the microphone to make calls."); return; }
    if (!call) { stream.getTracks().forEach(t => t.stop()); return; }   // hung up while the browser asked for the mic
    call.stream = stream;
    call.pc = makePC(); call.stream.getTracks().forEach(t => call.pc.addTrack(t, call.stream));
    const offer = await call.pc.createOffer(); await call.pc.setLocalDescription(offer);
    send(u.id, { t: "offer", sdp: call.pc.localDescription.toJSON(), who: meCard() });
    ringing(false);
    call.timer = setTimeout(() => { if (call && !call.start) { send(u.id, { t: "bye", missed: true }); missed(u); end("No answer"); } }, 35000);
  }
  async function missed(u) { try { await Cloud.sb.from("messages").insert({ recipient: u.id, body: "📞 Missed call" }); } catch (e) {} }

  async function onSignal(p) {
    if (p.t === "offer") {
      if (call) { chan.send({ type: "broadcast", event: "call", payload: { to: p.from, from: myId, id: p.id, t: "busy" } }); return; }
      call = { id: p.id, peer: p.who || { id: p.from, username: "someone" }, out: false, offer: p.sdp, queue: [] };
      if ((typeof Phone !== "undefined") && !Phone.isOpen()) document.querySelectorAll("video").forEach(v => v.pause());
      showUI(call.peer, "Incoming call…", [["cNo", "Decline", "red", PHONE], ["cMsg", "Message", "grey", MSG], ["cYes", "Accept", "green", PHONE]]);
      ringing(true);
      call.timer = setTimeout(() => { if (call && !call.start && !call.pc) end("Missed call"); }, 36000);
      return;
    }
    if (!call || p.id !== call.id) return;
    if (p.t === "answer" && call.pc) { await call.pc.setRemoteDescription(p.sdp); status("Connecting…"); stopTone(); flush(); }
    else if (p.t === "ice") { if (call.pc && call.pc.remoteDescription) { try { await call.pc.addIceCandidate(p.c); } catch (e) {} } else call.queue.push(p.c); }
    else if (p.t === "decline") end("Declined");
    else if (p.t === "busy") end("They're on another call.");
    else if (p.t === "bye") end(call.start ? "Call ended" : p.missed ? "Missed call" : "Call ended");
  }
  async function flush() { if (!call || !call.pc) return; for (const c of call.queue.splice(0)) { try { await call.pc.addIceCandidate(c); } catch (e) {} } }
  async function accept() {
    if (!call || call.out) return;
    stopTone(); clearTimeout(call.timer);
    showUI(call.peer, "Connecting…", [["cMute", "Mute", "grey", MIC], ["cEnd", "End", "red", PHONE]]);
    try { call.stream = await mic(); } catch (e) { send(call.peer.id, { t: "decline" }); end("Allow the microphone to answer calls."); return; }
    call.pc = makePC(); call.stream.getTracks().forEach(t => call.pc.addTrack(t, call.stream));
    await call.pc.setRemoteDescription(call.offer); await flush();
    const ans = await call.pc.createAnswer(); await call.pc.setLocalDescription(ans);
    send(call.peer.id, { t: "answer", sdp: call.pc.localDescription.toJSON() });
  }
  function decline() { if (!call) return; send(call.peer.id, { t: "decline" }); end("Declined"); }
  function hangup() { if (!call) return; send(call.peer.id, { t: "bye" }); if (call.out && !call.start) missed(call.peer); end(call.start ? "Call ended" : "Cancelled"); }
  function mute() {
    if (!call || !call.stream) return;
    const t = call.stream.getAudioTracks()[0]; if (!t) return; t.enabled = !t.enabled;
    const b = ui.querySelector("#cMute"); if (b) { b.classList.toggle("on", !t.enabled); b.querySelector("em").textContent = t.enabled ? "Mute" : "Unmute"; }
  }
  function end(msg) {
    stopTone();
    if (call) { clearTimeout(call.timer); clearTimeout(call.tk); if (call.pc) try { call.pc.close(); } catch (e) {} if (call.stream) call.stream.getTracks().forEach(t => t.stop()); }
    call = null; status(msg || "Call ended"); beep(300, .15);
    if (ui) ui.querySelectorAll(".cbtns button").forEach(b => b.disabled = true);
    hideUI(1600);
  }
  addEventListener("pagehide", () => { if (call) hangup(); });

  return { sync, stop, callUser, online, isOnline: id => online.has(id), inCall: () => !!call };
})();
