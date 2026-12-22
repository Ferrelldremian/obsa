// DREX service worker: keeps the app shell available offline.
// Pages and code are fetched fresh when online; videos are never cached here.
const CACHE = "drex-v117";
const SHELL = ["./", "index.html", "style.css", "ig.css", "vendor/supabase.js", "cloud.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "game.html", "icons/gap.svg", "phone.js", "titan-voice.js", "titan-brain.js", "titan.js", "gate.js", "phone.css", "werewolf.html", "calls.js", "skin.js", "wallet.js", "dxlook.css", "split.js", "split.css"];
// the arcade games are small, so they are saved up front too: after an update they open straight away instead of downloading on first tap
const GAMES = ["games/2048.html", "games/arcade.js", "games/battleship.html", "games/bikes.html", "games/blaster.html", "games/blocks.html", "games/bricks.html", "games/cases.html", "games/checkers.html", "games/clock.html", "games/connect4.html", "games/custom.html", "games/dice.html", "games/dig.html", "games/faces.html", "games/party.js", "games/rules/faces.js", "games/rules/trio.js", "games/rules/skull.js", "games/rules/nothanks.js", "games/rules/cheat.js", "games/rules/eights.js", "games/trio.html", "games/skull.html", "games/nothanks.html", "games/cheat.html", "games/eights.html", "games/faces-speed.html", "games/dots.html", "games/dragon.html", "games/duel.html", "games/flappy.html", "games/flip.html", "games/gomoku.html", "games/hangman.html", "games/higher.html", "games/hockey.html", "games/hotline.html", "games/hotline-story.js", "games/mathduel.html", "games/memory.html", "games/mines.html", "games/missions.html", "games/nearby.html", "games/nearby.js", "games/dungeon.html", "games/placemap.html", "games/places.js", "games/tamarind.js", "games/tamarind_nav.js", "games/route.js", "games/real3d.js", "games/pong.html", "games/reflex.html", "games/reversi.html", "games/room.js", "games/rps.html", "games/runner.html", "games/snake.html", "games/stack.html", "games/tictactoe.html", "games/tug.html", "games/turns.js", "games/vaultbreakers.html", "games/whack.html", "games/wwskins.js", "games/covers/bikes.webp", "games/covers/blackjack.webp", "games/covers/blocks.webp", "games/covers/cheat.webp", "games/covers/checkers.webp", "games/covers/clock.webp", "games/covers/coin.webp", "games/covers/connect4.webp", "games/covers/dice.webp", "games/covers/dig.webp", "games/covers/dots.webp", "games/covers/duel.webp", "games/covers/eights.webp", "games/covers/faces.webp", "games/covers/flappy.webp", "games/covers/flip.webp", "games/covers/gap.webp", "games/covers/gomoku.webp", "games/covers/hangman.webp", "games/covers/hotline.webp", "games/covers/mines.webp", "games/covers/nothanks.webp", "games/covers/plinko.webp", "games/covers/reflex.webp", "games/covers/reversi.webp", "games/covers/roulette.webp", "games/covers/runner.webp", "games/covers/skull.webp", "games/covers/stack.webp", "games/covers/trio.webp", "games/covers/vaultbreakers.webp", "games/covers/wolfx.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.allSettled(GAMES.map(g => c.add(new Request(g, { cache: "reload" })))))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && !k.startsWith("drex-voice")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || /\.(mp4|webm)$/i.test(url.pathname) || /\/vendor\/voice\/.*\.(onnx|wasm|json|bin)$/.test(url.pathname) || req.headers.has("range")) return;   // Titan's voices look after themselves
  const isImage = /\.(jpg|jpeg|png|svg|webp)$/i.test(url.pathname);
  if (isImage) {
    // images: cache first
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
  } else if (url.searchParams.has("v")) {
    // versioned code (?v=29): it never changes, so use the saved copy straight away
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
  } else if (/\/(games|vendor)\//.test(url.pathname)) {
    // games: open the saved copy straight away and fetch the newest one in the background for next time
    const net = fetch(req, { cache: "no-cache" }).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || net));
  } else {
    // pages and unversioned files: try the network, but if it's slow show the saved copy after 1.5s (the fresh one is still saved for next time)
    const net = fetch(req, { cache: "no-cache" }).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; });
    e.waitUntil(net.catch(() => {}));
    const saved = () => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined));
    e.respondWith(new Promise(resolve => {
      let done = false; const finish = r => { if (!done && r) { done = true; resolve(r); } };
      net.then(finish, () => saved().then(r => r ? finish(r) : (done = true, resolve(Response.error()))));
      setTimeout(() => saved().then(finish), 1500);
    }));
  }
});

// ---------- notifications for messages and calls (sent by the "push" Supabase function) ----------
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: "DREX", body: e.data && e.data.text() }; }
  const call = d.kind === "call";
  e.waitUntil(self.registration.showNotification(d.title || "DREX", {
    body: d.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: d.tag || (call ? "call" : "msg-" + (d.from || "")), renotify: true,
    requireInteraction: call, vibrate: call ? [400, 200, 400, 200, 400] : [120], data: { url: d.url || "./" },
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.frameType !== "nested" && c.url.startsWith(self.registration.scope)) { c.focus(); c.postMessage({ drexOpen: url }); return; }
    return self.clients.openWindow(url);
  }));
});
