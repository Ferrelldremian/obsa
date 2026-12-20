// ================================================================ HOTLINE: STORY (single player)
// A Risk-style city split between four gangs. Take it one territory at a time, all the way to the Vault.
// To hit a territory you first run there through the streets with the gang hunting you (payphones and cash on the way),
// then raid the room blind, texting and calling your crew for intel. Between jobs the gang bosses call you with deals.
// Loaded after hotline.html's own script, so it shares its globals (S, KINDS, paths, doMove, Room, ...).
const GANGS = {
  you: { n: "Your crew", c: "#22c55e" },
  rats: { n: "Dock Rats", boss: "Rat King", av: "🐀", c: "#3b82f6", t: 0, pitch: .7 },
  chop: { n: "Chop Kings", boss: "Big Wrench", av: "🔧", c: "#f97316", t: 1, pitch: .6 },
  lucky: { n: "Lucky Seven", boss: "Madame Seven", av: "🎰", c: "#a855f7", t: 2, pitch: 1.3 },
  synd: { n: "The Syndicate", boss: "Mr. Grey", av: "🏢", c: "#ef4444", t: 3, pitch: .9 },
  vault: { n: "The Vault", c: "#eab308", t: 4 },
};
const TERR = [
  { n: "Safehouse", g: "you", x: 150, y: 398 },
  { n: "Pier 9", g: "rats", x: 92, y: 372 }, { n: "Fish Market", g: "rats", x: 210, y: 374 }, { n: "Crane Yard", g: "rats", x: 262, y: 318, m: "lock" },
  { n: "Customs Shed", g: "rats", x: 152, y: 332, m: "jam" }, { n: "Lighthouse", g: "rats", x: 38, y: 318 },
  { n: "Loading Bay", g: "chop", x: 72, y: 268 }, { n: "Chop Shop", g: "chop", x: 150, y: 278 }, { n: "Cold Storage", g: "chop", x: 236, y: 262, m: "traps" },
  { n: "Pallet Maze", g: "chop", x: 108, y: 222, m: "lock" }, { n: "Scrapyard", g: "chop", x: 198, y: 220 },
  { n: "Back Alley", g: "lucky", x: 40, y: 182 }, { n: "Kitchen", g: "lucky", x: 145, y: 176 }, { n: "Card Room", g: "lucky", x: 252, y: 178, m: "jam" },
  { n: "Security Office", g: "lucky", x: 94, y: 138, m: "bat" }, { n: "High Rollers", g: "lucky", x: 204, y: 132, m: "lock" },
  { n: "Tower Lobby", g: "synd", x: 150, y: 98 }, { n: "Server Floor", g: "synd", x: 66, y: 80, m: "traps" }, { n: "Penthouse", g: "synd", x: 236, y: 78, m: "jam" },
  { n: "Helipad", g: "synd", x: 280, y: 132 },
  { n: "The Vault", g: "vault", x: 150, y: 34, m: "lock" },
];
const FERRY = [[5, 11], [3, 13]];   // boat routes across the water, like Risk's sea lines
const VAULT = TERR.length - 1;
const MODS = { jam: ["📵 Jammed", "Calls don't work in here. Texts only."], traps: ["💣 Booby-trapped", "Two extra traps."], lock: ["🚨 Lockdown", "One extra guard."], bat: ["🪫 Low battery", "Every contact has one less use."] };
const CONTACTS = {
  fixer: { n: "The Fixer", av: "🎩", job: "Runs the job", kind: "none", uses: 0, from: 0 },
  dee: { n: "Dee", av: "👀", job: "Lookout on the roof · text her", kind: "text", uses: 3, from: 0, act: "📍 Is this square safe?", pitch: 1.35 },
  mika: { n: "Mika", av: "💻", job: "Hacker in the cameras · call her", kind: "call", uses: 1, from: 0, act: "📞 Count the guards", pitch: 1.1 },
  jax: { n: "Jax", av: "🕶️", job: "Inside man · text him", kind: "text", uses: 2, from: 1, act: "🕶️ Where's a guard?", pitch: .75 },
  nova: { n: "Nova", av: "🛰️", job: "Drone pilot · call her", kind: "call", uses: 1, from: 2, act: "📞 Drone scan", pitch: 1.2 },
};
const HELLO = { dee: ["I'm in position. Ask me about any square.", "Eyes on. Which square?", "Roof's cold. Hurry up and ask."], mika: ["Cameras are mine. Call when you want the count.", "I'm in. One call, they'll trace me after that."],
  jax: ["Hey, it's Jax. I know where they stand. Text me.", "Shift just started. I can point out guards."], nova: ["Drone is up. Call me and pick a spot.", "Battery's full. Make the scan count."] };
const SHOP = [
  { id: "texts", n: "Burner phone", d: "+2 texts to Dee on your next raid", p: 150, av: "📱" },
  { id: "calls", n: "Hacker favour", d: "+1 call to Mika on your next raid", p: 200, av: "💻" },
  { id: "armour", n: "Body armour", d: "Shrug off one hit on your next run", p: 250, av: "🦺" },
  { id: "disguise", n: "Disguise", d: "Gangs spot you from closer on your next run", p: 120, av: "🥸" },
];
const SKEY = "drex-hotline-city";
const pick1 = a => a[Math.random() * a.length | 0];
const money = n => "$" + n.toLocaleString();
let ST = null, G = null;
function freshGame() { return { own: TERR.map(t => t.g), cash: 200, truce: {}, hostile: {}, anger: {}, contracts: [], kit: {}, intro: false, won: false, jobs: 0 }; }
function loadCity() { try { const v = JSON.parse(localStorage.getItem(SKEY)); if (v && v.own && v.own.length === TERR.length) return Object.assign(freshGame(), v); } catch (e) {} return freshGame(); }
function saveCity() { try { localStorage.setItem(SKEY, JSON.stringify(G)); } catch (e) {} }
G = loadCity();

// ---------------------------------------------------------------- the territories: Voronoi cells inside the coastline
const LAND = Array.from({ length: 28 }, (_, k) => { const a = k / 28 * Math.PI * 2; return [150 + Math.cos(a) * 150, 215 + Math.sin(a) * 214]; });
function clip(poly, a, b) {   // keep the half of poly closer to site a than to site b
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = b.x - a.x, ny = b.y - a.y, side = p => (p[0] - mx) * nx + (p[1] - my) * ny, out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
    if (sp <= 0) out.push(p);
    if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  }
  return out;
}
const CELLS = TERR.map((a, i) => TERR.reduce((poly, b, j) => j === i ? poly : clip(poly, a, b), LAND));
const ADJ = TERR.map(() => new Set());
TERR.forEach((a, i) => TERR.forEach((b, j) => {
  if (j <= i) return;
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = b.x - a.x, ny = b.y - a.y, len = Math.hypot(nx, ny);
  const on = CELLS[i].filter(p => Math.abs((p[0] - mx) * nx + (p[1] - my) * ny) / len < .05);
  if (on.length >= 2 && Math.hypot(on[0][0] - on[1][0], on[0][1] - on[1][1]) > 6) { ADJ[i].add(j); ADJ[j].add(i); }
}));
FERRY.forEach(([a, b]) => { ADJ[a].add(b); ADJ[b].add(a); });
const mine = i => G.own[i] === "you";
const canHit = i => !mine(i) && [...ADJ[i]].some(mine) && (i !== VAULT || true);
const tierOf = i => GANGS[TERR[i].g].t;
const guardsOf = i => 3 + tierOf(i) + (TERR[i].m === "lock" ? 1 : 0) + (G.hostile[G.own[i]] ? 1 : 0);
const trapsOf = i => [2, 2, 3, 3, 4][tierOf(i)] + (TERR[i].m === "traps" ? 2 : 0);
const alive_ = g => G.own.includes(g);

