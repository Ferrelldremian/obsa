"use strict";
// Going back to an older version of DREX, and forward again.
// Every update is a commit on GitHub with its number in the title, best at the end like "(v116)". Going back saves that commit's
// pages and code on the phone ("drex-pin"), and sw.js opens those instead of the newest ones until you go to the newest again.
// Always the newest copy of this file runs, in old versions too (sw.js adds it to them).
const Versions = (() => {
  const REPO = "Ferrelldremian/obsa", PIN = "drex-pin", at = f => new URL(f, document.baseURI).href, KEY = at("drex-pin.json");
  const TYPES = { html: "text/html", js: "text/javascript", mjs: "text/javascript", css: "text/css", json: "application/json", webmanifest: "application/manifest+json", svg: "image/svg+xml" };
  // Titan's voice is a big download, so nothing in the app may wipe it (older versions did on "Get the latest version")
  if (window.CacheStorage) { const del = CacheStorage.prototype.delete; CacheStorage.prototype.delete = function (k) { return /^drex-voice/.test(k) ? Promise.resolve(false) : del.call(this, k); }; }
  const now = () => +((/v=(\d+)/.exec((document.querySelector('script[src*="phone.js?v="]') || {}).src) || [])[1] || 0);   // asked when needed: phone.js loads after this file
  const ok = "caches" in window && !!(navigator.serviceWorker);
  async function pinned() { try { const r = await caches.match(KEY, { cacheName: PIN }); return r ? await r.json() : null; } catch (e) { return null; } }
  // Titan became owner-only in v125. The versions where he was open to everyone are only for the owner now; the ones from before he existed are for everyone
  const FIRST = 99, LOCK = 125, boss = () => typeof Cloud !== "undefined" && !!Cloud.me && !!Cloud.me.is_admin, allowed = v => !(+v >= FIRST && +v < LOCK) || boss();
  let saved = null;
  // every version you may open, newest first: [{ v, sha, at, what, pic?, files? }]. versions.json holds the whole history, back to before DREX
  // had numbers ("pre 1"); anything newer than that file comes from GitHub (made by tools/versions/build.py)
  const list = async () => (await all()).filter(x => allowed(x.v));
  async function all() {
    if (saved) return saved;
    const old = await fetch(at("versions.json"), { cache: "no-cache" }).then(r => r.ok ? r.json() : [], () => []), top = Math.max(0, ...old.map(x => +x.v || 0)), out = [];
    try {
      const r = await fetch(`https://api.github.com/repos/${REPO}/commits?sha=main&per_page=60`); if (!r.ok) throw new Error("list " + r.status);
      const seen = {};
      for (const c of await r.json()) {
        const t = c.commit.message.split("\n")[0], m = /\(v(\d+)\)\s*$/.exec(t) || /\bv(\d{3})\b(?!\.\d)/.exec(t), v = m && +m[1];   // "... (v116)" or "Maps v118, ..."
        if (!v || v <= top || seen[v] || !/^[0-9a-f]{40}$/.test(c.sha)) continue; seen[v] = 1; out.push({ v, sha: c.sha, at: c.commit.committer.date, what: t.replace(/\s*\(v\d+\)\s*$/, "") });
      }
    } catch (e) { if (!old.length) throw e; }
    return saved = out.sort((a, b) => b.v - a.v).concat(old).filter(x => !(+x.v >= now()));
  }
  async function go(x, tell) {   // save that version's app on the phone, then open it
    if (!ok || !(await navigator.serviceWorker.getRegistration())) throw new Error("not ready"); if (!allowed(x.v)) throw new Error("not for this account");
    const raw = f => fetch(`https://raw.githubusercontent.com/${REPO}/${x.sha}/${f}`).then(r => { if (!r.ok) throw new Error(f + " " + r.status); return r; });
    const sw = x.files ? "" : await (await raw("sw.js")).text(), names = x.files || [...(/const SHELL = \[([^\]]*)\]/.exec(sw) || [, ""])[1].matchAll(/"([^"]+)"/g)].map(m => m[1]).filter(f => TYPES[f.split(".").pop()] && f !== "versions.js");
    if (!names.includes("index.html")) throw new Error("no app in that version");
    let n = 0; const got = await Promise.all(names.map(async f => { const b = await (await raw(f)).blob(); tell && tell(++n / names.length); return [f, b]; }));
    await caches.delete(PIN); const c = await caches.open(PIN);   // only once everything has arrived, so a lost connection changes nothing
    for (const [f, b] of got) await c.put(at(f), new Response(b, { headers: { "content-type": TYPES[f.split(".").pop()] + "; charset=utf-8" } }));
    await c.put(KEY, new Response(JSON.stringify({ v: x.v, sha: x.sha }), { headers: { "content-type": "application/json" } }));
    location.reload();
  }
  async function latest() { try { for (const k of await caches.keys()) if (!/^drex-voice/.test(k)) await caches.delete(k); const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); } catch (e) {} location.reload(); }
  // a reminder with the way back, each time an old version opens
  if (window.top === window) pinned().then(p => {
    if (!p) return; if (+p.v >= FIRST && +p.v < LOCK) { let n = 0; const t = setInterval(() => { if (typeof Cloud === "undefined" || (!Cloud.me && ++n < 40)) return; clearInterval(t); if (!boss()) latest(); }, 500); }
    const b = document.createElement("div"); b.id = "oldver"; b.setAttribute("role", "status");
    b.style.cssText = "position:fixed;z-index:2147483000;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;align-items:center;gap:8px;white-space:nowrap;padding:6px 6px 6px 14px;border-radius:14px;background:#10202e;color:#fff;font:600 14px system-ui,sans-serif;box-shadow:0 6px 20px #0008";
    b.innerHTML = `<span>${/^pre \d+$/.test(p.v) ? "Old version: " + p.v : "Old version v" + (+p.v)}</span><button style="border:0;border-radius:10px;min-height:44px;padding:0 14px;background:#4cc3ff;color:#03121d;font:700 14px system-ui,sans-serif">Go to newest</button><button aria-label="Close" style="border:0;background:none;color:#fff;min-width:44px;min-height:44px;font:20px system-ui,sans-serif">&times;</button>`;
    const [a, x] = b.querySelectorAll("button"); a.onclick = () => { a.textContent = "Opening…"; latest(); }; x.onclick = () => b.remove(); document.body.appendChild(b); setTimeout(() => b.remove(), 12000);
  });
  return { ok, now, list, go, latest, pinned };
})();
