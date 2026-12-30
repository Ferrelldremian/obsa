// Barcode Beasts: screens, scanning, hatching, the blender and battles. Rules are in core.js, beasts in beasts.js, the shop in world.js.
import { build } from "./beasts.js";
import { world, studio } from "./world.js"; import * as Q from "../qr/qr.js";
const $ = id => document.getElementById(id), esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), KEY = "drex-barcode", HOME = "https://ferrelldremian.github.io/obsa/games/barcode.html";
const I = {
  x: '<svg viewBox="0 0 24 24"><path d="M4 1L1 4l8 8-8 8 3 3 8-8 8 8 3-3-8-8 8-8-3-3-8 8z"/></svg>', scan: '<svg viewBox="0 0 36 30"><path d="M2 3h3v24H2zM7 3h2v24H7zM12 3h5v24h-5zM19 3h2v24h-2zM24 3h3v24h-3zM29 3h1.500v24H29zM32 3h2v24h-2z"/></svg>',
  shelf: '<svg viewBox="0 0 24 24"><path d="M2 10h20v3H2zM2 20h20v3H2zM4 2h5v7H4zM11 4h4v5h-4zM17 1h4v8h-4zM4 15h4v4H4zM10 14h5v5h-5zM17 15h4v4h-4z"/></svg>', fight: '<svg viewBox="0 0 24 24"><path d="M2 2h5l11 11 2-2 2 2-3 3 4 4-3 3-4-4-3 3-2-2 2-2L2 7zM22 2h-5l-4 4 4 4 5-5zM7 12l-2-1-2 2 3 3-4 4 3 3 4-4 3 3 2-2-1-2z"/></svg>',
  blend: '<svg viewBox="0 0 24 24"><path d="M5 1h14l-2 13H7zM6 16h12l2 7H4zM19 3h3v7h-4l.4-2.500H20V5h-1.300z"/></svg>', list: '<svg viewBox="0 0 24 24"><path d="M4 1h16v22l-3-2-2.500 2-2.500-2-2.500 2L7 21l-3 2zM7 6v2h10V6zM7 10v2h10v-2zM7 14v2h6v-2z" fill-rule="evenodd"/></svg>',
  on: '<svg viewBox="0 0 24 24"><path d="M3 8h5l6-5v18l-6-5H3zM17 7c3 3 3 7 0 10l-1.500-1.500c2-2 2-5 0-7z"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M3 8h5l6-5v18l-6-5H3zM16 9l2-2 2 2 2-2 1 1-2 2.500 2 2.500-1 1-2-2-2 2-2-1 2-2.500z"/></svg>', tick: '<svg viewBox="0 0 24 24"><path d="M2 12l4-3 4 5L20 3l3 3-13 16z"/></svg>',
};
// ---------- what is kept on this phone ----------
let S = { b: {}, st: 5, aisle: 1, team: [], front: null, day: 0, jobs: {}, typed: 0, mute: false, wins: 0, told: 0, miss: {}, qn: 0, named: {} };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.b) { S = { ...S, ...o }; for (const id of Object.keys(S.b)) { const p = id.split("+"); if (p.length > 2 || !p.every(BB.known) || !S.b[id]) delete S.b[id]; else S.b[id].lv = Math.max(1, Math.min(BB.MAXL, S.b[id].lv | 0)); } } } catch (e) {}
const HIDE = 6e5, NAME = (id, lv = S.b[id] ? S.b[id].lv : 1) => BB.title(id, lv), ids = () => Object.keys(S.b); if (S.front && !S.b[S.front]) S.front = ids()[0] || null;
let sent = 0, sentAt = 0;
function save() { const v = BB.score(S); try { localStorage.setItem(KEY, JSON.stringify(S)); if (v > +(localStorage.getItem("drex-arcade-barcode") || 0)) localStorage.setItem("drex-arcade-barcode", v); } catch (e) { toast("This phone is out of space, so new beasts can't be saved."); }
  // the DREX leaderboard: this page runs inside DREX, so its sign-in is next door
  if (v > sent && Date.now() - sentAt > 15000) try { const C = parent !== window && parent.Cloud; if (C && C.sb && C.user) { sent = v; sentAt = Date.now(); C.sb.rpc("submit_score", { g: "barcode", s: v }).then(() => {}, () => {}); } } catch (e) {} }
function today() { const d = BB.day(); if (S.day !== d) { S.day = d; S.jobs = {}; S.typed = 0; S.qn = 0; for (const k in S.miss) if (Date.now() - S.miss[k] > HIDE) delete S.miss[k]; } return BB.list(d); }
function job(ev, b) { for (const j of today()) { const n = j.n || 1, h = S.jobs[j.id] || 0; if (h < n && j.ok(ev, b)) { S.jobs[j.id] = h + 1; if (h + 1 >= n) { S.st += 3; setTimeout(() => { toast("Shopping list: " + j.t + ". 3 stamps!"); snd("coin"); hud(); }, 900); } } } }
const left = () => today().filter(j => (S.jobs[j.id] || 0) < (j.n || 1)).length;

// ---------- sound ----------
let ac; const tone = (f, d = .1, type = "square", v = .05, at = 0, to = 0) => { if (S.mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} };
const snd = (k, n = 0) => ({ beep: () => tone(1850, .13, "sine", .16), tap: () => tone(520, .05, "triangle", .08), knock: () => { tone(150 + n * 40, .12, "triangle", .2, 0, 70); tone(90, .1, "square", .05); }, pop: () => { tone(260, .16, "sawtooth", .08, 0, 900); tone(80, .2, "triangle", .2); }, new: () => [523, 659, 784, 1047, 1319, 1568].slice(0, 3 + n).forEach((f, i) => tone(f, .22, "triangle", .1, i * .09)), hit: () => { tone(220 - n * 40, .16, "sawtooth", .09, 0, 60); tone(110, .1, "square", .07); }, miss: () => tone(240, .16, "sine", .08, 0, 150), block: () => { tone(900, .07, "square", .05); tone(1300, .1, "triangle", .07, .04); }, perfect: () => { tone(1175, .08, "triangle", .1); tone(1760, .16, "triangle", .1, .07); }, coin: () => { tone(988, .07, "square", .05); tone(1319, .2, "square", .05, .07); }, win: () => [523, 523, 523, 659, 784, 1047].forEach((f, i) => tone(f, .18, "square", .05, i * .12)), lose: () => [392, 349, 311, 262].forEach((f, i) => tone(f, .24, "triangle", .09, i * .2)), out: () => tone(400, .5, "sawtooth", .06, 0, 60), print: () => { for (let i = 0; i < 7; i++) tone(1400 + i % 2 * 300, .03, "square", .018, i * .07); } })[k]();
const buzz = v => { try { navigator.vibrate && navigator.vibrate(v); } catch (e) {} };
let tt; const toast = t => { $("toast").textContent = t; $("toast").classList.add("on"); clearTimeout(tt); tt = setTimeout(() => $("toast").classList.remove("on"), 3200); };
const say = (a, b = "") => { const e = $("say"); e.innerHTML = esc(a) + (b ? `<small>${esc(b)}</small>` : ""); e.classList.remove("on"); void e.offsetWidth; e.classList.add("on"); };
const wait = ms => new Promise(f => setTimeout(f, ms));

