// ================================================================ HOTLINE: HEIST (single player story)
// A top-down stealth game in the style of Vaultbreakers 2D. The city is split into territories, each run by a gang.
// Every territory is a building of rooms; its outer doors lead to the territories next door, so you choose your route.
// The paper map shows the whole city, who controls what, each gang's story and where its leaders are usually found,
// but not where you are. Phones in the rooms let you call (or answer) the gangs: buy safe passage, take contracts,
// sell tips, check their cameras. Crack safes and escape by boat, or take out leaders for whoever's paying.
// Loaded after hotline.html's own script, so it shares its globals ($, Room, esc, mode, over, ...).
const GANGS = {
  you: { n: "Your hideout", c: "#22c55e" },
  rats: { n: "Dock Rats", av: "🐀", c: "#3b82f6", t: 0, pitch: .7,
    lore: "Smugglers who have run the harbour for three generations. Anything that comes off a boat passes through their hands first, and they never forget a debt.",
    floor: [92, 104, 118], wall: [26, 34, 44], rim: "#9fb8d8", props: ["crate", "crate", "barrel", "net"],
    vips: [
      { n: "Mordecai \"Rat King\" Vane", short: "Rat King", title: "Boss", boss: 1, lore: "Started as a dock hand. Now owns every crane on the water. Sleeps with one eye open.", haunts: [4, 3] },
      { n: "Eel", title: "The Fence", lore: "Buys anything stolen, sells it twice. Slippery in every sense.", haunts: [1, 2] },
      { n: "Barnacle Bill", title: "Enforcer", lore: "Two metres of scar tissue. Guards the Rat King's money.", haunts: [5, 3] } ] },
  chop: { n: "Chop Kings", av: "🔧", c: "#f97316", t: 1, pitch: .6,
    lore: "Car thieves who became arms dealers. They strip anything with wheels in under ten minutes and settle arguments with wrenches.",
    floor: [112, 92, 70], wall: [38, 28, 20], rim: "#e6b98a", props: ["car", "tyres", "crate", "bench"],
    vips: [
      { n: "Tomas \"Big Wrench\" Okafor", short: "Big Wrench", title: "Boss", boss: 1, lore: "Built his first getaway car at twelve. Hot-headed, loud, and never unarmed.", haunts: [7, 9] },
      { n: "Lugnut", title: "Gunrunner", lore: "Moves crates of rifles in the boots of stolen cars.", haunts: [6, 10] },
      { n: "Sparks", title: "Mechanic", lore: "Wires the bombs and the alarms. Nobody knows her real name.", haunts: [8, 10] } ] },
  lucky: { n: "Lucky Seven", av: "🎰", c: "#a855f7", t: 2, pitch: 1.3,
    lore: "They run the casino strip. Every table is rigged, every debt has interest, and the house always collects.",
    floor: [112, 52, 72], wall: [40, 18, 28], rim: "#e2a6c8", props: ["slots", "table", "table", "sofa"],
    vips: [
      { n: "Evangeline \"Madame\" Seven", short: "Madame Seven", title: "Boss", boss: 1, lore: "Won the casino in a card game. Lies as easily as she smiles.", haunts: [15, 12] },
      { n: "Dice", title: "Loan Shark", lore: "Collects debts with a smile and a baseball bat.", haunts: [11, 13] },
      { n: "Velvet Joe", title: "Croupier", lore: "Deals the cards and the secrets. Knows who owes what to whom.", haunts: [13, 14] } ] },
  synd: { n: "The Syndicate", av: "🏢", c: "#ef4444", t: 3, pitch: .9,
    lore: "Suits in the tower who launder the whole city's money. They never get their hands dirty; they pay people like you to do it.",
    floor: [70, 84, 110], wall: [20, 24, 36], rim: "#a9b8e6", props: ["desk", "desk", "plant", "server"],
    vips: [
      { n: "Mr. Grey", title: "Chairman", boss: 1, lore: "Nobody has seen his face in years. Every camera in the tower answers to him.", haunts: [18, 16] },
      { n: "Agent Blue", title: "Head of Security", lore: "Ex-police. Watches the cameras herself and trusts no one.", haunts: [17, 16] },
      { n: "The Accountant", title: "Money Man", lore: "Keeps the books for every gang in town. Knows where the money sleeps.", haunts: [19, 17] } ] },
  vault: { n: "The Vault", av: "💰", c: "#eab308", t: 4, floor: [110, 100, 70], wall: [34, 30, 20], rim: "#f5d68a", props: ["gold", "gold", "safe", "plant"], lore: "The city's reserve bank. Nobody owns it, everybody wants it. The richest safes in town and the most cameras." },
};
const GKEYS = ["rats", "chop", "lucky", "synd"];
const TERR = [
  { n: "Safehouse", g: "you", x: 150, y: 398 },
  { n: "Pier 9", g: "rats", x: 92, y: 372, boat: 1 }, { n: "Fish Market", g: "rats", x: 210, y: 374 }, { n: "Crane Yard", g: "rats", x: 262, y: 318 },
  { n: "Customs Shed", g: "rats", x: 152, y: 332 }, { n: "Lighthouse", g: "rats", x: 38, y: 318 },
  { n: "Loading Bay", g: "chop", x: 72, y: 268 }, { n: "Chop Shop", g: "chop", x: 150, y: 278 }, { n: "Cold Storage", g: "chop", x: 236, y: 262 },
  { n: "Pallet Maze", g: "chop", x: 108, y: 222 }, { n: "Scrapyard", g: "chop", x: 198, y: 220 },
  { n: "Back Alley", g: "lucky", x: 40, y: 182 }, { n: "Kitchen", g: "lucky", x: 145, y: 176 }, { n: "Card Room", g: "lucky", x: 252, y: 178 },
  { n: "Security Office", g: "lucky", x: 94, y: 138 }, { n: "High Rollers", g: "lucky", x: 204, y: 132 },
  { n: "Tower Lobby", g: "synd", x: 150, y: 98 }, { n: "Server Floor", g: "synd", x: 66, y: 80 }, { n: "Penthouse", g: "synd", x: 236, y: 78 },
  { n: "Helipad", g: "synd", x: 280, y: 132 },
  { n: "The Vault", g: "vault", x: 150, y: 34 },
];
const FERRY = [[5, 11], [3, 13]];
const VAULT = TERR.length - 1, HOME = 0, PIER = 1;
const SKEY = "drex-hotline-heist", BESTKEY = "drex-hotline-heist-best";
const RANKS = [[0, "Pickpocket"], [1000, "Thief"], [3000, "Master Thief"], [6000, "Legend"], [10000, "Kingpin"]];
const pick1 = a => a[Math.random() * a.length | 0];
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const money = n => "$" + Math.round(n).toLocaleString();
const gn = g => `<b style="color:${GANGS[g].c}">${GANGS[g].av || ""} ${GANGS[g].n}</b>`;
let ST = null, G = null, A = null;
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }
function seeded(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- the city map: Voronoi cells inside the coastline
const LAND = Array.from({ length: 28 }, (_, k) => { const a = k / 28 * Math.PI * 2; return [150 + Math.cos(a) * 150, 215 + Math.sin(a) * 214]; });
function clip(poly, a, b) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = b.x - a.x, ny = b.y - a.y, side = p => (p[0] - mx) * nx + (p[1] - my) * ny, out = [];
  for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
    if (sp <= 0) out.push(p); if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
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

// ---------------------------------------------------------------- a new run
function freshGame() {
  const vips = [];
  GKEYS.forEach(g => GANGS[g].vips.forEach((v, k) => vips.push({ id: g + k, g, k, at: pick1(v.haunts), alive: true })));
  return { seed: rnd(1, 1e9), at: HOME, from: null, cash: 0, bank: 0, hearts: 3, t: 0, deals: {}, cams: {}, heat: { rats: 0, chop: 0, lucky: 0, synd: 0 }, trust: { rats: 20, chop: 20, lucky: 20, synd: 20 },
    vips, known: {}, contracts: [], cracked: {}, visited: { 0: true }, kills: 0, intro: false, over: false, result: null, log: [], tips: 0, moveT: 180 };
}
function loadRun() { try { const v = JSON.parse(localStorage.getItem(SKEY)); if (v && v.vips && v.seed) return Object.assign(freshGame(), v); } catch (e) {} return freshGame(); }
function saveRun() { try { localStorage.setItem(SKEY, JSON.stringify(G)); } catch (e) {} }
G = loadRun();
const vipDef = v => GANGS[v.g].vips[v.k];
const vipName = v => vipDef(v).short || vipDef(v).n;
const vipById = id => G.vips.find(v => v.id === id);
const dealOn = g => (G.deals[g] || 0) > G.t;
const camsOff = i => (G.cams[i] || 0) > G.t;
function log(icon, html) { G.log.unshift([icon, html]); if (G.log.length > 40) G.log.pop(); }

// ---------------------------------------------------------------- styles and overlays
const css = document.createElement("style");
css.textContent = `
#hs{position:fixed;inset:0;z-index:8;background:#000;touch-action:none;user-select:none;-webkit-user-select:none}
#hs[hidden],#callUI[hidden],#shop[hidden]{display:none}
#hs canvas{display:block;width:100%;height:100%}
#hud{position:absolute;left:0;right:0;top:0;display:flex;gap:6px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 8px 0;pointer-events:none;font:800 13px system-ui;color:#fff;text-shadow:0 2px 4px #000}
#hud b{background:#000b;border-radius:12px;padding:5px 9px;white-space:nowrap}#hud .sp{flex:1}
#hud button{pointer-events:auto;border:0;border-radius:12px;padding:6px 10px;background:#000b;color:#fff;font:800 13px system-ui}
#where{position:absolute;left:0;right:0;top:calc(44px + env(safe-area-inset-top));text-align:center;pointer-events:none;font:800 14px system-ui;color:#fff;text-shadow:0 2px 6px #000}
#where small{display:block;font-weight:700;font-size:11px;opacity:.85}
#deals{position:absolute;left:8px;top:calc(82px + env(safe-area-inset-top));display:flex;flex-direction:column;gap:4px;pointer-events:none}
#deals span{background:#000b;border-radius:10px;padding:3px 8px;font:700 11px system-ui;color:#fff;border-left:4px solid}
#btns{position:absolute;right:14px;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;align-items:flex-end}
#btns button{border:0;border-radius:50%;width:74px;height:74px;font-size:30px;color:#fff;box-shadow:0 8px 20px #000a;touch-action:none}
#actB{background:#16a34acc;border:3px solid #ffffff66!important;width:88px!important;height:88px!important;position:relative}
#actB:disabled{background:#33415599;opacity:.6}
#actB small{position:absolute;left:50%;transform:translateX(-50%);bottom:-18px;white-space:nowrap;font:800 11px system-ui;text-shadow:0 1px 3px #000}
#mapB{background:#92400ecc}
#toast{position:fixed;left:10px;right:10px;top:calc(96px + env(safe-area-inset-top));z-index:12;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#toast div{background:#f8fafc;color:#111;border-radius:14px;padding:8px 12px;font-size:14px;box-shadow:0 8px 20px #0008;animation:tin .25s}
#toast div b{display:block;color:#2563eb;font-size:12px}@keyframes tin{from{transform:translateY(-10px);opacity:0}}
#callUI{position:fixed;inset:0;z-index:30;background:linear-gradient(180deg,#0f2a22,#04070c);display:flex;flex-direction:column;align-items:center;padding:calc(40px + env(safe-area-inset-top)) 20px calc(30px + env(safe-area-inset-bottom));color:#fff}
#callUI .cav{font-size:64px;width:120px;height:120px;border-radius:50%;background:#ffffff14;display:grid;place-items:center;margin-top:16px}
#callUI .cav.ring{animation:ring .5s infinite alternate}@keyframes ring{to{box-shadow:0 0 0 18px #34d39922}}
#callUI h3{font:800 24px system-ui;margin-top:14px;text-align:center}#callUI .cst{color:#8aa0b8;margin-top:4px;text-align:center}
#callUI .clines{flex:1;width:min(100%,380px);margin-top:18px;display:flex;flex-direction:column;gap:8px;overflow:auto}
#callUI .clines p{background:#ffffff12;border-radius:14px;padding:9px 12px;font-size:15px;line-height:1.35;animation:cl .3s}@keyframes cl{from{opacity:0;transform:translateY(8px)}}
#callUI .cbtns{display:flex;flex-direction:column;gap:8px;width:min(100%,380px)}
#callUI .round{border:0;width:70px;height:70px;border-radius:50%;color:#fff;font-size:28px;cursor:pointer;box-shadow:0 8px 20px #0008}
#callUI .rrow{display:flex;gap:16px;justify-content:center}
#callUI .deal{border:0;border-radius:16px;padding:13px;font-weight:800;font-size:15px;cursor:pointer;color:#fff}
#shop{position:fixed;inset:0;z-index:25;background:#000c;display:flex;align-items:center;justify-content:center;padding:12px}
#shop .bx{width:min(420px,100%);max-height:100%;overflow:auto;background:#0b1220;border:1px solid #ffffff22;border-radius:20px;padding:16px;color:#cbd5e1;font-size:14px}
#shop .bx.paper{background:#e8dcc0;color:#3b2f1e;border-color:#8b7355}
#shop h3{color:#fde047;font-size:20px;margin-bottom:4px}#shop .paper h3{color:#5b3a1a}#shop h4{color:#fff;margin:12px 0 2px;font-size:15px}#shop .paper h4{color:#3b2f1e}
#shop button.it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-radius:14px;padding:11px 12px;margin-top:8px;background:#16203a;color:#fff;font:700 14px system-ui;cursor:pointer}
#shop button small{display:block;color:#94a3b8;font-weight:600;font-size:12px}#shop button:disabled{opacity:.4}
#shop .x{margin-top:12px;width:100%;border:0;border-radius:14px;padding:12px;background:#334155;color:#fff;font-weight:800;font-size:15px}
#shop .ev{display:flex;gap:10px;padding:7px 0;border-bottom:1px solid #ffffff10;line-height:1.35;font-size:13.5px}#shop .ev span:first-child{font-size:18px;flex:none;width:26px;text-align:center}
#shop .tabs{display:flex;gap:6px;margin:6px 0}#shop .tabs button{flex:1;border:0;border-radius:10px;padding:8px;background:#c9b896;color:#3b2f1e;font-weight:800}#shop .tabs button.on{background:#5b3a1a;color:#fff}
.gl{border-left:6px solid;border-radius:10px;background:#00000012;padding:8px 10px;margin-top:8px;font-size:13px;line-height:1.4}.gl b{font-size:15px}
.vp{display:flex;gap:8px;margin-top:6px;align-items:flex-start}.vp span{font-size:18px}`;
document.head.appendChild(css);
const el = id => { const d = document.createElement("div"); d.id = id; d.hidden = true; document.body.appendChild(d); return d; };
const hsEl = el("hs"), callEl = el("callUI"), shopEl = el("shop"), toastEl = el("toast"); toastEl.hidden = false;
const WHO = { fixer: ["🎩", "The Fixer", .85, "#34d399"], mika: ["💻", "Mika", 1.1, "#38bdf8"] };
function toast(who, text) {
  const g = GANGS[who], w = WHO[who], d = document.createElement("div");
  const head = w ? `${w[0]} ${w[1]}` : g && g.vips ? `${g.av} ${g.n}` : who;
  if (g && g.c) d.style.borderLeft = `6px solid ${g.c}`;
  d.innerHTML = `<b>${head}</b>${text}`; toastEl.append(d); while (toastEl.children.length > 2) toastEl.firstChild.remove();
  setTimeout(() => d.remove(), 4500); Room.sound(880, .07, "sine", .04);
}
function pause(on) { if (A) { A.paused = on; A.joy = null; A.last = 0; } }
function panel(html, cls) { shopEl.innerHTML = `<div class="bx ${cls || ""}">${html}</div>`; shopEl.hidden = false; pause(true); const x = $("shX"); if (x) x.onclick = closePanel; }
function closePanel() { shopEl.hidden = true; if (callEl.hidden) pause(false); }
function choose(title, opts, then, sub) {
  panel(`<h3>${title}</h3>${sub || ""}${opts.map(o => `<button class="it" data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span style="font-size:24px">${o[1]}</span><span style="flex:1">${o[2]}<small>${o[3]}</small></span></button>`).join("")}<button class="x" id="shX">Back</button>`);
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { shopEl.hidden = true; then(b.dataset.k); if (shopEl.hidden && callEl.hidden) pause(false); });
}
function info(title, html, btn, then) {
  panel(`<h3>${title}</h3><div style="line-height:1.45">${html}</div><button class="x" id="shOk" style="background:#2563eb">${btn || "OK"}</button>`);
  $("shOk").onclick = () => { closePanel(); if (then) then(); };
}