// ---------------------------------------------------------------- styles and overlays
const css = document.createElement("style");
css.textContent = `
#map{position:fixed;inset:0;z-index:8;background:#06131f;display:flex;flex-direction:column}
#map[hidden],#run[hidden],#callUI[hidden],#shop[hidden]{display:none}
#mapTop{display:flex;gap:8px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:#06131fee;z-index:2;font-weight:800}
#mapTop .t{flex:1;color:#34d399;font-size:17px}#mapTop b{background:#0008;border:1px solid #ffffff22;border-radius:12px;padding:5px 10px;font-size:14px}
#mapTop button,#brief button,.mbtn{border:0;border-radius:12px;padding:7px 11px;background:#ffffff1a;color:#fff;font-weight:800;font-size:13px;cursor:pointer}
#scroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}
#scroll svg{display:block}
.terr{cursor:pointer;transition:filter .2s}.terr.sel{filter:brightness(1.35)}
#brief{position:relative;margin:0 8px calc(8px + env(safe-area-inset-bottom));background:#0b1220f2;border:1px solid #ffffff22;border-radius:16px;padding:10px 12px;font-size:13px;color:#cbd5e1;min-height:92px}
#brief h3{color:#fff;font-size:17px;margin-bottom:2px}#brief .go{background:#ef4444;color:#fff;font-size:15px;padding:10px 16px;margin-top:6px}
#brief .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#ctabs{display:flex;gap:6px;padding:6px 8px 4px;overflow-x:auto;scrollbar-width:none}#ctabs::-webkit-scrollbar{display:none}
.ct{flex:none;position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;border:0;background:#16203a;color:#cbd5e1;border-radius:12px;padding:4px 8px;font:700 10px system-ui;cursor:pointer;min-width:50px}
.ct span{font-size:19px}.ct.on{background:#2563eb;color:#fff}.ct em{position:absolute;top:-3px;right:-3px;background:#ef4444;color:#fff;border-radius:9px;font:800 10px system-ui;padding:1px 5px;font-style:normal}
.ct small{font-size:9px;color:#fde047}
#th p.typing{color:#8aa0b8;font-style:italic}
#b div.pk{box-shadow:inset 0 0 0 3px #60a5fa;animation:pkk .6s infinite alternate}@keyframes pkk{to{box-shadow:inset 0 0 0 3px #60a5fa55}}
#b .kn{position:absolute;inset:0;display:grid;place-items:center;border-radius:9px;font-size:.6em;pointer-events:none}
#b .kn.safe{background:#22c55e33;color:#86efac}#b .kn.near{background:#f59e0b33;color:#fcd34d}#b .kn.guard{background:#ef444433}#b .kn.trap{background:#ef444433}
#rows span em,#cols span em{display:inline-block;min-width:14px;border-radius:7px;background:#ef4444;color:#fff;font-style:normal;font-size:10px;margin-left:1px}
#rows span em.z,#cols span em.z{background:#22c55e}
#callUI{position:fixed;inset:0;z-index:30;background:linear-gradient(180deg,#0f2a22,#04070c);display:flex;flex-direction:column;align-items:center;padding:calc(40px + env(safe-area-inset-top)) 20px calc(30px + env(safe-area-inset-bottom));color:#fff}
#callUI .cav{font-size:64px;width:120px;height:120px;border-radius:50%;background:#ffffff14;display:grid;place-items:center;margin-top:16px}
#callUI .cav.ring{animation:ring .5s infinite alternate}@keyframes ring{to{box-shadow:0 0 0 18px #34d39922}}
#callUI h3{font:800 26px system-ui;margin-top:14px;text-align:center}#callUI .cst{color:#8aa0b8;margin-top:4px;text-align:center}
#callUI .clines{flex:1;width:min(100%,380px);margin-top:18px;display:flex;flex-direction:column;gap:8px;overflow:auto}
#callUI .clines p{background:#ffffff12;border-radius:14px;padding:9px 12px;font-size:15px;line-height:1.35;animation:cl .3s}@keyframes cl{from{opacity:0;transform:translateY(8px)}}
#callUI .cbtns{display:flex;gap:16px;justify-content:center;width:min(100%,380px)}
#callUI .round{border:0;width:70px;height:70px;border-radius:50%;color:#fff;font-size:28px;cursor:pointer;box-shadow:0 8px 20px #0008}
#callUI .deal{flex:1;border:0;border-radius:16px;padding:14px;font-weight:800;font-size:16px;cursor:pointer}
#run{position:fixed;inset:0;z-index:20;background:#000;touch-action:none}
#run canvas{display:block;width:100%;height:100%}
#runHud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:calc(8px + env(safe-area-inset-top)) 10px 0;pointer-events:none;font-weight:800;text-shadow:0 2px 4px #000}
#runHud b{background:#000a;border-radius:12px;padding:6px 10px;font-size:14px}
#booth{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#000a;padding:20px}
#booth[hidden]{display:none}
#booth .bx,#shop .bx{width:min(360px,100%);background:#0b1220;border:1px solid #ffffff22;border-radius:20px;padding:16px;color:#cbd5e1;font-size:14px}
#booth h3,#shop h3{color:#fde047;font-size:20px;margin-bottom:4px}
#booth button,#shop button.it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-radius:14px;padding:11px 12px;margin-top:8px;background:#16203a;color:#fff;font:700 14px system-ui;cursor:pointer}
#booth button small,#shop button small{display:block;color:#94a3b8;font-weight:600;font-size:12px}
#booth button:disabled,#shop button:disabled{opacity:.4}
#shop{position:fixed;inset:0;z-index:25;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
#shop .x{margin-top:10px;width:100%;border:0;border-radius:14px;padding:11px;background:#334155;color:#fff;font-weight:800}`;
document.head.appendChild(css);
const el = (id, parent = document.body) => { const d = document.createElement("div"); d.id = id; d.hidden = true; parent.appendChild(d); return d; };
const mapEl = el("map"), callEl = el("callUI"), runEl = el("run"), shopEl = el("shop");
const ctabs = document.createElement("div"); ctabs.id = "ctabs"; ctabs.hidden = true; $("ph").after(ctabs);