// ---------- the 3D shop ----------
const W = world($("cv")), Pic = studio(build); let mode = "home", front = null, stagebox = null, actors = [];
const T = id => BB.TYPES[BB.make(id).type], kind = id => `<span class="kind" style="--k:${T(id).c}">${T(id).n}</span>`;
W.label("Barcode Beasts", "Aisle 1"); document.fonts && document.fonts.load && document.fonts.load('800 40px "Barlow Condensed"').then(() => sign(), () => {});
const sign = () => W.label("Barcode Beasts", "Aisle " + S.aisle);
function actor(id, lv, x, z, ry) { const a = build(id, lv); a.g.position.set(x, 0, z); a.g.rotation.y = ry; W.s.add(a.g); actors.push(a); return a; }
const clear = () => { actors.forEach(a => a.free()); actors = []; front = null; if (stagebox) { stagebox.free(); stagebox = null; } };
const homeCam = now => W.tall < 1 ? W.look([0, 2.5, 8.4], [0, 1.1, 0], now) : W.look([0, 2.7, 8], [0, .62, 0], now);
let last = performance.now(), clock = 0;
function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000); last = t; clock += dt; if (document.hidden) return; Pic.step(); if (laser) laser.step(dt); if (!$("sheet").hidden || !$("scan").hidden) return; actors.forEach(a => a.tick(clock, dt)); if (hatchStep) hatchStep(dt); W.tick(clock, dt); W.draw(); }
let laser = null, hatchStep = null;

// ---------- home ----------
function hud() { $("stm").innerHTML = `${S.st}<small>stamps</small>`; $("val").textContent = "Value " + BB.score(S).toLocaleString("en"); $("mute").innerHTML = S.mute ? I.off : I.on; const n = left(); $("nav").innerHTML = [["shelf", "Shelf"], ["fight", "Battle"], ["scan", "Scan"], ["blend", "Blend"], ["list", "List"]].map(([k, n2]) => `<button data-k="${k}" class="${k}">${I[k]}${n2}${k === "list" && n ? `<em>${n}</em>` : ""}</button>`).join(""); $("nav").querySelectorAll("button").forEach(b => b.onclick = () => { snd("tap"); ({ shelf, fight: aisle, scan, blend, list })[b.dataset.k](); }); }
function home(now) {
  mode = "home"; clear(); hatchStep = null; $("rc").hidden = $("sheet").hidden = true; $("fight").hidden = true; $("hint").hidden = true; $("nav").hidden = $("top").hidden = $("home").hidden = false; W.belt(0); homeCam(now); hud(); sign();
  const id = S.front || ids()[0];
  if (!id) { stagebox = W.parcel(BB.make("4006381333931")); W.s.add(stagebox.g); stagebox.g.rotation.y = -.35; $("home").innerHTML = `<div id="empty"><h1>Barcode Beasts</h1><p>Every barcode and every QR code has a beast inside. Milk, soap, a book, a poster, anything. Press Scan and catch your first one.</p></div>`; return; }
  const b = BB.make(id), o = S.b[id]; front = actor(id, o.lv, 0, 0, -.3);
  $("home").innerHTML = `<button class="tag"><b>${esc(NAME(id))}</b><small>${BB.RAR[b.rar].n} ${T(id).n}${o.tag ? ", from " + esc(o.tag) : ""}</small><em><i>Level</i>${o.lv}</em></button>`; $("home").firstChild.onclick = () => { snd("tap"); show(id); };
}
let sx = null; $("cv").addEventListener("pointerdown", e => { sx = [e.clientX, performance.now()]; if (mode === "hatch" && hatchTap) hatchTap(); });
$("cv").addEventListener("pointermove", e => { if (sx && (mode === "home" || mode === "show") && front) { front.g.rotation.y += (e.clientX - sx[0]) * .012; sx[0] = e.clientX; } });
addEventListener("pointerup", e => { if (sx && performance.now() - sx[1] < 220 && front && (mode === "home" || mode === "show") && e.target === $("cv")) { front.do("hop"); snd("knock", 6); } sx = null; });
$("mute").onclick = () => { S.mute = !S.mute; save(); hud(); snd("tap"); }; $("bk").onclick = () => { snd("tap"); book(); }; $("stm").onclick = () => { snd("tap"); toast("Win battles and finish the shopping list to get stamps. 5 stamps run the blender, 1 buys a snack for a wild beast."); };

// ---------- scanning ----------
function scan() {
  mode = "scan"; $("scan").hidden = false; $("vid").hidden = false; tools(false);
  camera(got, why => { $("vid").hidden = true; typing(why === "NotAllowedError" ? "The camera is blocked. Allow it in your browser's site settings, or type the number under the stripes." : why === "NotFoundError" || why === "None" ? "No camera here. Type the number under the stripes, or pick a photo of them." : "The camera didn't start. Close other apps that use it, or type the number under the stripes."); });
}
// barcodes and QR codes at once. A barcode has to be read twice the same, so one bad reading can't bring a wrong beast
let eyeN = 0, Eye = null; const eyeOff = () => { eyeN++; if (Eye) Eye.stop(); Eye = null; }; async function camera(found, fail) { eyeOff(); const me = eyeN; let last = "", n = 0; try { await Q.ready(); const c = await Q.camera($("vid"), async v => { if (me !== eyeN) return; const x = await Q.any(v, v.videoWidth, v.videoHeight, "any"); if (!x || me !== eyeN) return; const k = x.kind + x.text; n = k === last ? n + 1 : 1; last = k; if (x.kind === "bar" && n < 2) return; eyeOff(); found(x.kind === "qr" ? BB.qrId(x.text) : x.text); }, { rest: 45 }); if (me !== eyeN) return c.stop(); Eye = c; if (c.torch) { const b = $("sb").querySelector("#lt2"); if (b) b.hidden = false; } } catch (e) { if (me === eyeN) fail(e.name); } }
function tools(num, msg) {
  $("sb").innerHTML = `${msg ? `<p>${msg}</p>` : ""}${num ? `<form id="num"><input inputmode="numeric" autocomplete="off" maxlength="17" placeholder="Number under the stripes" aria-label="Number under the stripes"><button class="go">Hatch</button></form>` : ""}<div class="seg">${num ? "" : `<button class="alt" id="ty">Type the number</button>`}<button class="alt" id="ph">Use a photo</button><button class="alt" id="lt2" hidden>Light</button></div><input type="file" accept="image/*" id="fi" hidden>`;
  const q = k => $("sb").querySelector(k); if (q("#ty")) q("#ty").onclick = () => { snd("tap"); typing(); }; q("#ph").onclick = () => { snd("tap"); q("#fi").click(); }; let lit = false; q("#lt2").onclick = () => { lit = !lit; Eye && Eye.torch && Eye.torch(lit); q("#lt2").classList.toggle("on", lit); };
  q("#fi").onchange = async e => { const f = e.target.files[0]; if (!f) return; toast("Looking for a code…"); try { await Q.ready(); } catch (x) {} const c = await Q.photo(f, (i, w, h) => Q.any(i, w, h, "any", true)); if (c) got(c.kind === "qr" ? BB.qrId(c.text) : c.text); else toast("No code found in that photo. Fill the picture with it and try again."); };
  if (num) q("#num").onsubmit = e => { e.preventDefault(); const c = BB.clean(q("#num input").value); today(); if (!c) return toast("That isn't a full product number. It has 8, 12 or 13 digits; check them once more."); if (!S.b[c] && S.typed >= 5) return toast("You can type 5 new numbers a day. Scan with the camera for as many as you like."); if (!S.b[c]) S.typed++; got(c); };
}
function typing(msg) { eyeOff(); today(); tools(true, msg || `You can type ${Math.max(0, 5 - S.typed)} more new numbers today.`); const i = $("sb").querySelector("#num input"); if (!msg) i.focus(); }
function shut() { eyeOff(); $("vid").srcObject = null; $("scan").hidden = true; }
$("scX").innerHTML = I.x; $("scX").onclick = () => { snd("tap"); shut(); home(); };
document.addEventListener("visibilitychange", () => { if (document.hidden && Eye) { eyeOff(); $("vid").srcObject = null; } else if (!document.hidden && mode === "scan" && !$("vid").hidden && !$("sb").querySelector("#num")) scan(); });
function got(code) {
  snd("beep"); buzz(60); shut(); const o = S.b[code], d = BB.day(); job("scan", BB.make(code));
  if (!o) { today(); const h = S.miss[code] && HIDE - (Date.now() - S.miss[code]); if (h > 0) { home(); return toast(`${BB.make(code).name} is still hiding. Come back in ${Math.ceil(h / 6e4)} ${h > 6e4 ? "minutes" : "minute"}.`); } if (BB.isQr(code)) { if (S.qn >= 20) { home(); return toast("That's 20 new QR codes today. Barcodes still work, and QR codes again tomorrow."); } S.qn++; } return hatch(code, true); }
  const was = o.lv;  if (o.fed === d) { save(); show(code, "Already fed today. Scan it again tomorrow for more food."); return; }
  o.fed = d; const up = BB.feed(o, 14 + o.lv); job("fed", BB.make(code)); save(); if (BB.stage(was) !== BB.stage(o.lv)) return evolve(code, was, o.lv, () => show(code, `Grew into ${NAME(code)}!`)); show(code, up ? `Fed and grew to level ${o.lv}!` : "Fed! Scan it again tomorrow for more."); if (front) front.do("win"); snd(up ? "win" : "coin");
}