// ---------------------------------------------------------------- building a territory: a grid of rooms with doors, VB2D style
const TS = 32;   // pixels per tile in the pre-drawn picture
function genLevel(i) {
  const r = seeded(G.seed + i * 977), R = n => Math.floor(r() * n);
  const home = i === HOME, big = i === VAULT || GANGS[TERR[i].g].t >= 2;
  const RC = home ? 2 : 3, RR = home ? 2 : big ? 4 : 3, rw = 7, rh = 6;
  const cols = RC * (rw + 1) + 1, rows = RR * (rh + 1) + 1;
  const L = Array.from({ length: rows }, () => Array(cols).fill(1)), room = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const rooms = [];
  for (let ry = 0; ry < RR; ry++) for (let rx = 0; rx < RC; rx++) {
    const x0 = 1 + rx * (rw + 1), y0 = 1 + ry * (rh + 1), id = rooms.length;
    rooms.push({ id, rx, ry, x0, y0, w: rw, h: rh, cx: x0 + rw / 2, cy: y0 + rh / 2 });
    for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) { L[y][x] = 0; room[y][x] = id; }
  }
  // doors between rooms: a random spanning tree plus a few extra loops
  const at = (rx, ry) => rooms.find(o => o.rx === rx && o.ry === ry);
  const door = (a, b) => {
    if (a.rx !== b.rx) { const x = Math.max(a.x0, b.x0) - 1, y = a.y0 + 2 + R(rh - 3); L[y][x] = 0; L[y + 1][x] = 0; }
    else { const y = Math.max(a.y0, b.y0) - 1, x = a.x0 + 2 + R(rw - 3); L[y][x] = 0; L[y][x + 1] = 0; }
  };
  const seen = new Set([0]), stack = [rooms[0]];
  while (stack.length) {
    const a = stack[stack.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => at(a.rx + dx, a.ry + dy)).filter(b => b && !seen.has(b.id));
    if (!nb.length) { stack.pop(); continue; }
    const b = nb[R(nb.length)]; door(a, b); seen.add(b.id); stack.push(b);
  }
  rooms.forEach(a => [[1, 0], [0, 1]].forEach(([dx, dy]) => { const b = at(a.rx + dx, a.ry + dy); if (b && r() < .3) door(a, b); }));
  // outer doors to the neighbouring territories, on the side that faces them
  const exits = [];
  const sides = { E: [], W: [], N: [], S: [] };
  [...ADJ[i]].forEach(j => { const a = Math.atan2(TERR[j].y - TERR[i].y, TERR[j].x - TERR[i].x), s = Math.abs(a) < Math.PI / 4 ? "E" : Math.abs(a) > Math.PI * 3 / 4 ? "W" : a > 0 ? "S" : "N"; sides[s].push(j); });
  if (i === PIER) sides.S.push("boat");
  Object.entries(sides).forEach(([s, list]) => {
    const along = s === "E" || s === "W" ? RR : RC;
    list.sort((a, b) => a === "boat" ? 1 : b === "boat" ? -1 : (s === "E" || s === "W" ? TERR[a].y - TERR[b].y : TERR[a].x - TERR[b].x));
    list.forEach((j, n) => {
      const slot = Math.min(along - 1, Math.floor((n + .5) * along / list.length));
      let x, y, dx = 0, dy = 0;
      if (s === "E" || s === "W") { const o = at(s === "E" ? RC - 1 : 0, slot); y = o.y0 + 2 + (n % 2); x = s === "E" ? cols - 1 : 0; dx = s === "E" ? -1 : 1; L[y][x] = 4; L[y + 1][x] = 4; exits.push({ to: j, x: x + .5 + dx * .2, y: y + 1, s, tiles: [[x, y], [x, y + 1]], ix: x + dx * 1.2 + .5, iy: y + 1 }); }
      else { const o = at(slot, s === "S" ? RR - 1 : 0); x = o.x0 + 2 + (n % 2) * 2; y = s === "S" ? rows - 1 : 0; dy = s === "S" ? -1 : 1; L[y][x] = 4; L[y][x + 1] = 4; exits.push({ to: j, x: x + 1, y: y + .5 + dy * .2, s, tiles: [[x, y], [x + 1, y]], ix: x + 1, iy: y + dy * 1.2 + .5 }); }
    });
  });
  // what each room is for, and the furniture in it
  const types = home ? ["bed", "stash", "phone", "plain"] : rooms.map((o, k) => k === 0 ? "phone" : ["plain", "plain", "safe", "phone", "security", "lounge", "safe", "boss"][R(8)]);
  if (!home) { if (!types.includes("security")) types[rooms.length - 1] = "security"; if (!types.includes("boss")) types[1 + R(rooms.length - 2)] = "boss"; if (!types.includes("safe")) types[rooms.length - 2] = "safe"; }
  rooms.forEach((o, k) => o.type = types[k] || "plain");
  const props = [], items = [];
  const free = (x, y) => L[y] && L[y][x] === 0 && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => L[y + b] && (L[y + b][x + a] === 4));
  rooms.forEach(o => {
    const wallSpot = () => { const opts = []; for (let x = o.x0; x < o.x0 + o.w; x++) if (L[o.y0 - 1][x] === 1 && free(x, o.y0)) opts.push([x, o.y0]); return opts.length ? opts[R(opts.length)] : [Math.floor(o.cx), o.y0]; };
    if (o.type === "phone" || (home && o.type === "phone")) { const [x, y] = wallSpot(); items.push({ t: "phone", x: x + .5, y: y + .35, room: o.id }); }
    if (o.type === "security") { const [x, y] = wallSpot(); items.push({ t: "monitor", x: x + .5, y: y + .35, room: o.id }); }
    if (o.type === "safe") { const [x, y] = wallSpot(); items.push({ t: "safe", x: x + .5, y: y + .45, room: o.id, id: "s" + o.id, v: i === VAULT ? 600 + R(6) * 100 : 120 + GANGS[TERR[i].g].t * 70 + R(5) * 20 }); }
    if (o.type === "stash") items.push({ t: "stash", x: o.cx, y: o.y0 + .5, room: o.id });
    if (o.type === "bed") props.push({ c: o.x0 + 1, r: o.y0 + 1, w: 2, h: 3, k: "bed" });
    // furniture in the middle of the room, never blocking a doorway
    const n = home ? 0 : 1 + R(2);
    for (let q = 0, tries = 0; q < n && tries < 12; tries++) {
      const w = 1 + R(2), h = 1 + R(2), c = o.x0 + 2 + R(o.w - 3 - w), y = o.y0 + 2 + R(o.h - 3 - h);
      let ok = true; for (let yy = y - 1; yy <= y + h; yy++) for (let xx = c - 1; xx <= c + w; xx++) if (L[yy][xx] !== 0) ok = false;
      if (!ok) continue;
      for (let yy = y; yy < y + h; yy++) for (let xx = c; xx < c + w; xx++) L[yy][xx] = 3;
      props.push({ c, r: y, w, h, k: o.type === "boss" ? "desk" : pick1(GANGS[TERR[i].g === "you" ? "rats" : TERR[i].g].props) }); q++;
    }
  });
  // cameras in the corners of some rooms
  const cams = home ? [] : rooms.filter((o, k) => r() < (i === VAULT ? .9 : .45) && o.type !== "phone").map(o => { const right = r() < .5; return { x: right ? o.x0 + o.w - .3 : o.x0 + .3, y: o.y0 + .3, base: right ? Math.PI * .75 : Math.PI * .25, room: o.id, ph: r() * 6 }; });
  return { i, cols, rows, L, room, rooms, exits, props, items, cams };
}

