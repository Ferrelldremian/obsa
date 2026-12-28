// Spellfists duels: how two phones find each other. They meet in a Supabase room with a five-letter code, then talk straight to each other over WebRTC.
// If two phones can't, the messages go through the room, slower. Each side only ever says "this is how things are now", so a lost message doesn't matter: the next one says it again.
const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx", GONE = 9000;
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]net=local/.test(location.search);   // for testing with two tabs
const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
let sb = null, lib = null;
function ready() {
  if (LOCAL || sb) return Promise.resolve(true);
  lib = lib || new Promise(res => { if (window.supabase) return res(); const s = document.createElement("script"); s.src = new URL("../../vendor/supabase.js", import.meta.url).href; s.onload = res; s.onerror = () => { lib = null; res(); }; document.head.appendChild(s); });
  return lib.then(() => { try { sb = sb || window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "drex-spell-net" }, realtime: { heartbeatIntervalMs: 8000 } }); } catch (e) {} return !!sb; });
}
// everyone in the room can hear a message; onWho says which phones are there and since when
function bus(topic, me, at, onMsg, onWho) {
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
export const newCode = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random() * 32 | 0]).join("");
// made: you opened the room, so you're first and your phone works out the fight
export async function join(code, made) {
  if (!await ready()) throw new Error("offline");
  if (sb) await Promise.all(sb.getChannels().filter(c => c.topic === "realtime:spell-" + code).map(c => sb.removeChannel(c)));   // back into a room you just left
  const me = "p" + Math.random().toString(36).slice(2, 10), at = made ? 1 : Date.now(), P = new Map(); let mine = {}, shut = false, slow = 0, order = [me], first, full = false, onMsg = () => {}, onWho = () => {};
  const seen = new Promise(r => first = r);
  const got = (id, s) => { const p = P.get(id); if (!p || !s || typeof s !== "object") return; p.heard = performance.now(); p.state = s; onMsg(s, p); };
  const wire = (p, dc) => { dc.onopen = () => { p.dc = dc; }; dc.onclose = () => { if (p.dc === dc) p.dc = null; }; dc.onmessage = e => { let s; try { s = JSON.parse(e.data); } catch (x) { return; } got(p.id, s); }; };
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
  const drop = id => { const p = P.get(id); if (!p) return; clearTimeout(p.bye); P.delete(id); try { p.pc && p.pc.close(); } catch (e) {} onWho(); };
  const room = bus("spell-" + code, me, at, m => {
    if (shut || !m || !m.f || m.f === me || m.to && m.to !== me) return; if (m.out) return drop(m.f); const p = P.get(m.f); if (!p) return; if (m.s) got(m.f, m.s); else signal(p, m);
  }, who => {
    if (shut) return; order = [...who].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]); full = order.indexOf(me) >= 2;
    if (!full) for (const id of order.slice(0, 2)) { if (id === me) continue; const p = P.get(id); if (p) { clearTimeout(p.bye); p.bye = 0; continue; } const n = { id, state: null, ice: [], pc: null, dc: null, bye: 0, heard: performance.now() }; P.set(id, n); if (me < id) call(n); }
    for (const [id, p] of P) if (!who.has(id) && !p.bye) p.bye = setTimeout(() => drop(id), GONE);   // a phone that lost its signal gets a few seconds to come back
    first(); onWho();
  });
  const leave = () => { if (shut) return; try { room.send({ f: me, out: 1 }); } catch (e) {} shut = true; onMsg = onWho = () => {}; [...P.keys()].forEach(drop); removeEventListener("pagehide", leave); setTimeout(() => room.close(), 150); };
  if (!await room.ok) { leave(); throw new Error("offline"); }
  await Promise.race([seen, new Promise(r => setTimeout(r, 2500))]); if (full) { leave(); throw new Error("full"); }
  addEventListener("pagehide", leave);
  return {
    me, code, leave, get friend() { return [...P.values()][0] || null; }, get host() { const f = [...P.values()][0]; return !f || order.indexOf(me) < order.indexOf(f.id); },
    on(msg, who) { onMsg = msg; onWho = who; },
    // true when it went out. Through the room it's held to about five a second
    send(o) { if (shut) return false; mine = o; const f = [...P.values()][0]; if (!f) return false; if (f.dc && f.dc.readyState === "open") { if (f.dc.bufferedAmount > 60000) return false; try { f.dc.send(JSON.stringify(mine)); return true; } catch (e) {} } if (Date.now() - slow < 190) return false; slow = Date.now(); room.send({ f: me, s: mine }); return true; },
  };
}
export const invite = code => `${location.origin}${location.pathname}?room=${code}`;