// ---------------------------------------------------------------- the map
let mapSel = null, mapSized = false;
function mapSVG() {
  const terr = TERR.map((t, i) => {
    const c = GANGS[G.own[i]].c, pts = CELLS[i].map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    return `<polygon class="terr${i === mapSel ? " sel" : ""}" data-i="${i}" points="${pts}" fill="${c}" fill-opacity="${mine(i) ? .78 : .55}" stroke="#06131f" stroke-width="2.2" stroke-linejoin="round"/>`;
  }).join("");
  // Risk-style arrows from your land to the territory you picked
  const arrows = mapSel != null && canHit(mapSel) ? [...ADJ[mapSel]].filter(mine).map(j => {
    const a = TERR[j], b = TERR[mapSel], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    return `<line x1="${a.x + ux * 10}" y1="${a.y + uy * 10}" x2="${b.x - ux * 13}" y2="${b.y - uy * 13}" stroke="#fff" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#ah)" opacity=".9"><animate attributeName="stroke-dashoffset" from="16" to="0" dur=".8s" repeatCount="indefinite"/></line>`; }).join("") : "";
  const ferries = FERRY.map(([a, b]) => { const A = TERR[a], Bt = TERR[b], mx = (A.x + Bt.x) / 2, my = (A.y + Bt.y) / 2, ox = mx < 150 ? -46 : 46;
    return `<path d="M${A.x},${A.y} Q${mx + ox},${my} ${Bt.x},${Bt.y}" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 3" opacity=".7"/><text x="${mx + ox * .62}" y="${my}" font-size="8" text-anchor="middle">⛴️</text>`; }).join("");
  const labels = TERR.map((t, i) => {
    const g = GANGS[G.own[i]], army = mine(i) ? "♞" : guardsOf(i), hit = canHit(i);
    return `<g pointer-events="none"><circle cx="${t.x}" cy="${t.y}" r="8.5" fill="#06131f" stroke="${hit ? "#fff" : g.c}" stroke-width="${hit ? 2 : 1.4}">${hit ? `<animate attributeName="r" values="8.5;10;8.5" dur="1.4s" repeatCount="indefinite"/>` : ""}</circle>
      <text x="${t.x}" y="${t.y + 3.4}" font-size="${mine(i) ? 10 : 9.5}" font-weight="900" text-anchor="middle" fill="${mine(i) ? "#86efac" : "#fff"}">${i === VAULT && !mine(i) ? "💰" : army}</text>
      <text x="${t.x}" y="${t.y + 19}" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" stroke="#06131f" stroke-width="2.2" paint-order="stroke">${t.n}</text>
      ${G.truce[G.own[i]] > 0 && !mine(i) ? `<text x="${t.x + 11}" y="${t.y - 6}" font-size="8">🤝</text>` : G.hostile[G.own[i]] && !mine(i) ? `<text x="${t.x + 11}" y="${t.y - 6}" font-size="8">💢</text>` : ""}
      ${G.contracts.some(c => c.t === i) ? `<text x="${t.x - 18}" y="${t.y - 6}" font-size="8">🎯</text>` : ""}</g>`;
  }).join("");
  const coast = LAND.map(p => p.join(",")).join(" ");
  return `<svg viewBox="-28 -24 356 470" width="100%" height="100%">
    <defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="11"/></filter>
    <pattern id="wave" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 8q5.5-5 11 0t11 0" fill="none" stroke="#1e3a5f" stroke-width="1"/></pattern>
    <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fff"/></marker></defs>
    <rect x="-28" y="-24" width="356" height="470" fill="#0b2239"/><rect x="-28" y="-24" width="356" height="470" fill="url(#wave)"/>
    <g filter="url(#wob)"><polygon points="${coast}" fill="#d6c7a1" stroke="#d6c7a1" stroke-width="10" stroke-linejoin="round"/><polygon points="${coast}" fill="#2a2f25"/>${terr}</g>
    ${ferries}${arrows}${labels}
    <text x="150" y="438" font-size="9" text-anchor="middle" fill="#7dd3fc" opacity=".8" font-weight="800">THE HARBOUR</text></svg>`;
}
function showMap(keepScroll) {
  mode = "story"; ST = null; over = true; Room.hide(); runEl.hidden = true; ctabs.hidden = true;
  const sc = $("scroll"), keep = keepScroll && sc ? [sc.scrollLeft, sc.scrollTop] : null;
  const held = G.own.filter(g => g === "you").length;
  mapEl.innerHTML = `<div id="mapTop"><span class="t">📱 The City</span><b>💵 ${money(G.cash)}</b><b>♞ ${held}/${TERR.length}</b><button id="mShop">🛒</button><button id="mBack">✕</button></div>
    <div id="scroll"><div id="world">${mapSVG()}</div></div><div id="brief"></div>`;
  mapEl.hidden = false;
  const w = $("world"), W = Math.max(innerWidth * 1.7, 600); w.style.width = W + "px"; w.style.height = W * 470 / 356 + "px";
  const s2 = $("scroll");
  if (keep) { s2.scrollLeft = keep[0]; s2.scrollTop = keep[1]; }
  else { const f = TERR[mapSel != null ? mapSel : 0]; s2.scrollLeft = (f.x + 28) / 356 * W - s2.clientWidth / 2; s2.scrollTop = (f.y + 24) / 470 * (W * 470 / 356) - s2.clientHeight / 2; }
  mapEl.querySelectorAll(".terr").forEach(p => p.onclick = () => { mapSel = +p.dataset.i; Room.sound(520, .04); showMap(true); });
  $("mBack").onclick = () => location.reload();
  $("mShop").onclick = openShop;
  brief();
  if (!G.intro) { G.intro = true; saveCity(); setTimeout(() => incoming(introCall()), 500); }
  else if (pendingCalls.length) setTimeout(() => incoming(pendingCalls.shift()), 700);
}
function brief() {
  const b = $("brief");
  if (G.won) { b.innerHTML = `<h3>💰 You cracked the Vault</h3>The city is yours. <div class="row"><button class="mbtn" id="bNew">Start a new city</button></div>`; $("bNew").onclick = newCity; return; }
  if (mapSel == null) { b.innerHTML = `<h3>Pick a territory</h3>Tap a territory that borders yours (white ring) to plan a hit. Gangs will call you with deals. Make it to <b style="color:#fde047">The Vault</b> at the top.<div class="row" style="margin-top:6px"><button class="mbtn" id="bNew">New city</button></div>`; $("bNew").onclick = () => confirm("Start over? You lose all your territory and cash.") && newCity(); return; }
  const t = TERR[mapSel], g = GANGS[G.own[mapSel]], hit = canHit(mapSel);
  const crew = Object.keys(CONTACTS).filter(k => k !== "fixer" && CONTACTS[k].from <= tierOf(mapSel)).map(k => CONTACTS[k].av).join(" ");
  const con = G.contracts.find(c => c.t === mapSel), pay = 100 + tierOf(mapSel) * 80;
  b.innerHTML = `<h3>${t.n} <small style="color:${g.c};font-size:12px">${g.av || ""} ${g.n}</small></h3>` + (mine(mapSel) ? `Your territory. ${mapSel === 0 ? "Home sweet home." : "The gang wants it back."}` :
    `👹 ${guardsOf(mapSel)} guards · 💣 ${trapsOf(mapSel)} traps${t.m ? ` · <b style="color:#fca5a5">${MODS[t.m][0]}</b>` : ""}<br>Pays ${money(pay)}${con ? ` + <b style="color:#fde047">${money(con.pay)} 🎯 from ${GANGS[con.from].boss}</b>` : ""} · Crew ${crew}
    ${G.truce[G.own[mapSel]] > 0 ? `<br><b style="color:#fde047">🤝 You have a deal with ${g.n} (${G.truce[G.own[mapSel]]} jobs left). Hitting them breaks it.</b>` : ""}${G.hostile[G.own[mapSel]] ? `<br><b style="color:#f87171">💢 ${g.n} are after you: more guards and hunters.</b>` : ""}
    <div class="row">${hit ? `<button class="mbtn go" id="bGo">🏃 Run there and raid</button>` : `<span style="color:#64748b;margin-top:6px">🔒 Take a territory next to it first.</span>`}</div>`);
  const go = $("bGo"); if (go) go.onclick = () => {
    const gg = G.own[mapSel];
    if (G.truce[gg] > 0 && !confirm(`You took ${GANGS[gg].boss}'s money to leave ${GANGS[gg].n} alone. Hit them anyway? They'll come after you.`)) return;
    if (G.truce[gg] > 0) { G.truce[gg] = 0; G.hostile[gg] = true; pendingCalls.push({ g: gg, kind: "betray" }); saveCity(); }
    startRun(mapSel);
  };
}
function newCity() { G = freshGame(); G.intro = true; mapSel = null; pendingCalls.length = 0; saveCity(); showMap(); }

// ---------------------------------------------------------------- the black market
function openShop() {
  shopEl.innerHTML = `<div class="bx"><h3>🛒 Black market</h3>You have <b style="color:#86efac">${money(G.cash)}</b>. Items are used on your next job.
    ${SHOP.map(it => `<button class="it" data-id="${it.id}" ${G.cash < it.p ? "disabled" : ""}><span style="font-size:24px">${it.av}</span><span style="flex:1">${it.n} · ${money(it.p)}<small>${it.d}${G.kit[it.id] ? ` · you have ${G.kit[it.id]}` : ""}</small></span></button>`).join("")}
    <button class="x" id="shX">Close</button></div>`;
  shopEl.hidden = false;
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { const it = SHOP.find(s => s.id === b.dataset.id); if (G.cash < it.p) return; G.cash -= it.p; G.kit[it.id] = (G.kit[it.id] || 0) + 1; saveCity(); Room.sound(880, .08, "triangle"); openShop(); showMap(true); });
  $("shX").onclick = () => { shopEl.hidden = true; };
}

