// ================================================================ HOTLINE: THE LINE (single player)
// A small social game in the spirit of Scam Line: six people are locked in seven rooms on one hotel floor, and the only
// way to talk is the old phone in each room. Nobody knows who is in which room. You find out by knocking on your walls,
// by asking on the phone (people lie), or by paying the Bellhop to look. The Cleaner kills whoever is in the room he is
// sent to, so a wrong room number kills the wrong person. Other guests ring you to hire you, to trade room numbers, to
// blackmail you or to warn you. Every midnight the Cleaner does his rounds and the floor votes one guest out.
// Loaded after hotline.html's own script, so it shares its globals ($, Room, esc, mode, ...).
const HOST = { id: -1, n: "The Operator", av: "☎️", c: "#eab308", pitch: .55 };
const POOL = [["Mara", "🦊", "#f97316", 1.3], ["Viktor", "🐻", "#b45309", .6], ["Lena", "🦉", "#38bdf8", 1.15], ["Rook", "🐍", "#22c55e", .8], ["Dot", "🐱", "#ec4899", 1.5],
  ["Ziggy", "🐸", "#84cc16", 1.05], ["Bruno", "🐗", "#ef4444", .5], ["Ivy", "🦋", "#a855f7", 1.4]];
const TRAITS = ["honest", "liar", "greedy", "hothead", "coward"];
const RN = [101, 102, 103, 104, 105, 106, 107];   // 101-104 share walls along the top of the hall, 105-107 along the bottom
const NB = i => (i < 4 ? [i - 1, i + 1].filter(x => x >= 0 && x < 4) : [i - 1, i + 1].filter(x => x >= 4 && x < 7));
const HOURS = 4, BELL = 60, CLEAN = 350, MOVE = 200, ALLOW = 100, PAYOFF = 400;
const pick1 = a => a[Math.random() * a.length | 0];
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const chance = p => Math.random() < p;
const money = n => "$" + Math.round(n).toLocaleString();
const shuffled = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.random() * (k + 1) | 0; [a[k], a[j]] = [a[j], a[k]]; } return a; };
let ST = null, L = null, busy = false, FAST = false, tab = "people";
const me = () => L.P[0];
const bots = () => L.P.filter(p => p.id && p.alive);
const living = () => L.P.filter(p => p.alive);
const occupant = i => L.P.find(p => p.alive && p.room === i);
const nm = p => `<b style="color:${p.c}">${p.av} ${p.n}</b>`;
const wait = ms => new Promise(r => setTimeout(r, FAST ? 0 : ms));