// ---------- hatching ----------
let hatchTap = null;
function hatch(id, wildOne) {
  const b = BB.make(id); clear(); mode = "hatch"; $("home").hidden = $("nav").hidden = $("top").hidden = true; $("sheet").hidden = true; $("rc").hidden = true; const wide = W.tall < 1; W.look([0, 2.9, 7.4], [0, wide ? .9 : .75, 0]); W.belt(1);
  const P = stagebox = W.parcel(b); P.g.position.set(0, 0, -9); W.s.add(P.g); let z = -9, taps = 0, wob = 0, open = -1; const need = 3;
  $("hint").hidden = false; $("hint").textContent = "";
  hatchTap = () => { if (z < -.05 || open >= 0) return; taps++; wob = .5; snd("knock", taps); buzz(25 + taps * 15); W.burst(0, 1.5, .6, ["#c8955a", "#a87842"], 6 + taps * 3, 2.5); if (taps >= need) { open = 0; $("hint").textContent = ""; } else $("hint").textContent = ["", "Something moved…", "Once more!"][taps]; };
  hatchStep = dt => {
    if (z < -.02) { z = Math.min(0, z + dt * 7); P.g.position.z = z; if (z >= -.02) { z = 0; W.belt(0); $("hint").textContent = "Tap the box"; snd("knock", 0); } }
    wob = Math.max(0, wob - dt); const idle = z === 0 ? Math.max(0, Math.sin(clock * 3) - .86) * .5 : 0; P.g.rotation.z = Math.sin(clock * 46) * (wob * .22 + idle * .5); P.g.scale.setScalar(1 + wob * .12);
    if (open >= 0) { const o = open; open += dt; P.open(Math.min(1, open / .22)); if (o < .3 && open >= .3) {
      const c = BB.RAR[b.rar].c; W.burst(0, 1.2, 0, [c, T(id).c, "#ffd60a", "#ffffff"], 40 + b.rar * 18, 5 + b.rar * .7); W.shake(.25 + b.rar * .08); snd("pop"); buzz([40, 40, 90]); P.free(); stagebox = null; front = actor(id, 1, 0, 0, -.25); front.g.scale.setScalar(.1); hatchTap = null; let g = 0; setTimeout(() => snd("new", b.rar), 220); say(b.star ? b.name + "!" : BB.RAR[b.rar].n + "!", b.star ? BB.RAR[b.rar].n + ". There are only 16 like this" : b.name);
      hatchStep = d2 => { g += d2; const u = Math.min(1, g / .55), e = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; front.g.scale.setScalar(Math.max(.1, e)); if (g > 1.5) { hatchStep = null; front.g.scale.setScalar(1); front.do("hop"); wildOne ? wild(id) : born(id); } };
    } }
  };
}
const anim = (d, f) => new Promise(r => { let t = 0; hatchStep = dt => { t = Math.min(d, t + dt); f(t / d, dt); if (t >= d) { hatchStep = null; r(); } }; });
// ---------- catching: the ring closes round the beast, the smaller it is when you throw, the better ----------
let Wd = null; async function wild(id) {
  const b = BB.make(id), me = Wd = { id, left: BB.THROWS, snack: false, busy: false, p: 1, t: 0 }, first = !ids().length; mode = "wild"; $("hint").hidden = true; $("wild").hidden = false; W.look([0, 2.7, 9.8], [0, W.tall < 1 ? .9 : .62, 0]); $("ring").style.setProperty("--c", BB.RAR[b.rar].c); front.g.rotation.y = -.2;
  const draw = t => { $("wt").innerHTML = t || `A wild ${esc(b.name)}<small>${BB.RAR[b.rar].n} ${T(id).n}${me.snack ? ", happily chewing" : ""}</small>`; $("wc").innerHTML = Array.from({ length: BB.THROWS }, (_, i) => `<i class="${i < me.left ? "" : "u"}"></i>`).join(""); $("wS").disabled = me.snack || S.st < 1; $("wS").innerHTML = me.snack ? "Eating" : "Snack<small>1 stamp</small>"; };
  const ringOn = () => { me.busy = false; $("ring").hidden = false; $("wT").disabled = false; hatchStep = dt => { me.t += dt; me.p = 1 - me.t * (.62 + b.rar * .1) % 1; const [x, y] = W.spot(front.g.position.x, front.h * .52, 0), [, y2] = W.spot(0, front.h * 1.05, 0), r = Math.max(60, Math.min(150, (y - y2) * 1.12)); if (b.rar > 1) front.g.position.x = Math.sin(me.t * (1 + b.rar * .3)) * (b.rar - 1) * .28; const s = $("ring").style; s.left = x + "px"; s.top = y + "px"; s.width = s.height = r * 2 + "px"; $("ring").firstChild.style.transform = `scale(${me.p})`; $("ring").className = me.p < .3 ? "pf" : me.p < .62 ? "gd" : ""; }; };
  const end = () => { $("wild").hidden = true; $("ring").hidden = true; Wd = null; hatchStep = null; };
  me.run = () => { if (me.busy && !me.gone) return; end(); S.miss[id] = Date.now(); save(); home(); toast(`${b.name} is hiding again. You can try in 10 minutes.`); };
  me.feed = () => { if (me.busy || me.snack || S.st < 1) return; S.st--; me.snack = true; save(); snd("coin"); W.burst(front.g.position.x, .7, .8, ["#ffd60a", "#e8391d", "#fff"], 16, 2.6); front.do("win"); draw(); };
  me.go = async () => {
    if (me.busy || Wd !== me) return; me.busy = true; const p = me.p, c = p < .3 ? 2 : p < .62 ? 1 : 0, x = front.g.position.x, k = me.basket = W.basket(); me.left--; $("ring").hidden = true; $("wT").disabled = true; draw(); W.s.add(k.g); snd("miss"); buzz(20); const hy = front.h * .55;
    await anim(.5, u => { k.g.position.set(x * u, .2 + (hy + .5) * u + Math.sin(u * Math.PI) * 1.5, 6.2 * (1 - u)); k.g.rotation.x = -u * 5.2 - .6; k.g.rotation.z = Math.sin(u * 6) * .3; k.g.scale.setScalar(.75); }); if (Wd !== me) return k.free();
    say(["Just about", "Good throw!", "Perfect!"][c]); snd(c === 2 ? "perfect" : "hit", 0); buzz(40); W.burst(x, hy, .4, [BB.RAR[b.rar].c, "#fff", "#ffd60a"], 22, 4); const s0 = front.g.scale.x;
    await anim(.32, u => { front.g.scale.setScalar(Math.max(.001, s0 * (1 - u))); front.g.position.y = hy * u; k.g.rotation.x = -5.8 - u * .48; k.g.position.y = hy + .7; }); front.g.visible = false; front.g.position.y = 0; await anim(.3, u => { k.g.rotation.set(0, 0, 0); k.g.position.y = .5 + (hy + .2) * (1 - u * u); }); snd("knock", 1); if (Wd !== me) return k.free();
    const sure = first || b.rar === 0 && !me.left, ok = sure || Math.random() < BB.chance(b.rar, c, me.snack), n = ok ? 3 : 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < n; i++) { await wait(320); if (Wd !== me) return k.free(); snd("knock", 2 + i); buzz(30); await anim(.42, u => { k.b.rotation.z = Math.sin(u * Math.PI * 2) * .34 * (1 - u * .4); k.b.rotation.x = Math.sin(u * Math.PI * 4) * .06; }); } await wait(ok ? 380 : 180); if (Wd !== me) return k.free();
    front.g.position.x = x * (ok ? 0 : 1); front.g.visible = true;
    if (ok) { say("Caught!", b.name); snd("win"); buzz([40, 40, 140]); W.burst(x, 1, 0, [BB.RAR[b.rar].c, "#ffd60a", "#fff", T(id).c], 70, 6); W.shake(.25); k.free(); await anim(.45, u => front.g.scale.setScalar(Math.max(.001, 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2))); front.do("win"); await wait(1100); if (Wd !== me) return; end(); born(id); return; }
    snd("pop"); W.burst(x, .8, 0, ["#e3002b", "#fff"], 24, 4.5); k.free(); await anim(.35, u => front.g.scale.setScalar(Math.max(.05, u))); front.g.scale.setScalar(1); front.do("hop"); if (Wd !== me) return;
    if (me.left) { draw(["It wriggled out!", "So close!", "It jumped out!"][Math.floor(Math.random() * 3)]); return ringOn(); } say("It got away"); snd("lose"); const z0 = front.g.position.z; me.gone = true; front.g.rotation.y = Math.PI; await anim(1.3, u => { front.g.position.z = z0 - u * u * 13; front.g.position.y = Math.abs(Math.sin(u * 16)) * .4; }); if (Wd === me) me.run(); };
  draw(); ringOn(); if (first || !S.told) { S.told = 1; toast("Throw the basket when the ring is small and green."); }
}
$("wT").onclick = () => Wd && Wd.go(); $("wS").onclick = () => Wd && Wd.feed(); $("wX").innerHTML = I.x; $("wX").onclick = () => { snd("tap"); Wd && Wd.run(); };
// ---------- growing into something bigger, at level 10 and 25 ----------
async function evolve(id, a, b, then) { clear(); mode = "hatch"; for (const k of ["home", "nav", "top", "sheet", "rc", "fight"]) $(k).hidden = true; W.look([0, 2.9, 8], [0, .95, 0]); W.belt(0); const n0 = NAME(id, a); front = actor(id, a, 0, 0, -.3); $("hint").hidden = false; $("hint").textContent = "Something's happening…"; await wait(900); let nx = 0; await anim(2, (u, dt) => { front.g.rotation.y += dt * (3 + u * 24); front.g.scale.setScalar(1 + Math.sin(u * u * 46) * .16 * u); if ((nx -= dt) < 0) { nx = .2 - u * .13; W.burst(0, .4 + u * 1.4, 0, ["#fff", T(id).c, "#ffd60a"], 8, 3 + u * 3); tone(260 + u * 900, .08, "triangle", .09); } }); W.shake(.5); W.burst(0, 1.3, 0, ["#fff", "#ffd60a", T(id).c, BB.RAR[BB.make(id).rar].c], 110, 7.5); snd("pop"); snd("win"); buzz([60, 50, 60, 50, 200]); actors = actors.filter(x => x !== front); front.free(); front = actor(id, b, 0, 0, -.3); $("hint").hidden = true; say(NAME(id, b) + "!", `${n0} grew up`); await anim(.6, u => front.g.scale.setScalar(Math.max(.05, 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2))); front.do("win"); await wait(1900); then(); }
function born(id) { const b = BB.make(id); S.b[id] = { lv: 1, xp: 0, at: Date.now(), fed: BB.day() }; if (!S.front) S.front = id; if (S.team.length < 3) S.team.push(id); let m = ""; if (b.star && !S.named[b.star]) { S.named[b.star] = 1; S.st += 10; m = "New in your beast book! 10 stamps"; } job("new", b); save(); show(id, m, true); }

