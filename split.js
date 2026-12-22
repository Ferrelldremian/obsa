"use strict";
// =====================================================================
// Split Screen: several apps, games and projects on screen at once.
// A "project" is a saved set of windows. You can have many projects and
// switch between them; the last few keep running while you look at another.
// Every window is an iframe. Phone apps that aren't pages of their own
// (Messages, Contacts, the feed) open as a second small phone: ./?pane=msg
// =====================================================================
const Split = (() => {
  const KEY = "drex-split", LINKS = "drex-split-links", KEEP = 3;
  let P = null, S = null, root = null, ro = null, live = new Map(), state = null;   // P: what phone.js gives us, live: project id -> its windows

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const save = () => put(KEY, state);
  function load() {
    const s = get(KEY, null);
    state = s && Array.isArray(s.list) && s.list.length ? s : { cur: "a", list: [{ id: "a", name: "Project 1", mode: "auto", panes: [] }] };
    state.list.forEach(w => { w.panes = (Array.isArray(w.panes) ? w.panes : []).filter(p => p && p.src && p.n); });
    if (!state.list.some(w => w.id === state.cur)) state.cur = state.list[0].id;
  }
  const cur = () => state.list.find(w => w.id === state.cur);
  const max = () => Math.min(root.clientWidth, root.clientHeight) >= 600 ? 6 : 4;

  // ---------- links ----------
  // these sites refuse to be shown inside any other app, so they get their own window instead
  const CLOSED = ["claude.ai", "chatgpt.com", "openai.com", "google.com", "instagram.com", "facebook.com", "roblox.com", "github.com", "discord.com", "x.com", "twitter.com", "tiktok.com", "netflix.com", "whatsapp.com", "reddit.com", "examforge.uk", "youtube.com", "youtu.be"];
  const NAMES = { "claude.ai": "Claude", "chatgpt.com": "ChatGPT", "youtube.com": "YouTube", "youtu.be": "YouTube", "github.com": "GitHub", "tiktok.com": "TikTok", "examforge.uk": "ExamForge" };
  const isOut = src => /^https?:/i.test(src);
  const siteOf = u => CLOSED.find(d => u.hostname === d || u.hostname.endsWith("." + d));
  function link(text) {
    let u; try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : "https://" + text); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return null;
    const yt = /(^|\.)youtu\.be$/.test(u.hostname) ? u.pathname.slice(1) : /(^|\.)youtube\.com$/.test(u.hostname) ? u.searchParams.get("v") || (/^\/(?:shorts|live|embed)\/([\w-]+)/.exec(u.pathname) || [])[1] : "";
    if (yt && /^[\w-]{6,20}$/.test(yt)) return { n: "YouTube", src: "https://www.youtube.com/embed/" + yt + "?playsinline=1", c: "#ff4d4d" };
    const d = siteOf(u), last = decodeURIComponent((u.pathname.split("/").filter(Boolean)[0] || "").replace(/%(?![0-9a-f]{2})/gi, "")).slice(0, 18);
    const base = d ? NAMES[d] || d.split(".")[0].replace(/^./, c => c.toUpperCase()) : u.hostname.replace(/^www\./, "");
    return { n: last && !/^embed$/.test(last) ? base + " " + last : base, src: u.href, c: d === "claude.ai" ? "#d97757" : "#9db4d0" };
  }
  const closed = src => { if (!isOut(src)) return false; try { const u = new URL(src); return !/\/embed(\/|$)/.test(u.pathname) && !!siteOf(u); } catch (e) { return true; } };
  const desk = () => matchMedia("(hover:hover) and (pointer:fine)").matches;

  // ---------- the layout ----------
  function shape(n, mode, W, H) {
    if (n < 2) return [1, 1];
    if (mode === "rows") return [1, n];
    if (mode === "cols") return [n, 1];
    if (mode === "grid") { const c = Math.ceil(Math.sqrt(n)), r = Math.ceil(n / c); return W >= H ? [c, r] : [r, c]; }
    if (W >= H) return n <= 3 ? [n, 1] : [Math.ceil(n / 2), 2];
    return n <= 3 ? [1, n] : [2, Math.ceil(n / 2)];
  }
  const even = n => Array(n).fill(1 / n);
  const at = (f, i) => f.slice(0, i).reduce((a, b) => a + b, 0);
  function layout() {
    if (!root) return;
    const w = cur(), L = live.get(w.id); if (!L) return;
    const box = L.box, W = box.clientWidth, H = box.clientHeight, n = L.panes.length, G = 4; if (!W || !H) return;
    const [c, r] = shape(n, w.mode, W, H);
    if (!Array.isArray(w.cf) || w.cf.length !== c) w.cf = even(c);
    if (!Array.isArray(w.rf) || w.rf.length !== r) w.rf = even(r);
    L.panes.forEach((p, i) => {
      const col = i % c, row = Math.floor(i / c), lastRow = row === Math.floor((n - 1) / c), span = lastRow && i === n - 1 ? c - col : 1;   // the last window fills the gap
      let x = at(w.cf, col) * W, y = at(w.rf, row) * H, pw = w.cf.slice(col, col + span).reduce((a, b) => a + b, 0) * W, ph = w.rf[row] * H;
      if (col) { x += G / 2; pw -= G / 2; } if (col + span < c) pw -= G / 2;
      if (row) { y += G / 2; ph -= G / 2; } if (row < r - 1) ph -= G / 2;
      const big = L.big === p; if (big) { x = 0; y = 0; pw = W; ph = H; }
      p.el.classList.toggle("big", big); p.el.classList.toggle("under", !!L.big && !big); p.el.classList.toggle("slim", pw < 190);
      Object.assign(p.el.style, { left: x + "px", top: y + "px", width: pw + "px", height: ph + "px" });
      fit(p, pw, ph - 32);
    });
    bars(L, w, c, r, W, H);
  }
  // games and pages are made for a whole phone, so in a small window they are shown smaller instead of cut off
  function fit(p, w, h) {
    const f = p.el.querySelector("iframe"); if (!f || w < 1 || h < 1) return;
    const k = Math.min(1, w / 340, h / 520);
    Object.assign(f.style, { width: w / k + "px", height: h / k + "px", transform: k < 1 ? `scale(${k})` : "" });
  }
  function bars(L, w, c, r, W, H) {
    L.box.querySelectorAll(".spdrag").forEach(b => b.remove()); if (L.big) return;
    const add = (k, i, pos) => {
      const b = document.createElement("div"); b.className = "spdrag " + k; b.innerHTML = "<i></i>"; b.style[k === "v" ? "left" : "top"] = pos + "px";
      const f = k === "v" ? w.cf : w.rf, total = k === "v" ? W : H, min = Math.min(.8 / f.length, 110 / total);
      b.onpointerdown = e => {
        e.preventDefault(); b.setPointerCapture(e.pointerId); root.classList.add("dragging"); b.classList.add("on");
        const s = k === "v" ? e.clientX : e.clientY, a0 = f[i], b0 = f[i + 1];
        b.onpointermove = m => {
          const d = ((k === "v" ? m.clientX : m.clientY) - s) / total, a = Math.max(min, Math.min(a0 + b0 - min, a0 + d));
          b.style[k === "v" ? "left" : "top"] = (at(f, i) + a) * total + "px"; b.want = a;
        };
        b.onpointerup = b.onpointercancel = () => { b.onpointermove = b.onpointerup = b.onpointercancel = null; root.classList.remove("dragging"); if (b.want) { f[i] = b.want; f[i + 1] = a0 + b0 - b.want; } save(); layout(); };
      };
      b.ondblclick = () => { if (k === "v") w.cf = even(c); else w.rf = even(r); save(); layout(); };
      L.box.appendChild(b);
    };
    for (let i = 0; i < c - 1; i++) add("v", i, at(w.cf, i + 1) * W);
    if (r > 1) L.box.querySelectorAll(".spdrag.v").forEach(b => { b.style.bottom = (1 - w.rf[0]) * H + "px"; });   // keep these handles in the top row, clear of the other ones
    for (let i = 0; i < r - 1; i++) add("h", i, at(w.rf, i + 1) * H);
  }

  // ---------- windows ----------
  function fill(p) {
    const b = p.el.querySelector(".spb"), d = p.d; b.innerHTML = "";
    if (closed(d.src)) {
      b.innerHTML = `<div class="spout"><b>${esc(d.n)}</b><p>This site only opens in its own window.</p><button>Open ${esc(d.n.split(" ")[0])}</button></div>`;
      b.querySelector("button").onclick = () => window.open(d.src, "_blank", "noopener");
      return;
    }
    const f = document.createElement("iframe"), out = isOut(d.src) && new URL(d.src).origin !== location.origin; f.title = d.n;
    if (out) { f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture"; f.referrerPolicy = "strict-origin-when-cross-origin"; f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation"); }
    else f.allow = "autoplay; fullscreen; camera; microphone";
    f.src = d.src; b.appendChild(f);
  }
  function makePane(L, d, kept) {
    const s = kept || document.createElement("section"), p = { d, el: s }; s.classList.add("spane"); s.style.setProperty("--pc", d.c || "#9db4d0");
    if (!kept) s.innerHTML = `<div class="spb"></div>`;
    const h = document.createElement("header"); h.className = "sph";
    h.innerHTML = `<button class="spn" aria-label="Change ${esc(d.n)}"><i></i><span>${esc(d.n)}</span></button>${isOut(d.src) ? `<button class="spo" aria-label="Open ${esc(d.n)} in its own window">↗</button>` : ""}<button class="spz" aria-label="Make ${esc(d.n)} bigger"><svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg></button><button class="spx" aria-label="Close ${esc(d.n)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    s.prepend(h);
    h.querySelector(".spn").onclick = () => { P.beep(700, .03); picker(p); };
    const o = h.querySelector(".spo"); if (o) o.onclick = () => window.open(d.src, "_blank", "noopener");
    h.querySelector(".spz").onclick = () => { P.beep(760, .03); L.big = L.big === p ? null : p; layout(); };
    h.querySelector(".spx").onclick = () => { P.beep(480, .04); drop(L, p); };
    if (!kept) { L.box.appendChild(s); fill(p); }
    return p;
  }
  function drop(L, p) {
    const w = cur(), i = L.panes.indexOf(p); if (i < 0) return;
    if (L.big === p) L.big = null;
    L.panes.splice(i, 1); w.panes.splice(i, 1); p.el.remove(); save(); draw();
  }
  function add(items, instead) {
    const w = cur(), L = live.get(w.id); let full = false;
    items.forEach((d, k) => {
      d = { n: d.n, src: d.src, c: d.c };
      if (isOut(d.src)) { const base = d.n; for (let i = 2; w.panes.some(x => x.n === d.n && x !== (instead && instead.d)); i++) d.n = base + " " + i; }   // two Claude projects need different names
      if (instead && !k) { const i = L.panes.indexOf(instead); if (i >= 0) { const np = makePane(L, d); instead.el.remove(); if (L.big === instead) L.big = np; L.panes[i] = np; w.panes[i] = d; return; } }
      if (L.panes.length >= max()) { full = true; return; }
      L.big = null; w.panes.push(d); L.panes.push(makePane(L, d));
    });
    if (full) P.toast(`${max()} windows is the most that fit here. Make another project for more.`);
    save(); draw();
  }

  // ---------- projects ----------
  function show(id) { state.cur = id; save(); mount(); draw(); }
  function mount(kept) {
    const w = cur(); let L = live.get(w.id);
    if (!L) {
      L = { box: document.createElement("div"), panes: [], big: null }; L.box.className = "spg";
      if (kept) { L.box = kept.box; L.panes.push(makePane(L, w.panes[0], kept.pane)); } else root.querySelector(".spwrap").appendChild(L.box);
      if (!kept) w.panes.forEach(d => L.panes.push(makePane(L, d)));
    }
    live.delete(w.id); live.set(w.id, L);   // most recent last
    while (live.size > KEEP) { const [k, old] = live.entries().next().value; old.box.remove(); live.delete(k); }
    live.forEach((x, k) => x.box.classList.toggle("off", k !== w.id));
  }
  function draw() {
    const w = cur(), L = live.get(w.id), n = L.panes.length;
    const t = root.querySelector(".sptabs");
    t.innerHTML = state.list.map(x => `<button data-w="${x.id}" class="${x.id === w.id ? "on" : ""}" aria-pressed="${x.id === w.id}">${esc(x.name)}</button>`).join("") + `<button class="spnew" aria-label="New project">+</button>`;
    t.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { if (b.dataset.w === w.id) return projectMenu(); P.beep(720, .03); show(b.dataset.w); });
    t.querySelector(".spnew").onclick = () => { P.beep(860, .04); let k = state.list.length + 1; while (state.list.some(x => x.name === "Project " + k)) k++; const id = uid(); state.list.push({ id, name: "Project " + k, mode: "auto", panes: [] }); show(id); };
    const on = t.querySelector(".on"); if (on) on.scrollIntoView({ inline: "nearest", block: "nearest" });
    root.querySelector(".splay").hidden = n < 2; root.querySelector(".spadd").hidden = !n;
    root.querySelector(".sptile").hidden = !(desk() && w.panes.filter(p => isOut(p.src)).length > 1);
    let e = L.box.querySelector(".spempty");
    if (n) { if (e) e.remove(); } else if (!e) {
      e = document.createElement("div"); e.className = "spempty";
      e.innerHTML = `<h3>What do you want side by side?</h3><button data-t="claude" class="main">Claude next to DREX</button><button data-t="links">Several Claude projects</button><button data-t="chat">Game and messages</button><button data-t="pick">Choose other apps</button>`;
      e.querySelectorAll("button").forEach(b => b.onclick = () => { P.beep(820, .04); const by = n => P.things().find(x => x.n === n);
        if (b.dataset.t === "chat") add([by("Blocks"), by("Messages")]); else if (b.dataset.t === "claude") claude(); else picker(null, b.dataset.t === "links"); });
      L.box.appendChild(e);
    }
    layout();
  }
  function sheet(html) {
    root.querySelectorAll(".spsheet").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "spsheet"; d.setAttribute("role", "dialog"); d.innerHTML = html; root.appendChild(d); return d;
  }
  function projectMenu() {
    const w = cur(), d = sheet(`<div class="sptop"><b>This project</b><button class="spclose" aria-label="Close">✕</button></div><label class="spfield">Name<input id="spName" maxlength="24" autocomplete="off" value="${esc(w.name)}"></label><button class="spdo" id="spOk">Save name</button><button class="spdo red" id="spDel">Delete project</button>`);
    d.querySelector(".spclose").onclick = () => d.remove();
    d.querySelector("#spOk").onclick = () => { w.name = d.querySelector("#spName").value.trim() || w.name; save(); d.remove(); draw(); };
    d.querySelector("#spDel").onclick = () => { if (!confirm(`Delete "${w.name}"? Its windows will close.`)) return; const L = live.get(w.id); if (L) L.box.remove(); live.delete(w.id);
      state.list = state.list.filter(x => x !== w); if (!state.list.length) state.list.push({ id: uid(), name: "Project 1", mode: "auto", panes: [] }); d.remove(); show(state.list[0].id); };
  }
  function picker(instead, links) {
    const phone = instead ? [] : P.mine.list(), mine = get(LINKS, []), all = P.things(), groups = [...new Set(all.map(x => x.g))];
    const chip = (x, i, k) => `<button class="spi" data-${k}="${i}" style="--pc:${x.c || "#9db4d0"}"><i></i><span>${esc(x.n)}</span></button>`;
    const d = sheet(`<div class="sptop"><b>${instead ? "Swap window" : "Add a window"}</b><button class="spclose" aria-label="Close">✕</button></div>
      <form class="splink"><textarea id="spUrl" rows="2" placeholder="Paste links to projects or websites, one per line" autocapitalize="off" spellcheck="false"></textarea><button type="submit">Add</button></form>
      <p class="spnote">Claude, Google and some other sites open in their own window. ${desk() ? "Add a few, then press “Open as windows” to line them up on your screen." : "On a computer, DREX can line those windows up side by side."}</p>
      ${instead ? `<button class="spdo" id="spRe">Restart ${esc(instead.d.n)}</button>` : ""}
      <input class="spfind" placeholder="Search apps and games" autocomplete="off" aria-label="Search apps and games">
      <div class="splist">${phone.length ? `<h4>On this phone · opens next to DREX</h4><div class="spis">${phone.map((x, i) => `<button class="spi" data-p="${i}"><img src="${esc(x.i)}" alt="" loading="lazy"><span>${esc(x.n)}</span></button>`).join("")}</div>` : P.mine.get ? `<h4>On this phone</h4><div class="spis"><a class="spi spget" href="${P.apk}"><span>Get the Android app to use apps you've downloaded</span></a></div>` : ""}${mine.length ? `<h4>My links <button class="spwipe">Clear</button></h4><div class="spis">${mine.map((x, i) => chip(x, i, "l")).join("")}</div>` : ""}${groups.map(g => `<h4>${esc(g)}</h4><div class="spis">${all.map((x, i) => x.g === g ? chip(x, i, "i") : "").join("")}</div>`).join("")}</div>`);
    const done = items => { d.remove(); P.beep(880, .04); add(items, instead); };
    d.querySelector(".spclose").onclick = () => d.remove();
    d.querySelectorAll("[data-i]").forEach(b => b.onclick = () => done([all[+b.dataset.i]]));
    d.querySelectorAll("[data-l]").forEach(b => b.onclick = () => done([mine[+b.dataset.l]]));
    d.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { d.remove(); P.beep(880, .04); P.mine.open(phone[+b.dataset.p], true); });
    const wipe = d.querySelector(".spwipe"); if (wipe) wipe.onclick = () => { put(LINKS, []); d.remove(); picker(instead); };
    const re = d.querySelector("#spRe"); if (re) re.onclick = () => { d.remove(); fill(instead); layout(); };
    d.querySelector("form").onsubmit = e => { e.preventDefault();
      const got = d.querySelector("#spUrl").value.split(/\s+/).filter(Boolean).map(link).filter(Boolean);
      if (!got.length) return P.toast("Paste a web link, like https://example.com");
      put(LINKS, got.concat(mine.filter(m => !got.some(g => g.src === m.src))).slice(0, 20)); done(got); };
    d.querySelector(".spfind").oninput = e => { const q = e.target.value.trim().toLowerCase(); d.querySelectorAll(".spi").forEach(b => { b.hidden = !!q && !b.textContent.toLowerCase().includes(q); });
      d.querySelectorAll(".spis").forEach(g => { const none = ![...g.children].some(b => !b.hidden); g.hidden = none; g.previousElementSibling.hidden = none; }); };
    if (links) d.querySelector("#spUrl").focus();
  }
  // on a computer: open the project's websites as real windows, lined up next to each other
  function tile() {
    const list = cur().panes.filter(p => isOut(p.src)), X = screen.availLeft || 0, Y = screen.availTop || 0, W = screen.availWidth, H = screen.availHeight, [c, r] = shape(list.length, cur().mode, W, H); let blocked = 0;
    list.forEach((p, i) => { const col = i % c, span = i === list.length - 1 ? c - col : 1;
      const w = window.open("about:blank", "_blank", `popup=1,left=${Math.round(X + col * W / c)},top=${Math.round(Y + Math.floor(i / c) * H / r)},width=${Math.round(W / c * span)},height=${Math.round(H / r) - 40}`);
      if (!w) { blocked++; return; } try { w.opener = null; } catch (e) {} w.location.replace(p.src); });
    if (blocked) P.toast("Your browser blocked some windows. Allow pop-ups for DREX, then press it again.");
  }

  // Claude can't be shown inside another app, so it's put beside DREX: Android's split screen in the DREX app, half the screen on a computer
  function claude() {
    if (P.mine.on) { const a = P.mine.list().find(x => x.p === "com.anthropic.claude"); return a ? P.mine.open(a, true) : void window.open("https://claude.ai/", "_blank", "noopener"); }
    if (desk()) {
      const W = screen.availWidth, w = window.open("about:blank", "_blank", `popup=1,left=${(screen.availLeft || 0) + (W >> 1)},top=${screen.availTop || 0},width=${W >> 1},height=${screen.availHeight - 40}`);
      if (!w) return P.toast("Your browser blocked the window. Allow pop-ups for DREX, then try again."); try { w.opener = null; } catch (e) {} return w.location.replace("https://claude.ai/");
    }
    window.open("https://claude.ai/", "_blank", "noopener"); if (P.mine.get) P.toast("Use DREX's Android app to get Claude side by side. It's in Add apps.");
  }

  const SHAPES = { auto: "Auto", rows: "Stacked", cols: "Side by side", grid: "Grid" };
  // kept: the window of an app that is already open, so splitting it doesn't restart it
  function open(same, kept) {
    load();
    if (kept) { const w = { id: uid(), name: kept.d.n.slice(0, 24), mode: "auto", panes: [kept.d] }, blank = cur().panes.length ? null : cur(); if (blank) state.list.splice(state.list.indexOf(blank), 1, w); else state.list.push(w); state.cur = w.id; save(); }
    if (kept) S = P.adopt(); else { S = P.screen("Split Screen", `<div class="spwrap"></div>`, "frame split", same, () => open(true)); }
    root = S; live = new Map();
    const bar = document.createElement("div"); bar.className = "spbar";
    bar.innerHTML = `<button class="spback" aria-label="Back">‹</button><div class="sptabs"></div><button class="sptile" hidden>Open as windows</button><button class="splay" hidden></button><button class="spadd" aria-label="Add a window">+ Add</button>`;
    S.prepend(bar);
    bar.querySelector(".spback").onclick = () => { P.beep(520, .05); P.exit(); };   // not history.back(): the apps in the windows add to the same history
    bar.querySelector(".spadd").onclick = () => { P.beep(820, .04); if (live.get(cur().id).panes.length >= max()) return P.toast(`${max()} windows is the most that fit here. Tap a window's name to swap it.`); picker(); };
    bar.querySelector(".sptile").onclick = tile;
    const lay = bar.querySelector(".splay"), name = () => { lay.textContent = SHAPES[cur().mode] || "Auto"; lay.setAttribute("aria-label", "Layout: " + lay.textContent); };
    lay.onclick = () => { const k = Object.keys(SHAPES), w = cur(); w.mode = k[(k.indexOf(w.mode) + 1) % k.length]; w.cf = w.rf = null; P.beep(700, .03); save(); name(); layout(); };
    mount(kept); draw(); name();
    ro = new ResizeObserver(() => { name(); layout(); }); ro.observe(S.querySelector(".spwrap"));
    P.onLeave(() => { ro && ro.disconnect(); ro = null; root = null; live = new Map(); });
    if (kept) picker();
  }
  return { setup(x) { P = x; }, claude, open, link, closed };
})();
