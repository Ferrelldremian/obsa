// Let Go: hold your thumb on the screen while the firecracker burns. The number grows. Let go to keep it, hold too long and it's zero
import { crowd, $, esc, COL, dot, nameOf, waiting, snd, hiss, buzz, now, rnd } from "./base.js";
export const value = (t, fast) => Math.floor((t * t * .9 + t * 3) * (fast ? 2 : 1));
export const RULES = { normal: ["", ""], dark: ["Lights out", "Nobody sees the number"], last: ["Last thumb", "Only the last one to let go scores, and scores double"], fast: ["Double speed", "The number grows twice as fast"], final: ["Final round", "Everything counts double"] }, ORDER = ["normal", "normal", "dark", "normal", "last", "fast", "final"];
export const fuse = () => 2.2 + 11.5 * Math.pow(Math.random(), 1.35);
let T = 0, t0 = 0, boomAt = 0, down = false, sentUp = false, mine0 = 0, cv, g, bits = [], heat = 0, flash = 0, A;
const reward = (S, p) => { const r = ORDER[S.r]; if (p.b <= 0) return 0; if (r === "last") return p.o === Math.max(...S.p.map(q => q.b > 0 ? q.o : -1)) ? p.b * 2 : 0; return r === "final" ? p.b * 2 : p.b; };
function ready(S, A) { A.join(); for (const p of S.p) { p.h = 0; p.b = -1; p.o = 0; p.w = 0; } A.phase("ready", 14); }
function burn(S, A) { for (const p of S.p) { p.w = p.h; } T = fuse(); t0 = now(); boomAt = 0; A.phase("burn", 9999, { T: 0 }); }
function boom(S, A) { boomAt = now(); for (const p of S.p) if (p.w && p.h) { p.b = 0; p.h = 0; } A.phase("boom", 6.5, { T: Math.round(T * 100) / 100 }); }
const game = {
  id: "letgo", name: "Let Go", min: 2, max: 11, art: art(),
  lead: "Everybody holds a thumb on their own phone. The number grows. Let go in time and it's yours. Hold too long and you get nothing.",
  how: ["All thumbs down, and the fuse is lit.", "Let go whenever you like to keep the number you see.", "Nobody knows when it bangs. Seven rounds, most points wins."],
  start(S, A) { S.r = 0; ready(S, A); },
  act(S, who, a, A) { const p = A.player(who); if (!p) return;
    if (a[0] === "d" && S.ph === "ready") { p.h = 1; A.push(); }
    if (a[0] === "u") { if (S.ph === "ready") { p.h = 0; A.push(); }
      const live = S.ph === "burn" ? (now() - t0) / 1000 : S.ph === "boom" && now() - boomAt < 700 ? T : -1; if (live < 0 || !p.w || p.b > 0) return;   // a phone's "let go" may arrive a moment after the bang
      const t = Math.max(0, Math.min(+a[1] || 0, live + .15)); if (S.ph === "boom" && t >= T - .02) return; p.h = 0; p.o = Math.max(live - .9, t); p.b = Math.max(1, value(t, ORDER[S.r] === "fast")); A.push(); } },
  tick(S, A) { const l = A.here(); if (S.ph === "ready" && l.length && l.every(p => p.h)) { S.k = S.k || now(); if (now() - S.k > 900) { S.k = 0; burn(S, A); } } else if (S.ph === "ready") S.k = 0;
    if (S.ph === "burn" && ((now() - t0) / 1000 >= T || !S.p.some(p => p.w && p.h && !p.g))) boom(S, A); },
  time(S, A) { if (S.ph === "ready") { if (S.p.filter(p => p.h && !p.g).length > 1 || A.here().length < 2) burn(S, A); else A.more(10); } else if (S.ph === "boom") { for (const p of S.p) p.s += reward(S, p); S.r++; if (S.r >= ORDER.length) A.over(); else ready(S, A); } },
  view(S, me, A) { const p = A.player(me), r = RULES[ORDER[S.r]] || RULES.normal, head = `<div class="hd"><b>${r[0] || "Round " + (S.r + 1) + " of 7"}</b><span>${r[1]}</span></div>`;
    if (S.ph === "ready") return [head, `<div class="num" id="n"></div>`, p ? `<div class="pad" id="pad"><span></span></div>` : `<p class="wait">You play from the next round</p>`, waiting(S, p => p.h, "thumbs down")];
    if (S.ph === "burn") return [head, `<div class="num" id="n"></div>`, p && p.w ? (p.b > 0 ? `<div class="pad safe"><span>Safe${ORDER[S.r] === "dark" ? "" : " with " + p.b}</span></div>` : `<div class="pad" id="pad"><span></span></div>`) : `<p class="wait">You sit this one out</p>`, `<p class="wait">${S.p.filter(p => p.w && p.h).length} still holding</p><div class="dots">${S.p.map((p, i) => p.w ? `<i class="dot${p.h ? "" : " no"}" style="--d:${COL[i % 11]}"></i>` : "").join("")}</div>`];
    const l = [...S.p].filter(p => p.w).sort((a, b) => reward(S, b) - reward(S, a) || b.b - a.b); return [head, `<div class="num bang">${S.T ? value(S.T, ORDER[S.r] === "fast") : ""}</div><p class="kick c">${l.some(p => p.b === 0) ? "Bang!" : "That's when it would have gone off"}</p>`, `<ul class="rank">${l.map(p => `<li>${dot(S, p.i)}<b>${nameOf(S, p.i, me)}</b><small>${p.b ? "let go at " + p.b : "boom"}</small><span>+${reward(S, p)}</span></li>`).join("")}</ul>`]; },
  after(S) { const e = $("#pad"); if (e) { e.classList.toggle("held", down); e.firstChild.textContent = S.ph === "burn" ? "Let go to keep it" : down ? "Hold it" : "Put your thumb here"; } },   // the pad itself is never redrawn: a finger is on it
  frame, stop() { down = false; }, begin() { bits = []; heat = 0; },
};
let ph = "", tick = 0; const pos = [.5, .33];
function frame(S, A, dt) {
  if (!cv) { cv = $("#c"); g = cv.getContext("2d"); } const w = innerWidth, h = innerHeight, q = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); } g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h); cv.hidden = !S; if (!S) return;
  if (S.ph !== ph) { if (S.ph === "burn") { mine0 = now(); sentUp = !down; snd(300, .25, "square", .06, 900); buzz(30); } if (S.ph === "boom") { const bang = S.p.some(p => p.b === 0); flash = bang ? 1 : .3; if (bang) { hiss(.9, .5, 700); snd(120, .7, "sawtooth", .25, 30); buzz([120, 50, 200]); for (let i = 0; i < 90; i++) { const a = Math.random() * 6.3, v = 120 + Math.random() * 520; bits.push({ x: w / 2, y: h * pos[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, t: 1.2, c: ["#ffd23c", "#fff", "#ff4d6d", "#2f9bff"][i % 4], r: 3 + Math.random() * 7 }); } } } ph = S.ph; }
  const t = S.ph === "burn" ? (now() - mine0) / 1000 : 0; heat = S.ph === "burn" ? Math.min(1, t / 13) : Math.max(0, heat - dt * 2); document.documentElement.style.setProperty("--heat", heat.toFixed(3));
  const n = $("#n"); if (n) { const r = ORDER[S.r]; n.textContent = S.ph === "ready" ? "" : r === "dark" ? "?" : value(t, r === "fast"); }
  if (S.ph === "burn") { tick -= dt; if (tick <= 0) { tick = Math.max(.09, .42 - heat * .33); snd(500 + heat * 700, .04, "square", .035); } }
  if (S.ph === "ready" || S.ph === "burn") { const b = n && n.getBoundingClientRect(); if (b && b.height > 40) { const r = Math.min(w * .32, b.height * .34); pos[1] = (b.top + b.height * .6) / h; cracker(w / 2, h * pos[1], r, t, dt); } }
  for (const b of bits) { b.t -= dt; b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.globalAlpha = Math.max(0, Math.min(1, b.t * 2)); g.fillStyle = b.c; g.fillRect(b.x, b.y, b.r, b.r * .6); } g.globalAlpha = 1; bits = bits.filter(b => b.t > 0);
  if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash * .9})`; g.fillRect(0, 0, w, h); flash -= dt * 2.2; }
}
function cracker(x, y, r, t, dt) { const s = heat * 7 * (t > 0 ? 1 : 0), dx = (Math.random() - .5) * s, dy = (Math.random() - .5) * s; g.save(); g.translate(x + dx, y + dy); g.rotate(-.12); const k = 1 + heat * .12; g.scale(k, k);
  g.strokeStyle = "#2a0f08"; g.lineWidth = 6; g.lineCap = "round"; const len = .35 + .65 / (1 + t * .28), ex = r * .55 * len, ey = -r * 1.05 - r * .5 * len; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(0, -r * 1.45, ex, ey); g.stroke();
  g.fillStyle = "#2a0f08"; g.fillRect(-r * .28, -r * 1.12, r * .56, r * .3); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = "#d3122e"; g.fill(); g.save(); g.clip(); g.fillStyle = "#ffd23c"; for (const q of [-.62, .38]) g.fillRect(-r, r * q, r * 2, r * .24); g.restore(); g.lineWidth = 6; g.strokeStyle = "#2a0f08"; g.stroke();
  if (t > 0) for (let i = 0; i < 3; i++) bits.push({ x: x + dx + ex * k, y: y + dy + ey * k, vx: (Math.random() - .5) * 260, vy: -Math.random() * 260, t: .35, c: i ? "#ffe98a" : "#fff", r: 2 + Math.random() * 4 }); g.restore(); }
function art() { return `<svg viewBox="0 0 400 220" aria-hidden="true"><rect width="400" height="220" fill="#ffb300"/><path d="M0 220V150L60 130 130 165 200 120 270 165 340 130 400 150V220Z" fill="#ff7a1a"/><g stroke="#2a0f08" stroke-width="6" stroke-linecap="round" fill="none"><path d="M200 48q0-28 34-30"/></g><rect x="184" y="44" width="32" height="18" fill="#2a0f08"/><circle cx="200" cy="118" r="60" fill="#d3122e" stroke="#2a0f08" stroke-width="6"/><path d="M147 92h106v15H143zM143 132h114l-6 15H149z" fill="#ffd23c"/><g fill="#fff"><path d="M236 18l8-14 2 15 15-3-12 11 10 12-15-4-6 14-3-15-15 0z"/></g>${[[50, "#2f9bff"], [110, "#28c76f"], [290, "#a55bff"], [350, "#ff4d6d"]].map(([x, c]) => `<g transform="translate(${x} 178)"><rect x="-17" y="-34" width="34" height="80" rx="17" fill="${c}" stroke="#2a0f08" stroke-width="5"/><rect x="-9" y="-27" width="18" height="17" rx="8" fill="#fff" opacity=".85"/></g>`).join("")}</svg>`; }
A = crowd(game); const stage = $("#stage"); let pid = null;
stage.addEventListener("pointerdown", e => { if (!e.target.closest("#pad")) return; e.preventDefault(); down = true; pid = e.pointerId; buzz(12); A.act("d"); A.draw(); });
const up = e => { if (!down || e && e.pointerId !== undefined && e.pointerId !== pid) return; down = false; pid = null; const S = A.S; if (!S) return; const t = S.ph === "burn" ? (now() - mine0) / 1000 : S.ph === "boom" ? 1e9 : 0; if (S.ph === "burn" && !sentUp) { sentUp = true; snd(660, .12, "triangle", .1, 990); buzz(20); } if (t < 1e9) A.act("u", Math.round(t * 1000) / 1000); };
for (const n of ["pointerup", "pointercancel"]) addEventListener(n, up); addEventListener("blur", () => up()); document.addEventListener("visibilitychange", () => document.hidden && up());
