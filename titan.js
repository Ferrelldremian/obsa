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
  let P = null, root = null, state = "idle", rec = null, wantMic = false, hearing = false, pending = null, raf = 0, level = 0, speakId = 0, micFails = 0, gone = true, askBody = null, byVoice = false;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem("drex-titan-" + k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem("drex-titan-" + k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = q => root && root.querySelector(q);
  const pick = a => a[Math.random() * a.length | 0];
  const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const mine = () => { const m = (typeof Cloud !== "undefined" && Cloud.me) || {}; return (m.name || m.username || "").split(" ")[0]; };

  // ---------- voice out ----------
  let voices = [];
  const synth = window.speechSynthesis;
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); try { synth.addEventListener("voiceschanged", loadVoices); } catch (e) {} }
  function voice() {
    const en = voices.filter(v => /^en/i.test(v.lang)), like = r => en.find(v => r.test(v.name));
    return like(/daniel|arthur|google uk english male|ryan|george|guy|david|aaron/i) || en.find(v => /GB/i.test(v.lang)) || en[0] || null;
  }
  function hush() { speakId++; if (synth) try { synth.cancel(); } catch (e) {} }
  function speak(text) {
    hush(); const id = speakId; stopMic();
    if (!synth || load("mute", false) || !text) { set("idle"); return after(id); }
    const u = new SpeechSynthesisUtterance(text.replace(/[*_#]/g, "")); const v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
    u.pitch = .55; u.rate = 1; speak.u = u;   // keep a reference: some browsers drop the utterance otherwise
    let ended = false; const done = () => { if (ended) return; ended = true; clearTimeout(guard); if (id === speakId) { set("idle"); after(id); } };
    const guard = setTimeout(done, 3000 + text.length * 110);   // some phones never say they've finished
    u.onend = done; u.onerror = done; u.onboundary = () => { level = 1; };
    set("speaking"); try { synth.speak(u); } catch (e) { done(); }
  }
  // after talking, listen again if hands-free is on or an answer is needed
  function after(id) { setTimeout(() => { if (id === speakId && !gone && !document.hidden && SR && (load("free", false) || (pending && byVoice))) startMic(); }, 250); }

  // ---------- voice in ----------
  function startMic() {
    if (!SR) { say("This browser can't listen, but you can type to me."); const i = $("#ttIn"); if (i) i.focus(); return; }
    if (hearing) return; hush(); wantMic = true;
    rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    let final = ""; const me = rec;
    rec.onstart = () => { hearing = true; set("listening"); };
    rec.onresult = e => { let t = ""; for (const r of e.results) t += r[0].transcript; final = t; level = 1; const h = $("#ttHeard"); if (h) h.textContent = t; };
    rec.onerror = e => {
      if (me !== rec) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") { wantMic = false; save("free", false); paint(); line("I'm not allowed to use the microphone. Allow it for DREX in your browser's settings, or type to me."); }
      else if (e.error === "network") { wantMic = false; line("I need the internet to understand speech. You can still type."); }
      else if (e.error !== "no-speech" && e.error !== "aborted") micFails++;
    };
    rec.onend = () => {
      hearing = false; if (me !== rec) return; rec = null; if (state === "listening") set("idle");
      const t = final.trim(); if (gone) return;
      if (t && wantMic) {
        wantMic = false; micFails = 0;
        const free = load("free", false), m = /^(?:hey |hi |ok |okay |yo )?(?:titan|titans|tighten|tyson)\b[ ,.!?]*(.*)$/i.exec(t);
        // hands-free only answers to its name, so it doesn't react to people talking nearby
        if (free && !m && !pending) { const h = $("#ttHeard"); if (h) h.textContent = "Say “Titan” first"; return again(); }
        byVoice = true; return hear(m ? m[1] || "hello" : t);
      }
      if (load("free", false) && wantMic && micFails < 4) again();
    };
    try { rec.start(); } catch (e) { hearing = false; rec = null; }
  }
  const again = () => setTimeout(() => { if (!gone && !document.hidden && load("free", false) && !hearing && state === "idle") startMic(); }, 600);
  function stopMic() { wantMic = false; const r = rec; rec = null; hearing = false; if (r) try { r.abort(); } catch (e) {} }

  // ---------- what's on screen ----------
  function set(s) { state = s; if (root) { root.dataset.s = s; const b = $("#ttMic"); if (b) b.setAttribute("aria-label", s === "listening" ? "Stop listening" : "Talk to Titan"); const l = $("#ttState"); if (l) l.textContent = { idle: load("free", false) && SR ? "Say “Titan”" : "Tap to talk", listening: "Listening", thinking: "Working on it", speaking: "Speaking" }[s]; } }
  function line(text, acts = [], rows = []) {
    const o = $("#ttOut"); if (!o) return; const l = $("#ttList");
    l.innerHTML = rows.map((r, i) => r.h ? `<h3>${esc(r.h)}</h3>` : `<${r.go ? "button" : "div"} class="ttrow" data-r="${i}"><b>${esc(r.t)}</b><small>${esc(r.s || "")}</small></${r.go ? "button" : "div"}>`).join("");
    l.querySelectorAll("button").forEach(b => b.onclick = () => { P.beep(900, .04); rows[+b.dataset.r].go(); }); o.textContent = text; o.parentElement.scrollTop = 0;
    const a = $("#ttActs"); a.innerHTML = acts.map((x, i) => `<button data-i="${i}" class="${x.alt ? "alt" : ""}">${esc(x.t)}</button>`).join("");
    a.querySelectorAll("button").forEach(b => b.onclick = () => { P.beep(900, .04); acts[+b.dataset.i].go(); });
  }
  function say(text, acts, rows) { line(text, acts, rows); speak(text); }
  // ask yes or no before doing something that reaches another person
  function ask(text, yes, no) {
    pending = { yes: () => { pending = null; yes(); }, no: () => { pending = null; no ? no() : say("Okay, I won't."); }, voice: true };
    say(text, [{ t: "Yes", go: () => pending && pending.yes() }, { t: "No", alt: true, go: () => pending && pending.no() }]);
  }
  async function hear(text) {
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
    if (ringing || !P) return; const due = alarms().find(a => a.at <= Date.now()); if (!due) return;
    save("alarms", alarms().filter(a => a.id !== due.id)); ring(due);
  }
  function ring(a) {
    const late = Date.now() - a.at > 90000, text = a.what ? `Reminder: ${a.what}.` : "Your timer is finished.", full = (late ? `This was for ${clock(a.at)}. ` : "") + text;
    const d = document.createElement("div"); d.className = "ttcall"; d.setAttribute("role", "alertdialog"); d.setAttribute("aria-label", "Titan is calling");
    d.innerHTML = `<div class="ttring"><i></i><i></i><b>T</b></div><h2>Titan</h2><p>${late ? "Missed while DREX was closed" : "is calling you"}</p><div class="ttcb"><button class="no">Dismiss</button><button class="ok">Answer</button></div>`;
    P.host().appendChild(d); const ding = () => { P.beep(740, .12, "triangle"); setTimeout(() => P.beep(990, .16, "triangle"), 160); }; ding();
    let n = 0; const iv = setInterval(() => { ding(); if (navigator.vibrate) try { navigator.vibrate([200, 100, 200]); } catch (e) {} if (++n > 20) clearInterval(iv); }, 1800);
    ringing = d; const end = () => { clearInterval(iv); d.remove(); ringing = null; };
    d.querySelector(".no").onclick = end;
    d.querySelector(".ok").onclick = () => { clearInterval(iv); d.querySelector("p").textContent = full; d.querySelector(".ok").remove(); d.querySelector(".no").textContent = "Done"; d.querySelector(".no").onclick = () => { hush(); end(); }; const m = mine(); speak(`${m ? m + ". " : ""}${full}`); };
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
  const REPO = "Ferrelldremian/obsa", owner = () => !!(typeof Cloud !== "undefined" && Cloud.me && Cloud.me.is_admin);
  const go = u => window.open(u, "_blank", "noopener");
  const asked = () => load("asked", []), cap = x => x ? x[0].toUpperCase() + x.slice(1) : x;
  function codeLink(job) {
    const q = `${cap(job)}\n\nThis is for DREX (this repo). Start from the latest main. For app changes, raise the version in phone.js (APP_V), sw.js (cache name) and index.html (?v=), test at phone size, then push to main. Don't use anything that costs money. Finish with a short summary in plain words.`;
    return `https://claude.ai/code/new?q=${encodeURIComponent(q)}&repo=${encodeURIComponent(REPO)}&branch=main`;
  }
  const askLink = q => "https://claude.ai/new?q=" + encodeURIComponent(cap(q));
  const toClaude = (q, code) => () => { save("asked", [{ q, code: !!code, at: Date.now() }].concat(asked().filter(a => a.q !== q)).slice(0, 20)); go(code ? codeLink(q) : askLink(q)); };
  const ago = t => { const m = Math.max(0, Date.now() - t) / 60000; return m < 2 ? "just now" : m < 60 ? `${m | 0} minutes ago` : m < 120 ? "an hour ago" : m < 1440 ? `${m / 60 | 0} hours ago` : m < 2880 ? "yesterday" : `${m / 1440 | 0} days ago`; };
  let work = null, workAt = 0;
  async function changes() {   // what Claude has changed in DREX, from the public GitHub history
    if (work && Date.now() - workAt < 300000) return work;
    const j = await json(`https://api.github.com/repos/${REPO}/commits?sha=main&per_page=60`);
    work = j.map(c => ({ t: c.commit.message.split("\n")[0].replace(/\s*\((?:app )?v\d+\)$/i, ""), at: Date.parse(c.commit.author.date), by: c.commit.author.name, url: c.html_url })).filter(c => /claude/i.test(c.by) && !/^(merge|posted|app version|bump)\b/i.test(c.t)); workAt = Date.now(); return work;
  }
  const row = c => ({ t: c.t, s: ago(c.at), go: () => go(c.url) });
  async function claudeWork() {
    const w = await changes().catch(() => null); if (!w) return say("I can't reach GitHub right now."); if (!w.length) return say("I can't see any recent work from Claude.");
    const day = w.filter(c => Date.now() - c.at < 86400000).length;
    say(`Claude made ${day || "no"} update${day === 1 ? "" : "s"} in the last day. The latest, ${ago(w[0].at)}: ${w[0].t}.`, [], w.slice(0, 10).map(row));
  }
  async function chats() {
    const a = asked(), w = owner() ? await changes().catch(() => []) : [];
    say(a.length ? `You've sent Claude ${a.length} thing${a.length > 1 ? "s" : ""} from here. The full chats open in Claude.` : "Your chats are kept in Claude, so I can't read them here. I can open them for you.",
      [{ t: "Claude chats", go: () => go("https://claude.ai/recents") }].concat(owner() ? [{ t: "Code sessions", alt: true, go: () => go("https://claude.ai/code") }] : []),
      (a.length ? [{ h: "Sent from Titan" }] : []).concat(a.map(x => ({ t: x.q, s: `${x.code ? "Coding job" : "Question"}, ${ago(x.at)}. Tap to send again`, go: toClaude(x.q, x.code) })), w.length ? [{ h: "What Claude changed" }] : [], w.slice(0, 8).map(row)));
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

  async function brief() {
    const h = new Date().getHours(), m = mine(), out = [`${h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"}${m ? ", " + m : ""}. It's ${clock(Date.now())}, ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.`];
    if (load("place", null)) try { const w = await weather(); if (w) out.push(w); } catch (e) {}
    const acts = [];
    if (signedIn()) {
      const n = Cloud.unread || 0; out.push(n ? `You have ${n} unread message${n > 1 ? "s" : ""}.` : "No new messages."); if (n) acts.push({ t: "Read messages", go: () => P.app("msg") });
      const on = P.online(); if (on.length) out.push(`${on.slice(0, 3).map(uname).join(", ")}${on.length > 3 ? ` and ${on.length - 3} more` : ""} ${on.length > 1 ? "are" : "is"} online.`);
    }
    if (owner()) try {
      const [w, g] = await Promise.all([changes().catch(() => []), stats().catch(() => null)]), d = w.filter(c => Date.now() - c.at < 86400000);
      if (d.length) { out.push(`Claude made ${d.length} update${d.length > 1 ? "s" : ""} to DREX in the last day.`); acts.push({ t: "Claude's updates", alt: true, go: claudeWork }); }
      if (g) { const v = g.games.reduce((a, x) => a + x.visits, 0), on = g.games.reduce((a, x) => a + x.playing, 0); out.push(`Your Roblox games have ${big(v)} visits${on ? `, with ${on} playing` : ""}.`); }
    } catch (e) {}
    const a = alarms().filter(x => x.at > Date.now()).sort((x, y) => x.at - y.at); if (a.length) out.push(`Next up at ${clock(a[0].at)}: ${a[0].what || "your timer"}.`);
    if (!acts.length && !a.length) out.push("Nothing needs you.");
    say(out.join(" "), acts);
  }
  const HELP = "I can call or message people on DREX, open any app or game, set timers and reminders, keep notes, check the weather, do sums and look things up. I can pass questions to Claude, tell you how the Roblox games are doing, and send your location to a friend. Try: Titan, brief me.";
  const JOKES = ["I told my computer I needed a break. It said: no problem, I'll go to sleep.", "Why did the skeleton stay out of the vault? He had no body to go with.", "Why was the pickaxe so tired? It worked itself into the ground.", "I'd tell you a joke about lag, but you might not get it for a while.", "Why don't wizards use lifts? They prefer to take the spell-evator."];

  // ---------- understanding what you said ----------
  async function run(raw) {
    let t = raw.replace(/[’‘]/g, "'").replace(/^(?:hey |ok |okay )?titan[ ,.!]*/i, "").replace(/^(?:please|can you|could you|will you|would you|i want you to|i want to|i'd like to|let's)\s+/i, "").replace(/[.?!]+$/, "").trim(); const n = norm(t); let m;
    if (pending) { if (/^(yes|yeah|yep|yup|sure|do it|send it|send|call|ok|okay|go ahead|confirm)\b/.test(n)) return pending.yes(); if (/^(no|nope|nah|cancel|stop|don t|do not|never mind)\b/.test(n)) return pending.no(); pending = null; }
    if (!n || /^(hello|hi|hey|yo|sup|good (morning|afternoon|evening))$/.test(n)) return /good/.test(n) ? brief() : say(pick([`I'm here${mine() ? ", " + mine() : ""}. What do you need?`, "Titan online. Go ahead.", "Listening. What's the job?"]));
    if (/^(stop|be quiet|shut up|quiet|cancel|never mind|nothing)$/.test(n)) { hush(); set("idle"); return line("Okay."); }
    if (/^(brief me|give me (a|my) (brief|briefing|update|report)|(briefing|update|status|report|daily brief)$|what did i miss|what s (new|up|going on)|catch me up)/.test(n)) return brief();
    if (/^(help|what can you do|what do you do|commands)/.test(n)) return say(HELP);
    if (/^(who are you|what are you|what s your name|introduce yourself)/.test(n)) return say("I'm Titan. I live in this phone, and I run errands for you on DREX.");
    if (/are you (an? )?(ai|real|human|robot|alive|ultron|jarvis)/.test(n)) return say("I'm a program built for DREX. Not a person, and no plans to take over the world.");
    if (/^(thanks|thank you|cheers|nice|good job|well done)/.test(n)) return say(pick(["Anytime.", "That's what I'm here for.", "Easy."]));

    // Claude, the games and locations come before calls and messages, because "tell Claude to…" also sounds like a message
    const C = "(?:claude|cloud|clawed|claud)";
    if (new RegExp(`^(show|open|see|read|list)?( me)?( my| the)? ?(${C} )?(chats|chat history|conversations|sessions)( with ${C})?$`).test(n) && !/messages/.test(n) && (n.includes("cl") || /history|conversations|sessions|my chats|show/.test(n))) return chats();
    if (new RegExp(`(what|show|list|any).*(${C}).*(do|did|done|doing|change|changes|updates|work|made|build|built)`).test(n) || new RegExp(`^${C}s? (updates|work|changes)$`).test(n) || /^what (changed|s changed|is changed)/.test(n)) return claudeWork();
    if ((m = new RegExp(`^(?:ask|tell|get|have|let|message)\\s+${C}\\s*(?:to|about|if|that|,)?\\s+(.+)$`, "i").exec(t)) || (m = new RegExp(`^${C}[ ,]+(.+)$`, "i").exec(t))) {
      const q = m[1], job = /^(build|make|add|fix|code|create|change|update|remove|delete|improve|upgrade|design|redesign|program|write code|finish|continue|put|turn)\b/i.test(q);
      if (job && owner()) return say(`Ready: “${cap(q)}”. Tap to open Claude with your DREX code, then press send.`, [{ t: "Open Claude", go: toClaude(q, true) }, { t: "Just ask", alt: true, go: toClaude(q) }]);
      return say(`Tap to ask Claude: “${cap(q)}”.`, [{ t: "Ask Claude", go: toClaude(q) }]);
    }
    if (owner() && (m = /^(?:code|build|program|develop)\s+(?:me\s+)?(.{4,})$/i.exec(t))) { const q = "Build " + m[1]; return say(`Ready: “${q}”. Tap to open Claude with your DREX code, then press send.`, [{ t: "Open Claude", go: toClaude(q, true) }]); }
    if (/^(how are|how s|how is|show( me)?|what are|tell me about|check|list)( all)? (my|the|our|drex s)( own)?( roblox)? games?( doing| going| stats)?$/.test(n) || /(roblox|game) (stats|numbers|visits)|how many (visits|players|people are playing)/.test(n) && !/ does | for | on /.test(n)) return games();
    if ((m = /^(?:how(?:'s| is| many (?:visits|players) (?:does|for))|codes? for|what(?:'s| is| are) the codes? for|tell me about|(?:stats|visits|numbers) (?:for|on))\s+(.+?)(?:\s+(?:doing|going|have|has))?$/i.exec(t))) { const g = best(m[1], P.games(), x => [x.name]); if (g && g.s >= .72) return games(m[1]); }
    if ((m = /^(?:send|share|give)\s+(?:my|our)\s+location(?:\s+(?:to|with)\s+(.+))?$/i.exec(t)) || (m = /^(?:send|tell|show)\s+(.+?)\s+(?:my location|where i am)$/i.exec(t))) {
      if (!signedIn()) return say("Log in to DREX first."); if (!m[1]) return say("Who should I send it to? Say: send my location to, then their name.");
      const b = best(m[1], await people(), userNames); if (!b || b.s < .7) return say(`I can't find ${m[1]} on DREX.`); return sendPlace(b.x);
    }
    if (/^where (is|are) (everyone|everybody|people|my friends|all)/.test(n) || /locations? of (people|everyone|my friends)/.test(n)) {
      if (!signedIn()) return say("Log in to DREX first."); const seen = new Map(); (await P.shared()).forEach(x => { if (LOC.test(x.body) && !seen.has(x.from)) seen.set(x.from, x); });
      const all = await people(), r = [...seen.values()].map(x => ({ x, u: all.find(u => u.id === x.from) })).filter(q => q.u);
      return say(r.length ? `${r.length} ${r.length > 1 ? "people have" : "person has"} sent you their location.` : "Nobody has sent you their location yet. I only know what people choose to share with you.", [], r.map(q => ({ t: uname(q.u), s: "Sent " + ago(q.x.at), go: () => whereIs(q.u) })));
    }
    if (signedIn() && (m = /^(?:where(?:'s| is)|find|locate)\s+(.+)$/i.exec(t))) { const b = best(m[1], await people(), userNames); if (b && b.s >= .82) return whereIs(b.x); }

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
      pending = null; askBody = confirm; return say(`What should I tell ${uname(u)}?`, [{ t: "Open chat", go: () => { askBody = null; P.chat(u); } }]), pending = { voice: true, yes: () => 0, no: () => { pending = null; askBody = null; say("Okay."); } };
    }
    if (/who (i?s )?online|anyone online/.test(n)) { if (!signedIn()) return say("Log in to DREX first."); const on = P.online(); return say(on.length ? `${on.map(uname).slice(0, 6).join(", ")} ${on.length > 1 ? "are" : "is"} online.` : "Nobody else is online right now."); }
    if (/(any|new|unread|check my|read my|my) (new )?messages?$/.test(n)) { const u = signedIn() ? Cloud.unread || 0 : 0; return say(u ? `You have ${u} unread message${u > 1 ? "s" : ""}.` : "No new messages.", [{ t: "Open Messages", go: () => P.app("msg") }]); }

    // timers, reminders and notes
    if (/^(cancel|delete|clear|stop) (all |my |the )*(timers?|reminders?|alarms?)/.test(n)) { save("alarms", []); return say("All timers and reminders are cleared."); }
    if (/(what|any|my|list|show).*(timers?|reminders?|alarms?)$/.test(n)) { const a = alarms().sort((x, y) => x.at - y.at); return say(a.length ? a.map(x => `${clock(x.at)}: ${x.what || "timer"}`).join(". ") + "." : "You have no reminders."); }
    if (/^(?:remind me|set (?:a |an )?(?:reminder|alarm|timer)|wake me|timer|start a timer|call me|alarm)/.test(n) || /^\w+ (minute|second|hour) timer$/.test(n)) {
      const s = span(t), at = s ? Date.now() + s * 1000 : clockTime(t); if (!at) return say("When? Try: remind me to feed the cat in 20 minutes, or at 7 pm.");
      let what = t.replace(/^(?:remind me|set (?:a |an )?(?:reminder|alarm|timer)|wake me up|wake me|call me|start a timer|timer|alarm)\s*/i, "").replace(/\b(?:in|for)\s+(?:(?:\d+(?:\.\d+)?|[a-z]+)(?:\s+an?)?[ -]*(?:seconds?|secs?|minutes?|mins?|hours?|hrs?)\b(?:\s*and\s*)?)+/i, "").replace(/\bat \d{1,2}(?:[:. ]\d{2})?\s*(?:a\.?m\.?|p\.?m\.?)?/i, "").replace(/^\s*(?:to|about|that|for)\s+/i, "").replace(/\s+/g, " ").trim();
      if (/^(\d+|\w+)? ?(minute|second|hour)s? ?(timer)?$/i.test(what)) what = ""; what = what.replace(/\bmy\b/gi, "your").replace(/\bi\b/gi, "you").replace(/\bme\b/gi, "you");
      addAlarm(at, what); return say(`${s ? `Okay, ${spoken(s)}.` : `Okay, ${clock(at)}.`}${what ? ` I'll remind you: ${what}.` : ""} Keep DREX open so I can call you.`);
    }
    if (/^(read|show|what are|open)( me)? my notes?$/.test(n) || n === "notes" || n === "my notes") { const a = load("notes", []); return say(a.length ? `Your notes: ${a.map((x, i) => `${i + 1}, ${x}`).join(". ")}.` : "You have no notes yet.", a.length ? [{ t: "Clear notes", alt: true, go: () => ask("Delete all your notes?", () => { save("notes", []); say("Notes cleared."); }) }] : []); }
    if ((m = /^(?:remember(?: that)?|note(?: that| down)?|make a note(?: that| to)?|take a note|write down)[ :,]+(.+)$/i.exec(t))) { save("notes", load("notes", []).concat(m[1]).slice(-30)); return say("Noted."); }

    // the time, the weather, sums
    if (/(what|tell me).*\btime\b|^time$/.test(n) && !/ in [a-z]/.test(n)) return say(`It's ${clock(Date.now())}.`);
    if (/what.*(date|day)\b|^date$/.test(n) && !/ (was|is|of) (?!it|today|the date|the day)/.test(n)) return say(`It's ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.`);
    if (/weather|temperature|forecast|is it (going to )?rain|will it rain|umbrella/.test(n)) {
      m = /\b(?:in|for|at)\s+(?!the\b|today|tomorrow)([a-z .'-]+?)(?:\s+(?:today|tomorrow|now))?$/i.exec(t); const w = await weather(m && m[1], /tomorrow/.test(n)).catch(() => 0);
      if (w === 0) return say("I can't reach the weather right now."); if (!w) return say(m ? `I don't know a place called ${m[1]}.` : "I can't see where you are. Tell me your city, like: my city is Cyberjaya."); return say(w);
    }
    if ((m = /^(?:my city is|i live in|i'm in|i am in|set my city to)\s+(.+)$/i.exec(t))) { const p = await place(m[1]).catch(() => null); if (!p) return say(`I don't know a place called ${m[1]}.`); save("place", p); return say(`Got it. I'll use ${p.name} for the weather.`); }
    const v = sum(t); if (v !== null) return say(Number.isNaN(v) ? "That can't be worked out." : `${v.toLocaleString("en-US", { maximumFractionDigits: 6 })}.`);
    if (/flip a coin|heads or tails|toss a coin/.test(n)) return say(pick(["Heads.", "Tails."]));
    if (/roll (a |the )?(dice|die)/.test(n)) return say(`${1 + (Math.random() * 6 | 0)}.`);
    if (/joke|make me laugh|something funny/.test(n)) return say(pick(JOKES));
    if (/^(go )?(home|to the home screen|close|exit|bye|goodbye)$/.test(n)) { say("Later."); return setTimeout(() => { if (!gone) P.home(); }, 700); }

    // searching and opening
    if ((m = /^(?:search|look up|google|find)\s+(?:(youtube|google|the web|online)\s+for\s+|for\s+)?(.+?)(?:\s+on\s+(youtube|google))?$/i.exec(t))) {
      const yt = /youtube/i.test(m[1] || m[3] || ""), url = (yt ? "https://www.youtube.com/results?search_query=" : "https://www.google.com/search?q=") + encodeURIComponent(m[2]);
      return say(`Here's ${yt ? "YouTube" : "Google"} for ${m[2]}. Tap to open it.`, [{ t: "Open " + (yt ? "YouTube" : "Google"), go: () => window.open(url, "_blank", "noopener") }]);
    }
    const all = P.things(), cmd = /^(?:open|launch|start|play|go to|show me|show|take me to|run|load)\s+(?:the\s+|my\s+|up\s+)?(.+?)(?:\s+(?:app|game))?$/i.exec(t), b = best(cmd ? cmd[1] : t, all, x => [x.name].concat(x.also || []));
    if (b && b.s >= (cmd ? .66 : .9)) {
      if (b.x.out) return say(`${b.x.name} opens in ${b.x.out}. Tap to go.`, [{ t: "Open " + b.x.name, go: b.x.go }]);
      line(`Opening ${b.x.name}.`); speak(`Opening ${b.x.name}.`); return setTimeout(() => { if (!gone) b.x.go(); }, 650);
    }
    if (cmd) return say(`I don't have ${cmd[1]} on this phone.`, [{ t: "See all games", go: () => P.app("arcade") }]);

    // anything that sounds like a question
    if ((m = /^(?:who|what|where|when|which|why|how|tell me about|explain|define|do you know)\b(?:'s|\s+(?:is|are|was|were|does|do|did|about))?\s*(.+)$/i.exec(t))) {
      const f = await fact(m[1].replace(/^(?:an?|the)\s+/i, "")).catch(() => 0);
      if (f === 0) return say("I can't look that up without the internet."); if (f) return say(sim(m[1].replace(/^(?:an?|the)\s+/i, ""), f.title) >= .8 ? f.text : `The closest I found is ${f.title}. ${f.text}`, [{ t: "Ask Claude", go: toClaude(t) }, { t: "Wikipedia", alt: true, go: () => go(f.url) }]);
    }
    say("I don't know that one, but Claude might.", [{ t: "Ask Claude", go: toClaude(t) }, { t: "What can you do?", alt: true, go: () => say(HELP) }]);
  }
  const run0 = run;   // when Titan has asked "what should I tell them?", the next thing you say is the message
  run = async raw => { if (askBody) { const f = askBody; askBody = null; pending = null; if (/^(cancel|never mind|nothing|stop)\b/i.test(raw)) return say("Okay."); return f(raw[0].toUpperCase() + raw.slice(1)); } return run0(raw); };

  // ---------- the core: a slowly turning lattice that reacts to its state ----------
  function core(cv) {
    const c = cv.getContext("2d"), G = (1 + Math.sqrt(5)) / 2, V = [], E = [], calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    for (const a of [-1, 1]) for (const b of [-G, G]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
    const mid = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(...V[i].map((x, k) => x - V[j][k])) < 2.1) mid.push(V[i].map((x, k) => (x + V[j][k]) / 2));
    const N = V.concat(mid).map(p => { const l = Math.hypot(...p); return p.map(x => x / l); });
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if (Math.hypot(...N[i].map((x, k) => x - N[j][k])) < .64) E.push([i, j]);
    const COL = { idle: [255, 122, 48], listening: [70, 220, 255], thinking: [176, 120, 255], speaking: [255, 196, 84] }, now = [255, 122, 48]; let W = 0, H = 0, dpr = 1, spin = 0, last = performance.now(), lv = 0;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    size(); const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro && ro.observe(cv);
    const frame = t => {
      if (gone || !cv.isConnected) { ro && ro.disconnect(); return; } raf = requestAnimationFrame(frame); if (document.hidden) return;
      const dt = Math.min(.05, (t - last) / 1000); last = t; const T = t / 1000, to = COL[state] || COL.idle; for (let k = 0; k < 3; k++) now[k] += (to[k] - now[k]) * Math.min(1, dt * 6);
      level = Math.max(0, level - dt * 2.4); const busy = state === "speaking" ? .35 + .3 * Math.abs(Math.sin(T * 7) * Math.sin(T * 3.1)) : state === "listening" ? .18 : state === "thinking" ? .12 : .04; lv += (Math.min(1, busy + level * .5) - lv) * Math.min(1, dt * 9);
      if (!calm) spin += dt * (state === "thinking" ? 2.4 : state === "idle" ? .35 : .8);
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); const cx = W / 2, cy = H / 2, R = Math.min(W, H) * .31, rgb = now.map(Math.round).join(",");
      let g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 1.65); g.addColorStop(0, `rgba(${rgb},${.42 + lv * .4})`); g.addColorStop(.35, `rgba(${rgb},.13)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const sy = Math.sin(spin), cyy = Math.cos(spin), sx = Math.sin(.45 + (calm ? 0 : Math.sin(T * .3) * .2)), cxx = Math.cos(.45);
      const Q = N.map((p, i) => { const w = 1 + (calm ? 0 : lv * .42 * Math.sin(T * 5 + i * 1.7)), x = p[0] * w, y = p[1] * w, z = p[2] * w, x2 = x * cyy + z * sy, z2 = z * cyy - x * sy, y2 = y * cxx - z2 * sx, z3 = z2 * cxx + y * sx, s = 1 / (1.9 - z3 * .45) * 1.9; return [cx + x2 * R * s, cy + y2 * R * s, z3]; });
      c.lineCap = "round"; for (const [a, b] of E) { const z = (Q[a][2] + Q[b][2]) / 2, o = .14 + (z + 1) * .36; c.strokeStyle = `rgba(${rgb},${o})`; c.lineWidth = .7 + (z + 1) * .9; c.beginPath(); c.moveTo(Q[a][0], Q[a][1]); c.lineTo(Q[b][0], Q[b][1]); c.stroke(); }
      for (const q of Q) { c.fillStyle = `rgba(255,${230 - 10 * (1 - q[2])},${200 + 20 * q[2]},${.25 + (q[2] + 1) * .36})`; c.beginPath(); c.arc(q[0], q[1], 1 + (q[2] + 1) * 1.2, 0, 7); c.fill(); }
      const k = R * (.24 + lv * .16); g = c.createRadialGradient(cx, cy, 0, cx, cy, k); g.addColorStop(0, "#fff"); g.addColorStop(.45, `rgba(${rgb},.95)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, k, 0, 7); c.fill();
      for (let i = 0; i < 2; i++) { const r = R * (1.42 + i * .16), a = (calm ? 0 : T * (i ? -.5 : .35)) + i, n = i ? 3 : 2; c.strokeStyle = `rgba(${rgb},${.55 - i * .22})`; c.lineWidth = i ? 1.2 : 2.4; for (let j = 0; j < n; j++) { const s = a + j * 2 * Math.PI / n; c.beginPath(); c.arc(cx, cy, r, s, s + (i ? .9 : 1.5) + lv); c.stroke(); } }
    };
    raf = requestAnimationFrame(frame);
  }
  function paint() { const f = $("#ttFree"), m = $("#ttMute"); if (f) { f.classList.toggle("on", load("free", false)); f.setAttribute("aria-pressed", load("free", false)); } if (m) { m.classList.toggle("on", !load("mute", false)); m.setAttribute("aria-pressed", !load("mute", false)); m.textContent = load("mute", false) ? "Voice off" : "Voice on"; } set(state); }

  function open(same) {
    gone = true; cancelAnimationFrame(raf); P.colors();
    const s = P.screen("Titan", `<div class="ttbox"><div class="ttopt">${SR ? `<button id="ttFree">Hands-free</button>` : ""}<button id="ttMute"></button></div>
      <button class="ttorb" id="ttMic" aria-label="Talk to Titan"><canvas></canvas><span id="ttState"></span></button>
      <div class="ttsay" aria-live="polite"><p id="ttHeard"></p><p id="ttOut"></p></div><div class="ttacts" id="ttActs"></div><div class="ttlist" id="ttList"></div>
      <div class="ttchips">${["Brief me"].concat(owner() ? ["What did Claude do?", "How are my games?", "Show my chats"] : ["How are the games?"], ["What's the weather?", "Who's online?", "Play Trio", "Timer for 5 minutes", "Tell me a joke"]).map(x => `<button>${esc(x)}</button>`).join("")}</div>
      <form class="ttform" id="ttForm"><input id="ttIn" placeholder="Or type to Titan" autocomplete="off" maxlength="300" aria-label="Type to Titan"><button aria-label="Send">➤</button></form>
      ${SR ? `<div class="ttnote">Your browser turns speech into text, usually on Google's or Apple's servers. DREX doesn't save it.</div>` : ""}</div>`, "titan", same, () => open(true));
    root = s; gone = false; pending = null; askBody = null; state = "idle"; paint(); core(s.querySelector("canvas"));
    P.onLeave(() => { gone = true; pending = null; askBody = null; stopMic(); hushSoon(); cancelAnimationFrame(raf); root = null; });
    $("#ttMic").onclick = () => { if (state === "listening") { const r = rec; if (r) try { r.stop(); } catch (e) {} return; } hush(); set("idle"); micFails = 0; startMic(); };
    $("#ttForm").onsubmit = e => { e.preventDefault(); const i = $("#ttIn"), v = i.value.trim(); if (!v) return; i.value = ""; i.blur(); hush(); stopMic(); byVoice = false; hear(v); };
    s.querySelectorAll(".ttchips button").forEach(b => b.onclick = () => { hush(); stopMic(); byVoice = false; hear(b.textContent); });
    $("#ttMute").onclick = () => { const m = !load("mute", false); save("mute", m); if (m) { hush(); set("idle"); } paint(); if (!m) speak("Voice on."); };
    if ($("#ttFree")) $("#ttFree").onclick = () => { const f = !load("free", false); save("free", f); micFails = 0; paint(); if (f) say("Hands-free is on. Start with my name: Titan."); else { stopMic(); set("idle"); line("Hands-free is off. Tap the core to talk."); } };
    if (!same) say(pick([`Titan online${mine() ? ". Hello, " + mine() : ""}. What do you need?`, `I'm awake${mine() ? ", " + mine() : ""}. What's the job?`])); else line("Ready when you are.");
  }
  // let "Opening Trio." finish, but don't keep talking over a game
  function hushSoon() { const id = speakId; setTimeout(() => { if (id === speakId) hush(); }, 900); }
  function setup(api) { P = api; setInterval(checkAlarms, 1000); }
  return { setup, open, ask: t => hear(t), _t: { sum, span, clockTime, sim } };
})();