// ---------------------------------------------------------------- phone calls: speech, incoming gang calls
function speak(text, pitch) { try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.pitch = pitch || 1; u.rate = 1.07; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const pendingCalls = [];
function introCall() {
  return { who: { n: "The Fixer", av: "🎩", pitch: .85 }, lines: ["Welcome to the city.", "Four gangs run it. The Dock Rats, the Chop Kings, Lucky Seven and the Syndicate.", "Take their turf one block at a time. Every job pays.", "To hit a place you've got to run there on foot. They'll be hunting you.", "Gangs will call you. Some pay you to stay away. Some pay you to hit their rivals.", "Get me into the Vault."], btns: [["Let's go", "#22c55e"]] };
}
// what a gang might call about after a job
function makeCall() {
  const gangs = Object.keys(GANGS).filter(g => GANGS[g].boss && alive_(g));
  const border = gangs.filter(g => G.own.some((o, i) => o === g && [...ADJ[i]].some(mine)));
  const opts = [];
  border.filter(g => !G.hostile[g] && !(G.truce[g] > 0)).forEach(g => opts.push({ g, kind: "truce" }));
  gangs.forEach(g => { const targets = G.own.map((o, i) => i).filter(i => canHit(i) && G.own[i] !== g && G.own[i] !== "vault" && !G.contracts.some(c => c.t === i)); if (targets.length && !G.hostile[g]) opts.push({ g, kind: "contract", t: pick1(targets) }); });
  gangs.filter(g => G.hostile[g]).forEach(g => opts.push({ g, kind: "peace" }));
  return opts.length ? pick1(opts) : null;
}
function callScript(ev) {
  const g = GANGS[ev.g], who = { n: g.boss, sub: g.n, av: g.av, pitch: g.pitch };
  const tier = g.t;
  if (ev.kind === "truce") { const amt = 150 + tier * 100 + (Math.random() * 4 | 0) * 25; ev.amt = amt;
    return { who, lines: [pick1(["You've been busy.", "So you're the new crew everyone's talking about.", "I hear you're working your way up."]), `Here's the deal. Stay off ${g.n} turf for your next 3 jobs.`, `Do that and ${money(amt)} is yours. Right now.`], btns: [[`Deal · +${money(amt)}`, "#22c55e", "yes"], ["No deal", "#ef4444"]] }; }
  if (ev.kind === "contract") { const v = GANGS[G.own[ev.t]], amt = 200 + tierOf(ev.t) * 120; ev.amt = amt;
    return { who, lines: [pick1(["I've got work for you.", "Listen. This stays between us.", "You want real money?"]), `${v.n} have been stepping on my toes. Hit ${TERR[ev.t].n}.`, `Take it and I'll pay you ${money(amt)} on top.`], btns: [["I'll do it 🎯", "#22c55e", "yes"], ["Not interested", "#ef4444"]] }; }
  if (ev.kind === "peace") { const amt = 150 + tier * 75; ev.amt = amt;
    return { who, lines: ["You've cost me a lot.", `But war is bad for business. Pay me ${money(amt)} and my people stop hunting you.`], btns: [[`Pay ${money(amt)}`, "#22c55e", "yes"], ["Hang up", "#ef4444"]] }; }
  if (ev.kind === "betray") return { who, lines: ["You took my money.", "And then you hit my turf anyway.", "Every one of my people is looking for you now."], btns: [["Hang up", "#ef4444"]] };
  if (ev.kind === "angry") return { who, lines: [pick1(["That was my territory.", "You think you can just walk in and take it?", "Big mistake."]), "You've made an enemy. Watch the streets."], btns: [["Hang up", "#ef4444"]] };
  if (ev.kind === "paid") return { who, lines: ["Nice work.", `${money(ev.amt)}, as promised.`], btns: [["Thanks", "#22c55e"]] };
  return null;
}
function incoming(ev) {
  const sc = ev.lines ? ev : callScript(ev); if (!sc) return;
  const w = sc.who; let on = true;
  callEl.innerHTML = `<div class="cav ring">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}incoming call…</div><div class="clines" id="cL"></div>
    <div class="cbtns" id="cB"><button class="round" style="background:#ef4444" id="cNo">📞</button><button class="round" style="background:#22c55e" id="cYes">📞</button></div>`;
  callEl.hidden = false;
  const ringT = setInterval(() => on && Room.sound(520, .18, "sine", .06), 900); Room.sound(520, .18, "sine", .06); if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  const close = (yes) => { on = false; clearInterval(ringT); hush(); callEl.hidden = true; settle(ev, yes); showMap(true); };
  $("cNo").onclick = () => close(false);
  $("cYes").onclick = () => {
    clearInterval(ringT); callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = (w.sub ? w.sub + " · " : "") + "on the line";
    $("cB").innerHTML = "";
    sc.lines.forEach((l, k) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); $("cL").scrollTop = 1e5; speak(l, w.pitch); }, 250 + k * 1700));
    setTimeout(() => { if (!on) return;
      $("cB").innerHTML = sc.btns.map((b, k) => `<button class="deal" data-k="${k}" style="background:${b[1]};color:${b[1] === "#ef4444" ? "#fff" : "#04111a"}">${b[0]}</button>`).join("");
      $("cB").querySelectorAll(".deal").forEach(b => b.onclick = () => close(sc.btns[+b.dataset.k][2] === "yes"));
    }, 250 + sc.lines.length * 1700 - 600);
  };
}
function settle(ev, yes) {
  if (!yes || !ev.kind) return;
  if (ev.kind === "truce") { G.cash += ev.amt; G.truce[ev.g] = 3; }
  if (ev.kind === "contract") G.contracts.push({ from: ev.g, t: ev.t, pay: ev.amt });
  if (ev.kind === "peace") { if (G.cash < ev.amt) { alert("You don't have enough cash."); return; } G.cash -= ev.amt; G.hostile[ev.g] = false; G.anger[ev.g] = 0; }
  saveCity(); Room.sound(880, .1, "triangle");
}