// ---------- the receipt: everything about one beast ----------
const barsTo = (c, b, col = "#17191f") => { const x = c.getContext("2d"), n = b.bars.length; x.fillStyle = col; for (let i = 0; i < n; i++) if (b.bars[i] === "1") x.fillRect(i * c.width / n, 0, c.width / n + .4, c.height); };
const digits = b => b.qr ? "QR beast " + b.code.slice(1, 5) + " " + b.code.slice(5, 9) : b.code.length === 13 ? b.code[0] + " " + b.code.slice(1, 7) + " " + b.code.slice(7) : b.code.slice(0, 4) + " " + b.code.slice(4);
function show(id, msg = "", fresh = false, back = null) {
  const b = BB.make(id), o = S.b[id], s = BB.stats(id, o.lv), R = BB.RAR[b.rar], t = T(id); $("sheet").hidden = true; $("nav").hidden = $("home").hidden = true; $("top").hidden = true; $("hint").hidden = true;
  if (!front || front.id !== id || mode !== "hatch") { clear(); front = actor(id, o.lv, 0, 0, -.3); } mode = "show"; hatchStep = null; W.belt(0); W.tall < 1 ? W.look([1.6, 2.4, 8.2], [1.9, 1.1, 0]) : W.look([0, 2.1, 12.8], [0, -1.95, 0]);
  const ln = (a, v) => `<div class="ln">${a}<b>${v}</b></div>`;
  $("rc").innerHTML = `<div><div class="paper"><h2>${esc(NAME(id))}</h2><p class="c">${msg ? esc(msg) : `${R.n} ${t.n} beast`}</p>${b.say ? `<p class="c">${esc(b.say)}</p>` : ""}<hr>${ln("Level", o.lv >= BB.MAXL ? o.lv + " (top)" : `${o.lv}, ${o.xp}/${BB.need(o.lv)} food`)}<div class="two">${ln("Health", s.hp)}${ln("Power", s.pow)}${ln("Guard", s.grd)}${ln("Speed", s.spd)}</div>${ln("Quick", esc(b.q))}${ln("Big", esc(b.b))}${ln("Strong against", BB.TYPES[(b.type + 1) % 6].n)}<hr>${b.mixed ? ln("Blended", "2 beasts") : b.qr ? ln("Found in", "a QR code") : ln("Barcode from", esc(b.from))}<canvas width="570" height="42"></canvas><p class="c">${digits(b)}</p>${b.mixed ? "" : `<input id="wh" maxlength="24" autocomplete="off" placeholder="What did you scan? (milk…)" aria-label="What did you scan?" value="${esc(o.tag || "")}">`}</div>
    <div class="acts"><button class="alt" id="rS">Share</button><button class="alt" id="rF"${S.front === id ? " disabled" : ""}>${S.front === id ? "On the belt" : "Put on the belt"}</button><button class="go" id="rK">${fresh ? "Put it on the shelf" : "Done"}</button></div></div>`;
  const rc = $("rc"); rc.hidden = false; rc.classList.remove("in"); void rc.offsetWidth; rc.classList.add("in"); rc.scrollTop = 0; snd("print"); barsTo(rc.querySelector("canvas"), b);
  const tag = () => { const w = $("wh"); if (w && S.b[id]) { S.b[id].tag = w.value.trim(); save(); } }; if ($("wh")) { $("wh").onchange = tag; $("wh").onkeydown = e => { if (e.key === "Enter") e.target.blur(); }; }
  $("rF").onclick = () => { S.front = id; save(); snd("tap"); $("rF").disabled = true; $("rF").textContent = "On the belt"; }; $("rS").onclick = () => { tag(); snd("tap"); share(id); }; $("rK").onclick = () => { tag(); snd("tap"); rc.hidden = true; back ? back() : home(); };
}

