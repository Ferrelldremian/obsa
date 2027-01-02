"use strict";
// =====================================================================
// Titan: the talking assistant app on the DREX phone.
// It listens with the browser's speech recognition, answers with the
// phone's own voice, and does things in DREX: opens apps and games, calls
// and messages people (it always asks first), reminders, timers, notes,
// weather, sums and quick facts from Wikipedia. No paid service, no key.
// It hands jobs and questions to Claude with a link that opens Claude ready
// to send, shows what Claude has changed (from GitHub), and reads the Roblox
// numbers that .github/workflows/titan-stats.yml collects.
// phone.js hands over what it needs through Titan.setup(api).
// =====================================================================
const Titan = (() => {
  let P = null, root = null, state = "idle", rec = null, wantMic = false, hearing = false, pending = null, raf = 0, level = 0, speakId = 0, micFails = 0, gone = true, askBody = null, byVoice = false, soft = false;
  // inside the DREX Android app the browser's own listening and talking don't work, so the app does both (DrexActivity.java)
  const APP4 = +(/ DrexApp\/(\d+)/.exec(navigator.userAgent) || [])[1] >= 4;
  const APP = +(/ DrexApp\/(\d+)/.exec(navigator.userAgent) || [])[1] >= 2, tellApp = q => { try { return prompt(q) || ""; } catch (e) { return ""; } };
  let ear = null, sayDone = null;
  class AppEars {
    start() { ear = this; tellApp("drex-speech:start"); }
    stop() { tellApp("drex-speech:stop"); }
    abort() { if (ear === this) ear = null; tellApp("drex-speech:abort"); }
  }
  if (APP) window.DrexSpeech_on = (ev, text) => {
    if (ev === "said") { const f = sayDone; sayDone = null; return f && f(); }
    const e = ear; if (!e) return;
    if (ev === "start") e.onstart && e.onstart(); else if (ev === "result") e.onresult && e.onresult({ results: [[{ transcript: text }]] });
    else if (ev === "error") e.onerror && e.onerror({ error: text }); else if (ev === "end") { ear = null; e.onend && e.onend(); }
  };
  const SR = APP ? AppEars : window.SpeechRecognition || window.webkitSpeechRecognition;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem("drex-titan-" + k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem("drex-titan-" + k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = q => root && root.querySelector(q);
  const pick = a => a[Math.random() * a.length | 0];
  const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const mine = () => { const cn = load("callme", "name"); if (cn !== "name") return cn === "none" ? "" : cn; const m = (typeof Cloud !== "undefined" && Cloud.me) || {}; return (m.name || m.username || "").split(" ")[0]; };

  // ---------- voice out ----------
  let voices = [];
  const synth = window.speechSynthesis;
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); try { synth.addEventListener("voiceschanged", loadVoices); } catch (e) {} }
  const enVoices = () => voices.filter(v => /^en/i.test(v.lang) && !/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed|junior|ralph|kathy|fred/i.test(v.name));
  const MAN = /daniel|arthur|oliver|google uk english male|ryan|thomas|george|rjs|gbd|gbb|guy|david|aaron|james|male(?!.*fe)/i;
  // the same voice every time: the one you picked, or else a British man's voice if the phone has one
  function voice() {
    const en = enVoices(), kept = load("voice", ""), k = kept && en.find(v => v.voiceURI === kept); if (k) return k;
    const gb = en.filter(v => /GB|UK/i.test(v.lang + v.name)), good = a => a.find(v => MAN.test(v.name) && !/female/i.test(v.name) && /natural|enhanced|premium|online/i.test(v.name)) || a.find(v => MAN.test(v.name) && !/female/i.test(v.name));
    return good(gb) || gb[0] || good(en) || en[0] || null;
  }
  function hush() { speakId++; thinkId++; if (TB) TB.stop(); if (typeof TitanVoice !== "undefined") TitanVoice.stop(); if (sayDone) { sayDone = null; tellApp("drex-say:stop"); } if (synth) try { synth.cancel(); } catch (e) {} }
  function speak(text) {
    hush(); const id = speakId; stopMic();
    if (load("mute", false) || !text) { set("idle"); return after(id); }
    if (ownVoice()) return ownSay(text, id);
    phoneSay(text, id);
  }
  // Titan's own voice (titan-voice.js) once it's been downloaded; the phone's built-in voice until then
  const VT = typeof TitanVoice !== "undefined" && TitanVoice.ok ? TitanVoice : null; let wake = "";
  if (!load("human", 0)) { save("human", 1); save("who", "james"); save("type", "clean"); }   // the human voice became the main one in v108
  // the voice before this one, so it can be undone; before the human voices it was Winston
  const SNAP = ["who", "type", "phone", "voice"], snap = () => Object.fromEntries(SNAP.map(k => [k, load(k, null)]));
  const remember = () => save("before", snap()), before = () => load("before", null) || { who: "winston", type: "butler", phone: false, voice: "" };
  const beforeName = () => { const b = before(); return b.phone || !VT ? "your phone's voice" : `${(VT.VOICES.find(v => v.id === b.who) || VT.VOICES[0]).n}, ${(VT.TYPES.find(x => x[0] === b.type) || VT.TYPES[0])[1]}`; };
  const voiceBack = () => { const b = before(); remember(); SNAP.forEach(k => save(k, b[k])); };
  const got = { human: load("ownH", false), people: load("own", false) }, setNow = () => VT ? VT.setOf(who()) : "human", have = () => got[setNow()];
  const ownVoice = () => VT && (got.human || got.people) && !load("phone", false), who = () => load("who", "james"), type = () => load("type", "clean"), pace = () => load("pace", "normal");
  const split = (text, max) => (text.replace(/[*_#“”]/g, "").replace(/📍/g, "").match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)|$)+/g) || [text]).reduce((a, x) => { if (a.length && (a[a.length - 1] + x).length < max) a[a.length - 1] += x; else a.push(x); return a; }, []).map(x => x.trim()).filter(Boolean);
  function ownSay(text, id) {
    set("thinking"); let on = false; const late = setTimeout(() => { if (!on && id === speakId) { VT.stop(); phoneSay(text, id); } }, 12000);
    VT.say(split(text, 100), have() ? who() : got.human ? "james" : "winston", type(), pace(), { start() { on = true; clearTimeout(late); if (id === speakId) set("speaking"); }, done() { if (id === speakId) { set("idle"); after(id); } },
      fail(e) { clearTimeout(late); console.warn("titan voice", e); if (id === speakId && !on) phoneSay(text, id); else if (id === speakId) { set("idle"); after(id); } } });
  }
  function phoneSay(text, id) {
    if (APP) {
      set("speaking"); let ended = false; const done = () => { if (ended) return; ended = true; clearTimeout(t); if (id === speakId) { set("idle"); after(id); } }, t = setTimeout(done, 5000 + text.length * 120); sayDone = done;
      if (tellApp(`drex-say:${{ slow: .85, fast: 1.25 }[pace()] || 1}:${{ deep: .5, robot: .3 }[type()] || .8}:${text}`) !== "ok") done(); return;
    }
    if (!synth) { set("idle"); return after(id); }
    // said a sentence or two at a time, because some browsers go silent halfway through long speech
    const v = voice(), man = v && MAN.test(v.name) && !/female/i.test(v.name), parts = split(text, 170);
    set("speaking"); let guard; const next = () => {
      clearTimeout(guard); if (id !== speakId) return; const p = parts.shift(); if (!p) { set("idle"); return after(id); }
      const u = new SpeechSynthesisUtterance(p.trim()); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
      u.pitch = { deep: .5, robot: .3 }[type()] || (man ? .85 : .7); u.rate = { slow: .85, fast: 1.25 }[pace()] || 1.02; speak.u = u;   // keep a reference: some browsers drop the utterance otherwise
      let ended = false; const done = () => { if (!ended) { ended = true; next(); } }; guard = setTimeout(done, 3500 + p.length * 110);   // some phones never say they've finished
      u.onend = done; u.onerror = done; u.onboundary = () => { level = 1; }; try { synth.speak(u); } catch (e) { done(); }
    }; next();
  }
  // after talking, listen again if hands-free is on or an answer is needed
  // if you're talking (not typing), Titan listens once more so you can just carry on, without its name
  let openTill = 0, hello = false; const named = () => load("name", "off") === "on";
  function after(id) { if (byVoice) openTill = Date.now() + 9000; setTimeout(() => { if (id === speakId && !gone && !ringing && !document.hidden && SR && (load("free", false) || (byVoice && (pending || askBody || load("chat", true))))) startMic(true); }, 250); }

  // ---------- the AI brain (titan-brain.js): used for anything the normal commands don't understand ----------
  const TB = typeof TitanBrain !== "undefined" ? TitanBrain : null; let thinkId = 0, busy = false;
  const DOES = /^(?:open|play|call|message|remind me|set a timer for|weather in|note)\b.*\w/i;
  // true if the brain dealt with it
  async function think(t) {
    if (busy || !TB || !TB.have() || (soft && named())) return false;   // with "Titan" needed first, don't answer people nearby
    const me = ++thinkId; set("thinking"); const slow = TB.ready() ? 0 : setTimeout(() => { if (me === thinkId) line2("One moment. I'm waking up my AI brain."); }, 1500), raw = await TB.ask(t, p => { if (me === thinkId && !/^\s*D(?:O|$)/i.test(p)) line2(p); });
    clearTimeout(slow); if (me !== thinkId || gone) return true;   // you've moved on
    let a = String(raw || "").replace(/<[^>]*>/g, "").replace(/[*_#`]/g, "").trim(); const d = /^DO:?\s*([^\n]+)/i.exec(a);
    if (d) {
      const c = d[1].trim().replace(/[.]+$/, ""); if (DOES.test(c) && TB.fits(c, t)) { busy = true; try { await run0(c); } finally { busy = false; } return true; }
      a = !DOES.test(c) && c.split(/\s+/).length > 5 ? cap(c) + "." : "";   // it said "DO" but was really just talking
    }
    if (!a) return false; say(a, [{ t: "Ask Claude", alt: true, go: toClaude(t) }]); return true;
  }
  function brainMenu() {
    byVoice = false; const s = TB ? TB.status() : { why: "app" }, WHY = { memory: "This phone doesn't have enough memory for it. It needs about 6 GB.", chip: "This phone's chip can't run it.", space: "There isn't enough free space. It needs about 1.2 GB." };
    line(s.have ? "My AI brain is on." : s.getting ? "Downloading my AI brain." : "Want to give me an AI brain?"); const l = $("#ttList"); if (!l) return;
    const about = "<small>It's free and runs on this phone, so what you say to it stays here. It's a small AI, so it can get things wrong. It always asks before calling or messaging anyone.</small>";
    l.innerHTML = `<div class="tv"><div class="tvget">${s.have ? `<b>Titan can chat now</b>${about}<button id="tbDel" class="alt">Remove it (frees 790 MB)</button>`
      : s.getting ? `<b>Downloading <span id="tvPc">${Math.round((s.got || 0) * 100)}%</span></b><div id="tvBar"><i style="width:${(s.got || 0) * 100}%"></i></div><small>Keep DREX open. If it stops, it carries on from the same place.</small><button id="tbStop" class="alt">Pause</button>`
      : s.why === "app" ? `<b>Get the newest DREX app first</b><small>The AI runs inside DREX's Android app. Install it, open the DREX icon, then come back here.</small><button id="tbApp">Get the Android app</button>`
      : s.why ? `<b>Not on this phone</b><small>${WHY[s.why] || ""}</small>` : `<b>Let Titan chat about anything</b>${about}<button id="tbGet">${s.got > .001 ? "Carry on downloading" : "Download"} (790 MB)</button>`}</div></div>`;
    const on = (id, f) => { const b = $(id); if (b) b.onclick = () => { P.beep(900, .04); f(); }; };
    const news = (ev, x) => {
      if (ev === "got") { const b = $("#tvBar i"), p = $("#tvPc"); if (b) b.style.width = x * 100 + "%"; if (p) p.textContent = +x < 1 ? Math.round(x * 100) + "%" : "Checking it"; return; }
      if (ev === "have") { TB.warm(); if (!gone) { if ($("#ttList .tvget")) brainMenu(); say("My AI brain is online. Ask me anything."); } return; }
      if ($("#ttList .tvget")) brainMenu(); if (ev === "fail" && !gone) line2(x === "bad" ? "The download was damaged. Try it again." : "The download stopped. Check your internet, then carry on.");
    };
    if (s.getting) TB.watch(news);
    on("#tbGet", () => { if (s.metered && !confirm("You're on mobile data. Download 790 MB anyway?")) return; TB.get(news); setTimeout(brainMenu, 60); });
    on("#tbStop", () => { TB.pause(); setTimeout(brainMenu, 300); }); on("#tbApp", () => go(P.apk));
    on("#tbDel", () => { if (confirm("Remove Titan's AI brain? You can download it again later.")) { TB.watch(news); TB.remove(); } });
  }

  // ---------- voice in ----------
  function startMic(auto) {
    if (!SR) { say("This browser can't listen, but you can type to me."); const i = $("#ttIn"); if (i) i.focus(); return; }
    if (hearing || rec) return; hush(); wantMic = true; if (auto) P.beep(1180, .05, "sine");
    rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    let final = ""; const me = rec, began = Date.now(), greeting = hello; hello = false;
    rec.onstart = () => { hearing = true; save("micok", true); set("listening"); };
    rec.onresult = e => { let t = ""; for (const r of e.results) t += r[0].transcript; final = t; level = 1; const h = $("#ttHeard"); if (h) h.textContent = t; };
    rec.onerror = e => {
      if (me !== rec) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") { wantMic = false; save("micok", false); if (greeting) { byVoice = false; return line2("Tap the microphone to talk."); } save("free", false); paint(); line("I'm not allowed to use the microphone. Allow it for DREX in your browser's settings, or type to me."); }
      else if (e.error === "network") { wantMic = false; line("I need the internet to understand speech. You can still type."); }
      else if (e.error !== "no-speech" && e.error !== "aborted") micFails++;
    };
    rec.onend = () => {
      hearing = false; if (me !== rec) return; rec = null; if (state === "listening") set("idle");
      const t = final.trim(); if (gone) return;
      if (t && wantMic) {
        wantMic = false; micFails = 0;
        const free = load("free", false), m = /^(?:hey |hi |ok |okay |yo )?(?:titan|titans|tighten|tyson)\b[ ,.!?]*(.*)$/i.exec(t);
        // you can just talk. Anyone who shares a noisy room can pick "Say Titan first" in Voices, so it only answers to its name
        if (free && named() && !m && !pending && !askBody && !(auto && began < openTill)) { const h = $("#ttHeard"); if (h) h.textContent = "Say “Titan” first"; return again(); }
        byVoice = true; soft = (named() ? !!auto : free) && !m && !pending && !askBody; return hear(m ? m[1] || "hello" : t);
      }
      if (load("free", false) && wantMic && micFails < 4) return again();
      if (!t) byVoice = false;   // you didn't say anything more, so the chat is over
    };
    try { rec.start(); } catch (e) { hearing = false; rec = null; }
  }
  const again = () => setTimeout(() => { if (!gone && !document.hidden && load("free", false) && !hearing && state === "idle") startMic(); }, 600);
  function stopMic() { wantMic = false; const r = rec; rec = null; hearing = false; if (r) try { r.abort(); } catch (e) {} }

  // ---------- what's on screen ----------
  function set(s) { state = s; if (root) { root.dataset.s = s; const b = $("#ttMic"); if (b) b.setAttribute("aria-label", s === "listening" ? "Stop listening" : "Talk to Titan"); const l = $("#ttState"); if (l) l.textContent = { idle: load("free", false) && SR ? (named() ? "Say “Titan”" : "Just talk") : "Tap to talk", listening: "Listening", thinking: cmdr() ? "Processing" : "Working on it", speaking: "Speaking" }[s]; } }
  function line(text, acts = [], rows = []) {
    const o = $("#ttOut"); if (!o) return; const l = $("#ttList");
    l.innerHTML = rows.map((r, i) => r.h ? `<h3>${esc(r.h)}</h3>` : `<${r.go ? "button" : "div"} class="ttrow" data-r="${i}"><b>${esc(r.t)}</b><small>${esc(r.s || "")}</small></${r.go ? "button" : "div"}>`).join("");
    l.querySelectorAll("button").forEach(b => b.onclick = () => { P.beep(900, .04); rows[+b.dataset.r].go(); }); o.textContent = text; o.parentElement.scrollTop = 0;
    const a = $("#ttActs"); a.innerHTML = acts.map((x, i) => `<button data-i="${i}" class="${x.alt ? "alt" : ""}">${esc(x.t)}</button>`).join("");
    a.querySelectorAll("button").forEach(b => b.onclick = () => { P.beep(900, .04); acts[+b.dataset.i].go(); });
  }
  // Titan's way of talking: "Command" swaps plain replies for mission-control ones; "Normal" leaves them alone
  const cmdr = () => load("talk", "command") === "command", you = () => mine() ? ", " + mine() : "";
  const COOL = [
    [/^Opening (.+)\.$/, x => pick([`Copy that. Launching ${x}.`, `Roger. Bringing up ${x}.`, `On it. ${x}, coming up.`])],
    [/^Okay\.$/, () => pick(["Copy that. Standing by.", "Roger. Standing by."])],
    [/^Okay, I won't\.$/, () => "Copy that. Cancelled."],
    [/^Okay, (.+)$/, x => `Copy that. ${cap(x)}`],
    [/^Got it\. (.+)$/, x => `Copy that. ${x}`],
    [/^Sent to (.+)$/, x => `Transmission complete. Sent to ${x}`],
    [/^Noted\.$/, () => pick(["Copy that. Logged.", "Logged and saved."])],
    [/^(Notes cleared\.|All timers and reminders are cleared\.)$/, x => `Copy that. ${x}`],
    [/^(Here's (?:YouTube|Google) .+)$/, x => `Search ready. ${x}`],
    [/^((?:I can't find|I don't have|I can't reach|I don't know a place) .+)$/, x => `Negative. ${x}`],
    [/^I don't know that one, but (.+)$/, x => `Negative on that one, but ${x}`],
    [/^How's this\?$/, () => "Copy that. Adjusting speed. How's this?"],
    [/^(Anytime\.|Easy\.|That's what I'm here for\.)$/, () => pick([`Anytime${you()}.`, "Happy to serve.", "All part of the mission."])],
    [/^Later\.$/, () => `Powering down. Until next time${you()}.`],
  ];
  function cool(text) { if (cmdr()) for (const [re, f] of COOL) { const m = re.exec(text); if (m) return f(m[1]); } return text; }
  let nextLead = "", said = "";
  function say(text, acts, rows) { text = nextLead + cool(text); nextLead = ""; if (batch) { batch.push(text); return; } said = text; line(text, acts, rows); speak(text); }
  // ask for something and use whatever you say next as the answer
  function need(q, fn, acts) { say(q, (acts || []).concat({ t: "Never mind", alt: true, go: () => { askBody = null; hush(); line(cool("Okay.")); set("idle"); } })); askBody = fn; }
  function yesNo(q, yes) { ask(q, yes, () => say("Okay.")); }
  // ask yes or no before doing something that reaches another person
  function ask(text, yes, no) {
    pending = { yes: () => { pending = null; yes(); }, no: () => { pending = null; no ? no() : say("Okay, I won't."); }, voice: true };
    say(text, [{ t: "Yes", go: () => pending && pending.yes() }, { t: "No", alt: true, go: () => pending && pending.no() }]);
  }
  async function hear(text) {
    lastTalk = Date.now(); if (chatting) chatting.quiet = 0;
    const h = $("#ttHeard"); if (h) h.textContent = text; set("thinking");
    try { await run(text.trim()); } catch (e) { console.error("titan", e); say("Something went wrong with that one. Try again."); }
  }

  // ---------- finding people, apps and games by name ----------
  function sim(a, b) {   // 0 to 1: how alike two names are
    a = norm(a).replace(/ /g, ""); b = norm(b).replace(/ /g, ""); if (!a || !b) return 0; if (a === b) return 1;
    if (b.startsWith(a) && a.length > 2) return .9; if (a.length > 3 && b.includes(a)) return .82;
    const d = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
    return 1 - d[b.length] / Math.max(a.length, b.length);
  }
  const best = (q, list, names) => list.map(x => ({ x, s: Math.max(...names(x).filter(Boolean).map(n => sim(q, n)), 0) })).sort((a, b) => b.s - a.s)[0];
  const userNames = u => [u.name, u.username, (u.name || "").split(" ")[0]];
  const uname = u => u.name || u.username;
  let folk = null, folkAt = 0;
  async function people() { if (!folk || Date.now() - folkAt > 60000) { folk = [...(await P.people()).values()]; folkAt = Date.now(); } return folk; }
  const signedIn = () => typeof Cloud !== "undefined" && !!Cloud.user;

  // ---------- sums ----------
  function sum(t) {
    let s = " " + t.toLowerCase().replace(/,(?=\d{3})/g, "") + " ";
    const W = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100, thousand: 1000 };
    s = s.replace(/\b[a-z]+\b/g, w => w in W ? W[w] : w).replace(/what'?s|what is|calculate|work out|how much is|equals|[?=]/g, " ")
      .replace(/(\d+(?:\.\d+)?)\s*(?:%|percent) of/g, "$1/100*").replace(/square root of/g, "√").replace(/squared/g, "^2").replace(/cubed/g, "^3").replace(/to the power of/g, "^")
      .replace(/plus|and(?= *\d)/g, "+").replace(/minus/g, "-").replace(/multiplied by|times|×|\bx\b/g, "*").replace(/divided by|over|÷/g, "/").replace(/\s+/g, "");
    if (!/\d/.test(s) || !/[+\-*/^√]/.test(s) || !/^[\d.+\-*/^√()]+$/.test(s)) return null;
    let i = 0; const eat = c => s[i] === c && ++i;
    const E = () => { let v = T(); for (;;) { if (eat("+")) v += T(); else if (eat("-")) v -= T(); else return v; } }, T = () => { let v = U(); for (;;) { if (eat("*")) v *= U(); else if (eat("/")) v /= U(); else return v; } };
    const U = () => eat("-") ? -U() : F(), F = () => { const b = A(); return eat("^") ? b ** U() : b; };
    const A = () => { if (eat("√")) return Math.sqrt(A()); if (eat("(")) { const v = E(); if (!eat(")")) throw 0; return v; } const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
    try { const v = E(); return i === s.length && isFinite(v) ? +v.toFixed(6) : i === s.length ? NaN : null; } catch (e) { return null; }
  }

  // ---------- timers and reminders: Titan "calls" you when they're due ----------
  const alarms = () => load("alarms", []);
  let ringing = null;
  function addAlarm(at, what) { save("alarms", alarms().concat({ id: Date.now() + Math.random(), at, what })); }
  const clock = d => new Date(d).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  function checkAlarms() {
    if (ringing || !P || !allowed()) return; const due = alarms().find(a => a.at <= Date.now()); if (!due) return;
    save("alarms", alarms().filter(a => a.id !== due.id));
    // in a game it's a small card (overlay.js) instead of a call over everything; if the game closes first, he calls
    if (typeof Over !== "undefined" && Over.live()) return Over.ask({ from: "Titan", text: due.what ? `Reminder: ${due.what}.` : "Your timer is finished.", loud: true, later: () => save("alarms", alarms().concat(due)) });
    ring(due);
  }
  function ring(a) {
    const late = Date.now() - a.at > 90000, text = a.what ? `Reminder: ${a.what}.` : "Your timer is finished.", full = (late ? `This was for ${clock(a.at)}. ` : "") + text;
    const d = document.createElement("div"); d.className = "ttcall"; d.setAttribute("role", "alertdialog"); d.setAttribute("aria-label", "Titan is calling");
    d.innerHTML = `<div class="ttring"><i></i><i></i><b>T</b></div><h2>Titan</h2><p>${a.sub || (late ? "Missed while DREX was closed" : "is calling you")}</p><div class="ttcb"><button class="no">Dismiss</button><button class="ok">Answer</button></div>`;
    P.host().appendChild(d); const ding = () => { P.beep(740, .12, "triangle"); setTimeout(() => P.beep(990, .16, "triangle"), 160); }; ding();
    let n = 0; const iv = setInterval(() => { ding(); if (navigator.vibrate) try { navigator.vibrate([200, 100, 200]); } catch (e) {} if (++n > 20) clearInterval(iv); }, 1800);
    ringing = d; const end = d.end = () => { clearInterval(iv); d.remove(); ringing = null; };
    d.querySelector(".no").onclick = end;
    d.querySelector(".ok").onclick = () => { if (a.answer) { VT && VT.unlock(); end(); return a.answer(); } clearInterval(iv); d.querySelector("p").textContent = full; d.querySelector(".ok").remove(); d.querySelector(".no").textContent = "Done"; d.querySelector(".no").onclick = () => { hush(); end(); }; const m = mine(); speak(`${m ? m + ". " : ""}${full}`); };
  }
  const UNIT = { s: 1, m: 60, h: 3600 };
  const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fortyfive: 45, sixty: 60, half: .5 };
  function span(t) {   // "5 minutes", "an hour and 10 minutes", "half an hour" -> seconds
    let tot = 0; const s = t.toLowerCase().replace(/half an? hour/g, "30 minutes").replace(/forty[ -]five/g, "45");
    s.replace(/(\d+(?:\.\d+)?|[a-z]+)[ -]*(seconds?|secs?|minutes?|mins?|hours?|hrs?)\b/g, (_, n, u) => { const v = isNaN(n) ? NUM[n] : +n; if (v) tot += v * UNIT[u[0]]; return ""; }); return tot;
  }
  function clockTime(t) {   // "at 7", "at 7:30 pm", "at 7 30 p.m."
    const m = /\bat (\d{1,2})(?:[:. ](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?/i.exec(t); if (!m) return 0; let h = +m[1]; const min = +(m[2] || 0); if (h > 23 || min > 59) return 0;
    const ap = (m[3] || "")[0]; if (ap && /p/i.test(ap) && h < 12) h += 12; if (ap && /a/i.test(ap) && h === 12) h = 0;
    const d = new Date(); d.setHours(h, min, 0, 0);
    if (!ap && h < 12 && d <= new Date()) { const e = new Date(d); e.setHours(h + 12); if (e > new Date()) return +e; }
    if (d <= new Date()) d.setDate(d.getDate() + 1); return +d;
  }
  const spoken = s => { const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, x = Math.round(s % 60), p = (n, w) => n ? `${n} ${w}${n === 1 ? "" : "s"}` : ""; return [p(h, "hour"), p(m, "minute"), p(x, "second")].filter(Boolean).join(" and "); };

  // ---------- weather (Open-Meteo, free, no key) ----------
  const WX = c => c === 0 ? "clear" : c < 3 ? "partly cloudy" : c === 3 ? "cloudy" : c < 50 ? "foggy" : c < 60 ? "drizzly" : c < 70 ? "rainy" : c < 80 ? "snowy" : c < 83 ? "showery" : c < 87 ? "snowy" : "stormy";
  const json = async u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } };
  async function place(city) {
    if (city) { const j = await json("https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(city)); const r = j.results && j.results[0]; return r ? { lat: r.latitude, lon: r.longitude, name: r.name } : null; }
    const kept = load("place", null); if (kept) return kept;
    return new Promise(res => { if (!navigator.geolocation) return res(null); navigator.geolocation.getCurrentPosition(p => res({ lat: +p.coords.latitude.toFixed(1), lon: +p.coords.longitude.toFixed(1), name: "" }), () => res(null), { timeout: 8000, maximumAge: 3600000 }); });
  }
  async function weather(city, day) {
    const p = await place(city); if (!p) return null;
    const j = await json(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&forecast_days=2&timezone=auto`), d = j.daily, r = Math.round, at = p.name ? ` in ${p.name}` : "";
    if (day) return `Tomorrow${at} looks ${WX(d.weather_code[1])}, ${r(d.temperature_2m_min[1])} to ${r(d.temperature_2m_max[1])} degrees. Chance of rain: ${d.precipitation_probability_max[1] || 0} percent.`;
    return `It's ${r(j.current.temperature_2m)} degrees and ${WX(j.current.weather_code)}${at}. High of ${r(d.temperature_2m_max[0])}. Chance of rain today: ${d.precipitation_probability_max[0] || 0} percent.`;
  }

  // ---------- quick facts ----------
  async function fact(q) {
    const j = await json("https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=2&redirects=1&gsrsearch=" + encodeURIComponent(q));
    const p = j.query && Object.values(j.query.pages)[0]; if (!p || !p.extract) return null;
    return { text: p.extract.replace(/\s*\([^()]*\)/g, "").replace(/\s+/g, " ").trim().slice(0, 420), url: "https://en.wikipedia.org/?curid=" + p.pageid, title: p.title };
  }

  // ---------- Claude ----------
  // These are Claude's own links: they open the Claude app (or claude.ai) with the words filled in, and you press send there.
  // Nothing here signs in to Claude or can read your chats.
  const REPO = "Ferrelldremian/obsa", owner = () => !!(typeof Cloud !== "undefined" && Cloud.isOwner && Cloud.isOwner());
  // Everyone can open Titan, but he only works after the password. The owner's account doesn't need it. A phone asks once and remembers.
  // Only a scrambled copy of the password is here. It keeps people out of the app; anything secret still belongs behind the account rules in the database.
  // New password: node tools/titan/password.js "the new one", then put its line here. Every phone asks again after that.
  const PASS = { salt: "6cd5f00d151c16897583427b", n: 400000, hash: "3a6a5edf1bce202af0793d32cbcd976f9332213826361c657cde91d8d57815c8" };
  const allowed = () => owner() || load("pass", "") === PASS.hash;
  const tidy = t => t.trim().toLowerCase().replace(/[\s_-]+/g, "-");
  async function tryPass(t) {
    const E = new TextEncoder(), k = await crypto.subtle.importKey("raw", E.encode(tidy(t)), "PBKDF2", false, ["deriveBits"]), b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: E.encode(PASS.salt), iterations: PASS.n }, k, 256);
    const ok = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("") === PASS.hash; if (ok) save("pass", PASS.hash); return ok;
  }
  function askPass(same) {
    shut(); P.colors(); let wrong = load("wrong", 0);
    const s = P.screen("Titan", `<form class="ttlock"><div class="ttring"><b>T</b></div><h2>Titan is locked</h2><p>Type the password to use him on this phone. You only do this once.</p><input type="password" id="ttPw" placeholder="Password" aria-label="Titan's password" autocomplete="off" autocapitalize="none" spellcheck="false"><button>Unlock</button><p class="er" role="status"></p></form>`, "titan", same, () => open(true));
    const f = s.querySelector("form"), i = s.querySelector("#ttPw"), b = s.querySelector("button"), er = s.querySelector(".er");
    f.onkeydown = e => e.stopPropagation();   // the phone has its own keys
    f.onsubmit = async e => {
      e.preventDefault(); if (!i.value.trim() || b.disabled) return; const until = load("wait", 0); if (until > Date.now()) return void (er.textContent = `Too many tries. Wait ${Math.ceil((until - Date.now()) / 1000)} seconds.`);
      b.disabled = true; b.textContent = "Checking…"; er.textContent = ""; let ok = false; try { ok = await tryPass(i.value); } catch (x) { er.textContent = "This browser can't check the password. Update it and try again."; }
      if (!f.isConnected) return; b.disabled = false; b.textContent = "Unlock";
      if (ok) { save("wrong", 0); P.beep(990, .1, "sine"); return open(true); }
      if (er.textContent) return; wrong++; save("wrong", wrong); if (wrong % 5 === 0) save("wait", Date.now() + 30000); er.textContent = "That's not the password."; i.select();
    };
  }
  const go = u => window.open(u, "_blank", "noopener");
  const asked = () => load("asked", []), cap = x => x ? x[0].toUpperCase() + x.slice(1) : x;
  const RBXNOTE = "This is for my Roblox games in this repo. Start from the latest main and read roblox-games/README.md (or roblox/README.md for Vaultbreakers). New scripts can't be added from GitHub, so edit the ones that exist. Pushing to main publishes the live game, so check the code carefully first. Never break players' saved data. Keep it smooth on phones and don't use anything that costs money. Finish with a short summary in plain words and how to try it.";
  const NEWRBX = "This is a new Roblox game for this repo (if it clearly belongs in one of my existing games, follow roblox-games/README.md instead and ask me which game if you aren't sure). Start from the latest main, read roblox-games/five/README.md and build it the same way, in its own folder there. Don't change other games. Run the tests that folder has. A new game needs an empty place that only Roblox Studio can make, so don't publish it: give me the .rbxlx file and tell me the steps. It must work on phones, use only original names and characters, and cost nothing. Finish with a short summary in plain words.";
  // Every coding job carries a code. Claude puts it in the commit, and that's how Titan can tell when the job is finished.
  const jobs = () => load("jobs", []), JOBKEEP = 5 * 86400000;
  const newJob = (q, more) => { const id = Date.now().toString(36).slice(-6) + Math.random().toString(36).slice(2, 5); save("jobs", [{ id, q: q.split("\n")[0].slice(0, 140), at: Date.now(), ...more }].concat(jobs()).slice(0, 20)); nextJobs = Date.now() + 240000; return id; };
  const TRACK = id => `\n\nOther Claude chats may be changing this repo too, so fetch main again just before you push. When it's finished, end the commit message on main with [titan:${id}] so Titan can tell me it's done. If it isn't ready to go on main, push it to a branch called titan-job-${id} instead.`;
  function codeLink(job, note, id) {
    const q = (note ? `${cap(job)}.\n\n${note}` : `${cap(job)}\n\nThis is for DREX (this repo). Start from the latest main. For app changes, raise the version in phone.js (APP_V), sw.js (cache name) and index.html (?v=), test at phone size, then push to main. Don't use anything that costs money. Finish with a short summary in plain words.`) + (id ? TRACK(id) : "");
    return `https://claude.ai/code/new?q=${encodeURIComponent(q)}&repo=${encodeURIComponent(REPO)}&branch=main`;
  }
  // ---------- the free AI: the same kind of issue, but without the label and with the line "titan-free:CODE". The "Titan AI" program on the owner's PC looks for those ----------
  // ---------- coding on GitHub: Titan posts the job as an issue with the label "titan", and that starts the owner's "Titan coder" scheduled task in Claude ----------
  // It's off until the owner turns it on. Without a key, a filled-in GitHub page opens and you press Create. With a key, he posts it himself.
  // The key is the owner's own, can only touch issues on this one project, and stays on this phone. Nothing goes live until the owner presses Merge.
  const ghKey = () => load("ghkey", ""), ghOn = () => owner() && load("ghcode", false);
  async function ghApi(path, body, key = ghKey()) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
    try { const x = await fetch("https://api.github.com" + path, { signal: c.signal, method: body ? "POST" : "GET", headers: Object.assign({ Accept: "application/vnd.github+json" }, key ? { Authorization: "Bearer " + key } : {}), body: body ? JSON.stringify(body) : undefined }); if (!x.ok) throw Object.assign(new Error("GitHub " + x.status), { status: x.status }); return await x.json(); } finally { clearTimeout(t); }
  }
  const ghIssue = (q, note, id, free) => ({ title: "Titan: " + q.split("\n")[0].slice(0, 90), body: `${cap(q)}\n\n**Where:** ${note === NEWRBX ? "a new Roblox game" : note ? "Roblox" : "the DREX app"}\n\n${free ? "titan-free" : "titan"}:${id}` });
  async function ghStart(q, note, free) {
    const id = newJob(q, free ? { gh: 1, free: 1 } : { gh: 1 }), x = ghIssue(q, note, id, free), page = `https://github.com/${REPO}/issues/new?${free ? "" : "labels=titan&"}title=${encodeURIComponent(x.title)}&body=${encodeURIComponent(x.body)}`, drop = () => save("jobs", jobs().filter(j => j.id !== id));
    if (!ghKey()) { hush(); set("idle"); if (!open2(page)) { drop(); return say("I need a tap to open GitHub.", [{ t: "Open GitHub", go: () => ghStart(q, note, free) }]); } kept = []; return line(free ? "GitHub is open. Press Create there, and the free AI on your PC picks it up. I'll tell you when it's ready to check." : "GitHub is open. Press Create there and the coding starts. I'll tell you when it's ready to check."); }
    set("thinking"); let i; try { i = await ghApi(`/repos/${REPO}/issues`, free ? x : { ...x, labels: ["titan"] }); }
    catch (e) {
      if (!e.status) return say("I lost the connection, so I'm not sure the job was posted. Look on GitHub before you try again.", [{ t: "Look on GitHub", go: () => go(`https://github.com/${REPO}/issues?q=${free ? "" : "label%3Atitan"}`) }]);
      drop(); return say(e.status === 401 ? "GitHub says my key has run out. Make a new one, then try again." : e.status === 403 || e.status === 404 ? "My key isn't allowed to post jobs. It needs Issues, read and write, on the obsa project." : "GitHub didn't take the job. Try again in a bit.", [{ t: "GitHub setup", go: ghMenu }, { t: "Post it by hand", alt: true, go: () => go(page) }]);
    }
    kept = []; save("jobs", jobs().map(j => j.id === id ? { ...j, issue: i.number, url: i.html_url } : j)); say(free ? "Your PC has the job. It has to be on, with Titan AI open. I'll tell you when it's ready to check." : "The job is on GitHub. I'll tell you when it's ready to check.", [{ t: "See it on GitHub", alt: true, go: () => go(i.html_url) }]);
  }
  function ghMenu() {
    if (!owner()) return say("Only the owner of DREX can set that up. Log in to your DREX account first.");
    byVoice = false; hush(); set("idle"); line(ghOn() ? "GitHub coding is on." : "Let me code on GitHub."); const l = $("#ttList"); if (!l) return; const on = load("ghcode", false), k = ghKey();
    l.innerHTML = `<div class="tv"><div class="tvget"><b>The free AI on your PC</b><small>Nothing to turn on here. Give me a job and pick Free AI. Your PC has to be on, with the Titan AI window open. It's best at small jobs, and nothing goes live until you press Merge.</small></div>
      <div class="tvget"><b>1. Connect the coder</b><small>One time. In Claude, open the scheduled task “Titan coder”, choose Edit, then + next to Trigger, then GitHub event. Pick ${REPO}, Issue, labeled. Save.</small><button id="tgTask">Open Claude</button></div>
      <div class="tvget"><b>2. ${on ? "GitHub coding is on" : "Turn it on"}</b><small>Jobs you give me go to GitHub, where anyone can read them, so leave out anything private. Claude writes the code on your Claude plan. Nothing goes live until you press Merge.</small><button id="tgOn" class="${on ? "alt" : ""}">${on ? "Turn it off" : "Turn it on"}</button></div>
      <div class="tvget"><b>3. ${k ? "I can post jobs myself" : "No more tapping (you can skip this)"}</b><small>${k ? "My key is saved on this phone only." : `Without a key, you press Create on GitHub for each job. With one, I post it for you. On GitHub, make a fine-grained token for only the obsa project, with only Issues set to Read and write. Paste it here and nowhere else.`}</small>${k ? `<button id="tgDel" class="alt">Remove the key</button>` : `<button id="tgMake" class="alt">Make a key on GitHub</button><input type="password" id="tgKey" class="tgkey" placeholder="Paste the key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"><button id="tgSave">Save the key</button>`}</div></div>`;
    const tap = (id, f) => { const b = $(id); if (b) b.onclick = () => { P.beep(900, .04); f(b); }; };
    tap("#tgTask", () => go("https://claude.ai/code/routines")); tap("#tgOn", () => { save("ghcode", !on); ghMenu(); }); tap("#tgDel", () => { save("ghkey", ""); ghMenu(); line2("Removed from this phone. Delete it on GitHub too."); });
    tap("#tgMake", () => go("https://github.com/settings/personal-access-tokens/new"));
    tap("#tgSave", async b => {
      const v = $("#tgKey").value.trim(); if (!v) return; if (!/^github_pat_\w{20,}$/.test(v)) return line2("That isn't a fine-grained key. It should start with github_pat_."); b.disabled = true; b.textContent = "Checking…"; let me = null, bad = 0;
      try { me = await ghApi("/user", null, v); } catch (e) { bad = e.status || -1; } if (!b.isConnected) return;
      if (me && me.login.toLowerCase() === REPO.split("/")[0].toLowerCase()) { save("ghkey", v); ghMenu(); return line2("Key saved. I can post jobs myself now."); }
      b.disabled = false; b.textContent = "Save the key"; line2(me ? "That key is for a different GitHub account." : bad === 401 ? "GitHub doesn't know that key. Copy it again." : "I couldn't check it. Try again when you're online.");
    });
    const i = $("#tgKey"); if (i) i.onkeydown = e => e.stopPropagation();
  }
  const askLink = q => "https://claude.ai/new?q=" + encodeURIComponent(cap(q));
  const toClaude = (q, code, note) => () => { save("asked", [{ q, code: !!code, note, at: Date.now() }].concat(asked().filter(a => a.q !== q)).slice(0, 20)); go(code ? codeLink(q, note, newJob(q)) : askLink(q)); };
  // ---------- "send it to Claude": what you've been telling Titan, handed to Claude in one go ----------
  // Things Titan couldn't do himself are kept here until you send or clear them. They stay in memory only, and never leave without your tap on send in Claude.
  let kept = [], idea = null, lastBit = null;
  const JOB = /^(build|make|add|fix|code|create|change|update|remove|delete|improve|upgrade|design|redesign|program|write code|finish|continue|put|turn)\b/i;
  const keep = x => { x = cap(x.trim()); if (x && !kept.some(k => k.t === x)) kept.push({ t: x, at: Date.now() }); kept = kept.filter(k => Date.now() - k.at < 36e5).slice(-30); return kept.length; };
  const SENDIT = /^(?:(?:ok|okay|now|and|then|alright|just)\s+)*(?:(?:publish|post|send|give|pass|paste|put|forward|share|submit|upload|copy)\s+(?:(.+?)\s+)?(?:over\s+)?(?:to|into|in|on)\s+(?:the\s+|a\s+|my\s+)?(?:claude|cloud|clawed|claud)(?:'s)?(?:\s+(?:chat|app|ai))?|(?:tell|ask|message)\s+(?:claude|cloud|clawed|claud)\s+(what i (?:already |just )?said|(?:about )?(?:it|this|that)|everything|all of (?:it|that))|publish(?:\s+(it|this|that|everything|what i said))?)(?:\s+for me)?(?:\s+(?:now|please))*$/i;
  const VAGUE = /^(?:it|this|that|them|these|those|everything|all|all of (?:it|that|this)|(?:(?:everything|whatever|what|all|the things?|the stuff)\s+)(?:that\s+)?(?:i|i've|i have)\s+(?:have\s+)?(?:already\s+|just\s+)?(?:said|told you|asked)(?:\s+already)?|(?:that|this|the|my|your) (?:idea|one|message|stuff|list))$/i;
  function open2(u) { const w = window.open(u, "_blank"); if (!w) return false; try { w.opener = null; } catch (e) {} return true; }   // phones only allow this right after a tap
  function sendKept(own) {
    kept = kept.filter(k => Date.now() - k.at < 36e5); const x = idea && Date.now() - idea.at < 6e5 ? idea.x : null, bits = own ? [cap(own)] : kept.filter(k => !x || k.at >= idea.at).map(k => k.t);
    if (!x && !bits.length && lastBit && Date.now() - lastBit.at < 36e5) bits.push(cap(lastBit.t));
    if (own ? false : !x && !bits.length) return say("You haven't told me anything for Claude yet. Say what you want, then say: send it to Claude.");
    const list = bits.length > 1 ? bits.map(b => "- " + b).join("\n") : bits[0] || "", text = (x && !own ? `${x.title} (${x.game}). ${x.job}${bits.length ? `.\n\nI also want:\n${bits.map(b => "- " + b).join("\n")}` : ""}` : list).slice(0, 5000);
    const job = !!(x && !own) || bits.some(b => JOB.test(b)), note = x && !own && x.kind === "game" ? RBXNOTE : undefined;
    const open = code => () => { const at = Date.now(); toClaude(text, code, note)(); if (x && !own) mark(x, "built"); kept = kept.filter(k => k.at > at); idea = lastBit = null; hush(); line("Claude is open with your words in the chat. Press send there."); };
    const code = job && allowed(), acts = [{ t: "Open Claude", go: open(code) }].concat(allowed() ? [{ t: code ? "Just chat" : "Start coding", alt: true, go: open(!code) }] : [], own ? [] : [{ t: "Clear it", alt: true, go: () => { kept = []; idea = lastBit = null; say("Cleared."); } }]);
    let jobId = ""; if (navigator.userActivation && navigator.userActivation.isActive && open2(code ? codeLink(text, note, jobId = newJob(text)) : askLink(text))) { save("asked", [{ q: text, code, note, at: Date.now() }].concat(asked().filter(a => a.q !== text)).slice(0, 20)); if (x && !own) mark(x, "built"); kept = []; idea = lastBit = null; return line("Claude is open with your words in the chat. Press send there."); }
    if (jobId) save("jobs", jobs().filter(j => j.id !== jobId));   // the window was blocked, so nothing was sent
    say(x && !own ? `${x.title}${bits.length ? ", with your changes," : ""} is ready. Tap Open Claude, then press send.` : `Ready${bits.length > 1 ? `, all ${bits.length} things` : ""}. Tap Open Claude, then press send.`, acts, own ? [] : (x ? [{ h: "The idea" }, { t: x.title, s: x.game }] : []).concat(kept.some(k => bits.includes(k.t)) ? [{ h: "What you said" }] : [], kept.filter(k => bits.includes(k.t)).map(k => ({ t: k.t, s: "Tap to leave this out", go: () => { kept = kept.filter(q => q !== k); kept.length || x ? sendKept() : say("Cleared."); } }))));
  }
  const ago = t => { const m = Math.max(0, Date.now() - t) / 60000; return m < 2 ? "just now" : m < 60 ? `${m | 0} minutes ago` : m < 120 ? "an hour ago" : m < 1440 ? `${m / 60 | 0} hours ago` : m < 2880 ? "yesterday" : `${m / 1440 | 0} days ago`; };
  let work = null, workAt = 0;
  async function changes() {   // what Claude has changed in DREX, from the public GitHub history
    if (work && Date.now() - workAt < 300000) return work;
    const j = await json(`https://api.github.com/repos/${REPO}/commits?sha=main&per_page=60`);
    work = j.map(c => ({ t: c.commit.message.split("\n")[0].replace(/\s*\((?:app )?v\d+\)$/i, ""), at: Date.parse(c.commit.author.date), by: c.commit.author.name, url: c.html_url })).filter(c => /claude/i.test(c.by) && !/^(merge|posted|app version|bump)\b/i.test(c.t)); workAt = Date.now(); return work;
  }
  // ---------- coding jobs: he asks what he needs to know, hands the job over, then watches for it and tells you ----------
  function planJob(q) {
    q = cap(q.trim()); idea = null; const bits = [], low = " " + norm(q) + " ", G = P.games().find(g => norm(g.name).length > 3 && low.includes(` ${norm(g.name)} `));
    const ready = where => {
      const fresh = where === "roblox" && !G && /^(build|make|create|code|design|program)\b/i.test(q), note = where === "roblox" ? (fresh ? NEWRBX : RBXNOTE) : undefined;
      const text = q + (bits.length ? ".\n\nI also want:\n" + bits.map(b => "- " + b).join("\n") : ""), send = () => { hush(); toClaude(text, true, note)(); kept = []; line("Claude is open. Press send there and the coding starts. I'll watch for it and tell you when it's done."); set("idle"); };
      if (owner() && !fresh) {   // his own choice each time: the free AI on his PC, or Claude
        const on = ghOn(), pick = f => () => { pending = null; return f(); }, free = pick(() => ghStart(text, note, true)), claude = pick(() => on ? ghStart(text, note) : send()), ask = () => { pending = { free, claude, yes: () => { ask(); say("Which one, the free AI or Claude?", acts); }, no: () => { pending = null; say("Okay, I won't."); }, voice: true }; };
        const acts = [{ t: "Free AI", go: free }, { t: "Claude", go: claude }, { t: "Add more", alt: true, go: pick(() => more(where)) }];
        say(`Ready, for ${G && where === "roblox" ? G.name : where === "roblox" ? "Roblox" : "the DREX app"}. Who should code it, the free AI on your PC, or Claude?`, acts, [{ h: on ? "The job, anyone can read it on GitHub" : "The job. With Free AI, anyone can read it on GitHub" }, { t: q, s: where === "roblox" ? "Roblox" : "DREX app" }].concat(bits.map(b => ({ t: b, s: "Extra" })))); return ask();
      }
      if (ghOn()) {
        const start = () => { pending = null; return ghStart(text, note); }; say(`Ready, for ${G && where === "roblox" ? G.name : where === "roblox" ? "Roblox" : "the DREX app"}. Should I start coding it on GitHub?`, [{ t: "Start coding", go: start }, { t: "Add more", alt: true, go: () => { pending = null; more(where); } }, { t: "Use Claude instead", alt: true, go: () => { pending = null; send(); } }], [{ h: "The job, anyone can read it on GitHub" }, { t: q, s: where === "roblox" ? (fresh ? "New Roblox game" : "Roblox") : "DREX app" }].concat(bits.map(b => ({ t: b, s: "Extra" })))); pending = { yes: start, no: () => { pending = null; say("Okay, I won't."); }, voice: true }; return;
      }
      say(`Ready, for ${G && where === "roblox" ? G.name : where === "roblox" ? "Roblox" : "the DREX app"}. Tap Start coding, then press send in Claude. I'll tell you when it's done.`, [{ t: "Start coding", go: send }, { t: "Add more", alt: true, go: () => more(where) }], [{ h: "The job" }, { t: q, s: where === "roblox" ? (fresh ? "New Roblox game" : "Roblox") : "DREX app" }].concat(bits.map(b => ({ t: b, s: "Extra" }))));
    };
    const more = where => need(bits.length ? "Got it. Anything else?" : "What else should it have? Say no if that's all.", a => {
      if (/^(no|nope|nah|nothing|none|that s (all|it)|just that|done|start|go|go ahead|ready|send|send it|yes|yeah|ok|okay)( .{0,16})?$/.test(norm(a)) || SENDIT.test(a)) return ready(where); bits.push(cap(a.replace(/^(?:yes|yeah|and|also|ok|okay)[ ,]+/i, ""))); return bits.length > 7 ? ready(where) : more(where);
    }, [{ t: "That's all", go: () => { askBody = null; ready(where); } }]);
    if (/\broblox\b/i.test(q) || (G && !/\b(drex|app)\b/i.test(q))) return more("roblox"); if (/\b(drex|app|titan|website|dashboard)\b/i.test(q)) return more("app");
    const pick2 = w => ({ t: w === "app" ? "DREX app" : "Roblox", alt: w !== "app", go: () => { askBody = null; more(w); } });
    return need("Should that be in the DREX app, or on Roblox?", a => more(/rob|blox/i.test(a) ? "roblox" : "app"), [pick2("app"), pick2("roblox")]);
  }
  let nextJobs = 0, jobsBusy = false, tellJob = null;
  // looks on the public GitHub page for the code each job was given. Returns the jobs that have just finished, or null if GitHub can't be reached.
  async function findJobs(all) {   // all: also look again at jobs that were ready, to see if they've gone live since
    const young = jobs().filter(j => Date.now() - j.at < JOBKEEP), wait = young.filter(j => !j.done), gh = young.filter(j => j.gh && (!j.done || (all && j.pr && !j.live))), old = wait.filter(j => !j.gh), out = []; if (!gh.length && !old.length) return [];
    const get = p => ghApi(`/repos/${REPO}/${p}`);
    try {
      if (gh.length) {
        const [pr, is] = await Promise.all([get("pulls?state=all&sort=created&direction=desc&per_page=50"), get(`issues?creator=${REPO.split("/")[0]}&state=all&per_page=100`)]);
        for (const j of gh) {
          const p = pr.find(x => x.head.ref === `titan-job-${j.id}` && x.head.repo && x.head.repo.full_name.toLowerCase() === REPO.toLowerCase()), i = is.find(x => !x.pull_request && (x.body || "").includes(`${j.free ? "titan-free" : "titan"}:${j.id}`));
          if (p && (!j.done || p.merged_at)) out.push({ ...j, done: Date.now(), pr: true, live: !!p.merged_at, shut: !p.merged_at && p.state === "closed", did: p.title.replace(/\s*\[titan:\w+\]/, ""), url: p.html_url }); else if (!p && !j.done && i && i.state === "closed") out.push({ ...j, done: Date.now(), stopped: true, url: i.html_url }); else if (!p && i && !j.url) { j.url = i.html_url; save("jobs", jobs().map(k => k.id === j.id ? { ...k, url: i.html_url } : k)); }
        }
      }
      if (old.length) {
        const since = new Date(Math.min(...old.map(j => j.at))).toISOString(), [c, b] = await Promise.all([get(`commits?sha=main&per_page=100&since=${since}`), get("git/matching-refs/heads/titan-job-")]);
        for (const j of old) {
          const m = c.find(x => x.commit.message.includes(`[titan:${j.id}]`)), w = !m && b.find(x => x.ref === `refs/heads/titan-job-${j.id}`);
          if (m) out.push({ ...j, done: Date.now(), live: true, did: m.commit.message.split("\n")[0].replace(/\s*\[titan:\w+\]/, ""), url: m.html_url }); else if (w) out.push({ ...j, done: Date.now(), url: `https://github.com/${REPO}/tree/titan-job-${j.id}` });
        }
      }
    } catch (e) { return null; }
    if (out.length) save("jobs", jobs().map(j => out.find(o => o.id === j.id) || j)); return out;
  }
  const doneText = d => d.stopped ? `${d.free ? "The free AI couldn't do" : "Claude stopped on"} your job, ${d.q.replace(/[.]+$/, "")}. The reason is on GitHub.` : d.pr && d.shut ? `Your job, ${d.did.replace(/[.]+$/, "")}, was closed without going live.` : d.pr && !d.live ? `Your job is ready to check: ${d.did.replace(/[.]+$/, "")}. It isn't live yet. Read what changed on GitHub, then press Merge to put it live.` : d.live ? `Your job is finished: ${d.did.replace(/[.]+$/, "")}. It can take a few minutes to show up.` : `Claude saved your job, ${d.q.replace(/[.]+$/, "")}, but it isn't live yet. Open Claude to see what's left.`;
  const doneActs = d => [{ t: d.pr && !d.live && !d.shut ? "Check it on GitHub" : d.live || d.stopped || d.shut ? "See what happened" : "Open Claude", go: () => go(d.live || d.pr || d.stopped ? d.url : "https://claude.ai/code") }];
  const tellDone = f => { const l = f.slice(); const d = l[0]; say(f.length > 1 ? `${f.length} jobs came back. ${f.map(doneText).join(" ")}` : doneText(d), doneActs(d), f.length > 1 ? f.map(x => ({ t: x.q, s: x.live ? "Finished" : x.stopped ? "Stopped" : "Not live yet", go: () => go(x.url) })) : []); };
  let doneWait = [], carded = false;
  async function lookForJobs() {   // only while DREX is open, never over a game or a call
    if (!P || document.hidden && !(typeof Over !== "undefined" && Over.outside()) || !allowed()) return;
    if (!jobsBusy && Date.now() > nextJobs && jobs().some(j => !j.done && Date.now() - j.at < JOBKEEP)) { jobsBusy = true; nextJobs = Date.now() + 300000; try { doneWait.push(...(await findJobs() || [])); } finally { jobsBusy = false; } }
    // in a game: a card in the overlay. "After the game", or no answer, and he calls about it when the game is closed
    const inGame = typeof Over !== "undefined" && Over.live(); if (!inGame) carded = false;
    if (inGame && doneWait.length && !carded) { carded = true; const f = doneWait.slice(); Over.ask({ from: "Titan", text: f.length > 1 ? `${f.length} jobs came back.` : doneText(f[0]), acts: [...doneActs(f[0]).map(a => ({ t: a.t, go: () => { doneWait = doneWait.filter(d => !f.includes(d)); a.go(); } })), { t: "After the game" }] }); }
    if (!doneWait.length || ringing || onCall || (typeof Live !== "undefined" && Live.inCall && Live.inCall()) || document.querySelector("#phone:not([hidden]) .scr.frame iframe")) return;
    if (root) { if (state === "idle" && !pending && !askBody) { const f = doneWait; doneWait = []; tellDone(f); } return; }
    const f = doneWait; doneWait = []; ring({ at: Date.now(), sub: "is calling. Your job is back", answer: () => { onCall = Date.now(); callK = null; tellJob = () => tellDone(f); P.app("titan"); } });
  }
  async function jobReport() {
    set("thinking"); const fresh = await findJobs(true), a = jobs(); doneWait = []; if (fresh && fresh.length) return tellDone(fresh);
    if (!a.length) return say("I don't have any coding jobs yet. Say: build, and what you want.");
    const w = a.filter(j => !j.done && Date.now() - j.at < JOBKEEP);
    say(!fresh ? "I can't reach GitHub right now, so this is what I last knew." : w.length ? `${w.length} job${w.length > 1 ? "s aren't" : " isn't"} back yet: ${w[0].q.replace(/[.]+$/, "")}, from ${ago(w[0].at)}. ${w[0].gh ? w[0].url ? w[0].free ? Date.now() - w[0].at > 12e5 ? "It's waiting for your PC. Check that it's on, with Titan AI open and no big game running." : "Your PC looks every 3 minutes, and a job takes 5 or more." : "It's on GitHub." : "I can't see it on GitHub yet. If you didn't press Create, it hasn't started." : "If you didn't press send in Claude, it hasn't started."}` : "Nothing is waiting. Every job I'm still watching is back.", [{ t: "Open Claude", go: () => go("https://claude.ai/code") }],
      a.map(j => ({ t: j.q, s: j.done ? `${j.live ? "Finished" : j.stopped ? "Stopped" : j.shut ? "Closed" : j.pr ? "Ready to check," : "Saved, not live"} ${ago(j.done)}` : Date.now() - j.at < JOBKEEP ? `Sent ${ago(j.at)}, not back yet` : "Never came back, so I stopped looking", go: j.url ? () => go(j.url) : undefined })));
  }

  // ---------- several things in one go: "set a timer for 5 minutes and then open Maps" ----------
  let batch = null;
  const SAFE = /^(?:remind me|(?:set |start )?(?:a |an )?timer|set (?:a |an )|note|what(?:'s| is) the (?:time|date|weather)|weather|how are my games|how's my insta(?:gram)?|tell me a (?:joke|fact))\b/i, LAST = /^(?:open|play|call|message|text|brief me|quiz me|launch)\b/i, WORDY = /^(?:remind me|note)\b/i;
  function steps(t) {
    const out = [], bits = t.split(/\s*,?\s+(and then|then|and)\s+/i); let cur = bits[0];
    for (let i = 1; i < bits.length; i += 2) {
      const next = bits[i + 1].replace(/^(?:please|also)\s+/i, ""), sure = /then/i.test(bits[i]);
      // "remind me to buy milk and call mum" is one reminder, so after a reminder or note a plain "and" only splits before a clear new command
      if (SAFE.test(cur) && (SAFE.test(next) || (LAST.test(next) && (sure || !WORDY.test(cur))))) { out.push(cur); cur = next; } else cur += ` ${bits[i]} ${bits[i + 1]}`;
    }
    out.push(cur); return out.length > 1 && out.length < 7 ? out : null;
  }
  async function runSteps(list) {
    const did = []; const last = list[list.length - 1], end = LAST.test(last), todo = end ? list.slice(0, -1) : list;
    for (let i = 0; i < todo.length; i++) {
      batch = []; try { await run0(todo[i]); } finally { batch.forEach(x => did.push(did.some(y => y.includes("Keep DREX open")) ? x.replace(/ ?Keep DREX open so I can call you\./, "") : x)); batch = null; }
      if (askBody || pending) { const left = list.slice(i + 1); return say(did.join(" ") + (left.length ? ` After that, tell me again to ${left[0]}.` : "")); }   // that step needs an answer first
    }
    if (!end) return say(did.join(" "));
    const mine = root; say(did.join(" ")); const id = speakId, t0 = Date.now();
    while (Date.now() - t0 < 20000 && id === speakId && (state === "speaking" || state === "thinking")) await new Promise(r => setTimeout(r, 120));
    if (gone || root !== mine || (id !== speakId && state !== "listening")) return; stopMic(); return run0(last);
  }

  // ---------- chatting: Titan leads, and brings up something new when it goes quiet ----------
  let chatting = null, lastTalk = 0;
  const TALK = ["What's been the best part of your day so far?", "If you could add one thing to any game, what would it be?", "What have you been playing lately?", "Would you rather explore space or the bottom of the ocean?", "What's something you want to get better at?", "If you could visit anywhere tomorrow, where would you go?", "What song has been stuck in your head?", "Would you rather fly or be invisible?", "What's the funniest thing that happened this week?", "Which game boss was the hardest you've ever beaten?"];
  function topicNow(lead = "") {
    const c = chatting; if (!c) return; const w = allowed() ? jobs().find(j => !j.done && Date.now() - j.at < JOBKEEP) : null, own = [];
    if (w && !c.used.job) own.push(["job", `I'm still watching for your job, ${w.q.replace(/[.]+$/, "")}. What do you want to build after that?`]);
    if (c.n % 3 === 1) { const f = FACTS.filter(x => !c.used[x]); if (f.length) { const x = pick(f); own.push([x, `Here's something odd. ${x} Do you know a stranger one?`]); } }
    const q = TALK.filter(x => !c.used[x]), x = own[0] || (q.length ? (y => [y, y])(pick(q)) : null); if (!x) return endChat("I've run out of questions, so it's your turn. Ask me anything.");
    c.used[x[0]] = 1; c.n++; c.build = x[0] === "job"; lastTalk = Date.now(); say(lead + x[1], [{ t: "Something else", alt: true, go: () => { c.quiet = 0; topicNow(); } }, { t: "Stop chatting", alt: true, go: () => endChat("Okay.") }]);
  }
  function endChat(t) { chatting = null; say(t); }
  function startChat() { chatting = { quiet: 0, n: 0, used: {} }; byVoice = byVoice || (!!SR && load("micok", false)); topicNow("Sure. "); }
  const chatReply = t => chatting.build && !/^(no|nope|nothing|dunno|idk|i don t|not |maybe later)/.test(norm(t)) ? planJob(JOB.test(t) ? t : "Build " + t) : topicNow(/^(no|nope|nothing|dunno|i don t know|not (really|much|sure))\b/.test(norm(t)) ? "No problem. " : pick(["Good answer. ", "I like that. ", "Fair enough. ", "Interesting. "]));
  function chatTick() {
    if (!chatting) return; if (gone || !root) { chatting = null; return; } const i = $("#ttIn"), h = $("#ttHeard");
    if (document.hidden || state === "speaking" || state === "thinking" || pending || askBody || ringing || (i && i.value) || (state === "listening" && hearing && level > .05 && h && h.textContent)) { lastTalk = Date.now(); return; }
    if (Date.now() - lastTalk < 20000) return; if (++chatting.quiet > 3) return endChat("I'll leave you to it. Say let's chat when you want me."); stopMic(); topicNow();
  }

  const row = c => ({ t: c.t, s: ago(c.at), go: () => go(c.url) });
  async function claudeWork() {
    const w = await changes().catch(() => null); if (!w) return say("I can't reach GitHub right now."); if (!w.length) return say("I can't see any recent work from Claude.");
    const day = w.filter(c => Date.now() - c.at < 86400000).length;
    say(`Claude made ${day || "no"} update${day === 1 ? "" : "s"} in the last day. The latest, ${ago(w[0].at)}: ${w[0].t}.`, [], w.slice(0, 10).map(row));
  }
  async function chats() {
    const a = asked(), w = allowed() ? await changes().catch(() => []) : [];
    say(a.length ? `You've sent Claude ${a.length} thing${a.length > 1 ? "s" : ""} from here. The full chats open in Claude.` : "Your chats are kept in Claude, so I can't read them here. I can open them for you.",
      [{ t: "Claude chats", go: () => go("https://claude.ai/recents") }].concat(allowed() ? [{ t: "Code sessions", alt: true, go: () => go("https://claude.ai/code") }] : []),
      (a.length ? [{ h: "Sent from Titan" }] : []).concat(a.map(x => ({ t: x.q, s: `${x.code ? "Coding job" : "Question"}, ${ago(x.at)}. Tap to send again`, go: toClaude(x.q, x.code, x.note) })), w.length ? [{ h: "What Claude changed" }] : [], w.slice(0, 8).map(row)));
  }

  // ---------- DREX's Roblox games ----------
  const big = n => Number(n || 0).toLocaleString("en-US");
  const stats = () => json(`https://raw.githubusercontent.com/${REPO}/titan-data/stats.json?t=${Date.now() / 600000 | 0}`);
  async function games(which) {
    const s = await stats().catch(() => null), G = P.games(), g = which && best(which, G, x => [x.name]);
    if (g && g.s >= .66) {
      const x = g.x, n = s && s.games.find(y => y.name === x.name);
      return say(`${x.name}. ${x.d}${n ? ` ${big(n.visits)} visit${n.visits === 1 ? "" : "s"}, ${n.playing} playing.` : ""}${x.codes.length ? ` Codes: ${x.codes.join(", ")}.` : ""}`, (x.go ? [{ t: "Play it", go: x.go }] : []).concat({ t: "My Games", alt: true, go: () => P.app("roblox") }));
    }
    if (!s) return say("The numbers aren't ready yet. Here are your games.", [{ t: "My Games", go: () => P.app("roblox") }], G.map(x => ({ t: x.name, s: x.d })));
    const v = s.games.reduce((a, x) => a + x.visits, 0), on = s.games.reduce((a, x) => a + x.playing, 0), top = s.games.slice().sort((a, b) => b.visits - a.visits)[0];
    say(`Your Roblox games have ${big(v)} visit${v === 1 ? "" : "s"} in total, and ${on || "nobody"} ${on === 1 ? "person is" : on ? "people are" : "is"} playing. ${v ? top.name + " is the biggest. " : ""}Checked ${ago(s.at)}.`, [{ t: "My Games", go: () => P.app("roblox") }],
      s.games.map(x => ({ t: x.name, s: `${big(x.visits)} visits · ${x.playing} playing · ${big(x.favorites)} favourites · ${x.up} likes` })));
  }

  // ---------- Titan rings you when something needs you: the Roblox games and Instagram ----------
  const insta = () => json(`https://raw.githubusercontent.com/${REPO}/titan-insta/insta.json?t=${Date.now() / 600000 | 0}`);
  const DAY = 86400000, mid = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; }, told = () => load("told", {}), list3 = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  // what's worth saying, worst first. Every item is worked out from real numbers; `job` is what Claude would be asked to do.
  function news(s, ig, all, now = Date.now()) {   // all: you asked, so say it even if you've heard it
    const out = [], old = all ? {} : told(), fresh = (id, days) => !old[id] || now - old[id] > days * DAY, seen = load("gseen", null);
    const reels = ig ? ig.accounts.flatMap(a => a.posts.map(p => Object.assign({ acc: a }, p))) : [], week = reels.filter(p => p.acc.games && now - p.at < 7 * DAY).reduce((a, p) => a + p.views, 0);
    if (s) {
      const none = s.games.filter(g => !g.visits).map(g => g.name);
      if (none.length && fresh("zero" + none.join(), 3)) out.push({ id: "zero" + none.join(), bad: 1, text: `${list3(none)} still ${none.length > 1 ? "have" : "has"} zero visits${week > 500 ? `, even though your game posts got ${big(week)} views this week. People are watching, but nobody is playing` : ""}.`, ask: "Want Claude to find out why?",
        job: `Find out why my Roblox games ${list3(none)} have 0 visits${week > 500 ? ` even though my Instagram posts about them got ${week} views this week` : ""}. Check that anyone can open them (public, age settings, right links), then the game page and the first minute of play. Tell me what's wrong and fix what you can for free` });
      s.games.filter(g => g.up + g.down >= 5 && g.down / (g.up + g.down) > .4 && fresh("votes" + g.name, 5)).forEach(g => out.push({ id: "votes" + g.name, bad: 1, text: `${g.name} is getting disliked: ${g.down} dislikes against ${g.up} likes.`, ask: "Want Claude to look for what's annoying people?", job: `My Roblox game ${g.name} has ${g.down} dislikes and ${g.up} likes. Play through its code, find what would annoy new players, and fix the worst things` }));
      if (seen) s.games.forEach(g => { const d = g.visits - (seen[g.name] || 0); if (d > 0) out.push({ id: "up" + g.name + g.visits, text: `Good news. ${g.name} got ${big(d)} new visit${d > 1 ? "s" : ""}. That's ${big(g.visits)} in total.` }); });
    }
    if (ig) for (const a of ig.accounts) {
      const r = a.posts.filter(p => p.reel).sort((x, y) => y.at - x.at), usual = mid(r.filter(p => ig.at - p.at > DAY).map(p => p.views)), last = r.slice().find(() => true);
      if (last && ig.at - last.at > 2 * DAY && now - ig.at < 2 * DAY && fresh("quiet" + a.name, 2)) out.push({ id: "quiet" + a.name, bad: 1, text: `Nothing new has gone up on ${a.name} for ${Math.floor((ig.at - last.at) / DAY)} days.`, ask: "Want Claude to make the next Reel?", job: `Make the next Reel for my Instagram ${a.name} and show it to me before posting` });
      const slump = r.filter(p => ig.at - p.at > .75 * DAY).slice(0, 3); if (slump.length === 3 && usual > 100 && slump.every(p => p.views < usual * .6) && fresh("slump" + a.name, 4)) out.push({ id: "slump" + a.name, bad: 1, text: `Your last 3 Reels on ${a.name} are under your usual ${big(usual)} views.`, ask: "Want Claude to work out what changed?", job: `My last 3 Reels on Instagram ${a.name} got fewer views than usual. Compare them with my best ones and tell me what to change` });
      const top = r.filter(p => ig.at - p.at < 4 * DAY && p.views > 500 && p.views > usual * 3).sort((x, y) => y.views - x.views)[0];
      if (top && fresh("hit" + top.url, 999)) out.push({ id: "hit" + top.url, text: `Your Reel, ${top.hook}, is taking off on ${a.name}. ${big(top.views)} views, about ${Math.round(top.views / Math.max(1, usual))} times your usual.`, ask: "Want Claude to make a part two?", job: `My Reel "${top.hook}" (${top.url}) on Instagram ${a.name} got ${top.views} views, far more than usual. Make a follow-up in the same style and show it to me before posting`, url: top.url });
    }
    return out.sort((x, y) => (y.bad || 0) - (x.bad || 0));
  }
  // ideas for the games, the app and Reels: Claude refreshes them, and each one carries the full instructions for building it
  const ideaFile = () => json(`https://raw.githubusercontent.com/${REPO}/titan-insta/ideas.json?t=${Date.now() / 600000 | 0}`).then(j => (save("ideas", j), j)).catch(() => load("ideas", null));
  const pickIdeas = (f, want) => { const st = load("ideaSt", {}), ok = x => { const s = st[x.id]; return !s || (s.s === "no" && Date.now() - s.at > 14 * DAY); }; return ((f && f.ideas) || []).filter(x => ok(x) && (!want || norm(x.game).includes(want) || want.includes(norm(x.game)))); };
  const mark = (x, s) => { const st = load("ideaSt", {}); st[x.id] = { s, at: Date.now(), t: x.title, g: x.game }; save("ideaSt", st); };
  // videos that are made and waiting to be posted, counted by the Dashboard (stock() in dash.js)
  const MORE = {
    ferrelldremian: "Make 10 more car Shorts for my Instagram ferrelldremian in the same style as videos/shorts (evo3_NN.mp4: about 7 seconds, fast, phonk music). First check what footage is already in the repo or shared with you, and tell me if you need a new recording. Use new captions, number them on from the last one and add them to captions.txt so the posting task picks them up. Show me two before adding them all",
    vaultbreakersroblox: "Make 3 new Reels for my Instagram vaultbreakersroblox with tools/reels2 (read its README): new short stories with a hook and a twist, never repeating one that is in queue.json. Look at insta.json for which posts got the most views. Put them on the promo-media branch and add them to queue.json on the titan-insta branch. Show me each one with its caption before posting anything",
  };
  async function videos() {   // the Dashboard's own count, so the two never disagree
    const S = typeof Dash === "undefined" ? null : await Dash.stock().catch(() => null), out = (S || []).filter(a => a.on === "Instagram" && a.left != null).map(a => ({ acc: a.name, left: a.left, what: a.what, until: a.until, next: a.next }));
    return out.length ? out : null;
  }
  const vidLine = v => v.left ? `${v.acc} has ${v.left} more ${v.what}${v.left > 1 ? "s" : ""} ready${v.until ? `, and they last until ${new Date(v.until).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}` : ""}` : `${v.acc} has no videos left to post`;
  const moreBtn = (acc, alt) => ({ t: "Make more for " + acc, alt, go: toClaude(MORE[acc], true) });
  async function videoReport() {
    const v = await videos(); if (!v) return say("I can't reach the video list right now. Check your internet.");
    say(v.map(vidLine).join(". ") + ". Want Claude to make more?", v.slice().sort((a, b) => a.left - b.left).map((x, i) => moreBtn(x.acc, i > 0)), v.map(x => ({ t: `${x.acc}: ${x.left} left`, s: x.left ? (x.next ? `Next one: ${new Date(x.next.t).toLocaleString("en-GB", { weekday: "short", hour: "numeric", minute: "2-digit", hour12: true })}, ${x.next.title}` : "Ready to post") : "Nothing waiting" })));
  }
  function vidNews(v, all) {
    const old = all ? {} : told();
    return (v || []).filter(x => x.left <= 6 && !(Date.now() - old["vids" + x.acc] < 2 * DAY)).map(x => ({ id: "vids" + x.acc, bad: 1, text: x.left ? `${x.acc} is running out. Only ${x.left} left.` : `There's nothing left to post on ${x.acc}.`, ask: `Want Claude to make ${x.acc === "ferrelldremian" ? "10" : "3"} more?`, job: MORE[x.acc], app: 1 }));
  }
  async function getNews(all) {
    const [s, ig, f, vids] = await Promise.all([stats().catch(() => null), insta().catch(() => null), ideaFile(), videos()]), v = views(ig), vn = vidNews(vids, all);
    if (v && vids) { v.text += " " + vids.map(vidLine).join(", and ") + "."; v.rows.push({ h: "Videos waiting to be posted" }, ...vids.map(x => ({ t: `${x.acc}: ${x.left} left`, s: x.until ? "Lasts until " + new Date(x.until).toLocaleDateString("en-GB", { day: "numeric", month: "long" }) : x.left ? "Ready to post" : "Nothing waiting", go: videoReport }))); }
    const n = news(s, ig, all).filter(x => !/^quiet/.test(x.id) || !vn.length); return { s, ig, n: n.filter(x => x.bad).concat(vn, n.filter(x => !x.bad)), v, ideas: pickIdeas(f) };
  }
  // Instagram views on every account, and how much they've gone up since the last time you heard them
  function views(ig) {
    if (!ig) return null; const was = load("iseen", null), bits = [], rows = [];
    for (const a of ig.accounts) {
      const w = a.posts.filter(p => ig.at - p.at < 7 * DAY).reduce((z, p) => z + p.views, 0), old = was && was.at < ig.at && was.p, up = old ? a.posts.reduce((z, p) => z + Math.max(0, p.views - (old[p.url] || 0)), 0) : 0, best = a.posts.slice().sort((x, y) => y.views - x.views)[0];
      bits.push(`${a.name} got ${big(w)} views this week${up ? `, ${big(up)} of them since we last spoke` : ""}`); rows.push({ t: `${a.name}: ${big(w)} views this week`, s: `${up ? `${big(up)} new · ` : ""}${big(a.followers)} follower${a.followers === 1 ? "" : "s"}${best ? ` · best: ${best.hook}, ${big(best.views)}` : ""}`, go: () => go("https://www.instagram.com/" + a.name + "/") });
    }
    return { text: `On Instagram, ${bits.join(", and ")}.${Date.now() - ig.at > 1.5 * DAY ? ` Those numbers are from ${ago(ig.at)}.` : ""}`, rows: [{ h: "Instagram, " + ago(ig.at) }].concat(rows), heard: () => save("iseen", { at: ig.at, p: Object.fromEntries(ig.accounts.flatMap(a => a.posts.map(p => [p.url, p.views]))) }) };
  }
  const heard = (x, s) => { const t = told(); t[x.id] = Date.now(); save("told", Object.fromEntries(Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 60))); if (s) save("gseen", Object.fromEntries(s.games.map(g => [g.name, g.visits]))); };
  let nextLook = 0, looking = false;
  // once a day at the time you chose (12:45 to begin with, from 23 December 2026). If DREX was closed then, he rings when you next open it.
  const callAt = () => load("callat", "12:45"), callToday = () => { const [h, m] = callAt().split(":"), d = new Date(); d.setHours(+h, +m, 0, 0); return d.getTime(); }, sayTime = () => clock(callToday());
  async function lookForNews() {   // only while DREX is open and Titan is unlocked, never over a call or a game
    if (Date.now() < nextLook || looking || ringing || document.hidden || !P || !allowed() || !load("ringme", owner())) return; const at = callToday(), now = Date.now(), h = new Date().getHours();
    if (now < at || load("lastcall", 1797955199000) >= at || (now - at > 3600000 && (h < 8 || h >= 23))) return;
    if (onCall || (root && (state !== "idle" || pending || askBody)) || (typeof Live !== "undefined" && Live.inCall && Live.inCall()) || document.querySelector("#phone:not([hidden]) .scr.frame iframe")) return;
    looking = true; nextLook = now + 60000; try { const k = await getNews(); if ((k.n.length || k.v || k.ideas.length) && !ringing && !onCall && !document.hidden) { save("lastcall", Date.now()); ringNews(k); } } finally { looking = false; }
  }
  function ringNews(k) { const x = k.n[0]; ring({ at: Date.now(), sub: x && x.bad ? "is calling. There's a problem" : x ? "is calling. It's good news" : "is calling with your numbers and an idea", answer: () => { onCall = Date.now(); callK = k; P.app("titan"); } }); }
  // ---------- on the phone with Titan ----------
  let onCall = 0, callK = null;
  function talkNews(k, first) {   // views on both accounts, then news, then ideas, one at a time
    if (!k.s && !k.ig && !(k.ideas || []).length) return say("I can't reach your numbers right now. Check your internet.");
    let lead = first ? `${mine() ? cap(mine()) + ", it's" : "It's"} Titan. ` : "", rows = []; if (k.v) { lead += k.v.text + " "; rows = k.v.rows; k.v.heard(); k.v = null; first = true; }
    let x = k.n.shift(); while (x && !x.ask) { heard(x, k.s); lead += x.text + " "; x = k.n.shift(); first = true; }
    if (!x) { if ((k.ideas || []).length && !k.gave) return tellIdea(k, lead); return lead ? say(lead + "That's everything. Anything else?", [], rows) : say(k.gave ? "That's everything. Anything else you want to know?" : "No problems with your games or Instagram. Anything else?"); }
    heard(x, k.s); lead += x.bad ? (first ? "Now, we've got a problem. " : "There's another problem. ") : first ? "" : "One more thing. ";
    const job = toClaude(x.job, true, !x.app && /Roblox/.test(x.job) ? RBXNOTE : undefined), more = () => { pending = null; talkNews(k, false); };
    pending = { yes: () => { pending = null; say("Copy that. It's ready. Tap Build it, then press send.", [{ t: "Build it", go: job }, { t: "What's next?", alt: true, go: more }]); }, no: more, next: 1, voice: true };
    say(`${lead}${x.text} ${x.ask}`, [{ t: x.bad && !x.app ? "Yes, Claude fix it" : "Yes, make it", go: () => { pending = null; job(); line("Claude is open. Press send there to start.", [{ t: "What's next?", go: more }]); } }, { t: "Next", alt: true, go: more }].concat(x.url ? [{ t: "See the Reel", alt: true, go: () => go(x.url) }] : []), rows);
  }
  function tellIdea(k, lead = "") {
    const x = k.ideas.shift(); if (!x) return say(lead + "That's all my ideas for now. Ask Claude to give me some new ones.", saved().length ? [{ t: "My saved ideas", go: myIdeas }] : []);
    const n = k.gave = (k.gave || 0) + 1, build = toClaude(`${x.title} (${x.game}). ${x.job}`, true, x.kind === "game" ? RBXNOTE : undefined), next = () => { pending = null; tellIdea(k); };
    idea = { x, at: Date.now() }; const start = () => { pending = null; idea = null; mark(x, "built"); build(); hush(); line(`${x.title}: Claude is open. Press send there and it starts coding.`, [{ t: "Next idea", go: next }]); };
    pending = { idea: 1, yes: () => say("Copy that. Tap Build it, then press send in Claude.", [{ t: "Build it", go: start }, { t: "Next idea", alt: true, go: next }]), next: 1, no: () => { mark(x, "no"); next(); }, save: () => { pending = null; mark(x, "saved"); save("ideaKeep", [x].concat(load("ideaKeep", []).filter(y => y.id !== x.id)).slice(0, 30)); say("Saved. Want another one?", [{ t: "Next idea", go: next }, { t: "No, that's all", alt: true, go: () => { pending = null; say("Okay."); } }]); pending = { yes: next, no: () => { pending = null; say("Okay."); }, voice: true }; }, voice: true };
    say(`${lead}${n > 1 ? "Next idea" : "I've got an idea"} for ${x.game}: ${x.title}. ${x.say} Should Claude build it?`, [{ t: x.kind === "reel" ? "Make it" : "Build it", go: start }, { t: "Next idea", alt: true, go: () => { mark(x, "no"); next(); } }, { t: "Save it", alt: true, go: () => pending && pending.save && pending.save() }]);
  }
  const saved = () => { const st = load("ideaSt", {}); return load("ideaKeep", []).filter(x => (st[x.id] || {}).s === "saved"); };
  function myIdeas() { const a = saved(); say(a.length ? `You saved ${a.length} idea${a.length > 1 ? "s" : ""}. Tap one to hear it again.` : "You haven't saved any ideas yet. Say: give me an idea.", a.length ? [] : [{ t: "Give me an idea", go: () => hear("give me an idea") }], a.map(x => ({ t: x.title, s: x.game, go: () => tellIdea({ n: [], ideas: [x] }) }))); }
  async function instaReport() {
    const ig = await insta().catch(() => null); if (!ig) return say("I can't reach your Instagram numbers right now.");
    say(ig.accounts.map(a => { const r = a.posts.filter(p => p.reel), b = r.slice().sort((x, y) => y.views - x.views)[0], w = a.posts.filter(p => ig.at - p.at < 7 * DAY).reduce((z, p) => z + p.views, 0); return `${a.name} has ${big(a.followers)} follower${a.followers === 1 ? "" : "s"} and got ${big(w)} views this week${b ? `. The best Reel is ${b.hook}, with ${big(b.views)}` : ""}.`; }).join(" ") + ` Checked ${ago(ig.at)}.`, [],
      ig.accounts.flatMap(a => [{ h: a.name }].concat(a.posts.slice().sort((x, y) => y.views - x.views).slice(0, 5).map(p => ({ t: p.hook, s: `${big(p.views)} views · ${p.likes} likes · ${ago(p.at)}`, go: () => go(p.url) })))));
  }

  // ---------- where people are: only what someone chose to send you ----------
  const LOC = /maps\.google\.com\/\?q=(-?[\d.]+),(-?[\d.]+)/;
  const here = () => new Promise(res => { if (!navigator.geolocation) return res(null); navigator.geolocation.getCurrentPosition(p => res(p.coords), () => res(null), { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }); });
  const far = (a, b, c, d) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  async function sendPlace(u) {
    ask(`Send ${uname(u)} exactly where you are right now? They keep it in your chat.`, async () => {
      set("thinking"); const p = await here(); if (!p) return say("I can't see where you are. Allow location for DREX in your phone's settings.");
      const ok = await P.message(u, `📍 I'm here: https://maps.google.com/?q=${p.latitude.toFixed(5)},${p.longitude.toFixed(5)}`, "📍 Sent you their location"); say(ok ? `Sent to ${uname(u)}. That's one time only, I won't keep sharing it.` : "It didn't send. Try again when you're online.");
    });
  }
  const askPlace = u => () => ask(`Ask ${uname(u)} where they are?`, async () => { const ok = await P.message(u, "Where are you? To show me, open Titan and say: send my location."); say(ok ? `Asked ${uname(u)}.` : "It didn't send."); });
  async function whereIs(u) {
    const m = (await P.shared(u)).map(x => ({ at: x.at, m: LOC.exec(x.body) })).find(x => x.m); if (!m) return say(`${uname(u)} hasn't sent you a location. I only know what people choose to share.`, [{ t: "Ask them", go: askPlace(u) }]);
    const p = load("place", null), k = p ? far(p.lat, p.lon, +m.m[1], +m.m[2]) : 0;
    say(`${uname(u)} sent you their location ${ago(m.at)}.${k > 3 ? ` That's about ${Math.round(k)} kilometres from ${p.name || "you"}.` : ""}${Date.now() - m.at > 3600000 ? " They may have moved since." : ""}`, [{ t: "Open the map", go: () => go("https://maps.google.com/?q=" + m.m[1] + "," + m.m[2]) }, { t: "Ask again", alt: true, go: askPlace(u) }]);
  }

  // ---------- straight answers (Wikidata, the free fact database behind Wikipedia) ----------
  let lastFact = null; const factBtns = (x, t) => [{ t: "Source", alt: true, go: () => go(x.url) }, { t: "Ask Claude more", alt: true, go: toClaude(t) }];
  let topic = "";   // what we're talking about, so "how old is he?" works
  const PR = { capital: ["P36"], president: ["P35", "P6"], "prime minister": ["P6"], king: ["P35"], queen: ["P35"], leader: ["P35", "P6"], "head of state": ["P35"], mayor: ["P6"], ceo: ["P169"], boss: ["P169"], population: ["P1082"], currency: ["P38"], money: ["P38"], language: ["P37", "P407"], languages: ["P37"], area: ["P2046"], size: ["P2046"], height: ["P2048", "P2044"], length: ["P2043"], birthday: ["P569"], husband: ["P26"], wife: ["P26"], spouse: ["P26"], partner: ["P26", "P451"], author: ["P50"], writer: ["P50"], director: ["P57"], inventor: ["P61"], founder: ["P112"], creator: ["P170", "P112", "P178"], developer: ["P178"], owner: ["P127"], continent: ["P30"], depth: ["P4511"], father: ["P22"], mother: ["P25"], genre: ["P136"], nationality: ["P27"], anthem: ["P85"], publisher: ["P123"], singer: ["P175"], artist: ["P175", "P170"], manufacturer: ["P176"], coach: ["P286"], stadium: ["P115"], symbol: ["P246"] };
  function parseFact(t) {   // -> { of, props, kind, say }
    let m; const r = (of, props, say, kind) => ({ of: of.replace(/^(?:the|a|an)\s+/i, "").trim(), the: /^the\s/i.test(of) ? "the " : "", props, say, kind });
    if ((m = /^how old (?:is|was|are)\s+(.+)$/i.exec(t))) return r(m[1], ["P569", "P571"], null, "age");
    if ((m = /^how (tall|high) (?:is|was|are)\s+(.+)$/i.exec(t))) return r(m[2], ["P2048", "P2044"], (n, v) => `${n} is ${v} ${m[1].toLowerCase()}.`);
    if ((m = /^how (?:big|large) (?:is|was)\s+(.+)$/i.exec(t))) return r(m[1], ["P2046", "P1082"], (n, v, p) => p === "P1082" ? `${n} has ${v} people.` : `${n} covers ${v}.`);
    if ((m = /^how (long|wide|deep) (?:is|was)\s+(.+)$/i.exec(t))) return r(m[2], [{ long: "P2043", wide: "P2049", deep: "P4511" }[m[1].toLowerCase()]], (n, v) => `${n} is ${v} ${m[1].toLowerCase()}.`);
    if ((m = /^how many people (?:live|are there|are) in\s+(.+)$/i.exec(t))) return r(m[1], ["P1082"], (n, v) => `About ${v} people live in ${n}.`);
    if ((m = /^when (?:was|were|did)\s+(.+?)\s+(born|die|died|founded|made|created|released|come out|built|invented|published|start|started|open|opened)$/i.exec(t))) { const w = m[2].toLowerCase(), b = w === "born", d = /^die/.test(w); return r(m[1], b ? ["P569"] : d ? ["P570"] : /^(founded|built|start|open)/.test(w) ? ["P571", "P1619", "P580"] : ["P577", "P571", "P575", "P1619", "P580"], (n, v) => b ? `${n} was born on ${v}.` : d ? `${n} died on ${v}.` : `${n} ${{ founded: "was founded", made: "was made", created: "was created", built: "was built", invented: "was invented", published: "was published" }[w] || "came out"} ${/^\d+ [A-Z]/.test(v) ? "on" : "in"} ${v}.`); }
    if ((m = /^where (?:was|were)\s+(.+?)\s+born$/i.exec(t))) return r(m[1], ["P19"], (n, v) => `${n} was born in ${v}.`);
    if ((m = /^where (?:is|are)\s+(.+?)\s+from$/i.exec(t))) return r(m[1], ["P27", "P495", "P17"], (n, v) => `${n} is from ${v}.`);
    if ((m = /^who (wrote|directed|invented|founded|made|created|developed|sang|sings|owns|painted|discovered|runs|leads)\s+(.+)$/i.exec(t))) { const w = m[1].toLowerCase(); return r(m[2], { wrote: ["P50", "P676", "P58"], directed: ["P57"], invented: ["P61"], founded: ["P112"], made: ["P178", "P176", "P170", "P112"], created: ["P170", "P112", "P178", "P50"], developed: ["P178", "P61"], sang: ["P175"], sings: ["P175"], owns: ["P127"], painted: ["P170"], discovered: ["P61"], runs: ["P169", "P6", "P35"], leads: ["P35", "P6", "P169"] }[w], (n, v) => `${v} ${w} ${n}.`); }
    if ((m = /^who is\s+(.+?)\s+married to$/i.exec(t))) return r(m[1], ["P26"], (n, v) => `${n} is married to ${v}.`);
    if ((m = /^what (?:language|languages) (?:do (?:they|people) speak|is spoken|are spoken) in\s+(.+)$/i.exec(t))) return r(m[1], ["P37"], (n, v) => `In ${n} they speak ${v}.`);
    if ((m = /^what (?:currency|money) (?:does|do)\s+(.+?)\s+use$/i.exec(t)) || (m = /^what (?:currency|money) (?:is used|do they use) in\s+(.+)$/i.exec(t))) return r(m[1], ["P38"], (n, v) => `${n} uses the ${v}.`);
    if ((m = /^(?:what|which) continent is\s+(.+?)\s+(?:in|on)$/i.exec(t))) return r(m[1], ["P30"], (n, v) => `${n} is in ${v}.`);
    const K = Object.keys(PR).join("|");
    if ((m = new RegExp(`^(?:(?:who|what)(?:'s|\\s+(?:is|are|was))\\s+|tell me |name )?(?:the\\s+)?(?:current\\s+)?(${K})\\s+(?:of|for|in)\\s+(.+)$`, "i").exec(t)) || (m = new RegExp(`^(?:(?:who|what|when)(?:'s|\\s+(?:is|are|was))\\s+)(.+?)(?:'s?)?\\s+(${K})$`, "i").exec(t)) && (m = [m[0], m[2], m[1]])) { const k = m[1].toLowerCase(); return r(m[2], PR[k], (n, v) => `The ${k === "ceo" ? "CEO" : k} of ${n} is ${v}.`); }
    return null;
  }
  const WD = q => json("https://www.wikidata.org/w/api.php?format=json&origin=*&" + q);
  const MONTHS = "January February March April May June July August September October November December".split(" ");
  function wdDate(v) { const m = /^([+-])0*(\d+)-(\d\d)-(\d\d)/.exec(v.time), bc = m[1] === "-" ? " BC" : ""; return v.precision >= 11 ? `${+m[4]} ${MONTHS[m[3] - 1]} ${m[2]}${bc}` : v.precision === 10 ? `${MONTHS[m[3] - 1]} ${m[2]}${bc}` : `${m[2]}${bc}`; }
  function live(cs, p) {   // the statement that's true now
    cs = cs.filter(c => c.rank !== "deprecated" && c.mainsnak && c.mainsnak.datavalue); const now = cs.filter(c => !(c.qualifiers && c.qualifiers.P582)); if (now.length) cs = now; else if (["P35", "P6", "P169", "P26", "P286"].includes(p)) return [];
    const top = cs.filter(c => c.rank === "preferred"); if (top.length) cs = top;
    const when = c => { const q = c.qualifiers && (c.qualifiers.P585 || c.qualifiers.P580); return q && q[0].datavalue ? q[0].datavalue.value.time : ""; };
    if (["P1082", "P35", "P6", "P169", "P2048", "P2044", "P2046", "P2043", "P569", "P570", "P571", "P577", "P26"].includes(p)) { cs = cs.slice().sort((a, b) => p === "P577" ? 0 : when(b).localeCompare(when(a))); if (p === "P577") cs.sort((a, b) => a.mainsnak.datavalue.value.time.localeCompare(b.mainsnak.datavalue.value.time)); return cs.slice(0, 1); }
    return cs.slice(0, 3);
  }
  const lbl = x => { const l = (x && x.labels) || {}; return (l.en || l.mul || {}).value || ""; };
  async function answer(f) {
    if (/^(it|he|she|they|him|her|them|his|its|their|there|that|this|this one|that one)$/i.test(f.of)) { if (!topic) return null; f.of = topic; }
    const s = await WD("action=wbsearchentities&language=en&uselang=en&type=item&limit=6&search=" + encodeURIComponent(f.of)); const ids = (s.search || []).map(x => x.id); if (!ids.length) return null;
    const e = (await WD("action=wbgetentities&props=claims%7Clabels%7Csitelinks&languages=en%7Cmul&ids=" + ids.join("%7C"))).entities;
    // the best-known thing with that name first (the 1997 Titanic film before the 1953 one)
    const fame = id => Object.keys((e[id] && e[id].sitelinks) || {}).length; ids.sort((a, b) => fame(b) - fame(a));
    for (const p of f.props) for (const id of ids) {
      const it = e[id], cs = it && it.claims && it.claims[p] ? live(it.claims[p], p) : []; if (!cs.length) continue;
      const name = lbl(it) || cap(f.of), said2 = (f.the && !/^the /i.test(name) ? "the " : "") + name, vs = cs.map(c => c.mainsnak.datavalue), need = new Set();
      vs.forEach(v => { if (v.type === "wikibase-entityid") need.add(v.value.id); if (v.type === "quantity" && v.value.unit !== "1") need.add(v.value.unit.split("/").pop()); });
      const lab = need.size ? (await WD("action=wbgetentities&props=labels%7Cclaims&languages=en%7Cmul&ids=" + [...need].join("%7C"))).entities : {}, L = i => { const x = lbl(lab[i]); if (p !== "P19" || !/hospital|clinic|maternity/i.test(x)) return x; const c = lab[i].claims && lab[i].claims.P131, q = c && c[0].mainsnak.datavalue; near = q ? q.value.id : ""; return x; }; let near = "";
      const out = vs.map(v => { if (v.type === "wikibase-entityid") return L(v.value.id); if (v.type === "time") return wdDate(v.value); if (v.type === "quantity") { const n = +v.value.amount, u = v.value.unit === "1" ? "" : L(v.value.unit.split("/").pop()); return `${n >= 1e6 && !u ? `${+(n / 1e6).toFixed(1)} million` : n.toLocaleString("en-US", { maximumFractionDigits: 2 })}${u ? " " + (/s$|foot|feet/.test(u) || Math.abs(n) === 1 ? u : u.replace(/^(square |cubic )?(\w+)$/, "$1$2s")) : ""}`; } return typeof v.value === "string" ? v.value : v.value.text || ""; }).filter(Boolean);
      if (near) { const c = lbl((await WD("action=wbgetentities&props=labels&languages=en%7Cmul&ids=" + near)).entities[near]); if (c) out[0] = c; }   // the town, not the hospital
      if (!out.length) continue; topic = name; const one = out.length > 1 ? out.slice(0, -1).join(", ") + " and " + out[out.length - 1] : out[0], url = "https://www.wikidata.org/wiki/" + id;
      if (f.kind === "age") {
        const b = vs[0].value, dead = it.claims.P570 ? live(it.claims.P570, "P570")[0] : null, Y = x => +/^[+-]0*(\d+)/.exec(x.time)[1], md = x => x.precision >= 11 ? x.time.slice(6 + (x.time.length - 21), 11 + (x.time.length - 21)) : "";
        const n = new Date(), end = dead ? dead.mainsnak.datavalue.value : { time: `+${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}T00:00:00Z`, precision: 11 }, age = Y(end) - Y(b) - (md(b) && md(end) && md(end) < md(b) ? 1 : 0), about = b.precision < 11 || end.precision < 11 ? "about " : "";
        return { text: dead ? `${name} died on ${wdDate(end)}, aged ${about}${age}.` : `${name} is ${about}${age} years old.`, url };
      }
      return { text: cap(f.say(said2, one, p, vs[0].value)), url };
    }
    return null;
  }

  // ---------- small everyday answers ----------
  const CONV = [[/^(?:kms?|kilomet(?:er|re)s?)$/, "miles", /^mi(?:les?)?$/, "kilometres", .621371], [/^(?:kgs?|kilos?|kilograms?)$/, "pounds", /^(?:lbs?|pounds?)$/, "kilograms", 2.204623], [/^(?:cms?|centimet(?:er|re)s?)$/, "inches", /^(?:in|inch|inches)$/, "centimetres", .393701], [/^(?:m|met(?:er|re)s?)$/, "feet", /^(?:ft|foot|feet)$/, "metres", 3.28084], [/^(?:l|lit(?:er|re)s?)$/, "US gallons", /^gallons?$/, "litres", .264172]];
  function convert(t) {
    let m = /^(?:what(?:'s| is)|convert|how much is)?\s*(-?\d+(?:\.\d+)?)\s*(?:degrees?\s*)?([a-z]+)\s+(?:in|to|into)\s+([a-z ]+)$/i.exec(t);
    if (!m) { const h = /^how many\s+([a-z]+)\s+(?:is|are)\s+(?:there\s+)?(?:in\s+)?(-?\d+(?:\.\d+)?|an?)\s*([a-z]+)$/i.exec(t) || /^how many\s+([a-z]+)\s+in\s+(-?\d+(?:\.\d+)?|an?)\s*([a-z]+)$/i.exec(t); if (h) m = [0, isNaN(h[2]) ? 1 : h[2], h[3], h[1]]; }
    if (!m || !m[3]) return null;
    const n = +m[1], u = m[2].toLowerCase(), f = x => (+x.toFixed(2)).toLocaleString("en-US");
    if (/^(c|celsius|centigrade)$/.test(u) && /^f/i.test(m[3])) return `${f(n * 9 / 5 + 32)} degrees Fahrenheit.`; if (/^(f|fahrenheit)$/.test(u) && /^c/i.test(m[3])) return `${f((n - 32) * 5 / 9)} degrees Celsius.`;
    const to = m[3].toLowerCase().trim(); for (const [a, an, b, bn, k] of CONV) { if (a.test(u) && b.test(to)) return `${f(n * k)} ${an}.`; if (b.test(u) && a.test(to)) return `${f(n / k)} ${bn}.`; } return null;
  }
  async function timeIn(city) { const j = await json("https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(city)), r = j.results && j.results[0]; return r && r.timezone ? `It's ${new Date().toLocaleString("en-GB", { timeZone: r.timezone, weekday: "long", hour: "numeric", minute: "2-digit", hour12: true })} in ${r.name}.` : null; }
  async function define(w) { try { const j = await json("https://en.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(w.toLowerCase())), a = (j.en || [])[0], d = a && a.definitions.map(x => x.definition.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/g, "").replace(/\s+/g, " ").replace(/^\s*Senses relating to [^.]*\.\s*/, "").split(";")[0].trim()).find(x => x.length > 5); return d ? `${cap(w)}, ${a.partOfSpeech.toLowerCase()}: ${d}` : null; } catch (e) { return null; } }

  // ---------- Titan asks you: quizzes and questions ----------
  const QUIZ = [["What's the biggest planet in the solar system?", ["jupiter"]], ["How many legs does a spider have?", ["8", "eight"]], ["What's the capital of Japan?", ["tokyo"]], ["What gas do plants take in from the air?", ["carbon dioxide", "co2"]], ["How many sides does a hexagon have?", ["6", "six"]], ["Which is the largest ocean?", ["pacific"]], ["What's 9 times 7?", ["63", "sixty three"]], ["What's the hardest natural material?", ["diamond"]], ["Which country has the Eiffel Tower?", ["france"]], ["What do bees make?", ["honey"]], ["What's the chemical symbol for gold?", ["au", "a u"]], ["How many minutes are in two hours?", ["120", "one hundred twenty", "one hundred and twenty"]], ["Which planet is called the red planet?", ["mars"]], ["What's the capital of Malaysia?", ["kuala lumpur", "kl"]], ["What's the tallest animal?", ["giraffe"]], ["How many bones does an adult human have?", ["206", "two hundred and six", "two hundred six"]], ["What's the square root of 144?", ["12", "twelve"]], ["Which metal is liquid at room temperature?", ["mercury"]], ["Who wrote Romeo and Juliet?", ["shakespeare", "william shakespeare"]], ["What's frozen water called?", ["ice"]], ["Which country is shaped like a boot?", ["italy"]], ["How many players from one football team start on the pitch?", ["11", "eleven"]], ["What's the fastest land animal?", ["cheetah"]], ["What's the longest bone in your body?", ["femur", "thigh bone", "thigh"]], ["Which is the smallest prime number?", ["2", "two"]], ["What force pulls things to the ground?", ["gravity"]], ["What's the capital of Australia?", ["canberra"]], ["How many strings does a normal guitar have?", ["6", "six"]], ["What do you call a baby kangaroo?", ["joey"]], ["Which Dig to the Vault depth has the golden Vault?", ["500", "500m", "500 metres", "five hundred"]]];
  function quiz(n = 0, right = 0, left = null) {
    left = left || QUIZ.slice().sort(() => Math.random() - .5).slice(0, 5); const [q, a] = left[n];
    return need(`${n ? "" : "Five questions. Say stop to quit. "}Question ${n + 1}. ${q}`, r => {
      const g = norm(r).replace(/^(is it|it s|its|i think|the|a|an|um|uh)\s+/g, ""), ok = a.some(x => norm(x) === g || (x.length > 2 && ` ${g} `.includes(` ${norm(x)} `)) || (x.length > 4 && sim(x, g) >= .75)), pts = right + (ok ? 1 : 0), told = ok ? pick(["Correct.", "That's right.", "Yes."]) : `Not quite. It's ${cap(a[0])}.`;
      if (n < 4) { nextLead = told + " "; return quiz(n + 1, pts, left); }
      return yesNo(`${told} You got ${pts} out of 5. ${pts > 3 ? "Impressive." : pts > 1 ? "Not bad." : "We'll call that a warm-up."} Another round?`, () => quiz());
    });
  }
  function askMe() {
    const Q = []; if (!load("place", null)) Q.push(["What city are you in? I'll use it for the weather.", r => run(`my city is ${r.replace(/^(i'm in|i am in|i live in|it's|in)\s+/i, "")}`)]);
    if (allowed()) Q.push(["What should Claude build for DREX next?", r => /^(nothing|i don't know|not sure|no)/i.test(r) ? say("Fair enough. Tell me when you think of something.") : run("ask claude to add " + r.replace(/^(to )?(add|build|make)\s+/i, "").replace(/^maybe\s+/i, ""))]);
    Q.push(["Is there anything you don't want to forget today?", r => /^(no|nope|nothing|not really)/i.test(r) ? say("Then you're free. Want a game? Just say play, and a name.") : need(`When should I remind you: ${r}?`, w => run(`remind me to ${r.replace(/^(yes|yeah),?\s*/i, "").replace(/^to\s+/i, "")} ${/\d|hour|minute/.test(w) && !/^(in|at)\b/i.test(w) ? (/min|hour|sec/i.test(w) ? "in " : "at ") : ""}${w}`))]);
    Q.push(["Want to test yourself with a quick quiz?", r => /^(yes|yeah|yep|sure|ok|okay|go)/i.test(r) ? quiz() : say("Maybe later.")]);
    const q = pick(Q); return need(q[0], q[1]);
  }

  function systems() {   // only says what it has really checked
    const net = navigator.onLine !== false, out = [], bad = [];
    (net ? out : bad).push(net ? "Internet connected" : "no internet"); (signedIn() ? out : bad).push(signedIn() ? "Account signed in" : "you're not logged in to DREX");
    (SR ? out : bad).push(SR ? (load("micok", false) ? "Microphone ready" : "Microphone waiting for you to allow it") : "this browser can't listen"); out.push(ownVoice() ? "Voice loaded" : "Using your phone's voice");
    const a = alarms().filter(x => x.at > Date.now()).length; if (a) out.push(`${a} ${a > 1 ? "timers or reminders" : "timer or reminder"} running`);
    say(`${bad.length ? "Systems check. " : "All systems online. "}${out.join(". ")}.${bad.length ? ` Attention: ${bad.join(", and ")}.` : ""}`);
  }
  async function brief() {
    const h = new Date().getHours(), m = mine(), out = [`${h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"}${m ? ", " + m : ""}. It's ${clock(Date.now())}, ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.`];
    if (load("place", null)) try { const w = await weather(); if (w) out.push(w); } catch (e) {}
    const acts = [];
    if (signedIn()) {
      const n = Cloud.unread || 0; out.push(n ? `You have ${n} unread message${n > 1 ? "s" : ""}.` : "No new messages."); if (n) acts.push({ t: "Read messages", go: () => P.app("msg") });
      const on = P.online(); if (on.length) out.push(`${on.slice(0, 3).map(uname).join(", ")}${on.length > 3 ? ` and ${on.length - 3} more` : ""} ${on.length > 1 ? "are" : "is"} online.`);
    }
    if (allowed()) try {
      const [w, g] = await Promise.all([changes().catch(() => []), stats().catch(() => null)]), d = w.filter(c => Date.now() - c.at < 86400000);
      if (d.length) { out.push(`Claude made ${d.length} update${d.length > 1 ? "s" : ""} to DREX in the last day.`); acts.push({ t: "Claude's updates", alt: true, go: claudeWork }); }
      if (g) { const v = g.games.reduce((a, x) => a + x.visits, 0), on = g.games.reduce((a, x) => a + x.playing, 0); out.push(`Your Roblox games have ${big(v)} visits${on ? `, with ${on} playing` : ""}.`); }
    } catch (e) {}
    const a = alarms().filter(x => x.at > Date.now()).sort((x, y) => x.at - y.at); if (a.length) out.push(`Next up at ${clock(a[0].at)}: ${a[0].what || "your timer"}.`);
    if (!acts.length && !a.length) out.push("Nothing needs you.");
    say(out.join(" "), acts);
  }
  const HELP = "I can call or message people on DREX, open any app or game, set timers and reminders, keep notes, check the weather, do sums and look things up. Say build, and what you want: I'll get the details, hand it to Claude to code for the DREX app or Roblox, and tell you when it's done. Say let's chat and I'll keep the conversation going. I can also give you ideas, tell you how the Roblox games are doing, and send your location to a friend. You can ask me facts, like how tall is Mount Everest, and follow up with more. Or say: quiz me.";
  const FACTS = ["An octopus has three hearts.", "Honey found in ancient Egyptian tombs was still safe to eat.", "A day on Venus is longer than its year.", "Bananas are berries, but strawberries aren't.", "Sharks were around before trees.", "Wombat poo is shaped like cubes.", "Sound travels about four times faster in water than in air.", "The Eiffel Tower gets a little taller in summer, because warm iron expands."];
  const JOKES = ["I told my computer I needed a break. It said: no problem, I'll go to sleep.", "Why did the skeleton stay out of the vault? He had no body to go with.", "Why was the pickaxe so tired? It worked itself into the ground.", "I'd tell you a joke about lag, but you might not get it for a while.", "Why don't wizards use lifts? They prefer to take the spell-evator."];

  const CRISIS = /\b(kill(ing)? myself|suicid(e|al)|end (my|it all) ?life|want to die|wanna die|don t want to (live|be alive)|hurt(ing)? myself|harm(ing)? myself|self harm|cut(ting)? myself)\b/;
  // ---------- understanding what you said ----------
  async function run(raw) {
    const lastSaid = said; let t = raw.replace(/[’‘]/g, "'").replace(/^(?:hey |ok |okay )?titan[ ,.!]*/i, "").replace(/^(?:please|can you|could you|will you|would you|i want you to|i want to|i'd like to|let's)\s+/i, "").replace(/[.?!]+$/, "").trim(); const n = norm(t); let m;
    if (!pending && (m = /^let\s+([\p{L}'-]+)\s+know\s+(?:that\s+)?(.+)$/iu.exec(t)) && !/^(me|us|him|her|them|you)$/i.test(m[1])) return run0(`message ${m[1]} ${m[2]}`);
    if (CRISIS.test(n)) {
      pending = null; chatting = null; batch = null; return say("I'm really glad you said that. I'm only an app, so please tell someone you trust right now, like family, a friend or a teacher. If you might be in danger, call your local emergency number.", [{ t: "Find someone to talk to", go: () => go("https://findahelpline.com/") }, { t: "Message someone", alt: true, go: () => P.app("msg") }]);
    }
    if (/^(?:(?:get|give|download|install|turn on|show me|open)\s+)?(?:your\s+|the\s+|titan s\s+|you a\s+|you an\s+)?(?:ai )?brain$/.test(n)) return brainMenu();
    if (!(pending && pending.free) && (m = SENDIT.exec(t))) { pending = null; const w = (m[1] || "").trim(); return sendKept(w && !VAGUE.test(w) ? w : ""); }
    if (/^(clear|forget|delete|scrap) (what i said|that list|the list|everything i said|it all)( for claude)?$/.test(n)) { kept = []; idea = lastBit = null; return say("Cleared."); }
    lastBit = { t, at: Date.now() };
    if (pending && pending.idea && /^(make it|build it) (?!now|please|for me|happen)\S/.test(n)) pending = null;   // a change to the idea, not a yes
    if (pending) { if (pending.free && !/^(no|don t|do not|not)\b/.test(n)) { if (/\b(free|my pc|the pc|computer)\b/.test(n)) return pending.free(); if (/\b(claude|cloud|clawed|claud)\b/.test(n)) return pending.claude(); } if (pending.next && /^(stop|never mind|cancel|that s (all|it|enough)|enough|done|no more|end)\b/.test(n)) { pending = null; return say("Okay."); } if (pending.save && /^(save|keep|later|maybe later|remember)\b/.test(n)) return pending.save(); if (/^(next|another|skip|pass|what s next|what else|something else)\b/.test(n)) return pending.no(); if (/^(yes|yeah|yep|yup|sure|start|build|make it|fix it|do it|send it|send|call|ok|okay|go ahead|confirm)\b/.test(n)) return pending.yes(); if (/^(no|nope|nah|cancel|stop|don t|do not|never mind)\b/.test(n)) return pending.no(); pending = null; }
    if (chatting && /^(stop|stop (chatting|talking)|bye|goodbye|enough|that s (all|enough)|i m done|quiet|be quiet)\b/.test(n)) return endChat("Okay.");
    if (!batch && !busy) { const l = steps(t); if (l) return runSteps(l); }
    if (allowed() && /^(?:how (?:are|is|s) (?:my|the) (?:coding )?jobs?(?: (?:going|doing))?|(?:my|show(?: me)?(?: my)?|check(?: my| the)?) (?:coding )?jobs?|(?:coding )?jobs?(?: status)?|is (?:it|my job|the job) (?:done|ready|finished)(?: yet)?|what are you (?:working on|building|coding))$/.test(n)) return jobReport();
    if (/^(?:(?:set up|setup|open|show|turn on|turn off|connect)\s+)?(?:the )?git ?hub(?: (?:coding|setup|settings|key))?$|^(?:code|coding) on git ?hub$/.test(n)) return ghMenu();
    if (allowed() && /^(?:build|make|code|create)(?: me)?(?: something| a game| an app)?$/.test(n)) return need("What should we build?", a => planJob(JOB.test(a) ? a : "Build " + a));
    if (!n || /^(hello|hi|hey|yo|sup|good (morning|afternoon|evening))$/.test(n)) return /good/.test(n) ? brief() : say(pick([`I'm here${mine() ? ", " + mine() : ""}. What do you need?`, "All systems online. Go ahead.", "Listening. What's the job?"]));
    if (/^(stop|be quiet|shut up|quiet|cancel|never mind|nothing)$/.test(n)) { hush(); set("idle"); return line(cool("Okay.")); }
    if (/^(brief me|give me (a|my) (brief|briefing|update|report)|(briefing|update|status|report|daily brief)$|what did i miss|what s (new|up|going on)|catch me up)/.test(n)) return brief();
    if (/^(?:(?:turn on|use|start|open|show me|show)\s+)?(?:the |my |your )?hand signs?(?: on)?$|^(?:watch|look at|see) my hands?$/.test(n)) { if (gone) { open(); return void setTimeout(() => handSigns(true), 900); } return signs ? say("I'm already watching your hand.") : handSigns(true); }
    if (/^(?:turn off|stop)\s+(?:the |my )?hand signs?$|^hand signs? off$|^stop (?:watching|looking)(?: at)?(?: me| my hands?)?$/.test(n)) return signs ? handSigns(false) : say("Hand signs are off.");
    if (/^(help|what can you do|what do you do|commands)/.test(n)) return say(HELP);
    if (/^(who are you|what are you|what s your name|introduce yourself)/.test(n)) return say("I'm Titan. I live in this phone, and I run errands for you on DREX.");
    if (/are you (an? )?(ai|real|human|robot|alive|ultron|jarvis)/.test(n)) return say(TB && TB.have() ? "I'm an AI, a small one that runs on this phone. Not a person, and I can get things wrong." : "I'm a program built for DREX. Not a person, and no plans to take over the world.");
    if (/^(systems? (check|status|report)|(run|do) (a )?(systems? check|diagnostics?)|diagnostics?|are you online|all systems online)$/.test(n)) return systems();
    if (/^(copy( that)?|roger( that)?|10 4|ten four|affirmative|understood)$/.test(n)) return say(pick(["Standing by.", `Ready when you are${you()}.`]));
    if (/^(power down|shut down|go to sleep|log off|over and out|that s all|dismissed)$/.test(n)) return run("bye");
    if (/^(thanks|thank you|cheers|nice|good job|well done)/.test(n)) return say(pick(["Anytime.", "That's what I'm here for.", "Easy."]));

    // Claude, the games and locations come before calls and messages, because "tell Claude to…" also sounds like a message
    const C = "(?:claude|cloud|clawed|claud)";
    if (new RegExp(`^(show|open|see|read|list)?( me)?( my| the)? ?(${C} )?(chats|chat history|conversations|sessions)( with ${C})?$`).test(n) && !/messages/.test(n) && (n.includes("cl") || /history|conversations|sessions|my chats|show/.test(n))) return chats();
    if (new RegExp(`(what|show|list|any).*(${C}).*(do|did|done|doing|change|changes|updates|work|made|build|built)`).test(n) || new RegExp(`^${C}s? (updates|work|changes)$`).test(n) || /^what (changed|s changed|is changed)/.test(n)) return claudeWork();
    if ((m = new RegExp(`^(?:ask|tell|get|have|let|message)\\s+${C}\\s*(?:to|about|if|that|,)?\\s+(.+)$`, "i").exec(t)) || (m = new RegExp(`^${C}[ ,]+(.+)$`, "i").exec(t))) {
      const q = m[1], job = JOB.test(q); idea = null; if (job && allowed()) return planJob(q); keep(q);
      return say(`Tap to ask Claude: “${cap(q)}”.`, [{ t: "Ask Claude", go: toClaude(q) }]);
    }
    if (allowed() && (m = /^(?:code|build|program|develop)\s+(?:me\s+)?(.{4,})$/i.exec(t))) return planJob("Build " + m[1]);
    if (allowed() && /^(call me|ring me|give me a call)( now)?$|^(call|ring) me about (my |the )?(games?|insta(gram)?|games? and insta(gram)?)$/.test(n)) { say("Okay, calling you now."); const k = await getNews(true); return setTimeout(() => { hush(); stopMic(); if (!ringing) ringNews(k); }, 1800); }
    if (allowed() && /^(any|are there any|what are the|is there a|what s the|got any)( new)? (problems?|issues?|news|alerts?)$|^what s wrong|^(anything|is anything) (wrong|new)/.test(n)) { const k = await getNews(true); return talkNews(k, true); }
    if (allowed() && ((/\b(videos?|shorts|reels?|clips)\b/.test(n) && /\b(how many|left|remaining|more|queue|waiting|ready|produced|run out|last)\b/.test(n)) && !/^(remember|note|remind|message|text|tell|call|send|play|search)/.test(n))) {
      if (/^(make|create|produce)/.test(n)) { const a = /vault|roblox|game/.test(n) ? ["vaultbreakersroblox"] : /car|evo|ferrell/.test(n) ? ["ferrelldremian"] : ["vaultbreakersroblox", "ferrelldremian"]; return say("Copy that. Tap to open Claude, then press send.", a.map((x, i) => moreBtn(x, i > 0))); }
      return videoReport();
    }
    if (allowed() && (m = /^(?:call|ring) me (?:every ?day|daily|each day)(?: (?:at|around))? ?(.*)$/i.exec(t) || /^(?:call|ring) me (?:at|around) (.+?) (?:every ?day|daily|each day)$/i.exec(t))) {
      const at = m[1] ? clockTime("at " + m[1].replace(/^(at|around)\s+/i, "")) : callToday(); if (!at) return say("I didn't catch the time. Try: call me every day at 12 45 pm.");
      const d = new Date(at); save("callat", `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`); save("ringme", true); return say(`Okay, I'll call you every day at ${sayTime()}. Keep DREX open, or I'll ring when you next open it.`);
    }
    if (allowed() && /^(when (do|will|are) you (call|calling|ring)( me)?|what time (do|will) you (call|ring)( me)?)$/.test(n)) return say(load("ringme", owner()) ? `Every day at ${sayTime()}. If DREX is closed, I ring when you next open it.` : "Your daily call is off. Say: call me every day at 12 45 pm.");
    if (allowed() && /^(show |what are |open |read )?(me )?my (saved )?ideas$|^saved ideas$/.test(n)) return myIdeas();
    if (allowed() && !/^(i have |i ve got |got )?no idea/.test(n) && /\b(ideas?|inspire me|what should (we|i) (add|make|build)|what to (add|make|build)( next)?)\b/.test(n) && !/^(remember|note|remind|message|text|tell|call|send)/.test(n)) {
      const m2 = /\b(?:for|to|about)\s+(?:the |my )?(.+)$/.exec(n), about = m2 && m2[1].replace(/\b(please|now|today|next|new)\b/g, "").trim(), g = m2 && best(m2[1], ["Dig to the Vault", "Vaultbreakers", "Battles", "FD's Game", "Skyhook", "Magnet for Robots", "DREX", "Instagram"].map(name => ({ name })), x => [x.name]), f = await ideaFile(), a = pickIdeas(f, g && g.s >= .6 ? norm(g.x.name) : "");
      if (g && g.s < .6 && about && !/^(me|us|it|this|that|roblox|(a |some |any |new )?(roblox )?(games?|apps?|reels?|videos?|things?|something)|claude( to .*)?|(add|make|build|do)( .*)?)$/.test(about)) return say(`I don't have my own ideas for ${about} yet, but Claude can think of some.`, [{ t: "Get ideas from Claude", go: toClaude(`Give me 5 fresh ideas for ${about}. Keep each one to two sentences, and tell me which you'd do first and why`) }, { t: "Any idea", alt: true, go: () => hear("give me an idea") }]);
      if (!f) return say("I can't reach my ideas right now. Check your internet."); return a.length ? tellIdea({ n: [], ideas: a }) : say("I'm out of new ideas for that one. Claude can think of more.", [{ t: "Get ideas from Claude", go: toClaude(`Give me 5 fresh ideas for ${about || "my Roblox games and the DREX app"}. Keep each one to two sentences, and tell me which you'd do first and why`) }, { t: "Any game", alt: true, go: () => hear("give me an idea") }]);
    }
    if (allowed() && /\b(insta|instagram|reels?|followers)\b/.test(n) && /how|my|stats|views|doing|report|check|numbers/.test(n)) return instaReport();
    if (/^(how are|how s|how is|show( me)?|what are|tell me about|check|list)( all)? (my|the|our|drex s)( own)?( roblox)? games?( doing| going| stats)?$/.test(n) || /(roblox|game) (stats|numbers|visits)|how many (visits|players|people are playing)/.test(n) && !/ does | for | on /.test(n)) return games();
    if ((m = /^(?:how(?:'s| is| many (?:visits|players) (?:does|for))|codes? for|what(?:'s| is| are) the codes? for|tell me about|(?:stats|visits|numbers) (?:for|on))\s+(.+?)(?:\s+(?:doing|going|have|has))?$/i.exec(t))) { const g = best(m[1], P.games(), x => [x.name]); if (g && g.s >= .72) return games(m[1]); }
    if ((m = /^(?:send|share|give)\s+(?:my|our)\s+location(?:\s+(?:to|with)\s+(.+))?$/i.exec(t)) || (m = /^(?:send|tell|show)\s+(.+?)\s+(?:my location|where i am)$/i.exec(t))) {
      if (!signedIn()) return say("Log in to DREX first."); if (!m[1]) return need("Who should I send it to?", r => run("send my location to " + r.replace(/^to\s+/i, "")));
      const b = best(m[1], await people(), userNames); if (!b || b.s < .7) return say(`I can't find ${m[1]} on DREX.`); return sendPlace(b.x);
    }
    if (/^where (is|are) (everyone|everybody|people|my friends|all)/.test(n) || /locations? of (people|everyone|my friends)/.test(n)) {
      if (!signedIn()) return say("Log in to DREX first."); const seen = new Map(); (await P.shared()).forEach(x => { if (LOC.test(x.body) && !seen.has(x.from)) seen.set(x.from, x); });
      const all = await people(), r = [...seen.values()].map(x => ({ x, u: all.find(u => u.id === x.from) })).filter(q => q.u);
      return say(r.length ? `${r.length} ${r.length > 1 ? "people have" : "person has"} sent you their location.` : "Nobody has sent you their location yet. I only know what people choose to share with you.", [], r.map(q => ({ t: uname(q.u), s: "Sent " + ago(q.x.at), go: () => whereIs(q.u) })));
    }
    if (signedIn() && (m = /^(?:where(?:'s| is)|find|locate)\s+(.+)$/i.exec(t))) { const b = best(m[1], await people(), userNames); if (b && b.s >= .82) return whereIs(b.x); }

    // undo: the voice before, or the whole app's version before
    if (VT && /^(?:go back to|(?:change|switch)(?: back)? to|use|bring back|give me|back to)?\s*(?:the |your |my )?(?:(?:old|last|previous) voice|voice (?:from )?before)$/.test(n)) { voiceBack(); return say(have() ? HELLO() : `Set to ${beforeNow()}. Download that voice to hear it.`, have() ? [] : [{ t: "Get voices", go: pickVoice }]); }
    if (/^(?:(?:go|change|switch)(?: back)?(?: to)?|back to|undo|use|open|bring back|give me)?\s*(?:the |my |an? )?(?:(?:old|older|last|previous) (?:version|update)|(?:version|update) before)$|^undo (?:the |that |this )?(?:last |new )?update$/.test(n)) return oldApp();
    if (/^(?:go (?:back )?to|get|use|open|back to|switch to|update to)\s*(?:the )?(?:newest|latest|new) (?:version|update)$|^update (?:drex|the app|yourself)$/.test(n)) { say("Copy that. Getting the newest version."); return void setTimeout(() => Versions.latest(), 1600); }

    // changing the voice by asking
    if (VT && (m = /^(?:use|be|talk like|sound like|speak like|switch to|change to|change (?:your |the )?voice to|use the)\s+(?:a |an |the )?(.+?)(?:\s+voice)?$/i.exec(t) || /^([a-z ]+?) voice$/i.exec(t))) {
      const q = norm(m[1]), v = VT.VOICES.find(x => norm(x.n) === q) || VT.VOICES.find(x => ` ${norm(x.d)} `.includes(` ${q} `)), k = VT.TYPES.find(x => norm(x[1]) === q || x[0] === q);
      if (v || k) { remember(); if (v) { save("who", v.id); save("phone", false); } if (k) save("type", k[0]); return say(have() ? HELLO() : "Set. Download that voice to hear it.", have() ? [] : [{ t: "Get voices", go: pickVoice }]); }
    }
    if ((m = /^(?:talk|speak|go) (slower|faster|normally|normal speed|slow|fast)$/i.exec(t))) { save("pace", /slow/i.test(m[1]) ? "slow" : /fast/i.test(m[1]) ? "fast" : "normal"); return say("How's this?"); }
    if ((m = /^call me (sir|ma'am|madam|boss|captain|by my name|my name)$/i.exec(t))) { save("callme", /name/i.test(m[1]) ? "name" : m[1].toLowerCase().replace("madam", "ma'am")); return say(`As you wish${mine() ? ", " + mine() : ""}.`); }

    // Titan's own questions
    if (/^(quiz|quiz me|give me a quiz|start a quiz|test me|trivia|play trivia|ask me (some )?(questions|trivia)|play a quiz)$/.test(n)) return quiz();
    if (/^(ask me (something|a question|anything)|i m bored|bored)$/.test(n)) return askMe();
    if (/^(talk to me|(let s|can we) (talk|chat)|chat|keep talking|start a conversation|talk (by|to) yourself)( with me)?$/.test(n)) return startChat();
    if (/^(call|phone|ring|video call)( someone| somebody)?$/.test(n)) return need("Who should I call?", r => run("call " + r));
    if (/^(message|text|send a (message|text))( someone| somebody)?$/.test(n)) return need("Who's it for?", r => run("message " + r.replace(/^to\s+/i, "")));
    if (/^(play|open|start)( a| some)?( game| games| something)?$/.test(n)) return need("Which one? Trio, Skull and Dig are good.", r => run("play " + r.replace(/^(play|open)\s+/i, "")), [{ t: "See all games", go: () => P.app("arcade") }]);
    if (/^how (are|r) (you|u)|^how s it going|^you okay/.test(n)) return need(pick(["Running smoothly. How about you?", "All systems fine. How are you doing?"]), r => /bad|sad|tired|not (good|great|ok)|awful|terrible|sick|stress|upset|lonely/i.test(r) ? say("I'm sorry it's a rough one. Talking to someone you trust can help. I can call or message someone for you.") : say(pick(["Good to hear.", "Glad to hear it.", "Nice. What's next?"])));
    if (/^how old are you|when were you (made|born|built)/.test(n)) return say("I was switched on in December 2026, so I'm new here.");
    if (/^(repeat|say (that|it) again|what did you say|pardon|sorry)$/.test(n)) return say(lastSaid || "I haven't said anything yet.");
    if (/^(change|switch|pick|choose|show)( me)?( your| the| my)? voices?|^voices?$|^voice (settings|options|menu)/.test(n)) return pickVoice();
    if (/^what s the difference|^why |^should i /.test(n) && t.length > 12) { if (await think(t)) return; return say("That's a good one for Claude.", [{ t: "Ask Claude", go: toClaude(t) }]); }

    // people
    if ((m = /^(?:(video)[ -]?)?(?:call|ring|phone|facetime)\s+(.+)$/i.exec(t)) && !/^(it|me|a|an)\b/i.test(m[2])) {
      if (!signedIn()) return say("Log in to DREX first, then I can call people.");
      const vid = !!m[1] || /\b(on|with) video$/i.test(m[2]), q = m[2].replace(/\s+(on|with) video$/i, ""), b = best(q, await people(), userNames);
      if (!b || b.s < .6) return say(`I can't find ${q} on DREX.`, [{ t: "Open Contacts", go: () => P.app("contacts") }]);
      return ask(`${vid ? "Video call" : "Call"} ${uname(b.x)}?`, () => { line(`Calling ${uname(b.x)}…`); set("idle"); P.call(b.x, vid); });
    }
    if ((m = /^(?:send (?:a )?(?:message|text|dm) to|message|text|dm|tell|send)\s+(.+)$/i.exec(t)) && !/^me\b/i.test(m[1])) {
      if (!signedIn()) return say("Log in to DREX first, then I can send messages.");
      const w = m[1].split(/\s+/), all = await people(); let hit = null;
      for (let k = Math.min(3, w.length); k > 0; k--) { const b = best(w.slice(0, k).join(" "), all, userNames), need = k > 1 ? .75 : .68; if (b && b.s >= need && (!hit || b.s > hit.s + .05)) hit = Object.assign(b, { k }); }
      if (!hit) return say(`I can't find ${w[0]} on DREX.`, [{ t: "Open Contacts", go: () => P.app("contacts") }]);
      const body = w.slice(hit.k).join(" ").replace(/^(?:saying|that says|that|to say|and say|,)\s+/i, "").trim(), u = hit.x;
      const confirm = b2 => ask(`To ${uname(u)}: “${b2}”. Send it?`, async () => { set("thinking"); const ok = await P.message(u, b2); say(ok ? `Sent to ${uname(u)}.` : "It didn't send. They may have blocked you, or you're offline.", ok ? [{ t: "Open chat", go: () => P.chat(u) }] : []); });
      if (body) return confirm(body[0].toUpperCase() + body.slice(1));
      return need(`What should I tell ${uname(u)}?`, r => confirm(cap(r)), [{ t: "Open chat", go: () => { askBody = null; P.chat(u); } }]);
    }
    if (/who (i?s )?online|anyone online/.test(n)) { if (!signedIn()) return say("Log in to DREX first."); const on = P.online(); return say(on.length ? `${on.map(uname).slice(0, 6).join(", ")} ${on.length > 1 ? "are" : "is"} online.` : "Nobody else is online right now."); }
    if (/(any|new|unread|check my|read my|my) (new )?messages?$/.test(n)) { const u = signedIn() ? Cloud.unread || 0 : 0; return say(u ? `You have ${u} unread message${u > 1 ? "s" : ""}.` : "No new messages.", [{ t: "Open Messages", go: () => P.app("msg") }]); }

    // timers, reminders and notes
    if (/^(cancel|delete|clear|stop) (all |my |the )*(timers?|reminders?|alarms?)/.test(n)) { save("alarms", []); return say("All timers and reminders are cleared."); }
    if (/(what|any|my|list|show).*(timers?|reminders?|alarms?)$/.test(n)) { const a = alarms().sort((x, y) => x.at - y.at); return say(a.length ? a.map(x => `${clock(x.at)}: ${x.what || "timer"}`).join(". ") + "." : "You have no reminders."); }
    if (/^(?:remind me|set (?:a |an )?(?:reminder|alarm|timer)|wake me|timer|start a timer|call me|alarm)/.test(n) || /^\w+ (minute|second|hour) timer$/.test(n)) {
      const s = span(t), at = s ? Date.now() + s * 1000 : clockTime(t); if (!at) {
        if (/timer/.test(n)) return need("For how long?", r => run("set a timer for " + r.replace(/^(for|in)\s+/i, "")));
        const w = t.replace(/^(?:remind me|set (?:a |an )?(?:reminder|alarm)|wake me up|wake me|call me|alarm)\s*/i, "").replace(/^(to|about|for)\s+/i, ""), when = x => run(`remind me to ${w || x.what} ${/^(in|at)\b/i.test(x.r) ? "" : /min|hour|hr|sec/i.test(x.r) ? "in " : "at "}${x.r}`);
        return w ? need("When should I remind you?", r => span(r) || clockTime("at " + r.replace(/^at\s+/i, "")) ? when({ r }) : say("I didn't catch a time. Try: in 20 minutes, or at 7 pm.")) : need("What should I remind you about?", what => run("remind me to " + what.replace(/^to\s+/i, "")));
      }
      let what = t.replace(/^(?:remind me|set (?:a |an )?(?:reminder|alarm|timer)|wake me up|wake me|call me|start a timer|timer|alarm)\s*/i, "").replace(/\b(?:in|for)\s+(?:(?:\d+(?:\.\d+)?|[a-z]+)(?:\s+an?)?[ -]*(?:seconds?|secs?|minutes?|mins?|hours?|hrs?)\b(?:\s*and\s*)?)+/i, "").replace(/\bat \d{1,2}(?:[:. ]\d{2})?\s*(?:a\.?m\.?|p\.?m\.?)?/i, "").replace(/^\s*(?:to|about|that|for)\s+/i, "").replace(/\s+/g, " ").trim();
      if (/^(\d+|\w+)? ?(minute|second|hour)s? ?(timer)?$/i.test(what)) what = ""; what = what.replace(/\bmy\b/gi, "your").replace(/\bi\b/gi, "you").replace(/\bme\b/gi, "you");
      addAlarm(at, what); return say(`${s ? `Okay, ${spoken(s)}.` : `Okay, ${clock(at)}.`}${what ? ` I'll remind you: ${what}.` : ""} Keep DREX open so I can call you.`);
    }
    if (/^(read|show|what are|open)( me)? my notes?$/.test(n) || n === "notes" || n === "my notes") { const a = load("notes", []); return say(a.length ? `Your notes: ${a.map((x, i) => `${i + 1}, ${x}`).join(". ")}.` : "You have no notes yet.", a.length ? [{ t: "Clear notes", alt: true, go: () => ask("Delete all your notes?", () => { save("notes", []); say("Notes cleared."); }) }] : []); }
    if ((m = /^(?:remember(?: that)?|note(?: that| down)?|make a note(?: that| to)?|take a note|write down)[ :,]+(.+)$/i.exec(t))) { save("notes", load("notes", []).concat(m[1]).slice(-30)); return say("Noted."); }

    // the time, the weather, sums 
    if (/(what|tell me).*\btime\b|^time$/.test(n) && !/ in [a-z]/.test(n)) return say(`It's ${clock(Date.now())}.`);
    if ((m = /\btime(?: is it)?(?: now)? in\s+(.+)$/i.exec(t)) && /^(what|tell|time)/.test(n)) { const x = await timeIn(m[1]).catch(() => 0); return say(x || (x === 0 ? "I can't reach that right now." : `I don't know a place called ${m[1]}.`)); }
    if (/what.*(date|day)\b|^date$/.test(n) && !/ (was|is|of) (?!it|today|the date|the day)/.test(n)) return say(`It's ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.`);
    if (/weather|temperature|forecast|is it (going to )?rain|will it rain|umbrella/.test(n)) {
      m = /\b(?:in|for|at)\s+(?!the\b|today|tomorrow)([a-z .'-]+?)(?:\s+(?:today|tomorrow|now))?$/i.exec(t); const w = await weather(m && m[1], /tomorrow/.test(n)).catch(() => 0);
      if (w === 0) return say("I can't reach the weather right now."); if (!w) return say(m ? `I don't know a place called ${m[1]}.` : "I can't see where you are. Tell me your city, like: my city is Cyberjaya."); return say(w);
    }
    if ((m = /^(?:my city is|i live in|i'm in|i am in|set my city to)\s+(.+)$/i.exec(t))) { const p = await place(m[1]).catch(() => null); if (!p) return say(`I don't know a place called ${m[1]}.`); save("place", p); return say(`Got it. I'll use ${p.name} for the weather.`); }
    const v = sum(t); if (v !== null) return say(Number.isNaN(v) ? "That can't be worked out." : `${v.toLocaleString("en-US", { maximumFractionDigits: 6 })}.`);
    const cv = convert(t); if (cv) return say(cv);
    if ((m = /^(?:define|what does|what's the meaning of|what is the meaning of|meaning of)\s+(?:the word\s+)?([a-z'-]+)(?:\s+mean)?$/i.exec(t))) { const d = await define(m[1]); if (d) return say(d); }
    if ((m = /^(?:how do you )?spell\s+([a-z'-]+)$/i.exec(t))) return say(`${cap(m[1])}: ${m[1].toUpperCase().split("").join(", ")}.`);
    t = t.replace(new RegExp(`\\b(?:his|her|its|their)\\s+(${Object.keys(PR).join("|")})$`, "i"), "the $1 of it");
    if ((m = /^(?:and |what about |how about )(.+)$/i.exec(t)) && lastFact && !/ of it$/.test(t)) { const x = await answer(Object.assign({}, lastFact, { of: m[1].replace(/^(?:the|a|an)\s+/i, "") })).catch(() => null); if (x) return say(x.text, factBtns(x, t)); }
    const pf = parseFact(t) || (/^(?:and|what about|how about)\s/i.test(t) && parseFact(t.replace(/^(?:and|what about|how about)\s+/i, "what is "))); if (pf) { const x = await answer(pf).catch(() => null); if (x) { lastFact = pf; return say(x.text, factBtns(x, t)); } }
    if (/flip a coin|heads or tails|toss a coin/.test(n)) return say(pick(["Heads.", "Tails."]));
    if (/roll (a |the )?(dice|die)/.test(n)) return say(`${1 + (Math.random() * 6 | 0)}.`);
    if (/joke|make me laugh|something funny/.test(n)) return say(pick(JOKES));
    if (/^(?:tell me |give me |say |know )?(?:a |an |any |another |some )?(?:fun|random|cool|interesting) facts?$/.test(n)) return say(pick(FACTS));
    if (ov && /^(close|exit|bye|goodbye)$/.test(n)) { say("Later."); return void setTimeout(shut, 900); }
    if (/^(go )?(home|to the home screen|close|exit|bye|goodbye)$/.test(n)) { say("Later."); return setTimeout(() => { if (!gone) P.home(); }, cmdr() ? 2200 : 700); }

    // searching and opening
    if ((m = /^(?:search|look up|google|find)\s+(?:(youtube|google|the web|online)\s+for\s+|for\s+)?(.+?)(?:\s+on\s+(youtube|google))?$/i.exec(t))) {
      const yt = /youtube/i.test(m[1] || m[3] || ""), url = (yt ? "https://www.youtube.com/results?search_query=" : "https://www.google.com/search?q=") + encodeURIComponent(m[2]);
      return say(`Here's ${yt ? "YouTube" : "Google"} for ${m[2]}. Tap to open it.`, [{ t: "Open " + (yt ? "YouTube" : "Google"), go: () => window.open(url, "_blank", "noopener") }]);
    }
    const all = P.things(), cmd = /^(?:open|launch|start|play|go to|show me|show|take me to|run|load)\s+(?:the\s+|my\s+|up\s+)?(.+?)(?:\s+(?:app|game))?$/i.exec(t), b = best(cmd ? cmd[1] : t, all, x => [x.name].concat(x.also || []));
    if (b && b.s >= (cmd ? .66 : .9)) {
      if (b.x.out) return say(`${b.x.name} opens in ${b.x.out}. Tap to go.`, [{ t: "Open " + b.x.name, go: b.x.go }]);
      say(`Opening ${b.x.name}.`); return setTimeout(() => { if (!gone) b.x.go(); }, cmdr() ? 1500 : 650);
    }
    if (cmd && await think(t)) return;
    if (cmd) return say(`I don't have ${cmd[1]} on this phone.`, [{ t: "See all games", go: () => P.app("arcade") }]);

    // anything that sounds like a question
    if ((m = /^(?:who|what|where|when|which|why|how|tell me about|explain|define|do you know)\b(?:'s|\s+(?:is|are|was|were|does|do|did|about))?\s*(.+)$/i.exec(t))) {
      if (/^(?:why|how)\b/i.test(t) && await think(t)) return;
      const f = await fact(m[1].replace(/^(it|he|she|they|him|her|them)$/i, x => topic || x).replace(/^(?:an?|the)\s+/i, "")).catch(() => 0);
      if ((!f || sim(m[1].replace(/^(?:an?|the)\s+/i, ""), f.title) < .8) && await think(t)) return;
      if (f === 0) return say("I can't look that up without the internet."); if (f) topic = f.title; if (f) return say(sim(m[1].replace(/^(?:an?|the)\s+/i, ""), f.title) >= .8 ? f.text : `The closest I found is ${f.title}. ${f.text}`, [{ t: "Ask Claude", go: toClaude(t) }, { t: "Wikipedia", alt: true, go: () => go(f.url) }]);
    }
    if (!JOB.test(t) && await think(t)) return;   // things to build are kept for Claude instead
    if (chatting && !JOB.test(t)) return chatReply(t);
    if (JOB.test(t) && !soft && allowed() && t.split(/\s+/).length > 2) return planJob(t);
    const c = keep(t), toC = { t: "Send to Claude", go: () => sendKept() };
    if (soft) { byVoice = false; set("idle"); again(); return line(named() ? "If that was for me, start with “Titan”." : c > 1 ? `Kept ${c} things for Claude. Say “send it to Claude” when you're done.` : "I can't do that one, so I kept it for Claude. Say “send it to Claude”.", named() ? [] : [toC]); }   // may be people talking nearby, so no reply out loud
    if (c > 1) return say(`Added. That's ${c} things for Claude.`, [toC]);
    say("I can't do that one, but Claude might. Say: send it to Claude.", [toC].concat(TB && TB.app && !TB.status().have && !TB.status().why ? [{ t: "Give me an AI brain", alt: true, go: brainMenu }] : [], { t: "What can you do?", alt: true, go: () => say(HELP) }));
  }
  const run0 = run;   // when Titan has asked "what should I tell them?", the next thing you say is the message
  run = async raw => { if (CRISIS.test(norm(raw))) { askBody = null; return run0(raw); } if (askBody) { const f = askBody; askBody = null; pending = null; if (/^(cancel|never mind|stop|quit|forget it)\b/i.test(raw)) return say("Okay."); return f(raw.replace(/[.]+$/, "")); } return run0(raw); };

  // ---------- the core: a slowly turning lattice that reacts to its state ----------
  function core(cv) {
    const c = cv.getContext("2d"), G = (1 + Math.sqrt(5)) / 2, V = [], E = [], calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    for (const a of [-1, 1]) for (const b of [-G, G]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
    const mid = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(...V[i].map((x, k) => x - V[j][k])) < 2.1) mid.push(V[i].map((x, k) => (x + V[j][k]) / 2));
    const N = V.concat(mid).map(p => { const l = Math.hypot(...p); return p.map(x => x / l); });
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if (Math.hypot(...N[i].map((x, k) => x - N[j][k])) < .64) E.push([i, j]);
    const COL = { idle: [40, 140, 255], listening: [80, 240, 160], thinking: [176, 120, 255], speaking: [150, 225, 255] }, now = [40, 140, 255]; let W = 0, H = 0, dpr = 1, spin = 0, last = performance.now(), lv = 0;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    size(); const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro && ro.observe(cv);
    const frame = t => {
      if (gone || !cv.isConnected) { ro && ro.disconnect(); return; } raf = requestAnimationFrame(frame); if (document.hidden) return;
      const dt = Math.min(.05, (t - last) / 1000); last = t; const T = t / 1000, to = COL[state] || COL.idle; for (let k = 0; k < 3; k++) now[k] += (to[k] - now[k]) * Math.min(1, dt * 6);
      level = Math.max(VT ? VT.level() : 0, level - dt * 2.4); const busy = state === "speaking" ? .35 + .3 * Math.abs(Math.sin(T * 7) * Math.sin(T * 3.1)) : state === "listening" ? .18 : state === "thinking" ? .12 : .04; lv += (Math.min(1, busy + level * .5) - lv) * Math.min(1, dt * 9);
      if (!calm) spin += dt * (state === "thinking" ? 2.4 : state === "idle" ? .35 : .8);
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); const cx = W / 2, cy = H / 2, R = Math.min(W, H) * .31, rgb = now.map(Math.round).join(",");
      let g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 1.65); g.addColorStop(0, `rgba(${rgb},${.42 + lv * .4})`); g.addColorStop(.35, `rgba(${rgb},.13)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const sy = Math.sin(spin), cyy = Math.cos(spin), sx = Math.sin(.45 + (calm ? 0 : Math.sin(T * .3) * .2)), cxx = Math.cos(.45);
      const Q = N.map((p, i) => { const w = 1 + (calm ? 0 : lv * .42 * Math.sin(T * 5 + i * 1.7)), x = p[0] * w, y = p[1] * w, z = p[2] * w, x2 = x * cyy + z * sy, z2 = z * cyy - x * sy, y2 = y * cxx - z2 * sx, z3 = z2 * cxx + y * sx, s = 1 / (1.9 - z3 * .45) * 1.9; return [cx + x2 * R * s, cy + y2 * R * s, z3]; });
      c.lineCap = "round"; for (const [a, b] of E) { const z = (Q[a][2] + Q[b][2]) / 2, o = .14 + (z + 1) * .36; c.strokeStyle = `rgba(${rgb},${o})`; c.lineWidth = .7 + (z + 1) * .9; c.beginPath(); c.moveTo(Q[a][0], Q[a][1]); c.lineTo(Q[b][0], Q[b][1]); c.stroke(); }
      for (const q of Q) { c.fillStyle = `rgba(${215 + 20 * q[2]},238,255,${.25 + (q[2] + 1) * .36})`; c.beginPath(); c.arc(q[0], q[1], 1 + (q[2] + 1) * 1.2, 0, 7); c.fill(); }
      const k = R * (.24 + lv * .16); g = c.createRadialGradient(cx, cy, 0, cx, cy, k); g.addColorStop(0, "#fff"); g.addColorStop(.45, `rgba(${rgb},.95)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, k, 0, 7); c.fill();
      for (let i = 0; i < 2; i++) { const r = R * (1.42 + i * .16), a = (calm ? 0 : T * (i ? -.5 : .35)) + i, n = i ? 3 : 2; c.strokeStyle = `rgba(${rgb},${.55 - i * .22})`; c.lineWidth = i ? 1.2 : 2.4; for (let j = 0; j < n; j++) { const s = a + j * 2 * Math.PI / n; c.beginPath(); c.arc(cx, cy, r, s, s + (i ? .9 : 1.5) + lv); c.stroke(); } }
    };
    raf = requestAnimationFrame(frame);
  }
  function paint() { const f = $("#ttFree"), m = $("#ttMute"); if (f) { f.classList.toggle("on", load("free", false)); f.setAttribute("aria-pressed", load("free", false)); } if (m) { m.classList.toggle("on", !load("mute", false)); m.setAttribute("aria-pressed", !load("mute", false)); m.textContent = load("mute", false) ? "Voice off" : "Voice on"; } set(state); }

  const beforeNow = () => (VT.VOICES.find(v => v.id === who()) || VT.VOICES[0]).n;
  async function oldApp() {
    if (!Versions.ok) return say("This browser can't go back to an older version."); set("thinking"); let x; try { x = (await Versions.list())[0]; } catch (e) { return say("I couldn't get the older versions. Check your internet and try again."); }
    if (!x) return say("There's no older version to go back to.");
    const go = async () => { pending = null; line(`Getting version ${x.v}…`); try { await Versions.go(x); } catch (e) { say("That didn't work, so nothing changed. Try again in a bit."); } }, no = () => { pending = null; say("Okay, staying on this one."); };
    say(`The version before is ${x.v}. Go back to it? You can return to the newest any time.`, [{ t: `Go back to v${x.v}`, go }, { t: "Stay here", alt: true, go: no }]); pending = { yes: go, no, voice: true };
  }

  // ---------- the voice menu ----------
  const HELLO = () => `This is how I sound now${mine() ? ", " + mine() : ""}. What can I do for you?`;
  let getting = -1;
  async function getVoices() {
    if (getting >= 0) return; getting = 0; const set = setNow(); pickVoice(); const fine = await VT.use(set, p => { getting = p; const b = $("#tvBar i"); if (b) b.style.width = Math.round(p * 100) + "%"; const l = $("#tvPc"); if (l) l.textContent = p < 1 ? Math.round(p * 100) + "%" : "Getting ready"; });
    getting = -1; if (fine) { got[set] = true; save(set === "human" ? "ownH" : "own", true); wake = set; save("phone", false); try { await navigator.storage.persist(); } catch (e) {} const kept = await VT.has(set); if (!gone && $("#ttList .tv")) { pickVoice(); speak(HELLO()); if (!kept) line2("I work now, but your phone couldn't save my voice. Free up some space, then download it again."); } } else if ($("#ttList .tv")) { pickVoice(); line2("The download didn't finish. Check your internet and try again."); }
  }
  const line2 = t => { const o = $("#ttOut"); if (o) o.textContent = t; };
  function pickVoice() {
    byVoice = false; line(have() ? "Choose how I sound." : "Tap a voice to hear it."); const l = $("#ttList"), phone = load("phone", false) || !VT, en = enVoices(), cur = voice(), opt2 = (k, now, list) => `<div class="tvopt" role="group">${list.map(([v, n]) => `<button data-k="${k}" data-v="${v}" aria-pressed="${v === now}" class="${v === now ? "on" : ""}">${esc(n)}</button>`).join("")}</div>`;
    l.innerHTML = `<div class="tv">${!VT ? "" : getting >= 0 ? `<div class="tvget"><b>Downloading my voices <span id="tvPc">${Math.round(getting * 100)}%</span></b><div id="tvBar"><i style="width:${getting * 100}%"></i></div><small>Keep DREX open.</small></div>` : have() ? "" : `<div class="tvget"><b>${setNow() === "human" ? "Get my human voices" : "Get the classic voices"}</b><small>${setNow() === "human" ? (got.people ? "96" : "111") + " MB, one time and free. Use Wi-Fi. Much closer to a real person." : (got.human ? "22" : "37") + " MB, one time and free. They sound more like a robot."}</small><button id="tvGet">Download</button></div>`}
      ${VT ? `<button class="tvback" id="tvBack">Go back to the voice before<small>${esc(beforeName())}</small></button>` : ""}
      ${VT ? `${[["human", "Human voices"], ["people", "Classic voices"]].map(([set, h]) => `<h3>${h}</h3><div class="tvwho">${VT.VOICES.filter(v => v.p === set).map(v => `<button data-who="${v.id}" aria-pressed="${!phone && who() === v.id}" class="${!phone && who() === v.id ? "on" : ""}"><b>${v.n}</b><small>${v.d}</small></button>`).join("")}</div>`).join("")}` : ""}
      <h3>Type</h3>${opt2("type", type(), VT ? VT.TYPES : [["butler", "Natural"], ["deep", "Deep"], ["robot", "Robot"]])}
      <h3>How I talk</h3>${opt2("talk", load("talk", "command"), [["command", "Command (“Copy that”)"], ["normal", "Normal"]])}
      ${SR ? `<h3>When you open me</h3>${opt2("greet", load("greet", "listen"), [["listen", "Start listening"], ["tap", "Wait for a tap"]])}<h3>Hands-free</h3>${opt2("name", load("name", "off"), [["off", "Just talk"], ["on", "Say “Titan” first"]])}` : ""}
      ${allowed() ? `<h3>Ring me every day with my numbers and ideas</h3>${opt2("ringme", load("ringme", owner()) ? "on" : "off", [["on", "Ring me"], ["off", "Don't ring"]])}<label class="tvtime">Call me at <input type="time" id="tvCall" value="${callAt()}"></label>` : ""}
      <h3>Speed</h3>${opt2("pace", pace(), [["slow", "Slow"], ["normal", "Normal"], ["fast", "Fast"]])}
      <h3>I call you</h3>${opt2("callme", load("callme", "name"), [["name", "Your name"], ["sir", "Sir"], ["ma'am", "Ma'am"], ["boss", "Boss"], ["captain", "Captain"], ["none", "Nothing"]])}
      ${en.length ? `<h3>Your phone's own voices</h3><select id="tvPhone" aria-label="Your phone's own voices"><option value="">${VT ? "Don't use" : "Automatic"}</option>${en.map(v => `<option value="${esc(v.voiceURI)}" ${phone && cur && v.voiceURI === cur.voiceURI ? "selected" : ""}>${esc(v.name.replace(/^(Microsoft|Google) /, ""))} (${esc(v.lang)})</option>`).join("")}</select>` : ""}
      ${VT ? `<small class="tvby">All voices are made by a computer. Human voices: Supertonic 2 by Supertone (<a href="https://huggingface.co/Supertone/supertonic-2/blob/main/LICENSE" target="_blank" rel="noopener">Open RAIL-M licence</a>; not for tricking people or pretending to be someone). Classic voices: Piper, trained on the VCTK recordings, University of Edinburgh (CC BY 4.0).</small>` : ""}</div>`;
    const hearIt = () => { hush(); VT && VT.unlock(); if (load("mute", false)) { save("mute", false); paint(); } if (have() || load("phone", false) || !VT) return speak(HELLO()); set("speaking"); const id = speakId; VT.sample(who(), type()).then(ms => { if (ms) setTimeout(() => { if (id === speakId) set("idle"); }, ms + 200); }, () => { set("idle"); line2("I can't play that without the internet."); }); };
    const keep = l.scrollTop, redo = () => { const box = root, y = box.scrollTop; pickVoice(); box.scrollTop = y; };
    if ($("#tvBack")) $("#tvBack").onclick = () => { voiceBack(); redo(); hearIt(); };
    if ($("#tvGet")) $("#tvGet").onclick = () => { VT.unlock(); hush(); getVoices(); };
    l.querySelectorAll("[data-who]").forEach(b => b.onclick = () => { if (load("phone", false) || who() !== b.dataset.who) remember(); save("who", b.dataset.who); save("phone", false); redo(); hearIt(); });
    l.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = b.dataset.k; if (k === "type" && type() !== b.dataset.v) remember(); save(k, k === "ringme" ? b.dataset.v === "on" : b.dataset.v); redo(); if (k === "name") return line2(named() ? "In hands-free, I'll only answer when you say Titan first." : "Just talk. You don't need to say my name."); if (k === "greet" || k === "ringme") return; if (k === "talk") return speak(cmdr() ? "Copy that. Command mode online." : "Okay. I'll keep it plain."); hearIt(); });
    if ($("#tvCall")) $("#tvCall").onchange = e => { if (e.target.value) { save("callat", e.target.value); save("ringme", true); line2(`I'll call you every day at ${sayTime()}.`); } };
    if ($("#tvPhone")) $("#tvPhone").onchange = e => { const v = e.target.value; remember(); save("voice", v); save("phone", !!v); redo(); hearIt(); };
  }
  function open(same) {
    if (!allowed()) { onCall = 0; callK = null; return askPass(same); }
    shut(); gone = true; cancelAnimationFrame(raf); P.colors();
    const s = P.screen("Titan", `<div class="ttbox"><div class="ttopt">${SR ? `<button id="ttFree">Hands-free</button>` : ""}${TB && (TB.app || /Android/.test(navigator.userAgent)) ? `<button id="ttBrain">AI brain</button>` : ""}<button id="ttSigns" aria-pressed="false">Hand signs</button><button id="ttVoice">Voices</button><button id="ttMute"></button></div>
      <button class="ttorb" id="ttMic" aria-label="Talk to Titan"><canvas></canvas><span id="ttState"></span></button>
      <div class="ttsay" aria-live="polite"><p id="ttHeard"></p><p id="ttOut"></p></div><div class="ttacts" id="ttActs"></div><div class="ttlist" id="ttList"></div>
      <div class="ttchips">${["Let's chat", "Brief me", "Quiz me"].concat(allowed() ? ["Build something", "How are my jobs?"].concat(owner() ? ["GitHub coding"] : [], ["Give me an idea", "Send it to Claude", "What did Claude do?", "Call me", "Any problems?", "How many videos are left?", "How are my games?", "How's my Instagram?", "My ideas", "Show my chats"]) : ["How are the games?"], ["What's the weather?", "Who's online?", "Play Trio", "Timer for 5 minutes", "Tell me a joke"]).map(x => `<button>${esc(x)}</button>`).join("")}</div>
      <form class="ttform" id="ttForm">${SR ? `<button type="button" class="ttmic" id="ttTalk" aria-label="Talk to Titan"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg></button>` : ""}<input id="ttIn" placeholder="Or type to Titan" autocomplete="off" maxlength="300" aria-label="Type to Titan"><button class="ttgo" aria-label="Send">➤</button></form>
      ${SR ? `<div class="ttnote">Your browser turns speech into text, usually on Google's or Apple's servers. DREX doesn't save it.</div>` : ""}</div>`, "titan", same, () => open(true));
    wakeVoice();
    root = s; gone = false; chatting = null; pending = null; askBody = null; state = "idle"; paint(); core(s.querySelector("canvas"));
    P.onLeave(() => { gone = true; pending = null; askBody = null; stopMic(); hushSoon(); cancelAnimationFrame(raf); root = null; bubble(); });
    bubble(); $("#ttMic").onclick = () => { if (state === "listening") { const r = rec; if (r) try { r.stop(); } catch (e) {} return; } hush(); set("idle"); micFails = 0; byVoice = true; hello = false; startMic(); };
    if ($("#ttTalk")) $("#ttTalk").onclick = () => $("#ttMic").onclick();
    $("#ttForm").onsubmit = e => { e.preventDefault(); const i = $("#ttIn"), v = i.value.trim(); if (!v) return; i.value = ""; i.blur(); hush(); stopMic(); byVoice = soft = false; hear(v); };
    s.querySelectorAll(".ttchips button").forEach(b => b.onclick = () => { hush(); stopMic(); byVoice = soft = false; hear(b.textContent); });
    $("#ttMute").onclick = () => { const m = !load("mute", false); save("mute", m); if (m) { hush(); set("idle"); } paint(); if (!m) speak("Voice on."); };
    if ($("#ttBrain")) $("#ttBrain").onclick = () => { hush(); stopMic(); set("idle"); brainMenu(); };
    $("#ttVoice").onclick = () => { hush(); stopMic(); byVoice = false; pickVoice(); };
    if ($("#ttFree")) $("#ttFree").onclick = () => { const f = !load("free", false); save("free", f); micFails = 0; paint(); if (f) say(named() ? "Hands-free is on. Start with my name: Titan." : "Hands-free is on. Just talk, I'm listening."); else { stopMic(); set("idle"); line("Hands-free is off. Tap the core to talk."); } };
    $("#ttSigns").onclick = () => { P.beep(900, .04); handSigns(); }; P.onLeave(() => { if (signs) { signs.stop(); signs = null; } });
    s.addEventListener("pointerdown", () => VT && VT.unlock());
    if (onCall) {   // answered a call: a call bar with a timer, and Titan starts with the news
      const bar = document.createElement("div"); bar.className = "ttbar"; bar.innerHTML = `<b>On a call with Titan</b><span>0:00</span><button>End call</button>`; s.querySelector(".ttopt").replaceWith(bar);
      const t0 = onCall, tick = setInterval(() => { if (!bar.isConnected) return clearInterval(tick); const n = (Date.now() - t0) / 1000 | 0; bar.querySelector("span").textContent = `${n / 60 | 0}:${String(n % 60).padStart(2, "0")}`; }, 500);
      bar.querySelector("button").onclick = () => { onCall = 0; hush(); P.beep(480, .2, "sine"); P.home(); }; P.onLeave(() => { onCall = 0; });
      byVoice = !!SR; hello = !!SR; if (tellJob) { const f = tellJob; tellJob = null; return void setTimeout(() => { if (!gone && root === s) f(); }, 500); } const k = callK; callK = null; if (k) { line("Connected."); return void setTimeout(() => { if (!gone && root === s) talkNews(k, true); }, 500); }
    }
    if (same) return line(cmdr() ? "Standing by." : "Ready when you are.");
    // start-up: a rising chime, the greeting, then it listens (once you've allowed the microphone)
    const auto = SR && load("micok", false) && load("greet", "listen") === "listen", acts = (SR && !load("micok", false) ? [{ t: "Start talking", go: () => $("#ttMic").onclick() }] : []).concat(VT && !got.human ? [{ t: "Get the human voice", alt: true, go: pickVoice }] : []);
    byVoice = hello = !!auto; if (!load("mute", false)) [330, 494, 740].forEach((f, k) => setTimeout(() => { if (!gone) P.beep(f, .09, "sine"); }, k * 95));
    const hi = cmdr() ? `All systems online. ${pick([`Welcome back${you()}.`, `Good to see you${you()}.`, `Titan at your service${you()}.`, `Standing by${you()}.`])}` : `Hello${you()}. What do you need?`;
    line(hi, acts); const id = speakId; setTimeout(() => { if (!gone && root === s && id === speakId && state === "idle") { said = hi; speak(hi); } }, 330);
  }
  // ---------- hand signs: the front camera watches your hand, and a sign does the job you gave it (titan-signs.js) ----------
  let signs = null, signsBusy = false;
  async function handSigns(want) {
    if (gone || !root || signsBusy || want !== undefined && want === !!signs) return; const s = root, b = $("#ttSigns"), mark = on => { if (b && b.isConnected) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); } };
    if (signs) { signs.stop(); signs = null; mark(false); return line("Hand signs are off."); }
    signsBusy = true; try {
      const M = await import("./titan-signs.js"); if (gone || root !== s) return;
      signs = M.open(s.querySelector(".ttsay"), { load, save, esc, beep: P.beep, asking: () => !!pending, yes: () => pending && pending.yes(), no: () => pending && pending.no(), quiet: () => { hush(); stopMic(); set("idle"); line(cool("Okay.")); }, listen: () => { if (state !== "listening") $("#ttMic").onclick(); }, run: t => { hush(); stopMic(); hear(t); }, say, line, off: t => { signs = null; mark(false); if (t && root === s) say(t); } }); mark(true);
    } catch (e) { console.error("titan signs", e); say("I can't open the camera part right now. Check your internet."); } finally { signsBusy = false; }
  }
  // let "Opening Trio." finish, but don't keep talking over a game
  function hushSoon() { const id = speakId; setTimeout(() => { if (id === speakId && gone) hush(); }, 900); }
  // what's saved on the phone decides which voices are there, not just our note of it
  async function wakeVoice() {
    if (TB && TB.have()) setTimeout(TB.warm, 400);
    if (!VT) return; VT.unlock(); const was = { ...got };
    for (const s of ["human", "people"]) { got[s] = await VT.has(s); if (got[s] !== was[s]) save(s === "human" ? "ownH" : "own", got[s]); }
    const set = have() ? setNow() : got.human ? "human" : got.people ? "people" : ""; if (set && wake !== set) { wake = set; VT.use(set); }
    if (set) try { if (!(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {}
  }

  // ---------- the overlay: a small Titan button on top of every app, and a panel to talk to him without leaving it ----------
  let ov = null, dot = null; const overOn = () => allowed() && load("over", true);
  function bubble() {
    if (!P || (typeof PANE !== "undefined" && PANE)) return;
    if (!dot) {
      dot = document.createElement("button"); dot.id = "tdot"; dot.setAttribute("aria-label", "Talk to Titan");
      dot.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.600" fill="currentColor"/></svg>`;
      document.body.appendChild(dot); let from = null, moved = false;
      dot.onpointerdown = e => { const r = dot.getBoundingClientRect(); from = { x: e.clientX, y: e.clientY, l: r.left, t: r.top }; moved = false; try { dot.setPointerCapture(e.pointerId); } catch (er) {} };
      dot.onpointermove = e => { if (!from) return; const dx = e.clientX - from.x, dy = e.clientY - from.y; if (!moved && Math.hypot(dx, dy) < 8) return; moved = true; dot.classList.add("drag"); dot.style.left = from.l + dx + "px"; dot.style.right = "auto"; dot.style.top = from.t + dy + "px"; };
      // let go: it slides to the nearest side and stays there next time
      dot.onpointerup = dot.onpointercancel = () => { if (from && moved) { const r = dot.getBoundingClientRect(); save("dot", { s: r.left + r.width / 2 < innerWidth / 2 ? "l" : "r", y: Math.max(.04, Math.min(.86, r.top / innerHeight)) }); putDot(); } from = null; dot.classList.remove("drag"); };
      dot.onclick = e => { if (moved) { moved = false; e.preventDefault(); return; } talk(); };
      putDot();
    }
    dot.hidden = !overOn() || !!root;
  }
  function putDot() { const d = load("dot", { s: "r", y: .24 }); dot.style.top = d.y * 100 + "%"; dot.style.left = d.s === "l" ? "0" : "auto"; dot.style.right = d.s === "l" ? "auto" : "0"; dot.classList.toggle("left", d.s === "l"); }
  function shut() {
    if (!ov) return; const x = ov; ov = null; gone = true; pending = null; askBody = null; stopMic(); hushSoon(); cancelAnimationFrame(raf); root = null; state = "idle"; x.remove(); bubble();
  }
  function talk() {
    if (!allowed() || ov || root || ringing || !P) return; P.beep(1180, .05, "sine");
    const s = document.createElement("div"); s.id = "tov"; s.className = "titan"; s.setAttribute("role", "dialog"); s.setAttribute("aria-label", "Titan");
    s.innerHTML = `<div class="tovtop"><button class="tovorb" id="ttMic" aria-label="Talk to Titan"><canvas></canvas></button><div class="ttsay" aria-live="polite"><p id="ttHeard"></p><p id="ttOut"></p></div><div class="tovx"><button id="tovX" aria-label="Close Titan">✕</button><button id="tovBig" aria-label="Open the Titan app">⤢</button></div></div>
      <span id="ttState" class="tovst"></span><div class="ttacts" id="ttActs"></div><div class="ttlist" id="ttList"></div>
      <form class="ttform" id="ttForm"><input id="ttIn" placeholder="${SR ? "Or type to Titan" : "Type to Titan"}" autocomplete="off" maxlength="300" aria-label="Type to Titan"><button class="ttgo" aria-label="Send">➤</button></form>`;
    document.body.appendChild(s); ov = root = s; gone = false; chatting = null; pending = null; askBody = null; state = "idle"; micFails = 0; dot.hidden = true; wakeVoice(); paint(); core(s.querySelector("canvas"));
    s.onkeydown = e => { e.stopPropagation(); if (e.key === "Escape") shut(); };   // the home screen has its own keys, like Enter s.addEventListener("pointerdown", () => VT && VT.unlock());
    $("#tovX").onclick = () => { P.beep(480, .05); hush(); shut(); }; $("#tovBig").onclick = () => { hush(); P.app("titan"); };
    $("#ttMic").onclick = () => { if (state === "listening") { if (rec) try { rec.stop(); } catch (e) {} return; } hush(); set("idle"); micFails = 0; byVoice = true; hello = false; startMic(); };
    $("#ttForm").onsubmit = e => { e.preventDefault(); const i = $("#ttIn"), v = i.value.trim(); if (!v) return; i.value = ""; i.blur(); hush(); stopMic(); byVoice = soft = false; hear(v); };
    line(SR ? "Go ahead." : "What do you need?"); if (SR) { byVoice = true; hello = false; startMic(); }
  }
  function setup(api) {
    // when Titan opens something from the overlay, the panel gets out of the way
    const nav = f => (...a) => { shut(); return f(...a); }, things = api.things; P = Object.assign({}, api, { app: nav(api.app), home: nav(api.home), chat: nav(api.chat), call: nav(api.call), things: () => things().map(x => Object.assign({}, x, { go: nav(x.go) })) });
    if (typeof PANE !== "undefined" && PANE) return;   // in Split Screen only the main phone rings
    // unlocked, or signed in as the owner, or neither: Titan's button and calls start or stop straight away
    let was = allowed(); setInterval(() => { const now = allowed(); if (now === was) return; was = now; if (!now) { shut(); hush(); stopMic(); if (ringing) ringing.end(); if (root) P.home(); } bubble(); if (APP4) tellApp("drex-owner:" + (now ? 1 : 0)); }, 700); if (was && APP4) tellApp("drex-owner:1");
    setInterval(checkAlarms, 1000); nextLook = Date.now() + 8000; setInterval(lookForNews, 5000); nextJobs = Date.now() + 12000; setInterval(lookForJobs, 5000); setInterval(chatTick, 1000); if (document.body) bubble(); }
  // Werewolf at the table borrows Titan's voice to tell the story, but only on a phone where he's unlocked. Resolves when he has finished (false: he can't speak now)
  window.DrexNarrator = {
    ok: async () => !!(allowed() && VT && ownVoice() && have() && await VT.has(setNow())), stop: () => VT && VT.stop(),
    say: text => new Promise(r => { const late = setTimeout(() => { VT.stop(); r(false); }, 9000); VT.say(split(text, 100), who(), type(), pace(), { start() { clearTimeout(late); }, done() { r(true); }, fail() { clearTimeout(late); r(false); } }); }),
  };
  return { setup, open, allowed, over: { on: overOn, set: v => { save("over", !!v); if (!v) shut(); bubble(); } }, ask: t => hear(t),
    // from Night Desk (games/desk): opens the small panel on top, and answers straight away if there is something to answer
    send: t => { if (!ov) talk(); if (!ov) return false; if (t) { hush(); stopMic(); set("idle"); byVoice = false; hear(t); } return true; }, _t: { sum, span, clockTime, sim, news, parseFact, answer, convert, timeIn, define, fact, steps } };
})();
