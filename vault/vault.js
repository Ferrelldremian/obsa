"use strict";
{
// =====================================================================
// The World's Vault. One vault, five doors, everybody taps together.
// The shared count lives in Supabase (supabase/020_vault.sql). If it can't
// be reached, the page runs a small practice vault on this device.
// =====================================================================
const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";   // public by design

// ---- settings you can change ----
const SHARE = [.002, .018, .08, .25, .65];         // how much of the whole vault each door is (world)
const PRACTICE = [300, 450, 600, 750, 900];        // locks on each door in the practice vault
const TOOLS = [["Finger", 0], ["Hammer", 200], ["Sledgehammer", 1000], ["Drill", 4000], ["Laser", 12000]];   // power is 1 to 5
const PRACTICE_TOOLS = [0, 50, 300, 900, 1800];
const WEAK = 10, KNOCK = 40, PADS = 40;
const DOORS = [
 { name: "Steel", glow: "255,190,120", crack: "#14181d", hot: "#ffd9b0", story: [[0, "Tap the door. Every tap breaks a lock."], [.12, "Hit the glowing weak spots. Each one breaks 10."], [.3, "Scratched into the steel: \u201cThis is not a safe.\u201d"], [.5, "There is an eye in the window. It is watching your finger."], [.8, "Something behind this door is ticking."]] },
 { name: "Clockwork", glow: "150,225,255", crack: "#2a0f06", hot: "#c9f3ff", story: [[0, "Another door. The weak spots ride on the gears."], [.3, "The clock is running backwards."], [.55, "It counts down every time you stop."], [.8, "Cold air is coming through the cracks."]] },
 { name: "Ice", glow: "205,140,255", crack: "#1d5a7c", hot: "#ecd0ff", story: [[0, "Ice, a metre thick. Somebody froze this on purpose."], [.3, "There is a fish in there. It just blinked."], [.6, "The ice is melting from the other side."], [.85, "Behind the ice, stone. The stone has eyelids."]] },
 { name: "Eyes", glow: "120,255,214", crack: "#0f0814", hot: "#d3fff0", story: [[0, "Only hit the eye that is open."], [.3, "The warning label was on the inside."], [.6, "They are not guarding it. They are looking after it."], [.85, "All the eyes are looking behind them."]] },
 { name: "Glass", glow: "185,255,232", crack: "#e9fff8", hot: "#ffffff", story: [[0, "Only glass now. Give it a high five."], [.3, "New scratches: \u201cPlease hurry.\u201d"], [.6, "It has started to hum."], [.85, "It is right behind the glass."]] }];
const SECRETS = {
 camera: ["Nobody watching", "It follows your finger. Tap it until it gives up."], dark: ["Lights out", "Rooms have switches."], mouse: ["The accomplice", "Somebody small lives by the floor."], alarm: ["It does nothing", "You were told not to press it."],
 plate: ["Maker's mark", "Polish the name under the door."], hinge: ["Needs oil", "Two of them hold the door. Tap both."], still: ["Still there?", "Watch the door for 20 seconds and do nothing."], knock: ["Good manners", "Answer the knock."],
 talk: ["Conversation", "Answer three knocks in a row."], fever: ["Fever", "Tap fast, and don't stop."], night: ["Do not disturb", "Come back between midnight and 1am."], fall: ["Timber", "Be here when a door falls."] };

const $ = i => document.getElementById(i), cv = $("scene"), app = $("app"); let g = cv.getContext("2d");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fmt = n => Math.round(n).toLocaleString("en-US"), rnd = (a, b) => a + Math.random() * (b - a), T = Math.PI * 2;
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---- what this device remembers ----
const KEY = "worlds-vault-2"; let me = { id: "", tally: 0, n: 0, got: {}, cc: "", sound: true, name: "" };
try { Object.assign(me, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
if (!me.id) me.id = crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
let saveT = 0; const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 400); }, saveNow = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} };

// ---- the count ----
let live = null, waiting = 0, inflight = 0, tired = 0;     // live: last answer from the shared vault
const sizes = () => live ? (() => { const a = SHARE.map(s => Math.floor(live.total * s)); a[4] = live.total - a[0] - a[1] - a[2] - a[3]; return a; })() : PRACTICE;
const all = () => live ? live.total : PRACTICE.reduce((a, b) => a + b), broken = () => Math.min(all(), live ? live.broken + waiting + inflight : me.n);
const mine = () => live ? live.you + waiting + inflight : me.n;
function where() { let b = broken(), i = 0; const s = sizes(); while (i < 4 && b >= s[i]) b -= s[i++]; return { door: i, left: s[i] - b, p: Math.min(1, b / s[i]) }; }
const need = i => live ? TOOLS[i][1] : PRACTICE_TOOLS[i];
const power = () => { let i = 0; while (i < 4 && me.tally >= need(i + 1)) i++; return i; };

// ---- sound ----
let ac = null, sound = me.sound;
function wake() { if (!sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) {} }
function tone(f, d, v, type, to, at) { if (!ac || !sound) return; const t = ac.currentTime + (at || 0), o = ac.createOscillator(), a = ac.createGain(); o.type = type || "triangle"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d); }
let hissBuf; function hiss(d, v, f, at) { if (!ac || !sound) return; if (!hissBuf) { hissBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const b = hissBuf.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; } const t = ac.currentTime + (at || 0), s = ac.createBufferSource(), q = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = hissBuf; q.type = "bandpass"; q.frequency.value = f; a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(q).connect(a).connect(ac.destination); s.start(t); s.stop(t + d); }
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24], note = i => 220 * 2 ** (SCALE[i % SCALE.length] / 12);
function clank(door) { const b = rnd(.94, 1.06); tone(120, .1, .2, "sine", 55); if (door === 2) { hiss(.07, .25, 5200); tone(1900 * b, .09, .05); } else if (door === 3) { tone(190 * b, .12, .16, "triangle", 90); hiss(.05, .1, 900); } else if (door === 4) { tone(1560 * b, .3, .06, "sine"); tone(2340 * b, .2, .03, "sine"); } else { tone((door ? 380 : 520) * b, .1, .07, "square", 280); tone((door ? 940 : 1370) * b, .2, .045); } tone(note(Math.min(10, combo / 5 | 0)), .16, .07, "triangle"); }
const boom = () => { tone(90, .4, .4, "sine", 38); [0, 2, 4].forEach((n, i) => tone(note(n + 4), .3, .09, "triangle", 0, i * .05)); };
const thump = () => { tone(70, .28, .6, "sine", 34); hiss(.06, .2, 260); };
const chime = () => [4, 6, 8, 10].forEach((n, i) => tone(note(n), .4, .11, "triangle", 0, i * .09));
const crash = () => { tone(60, 1.1, .6, "sine", 24); hiss(1.2, .5, 700); for (let i = 0; i < 9; i++) tone(rnd(500, 2400), .3, .05, "triangle", 0, rnd(0, .9)); };