// ---------------------------------------------------------------- painting a level once (tiles like Vaultbreakers 2D)
const canvasOf = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const rr = (c, x, y, w, h, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); };
function paint(lv) {
  const g0 = TERR[lv.i].g, th = g0 === "you" ? { floor: [120, 96, 70], wall: [30, 24, 20], rim: "#e0c29a" } : GANGS[g0];
  const r = seeded(G.seed + lv.i * 31), W = lv.cols * TS, H = lv.rows * TS, C = canvasOf(W, H), c = C.getContext("2d");
  const tone = (b, j) => { const d = (r() - .5) * j | 0; return `rgb(${b[0] + d},${b[1] + d},${b[2] + d})`; };
  const roomTint = k => { const o = lv.rooms[k]; if (!o) return th.floor; const t = { lounge: [18, -6, 6], boss: [20, 10, -4], security: [-10, -4, 14], safe: [6, 6, -8], stash: [10, 6, 0], bed: [6, 0, 0] }[o.type] || [0, 0, 0]; return th.floor.map((v, n) => v + t[n]); };
  for (let y = 0; y < lv.rows; y++) for (let x = 0; x < lv.cols; x++) {
    const v = lv.L[y][x], px = x * TS, py = y * TS;
    if (v === 1) {   // wall: dark slabs with hatching
      c.fillStyle = "#07070b"; c.fillRect(px, py, TS, TS);
      c.fillStyle = tone(th.wall, 8); rr(c, px + 1, py + 1, TS - 2, TS / 2 - 1.5, 2); c.fill(); rr(c, px + 1, py + TS / 2 + .5, TS - 2, TS / 2 - 1.5, 2); c.fill();
      c.strokeStyle = "#00000055"; c.lineWidth = 1; c.beginPath(); for (let q = -TS; q < TS; q += 6) { c.moveTo(px + q, py + TS); c.lineTo(px + q + TS, py); } c.stroke();
    } else {   // floor slabs with grout and specks
      const base = roomTint(lv.room[y][x] >= 0 ? lv.room[y][x] : -1);
      c.fillStyle = "#00000040"; c.fillRect(px, py, TS, TS);
      const lay = r() < .5 ? [[0, 0, TS, TS / 2], [0, TS / 2, TS, TS / 2]] : [[0, 0, TS / 2, TS], [TS / 2, 0, TS / 2, TS]];
      lay.forEach(([a, b, w, h]) => { c.fillStyle = tone(base, 14); rr(c, px + a + .6, py + b + .6, w - 1.2, h - 1.2, 2); c.fill(); });
      for (let s = 0; s < 4; s++) { c.fillStyle = r() < .5 ? "#ffffff10" : "#00000020"; c.fillRect(px + r() * TS, py + r() * TS, 1.2, 1.2); }
      if (v === 4) { c.fillStyle = "#fde04733"; c.fillRect(px, py, TS, TS); }
    }
  }
  // a light rim along every wall edge that faces a floor
  c.strokeStyle = th.rim + "aa"; c.lineWidth = 2;
  for (let y = 1; y < lv.rows - 1; y++) for (let x = 1; x < lv.cols - 1; x++) {
    if (lv.L[y][x] !== 1) continue; const px = x * TS, py = y * TS;
    c.beginPath();
    if (lv.L[y + 1][x] !== 1) { c.moveTo(px, py + TS - 1); c.lineTo(px + TS, py + TS - 1); }
    if (lv.L[y - 1][x] !== 1) { c.moveTo(px, py + 1); c.lineTo(px + TS, py + 1); }
    if (lv.L[y][x + 1] !== 1) { c.moveTo(px + TS - 1, py); c.lineTo(px + TS - 1, py + TS); }
    if (lv.L[y][x - 1] !== 1) { c.moveTo(px + 1, py); c.lineTo(px + 1, py + TS); }
    c.stroke();
  }
  // rugs in lounges and the boss's office
  lv.rooms.forEach(o => { if (o.type === "lounge" || o.type === "boss") { c.fillStyle = o.type === "boss" ? "#7f1d1d99" : "#1e3a8a77"; rr(c, (o.x0 + 1) * TS, (o.y0 + 1) * TS, (o.w - 2) * TS, (o.h - 2) * TS, 8); c.fill(); c.strokeStyle = "#fde04766"; c.lineWidth = 2; c.stroke(); } });
  lv.props.forEach(p => prop(c, p));
  return C;
}
function prop(f, p) {
  const x = p.c * TS + 2, y = p.r * TS + 2, w = p.w * TS - 4, h = p.h * TS - 4, k = p.k;
  f.save(); f.shadowColor = "#000a"; f.shadowBlur = 8; f.shadowOffsetY = 3;
  const box = (col, a, b, ww, hh, rad) => { f.fillStyle = col; rr(f, a, b, ww, hh, rad); f.fill(); };
  if (k === "crate") { box("#8b6b3f", x, y, w, h, 3); f.shadowColor = "transparent"; f.strokeStyle = "#5b4426"; f.lineWidth = 2.5; f.beginPath(); f.moveTo(x + 3, y + 3); f.lineTo(x + w - 3, y + h - 3); f.moveTo(x + w - 3, y + 3); f.lineTo(x + 3, y + h - 3); f.stroke(); }
  else if (k === "barrel" || k === "tyres") { f.fillStyle = k === "barrel" ? "#3b6b8a" : "#1f2937"; f.beginPath(); f.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, 7); f.fill(); f.shadowColor = "transparent"; f.fillStyle = k === "barrel" ? "#2c5068" : "#4b5563"; f.beginPath(); f.arc(x + w / 2, y + h / 2, Math.min(w, h) / 4, 0, 7); f.fill(); }
  else if (k === "net") box("#3f6b5b", x, y, w, h, 10);
  else if (k === "car") { box("#7f1d1d", x, y, w, h, 10); f.shadowColor = "transparent"; box("#93c5fd88", x + w * .15, y + h * .15, w * .7, h * .25, 3); box("#93c5fd55", x + w * .15, y + h * .6, w * .7, h * .22, 3); }
  else if (k === "bench") { box("#6b7280", x, y, w, h, 3); f.shadowColor = "transparent"; f.fillStyle = "#d1d5db"; f.fillRect(x + 4, y + h / 2 - 2, w - 8, 3); }
  else if (k === "slots") { box("#a16207", x, y, w, h, 5); f.shadowColor = "transparent"; for (let i = 0; i < p.w; i++) box("#fde047", x + 4 + i * TS, y + 4, TS - 14, 9, 2); }
  else if (k === "table") { f.fillStyle = "#14532d"; f.beginPath(); f.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); f.fill(); f.shadowColor = "transparent"; f.strokeStyle = "#7c4a1e"; f.lineWidth = 3; f.stroke(); f.fillStyle = "#fff"; f.fillRect(x + w / 2 - 5, y + h / 2 - 3, 4, 6); f.fillRect(x + w / 2 + 1, y + h / 2 - 3, 4, 6); }
  else if (k === "sofa") { box("#4c1d95", x, y, w, h, 8); f.shadowColor = "transparent"; box("#6d28d9", x + 5, y + 5, w - 10, h - 10, 5); }
  else if (k === "desk") { box("#78350f", x, y, w, h, 3); f.shadowColor = "transparent"; box("#111827", x + w / 2 - 8, y + 3, 16, 10, 2); box("#60a5fa", x + w / 2 - 6, y + 5, 12, 6, 1); }
  else if (k === "server") { box("#111827", x, y, w, h, 3); f.shadowColor = "transparent"; for (let i = 0; i < h / 6; i++) { f.fillStyle = i % 2 ? "#22c55e" : "#38bdf8"; f.fillRect(x + 4, y + 4 + i * 6, 3, 2); } }
  else if (k === "plant") { const cx = x + w / 2, cy = y + h / 2; f.fillStyle = "#166534"; for (let i = 0; i < 6; i++) { f.beginPath(); f.arc(cx + Math.cos(i) * 6, cy + Math.sin(i) * 6, 7, 0, 7); f.fill(); } }
  else if (k === "gold") { box("#a16207", x, y, w, h, 3); f.shadowColor = "transparent"; f.fillStyle = "#fde047"; for (let i = 0; i < 4; i++) f.fillRect(x + 4 + (i % 2) * (w / 2 - 2), y + 4 + (i >> 1) * (h / 2 - 2), w / 2 - 8, h / 2 - 8); }
  else if (k === "safe") { box("#374151", x, y, w, h, 5); f.shadowColor = "transparent"; f.strokeStyle = "#9ca3af"; f.lineWidth = 2; f.beginPath(); f.arc(x + w / 2, y + h / 2, Math.min(w, h) / 4, 0, 7); f.stroke(); }
  else if (k === "bed") { box("#334155", x, y, w, h, 6); f.shadowColor = "transparent"; box("#e2e8f0", x + 4, y + 4, w - 8, 14, 5); box("#1d4ed8", x + 3, y + 22, w - 6, h - 26, 5); }
  f.restore();
}