// ---------- share: a picture and a link that lets a friend fight this beast ----------
async function card(id) {
  const b = BB.make(id), o = S.b[id] || { lv: 1 }, c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const x = c.getContext("2d"), F = '"Barlow Condensed","Arial Narrow",sans-serif', fit = (t, y, px, w, wt = 800) => { do x.font = `${wt} ${px}px ${F}`; while (x.measureText(t).width > 960 && (px -= 4) > 20); x.fillText(t, 540, y); };
  x.fillStyle = "#0b7a4b"; x.fillRect(0, 0, 1080, 1350); x.fillStyle = "#cfe8df"; x.fillRect(0, 0, 1080, 800); x.fillStyle = "#c9d3d8"; x.fillRect(0, 770, 1080, 60); x.fillStyle = "#fff"; x.fillRect(0, 770, 1080, 12); x.fillStyle = "#17191f2e"; x.beginPath(); x.ellipse(540, 764, 250, 22, 0, 0, 7); x.fill();
  x.drawImage(Pic.shot(id, o.lv, 860), 150, 34, 780, 780); x.fillStyle = "#ffd60a"; x.fillRect(48, 846, 984, 330); x.fillStyle = BB.RAR[b.rar].c; x.fillRect(48, 1160, 984, 16); x.fillStyle = "#17191f"; x.textAlign = "center"; fit(NAME(id, o.lv), 974, 136); fit(`${BB.RAR[b.rar].n} ${T(id).n}, level ${o.lv}${o.tag ? ", from " + o.tag : ""}`, 1032, 50, 0, 700); const n = b.bars.length; for (let i = 0; i < n; i++) if (b.bars[i] === "1") x.fillRect(190 + i * 700 / n, 1060, 700 / n + .4, 82);
  x.fillStyle = "#fff"; fit("Every code hides a beast", 1258, 66); x.fillStyle = "#ffd60a"; fit("Barcode Beasts, in DREX", 1318, 44, 0, 700); return new Promise(f => c.toBlob(f, "image/png"));
}
async function share(id) {
  const b = BB.make(id), o = S.b[id] || { lv: 1 }, url = HOME + "#vs=" + id.replace("+", "~") + "." + o.lv, text = `${o.tag ? "My " + o.tag : b.qr ? "A QR code" : "A barcode"} gave me ${NAME(id, o.lv)}, a ${BB.RAR[b.rar].n} ${T(id).n} beast. Can yours beat it?`; let f = null; try { f = new File([await card(id)], b.name + ".png", { type: "image/png" }); } catch (e) {}
  try { if (f && navigator.canShare && navigator.canShare({ files: [f] })) return void await navigator.share({ files: [f], text: text + " " + url }); if (navigator.share) return void await navigator.share({ title: "Barcode Beasts", text, url }); } catch (e) { if (e.name === "AbortError") return; }
  if (f) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } try { await navigator.clipboard.writeText(text + " " + url); toast("Picture saved and link copied."); } catch (e) { toast("Picture saved."); }
}

