// ================================================================ HOTLINE: KINGPIN (single player story)
// Inspired by Scam Line: everyone is alone in a room with a phone. You start in your safehouse with one burner phone
// and three calls of credit. Walk from territory to territory (an hour each), search for landlines and phone numbers,
// listen in on the gangs, then use what you know: sell it, warn people, lie, pay for protection, hire a hitman.
// Gangs plant bombs. When the victim calls asking for the code, you can give the real one, a fake one, or nothing,
// and a bomb that goes off wipes that territory off the map. Bring down all four gangs to open the Vault.
// Loaded after hotline.html's own script, so it shares its globals ($, Room, esc, mode, over, ...).
const GANGS = {
  you: { n: "You", c: "#22c55e" },
  rats: { n: "Dock Rats", boss: "Rat King", av: "🐀", c: "#3b82f6", t: 0, pitch: .7, lts: ["Eel", "Barnacle Bill"], trait: "💰 Greedy: loves a bribe, sells out anyone", greed: 1.6, lies: .15, temper: 1, para: 1 },
  chop: { n: "Chop Kings", boss: "Big Wrench", av: "🔧", c: "#f97316", t: 1, pitch: .6, lts: ["Lugnut", "Sparks"], trait: "😡 Hot-headed: easy to fool into a war", greed: 1, lies: .1, temper: 1.6, para: .9 },
  lucky: { n: "Lucky Seven", boss: "Madame Seven", av: "🎰", c: "#a855f7", t: 2, pitch: 1.3, lts: ["Dice", "Velvet Joe"], trait: "🃏 Gambler: makes deals, lies a lot", greed: 1.2, lies: .45, temper: 1.1, para: 1 },
  synd: { n: "The Syndicate", boss: "Mr. Grey", av: "🏢", c: "#ef4444", t: 3, pitch: .9, lts: ["Agent Blue", "The Accountant"], trait: "🧐 Paranoid: notices snooping fast", greed: .8, lies: .2, temper: .9, para: 1.8 },
  vault: { n: "The Vault", c: "#eab308", t: 4 },
  ruin: { n: "Rubble", c: "#27272a" },
};
const GKEYS = ["rats", "chop", "lucky", "synd"];
// ph: a landline somewhere here; num: a phone number written down somewhere here
const TERR = [
  { n: "Safehouse", g: "you", x: 150, y: 398, ph: 1 },
  { n: "Pier 9", g: "rats", x: 92, y: 372, ph: 1, num: "vince" }, { n: "Fish Market", g: "rats", x: 210, y: 374, ph: 1 }, { n: "Crane Yard", g: "rats", x: 262, y: 318 },
  { n: "Customs Shed", g: "rats", x: 152, y: 332, ph: 1, num: "rats" }, { n: "Lighthouse", g: "rats", x: 38, y: 318, ph: 1 },
  { n: "Loading Bay", g: "chop", x: 72, y: 268 }, { n: "Chop Shop", g: "chop", x: 150, y: 278, ph: 1, num: "chop" }, { n: "Cold Storage", g: "chop", x: 236, y: 262, ph: 1 },
  { n: "Pallet Maze", g: "chop", x: 108, y: 222 }, { n: "Scrapyard", g: "chop", x: 198, y: 220, ph: 1, num: "mika" },
  { n: "Back Alley", g: "lucky", x: 40, y: 182, ph: 1 }, { n: "Kitchen", g: "lucky", x: 145, y: 176, ph: 1, num: "lucky" }, { n: "Card Room", g: "lucky", x: 252, y: 178 },
  { n: "Security Office", g: "lucky", x: 94, y: 138, ph: 1 }, { n: "High Rollers", g: "lucky", x: 204, y: 132, ph: 1 },
  { n: "Tower Lobby", g: "synd", x: 150, y: 98, ph: 1, num: "synd" }, { n: "Server Floor", g: "synd", x: 66, y: 80, ph: 1 }, { n: "Penthouse", g: "synd", x: 236, y: 78, ph: 1, num: "ghost" },
  { n: "Helipad", g: "synd", x: 280, y: 132 },
  { n: "The Vault", g: "vault", x: 150, y: 34 },
];
const FERRY = [[5, 11], [3, 13]];   // boat routes across the water
const VAULT = TERR.length - 1, HOME = 0;
const PEOPLE = {
  fixer: { n: "The Fixer", av: "🎩", sub: "Free to call. Hints, credit, black market", pitch: .85 },
  mika: { n: "Mika", av: "💻", sub: "Hacker: sees any territory through its cameras", pitch: 1.1 },
  vince: { n: "Vince", av: "🔪", sub: "Hitman: cheap, talks if he's caught", pitch: .8, p: 150, skill: 45, heat: 25 },
  ghost: { n: "The Ghost", av: "👻", sub: "Hitman: expensive, never leaves a trace", pitch: .7, p: 450, skill: 78, heat: 8 },
};
const SHOP = [
  { id: "sim", n: "SIM card", d: "+3 calls on your burner", p: 40, av: "📶" },
  { id: "fakeid", n: "Fake IDs", d: "Every gang's suspicion of you drops by 20", p: 150, av: "🪪" },
  { id: "vest", n: "Kevlar vest", d: "Saves you once when you get caught", p: 250, av: "🦺" },
];
const SKEY = "drex-hotline-world";
const pick1 = a => a[Math.random() * a.length | 0];
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const money = n => "$" + Math.round(n).toLocaleString();
const gn = g => `<b style="color:${GANGS[g].c}">${GANGS[g].av || ""} ${GANGS[g].n}</b>`;
let ST = null, G = null;

