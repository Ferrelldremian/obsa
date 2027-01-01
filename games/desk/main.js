// Night Desk: Drex's own page in the DREX app. Lock it with three hand signs, run it with signs, voice or typing, look up public police information,
// keep case files, talk to Titan, and get a command ready for the Control page. Notes: tools/desk/README.md
import { hands, start } from "../hands/track.js";
import { SIGNS, byId, sign, steady, picture } from "../hands/signs.js";
import { make } from "../hands/voice.js";
import { AGENTS, CODES, britain, csv, malaysia, nice, parse, spell, state } from "./core.js";
const $ = i => document.getElementById(i), esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"), m = $("m"), KEY = "drex-desk";
const CONTROL = "https://claude.ai/artifact/5HG9DSWwaD8xrBQW1UT9sX";
let S = { cases: [], lock: null }; try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("This phone's storage is full. That wasn't saved."); } };
let tt; function toast(t) { $("toast").textContent = t; $("toast").hidden = false; clearTimeout(tt); tt = setTimeout(() => { $("toast").hidden = true; }, 3200); }
const voice = make(() => false), say = t => { toast(t); voice.say(t); };
const owner = () => { try { return !!localStorage.getItem("drex-owner"); } catch (e) { return false; } };

// ---------- the screens ----------
let at = "home", open = null; const show = (id, html) => { at = id; $("toast").hidden = true; m.innerHTML = html; m.scrollTop = 0; $("bk").hidden = id === "home"; };
const row = (go, b, s, pic = "") => `<button class="row" data-go="${go}"><span><b>${b}</b><small>${s}</small></span>${pic ? picture(pic) : ""}</button>`;
const TURN = { one: ["mic", "Listen to me"], palm: ["quiet", "Stop"], two: ["crime", "Crime lookup"], three: ["cases", "Case files"], ring: ["check", "Check a number"], horns: ["titan", "Talk to Titan"], shaka: ["agent", "Command my agents"], fist: ["lock", "Lock the desk"] };
function home() {
  show("home", row("crime", "Crime lookup", "Malaysia by state, England and Wales by street", "two") + row("check", "Check a number", "Phone or bank account, on the police scam list", "ring") + row("cases", "Case files", S.cases.length ? `${S.cases.filter(c => !c.done).length} open` : "Your own notes and clues", "three") + row("agent", "Command my agents", "Get it ready for your Control page", "shaka") + row("titan", "Talk to Titan", "He opens on top of this", "horns") + row("radio", "Radio talk", "Spell like the police, and the ten-codes") + row("call", "Who to call", "Emergency, scams, fines and wanted lists") + row("signs", "Signs and lock", "What each sign does, change your secret"));
}
const list = (l, max = l[0] ? l[0][1] : 1, n = 8) => l.slice(0, n).map(([k, v]) => `<div class="bar"><span>${esc(nice(k))}</span><b>${v.toLocaleString("en")}</b><i style="width:${Math.max(1, v / max * 100)}%"></i></div>`).join("");
function crime(place = "") {
  show("crime", `<h2>Crime lookup</h2><form id="cf"><input class="in" id="cp" aria-label="Town or state" placeholder="Selangor, or Leeds" autocomplete="off" value="${esc(place)}"><button class="go">Look it up</button></form><div class="chips">${["Selangor", "W.P. Kuala Lumpur", "Johor", "London"].map(s => `<button data-place="${s}">${s.replace("W.P. ", "")}</button>`).join("")}</div><div id="co" aria-live="polite"></div>`);
  $("cf").onsubmit = e => { e.preventDefault(); find($("cp").value.trim()); }; if (place) find(place);
}
const get = async u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error("http " + r.status); return await r.json(); } finally { clearTimeout(t); } };
// the live list first, and the whole file if that doesn't answer
const my = st => get(`https://api.data.gov.my/data-catalogue?id=crime_district&limit=20000&filter=${encodeURIComponent(st + "@state")}`).catch(async () => { const r = await fetch("https://storage.data.gov.my/publicsafety/crime_district.csv"); if (!r.ok) throw new Error("http " + r.status); return csv(await r.text()); });
let asked = 0; async function find(place) {
  if (!place) return; const me = ++asked, out = $("co"), put = h => { if (me === asked && out.isConnected) out.innerHTML = h; return me === asked && out.isConnected; }; if ($("cp")) $("cp").value = place; put(`<p>Looking up ${esc(place)}…</p>`);
  try {
    let st = state(place), g = null; if (!st) { const j = await get("https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name=" + encodeURIComponent(place.replace(/,.*/, ""))); const l = j.results || []; g = l.find(x => x.country_code === "MY") || l.find(x => x.country_code === "GB") || l[0]; if (l[0] && !/^(MY|GB)$/.test(l[0].country_code) && l[0].population > 5 * (g.population || 1)) g = l[0]; if (!g) return put(`<p>I can't find a place called ${esc(place)}. Check the spelling.</p>`); if (g.country_code === "MY") st = state(g.admin1); }
    if (st) {
      const d = malaysia(await my(st), st); if (!d) return put(`<p>There are no numbers for ${esc(st)} in the open file.</p>${SRC.my}`);
      if (put(`<div class="num">${d.total.toLocaleString("en")}</div><p>crimes in ${esc(st.replace("W.P. ", ""))} in ${d.year}, the newest year published.</p><h3>What kind</h3>${list(d.kinds)}<h3>Police districts with the most</h3>${list(d.places)}${SRC.my}`)) voice.say(`${st.replace("W.P. ", "")} had ${d.total.toLocaleString("en")} crimes on file for ${d.year}. The most common was ${nice(d.kinds[0][0]).toLowerCase()}.`); return;
    }
    if (g.country_code !== "GB") return put(`<p>${esc(g.name)} is in ${esc(g.country || "another country")}. The open police numbers here cover Malaysia, England, Wales and Northern Ireland.</p>`);
    if (/scotland/i.test(g.admin1 || "")) return put(`<p>Scotland's police don't publish street numbers in this list. Try a town in England or Wales.</p>`);
    const d = britain(await get(`https://data.police.uk/api/crimes-street/all-crime?lat=${g.latitude}&lng=${g.longitude}`), g.latitude, g.longitude); if (!d.total) return put(`<p>No crimes are listed within a mile of the middle of ${esc(g.name)} last month.</p>${SRC.uk}`);
    const mo = new Date(d.month + "-15").toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    if (put(`<div class="num">${d.total.toLocaleString("en")}</div><p>crimes within a mile of the middle of ${esc(g.name)}, ${mo}.</p><canvas id="dots" width="680" height="680" role="img" aria-label="Where they were, one mile around"></canvas><h3>What kind</h3>${list(d.kinds)}<h3>Streets with the most</h3>${list(d.places)}${SRC.uk}`)) { dots(d.dots); voice.say(`${d.total.toLocaleString("en")} crimes within a mile of ${g.name} in ${mo}. The most common was ${nice(d.kinds[0][0]).toLowerCase()}.`); }
  } catch (e) { console.warn("desk crime", e); put(`<p>I couldn't reach the police numbers. Check your internet, then try again.</p><p>${/* the same numbers, on the official pages */""}<a href="https://open.dosm.gov.my/data-catalogue/crime_district" target="_blank" rel="noopener">Malaysia's page</a> or <a href="https://www.police.uk/" target="_blank" rel="noopener">police.uk</a></p>`); }
}
const SRC = { my: `<p class="d">From Malaysia's statistics department (<a href="https://open.dosm.gov.my/data-catalogue/crime_district" target="_blank" rel="noopener">OpenDOSM</a>, CC BY 4.0). Crimes nobody reported aren't in it.</p>`, uk: `<p class="d">From <a href="https://data.police.uk/" target="_blank" rel="noopener">data.police.uk</a>. The places are rounded to a nearby street, to protect people.</p>` };
function dots(l) {
  const c = $("dots"), x = c.getContext("2d"), R = 320, big = Math.max(...l.map(d => d.n)); x.translate(340, 340); x.strokeStyle = "#2b3658"; x.lineWidth = 2; for (const r of [.25, .5, .75, 1]) { x.beginPath(); x.arc(0, 0, R * r, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(-R, 0); x.lineTo(R, 0); x.moveTo(0, -R); x.lineTo(0, R); x.stroke();
  for (const d of l) { if (Math.hypot(d.x, d.y) > 1.05) continue; x.fillStyle = d.n > big * .5 ? "#ff6a5cdd" : "#ffb02eaa"; x.beginPath(); x.arc(d.x * R, -d.y * R, 3 + Math.sqrt(d.n / big) * 15, 0, 7); x.fill(); } x.fillStyle = "#f2f0e6"; x.font = "600 26px Barlow Condensed,sans-serif"; x.textAlign = "center"; x.fillText("N", 0, -R + 30);
}
function check(n = "") {
  show("check", `<h2>Check a number</h2><p>Semak Mule is the Malaysian police's own list of phone numbers and bank accounts reported for scams.</p><input class="in" id="cn" inputmode="tel" aria-label="Phone number or bank account" placeholder="0123456789" value="${esc(n)}"><a class="go" id="cg" href="https://semakmule.rmp.gov.my/" target="_blank" rel="noopener">Copy it and open Semak Mule</a><p class="d">A number that isn't on the list can still be a scam, because scammers change numbers. The desk doesn't save what you type here.</p>`);
  $("cg").onclick = () => copy($("cn").value.trim());
}
const copy = t => { if (t) navigator.clipboard?.writeText(t).then(() => toast("Copied. Paste it on the page that opens."), () => toast("Couldn't copy it. Mark the text and copy it yourself.")); };
function cases() {
  show("cases", `<h2>Case files</h2><form id="nf"><input class="in" id="nc" aria-label="Name of a new case" placeholder="Who ate my lunch" maxlength="80" autocomplete="off"><button class="go">Open a new case</button></form>${S.cases.map(c => `<button class="row" data-case="${c.id}"><span><b>${esc(c.name)}</b><small>${c.done ? "Solved" : "Open"}, ${c.notes.length} ${c.notes.length === 1 ? "clue" : "clues"}</small></span></button>`).join("") || `<p class="d">No cases yet. They stay on this phone.</p>`}`);
  $("nf").onsubmit = e => { e.preventDefault(); newCase($("nc").value); };
}
function newCase(name) { name = String(name || "").trim().slice(0, 80); if (!name) { cases(); return $("nc").focus(); } const c = { id: Date.now().toString(36), name: nice(name), at: Date.now(), notes: [] }; S.cases.unshift(c); save(); file(c.id); say("Case open: " + c.name); }
function file(id) {
  const c = S.cases.find(c => c.id === id); if (!c) return cases(); open = id;
  show("case", `<h2>${esc(c.name)}</h2><form id="af"><textarea class="in" id="an" aria-label="New clue" placeholder="What did you find out?" maxlength="2000"></textarea><button class="go">Add the clue</button></form><div class="two"><button class="go l" data-do="done">${c.done ? "Open it again" : "Solved"}</button><button class="go l" data-do="del">Delete case</button></div>${c.notes.map(n => `<div class="row"><span>${esc(n.t).replace(/\n/g, "<br>")}<small>${new Date(n.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</small></span></div>`).join("")}`);
  $("af").onsubmit = e => { e.preventDefault(); note($("an").value); };
}
function note(t) { t = String(t || "").trim(); const c = S.cases.find(c => c.id === open && at === "case") || S.cases.find(c => !c.done); if (!t) return; if (!c) return say("Open a case first."); c.notes.unshift({ t: t.slice(0, 2000), at: Date.now() }); save(); file(c.id); say("Added to " + c.name); }
let who = "App"; function agent(a = "", text = "") {
  if (a) who = a; show("agent", `<h2>Command my agents</h2><div class="chips">${AGENTS.map(n => `<button data-who="${n}" class="${n === who ? "on" : ""}" aria-pressed="${n === who}">${n}</button>`).join("")}</div><textarea class="in" id="at" aria-label="The command" placeholder="Add a night mode to the games">${esc(text)}</textarea><a class="go" id="ag" href="${CONTROL}" target="_blank" rel="noopener">Copy it and open Control</a><p class="d">Paste it in Control and send it there. Only that page may start your Claude agents.</p>`);
  $("ag").onclick = e => { const t = $("at").value.trim(); if (!t) { e.preventDefault(); return $("at").focus(); } copy(`${who}, ${t}`); };
}
function radio(t = "") {
  show("radio", `<h2>Radio talk</h2><input class="in" id="rt" aria-label="Plate or word to spell" placeholder="WXY 1234" maxlength="24" autocomplete="off" value="${esc(t)}"><button class="go" data-do="speak">Say it</button><div class="say" id="rs"></div><h3>Ten-codes</h3><p class="d">The common American ones. Every police force has its own list.</p>${CODES.map(([c, w]) => `<div class="bar"><span>${w}</span><b>${c}</b></div>`).join("")}`);
  const draw = () => { $("rs").innerHTML = spell($("rt").value).map(([c, w]) => `<div><b>${c}</b>${w}</div>`).join(""); }; $("rt").oninput = draw; draw();
}
function call() {
  const l = (h, b, s) => `<a class="row" style="color:inherit;text-decoration:none" href="${h}"${/^http/.test(h) ? ' target="_blank" rel="noopener"' : ""}><span><b>${b}</b><small>${s}</small></span></a>`;
  show("call", `<h2>Who to call</h2>${l("tel:999", "999", "Police, ambulance and fire in Malaysia. 112 also works from a mobile")}${l("tel:997", "997", "You've just been scammed. Call at once, any hour, so the money can be stopped")}<h3>Your fines</h3>${l("https://mybayar.rmp.gov.my", "MyBayar PDRM", "Police summonses. You log in there yourself")}${l("https://www.jpj.gov.my/myjpj", "MyJPJ", "Road transport summonses, including speed cameras")}<h3>Official wanted lists</h3>${l("https://www.interpol.int/How-we-work/Notices/Red-Notices/View-Red-Notices", "Interpol red notices", "People wanted by countries around the world")}${l("https://www.fbi.gov/wanted", "FBI wanted", "The American list, with the famous top ten")}<p class="d">If you think you see somebody from a list, don't go near them. Call the police.</p>`);
}
function signs() { show("signs", `<h2>Signs and lock</h2><p>Hold a sign still for a moment.</p>${Object.entries(TURN).map(([id, [, n]]) => `<div class="row"><span><b>${n}</b><small>${byId[id].n}: ${byId[id].how.toLowerCase()}</small></span>${picture(id)}</div>`).join("")}<button class="go" data-do="secret">Change my secret</button><p class="d">The lock hides the desk from friends who hold your phone. It isn't a safe: don't keep passwords or anything dangerous here.</p>`); }
const GO = { crime: () => crime(), check: () => check(), cases, agent: () => agent(), radio: () => radio(), call, signs, titan: () => titan(""), lock, mic: () => listen(), quiet: () => { voice.hush(); if (rec) rec.abort(); } };
m.onclick = e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset; if (d.go) return GO[d.go](); if (d.place) return find(d.place); if (d.case) return file(d.case); if (d.who) return agent(d.who, $("at").value);
  if (d.do === "speak") voice.say(spell($("rt").value).map(x => x[1]).join(", ") || "Type something first"); if (d.do === "secret") setup(true);
  if (d.do === "done") { const c = S.cases.find(c => c.id === open); c.done = !c.done; save(); file(open); if (c.done) say("Case closed."); } if (d.do === "del" && confirm("Delete this case and its clues? This can't be undone.")) { S.cases = S.cases.filter(c => c.id !== open); save(); cases(); }
};
$("bk").onclick = () => at === "case" ? cases() : home(); $("lk").onclick = () => lock();

// ---------- commands, by voice or typing ----------
function titan(text) { let ok = false; try { ok = parent !== window && !!parent.DrexDesk && parent.DrexDesk.titan(text); } catch (e) {} if (ok) { voice.hush(); } else toast("Titan is only here inside the DREX app."); }
function run(text) {
  const c = parse(text); if (!c) return; voice.hush();
  ({ lock, titan: () => titan(c.text), agent: () => agent(c.agent, c.text), newcase: () => newCase(c.text), cases, note: () => note(c.text), crime: () => crime(c.place), check: () => check(c.number), fines: call, call, code: () => { radio(); say(`${c.code[0]} means: ${c.code[1]}`); }, spell: () => { radio(c.text); voice.say(spell(c.text).map(x => x[1]).join(", ")); } })[c.do]();
}
$("dock").onsubmit = e => { e.preventDefault(); const v = $("q").value; $("q").value = ""; $("q").blur(); run(v); };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null;
function listen() {
  if (!unlocked) return; if (rec) return rec.stop(); if (!SR) { $("q").focus(); return toast("This browser can't listen. Use the microphone on your keyboard."); } voice.hush(); let got = "", bad = ""; rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; $("mic").classList.add("on"); $("q").value = ""; $("q").placeholder = "Listening…";
  rec.onresult = e => { got = [...e.results].map(r => r[0].transcript).join(""); $("q").value = got; }; rec.onerror = e => { bad = e.error; if (bad === "aborted") got = ""; };
  rec.onend = () => { rec = null; $("mic").classList.remove("on"); $("q").placeholder = "Crime in Leeds"; $("q").value = ""; if (!unlocked) return; if (got.trim()) run(got); else if (/not-allowed|service/.test(bad)) toast("The microphone is blocked. Allow it in your browser's settings."); else if (bad === "network") toast("Listening needs the internet. You can type."); }; try { rec.start(); } catch (e) { rec = null; }
}
$("mic").onclick = listen;

// ---------- the camera ----------
let track = null, busy = false, F = hands(), rd = steady(.75), raf = 0, lastAt = 0; const tell = (h, s, p = 0) => { $("camH").textContent = h; $("camS").textContent = s; CAM.style.setProperty("--p", p); };
async function camera(on) {
  if (!on) { if (track) track.stop(); track = null; busy = false; cancelAnimationFrame(raf); $("cam").hidden = true; $("hd").classList.remove("on"); $("hd").setAttribute("aria-pressed", false); if ($("lh")) $("lh").hidden = false; return; }
  if (track || busy) return; busy = true; F = hands(); rd = steady(.75); $("cam").hidden = false; $("hd").classList.add("on"); $("hd").setAttribute("aria-pressed", true); tell("Starting the camera", "The picture stays on this phone.");
  try { const t = await start($("vid"), seen, n => { if (!busy) return; if (n === "load") tell("Getting ready", "12 MB, only the first time."); if (n === "ready") tell("Show me your hand", unlocked ? "Point to talk, fist to lock." : "Your three signs, one by one."); if (n === "fail") { camera(false); toast("Hand signs don't work in this browser."); } }, 1); if (!busy) return t.stop(); track = t; draw(); }
  catch (e) { camera(false); toast(e.name === "NotAllowedError" ? "The camera is blocked. Allow it in your browser's settings." : e.name === "Load" ? "The hand tracking didn't download. Check your internet." : "I can't find a front camera."); }
}
function seen(l, r) {
  const t = performance.now() / 1000, p = l[0], id = p ? sign(p, r).id : ""; F.feed(l, r, t); F.r = r; const got = rd.feed(id, t), ok = unlocked ? TURN[id] : id;
  if (got && t - lastAt > .5) { lastAt = t; if (unlocked) { if (TURN[got]) { tell(TURN[got][1], "", 1); GO[TURN[got][0]](); } } else lockSign(got); } else if (t - lastAt > 1) { if (ok) tell(byId[id].n, unlocked ? TURN[id][1] : "Hold it", rd.part(t)); else tell(p ? "I see your hand" : "Show me your hand", unlocked ? "Point to talk, fist to lock." : "Your three signs, one by one."); }
}
const CAM = $("cam"), camHome = () => document.querySelector("header").after(CAM);   // the camera strip moves into the lock screen and back
const BO = [0, 1, 2, 3, 4, -1, 0, 5, 6, 7, 8, -1, 5, 9, 10, 11, 12, -1, 9, 13, 14, 15, 16, -1, 13, 17, 18, 19, 20, -1, 0, 17];
function draw() { raf = requestAnimationFrame(draw); const v = $("vid"), c = $("cam").querySelector("canvas"), x = c.getContext("2d"), W = 192; if (v.readyState < 2) return; const r = v.videoWidth / v.videoHeight, h = r > 1 ? W : W / r, w = h * r, X = (W - w) / 2, Y = (W - h) / 2; x.save(); x.fillStyle = "#050812"; x.fillRect(0, 0, W, W); x.globalAlpha = .6; x.translate(W, 0); x.scale(-1, 1); x.drawImage(v, X, Y, w, h); x.restore(); x.strokeStyle = "#ffb02e"; x.lineWidth = 4; x.lineCap = "round"; for (const k of F.live) { if (!k.lm) continue; x.beginPath(); let up = true; for (const i of BO) { if (i < 0) { up = true; continue; } const q = k.lm[i]; x[up ? "moveTo" : "lineTo"](X + q.x * w, Y + q.y * h); up = false; } x.stroke(); } }
$("hd").onclick = () => camera(!(track || busy));

// ---------- the lock ----------
let unlocked = false, tried = [], pin = "", wrong = 0, until = 0; const L = $("lock");
async function hash(v) { const b = new TextEncoder().encode(S.lock.salt + v); if (crypto.subtle) return [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].map(x => x.toString(16).padStart(2, "0")).join(""); let h = 5381; for (const x of b) h = (h * 33 ^ x) >>> 0; return "s" + h; }
function shut() { for (const x of document.querySelectorAll("header,main,#dock")) x.inert = true; L.hidden = false; }
function enter() { unlocked = true; wrong = 0; camHome(); L.hidden = true; L.innerHTML = ""; document.querySelectorAll("header,main,#dock").forEach(x => { x.inert = false; }); home(); }
function lock() {
  voice.hush(); if (rec) rec.abort(); unlocked = false; tried = []; pin = ""; m.innerHTML = ""; $("q").value = ""; if (!S.lock) return setup(); shut(); camHome();
  L.innerHTML = `<h2>Locked</h2><p>Show your three signs, or type your code.</p><div class="slots"><div></div><div></div><div></div></div><div id="lc"></div><button class="go" id="lh">Use my hand</button><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "Forgot", 0, "⌫"].map(n => `<button data-n="${n}"${n === "⌫" ? ' aria-label="Delete a number"' : ""}>${n}</button>`).join("")}</div>`;
  $("lc").append(CAM); $("lh").hidden = !!(track || busy); if (track) tell("Locked", "Your three signs, one by one."); $("lh").onclick = () => { $("lh").hidden = true; camera(true).then(() => { if ($("lh")) $("lh").hidden = !!(track || busy); }); };
}
function miss() { wrong++; tried = []; pin = ""; slots(); L.classList.remove("no"); void L.offsetWidth; L.classList.add("no"); if (wrong % 5 === 0) { until = Date.now() + 30000; toast("Too many tries. Wait 30 seconds."); } else toast("That isn't it."); }
const slots = (n = Math.max(tried.length, 0)) => L.querySelectorAll(".slots div").forEach((d, i) => d.classList.toggle("got", i < n)), wait = () => until > Date.now() && (toast(`Wait ${Math.ceil((until - Date.now()) / 1000)} seconds.`), true);
async function lockSign(id) { if (!S.lock || L.querySelector("#sv") || wait()) return; tried.push(id); slots(); tell("Got it", `${tried.length} of 3`, 1); if (tried.length < 3) return; const v = tried.join(" "); tried = []; if (await hash(v) === S.lock.signs) enter(); else miss(); }
L.onclick = async e => {
  const b = e.target.closest("[data-n]"); if (!b || L.querySelector("#sv")) return; const n = b.dataset.n; if (n === "Forgot") { if (confirm("Start again with a new secret? Your case files will be deleted. This can't be undone.")) { S = { cases: [], lock: null }; save(); setup(); } return; }
  if (n === "⌫") pin = pin.slice(0, -1); else { if (wait()) return; pin += n; } const p = L.querySelector("p"); p.textContent = pin ? "•".repeat(pin.length) : "Show your three signs, or type your code."; if (pin.length < 4) return; const v = pin; pin = ""; p.textContent = "Show your three signs, or type your code."; if (await hash("pin" + v) === S.lock.pin) enter(); else miss();
};
function setup(again) {
  unlocked = false; camera(false); camHome(); shut(); const pick = []; L.innerHTML = `<h2>${again ? "Change your secret" : "Choose your secret"}</h2><p>Three hand signs open the desk. Tap them in order.</p><div class="slots"><div></div><div></div><div></div></div><div class="pick">${SIGNS.filter(s => s[0] !== "down").map(([id, n]) => `<button data-p="${id}">${picture(id)}${n}</button>`).join("")}</div><h3>And a code, for when the camera can't see you</h3><input class="in" id="sp" inputmode="numeric" maxlength="4" placeholder="4 numbers" aria-label="Code, 4 numbers" autocomplete="off"><button class="go" id="sv">Save and open</button>${again ? `<button class="go l" id="sx">Keep the old one</button>` : ""}`;
  const d = () => L.querySelectorAll(".slots div").forEach((e, i) => { e.innerHTML = pick[i] ? picture(pick[i]) : ""; }); L.querySelectorAll("[data-p]").forEach(b => { b.onclick = () => { if (pick.length > 2) pick.length = 0; pick.push(b.dataset.p); d(); }; }); if (again) $("sx").onclick = enter;
  $("sv").onclick = async () => { const p = $("sp").value; if (pick.length < 3) return toast("Tap three signs first."); if (!/^\d{4}$/.test(p)) { $("sp").focus(); return toast("The code needs 4 numbers."); } S.lock = { salt: [...crypto.getRandomValues(new Uint8Array(8))].join("-") }; S.lock.signs = await hash(pick.join(" ")); S.lock.pin = await hash("pin" + p); save(); enter(); toast("Saved. Make a fist any time to lock it."); };
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { away = Date.now(); camera(false); } else if (unlocked && S.lock && Date.now() - away > 60000) lock(); }); let away = 0;   // a minute away locks it, a quick look at another page does not
 addEventListener("pagehide", () => camera(false));
if (!owner()) { document.body.innerHTML = `<main><h2>Nothing here</h2><p>This page belongs to someone else.</p></main>`; } else lock();