// ---------- sheets ----------
function sheet(t, p, html, foot = "", close = home) { if (mode === "show") $("rc").hidden = true; mode = "sheet"; $("shT").textContent = t; $("shP").textContent = p; $("body").innerHTML = html; $("foot").innerHTML = foot; $("sheet").hidden = false; $("body").scrollTop = 0; $("shX").onclick = () => { snd("tap"); close(); }; pics($("body")); }
$("shX").innerHTML = $("quit").innerHTML = I.x;
const pics = el => el.querySelectorAll("img[data-p]").forEach(i => { const [id, lv] = i.dataset.p.split(":"); Pic.pic(i, id, +lv); }), img = (id, lv) => `<img data-p="${id}:${lv}" alt="">`;
const cell = (id, on, off) => `<button class="cell${on ? " on" : ""}${off ? " off" : ""}" data-id="${id}" style="--r:${BB.RAR[BB.make(id).rar].c}">${img(id, S.b[id].lv)}<span><b>${esc(NAME(id))}<small>${T(id).n} ${S.b[id].lv}</small></b></span>${on ? `<u>${on}</u>` : ""}</button>`;
const power = id => { const s = BB.stats(id, S.b[id].lv); return s.hp / 3.2 + s.pow + s.grd + s.spd; }; let sort = "new";
const sorted = k => ids().sort((a, b) => k === "new" ? (S.b[b].at || 0) - (S.b[a].at || 0) : k === "rare" ? BB.make(b).rar - BB.make(a).rar || power(b) - power(a) : power(b) - power(a));
const none = `<div class="in"><div class="say"><b>Your shelf is empty</b>Close this and press Scan. Anything with a barcode or a QR code works: food, soap, a book, a poster.</div></div>`;
function shelf() {
  const l = sorted(sort), places = new Set(l.filter(i => !BB.make(i).mixed).map(i => BB.make(i).from)); if (!l.length) return sheet("Shelf", "", none);
  sheet("Shelf", `${l.length} ${l.length === 1 ? "beast" : "beasts"} from ${places.size} ${places.size === 1 ? "place" : "places"}`, `<div class="in"><div class="seg">${[["new", "Newest"], ["strong", "Strongest"], ["rare", "Rarest"]].map(([k, n]) => `<button class="alt${k === sort ? " on" : ""}" data-s="${k}">${n}</button>`).join("")}</div></div><div class="rows">${l.map(i => cell(i)).join("")}</div>`);
  $("body").querySelectorAll("[data-s]").forEach(b => b.onclick = () => { snd("tap"); sort = b.dataset.s; shelf(); }); $("body").querySelectorAll(".cell").forEach(b => b.onclick = () => { snd("tap"); show(b.dataset.id, "", false, shelf); });
}
// ---------- the beast book: the sixteen that have a name, and what else you've found ----------
let sample = null; function book() { if (!sample) { sample = {}; const R = BB.rng(11); for (let i = 0, n = 0; n < BB.STAR.length && i < 90000; i++) { let d; if (i % 2) d = BB.qrId("book" + i); else { d = ""; for (let k = 0; k < 12; k++) d += Math.floor(R() * 10); d += BB.check(d); } const s = BB.make(d).star; if (s && !sample[s]) { sample[s] = d; n++; } } }
  const own = ids().map(i => BB.make(i)), has = {}; ids().forEach(i => { const s = BB.make(i).star; if (s) has[s] = i; }); const n = Object.keys(has).length, bodies = [...BB.BODIES, ...BB.QBODIES], fb = bodies.filter(b => own.some(o => o.body === b)).length, fk = BB.TYPES.filter((t, i) => own.some(o => o.type === i)).length, qr = own.filter(o => o.qr).length, cel = s => `<button class="cell${has[s.k] ? "" : " un"}" ${has[s.k] ? `data-id="${has[s.k]}"` : ""} style="--r:${BB.RAR[s.myth ? 4 : 3].c}">${img(has[s.k] || sample[s.k], 1)}<span><b>${has[s.k] ? s.n : "?"}<small>${s.myth ? "Mythic" : "Legendary"}</small></b></span></button>`;
  sheet("Beast book", `${n} of ${BB.STAR.length}`, `<div class="in"><p class="note" style="margin-top:0">There are millions of ordinary beasts, and nobody will ever find them all. But only sixteen have a name of their own. About 1 code in 30 hides one, and 1 in 250 hides a Mythic.</p><h3>In barcodes</h3></div><div class="rows">${BB.STAR.filter(s => !s.qr).map(cel).join("")}</div><div class="in"><h3 style="margin-top:18px">In QR codes</h3></div><div class="rows">${BB.STAR.filter(s => s.qr).map(cel).join("")}</div><div class="in"><div class="paper" style="margin-top:20px"><div class="ln">Beasts caught<b>${own.length}</b></div><div class="ln">From QR codes<b>${qr}</b></div><div class="ln">Body shapes<b>${fb} of ${bodies.length}</b></div><div class="ln">Kinds<b>${fk} of 6</b></div></div></div>`); $("body").querySelectorAll(".cell[data-id]").forEach(b => b.onclick = () => { snd("tap"); show(b.dataset.id, "", false, book); }); $("body").querySelectorAll(".un").forEach(b => b.onclick = () => { snd("miss"); toast("Not found yet. Keep scanning."); }); }
function list() {
  const L = today(), from = [...new Set(ids().filter(i => !BB.make(i).mixed).map(i => BB.make(i).from))].sort();
  sheet("Shopping list", "", `<div class="in"><div class="paper"><p class="c">New list every day</p>${L.map(j => { const n = j.n || 1, h = Math.min(n, S.jobs[j.id] || 0); return `<div class="job${h >= n ? " ok" : ""}"><i>${h >= n ? I.tick : ""}</i><span>${j.t}</span><b>${n > 1 && h < n ? h + "/" + n : h >= n ? "done" : "3 stamps"}</b></div>`; }).join("")}</div>
    <h3 style="margin-top:20px">Who beats who</h3>${BB.TYPES.map((t, i) => { const v = BB.TYPES[(i + 1) % 6]; return `<div class="beat"><span class="kind" style="--k:${t.c}">${t.n}</span>${t.why}<span class="kind" style="--k:${v.c}">${v.n}</span></div>`; }).join("")}
    <h3 style="margin-top:20px">Where your barcodes are from</h3><p class="note">${from.length ? from.map(x => esc(x.replace(/^the /, "").replace(/^a /, ""))).map(x => x[0].toUpperCase() + x.slice(1)).join(", ") + ". " : ""}The first digits show which country gave out the number. Imported food finds new ones.</p>
    <h3>Good to know</h3><p class="note">The same code gives everyone the same beast. Scan something again on another day to feed it. Beasts grow into something bigger at level 10 and 25. DREX never opens a QR code or keeps what it says. Camera pictures stay on your phone.</p></div>`);
}
let mx = [null, null], ms = 0;
function blend() {
  const l = sorted("strong").filter(i => !BB.make(i).mixed); if (l.length < 2) return sheet("Blender", "", l.length || ids().length ? `<div class="in"><div class="say"><b>You need two beasts</b>Scan one more thing, then blend them into a new beast. You keep both.</div></div>` : none);
  mx = mx.map(i => l.includes(i) ? i : null); if (!mx[0]) mx[0] = l[0]; if (!mx[1]) ms = 1; const id = mx[0] && mx[1] ? mx.join("+") : null, have = id && S.b[id], top = $("body").scrollTop, again = !$("sheet").hidden && $("shT").textContent === "Blender";
  sheet("Blender", `${S.st} stamps`, `<div class="in"><p class="note" style="margin-top:0">Two go in, a new one comes out, and you keep both. It gets the first one's body and the second one's colours and kind.</p><div class="mixr">${[0, 1].map(k => `<div><h3>${k ? "Its colours" : "Its body"}</h3><button class="slot${ms === k ? " on" : ""}${mx[k] ? "" : " no"}" data-m="${k}" style="width:100%">${mx[k] ? img(mx[k], S.b[mx[k]].lv) + esc(NAME(mx[k])) : "Pick one below"}</button></div>`).join("")}</div></div><div class="rows">${l.map(i => cell(i, mx[0] === i ? "1" : mx[1] === i ? "2" : "")).join("")}</div>`, `<button class="go" id="bG"${!id || have || S.st < 5 ? " disabled" : ""}>${!id ? "Pick a second beast" : have ? "You made this one already" : S.st < 5 ? `You need 5 stamps, you have ${S.st}` : "Blend for 5 stamps"}</button>`);
  if (again) $("body").scrollTop = top;
  $("body").querySelectorAll("[data-m]").forEach(b => b.onclick = () => { snd("tap"); ms = +b.dataset.m; blend(); }); $("body").querySelectorAll(".cell").forEach(b => b.onclick = () => { snd("tap"); const i = b.dataset.id, k = 1 - ms; if (mx[k] === i) mx[k] = mx[ms]; mx[ms] = i; if (!mx[k]) ms = k; blend(); });
  $("bG").onclick = () => { if (S.b[id] || S.st < 5) return; S.st -= 5; hatch(id); };
}