// ---------------------------------------------------------------- the territories: Voronoi cells inside the coastline
const LAND = Array.from({ length: 28 }, (_, k) => { const a = k / 28 * Math.PI * 2; return [150 + Math.cos(a) * 150, 215 + Math.sin(a) * 214]; });
function clip(poly, a, b) {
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

// ---------------------------------------------------------------- a new city
function freshGame() {
  const own = TERR.map(t => t.g), str = TERR.map(t => GANGS[t.g].lts ? 2 + GANGS[t.g].t + rnd(0, 2) : 0), vips = [];
  GKEYS.forEach(g => {
    const land = own.map((o, i) => o === g ? i : -1).filter(i => i >= 0);
    const inner = land.filter(i => [...ADJ[i]].every(j => own[j] === g || j === VAULT)), bossAt = pick1(inner.length ? inner : land);
    vips.push({ id: g + "0", g, n: GANGS[g].boss, boss: true, at: bossAt, alive: true });
    GANGS[g].lts.forEach((n, k) => vips.push({ id: g + (k + 1), g, n, boss: false, at: pick1(land.filter(i => i !== bossAt)), alive: true }));
    str[bossAt] += 2;
  });
  const rel = {}; GKEYS.forEach(a => { rel[a] = {}; GKEYS.forEach(b => { if (a !== b) rel[a][b] = rnd(10, 30); }); });
  const g0 = { day: 1, hour: 22, hours: 0, tickIn: 3, at: HOME, hearts: 3, cash: 150, credit: 3, vest: 0, contacts: { fixer: true }, seen: {}, phones: {}, searched: {}, numTaken: {},
    own, str, vips, known: {}, notes: [], news: [], heat: { rats: 0, chop: 0, lucky: 0, synd: 0 }, trust: { rats: 20, chop: 20, lucky: 20, synd: 20 }, rel, pacts: [],
    prot: {}, bombs: [], ruin: {}, contracts: [], hits: [], leaks: [], wars: [], fallen: {}, arrows: [], tut: 0, intro: false, won: false, lost: false, lastCall: false, bribe: null, intel: {} };
  return g0;
}
function loadCity() { try { const v = JSON.parse(localStorage.getItem(SKEY)); if (v && v.own && v.own.length === TERR.length && v.vips) return Object.assign(freshGame(), v); } catch (e) {} return freshGame(); }
function saveCity() { try { localStorage.setItem(SKEY, JSON.stringify(G)); } catch (e) {} }
G = loadCity();
const vip = id => G.vips.find(v => v.id === id);
const gangAlive = g => !G.fallen[g];
const isGang = o => !!(GANGS[o] && GANGS[o].lts);
const adj = i => [...ADJ[i]].filter(j => !G.ruin[j]);
const landOf = g => G.own.map((o, i) => o === g && !G.ruin[i] ? i : -1).filter(i => i >= 0);
const current = id => { const k = G.known[id], v = vip(id); return !!(k && v && v.alive && !v.flipped && k.h >= G.hours - 3); };
const fresh = id => { const k = G.known[id], v = vip(id); return !!(k && v && v.alive && !v.flipped && k.at === v.at); };
const pactOf = (a, b) => (G.pacts || []).find(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
const topEnemy = g => GKEYS.filter(x => x !== g && gangAlive(x)).sort((a, b) => G.rel[g][b] - G.rel[g][a])[0];
const bossOf = g => (G.vips.find(v => v.g === g && v.boss && v.alive && !v.flipped) || { n: GANGS[g].boss }).n;
const she = g => bossOf(g) === "Madame Seven";
const he = (g, cap) => { const w = she(g) ? "she" : "he"; return cap ? w[0].toUpperCase() + w.slice(1) : w; };
const him = g => she(g) ? "her" : "him";
const protCost = g => 60 + GANGS[g].t * 30;
const clock = () => `${String(G.hour).padStart(2, "0")}:00`;
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }
function see(i) { G.seen[i] = true; }
function lookAround() { see(G.at); adj(G.at).forEach(see); }
function risk(i) {   // chance of being caught for each hour you spend here
  const g = G.own[i]; if (!isGang(g) || G.prot[g] > 0 || G.hours < 6) return 0;
  // mostly about how much they suspect you: a stranger walking through is rarely bothered
  return Math.min(.35, G.str[i] * .004 + G.heat[g] / 200);
}
function note(k, text, extra) {   // write something down in the notebook (newest first, no duplicates)
  if (G.notes.some(n => n.text === text)) return false;
  G.notes.unshift(Object.assign({ k, text, h: G.hours }, extra || {})); if (G.notes.length > 40) G.notes.pop(); return true;
}
function learnVip(v, at, src) { G.known[v.id] = { at, h: G.hours, src: src || null }; note("vip", `${v.boss ? "👑" : "⭐"} ${v.n} (${GANGS[v.g].n}) is in ${TERR[at].n}${src ? `, says ${GANGS[src].boss}` : ""}`, { id: v.id, at, src: src || null }); }
function news(icon, html) { G.news.unshift([icon, html, clock()]); if (G.news.length > 40) G.news.pop(); }

// ---------------------------------------------------------------- styles and overlays
const css = document.createElement("style");
css.textContent = `
#map{position:fixed;inset:0;z-index:8;background:#06131f;display:flex;flex-direction:column}
#map[hidden],#callUI[hidden],#shop[hidden]{display:none}
#mapTop{display:flex;gap:5px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 8px 6px;background:#06131fee;z-index:2;font-weight:800}
#mapTop .t{flex:1;color:#34d399;font-size:15px;white-space:nowrap}#mapTop b{background:#0008;border:1px solid #ffffff22;border-radius:12px;padding:4px 7px;font-size:13px;white-space:nowrap}
#mapTop button,#brief button,.mbtn{border:0;border-radius:12px;padding:7px 11px;background:#ffffff1a;color:#fff;font-weight:800;font-size:13px;cursor:pointer}
#gbar{display:flex;gap:5px;padding:0 6px 6px;background:#06131fee}
.gchip{flex:1;min-width:0;border:0;border-radius:12px;padding:4px 3px;color:#fff;font:800 11px system-ui;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.15;border-bottom:3px solid #0006}
.gchip span{font-size:16px}.gchip i{font-style:normal;font-weight:700;font-size:10px;white-space:nowrap}.gchip.dead{opacity:.35;filter:grayscale(1)}.gchip.unk{background:#1e293b!important;opacity:.7}
#scroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;min-height:0}
#scroll svg{display:block}.terr{cursor:pointer}.terr.sel{filter:brightness(1.4)}
#brief{position:relative;margin:0 8px;background:#0b1220f2;border:1px solid #ffffff22;border-radius:16px;padding:10px 12px;font-size:13px;color:#cbd5e1;max-height:40vh;overflow:auto}
#brief h3{color:#fff;font-size:16px;margin-bottom:2px}
#brief .acts{display:flex;flex-direction:column;gap:6px;margin-top:8px}
#brief .act{display:flex;align-items:center;gap:10px;text-align:left;background:#16203a;padding:9px 10px;font-size:14px}
#brief .act span{font-size:22px}#brief .act span+span{font-size:14px}#brief .act small{display:block;color:#94a3b8;font-weight:600;font-size:11.5px}#brief .act em{margin-left:auto;font-style:normal;color:#fde047;font-size:12px;white-space:nowrap}
#brief .act:disabled{opacity:.4}#brief .act.go{background:#14532d}#brief .act.warn{background:#7f1d1d}
#bar{display:flex;gap:8px;padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
#bar button{flex:1;border:0;border-radius:14px;padding:12px 6px;font-weight:800;font-size:14px;color:#fff;background:#1e293b;cursor:pointer;position:relative}
#bar #bPhone{flex:1.4;background:linear-gradient(180deg,#16a34a,#14532d)}
#bar em{position:absolute;top:-6px;right:6px;background:#ef4444;border-radius:10px;padding:1px 6px;font-style:normal;font-size:11px}
.heat{height:6px;border-radius:3px;background:#ffffff1a;overflow:hidden;margin-top:3px}.heat i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#ef4444)}
#toast{position:fixed;left:10px;right:10px;top:calc(96px + env(safe-area-inset-top));z-index:12;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#toast div{background:#f8fafc;color:#111;border-radius:14px;padding:8px 12px;font-size:14px;box-shadow:0 8px 20px #0008;animation:tin .25s}
#toast div b{display:block;color:#2563eb;font-size:12px}@keyframes tin{from{transform:translateY(-10px);opacity:0}}
#callUI{position:fixed;inset:0;z-index:30;background:linear-gradient(180deg,#0f2a22,#04070c);display:flex;flex-direction:column;align-items:center;padding:calc(40px + env(safe-area-inset-top)) 20px calc(30px + env(safe-area-inset-bottom));color:#fff}
#callUI .cav{font-size:64px;width:120px;height:120px;border-radius:50%;background:#ffffff14;display:grid;place-items:center;margin-top:16px}
#callUI .cav.ring{animation:ring .5s infinite alternate}@keyframes ring{to{box-shadow:0 0 0 18px #34d39922}}
#callUI h3{font:800 26px system-ui;margin-top:14px;text-align:center}#callUI .cst{color:#8aa0b8;margin-top:4px;text-align:center}
#callUI .clines{flex:1;width:min(100%,380px);margin-top:18px;display:flex;flex-direction:column;gap:8px;overflow:auto}
#callUI .clines p{background:#ffffff12;border-radius:14px;padding:9px 12px;font-size:15px;line-height:1.35;animation:cl .3s}@keyframes cl{from{opacity:0;transform:translateY(8px)}}
#callUI .cbtns{display:flex;flex-direction:column;gap:8px;width:min(100%,380px)}
#callUI .round{border:0;width:70px;height:70px;border-radius:50%;color:#fff;font-size:28px;cursor:pointer;box-shadow:0 8px 20px #0008}
#callUI .rrow{display:flex;gap:16px;justify-content:center}
#callUI .deal{border:0;border-radius:16px;padding:13px;font-weight:800;font-size:15px;cursor:pointer}
#shop{position:fixed;inset:0;z-index:25;background:#000b;display:flex;align-items:center;justify-content:center;padding:14px}
#shop .bx{width:min(400px,100%);max-height:100%;overflow:auto;background:#0b1220;border:1px solid #ffffff22;border-radius:20px;padding:16px;color:#cbd5e1;font-size:14px}
#shop h3{color:#fde047;font-size:20px;margin-bottom:4px}#shop h4{color:#fff;margin:12px 0 2px;font-size:15px}
#shop button.it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-radius:14px;padding:11px 12px;margin-top:8px;background:#16203a;color:#fff;font:700 14px system-ui;cursor:pointer}
#shop button small{display:block;color:#94a3b8;font-weight:600;font-size:12px}#shop button:disabled{opacity:.4}
#shop .x{margin-top:12px;width:100%;border:0;border-radius:14px;padding:12px;background:#334155;color:#fff;font-weight:800;font-size:15px}
#shop .ev{display:flex;gap:10px;padding:7px 0;border-bottom:1px solid #ffffff10;line-height:1.35;font-size:13.5px}#shop .ev span:first-child{font-size:18px;flex:none;width:26px;text-align:center}
#shop .tabs{display:flex;gap:6px;margin:6px 0}#shop .tabs button{flex:1;border:0;border-radius:10px;padding:8px;background:#1e293b;color:#cbd5e1;font-weight:800}#shop .tabs button.on{background:#2563eb;color:#fff}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.pad button{border:0;border-radius:14px;padding:16px;font:800 22px system-ui;background:#1e293b;color:#fff}
.code{font:800 40px ui-monospace,monospace;letter-spacing:10px;text-align:center;color:#fde047;background:#000;border-radius:12px;padding:10px;margin-top:8px}`;
document.head.appendChild(css);
const el = id => { const d = document.createElement("div"); d.id = id; d.hidden = true; document.body.appendChild(d); return d; };
const mapEl = el("map"), callEl = el("callUI"), shopEl = el("shop"), toastEl = el("toast"); toastEl.hidden = false;
function toast(who, text) {
  const p = PEOPLE[who], g = GANGS[who], d = document.createElement("div");
  const head = p ? `${p.av} ${p.n}` : g && g.lts ? `${g.av} ${bossOf(who)}` : who;
  if (g && g.lts) d.style.borderLeft = `6px solid ${g.c}`;
  d.innerHTML = `<b>${head} · ${clock()}</b>${text}`; toastEl.append(d); while (toastEl.children.length > 2) toastEl.firstChild.remove();
  setTimeout(() => d.remove(), 5000); Room.sound(880, .07, "sine", .04); if (navigator.vibrate) navigator.vibrate(25);
}
function panel(html) { shopEl.innerHTML = `<div class="bx">${html}</div>`; shopEl.hidden = false; const x = $("shX"); if (x) x.onclick = () => { shopEl.hidden = true; }; }
function choose(title, opts, then, sub) {
  panel(`<h3>${title}</h3>${sub || ""}${opts.map(o => `<button class="it" data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span style="font-size:24px">${o[1]}</span><span style="flex:1">${o[2]}<small>${o[3]}</small></span></button>`).join("")}<button class="x" id="shX">Back</button>`);
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { shopEl.hidden = true; then(b.dataset.k); });
}
function info(title, html, btn, then) {
  panel(`<h3>${title}</h3><div style="line-height:1.45">${html}</div><button class="x" id="shOk" style="background:#2563eb">${btn || "OK"}</button>`);
  $("shOk").onclick = () => { shopEl.hidden = true; if (then) then(); };
}

