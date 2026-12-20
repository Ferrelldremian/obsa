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
  { id: "texts", n: "Burner phone", d: "Dee watches your back on your next job", p: 150, av: "📱" },
  { id: "calls", n: "Hacker favour", d: "Mika shows every guard for 20s when you walk in", p: 200, av: "💻" },
  { id: "armour", n: "Body armour", d: "Blocks one hit on your next job", p: 250, av: "🦺" },
  { id: "disguise", n: "Disguise", d: "Guards only spot you up close on your next job", p: 120, av: "🥸" },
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
#atk{position:absolute;right:18px;bottom:calc(26px + env(safe-area-inset-bottom));width:86px;height:86px;border-radius:50%;border:3px solid #ffffff55;background:#ef4444cc;font-size:38px;box-shadow:0 8px 24px #000a;touch-action:none;-webkit-user-select:none;user-select:none}
#atk:active{transform:scale(.92)}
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
    `👹 ${guardsOf(mapSel)} guards inside · 💣 ${trapsOf(mapSel)} mines${t.m ? ` · <b style="color:#fca5a5">${MODS[t.m][0]}</b>` : ""}<br>Pays ${money(pay)}${con ? ` + <b style="color:#fde047">${money(con.pay)} 🎯 from ${GANGS[con.from].boss}</b>` : ""} · Crew ${crew}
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
  return { who: { n: "The Fixer", av: "🎩", pitch: .85 }, lines: ["Welcome to the city.", "Four gangs run it. The Dock Rats, the Chop Kings, Lucky Seven and the Syndicate.", "Take their turf one block at a time. Every job pays.", "To hit a place you run there on foot, break in, and take down every guard. Hit them from behind and they drop.", "Gangs will call you. Some pay you to stay away. Some pay you to hit their rivals.", "Get me into the Vault."], btns: [["Let's go", "#22c55e"]] };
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
  if (!ev) return;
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

// ---------------------------------------------------------------- action: the streets, then the building, all in real time
// One engine for both: a grid underneath for walking and line of sight, drawn as smooth rounded shapes on top.
// Guards patrol with vision cones, chase you when they spot you and swing when they reach you. Hit them from behind
// and they drop at once; face to face it takes a few hits. Phones (payphones outside, wall phones inside) reach your crew.
const TS = 40;           // pixels per tile in the pre-drawn level picture
let A = null;
const isSolid = v => v === 1 || v === 3;   // 1 wall / building, 3 furniture
const solid = (x, y) => { const c = Math.floor(x), r = Math.floor(y); return !A || r < 0 || c < 0 || r >= A.rows || c >= A.cols || isSolid(A.L[r][c]); };
function canSee(a, b, max) {
  const d = Math.hypot(b.x - a.x, b.y - a.y); if (max && d > max) return false;
  const n = Math.ceil(d * 3); for (let k = 1; k < n; k++) { const row = A.L[Math.floor(a.y + (b.y - a.y) * k / n)]; if (!row || row[Math.floor(a.x + (b.x - a.x) * k / n)] === 1) return false; }
  return true;
}
function bfs(c0, r0) {
  const { cols, rows, L } = A, D = Array.from({ length: rows }, () => new Array(cols).fill(1e9)), q = [[c0, r0]];
  if (!D[r0]) return D; D[r0][c0] = 0;
  for (let h = 0; h < q.length; h++) { const [c, r] = q[h]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cc = c + a, rr = r + b; if (rr >= 0 && rr < rows && cc >= 0 && cc < cols && !isSolid(L[rr][cc]) && D[rr][cc] > D[r][c] + 1) { D[rr][cc] = D[r][c] + 1; q.push([cc, rr]); } } }
  return D;
}
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const dirWord = (from, to) => { const dx = to.x - from.x, dy = to.y - from.y; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "on your right" : "on your left") : (dy > 0 ? "behind you" : "up ahead"); };
const THEME = {
  rats: { wall: "#141a20", floors: ["#59606b", "#6b5440", "#4d5a52"], corr: "#3f454d", props: ["crate", "crate", "barrel", "net"] },
  chop: { wall: "#16130f", floors: ["#4a4f57", "#5b4a3a", "#3d4a4f"], corr: "#3a3d42", props: ["car", "tyres", "crate", "bench"] },
  lucky: { wall: "#1a0f14", floors: ["#6b1d2a", "#14532d", "#5b2147"], corr: "#3b1d26", props: ["slots", "table", "table", "sofa"] },
  synd: { wall: "#0f141c", floors: ["#233a5e", "#3a4152", "#2f3e3a"], corr: "#252d3b", props: ["desk", "desk", "plant", "sofa"] },
  vault: { wall: "#14120a", floors: ["#5b4f1d", "#4b5563", "#3f3f46"], corr: "#2f2f35", props: ["gold", "gold", "safe", "plant"] },
};

// ---------------------------------------------------------------- making the levels
function genStreets() {
  const cols = 15, rows = 46, L = Array.from({ length: rows }, () => Array(cols).fill(1));
  const hs = [rows - 3]; while (hs[hs.length - 1] > 7) hs.push(hs[hs.length - 1] - rnd(5, 7)); hs.push(1);
  hs.forEach(r => { for (let c = 1; c < cols - 1; c++) { L[r][c] = 0; if (r > 1) L[r + 1][c] = 0; } });
  for (let k = 0; k < hs.length - 1; k++) {
    const lo = hs[k + 1], hi = hs[k], n = rnd(2, 3), used = [];
    for (let j = 0; j < n; j++) { let c, t = 0; do { c = rnd(1, cols - 3); t++; } while (used.some(u => Math.abs(u - c) < 3) && t < 30); used.push(c); for (let r = lo; r <= hi; r++) { L[r][c] = 0; L[r][c + 1] = 0; } }
    if (Math.random() < .6) { const r = rnd(lo + 2, hi - 2), c0 = rnd(1, cols - 6); for (let c = c0; c < c0 + 4; c++) L[r][c] = 0; }
  }
  for (let r = rows - 3; r < rows; r++) for (let c = 6; c <= 8; c++) L[r][c] = 0;
  const top = []; for (let c = 1; c < cols - 1; c++) top.push(c);
  const door = pick1(top.filter(c => c > 1 && c < cols - 2)); L[0][door] = 2;
  return { cols, rows, L, R: null, start: { x: 7.5, y: rows - 1.5 }, door, props: [] };
}
function genBuilding() {
  const cols = 24, rows = 32, L = Array.from({ length: rows }, () => Array(cols).fill(1)), R = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const rooms = [{ x: 12, y: 27, w: 7, h: 5, oval: false }];
  for (let t = 0; rooms.length < 8 && t < 300; t++) {
    const oval = Math.random() < .4, w = rnd(5, 8), h = rnd(4, 7), x = rnd(2 + w / 2, cols - 3 - w / 2), y = rnd(2 + h / 2, rows - 9);
    if (rooms.some(o => Math.abs(o.x - x) < (o.w + w) / 2 * .85 && Math.abs(o.y - y) < (o.h + h) / 2 * .85)) continue;
    rooms.push({ x, y, w, h, oval });
  }
  rooms.forEach((o, k) => { for (let r = 1; r < rows - 1; r++) for (let c = 1; c < cols - 1; c++) {
    const dx = (c + .5 - o.x) / (o.w / 2), dy = (r + .5 - o.y) / (o.h / 2);
    if (o.oval ? dx * dx + dy * dy <= 1 : Math.abs(dx) <= 1 && Math.abs(dy) <= 1) { L[r][c] = 0; if (R[r][c] < 0) R[r][c] = k; } } });
  const carve = (c, r) => { if (r > 0 && r < rows - 1 && c > 0 && c < cols - 1) L[r][c] = 0; };
  const done = [0];
  rooms.slice(1).sort((a, b) => b.y - a.y).forEach(o => {
    const from = done.map(k => rooms[k]).sort((a, b) => Math.hypot(a.x - o.x, a.y - o.y) - Math.hypot(b.x - o.x, b.y - o.y))[0];
    const x0 = Math.floor(from.x), y0 = Math.floor(from.y), x1 = Math.floor(o.x), y1 = Math.floor(o.y);
    for (let c = Math.min(x0, x1); c <= Math.max(x0, x1); c++) { carve(c, y0); carve(c, y0 + 1); }
    for (let r = Math.min(y0, y1); r <= Math.max(y0, y1); r++) { carve(x1, r); carve(x1 + 1, r); }
    done.push(rooms.indexOf(o));
  });
  for (let r = 27; r < rows; r++) { L[r][11] = 0; L[r][12] = 0; }
  const start = { x: 12, y: rows - 1.2 };
  // furniture, as long as every floor tile stays reachable
  const props = [];
  const reach = () => { A = { cols, rows, L }; const D = bfs(11, rows - 1); let ok = true; L.forEach((row, r) => row.forEach((v, c) => { if (v === 0 && D[r][c] >= 1e9) ok = false; })); return ok; };
  rooms.forEach((o, k) => {
    if (!k) return;
    for (let n = rnd(1, 3), t = 0; n > 0 && t < 20; t++) {
      const w = rnd(1, 2), h = rnd(1, 2), c = rnd(Math.ceil(o.x - o.w / 2) + 1, Math.floor(o.x + o.w / 2) - 1 - w), r = rnd(Math.ceil(o.y - o.h / 2) + 1, Math.floor(o.y + o.h / 2) - 1 - h);
      let fits = true; for (let rr = r - 1; rr <= r + h; rr++) for (let cc = c - 1; cc <= c + w; cc++) if (!L[rr] || L[rr][cc] !== 0) fits = false;
      if (!fits) continue;
      for (let rr = r; rr < r + h; rr++) for (let cc = c; cc < c + w; cc++) L[rr][cc] = 3;
      if (!reach()) { for (let rr = r; rr < r + h; rr++) for (let cc = c; cc < c + w; cc++) L[rr][cc] = 0; continue; }
      props.push({ c, r, w, h, k: rnd(0, 9) }); n--;
    }
  });
  return { cols, rows, L, R, rooms, start, props };
}
function floorTiles(lv, test) { const out = []; lv.L.forEach((row, r) => row.forEach((v, c) => { if (v === 0 && test(c, r)) out.push([c, r]); })); return out; }

// ---------------------------------------------------------------- drawing a level once, as one smooth picture
function boxBlur(m, w, h, rad) {
  const t = new Float32Array(m.length);
  for (let y = 0; y < h; y++) { let s = 0; for (let x = -rad; x <= rad; x++) s += m[y * w + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { t[y * w + x] = s / (2 * rad + 1); s += m[y * w + Math.min(w - 1, x + rad + 1)] - m[y * w + Math.max(0, x - rad)]; } }
  for (let x = 0; x < w; x++) { let s = 0; for (let y = -rad; y <= rad; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { m[y * w + x] = s / (2 * rad + 1); s += t[Math.min(h - 1, y + rad + 1) * w + x] - t[Math.max(0, y - rad) * w + x]; } }
}
const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function prerender(lv, street, theme) {
  const { cols, rows, L } = lv, S = 10, mw = cols * S, mh = rows * S, W = cols * TS, H = rows * TS;
  const m = new Float32Array(mw * mh);
  L.forEach((row, r) => row.forEach((v, c) => { if (v !== 1) for (let y = r * S; y < r * S + S; y++) m.fill(1, y * mw + c * S, y * mw + c * S + S); }));
  boxBlur(m, mw, mh, 4); boxBlur(m, mw, mh, 3);
  const mc = canvas(mw, mh), mx = mc.getContext("2d"), id = mx.createImageData(mw, mh);
  for (let i = 0; i < m.length; i++) { const a = Math.max(0, Math.min(1, (m[i] - .42) * 6)); id.data[i * 4 + 3] = a * 255; }
  mx.putImageData(id, 0, 0);
  const F = canvas(W, H), f = F.getContext("2d"), FL = canvas(W, H), g = FL.getContext("2d");
  const seeded = (c, r) => ((c * 73856093) ^ (r * 19349663)) >>> 0;
  // floors
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (L[r][c] === 1) continue;
    const x = c * TS, y = r * TS, k = lv.R ? lv.R[r][c] : -1;
    g.fillStyle = street ? "#4b4f59" : k < 0 ? theme.corr : theme.floors[k % theme.floors.length]; g.fillRect(x - 1, y - 1, TS + 2, TS + 2);
    const h = seeded(c, r);
    if (street) { g.fillStyle = "#ffffff07"; g.fillRect(x + (h % 30), y + (h >> 5) % 30, 6, 4); }
    else if (k >= 0 && k % 3 === 1) { g.fillStyle = "#ffffff0a"; g.beginPath(); g.arc(x + (h % 36) + 2, y + (h >> 7) % 36 + 2, 3, 0, 7); g.fill(); }
    else if (k >= 0 && k % 3 === 2) { g.fillStyle = "#ffffff0c"; for (let i = 0; i < 4; i++) g.fillRect(x, y + i * 10 + 4, TS, 2); }
    else { g.fillStyle = "#00000018"; g.fillRect(x + (h % 34), y + (h >> 6) % 34, 4, 4); }
  }
  if (street) {   // lane dashes along the wider roads
    g.fillStyle = "#fde04766";
    for (let r = 1; r < rows - 1; r++) for (let c = 1; c < cols - 1; c++) {
      if (L[r][c] === 1) continue;
      if (L[r + 1] && L[r + 1][c] !== 1 && L[r - 1][c] === 1 && L[r + 2] && L[r + 2][c] === 1 && c % 2) g.fillRect(c * TS + 8, (r + 1) * TS - 2, TS - 16, 4);
      if (L[r][c + 1] !== 1 && L[r][c - 1] === 1 && L[r][c + 2] === 1 && r % 2) g.fillRect((c + 1) * TS - 2, r * TS + 8, 4, TS - 16);
    }
  }
  g.globalCompositeOperation = "destination-in"; g.imageSmoothingEnabled = true; g.drawImage(mc, 0, 0, W, H); g.globalCompositeOperation = "source-over";
  // walls / rooftops
  f.fillStyle = street ? "#17151f" : theme.wall; f.fillRect(0, 0, W, H);
  if (street) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (L[r][c] !== 1) continue; const h = seeded(c, r) % 9;
    if (h === 1) { f.fillStyle = "#2a2733"; f.beginPath(); f.roundRect(c * TS + 8, r * TS + 8, 18, 14, 3); f.fill(); }
    if (h === 2) { f.fillStyle = "#fde04722"; f.fillRect(c * TS + 12, r * TS + 14, 8, 8); }
    if (h === 3) { f.strokeStyle = "#ffffff10"; f.lineWidth = 2; f.beginPath(); f.arc(c * TS + 20, r * TS + 20, 9, 0, 7); f.stroke(); }
  } else { f.strokeStyle = "#ffffff06"; f.lineWidth = 1; for (let i = -H; i < W; i += 14) { f.beginPath(); f.moveTo(i, 0); f.lineTo(i + H, H); f.stroke(); } }
  f.save(); f.shadowColor = street ? "#000" : "#000"; f.shadowBlur = 22; f.drawImage(FL, 0, 0); f.restore();
  f.save(); f.shadowColor = street ? "#9ca3af55" : "#ffffff30"; f.shadowBlur = 5; f.drawImage(FL, 0, 0); f.restore();
  // furniture
  lv.props.forEach(p => drawProp(f, p, theme));
  return F;
}
function drawProp(f, p, theme) {
  const x = p.c * TS + 3, y = p.r * TS + 3, w = p.w * TS - 6, h = p.h * TS - 6, kind = theme.props[p.k % theme.props.length];
  f.save(); f.shadowColor = "#000a"; f.shadowBlur = 10; f.shadowOffsetY = 4;
  const rr = (c, x0, y0, w0, h0, r0) => { f.fillStyle = c; f.beginPath(); f.roundRect(x0, y0, w0, h0, r0); f.fill(); };
  if (kind === "crate") { rr("#8b6b3f", x, y, w, h, 4); f.shadowColor = "transparent"; f.strokeStyle = "#5b4426"; f.lineWidth = 3; f.beginPath(); f.moveTo(x + 4, y + 4); f.lineTo(x + w - 4, y + h - 4); f.moveTo(x + w - 4, y + 4); f.lineTo(x + 4, y + h - 4); f.stroke(); }
  else if (kind === "barrel" || kind === "tyres") { const n = Math.max(1, Math.round(w / 30)) * Math.max(1, Math.round(h / 30)); for (let i = 0; i < n; i++) { const cx = x + 15 + (i % Math.max(1, Math.round(w / 30))) * 30, cy = y + 15 + Math.floor(i / Math.max(1, Math.round(w / 30))) * 30; f.fillStyle = kind === "barrel" ? "#3b6b8a" : "#1f2937"; f.beginPath(); f.arc(cx, cy, 13, 0, 7); f.fill(); f.fillStyle = kind === "barrel" ? "#2c5068" : "#4b5563"; f.beginPath(); f.arc(cx, cy, 6, 0, 7); f.fill(); } }
  else if (kind === "net") { rr("#3f6b5b", x, y, w, h, 12); }
  else if (kind === "car") { rr("#7f1d1d", x, y, w, h, 12); f.shadowColor = "transparent"; rr("#93c5fd88", x + w * .2, y + h * .15, w * .6, h * .25, 4); rr("#93c5fd55", x + w * .2, y + h * .6, w * .6, h * .22, 4); }
  else if (kind === "bench") { rr("#6b7280", x, y, w, h, 3); f.shadowColor = "transparent"; f.fillStyle = "#d1d5db"; f.fillRect(x + 6, y + h / 2 - 2, w - 12, 4); }
  else if (kind === "slots") { rr("#a16207", x, y, w, h, 6); f.shadowColor = "transparent"; for (let i = 0; i < Math.max(1, p.w); i++) rr("#fde047", x + 6 + i * TS, y + 6, TS - 18, 12, 3); }
  else if (kind === "table") { f.fillStyle = "#14532d"; f.beginPath(); f.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); f.fill(); f.shadowColor = "transparent"; f.strokeStyle = "#7c4a1e"; f.lineWidth = 4; f.stroke(); f.fillStyle = "#fff"; f.fillRect(x + w / 2 - 6, y + h / 2 - 4, 5, 8); f.fillRect(x + w / 2 + 2, y + h / 2 - 4, 5, 8); }
  else if (kind === "sofa") { rr("#4c1d95", x, y, w, h, 10); f.shadowColor = "transparent"; rr("#6d28d9", x + 6, y + 6, w - 12, h - 12, 7); }
  else if (kind === "desk") { rr("#78350f", x, y, w, h, 4); f.shadowColor = "transparent"; rr("#111827", x + w / 2 - 10, y + 5, 20, 12, 2); rr("#60a5fa", x + w / 2 - 8, y + 7, 16, 8, 1); }
  else if (kind === "plant") { const cx = x + w / 2, cy = y + h / 2; f.fillStyle = "#166534"; for (let i = 0; i < 6; i++) { f.beginPath(); f.arc(cx + Math.cos(i) * 8, cy + Math.sin(i) * 8, 9, 0, 7); f.fill(); } }
  else if (kind === "gold") { rr("#a16207", x, y, w, h, 4); f.shadowColor = "transparent"; f.fillStyle = "#fde047"; for (let i = 0; i < 4; i++) f.fillRect(x + 5 + (i % 2) * (w / 2 - 2), y + 5 + (i >> 1) * (h / 2 - 2), w / 2 - 10, h / 2 - 10); }
  else if (kind === "safe") { rr("#374151", x, y, w, h, 6); f.shadowColor = "transparent"; f.strokeStyle = "#9ca3af"; f.lineWidth = 3; f.beginPath(); f.arc(x + w / 2, y + h / 2, Math.min(w, h) / 4, 0, 7); f.stroke(); }
  f.restore();
}

// ---------------------------------------------------------------- starting a job
function startRun(target) {
  const gang = G.own[target], tier = tierOf(target), hostile = !!G.hostile[gang];
  const job = { target, gang, tier, hostile, hearts: 3, armour: G.kit.armour > 0, disguise: G.kit.disguise > 0, cash: 0, dee: G.kit.texts > 0, mika: G.kit.calls > 0 };
  if (job.armour) G.kit.armour--; if (job.disguise) G.kit.disguise--; if (job.dee) G.kit.texts--; if (job.mika) G.kit.calls--; saveCity();
  mapEl.hidden = true;
  runEl.innerHTML = `<canvas id="rc"></canvas><div id="runHud"><b id="rCrew"></b><b id="rInfo"></b><b id="rCash"></b></div><button id="atk">👊</button><div id="booth" hidden></div>`;
  runEl.hidden = false;
  const cv = $("rc"); job.cv = cv; job.ctx = cv.getContext("2d");
  job.fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; job.ctx.setTransform(d, 0, 0, d, 0, 0); };
  job.fit(); addEventListener("resize", job.fit);
  cv.onpointerdown = e => { if (A) A.joy = { x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, id: e.pointerId }; };
  cv.onpointermove = e => { if (A && A.joy && A.joy.id === e.pointerId) { A.joy.cx = e.clientX; A.joy.cy = e.clientY; } };
  cv.onpointerup = cv.onpointercancel = e => { if (A && A.joy && A.joy.id === e.pointerId) A.joy = null; };
  $("atk").onpointerdown = e => { e.preventDefault(); e.stopPropagation(); attack(); };
  enterLevel(job, "street");
  requestAnimationFrame(loop);
}
function enterLevel(job, kind) {
  const street = kind === "street", tier = job.tier, theme = THEME[job.gang] || THEME.rats, keys = (A && A.keys) || {};
  const lv = street ? genStreets() : genBuilding();
  const start = lv.start, far = (min) => floorTiles(lv, (c, r) => Math.hypot(c + .5 - start.x, r + .5 - start.y) > min && (street || lv.R[r][c] > 0 || Math.random() < .3));
  const pool = far(street ? 8 : 7), take = () => pool.splice(Math.random() * pool.length | 0, 1)[0] || [start.x | 0, 2];
  const nG = street ? Math.min(12, 3 + tier + (job.hostile ? 3 : 0) + Math.floor(G.jobs / 3)) : guardsOf(job.target);
  const hp = street ? 1 + (tier >= 2 ? 1 : 0) : 2 + (tier >= 2 ? 1 : 0) + (job.target === VAULT ? 1 : 0);
  const guards = Array.from({ length: nG }, (_, k) => { const [c, r] = take(); return { x: c + .5, y: r + .5, tx: c, ty: r, a: Math.random() * 6, hp, max: hp, chase: false, lost: 0, stun: 0, wind: 0, cool: 0, wp: null, WD: null, boss: !street && k === 0 && tier >= 3 }; });
  guards.filter(g => g.boss).forEach(g => { g.hp = g.max = hp + 2; });
  const items = [];
  for (let k = 0; k < (street ? 5 : 3); k++) { const [c, r] = take(); items.push({ t: "cash", x: c + .5, y: r + .5, v: 30 + rnd(0, 4) * 10 + tier * 15 }); }
  if (!street && Math.random() < .6) { const [c, r] = take(); items.push({ t: "med", x: c + .5, y: r + .5 }); }
  // phones: payphones on the street, wall phones inside (one near the door so you find it)
  const nP = street ? 2 : (TERR[job.target].m === "bat" ? 1 : 3);
  if (!street) { const near = floorTiles(lv, (c, r) => lv.R[r][c] === 0 && [[1, 0], [-1, 0], [0, -1]].some(([a, b]) => lv.L[r + b] && lv.L[r + b][c + a] === 1)); if (near.length) { const [c, r] = pick1(near); items.push({ t: "phone", x: c + .5, y: r + .5 }); } }
  for (let k = items.filter(i => i.t === "phone").length; k < nP; k++) { const [c, r] = take(); items.push({ t: "phone", x: c + .5, y: r + .5 }); }
  const mines = street ? [] : Array.from({ length: trapsOf(job.target) }, () => { const [c, r] = take(); return { x: c + .5, y: r + .5, seen: false }; });
  A = Object.assign(lv, { job, kind, street, theme, img: null, p: { x: start.x, y: start.y, a: -Math.PI / 2, atk: 0, cd: 0 }, guards, items, mines, inv: 1, flash: 0, joy: null, keys, last: 0, paused: false,
    sight: job.disguise ? 2.8 : 4.4, spd: (street ? 2.1 : 1.8) + tier * .12, cspd: (street ? 3.5 : 3.2) + tier * .12 + (job.hostile ? .25 : 0), calm: false, xray: 0, called: {}, fx: [], texts: [], deeT: 0, done: false, shake: 0 });
  A.img = prerender(A, street, theme);
  if (street) {
    text("🎩", "The Fixer", `Get to ${TERR[job.target].n}: the door at the top. ${GANGS[job.gang].n || "Guards"} are out hunting.`);
    if (job.armour) text("🦺", "Armour", "One hit won't hurt you this job.");
  } else {
    const m = TERR[job.target].m;
    text("🎩", "The Fixer", `You're in. ${nG} guards. Take them all down: hit them from behind and they drop in one.`);
    text("☎️", "Tip", m === "jam" ? "📵 The phone lines in here are cut. You're on your own." : "Wall phones ☎ reach your crew. Use them.");
    if (job.dee) { A.called.dee = true; text("👀", "Dee", "I'm watching. I'll text you when someone spots you."); }
    if (job.mika) { A.xray = 20; text("💻", "Mika", "I'm in their cameras. You can see all of them for 20 seconds."); }
    Room.sound(260, .3, "triangle", .07);
  }
}
addEventListener("keydown", e => { if (A) { A.keys[e.key] = true; if (e.key === " ") attack(); } });
addEventListener("keyup", e => { if (A) A.keys[e.key] = false; });
function text(av, n, t) { if (!A) return; A.texts.push({ av, n, t, life: 4.5 }); if (A.texts.length > 2) A.texts.shift(); Room.sound(880, .07, "sine", .04); if (navigator.vibrate) navigator.vibrate(25); }

