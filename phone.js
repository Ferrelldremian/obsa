"use strict";
// =====================================================================
// DREX phone: a game-style smartphone home screen. Every app on it opens
// a part of DREX, a page of this site, or the Werewolf game.
// =====================================================================
const Phone = (() => {
  const THEMES = [["Blue", "#2f7fd0", "#1d4f86"], ["Green", "#2e9e4f", "#1b5e30"], ["Red", "#c8302c", "#7a1a18"], ["Orange", "#e07b1a", "#8a4a0e"],
    ["Grey", "#6b7280", "#374151"], ["Purple", "#7c3aed", "#4c1d95"], ["Pink", "#db2777", "#831843"], ["Gold", "#c99a1d", "#7a5d10"]];
  const opt = (k, d) => { try { const v = localStorage.getItem("drex-phone-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const setOpt = (k, v) => { try { localStorage.setItem("drex-phone-" + k, JSON.stringify(v)); } catch (e) {} };
  const svg = p => `<svg viewBox="0 0 24 24">${p}</svg>`;
  const ICONS = {
    drex: `<span class="lg">DX</span>`,
    msg: svg('<path d="M4 5h16v11H9l-5 4z"/>'),
    contacts: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),
    web: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'),
    race: svg('<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>'),
    wolf: svg('<path d="M4 4l4 5h8l4-5v9l-3 5-5 3-5-3-3-5z"/><path d="M9 13h.01M15 13h.01"/>'),
    cam: svg('<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="4"/>'),
    reels: svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 9l5 3-5 3z"/><path d="M3 8h18"/>'),
    wolfnet: svg('<path d="M4 4l4 5h8l4-5v9l-3 5-5 3-5-3-3-5z"/><circle cx="18.5" cy="18.5" r="3.5" fill="#22c55e" stroke="none"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  };
  const APPS = [
    { id: "drex", name: "DREX", c: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)", go: () => toDrex("home") },
    { id: "wolf", name: "Werewolf", c: "#7a1a18", go: () => frame("Werewolf", "werewolf.html") },
    { id: "wolfnet", name: "Wolf Online", c: "#3f0d0c", go: () => wolfOnline() },
    { id: "web", name: "DrexNet", c: "#2f7fd0", go: () => frame("DrexNet", "web/") },
    { id: "contacts", name: "Contacts", c: "#e07b1a", go: () => contacts() },
    { id: "msg", name: "Messages", c: "#2e9e4f", go: () => toDrex("inbox") },
    { id: "cam", name: "Camera", c: "#374151", go: () => camera() },
    { id: "race", name: "Gap Runner", c: "#111827", go: () => frame("Gap Runner", "game.html") },
    { id: "gear", name: "Settings", c: "#6b7280", go: () => settings() },
  ];
  let el, depth = 0, sel = -1, ac = null, lastHash = location.hash;

  // ---------- little phone sounds, made in the browser ----------
  function beep(f = 880, d = .05, type = "square") {
    if (!opt("sound", true)) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.06, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d);
      o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }

  function build() {
    el = document.createElement("div"); el.id = "phone"; el.hidden = true;
    el.innerHTML = `<div class="shell"><div class="wall"></div>
      <div class="stat"><span class="car">DREX</span><svg viewBox="0 0 18 14"><rect x="0" y="10" width="3" height="4"/><rect x="5" y="7" width="3" height="7"/><rect x="10" y="4" width="3" height="10"/><rect x="15" y="0" width="3" height="14"/></svg><span class="sp"></span><span class="bat"><span id="phBatT"></span><i></i></span></div>
      <div class="bar"><button class="back" id="phBack" hidden aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="t" id="phTitle">DREX</span><span class="clock" id="phClock"></span></div>
      <div class="home"><div class="grid">${APPS.map((a, i) => `<button class="app" data-i="${i}" style="--c:${a.c}" aria-label="${a.name}">${ICONS[a.id]}<span class="bd" id="phBd-${a.id}"></span></button>`).join("")}</div>
        <div class="big"><b id="phBig"></b><span id="phDay"></span></div><div class="dots"><i class="on"></i><i></i><i></i></div></div>
      <div class="scr" id="phScr"></div>
      <div class="hint">Tap an app to open it</div></div>`;
    document.body.appendChild(el);
    el.querySelectorAll(".app").forEach(b => {
      b.addEventListener("pointerdown", () => highlight(+b.dataset.i));
      b.addEventListener("click", () => openApp(+b.dataset.i));
    });
    el.querySelector("#phBack").onclick = () => history.back();
    theme(opt("theme", 0)); tick(); setInterval(tick, 15000);
    if (navigator.getBattery) navigator.getBattery().then(b => { const up = () => { el.querySelector(".bat i").style.setProperty("--b", Math.round(b.level * 100) + "%"); }; up(); b.onlevelchange = up; }).catch(() => {});
    addEventListener("keydown", e => {
      if (el.hidden || el.classList.contains("inapp")) return;
      const k = e.key; if (!/^Arrow|Enter$/.test(k)) return; e.preventDefault();
      if (k === "Enter") return sel >= 0 && openApp(sel);
      const s = sel < 0 ? 0 : sel, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k];
      highlight((s + d + 9) % 9);
    });
    // the app pages inside the phone ask to go back to DREX through this message
    addEventListener("message", e => {
      if (e.origin !== location.origin || !e.data || e.data.drexPhone !== "open") return;
      const h = e.data.hash || "";
      toDrex("home"); if (h) setTimeout(() => { location.hash = h; }, 50);
    });
    addEventListener("popstate", onPop);
    addEventListener("drex-online", () => { tick(); if (el.querySelector("#phScr .contacts")) contacts(true); });
  }
  function tick() {
    const d = new Date(), t = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    el.querySelector("#phClock").textContent = t; el.querySelector("#phBig").textContent = t;
    el.querySelector("#phDay").textContent = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
    const dm = (document.getElementById("dmBadge") || {}).textContent || "";
    el.querySelector("#phBd-msg").textContent = dm === "0" ? "" : dm;
    const on = (typeof Live !== "undefined") ? Live.online.size : 0, cb = el.querySelector("#phBd-contacts"); cb.textContent = on ? on : ""; cb.classList.toggle("live", !!on);
  }
  function theme(i) {
    const t = THEMES[i] || THEMES[0];
    el.style.setProperty("--ph", t[1]); el.style.setProperty("--ph2", t[2]);
  }
  function title(t) { el.querySelector("#phTitle").textContent = t; }
  function highlight(i) {
    sel = i; el.querySelectorAll(".app").forEach((b, k) => b.classList.toggle("sel", k === i));
    title(i >= 0 ? APPS[i].name : "DREX"); beep(1200, .03);
  }
  function openApp(i) { highlight(i); beep(660, .08, "triangle"); setTimeout(() => APPS[i].go(), 90); }

  // ---------- screens inside the phone ----------
  let cleanup = null;
  function leave() { if (cleanup) { const c = cleanup; cleanup = null; try { c(); } catch (e) {} } }
  function screen(name, html, cls = "", same) {
    leave();
    const s = el.querySelector("#phScr"); s.className = "scr " + cls; s.innerHTML = html; s.scrollTop = 0;
    el.classList.add("inapp"); el.querySelector("#phBack").hidden = false; title(name);
    if (!same) { depth++; history.pushState({ drexPhone: depth }, ""); }
    return s;
  }
  function home() {
    leave();
    const s = el.querySelector("#phScr"); s.innerHTML = "";
    el.classList.remove("inapp"); el.querySelector("#phBack").hidden = true; highlight(-1); title("DREX");
  }
  function frame(name, src) { screen(name, `<iframe src="${src}" title="${name}" allow="autoplay; fullscreen; camera; microphone"></iframe>`, "frame"); }
  // the multiplayer Werewolf game lives on the old site; some browsers block it inside the phone, so offer a full-screen link too
  function wolfOnline() {
    const url = "https://obsa.wuaze.com/werewolf/";
    screen("Wolf Online", `<a class="openfull" href="${url}" target="_blank" rel="noopener">Open full screen ↗</a><iframe src="${url}" title="Werewolf online" allow="autoplay; fullscreen; clipboard-write"></iframe>`, "frame wolfnet");
  }
  async function contacts(same) {
    const s = screen("Contacts", `<div class="contacts"><div class="sec">Loading…</div></div>`, "", same);
    const box = s.querySelector(".contacts");
    let friends = [];
    if (Cloud.user) {
      try {
        const { data } = await Cloud.sb.from("follows").select("followee, who:profiles!follows_followee_fkey(id, username, name, avatar_path)").eq("follower", Cloud.user.id).eq("status", "accepted");
        const rows = (data || []).map(r => r.who).filter(Boolean);
        const urls = await Cloud.urlsFor(rows.map(r => r.avatar_path));
        friends = rows.map(r => ({ id: r.id, username: r.username, name: r.name, pic: urls[r.avatar_path] || "" }));
      } catch (e) {}
      // people you've messaged count as contacts too
      (Cloud.threads || []).forEach(t => { if (!friends.some(f => f.id === t.user.id)) friends.push(t.user); });
    }
    const live = (typeof Live !== "undefined") ? [...Live.online.values()] : [];
    const people = new Map(); live.forEach(u => people.set(u.id, u)); friends.forEach(u => people.set(u.id, Object.assign({}, people.get(u.id) || {}, u)));
    contacts.people = people;
    const av = (pic, txt) => `<span class="av" style="${pic ? `background-image:url(${pic})` : ""}">${pic ? "" : esc(txt)}</span>`;
    const row = u => { const on = (typeof Live !== "undefined") && Live.isOnline(u.id);
      return `<button class="row" data-u="${u.id}">${av(u.pic, (u.username || "?").slice(0, 2).toUpperCase())}<span>${esc(u.name || u.username)}<small>@${esc(u.username)}</small></span><span class="dot ${on ? "on" : ""}">${on ? "Online" : "Offline"}</span></button>`; };
    const onl = [...people.values()].filter(u => (typeof Live !== "undefined") && Live.isOnline(u.id)), off = [...people.values()].filter(u => !((typeof Live !== "undefined") && Live.isOnline(u.id)));
    box.innerHTML = !Cloud.user
      ? `<div class="note">Log in to DREX to see who's online, call them and send messages.</div><button class="row" id="phLogin">Log in or sign up</button>`
      : (onl.length ? `<div class="sec">Online now · ${onl.length}</div>` + onl.map(row).join("") : `<div class="note">Nobody else is online right now. You can still message anyone below, they'll get it later.</div>`) +
        (off.length ? `<div class="sec">Offline</div>` + off.map(row).join("") : "") +
        `<button class="row" id="phFind">Find people on DREX</button>`;
    box.insertAdjacentHTML("beforeend", `<div class="sec">Werewolf characters</div>` + BOTS.map(b => `<button class="row" data-h="${b.h}">${av(`avatars/${b.h}.jpg`, "")}<span>${esc(b.n)}<small>${esc(b.roleName)}</small></span><span class="tag">BOT</span></button>`).join(""));
    box.querySelectorAll(".row[data-h]").forEach(r => r.onclick = () => contactCard({ bot: botBy(r.dataset.h) }));
    box.querySelectorAll(".row[data-u]").forEach(r => r.onclick = () => contactCard({ user: people.get(r.dataset.u) }));
    const li = box.querySelector("#phLogin"); if (li) li.onclick = () => toDrex(null, () => Cloud.openAuth("login"));
    const fp = box.querySelector("#phFind"); if (fp) fp.onclick = () => toDrex("explore", () => { const q = document.getElementById("q"); q && q.focus(); });
  }
  function contactCard({ bot, user }) {
    const name = bot ? bot.n : user.name || user.username, pic = bot ? `avatars/${bot.h}.jpg` : user.pic;
    const s = screen(name, `<div class="card"><div class="av" style="${pic ? `background-image:url(${pic})` : ""}"></div><h2>${esc(name)}</h2>
      <p>${bot ? `${esc(bot.roleName)} · <b>bot</b> (scripted character)` : "@" + esc(user.username)}</p>
      <div class="btns"><button id="phCall">Call</button><button id="phText">Message</button><button id="phProf">Profile</button></div></div>`);
    // bots aren't on the DREX app any more: their "profile" is their DrexNet site, and texting them isn't possible
    if (bot && !igBot(bot.h)) { const t = s.querySelector("#phText"); t.textContent = "Website"; t.onclick = () => frame(bot.n, `web/${bot.site}.html`);
      s.querySelector("#phProf").hidden = true; }
    else s.querySelector("#phText").onclick = () => bot ? toDrex(null, () => openChat(bot.h)) : toDrex(null, () => Cloud.openChat(user.id));
    s.querySelector("#phProf").onclick = () => bot ? toDrex(null, () => openBotProfile(bot.h)) : toDrex(null, () => Cloud.openProfile(user.id));
    const cb = s.querySelector("#phCall");
    if (user) {
      const on = (typeof Live !== "undefined") && Live.isOnline(user.id);
      if (!on) { cb.disabled = true; cb.textContent = "Offline"; }
      cb.onclick = () => Live.callUser(user);
      s.querySelector("p").insertAdjacentHTML("beforeend", ` · <span class="dot ${on ? "on" : ""}">${on ? "Online" : "Offline"}</span>`);
    } else cb.onclick = () => call(name, pic, true);
  }
  function call(name, pic, bot) {
    const c = document.createElement("div"); c.className = "call";
    c.innerHTML = `<span class="av" style="${pic ? `background-image:url(${pic})` : ""}"></span><b>${esc(name)}</b><span id="phCallSt">Calling…</span><button aria-label="Hang up">✕</button>`;
    el.querySelector(".shell").appendChild(c);
    let n = 0; const ring = setInterval(() => { beep(440, .35, "sine"); setTimeout(() => beep(480, .35, "sine"), 400); if (++n === 3) end(bot ? "No answer. They're busy hunting tonight 🐺" : "No answer. Send them a message instead."); }, 1600);
    beep(440, .35, "sine");
    function end(msg) { clearInterval(ring); const st = c.querySelector("#phCallSt"); if (st) st.textContent = msg; setTimeout(() => c.remove(), 1800); }
    c.querySelector("button").onclick = () => { clearInterval(ring); c.remove(); beep(300, .12); };
  }
  // ---------- camera: a real viewfinder using the phone's camera ----------
  function camera() {
    const s = screen("Camera", `<div class="cam">
      <video id="camV" autoplay playsinline muted></video><img id="camShot" hidden alt=""><video id="camClip" hidden playsinline controls loop></video>
      <div class="camTop"><span id="camRec" hidden>● REC <b id="camT">0:00</b></span></div>
      <div class="camMsg" id="camMsg" hidden></div>
      <div class="camModes"><button data-m="photo" class="on">Photo</button><button data-m="video">Video</button></div>
      <div class="camBar"><button id="camLast" class="last" aria-label="Last shot"></button><button id="camShut" class="shut" aria-label="Take photo"></button><button id="camFlip" class="flip" aria-label="Flip camera">⟲</button></div>
      <div class="camAfter" hidden><button id="camRetake">Retake</button><button id="camSave">Save</button><button id="camPost" class="go">Post to DREX</button></div>
      <input type="file" id="camFile" accept="image/*,video/*" capture="environment" hidden></div>`, "camscr");
    let stream = null, facing = "environment", mode = "photo", rec = null, chunks = [], recT = 0, recTimer = null, shot = null;
    const $c = q => s.querySelector(q), v = $c("#camV");
    async function startCam() {
      stopCam();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fallback("This browser can't open the camera here.");
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1080 }, height: { ideal: 1920 } }, audio: mode === "video" });
        v.srcObject = stream; v.classList.toggle("mirror", facing === "user"); $c("#camMsg").hidden = true;
      } catch (e) { fallback(e && e.name === "NotAllowedError" ? "Camera access was blocked. Allow it in your browser settings, or use your phone's camera app." : "Couldn't start the camera."); }
    }
    function stopCam() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
    function fallback(msg) {
      const m = $c("#camMsg"); m.hidden = false;
      m.innerHTML = `<p>${esc(msg)}</p><button id="camNative">Open the camera app</button>`;
      m.querySelector("#camNative").onclick = () => $c("#camFile").click();
    }
    $c("#camFile").onchange = e => { const f = e.target.files[0]; if (f) review(f); };
    function review(file) {
      shot = file; stopCam(); const url = URL.createObjectURL(file), vid = file.type.startsWith("video");
      v.hidden = true; $c(".camModes").hidden = true; $c(".camBar").hidden = true; $c(".camAfter").hidden = false; $c("#camMsg").hidden = true;
      if (vid) { const c = $c("#camClip"); c.src = url; c.hidden = false; c.play().catch(() => {}); } else { const i = $c("#camShot"); i.src = url; i.hidden = false; }
      const l = $c("#camLast"); l.style.backgroundImage = vid ? "" : `url(${url})`;
    }
    function back() {
      shot = null; $c("#camShot").hidden = true; const c = $c("#camClip"); c.pause(); c.hidden = true; v.hidden = false;
      $c(".camModes").hidden = false; $c(".camBar").hidden = false; $c(".camAfter").hidden = true; startCam();
    }
    function snap() {
      if (!stream) return $c("#camFile").click();
      const c = document.createElement("canvas"); c.width = v.videoWidth || 1080; c.height = v.videoHeight || 1920; const x = c.getContext("2d");
      if (facing === "user") { x.translate(c.width, 0); x.scale(-1, 1); }
      x.drawImage(v, 0, 0, c.width, c.height); beep(1500, .05);
      s.querySelector(".cam").classList.add("flash"); setTimeout(() => s.querySelector(".cam").classList.remove("flash"), 200);
      c.toBlob(b => review(new File([b], `drex-${Date.now()}.jpg`, { type: "image/jpeg" })), "image/jpeg", .92);
    }
    function record() {
      if (!stream) return $c("#camFile").click();
      if (rec) { rec.stop(); return; }
      if (!window.MediaRecorder) return toast("Video recording isn't supported in this browser.");
      const type = ["video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].find(t => MediaRecorder.isTypeSupported(t)) || "";
      chunks = []; rec = new MediaRecorder(stream, type ? { mimeType: type } : {});
      rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      rec.onstop = () => { clearInterval(recTimer); $c("#camRec").hidden = true; $c("#camShut").classList.remove("rec");
        const t = rec.mimeType || type || "video/webm"; const b = new Blob(chunks, { type: t.split(";")[0] }); rec = null;
        review(new File([b], `drex-${Date.now()}.${t.includes("mp4") ? "mp4" : "webm"}`, { type: t.split(";")[0] })); };
      rec.start(250); recT = Date.now(); $c("#camRec").hidden = false; $c("#camShut").classList.add("rec");
      recTimer = setInterval(() => { const sec = Math.floor((Date.now() - recT) / 1000); $c("#camT").textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; if (sec >= 60) rec && rec.stop(); }, 250);
    }
    $c("#camShut").onclick = () => mode === "photo" ? snap() : record();
    $c("#camFlip").onclick = () => { if (rec) return; facing = facing === "user" ? "environment" : "user"; startCam(); };
    s.querySelectorAll(".camModes button").forEach(b => b.onclick = () => { if (rec) return; mode = b.dataset.m; s.querySelectorAll(".camModes button").forEach(x => x.classList.toggle("on", x === b)); $c("#camShut").classList.toggle("vid", mode === "video"); startCam(); });
    $c("#camLast").onclick = () => $c("#camFile").click();
    $c("#camRetake").onclick = back;
    $c("#camSave").onclick = () => { if (!shot) return; const a = document.createElement("a"); a.href = URL.createObjectURL(shot); a.download = shot.name; a.click(); toast("Saved"); };
    $c("#camPost").onclick = () => { if (!shot) return; const f = shot; toDrex(null, () => openUploadWith(f)); };
    cleanup = () => { if (rec) try { rec.stop(); } catch (e) {} stopCam(); };
    startCam();
  }
  function settings() {
    const s = screen("Settings", "");
    const draw = () => {
      const th = opt("theme", 0);
      s.innerHTML = `<div class="sec">Theme</div><div class="swatches">${THEMES.map((t, i) => `<button data-t="${i}" class="${i === th ? "on" : ""}" style="--c:${t[1]}" aria-label="${t[0]}"></button>`).join("")}</div>
        <div class="sec">Phone</div>
        <button class="row" id="phSnd">Phone sounds<span class="tog ${opt("sound", true) ? "on" : ""}"></span></button>
        <div class="sec">Account</div>
        ${Cloud.user ? `<button class="row" id="phOut">Log out @${esc(Cloud.me ? Cloud.me.username : "")}</button>` : `<button class="row" id="phIn">Log in or sign up</button>`}
        ${typeof installed === "function" && !installed() ? `<button class="row" id="phInst">Install the DREX app</button>` : ""}
        <div class="note">DREX phone · Calls are direct voice calls between phones. Some networks block them; messages always work.</div>`;
      s.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { setOpt("theme", +b.dataset.t); theme(+b.dataset.t); beep(990, .04); draw(); });
      s.querySelector("#phSnd").onclick = () => { setOpt("sound", !opt("sound", true)); draw(); beep(); };
      const o = s.querySelector("#phOut"); if (o) o.onclick = async () => { await Cloud.logout(); draw(); };
      const li = s.querySelector("#phIn"); if (li) li.onclick = () => toDrex(null, () => Cloud.openAuth("login"));
      const ins = s.querySelector("#phInst"); if (ins) ins.onclick = () => toDrex("home", () => { const b = document.getElementById("installBtn"); b && b.click(); });
    };
    draw();
  }

  // ---------- open / close ----------
  function open(fromStart) {
    if (!el) build();
    home(); tick(); el.hidden = false; el.classList.add("down");
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("down")));
    document.querySelectorAll("video").forEach(v => v.pause());
    if (!fromStart) beep(740, .06);
    depth = 0;
  }
  function close() {
    if (!el || el.hidden) return;
    el.classList.add("down"); beep(520, .06);
    setTimeout(() => { el.hidden = true; home(); }, 300);
  }
  function toDrex(view, after) {
    close();
    // so the phone's Back button brings the phone back up
    history.pushState({ drexApp: 1 }, "");
    if (view) show(view);
    if (after) setTimeout(after, 320);
    setTimeout(() => typeof resume === "function" && resume(), 350);
  }
  function onPop() {
    if (!el) return;
    if (location.hash !== lastHash) { lastHash = location.hash; return; }   // a link to a post, not the Back button
    if (el.hidden) { open(); return; }
    if (el.querySelector(".call")) { el.querySelector(".call").remove(); return; }
    if (!el.classList.contains("inapp")) { history.pushState({ drexPhone: 0 }, ""); return; }   // the phone is the start screen: stay on it
    if (el.classList.contains("inapp")) { depth = Math.max(0, depth - 1); home(); }
  }
  return { open, close, isOpen: () => !!el && !el.hidden };
})();

// the site starts on the phone, unless someone followed a link to a post or profile
addEventListener("load", () => { if (!location.hash) Phone.open(true); });