// ---------------------------------------------------------------- the map
let mapSel = null;
function mapSVG() {
  const terr = TERR.map((t, i) => {
    const o = G.own[i], known = G.seen[i] || o === "you", c = G.ruin[i] ? "#18181b" : known ? GANGS[o].c : "#334155", pts = CELLS[i].map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    return `<polygon class="terr${i === mapSel ? " sel" : ""}" data-i="${i}" points="${pts}" fill="${c}" fill-opacity="${G.ruin[i] ? .95 : known ? .76 : .55}" stroke="#06131f" stroke-width="2.6" stroke-linejoin="round"/>`;
  }).join("");
  const arrows = (G.arrows || []).filter(([a, b]) => G.seen[a] || G.seen[b]).map(([a, b, won]) => {
    const A = TERR[a], B = TERR[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    return `<line x1="${A.x + ux * 10}" y1="${A.y + uy * 10}" x2="${B.x - ux * 13}" y2="${B.y - uy * 13}" stroke="${won ? "#fde047" : "#fff"}" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#ah)"><animate attributeName="stroke-dashoffset" from="16" to="0" dur=".8s" repeatCount="indefinite"/></line>`; }).join("");
  const ferries = FERRY.map(([a, b]) => { const A = TERR[a], Bt = TERR[b], mx = (A.x + Bt.x) / 2, my = (A.y + Bt.y) / 2, ox = mx < 150 ? -46 : 46;
    return `<path d="M${A.x},${A.y} Q${mx + ox},${my} ${Bt.x},${Bt.y}" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 3" opacity="${G.ruin[a] || G.ruin[b] ? .15 : .7}"/><text x="${mx + ox * .62}" y="${my}" font-size="8" text-anchor="middle">⛴️</text>`; }).join("");
  const near = new Set(adj(G.at));
  const labels = TERR.map((t, i) => {
    const o = G.own[i], g = GANGS[o], known = G.seen[i] || o === "you", gang = isGang(o) && known;
    if (G.ruin[i]) return `<g pointer-events="none"><text x="${t.x}" y="${t.y + 4}" font-size="13" text-anchor="middle">💥</text><text x="${t.x}" y="${t.y + 17}" font-size="6.5" font-weight="800" text-anchor="middle" fill="#a1a1aa" stroke="#06131f" stroke-width="2" paint-order="stroke">${t.n} (gone)</text></g>`;
    const army = i === HOME ? "🏠" : i === VAULT ? "💰" : gang && G.intel[i] >= G.hours - 3 ? G.str[i] : known ? (g.av || "?") : "?";
    const icons = G.vips.filter(v => v.alive && !v.flipped && G.known[v.id] && G.known[v.id].at === i).map(v => `<tspan opacity="${current(v.id) ? 1 : .4}">${v.boss ? "👑" : "⭐"}</tspan>`).join("");
    const bomb = G.bombs.find(b => b.at === i && (b.seen || G.notes.some(n => n.k === "bomb" && n.b === b.id)));
    return `<g pointer-events="none">${near.has(i) ? `<circle cx="${t.x}" cy="${t.y}" r="12" fill="none" stroke="#86efac" stroke-width="1.2" stroke-dasharray="2 2"><animate attributeName="r" values="11;13;11" dur="1.6s" repeatCount="indefinite"/></circle>` : ""}
      <circle cx="${t.x}" cy="${t.y}" r="9" fill="${gang ? shade(g.c, -.55) : "#06131f"}" stroke="#fff" stroke-width="${gang ? 1.2 : .6}" stroke-opacity=".8"/>
      <text x="${t.x}" y="${t.y + 3.4}" font-size="9.5" font-weight="900" text-anchor="middle" fill="#fff">${army}</text>
      <text x="${t.x}" y="${t.y + 19}" font-size="7" font-weight="800" text-anchor="middle" fill="${known ? "#fff" : "#94a3b8"}" stroke="#06131f" stroke-width="2.2" paint-order="stroke">${t.n}</text>
      ${icons ? `<text x="${t.x}" y="${t.y - 11}" font-size="8" text-anchor="middle">${icons}</text>` : ""}
      ${G.phones[i] ? `<text x="${t.x + 12}" y="${t.y + 3}" font-size="7">☎️</text>` : ""}
      ${bomb ? `<text x="${t.x - 13}" y="${t.y + 3}" font-size="8">💣</text><text x="${t.x - 13}" y="${t.y + 11}" font-size="5.5" font-weight="900" text-anchor="middle" fill="#fca5a5">${bomb.t * 3}h</text>` : ""}</g>`;
  }).join("");
  const me = TERR[G.at];
  const pin = `<g pointer-events="none"><circle cx="${me.x}" cy="${me.y}" r="15" fill="#22c55e" opacity=".25"><animate attributeName="r" values="12;18;12" dur="1.4s" repeatCount="indefinite"/></circle><text x="${me.x}" y="${me.y - 12}" font-size="15" text-anchor="middle">🧍</text></g>`;
  const coast = LAND.map(p => p.join(",")).join(" ");
  return `<svg viewBox="-28 -24 356 470" width="100%" height="100%">
    <defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="11"/></filter>
    <pattern id="wave" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 8q5.5-5 11 0t11 0" fill="none" stroke="#1e3a5f" stroke-width="1"/></pattern>
    <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fff"/></marker></defs>
    <rect x="-28" y="-24" width="356" height="470" fill="#0b2239"/><rect x="-28" y="-24" width="356" height="470" fill="url(#wave)"/>
    <g filter="url(#wob)"><polygon points="${coast}" fill="#d6c7a1" stroke="#d6c7a1" stroke-width="10" stroke-linejoin="round"/><polygon points="${coast}" fill="#2a2f25"/>${terr}</g>
    ${ferries}${arrows}${labels}${pin}
    <text x="150" y="438" font-size="9" text-anchor="middle" fill="#7dd3fc" opacity=".8" font-weight="800">THE HARBOUR</text></svg>`;
}
function gangBar() {
  return GKEYS.map(g => { const gd = GANGS[g], met = landOf(g).some(i => G.seen[i]) || G.contacts[g];
    if (!met) return `<button class="gchip unk" data-g="${g}"><span>❔</span>???<i>not met yet</i></button>`;
    return `<button class="gchip${G.fallen[g] ? " dead" : ""}" data-g="${g}" style="background:linear-gradient(180deg,${gd.c},${shade(gd.c, -.45)})"><span>${gd.av}</span>${gd.n.replace("The ", "")}<i>${G.fallen[g] ? "💀 finished" : `🔥${Math.round(G.heat[g])} 💬${Math.round(G.trust[g])}${G.prot[g] > 0 ? " 🛡️" : ""}`}</i></button>`; }).join("");
}
function showMap(keepScroll) {
  mode = "story"; ST = null; over = true; Room.hide(); lookAround();
  const sc = $("scroll"), keep = keepScroll && sc ? [sc.scrollLeft, sc.scrollTop] : null;
  const unread = G.notes.filter(n => n.h >= G.hours - 1).length;
  mapEl.innerHTML = `<div id="mapTop"><span class="t">📱 Hotline</span><b>🕐 ${clock()}</b><b>${"❤️".repeat(Math.max(0, G.hearts))}${G.vest ? "🦺" : ""}</b><b>💵${Math.round(G.cash)}</b><button id="mBack">✕</button></div>
    <div id="gbar">${gangBar()}</div><div id="scroll"><div id="world">${mapSVG()}</div></div><div id="brief"></div>
    <div id="bar"><button id="bPhone">📱 Burner · ${G.credit} 📶</button><button id="bNotes">📒 Notes${unread ? `<em>${unread}</em>` : ""}</button><button id="bMe">📍 Me</button></div>`;
  mapEl.hidden = false;
  const w = $("world"), W = Math.max(innerWidth * 1.7, 600); w.style.width = W + "px"; w.style.height = W * 470 / 356 + "px";
  const s2 = $("scroll"), centre = i => { const f = TERR[i]; s2.scrollLeft = (f.x + 28) / 356 * W - s2.clientWidth / 2; s2.scrollTop = (f.y + 24) / 470 * (W * 470 / 356) - s2.clientHeight / 2; };
  if (keep) { s2.scrollLeft = keep[0]; s2.scrollTop = keep[1]; } else centre(G.at);
  mapEl.querySelectorAll(".terr").forEach(p => p.onclick = () => { const i = +p.dataset.i; mapSel = i === G.at ? null : i; Room.sound(520, .04); showMap(true); });
  mapEl.querySelectorAll(".gchip").forEach(c => c.onclick = () => gangInfo(c.dataset.g));
  $("mBack").onclick = () => location.reload();
  $("bPhone").onclick = () => openPhone(false); $("bNotes").onclick = () => notebook("notes"); $("bMe").onclick = () => { mapSel = null; showMap(); };
  brief();
  if (!G.intro) { G.intro = true; saveCity(); setTimeout(() => incoming(introCall()), 500); }
  else if (pendingCalls.length && callEl.hidden && shopEl.hidden) setTimeout(() => callEl.hidden && shopEl.hidden && pendingCalls.length && incoming(pendingCalls.shift()), 700);
}
const act = (id, av, title, sub, cost, ok = true, cls = "") => `<button class="act mbtn ${cls}" data-a="${id}" ${ok ? "" : "disabled"}><span>${av}</span><span>${title}<small>${sub}</small></span><em>${cost}</em></button>`;
function placeLine(i) {
  const o = G.own[i];
  if (G.ruin[i]) return "Nothing left but rubble.";
  if (i === HOME) return "Your safehouse. Safe here.";
  if (i === VAULT) return "The Vault. It opens for whoever brings down all four gangs.";
  if (!G.seen[i]) return "You don't know who runs this place yet.";
  const r = risk(i);
  return `Run by ${gn(o)} · ${G.prot[o] > 0 ? `<b style="color:#86efac">🛡️ protected ${G.prot[o]}h</b>` : r ? `<b style="color:${r > .15 ? "#f87171" : "#fde047"}">⚠️ ${Math.round(r * 100)}% chance they catch you each hour</b>` : "safe for now"}`;
}
function brief() {
  const b = $("brief");
  if (G.lost) { b.innerHTML = `<h3>💀 It's over</h3>${G.lostWhy || "They got you."}<div class="acts"><button class="act mbtn" id="bNew"><span>🔁</span><span>Start a new city</span></button></div>`; $("bNew").onclick = newCity; return; }
  if (G.won) { b.innerHTML = `<h3>👑 You're the Kingpin</h3>All four gangs are finished and the Vault is yours, on day ${G.day}.<div class="acts"><button class="act mbtn" id="bNew"><span>🔁</span><span>Start a new city</span></button></div>`; $("bNew").onclick = newCity; return; }
  // somewhere else on the map
  if (mapSel != null && mapSel !== G.at) {
    const i = mapSel, near = adj(G.at).includes(i), bomb = G.bombs.find(x => x.at === i && x.seen);
    let h = `<h3>${TERR[i].n}</h3>${placeLine(i)}`;
    if (G.intel[i] >= G.hours - 3) h += `<br>Guards: <b style="color:#fff">${G.str[i]}</b>`;
    if (bomb) h += `<br><b style="color:#f87171">💣 There's a bomb here. ${bomb.t * 3} hours left.</b>`;
    h += `<div class="acts">`;
    if (G.ruin[i]) h += "";
    else if (near) h += act("go:" + i, "🚶", `Walk to ${TERR[i].n}`, "Takes an hour", "1h", true, "go");
    else h += `<div style="color:#94a3b8">Too far. You can only walk to places next to you (green rings).</div>`;
    h += `</div>`;
    b.innerHTML = h;
  } else {
    // where you are
    const i = G.at, o = G.own[i], gang = isGang(o);
    const bomb = G.bombs.find(x => x.at === i);
    let h = `<h3>📍 ${TERR[i].n}</h3>${placeLine(i)}<div class="acts">`;
    if (bomb && bomb.seen) h += act("defuse", "💣", "Defuse the bomb", `${bomb.t * 3} hours left. Needs a 4-digit code`, "code", true, "warn");
    if (G.phones[i]) h += act("land", "☎️", "Use the landline", "Calls from here are free", "free", true, "go");
    if (!G.searched[i] || G.searched[i] < 2) h += act("search", "🔍", "Search the place", G.searched[i] ? "Look again, more carefully" : "Phones, numbers, cash, anything", "1h");
    if (gang) h += act("listen", "👂", `Listen in on ${GANGS[o].n}`, "Overhear secrets: hideouts, plans, bomb codes", "1h");
    if (gang && !(G.prot[o] > 0)) h += act("prot", "🛡️", `Pay ${GANGS[o].n} for protection`, "Safe in all their land for 12 hours", money(protCost(o)), G.cash >= protCost(o));
    if (i === HOME) h += act("shop", "🛒", "Black market", "Burner credit, fake IDs, a vest", "");
    h += act("wait", "⏳", i === HOME ? "Rest" : "Lie low", i === HOME ? "Gangs cool off. Every 4 hours: ❤️ +1" : "Let an hour pass", "1h");
    h += `</div>`;
    b.innerHTML = h;
  }
  b.querySelectorAll(".act").forEach(x => x.onclick = () => doAct(x.dataset.a));
  tutorial();
}
function newCity() { G = freshGame(); mapSel = null; pendingCalls.length = 0; saveCity(); showMap(); }

// ---------------------------------------------------------------- the Fixer walks you in, one step at a time
const TUT = [
  [g => g.at !== HOME || g.hours > 1, "Tap a place next to you (green ring), then walk there. Start with the docks."],
  [g => Object.keys(g.searched).length > 0, "You're out. 🔍 Search the place: phones, numbers, cash."],
  [g => g.notes.length > 0, "Now 👂 listen in on the gang that runs this place. Secrets are worth money."],
  [g => Object.keys(g.contacts).length > 2, "I put Mika in your phone 💻. Keep searching places for more numbers: bosses, hitmen."],
  [g => g.told, "Call a boss 📱 and tell them something. The truth, or a lie. Make the gangs fight each other."],
];
function tutorial() {
  while (G.tut < TUT.length && TUT[G.tut][0](G)) { G.tut++; if (G.tut === 3) G.contacts.mika = true; }
  if (G.tut < TUT.length && tutorial.last !== G.tut) { tutorial.last = G.tut; setTimeout(() => toast("fixer", TUT[G.tut][1]), 600); }
}

// ---------------------------------------------------------------- what you do where you are
function doAct(a) {
  const [k, arg] = a.split(":"), i = G.at, o = G.own[i];
  if (k === "go") return pass(() => { G.at = +arg; mapSel = null; lookAround(); const bomb = G.bombs.find(x => x.at === G.at); if (bomb && G.notes.some(n => n.k === "bomb" && n.b === bomb.id)) bomb.seen = true; });
  if (k === "wait") return pass(() => {
    if (G.at !== HOME) return;
    // resting at home: suspicion cools faster and every 4 hours you get a heart back
    GKEYS.forEach(g => { G.heat[g] = Math.max(0, G.heat[g] - 3); });
    G.rest = (G.rest || 0) + 1;
    if (G.rest >= 4 && G.hearts < 3) { G.rest = 0; G.hearts++; toast("fixer", "You slept it off. ❤️ +1"); }
  });
  if (k === "search") return pass(() => search(i));
  if (k === "listen") return pass(() => listen(i));
  if (k === "prot") { const c = protCost(o); if (G.cash < c) return; G.cash -= c; G.prot[o] = 12; G.heat[o] = Math.max(0, G.heat[o] - 10); G.trust[o] = Math.min(100, G.trust[o] + 5); toast(o, `Fine. Nobody in ${GANGS[o].n} touches you for 12 hours.`); saveCity(); return showMap(true); }
  if (k === "land") return openPhone(true);
  if (k === "shop") return openShop();
  if (k === "defuse") return keypad(G.bombs.find(x => x.at === i));
}
// an hour passes: what you did, then whether the gang caught you, then the world moves on
function pass(fn) {
  fn();
  const r = risk(G.at);
  if (r && Math.random() < r) caught(G.own[G.at]);
  G.hours++; G.hour = (G.hour + 1) % 24; if (G.hour === 0) G.day++;
  Object.keys(G.prot).forEach(g => { if (G.prot[g] > 0) G.prot[g]--; });
  if (--G.tickIn <= 0) { G.tickIn = 3; worldTick(); }
  if (G.hearts <= 0) G.lost = true;
  saveCity(); showMap(true);
}
function caught(g) {
  if (G.vest) { G.vest--; toast(g, "We had you. Your vest saved you this time."); G.at = HOME; return; }
  G.hearts--; const lost = Math.floor(G.cash / 2); G.cash -= lost; G.heat[g] = Math.max(0, G.heat[g] - 10); G.at = HOME; mapSel = null;
  news("🚨", `${gn(g)} caught you and beat you. They took ${money(lost)}.`);
  if (G.hearts <= 0) G.lostWhy = `${GANGS[g].n} caught you one time too many.`;
  setTimeout(() => info("🚨 Caught", `${gn(g)} grabbed you. They took ${money(lost)} and dumped you outside your safehouse.<br>${"❤️".repeat(Math.max(0, G.hearts))}${G.hearts ? " left. Pay for protection 🛡️ or keep their suspicion 🔥 down." : ""}`), 50);
}
function search(i) {
  G.searched[i] = (G.searched[i] || 0) + 1;
  const t = TERR[i], bomb = G.bombs.find(x => x.at === i);
  if (bomb && !bomb.seen) { bomb.seen = true; toast("fixer", `💣 There's a bomb here! ${bomb.t * 3} hours on the timer and a keypad for a 4-digit code. Get out, or find the code.`); return; }
  if (t.ph && !G.phones[i]) { G.phones[i] = true; toast("fixer", `☎️ Found a landline in ${t.n}. Calls from here are free.`); return; }
  if (t.num && !G.numTaken[i] && !G.contacts[t.num]) { G.numTaken[i] = true; G.contacts[t.num] = true; const p = PEOPLE[t.num];
    toast("fixer", p ? `📇 Found a number on a scrap of paper: ${p.av} ${p.n}. ${p.sub}.` : `📇 Found ${bossOf(t.num)}'s private number. ${GANGS[t.num].av} You can call ${him(t.num)} now.`); return; }
  if (G.searched[i] === 1 && Math.random() < .55) { const c = rnd(3, 10) * 10 + ((GANGS[G.own[i]] || {}).t || 0) * 10; if (Math.random() < .25) { G.credit += 2; toast("fixer", "📶 Found a SIM card. +2 calls on your burner."); } else { G.cash += c; toast("fixer", `💵 Found ${money(c)} stuffed in a drawer.`); } return; }
  toast("fixer", "Nothing useful here.");
}
function listen(i) {
  const g = G.own[i]; if (!isGang(g)) return;
  G.heat[g] = Math.min(100, G.heat[g] + 3 * GANGS[g].para);
  const opts = [];
  const myBomb = G.bombs.find(b => b.by === g && !G.notes.some(n => n.k === "bomb" && n.b === b.id));
  if (myBomb) opts.push(["bomb", 5]);
  const vs = G.vips.filter(v => v.g === g && v.alive && !v.flipped && !fresh(v.id)); if (vs.length) opts.push(["vip", 3]);
  const foe = topEnemy(g); if (foe) opts.push(["plan", 2]);
  const pact = G.pacts.find(p => p[0] === g || p[1] === g); if (pact) opts.push(["pact", 1]);
  if (!opts.length || Math.random() < .2) { toast("fixer", pick1(["Just small talk. Nothing useful.", "They're talking football. Nothing.", "Too noisy to hear anything."])); return; }
  let roll = Math.random() * opts.reduce((s, o) => s + o[1], 0), what = opts[0][0];
  for (const o of opts) { roll -= o[1]; if (roll <= 0) { what = o[0]; break; } }
  if (what === "bomb") { note("bomb", `💣 ${GANGS[g].n} planted a bomb in ${TERR[myBomb.at].n}. The code is ${myBomb.code}.`, { b: myBomb.id, code: myBomb.code, at: myBomb.at, vs: myBomb.vs }); toast("fixer", `You heard it: a bomb in ${TERR[myBomb.at].n}, code <b>${myBomb.code}</b>. Written in your notes.`); G.seen[myBomb.at] = true; return; }
  if (what === "vip") { const v = pick1(vs); learnVip(v, v.at); toast("fixer", `You heard where ${v.n}${v.boss ? " 👑" : ""} is hiding: ${TERR[v.at].n}.`); return; }
  if (what === "plan") { note("plan", `🗡️ ${GANGS[g].n} hate ${GANGS[foe].n} (${Math.round(G.rel[g][foe])}%)${G.rel[g][foe] >= 50 ? " and plan to hit them soon" : ""}.`, { by: g, vs: foe }); toast("fixer", `${GANGS[g].n} are talking about ${GANGS[foe].n}. Noted.`); return; }
  if (what === "pact") { const x = pact[0] === g ? pact[1] : pact[0]; note("pact", `🤝 ${GANGS[g].n} have a secret pact with ${GANGS[x].n}.`, { a: g, b: x }); toast("fixer", `${GANGS[g].n} have a pact with ${GANGS[x].n}. A good lie could break it.`); }
}

// ---------------------------------------------------------------- your phone
function openPhone(land) {
  const line = land ? "☎️ Landline · free calls" : `📱 Burner · ${G.credit} call${G.credit === 1 ? "" : "s"} left`;
  const list = Object.keys(G.contacts).map(k => {
    const p = PEOPLE[k], g = GANGS[k];
    if (p) return [k, p.av, p.n, p.sub];
    return [k, g.av, `${bossOf(k)} · ${g.n}`, G.fallen[k] ? "💀 gone" : `💬 trusts you ${Math.round(G.trust[k])} · 🔥 suspects ${Math.round(G.heat[k])}`, !!G.fallen[k]];
  });
  choose(line, list, k => contact(k, land), `<div style="font-size:12px;color:#94a3b8">${land ? "" : "The Fixer is always free. Find landlines ☎️ to save credit. "}Search places to find more numbers.</div>`);
}
function useLine(land, who) { if (land || who === "fixer") return true; if (G.credit < 1) { toast("fixer", "No credit left on your burner. Find a landline ☎️, a SIM card, or ask me for a top-up."); return false; } G.credit--; return true; }
function contact(k, land) {
  if (k === "fixer") return choose("🎩 The Fixer", [
    ["hint", "💡", "What should I do?", "A tip for right now"],
    ["sim", "📶", `Top me up · ${money(40)}`, "+3 calls on your burner", G.cash < 40],
    ["shop", "🛒", "Black market", "Fake IDs, a Kevlar vest"],
  ], x => { if (x === "hint") talkTo("fixer", [hint()]); if (x === "sim") { G.cash -= 40; G.credit += 3; saveCity(); toast("fixer", "Done. +3 calls."); showMap(true); } if (x === "shop") openShop(); });
  if (k === "mika") return choose("💻 Mika", [["hack", "📹", `Hack cameras · ${money(60)}`, "See who runs a place, its guards, who's hiding there, any bomb", G.cash < 60]], () => {
    const places = TERR.map((t, i) => i).filter(i => !G.ruin[i] && i !== HOME && i !== VAULT && (G.seen[i] || adj(i).some(j => G.seen[j])));
    choose("📹 Which place?", places.map(i => [i, isGang(G.own[i]) && G.seen[i] ? GANGS[G.own[i]].av : "❔", TERR[i].n, G.seen[i] ? GANGS[G.own[i]].n : "unknown"]), x => {
      if (!useLine(land, "mika")) return; const i = +x; G.cash -= 60; see(i); G.intel[i] = G.hours;
      const here = G.vips.filter(v => v.alive && !v.flipped && v.at === i); here.forEach(v => learnVip(v, i));
      const bomb = G.bombs.find(b => b.at === i); if (bomb) bomb.seen = true;
      const g = G.own[i]; if (isGang(g)) G.heat[g] = Math.min(100, G.heat[g] + 2 * GANGS[g].para);
      talkTo("mika", [`I'm in ${TERR[i].n}'s cameras.`, `${G.str[i]} guards.${here.length ? ` I can see ${here.map(v => v.n).join(" and ")}.` : " Nobody important."}${bomb ? ` And there's a bomb, ${bomb.t * 3} hours left!` : ""}`]);
    });
  });
  if (PEOPLE[k] && PEOPLE[k].p) { const m = PEOPLE[k];
    const targets = G.vips.filter(v => current(v.id));
    if (!targets.length) return talkTo(k, ["Who do you want gone? Find me a name and a place first."]);
    return choose(`${m.av} ${m.n} · ${money(m.p)}`, targets.map(v => [v.id, v.boss ? "👑" : "⭐", `${v.n} in ${TERR[G.known[v.id].at].n}`, `${GANGS[v.g].n}${G.known[v.id].src ? ` · tip from ${GANGS[G.known[v.id].src].boss}, could be a lie` : ""} · ${hitChance(m, v)}% chance`, G.cash < m.p]), id => {
      if (!useLine(land, k)) return; const v = vip(id); G.cash -= m.p; G.hits.push({ vip: id, man: k, at: G.known[id].at });
      talkTo(k, [`${v.n}. ${TERR[G.known[id].at].n}. Consider it done.`, "You'll hear about it within three hours."]);
    }); }
  // a gang boss
  const g = k, gd = GANGS[g], t = G.trust[g];
  choose(`${gd.av} ${bossOf(g)} · ${gd.n}`, [
    ["tell", "🗣️", `Tell ${him(g)} something`, "What you know, or a lie"],
    ["ask", "🕵️", `Ask what ${he(g)} knows`, t >= 30 ? `${he(g, 1)}'ll share a secret${gd.lies > .3 ? `. ${he(g, 1)} lies a lot` : ""}` : `Trust ${Math.round(t)}: too low`],
    ["prot", "🛡️", `Pay for protection · ${money(protCost(g))}`, "Safe in all their land for 12 hours", G.cash < protCost(g) || G.prot[g] > 0],
    ["work", "💼", "Ask for work", "Jobs that pay"],
  ], x => {
    if (x === "tell") return tellMenu(g, land);
    if (!useLine(land, g)) return;
    if (x === "prot") { G.cash -= protCost(g); G.prot[g] = 12; G.heat[g] = Math.max(0, G.heat[g] - 10); G.trust[g] = Math.min(100, G.trust[g] + 5); return talkTo(g, ["Money's good. My people will leave you alone. Twelve hours."]); }
    if (x === "work") { const ev = jobFor(g); if (!ev) return talkTo(g, ["Nothing for you right now."]); const sc = callScript(ev); return talkTo(g, sc.lines, () => settle(ev, true)); }
    if (x === "ask") {
      if (t < 30) { G.trust[g] += 4; return talkTo(g, ["Why would I tell you anything?", "Do something for me first."]); }
      const rivals = G.vips.filter(v => v.g !== g && v.alive && !v.flipped && gangAlive(v.g)), bomb = G.bombs.find(b => b.by !== g && b.vs !== g);
      if (bomb && Math.random() < .35) { const lie = Math.random() < gd.lies, code = lie ? String(rnd(1000, 9999)) : bomb.code;
        note("bomb", `💣 ${bossOf(g)} says the bomb in ${TERR[bomb.at].n} has the code ${code}. Could be a lie.`, { b: bomb.id, code, at: bomb.at, vs: bomb.vs, src: g });
        return talkTo(g, ["You heard about the bomb?", `${TERR[bomb.at].n}. The code is ${code}. Don't ask how I know.`]); }
      if (!rivals.length) return talkTo(g, ["There's nobody left worth talking about."]);
      const v = pick1(rivals), lie = Math.random() < gd.lies * (t >= 60 ? .5 : 1), at = lie ? pick1(landOf(v.g)) : v.at;
      learnVip(v, at, g);
      return talkTo(g, [pick1(["Alright. Since it's you.", "This one's free.", "You didn't hear it from me."]), `${v.n} is hiding in ${TERR[at].n}.`]);
    }
  });
}
function tellMenu(g, land) {
  const gd = GANGS[g], opts = [];
  G.notes.forEach((n, k) => {
    if (n.k === "vip") { const v = vip(n.id); if (v && v.alive && v.g !== g && current(v.id)) opts.push(["n" + k, "📍", `Where ${v.n} is hiding`, `${TERR[n.at].n}. ${gd.n} might go after ${him(v.g)}`]); }
    if (n.k === "plan" && n.vs === g) opts.push(["n" + k, "⚠️", `Warn ${him(g)} about ${GANGS[n.by].n}`, "They hate you. Builds trust"]);
    if (n.k === "bomb" && n.vs === g && G.bombs.some(b => b.id === n.b)) opts.push(["n" + k, "💣", `The bomb code: ${n.code}`, `For the bomb in ${TERR[n.at].n}${n.src ? " (from a tip, could be fake)" : ""}`]);
    if (n.k === "pact" && (n.a === g || n.b === g)) {}
  });
  GKEYS.filter(x => x !== g && gangAlive(x)).forEach(x => opts.push(["lie:" + x, "🤥", `Lie: "${GANGS[x].n} are coming for you"`, `${pactOf(g, x) && G.notes.some(n => n.k === "pact" && ((n.a === g && n.b === x) || (n.a === x && n.b === g))) ? "🤝 could break their pact. " : ""}Works best on hot heads${gd.temper > 1.3 ? ` like ${him(g)}` : ""}`]));
  choose(`🗣️ Tell ${bossOf(g)}…`, opts, x => {
    if (!useLine(land, g)) return;
    G.told = true;
    if (x.startsWith("lie:")) { const r = x.slice(4), chance = Math.min(.9, (.25 + G.trust[g] / 160) * gd.temper);
      if (Math.random() < chance) { G.rel[g][r] = Math.min(150, G.rel[g][r] + 55); G.pacts = G.pacts.filter(p => !((p[0] === g && p[1] === r) || (p[0] === r && p[1] === g)));
        return talkTo(g, [`${GANGS[r].n}? Coming for me?`, pick1(["I knew it. I always knew it.", "Then I'll hit them first.", "They'll regret that."])]); }
      G.trust[g] = Math.max(0, G.trust[g] - 20); G.heat[g] = Math.min(100, G.heat[g] + 6);
      return talkTo(g, ["You think I'm stupid?", "I'll remember this call."]); }
    const n = G.notes[+x.slice(1)];
    if (n.k === "vip") { const v = vip(n.id); G.leaks.push({ vip: v.id, to: g, at: n.at }); G.rel[g][v.g] = Math.min(150, G.rel[g][v.g] + 20); G.trust[g] = Math.min(100, G.trust[g] + 6);
      return talkTo(g, [`${v.n}, in ${TERR[n.at].n}?`, "Thanks for the tip. My boys will pay him a visit."]); }
    if (n.k === "plan") { G.trust[g] = Math.min(100, G.trust[g] + 15); G.rel[g][n.by] = Math.min(150, G.rel[g][n.by] + 30); G.notes.splice(+x.slice(1), 1);
      return talkTo(g, [`${GANGS[n.by].n}, huh.`, "I owe you one."]); }
    if (n.k === "bomb") return giveCode(G.bombs.find(b => b.id === n.b), n.code, g);
  });
}
function hint() {
  if (G.bombs.some(b => b.seen && b.at === G.at)) return "You're standing next to a bomb. Defuse it if you know the code, or get out.";
  if (!Object.keys(G.phones).length) return "Search places to find a landline. Calls from them are free.";
  if (Object.keys(G.contacts).length < 3) return "Search more places. Phone numbers are lying around everywhere. Bosses, hitmen, hackers.";
  if (G.notes.length < 2) return "Listen in where a gang hangs out. Hideouts, plans and bomb codes are worth a lot.";
  const hot = GKEYS.filter(g => gangAlive(g) && G.heat[g] > 40)[0];
  if (hot) return `${GANGS[hot].n} are getting suspicious. Pay them for protection, or stay off their turf for a while.`;
  if (G.vips.some(v => current(v.id))) return "You know where someone's hiding. Tell a rival gang, or call a hitman.";
  return "Make the gangs fight. Tell a hot head a rival is coming for him. Find their bosses. The Vault is waiting.";
}
const hitChance = (m, v) => Math.max(5, Math.min(95, Math.round(m.skill - Math.min(8, G.str[v.at] || 0) * 4 - (v.boss ? 15 : 0))));
const leakChance = (x, v) => Math.max(5, Math.min(80, Math.round(30 + landOf(x).reduce((s, j) => s + G.str[j], 0) * 2 - (v.boss ? 15 : 0) - G.str[v.at] * 2)));

// ---------------------------------------------------------------- bombs
function keypad(bomb) {
  if (!bomb) return;
  let code = "";
  const draw = () => {
    panel(`<h3>💣 Bomb · ${bomb.t * 3}h left</h3>Type the 4-digit code. One wrong code and it goes off.<div class="code">${(code + "____").slice(0, 4)}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "✓"].map(k => `<button data-k="${k}">${k}</button>`).join("")}</div><button class="x" id="shX">Step away</button>`);
    shopEl.querySelectorAll(".pad button").forEach(b => b.onclick = () => {
      const k = b.dataset.k; Room.sound(700, .04, "square", .03);
      if (k === "⌫") code = code.slice(0, -1); else if (k === "✓") { if (code.length === 4) { shopEl.hidden = true; return defuse(bomb, code); } } else if (code.length < 4) code += k;
      draw();
    });
  };
  draw();
}
function defuse(bomb, code) {
  if (code === bomb.code) {
    G.bombs = G.bombs.filter(b => b !== bomb); G.cash += 200; G.trust[bomb.vs] = Math.min(100, G.trust[bomb.vs] + 30); G.heat[bomb.by] = Math.min(100, G.heat[bomb.by] + 15);
    news("✅", `You defused the bomb in ${TERR[bomb.at].n}.`); Room.sound(900, .3, "triangle", .07);
    info("✅ Defused", `The timer stops. ${gn(bomb.vs)} owe you: they sent ${money(200)} and trust you more. ${gn(bomb.by)} won't be happy.`);
  } else explode(bomb, "wrong code");
  saveCity(); showMap(true);
}
// the victim calls you for the code: give the real one, the fake one you were paid for, make one up, or say nothing
function giveCode(bomb, code, g) {
  if (!bomb) return talkTo(g, ["That bomb's already dealt with."]);
  if (code === bomb.code) { G.bombs = G.bombs.filter(b => b !== bomb); G.trust[g] = Math.min(100, G.trust[g] + 25); G.cash += 150; news("✅", `${gn(g)} defused the bomb in ${TERR[bomb.at].n} with your code.`);
    if (G.bribe && G.bribe.b === bomb.id) { G.heat[bomb.by] = Math.min(100, G.heat[bomb.by] + 40); G.trust[bomb.by] = 0; news("😡", `${gn(bomb.by)} paid you for a fake code and you gave the real one.`); }
    saveCity(); return talkTo(g, ["It worked. The timer stopped.", `I owe you. ${money(150)} is on its way.`]); }
  bomb.fake = code; saveCity();
  return talkTo(g, [`${code}. Got it. I'll send my people in.`]);
}
function explode(bomb, why) {
  const i = bomb.at;
  G.bombs = G.bombs.filter(b => b !== bomb);
  G.ruin[i] = true; const was = G.own[i]; G.own[i] = "ruin"; G.str[i] = 0; delete G.phones[i];
  const dead = G.vips.filter(v => v.alive && !v.flipped && v.at === i); dead.forEach(v => { v.alive = false; payContracts(v, []); });
  news("💥", `<b>The bomb in ${TERR[i].n} went off${why ? ` (${why})` : ""}.</b> ${TERR[i].n} is gone from the map.${dead.length ? ` ${dead.map(v => v.n).join(" and ")} died.` : ""}`);
  if (isGang(was)) { G.rel[was][bomb.by] = Math.min(150, G.rel[was][bomb.by] + 60); if (G.bribe && G.bribe.b === bomb.id) { G.cash += G.bribe.pay; G.trust[bomb.by] = Math.min(100, G.trust[bomb.by] + 20); news("💵", `${gn(bomb.by)} paid you ${money(G.bribe.pay)} for the fake code.`); } }
  Room.sound(70, 1, "sawtooth", .12); if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
  if (G.at === i) {
    // the blast throws you clear, hurt
    G.hearts--; const out = adj(i); G.at = out.length ? pick1(out) : HOME; mapSel = null;
    if (G.hearts <= 0) { G.lost = true; G.lostWhy = `You were in ${TERR[i].n} when the bomb went off.`; }
    else setTimeout(() => info("💥 BOOM", `You were still in ${TERR[i].n} when the bomb went off. The blast threw you into ${TERR[G.at].n}. ${"❤️".repeat(G.hearts)} left.`), 60);
  }
  else setTimeout(() => info("💥 BOOM", `The bomb in ${TERR[i].n} went off. ${TERR[i].n} is gone from the map.${dead.length ? `<br>${dead.map(v => `${v.boss ? "👑" : "⭐"} ${v.n}`).join(", ")} died.` : ""}`), 60);
}

// ---------------------------------------------------------------- the world moves (every 3 hours)
function payContracts(v, report) {
  G.contracts.filter(c => c.vip === v.id).forEach(c => { G.cash += c.pay; G.trust[c.from] = Math.min(100, G.trust[c.from] + 15); news("💵", `${gn(c.from)} paid you ${money(c.pay)} for ${v.n}.`); pendingCalls.push({ g: c.from, kind: "paid", amt: c.pay }); });
  G.contracts = G.contracts.filter(c => c.vip !== v.id);
}
function battle(from, to) {
  const att = G.own[from], def = G.own[to];
  let a = G.str[from] - 1, d = G.str[to];
  if (a < 1) return;
  for (let r = 0; r < 8 && a > 0 && d > 0; r++) { if (Math.random() < a / (a + d * 1.15)) d--; else a--; }
  G.arrows.push([from, to, d <= 0]);
  if (d <= 0) {
    const move = Math.max(1, Math.ceil(a / 2));
    G.str[from] = 1 + a - move; G.str[to] = move; G.own[to] = att;
    news("⚔️", `${gn(att)} took <b>${TERR[to].n}</b> from ${gn(def)}.`);
    G.vips.filter(v => v.alive && !v.flipped && v.at === to).forEach(v => {
      if (Math.random() < .55) { v.alive = false; news("💀", `${v.n}${v.boss ? " 👑" : ""} of ${gn(v.g)} died in the fighting.`); payContracts(v); }
      else { const land = landOf(v.g); if (land.length) v.at = pick1(land); else v.alive = false; }
    });
  } else { G.str[from] = 1 + a; G.str[to] = d; news("🛡️", `${gn(att)} attacked ${TERR[to].n}, but ${gn(def)} held it.`); }
  G.rel[def][att] = Math.min(150, G.rel[def][att] + 30); G.rel[att][def] = Math.max(0, G.rel[att][def] - 15);
}
function worldTick() {
  G.arrows = [];
  const big = [];   // things worth a pop-up
  // hits and tips land
  G.hits.forEach(h => {
    const v = vip(h.vip), m = PEOPLE[h.man];
    if (!v.alive) return;
    if (v.at !== h.at) { const k = G.known[v.id], liar = k && k.src ? k.src : null; big.push([m.av, `${m.n} found ${TERR[h.at].n} empty.${liar ? ` ${gn(liar)} lied to you about ${v.n}.` : ` ${v.n} had moved.`}`]); if (liar) G.trust[liar] = Math.max(0, G.trust[liar] - 15); return; }
    if (Math.random() * 100 < hitChance(m, v)) { v.alive = false; G.heat[v.g] = Math.min(100, G.heat[v.g] + m.heat); G.str[v.at] = Math.max(1, G.str[v.at] - 1); big.push(["🎯", `<b>${m.n} got ${v.n}${v.boss ? " 👑" : ""}</b> of ${gn(v.g)}.`]); payContracts(v); }
    else { G.heat[v.g] = Math.min(100, G.heat[v.g] + m.heat + 10); const talked = h.man === "vince" && Math.random() < .5; if (talked) G.heat[v.g] = Math.min(100, G.heat[v.g] + 25); big.push(["❌", `${m.n} failed to get ${v.n}.${talked ? " He talked 🔥" : ""}`]); }
  });
  G.hits = [];
  G.leaks.forEach(l => {
    const v = vip(l.vip); if (!v.alive || !gangAlive(l.to)) return;
    if (v.at !== l.at) { news("🗣️", `${gn(l.to)} went looking for ${v.n}, but he wasn't there.`); return; }
    if (Math.random() * 100 < leakChance(l.to, v)) { v.alive = false; big.push(["💀", `<b>${GANGS[l.to].n} got ${v.n}${v.boss ? " 👑" : ""}</b> after your tip.`]); payContracts(v); }
    else news("🛡️", `${gn(l.to)} went after ${v.n} and were driven off.`);
    G.rel[v.g][l.to] = Math.min(150, G.rel[v.g][l.to] + 40);
  });
  G.leaks = [];
  // leaders
  GKEYS.filter(gangAlive).forEach(g => { if (!G.vips.some(v => v.g === g && v.boss && v.alive && !v.flipped)) { const heir = G.vips.find(v => v.g === g && v.alive && !v.flipped); if (heir) { heir.boss = true; news("👑", `${heir.n} takes over ${gn(g)}.`); } } });
  // pacts made on the phone
  G.pacts = G.pacts.filter(([a, b, n]) => gangAlive(a) && gangAlive(b) && G.rel[a][b] < 50 && G.rel[b][a] < 50 && n > 0);
  const alive = GKEYS.filter(gangAlive);
  if (alive.length > 2 && Math.random() < .25) { const pairs = []; alive.forEach(a => alive.forEach(b => { if (a < b && !pactOf(a, b) && G.rel[a][b] < 35 && G.rel[b][a] < 35) pairs.push([a, b]); })); if (pairs.length) { const [a, b] = pick1(pairs); G.pacts.push([a, b, 4]); news("📞", "Two bosses talked on the phone. Listen in to find out who."); } }
  // reinforce and fight (only one attack per gang, and not every time)
  alive.forEach(g => { const land = landOf(g), border = land.filter(i => adj(i).some(j => isGang(G.own[j]) && G.own[j] !== g)); let add = border.length ? 1 + (land.length > 4 ? 1 : 0) : 0; while (add-- > 0) G.str[pick1(border)]++; });
  alive.sort(() => Math.random() - .5).forEach(g => {
    if (Math.random() < .5) return;
    const targets = []; landOf(g).forEach(i => adj(i).forEach(j => { const o = G.own[j]; if (isGang(o) && o !== g && gangAlive(o) && !pactOf(g, o)) targets.push([i, j, o]); }));
    if (!targets.length) return;
    const score = ([i, j, o]) => G.rel[g][o] * 1.5 + (G.str[i] - G.str[j]) * 8;
    const [i, j, o] = targets.sort((x, y) => score(y) - score(x))[0];
    if ((G.rel[g][o] >= 50 || (G.str[i] >= G.str[j] + 3 && Math.random() < .3)) && G.str[i] >= 2) battle(i, j);
  });
  G.pacts.forEach(p => p[2]--);
  GKEYS.forEach(g => GKEYS.forEach(x => { if (x !== g) G.rel[g][x] = Math.max(0, G.rel[g][x] - 3); }));
  // bombs tick, the victim calls for a code, the bomber might bribe you first
  G.bombs.slice().forEach(b => {
    b.t--;
    if (b.t === 1 && G.at === b.at) { b.seen = true; setTimeout(() => toast("fixer", `⏱️ You hear ticking somewhere in ${TERR[b.at].n}. Get out, or find the code!`), 300); }
    if (b.t === 1 && !b.asked && gangAlive(b.vs) && (G.contacts[b.vs] || Math.random() < .6)) { b.asked = true; G.contacts[b.vs] = true; pendingCalls.push({ g: b.vs, kind: "bombAsk", b: b.id }); }
    if (b.t <= 0) { if (b.fake !== undefined || Math.random() < .6) explode(b, b.fake !== undefined ? "the code they were given was wrong" : ""); else { G.bombs = G.bombs.filter(x => x !== b); news("🧯", `${gn(b.vs)} defused the bomb in ${TERR[b.at].n} themselves.`); } }
  });
  if (G.hours >= 8 && G.bombs.length < 2 && alive.length >= 2 && Math.random() < .25) {
    const by = pick1(alive), vs = topEnemy(by), land = vs ? landOf(vs).filter(i => i !== G.at) : [];
    if (vs && land.length) { const at = pick1(land), b = { id: "b" + G.hours, at, by, vs, code: String(rnd(1000, 9999)), t: 3 }; G.bombs.push(b);
      news("💣", `Word on the street: someone planted a bomb. Listen in or ask around.`);
      if (Math.random() < .5) { const pay = 200 + GANGS[by].t * 60; pendingCalls.push({ g: by, kind: "bombBribe", b: b.id, pay }); } }
  }
  // a gang with no land or no leaders is finished
  GKEYS.forEach(g => {
    if (G.fallen[g]) return;
    if (!landOf(g).length || !G.vips.some(v => v.g === g && v.alive && !v.flipped)) {
      G.fallen[g] = true; G.vips.filter(v => v.g === g).forEach(v => { v.alive = false; }); big.push(["🏴", `<b>${GANGS[g].n} are finished.</b>`]);
      landOf(g).forEach(i => { const nb = adj(i).map(j => G.own[j]).filter(o => isGang(o) && !G.fallen[o]); const rest = GKEYS.filter(gangAlive); G.own[i] = nb.length ? pick1(nb) : rest.length ? pick1(rest) : "ruin"; });
    }
  });
  const left = GKEYS.filter(gangAlive);
  if (left.length === 1 && !G.lastCall) { G.lastCall = true; pendingCalls.push({ g: left[0], kind: "last" }); }
  if (!left.length) { G.won = true; G.own[VAULT] = "you"; }
  // bosses move around
  G.vips.filter(v => v.alive && !v.flipped).forEach(v => { const land = landOf(v.g); if (land.length && (!land.includes(v.at) || Math.random() < (v.boss ? .2 : .3))) v.at = pick1(land); });
  // suspicion: very angry gangs send someone after you
  GKEYS.filter(gangAlive).forEach(g => {
    G.heat[g] = Math.max(0, G.heat[g] - 2);
    if (G.heat[g] >= 50 && !G.warned) { G.warned = true; pendingCalls.push({ g, kind: "threat" }); }
    if (G.heat[g] >= 70 && !(G.prot[g] > 0) && G.at !== HOME && Math.random() < .25) { big.push(["🔫", `${gn(g)} sent someone after you.`]); caught(g); }
  });
  if (G.hours > 4 && Math.random() < .3 && !G.won) { const ev = jobFor(pick1(GKEYS.filter(gangAlive))); if (ev && G.contacts[ev.g]) pendingCalls.push(ev); }
  big.forEach(([i, t]) => news(i, t));
  if (big.length) setTimeout(() => shopEl.hidden && callEl.hidden && info("📰 News", big.map(([i, t]) => `<div class="ev"><span>${i}</span><span>${t}</span></div>`).join("")), 80);
}
function jobFor(g) {
  if (!g || !gangAlive(g)) return null;
  const t = G.vips.filter(v => v.alive && !v.flipped && v.g !== g && gangAlive(v.g) && !G.contracts.some(c => c.vip === v.id));
  return t.length ? { g, kind: "contract", vip: pick1(t).id } : null;
}

// ---------------------------------------------------------------- the notebook and the market
function notebook(tab) {
  const people = G.vips.filter(v => G.known[v.id] || !v.alive).map(v => `<div class="ev"><span>${v.boss ? "👑" : "⭐"}</span><span><b style="color:${GANGS[v.g].c}">${v.n}</b> · ${!v.alive ? "💀 dead" : G.known[v.id] ? `${TERR[G.known[v.id].at].n}${current(v.id) ? "" : " (old news)"}${G.known[v.id].src ? ` · tip from ${GANGS[G.known[v.id].src].boss}` : ""}` : "?"}</span></div>`).join("");
  const body = tab === "news" ? (G.news.length ? G.news.map(([i, t, c]) => `<div class="ev"><span>${i}</span><span><small style="color:#64748b">${c}</small> ${t}</span></div>`).join("") : "Nothing yet.")
    : (G.notes.length ? G.notes.map(n => `<div class="ev"><span>${n.text.split(" ")[0]}</span><span>${n.text.split(" ").slice(1).join(" ")}</span></div>`).join("") : "Nothing yet. 👂 Listen in on gangs to learn things.") + (people ? `<h4>People</h4>${people}` : "");
  panel(`<h3>📒 Notebook</h3><div class="tabs"><button data-t="notes" class="${tab === "notes" ? "on" : ""}">What I know</button><button data-t="news" class="${tab === "news" ? "on" : ""}">News</button></div>${body}<button class="x" id="shX">Close</button>`);
  shopEl.querySelectorAll(".tabs button").forEach(b => b.onclick = () => notebook(b.dataset.t));
}
function openShop() {
  panel(`<h3>🛒 Black market</h3>You have <b style="color:#86efac">${money(G.cash)}</b>.${SHOP.map(it => `<button class="it" data-id="${it.id}" ${G.cash < it.p ? "disabled" : ""}><span style="font-size:24px">${it.av}</span><span style="flex:1">${it.n} · ${money(it.p)}<small>${it.d}</small></span></button>`).join("")}<button class="x" id="shX">Close</button>`);
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { const it = SHOP.find(s => s.id === b.dataset.id); if (G.cash < it.p) return; G.cash -= it.p;
    if (it.id === "sim") G.credit += 3; if (it.id === "fakeid") GKEYS.forEach(g => { G.heat[g] = Math.max(0, G.heat[g] - 20); }); if (it.id === "vest") G.vest++;
    saveCity(); Room.sound(880, .08, "triangle"); showMap(true); openShop(); });
}
function gangInfo(g) {
  const gd = GANGS[g];
  if (!(landOf(g).some(i => G.seen[i]) || G.contacts[g])) return info("❔ Unknown gang", "You haven't met this gang yet. Explore the city to find out who runs what.");
  const vl = G.vips.filter(v => v.g === g).map(v => `${v.boss ? "👑" : "⭐"} ${v.n}: ${!v.alive ? "💀 dead" : G.known[v.id] ? TERR[G.known[v.id].at].n + (current(v.id) ? "" : " (old)") : "❓"}`).join("<br>");
  info(`${gd.av} ${gd.n}`, `<div style="border-left:6px solid ${gd.c};padding-left:10px">Boss: <b>${bossOf(g)}</b><br>${gd.trait}<br>${landOf(g).length} territories${G.prot[g] > 0 ? ` · 🛡️ protecting you ${G.prot[g]}h` : ""}
    <div style="font-size:12px;margin-top:6px">💬 Trusts you ${Math.round(G.trust[g])}%</div><div class="heat"><i style="width:${G.trust[g]}%;background:linear-gradient(90deg,#60a5fa,#22c55e)"></i></div>
    <div style="font-size:12px;margin-top:4px">🔥 Suspects you ${Math.round(G.heat[g])}%</div><div class="heat"><i style="width:${Math.min(100, G.heat[g])}%"></i></div>
    <div style="margin-top:8px">${vl}</div>${G.contacts[g] ? "" : `<div style="margin-top:8px;color:#94a3b8">📇 You don't have ${bossOf(g)}'s number yet. Search ${gd.n} territory.</div>`}</div>`, "Close");
}

// ---------------------------------------------------------------- calls
function speak(text, pitch) { try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.pitch = pitch || 1; u.rate = 1.07; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const pendingCalls = [];
const whoOf = k => PEOPLE[k] ? { n: PEOPLE[k].n, av: PEOPLE[k].av, pitch: PEOPLE[k].pitch, c: "#34d399" } : { n: bossOf(k), sub: GANGS[k].n, av: GANGS[k].av, pitch: GANGS[k].pitch, c: GANGS[k].c };
// an outgoing call: dial, they pick up and talk, you hang up
function talkTo(k, lines, after) {
  const w = whoOf(k); let on = true;
  callEl.style.background = `linear-gradient(180deg,${shade(w.c, -.6)},#04070c)`;
  callEl.innerHTML = `<div class="cav ring" style="box-shadow:0 0 0 4px ${w.c}">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}calling…</div><div class="clines" id="cL"></div><div class="cbtns" id="cB"><div class="rrow"><button class="round" style="background:#ef4444" id="cNo">📞</button></div></div>`;
  callEl.hidden = false;
  const close = () => { on = false; hush(); callEl.hidden = true; if (after) after(); saveCity(); showMap(true); };
  $("cNo").onclick = close;
  [0, 500].forEach(d => setTimeout(() => on && Room.sound(440, .25, "sine", .05), d));
  setTimeout(() => {
    if (!on) return; callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = (w.sub ? w.sub + " · " : "") + "on the line";
    lines.forEach((l, k2) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); speak(l, w.pitch); }, 200 + k2 * 1600));
    setTimeout(() => { if (on) { $("cB").innerHTML = `<button class="deal" id="cOk" style="background:${w.c};color:#fff">Hang up</button>`; $("cOk").onclick = close; } }, 200 + lines.length * 1600 - 400);
  }, 1000);
}
function introCall() {
  return { who: { n: "The Fixer", av: "🎩", pitch: .85, c: "#34d399" }, lines: ["You awake? Good.", "Four gangs run this city. Every boss sits alone in a room with a phone. Just like you.", "All you've got is that burner. Three calls of credit. Use them well.", "Go out. Find phones. Find numbers. Listen to what people say.", "Then use it. Sell it. Lie with it. Turn them on each other.", "And if someone plants a bomb… whoever knows the code decides what's left of this city."], btns: [["Let's go", "#22c55e"]] };
}
function callScript(ev) {
  const w = whoOf(ev.g), g = GANGS[ev.g];
  if (ev.kind === "contract") { const v = vip(ev.vip), amt = (v.boss ? 500 : 250) + GANGS[v.g].t * 60; ev.amt = amt;
    return { who: w, lines: [pick1(["I've got work for you.", "This stays between us.", "You want real money?"]), `${v.n}${v.boss ? ", who runs " + GANGS[v.g].n : " from " + GANGS[v.g].n}. I want him gone. He's in ${TERR[v.at].n}.`, `Make it happen, your way. ${money(amt)}.`], btns: [["I'll handle it 🎯", "#22c55e", "yes"], ["Not interested", "#ef4444"]] }; }
  if (ev.kind === "bombAsk") { const b = G.bombs.find(x => x.id === ev.b); if (!b) return null;
    const real = G.notes.find(n => n.k === "bomb" && n.b === b.id && !n.src), tip = G.notes.find(n => n.k === "bomb" && n.b === b.id && n.src), paid = G.bribe && G.bribe.b === b.id ? G.bribe.code : null;
    const btns = [];
    if (real) btns.push([`Give the code: ${real.code}`, "#22c55e", "code:" + real.code]);
    if (tip && (!real || tip.code !== real.code)) btns.push([`Give ${GANGS[tip.src].boss}'s code: ${tip.code}`, "#38bdf8", "code:" + tip.code]);
    if (paid) btns.push([`Give the fake code you were paid for: ${paid}`, "#f59e0b", "code:" + paid]);
    btns.push(["Make up a code", "#a855f7", "code:" + String(rnd(1000, 9999))]);
    btns.push(["\"I don't know it\"", "#ef4444"]);
    return { who: w, lines: [`There's a bomb in ${TERR[b.at].n}. My people are standing over it right now.`, "Word is you hear things. Do you know the code?", `Tell me and I won't forget it.`], btns }; }
  if (ev.kind === "bombBribe") { const b = G.bombs.find(x => x.id === ev.b); if (!b) return null; ev.code = String(rnd(1000, 9999));
    return { who: w, lines: ["Listen carefully.", `${bossOf(b.vs)} is going to call you about a little present in ${TERR[b.at].n}.`, `When ${he(b.vs)} asks for the code, you say ${ev.code}. That's all.`, `Do that and ${money(ev.pay)} is yours.`], btns: [[`Deal · ${money(ev.pay)} if it goes off`, "#22c55e", "yes"], ["No", "#ef4444"]] }; }
  if (ev.kind === "threat") return { who: w, lines: [pick1(["Someone's been sniffing around my people.", "You think we don't notice you?"]), "Keep it up and we'll find you. Pay for protection if you want to keep walking around."], btns: [["Hang up", "#ef4444"]] };
  if (ev.kind === "last") return { who: w, lines: ["It's just you and me now.", "Only one of us walks out with the Vault.", "Good luck finding me."], btns: [["Game on", "#ef4444"]] };
  if (ev.kind === "paid") return { who: w, lines: ["Nice work.", `${money(ev.amt)}, as promised.`], btns: [["Thanks", "#22c55e"]] };
  return null;
}
function incoming(ev) {
  if (!ev) return;
  if (ev.g && !ev.lines && !gangAlive(ev.g)) return pendingCalls.length && incoming(pendingCalls.shift());
  const sc = ev.lines ? ev : callScript(ev); if (!sc) return pendingCalls.length && incoming(pendingCalls.shift());
  const w = sc.who; let on = true;
  callEl.style.background = `linear-gradient(180deg,${shade(w.c || "#34d399", -.6)},#04070c)`;
  callEl.innerHTML = `<div class="cav ring">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}calling your burner…</div><div class="clines" id="cL"></div>
    <div class="cbtns" id="cB"><div class="rrow"><button class="round" style="background:#ef4444" id="cNo">📞</button><button class="round" style="background:#22c55e" id="cYes">📞</button></div></div>`;
  callEl.hidden = false;
  if (ev.g) G.contacts[ev.g] = true;
  const ringT = setInterval(() => on && Room.sound(520, .18, "sine", .06), 900); Room.sound(520, .18, "sine", .06); if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  const close = ans => { on = false; clearInterval(ringT); hush(); callEl.hidden = true; settle(ev, ans); saveCity(); showMap(true); };
  $("cNo").onclick = () => close(null);
  $("cYes").onclick = () => {
    clearInterval(ringT); callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = (w.sub ? w.sub + " · " : "") + "on the line"; $("cB").innerHTML = "";
    sc.lines.forEach((l, k) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); $("cL").scrollTop = 1e5; speak(l, w.pitch); }, 250 + k * 1600));
    setTimeout(() => { if (!on) return;
      $("cB").innerHTML = sc.btns.map((b, k) => `<button class="deal" data-k="${k}" style="background:${b[1]};color:#fff">${b[0]}</button>`).join("");
      $("cB").querySelectorAll(".deal").forEach(b => b.onclick = () => close(sc.btns[+b.dataset.k][2] || null));
    }, 250 + sc.lines.length * 1600 - 500);
  };
}
function settle(ev, ans) {
  if (!ev.kind) return;
  if (!ans) { if (ev.kind === "bombAsk") { const b = G.bombs.find(x => x.id === ev.b); if (b && G.trust[ev.g] != null) G.trust[ev.g] = Math.max(0, G.trust[ev.g] - 5); } return; }
  if (ev.kind === "contract") { const v = vip(ev.vip); G.contracts.push({ from: ev.g, vip: ev.vip, pay: ev.amt }); learnVip(v, v.at); }
  if (ev.kind === "bombBribe") { G.bribe = { b: ev.b, code: ev.code, pay: ev.pay, by: ev.g }; note("bomb", `💰 ${bossOf(ev.g)} will pay ${money(ev.pay)} if you give a fake code (${ev.code}) for the bomb in ${TERR[G.bombs.find(x => x.id === ev.b).at].n}.`, { k2: "bribe" }); }
  if (ev.kind === "bombAsk" && ans.startsWith("code:")) giveCode(G.bombs.find(x => x.id === ev.b), ans.slice(5), ev.g);
  Room.sound(880, .1, "triangle");
}
// the board game's story hooks in hotline.html aren't used by this mode
function storyEnd() {} function storyText() {} function storyTap() { return false; } function drawStory() {} function phone() {} function msg() {}
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "Story (single player)") b.textContent = "Story (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