// ---------------------------------------------------------------- the run: get to the target through the streets
let RUN = null;
function genStreets(cols, rows) {
  const g = Array.from({ length: rows }, () => Array(cols).fill(1)), rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
  const hs = [rows - 2]; while (hs[hs.length - 1] > 6) hs.push(hs[hs.length - 1] - rnd(4, 6)); hs.push(1);
  hs.forEach(r => { for (let c = 1; c < cols - 1; c++) g[r][c] = 0; });
  for (let k = 0; k < hs.length - 1; k++) {
    const lo = hs[k + 1], hi = hs[k], n = rnd(2, 3), used = new Set();
    for (let j = 0; j < n; j++) { let c; do { c = rnd(1, cols - 2); } while (used.has(c) || used.has(c - 1) || used.has(c + 1)); used.add(c); for (let r = lo; r <= hi; r++) g[r][c] = 0; }
    if (Math.random() < .6) { const r = rnd(lo + 1, hi - 1), c0 = rnd(1, cols - 5); for (let c = c0; c < c0 + 3; c++) g[r][c] = 0; }   // a side alley
  }
  return g;
}
function startRun(target) {
  const cols = 13, rows = 44, L = genStreets(cols, rows), tier = tierOf(target), gang = G.own[target], hostile = !!G.hostile[gang];
  const free = []; L.forEach((row, r) => row.forEach((v, c) => { if (!v) free.push([c, r]); }));
  const startC = Math.floor(cols / 2); L[rows - 2][startC] = 0;
  const goalC = free.filter(([c, r]) => r === 1)[Math.random() * free.filter(([c, r]) => r === 1).length | 0][0];
  const far = free.filter(([c, r]) => r < rows - 8);
  const take = () => far.splice(Math.random() * far.length | 0, 1)[0];
  const hunters = Array.from({ length: Math.min(12, 3 + tier + (hostile ? 3 : 0) + Math.floor(G.jobs / 3)) }, () => { const [c, r] = take(); return { x: c + .5, y: r + .5, tx: c, ty: r, dx: 0, dy: -1, a: -Math.PI / 2, chase: 0, stun: 0, seen: 0 }; });
  const cash = Array.from({ length: 5 }, () => { const [c, r] = take(); return { x: c + .5, y: r + .5, v: 30 + (Math.random() * 5 | 0) * 10 + tier * 15 }; });
  const phones = Array.from({ length: 2 }, () => { const [c, r] = take(); return { x: c + .5, y: r + .5, used: false }; });
  const armour = G.kit.armour > 0, disguise = G.kit.disguise > 0;
  if (armour) G.kit.armour--; if (disguise) G.kit.disguise--; saveCity();
  RUN = { L, cols, rows, target, gang, tier, hostile, p: { x: startC + .5, y: rows - 1.5 }, goal: [goalC, 0], hunters, cash, phones, lost: [], armour, sight: disguise ? 2.6 : 4.2,
    hSpeed: 2.1 + tier * .15, cSpeed: 3.5 + tier * .12 + (hostile ? .25 : 0), inv: 0, flash: 0, joy: null, keys: {}, last: 0, paused: false, got: 0, bonus: { texts: 0, calls: 0 }, calledOff: false, msg: "", msgT: 0, done: false };
  RUN.goal = [goalC, 0]; L[0][goalC] = 2;   // the door
  mapEl.hidden = true;
  runEl.innerHTML = `<canvas id="rc"></canvas><div id="runHud"><b id="rCrew"></b><b id="rCash"></b></div><div id="booth" hidden></div>`;
  runEl.hidden = false;
  const cv = $("rc"); RUN.cv = cv; RUN.ctx = cv.getContext("2d");
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; RUN.ctx.setTransform(d, 0, 0, d, 0, 0); };
  fit(); RUN.fit = fit; addEventListener("resize", fit);
  cv.onpointerdown = e => { RUN.joy = { x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY }; };
  cv.onpointermove = e => { if (RUN.joy) { RUN.joy.cx = e.clientX; RUN.joy.cy = e.clientY; } };
  cv.onpointerup = cv.onpointercancel = () => { RUN.joy = null; };
  say_(`Run to the door ↑ ${GANGS[gang].n || "Guards"} are hunting${armour ? " · 🦺" : ""}${disguise ? " · 🥸" : ""}`);
  Room.sound(330, .2, "triangle", .06);
  requestAnimationFrame(runLoop);
}
addEventListener("keydown", e => { if (RUN) RUN.keys[e.key] = true; });
addEventListener("keyup", e => { if (RUN) RUN.keys[e.key] = false; });
function say_(t) { if (RUN) { RUN.msg = t; RUN.msgT = 4; } }
const solid = (x, y) => { const c = Math.floor(x), r = Math.floor(y); return !RUN || r < 0 || c < 0 || r >= RUN.rows || c >= RUN.cols || RUN.L[r][c] === 1; };
function canSee(a, b) { const d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.ceil(d * 4); for (let k = 1; k < n; k++) if (solid(a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n)) return false; return true; }
function bfsFrom(c0, r0) {
  const { cols, rows, L } = RUN, D = Array.from({ length: rows }, () => Array(cols).fill(1e9)), q = [[c0, r0]]; D[r0][c0] = 0;
  for (let h = 0; h < q.length; h++) { const [c, r] = q[h]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cc = c + a, rr = r + b; if (rr >= 0 && rr < rows && cc >= 0 && cc < cols && L[rr][cc] !== 1 && D[rr][cc] > D[r][c] + 1) { D[rr][cc] = D[r][c] + 1; q.push([cc, rr]); } } }
  return D;
}
function runLoop(now) {
  const R = RUN; if (!R || R.done) return;
  const dt = Math.min(.05, (now - (R.last || now)) / 1000); R.last = now;
  if (!R.paused) stepRun(R, dt);
  drawRun(R, now / 1000);
  requestAnimationFrame(runLoop);
}
function stepRun(R, dt) {
  // you
  let mx = 0, my = 0;
  if (R.joy) { const dx = R.joy.cx - R.joy.x, dy = R.joy.cy - R.joy.y, d = Math.hypot(dx, dy); if (d > 8) { mx = dx / Math.max(d, 40); my = dy / Math.max(d, 40); } }
  const k = R.keys; if (k.ArrowLeft || k.a) mx = -1; if (k.ArrowRight || k.d) mx = 1; if (k.ArrowUp || k.w) my = -1; if (k.ArrowDown || k.s) my = 1;
  const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
  const sp = 4.6, r = .3, p = R.p, tryMove = (nx, ny) => !solid(nx - r, ny - r) && !solid(nx + r, ny - r) && !solid(nx - r, ny + r) && !solid(nx + r, ny + r);
  if (tryMove(p.x + mx * sp * dt, p.y)) p.x += mx * sp * dt;
  if (tryMove(p.x, p.y + my * sp * dt)) p.y += my * sp * dt;
  if (m > .1) p.a = Math.atan2(my, mx);
  R.inv = Math.max(0, R.inv - dt); R.flash = Math.max(0, R.flash - dt); R.msgT = Math.max(0, R.msgT - dt);
  // pick-ups
  R.cash = R.cash.filter(c => { if (Math.hypot(c.x - p.x, c.y - p.y) < .6) { R.got += c.v; Room.sound(1200, .06, "square", .04); say_(`+${money(c.v)}`); return false; } return true; });
  for (const ph of R.phones) if (!ph.used && Math.hypot(ph.x - p.x, ph.y - p.y) < .7) { ph.used = true; booth(); }
  // made it
  if (Math.floor(p.y) <= 1 && Math.abs(p.x - (R.goal[0] + .5)) < .7 && p.y < 1.9) return finishRun(true);
  // the hunters
  const pc = Math.floor(p.x), pr = Math.floor(p.y);
  if (!R.D || R.Dk !== pc + "," + pr) { R.D = bfsFrom(pc, pr); R.Dk = pc + "," + pr; }
  for (const h of R.hunters) {
    if (h.stun > 0) { h.stun -= dt; continue; }
    const d = Math.hypot(p.x - h.x, p.y - h.y), ang = Math.atan2(p.y - h.y, p.x - h.x);
    let diff = Math.abs(((ang - h.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    const sees = !R.calledOff && (d < 1.1 || (d < R.sight && diff < .75 && canSee(h, p)));
    if (sees) { if (!h.chase) { Room.sound(300, .15, "sawtooth", .05); if (navigator.vibrate) navigator.vibrate(40); } h.chase = 1; h.seen = 3; }
    else if (h.chase) { h.seen -= dt; if (h.seen <= 0) h.chase = 0; }
    // walk toward the next tile centre
    const gx = h.tx + .5, gy = h.ty + .5, ddx = gx - h.x, ddy = gy - h.y, dd = Math.hypot(ddx, ddy), v = (h.chase ? R.cSpeed : R.hSpeed) * dt;
    if (dd > v) { h.x += ddx / dd * v; h.y += ddy / dd * v; h.a = Math.atan2(ddy, ddx); }
    else {
      h.x = gx; h.y = gy;
      const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const c = h.tx + a, rr = h.ty + b; return rr > 0 && rr < R.rows && c >= 0 && c < R.cols && R.L[rr][c] === 0; });
      let next;
      if (h.chase) next = n.sort((A, Bb) => R.D[h.ty + A[1]][h.tx + A[0]] - R.D[h.ty + Bb[1]][h.tx + Bb[0]])[0];
      else { const fwd = n.filter(([a, b]) => !(a === -h.dx && b === -h.dy)); const ahead = fwd.find(([a, b]) => a === h.dx && b === h.dy); next = ahead && Math.random() > .3 ? ahead : (fwd.length ? pick1(fwd) : n[0]); }
      if (next) { h.dx = next[0]; h.dy = next[1]; h.tx += next[0]; h.ty += next[1]; }
    }
    if (d < .6 && R.inv <= 0) {
      R.inv = 1.6; h.stun = 1.8; h.chase = 0; R.flash = .35; if (navigator.vibrate) navigator.vibrate(120);
      if (R.armour) { R.armour = false; say_("🦺 The armour took the hit!"); Room.sound(500, .15, "square", .05); continue; }
      const left = [0, 1, 2].filter(i => !R.lost.includes(i)); const lost = pick1(left); R.lost.push(lost);
      Room.sound(140, .3, "sawtooth", .07); say_(`They got your ${KINDS[lost][1]}!`);
      if (R.lost.length >= 3) return finishRun(false);
    }
  }
}
function booth() {
  const R = RUN; R.paused = true; R.joy = null; Room.sound(700, .1, "sine", .05);
  const g = GANGS[R.gang], fee = 100 + R.tier * 50, b = $("booth");
  b.innerHTML = `<div class="bx"><h3>☎️ Payphone</h3>One call. Who do you ring?
    <button data-k="dee"><span style="font-size:24px">👀</span><span>Dee<small>She'll stay on the line: +1 text on this raid</small></span></button>
    <button data-k="mika"><span style="font-size:24px">💻</span><span>Mika<small>Owes you one: +1 call on this raid</small></span></button>
    ${g.boss ? `<button data-k="boss" ${G.cash + R.got < fee ? "disabled" : ""}><span style="font-size:24px">${g.av}</span><span>${g.boss}<small>Pay ${money(fee)} to call off the hunters</small></span></button>` : ""}
    <button data-k="no"><span style="font-size:24px">📵</span><span>Hang up</span></button></div>`;
  b.hidden = false;
  b.querySelectorAll("button").forEach(x => x.onclick = () => {
    const k = x.dataset.k;
    if (k === "dee") { R.bonus.texts++; speak("I've got you. Text me when you're in.", 1.35); say_("👀 Dee: +1 text"); }
    if (k === "mika") { R.bonus.calls++; speak("Fine. One more call. You owe me.", 1.1); say_("💻 Mika: +1 call"); }
    if (k === "boss") { R.got -= fee; R.calledOff = true; R.hunters.forEach(h => h.chase = 0); speak("Alright. My people will look the other way. This time.", g.pitch); say_(`${g.av} The hunters stand down`); }
    b.hidden = true; R.paused = false; R.last = 0;
  });
}
function finishRun(ok) {
  const R = RUN; R.done = true; removeEventListener("resize", R.fit); hush();
  G.cash = Math.max(0, G.cash + R.got); saveCity();
  if (!ok) {
    G.cash = Math.max(0, G.cash - 100); saveCity();
    const c = Room.card(`<h1>Caught</h1><p>Your whole crew got picked up on the way to ${TERR[R.target].n}.<br>Bail cost you $100.</p><button id="fA">Try again</button><button class="sec" id="fM">Map</button>`);
    c.querySelector("#fA").onclick = () => { Room.hide(); startRun(R.target); };
    c.querySelector("#fM").onclick = () => { Room.hide(); runEl.hidden = true; RUN = null; showMap(true); };
    return;
  }
  Room.sound(880, .2, "triangle", .06);
  setTimeout(() => { runEl.hidden = true; RUN = null; startRoom(R.target, R); }, 500);
}
function drawRun(R, t) {
  const c = R.ctx, W = innerWidth, H = innerHeight, T = Math.max(34, Math.min(W / 8.5, 64));
  const cx = Math.max(W / 2, Math.min(R.cols * T - W / 2, R.p.x * T)), cy = Math.max(H / 2, Math.min(R.rows * T - H / 2, R.p.y * T));
  const ox = W / 2 - cx, oy = H / 2 - cy;
  c.fillStyle = "#0a0a0f"; c.fillRect(0, 0, W, H);
  const c0 = Math.max(0, Math.floor(-ox / T)), c1 = Math.min(R.cols - 1, Math.ceil((W - ox) / T)), r0 = Math.max(0, Math.floor(-oy / T)), r1 = Math.min(R.rows - 1, Math.ceil((H - oy) / T));
  const gc = GANGS[R.gang].c;
  for (let r = r0; r <= r1; r++) for (let k = c0; k <= c1; k++) {
    const x = ox + k * T, y = oy + r * T, v = R.L[r][k];
    if (v === 1) {
      const h = (k * 7 + r * 13) % 5; c.fillStyle = ["#15121f", "#1a1622", "#121a22", "#1c1519", "#161b1e"][h]; c.fillRect(x, y, T + .5, T + .5);
      c.fillStyle = "#ffffff08"; c.fillRect(x + 4, y + 4, T - 8, T - 8);
      if ((k + r) % 3 === 0) { c.fillStyle = (k * r) % 2 ? "#fde04722" : "#60a5fa22"; c.fillRect(x + T * .2, y + T * .2, T * .18, T * .18); c.fillRect(x + T * .6, y + T * .55, T * .18, T * .18); }
    } else {
      c.fillStyle = "#565b66"; c.fillRect(x, y, T + .5, T + .5);
      // kerbs where the street meets a building, and lane dashes
      c.fillStyle = "#8b909b";
      if (R.L[r - 1] && R.L[r - 1][k] === 1) c.fillRect(x, y, T, 3); if (R.L[r + 1] && R.L[r + 1][k] === 1) c.fillRect(x, y + T - 3, T, 3);
      if (R.L[r][k - 1] === 1) c.fillRect(x, y, 3, T); if (R.L[r][k + 1] === 1) c.fillRect(x + T - 3, y, 3, T);
      c.fillStyle = "#fde04755"; if (R.L[r][k - 1] !== 1 && R.L[r][k + 1] !== 1) c.fillRect(x + T * .3, y + T / 2 - 1, T * .4, 2); else if ((R.L[r - 1] || [])[k] !== 1 && (R.L[r + 1] || [])[k] !== 1) c.fillRect(x + T / 2 - 1, y + T * .3, 2, T * .4);
      if (v === 2) { c.fillStyle = gc; c.fillRect(x + T * .2, y + T * .1, T * .6, T * .8); c.fillStyle = "#fde047"; c.font = `${T * .5}px system-ui`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("🚪", x + T / 2, y + T / 2); }
    }
  }
  c.textAlign = "center"; c.textBaseline = "middle";
  // cash and payphones
  c.font = `${T * .5}px system-ui`;
  R.cash.forEach(m => c.fillText("💵", ox + m.x * T, oy + m.y * T + Math.sin(t * 4 + m.x) * 2));
  R.phones.forEach(ph => { c.globalAlpha = ph.used ? .35 : 1; c.fillText("☎️", ox + ph.x * T, oy + ph.y * T); if (!ph.used) { c.strokeStyle = "#34d399"; c.lineWidth = 2; c.beginPath(); c.arc(ox + ph.x * T, oy + ph.y * T, T * (.4 + .08 * Math.sin(t * 5)), 0, 7); c.stroke(); } c.globalAlpha = 1; });
  // hunters and what they can see
  for (const h of R.hunters) {
    const x = ox + h.x * T, y = oy + h.y * T;
    if (x < -T * 6 || x > W + T * 6 || y < -T * 6 || y > H + T * 6) continue;
    if (h.stun <= 0 && !R.calledOff) { c.fillStyle = h.chase ? "#ef444433" : "#fde04718"; c.beginPath(); c.moveTo(x, y); c.arc(x, y, R.sight * T, h.a - .75, h.a + .75); c.closePath(); c.fill(); }
    c.fillStyle = h.stun > 0 ? "#64748b" : gc; c.beginPath(); c.arc(x, y, T * .32, 0, 7); c.fill(); c.strokeStyle = "#000"; c.lineWidth = 2; c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(x + Math.cos(h.a) * T * .16, y + Math.sin(h.a) * T * .16, T * .07, 0, 7); c.fill();
    if (h.chase) { c.font = `bold ${T * .45}px system-ui`; c.fillStyle = "#ef4444"; c.fillText("!", x, y - T * .62); }
  }
  // you
  const px = ox + R.p.x * T, py = oy + R.p.y * T;
  if (!(R.inv > 0 && Math.floor(t * 12) % 2)) {
    c.fillStyle = "#22c55e"; c.beginPath(); c.arc(px, py, T * .33, 0, 7); c.fill(); c.strokeStyle = R.armour ? "#93c5fd" : "#052e16"; c.lineWidth = R.armour ? 4 : 2; c.stroke();
    c.font = `${T * .36}px system-ui`; c.fillStyle = "#052e16"; c.fillText("♞", px, py + 1);
  }
  // the way to the door
  const gx = ox + (R.goal[0] + .5) * T, gy = oy + .5 * T;
  if (gy < 0) { const a = Math.atan2(gy - py, gx - px); c.save(); c.translate(W / 2, 96); c.rotate(a + Math.PI / 2); c.fillStyle = "#fde047"; c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 6); c.lineTo(-10, 6); c.fill(); c.restore();
    c.font = "bold 12px system-ui"; c.fillStyle = "#fde047"; c.fillText(`${TERR[R.target].n} · ${Math.max(0, Math.round(R.p.y))}m`, W / 2, 120); }
  // joystick
  if (R.joy) { c.strokeStyle = "#ffffff55"; c.lineWidth = 3; c.beginPath(); c.arc(R.joy.x, R.joy.y, 40, 0, 7); c.stroke(); const dx = R.joy.cx - R.joy.x, dy = R.joy.cy - R.joy.y, d = Math.min(40, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); c.fillStyle = "#ffffff88"; c.beginPath(); c.arc(R.joy.x + Math.cos(a) * d, R.joy.y + Math.sin(a) * d, 18, 0, 7); c.fill(); }
  else { c.font = "bold 13px system-ui"; c.fillStyle = "#ffffff99"; c.fillText("Drag anywhere to run · avoid the vision cones", W / 2, H - 30); }
  if (R.flash) { c.fillStyle = `rgba(239,68,68,${R.flash})`; c.fillRect(0, 0, W, H); }
  if (R.msgT > 0 && R.msg) { c.globalAlpha = Math.min(1, R.msgT); c.font = "bold 15px system-ui"; const w = c.measureText(R.msg).width + 24; c.fillStyle = "#000c"; c.fillRect(W / 2 - w / 2, 140, w, 32); c.fillStyle = "#fff"; c.fillText(R.msg, W / 2, 156); c.globalAlpha = 1; }
  $("rCrew").textContent = KINDS.map((k, i) => R.lost.includes(i) ? "✖" : k[0]).join(" ") + (R.armour ? " 🦺" : "");
  $("rCash").textContent = "💵 " + money(G.cash + R.got);
}