// ---------------------------------------------------------------- look
const css = document.createElement("style");
css.textContent = `
#ln{position:fixed;inset:0;z-index:8;background:radial-gradient(circle at 50% 0,#2a1d12,#0b0806 70%);display:flex;flex-direction:column;align-items:center;color:#f5e9d6;font:600 14px system-ui;user-select:none;-webkit-user-select:none}
#ln[hidden],#lnCall[hidden],#lnSheet[hidden]{display:none}
#ln>*{width:min(100%,440px)}
#lnTop{display:flex;gap:6px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 10px 6px;font-weight:800;font-size:13px}
#lnTop b{background:#0008;border:1px solid #ffffff1a;border-radius:11px;padding:5px 9px;white-space:nowrap}#lnTop .sp{flex:1}
#lnTop i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ffffff30;margin-left:3px}#lnTop i.on{background:#eab308}
#lnTop button{border:0;border-radius:11px;padding:6px 10px;background:#0008;color:#fff;font:800 13px system-ui}
#lnFloor{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:0 10px}
#lnFloor .rm{position:relative;min-height:74px;border-radius:12px 12px 4px 4px;background:linear-gradient(180deg,#5b3a1f,#3d2613);border:2px solid #7a5230;padding:5px 4px;text-align:center;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;overflow:hidden}
#lnFloor .rm.low{border-radius:4px 4px 12px 12px}
#lnFloor .rm b{font:800 12px system-ui;background:#d6b36a;color:#2a1a0a;border-radius:5px;padding:0 6px}
#lnFloor .rm .who{font-size:11.5px;line-height:1.2;font-weight:700}#lnFloor .rm .who em{font-style:normal;font-size:19px;display:block;line-height:1.15}
#lnFloor .rm.me{background:linear-gradient(180deg,#14532d,#0c2e19);border-color:#22c55e}
#lnFloor .rm.dead{background:#1c1917;border-color:#44403c;color:#a8a29e}
#lnFloor .rm.unk .who{opacity:.5}
#lnFloor .rm .bd{position:absolute;right:2px;top:1px;font-size:12px}
#lnFloor .rm.hit{box-shadow:0 0 0 2px #ef4444}
#lnFloor .hall{grid-column:1/-1;height:26px;border-radius:6px;background:repeating-linear-gradient(90deg,#7f1d1d 0 22px,#991b1b 22px 44px);display:flex;align-items:center;justify-content:center;font:800 10px system-ui;letter-spacing:3px;color:#fecaca99}
#lnFloor .desk{background:linear-gradient(180deg,#1e3a5f,#12233a);border-color:#38bdf8}
#lnTabs{display:flex;gap:6px;padding:8px 10px 4px}
#lnTabs button{flex:1;border:0;border-radius:11px;padding:8px;background:#ffffff12;color:#f5e9d6;font:800 13px system-ui}#lnTabs button.on{background:#eab308;color:#221503}
#lnList{flex:1;min-height:0;overflow-y:auto;padding:2px 10px 6px;display:flex;flex-direction:column;gap:6px}
#lnList .pp{display:flex;align-items:center;gap:9px;background:#ffffff0d;border-radius:14px;padding:7px 9px;border-left:5px solid}
#lnList .pp.dd{opacity:.45}
#lnList .pp .av{font-size:26px}#lnList .pp .mid{flex:1;min-width:0}#lnList .pp small{display:block;color:#c9b99b;font-size:11.5px;font-weight:600}
#lnList .bar{height:5px;border-radius:3px;background:#ffffff1a;margin-top:3px;overflow:hidden}#lnList .bar span{display:block;height:100%}
#lnList .pp button{border:0;border-radius:50%;width:40px;height:40px;background:#22c55e;color:#fff;font-size:18px}
#lnList .ev{display:flex;gap:8px;font-size:13px;line-height:1.35;padding:5px 2px;border-bottom:1px solid #ffffff10;font-weight:500}#lnList .ev span:first-child{flex:none;width:22px;text-align:center}
#lnList .ev.nw{background:#eab30814}
#lnList .rd{font:800 11px system-ui;letter-spacing:2px;color:#eab308;padding-top:6px}
#lnBot{display:flex;gap:8px;padding:6px 10px calc(10px + env(safe-area-inset-bottom))}
#lnBot button{flex:1;border:0;border-radius:14px;padding:12px 6px;background:#eab308;color:#221503;font:800 14px system-ui}#lnBot button.s{background:#ffffff1a;color:#f5e9d6}
#lnBot button:disabled{opacity:.4}
#lnCall{position:fixed;inset:0;z-index:15;background:linear-gradient(180deg,#2a1d12,#050403);display:flex;flex-direction:column;align-items:center;padding:calc(26px + env(safe-area-inset-top)) 18px calc(18px + env(safe-area-inset-bottom));color:#fff}
#lnCall .cav{font-size:52px;width:96px;height:96px;border-radius:50%;background:#ffffff14;display:grid;place-items:center;flex:none}
#lnCall .cav.ring{animation:lnr .5s infinite alternate}@keyframes lnr{to{box-shadow:0 0 0 16px #eab30833}}
#lnCall h3{font:800 22px system-ui;margin-top:10px}#lnCall .cst{color:#c9b99b;font-size:13px;margin-top:2px}
#lnL{flex:1;min-height:0;width:min(100%,400px);margin:12px 0;display:flex;flex-direction:column;gap:7px;overflow-y:auto}
#lnL p{background:#ffffff14;border-radius:14px;padding:8px 12px;font-size:15px;line-height:1.35;align-self:flex-start;max-width:90%;animation:lnp .25s}
#lnL p.me{background:#2563eb;align-self:flex-end}#lnL p.sys{background:none;color:#eab308;align-self:center;text-align:center;font-size:13px;font-weight:700}
@keyframes lnp{from{opacity:0;transform:translateY(8px)}}
#lnB{width:min(100%,400px);display:flex;flex-wrap:wrap;gap:7px;justify-content:center}
#lnB button{flex:1 1 46%;border:0;border-radius:14px;padding:12px 8px;font:800 14px system-ui;color:#fff;background:#334155}
#lnB button.w{flex-basis:100%}#lnB button:disabled{opacity:.35}
#lnB button.round{flex:none;width:68px;height:68px;border-radius:50%;font-size:26px;margin:0 14px}
#lnSheet{position:fixed;inset:0;z-index:14;background:#000b;display:flex;align-items:flex-end;justify-content:center}
#lnSheet .bx{width:min(440px,100%);max-height:86%;overflow:auto;background:#1c130b;border:1px solid #ffffff22;border-radius:22px 22px 0 0;padding:16px 14px calc(14px + env(safe-area-inset-bottom));color:#e7d9c0}
#lnSheet h3{color:#eab308;font-size:19px}#lnSheet .sub{font-size:13px;line-height:1.4;margin:4px 0 6px;font-weight:500}
#lnSheet button.it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-radius:14px;padding:11px 12px;margin-top:7px;background:#ffffff12;color:#fff;font:700 14px system-ui}
#lnSheet button.it span:first-child{font-size:22px}#lnSheet button small{display:block;color:#c9b99b;font-weight:600;font-size:12px}#lnSheet button:disabled{opacity:.4}
#lnSheet .x{margin-top:10px;width:100%;border:0;border-radius:14px;padding:12px;background:#44403c;color:#fff;font:800 15px system-ui}
#lnToast{position:fixed;left:10px;right:10px;top:calc(50px + env(safe-area-inset-top));z-index:13;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:6px}
#lnToast div{background:#f8fafc;color:#111;border-radius:14px;padding:8px 13px;font-size:14px;font-weight:600;box-shadow:0 8px 20px #0009;animation:lnp .25s;max-width:420px}`;
document.head.appendChild(css);
const mk = id => { const d = document.createElement("div"); d.id = id; d.hidden = true; document.body.appendChild(d); return d; };
const lnEl = mk("ln"), sheetEl = mk("lnSheet"), callEl = mk("lnCall"), toastEl = mk("lnToast"); toastEl.hidden = false;
function toast(html) { const d = document.createElement("div"); d.innerHTML = html; toastEl.append(d); while (toastEl.children.length > 2) toastEl.firstChild.remove(); setTimeout(() => d.remove(), FAST ? 0 : 3600); Room.sound(880, .07, "sine", .04); }
function log(icon, html) { L.log.unshift({ icon, html, r: L.round, nw: true }); if (L.log.length > 80) L.log.pop(); }

// ---------------------------------------------------------------- a new game
function newLine() {
  const rooms = shuffled([0, 1, 2, 3, 4, 5, 6]), traits = shuffled(TRAITS), cast = shuffled(POOL).slice(0, 5);
  const P = [{ id: 0, n: "You", av: "🧍", c: "#22c55e", room: rooms[0], alive: true, know: {} }];
  cast.forEach((c, k) => P.push({ id: k + 1, n: c[0], av: c[1], c: c[2], pitch: c[3], trait: traits[k], room: rooms[k + 1], alive: true, cash: rnd(260, 560), know: {}, hate: {}, bribed: null, knocked: false, asked: false, blackmailed: false }));
  P.slice(1).forEach(b => { P.forEach(o => { if (o !== b) b.hate[o.id] = o.id ? rnd(5, 45) : rnd(22, 42); }); const rival = pick1(P.slice(1).filter(o => o !== b)); b.hate[rival.id] = rnd(62, 82); });
  L = { P, round: 1, hour: 0, cash: 300, hits: [], contracts: [], log: [], dead: {}, empty: {}, knocked: false, over: false, kills: 0, earned: 0 };
}
function setKnow(who, about, room, src) { who.know[about.id] = { room, r: src == null ? L.round : -1, src: src == null ? null : src }; }
const sure = k => k && k.r === L.round;

