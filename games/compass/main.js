// Compass Arena: screens, drawing, the compass and the two sound games. Rules are in core.js
const $ = id => document.getElementById(id), cv = $("cv"), ctx = cv.getContext("2d"), TAU = Math.PI * 2, RAD = Math.PI / 180;
const { turn } = CA, buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
let W = 0, H = 0, tick = null, last = 0, wake = null;
const fit = () => { const d = Math.min(devicePixelRatio || 1, 2), r = $("st").getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
addEventListener("resize", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe($("st"));
function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (heading.move) heading.move(dt); if (tick) { ctx.clearRect(0, 0, W, H); tick(dt, now / 1000); } } requestAnimationFrame(loop);

// ---------- which way you face ----------
// The true compass only: phones also send a second reading that starts at a made-up north, and mixing the two makes the dial jump about.
const heading = { v: 0, raw: null, real: false, drag: false, key: 0 };
function onTurn(e) {
  let h = null; if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading; else if ((e.absolute || e.type === "deviceorientationabsolute") && typeof e.alpha === "number") h = 360 - e.alpha;
  if (h === null || isNaN(h)) return; h += (screen.orientation && screen.orientation.angle) || 0; heading.raw = (h + 360) % 360; heading.real = true;
}
heading.move = dt => { if (heading.real && !heading.drag) heading.v = (heading.v + turn(heading.v, heading.raw) * Math.min(1, dt * 11) + 360) % 360; else if (heading.key) heading.v = (heading.v + heading.key * 150 * dt + 360) % 360; };
async function compass() {
  try { const D = window.DeviceOrientationEvent; if (D && D.requestPermission && await D.requestPermission() !== "granted") return; } catch (e) {}
  if (!heading.on) { heading.on = 1; addEventListener("deviceorientationabsolute", onTurn, true); addEventListener("deviceorientation", onTurn, true); }
  await new Promise(r => setTimeout(r, 450));
}
// no compass (a computer, some tablets): drag the dial, or hold the arrow keys
let px = null; $("st").addEventListener("pointerdown", e => { if (!heading.real) { px = e.clientX; } }); addEventListener("pointermove", e => { if (px !== null) { heading.v = (heading.v - (e.clientX - px) * .5 + 720) % 360; px = e.clientX; } }); addEventListener("pointerup", () => px = null);
addEventListener("keydown", e => { if (e.key === "ArrowLeft") heading.key = -1; else if (e.key === "ArrowRight") heading.key = 1; else if (e.key === " " && !$("play").hidden && $("card").hidden) { e.preventDefault(); const b = $("act").querySelector(".go"); b && b.dispatchEvent(new Event("pointerdown")); } }); addEventListener("keyup", e => { if (/Arrow/.test(e.key)) heading.key = 0; });
const how = () => heading.real ? "" : "No compass on this device: drag the dial to turn.";

// ---------- sound ----------
let ac = null; const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) {} return ac; };
function snd(f, d = .1, type = "triangle", v = .12, to = 0, when = 0) { if (!audio()) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); }
// a bot's beep comes from its own side, so headphones really help
function from(b, f, d = .12, v = .1) { if (!audio()) return; const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null, t = ac.currentTime; o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); if (p) { p.pan.value = Math.sin(turn(heading.v, b) * RAD); o.connect(g).connect(p).connect(ac.destination); } else o.connect(g).connect(ac.destination); o.start(); o.stop(t + d); }