// ---------- battle ----------
let guest = null, ts = 0;
function aisle() {
  if (!ids().length) return sheet("Battle", "", none);
  const top0 = Math.max(...ids().map(i => S.b[i].lv)), f = guest ? { name: "A friend's beast", say: "They shared it with you. Can yours beat it?", team: [{ id: guest, lv: top0 }], stamps: 2, xp: 12 + top0 * 4 } : BB.shopper(S.aisle), n = f.team.length; S.team = [...new Set(S.team)].filter(i => S.b[i]);
  for (const i of sorted("strong")) if (S.team.length < Math.min(3, ids().length) && !S.team.includes(i)) S.team.push(i); const mine = S.team.slice(0, n); if (ts >= n) ts = 0; const top = $("body").scrollTop, again = !$("sheet").hidden && $("shX").dataset.a === "1";
  sheet(guest ? "Friend battle" : "Aisle " + S.aisle, f.boss ? "Boss" : "", `<div class="in"><div class="say"><b>${esc(f.name)}</b>${esc(f.say)}</div><div class="vs">${f.team.map(t => `<div class="slot">${img(t.id, t.lv)}${esc(NAME(t.id, t.lv))}${kind(t.id)}<small>Level ${t.lv}</small></div>`).join("")}</div><h3>${n === 1 ? "Your fighter" : "Your team, first one starts"}</h3><div class="vs">${Array.from({ length: n }, (_, k) => mine[k] ? `<button class="slot${ts === k ? " on" : ""}" data-t="${k}">${img(mine[k], S.b[mine[k]].lv)}${esc(NAME(mine[k]))}${kind(mine[k])}<small>Level ${S.b[mine[k]].lv}</small></button>` : `<div class="slot no">Scan more to fill this</div>`).join("")}</div><h3>Tap one to swap it in</h3></div><div class="rows">${sorted("strong").map(i => cell(i, mine.includes(i) ? String(mine.indexOf(i) + 1) : "")).join("")}</div>`, `<button class="go" id="aG">Start the battle</button>`, () => { guest = null; home(); });
  $("shX").dataset.a = "1"; if (again) $("body").scrollTop = top;
  $("body").querySelectorAll("[data-t]").forEach(b => b.onclick = () => { snd("tap"); ts = +b.dataset.t; aisle(); }); $("body").querySelectorAll(".cell").forEach(b => b.onclick = () => { snd("tap"); const i = b.dataset.id, k = S.team.indexOf(i), t = Math.min(ts, S.team.length); if (k >= 0) S.team[k] = S.team[t]; S.team[t] = i; S.team = S.team.filter(Boolean); ts = (ts + 1) % n; save(); aisle(); });
  $("aG").onclick = () => battle(f, mine);
}
let G = null;
const bar = (el, f, team, name) => { const p = Math.max(0, f.hp / f.max); el.innerHTML = `<b>${esc(BB.title(f.id, f.lv))}<small>${kind(f.id)} ${f.lv}</small></b><div role="img" aria-label="${Math.max(0, f.hp)} of ${f.max} health"><i class="${p < .3 ? "low" : ""}" style="width:${p * 100}%"></i></div>${team.length > 1 ? `<div class="pips" style="height:auto;background:none">${team.map(t => `<i class="${t.hp > 0 ? "" : "out"}"></i>`).join("")}</div>` : ""}`; };
const bars2 = () => { bar($("hf"), G.f[G.fi], G.f); bar($("hm"), G.m[G.mi], G.m); };
const MINE = [-.6, 1.5, 2.5], FOE = [.62, -2.5, -.2];
function enter(who) { const t = who ? G.m[G.mi] : G.f[G.fi], P = who ? MINE : FOE, k = who ? "am" : "af"; if (G[k]) { G[k].free(); actors = actors.filter(a => a !== G[k]); } G[k] = actor(t.id, t.lv, ...P); G[k].do("hop"); W.burst(P[0], .4, P[1], [T(t.id).c, "#fff"], 14, 3); snd("knock", 3); }
function floatN(a, n) { const p = a.g.position, [x, y] = W.spot(p.x, a.h * .8, p.z), d = document.createElement("div"); d.className = "dm"; d.textContent = n; d.style.left = x + "px"; d.style.top = y + "px"; document.body.append(d); setTimeout(() => d.remove(), 1000); }
// the laser runs over the beast's own stripes: 2 = the middle, 1 = inside, 0 = missed
function aim(f, foe, big, block) {
  return new Promise(done => {
    const L = BB.laser(big, f.spd, foe.spd, block), z = .1 + Math.random() * (.8 - L.zone), c = $("strip").firstElementChild, x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); barsTo(c, (block ? foe : f).b, "#17191f"); $("mv").hidden = true; $("ls").hidden = false; $("ls").classList.toggle("bl", block); $("lt").textContent = block ? "Block: tap when red is on blue" : "Tap when red is on yellow"; $("zone").style.left = z * 100 + "%"; $("zone").style.width = L.zone * 100 + "%";
    let t = Math.random() < .5 ? 0 : 1, run = 0, fin = false, wd = $("strip").clientWidth; const pos = () => { const p = t % 2; return p > 1 ? 2 - p : p; }, draw = () => { $("beam").style.transform = `translateX(${pos() * wd}px)`; };
    const end = r => { if (fin) return; fin = true; laser = null; removeEventListener("pointerdown", tap, true); removeEventListener("keydown", key, true); setTimeout(() => { $("ls").hidden = true; done(r); }, r === -1 ? 0 : 260); };
    const tap = e => { if (e.target.closest && e.target.closest("#quit")) return; e.preventDefault(); if (run < .18) return; const p = pos(), m = Math.abs(p - z - L.zone / 2) / L.zone; end(m < .19 ? 2 : m < .53 ? 1 : 0); }, key = e => { if (e.code === "Space" || e.key === "Enter") tap(e); };
    draw(); laser = { step(dt) { t += dt * L.speed; run += dt; draw(); if (run > 6.5) end(0); }, end }; addEventListener("pointerdown", tap, true); addEventListener("keydown", key, true);
  });
}
const pick = () => new Promise(done => { const f = G.m[G.mi], alive = G.m.filter(x => x.hp > 0).length; G.stop = () => done(null); $("ls").hidden = true; const mv = $("mv"); mv.hidden = false; const e = BB.edge(f.b.type, G.f[G.fi].b.type), w = e > 1 ? "Strong against " + BB.TYPES[G.f[G.fi].b.type].n : e < 1 ? "Weak against " + BB.TYPES[G.f[G.fi].b.type].n : "";
  mv.innerHTML = `<button data-v="q">${esc(f.b.q)}<small>Wide target</small></button><button data-v="b" class="bg">${esc(f.b.b)}<small>Small target, hits hard</small></button>${alive > 1 ? `<button data-v="s" class="sw">Swap beast${e < 1 ? " (" + w.toLowerCase() + ")" : ""}</button>` : w ? `<div class="sw" style="display:grid;place-items:center">${w}</div>` : ""}`; mv.querySelectorAll("button").forEach(b => b.onclick = () => { snd("tap"); done(b.dataset.v); }); });