// ---------------------------------------------------------------- the floor
function render() {
  if (!L) return;
  const m = me(), al = living().length;
  const card = i => {
    const d = L.dead[i], mine = m.room === i, here = bots().filter(b => m.know[b.id] && m.know[b.id].room === i);
    const badge = (L.contracts.some(c => c.room === i && !c.sent) ? "🎯" : "") + (L.hits.some(h => h.by === 0 && h.room === i) ? "🔪" : "");
    let who;
    if (mine) who = `<em>🧍</em>YOU`;
    else if (here.length) who = here.slice(0, 2).map(b => `<em>${b.av}</em>${b.n} ${sure(m.know[b.id]) ? "✓" : "?"}`).join("");
    else if (d != null) who = `<em>✝</em>${L.P[d].n}`;
    else if (L.empty[i]) who = `<em>·</em>empty`;
    else who = `<em>❔</em>unknown`;
    return `<div class="rm${i > 3 ? " low" : ""}${mine ? " me" : ""}${!mine && !here.length && d != null ? " dead" : ""}${!mine && !here.length && d == null ? " unk" : ""}${badge.includes("🔪") ? " hit" : ""}" data-r="${i}"><b>${RN[i]}</b><div class="who">${who}</div>${badge ? `<span class="bd">${badge}</span>` : ""}</div>`;
  };
  const fresh = L.log.filter(e => e.nw).length;
  let list;
  if (tab === "people") list = L.P.slice(1).map(b => {
    const k = m.know[b.id], tr = Math.max(0, Math.min(100, 100 - b.hate[0]));
    const where = !b.alive ? "Dead" : k ? `Room ${RN[k.room]} ${sure(k) ? "(seen)" : k.src != null ? `(${k.src === 0 ? "your guess" : L.P[k.src].n + " says"})` : "(old)"}` : "Room unknown";
    return `<div class="pp${b.alive ? "" : " dd"}" style="border-color:${b.c}"><span class="av">${b.alive ? b.av : "✝"}</span><div class="mid">${esc(b.n)}<small>${where}${b.alive ? ` · ${tr >= 65 ? "likes you" : tr >= 40 ? "wary" : "hostile"}` : ""}</small>${b.alive ? `<div class="bar"><span style="width:${tr}%;background:${tr >= 65 ? "#22c55e" : tr >= 40 ? "#eab308" : "#ef4444"}"></span></div>` : ""}</div>${b.alive ? `<button data-c="${b.id}" aria-label="Call ${esc(b.n)}">📞</button>` : ""}</div>`; }).join("");
  else { let last = 0; list = L.log.map(e => `${e.r !== last ? `<div class="rd">ROUND ${last = e.r}</div>` : ""}<div class="ev${e.nw ? " nw" : ""}"><span>${e.icon}</span><span>${e.html}</span></div>`).join(""); }
  lnEl.innerHTML = `<div id="lnTop"><b>Round ${L.round}</b><b>🕐${Array.from({ length: HOURS }, (_, k) => `<i class="${k < L.hour ? "on" : ""}"></i>`).join("")}</b><span class="sp"></span><b>💰 ${money(L.cash)}</b><b>👥 ${al}</b><button id="lnX">✕</button></div>
    <div id="lnFloor">${[0, 1, 2, 3].map(card).join("")}<div class="hall">HALLWAY</div>${[4, 5, 6].map(card).join("")}<div class="rm low desk" data-r="desk"><b>DESK</b><div class="who"><em>🛎️</em>Front desk</div></div></div>
    <div id="lnTabs"><button data-t="people" class="${tab === "people" ? "on" : ""}">📞 Phone book</button><button data-t="log" class="${tab === "log" ? "on" : ""}">📒 What happened${fresh && tab !== "log" ? ` (${fresh})` : ""}</button></div>
    <div id="lnList">${list}</div>
    <div id="lnBot"><button class="s" id="lnKnock" ${L.knocked ? "disabled" : ""}>✊ Knock on walls</button><button id="lnWait">⏭ Wait an hour</button></div>`;
  if (tab === "log") L.log.forEach(e => e.nw = false);
  lnEl.querySelectorAll(".rm").forEach(d => d.onclick = () => d.dataset.r === "desk" ? deskTap() : roomTap(+d.dataset.r));
  lnEl.querySelectorAll("#lnTabs button").forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
  lnEl.querySelectorAll("[data-c]").forEach(b => b.onclick = () => dial(L.P[+b.dataset.c]));
  $("lnKnock").onclick = knock; $("lnWait").onclick = () => { if (!busy) spendHour(); };
  $("lnX").onclick = () => location.reload();
}
// a bottom sheet of choices; resolves with the chosen key, or null when closed
function sheet(title, sub, opts) {
  return new Promise(res => {
    sheetEl.innerHTML = `<div class="bx"><h3>${title}</h3><div class="sub">${sub || ""}</div>${opts.map(o => `<button class="it" data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span>${o[1]}</span><span style="flex:1">${o[2]}<small>${o[3] || ""}</small></span></button>`).join("")}<button class="x">Back</button></div>`;
    sheetEl.hidden = false;
    const done = v => { sheetEl.hidden = true; res(v); };
    sheetEl.querySelectorAll(".it").forEach(b => b.onclick = () => done(b.dataset.k));
    sheetEl.querySelector(".x").onclick = () => done(null);
  });
}
const pickPerson = (title, sub, list) => sheet(title, sub, list.map(b => [b.id, b.av, b.n, ""])).then(k => k == null ? null : L.P[+k]);
const pickRoom = (title, sub, skip) => sheet(title, sub, RN.map((n, i) => [i, "🚪", "Room " + n, i === me().room ? "your room" : ""]).filter(o => o[0] !== skip)).then(k => k == null ? null : +k);

// ---------------------------------------------------------------- your moves
async function roomTap(i) {
  if (busy || L.over) return;
  const m = me();
  if (i === m.room) { const k = await sheet(`Room ${RN[i]}: your room`, "You're locked in here with one old phone. Knocking on the walls tells you who's next door, but they hear you too.", [["knock", "✊", "Knock on the walls", "Free, once a round", L.knocked]]); if (k) knock(); return; }
  const c = L.contracts.find(x => x.room === i && !x.sent), sent = L.hits.some(h => h.by === 0 && h.room === i);
  const k = await sheet(`Room ${RN[i]}`, c ? `🎯 ${nm(L.P[c.from])} is paying ${money(c.pay)} for ${nm(L.P[c.target])}, who they say is in here.` : "Who's behind this door? People lie on the phone. The Bellhop doesn't.", [
    ["bell", "🛎️", "Send the Bellhop to look", `${money(BELL)} · takes an hour · tells you who's really in there`, L.cash < BELL],
    ["clean", "🔪", "Send the Cleaner at midnight", sent ? "Already booked for tonight" : c ? "Paid for by your client · takes an hour" : `${money(CLEAN)} · takes an hour · kills whoever is in there`, sent || (!c && L.cash < CLEAN)],
    ["mark", "✏️", "Write a name on this door", "Your own guess. Free."]]);
  if (k === "bell") {
    L.cash -= BELL; const o = occupant(i);
    bots().forEach(b => { const kn = m.know[b.id]; if (kn && kn.room === i && b !== o) { if (kn.src > 0) log("🤥", `${nm(L.P[kn.src])} told you ${nm(b)} was in ${RN[i]}. That was wrong.`); delete m.know[b.id]; } });
    if (o) { const old = m.know[o.id]; if (old && old.room !== i && old.src > 0) log("🤥", `${nm(L.P[old.src])} lied to you about ${nm(o)}.`); setKnow(m, o, i); delete L.empty[i]; log("🛎️", `Bellhop: ${nm(o)} is in room ${RN[i]}.`); toast(`🛎️ ${o.av} <b>${o.n}</b> is in room ${RN[i]}.`); }
    else { L.empty[i] = true; log("🛎️", `Bellhop: room ${RN[i]} is empty.`); toast(`🛎️ Room ${RN[i]} is empty.`); }
    spendHour();
  } else if (k === "clean") {
    if (c) c.sent = true; else L.cash -= CLEAN;
    L.hits.push({ by: 0, room: i }); log("🔪", `You booked the Cleaner for room ${RN[i]} at midnight.`); toast(`🔪 The Cleaner will visit room ${RN[i]} at midnight.`);
    spendHour();
  } else if (k === "mark") {
    const who = await sheet("Who do you think is in here?", "", bots().map(b => [b.id, b.av, b.n, ""]).concat([["none", "🧽", "Wipe the door", ""]]));
    if (who === "none") bots().forEach(b => { if (m.know[b.id] && m.know[b.id].room === i && !sure(m.know[b.id])) delete m.know[b.id]; });
    else if (who != null) setKnow(m, L.P[+who], i, 0);
    render();
  }
}
function knock() {
  if (busy || L.over || L.knocked) return;
  L.knocked = true; const m = me(); Room.sound(180, .08, "square", .08); setTimeout(() => Room.sound(180, .08, "square", .08), 160);
  const heard = [];
  NB(m.room).forEach(n => { const o = occupant(n); if (o) { setKnow(m, o, n); setKnow(o, m, m.room); delete L.empty[n]; heard.push(`${nm(o)} answers from ${RN[n]}`); } else { L.empty[n] = true; heard.push(`silence from ${RN[n]}`); } });
  log("✊", `You knocked: ${heard.join(", ")}. Anyone who answered knows your room now.`); toast(`✊ ${heard.join(" · ")}`); render();
}
async function deskTap() {
  if (busy || L.over) return;
  const k = await sheet("Front desk", `"Change rooms? ${money(MOVE)}, and only if it's free. I don't say who's where."<br>Everyone who knew your room will have the wrong number.`, [["move", "🧳", "Ask to change rooms", `${money(MOVE)} · takes an hour`, L.cash < MOVE]]);
  if (k !== "move") return;
  const to = await pickRoom("Which room?", "If someone is living in it, the desk says no and keeps nothing.", me().room); if (to == null) return;
  if (occupant(to)) { L.empty[to] = false; log("🛎️", `The desk says room ${RN[to]} is taken.`); toast(`🛎️ "Room ${RN[to]} is taken."`); }
  else { L.cash -= MOVE; me().room = to; L.knocked = false; delete L.empty[to]; log("🧳", `You moved to room ${RN[to]}.`); toast(`🧳 You're in room ${RN[to]} now.`); }
  spendHour();
}

// ---------------------------------------------------------------- the phone
function speak(text, pitch) { if (FAST) return; try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.pitch = pitch || 1; u.rate = 1.1; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
let skipLine = null;
function callOpen(w, status, ring) {
  callEl.innerHTML = `<div class="cav${ring ? " ring" : ""}" style="box-shadow:0 0 0 4px ${w.c}">${w.av}</div><h3>${esc(w.n)}</h3><div class="cst" id="lnSt">${status}</div><div id="lnL"></div><div id="lnB"></div>`;
  callEl.hidden = false; $("lnL").onclick = () => skipLine && skipLine();
}
function put(text, cls) { const p = document.createElement("p"); if (cls) p.className = cls; p.textContent = text; $("lnL").append(p); $("lnL").scrollTop = 1e6; }
function line(w, text) { put(text); speak(text, w.pitch); return new Promise(r => { const t = setTimeout(r, FAST ? 0 : Math.min(2600, 700 + text.length * 34)); skipLine = () => { clearTimeout(t); r(); }; }); }
const mine = text => { put(text, "me"); return wait(350); };
function ask(btns) {   // [label, key, colour, disabled]
  return new Promise(res => {
    $("lnB").innerHTML = btns.map((b, q) => `<button data-q="${q}" class="${b[4] || (btns.length % 2 && q === btns.length - 1 ? "w" : "")}" style="background:${b[2] || "#334155"}" ${b[3] ? "disabled" : ""}>${b[0]}</button>`).join("");
    $("lnB").querySelectorAll("button").forEach(b => b.onclick = () => { $("lnB").innerHTML = ""; hush(); res(btns[+b.dataset.q][1]); });
  });
}
const askRoom = (skip) => ask(RN.map((n, i) => [String(n) + (i === me().room ? " (yours)" : ""), i]).filter(b => b[1] !== skip));
const askPerson = list => ask(list.map(b => [`${b.av} ${b.n}`, b.id, b.c]).concat([["Never mind", null]]));
function callEnd() { hush(); callEl.hidden = true; skipLine = null; }
async function ringIn(w) {
  callOpen(w, "incoming call…", true);
  const t = setInterval(() => Room.sound(520, .18, "sine", .06), 900); Room.sound(520, .18, "sine", .06); if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
  const a = await ask([["📞", false, "#ef4444", false, "round"], ["📞", true, "#22c55e", false, "round"]]);
  clearInterval(t); if (!a) { callEnd(); return false; }
  callEl.querySelector(".cav").classList.remove("ring"); $("lnSt").textContent = "on the line"; return true;
}
// what a guest says when asked for a room number: [room or null, price]
function roomAnswer(b, about) {
  const truth = about === b ? b.room : b.know[about.id] ? b.know[about.id].room : null;
  if (truth == null) return [null, 0, "dunno"];
  const h = b.hate[0];
  if (about !== b && h >= 62) return [null, 0, "no"];
  if (b.trait === "liar") return [chance(.6) ? pick1([0, 1, 2, 3, 4, 5, 6].filter(x => x !== truth)) : truth, 0];
  if (b.trait === "greedy") return [truth, about === b ? 90 : 60];
  if (about === b) { if (b.trait === "honest" && h < 55) return [truth, 0]; if (b.trait === "hothead" && h < 40) return [truth, 0]; if (b.trait === "coward" && h < 30) return [truth, 0]; return [null, 0, "no"]; }
  return [truth, 0];
}
async function dial(b) {
  if (busy || L.over || !b.alive) return; busy = true;
  callOpen(b, "calling…", true); Room.sound(440, .25, "sine", .05); await wait(900);
  callEl.querySelector(".cav").classList.remove("ring"); $("lnSt").textContent = "on the line";
  if (b.hate[0] >= 85) { await line(b, pick1(["Don't call this number again.", "You. I've got nothing to say to you."])); callEnd(); busy = false; return spendHour(); }
  await line(b, pick1(b.hate[0] < 35 ? ["Hey. Good to hear a friendly voice.", "It's you. What do you need?"] : ["Who's this? ...Oh. You.", "Make it quick.", "I'm listening."]));
  for (let turn = 0; turn < 3; turn++) {
    const k = await ask([["🚪 What room are you in?", "room"], ["🔎 Where is…?", "who"], ["🗣️ I know where someone is", "tell"], ["🏠 Here's my room", "mine"], [`🗳️ Vote with me (${money(100)})`, "vote", "#334155", L.cash < 100 || living().length < 3], ["Hang up", "bye", "#ef4444"]]);
    if (k === "bye") break;
    if (k === "room" || k === "who") {
      let about = b;
      if (k === "who") { about = await askPerson(bots().filter(o => o !== b)); if (about == null) continue; about = L.P[about]; await mine(`Where's ${about.n}?`); } else await mine("What room are you in?");
      const [room, price, why] = roomAnswer(b, about);
      if (room == null) { await line(b, why === "dunno" ? pick1(["No idea. Wish I knew.", "Haven't a clue."]) : pick1(["Nice try.", "Why would I tell you that?", "Mind your own business."])); if (why === "no") b.hate[0] += 2; continue; }
      if (price) { await line(b, `That costs ${money(price)}.`); const ok = await ask([[`Pay ${money(price)}`, true, "#22c55e", L.cash < price], ["Forget it", false]]); if (!ok) continue; L.cash -= price; b.cash += price; L.earned -= 0; }
      await line(b, about === b ? `${RN[room]}. Don't spread it around.` : pick1([`${about.n}? Room ${RN[room]}.`, `${RN[room]}. That's what I heard.`]));
      setKnow(me(), about, room, b.id); log("📞", `${nm(b)} says ${about === b ? "they are" : nm(about) + " is"} in room ${RN[room]}.`);
    } else if (k === "tell") {
      const t = await askPerson(bots().filter(o => o !== b)); if (t == null) continue;
      put("Which room do you say?", "sys"); const room = await askRoom(); const about = L.P[t];
      await mine(`${about.n} is in ${RN[room]}.`);
      setKnow(b, about, room, 0); b.hate[0] = Math.max(0, b.hate[0] - 7);
      await line(b, b.hate[about.id] >= 55 ? pick1([`${RN[room]}. Good. Very good.`, "Is that so. I owe you one."]) : pick1(["Noted.", "Huh. Thanks."]));
      log("🗣️", `You told ${nm(b)} that ${nm(about)} is in room ${RN[room]}.`);
    } else if (k === "mine") {
      put("Which room do you say you're in?", "sys"); const room = await askRoom();
      await mine(`I'm in ${RN[room]}.`); setKnow(b, me(), room, 0);
      if (room === me().room) b.hate[0] = Math.max(0, b.hate[0] - 10);
      await line(b, pick1(["Good to know.", "Alright. I'll remember that.", `${RN[room]}. Got it.`]));
      log("🏠", `You told ${nm(b)} you're in room ${RN[room]}${room === me().room ? "" : " (a lie)"}.`);
    } else if (k === "vote") {
      const t = await askPerson(bots().filter(o => o !== b)); if (t == null) continue;
      L.cash -= 100; b.cash += 100; b.hate[0] = Math.max(0, b.hate[0] - 5);
      const keeps = b.trait !== "liar" || chance(.5); if (keeps) b.bribed = t;
      await mine(`${money(100)} if you vote out ${L.P[t].n} tonight.`); await line(b, pick1(["Deal.", "Easy money. Done.", "Consider it done."]));
      log("🗳️", `You paid ${nm(b)} ${money(100)} to vote out ${nm(L.P[t])}.`);
    }
  }
  callEnd(); busy = false; spendHour();
}

// ---------------------------------------------------------------- the other guests, hour by hour
function botHour(b) {
  const others = living().filter(o => o !== b);
  const marks = others.filter(t => b.know[t.id] && b.hate[t.id] >= 60).sort((x, y) => b.hate[y.id] - b.hate[x.id]);
  if (marks.length && b.cash >= CLEAN && !L.hits.some(h => h.by === b.id) && chance(b.trait === "hothead" ? .5 : b.trait === "coward" ? .15 : .3)) {
    const t = marks[0]; b.cash -= CLEAN; L.hits.push({ by: b.id, room: b.know[t.id].room, target: t.id, src: b.know[t.id].src }); return;
  }
  const r = Math.random();
  if (!b.knocked && r < .3) {
    b.knocked = true;
    NB(b.room).forEach(n => { const o = occupant(n); if (!o) return; setKnow(b, o, n); setKnow(o, b, b.room);
      if (o.id === 0) { log("✊", `Someone knocked on your wall from room ${RN[b.room]}. It was ${nm(b)}. They know you're here.`); toast(`✊ ${b.av} <b>${b.n}</b> knocked from room ${RN[b.room]}.`); } });
  } else if (r < .42 && b.cash >= BELL + 100) {   // their own Bellhop
    const t = pick1(others.filter(o => !sure(b.know[o.id]))); if (t) { b.cash -= BELL; setKnow(b, t, t.room); }
  } else if (r < .8) {   // gossip with another guest: swap a room number, and badmouth someone
    const o = pick1(bots().filter(x => x !== b)); if (!o) return;
    const ids = Object.keys(b.know).map(Number).filter(id => id !== o.id && L.P[id].alive);
    if (ids.length) { const id = pick1(ids); if (!sure(o.know[id])) o.know[id] = { room: b.trait === "liar" && chance(.5) ? rnd(0, 6) : b.know[id].room, r: -1, src: b.know[id].src === 0 ? 0 : b.id }; }
    const worst = others.filter(x => x !== o).sort((x, y) => b.hate[y.id] - b.hate[x.id])[0]; if (worst) o.hate[worst.id] = Math.min(100, o.hate[worst.id] + rnd(3, 9));
  } else { const t = pick1(others); b.hate[t.id] = Math.min(100, b.hate[t.id] + rnd(2, 6) - (t.id ? 0 : 2)); }
}
// pick what the next phone call to you is about
function nextCall() {
  const m = me(), cands = shuffled(bots().filter(b => b.hate[0] < 80));
  for (const b of cands) {
    const others = bots().filter(o => o !== b);
    const hit = L.hits.find(h => h.by !== b.id && h.by !== 0 && !h.warned);
    if (hit && b.hate[0] < 50 && b.trait !== "liar" && chance(hit.room === m.room ? .75 : .3)) { hit.warned = true; return { b, kind: "warn", room: hit.room }; }
    if (b.know[0] && b.know[0].room === m.room && !b.blackmailed && (b.trait === "greedy" || b.trait === "liar") && chance(.5)) { b.blackmailed = true; return { b, kind: "blackmail", amt: rnd(12, 18) * 10 }; }
    const foe = others.filter(t => b.know[t.id] && b.hate[t.id] >= 50 && !L.contracts.some(c => c.target === t.id)).sort((x, y) => b.hate[y.id] - b.hate[x.id])[0];
    if (foe && b.cash >= 250 && chance(.6)) return { b, kind: "hire", t: foe, room: b.know[foe.id].room, pay: Math.min(b.cash, rnd(30, 48) * 10) };
    if (!b.know[0] && !b.asked && chance(.45)) { b.asked = true; return { b, kind: "askroom" }; }
    const sell = others.filter(t => b.know[t.id] && !sure(m.know[t.id]) && !(m.know[t.id] && m.know[t.id].src === b.id));
    if (sell.length && chance(.5)) { const t = pick1(sell); return { b, kind: "sell", t, price: b.hate[0] < 30 && b.trait !== "greedy" ? 0 : rnd(5, 10) * 10 }; }
    if (L.hour >= 2 && others.length >= 2 && chance(.5)) { const t = others.sort((x, y) => b.hate[y.id] - b.hate[x.id])[0]; return { b, kind: "lobby", t }; }
  }
  return null;
}
async function takeCall(ev) {
  const b = ev.b, m = me(); busy = true;
  if (!await ringIn(b)) { if (ev.kind === "hire" || ev.kind === "lobby") b.hate[0] += 3; if (ev.kind === "blackmail") leak(b); log("📵", `You let ${nm(b)}'s call ring out.`); busy = false; return; }
  if (ev.kind === "warn") {
    await line(b, pick1(["Listen. I heard something.", "You didn't hear this from me."])); await line(b, `Somebody paid the Cleaner for room ${RN[ev.room]} tonight.`);
    if (ev.room === m.room) await line(b, "If that's you... don't be there at midnight.");
    log("⚠️", `${nm(b)} warned you: the Cleaner is booked for room ${RN[ev.room]} tonight.`); await ask([["Thanks", 1, "#22c55e"]]); b.hate[0] = Math.max(0, b.hate[0] - 3);
  } else if (ev.kind === "blackmail") {
    await line(b, `Room ${RN[m.room]}. Cosy, isn't it?`); await line(b, `${money(ev.amt)} and I forget the number. Otherwise I start making calls.`);
    const ok = await ask([[`Pay ${money(ev.amt)}`, true, "#22c55e", L.cash < ev.amt], ["No", false, "#ef4444"]]);
    if (ok) { L.cash -= ev.amt; b.cash += ev.amt; await line(b, "Pleasure doing business."); log("💸", `You paid ${nm(b)} ${money(ev.amt)} to keep your room quiet.`); if (b.trait === "liar" && chance(.4)) leak(b); }
    else { await line(b, "Your funeral."); b.hate[0] += 8; leak(b); log("😠", `You refused to pay ${nm(b)}. They're telling people your room.`); }
  } else if (ev.kind === "hire") {
    await line(b, pick1(["I've got a job for you.", "Want to earn some real money?", "This stays between us."]));
    await line(b, `${ev.t.n} is in room ${RN[ev.room]}. Send the Cleaner tonight. I cover his fee and pay you ${money(ev.pay)} when it's done.`);
    const ok = await ask([["I'll do it 🎯", true, "#22c55e"], ["Not me", false, "#ef4444"]]);
    if (ok) { L.contracts.push({ from: b.id, target: ev.t.id, room: ev.room, pay: ev.pay, sent: false }); if (!sure(m.know[ev.t.id])) setKnow(m, ev.t, ev.room, b.id); b.hate[0] = Math.max(0, b.hate[0] - 6); await line(b, "Good. Midnight."); log("🎯", `Job from ${nm(b)}: Cleaner to room ${RN[ev.room]} for ${nm(ev.t)}. Pays ${money(ev.pay)}. Tap the room to send him.`); }
    else { await line(b, "Then forget I called."); b.hate[0] += 4; }
  } else if (ev.kind === "askroom") {
    await line(b, pick1(["Quick question. Which room are you in?", "We should stick together. What's your room number?"]));
    const k = await ask([["Tell the truth", "t", "#22c55e"], ["Lie", "l", "#a855f7"], ["None of your business", "n", "#ef4444"]]);
    if (k === "n") { await line(b, "Suit yourself."); b.hate[0] += 5; }
    else { let room = m.room; if (k === "l") { put("Which room do you say?", "sys"); room = await askRoom(m.room); }
      await mine(`I'm in ${RN[room]}.`); setKnow(b, m, room, 0); if (k === "t") b.hate[0] = Math.max(0, b.hate[0] - 10);
      await line(b, pick1(["Good. I'll keep it to myself.", "Thanks. Stay safe."])); log("🏠", `You told ${nm(b)} you're in room ${RN[room]}${k === "l" ? " (a lie)" : ""}.`); }
  } else if (ev.kind === "sell") {
    const t = ev.t, [room] = [b.trait === "liar" && chance(.5) ? pick1([0, 1, 2, 3, 4, 5, 6].filter(x => x !== b.know[t.id].room)) : b.know[t.id].room];
    await line(b, ev.price ? `I know which room ${t.n} is in. ${money(ev.price)} and it's yours.` : `Between friends: I know where ${t.n} is.`);
    const ok = ev.price ? await ask([[`Pay ${money(ev.price)}`, true, "#22c55e", L.cash < ev.price], ["No thanks", false]]) : true;
    if (ok) { L.cash -= ev.price; b.cash += ev.price; await line(b, `Room ${RN[room]}.`); setKnow(m, t, room, b.id); log("📞", `${nm(b)} says ${nm(t)} is in room ${RN[room]}.`); await ask([["Hang up", 1]]); }
  } else if (ev.kind === "lobby") {
    await line(b, `Tonight's vote. I'm putting ${ev.t.n} out. Are you with me?`);
    const ok = await ask([["I'm in", true, "#22c55e"], ["No", false, "#ef4444"]]);
    if (ok) { L.promise = { to: b.id, t: ev.t.id }; b.hate[0] = Math.max(0, b.hate[0] - 5); await line(b, "Good. Don't let me down."); log("🗳️", `You promised ${nm(b)} you'd vote out ${nm(ev.t)}.`); }
    else { await line(b, "I'll remember that."); b.hate[0] += 4; }
  }
  callEnd(); busy = false;
}
// a guest starts telling the others which room you're in
function leak(b) { bots().filter(o => o !== b).forEach(o => { if (chance(.6)) o.know[0] = { room: b.know[0].room, r: -1, src: b.id }; }); }
async function spendHour() {
  if (L.over) return; busy = true;
  L.hour++; shuffled(bots()).forEach(botHour); render();
  if (L.hour < HOURS || chance(.5)) { const ev = chance(.75) ? nextCall() : null; if (ev) { await wait(500); await takeCall(ev); busy = true; } }
  if (L.hour >= HOURS) await night();
  busy = false; if (!L.over) render();
}

// ---------------------------------------------------------------- midnight: the Cleaner's rounds, then the vote
function die(p, how) {
  p.alive = false; L.dead[p.room] = p.id; L.P.forEach(o => { if (o.know) delete o.know[p.id]; }); delete L.empty[p.room];
  L.contracts = L.contracts.filter(c => c.from !== p.id || c.sent);
  log(how === "vote" ? "🗳️" : "🔪", how === "vote" ? `${nm(p)} was voted out. Room ${RN[p.room]} went dark.` : `${nm(p)} was found dead in room ${RN[p.room]}.`);
}
async function night() {
  const m = me();
  callOpen(HOST, "midnight"); Room.sound(220, .6, "sine", .06);
  await line(HOST, pick1(["Midnight. Stay in your rooms.", "Midnight on the line. Doors are opening."]));
  if (!L.hits.length) await line(HOST, "The Cleaner had a quiet night.");
  for (const h of L.hits) {
    const o = occupant(h.room), by = L.P[h.by], c = h.by === 0 ? L.contracts.find(x => x.room === h.room && x.sent && !x.done) : null;
    const fooled = () => { if (h.by > 0 && h.src === 0 && by.alive) { by.hate[0] = Math.min(100, by.hate[0] + 35); log("😠", `${nm(by)} acted on a room number you gave them, and it was wrong.`); } };
    if (!by.alive && h.by !== 0) continue;
    if (!o) { put(`🔪 Room ${RN[h.room]}`, "sys"); await line(HOST, `The Cleaner opened room ${RN[h.room]}. Nobody home.`); L.empty[h.room] = true; log("🔪", `The Cleaner found room ${RN[h.room]} empty.`); fooled(); if (c) { c.done = true; log("🎯", `No body, no pay from ${nm(L.P[c.from])}.`); } continue; }
    if (o.id === h.by) { await line(HOST, `Room ${RN[h.room]}: someone booked the Cleaner for their own room. He kept the money and left.`); continue; }
    if (o.id === 0) {
      put(`🔪 Room ${RN[h.room]}`, "sys"); Room.sound(120, .5, "sawtooth", .07); if (navigator.vibrate) navigator.vibrate(300);
      await line(HOST, "Footsteps. They stop outside YOUR door.");
      const k = await ask([["🛁 Hide and hold your breath", "hide", "#a855f7"], [`💵 Slide ${money(PAYOFF)} under the door`, "pay", "#22c55e", L.cash < PAYOFF]]);
      if (k === "pay") { L.cash -= PAYOFF; await line(HOST, "The money disappears. So do the footsteps."); }
      else if (chance(.45)) await line(HOST, "The door opens. A long minute. Then it closes again.");
      else { await line(HOST, "He found you."); log("💀", `The Cleaner found you. ${nm(by)} paid for it.`); return finish(false, `The Cleaner came to room ${RN[h.room]}. ${by.n} knew your room and paid for it.`); }
      log("😰", `The Cleaner came for you and left. ${nm(by)} sent him.`); by.hate[0] = Math.max(by.hate[0], 70); continue;
    }
    if (o.trait === "coward" && chance(.3)) { put(`🔪 Room ${RN[h.room]}`, "sys"); await line(HOST, `Room ${RN[h.room]} looked empty. Somebody was under the bed.`); if (h.by === 0) setKnow(m, o, h.room); continue; }
    put(`🔪 Room ${RN[h.room]}`, "sys"); Room.sound(140, .35, "sawtooth", .07);
    await line(HOST, `Room ${RN[h.room]}. ${o.n} won't be answering the phone again.`); die(o);
    if (h.by === 0) { L.kills++;
      if (c) { c.done = true; const boss = L.P[c.from];
        if (o.id !== c.target) log("🎯", `That wasn't ${nm(L.P[c.target])}. ${nm(boss)} gave you a bad room number and isn't paying.`);
        else if (!boss.alive) log("🎯", `${nm(boss)} is dead. Nobody is paying for that job.`);
        else if (boss.trait === "liar" && chance(.35)) log("🤥", `${nm(boss)} never paid you for the job.`);
        else { const pay = Math.min(c.pay, boss.cash); boss.cash -= pay; L.cash += pay; L.earned += pay; log("💵", `${nm(boss)} paid you ${money(pay)} for the job.`); put(`💵 +${money(pay)}`, "sys"); } }
    } else if (h.target !== o.id) fooled();
  }
  L.contracts.filter(c => !c.sent).forEach(c => { const boss = L.P[c.from]; if (boss.alive) { boss.hate[0] = Math.min(100, boss.hate[0] + 10); log("🎯", `You never sent the Cleaner for ${nm(boss)}'s job. They're not happy.`); } });
  if (!bots().length) return finish(true);
  // the vote
  if (living().length >= 3) {
    await line(HOST, "Now the vote. One guest leaves the line tonight. Who?");
    const v = await ask(bots().map(b => [`${b.av} ${b.n}`, b.id, b.c]).concat([["Nobody", null]]));
    const tally = {}, add = id => tally[id] = (tally[id] || 0) + 1; if (v != null) add(v);
    if (L.promise && L.P[L.promise.to].alive && L.P[L.promise.t].alive && v !== L.promise.t) { L.P[L.promise.to].hate[0] += 18; log("😠", `You broke your vote promise to ${nm(L.P[L.promise.to])}.`); }
    bots().forEach(b => { const opts = living().filter(o => o !== b); let t = b.bribed != null && L.P[b.bribed].alive && b.bribed !== b.id ? L.P[b.bribed] : opts.filter(o => o.id || b.hate[0] >= 55 || opts.length < 2).sort((x, y) => b.hate[y.id] + Math.random() * 12 - (b.hate[x.id] + Math.random() * 12))[0]; add(t.id); if (v != null && t.id === v) b.hate[0] = Math.max(0, b.hate[0] - 4); if (v === b.id) b.hate[0] += 12; });
    const rows = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    put("🗳️ " + rows.map(([id, n]) => `${L.P[id].n} ${n}`).join(" · "), "sys"); log("🗳️", "Votes: " + rows.map(([id, n]) => `${L.P[id].id ? nm(L.P[id]) : "<b>You</b>"} ${n}`).join(", "));
    if (rows.length > 1 && rows[0][1] === rows[1][1]) await line(HOST, "A tie. Everyone lives. For now.");
    else { const out = L.P[rows[0][0]];
      if (out.id === 0) { await line(HOST, "The floor has spoken. Your line is dead."); return finish(false, "The other guests voted you out. Make friends, or pay for votes, before midnight."); }
      await line(HOST, `${out.n}, room ${RN[out.room]}. Your line is dead.`); die(out, "vote"); }
    if (!bots().length) return finish(true);
  }
  // morning
  L.round++; L.hour = 0; L.hits = []; L.contracts = []; L.knocked = false; L.empty = {}; L.promise = null; L.cash += ALLOW;
  bots().forEach(b => { b.cash += ALLOW; b.bribed = null; b.knocked = false; b.asked = false; b.hate[0] = Math.min(100, b.hate[0] + 3);
    if (b.trait === "coward" && chance(.4)) { const free = [0, 1, 2, 3, 4, 5, 6].filter(i => !occupant(i)); if (free.length) b.room = pick1(free); } });
  if (bots().length === 1) { const b = bots()[0]; b.hate[0] = Math.max(b.hate[0], 75);
    await line(HOST, `Two left. ${b.n} is on the ${b.room < 4 ? "101 to 104" : "105 to 107"} side of the hall. They got the same tip about you.`); log("☎️", `Final two. The Operator says ${nm(b)} is on the ${b.room < 4 ? "101–104" : "105–107"} side.`);
    L.duel = (L.duel || 0) + 1; L.cash += 150; b.cash += 150;
    if (L.duel >= 3) { setKnow(b, m, m.room); setKnow(m, b, b.room); await line(HOST, `This has gone on long enough. ${b.n} is in room ${RN[b.room]}. And they know you're in ${RN[m.room]}.`); log("☎️", `The Operator gave away both rooms: ${nm(b)} is in ${RN[b.room]}.`); }
    else if (!b.know[0] && chance(.45)) setKnow(b, m, m.room); }
  else await line(HOST, `Round ${L.round}. ${living().length} of you left. Here's ${money(ALLOW)} for your trouble.`);
  await ask([["Back to my room", 1, "#eab308"]]); callEnd();
}
function finish(win, why) {
  L.over = true; callEnd(); render(); Room.sound(win ? 900 : 200, .5, "triangle", .07);
  const sub = win ? `Only one walks out, and it's you. ${L.round} round${L.round === 1 ? "" : "s"}, ${money(L.cash)} in your pocket, ${L.kills} Cleaner job${L.kills === 1 ? "" : "s"}.` : why;
  try { const best = +localStorage.getItem("drex-line-wins") || 0; if (win) localStorage.setItem("drex-line-wins", best + 1); } catch (e) {}
  setTimeout(() => Room.result(win ? "Last one on the line" : "Line dead", sub, startLine), FAST ? 0 : 900);
}

// ---------------------------------------------------------------- start
async function startLine() {
  mode = "line"; Room.hide(); newLine(); tab = "people"; busy = true; lnEl.hidden = false; render();
  let seen = false; try { seen = !!localStorage.getItem("drex-line-seen"); localStorage.setItem("drex-line-seen", "1"); } catch (e) {}
  if (await ringIn(HOST)) {
    const m = me();
    await line(HOST, `Welcome to the line. You're in room ${RN[m.room]}.`);
    if (!seen) { await line(HOST, "Seven rooms, six guests. Nobody knows who is behind which door.");
      await line(HOST, "Knock on your walls, ask on the phone, or pay the Bellhop to look. People lie. The Bellhop doesn't.");
      await line(HOST, "The Cleaner kills whoever is in the room you send him to. Guests will pay you to send him.");
      await line(HOST, "Every midnight he does his rounds, then you all vote someone out."); }
    await line(HOST, "Only one of you walks out. Keep your room number to yourself.");
    await ask([["Hang up", 1, "#eab308"]]); callEnd();
  }
  log("☎️", `You're in room ${RN[me().room]}. Tap a room, the desk, or someone in your phone book.`);
  busy = false; render();
}
function showMap() { startLine(); }   // hotline.html's menu calls this
// the board game's old story hooks in hotline.html aren't used by this mode
function storyEnd() {} function storyText() {} function storyTap() { return false; } function drawStory() {} function phone() {} function msg() {}
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "The Line (single player)") b.textContent = "The Line (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
