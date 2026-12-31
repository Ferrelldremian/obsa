"use strict";
// DrexNet: a reading place in the style of a newsletter site. DREX Tech is in tech.js. The IGCSE notes come straight from the IGCSE app's own files, so there's only one copy of them.
(() => {
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), KEY = "drex-read", root = document.documentElement;
let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} S = Object.assign({ sub: [], save: [], done: [], fs: 18, dark: null, last: null }, S || {});
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const look = () => { const d = S.dark === null ? matchMedia("(prefers-color-scheme:dark)").matches : S.dark; root.toggleAttribute("data-dark", d); root.style.setProperty("--fs", S.fs + "px"); };
const strip = h => h.replace(/<[^>]*>/g, ""), words = h => strip(h).split(/\s+/).filter(Boolean).length;
// ---------- the articles ----------
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>");
function md(t) {
  let h = "", list = "", q = null; const close = () => { if (list) h += `</${list}>`; list = ""; }, open = k => { if (list !== k) { close(); h += `<${k}>`; list = k; } };
  for (const l of t.trim().split("\n")) {
    if (l.startsWith("## ")) close(), h += `<h2>${inl(l.slice(3))}</h2>`;
    else if (l.startsWith("- ")) open("ul"), h += `<li>${inl(l.slice(2))}</li>`;
    else if (/^\d+\. /.test(l)) open("ol"), h += `<li>${inl(l.replace(/^\d+\. /, ""))}</li>`;
    else if (l.startsWith("> ")) close(), h += `<div class="flow">${l.slice(2).split(" > ").map(x => `<span>${inl(x)}</span>`).join("<i>→</i>")}</div>`;
    else if (l.startsWith("! ")) close(), h += `<div class="tip"><b>Good to know</b>${inl(l.slice(2))}</div>`;
    else if (l.startsWith("? ")) q = l.slice(2).split(" | ");
    else if (l) close(), h += `<p>${inl(l)}</p>`;
  }
  close(); return { h, q };
}
const P = [{ id: "tech", n: "DREX Tech", d: "How phones, the internet and AI really work. A few minutes each, no jargon.", c: "#1763e6", on: "#fff", by: "Claude for DREX" }], A = [];
TECH.forEach(a => A.push({ p: P[0], id: "tech/" + a.id, n: a.n, s: a.s, cv: a.c, g: a.g, k: a.b, get: () => md(a.b), w: words(a.b) }));
const LOOK = { bio: ["#0d7a49", "#fff"], chem: ["#b3261e", "#fff"], phys: ["#6a35c9", "#fff"], math: ["#ffc531", "#161922"] };
IG.order.forEach(s => {
  const q = IG.S[s], p = { id: s, n: s === "math" ? "Add Maths" : q.n, d: `IGCSE ${q.code} notes, topic by topic: explained, then the must-knows.`, c: LOOK[s][0], on: LOOK[s][1], by: "DREX IGCSE", ig: 1 }; P.push(p);
  q.topics.forEach((t, i) => { const nm = t.n.replace(/^\d+ /, "");
    const get = () => { let h = `<ul>${t.notes.map(x => `<li>${x}</li>`).join("")}</ul>`, sec = null; const K = t.know || [];
      if (t.terms.length) h += `<h2>Words to know</h2><table class="kw">${t.terms.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table>`;
      K.forEach(k => { if (k.sec !== sec) { if (sec !== null) h += "</ul>" + tips(t, sec); sec = k.sec; h += `<h2>${esc(sec || "Must know")}</h2><ul>`; } h += `<li>${IG.full(k)}</li>`; }); if (sec !== null) h += "</ul>" + tips(t, sec);
      return { h, q: null }; };
    A.push({ p, id: s + "/" + t.id, n: nm, s: strip(t.notes[0]), cv: (/^\d+/.exec(t.n) || [String(i + 1)])[0], k: t.notes.map(strip).join(" ") + t.terms.map(x => x[0]).join(" "), get, w: words(t.notes.join(" ")) + (t.know || []).reduce((a, k) => a + words(k.text || k.title + " " + k.steps.join(" ")), 0) + t.terms.reduce((a, x) => a + words(x.join(" ")), 0) }); });
});
const tips = (t, sec) => (t.tips && t.tips[sec] || []).map(x => `<div class="tip"><b>Memory trick</b>${IG.fmt(x)}</div>`).join("");
const mins = a => Math.max(1, Math.round(a.w / 200)), find = id => A.find(a => a.id === id), of = p => A.filter(a => a.p === p), col = p => `--c:${p.c};--on:${p.on}`;
// ---------- pieces ----------
const IC = { back: '<path d="M15 18l-6-6 6-6"/>', find: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', save: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', look: '<path d="M4 19L10 5l6 14M6.3 14h7.4M17 19l2.5-6 2.5 6"/>' }, ib = (id, i, l, on) => `<button class="ib${on ? " on" : ""}" id="${id}" aria-label="${l}"><svg viewBox="0 0 24 24">${IC[i]}</svg></button>`;
const cov = a => { const L = a.cv.length; return `<span class="cv" style="${col(a.p)};${L > 4 ? "font-size:18px" : a.cv === "WWW" ? "font-size:25px" : L < 4 ? "font-size:30px" : ""}" aria-hidden="true">${esc(a.cv)}</span>`; };
const by = (a, name = 1) => `<span class="by">${name ? `<i>${a.p.n}</i>` : ""}<span>${mins(a)} min read</span>${S.done.includes(a.id) ? '<span class="done">Finished</span>' : ""}</span>`;
const row = (a, name) => `<button class="art" data-a="${a.id}"><span><strong>${a.n}</strong><p>${esc(a.s)}</p>${by(a, name)}</span>${cov(a)}</button>`;
const put = (bar, h) => { say(); $("bar").innerHTML = bar; $("m").innerHTML = h; $("prog").style.width = 0; bind(); };
const bind = () => { document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => location.hash = "/a/" + b.dataset.a); document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => location.hash = "/p/" + b.dataset.p); on("bk", back); on("fi", () => location.hash = "/search"); on("sv", () => location.hash = "/saved"); on("lk", size); }, on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
let depth = 0; const back = () => depth > 1 ? history.back() : location.hash = "/";
// text size and dark, in one button that goes round
function size() { const L = [[18, false], [21, false], [18, true], [21, true]], d = root.hasAttribute("data-dark"), i = L.findIndex(x => x[0] === S.fs && x[1] === d); [S.fs, S.dark] = L[(i + 1) % 4]; keep(); look(); }
// ---------- pages ----------
const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
function home() {
  const T = of(P[0]), left = T.filter(a => !S.done.includes(a.id)), pick = (left.length ? left : T)[day % (left.length || T.length)], go = S.last && find(S.last), subs = P.filter(p => S.sub.includes(p.id));
  // from what you follow (or from everything), one unread piece from each, a new mix every day
  const F = (subs.length ? subs : P).flatMap(p => { const l = of(p).filter(a => a !== pick && !S.done.includes(a.id)), n = p === P[0] ? 4 : subs.length ? 3 : 1; return p.ig ? l.slice(0, n) : l.map((_, i) => l[(i + day) % l.length]).slice(0, n); });
  put(`<b>DrexNet</b>${ib("fi", "find", "Search")}${ib("sv", "save", "Saved")}${ib("lk", "look", "Text size and dark mode")}`, `
    ${go && !S.done.includes(go.id) && go !== pick ? `<h2>Carry on reading</h2>${row(go, 1)}` : ""}
    <button class="big" data-a="${pick.id}"><span class="cv" style="${col(pick.p)}" aria-hidden="true">${esc(pick.cv)}</span><strong>${pick.n}</strong><p>${esc(pick.s)}</p>${by(pick)}</button>
    <h2>Read about</h2><div class="pubs">${P.map(p => { const l = of(p), d = l.filter(a => S.done.includes(a.id)).length; return `<button class="pub" data-p="${p.id}" style="${col(p)}"><b>${p.n}</b><span>${d ? `${d} of ${l.length} read` : `${l.length} ${p.ig ? "topics" : "articles"}`}</span></button>`; }).join("")}</div>
    <h2>${subs.length ? "From what you follow" : "For you today"}</h2>${F.map(a => row(a, 1)).join("") || '<p class="none"><b>You\'ve read all of it</b>Follow another subject for more.</p>'}
    <section id="news" hidden><h2>Tech news right now</h2><p class="sub">What programmers are reading today, from Hacker News. These open other websites.</p><div id="nl"></div></section>
    <p class="foot">Looking for gifts and phone gear? <a href="shop.html">Cove Mart</a> is still here. Games are in the Games app, Werewolf cards in the Werewolf app.${window.top === window ? ' <a href="../">Open DREX</a>' : ""}</p>`);
  news();
}
let N = null;
const pull = async u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 7000); try { const r = await fetch(u, { signal: c.signal, credentials: "omit" }); if (!r.ok) throw Error(r.status); return await r.json(); } finally { clearTimeout(t); } };
// two addresses of the same free service: the second one is asked only when the first can't be reached
const viaSearch = async () => (await pull("https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=20")).hits.sort((a, b) => b.points - a.points), HN = "https://hacker-news.firebaseio.com/v0/";
const viaHN = async () => (await Promise.all((await pull(HN + 'topstories.json?orderBy="$key"&limitToFirst=14')).map(i => pull(HN + "item/" + i + ".json").catch(() => null)))).filter(Boolean);
async function news() {
  if (!N) for (const f of [viaSearch, viaHN]) { try { const l = (await f()).filter(h => /^https:\/\//.test(h.url || "")).slice(0, 8); if (l.length) { N = l; break; } } catch (e) {} }
  if (!$("nl")) return; $("news").hidden = false;
  $("nl").innerHTML = N ? N.map(h => `<a class="nw" href="${esc(h.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(h.title)}</b><small>${esc(new URL(h.url).hostname.replace(/^www\./, ""))}</small></a>`).join("") : `<a class="nw" href="https://news.ycombinator.com/" target="_blank" rel="noopener noreferrer"><b>The list couldn't load here</b><small>Open Hacker News instead</small></a>`;
}
let grp = "All";
function pub(p) {
  const l = of(p), G = p.ig ? [] : ["All", ...new Set(l.map(a => a.g))]; if (!G.includes(grp)) grp = "All"; const f = S.sub.includes(p.id);
  put(`${ib("bk", "back", "Back")}<b class="sm">${p.n}</b>${ib("lk", "look", "Text size and dark mode")}`, `<div class="ph" style="${col(p)}"><h1>${p.n}</h1><p>${p.d}</p><button id="fo" class="${f ? "on" : ""}" aria-pressed="${f}">${f ? "Following" : "Follow"}</button></div>
    ${G.length ? `<div class="chips">${G.map(g => `<button data-g="${g}" class="${g === grp ? "on" : ""}">${g}</button>`).join("")}</div>` : ""}${l.filter(a => p.ig || grp === "All" || a.g === grp).map(a => row(a, 0)).join("")}`);
  on("fo", () => { S.sub = f ? S.sub.filter(x => x !== p.id) : [...S.sub, p.id]; keep(); pub(p); }); document.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { grp = b.dataset.g; pub(p); });
}
let cur = null;
function article(a) {
  const { h, q } = a.get(), l = of(a.p), i = l.indexOf(a), nx = l[(i + 1) % l.length], sv = S.save.includes(a.id); S.last = a.id; keep(); cur = a;
  put(`${ib("bk", "back", "Back")}<b class="sm">${a.p.n}</b>${ib("sa", "save", "Save", sv)}${ib("lk", "look", "Text size and dark mode")}`, `<article class="a" style="${col(a.p)}"><button class="kick" data-p="${a.p.id}">${a.p.n}</button><h1>${a.n}</h1>${a.p.ig ? "" : `<p class="st">${esc(a.s)}</p>`}<span class="by"><i>${a.p.by}</i><span>${mins(a)} min read</span></span>
    <div class="acts"><button id="li">Listen</button><button id="sh">Share</button>${a.p.ig ? `<button id="ts">Test me</button>` : ""}</div><div class="tx" id="tx">${h}</div>
    ${q ? `<div class="chk"><span class="sub">Quick check</span><b>${inl(q[0])}</b><button id="an">Show the answer</button><p id="aw" hidden>${inl(q[1])}</p></div>` : ""}<div id="end"></div>
    ${a.p.ig ? `<button class="go" id="t2">Test me on this topic</button>` : ""}<button class="go ${a.p.ig ? "l" : ""}" data-a="${nx.id}">Next: ${nx.n}</button><p class="foot">${a.p.ig ? "The same notes as in the IGCSE app. Written for Cambridge IGCSE, not checked by a teacher." : "Written by Claude for DREX in December 2026. Spotted a mistake? Tell Drex."}</p></article>`);
  const flip = () => { S.save = S.save.includes(a.id) ? S.save.filter(x => x !== a.id) : [a.id, ...S.save]; keep(); $("sa").classList.toggle("on", S.save.includes(a.id)); }, test = () => location.href = "../games/igcse.html?t=" + a.id;
  on("sa", flip); on("ts", test); on("t2", test); on("an", () => { $("aw").hidden = false; $("an").hidden = true; }); on("li", () => listen());
  on("sh", async () => { const url = location.href; try { if (navigator.share) await navigator.share({ title: a.n, url }); else { await navigator.clipboard.writeText(url); $("sh").textContent = "Link copied"; } } catch (e) {} });
}
function listen() { const b = $("li"); if (!window.speechSynthesis) return b.textContent = "Not on this phone"; if (b.classList.contains("on")) return say(); const parts = [...document.querySelectorAll("#tx p,#tx h2,#tx li,#tx tr,#tx .tip")].map(e => e.innerText.replace(/→/g, ", then ").replace(/\s+/g, " ").trim()).filter(Boolean); say(); b.classList.add("on"); b.textContent = "Stop";
  parts.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; if (i === parts.length - 1) u.onend = say; speechSynthesis.speak(u); }); }