// ---------- screens ----------
let clean = null;
function menu() { tick = null; if (clean) { clean(); clean = null; } $("play").hidden = $("card").hidden = true; $("menu").hidden = false; const b = +(localStorage.getItem("drex-arcade-compass") || 0); { const n = +(localStorage.getItem("drex-arcade-survive") || 0); $("sb").textContent = n ? "Best " + n + (n === 1 ? " night" : " nights") : ""; } $("bh").textContent = b ? "Best " + b.toLocaleString("en") : ""; try { wake && wake.release(); wake = null; } catch (e) {} }
function open(title) { $("menu").hidden = $("card").hidden = true; $("play").hidden = false; $("ti").textContent = title; $("sc").textContent = $("say").innerHTML = $("act").innerHTML = ""; fit(); try { navigator.wakeLock && navigator.wakeLock.request("screen").then(w => wake = w, () => {}); } catch (e) {} }
function card(html, ...btns) { const c = $("card").firstElementChild; c.innerHTML = html; for (const [t, f, k] of btns) { const b = document.createElement("button"); b.className = k || "go"; b.textContent = t; b.onclick = () => { audio(); snd(620, .05); $("card").hidden = true; f(); }; c.append(b); } $("card").hidden = false; return c; }
const say = (big, small = "") => { $("say").innerHTML = (big ? `<b>${big}</b>` : "") + small; };
const button = (t, f) => { const b = document.createElement("button"); b.className = "go"; b.textContent = t; b.addEventListener("pointerdown", e => { e.preventDefault(); if (!b.disabled) f(b); }); $("act").append(b); return b; };
const back = ["Back to all games", menu, "alt"];
document.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { audio(); snd(620, .05); MODES[b.dataset.m](); });

// ---------- the dial ----------
function dial(R, marks = true) {
  const x = W / 2, y = H / 2 + 16; ctx.save(); ctx.translate(x, y); ctx.fillStyle = "#0d120f"; ctx.beginPath(); ctx.arc(0, 0, R + 13, 0, TAU); ctx.fill(); ctx.fillStyle = "#f3ecd9"; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
  if (marks) { ctx.textAlign = "center"; ctx.textBaseline = "middle"; for (let a = 0; a < 360; a += 15) { const q = (a - heading.v) * RAD, s = Math.sin(q), c = -Math.cos(q), n = a % 90 === 0; ctx.strokeStyle = "#1a1c18"; ctx.lineWidth = n ? 3 : 1.500; ctx.beginPath(); ctx.moveTo(s * (R - 3), c * (R - 3)); ctx.lineTo(s * (R - (n ? 14 : 9)), c * (R - (n ? 14 : 9))); ctx.stroke(); if (n) { ctx.fillStyle = a ? "#1a1c18" : "#d8321f"; ctx.font = '700 21px "Chakra Petch",system-ui'; ctx.fillText("NESW"[a / 90], s * (R - 28), c * (R - 28)); } } }
  ctx.restore(); return { x, y, R };
}
const radius = () => Math.max(90, Math.min(W / 2 - 26, H / 2 - 70));
const at = (o, b, d) => { const q = (b - heading.v) * RAD; return [o.x + Math.sin(q) * d, o.y - Math.cos(q) * d]; };