// ---------------------------------------------------------------- the raid
function startRoom(i, run) {
  const nd = TERR[i], r = rng(Math.random() * 1e9 | 0), cells = Array.from({ length: 24 }, (_, k) => k), tier = tierOf(i);
  for (let k = cells.length - 1; k > 0; k--) { const j = r() * (k + 1) | 0; [cells[k], cells[j]] = [cells[j], cells[k]]; }
  const g = guardsOf(i), t = trapsOf(i);
  S = { pieces: KINDS.map((_, k) => ({ k, c: START[k], alive: !(run && run.lost.includes(k)) })), room: 0, guards: new Set(cells.slice(0, g)), traps: new Set(cells.slice(g, g + t)), seen: new Set(), pings: 0 };
  over = false; fx = new Set(); sel = -1; pingAt = -1; mode = "story";
  const crew = Object.keys(CONTACTS).filter(k => CONTACTS[k].from <= tier);
  ST = { node: i, crew, uses: {}, th: {}, unread: {}, typing: {}, cur: "fixer", pick: null, known: new Map(), counts: false, run };
  crew.forEach(k => { ST.uses[k] = Math.max(0, CONTACTS[k].uses - (nd.m === "bat" ? 1 : 0)); ST.th[k] = []; ST.unread[k] = 0; });
  const extraT = (G.kit.texts || 0) * 2 + (run ? run.bonus.texts : 0), extraC = (G.kit.calls || 0) + (run ? run.bonus.calls : 0);
  ST.uses.dee += extraT; ST.uses.mika += extraC; G.kit.texts = 0; G.kit.calls = 0; saveCity();
  const lost = run ? run.lost.length : 0;
  ST.th.fixer.push({ text: `You made it to ${nd.n}${lost ? `, but you lost ${lost} on the way` : ""}. ${g} guards inside.` }, { text: "Land on a guard to take it out. Don't pass through one, don't stop right next to one, and stay off the traps." });
  if (nd.m) ST.th.fixer.push({ text: `Heads up: ${MODS[nd.m][0]}. ${MODS[nd.m][1]}` });
  if (extraT || extraC) ST.th.fixer.push({ text: `Extra help this job: ${extraT ? `+${extraT} texts to Dee ` : ""}${extraC ? `+${extraC} calls to Mika` : ""}` });
  ST.th.fixer.push({ sys: true, text: "Tap a contact above to text or call them. Tap a piece, then a green square, to move." });
  crew.filter(k => k !== "fixer").forEach((k, n) => setTimeout(() => { if (ST && ST.node === i) msg(k, pick1(HELLO[k])); }, 900 + n * 900));
  mapEl.hidden = true; Room.sound(660, .1, "triangle", .06); draw();
}
function msg(who, text, mine_) {
  if (!ST) return; ST.th[who].push({ me: mine_, text });
  if (!mine_ && who !== ST.cur) { ST.unread[who]++; const c = CONTACTS[who]; const n = $("note"); n.innerHTML = `<b>${c.av} ${c.n} · now</b>${esc(text)}`; n.classList.add("on"); clearTimeout(note.t); note.t = setTimeout(() => n.classList.remove("on"), 2800); }
  if (!mine_) { Room.sound(880, .08, "sine", .05); if (navigator.vibrate) navigator.vibrate(30); }
  draw();
}
function reply(who, text, after) { ST.typing[who] = true; draw(); const node = ST.node; setTimeout(() => { if (!ST || ST.node !== node) return; ST.typing[who] = false; if (after) after(); msg(who, text); }, 800 + Math.random() * 900); }
const near = c => orth(c).some(x => S.guards.has(x));
function deeSays(c) {
  const n = cellName(c);
  if (S.guards.has(c)) return ["guard", pick1([`Guard on ${n}. Land right on him and he's done. Don't run through him.`, `${n} has a guard. Hit him straight on.`])];
  if (S.traps.has(c)) return ["trap", pick1([`Trap on ${n}! Stay off it.`, `${n} is rigged. Don't step there.`])];
  if (near(c)) return ["near", pick1([`${n} is clear, but a guard can see it. Don't stop there.`, `Nothing on ${n}, but there's a guard right beside it.`])];
  return ["safe", pick1([`${n} is clear. Safe to stop.`, `All quiet on ${n}.`, `${n}? Clean.`])];
}
function ask(who, c) {
  if (ST.uses[who] < 1) return reply(who, "My phone's about dead. You're on your own in this room.");
  ST.uses[who]--; msg("dee", `Is ${cellName(c)} safe?`, true); const [k, t] = deeSays(c); reply("dee", t, () => ST.known.set(c, k));
}
function jax() {
  if (ST.uses.jax < 1) return reply("jax", "I've said too much already. They're watching me.");
  ST.uses.jax--; msg("jax", "Where's a guard?", true);
  const unknown = [...S.guards].filter(g => ST.known.get(g) !== "guard" && !S.seen.has(g));
  if (!unknown.length) return reply("jax", "You already know where all of them are.");
  const dist = g => Math.min(...S.pieces.filter(p => p.alive).map(p => Math.abs((p.c / N | 0) - (g / N | 0)) + Math.abs(p.c % N - g % N)));
  const g = unknown.sort((a, b) => dist(a) - dist(b))[0];
  reply("jax", pick1([`There's one on ${cellName(g)}.`, `${cellName(g)}. He's half asleep.`, `Check ${cellName(g)}, that's a guard.`]), () => ST.known.set(g, "guard"));
}
function act(who) {
  if (who === "dee") { ST.pick = ST.pick && ST.pick.who === "dee" ? null : { who: "dee" }; return draw(); }
  if (who === "jax") return jax();
  if (who === "mika") return phone("mika");
  if (who === "nova") { if (TERR[ST.node].m === "jam") return phone("nova"); if (ST.uses.nova < 1) return reply("nova", "Drone's out of battery for this room."); ST.pick = ST.pick && ST.pick.who === "nova" ? null : { who: "nova" }; return draw(); }
}
function storyText(text) {
  text = String(text).trim().slice(0, 80); if (!text || !ST) return;
  const who = ST.cur, m = text.match(/\b([a-f])\s*([1-6])\b/i), cell = m ? (+m[2] - 1) * N + "abcdef".indexOf(m[1].toLowerCase()) : null;
  if (who === "dee" && cell != null) return ask("dee", cell);
  msg(who, text, true);
  if (who === "jax" && /where|guard|who|any/i.test(text)) { ST.th.jax.pop(); return jax(); }
  const r = { fixer: ["Less talking, more raiding.", "I don't pay you to chat.", "Get it done."], dee: ["Tell me a square, like C4.", "Which square? Say something like B3."], mika: ["Not over text. Call me. 📞"], jax: ["Just ask me where a guard is."], nova: ["Call me for the drone. 📞"] }[who];
  reply(who, pick1(r));
}
function phone(who, cell) {
  const c = CONTACTS[who];
  if (TERR[ST.node].m === "jam" && c.kind !== "none") { msg(who, "📵 Call failed: no signal in here.", true); return; }
  if (c.kind !== "call") { const t = who === "fixer" ? "The Fixer doesn't take calls. He texts." : `${c.n} won't pick up. Text instead.`; ST.th[who].push({ sys: true, text: "📞 " + t }); return draw(); }
  if (ST.uses[who] < 1) { ST.th[who].push({ sys: true, text: `📞 ${c.n} isn't answering again this room.` }); return draw(); }
  ST.uses[who]--; ST.pick = null;
  let lines, effect;
  if (who === "mika") {
    const rows = Array(N).fill(0); S.guards.forEach(g => rows[g / N | 0]++); const top = rows.indexOf(Math.max(...rows));
    lines = ["I'm in their cameras.", "Putting the guard count on your screen, row by row and column by column.", `Most of them are in row ${top + 1}. Go.`]; effect = () => { ST.counts = true; };
  } else {
    const area = [cell, ...[-N - 1, -N, -N + 1, -1, 1, N - 1, N, N + 1].map(d => cell + d).filter(x => x >= 0 && x < N * N && Math.abs(x % N - cell % N) <= 1)];
    const g = area.filter(x => S.guards.has(x)).length, t = area.filter(x => S.traps.has(x)).length;
    lines = ["Drone's up.", `Sweeping around ${cellName(cell)}.`, `I see ${g || "no"} guard${g === 1 ? "" : "s"} and ${t || "no"} trap${t === 1 ? "" : "s"} there. Marked it for you.`];
    effect = () => area.forEach(x => { if (pieceAt(x)) return; ST.known.set(x, S.guards.has(x) ? "guard" : S.traps.has(x) ? "trap" : near(x) ? "near" : "safe"); });
  }
  callEl.innerHTML = `<div class="cav ring">${c.av}</div><h3>${c.n}</h3><div class="cst" id="cSt">Calling…</div><div class="clines" id="cL"></div><div class="cbtns"><button class="round" style="background:#ef4444" id="cEnd">📞</button></div>`;
  callEl.hidden = false; let on = true, t0 = 0, done = false;
  const finish = () => { if (done) return; done = true; on = false; hush(); callEl.hidden = true; if (effect) { effect(); effect = null; } ST.th[who].push({ sys: true, text: `📞 Call with ${c.n} · ${Math.max(1, t0)}s` }); draw(); };
  $("cEnd").onclick = finish;
  [0, 500, 1000].forEach(d => setTimeout(() => on && !t0 && Room.sound(440, .25, "sine", .05), d));
  setTimeout(() => {
    if (!on) return; callEl.querySelector(".cav").classList.remove("ring"); t0 = 1;
    const tick = setInterval(() => { if (!on) return clearInterval(tick); $("cSt").textContent = "0:" + String(t0++).padStart(2, "0"); }, 1000);
    if (effect) { effect(); effect = null; }
    lines.forEach((l, k) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); speak(l, c.pitch); }, 300 + k * 1900));
    setTimeout(() => on && finish(), 300 + lines.length * 1900 + 900);
  }, 1500);
}
function storyTap(c) {
  if (ST.pick) { const who = ST.pick.who; ST.pick = null; if (who === "dee") return ask("dee", c); if (who === "nova") return phone("nova", c); }
  return false;
}
function drawStory() {
  const go = sel >= 0 ? paths(S.pieces[sel]) : new Map(), sym = { safe: "✓", near: "⚠", guard: "👹", trap: "💣" };
  B.innerHTML = Array.from({ length: N * N }, (_, c) => {
    const p = pieceAt(c); let inner = "";
    if (p) inner = `<span class="pc">${KINDS[p.k][0]}</span>`;
    else if (S.guards.has(c) && S.seen.has(c)) inner = `<span class="gd">👹</span>`;
    else { const k = ST.known.get(c); if (k && !(k === "guard" && !S.guards.has(c)) && !(k === "trap" && !S.traps.has(c))) inner = `<span class="kn ${k}">${sym[k === "near" && !near(c) ? "safe" : k]}</span>`; }
    return `<div data-c="${c}" class="${go.has(c) ? "go" : ""}${p && S.pieces.indexOf(p) === sel ? " sel" : ""}${ST.pick && !p ? " pk" : ""}${fx.has(c) ? " fx" : ""}">${inner}</div>`; }).join("");
  fx = new Set();
  B.querySelectorAll("div").forEach(d => d.onclick = () => tap(+d.dataset.c));
  const rc = Array(N).fill(0), cc = Array(N).fill(0); S.guards.forEach(g => { rc[g / N | 0]++; cc[g % N]++; });
  const badge = n => ST.counts ? `<em class="${n ? "" : "z"}">${n}</em>` : "";
  $("rows").innerHTML = [0, 1, 2, 3, 4, 5].map(k => `<span>${k + 1}${badge(rc[k])}</span>`).join("");
  $("cols").innerHTML = "ABCDEF".split("").map((n, k) => `<span>${n}${badge(cc[k])}</span>`).join("");
  const nd = TERR[ST.node];
  $("role").textContent = "♞ " + nd.n;
  $("stat").textContent = `${S.guards.size} 👹 left · ${S.pieces.filter(p => p.alive).map(p => KINDS[p.k][0]).join("")}`;
  const c = CONTACTS[ST.cur];
  $("phT").innerHTML = `${c.av} ${c.n}<small>${c.job}${c.kind !== "none" ? ` · ${ST.uses[ST.cur]} left` : ""}</small>`;
  ctabs.hidden = false;
  ctabs.innerHTML = ST.crew.map(k => `<button class="ct${k === ST.cur ? " on" : ""}" data-k="${k}"><span>${CONTACTS[k].av}</span>${CONTACTS[k].n.replace("The ", "")}${k !== "fixer" ? `<small>${CONTACTS[k].kind === "call" ? "📞" : "💬"}${ST.uses[k]}</small>` : ""}${ST.unread[k] ? `<em>${ST.unread[k]}</em>` : ""}</button>`).join("");
  ctabs.querySelectorAll(".ct").forEach(b => b.onclick = () => { ST.cur = b.dataset.k; ST.unread[ST.cur] = 0; ST.pick = null; Room.sound(600, .03); draw(); });
  $("th").innerHTML = ST.th[ST.cur].map(m => `<p class="${m.sys ? "sys" : m.me ? "me" : ""}">${esc(m.text)}</p>`).join("") + (ST.typing[ST.cur] ? `<p class="typing">${c.n} is typing…</p>` : "") +
    (ST.pick ? `<p class="sys" style="color:#93c5fd">Tap a square on the board${ST.pick.who === "nova" ? " for the drone" : " to ask Dee"}.</p>` : "");
  $("th").scrollTop = 1e6;
  const chips = c.act ? [`<button data-a="1">${c.act} (${ST.uses[ST.cur]})</button>`] : [];
  if (ST.cur === "dee") chips.push(...["Thanks", "Where should I go?"].map(t => `<button data-t="${t}">${t}</button>`));
  $("chips").innerHTML = chips.join("");
  $("chips").querySelectorAll("button").forEach(b => b.onclick = () => b.dataset.a ? act(ST.cur) : (msg("dee", b.dataset.t, true), reply("dee", b.dataset.t === "Thanks" ? pick1(["👍", "Anytime.", "Just don't get caught."]) : "Pick a square and ask me. I can only see what you point at.")));
  $("call").hidden = false; $("say").hidden = false;
  $("call").style.opacity = c.kind === "call" && nd.m !== "jam" ? 1 : .4;
  $("txt").placeholder = `Text ${c.n}…`;
}
function storyEnd(win) {
  const left = S.pieces.filter(p => p.alive).length, i = ST.node, nd = TERR[i], victim = G.own[i];
  let lines = [];
  if (win) {
    const pay = 100 + tierOf(i) * 80 + left * 25; G.cash += pay; lines.push(`+${money(pay)} for the job`);
    G.own[i] = "you"; G.jobs++;
    G.contracts.filter(c => c.t === i).forEach(c => { G.cash += c.pay; lines.push(`+${money(c.pay)} from ${GANGS[c.from].boss} 🎯`); pendingCalls.push({ g: c.from, kind: "paid", amt: c.pay }); });
    G.contracts = G.contracts.filter(c => c.t !== i && canHit(c.t));
    Object.keys(G.truce).forEach(g => { if (G.truce[g] > 0) G.truce[g]--; });
    if (GANGS[victim].boss) { G.anger[victim] = (G.anger[victim] || 0) + 1; if (G.anger[victim] >= 2 && !G.hostile[victim] && alive_(victim)) { G.hostile[victim] = true; pendingCalls.push({ g: victim, kind: "angry" }); } }
    if (i === VAULT) G.won = true;
    else if (Math.random() < .75) { const ev = makeCall(); if (ev) pendingCalls.push(ev); }
  } else { G.cash = Math.max(0, G.cash - 100); lines.push("Bail cost you $100"); }
  saveCity();
  try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) C.sb.rpc("log_play", { g: "hotline", did_win: win }).then(() => {}, () => {}); } catch (e) {}
  Room.sound(win ? 900 : 200, .35, "triangle", .07);
  setTimeout(() => {
    const c = Room.card(`<h1>${win ? (i === VAULT ? "VAULT CRACKED! 💰" : `${nd.n} is yours`) : "Raid failed"}</h1>
      <p>${win ? `${left} piece${left === 1 ? "" : "s"} made it out.` : `All your pieces were lost in ${nd.n}.`}<br>${lines.join("<br>")}${i === VAULT && win ? "<br>The Fixer: \"Pleasure doing business.\"" : ""}<br><b style="color:#86efac">💵 ${money(G.cash)}</b></p>
      <button id="sMap">Back to the city</button>${win ? "" : `<button class="sec" id="sAgain">Run back in</button>`}`);
    c.querySelector("#sMap").onclick = () => { Room.hide(); if (win) mapSel = null; showMap(true); };
    const a = c.querySelector("#sAgain"); if (a) a.onclick = () => { Room.hide(); startRun(i); };
  }, 1100);
}
// the menu's first button starts the story
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "Story (single player)") b.textContent = "Story (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