// ---------------------------------------------------------------- people from above (a smaller cousin of Vaultbreakers 2D's)
function man(c, x, y, s, an, L, walk, act) {
  const O = "#0b0a10", sw = walk ? Math.sin(walk) : 0;
  c.save(); c.translate(x, y); c.rotate(an); c.scale(s, s); c.lineCap = c.lineJoin = "round";
  c.fillStyle = "#00000055"; c.beginPath(); c.ellipse(-1, 1.5, 11, 9, 0, 0, 7); c.fill();
  for (const k of [-1, 1]) { c.fillStyle = L.boots || "#3f2f24"; c.strokeStyle = O; c.lineWidth = .9; c.beginPath(); c.ellipse(4.4 + sw * 5 * k, 4.8 * k, 4.6, 2.8, 0, 0, 7); c.fill(); c.stroke(); }
  if (L.coat) { c.fillStyle = L.coat; c.strokeStyle = O; c.lineWidth = .8; c.beginPath(); c.moveTo(-1, -8.5); c.quadraticCurveTo(-13, -6 + sw * 2, -12, sw * 2); c.quadraticCurveTo(-13, 6 + sw * 2, -1, 8.5); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle = L.body; c.strokeStyle = O; c.lineWidth = 1.1; c.beginPath(); c.ellipse(0, 0, 5.3, 9.8, 0, 0, 7); c.fill(); c.stroke();
  if (L.stripe) { c.save(); c.beginPath(); c.ellipse(0, 0, 4.9, 9.4, 0, 0, 7); c.clip(); c.fillStyle = L.stripe; c.fillRect(-1, -10, 2.2, 20); c.restore(); }
  const reach = act ? 6 * Math.sin(act * Math.PI) : 0, arm = (hx, hy, k) => { c.strokeStyle = O; c.lineWidth = 4.4; c.beginPath(); c.moveTo(.5, 8 * k); c.lineTo(hx, hy); c.stroke(); c.strokeStyle = L.body; c.lineWidth = 3; c.stroke(); c.fillStyle = L.skin || "#e8b88a"; c.strokeStyle = O; c.lineWidth = .7; c.beginPath(); c.arc(hx, hy, 2.1, 0, 7); c.fill(); c.stroke(); };
  if (L.gun) { c.fillStyle = "#27272a"; c.strokeStyle = O; c.lineWidth = .6; rr(c, 9, 1.3, 8.5, 2.4, .8); c.fill(); c.stroke(); arm(9.3, 2.5, 1); arm(7.2, .3, -1); }
  else if (L.bat) { c.save(); c.translate(6, 7); c.rotate(-.5 + (act ? -act * 1.6 : 0)); c.strokeStyle = O; c.lineWidth = 3.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(17, 0); c.stroke(); c.strokeStyle = "#a16207"; c.lineWidth = 2.4; c.stroke(); c.restore(); arm(6, 7, 1); arm(5.5 + sw * 2, -7.5, -1); }
  else { arm(5.5 + reach + sw * -2, 7.4, 1); arm(5.5 + reach + sw * 2, -7.4, -1); }
  const hx = 1.2; c.fillStyle = L.skin || "#e8b88a"; c.strokeStyle = O; c.lineWidth = 1; c.beginPath(); c.arc(hx, 0, 5.2, 0, 7); c.fill(); c.stroke();
  if (L.hat === "hood") { c.fillStyle = L.hc; c.beginPath(); c.moveTo(hx - 8.5, 0); c.quadraticCurveTo(hx - 5, -5.6, hx, -5.8); c.arc(hx, 0, 5.8, -1.57, 1.57); c.quadraticCurveTo(hx - 5, 5.6, hx - 8.5, 0); c.fill(); c.stroke(); c.fillStyle = "#0b0a10"; c.beginPath(); c.arc(hx + 1.5, 0, 3.4, -1.2, 1.2); c.fill(); }
  else if (L.hat === "cap") { c.fillStyle = L.hc; c.beginPath(); c.arc(hx, 0, 5.5, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx + 4.8, 0, 1.9, 3.8, 0, 0, 7); c.fill(); c.stroke(); }
  else if (L.hat === "fedora") { c.fillStyle = L.hc; c.beginPath(); c.arc(hx - .5, 0, 8, 0, 7); c.fill(); c.stroke(); c.strokeStyle = "#00000088"; c.lineWidth = 1.5; c.beginPath(); c.arc(hx - .5, 0, 4.6, 0, 7); c.stroke(); }
  else if (L.hat === "crown") { c.strokeStyle = O; c.lineWidth = 2.6; c.beginPath(); c.arc(hx, 0, 4.2, 0, 7); c.stroke(); c.strokeStyle = "#fbbf24"; c.lineWidth = 1.6; c.stroke(); }
  else if (L.hair) { c.fillStyle = L.hair; c.beginPath(); c.arc(hx, 0, 5.2, .95, 6.283 - .95); c.closePath(); c.fill(); c.stroke(); }
  c.restore();
}
const YOU = { body: "#16a34a", stripe: "#052e16", hat: "hood", hc: "#14532d", boots: "#1c1917", skin: "#e8b88a" };
const guardLook = g => { const gd = GANGS[g] || GANGS.vault; return { body: shade(gd.c, -.25), stripe: shade(gd.c, -.6), hat: "cap", hc: shade(gd.c, -.5), boots: "#1c1917", bat: gd.t < 2, gun: gd.t >= 2 }; };
const bossLook = (g, boss) => { const gd = GANGS[g]; return { body: boss ? "#111827" : shade(gd.c, -.1), stripe: gd.c, coat: boss ? shade(gd.c, -.55) : null, hat: boss ? "fedora" : "crown", hc: shade(gd.c, -.6), boots: "#0b0a10", skin: "#d9a577" }; };

// ---------------------------------------------------------------- entering a territory
const isSolid = v => v === 1 || v === 3;
const solid = (x, y) => { const c = Math.floor(x), r = Math.floor(y); return !A || r < 0 || c < 0 || r >= A.rows || c >= A.cols || isSolid(A.L[r][c]); };
const blocked = (x, y, r = .3) => solid(x - r, y - r) || solid(x + r, y - r) || solid(x - r, y + r) || solid(x + r, y + r);
function canSee(a, b, max) { const d = Math.hypot(b.x - a.x, b.y - a.y); if (max && d > max) return false; const n = Math.ceil(d * 3); for (let k = 1; k < n; k++) { const row = A.L[Math.floor(a.y + (b.y - a.y) * k / n)]; if (!row || row[Math.floor(a.x + (b.x - a.x) * k / n)] === 1) return false; } return true; }
function bfs(c0, r0) {
  const { cols, rows, L } = A, D = Array.from({ length: rows }, () => new Array(cols).fill(1e9)), q = [[c0, r0]]; if (!D[r0]) return D; D[r0][c0] = 0;
  for (let h = 0; h < q.length; h++) { const [c, r] = q[h]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cc = c + a, rr2 = r + b; if (rr2 >= 0 && rr2 < rows && cc >= 0 && cc < cols && L[rr2][cc] === 0 && D[rr2][cc] > D[r][c] + 1) { D[rr2][cc] = D[r][c] + 1; q.push([cc, rr2]); } } }
  return D;
}
function enter(i, from) {
  const lv = genLevel(i), g = TERR[i].g, gang = !!GANGS[g].vips, tier = GANGS[g].t || 0;
  // where you come in: through the door from the territory you left, or the middle of the first room
  const ex = lv.exits.find(e => e.to === from), p = ex ? { x: ex.ix, y: ex.iy } : { x: lv.rooms[0].cx, y: lv.rooms[0].cy + 1 };
  const guards = [];
  if (gang || i === VAULT) {
    const n = Math.min(lv.rooms.length + 3, 2 + tier + Math.floor((G.heat[g] || 0) / 30) + (i === VAULT ? 4 : 0));
    const spots = lv.rooms.filter(o => Math.hypot(o.cx - p.x, o.cy - p.y) > 6);
    for (let k = 0; k < n; k++) { const o = spots[k % spots.length] || lv.rooms[0]; guards.push(newGuard(o.x0 + 1 + Math.random() * (o.w - 2), o.y0 + 1 + Math.random() * (o.h - 2), g === "vault" ? "vault" : g)); }
  }
  // gang leaders who are here right now sit in the boss's office with a bodyguard
  const vips = G.vips.filter(v => v.alive && v.at === i).map(v => {
    const o = lv.rooms.find(q => q.type === "boss") || lv.rooms[lv.rooms.length - 1];
    const spot = { x: o.cx + (Math.random() - .5) * 2, y: o.y0 + 1.6 };
    guards.push(newGuard(o.cx + 1.5, o.cy + 1, v.g));
    return Object.assign(spot, { v, a: Math.PI / 2, look: 0 });
  });
  // things already taken stay taken
  lv.items.forEach(it => { if (it.t === "safe" && (G.cracked[i] || []).includes(it.id)) it.done = true; });
  // now and then a phone in the building is ringing
  A = Object.assign(lv, { g, p: Object.assign(p, { a: -Math.PI / 2, walk: 0, act: 0 }), guards, vips, joy: null, keys: (A && A.keys) || {}, last: 0, paused: false, grace: 1.5, fx: [], hold: null, alarm: 0, ring: null, ringT: 8 + Math.random() * 12, flash: 0, near: null });
  A.img = paint(A);
  G.at = i; G.from = from; G.visited[i] = true; saveRun();
  const t = TERR[i];
  if (gang && !G.knownLore) {}
  if (i === VAULT) toast("fixer", "The Vault. The richest safes in the city, and cameras everywhere. Be quick.");
  hud();
}
function newGuard(x, y, g) { return { x, y, g, tx: Math.floor(x), ty: Math.floor(y), a: Math.random() * 6, sus: 0, chase: false, lost: 0, ko: 0, WD: null, walk: 0, spd: 1.4 + Math.random() * .3, idle: 0 }; }