// ---------- Bot Hunt, alone or against a friend ----------
const BC = ["#1a1c18", "#2f6fb0", "#6a3a1c", "#8a7f9e"];
function hunt(seed, race, onHit) {
  const g = CA.hunt(seed, race); let bits = [], flash = 0, hurt = 0, beepT = 0;
  const shoot = () => { const b = CA.fire(g, heading.v); if (b === null && g.shots) flash = Math.max(flash, .05); }; button("Fire", shoot);
  tick = (dt, now) => {
    CA.step(g, dt); flash = Math.max(0, flash - dt); hurt = Math.max(0, hurt - dt); const R = radius(), o = dial(R);
    ctx.save(); ctx.beginPath(); ctx.arc(o.x, o.y, R, 0, TAU); ctx.clip(); const on = CA.aimed(g, heading.v);
    ctx.fillStyle = on ? "#b9f26acc" : "#b9d98a88"; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.arc(o.x, o.y, R, -Math.PI / 2 - CA.CONE * RAD, -Math.PI / 2 + CA.CONE * RAD); ctx.fill(); if (flash) { ctx.fillStyle = `rgba(216,50,31,${flash * 6})`; ctx.fill(); }
    ctx.strokeStyle = "#1a1c1822"; ctx.lineWidth = 1.500; for (const f of [.35, .68]) { ctx.beginPath(); ctx.arc(o.x, o.y, R * f, 0, TAU); ctx.stroke(); }
    for (const b of g.bots) { if (b.k === 3 && b !== on && Math.sin(now * 5 + b.i) < 0 && b.d > .4) continue; const [x, y] = at(o, b.b, R * b.d * .92), s = (b.k === 2 ? 15 : 11) * (1.25 - b.d * .35);
      ctx.save(); ctx.translate(x, y); ctx.rotate((b.b - heading.v) * RAD + Math.PI); ctx.fillStyle = b.hit ? "#fff" : on === b ? "#d8321f" : BC[b.k]; ctx.beginPath(); ctx.roundRect(-s, -s * .8, s * 2, s * 1.700, s * .45); ctx.fill(); ctx.fillStyle = "#f3ecd9"; ctx.fillRect(-s * .55, -s * .45, s * .36, s * .36); ctx.fillRect(s * .19, -s * .45, s * .36, s * .36); ctx.strokeStyle = ctx.fillStyle = BC[b.k]; ctx.lineWidth = 3; const w = Math.sin(now * 14 * b.kind.sp + b.i) * 4; ctx.beginPath(); ctx.moveTo(-s * .5, s * .8); ctx.lineTo(-s * .5, s * 1.250 + w); ctx.moveTo(s * .5, s * .8); ctx.lineTo(s * .5, s * 1.250 - w); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = "#1a1c18"; ctx.beginPath(); ctx.arc(o.x, o.y, 9, 0, TAU); ctx.fill(); ctx.fillStyle = "#d8321f"; ctx.beginPath(); ctx.moveTo(o.x, o.y - 24); ctx.lineTo(o.x - 6, o.y - 5); ctx.lineTo(o.x + 6, o.y - 5); ctx.fill(); ctx.restore();
    bits = bits.filter(p => (p.l -= dt) > 0); for (const p of bits) { p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = Math.min(1, p.l * 3); if (p.t) { ctx.fillStyle = "#b9f26a"; ctx.font = '700 22px "Chakra Petch",system-ui'; ctx.textAlign = "center"; ctx.fillText(p.t, p.x, p.y); } else { ctx.fillStyle = p.c; ctx.fillRect(p.x - 3, p.y - 3, 6, 6); } ctx.globalAlpha = 1; }
    if (hurt) { ctx.fillStyle = `rgba(216,50,31,${hurt})`; ctx.fillRect(0, 0, W, H); }
    for (const e of g.ev.splice(0)) { if (e.b) e.xy = at(o, e.b.b, R * e.b.d * .92);
      if (e.t === "down") { snd(300, .16, "square", .1, 90); snd(880 + g.combo * 40, .07, "triangle", .1); buzz(35); for (let i = 0; i < 12; i++) bits.push({ x: e.xy[0], y: e.xy[1], vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 260, l: .5, c: BC[e.b.k] }); bits.push({ x: e.xy[0], y: e.xy[1] - 14, vx: 0, vy: -40, l: .8, t: race ? "+1" : "+" + e.p }); onHit && onHit(g); }
      else if (e.t === "hurt") { snd(180, .08, "square", .1); buzz(15); } else if (e.t === "miss") snd(140, .06, "sawtooth", .05); else if (e.t === "ouch") { hurt = .5; snd(90, .35, "sawtooth", .16); buzz([90, 40, 90]); }
      else if (e.t === "over") { tick = null; $("act").innerHTML = ""; done(g); return; } }
    beepT -= dt; if (beepT <= 0) { const n = g.bots.slice().sort((a, b) => a.d - b.d)[0]; beepT = n ? .18 + n.d * .9 : .5; if (n) from(n.b, 440 + (1 - n.d) * 500, .06, .035); }
    $("sc").textContent = g.score.toLocaleString("en"); const n = g.bots.slice().sort((a, b) => a.d - b.d)[0], q = n ? turn(heading.v, n.b) : 0;
    say(race ? Math.max(0, 60 - g.t).toFixed(0) + " s" : "", (race ? "" : "Lives " + "●".repeat(g.lives) + "○".repeat(3 - g.lives) + "  ") + (n && Math.abs(q) > 60 ? (q > 0 ? "Behind you, turn right" : "Behind you, turn left") : g.combo > 2 ? g.combo + " in a row" : ""));
  };
  let done = () => {}; return { g, then: f => done = f };
}
async function solo() {
  open("Bot Hunt"); await compass(); dial(radius());
  card(`<h2>Bot Hunt</h2><p>Hold the phone flat and turn your whole body. The nearest bot in the green slice gets hit when you press Fire. Three get through and it's over.</p><p>Runners are fast, tanks need three hits, ghosts flicker. Their beeps come from their own side, so headphones help. ${how()}</p>`, ["Start", () => {
    const h = hunt(Math.random() * 1e9 | 0, false); h.then(g => { const was = +(localStorage.getItem("drex-arcade-compass") || 0); DrexScore("compass", g.score); snd(200, .5, "sawtooth", .1, 60); setTimeout(() => card(`<h2>${g.score > was && g.score ? "New best" : "They got you"}</h2><div class="big">${g.score.toLocaleString("en")}</div><dl><dt>Bots down</dt><dd>${g.hits}</dd><dt>Shots that hit</dt><dd>${g.shots ? Math.round(g.hits / g.shots * 100) : 0}%</dd><dt>Best</dt><dd>${Math.max(was, g.score).toLocaleString("en")}</dd></dl>`, ["Again", solo], back), 500); });
  }], back);
}
// online: the room only carries the seed, the start and the two scores
const OPT = { id: "compass", title: "Hunt a friend", color: "#b9f26a", help: "Both phones get the same bots at the same moment. 60 seconds, most hits wins.", hostLabel: "Open a room", codeLen: 5, start: room };
function online() { $("menu").hidden = true; Nearby.menu(OPT); const nb = document.querySelector(".nb"); nb.style.setProperty("--nbg", "#1f2a24"); const b = document.createElement("button"); b.className = "full"; b.textContent = "Back to all games"; b.onclick = () => { nb.hidden = true; menu(); }; nb.querySelector(".in").append(b); }
async function room(net) {
  const P = new Map(), who = new Map(), nm = n => String(n).replace(/[<>&"]/g, "").slice(0, 12); let running = false, mine = null; open("Hunt a friend"); clean = () => net.leave(); await compass();
  const names = () => [...net.peers.values()], tell = m => net.send(m), rows = () => [[net.name + " (you)", mine ? mine.hits : 0], ...[...new Set([...net.peers.keys(), ...P.keys()])].map(id => [net.peers.get(id) || who.get(id) || "Player", P.get(id) || 0])].sort((a, b) => b[1] - a[1]).map(([n, s]) => `<dt>${nm(n)}</dt><dd>${s}</dd>`).join("");
  const lobby = () => { if (running) return; card(`<h2>${net.host ? "Room " + net.code : "Room joined"}</h2><p>${names().length ? "Here: " + names().map(n => n.replace(/[<>&"]/g, "")).join(", ") : "Waiting for a friend. They open Compass Arena, choose Hunt a friend and type the code."}</p><p>${how()}</p>`, ...(net.host ? (names().length ? [["Start", () => { const s = Math.random() * 1e9 | 0; tell({ t: "go", s }); go(s); }]] : []) : []), ["Leave", menu, "alt"]); };
  function go(s) { running = true; P.clear(); $("card").hidden = true; $("act").innerHTML = ""; let n = 3; const c = () => { if (!clean) return; if (n) { say(n--, "Same bots on every phone"); snd(520, .1); setTimeout(c, 800); } else { snd(1040, .25); const h = hunt(s, true, g => tell({ t: "s", n: g.hits })); mine = h.g; h.then(g => { tell({ t: "s", n: g.hits, end: 1 }); running = false; setTimeout(results, 1200); }); } }; c(); }
  function results() { if (!clean || running) return; const all = [mine.hits, ...P.values()], top = Math.max(...all), tie = all.filter(x => x === top).length > 1; card(`<h2>${tie ? "Draw" : mine.hits === top ? "You win" : "You lost this one"}</h2><dl>${rows()}</dl>`, ...(net.host ? [["Rematch", () => { const s = Math.random() * 1e9 | 0; tell({ t: "go", s }); go(s); }]] : []), ["Leave", menu, "alt"]); if (!net.host) $("card").firstElementChild.insertAdjacentHTML("beforeend", "<p style='margin:12px 0 0'>The host can start a rematch.</p>"); }
  net.on((m, id) => { if (m.t === "go" && !net.host && Number.isFinite(m.s)) go(m.s >>> 0); else if (m.t === "s" && Number.isFinite(m.n)) { const w = !net.host && typeof m.w === "string" ? m.w : id; if (w === net.me) return; P.set(w, Math.max(0, Math.min(99, m.n | 0))); if (m.nm) who.set(w, nm(m.nm));
    if (net.host && net.peers.size > 1) tell({ t: "s", n: m.n, end: m.end, w: id, nm: net.peers.get(id) });   // guests only hear the host, so he passes the scores on
     if (m.end && !running && mine && !$("card").hidden) results(); } });
  net.onJoin = lobby; net.onLeave = () => { if (!running) lobby(); }; net.onEnd = why => { if (!clean) return; clean = null; running = false; tick = null; $("act").innerHTML = ""; card(`<h2>Room closed</h2><p>${why}</p>`, back); }; lobby();
}

// ---------- Point at the city ----------
async function geo() {
  open("Point at the city"); await compass(); let home; try { home = JSON.parse(localStorage.getItem("drex-compass-home")); } catch (e) {} home = home || CA.HOMES[0];
  const start = () => {
    const pool = CA.CITIES.filter(c => CA.km(home[1], home[2], c[1], c[2]) > 250).sort(() => Math.random() - .5).slice(0, 5); let n = 0, total = 0, shown = null;
    const lock = button("This way", b => { if (shown) { n++; shown = null; if (n >= 5) { tick = null; $("act").innerHTML = ""; DrexScore && snd(880, .3); return card(`<h2>${total > 4000 ? "You're a compass" : total > 2500 ? "Good sense of direction" : "Lost, but trying"}</h2><div class="big">${total.toLocaleString("en")}</div><p>out of 5,000. Directions follow the shortest way round the globe, so some are surprising.</p>`, ["Again", geo], back); } b.textContent = "This way"; return ask(); }
      const c = pool[n], real = CA.bearing(home[1], home[2], c[1], c[2]), off = turn(heading.v, real), p = CA.points(off); total += p; shown = { real, mine: heading.v }; $("sc").textContent = total.toLocaleString("en"); snd(p > 600 ? 990 : 330, .2); buzz(40); b.textContent = n === 4 ? "See the result" : "Next city"; say("+" + p, `${c[0]} is ${Math.abs(off) < 4 ? "exactly there" : Math.abs(Math.round(off)) + "° to your " + (off > 0 ? "right" : "left")}, ${Math.round(CA.km(home[1], home[2], c[1], c[2]) / 10) * 10} km away`); });
    const ask = () => say(pool[n][0], `Which way is it from ${home[0]}? City ${n + 1} of 5`); ask();
    tick = () => { const R = radius(), o = dial(R); const arrow = (b, c) => { const [x, y] = at(o, b, R * .7), q = (b - heading.v) * RAD; ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(x, y); ctx.stroke(); ctx.save(); ctx.translate(x, y); ctx.rotate(q); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(-13, 5); ctx.lineTo(13, 5); ctx.fill(); ctx.restore(); }; if (shown) { arrow(shown.mine, "#1a1c18"); arrow(shown.real, "#d8321f"); } else arrow(heading.v, "#1a1c18"); };
  };
  const c = card(`<h2>Point at the city</h2><p>Hold the phone flat and turn until the top of it points at the city. The closer, the more points.</p><p>You are near <b id="hn">${home[0].replace(/[<>&"]/g, "")}</b>. ${how()}</p>`, ["Start", start], ["Use my exact place", () => {
    $("card").hidden = false; navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => { home = ["here", +p.coords.latitude.toFixed(2), +p.coords.longitude.toFixed(2)]; try { localStorage.setItem("drex-compass-home", JSON.stringify(home)); } catch (e) {} $("hn").textContent = "your own place"; }, () => $("hn").textContent = home[0] + " (your phone didn't share its place)") : 0; }, "alt"], ["Pick a city", () => { const i = (CA.HOMES.findIndex(h => h[0] === home[0]) + 1) % CA.HOMES.length; home = CA.HOMES[i]; try { localStorage.setItem("drex-compass-home", JSON.stringify(home)); } catch (e) {} $("card").hidden = false; $("hn").textContent = home[0]; }, "alt"], back);
  c.querySelectorAll("button")[2].textContent = "Next home city";
}

// ---------- Quick turn ----------
const DIRS = ["North", "North-east", "East", "South-east", "South", "South-west", "West", "North-west"];
async function duel() {
  open("Quick turn"); await compass(); let who = 0, round = 0, lastD = -1; const pts = [0, 0];
  const next = () => card(`<h2>Player ${who + 1}</h2><p>Round ${round + 1} of 5. Turn to the direction you're told and hold it for half a second.</p><dl><dt>Player 1</dt><dd>${pts[0]}</dd><dt>Player 2</dt><dd>${pts[1]}</dd></dl><p>${how()}</p>`, ["Ready", run], back);
  function run() {
    let d; do d = Math.random() * 8 | 0; while (d === lastD || Math.abs(turn(heading.v, d * 45)) < 40); lastD = d; let t = 0, hold = 0; snd(880, .15); say(DIRS[d]);
    tick = dt => { t += dt; const R = radius(), o = dial(R), off = Math.abs(turn(heading.v, d * 45)), ok = off < 11; hold = ok ? hold + dt : Math.max(0, hold - dt * 2); ctx.strokeStyle = ok ? "#b9f26a" : "#ffffff22"; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(o.x, o.y, R + 6, -Math.PI / 2, -Math.PI / 2 + TAU * (ok ? hold / .5 : 1)); ctx.stroke(); ctx.fillStyle = "#d8321f"; ctx.beginPath(); ctx.moveTo(o.x, o.y - R * .55); ctx.lineTo(o.x - 13, o.y); ctx.lineTo(o.x + 13, o.y); ctx.fill(); ctx.fillStyle = "#1a1c18"; ctx.beginPath(); ctx.moveTo(o.x, o.y + R * .4); ctx.lineTo(o.x - 13, o.y); ctx.lineTo(o.x + 13, o.y); ctx.fill(); $("sc").textContent = t.toFixed(1) + " s";
      if (hold >= .5) { tick = null; const p = Math.max(10, Math.round(110 - (t - .5) * 20)); pts[who] += p; snd(1180, .2); buzz(60); if (who) round++; who = 1 - who; if (round >= 5) return setTimeout(() => card(`<h2>${pts[0] === pts[1] ? "Draw" : "Player " + (pts[0] > pts[1] ? 1 : 2) + " wins"}</h2><dl><dt>Player 1</dt><dd>${pts[0]}</dd><dt>Player 2</dt><dd>${pts[1]}</dd></dl>`, ["Again", duel], back), 500); say("+" + p); setTimeout(next, 800); } };
  }
  dial(radius()); next();
}

// ---------- Hot and cold: one phone sings at 18 kHz, the other listens ----------
const mic = async () => { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); return s; };
const deaf = () => card(`<h2>No microphone</h2><p>This game listens for a sound, so the phone has to let DREX use the microphone. The pictures and sounds stay on your phone.</p>`, back);
function seek() {
  open("Hot and cold"); card(`<h2>Hot and cold</h2><p>One phone hides and plays a sound that's too high for most people to hear. Turn its volume all the way up. The other phone gets warmer as it comes closer.</p>`, ["Hide this phone", hide], ["Search with this phone", search], back);
}
function hide() { audio(); if (!ac) return deaf(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 18000; g.gain.value = .9; o.connect(g).connect(ac.destination); o.start(); clean = () => { try { o.stop(); } catch (e) {} }; say("Singing", "Volume up, then hide this phone. Leave DREX open."); let t = 0; tick = dt => { t += dt; const y = H / 2 + 20; for (let i = 0; i < 4; i++) { const r = ((t * .5 + i / 4) % 1) * W * .45; ctx.strokeStyle = `rgba(185,242,106,${1 - r / (W * .45)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(W / 2, y, r + 12, 0, TAU); ctx.stroke(); } ctx.fillStyle = "#d8321f"; ctx.beginPath(); ctx.arc(W / 2, y, 14, 0, TAU); ctx.fill(); }; button("Stop", menu); }
async function search() {
  audio(); let s; try { s = await mic(); } catch (e) { return deaf(); } const an = ac.createAnalyser(); an.fftSize = 8192; an.smoothingTimeConstant = .5; ac.createMediaStreamSource(s).connect(an); clean = () => s.getTracks().forEach(t => t.stop());
  const D = new Float32Array(an.frequencyBinCount), hz = ac.sampleRate / an.fftSize, band = (a, b) => { let m = -140; for (let i = a / hz | 0; i <= b / hz; i++) m = Math.max(m, D[i]); return m; };
  // how far the sound stands out above the hiss next to it, in decibels. Compared with the hiss and not with itself, so an empty room stays cold
  let warm = 0, t = 0, held = 0, b = 0, never = 0; say("Listening");
  tick = dt => { t += dt; an.getFloatFrequencyData(D); const up = band(17850, 18150) - Math.max(-110, (band(16900, 17500) + band(18500, 19100)) / 2), v = Math.max(0, Math.min(1, (up - 6) / 42)); warm += (v - warm) * Math.min(1, dt * 5); never = up > 8 ? 0 : never + dt;
    const y = H / 2 + 20, R = 50 + warm * Math.min(W, H) * .34, hue = 205 - warm * 200; ctx.fillStyle = `hsl(${hue} 75% 52%)`; ctx.beginPath(); ctx.arc(W / 2, y, R, 0, TAU); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = '700 38px "Chakra Petch",system-ui'; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(warm * 100) + "°", W / 2, y); $("sc").textContent = t.toFixed(0) + " s";
    say(warm > .82 ? "Boiling, stay there" : warm > .6 ? "Hot" : warm > .35 ? "Warm" : warm > .1 ? "Cool" : "Cold", never > 12 ? "I can't hear the other phone. Is its volume all the way up?" : ""); b -= dt; if (warm > .1 && b <= 0) { b = 1.100 - warm; snd(500 + warm * 600, .05, "triangle", .07); }
    held = warm > .82 ? held + dt : Math.max(0, held - dt); if (held > 1.500) { tick = null; clean(); clean = null; snd(880, .15); snd(1180, .3, "triangle", .12, 0, .15); buzz(200); card(`<h2>Found it</h2><div class="big">${t.toFixed(1)} s</div><p>Hide it somewhere harder and swap.</p>`, ["Again", seek], back); } };
}

// ---------- Bat ears ----------
function echo() {
  open("Bat ears"); card(`<h2>Bat ears</h2><p>Stand one to four metres from a bare wall in a quiet room, point the bottom of the phone at it and keep still. The phone clicks five times and listens for the bounce.</p><p>It's a rough guess, not a tape measure.</p>`, ["Start", async () => {
    let s; try { audio(); s = await mic(); } catch (e) { return deaf(); } const src = ac.createMediaStreamSource(s), pr = ac.createScriptProcessor(1024, 1, 1), z = ac.createGain(); z.gain.value = 0; src.connect(pr); pr.connect(z).connect(ac.destination); clean = () => { s.getTracks().forEach(t => t.stop()); pr.disconnect(); };
    const sr = ac.sampleRate, N = Math.floor(sr * .032); let rec = null, sum = null, n = 0, text = "Tap Click"; pr.onaudioprocess = e => rec && rec.push(new Float32Array(e.inputBuffer.getChannelData(0)));
    const one = () => new Promise(res => { rec = []; const len = Math.floor(sr * .0012), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.sin(i / sr * TAU * 5200) * Math.sin(i / len * Math.PI); const q = ac.createBufferSource(); q.buffer = b; q.connect(ac.destination); q.start(ac.currentTime + .06); setTimeout(() => { const a = [].concat(...rec.map(x => [...x])); rec = null; res(a); }, 330); });
    // loudness every quarter millisecond, lined up on the click itself; five clicks added together make noise fade and the wall stand out
    function add(a) { const e = a.map(Math.abs); let p = 0; for (let i = 1; i < e.length; i++) if (e[i] > e[p]) p = i; if (e[p] < .01) return false; const o = new Float32Array(128), w = N / 128; for (let i = 0; i < 128; i++) { let m = 0; for (let j = 0; j < w; j++) m += e[p + Math.floor(i * w + j)] || 0; o[i] = m / w / e[p]; } sum = sum || new Float32Array(128); o.forEach((v, i) => sum[i] += v); n++; return true; }
    const go = button("Click", async b => { b.disabled = true; sum = null; n = 0; for (let i = 0; i < 5; i++) { text = `Listening ${i + 1} of 5`; add(await one()); if (!clean) return; await new Promise(r => setTimeout(r, 120)); } b.disabled = false;
      if (n < 3) { text = "Too quiet. Turn the volume up"; return; } let best = 0, floor = [...sum].sort((x, y) => x - y)[50]; for (let i = 14; i < 120; i++) if (sum[i] > (sum[best] || 0) && sum[i] >= sum[i - 1] && sum[i] >= sum[i + 1]) best = i; text = best && sum[best] > floor * 2.200 ? "Wall about " + (best / 128 * .032 * 343 / 2).toFixed(1) + " m away" : "No clear bounce. Try a bare wall"; snd(880, .1); });
    tick = () => { say(text); const x0 = 24, w = W - 48, y = H * .72, h = H * .5; ctx.strokeStyle = "#ffffff30"; ctx.fillStyle = "#a9b8ab"; ctx.font = '500 14px "Chakra Petch",system-ui'; ctx.textAlign = "center"; ctx.lineWidth = 1; for (let m = 0; m <= 5; m++) { const x = x0 + w * m / 5.500; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke(); ctx.fillText(m + " m", x, y + 18); } if (sum) { const mx = Math.max(...sum.slice(8)); ctx.fillStyle = "#b9f26a"; for (let i = 0; i < 128; i++) { const v = Math.min(1, sum[i] / mx) * h; ctx.fillRect(x0 + w * i / 128, y - v, w / 128 - 1, v); } } };
  }], back);
}
const MODES = { survive: () => { location.href = "survive.html"; }, hunt: solo, online, geo, duel, seek, echo };
const code = new URLSearchParams(location.search).get("room"); menu(); if (code) online();