async function strike(byMe, big) {
  const g = G, a = byMe ? g.m[g.mi] : g.f[g.fi], d = byMe ? g.f[g.fi] : g.m[g.mi], A = byMe ? g.am : g.af, D = byMe ? g.af : g.am; if (!byMe) { say(big ? a.b.b : a.b.q); await wait(650); if (g.over) return; }
  const r = await aim(byMe ? a : d, byMe ? d : a, big, !byMe); if (g.over || r < 0) return; const h = BB.hit(a, d, big, byMe ? r : 1, byMe ? 0 : r, byMe ? .95 + Math.random() * .1 : .78 + Math.random() * .24); if (r === 2) job("perfect"); if (!byMe && r) job("block");
  A.do("go"); await wait(300); if (g.over) return; d.hp = Math.max(0, d.hp - h.dmg); const p = D.g.position; D.do("hit"); floatN(D, h.dmg); W.burst(p.x, 1.2, p.z, [T(a.id).c, "#ffd60a", "#fff"], big ? 30 : 16, big ? 5 : 3.6); W.shake(big ? .28 : .14); if (r === 2) snd("perfect"); snd(!byMe && r ? "block" : r ? "hit" : byMe ? "miss" : "hit", big ? 1 : 0); buzz(big ? 70 : 35); bars2();
  say(byMe ? ["Off target", "Hit!", "Perfect!"][r] : ["Ouch!", "Blocked!", "Perfect block!"][r], h.e > 1 ? `${T(a.id).n} ${T(a.id).why} ${T(d.id).n}` : ""); await wait(780); if (g.over) return;
  if (d.hp <= 0) { D.do("faint"); snd("out"); await wait(750); if (g.over) return; if (byMe) { g.fi++; if (g.fi < g.f.length) { enter(false); bars2(); await wait(500); } } else { g.mi = g.m.findIndex(x => x.hp > 0); if (g.mi >= 0) { enter(true); bars2(); await wait(500); } } return true; }
}
async function battle(f, team) {
  clear(); mode = "fight"; $("shX").dataset.a = ""; $("sheet").hidden = $("home").hidden = $("nav").hidden = $("top").hidden = true; $("fight").hidden = false; $("mv").hidden = $("ls").hidden = true; W.tall < 1 ? W.look([2.7, 3.3, 9.4], [.1, .55, -.2]) : W.look([2.1, 4.9, 11.4], [.02, -.25, -.2]);
  const g = G = { m: team.map(i => BB.fighter(i, S.b[i].lv)), f: f.team.map(t => BB.fighter(t.id, t.lv)), mi: 0, fi: 0, over: false, stop: null }; enter(true); enter(false); bars2(); say(f.name); await wait(900); if (g.over) return;
  let mine = g.m[0].spd >= g.f[0].spd;
  while (!g.over && g.mi >= 0 && g.fi < g.f.length) {
    if (mine) { const k = await pick(); if (g.over || !k) return; if (k === "s") { const al = g.m.map((x, i) => i).filter(i => i !== g.mi && g.m[i].hp > 0); g.mi = al.find(i => i > g.mi) ?? al[0]; enter(true); bars2(); await wait(450); } else await strike(true, k === "b"); }
    else await strike(false, Math.random() < .35); mine = !mine;
  }
  if (g.over) return; const won = g.fi >= g.f.length; $("mv").hidden = $("ls").hidden = true; (won ? g.am : g.af).do("win"); snd(won ? "win" : "lose"); say(won ? "You win!" : "Beaten"); if (won) W.burst(MINE[0], 2, MINE[1], ["#e3002b", "#ffd60a", "#0b7a4b", "#1f74d6"], 80, 6); await wait(1700); if (!g.over) done(f, team, won);
}
function done(f, team, won) {
  G.over = true; const ups = []; const lines = team.map(i => { const o = S.b[i], a = o.lv, up = BB.feed(o, won ? f.xp : Math.ceil(f.xp * .4)); if (BB.stage(a) !== BB.stage(o.lv)) ups.push([i, a, o.lv]); return `<div class="ln">${esc(NAME(i))}<b>${up ? `level ${a} to ${o.lv}` : `+${won ? f.xp : Math.ceil(f.xp * .4)} food`}</b></div>`; }).join(""); const ai = S.aisle, was = guest; if (won) { S.st += f.stamps; S.wins++; job("win"); if (!guest) S.aisle++; else guest = null; } save();
  $("fight").hidden = true; const foe = f.team[0], tip = !won ? BB.TYPES[(BB.make(foe.id).type + 5) % 6] : null; home(); mode = "end"; $("nav").hidden = $("home").hidden = $("top").hidden = true;
  $("rc").innerHTML = `<div><div class="paper"><h2>${won ? (was ? "You beat it" : `Aisle ${ai} cleared`) : "Not this time"}</h2><p class="c">${won ? "Thank you for shopping" : "Your beasts still learned something"}</p><hr>${lines}${won ? `<div class="ln">Stamps<b>+${f.stamps}</b></div>` : ""}<hr><p class="c">${won ? (was ? "Share one of yours back." : `Next: ${esc(BB.shopper(S.aisle).name)}`) : `${tip.n} beasts hit ${T(foe.id).n} harder. Scan new things until you find one.`}</p></div><div class="acts"><button class="alt" id="eH">Go back</button><button class="alt" id="eN">${won ? "Next aisle" : "Try again"}</button></div></div>`; $("rc").hidden = false; $("rc").classList.remove("in"); void $("rc").offsetWidth; $("rc").classList.add("in"); snd("print");
  const then = f => { snd("tap"); $("rc").hidden = true; const u = ups.shift(); u ? evolve(...u, () => then(f)) : f(); }; $("eH").onclick = () => then(() => { guest = null; home(); }); $("eN").onclick = () => then(() => { home(); aisle(); });
}
$("quit").onclick = () => { if (!G || G.over) return; snd("tap"); G.over = true; if (laser) laser.end(-1); if (G.stop) G.stop(); $("say").classList.remove("on"); toast("You left the battle."); guest = null; home(); };

// ---------- go ----------
function link() { const m = /^#vs=(\d{8}|\d{13}|Q[0-9A-F]{16})(?:~(\d{8}|\d{13}|Q[0-9A-F]{16}))?\.\d{1,2}$/.exec(location.hash); if (!m || !BB.known(m[1]) || (m[2] && !BB.known(m[2]))) return; history.replaceState(null, "", location.pathname); guest = m[1] + (m[2] ? "+" + m[2] : ""); if (ids().length) aisle(); else { toast(`${BB.make(guest).name} wants to fight. Scan something to get a beast first.`); } }
today(); save(); home(true); link(); addEventListener("hashchange", link); addEventListener("resize", () => { if (mode === "home") homeCam(true); }); requestAnimationFrame(loop);