// ---- layout ----
let W = 0, H = 0, D = 1, cx = 0, cy = 0, R = 0, floorY = 0, bg, plates = [], cur = { door: 0, left: 0, p: 0 }, corners = {};
const sheet = (w, h, d) => { const c = document.createElement("canvas"); d = d || D; c.width = Math.max(1, w * d); c.height = Math.max(1, h * d); const x = c.getContext("2d"); x.scale(d, d); return [c, x]; };
const disc = (x, a, b, r, f) => { x.beginPath(); x.arc(a, b, Math.max(0, r), 0, T); x.fillStyle = f; x.fill(); };
const lin = (x, x0, y0, x1, y1, ...s) => { const q = x.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
const conic = (x, m, s) => { if (!x.createConicGradient) return lin(x, 0, 0, m * 2, m * 2, s[0], s[3], s[5]); const q = x.createConicGradient(-2.3, m, m); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
const ring = (x, a, b, r, w, c, s, e) => { x.beginPath(); x.arc(a, b, r, s || 0, e || T); x.lineWidth = w; x.strokeStyle = c; x.stroke(); };
function size() {
 W = app.clientWidth; H = app.clientHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D;
 const t = $("top").offsetHeight, room = H - t - $("foot").offsetHeight;
 R = Math.max(84, Math.min(W * .4, room * .4, 290)); cx = W / 2; cy = t + room / 2; floorY = Math.min(H - 60, cy + R * 1.34);
 const k = R * 1.04; corners = { camera: [cx - k, cy - k * .98], dark: [cx + k, cy - k * .98], mouse: [cx - k * .98, floorY - R * .13], alarm: [cx + k * .98, floorY - R * .2] };
 room_(); plates = []; doorCards();
}
const plate = i => plates[i] || (plates[i] = paint(i, R, D));
function room_() {
 let x; [bg, x] = sheet(W, H); x.fillStyle = lin(x, 0, 0, W, H, "#a51d2b", "#7d1420", "#4d0a14"); x.fillRect(0, 0, W, H);
 const s = Math.max(84, R * .72); for (let j = 0, y = floorY - s * Math.ceil(floorY / s); y < floorY; y += s, j++) for (let a = cx - s * Math.ceil(cx / s) - (j % 2 ? s / 2 : 0); a < W; a += s) {
  x.fillStyle = "rgba(40,2,8,.26)"; x.fillRect(a, y, s, 2); x.fillRect(a, y, 2, s); x.fillStyle = "rgba(255,170,150,.10)"; x.fillRect(a + 2, y + 2, s - 4, 2); x.fillRect(a + 2, y + 2, 2, s - 4);
  disc(x, a + 12, y + 12, 2.6, "rgba(40,2,8,.4)"); disc(x, a + 11.2, y + 11.2, 1.5, "rgba(255,190,170,.35)"); }
 x.fillStyle = "rgba(255,196,170,.09)"; x.beginPath(); x.moveTo(-20, -20); x.lineTo(W * .42, -20); x.lineTo(W * 1.05, floorY); x.lineTo(W * .32, floorY); x.fill();
 x.fillStyle = lin(x, 0, floorY, 0, H, "#5a0d18", "#2a040a"); x.fillRect(0, floorY, W, H - floorY); x.fillStyle = "rgba(255,180,160,.22)"; x.fillRect(0, floorY, W, 2);
 x.fillStyle = "rgba(20,0,4,.45)"; x.beginPath(); x.ellipse(cx + R * .15, floorY + 14, R * 1.2, 12, 0, 0, T); x.fill();
 disc(x, cx + R * .1, cy + R * .12, R * 1.18, "rgba(25,0,5,.42)"); disc(x, cx, cy, R * 1.17, lin(x, cx - R, cy - R, cx + R, cy + R, "#8d969b", "#565f66", "#2b3138")); disc(x, cx, cy, R * 1.12, lin(x, cx - R, cy - R, cx + R, cy + R, "#4b545b", "#6d777e", "#8d979d")); disc(x, cx, cy, R * 1.04, "#0c0a10");
 for (let i = 0; i < 16; i++) { const a = i / 16 * T + .1; if (Math.abs(a - T / 4) < .3) continue; rivet(x, cx + Math.cos(a) * R * 1.08, cy + Math.sin(a) * R * 1.08, R * .026); }
 for (const k of [-.52, .52]) { const w = R * .18, h = R * .26, u = cx - R * 1.21, v = cy + k * R - h / 2; x.fillStyle = "rgba(25,0,5,.4)"; x.fillRect(u + 4, v + 6, w, h); x.fillStyle = lin(x, u, 0, u + w, 0, "#c9d1d5", "#8a949a", "#3c444a"); x.fillRect(u, v, w, h); x.fillStyle = "rgba(20,24,28,.5)"; x.fillRect(u, v + h / 3, w, 2); x.fillRect(u, v + h * 2 / 3, w, 2); }
 // maker's plate on the frame
 const pw = R * .5, ph = R * .15, px = cx - pw / 2, py = cy + R * 1.035; x.fillStyle = "rgba(20,26,32,.5)"; x.fillRect(px + 2, py + 3, pw, ph); x.fillStyle = lin(x, px, py, px + pw, py + ph, "#c02a38", "#8c1522"); x.fillRect(px, py, pw, ph); x.strokeStyle = "rgba(255,220,210,.6)"; x.lineWidth = 1; x.strokeRect(px + 2.5, py + 2.5, pw - 5, ph - 5);
 x.fillStyle = "#fff3ee"; x.font = `900 ${R * .115}px "Big Shoulders Display",Impact,sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("DREX No. 1", cx, py + ph * .54, pw * .84);
}
function rivet(x, u, v, r) { disc(x, u + r * .4, v + r * .6, r * 1.05, "rgba(20,26,32,.6)"); disc(x, u, v, r, "#a9b2b7"); disc(x, u - r * .27, v - r * .3, r * .42, "#eef3f5"); }

// ---- the five doors, each painted once ----
function paint(i, R, D) {
 const S = R * 2.1, m = S / 2, [c, x] = sheet(S, S, D), p = seeded(40 + i); x.save(); x.beginPath(); x.arc(m, m, R, 0, T); x.clip();
 if (i === 0) {
  disc(x, m, m, R, conic(x, m, ["#f4f8f9", "#b7c0c5", "#7f8a91", "#c4cdd1", "#8b959b", "#5d676e", "#a4aeb4", "#dfe6e9", "#f4f8f9"]));
  for (let k = 0; k < 70; k++) { const a = p() * 7; ring(x, m, m, R * (.2 + p() * .79), .8, p() > .5 ? "rgba(255,255,255,.13)" : "rgba(30,38,44,.10)", a, a + 1 + p() * 3); }
  ring(x, m, m, R * .8, R * .02, "rgba(28,34,40,.55)"); ring(x, m, m, R * .815, 1.5, "rgba(255,255,255,.65)", .4, 3.5); for (let k = 0; k < 12; k++) rivet(x, m + Math.cos(k / 12 * T) * R * .72, m + Math.sin(k / 12 * T) * R * .72, R * .028);
 } else if (i === 1) {
  disc(x, m, m, R, conic(x, m, ["#ffd0a0", "#d58a52", "#8f4a26", "#d08850", "#a55c31", "#6a3118", "#b8703f", "#efb07a", "#ffd0a0"]));
  for (let k = 0; k < 26; k++) { const a = p() * T, r = R * (.55 + p() * .45); x.fillStyle = `rgba(70,170,150,${.05 + p() * .13})`; x.beginPath(); x.ellipse(m + Math.cos(a) * r, m + Math.sin(a) * r, R * (.05 + p() * .13), R * (.03 + p() * .07), p() * 3, 0, T); x.fill(); }
  disc(x, m, m, R * .8, "#2a1009"); disc(x, m, m, R * .775, lin(x, m - R, m - R, m + R, m + R, "#5a2613", "#3a170b", "#240d07")); ring(x, m, m, R * .8, R * .016, "rgba(255,214,170,.7)", 2.6, 5.4);
  for (let k = 0; k < 60; k++) { const a = k / 60 * T; x.strokeStyle = "rgba(255,208,160,.5)"; x.lineWidth = k % 5 ? 1 : 2.4; x.beginPath(); x.moveTo(m + Math.cos(a) * R * .76, m + Math.sin(a) * R * .76); x.lineTo(m + Math.cos(a) * R * (k % 5 ? .73 : .7), m + Math.sin(a) * R * (k % 5 ? .73 : .7)); x.stroke(); }
 } else if (i === 2) {
  x.fillStyle = lin(x, m - R, m - R, m + R, m + R, "#f2fcff", "#a9def2", "#5aaed3", "#2f7ea9"); x.fillRect(0, 0, S, S);
  // things stuck in the ice
  x.save(); x.globalAlpha = .55; x.translate(m - R * .42, m + R * .32); x.rotate(-.35); x.fillStyle = "#1f6a90"; x.beginPath(); x.ellipse(0, 0, R * .2, R * .1, 0, 0, T); x.moveTo(R * .15, 0); x.lineTo(R * .32, -R * .11); x.lineTo(R * .32, R * .11); x.fill(); disc(x, -R * .11, -R * .02, R * .026, "#e8fbff"); disc(x, -R * .11, -R * .02, R * .012, "#0b2c40");
  x.restore(); x.save(); x.globalAlpha = .45; x.translate(m + R * .4, m - R * .36); x.rotate(.6); x.fillStyle = "#1f6a90"; x.fillRect(-R * .025, -R * .1, R * .05, R * .36); x.fillRect(-R * .13, -R * .2, R * .26, R * .13); x.restore();
  for (let k = 0; k < 46; k++) { const a = p() * T, r = R * Math.sqrt(p()), u = m + Math.cos(a) * r, v = m + Math.sin(a) * r; x.fillStyle = p() > .45 ? `rgba(255,255,255,${.06 + p() * .2})` : `rgba(20,90,130,${.04 + p() * .1})`; x.beginPath(); x.moveTo(u, v); for (let q = 0; q < 2; q++) x.lineTo(u + (p() - .5) * R * .75, v + (p() - .5) * R * .75); x.fill(); }
  for (let k = 0; k < 50; k++) disc(x, m + (p() - .5) * 2 * R, m + (p() - .5) * 2 * R, R * (.004 + p() * .014), "rgba(255,255,255,.55)"); ring(x, m, m, R * .95, R * .1, "rgba(255,255,255,.4)");
 } else if (i === 3) {
  x.fillStyle = lin(x, m - R, m - R, m + R, m + R, "#8f7aa6", "#5f4c78", "#35264a"); x.fillRect(0, 0, S, S);
  for (let k = 0; k < 220; k++) disc(x, m + (p() - .5) * 2 * R, m + (p() - .5) * 2 * R, R * (.004 + p() * .02), p() > .5 ? "rgba(20,8,34,.22)" : "rgba(220,200,240,.10)");
  for (const r of [.94, .8, .3]) { ring(x, m, m, R * r, R * .022, "rgba(20,8,34,.6)"); ring(x, m + 1, m + 2, R * (r + .016), 1.5, "rgba(230,212,250,.4)"); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * T + T / 12; for (const [o, c] of [[0, "rgba(20,8,34,.55)"], [2, "rgba(230,212,250,.28)"]]) { x.strokeStyle = c; x.lineWidth = o ? 1.4 : R * .02; x.beginPath(); x.moveTo(m + Math.cos(a) * R * .3 + o, m + Math.sin(a) * R * .3 + o); x.lineTo(m + Math.cos(a) * R * .8 + o, m + Math.sin(a) * R * .8 + o); x.stroke(); } }
 } else {
  x.fillStyle = "rgba(120,220,200,.20)"; x.fillRect(0, 0, S, S); ring(x, m, m, R * .97, R * .06, "rgba(215,255,244,.75)"); ring(x, m, m, R * .92, 1.5, "rgba(255,255,255,.55)");
  x.fillStyle = "rgba(255,255,255,.15)"; for (const [a, w] of [[-.62, .24], [-.26, .08], [.5, .13]]) { x.beginPath(); x.moveTo(m + a * R + R * .5, m - R); x.lineTo(m + (a + w) * R + R * .5, m - R); x.lineTo(m + (a + w) * R - R * .5, m + R); x.lineTo(m + a * R - R * .5, m + R); x.fill(); }
 }
 x.restore(); x.lineWidth = 3; ring(x, m, m, R * .985, 3, "rgba(255,255,255,.6)", 2.6, 5.2); ring(x, m, m, R * .985, 3, "rgba(20,16,26,.5)", -.4, 2); return c;
}

// ---- cracks: the same for everybody ----
const CRACKS = DOORS.map((_, d) => { const p = seeded(77 + d * 13), out = []; for (let i = 0; i < 16; i++) { const a0 = i * 2.4 + p(), r0 = .3 + p() * .34, pts = [[Math.cos(a0) * r0, Math.sin(a0) * r0]]; let a = a0 + (p() - .5) * 1.6; for (let k = 0; k < 11; k++) { a += (p() - .5) * 1.15; const l = .045 + p() * .06, q = pts[k], n = [q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l]; if (Math.hypot(...n) > .97) break; pts.push(n); } out.push({ at: .02 + i / 16 * .86, pts }); if (i % 2) { const c = [pts[Math.min(3, pts.length - 1)]]; let e = a + 1.3; for (let k = 0; k < 5; k++) { e += p() - .5; c.push([c[k][0] + Math.cos(e) * .05, c[k][1] + Math.sin(e) * .05]); } out.push({ at: .08 + i / 16 * .86, pts: c }); } } return out; });
function cracks(d, p, R) {
 const o = DOORS[d]; g.lineCap = g.lineJoin = "round";
 for (const c of CRACKS[d]) { const f = Math.min(1, (p - c.at) / .11); if (f <= 0) continue; const n = f * (c.pts.length - 1), wide = (1.2 + p * 3.2) * R / 160;
  const path = (dx, dy) => { g.beginPath(); c.pts.forEach(([a, b], i) => { if (i > n + 1) return; if (i > n) { const q = c.pts[i - 1], z = n - (i - 1); a = q[0] + (a - q[0]) * z; b = q[1] + (b - q[1]) * z; } i ? g.lineTo(a * R + dx, b * R + dy) : g.moveTo(a * R + dx, b * R + dy); }); };
  path(1.4, 1.6); g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = wide + 1; g.stroke();
  if (p > .25) { path(0, 0); g.strokeStyle = `rgba(${o.glow},${(p - .25) * .45})`; g.lineWidth = wide * 5; g.stroke(); }
  path(0, 0); g.strokeStyle = o.crack; g.lineWidth = wide + .8; g.stroke();
  if (p > .25) { path(0, 0); g.globalAlpha = Math.min(1, (p - .25) * 2); g.strokeStyle = o.hot; g.lineWidth = wide * .5; g.stroke(); g.globalAlpha = 1; } }
}

// ---- the small things round the edge that fall off ----
const ORDER = (() => { const p = seeded(9), a = [...Array(PADS).keys()]; for (let i = a.length - 1; i; i--) { const j = p() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; })();
function pad(d, x, y, a, s) {
 g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2);
 if (d === 0) { g.strokeStyle = "#39424a"; g.lineWidth = s * .24; g.beginPath(); g.arc(0, -s * .35, s * .36, Math.PI, 0); g.stroke(); g.fillStyle = "rgba(20,26,32,.45)"; g.fillRect(-s * .5, -s * .22, s * 1.12, s * .98); g.fillStyle = "#b5202f"; g.fillRect(-s * .55, -s * .3, s * 1.1, s * .95); g.fillStyle = "#e86a6a"; g.fillRect(-s * .55, -s * .3, s * 1.1, s * .2); disc(g, 0, s * .1, s * .13, "#2b0509"); g.fillRect(-s * .05, s * .1, s * .1, s * .3); }
 else if (d === 1) { gear(0, 0, s * .52, 8, 0, "#f0c98a", "#7a4a1c"); }
 else if (d === 2) { g.fillStyle = "#eefbff"; g.beginPath(); g.moveTo(-s * .4, -s * .5); g.lineTo(s * .4, -s * .5); g.lineTo(s * .05, s * .85); g.fill(); g.fillStyle = "#8fd0ea"; g.beginPath(); g.moveTo(s * .1, -s * .5); g.lineTo(s * .4, -s * .5); g.lineTo(s * .05, s * .85); g.fill(); }
 else if (d === 3) { g.fillStyle = "#1c0f2b"; g.fillRect(-s * .48, -s * .46, s, s); g.fillStyle = "#b7a3cc"; g.fillRect(-s * .5, -s * .5, s * .95, s * .95); g.strokeStyle = "#5f4c78"; g.lineWidth = s * .12; g.beginPath(); g.arc(0, -s * .15, s * .28, .3, 2.84); g.stroke(); }
 else { disc(g, 0, 0, s * .42, "#d8fff4"); disc(g, s * .06, s * .08, s * .3, "#5fcdb3"); disc(g, -s * .12, -s * .12, s * .12, "#fff"); }
 g.restore();
}
function gear(x, y, r, n, rot, c, dk) {
 for (const [o, col] of [[r * .1, "rgba(15,5,2,.45)"], [0, c]]) { g.save(); g.translate(x + o, y + o * 1.3); g.rotate(rot); g.fillStyle = col; g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * T, w = T / n; g.lineTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); g.lineTo(Math.cos(a + w * .14) * r, Math.sin(a + w * .14) * r); g.lineTo(Math.cos(a + w * .42) * r, Math.sin(a + w * .42) * r); g.lineTo(Math.cos(a + w * .56) * r * .8, Math.sin(a + w * .56) * r * .8); } g.fill(); if (!o) { ring(g, 0, 0, r * .62, r * .07, dk); if (r > 14) for (let i = 0; i < 5; i++) disc(g, Math.cos(i / 5 * T) * r * .4, Math.sin(i / 5 * T) * r * .4, r * .13, dk); disc(g, 0, 0, r * .16, dk); } g.restore(); }
}

// ---- moving things ----
let time = 0, shake = 0, wheel = 0, wheelV = 0, spin = 0, look = [0, 0], lookT = [0, 0], blink = 3, padsOn = PADS, shownDoor = -1, open = false, openT = 0, first = true;
let sparks = [], floats = [], dents = [], falls = [], weaks = [], pieces = [], swing = null, nextWeak = 2.5;
let knock = null, nextKnock = 14, streak = 0, noteMsg = null, hits = [], combo = 0, comboT = 0, fever = 0, idle = 0;
let dark = false, darkT = 0, cam = { a: .5, hits: 0, dead: 0 }, mouse = null, alarm = 0, alarmN = 0, plateN = 0, hinges = {};
const EYES = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * T) * .56, Math.sin(i / 6 * T) * .56])];
function say(t, s) { noteMsg = { t, until: time + (s || 3) }; text(); }
function secret(k) { if (me.got[k]) return; me.got[k] = 1; save(); secretCards(); chime(); say(`Secret found: ${SECRETS[k][0]}. ${Object.keys(me.got).length} of 12.`, 3.5); }

const put = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function text() {
 const story = DOORS[cur.door].story.filter(s => cur.p >= s[0]).pop()[1]; put($("msg"), noteMsg && noteMsg.until > time ? noteMsg.t : story);
 put($("left"), fmt(cur.left)); put($("unit"), `${cur.left === 1 ? "lock" : "locks"} left on door ${cur.door + 1} of 5`);
 put($("you"), `You broke ${fmt(mine())}${mine() === 1 ? " lock" : " locks"}` + (live ? ` \u00b7 ${live.now > 1 ? fmt(live.now) + " tapping now" : fmt(live.people) + (live.people === 1 ? " person has helped" : " people have helped")}` : " \u00b7 practice vault"));
 sumText(); const t = power(); put($("tn"), TOOLS[t][0]); if (t < 4) { put($("tx"), `${TOOLS[t + 1][0]} at ${fmt(need(t + 1))}`); $("tb").style.width = Math.min(100, (me.tally - need(t)) / (need(t + 1) - need(t)) * 100) + "%"; } else { put($("tx"), "Strongest tool"); $("tb").style.width = "100%"; }
}
function add(k) {
 const t = power(); k = Math.min(k, all() - broken()); if (k <= 0) return; me.tally += k; if (live) waiting += k; else me.n += k; save(); refresh();
 if (power() > t) { chime(); say(`New tool: ${TOOLS[power()][0]}. Each tap now breaks ${power() + 1}.`, 4); }
}
function refresh() {
 const w = where(), was = cur, changed = w.door !== shownDoor; const done = broken() >= all(); cur = w;
 if (changed) {
  if (!first && w.door > shownDoor && !open) { shatter(shownDoor); setTimeout(() => secret("fall"), 1500); say(`${DOORS[shownDoor].name} is down. Behind it, another door.`, 3.5); nextWeak = 2.5; }
  shownDoor = w.door; weaks = []; knock = null; dents = []; padsOn = PADS; doorCards();
 }
 const on = done ? 0 : Math.ceil((1 - w.p) * PADS); while (padsOn > on) { padsOn--; const a = ORDER[padsOn] / PADS * T; if (!first && !changed && falls.length < 12) falls.push({ d: w.door, x: Math.cos(a) * R * .9, y: Math.sin(a) * R * .9, a, vx: rnd(-60, 60), vy: rnd(-160, -60), va: rnd(-7, 7) }); } padsOn = on;
 if (done && !open) { open = true; openT = first ? 5 : 0; if (!first) shatter(4); weaks = []; knock = null; app.classList.add("opened"); setTimeout(ending, first ? 0 : 3000); }
 if (!done && open) { open = false; app.classList.remove("opened"); $("end").hidden = true; }
 first = false; text();
}
function shatter(d) {
 const S = R * 2.1, [c, x] = sheet(S, S), keep = g; g = x; g.translate(S / 2, S / 2); g.drawImage(plate(d), -S / 2, -S / 2, S, S); cracks(d, 1, R); g = keep; crash(); shake = 1; pieces = [];
 const p = Math.random, rs = [0, .3, .56, .8, 1]; for (let j = 0; j < 4; j++) { const n = [4, 7, 10, 13][j]; for (let i = 0; i < n; i++) { const a0 = i / n * T + j, a1 = (i + 1) / n * T + j, q = [[a0, rs[j]], [a1, rs[j]], [a1, rs[j + 1]], [(a0 + a1) / 2, rs[j + 1] * (j < 3 ? .94 + p() * .1 : 1)], [a0, rs[j + 1]]].map(([a, r]) => [Math.cos(a) * r * R, Math.sin(a) * r * R]), mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2; pieces.push({ q, mx, my, x: 0, y: 0, a: 0, vx: mx * rnd(.8, 2.4), vy: my * rnd(.8, 2) - rnd(80, 320), va: rnd(-4, 4), c, w: rnd(0, .25) }); } }
 for (let i = 0; i < 60; i++) sparks.push({ x: rnd(-.8, .8) * R, y: rnd(-.8, .8) * R, vx: rnd(-1, 1) * 420, vy: rnd(-1, .4) * 420, l: 1.3, c: DOORS[d].hot });
}
function ending() {
 if (!open) return; $("end").hidden = false; const sign = live ? live.sign : !me.name, nm = live ? live.name : me.name; $("nf").hidden = !sign;
 $("who").textContent = "It was somebody, and it has been waiting for a long time. It gives you a key. There is another vault." + (sign ? " You broke the last lock, so your name goes on the door." : nm ? ` Last lock broken by ${nm}.` : "") + (live ? " The next vault opens within two days." : ""); $("again").hidden = !!live;
}
const near = (x, y, p, r) => Math.hypot(x - p[0], y - p[1]) < r;
function hit(x, y) {
 idle = 0; if (open) return; wake(); const now = performance.now(); hits = hits.filter(t => now - t < 1000); if (hits.length >= 12) return; hits.push(now); if (x > cx - R && x < cx + R) lookT = [(x - cx) / R, (y - cy) / R]; else lookT = [Math.sign(x - cx), (y - cy) / R];
 const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy), s = R * .24;
 if (d > R * 1.02) {
  if (near(x, y, corners.camera, s)) { cam.hits++; tone(700, .08, .1, "square", 300); if (cam.hits >= 5 && !cam.dead) { cam.dead = 1; secret("camera"); } return; }
  if (near(x, y, corners.dark, s)) { dark = !dark; tone(dark ? 300 : 460, .05, .2, "square"); if (dark) secret("dark"); return; }
  if (near(x, y, corners.mouse, s) && !mouse) { mouse = { t: 0 }; tone(2200, .12, .08, "sine", 2900); secret("mouse"); add(1); return; }
  if (near(x, y, corners.alarm, s)) { alarm = 2.4; alarmN++; [0, .3, .6, .9].forEach((t, i) => tone(i % 2 ? 520 : 690, .28, .12, "square", 0, t)); if (alarmN >= 3) secret("alarm"); else say(alarmN > 1 ? "Still nothing." : "That did nothing.", 2); return; }
  if (Math.abs(dx) < R * .3 && dy > R && dy < R * 1.25) { plateN++; hiss(.05, .12, 3000); if (plateN >= 7) secret("plate"); return; }
  if (dx < -R * .96 && dx > -R * 1.3) for (const k of [-1, 1]) if (Math.abs(dy - k * R * .52) < R * .2) { hinges[k] = 1; tone(900, .35, .07, "sawtooth", 1300); if (hinges[1] && hinges[-1]) secret("hinge"); return; }
  return;
 }
 if (knock && knock.state === "listen") { knock.got++; knock.last = time; clank(cur.door); dents.push({ x: dx, y: dy, l: 1 }); shake = Math.max(shake, .3); return; }
 combo++; comboT = .55; if (combo >= 40 && !fever) { fever = 7; chime(); secret("fever"); say("Fever! Every tap counts double.", 3); }
 let k = (power() + 1) * (fever ? 2 : 1), hot = false; wheelV += .9;
 const i = weaks.findIndex(w => Math.hypot(dx - w.x, dy - w.y) < R * .21); if (i >= 0) { hot = true; k *= WEAK; weaks[i].dead = 1; weaks.splice(i, 1); nextWeak = rnd(1.6, 4); boom(); shake = Math.max(shake, .8); } else { clank(cur.door); shake = Math.max(shake, .28); }
 dents.push({ x: dx, y: dy, l: 1 }); if (dents.length > 14) dents.shift(); swing = { x: dx, y: dy, t: 0, k: power() };
 const col = hot ? "#b9ffe8" : ["#ffd9c9", "#ffcf8c", "#ffffff", "#d9c2f0", "#c9fff0"][cur.door];
 for (let j = 0; j < (hot ? 22 : 7); j++) sparks.push({ x: dx, y: dy, vx: rnd(-1, 1) * (hot ? 330 : 190), vy: rnd(-1.2, .5) * (hot ? 330 : 190), l: 1, c: col }); if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
 floats.push({ x: dx, y: dy - 14, l: 1, t: "\u2212" + k, c: hot ? "#b9ffe8" : "#fff3ee", s: hot ? 38 : 22 }); if (floats.length > 16) floats.shift(); if (navigator.vibrate) try { navigator.vibrate(hot ? 30 : 8); } catch (e) {}
 add(k);
}
function step(dt) {
 time += dt; idle += dt; shake = Math.max(0, shake - dt * 3.4); wheel += wheelV * dt; wheelV *= Math.pow(.05, dt); spin += dt * (.35 + wheelV * .12);
 for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 620 * dt; s.l -= dt * 1.9; } sparks = sparks.filter(s => s.l > 0);
 for (const f of floats) { f.y -= 60 * dt; f.l -= dt * 1.2; } floats = floats.filter(f => f.l > 0);
 for (const f of falls) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 900 * dt; f.a += f.va * dt; } falls = falls.filter(f => f.y < H);
 for (const f of pieces) { if ((f.w -= dt) > 0) continue; f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 1100 * dt; f.a += f.va * dt; } pieces = pieces.filter(f => f.y < H * 1.2);
 for (const d of dents) d.l -= dt * .35; dents = dents.filter(d => d.l > 0); if (swing && (swing.t += dt) > .22) swing = null;
 const z = Math.min(1, dt * 9); look[0] += (lookT[0] - look[0]) * z; look[1] += (lookT[1] - look[1]) * z; blink -= dt; if (blink < -.16) blink = rnd(1.5, 5); darkT += ((dark ? 1 : 0) - darkT) * Math.min(1, dt * 7); alarm = Math.max(0, alarm - dt); if (mouse && (mouse.t += dt) > 3.2) mouse = null; if (cam.dead) cam.dead = Math.min(3, cam.dead + dt * 2);
 if ((comboT -= dt) < 0) combo = 0; if (fever && (fever -= dt) <= 0) fever = 0; app.classList.toggle("hot", fever > 0);
 if (open) { openT += dt; return; }
 if (idle > 20 && idle < 21) { idle = 21; secret("still"); } { const h = new Date().getHours(); if (h === 0 && time > 6 && !me.got.night) secret("night"); }
 for (const w of weaks) { w.l -= dt; if (cur.door === 1) { w.a += dt * .7; w.x = Math.cos(w.a) * w.r; w.y = Math.sin(w.a) * w.r; } } weaks = weaks.filter(w => w.l > 0);
 if (!knock && !pieces.length && (cur.p > .03 || cur.door) && (nextWeak -= dt) <= 0) {
  nextWeak = rnd(2.4, 4.6); const n = cur.door === 2 ? 2 : 1; for (let i = 0; i < n && weaks.length < 2; i++) { let a = rnd(0, T), r = rnd(.4, .66) * R, e = 0; if (cur.door === 1) r = R * .56; if (cur.door === 3) { e = Math.random() * 7 | 0; a = 0; } weaks.push({ a, r, e, x: cur.door === 3 ? EYES[e][0] * R : Math.cos(a) * r, y: cur.door === 3 ? EYES[e][1] * R : Math.sin(a) * r, l: 2.6, m: 2.6 }); } }
 if ((cur.p > .2 || cur.door) && !knock && !fever && !pieces.length && (nextKnock -= dt) <= 0) { weaks = []; knock = { state: "wait", n: 2 + (Math.random() * 4 | 0), i: 0, t: 1.2, got: 0, last: 0 }; say("Shh. Stop tapping and count.", 2.4); }
 if (knock) { const k = knock;
  if (k.state === "wait" && (k.t -= dt) <= 0) { if (k.i < k.n) { k.i++; k.t = .55; k.pulse = 1; thump(); shake = .75; } else { k.state = "listen"; k.end = time + 5; say("It knocked. Knock back the same number, then stop.", 6); } }
  else if (k.state === "listen" && ((k.got && time - k.last > 1) || (!k.got && time > k.end))) { knock = null; nextKnock = rnd(20, 34);
   if (k.got === k.n) { streak++; chime(); shake = .9; const n = KNOCK * (power() + 1); floats.push({ x: 0, y: -R * .4, l: 1.6, t: "\u2212" + n, c: "#b9ffe8", s: 52 }); add(n); say(`${k.n} knocks. It pushed from the inside: ${n} locks gone.`, 4); if (!me.got.knock) secret("knock"); else if (streak >= 3) secret("talk"); }
   else { streak = 0; say(k.got ? `It knocked ${k.n} times. You knocked ${k.got}. It went quiet.` : `It knocked ${k.n} times. Nobody answered.`, 3.5); } }
  if (k.pulse) k.pulse = Math.max(0, k.pulse - dt * 2.6); }
 if (noteMsg && noteMsg.until <= time) { noteMsg = null; text(); }
}

// ---- drawing ----
function eye(x, y, r, shut, iris) { g.save(); g.translate(x, y); disc(g, 0, 0, r, "#f4fff9"); disc(g, look[0] * r * .42, look[1] * r * .42, r * .52, iris || "#0d8f78"); disc(g, look[0] * r * .5, look[1] * r * .5, r * .28, "#06110f"); disc(g, look[0] * r * .5 - r * .12, look[1] * r * .5 - r * .14, r * .1, "#fff"); if (shut) { disc(g, 0, 0, r * 1.06, "#1d3a3a"); ring(g, 0, -r * .2, r * .7, r * .12, "#0a1818", .5, 2.64); } g.restore(); }
function lidEye(x, y, r, o) { disc(g, x + r * .1, y + r * .14, r * 1.18, "rgba(15,5,26,.55)"); disc(g, x, y, r * 1.15, "#4a3862"); g.save(); g.beginPath(); g.arc(x, y, r, 0, T); g.clip(); eye(x, y, r, false, "#d98a1f"); const h = r * (1 - o); g.fillStyle = "#8f7aa6"; g.fillRect(x - r, y - r, r * 2, h); g.fillStyle = "#6f5b89"; g.fillRect(x - r, y + r - h, r * 2, h); g.fillStyle = "#2a1a3c"; g.fillRect(x - r, y - r + h - 1.5, r * 2, 3); g.restore(); ring(g, x, y, r * 1.08, r * .08, "rgba(230,212,250,.35)", 3.3, 5.2); }
function creature(y, dim) {
 g.fillStyle = "rgba(0,20,20,.35)"; g.beginPath(); g.ellipse(R * .05, R * .92, R * .62, R * .1, 0, 0, T); g.fill();
 g.fillStyle = lin(g, -R * .5, y - R * .6, R * .5, y + R * .6, "#3a6b69", "#1d3a3a", "#0c2020"); g.beginPath(); g.moveTo(-R * .56, y + R * .95); g.bezierCurveTo(-R * .62, y - R * .35, -R * .36, y - R * .72, 0, y - R * .72); g.bezierCurveTo(R * .36, y - R * .72, R * .62, y - R * .35, R * .56, y + R * .95); g.fill();
 g.fillStyle = "rgba(190,255,236,.16)"; g.beginPath(); g.ellipse(-R * .24, y - R * .42, R * .12, R * .24, .6, 0, T); g.fill(); eye(-R * .19, y - R * .22, R * .15, blink < 0); eye(R * .19, y - R * .22, R * .15, blink < 0); if (!dim) ring(g, 0, y - R * .02, R * .1, R * .025, "#071616", .3, 2.84); else ring(g, 0, y + R * .1, R * .06, R * .02, "#071616", 3.4, 6);
}
function inside(k) { disc(g, 0, 0, R * 1.04, "#071a1a"); const q = g.createRadialGradient(0, R * .2, R * .1, 0, 0, R * 1.05); q.addColorStop(0, "#4ed9bb"); q.addColorStop(.55, "#12655c"); q.addColorStop(1, "#071a1a"); disc(g, 0, 0, R * 1.03, q); g.save(); g.beginPath(); g.arc(0, 0, R * 1.03, 0, T); g.clip(); const bob = calm ? 0 : Math.sin(time * 2) * R * .015;
 if (k === undefined) { const e = Math.min(1, openT / 2), y = R * (.4 - e * .28) + bob; creature(y); const z = Math.max(0, Math.min(1, (openT - 1.6) / .7)); if (z) { g.save(); g.translate(0, y + R * (.62 - z * .34)); g.strokeStyle = g.fillStyle = "#ff5a66"; ring(g, -R * .14, 0, R * .08, R * .045, "#ff5a66"); g.fillRect(-R * .06, -R * .022, R * .3, R * .045); g.fillRect(R * .13, 0, R * .04, R * .09); g.fillRect(R * .2, 0, R * .04, R * .07); g.fillStyle = "#ffd0cd"; g.fillRect(-R * .06, -R * .022, R * .3, R * .012); disc(g, -R * .13, R * .1, R * .075, "#2a5250"); disc(g, R * .04, R * .09, R * .075, "#2a5250"); g.restore(); } }
 else creature(R * (.75 - k * .45) + bob, true);
 g.restore(); }
function hand(x, y, s) { g.save(); g.translate(x, y); g.fillStyle = "rgba(20,70,66,.9)"; for (const [a, b, w, h, r] of [[-.42, -.55, .2, .62, -.25], [-.14, -.75, .2, .7, -.06], [.15, -.74, .2, .7, .08], [.42, -.52, .2, .6, .28], [-.72, .05, .2, .5, -1]]) { g.save(); g.translate(a * s, b * s); g.rotate(r); g.beginPath(); g.ellipse(0, 0, w * s * .62, h * s * .6, 0, 0, T); g.fill(); g.restore(); } g.beginPath(); g.ellipse(0, 0, s * .58, s * .55, 0, 0, T); g.fill(); g.restore(); }
function door(d, p, on) {
 const S = R * 2.1; if (d === 4) inside(p); g.drawImage(plate(d), -S / 2, -S / 2, S, S);
 if (d === 1) { const c = ["#e8b06a", "#6a3118"], b = ["#c9854a", "#4a2210"]; gear(-R * .42, -R * .4, R * .3, 12, spin, ...b); gear(R * .46, -R * .32, R * .26, 10, -spin * 1.2, ...c); gear(R * .36, R * .46, R * .3, 12, spin, ...b); gear(-R * .44, R * .4, R * .24, 10, -spin * 1.2, ...c); }
 for (const q of dents) { g.globalAlpha = Math.min(1, q.l); disc(g, q.x + 1.5, q.y + 2, R * .034, "rgba(255,255,255,.6)"); disc(g, q.x, q.y, R * .032, ["#59636a", "#4a2210", "#6fb7d6", "#2a1a3c", "rgba(255,255,255,.8)"][d]); g.globalAlpha = 1; }
 if (d === 3) EYES.forEach(([a, b], i) => { const w = weaks.find(w => w.e === i); lidEye(a * R, b * R, R * (i ? .14 : .2), w ? Math.min(1, (w.m - w.l) * 6, w.l * 5) : .04 + (Math.sin(time * .7 + i * 2) > .93 ? .16 : 0)); });
 cracks(d, p, R);
 for (let i = 0; i < on; i++) { const a = ORDER[i] / PADS * T; pad(d, Math.cos(a) * R * .9, Math.sin(a) * R * .9, a, R * .085); }
 if (d < 2) {
  if (!d) { g.save(); g.rotate(wheel + p * 5); for (let i = 0; i < 5; i++) { g.rotate(T / 5); g.fillStyle = "rgba(20,26,32,.35)"; g.fillRect(-R * .03, R * .2, R * .085, R * .24); g.fillStyle = lin(g, -R * .035, 0, R * .035, 0, "#e9eff1", "#8a949a", "#4a535a"); g.fillRect(-R * .035, R * .2, R * .07, R * .22); disc(g, R * .01, R * .45, R * .062, "rgba(20,26,32,.4)"); disc(g, 0, R * .44, R * .058, "#b5202f"); disc(g, -R * .016, R * .424, R * .02, "#ff9a94"); } g.restore(); } else gear(0, 0, R * .34, 16, wheel * .6 + spin * .4, "#f2c27c", "#7a3d1c");
  disc(g, R * .02, R * .03, R * .265, "rgba(20,16,20,.4)"); disc(g, 0, 0, R * .26, d ? lin(g, -R * .2, -R * .2, R * .2, R * .2, "#ffe0b8", "#c27a42", "#5a2613") : lin(g, -R * .2, -R * .2, R * .2, R * .2, "#f1f6f7", "#8a949a", "#414a51")); disc(g, 0, 0, R * .195, "#0b1214");
  if (d || p > .2) { g.save(); g.beginPath(); g.arc(0, 0, R * .195, 0, T); g.clip(); disc(g, 0, 0, R * .2, "rgba(60,200,170,.3)"); if (d || p > .45) eye(0, R * .01, R * .15, blink < 0); else if (blink < 1.2) disc(g, Math.sin(time * 2) * R * .1, R * .05, R * .12, "#06100f"); g.restore(); } ring(g, 0, 0, R * .165, R * .014, "rgba(255,255,255,.55)", 3.5, 4.6);
 }
 for (const w of weaks) { const s = calm ? 1 : 1 + Math.sin(time * 9) * .12, r = R * .11 * s; g.globalAlpha = Math.min(1, w.l * 2, (w.m - w.l) * 5); if (d === 4) hand(w.x, w.y, R * .17 * s); else if (d !== 3) { disc(g, w.x, w.y, r * 1.7, "rgba(140,255,220,.4)"); disc(g, w.x, w.y, r, "#b9ffe8"); disc(g, w.x, w.y, r * .5, "#fff"); } ring(g, w.x, w.y, R * .2, 3, d === 3 || d === 4 ? "#b9ffe8" : "#0d6d5c", -T / 4, -T / 4 + T * Math.max(0.001, w.l / w.m)); g.globalAlpha = 1; }
 if (knock && knock.pulse) ring(g, 0, 0, R * (1 - .65 * knock.pulse), R * .05, `rgba(185,255,232,${knock.pulse})`);
}
function things() {   // the four things in the corners
 const s = R * .16; let [x, y] = corners.camera; const aim = cam.dead ? 1.35 : Math.atan2(cy + look[1] * R - y, cx + look[0] * R - x);
 g.fillStyle = "#2b3138"; g.fillRect(x - s * .16, y - s * 1.1, s * .32, s * .9); g.fillRect(x - s * .5, y - s * 1.2, s, s * .22); g.save(); g.translate(x, y); g.rotate(aim); g.fillStyle = "rgba(25,0,5,.4)"; g.fillRect(-s * .7 + 3, -s * .4 + 5, s * 1.6, s * .8); g.fillStyle = "#dfe6e9"; g.fillRect(-s * .7, -s * .4, s * 1.4, s * .8); g.fillStyle = "#8a949a"; g.fillRect(-s * .7, s * .12, s * 1.4, s * .28); g.fillStyle = "#2b3138"; g.fillRect(s * .7, -s * .3, s * .25, s * .6); disc(g, -s * .45, -s * .14, s * .1, !cam.dead && time % 1 < .5 ? "#ff3b4a" : "#5a0d18"); g.restore();
 [x, y] = corners.dark; g.fillStyle = "rgba(25,0,5,.4)"; g.fillRect(x - s * .5 + 3, y - s * .75 + 4, s, s * 1.5); g.fillStyle = "#fff3ee"; g.fillRect(x - s * .5, y - s * .75, s, s * 1.5); g.fillStyle = "#d9b8b0"; g.fillRect(x - s * .24, y - s * .42, s * .48, s * .84); g.fillStyle = "#fff"; g.fillRect(x - s * .24, dark ? y : y - s * .42, s * .48, s * .42);
 [x, y] = corners.mouse; g.fillStyle = "#1a0207"; g.beginPath(); g.moveTo(x - s * .6, floorY); g.lineTo(x - s * .6, floorY - s * .5); g.arc(x, floorY - s * .5, s * .6, Math.PI, 0); g.lineTo(x + s * .6, floorY); g.fill(); if (!mouse) { const e = blink < 0 ? 0 : 1; disc(g, x - s * .17, floorY - s * .42, s * .07 * e, "#ffd9c9"); disc(g, x + s * .17, floorY - s * .42, s * .07 * e, "#ffd9c9"); }
 [x, y] = corners.alarm; g.fillStyle = "rgba(25,0,5,.4)"; g.fillRect(x - s * .8 + 3, y - s * .8 + 4, s * 1.6, s * 1.7); g.fillStyle = "#f2c230"; g.fillRect(x - s * .8, y - s * .8, s * 1.6, s * 1.7); g.fillStyle = "#1a0207"; g.font = `900 ${s * .36}px "Big Shoulders Display",Impact,sans-serif`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillText("DON'T", x, y + s * .74, s * 1.4); disc(g, x, y - s * .1, s * .52, "#5a0d18"); disc(g, x, y - s * (alarm > 2.2 ? .1 : .18), s * .46, "#e23344"); disc(g, x - s * .14, y - s * .32, s * .12, "#ff9a94");
 if (mouse) { const t = mouse.t, u = corners.mouse[0] + (t < 1.4 ? t / 1.4 : (2.8 - t) / 1.4) * R * 1.1, back = t > 1.4, v = floorY + s * .25 - Math.abs(Math.sin(t * 22)) * s * .1; if (t < 2.8) { g.save(); g.translate(u, v); g.scale(back ? -1 : 1, 1); g.strokeStyle = "#d98f8f"; g.lineWidth = s * .08; g.beginPath(); g.moveTo(-s * .5, 0); g.quadraticCurveTo(-s * 1.1, s * .1, -s * 1.2, -s * .4); g.stroke(); g.fillStyle = "#b9a7a2"; g.beginPath(); g.ellipse(0, 0, s * .6, s * .36, 0, 0, T); g.fill(); disc(g, s * .3, -s * .36, s * .2, "#d98f8f"); disc(g, s * .42, -s * .08, s * .06, "#1a0207"); disc(g, s * .6, s * .04, s * .07, "#d98f8f"); g.restore(); if (back) pad(0, u, v - s * .75, -T / 4, s * .6); } }
}
function toolArt() {
 if (!swing) return; const { x, y, t, k } = swing, q = t / .22; g.save(); g.translate(x, y);
 if (k === 1 || k === 2) { const s = R * (k === 1 ? .16 : .24); g.rotate(-.5 + q * 1.1); g.fillStyle = "#8a5a34"; g.fillRect(-s * .1, 0, s * .2, s * 1.7); g.fillStyle = "#39424a"; g.fillRect(-s * .55, -s * .3, s * 1.1, s * .55); g.fillStyle = "#c9d1d5"; g.fillRect(-s * .55, -s * .3, s * 1.1, s * .18); }
 else if (k === 3) { const s = R * .16, j = Math.sin(t * 160) * 2; g.translate(j, 0); g.fillStyle = "#c9d1d5"; g.beginPath(); g.moveTo(0, 0); g.lineTo(s * .2, s * .8); g.lineTo(-s * .2, s * .8); g.fill(); g.fillStyle = "#f2c230"; g.fillRect(-s * .4, s * .8, s * .8, s); g.fillStyle = "#1a0207"; g.fillRect(-s * .22, s * 1.8, s * .44, s * .7); }
 else if (k === 4) { g.globalAlpha = 1 - q; for (const [w, c] of [[14, "rgba(255,60,90,.35)"], [6, "#ff5a78"], [2, "#fff"]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(R * 1.6 - x, R * 2.2 - y); g.stroke(); } disc(g, 0, 0, R * .07, "#fff"); }
 g.restore();
}
function draw() {
 const q = calm ? 0 : shake * shake * R * .06, up = open ? Math.min(1, openT / 1.8) * Math.max(0, cy - R * 1.2 - 44) : 0; g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = "#2a040a"; g.fillRect(0, 0, W, H); g.save(); g.translate(0, -up); g.drawImage(bg, 0, 0, W, H); things();
 g.translate(cx + rnd(-q, q), cy + rnd(-q, q)); if (open) inside(); else door(cur.door, cur.p, padsOn);
 for (const f of pieces) { g.save(); g.translate(f.x + f.mx, f.y + f.my); g.rotate(f.a); g.translate(-f.mx, -f.my); g.beginPath(); f.q.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.clip(); g.drawImage(f.c, -R * 1.05, -R * 1.05, R * 2.1, R * 2.1); g.restore(); }
 for (const f of falls) pad(f.d, f.x, f.y, f.a, R * .085); toolArt();
 if (darkT > .01) { g.save(); g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = `rgba(8,0,6,${darkT * .8})`; g.fillRect(0, 0, W, H); g.restore(); if (!open) { g.save(); g.globalAlpha = darkT; if (cur.p > .02) cracks(cur.door, Math.max(.75, cur.p) * (cur.p > .75 ? 1 : cur.p / .75 + .001), R); if (cur.door < 2) eye(0, R * .01, R * .15, blink < 0); g.restore(); } }
 for (const s of sparks) { g.globalAlpha = Math.max(0, Math.min(1, s.l)); g.fillStyle = s.c; g.fillRect(s.x - 2, s.y - 2, 4, 4); } g.globalAlpha = 1;
 g.textAlign = "center"; g.textBaseline = "alphabetic"; for (const f of floats) { g.globalAlpha = Math.min(1, f.l * 1.6); g.font = `900 ${f.s}px "Big Shoulders Display",Impact,sans-serif`; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = "#2b0509"; g.strokeText(f.t, f.x, f.y); g.fillStyle = f.c; g.fillText(f.t, f.x, f.y); } g.globalAlpha = 1; g.restore();
 if (alarm) { g.fillStyle = `rgba(255,30,50,${.28 * Math.abs(Math.sin(alarm * 4))})`; g.fillRect(0, 0, W, H); }
}
let last = 0, seen = true; function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (seen) { step(dt); draw(); } requestAnimationFrame(loop); }

// ---- the rest of the page ----
function doorCards() {
 const s = sizes(), o = cur.door, sub = i => i < o || open ? "Open" : i === o ? fmt(cur.left) + " locks left" : live ? fmt(s[i]) + " locks" : fmt(s[i]) + " locks";
 $("dl").innerHTML = DOORS.map((d, i) => `<li>${i <= o || open ? "<canvas></canvas>" : '<div class="no">?</div>'}<h3>${i <= o || open ? d.name : "Not seen yet"}</h3><span>${sub(i)}</span></li>`).join("");
 [...$("dl").children].forEach((li, i) => { const c = li.querySelector("canvas"); if (!c) return; const n = 220, k = [g, R, plates, weaks, dents, knock]; c.width = c.height = n * 1.5; g = c.getContext("2d"); R = n * .47; plates = { [i]: paint(i, R, 1.5) }; weaks = []; dents = []; knock = null; g.scale(1.5, 1.5); g.translate(n / 2, n / 2); door(i, i < o || open ? .9 : Math.min(.9, cur.p), i < o || open ? 0 : padsOn); [g, R, plates, weaks, dents, knock] = k; });
 sumText();
 $("real").textContent = live ? "Yes. Every lock you break is gone for everyone, and the count updates every few seconds." : "On the world vault, yes: 1,000,000 locks and one count for everybody. Right now you are on the practice vault, which only counts your own taps on this device.";
}
function sumText() {
 $("sum").textContent = live ? `${fmt(live.total)} locks in total. ${fmt(broken())} are gone so far.` : `This is a small practice vault with ${fmt(all())} locks, so you can see all five doors. The world vault has 1,000,000.`;
}
function secretCards() { const n = Object.keys(me.got).length; $("sh").textContent = n ? `${n} of 12 secrets found` : "12 secrets in the room"; $("sl").innerHTML = Object.entries(SECRETS).map(([k, [a, b]]) => `<li class="${me.got[k] ? "got" : ""}"><h3>${me.got[k] ? a : "?"}</h3>${me.got[k] ? "Found" : b}</li>`).join(""); }
const LANDS = "MY SG ID TH PH VN BN IN PK BD LK NP CN TW HK JP KR AU NZ US CA MX BR AR CL CO PE GB IE FR DE NL BE ES PT IT CH AT SE NO DK FI PL CZ HU RO GR UA TR RU KZ SA AE QA KW EG MA DZ TN NG GH KE ZA ET IL IR IQ JO".split(" "), ZONES = { Kuala_Lumpur: "MY", Kuching: "MY", Singapore: "SG", Jakarta: "ID", Makassar: "ID", Bangkok: "TH", Manila: "PH", Ho_Chi_Minh: "VN", Saigon: "VN", Brunei: "BN", Kolkata: "IN", Calcutta: "IN", Karachi: "PK", Dhaka: "BD", Colombo: "LK", Shanghai: "CN", Taipei: "TW", Hong_Kong: "HK", Tokyo: "JP", Seoul: "KR", Sydney: "AU", Melbourne: "AU", Brisbane: "AU", Perth: "AU", Auckland: "NZ", New_York: "US", Chicago: "US", Denver: "US", Los_Angeles: "US", Phoenix: "US", Toronto: "CA", Vancouver: "CA", Mexico_City: "MX", Sao_Paulo: "BR", London: "GB", Dublin: "IE", Paris: "FR", Berlin: "DE", Amsterdam: "NL", Brussels: "BE", Madrid: "ES", Lisbon: "PT", Rome: "IT", Zurich: "CH", Vienna: "AT", Stockholm: "SE", Oslo: "NO", Copenhagen: "DK", Helsinki: "FI", Warsaw: "PL", Istanbul: "TR", Moscow: "RU", Riyadh: "SA", Dubai: "AE", Cairo: "EG", Lagos: "NG", Nairobi: "KE", Johannesburg: "ZA" };
let names; try { names = new Intl.DisplayNames(["en"], { type: "region" }); } catch (e) {} const land = c => { try { return names.of(c); } catch (e) { return c; } };
if (!me.cc) try { me.cc = ZONES[Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()] || ""; } catch (e) {}
for (const c of [["", "No country"], ...LANDS.map(c => [c, land(c)]).sort((a, b) => a[1].localeCompare(b[1]))]) { const o = document.createElement("option"); o.value = c[0]; o.textContent = c[1]; $("cc").append(o); } $("cc").value = me.cc; $("cc").onchange = () => { flush(); me.cc = $("cc").value; save(); race(); };
function race() {
 const ul = $("bars"), a = live && live.countries || []; ul.textContent = ""; if (!a.length) { const p = document.createElement("li"); p.textContent = live ? "No country has scored yet. Yours could be first." : "The race starts when the world vault is on."; ul.append(p); return; }
 for (const [c, n] of a) { const li = document.createElement("li"), s = document.createElement("span"), v = document.createElement("span"), i = document.createElement("i"), b = document.createElement("b"); s.textContent = land(String(c)); v.textContent = fmt(+n); b.style.width = Math.max(1, +n / +a[0][1] * 100) + "%"; if (c === me.cc) li.className = "me"; i.append(b); li.append(s, v, i); ul.append(li); }
}

// ---- the shared count ----
const rpc = (f, body, more) => fetch(`${SB_URL}/rest/v1/rpc/${f}`, Object.assign({ method: "POST", headers: { apikey: SB_KEY, "content-type": "application/json" }, body: JSON.stringify(body) }, more));
let busy = false, lastAsk = -99, off = false, cardsT = 0;
async function flush() {
 if (busy || off || !me.id) return; busy = true; lastAsk = time; const k = Math.min(1200, waiting); waiting -= k; inflight = k;
 try {
  const r = await rpc("vault_tap", { d: me.id, k, c: me.cc || null }); if (r.status === 404) off = !live; if (!r.ok) throw r.status; const v = await r.json(), was = live;
  if (!was || was.round !== v.round) { first = true; waiting = 0; shownDoor = -1; }
  if (was && was.round === v.round) { const others = v.broken - was.broken - v.took; if (others > 0 && seen && !open) floats.push({ x: rnd(-.5, .5) * R, y: -R * .2, l: 1.4, t: `Others \u2212${fmt(others)}`, c: "#ffd9c9", s: 26 }); }
  if (v.tired) { waiting = 0; say("Your arms are tired. Rest a little, then tap again.", 5); }
  inflight = 0; live = v; refresh(); race(); if (performance.now() - cardsT > 8000 || !was) { cardsT = performance.now(); doorCards(); } if (open && document.activeElement !== $("nm") && !$("end").hidden) ending();
 } catch (e) { waiting += inflight; inflight = 0; if (!live) waiting = 0; }
 busy = false;
}
setInterval(() => { if (document.hidden || off) return; const wait = waiting > 0 ? 3 : live ? 9 : 25; if (performance.now() / 1000 - ask0 > wait) { ask0 = performance.now() / 1000; flush(); } }, 1000); let ask0 = performance.now() / 1000;
addEventListener("visibilitychange", () => { if (!document.hidden) return; saveNow(); if (live && waiting > 0 && !busy) { const k = Math.min(1200, waiting); waiting -= k; live.broken += k; live.you += k; rpc("vault_tap", { d: me.id, k, c: me.cc || null }, { keepalive: true }).catch(() => {}); } }); addEventListener("pagehide", saveNow);

// ---- buttons ----
cv.addEventListener("pointerdown", e => { const b = cv.getBoundingClientRect(); hit(e.clientX - b.left, e.clientY - b.top); }); cv.addEventListener("contextmenu", e => e.preventDefault());
cv.addEventListener("keydown", e => { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); if (!e.repeat) weaks[0] ? hit(cx + weaks[0].x, cy + weaks[0].y) : hit(cx + rnd(-.5, .5) * R, cy + rnd(-.5, .5) * R); } });
const sndText = () => { $("snd").textContent = sound ? "Sound on" : "Sound off"; $("snd").setAttribute("aria-pressed", sound); }; sndText(); $("snd").onclick = () => { me.sound = sound = !sound; sndText(); wake(); save(); };
$("film").onclick = () => { app.classList.add("film"); setTimeout(() => app.classList.remove("film"), 20000); };
$("share").onclick = async () => { const url = location.href.split("#")[0], t = `I broke ${fmt(mine())} locks on The World's Vault. Something inside is knocking back.`; try { if (navigator.share) { await navigator.share({ title: "The World's Vault", text: t, url }); return; } } catch (e) { if (e.name === "AbortError") return; } try { await navigator.clipboard.writeText(t + " " + url); $("share").textContent = "Copied"; } catch (e) { $("share").textContent = "Copy the address"; } setTimeout(() => $("share").textContent = "Share", 2500); };
$("nf").onsubmit = async e => { e.preventDefault(); const v = $("nm").value.trim(); if (!v) return; if (!live) { me.name = v.slice(0, 16); save(); ending(); return; } let a = ""; try { a = await (await rpc("vault_sign", { d: me.id, name: v })).json(); } catch (x) {} if (a === "ok") { live.name = v; live.sign = false; ending(); } else $("who").textContent = a === "bad" ? "That name can't go on the door. Use 2 to 16 plain letters or numbers." : "The name was not saved. Try again."; };
$("again").onclick = () => { me.n = 0; me.name = ""; save(); shownDoor = -1; first = true; nextKnock = 14; refresh(); doorCards(); };

// ---- start ----
const ro = new ResizeObserver(size); cur = where(); size(); refresh(); doorCards(); secretCards(); race(); ro.observe(app); if (document.fonts) document.fonts.ready.then(size); const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(app); requestAnimationFrame(loop); flush();
}