// ---------------------------------------------------------------- the loop
function loop(now) {
  if (!A || A.done) return;
  const dt = Math.min(.05, (now - (A.last || now)) / 1000); A.last = now;
  if (!A.paused) step(dt);
  if (A && !A.done) { render(now / 1000); requestAnimationFrame(loop); }
}
function hurt(src) {
  const j = A.job; if (A.inv > 0) return;
  A.inv = 1.3; A.flash = .4; A.shake = .3; if (navigator.vibrate) navigator.vibrate(120);
  if (src) { const dx = A.p.x - src.x, dy = A.p.y - src.y, d = Math.hypot(dx, dy) || 1; for (let k = 0; k < 6; k++) { const nx = A.p.x + dx / d * .1, ny = A.p.y + dy / d * .1; if (!blocked(nx, ny)) { A.p.x = nx; A.p.y = ny; } } }
  if (j.armour) { j.armour = false; text("🦺", "Armour", "The vest took that one."); Room.sound(500, .15, "square", .05); return; }
  j.hearts--; Room.sound(140, .3, "sawtooth", .07);
  if (j.hearts <= 0) return finish(false);
  if (A.called.dee && Math.random() < .7) text("👀", "Dee", pick1(["Get out of there!", "You're bleeding. Move!", "Careful!"]));
}
const blocked = (nx, ny, r = .3) => solid(nx - r, ny - r) || solid(nx + r, ny - r) || solid(nx - r, ny + r) || solid(nx + r, ny + r);
function attack() {
  if (!A || A.paused || A.p.cd > 0) return;
  const p = A.p; p.cd = .4; p.atk = .22;
  // auto-aim at the nearest guard in reach
  const live = A.guards.filter(g => g.hp > 0), near = live.map(g => [g, Math.hypot(g.x - p.x, g.y - p.y)]).filter(([, d]) => d < 1.7).sort((a, b) => a[1] - b[1]);
  if (near.length) p.a = Math.atan2(near[0][0].y - p.y, near[0][0].x - p.x);
  Room.sound(220, .06, "square", .04);
  for (const g of live) {
    const d = Math.hypot(g.x - p.x, g.y - p.y), diff = Math.abs(((Math.atan2(g.y - p.y, g.x - p.x) - p.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    if (d > 1.35 || diff > 1.1) continue;
    const sneak = !g.chase || g.stun > 0;
    g.hp -= sneak ? 99 : 1; g.stun = .5; g.wind = 0;
    const kx = (g.x - p.x) / (d || 1), ky = (g.y - p.y) / (d || 1); for (let k = 0; k < 5; k++) if (!blocked(g.x + kx * .1, g.y + ky * .1, .25)) { g.x += kx * .1; g.y += ky * .1; }
    g.tx = Math.floor(g.x); g.ty = Math.floor(g.y); g.chase = true; g.lost = 3;
    for (let k = 0; k < 10; k++) A.fx.push({ x: g.x, y: g.y, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5, life: .5, c: g.hp <= 0 ? "#fde047" : "#fff" });
    A.shake = .12;
    if (g.hp <= 0) { Room.sound(sneak ? 900 : 700, .15, "triangle", .07); if (sneak) text("🥷", "Takedown", pick1(["Silent.", "Didn't see you coming.", "Lights out."]));
      if (Math.random() < .4) A.items.push({ t: "cash", x: g.x, y: g.y, v: 20 + A.job.tier * 15 }); }
    else Room.sound(400, .08, "square", .06);
  }
}
function step(dt) {
  const p = A.p, j = A.job;
  let mx = 0, my = 0;
  if (A.joy) { const dx = A.joy.cx - A.joy.x, dy = A.joy.cy - A.joy.y, d = Math.hypot(dx, dy); if (d > 8) { mx = dx / Math.max(d, 40); my = dy / Math.max(d, 40); } }
  const k = A.keys; if (k.ArrowLeft || k.a) mx = -1; if (k.ArrowRight || k.d) mx = 1; if (k.ArrowUp || k.w) my = -1; if (k.ArrowDown || k.s) my = 1;
  const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
  const sp = A.street ? 4.6 : 4.1;
  if (!blocked(p.x + mx * sp * dt, p.y)) p.x += mx * sp * dt;
  if (!blocked(p.x, p.y + my * sp * dt)) p.y += my * sp * dt;
  if (m > .15 && p.atk <= 0) p.a = Math.atan2(my, mx);
  p.walk = (p.walk || 0) + m * dt * 10;
  p.cd = Math.max(0, p.cd - dt); p.atk = Math.max(0, p.atk - dt);
  A.inv = Math.max(0, A.inv - dt); A.flash = Math.max(0, A.flash - dt); A.shake = Math.max(0, A.shake - dt); A.xray = Math.max(0, A.xray - dt); A.deeT = Math.max(0, A.deeT - dt);
  A.texts.forEach(t => t.life -= dt); A.texts = A.texts.filter(t => t.life > 0);
  A.fx.forEach(f => { f.x += f.vx * dt; f.y += f.vy * dt; f.life -= dt; }); A.fx = A.fx.filter(f => f.life > 0);
  // things on the floor
  for (const it of A.items) {
    if (it.gone || Math.hypot(it.x - p.x, it.y - p.y) > .65) continue;
    if (it.t === "cash") { it.gone = true; j.cash += it.v; Room.sound(1200, .06, "square", .04); A.fx.push({ x: it.x, y: it.y, vx: 0, vy: -1.2, life: .9, txt: "+" + money(it.v) }); }
    if (it.t === "med" && j.hearts < 3) { it.gone = true; j.hearts++; Room.sound(700, .2, "triangle", .06); text("➕", "Med kit", "Patched up."); }
    if (it.t === "phone") { it.gone = true; phoneMenu(); return; }
  }
  for (const mn of A.mines) if (!mn.boom && Math.hypot(mn.x - p.x, mn.y - p.y) < .5) { mn.boom = true; mn.seen = true; A.inv = 0; hurt(null); Room.sound(90, .5, "sawtooth", .09); for (let k = 0; k < 24; k++) A.fx.push({ x: mn.x, y: mn.y, vx: (Math.random() - .5) * 9, vy: (Math.random() - .5) * 9, life: .6, c: "#f97316" }); if (!A || A.done) return; }
  if (A.street && p.y < 1.4 && Math.abs(p.x - (A.door + .5)) < .9) { const job = A.job; Room.sound(880, .2, "triangle", .06); enterLevel(job, "building"); return; }
  // the guards
  const pc = Math.floor(p.x), pr = Math.floor(p.y);
  if (!A.D || A.Dk !== pc + "," + pr) { A.D = bfs(pc, pr); A.Dk = pc + "," + pr; }
  let left = 0;
  for (const g of A.guards) {
    if (g.hp <= 0) continue; left++;
    g.walk = (g.walk || 0) + dt * 8;
    if (g.stun > 0) { g.stun -= dt; continue; }
    const d = Math.hypot(p.x - g.x, p.y - g.y), diff = Math.abs(((Math.atan2(p.y - g.y, p.x - g.x) - g.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    const sees = !A.calm && (d < .5 || (d < (g.chase ? 9 : A.sight) && (g.chase || diff < .8) && canSee(g, p)));
    if (sees) {
      if (!g.chase) { g.chase = true; Room.sound(300, .15, "sawtooth", .05); if (A.called.dee && A.deeT <= 0) { A.deeT = 5; text("👀", "Dee", `He's seen you! ${dirWord(p, g)}.`); } }
      g.lost = 3;
    } else if (g.chase) { g.lost -= dt; if (g.lost <= 0) { g.chase = false; g.wp = null; } }
    else if (A.called.dee && A.deeT <= 0 && d < 4.5 && !canSee(g, p)) { A.deeT = 7; text("👀", "Dee", `Guard coming ${dirWord(p, g)}. Hide or hit him first.`); }
    // swing
    if (g.wind > 0) { g.wind -= dt; if (g.wind <= 0) { g.cool = .9; if (Math.hypot(p.x - g.x, p.y - g.y) < 1.15) hurt(g); if (!A || A.done) return; } continue; }
    g.cool = Math.max(0, g.cool - dt);
    if (g.chase && d < .95 && g.cool <= 0) { g.wind = .42; g.a = Math.atan2(p.y - g.y, p.x - g.x); continue; }
    // walk toward the next tile
    const gx = g.tx + .5, gy = g.ty + .5, ddx = gx - g.x, ddy = gy - g.y, dd = Math.hypot(ddx, ddy), v = (g.chase ? A.cspd : A.spd) * dt;
    if (g.chase && d < 1.3 && canSee(g, p)) { const ux = (p.x - g.x) / d, uy = (p.y - g.y) / d; if (!blocked(g.x + ux * v, g.y + uy * v, .28)) { g.x += ux * v; g.y += uy * v; } g.a = Math.atan2(uy, ux); g.tx = Math.floor(g.x); g.ty = Math.floor(g.y); continue; }
    if (dd > v) { g.x += ddx / dd * v; g.y += ddy / dd * v; g.a = Math.atan2(ddy, ddx); continue; }
    g.x = gx; g.y = gy;
    let Dm = g.chase ? A.D : g.WD;
    if (!g.chase && (!g.WD || g.WD[g.ty][g.tx] === 0)) { const opts = floorTiles(A, (c, r) => Math.abs(c - g.tx) + Math.abs(r - g.ty) < 12 && Math.abs(c - g.tx) + Math.abs(r - g.ty) > 3); const w = opts.length ? pick1(opts) : [g.tx, g.ty]; g.WD = bfs(w[0], w[1]); Dm = g.WD; }
    const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const c = g.tx + a, r = g.ty + b; return A.L[r] && A.L[r][c] === 0 && !(A.street && r < 1); }).sort((u, w) => Dm[g.ty + u[1]][g.tx + u[0]] - Dm[g.ty + w[1]][g.tx + w[0]]);
    if (n.length && Dm[g.ty + n[0][1]][g.tx + n[0][0]] < Dm[g.ty][g.tx]) { g.tx += n[0][0]; g.ty += n[0][1]; }
    else if (!g.chase) g.WD = null;
  }
  if (!A.street && left === 0) finish(true);
}
// ---------------------------------------------------------------- phones
function phoneMenu() {
  A.paused = true; A.joy = null; Room.sound(700, .1, "sine", .05);
  const j = A.job, b = $("booth"), g = GANGS[j.gang];
  if (!A.street && TERR[j.target].m === "jam") { text("📵", "Phone", "Dead line. They cut the wires."); A.paused = false; A.last = 0; return; }
  let opts;
  if (A.street) {
    const fee = 100 + j.tier * 50;
    opts = [["dee", "👀", "Dee", "She'll watch your back inside the building"], ["mika", "💻", "Mika", "Cameras on the moment you walk in"]];
    if (g.boss) opts.push(["boss", g.av, g.boss, `Pay ${money(fee)} to call off the hunters`, G.cash + j.cash < fee]);
  } else {
    opts = [];
    if (!A.called.dee) opts.push(["dee", "👀", "Dee", "Watch my back: she texts you when someone spots you"]);
    if (!A.called.mika) opts.push(["mika", "💻", "Mika", "Cameras: see every guard through the walls for 15s"]);
    if (j.tier >= 1 && !A.called.jax) opts.push(["jax", "🕶️", "Jax", "Inside man: he calls one guard off his post"]);
    if (j.tier >= 2 && !A.called.nova) opts.push(["nova", "🛰️", "Nova", "Drone: shows every mine and guard for 8s"]);
  }
  b.innerHTML = `<div class="bx"><h3>☎️ ${A.street ? "Payphone" : "Wall phone"}</h3>One call. Who do you ring?
    ${opts.map(o => `<button data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span style="font-size:24px">${o[1]}</span><span>${o[2]}<small>${o[3]}</small></span></button>`).join("")}
    <button data-k="no"><span style="font-size:24px">📵</span><span>Hang up</span></button></div>`;
  b.hidden = false;
  b.querySelectorAll("button").forEach(x => x.onclick = () => {
    const k = x.dataset.k;
    if (A.street) {
      if (k === "dee") { j.dee = true; speak("I've got you. I'll be watching when you get inside.", 1.35); text("👀", "Dee", "I'll be watching inside."); }
      if (k === "mika") { j.mika = true; speak("Fine. Cameras are yours when you walk in.", 1.1); text("💻", "Mika", "Cameras ready for when you go in."); }
      if (k === "boss") { j.cash -= 100 + j.tier * 50; A.calm = true; A.guards.forEach(h => h.chase = false); speak("Alright. My people will look the other way. This time.", g.pitch); text(g.av, g.boss, "My people will look the other way. This time."); }
    } else {
      if (k === "dee") { A.called.dee = true; speak("I see you. I'll text you if anyone spots you.", 1.35); text("👀", "Dee", "On it. I'll text you."); }
      if (k === "mika") { A.called.mika = true; A.xray = 15; speak("Cameras are up. You can see all of them now.", 1.1); text("💻", "Mika", "Cameras up. 15 seconds."); }
      if (k === "jax") { A.called.jax = true; const g2 = A.guards.filter(h => h.hp > 0 && !h.boss).sort((a, b2) => Math.hypot(a.x - A.p.x, a.y - A.p.y) - Math.hypot(b2.x - A.p.x, b2.y - A.p.y))[0]; speak("Leave it to me. One of them is going on a smoke break.", .75); if (g2) { g2.hp = 0; text("🕶️", "Jax", "Got one of them to go on a long smoke break."); } }
      if (k === "nova") { A.called.nova = true; A.xray = 8; A.mines.forEach(mn => mn.seen = true); speak("Drone's up. Mines are marked.", 1.2); text("🛰️", "Nova", "Mines marked. Guards for 8 seconds."); }
    }
    b.hidden = true; A.paused = false; A.last = 0;
  });
}
// ---------------------------------------------------------------- drawing
function render(t) {
  const c = A.job.ctx, W = innerWidth, H = innerHeight, T = Math.max(34, Math.min(W / (A.street ? 8.5 : 9.5), 64)), z = T / TS;
  let cx = A.p.x * T, cy = A.p.y * T;
  cx = Math.max(W / 2, Math.min(A.cols * T - W / 2, cx)); cy = Math.max(H / 2, Math.min(A.rows * T - H / 2, cy));
  if (A.cols * T < W) cx = A.cols * T / 2;
  if (A.shake) { cx += (Math.random() - .5) * 16 * A.shake * 3; cy += (Math.random() - .5) * 16 * A.shake * 3; }
  const ox = W / 2 - cx, oy = H / 2 - cy, X = x => ox + x * T, Y = y => oy + y * T;
  c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
  c.imageSmoothingEnabled = true; c.drawImage(A.img, -ox / z, -oy / z, W / z, H / z, 0, 0, W, H);
  c.textAlign = "center"; c.textBaseline = "middle";
  if (A.street) { const dx = X(A.door + .5), dy = Y(.5); c.fillStyle = GANGS[A.job.gang].c; c.beginPath(); c.roundRect(dx - T * .45, dy - T * .5, T * .9, T * .7, 6); c.fill(); c.font = `${T * .5}px system-ui`; c.fillText("🚪", dx, dy - T * .1); }
  // items
  for (const it of A.items) {
    if (it.gone) continue; const x = X(it.x), y = Y(it.y);
    if (it.t === "phone") { c.strokeStyle = "#34d399"; c.lineWidth = 3; c.beginPath(); c.arc(x, y, T * (.42 + .08 * Math.sin(t * 5)), 0, 7); c.stroke(); c.font = `${T * .5}px system-ui`; c.fillText("☎️", x, y); }
    else { c.font = `${T * .45}px system-ui`; c.fillText(it.t === "cash" ? "💵" : "➕", x, y + Math.sin(t * 4 + it.x) * 2); }
  }
  for (const mn of A.mines) if (mn.seen && !mn.boom) { c.fillStyle = "#ef4444"; c.beginPath(); c.arc(X(mn.x), Y(mn.y), T * .16 + Math.sin(t * 8) * 2, 0, 7); c.fill(); c.font = `${T * .35}px system-ui`; c.fillText("💣", X(mn.x), Y(mn.y)); }
  // guards you can see (or that the crew shows you)
  const gc = GANGS[A.job.gang].c;
  for (const g of A.guards) {
    const x = X(g.x), y = Y(g.y); if (x < -T * 8 || x > W + T * 8 || y < -T * 8 || y > H + T * 8) continue;
    const vis = A.xray > 0 || canSee(A.p, g, A.street ? 11 : 9);
    if (g.hp <= 0) { if (vis) { c.fillStyle = "#0008"; c.beginPath(); c.ellipse(x, y, T * .34, T * .2, g.a, 0, 7); c.fill(); c.font = `${T * .3}px system-ui`; c.fillText("💫", x, y); } continue; }
    if (!vis) continue;
    c.globalAlpha = canSee(A.p, g, 20) ? 1 : .55;
    if (g.stun <= 0 && !A.calm && !g.chase) { c.fillStyle = "#fde0471a"; c.beginPath(); c.moveTo(x, y); c.arc(x, y, A.sight * T, g.a - .8, g.a + .8); c.closePath(); c.fill(); }
    person(c, x, y, T * (g.boss ? 1.2 : 1), g.a, g.stun > 0 ? "#64748b" : gc, g.walk || 0, g.wind > 0 ? 1 - g.wind / .42 : 0, true);
    if (g.wind > 0) { c.strokeStyle = "#ef4444"; c.lineWidth = 3; c.beginPath(); c.arc(x, y, T * .6, 0, 7 * (1 - g.wind / .42)); c.stroke(); }
    if (g.chase && g.stun <= 0) { c.font = `bold ${T * .42}px system-ui`; c.fillStyle = "#ef4444"; c.fillText("!", x, y - T * .7); }
    if (g.max > 1 && g.hp < g.max) { c.fillStyle = "#0009"; c.fillRect(x - T * .35, y - T * .62, T * .7, 5); c.fillStyle = "#ef4444"; c.fillRect(x - T * .35, y - T * .62, T * .7 * g.hp / g.max, 5); }
    c.globalAlpha = 1;
  }
  // you
  if (!(A.inv > 0 && A.inv < 1.2 && Math.floor(t * 12) % 2)) person(c, X(A.p.x), Y(A.p.y), T, A.p.a, "#22c55e", A.p.walk || 0, A.p.atk > 0 ? 1 - A.p.atk / .22 : 0, false, A.job.armour);
  A.fx.forEach(f => { const x = X(f.x), y = Y(f.y); c.globalAlpha = Math.min(1, f.life * 2); if (f.txt) { c.font = "bold 14px system-ui"; c.fillStyle = "#86efac"; c.fillText(f.txt, x, y); } else { c.fillStyle = f.c; c.fillRect(x - 3, y - 3, 6, 6); } c.globalAlpha = 1; });
  // darkness: you can see around you, the rest is gloom
  const px = X(A.p.x), py = Y(A.p.y), dark = c.createRadialGradient(px, py, T * (A.street ? 4 : 3), px, py, T * (A.street ? 10 : 8));
  dark.addColorStop(0, "rgba(0,0,0,0)"); dark.addColorStop(1, A.street ? "rgba(0,0,10,.55)" : "rgba(0,0,0,.78)"); c.fillStyle = dark; c.fillRect(0, 0, W, H);
  if (A.xray > 0) { c.fillStyle = `rgba(52,211,153,${.06 + .03 * Math.sin(t * 6)})`; c.fillRect(0, 0, W, H); c.font = "bold 12px system-ui"; c.fillStyle = "#6ee7b7"; c.fillText(`📹 cameras ${Math.ceil(A.xray)}s`, W / 2, H - 120); }
  // which way to go
  if (A.street) { const gx = X(A.door + .5), gy = Y(.5); if (gy < 60) { const a = Math.atan2(gy - py, gx - px); c.save(); c.translate(W / 2, 100); c.rotate(a + Math.PI / 2); c.fillStyle = "#fde047"; c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 6); c.lineTo(-10, 6); c.fill(); c.restore(); c.font = "bold 12px system-ui"; c.fillStyle = "#fde047"; c.fillText(`${TERR[A.job.target].n} · ${Math.max(0, Math.round(A.p.y))}m`, W / 2, 124); } }
  // texts from the crew
  A.texts.forEach((m, k) => { const y = 64 + k * 54, a = Math.min(1, m.life * 2, (4.5 - m.life) * 6); c.globalAlpha = a; c.fillStyle = "#f8fafc"; c.beginPath(); c.roundRect(12, y, W - 24, 46, 14); c.fill(); c.textAlign = "left"; c.fillStyle = "#2563eb"; c.font = "bold 12px system-ui"; c.fillText(`${m.av} ${m.n} · now`, 24, y + 14); c.fillStyle = "#111"; c.font = "14px system-ui"; c.fillText(m.t.length > 52 ? m.t.slice(0, 50) + "…" : m.t, 24, y + 32); c.textAlign = "center"; c.globalAlpha = 1; });
  // joystick
  if (A.joy) { c.strokeStyle = "#ffffff55"; c.lineWidth = 3; c.beginPath(); c.arc(A.joy.x, A.joy.y, 40, 0, 7); c.stroke(); const dx = A.joy.cx - A.joy.x, dy = A.joy.cy - A.joy.y, d = Math.min(40, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); c.fillStyle = "#ffffff88"; c.beginPath(); c.arc(A.joy.x + Math.cos(a) * d, A.joy.y + Math.sin(a) * d, 18, 0, 7); c.fill(); }
  else if (A.texts.length === 0) { c.font = "bold 13px system-ui"; c.fillStyle = "#ffffffaa"; c.fillText(A.street ? "Drag to run · 👊 to fight · stay out of the cones" : "Sneak up behind them and 👊", W / 2 - 30, H - 34); }
  if (A.flash) { c.fillStyle = `rgba(239,68,68,${A.flash})`; c.fillRect(0, 0, W, H); }
  $("rCrew").textContent = "❤️".repeat(Math.max(0, A.job.hearts)) + "🖤".repeat(Math.max(0, 3 - A.job.hearts)) + (A.job.armour ? "🦺" : "");
  $("rInfo").textContent = A.street ? "🏃 " + TERR[A.job.target].n : `👹 ${A.guards.filter(g => g.hp > 0).length} left`;
  $("rCash").textContent = "💵 " + money(G.cash + A.job.cash);
}
// a little top-down person: shoulders, head, swinging arms, and a weapon for the guards
function person(c, x, y, T, a, col, walk, swing, armed, armour) {
  c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2);
  const s = T / 40, sw = Math.sin(walk) * 4 * s;
  c.fillStyle = "#0006"; c.beginPath(); c.ellipse(0, 3 * s, 14 * s, 10 * s, 0, 0, 7); c.fill();
  c.fillStyle = shade(col, -.25); c.beginPath(); c.arc(-11 * s, -sw, 4.5 * s, 0, 7); c.fill(); c.beginPath(); c.arc(11 * s, sw - swing * 12 * s, 4.5 * s, 0, 7); c.fill();
  c.fillStyle = armour ? "#93c5fd" : col; c.beginPath(); c.ellipse(0, 0, 12 * s, 8 * s, 0, 0, 7); c.fill(); c.strokeStyle = "#0008"; c.lineWidth = 1.5 * s; c.stroke();
  c.fillStyle = "#e8b48a"; c.beginPath(); c.arc(0, -1 * s, 6.2 * s, 0, 7); c.fill();
  c.fillStyle = armed ? "#111" : "#3f2a1c"; c.beginPath(); c.arc(0, 0, 6.2 * s, 0, Math.PI); c.fill();
  if (armed) { c.strokeStyle = "#a8a29e"; c.lineWidth = 3 * s; c.lineCap = "round"; c.beginPath(); c.moveTo(11 * s, sw - swing * 12 * s); c.lineTo(11 * s + Math.sin(swing * 2) * 10 * s, sw - 18 * s - swing * 10 * s); c.stroke(); }
  if (swing > 0 && !armed) { c.strokeStyle = "#fff8"; c.lineWidth = 3 * s; c.beginPath(); c.arc(0, 0, 22 * s, -Math.PI / 2 - 1 + swing * 1.2, -Math.PI / 2 + swing * 1.2); c.stroke(); }
  c.restore();
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }

// ---------------------------------------------------------------- the end of a job
function finish(win) {
  const j = A.job, i = j.target, nd = TERR[i], victim = G.own[i];
  A.done = true; removeEventListener("resize", j.fit); hush();
  G.cash = Math.max(0, G.cash + j.cash);
  const lines = [];
  if (j.cash) lines.push(`+${money(j.cash)} picked up`);
  if (win) {
    const pay = 100 + tierOf(i) * 80 + j.hearts * 25; G.cash += pay; lines.push(`+${money(pay)} for the job`);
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
  const where = A.street ? "on the way there" : "inside";
  setTimeout(() => {
    const c = Room.card(`<h1>${win ? (i === VAULT ? "VAULT CRACKED! 💰" : `${nd.n} is yours`) : "Caught"}</h1>
      <p>${win ? `${"❤️".repeat(j.hearts)} You made it out.` : `They got you ${where}.`}<br>${lines.join("<br>")}${i === VAULT && win ? "<br>The Fixer: \"Pleasure doing business.\"" : ""}<br><b style="color:#86efac">💵 ${money(G.cash)}</b></p>
      <button id="sMap">Back to the city</button>${win ? "" : `<button class="sec" id="sAgain">Try again</button>`}`);
    runEl.hidden = true; A = null;
    c.querySelector("#sMap").onclick = () => { Room.hide(); if (win) mapSel = null; showMap(true); };
    const a = c.querySelector("#sAgain"); if (a) a.onclick = () => { Room.hide(); startRun(i); };
  }, 900);
}
// the old board raid isn't used in the story any more; these keep hotline.html's hooks quiet
function storyEnd() {} function storyText() {} function storyTap() { return false; } function drawStory() {} function phone() {} function msg() {}

// the menu's first button starts the story
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "Story (single player)") b.textContent = "Story (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
