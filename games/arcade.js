// Shared bits for the DREX arcade games: top bar, score, best score, start / game over card, sounds and a crisp canvas.
const Arcade = (opts) => {
  const KEY = "drex-arcade-" + opts.id;
  let best = +(localStorage.getItem(KEY) || 0), score = 0;
  document.title = opts.title + " — DREX";
  const st = document.createElement("style");
  st.textContent = `*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
  html,body{height:100%;background:${opts.bg || "#05060f"};color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
  canvas.game{display:block;width:100vw;height:100dvh}
  .atop{position:fixed;top:0;left:0;right:0;display:flex;justify-content:center;gap:22px;padding:calc(8px + env(safe-area-inset-top)) 12px 6px;pointer-events:none;z-index:5;text-shadow:0 2px 6px #000}
  .atop div{text-align:center;line-height:1;min-width:76px;padding:6px 12px 7px;border-radius:14px;background:rgba(0,0,0,.35);backdrop-filter:blur(6px);border:1px solid #ffffff1a}.atop small{display:block;font-size:10px;letter-spacing:.1em;opacity:.75;font-weight:700}
  .atop b{font-size:26px;font-family:"Lilita One",system-ui;font-weight:400;font-variant-numeric:tabular-nums}
  .apanel{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);z-index:10}
  .apanel[hidden]{display:none}
  .acard{width:min(340px,100%);background:linear-gradient(180deg,#1a1f3a,#0f1226);border:1px solid #ffffff1f;border-radius:24px;padding:26px 20px 20px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.65),inset 0 1px 0 #ffffff14;animation:ain .35s cubic-bezier(.2,1.3,.4,1)}@keyframes ain{from{transform:translateY(20px) scale(.94);opacity:0}}
  .acard h1{font-family:"Lilita One",system-ui;font-weight:400;font-size:40px;color:${opts.color || "#fde047"};letter-spacing:.02em}
  .acard p{color:#b9bce0;margin:8px 0 14px;line-height:1.45;font-size:15px}
  .acard .sc{display:flex;justify-content:center;gap:26px;margin:6px 0 12px}.acard .sc b{display:block;font-size:30px;font-family:"Lilita One",system-ui;font-weight:400}.acard .sc small{opacity:.7;font-size:11px;letter-spacing:.1em}
  .acard button{display:block;width:100%;padding:14px;border:0;border-radius:14px;background:${opts.color || "#fde047"};color:#111;font:inherit;font-weight:800;font-size:18px;cursor:pointer;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
  .acard .new{color:#fde047;font-weight:800;margin-bottom:6px}`;
  document.head.appendChild(st);
  const f = document.createElement("link"); f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Lilita+One&display=swap"; document.head.appendChild(f);
  const top = document.createElement("div"); top.className = "atop";
  top.innerHTML = `<div><small>SCORE</small><b id="aS">0</b></div><div><small>BEST</small><b id="aB">${best}</b></div>`;
  const panel = document.createElement("div"); panel.className = "apanel";
  document.body.append(top, panel);
  const $s = top.querySelector("#aS"), $b = top.querySelector("#aB");
  let playing = false;
  // what the game overlay (overlay.js) shows while you play
  const tellDrex = o => { try { if (window.parent !== window) window.parent.postMessage({ drexPlay: Object.assign({ g: opts.id, s: score, best }, o) }, location.origin); } catch (e) {} };
  let told = 0, late = 0; const live = () => { if (!playing || late) return; const w = Math.max(0, 400 - (performance.now() - told)); late = setTimeout(() => { late = 0; told = performance.now(); if (playing) tellDrex(); }, w); };
  addEventListener("load", () => tellDrex({ help: opts.help, hi: 1 }));
  function card(html, label) {
    panel.innerHTML = `<div class="acard">${html}<button id="aGo">${label}</button></div>`;
    panel.hidden = false;
    const go = panel.querySelector("#aGo");
    go.onclick = e => { e.stopPropagation(); start(); };
    setTimeout(() => go.focus(), 50);
  }
  function start() { panel.hidden = true; playing = true; set(0); tellDrex({ start: 1, help: opts.help }); sound(520, .06); opts.start(); }
  function set(n) { score = n; $s.textContent = n; live(); }
  function add(n = 1) { set(score + n); }
  function over(title = "Game over") {
    if (!playing) return; playing = false;
    const isNew = score > best; tellDrex({ end: 1 });
    // send the score to the DREX leaderboard (the games run inside the DREX page, so its sign-in is next door)
    try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user && score > 0) C.sb.rpc("submit_score", { g: opts.id, s: score }).then(() => {}, () => {}); } catch (e) {}
    if (isNew) { best = score; try { localStorage.setItem(KEY, best); } catch (e) {} $b.textContent = best; }
    sound(160, .25, "sawtooth"); if (navigator.vibrate) navigator.vibrate(80);
    setTimeout(() => card(`<h1>${title}</h1>${isNew && score ? '<div class="new">New best!</div>' : ""}<div class="sc"><div><b>${score}</b><small>SCORE</small></div><div><b>${best}</b><small>BEST</small></div></div>`, "Play again"), 450);
  }
  let ac;
  function sound(freq, dur = .08, type = "square", vol = .05) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + dur);
      o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
    } catch (e) {}
  }
  // a canvas that fills the screen and stays sharp; view.W / view.H are in CSS pixels
  function canvas() {
    const c = document.createElement("canvas"); c.className = "game"; document.body.prepend(c);
    const ctx = c.getContext("2d"), view = { c, ctx, W: 0, H: 0 };
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); view.W = innerWidth; view.H = innerHeight; c.width = view.W * d; c.height = view.H * d; ctx.setTransform(d, 0, 0, d, 0, 0); opts.resize && opts.resize(view); };
    addEventListener("resize", fit); fit();
    return view;
  }
  // swipe directions plus arrow keys / WASD
  function swipe(fn) {
    let sx, sy, moved;
    addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; moved = false; });
    addEventListener("pointermove", e => {
      if (sx == null || moved) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 24) { moved = true; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up")); }
    });
    addEventListener("pointerup", () => { sx = null; });
    addEventListener("keydown", e => {
      const k = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", a: "left", d: "right", w: "up", s: "down" }[e.key];
      if (k) { e.preventDefault(); fn(k); }
    });
  }
  card(`<h1>${opts.title}</h1><p>${opts.help}</p>${best ? `<div class="sc"><div><b>${best}</b><small>BEST</small></div></div>` : ""}`, "Play");
  return { set, add, over, sound, canvas, swipe, get playing() { return playing; }, get score() { return score; } };
};
