"use strict";
// =====================================================================
// Live: who's online right now, typing signals, and voice/video calls
// between DREX accounts. Presence and call set-up go through Supabase
// Realtime. The call itself is a WebRTC connection between the two phones,
// through a relay (TURN) server when a direct connection isn't possible.
// =====================================================================
// To use your free Metered relay (https://dashboard.metered.ca), put your app name and API key here:
const METERED = { app: "", key: "" };

// which app this is showing when it runs inside a Split Screen window ("" everywhere else)
const PANE = (() => { try { return window.parent !== window && window.parent.location.origin === location.origin && new URLSearchParams(location.search).get("pane") || ""; } catch (e) { return ""; } })();

const Live = (() => {
  // a Split Screen window shares the main phone's calls and online list, so a call only rings once
  if (PANE && window.parent.Live) {
    const fwd = e => dispatchEvent(new CustomEvent(e.type, { detail: e.detail })), up = window.parent;
    ["drex-online", "drex-typing"].forEach(t => up.addEventListener(t, fwd));
    addEventListener("pagehide", () => ["drex-online", "drex-typing"].forEach(t => up.removeEventListener(t, fwd)));
    return up.Live;
  }
  const STUN = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
  let ICE = STUN, iceLoaded = false;
  async function loadIce() {
    if (iceLoaded || !METERED.app || !METERED.key) return ICE;
    try {
      const r = await fetch(`https://${METERED.app}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(METERED.key)}`);
      const list = await r.json(); if (Array.isArray(list) && list.length) { ICE = STUN.concat(list); iceLoaded = true; }
    } catch (e) {}
    return ICE;
  }
  const online = new Map();          // user id -> { id, username, name, pic }
  let chan = null, myId = null, call = null, ui = null, tone = null, ac = null;

  // ---------- presence ----------
  function sync() {
    const u = Cloud.user, me = Cloud.me;
    if (!u || !me) { stop(); return; }
    if (chan && myId === u.id) return;
    stop(); myId = u.id; loadIce();
    chan = Cloud.sb.channel("drex-live", { config: { presence: { key: u.id }, broadcast: { self: false } } });
    chan.on("presence", { event: "sync" }, () => {
      online.clear();
      const st = chan.presenceState();
      for (const id in st) { const m = st[id][0]; if (m && id !== myId) online.set(id, m); }
      dispatchEvent(new CustomEvent("drex-online"));
      // calling someone who was offline: ring them as soon as they open DREX
      if (call && call.out && call.waiting && online.has(call.peer.id)) { call.waiting = false; sendOffer(); }
    });
    chan.on("broadcast", { event: "call" }, ({ payload }) => { if (payload && payload.to === myId) onSignal(payload); });
    chan.on("broadcast", { event: "typing" }, ({ payload }) => { if (payload && payload.to === myId) dispatchEvent(new CustomEvent("drex-typing", { detail: payload })); });
    chan.subscribe(async s => {
      if (s === "SUBSCRIBED") await chan.track({ id: u.id, username: me.username, name: me.name || me.username, pic: (state.me && state.me.pic) || "", at: Date.now(), doing });
    });
  }
  // what you're doing right now ("Playing Dungeon Party", "On the map", "Away"), shown next to your name to other people on DREX
  let doing = "", doT = 0;
  function setDoing(t) {
    if (t === doing) return; doing = t; clearTimeout(doT);
    doT = setTimeout(() => { const u = Cloud.user, me = Cloud.me; if (chan && u && me) chan.track({ id: u.id, username: me.username, name: me.name || me.username, pic: (state.me && state.me.pic) || "", at: Date.now(), doing }).catch(() => {}); }, 1500);
  }
  function stop() { if (chan) { try { Cloud.sb.removeChannel(chan); } catch (e) {} } chan = null; myId = null; online.clear(); dispatchEvent(new CustomEvent("drex-online")); }
  function send(to, data) { if (chan) chan.send({ type: "broadcast", event: "call", payload: Object.assign({ to, from: myId, id: call && call.id }, data) }); }
  function ping(to, kind) { if (chan) chan.send({ type: "broadcast", event: "typing", payload: { to, from: myId, kind } }); }
  function meCard() { const m = Cloud.me || {}; return { id: myId, username: m.username, name: m.name || m.username, pic: (state.me && state.me.pic) || "" }; }
  function push(to, kind, text) { try { Cloud.sb.functions.invoke("push", { body: { to, kind, text } }).catch(() => {}); } catch (e) {} }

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
  const ICON = {
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    msg: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>',
    flip: '<svg viewBox="0 0 24 24"><path d="M4 7h11l-3-3M20 17H9l3 3"/></svg>',
  };
  function showUI(u, status, buttons) {
    if (!ui) { ui = document.createElement("div"); ui.id = "callUI"; document.body.appendChild(ui); }
    ui.innerHTML = `<video id="cRemote" autoplay playsinline></video><video id="cLocal" autoplay playsinline muted></video>
      ${avHTML(u)}<b>${esc(u.name || u.username)}</b><small>@${esc(u.username || "")}</small><span id="cSt">${esc(status)}</span>
      <div class="cbtns">${buttons.map(([id, label, cls, icon]) => `<button id="${id}" class="${cls}" aria-label="${label}"><i>${ICON[icon]}</i><em>${label}</em></button>`).join("")}</div><audio id="cAudio" autoplay playsinline></audio>`;
    ui.hidden = false; ui.classList.toggle("video", !!(call && call.video));
    const map = { cEnd: () => hangup(), cNo: () => decline(), cYes: () => accept(false), cYesV: () => accept(true), cMute: () => mute(), cCam: () => toggleCam(), cFlip: () => flip(),
      cMsg: () => { const p = call && call.peer; decline(); if (p) openMsg(p); } };
    buttons.forEach(([id]) => { const b = ui.querySelector("#" + id); if (b) b.onclick = map[id]; });
    if (call && call.stream) attachLocal();
    if (call && call.remote) attachRemote(call.remote);
  }
  function inCallButtons() {
    return call.video ? [["cMute", "Mute", "grey", "mic"], ["cCam", "Camera", "grey", "cam"], ["cFlip", "Flip", "grey", "flip"], ["cEnd", "End", "red", "phone"]]
      : [["cMute", "Mute", "grey", "mic"], ["cCam", "Video", "grey", "cam"], ["cEnd", "End", "red", "phone"]];
  }
  function status(t) { const s = ui && ui.querySelector("#cSt"); if (s) s.textContent = t; }
  function hideUI(after) { if (!ui) return; setTimeout(() => { if (!call && ui) { ui.hidden = true; ui.classList.remove("video", "live"); } }, after || 0); }
  function openMsg(u) { if (typeof Phone !== "undefined" && Phone.isOpen()) Phone.close(); setTimeout(() => Cloud.openChat(u.id), 320); }
  function attachLocal() { const v = ui && ui.querySelector("#cLocal"); if (v && call && call.stream) { v.srcObject = call.stream; v.classList.toggle("mirror", call.facing !== "environment"); } }
  function attachRemote(stream) {
    if (!ui) return;
    const a = ui.querySelector("#cAudio"), v = ui.querySelector("#cRemote");
    if (a) { a.srcObject = stream; a.play().catch(() => {}); }
    if (v) { v.srcObject = stream; v.muted = true; v.play().catch(() => {}); }
    const hasVid = stream.getVideoTracks().some(t => t.readyState === "live");
    ui.classList.toggle("live", hasVid);
  }

  // ---------- WebRTC ----------
  function makePC() {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    pc.onicecandidate = e => { if (e.candidate && call) send(call.peer.id, { t: "ice", c: e.candidate.toJSON() }); };
    pc.ontrack = e => { if (!call) return; call.remote = e.streams[0]; attachRemote(call.remote); e.track.onunmute = () => call && attachRemote(call.remote); };
    pc.onconnectionstatechange = () => {
      if (!call) return;
      if (pc.connectionState === "connected" && !call.start) { call.start = Date.now(); stopTone(); clearTimeout(call.timer); tick(); }
      if (pc.connectionState === "failed") end(METERED.key ? "Call failed. The connection couldn't get through." : "Call failed. Their network blocked a direct call.");
    };
    // switching video on mid-call needs a fresh offer
    pc.onnegotiationneeded = async () => {
      if (!call || !call.start || !call.pc) return;
      try { const o = await pc.createOffer(); await pc.setLocalDescription(o); send(call.peer.id, { t: "renego", sdp: pc.localDescription.toJSON() }); } catch (e) {}
    };
    return pc;
  }
  function tick() { if (!call || !call.start) return; const s = Math.floor((Date.now() - call.start) / 1000); status(`${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`); call.tk = setTimeout(tick, 1000); }
  async function media(video) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("nomic");
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? { facingMode: "user", width: { ideal: 720 }, height: { ideal: 1280 } } : false });
  }

  async function callUser(u, opts = {}) {
    if (!Cloud.user) return Cloud.openAuth("login");
    if (call) return toast("You're already on a call.");
    call = { id: Math.random().toString(36).slice(2), peer: u, out: true, queue: [], video: !!opts.video, facing: "user" };
    const on = online.has(u.id);
    showUI(u, on ? "Calling…" : "Calling… they're offline, so we sent them a notification", [["cEnd", "End", "red", "phone"]]);
    let stream;
    try { stream = await media(call.video); } catch (e) { end(call && call.video ? "Allow the camera and microphone to video call." : "Allow the microphone to make calls."); return; }
    if (!call) { stream.getTracks().forEach(t => t.stop()); return; }   // hung up while the browser asked for permission
    call.stream = stream; attachLocal();
    await loadIce();
    if (!call) { stream.getTracks().forEach(t => t.stop()); return; }
    call.pc = makePC(); stream.getTracks().forEach(t => call.pc.addTrack(t, stream));
    push(u.id, "call", `${(Cloud.me || {}).username || "Someone"} is ${call.video ? "video " : ""}calling you`);
    ringing(false);
    if (on) await sendOffer(); else call.waiting = true;
    if (call) call.timer = setTimeout(() => { if (call && !call.start) { send(u.id, { t: "bye", missed: true }); missed(u); end("No answer"); } }, on ? 35000 : 45000);
  }
  async function sendOffer() {
    if (!call || !call.pc) return;
    const offer = await call.pc.createOffer(); await call.pc.setLocalDescription(offer);
    send(call.peer.id, { t: "offer", sdp: call.pc.localDescription.toJSON(), who: meCard(), video: call.video });
    status("Ringing…");
  }
  async function missed(u) { try { await Cloud.sb.from("messages").insert({ recipient: u.id, body: call && call.video ? "🎥 Missed video call" : "📞 Missed call" }); } catch (e) {} }

  async function onSignal(p) {
    if (p.t === "offer") {
      if (call) { chan.send({ type: "broadcast", event: "call", payload: { to: p.from, from: myId, id: p.id, t: "busy" } }); return; }
      call = { id: p.id, peer: p.who || { id: p.from, username: "someone" }, out: false, offer: p.sdp, queue: [], video: !!p.video, facing: "user" };
      document.querySelectorAll("video").forEach(v => { if (!v.closest("#callUI")) v.pause(); });
      const btns = [["cNo", "Decline", "red", "phone"], ["cMsg", "Message", "grey", "msg"], ["cYes", "Accept", "green", "phone"]];
      if (call.video) btns.splice(2, 0, ["cYesV", "Video", "green", "cam"]);
      showUI(call.peer, call.video ? "Incoming video call…" : "Incoming call…", btns);
      ringing(true);
      call.timer = setTimeout(() => { if (call && !call.start && !call.pc) end("Missed call"); }, 36000);
      return;
    }
    if (!call || p.id !== call.id) return;
    if (p.t === "answer" && call.pc) { await call.pc.setRemoteDescription(p.sdp); stopTone(); flush(); showUI(call.peer, "Connecting…", inCallButtons()); }
    else if (p.t === "renego" && call.pc) { await call.pc.setRemoteDescription(p.sdp); const a = await call.pc.createAnswer(); await call.pc.setLocalDescription(a); send(call.peer.id, { t: "reanswer", sdp: call.pc.localDescription.toJSON() }); }
    else if (p.t === "reanswer" && call.pc) { try { await call.pc.setRemoteDescription(p.sdp); } catch (e) {} }
    else if (p.t === "ice") { if (call.pc && call.pc.remoteDescription) { try { await call.pc.addIceCandidate(p.c); } catch (e) {} } else call.queue.push(p.c); }
    else if (p.t === "decline") end("Declined");
    else if (p.t === "busy") end("They're on another call.");
    else if (p.t === "bye") end(call.start ? "Call ended" : p.missed ? "Missed call" : "Call ended");
  }
  async function flush() { if (!call || !call.pc) return; for (const c of call.queue.splice(0)) { try { await call.pc.addIceCandidate(c); } catch (e) {} } }
  async function accept(withVideo) {
    if (!call || call.out) return;
    stopTone(); clearTimeout(call.timer);
    call.video = !!withVideo;
    showUI(call.peer, "Connecting…", inCallButtons());
    try { call.stream = await media(call.video); } catch (e) { send(call.peer.id, { t: "decline" }); end("Allow the microphone to answer calls."); return; }
    attachLocal(); await loadIce();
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
  // turn the camera on (a voice call becomes video) or off
  async function toggleCam() {
    if (!call || !call.pc || !call.stream) return;
    const vt = call.stream.getVideoTracks()[0];
    if (vt) { vt.enabled = !vt.enabled; const b = ui.querySelector("#cCam"); if (b) b.classList.toggle("on", !vt.enabled); return; }
    try {
      const v = await navigator.mediaDevices.getUserMedia({ video: { facingMode: call.facing } });
      const track = v.getVideoTracks()[0]; call.stream.addTrack(track); call.pc.addTrack(track, call.stream);
      call.video = true; showUI(call.peer, "", inCallButtons()); tick();
    } catch (e) { toast("Allow the camera to turn on video."); }
  }
  async function flip() {
    if (!call || !call.stream) return;
    const old = call.stream.getVideoTracks()[0]; if (!old) return;
    call.facing = call.facing === "user" ? "environment" : "user";
    try {
      const v = await navigator.mediaDevices.getUserMedia({ video: { facingMode: call.facing } });
      const track = v.getVideoTracks()[0], sender = call.pc.getSenders().find(s => s.track && s.track.kind === "video");
      if (sender) await sender.replaceTrack(track);
      call.stream.removeTrack(old); old.stop(); call.stream.addTrack(track); attachLocal();
    } catch (e) { toast("Couldn't switch cameras."); }
  }
  function end(msg) {
    stopTone();
    if (call) { clearTimeout(call.timer); clearTimeout(call.tk); if (call.pc) try { call.pc.close(); } catch (e) {} if (call.stream) call.stream.getTracks().forEach(t => t.stop()); }
    call = null; status(msg || "Call ended"); beep(300, .15);
    if (ui) { ui.querySelectorAll(".cbtns button").forEach(b => b.disabled = true); ui.classList.remove("live"); }
    hideUI(1600);
  }
  addEventListener("pagehide", () => { if (call) hangup(); });

  return { sync, stop, setDoing, callUser, online, isOnline: id => online.has(id), inCall: () => !!call, typing: to => ping(to, "typing"), ping };
})();
window.Live = Live;   // lets the games inside the phone start a call
