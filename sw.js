// DREX service worker: keeps the app shell available offline.
// Pages and code are fetched fresh when online; videos are never cached here.
const CACHE = "drex-v180";
const SHELL = ["./", "index.html", "style.css", "ig.css", "vendor/supabase.js", "cloud.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "game.html", "icons/gap.svg", "phone.js", "versions.js", "titan-voice.js", "titan-brain.js", "titan.js", "titan-signs.js", "gate.js", "phone.css", "werewolf.html", "calls.js", "skin.js", "wallet.js", "dxlook.css", "split.js", "split.css", "dash.js", "dash.css", "gravity.js"];
// the arcade games are small, so they are saved up front too: after an update they open straight away instead of downloading on first tap
const GAMES = ["games/survive.html", "games/survive/main.js", "games/survive/core.js", "games/survive/net.js", "games/survive/place.js", "games/survive/view3.js", "games/survive/icons.js", "games/covers/survive.webp", "games/live.js", "games/street/cars.js", "games/street/net.js", "games/street/real.js", "games/other.html", "games/other/main.js", "games/bodyball.html", "games/bodyball/core.js", "games/bodyball/main.js", "games/zoom.html", "games/zoom/main.js", "games/zoom/layers.js", "games/zoom/land.js", "games/trick/gyro.js", "games/covers/other.webp", "games/covers/bodyball.webp", "games/covers/zoom.webp", "games/window.html", "games/window/main.js", "games/window/eye.js", "games/window/boxes.js", "games/trick.html", "games/trick/main.js", "games/trick/fx.js", "games/covers/window.webp", "games/covers/trick.webp", "games/igcse.html", "games/igcse/core.js", "games/igcse/bio.js", "games/igcse/chem.js", "games/igcse/phys.js", "games/igcse/math.js", "games/igcse/main.js", "games/carday.html", "games/pads.html", "games/capsule.html", "games/wrapped.html", "games/dare.html", "games/covers/carday.webp", "games/covers/pads.webp", "games/covers/capsule.webp", "games/covers/wrapped.webp", "games/covers/dare.webp", "games/spell.html", "games/spell/core.js", "games/spell/poses.js", "games/spell/art.js", "games/spell/main.js", "games/spell/duel.js", "games/spell/net.js", "games/spell/pair.js", "games/hands/signs.js", "games/hands/voice.js", "games/covers/spell.webp", "games/score.js", "games/touge.html", "games/rally.html", "games/compass.html", "games/compass/core.js", "games/compass/main.js", "games/touge/drex.js", "games/touge/party.js", "games/touge/builder.js", "games/touge/carmodel.js", "games/touge/fast.js", "games/touge/fx.js", "games/touge/main.js", "games/touge/music.js", "games/touge/rival.js", "games/touge/physics.js", "games/touge/sound.js", "games/touge/textures.js", "games/touge/track.js", "games/touge/world.js", "games/covers/touge.webp", "games/covers/rally.webp", "games/covers/compass.webp", "games/covers/vault.webp", "vendor/three/geometries/RoundedBoxGeometry.js", "vendor/three/utils/BufferGeometryUtils.js", "games/headwind.html", "games/headwind/actors.js", "games/headwind/deploy.js", "games/headwind/drex.js", "games/headwind/engine.js", "games/headwind/game.js", "games/headwind/maps.js", "games/headwind/models.js", "games/headwind/net.js", "games/headwind/raid.js", "games/headwind/story.js", "games/headwind/heist.js", "games/headwind/snow.js", "games/headwind/addons/geometries/RoundedBoxGeometry.js", "games/headwind/addons/postprocessing/Pass.js", "games/headwind/addons/utils/BufferGeometryUtils.js", "games/covers/headwind.webp", "games/code.html", "games/code/lang.js", "games/code/games.js", "games/code/app.js", "games/covers/code.webp", "games/planet.html", "games/covers/planet.webp", "games/office.html", "games/office/office.js", "games/office/build.js", "games/office/props.js", "games/office/studios.json", "games/hands.html", "games/hands/holo.js", "games/hands/track.js", "games/hands/main.js", "games/covers/hands.webp", "games/paper.html", "games/paper/core.js", "games/paper/art.js", "games/paper/view.js", "games/paper/edit.js", "games/paper/main.js", "games/covers/paper.webp", "games/phonk.html", "games/phonk/core.js", "games/phonk/main.js", "games/covers/phonk.webp", "games/barcode.html", "games/barcode/core.js", "games/barcode/scan.js", "games/barcode/beasts.js", "games/barcode/world.js", "games/barcode/main.js", "games/covers/barcode.webp", "games/skyhook.html", "games/skyhook/story.js", "games/skyhook/core.js", "games/skyhook/models.js", "games/skyhook/main.js", "games/skyhook/hi.js", "games/skyhook/models.idx.json", "games/covers/skyhook.webp", "games/go.html", "games/go/core.js", "games/go/models.js", "games/go/main.js", "games/go/tiles.js", "games/go/world.js", "games/covers/go.webp", "games/torches.html", "games/torches/core.js", "games/torches/models.js", "games/torches/main.js", "games/covers/torches.webp", "games/magnet.html", "games/magnet/core.js", "games/magnet/models.js", "games/magnet/main.js", "vendor/three.module.min.js", "games/arcade.js", "games/bikes.html", "games/blocks.html", "games/cases.html", "games/checkers.html", "games/clock.html", "games/connect4.html", "games/custom.html", "games/dice.html", "games/dig.html", "games/faces.html", "games/party.js", "games/rules/faces.js", "games/rules/trio.js", "games/rules/skull.js", "games/rules/nothanks.js", "games/rules/cheat.js", "games/rules/eights.js", "games/trio.html", "games/skull.html", "games/nothanks.html", "games/cheat.html", "games/eights.html", "games/faces-speed.html", "games/dots.html", "games/duel.html", "games/flappy.html", "games/flip.html", "games/gomoku.html", "games/hangman.html", "games/hotline.html", "games/hotline-story.js", "games/mines.html", "games/missions.html", "games/nearby.html", "games/nearby.js", "games/dungeon.html", "games/table.html", "games/line.html", "games/radio.html", "games/screen.html", "games/chat.html", "vendor/qrcode.js", "games/placemap.html", "games/guess.html", "games/xray.html", "games/covers/xray.webp", "games/places.js", "games/tamarind.js", "games/tamarind_nav.js", "games/route.js", "games/real3d.js", "games/reflex.html", "games/reversi.html", "games/room.js", "games/runner.html", "games/stack.html", "games/turns.js", "games/vaultbreakers.html", "games/wwskins.js", "games/covers/bikes.webp", "games/covers/blackjack.webp", "games/covers/blocks.webp", "games/covers/cheat.webp", "games/covers/checkers.webp", "games/covers/clock.webp", "games/covers/coin.webp", "games/covers/connect4.webp", "games/covers/dice.webp", "games/covers/dig.webp", "games/covers/dots.webp", "games/covers/duel.webp", "games/covers/eights.webp", "games/covers/faces.webp", "games/covers/flappy.webp", "games/covers/flip.webp", "games/covers/gap.webp", "games/covers/gomoku.webp", "games/covers/hangman.webp", "games/covers/hotline.webp", "games/covers/mines.webp", "games/covers/nothanks.webp", "games/covers/plinko.webp", "games/covers/reflex.webp", "games/covers/reversi.webp", "games/covers/roulette.webp", "games/covers/runner.webp", "games/covers/skull.webp", "games/covers/guess.webp", "games/covers/table.webp", "games/covers/line.webp", "games/covers/radio.webp", "games/covers/screen.webp", "games/covers/chat.webp", "games/covers/stack.webp", "games/covers/trio.webp", "games/covers/vaultbreakers.webp", "games/covers/wolfx.webp", "games/snake.html", "games/covers/snake.webp", "games/2048.html", "games/covers/2048.webp", "games/bricks.html", "games/covers/bricks.webp", "games/blaster.html", "games/covers/blaster.webp", "games/dragon.html", "games/covers/dragon.webp", "games/whack.html", "games/covers/whack.webp", "games/memory.html", "games/covers/memory.webp", "games/higher.html", "games/covers/higher.webp", "games/covers/faces-speed.webp", "games/tictactoe.html", "games/covers/tictactoe.webp", "games/pong.html", "games/covers/pong.webp", "games/rps.html", "games/covers/rps.webp", "games/battleship.html", "games/covers/battleship.webp", "games/paintbombs.html", "games/covers/paintbombs.webp", "games/tug.html", "games/covers/tug.webp", "games/hockey.html", "games/covers/hockey.webp", "games/mathduel.html", "games/covers/mathduel.webp", "games/getaway.html", "games/getaway/core.js", "games/getaway/world.js", "games/getaway/cars.js", "games/getaway/main.js", "games/covers/getaway.webp", "games/king.html", "games/king/core.js", "games/king/main.js", "games/covers/king.webp", "games/bosses.html", "games/bosses/art.js", "games/bosses/main.js", "games/bosses/fight.js", "games/bosses/showdown.js", "games/covers/bosses.webp", "games/street.html", "games/street/map.js", "games/street/route.js", "games/street/core.js", "games/street/world.js", "games/street/picker.js", "games/street/main.js", "games/covers/street.webp"];
// Titan Hands and Magic Window: the hand tracker is 13 MB and the face finder 6 MB, so they have their own store that updates don't throw away. A new tracker needs a new number here
const HANDS = "drex-hands-1";
// an older version you went back to (versions.js): its number and commit are in the "drex-pin" store, with its pages and code
const PIN = "drex-pin", KEY = new URL("drex-pin.json", self.registration.scope).href, SCOPE = new URL(self.registration.scope).pathname;
const TYPES = { html: "text/html", js: "text/javascript", mjs: "text/javascript", css: "text/css", json: "application/json", webmanifest: "application/manifest+json" };
let pin;   // undefined: not looked yet; null: the newest version
const readPin = async () => { try { const r = await caches.match(KEY, { cacheName: PIN }), p = r ? await r.json() : null; pin = p && /^[0-9a-f]{40}$/.test(p.sha) ? p : null; } catch (e) { pin = null; } return pin; };
async function old(e, req, url, p) {
  const f = decodeURIComponent(url.pathname.slice(SCOPE.length)) || "index.html", type = TYPES[f.split(".").pop()];
  if (!type || f === "versions.js" || f === "sw.js") return live(e, req, url);   // pictures and sounds: the ones there are now
  const key = new URL(f, self.registration.scope).href; let r = await caches.match(key, { cacheName: PIN });
  if (!r) try {
    const n = await fetch(`https://raw.githubusercontent.com/Ferrelldremian/obsa/${p.sha}/${f}`); if (!n.ok) return live(e, req, url);
    r = new Response(await n.blob(), { headers: { "content-type": type + "; charset=utf-8" } }); if (await caches.has(PIN)) await (await caches.open(PIN)).put(key, r.clone());
  } catch (err) { return live(e, req, url); }
  if (f !== "index.html") return r;
  const h = await r.text();   // versions from before this existed get the way back added
  return new Response(h.includes("versions.js") ? h : h.replace("</body>", '<script src="versions.js"></script></body>'), { headers: { "content-type": "text/html; charset=utf-8" } });
}
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.allSettled(GAMES.map(g => c.add(new Request(g, { cache: "reload" })))))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== PIN && k !== HANDS && k !== "drex-street" && !k.startsWith("drex-voice")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || /\.(mp4|webm)$/i.test(url.pathname) || /\/vendor\/voice\/.*\.(onnx|wasm|json|bin)$/.test(url.pathname) || req.headers.has("range")) return;   // Titan's voices look after themselves
  if (/\/vendor\/(hands|face)\//.test(url.pathname)) return e.respondWith(caches.open(HANDS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
  // a page opening looks again at which version you're on; everything after it follows that
  e.respondWith(req.mode === "navigate" || pin === undefined ? readPin().then(p => p ? old(e, req, url, p) : live(e, req, url)) : pin ? old(e, req, url, pin) : live(e, req, url));
});
function live(e, req, url) {
  const isImage = /\.(jpg|jpeg|png|svg|webp)$/i.test(url.pathname);
  if (isImage) {
    // images: cache first
    return (caches.match(req, { ignoreSearch: true, cacheName: CACHE }).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
  } else if (url.searchParams.has("v")) {
    // versioned code (?v=29): it never changes, so use the saved copy straight away
    return (caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
  } else if (/\/(games|vendor)\//.test(url.pathname)) {
    // games: open the saved copy straight away and fetch the newest one in the background for next time
    const net = fetch(req, { cache: "no-cache" }).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; });
    e.waitUntil(net.catch(() => {}));
    return (caches.match(req, { ignoreSearch: true, cacheName: CACHE }).then(hit => hit || net));
  } else {
    // pages and unversioned files: try the network, but if it's slow show the saved copy after 1.5s (the fresh one is still saved for next time)
    const net = fetch(req, { cache: "no-cache" }).then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)); return res; });
    e.waitUntil(net.catch(() => {}));
    const saved = () => caches.match(req, { ignoreSearch: true, cacheName: CACHE }).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html", { cacheName: CACHE }) : undefined));
    return (new Promise(resolve => {
      let done = false; const finish = r => { if (!done && r) { done = true; resolve(r); } };
      net.then(finish, () => saved().then(r => r ? finish(r) : (done = true, resolve(Response.error()))));
      setTimeout(() => saved().then(finish), 1500);
    }));
  }
}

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
