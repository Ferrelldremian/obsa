// DREX service worker: keeps the app shell available offline.
// Pages and code are fetched fresh when online; videos are never cached here.
const CACHE = "drex-v21";
const SHELL = ["./", "index.html", "style.css", "ig.css", "vendor/supabase.js", "cloud.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "game.html", "icons/gap.svg", "phone.js", "phone.css", "werewolf.html", "calls.js", "skin.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || /\.(mp4|webm)$/i.test(url.pathname) || req.headers.has("range")) return;
  const isImage = /\.(jpg|jpeg|png|svg|webp)$/i.test(url.pathname);
  if (isImage) {
    // images: cache first
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
  } else {
    // pages, css, js: network first, fall back to cache offline
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
  }
});