function say() { try { speechSynthesis.cancel(); } catch (e) {} const b = $("li"); if (b) { b.classList.remove("on"); b.textContent = "Listen"; } }
function saved() { const l = S.save.map(find).filter(Boolean); put(`${ib("bk", "back", "Back")}<b class="sm">Saved</b>`, l.map(a => row(a, 1)).join("") || '<p class="none"><b>Nothing saved yet</b>Tap the bookmark on an article to keep it here.</p>'); }
function search() {
  put(`${ib("bk", "back", "Back")}<b class="sm">Search</b>`, `<input id="q" type="search" placeholder="Try osmosis, Wi-Fi or vectors" aria-label="Search DrexNet" autocomplete="off"><div id="re"></div>`); const q = $("q");
  q.oninput = () => { const w = q.value.toLowerCase().trim(); if (w.length < 2) return $("re").innerHTML = ""; const r = A.map(a => [a, a.n.toLowerCase().includes(w) ? 3 : a.s.toLowerCase().includes(w) ? 2 : a.k.toLowerCase().includes(w) ? 1 : 0]).filter(x => x[1]).sort((x, y) => y[1] - x[1]).slice(0, 25); $("re").innerHTML = r.map(x => row(x[0], 1)).join("") || `<p class="none"><b>Nothing about that yet</b>Try another word.</p>`; bind(); }; q.focus();
}
// ---------- moving about ----------
const pos = {}; let at = "";
function route() { pos[at] = scrollY; at = location.hash; depth++; cur = null; const h = decodeURIComponent(at.slice(2)), m = /^(p|a)\/(.+)$/.exec(h), p = m && m[1] === "p" && P.find(x => x.id === m[2]), a = m && m[1] === "a" && find(m[2]); a ? article(a) : p ? pub(p) : h === "saved" ? saved() : h === "search" ? search() : home(); scrollTo(0, a ? 0 : pos[at] || 0); }
addEventListener("hashchange", route); addEventListener("pagehide", say);
addEventListener("scroll", () => { if (!cur || !$("end")) return; const e = $("end").getBoundingClientRect().top + scrollY - innerHeight, k = e > 0 ? Math.min(1, scrollY / e) : 1; $("prog").style.width = k * 100 + "%"; if (k > .98 && scrollY > 60 && !S.done.includes(cur.id)) { S.done.push(cur.id); keep(); } }, { passive: true });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
look(); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", look); route();
window.READ = { A, P };
})();