// ---------------------------------------------------------------- the game loop
function showMap() {   // hotline.html's menu calls this: start or resume the story
  mode = "story"; ST = null; over = true; Room.hide();
  if (G.over) G = freshGame();
  hsEl.innerHTML = `<canvas id="hc"></canvas><div id="hud"><b id="hHeart"></b><b id="hCash"></b><span class="sp"></span><button id="hLog">📒</button><button id="hX">✕</button></div>
    <div id="where"></div><div id="deals"></div><div id="btns"><button id="mapB">📜</button><button id="actB" disabled>✋<small></small></button></div>`;
  hsEl.hidden = false;
  const cv = $("hc"), fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cv.getContext("2d").setTransform(d, 0, 0, d, 0, 0); };
  fit(); addEventListener("resize", fit);
  cv.onpointerdown = e => { if (A && !A.paused) A.joy = { x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, id: e.pointerId }; };
  cv.onpointermove = e => { if (A && A.joy && A.joy.id === e.pointerId) { A.joy.cx = e.clientX; A.joy.cy = e.clientY; } };
  cv.onpointerup = cv.onpointercancel = e => { if (A && A.joy && A.joy.id === e.pointerId) A.joy = null; };
  const ab = $("actB");
  ab.onpointerdown = e => { e.preventDefault(); e.stopPropagation(); actPress(true); };
  ab.onpointerup = ab.onpointerleave = ab.onpointercancel = e => { e.preventDefault(); actPress(false); };
  $("mapB").onclick = () => bigMap("map");
  $("hLog").onclick = () => bigMap("log");
  $("hX").onclick = () => { saveRun(); location.reload(); };
  enter(G.at, G.from);
  if (!G.intro) { G.intro = true; saveRun(); setTimeout(() => incoming(introCall()), 400); }
  if (!loop.on) { loop.on = true; requestAnimationFrame(loop); }
}
addEventListener("keydown", e => { if (!A) return; A.keys[e.key] = true; if (e.key === " " || e.key === "e") actPress(true); });
addEventListener("keyup", e => { if (!A) return; A.keys[e.key] = false; if (e.key === " " || e.key === "e") actPress(false); });
function loop(now) {
  if (hsEl.hidden) { loop.on = false; return; }
  const dt = Math.min(.05, (now - (A && A.last || now)) / 1000); if (A) A.last = now;
  if (A && !A.paused && !G.over) step(dt);
  if (A) render(now / 1000);
  requestAnimationFrame(loop);
}
function hud() {
  if (!$("hHeart")) return;
  $("hHeart").textContent = "❤️".repeat(Math.max(0, G.hearts));
  $("hCash").textContent = `💰 ${money(G.cash)}  🏦 ${money(G.bank)}`;
  const t = TERR[G.at], g = GANGS[t.g];
  $("where").innerHTML = `${g.av || "🏠"} ${t.n}<small style="color:${g.c}">${g.vips ? g.n : t.g === "vault" ? "Nobody's turf" : "Your hideout"}</small>`;
  $("deals").innerHTML = GKEYS.filter(dealOn).map(x => `<span style="border-color:${GANGS[x].c}">🤝 ${GANGS[x].n} ${Math.ceil(G.deals[x] - G.t)}s</span>`).join("") + (camsOff(G.at) ? `<span style="border-color:#38bdf8">📹 cameras off ${Math.ceil(G.cams[G.at] - G.t)}s</span>` : "");
}
let hudT = 0;
function step(dt) {
  const p = A.p; G.t += dt;
  // moving
  let mx = 0, my = 0;
  if (A.joy) { const dx = A.joy.cx - A.joy.x, dy = A.joy.cy - A.joy.y, d = Math.hypot(dx, dy); if (d > 8) { mx = dx / Math.max(d, 40); my = dy / Math.max(d, 40); } }
  const k = A.keys; if (k.ArrowLeft || k.a) mx = -1; if (k.ArrowRight || k.d) mx = 1; if (k.ArrowUp || k.w) my = -1; if (k.ArrowDown || k.s) my = 1;
  const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
  const sp = A.hold ? 0 : 3.6;
  if (!blocked(p.x + mx * sp * dt, p.y)) p.x += mx * sp * dt;
  if (!blocked(p.x, p.y + my * sp * dt)) p.y += my * sp * dt;
  if (m > .15) { p.a = Math.atan2(my, mx); p.walk += dt * 12 * m; if (A.hold) A.hold = null; }
  p.act = Math.max(0, p.act - dt * 3); A.grace = Math.max(0, (A.grace || 0) - dt);
  A.flash = Math.max(0, A.flash - dt); A.alarm = Math.max(0, A.alarm - dt);
  A.fx.forEach(f => { f.x += f.vx * dt; f.y += f.vy * dt; f.life -= dt; }); A.fx = A.fx.filter(f => f.life > 0);
  // through an outer door to the next territory
  for (const e of A.exits) if (e.tiles.some(([x, y]) => Math.floor(p.x) === x && Math.floor(p.y) === y)) {
    if (e.to === "boat") return escape();
    Room.sound(520, .12, "triangle", .05); return enter(e.to, A.i);
  }
  // holding the action button on a safe
  if (A.hold) { A.hold.t += dt; if (A.hold.t >= A.hold.need) { const it = A.hold.it; A.hold = null; crack(it); } else if (Math.random() < dt * 2) noise(p, 3.5); }
  // a phone starts ringing now and then
  A.ringT -= dt;
  if (A.ringT <= 0 && !A.ring) { const phones = A.items.filter(it => it.t === "phone"); if (phones.length && A.i !== VAULT) { A.ring = { it: pick1(phones), t: 18, ev: ringCall() }; } A.ringT = 35 + Math.random() * 30; }
  if (A.ring) { A.ring.t -= dt; if (Math.floor(A.ring.t * 2) % 2 === 0 && Math.floor((A.ring.t + dt) * 2) % 2 !== 0) Room.sound(620, .12, "sine", .04); if (A.ring.t <= 0) A.ring = null; }
  // the city moves: leaders change hideouts every few minutes (never while you're in the same building)
  G.moveT -= dt; if (G.moveT <= 0) { G.moveT = 150 + Math.random() * 90; G.vips.filter(v => v.alive && v.at !== G.at).forEach(v => { if (Math.random() < .5) { const h = vipDef(v).haunts.filter(x => x !== G.at); if (h.length) v.at = pick1(h); } }); }
  // cameras sweep and can spot you
  if (!camsOff(A.i) && !dealOn(A.g)) for (const cm of A.cams) {
    cm.ang = cm.base + Math.sin(G.t * .8 + cm.ph) * .7;
    const d = Math.hypot(p.x - cm.x, p.y - cm.y), diff = Math.abs(((Math.atan2(p.y - cm.y, p.x - cm.x) - cm.ang) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    if (d < 6 && diff < .42 && canSee(cm, p)) { cm.see = (cm.see || 0) + dt; if (cm.see > .7 && A.alarm <= 0) alarm(cm); } else cm.see = 0;
  } else A.cams.forEach(cm => { cm.see = 0; });
  // the guards
  const pc = Math.floor(p.x), pr = Math.floor(p.y);
  if (!A.D || A.Dk !== pc + "," + pr) { A.D = bfs(pc, pr); A.Dk = pc + "," + pr; }
  A.near = null;
  for (const gd of A.guards) {
    gd.walk += dt * 8;
    if (gd.ko > 0) { gd.ko -= dt; continue; }
    const d = Math.hypot(p.x - gd.x, p.y - gd.y), diff = Math.abs(((Math.atan2(p.y - gd.y, p.x - gd.x) - gd.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    const friendly = dealOn(gd.g) && !gd.chase;
    const inView = !friendly && d < (gd.chase ? 7 : 5.2) && (gd.chase || diff < .85) && canSee(gd, p);
    if (inView && A.grace <= 0) { gd.sus = Math.min(1, gd.sus + dt * (d < 2.5 ? 1.6 : .7) * (1 + (G.heat[gd.g] || 0) / 60) * (A.alarm > 0 ? 2 : 1)); gd.lx = p.x; gd.ly = p.y; }
    else gd.sus = Math.max(0, gd.sus - dt * .25);
    if (gd.sus >= 1 && !gd.chase) { gd.chase = true; gd.lost = 3; Room.sound(300, .15, "sawtooth", .05); }
    if (gd.chase) { if (inView) gd.lost = 3; else { gd.lost -= dt; if (gd.lost <= 0) { gd.chase = false; gd.sus = .5; gd.WD = null; } } }
    if (gd.chase && d < .6) return caught(gd.g);
    // movement: chase you, check out a noise or the alarm, or patrol
    const spd = (gd.chase ? 2.75 : gd.sus > .4 ? 1.8 : gd.spd) * dt;
    if (gd.chase && d < 1.4 && canSee(gd, p)) { gd.a = Math.atan2(p.y - gd.y, p.x - gd.x); const ux = Math.cos(gd.a), uy = Math.sin(gd.a); if (!blocked(gd.x + ux * spd, gd.y + uy * spd, .26)) { gd.x += ux * spd; gd.y += uy * spd; } gd.tx = Math.floor(gd.x); gd.ty = Math.floor(gd.y); continue; }
    const gx = gd.tx + .5, gy = gd.ty + .5, ddx = gx - gd.x, ddy = gy - gd.y, dd = Math.hypot(ddx, ddy);
    if (dd > spd) { gd.x += ddx / dd * spd; gd.y += ddy / dd * spd; gd.a = Math.atan2(ddy, ddx); }
    else {
      gd.x = gx; gd.y = gy;
      if (gd.idle > 0) { gd.idle -= dt; gd.a += Math.sin(G.t * 1.3 + gd.x) * dt * 1.5; continue; }
      let D = gd.chase ? A.D : gd.WD;
      if (!gd.chase && (!gd.WD || gd.WD[gd.ty][gd.tx] === 0)) {
        if (gd.WD && Math.random() < .5) { gd.idle = 1 + Math.random() * 2.5; gd.WD = null; continue; }
        const tgt = gd.sus > .4 && gd.lx != null ? [Math.floor(gd.lx), Math.floor(gd.ly)] : (() => { const o = pick1(A.rooms); return [o.x0 + 1 + rnd(0, o.w - 3), o.y0 + 1 + rnd(0, o.h - 3)]; })();
        if (A.L[tgt[1]] && A.L[tgt[1]][tgt[0]] === 0) { gd.WD = bfs(tgt[0], tgt[1]); D = gd.WD; } else continue;
      }
      const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => A.L[gd.ty + b] && A.L[gd.ty + b][gd.tx + a] === 0).sort((u, w) => D[gd.ty + u[1]][gd.tx + u[0]] - D[gd.ty + w[1]][gd.tx + w[0]]);
      if (n.length && D[gd.ty + n[0][1]][gd.tx + n[0][0]] < D[gd.ty][gd.tx]) { gd.tx += n[0][0]; gd.ty += n[0][1]; } else if (!gd.chase) gd.WD = null;
    }
  }
  // leaders glance around their office
  A.vips.forEach(v => { if (!v.v.alive) return; v.look -= dt; if (v.look <= 0) { v.look = 2 + Math.random() * 3; v.a = Math.PI / 2 + (Math.random() - .5) * 2.4; }
    const d = Math.hypot(p.x - v.x, p.y - v.y), diff = Math.abs(((Math.atan2(p.y - v.y, p.x - v.x) - v.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
    if (!dealOn(v.v.g) && d < 5 && diff < .9 && canSee(v, p)) { v.sus = (v.sus || 0) + dt * 1.2; if (v.sus > 1) { v.sus = 0; alarm(v); toast(v.v.g, `${vipName(v.v)} spotted you. "GUARDS!"`); } } else v.sus = Math.max(0, (v.sus || 0) - dt * .3);
  });
  // what the action button would do right now
  hudT -= dt; if (hudT <= 0) { hudT = .25; hud(); }
  actionHint();
}
function noise(at, r) { A.guards.forEach(gd => { if (gd.ko <= 0 && !gd.chase && Math.hypot(gd.x - at.x, gd.y - at.y) < r) { gd.sus = Math.max(gd.sus, .55); gd.lx = at.x; gd.ly = at.y; gd.WD = null; } }); }
function alarm(src) {
  A.alarm = 10; A.flash = .3; Room.sound(880, .4, "square", .06); if (navigator.vibrate) navigator.vibrate(150);
  A.guards.forEach(gd => { if (gd.ko <= 0) { gd.sus = Math.max(gd.sus, .7); gd.lx = A.p.x; gd.ly = A.p.y; gd.WD = null; } });
  if (src && src.base != null) toast("fixer", "📹 A camera saw you. The alarm's up!");
}
// ---------------------------------------------------------------- the one action button
function nearest() {
  const p = A.p, opts = [];
  A.items.forEach(it => { if (it.done) return; const d = Math.hypot(it.x - p.x, it.y - p.y); if (d < 1.4) opts.push([d, it.t, it]); });
  A.vips.forEach(v => { if (!v.v.alive) return; const d = Math.hypot(v.x - p.x, v.y - p.y), behind = Math.abs(((Math.atan2(p.y - v.y, p.x - v.x) - v.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI) > 1.3; if (d < 1.4) opts.push([d - 1, behind ? "kill" : "spotted", v]); });
  A.guards.forEach(gd => { if (gd.ko > 0 || gd.chase) return; const d = Math.hypot(gd.x - p.x, gd.y - p.y), behind = Math.abs(((Math.atan2(p.y - gd.y, p.x - gd.x) - gd.a) + Math.PI * 3) % (Math.PI * 2) - Math.PI) > 1.5; if (d < 1.2 && behind && gd.sus < .9) opts.push([d - .5, "ko", gd]); });
  opts.sort((a, b) => a[0] - b[0]);
  return opts[0] || null;
}
function actionHint() {
  const n = nearest(), b = $("actB"); if (!b) return;
  const lab = !n ? "" : { phone: A.ring && A.ring.it === n[2] ? "☎️ Answer" : "☎️ Phone", monitor: "📹 Cameras", safe: "🔓 Crack (hold)", stash: "🏦 Stash cash", kill: n[1] === "kill" ? `🗡️ Take out ${vipName(n[2].v)}` : "", spotted: "Get behind them", ko: "💤 Knock out" }[n[1]];
  b.disabled = !n || n[1] === "spotted"; b.firstChild.textContent = n ? ({ phone: "☎️", monitor: "📹", safe: "🔓", stash: "🏦", kill: "🗡️", ko: "💤", spotted: "✋" }[n[1]]) : "✋";
  b.querySelector("small").textContent = lab || "";
  b.style.background = n && n[1] === "kill" ? "#b91c1ccc" : A.ring && n && n[2] === A.ring.it ? "#f59e0bcc" : "";
}
function actPress(down) {
  if (!A || A.paused || G.over) return;
  if (!down) { if (A.hold) A.hold = null; return; }
  const n = nearest(); if (!n) return;
  const [, kind, it] = n, p = A.p;
  p.act = 1;
  if (kind === "phone") { if (A.ring && A.ring.it === it) { const ev = A.ring.ev; A.ring = null; return incoming(ev); } return phoneMenu(); }
  if (kind === "monitor") return checkCameras(A.i);
  if (kind === "safe") { A.hold = { it, t: 0, need: A.i === VAULT ? 4 : 2.6 }; return; }
  if (kind === "stash") { if (!G.cash) return toast("fixer", "Nothing in your bag to stash."); G.bank += G.cash; toast("fixer", `🏦 Stashed ${money(G.cash)}. Safe from the gangs.`); G.cash = 0; saveRun(); return hud(); }
  if (kind === "ko") { it.ko = 45; it.chase = false; it.sus = 0; Room.sound(200, .12, "triangle", .06); for (let q = 0; q < 6; q++) A.fx.push({ x: it.x, y: it.y, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, life: .5, c: "#fde047" }); G.heat[it.g] = Math.min(100, (G.heat[it.g] || 0) + 3); noise(it, 2.5); return; }
  if (kind === "kill") return takeOut(it);
}
function crack(it) {
  it.done = true; (G.cracked[A.i] = G.cracked[A.i] || []).push(it.id);
  G.cash += it.v; Room.sound(1100, .2, "triangle", .07);
  A.fx.push({ x: it.x, y: it.y - .4, vx: 0, vy: -1, life: 1.2, txt: "+" + money(it.v) });
  if (GANGS[A.g] && GANGS[A.g].vips) G.heat[A.g] = Math.min(100, G.heat[A.g] + 6);
  log("💰", `Cracked a safe in ${TERR[A.i].n}: ${money(it.v)}.`); saveRun(); hud();
}
function takeOut(sv) {
  const v = sv.v; v.alive = false; G.kills++; Room.sound(160, .3, "sawtooth", .07); A.flash = .2;
  for (let q = 0; q < 10; q++) A.fx.push({ x: sv.x, y: sv.y, vx: (Math.random() - .5) * 4, vy: (Math.random() - .5) * 4, life: .6, c: "#ef4444" });
  G.heat[v.g] = Math.min(100, G.heat[v.g] + 35);
  const paid = G.contracts.filter(c => c.vip === v.id);
  paid.forEach(c => { G.cash += c.pay; G.trust[c.from] = Math.min(100, G.trust[c.from] + 20); toast(c.from, `${vipName(v)} is dead. ${money(c.pay)} is in your bag. Pleasure doing business.`); log("🎯", `Took out ${vipName(v)} for ${gn(c.from)}: ${money(c.pay)}.`); });
  G.contracts = G.contracts.filter(c => c.vip !== v.id);
  if (!paid.length) { log("🗡️", `Took out ${vipDef(v).n}, ${vipDef(v).title} of ${gn(v.g)}. Nobody paid for it.`); toast("fixer", "Nobody was paying for that one. Take a contract first next time."); }
  noise(sv, 4); saveRun(); hud();
}
function caught(g) {
  const lost = G.cash; G.cash = 0; G.hearts--; G.heat[g] = Math.max(0, (G.heat[g] || 0) - 15);
  log("🚨", `${gn(g)} caught you in ${TERR[A.i].n}${lost ? ` and took ${money(lost)}` : ""}.`);
  if (G.hearts <= 0) return gameOver(false, `${GANGS[g].n} caught you one time too many.`);
  pause(true); A.flash = .5;
  info("🚨 Caught", `${gn(g)} grabbed you${lost ? ` and emptied your bag (${money(lost)})` : ""}. They dumped you back at your hideout.<br>${"❤️".repeat(G.hearts)} left. Stash your cash at home 🏦 so you can't lose it.`, "OK", () => { enter(HOME, null); });
}
function escape() {
  pause(true);
  const total = G.bank + G.cash;
  if (total < 500) { A.p.y -= 1.2; return info("⛴️ The boat", `The captain wants to see real money first. You've got ${money(total)}. Come back with at least ${money(500)}.`, "OK"); }
  choose("⛴️ Leave the city?", [["go", "⛴️", `Escape with ${money(total)}`, "Ends the run. Your score is everything you carry and have stashed"], ["no", "↩️", "Not yet", "Back into Pier 9"]], k => { if (k === "go") gameOver(true); else { A.p.y -= 1.2; } });
}
function gameOver(won, why) {
  const score = won ? G.bank + G.cash : G.bank, rank = RANKS.filter(r => score >= r[0]).pop()[1];
  G.over = true; G.result = { won, score }; saveRun();
  let best = 0; try { best = +localStorage.getItem(BESTKEY) || 0; if (score > best) localStorage.setItem(BESTKEY, score); } catch (e) {}
  try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) { C.sb.rpc("log_play", { g: "hotline", did_win: won }).then(() => {}, () => {}); if (score > 0) C.sb.rpc("submit_score", { g: "hotline", s: score }).then(() => {}, () => {}); } } catch (e) {}
  Room.sound(won ? 900 : 200, .5, "triangle", .07);
  panel(`<h3>${won ? "⛴️ You got away" : "💀 Game over"}</h3><div style="line-height:1.5">${won ? "The boat pulls out of the harbour. Behind you the city wakes up and finds its money gone." : why || ""}<br><br>
    Score: <b style="color:#86efac;font-size:20px">${money(score)}</b>${won ? "" : " (only what you'd stashed)"}<br>Rank: <b style="color:#fde047">${rank}</b><br>Leaders taken out: ${G.kills}${score > best ? "<br>🏆 New best!" : best ? `<br>Best: ${money(best)}` : ""}</div>
    <button class="x" id="shAgain" style="background:#16a34a">New run</button><button class="x" id="shQuit">Menu</button>`);
  $("shAgain").onclick = () => { G = freshGame(); G.intro = true; saveRun(); shopEl.hidden = true; enter(HOME, null); pause(false); };
  $("shQuit").onclick = () => location.reload();
}

// ---------------------------------------------------------------- drawing
function render(t) {
  const cv = $("hc"); if (!cv) return;
  const c = cv.getContext("2d"), W = innerWidth, H = innerHeight, T = Math.max(30, Math.min(W / 10, 60)), z = T / TS;
  let cx = Math.max(W / 2, Math.min(A.cols * T - W / 2, A.p.x * T)), cy = Math.max(H / 2, Math.min(A.rows * T - H / 2, A.p.y * T));
  if (A.cols * T < W) cx = A.cols * T / 2; if (A.rows * T < H) cy = A.rows * T / 2;
  const ox = W / 2 - cx, oy = H / 2 - cy, X = x => ox + x * T, Y = y => oy + y * T;
  c.fillStyle = "#05050a"; c.fillRect(0, 0, W, H);
  c.imageSmoothingEnabled = true; c.drawImage(A.img, -ox / z, -oy / z, W / z, H / z, 0, 0, W, H);
  c.textAlign = "center"; c.textBaseline = "middle";
  // outer doors with where they lead
  A.exits.forEach(e => {
    const x = X(e.x), y = Y(e.y), boat = e.to === "boat", g = boat ? null : GANGS[TERR[e.to].g];
    c.fillStyle = boat ? "#0ea5e9" : g.c; c.globalAlpha = .85; rr(c, x - T * .9, y - T * .32, T * 1.8, T * .64, 8); c.fill(); c.globalAlpha = 1;
    c.font = `800 ${Math.max(10, T * .26)}px system-ui`; c.fillStyle = "#fff";
    const lx = Math.max(60, Math.min(W - 60, x + (e.s === "E" ? -T * 1.6 : e.s === "W" ? T * 1.6 : 0))), ly = Math.max(20, Math.min(H - 20, y + (e.s === "S" ? -T * .9 : e.s === "N" ? T * .9 : 0)));
    const label = boat ? "⛴️ Boat out of the city" : `🚪 ${TERR[e.to].n}`;
    const w = c.measureText(label).width + 14; c.fillStyle = "#000c"; rr(c, lx - w / 2, ly - 11, w, 22, 8); c.fill(); c.fillStyle = boat ? "#7dd3fc" : g.c; c.fillText(label, lx, ly);
  });
  // phones, monitors, safes, stash
  A.items.forEach(it => {
    const x = X(it.x), y = Y(it.y);
    if (it.t === "phone") { const ring = A.ring && A.ring.it === it; c.fillStyle = "#1f2937"; rr(c, x - T * .22, y - T * .22, T * .44, T * .44, 4); c.fill(); c.font = `${T * .42}px system-ui`; c.fillText("☎️", x, y + (ring ? Math.sin(t * 40) * 2 : 0));
      if (ring) { c.strokeStyle = "#f59e0b"; c.lineWidth = 3; for (let q = 0; q < 2; q++) { c.globalAlpha = 1 - ((t * 1.5 + q * .5) % 1); c.beginPath(); c.arc(x, y, T * (.4 + ((t * 1.5 + q * .5) % 1) * .8), 0, 7); c.stroke(); } c.globalAlpha = 1; } }
    if (it.t === "monitor") { c.fillStyle = "#111827"; rr(c, x - T * .4, y - T * .25, T * .8, T * .45, 4); c.fill(); c.fillStyle = `rgba(56,189,248,${.6 + .3 * Math.sin(t * 6)})`; c.fillRect(x - T * .33, y - T * .19, T * .66, T * .3); }
    if (it.t === "safe") { c.fillStyle = it.done ? "#374151" : "#4b5563"; rr(c, x - T * .35, y - T * .35, T * .7, T * .7, 5); c.fill(); c.strokeStyle = it.done ? "#6b7280" : "#fde047"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, T * .17, 0, 7); c.stroke(); if (it.done) { c.font = `${T * .3}px system-ui`; c.fillText("✔️", x, y); } }
    if (it.t === "stash") { c.font = `${T * .55}px system-ui`; c.fillText("🏦", x, y); }
  });
  // cameras and their cones
  A.cams.forEach(cm => {
    const x = X(cm.x), y = Y(cm.y), off = camsOff(A.i);
    if (!off) { c.fillStyle = cm.see ? "rgba(239,68,68,.25)" : dealOn(A.g) ? "rgba(34,197,94,.10)" : "rgba(253,224,71,.13)"; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 6 * T, cm.ang - .42, cm.ang + .42); c.closePath(); c.fill(); }
    c.fillStyle = off ? "#475569" : "#111827"; c.beginPath(); c.arc(x, y, T * .18, 0, 7); c.fill(); c.fillStyle = off ? "#64748b" : "#ef4444"; c.beginPath(); c.arc(x + Math.cos(cm.ang || 0) * T * .1, y + Math.sin(cm.ang || 0) * T * .1, T * .07, 0, 7); c.fill();
  });
  // leaders
  A.vips.forEach(v => {
    const x = X(v.x), y = Y(v.y);
    if (!v.v.alive) { c.fillStyle = "#7f1d1d88"; c.beginPath(); c.ellipse(x, y, T * .45, T * .3, .3, 0, 7); c.fill(); c.font = `${T * .3}px system-ui`; c.fillText("💀", x, y); return; }
    if (!dealOn(v.v.g)) { c.fillStyle = v.sus > .3 ? "rgba(239,68,68,.18)" : "rgba(253,224,71,.09)"; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 5 * T, v.a - .9, v.a + .9); c.closePath(); c.fill(); }
    man(c, x, y, T / 26, v.a, bossLook(v.v.g, vipDef(v.v).boss), 0, 0);
    const label = `${vipDef(v.v).boss ? "👑" : "⭐"} ${vipName(v.v)}`; c.font = `800 ${Math.max(10, T * .24)}px system-ui`; const w = c.measureText(label).width + 12;
    c.fillStyle = "#000b"; rr(c, x - w / 2, y - T * .95, w, T * .38, 7); c.fill(); c.fillStyle = GANGS[v.v.g].c; c.fillText(label, x, y - T * .76);
    if (G.contracts.some(k => k.vip === v.v.id)) { c.font = `${T * .35}px system-ui`; c.fillText("🎯", x + w / 2 + 6, y - T * .76); }
  });
  // guards: vision cones, suspicion and the guards themselves
  A.guards.forEach(gd => {
    const x = X(gd.x), y = Y(gd.y);
    if (x < -T * 6 || x > W + T * 6 || y < -T * 6 || y > H + T * 6) return;
    if (gd.ko > 0) { man(c, x, y, T / 30, gd.a, guardLook(gd.g), 0, 0); c.font = `${T * .3}px system-ui`; c.fillText("💤", x, y - T * .5); return; }
    const friendly = dealOn(gd.g) && !gd.chase;
    c.fillStyle = gd.chase ? "rgba(239,68,68,.22)" : friendly ? "rgba(34,197,94,.10)" : `rgba(253,224,71,${.1 + gd.sus * .15})`;
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, (gd.chase ? 9 : 5.2) * T, gd.a - .85, gd.a + .85); c.closePath(); c.fill();
    man(c, x, y, T / 30, gd.a, guardLook(gd.g), gd.walk, 0);
    if (gd.chase) { c.font = `900 ${T * .5}px system-ui`; c.fillStyle = "#ef4444"; c.fillText("!", x, y - T * .7); }
    else if (gd.sus > .05) { c.strokeStyle = "#000a"; c.lineWidth = 5; c.beginPath(); c.arc(x, y - T * .7, T * .17, 0, 7); c.stroke(); c.strokeStyle = "#fde047"; c.lineWidth = 3; c.beginPath(); c.arc(x, y - T * .7, T * .17, -Math.PI / 2, -Math.PI / 2 + gd.sus * 6.283); c.stroke(); c.font = `900 ${T * .25}px system-ui`; c.fillStyle = "#fde047"; c.fillText("?", x, y - T * .7); }
  });
  // you
  man(c, X(A.p.x), Y(A.p.y), T / 30, A.p.a, YOU, A.p.walk, A.p.act);
  if (A.hold) { const x = X(A.p.x), y = Y(A.p.y); c.strokeStyle = "#000a"; c.lineWidth = 7; c.beginPath(); c.arc(x, y, T * .6, 0, 7); c.stroke(); c.strokeStyle = "#22c55e"; c.lineWidth = 4; c.beginPath(); c.arc(x, y, T * .6, -Math.PI / 2, -Math.PI / 2 + A.hold.t / A.hold.need * 6.283); c.stroke(); }
  A.fx.forEach(f => { const x = X(f.x), y = Y(f.y); c.globalAlpha = Math.min(1, f.life * 2); if (f.txt) { c.font = "900 16px system-ui"; c.fillStyle = "#86efac"; c.fillText(f.txt, x, y); } else { c.fillStyle = f.c; c.fillRect(x - 3, y - 3, 6, 6); } c.globalAlpha = 1; });
  // a soft light around you; the rest of the building is dimmer
  const px = X(A.p.x), py = Y(A.p.y), dark = c.createRadialGradient(px, py, T * 3.5, px, py, T * 9);
  dark.addColorStop(0, "rgba(0,0,0,0)"); dark.addColorStop(1, "rgba(0,0,8,.55)"); c.fillStyle = dark; c.fillRect(0, 0, W, H);
  if (A.alarm > 0) { c.fillStyle = `rgba(239,68,68,${.08 + .06 * Math.sin(t * 12)})`; c.fillRect(0, 0, W, H); }
  if (A.flash) { c.fillStyle = `rgba(239,68,68,${A.flash})`; c.fillRect(0, 0, W, H); }
  if (A.joy) { c.strokeStyle = "#ffffff55"; c.lineWidth = 3; c.beginPath(); c.arc(A.joy.x, A.joy.y, 40, 0, 7); c.stroke(); const dx = A.joy.cx - A.joy.x, dy = A.joy.cy - A.joy.y, d = Math.min(40, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); c.fillStyle = "#ffffff88"; c.beginPath(); c.arc(A.joy.x + Math.cos(a) * d, A.joy.y + Math.sin(a) * d, 18, 0, 7); c.fill(); }
  else if (G.t < 25) { c.font = "800 13px system-ui"; c.fillStyle = "#ffffffaa"; c.textAlign = "center"; c.fillText("Drag anywhere to walk", W / 2 - 50, H - 46); c.fillText("✋ uses things · stay out of the cones", W / 2 - 50, H - 28); }
}

// ---------------------------------------------------------------- the paper map, the gangs' stories, your notes
function bigMap(tab, sel) {
  pause(true);
  const terr = TERR.map((t, i) => { const g = GANGS[t.g], pts = CELLS[i].map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    return `<polygon data-i="${i}" points="${pts}" fill="${g.c}" fill-opacity="${i === sel ? .95 : .62}" stroke="#5b4a32" stroke-width="2" stroke-linejoin="round"/>`; }).join("");
  const labels = TERR.map((t, i) => {
    const g = GANGS[t.g];
    const here = G.vips.filter(v => v.alive && vipDef(v).haunts.includes(i));
    const known = G.vips.filter(v => v.alive && G.known[v.id] && G.known[v.id].at === i && G.t - G.known[v.id].t < 150);
    const icons = here.map(v => `<tspan opacity="${known.includes(v) ? 1 : .45}">${vipDef(v).boss ? "👑" : "⭐"}</tspan>`).join("");
    return `<g pointer-events="none"><text x="${t.x}" y="${t.y + 2}" font-size="9" text-anchor="middle">${i === HOME ? "🏠" : i === VAULT ? "💰" : t.boat ? "⛴️" : g.av}</text>
      <text x="${t.x}" y="${t.y + 13}" font-size="6.5" font-weight="800" text-anchor="middle" fill="#2b2115" stroke="#e8dcc0" stroke-width="2" paint-order="stroke">${t.n}</text>
      ${icons ? `<text x="${t.x}" y="${t.y - 8}" font-size="7.5" text-anchor="middle">${icons}</text>` : ""}
      ${G.contracts.some(c => vipDef(vipById(c.vip)).haunts.includes(i)) ? `<text x="${t.x + 11}" y="${t.y + 2}" font-size="7">🎯</text>` : ""}
      ${(G.cracked[i] || []).length ? `<text x="${t.x - 12}" y="${t.y + 2}" font-size="6">✔️</text>` : ""}</g>`; }).join("");
  const ferries = FERRY.map(([a, b]) => { const A1 = TERR[a], B1 = TERR[b], mx = (A1.x + B1.x) / 2, my = (A1.y + B1.y) / 2, ox = mx < 150 ? -46 : 46; return `<path d="M${A1.x},${A1.y} Q${mx + ox},${my} ${B1.x},${B1.y}" fill="none" stroke="#5b7aa0" stroke-width="1.2" stroke-dasharray="3 3"/>`; }).join("");
  const svg = `<svg viewBox="-20 -16 340 456" style="width:100%;display:block;background:#d9c9a3;border-radius:12px"><defs><filter id="wob2"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="10"/></filter>
    <pattern id="wv2" width="18" height="10" patternUnits="userSpaceOnUse"><path d="M0 7q4.5-4 9 0t9 0" fill="none" stroke="#9fb3c8" stroke-width=".8"/></pattern></defs>
    <rect x="-20" y="-16" width="340" height="456" fill="url(#wv2)"/><g filter="url(#wob2)">${terr}</g>${ferries}${labels}
    <text x="300" y="425" font-size="14" text-anchor="middle">🧭</text><text x="150" y="434" font-size="8" text-anchor="middle" fill="#3b5a7a" font-weight="800">THE HARBOUR</text></svg>`;
  const gangs = GKEYS.map(g => { const gd = GANGS[g];
    return `<div class="gl" style="border-color:${gd.c}"><b style="color:${shade(gd.c, -.35)}">${gd.av} ${gd.n}</b> · ${TERR.filter(t => t.g === g).length} territories${dealOn(g) ? " · 🤝 deal" : ""}<br>${gd.lore}
      ${gd.vips.map((v, k) => { const s = G.vips.find(x => x.id === g + k), kn = G.known[s.id] && G.t - G.known[s.id].t < 150 ? G.known[s.id] : null;
        return `<div class="vp"><span>${v.boss ? "👑" : "⭐"}</span><span><b style="font-size:13px">${v.n}</b> · ${v.title}${s.alive ? "" : " · 💀 dead"}<br><i>${v.lore}</i><br>Usually at ${v.haunts.map(h => TERR[h].n).join(" or ")}${kn && s.alive ? ` · <b>last seen in ${TERR[kn.at].n}</b>` : ""}${G.contracts.some(c => c.vip === s.id) ? " · 🎯 contract" : ""}</span></div>`; }).join("")}</div>`; }).join("");
  const logH = G.log.length ? G.log.map(([i, t]) => `<div class="ev"><span>${i}</span><span>${t}</span></div>`).join("") : "Nothing yet.";
  const goal = `<div class="gl" style="border-color:#16a34a"><b>🎯 The job</b><br>Steal what you can from gang safes, or take out leaders for whoever pays. Stash cash at your hideout 🏦 so you can't lose it, then escape on the boat ⛴️ at Pier 9. Bank ${money(G.bank)} · bag ${money(G.cash)} · ${"❤️".repeat(G.hearts)}</div>`;
  panel(`<h3>📜 ${tab === "log" ? "Notes" : "Map of the city"}</h3><div class="tabs"><button data-t="map" class="${tab === "map" ? "on" : ""}">Map</button><button data-t="gangs" class="${tab === "gangs" ? "on" : ""}">Gangs</button><button data-t="log" class="${tab === "log" ? "on" : ""}">Notes</button></div>
    ${tab === "map" ? svg + `<div style="font-size:12px;margin-top:6px">👑 boss · ⭐ lieutenant (faded: where they usually are; solid: seen lately) · 🎯 contract · ✔️ safe cracked. Tap a territory.</div><div id="selInfo"></div>` : tab === "gangs" ? gangs : goal + logH}
    <button class="x" id="shX">Close</button>`, "paper");
  shopEl.querySelectorAll(".tabs button").forEach(b => b.onclick = () => bigMap(b.dataset.t));
  shopEl.querySelectorAll("polygon[data-i]").forEach(p => p.onclick = () => bigMap("map", +p.dataset.i));
  if (sel != null && $("selInfo")) { const t = TERR[sel], g = GANGS[t.g], who = G.vips.filter(v => v.alive && vipDef(v).haunts.includes(sel));
    $("selInfo").innerHTML = `<div class="gl" style="border-color:${g.c}"><b>${t.n}</b> · ${g.vips ? gn(t.g) : g.n}<br>${who.length ? who.map(v => `${vipDef(v).boss ? "👑" : "⭐"} ${vipDef(v).n} often hangs out here`).join("<br>") : "No leader hangs out here."}${(G.cracked[sel] || []).length ? `<br>✔️ ${G.cracked[sel].length} safe(s) cracked` : ""}${G.visited[sel] ? "" : "<br><i>You haven't been inside yet.</i>"}</div>`; }
}

// ---------------------------------------------------------------- phones
function phoneMenu() {
  pause(true);
  const lines = [["fixer", "🎩", "The Fixer", "Free advice, and he knows people"], ["mika", "💻", "Mika", "Hacker: looks through any place's cameras, or switches them off"]];
  GKEYS.forEach(g => { const gd = GANGS[g], boss = G.vips.find(v => v.g === g && vipDef(v).boss); lines.push([g, gd.av, `${gd.n}`, `${boss.alive ? vipDef(boss).n : "Their new boss"} · ${dealOn(g) ? "🤝 deal active" : `trust ${Math.round(G.trust[g])}`}`]); });
  choose("☎️ Landline · who do you call?", lines, k => call(k), `<div style="font-size:12px;color:#94a3b8">Calls are free from any landline. Phones also ring: answer them.</div>`);
}
function call(k) {
  if (k === "fixer") return talkTo("fixer", [fixerTip()]);
  if (k === "mika") {
    const places = TERR.map((t, i) => i).filter(i => i !== HOME);
    return choose("💻 Mika · which place?", places.map(i => [i, GANGS[TERR[i].g].av, TERR[i].n, `${GANGS[TERR[i].g].n} · look ${money(80)} · cut the cameras ${money(150)}`]), x => {
      const i = +x;
      choose(`💻 ${TERR[i].n}`, [["look", "👁️", `Look through the cameras · ${money(80)}`, "Find out who's inside right now", G.cash + G.bank < 80], ["off", "📵", `Cut the cameras for 2 minutes · ${money(150)}`, "Walk in without cameras spotting you", G.cash + G.bank < 150]], y => {
        pay(y === "look" ? 80 : 150);
        if (y === "look") return checkCameras(i, "mika");
        G.cams[i] = G.t + 120; saveRun(); hud(); talkTo("mika", [`${TERR[i].n}'s cameras are looping old footage.`, "You've got two minutes."]);
      });
    });
  }
  // a gang's line
  const g = k, gd = GANGS[g], boss = G.vips.find(v => v.g === g && vipDef(v).boss), bossN = boss.alive ? vipDef(boss).short || vipDef(boss).n : "Their new boss";
  const cost = 100 + gd.t * 60, tips = G.vips.filter(v => v.alive && v.g !== g && G.known[v.id] && G.t - G.known[v.id].t < 150 && G.known[v.id].at === v.at);
  choose(`${gd.av} ${gd.n} · ${bossN}`, [
    ["pass", "🤝", `Buy safe passage · ${money(cost)}`, "Their guards and cameras ignore you for 2 minutes", G.cash + G.bank < cost || dealOn(g)],
    ["work", "💼", "Ask for work", "Contracts on rival leaders. Big money"],
    ["sell", "🗣️", "Sell a tip", tips.length ? `You know where ${tips.length} rival leader${tips.length > 1 ? "s are" : " is"}` : "You don't know anything they'd pay for yet", !tips.length],
    ["cams", "📹", "Ask to see their cameras", G.trust[g] >= 40 ? "They trust you enough to let you look" : `Needs trust 40 (now ${Math.round(G.trust[g])})`, G.trust[g] < 40],
  ], x => {
    if (x === "pass") { pay(cost); G.deals[g] = G.t + 120; G.trust[g] = Math.min(100, G.trust[g] + 5); A.guards.forEach(q => { if (q.g === g) { q.chase = false; q.sus = 0; } }); saveRun(); hud(); return talkTo(g, [pick1(["Money's good.", "Fine.", "Pleasure."]), "Two minutes. My people won't see you. Don't make me regret it."]); }
    if (x === "work") { const ev = jobFor(g); if (!ev) return talkTo(g, ["Nothing for you right now."]); const sc = callScript(ev); return talkTo(g, sc.lines, () => settle(ev, "yes")); }
    if (x === "sell") return choose(`🗣️ Tell ${gd.n}…`, tips.map(v => [v.id, vipDef(v).boss ? "👑" : "⭐", `${vipName(v)} is in ${TERR[G.known[v.id].at].n}`, `${GANGS[v.g].n} · they pay ${money(100 + (vipDef(v).boss ? 150 : 0))}`]), id => {
      const v = vipById(id), amt = 100 + (vipDef(v).boss ? 150 : 0); G.cash += amt; G.trust[g] = Math.min(100, G.trust[g] + 10); delete G.known[id];
      // they act on it: sometimes the leader dies, sometimes the two gangs just get angrier
      if (Math.random() < .35) { v.alive = false; log("💀", `${gn(g)} went after ${vipName(v)} with your tip. He's dead.`); G.contracts.filter(c => c.vip === id).forEach(c => { G.cash += c.pay; log("💵", `${gn(c.from)} paid ${money(c.pay)} anyway.`); }); G.contracts = G.contracts.filter(c => c.vip !== id); }
      else log("🗣️", `Sold ${gn(g)} where ${vipName(v)} hides: ${money(amt)}.`);
      saveRun(); hud(); talkTo(g, [`${vipName(v)}, in ${TERR[G.known[id] ? G.known[id].at : v.at].n}?`, `Good to know. ${money(amt)}, as agreed.`]);
    });
    if (x === "cams") { const land = TERR.map((t, i) => i).filter(i => TERR[i].g === g); return choose(`📹 ${gd.n}'s cameras`, land.map(i => [i, gd.av, TERR[i].n, "Have a look"]), y => checkCameras(+y, g)); }
  });
}
function pay(n) { const fromBag = Math.min(G.cash, n); G.cash -= fromBag; G.bank -= n - fromBag; hud(); }
function checkCameras(i, who) {
  const here = G.vips.filter(v => v.alive && v.at === i), lv = i === A.i ? A : null;
  here.forEach(v => { G.known[v.id] = { at: i, t: G.t }; });
  const safes = lv ? lv.items.filter(it => it.t === "safe" && !it.done).length : genLevel(i).items.filter(it => it.t === "safe" && !(G.cracked[i] || []).includes(it.id)).length;
  saveRun();
  const lines = [`${TERR[i].n}, on the cameras now.`, here.length ? `I can see ${here.map(v => `${vipName(v)}${vipDef(v).boss ? ", the boss" : ""}`).join(" and ")}.` : "No leaders there right now.", `${safes} safe${safes === 1 ? "" : "s"} still full.`];
  if (who) return talkTo(who, lines);
  info(`📹 Security cameras · ${TERR[i].n}`, lines.join("<br>") + (lv ? `<br><br><i>Every guard here shows up on screen. ${A.guards.filter(q => q.ko <= 0).length} on duty.</i>` : ""));
}
function fixerTip() {
  if (!G.bank && !G.cash) return "Start small. Find a safe, hold ✋ to crack it, and bring the cash home to the 🏦 stash before anyone catches you.";
  if (G.cash > 300) return "You're carrying a lot. Go home and stash it. If they catch you, they take everything in your bag.";
  if (!G.contracts.length) return "Want real money? Call a gang and ask for work. They'll pay you to take out their rivals' leaders.";
  const c = G.contracts[0], v = vipById(c.vip); return `${vipName(v)} usually hangs around ${vipDef(v).haunts.map(h => TERR[h].n).join(" or ")}. Check the cameras before you walk in. Get behind him and ✋.`;
}
function jobFor(g) {
  const t = G.vips.filter(v => v.alive && v.g !== g && !G.contracts.some(c => c.vip === v.id));
  return t.length ? { g, kind: "contract", vip: pick1(t).id } : null;
}
// what a ringing phone has on the other end
function ringCall() {
  const g = pick1(GKEYS), r = Math.random();
  if (r < .4) return jobFor(g) || { g, kind: "tip" };
  if (r < .75) return { g, kind: "tip" };
  if (G.heat[g] > 30) return { g, kind: "threat" };
  return { g, kind: "tip" };
}

// ---------------------------------------------------------------- calls
function speak(text, pitch) { try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.pitch = pitch || 1; u.rate = 1.07; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const whoOf = k => WHO[k] ? { n: WHO[k][1], av: WHO[k][0], pitch: WHO[k][2], c: WHO[k][3] } : (() => { const b = G.vips.find(v => v.g === k && vipDef(v).boss); return { n: b.alive ? vipDef(b).n : GANGS[k].n, sub: GANGS[k].n, av: GANGS[k].av, pitch: GANGS[k].pitch, c: GANGS[k].c }; })();
function talkTo(k, lines, after) {
  pause(true);
  const w = whoOf(k); let on = true;
  callEl.style.background = `linear-gradient(180deg,${shade(w.c, -.6)},#04070c)`;
  callEl.innerHTML = `<div class="cav ring" style="box-shadow:0 0 0 4px ${w.c}">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}calling…</div><div class="clines" id="cL"></div><div class="cbtns" id="cB"><div class="rrow"><button class="round" style="background:#ef4444" id="cNo">📞</button></div></div>`;
  callEl.hidden = false;
  const close = () => { on = false; hush(); callEl.hidden = true; if (after) after(); saveRun(); hud(); if (shopEl.hidden) pause(false); };
  $("cNo").onclick = close;
  [0, 500].forEach(d => setTimeout(() => on && Room.sound(440, .25, "sine", .05), d));
  setTimeout(() => {
    if (!on) return; callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = (w.sub ? w.sub + " · " : "") + "on the line";
    lines.forEach((l, q) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); speak(l, w.pitch); }, 200 + q * 1500));
    setTimeout(() => { if (on) { $("cB").innerHTML = `<button class="deal" id="cOk" style="background:${w.c}">Hang up</button>`; $("cOk").onclick = close; } }, 200 + lines.length * 1500 - 400);
  }, 900);
}
function introCall() {
  return { who: { n: "The Fixer", av: "🎩", pitch: .85, c: "#34d399" }, lines: ["You made it to the hideout. Good.", "Four gangs run this city. Every building out there belongs to one of them.", "Walk through the doors to get from one place to the next. Your map shows the whole city, but it won't tell you where you are. Read the door signs.", "Find a phone and you can call anyone: buy safe passage, take contracts, look through their cameras.", "Crack their safes. Take out the leaders people pay you to. Stash the cash here.", "Then get on the boat at Pier 9 and never come back."], btns: [["Got it", "#22c55e"]] };
}
function callScript(ev) {
  const w = whoOf(ev.g);
  if (ev.kind === "contract") { const v = vipById(ev.vip), d = vipDef(v), amt = (d.boss ? 900 : 450) + GANGS[v.g].t * 150; ev.amt = amt;
    return { who: w, lines: [pick1(["I've got work for you.", "This stays between us.", "You want real money?"]), `${d.n}. ${d.title} of the ${GANGS[v.g].n}. I want them gone.`, `They're usually at ${d.haunts.map(h => TERR[h].n).join(" or ")}. Get behind them. ${money(amt)} when it's done.`], btns: [["I'll do it 🎯", "#22c55e", "yes"], ["Not interested", "#ef4444"]] }; }
  if (ev.kind === "tip") { const v = pick1(G.vips.filter(x => x.alive && x.g !== ev.g) .concat(G.vips.filter(x => x.alive))); if (!v) return null; ev.vip = v.id;
    const lie = ev.g === "lucky" && Math.random() < .4, at = lie ? pick1(vipDef(v).haunts) : v.at; ev.at = at;
    return { who: w, lines: [pick1(["You didn't hear this from me.", "Free advice.", "Do something useful with this."]), `${vipName(v)} is in ${TERR[at].n} right now.`], btns: [["Thanks", "#22c55e", "yes"]] }; }
  if (ev.kind === "threat") return { who: w, lines: [pick1(["Someone's been in our buildings.", "We know about the safes."]), "Stay out of our turf, or pay for passage like everyone else."], btns: [["Hang up", "#ef4444"]] };
  return null;
}
function incoming(ev) {
  if (!ev) return;
  const sc = ev.lines ? ev : callScript(ev); if (!sc) return;
  pause(true);
  const w = sc.who; let on = true;
  callEl.style.background = `linear-gradient(180deg,${shade(w.c || "#34d399", -.6)},#04070c)`;
  callEl.innerHTML = `<div class="cav ring">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}incoming call…</div><div class="clines" id="cL"></div>
    <div class="cbtns" id="cB"><div class="rrow"><button class="round" style="background:#ef4444" id="cNo">📞</button><button class="round" style="background:#22c55e" id="cYes">📞</button></div></div>`;
  callEl.hidden = false;
  const ringT = setInterval(() => on && Room.sound(520, .18, "sine", .06), 900); Room.sound(520, .18, "sine", .06);
  const close = ans => { on = false; clearInterval(ringT); hush(); callEl.hidden = true; settle(ev, ans); saveRun(); hud(); if (shopEl.hidden) pause(false); };
  $("cNo").onclick = () => close(null);
  $("cYes").onclick = () => {
    clearInterval(ringT); callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = (w.sub ? w.sub + " · " : "") + "on the line"; $("cB").innerHTML = "";
    sc.lines.forEach((l, q) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); $("cL").scrollTop = 1e5; speak(l, w.pitch); }, 250 + q * 1500));
    setTimeout(() => { if (!on) return;
      $("cB").innerHTML = sc.btns.map((b, q) => `<button class="deal" data-k="${q}" style="background:${b[1]}">${b[0]}</button>`).join("");
      $("cB").querySelectorAll(".deal").forEach(b => b.onclick = () => close(sc.btns[+b.dataset.k][2] || null));
    }, 250 + sc.lines.length * 1500 - 500);
  };
}
function settle(ev, ans) {
  if (!ans || !ev.kind) return;
  if (ev.kind === "contract") { const v = vipById(ev.vip); G.contracts.push({ from: ev.g, vip: ev.vip, pay: ev.amt }); log("💼", `${gn(ev.g)} want ${vipDef(v).n} dead: ${money(ev.amt)}. Usually at ${vipDef(v).haunts.map(h => TERR[h].n).join(" or ")}.`); toast(ev.g, `Contract taken: ${vipName(v)}. 🎯 on your map.`); }
  if (ev.kind === "tip" && ev.vip) { G.known[ev.vip] = { at: ev.at, t: G.t }; log("📞", `${gn(ev.g)} say ${vipName(vipById(ev.vip))} is in ${TERR[ev.at].n}.`); }
  Room.sound(880, .1, "triangle");
}
// the board game's story hooks in hotline.html aren't used by this mode
function storyEnd() {} function storyText() {} function storyTap() { return false; } function drawStory() {} function phone() {} function msg() {}
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "Heist (single player)") b.textContent = "Heist (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
