// ================================================================ HOTLINE: KINGPIN (single player story)
// A thinking game. You never fight. Four gangs split a Risk-style city; you work from a hidden safehouse with a phone.
// Each night you get a few moves: hack cameras, tap phones, plant cameras, frame one gang so it goes to war with another,
// leak a hideout to a rival, send a hitman, flip a lieutenant into your informant. Then the night plays out: gangs
// reinforce and attack each other, bosses move between hideouts, your hits land or fail, and anyone who suspects you
// goes looking for your safehouse. Bosses phone you with deals. Bring down all four gangs to become the Kingpin.
// Loaded after hotline.html's own script, so it shares its globals ($, Room, esc, mode, over, ...).
const GANGS = {
  you: { n: "You", c: "#22c55e" },
  // each gang plays differently: greed (bribes work better), lies (how often the boss lies to you),
  // temper (how easily a lie starts a war), para (how quickly they notice your hacks and taps)
  rats: { n: "Dock Rats", boss: "Rat King", av: "🐀", c: "#3b82f6", t: 0, pitch: .7, lts: ["Eel", "Barnacle Bill"], trait: "💰 Greedy: loves a bribe, sells out anyone", greed: 1.6, lies: .15, temper: 1, para: 1 },
  chop: { n: "Chop Kings", boss: "Big Wrench", av: "🔧", c: "#f97316", t: 1, pitch: .6, lts: ["Lugnut", "Sparks"], trait: "😡 Hot-headed: easy to fool into a war", greed: 1, lies: .1, temper: 1.6, para: .9 },
  lucky: { n: "Lucky Seven", boss: "Madame Seven", av: "🎰", c: "#a855f7", t: 2, pitch: 1.3, lts: ["Dice", "Velvet Joe"], trait: "🃏 Gambler: makes deals, lies a lot", greed: 1.2, lies: .45, temper: 1.1, para: 1 },
  synd: { n: "The Syndicate", boss: "Mr. Grey", av: "🏢", c: "#ef4444", t: 3, pitch: .9, lts: ["Agent Blue", "The Accountant"], trait: "🧐 Paranoid: spots your hacks and taps fast", greed: .8, lies: .2, temper: .9, para: 1.8 },
  vault: { n: "The Vault", c: "#eab308", t: 4 },
};
const GKEYS = ["rats", "chop", "lucky", "synd"];
const TERR = [
  { n: "Safehouse", g: "you", x: 150, y: 398 },
  { n: "Pier 9", g: "rats", x: 92, y: 372 }, { n: "Fish Market", g: "rats", x: 210, y: 374 }, { n: "Crane Yard", g: "rats", x: 262, y: 318 },
  { n: "Customs Shed", g: "rats", x: 152, y: 332 }, { n: "Lighthouse", g: "rats", x: 38, y: 318 },
  { n: "Loading Bay", g: "chop", x: 72, y: 268 }, { n: "Chop Shop", g: "chop", x: 150, y: 278 }, { n: "Cold Storage", g: "chop", x: 236, y: 262 },
  { n: "Pallet Maze", g: "chop", x: 108, y: 222 }, { n: "Scrapyard", g: "chop", x: 198, y: 220 },
  { n: "Back Alley", g: "lucky", x: 40, y: 182 }, { n: "Kitchen", g: "lucky", x: 145, y: 176 }, { n: "Card Room", g: "lucky", x: 252, y: 178 },
  { n: "Security Office", g: "lucky", x: 94, y: 138 }, { n: "High Rollers", g: "lucky", x: 204, y: 132 },
  { n: "Tower Lobby", g: "synd", x: 150, y: 98 }, { n: "Server Floor", g: "synd", x: 66, y: 80 }, { n: "Penthouse", g: "synd", x: 236, y: 78 },
  { n: "Helipad", g: "synd", x: 280, y: 132 },
  { n: "The Vault", g: "vault", x: 150, y: 34 },
];
const FERRY = [[5, 11], [3, 13]];   // boat routes across the water, like Risk's sea lines
const VAULT = TERR.length - 1, HOME = 0;
const HITMEN = [
  { id: "vince", n: "Vince", av: "🔪", p: 150, skill: 45, heat: 25, d: "Cheap. Might talk if he's caught." },
  { id: "rosa", n: "Mama Rosa", av: "💣", p: 300, skill: 60, heat: 30, d: "Loud. Takes 2 of their guards with her." },
  { id: "ghost", n: "The Ghost", av: "👻", p: 450, skill: 78, heat: 8, d: "Never seen. Hardly leaves a trace." },
];
const SHOP = [
  { id: "burner", n: "Burner phone", d: "+1 move tonight", p: 120, av: "📱" },
  { id: "zero", n: "Zero-day exploit", d: "Your next hack also covers every territory next to it", p: 250, av: "🧬" },
  { id: "evidence", n: "Fake evidence", d: "Your next frame starts a war tonight, guaranteed", p: 200, av: "🗂️" },
  { id: "decoy", n: "Decoy safehouse", d: "The next raid on you hits an empty flat", p: 300, av: "🏚️" },
  { id: "fakeid", n: "Fake IDs", d: "Every gang's suspicion of you drops by 20", p: 150, av: "🪪" },
];
const CREW = { mika: ["💻", "Mika", 1.1], dee: ["👀", "Dee", 1.35], jax: ["🕶️", "Jax", .75], fixer: ["🎩", "The Fixer", .85] };
const SKEY = "drex-hotline-kingpin";
const gn = g => `<b style="color:${GANGS[g].c}">${GANGS[g].av} ${GANGS[g].n}</b>`;
const she = g => bossOf(g) === "Madame Seven";
const he = (g, cap) => { const w = she(g) ? "she" : "he"; return cap ? w[0].toUpperCase() + w.slice(1) : w; };
const him = g => she(g) ? "her" : "him";
const bossOf = g => (G.vips.find(v => v.g === g && v.boss && v.alive && !v.flipped) || { n: GANGS[g].boss }).n;
const pick1 = a => a[Math.random() * a.length | 0];
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const money = n => "$" + Math.round(n).toLocaleString();
let ST = null, G = null;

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

// ---------------------------------------------------------------- a new city
function freshGame() {
  const own = TERR.map(t => t.g), str = TERR.map(t => GANGS[t.g].lts ? 2 + GANGS[t.g].t + rnd(0, 2) : 0);
  const vips = [];
  GKEYS.forEach(g => {
    const land = own.map((o, i) => o === g ? i : -1).filter(i => i >= 0);
    const inner = land.filter(i => [...ADJ[i]].every(j => own[j] === g || j === VAULT)), bossAt = pick1(inner.length ? inner : land);
    vips.push({ id: g + "0", g, n: GANGS[g].boss, boss: true, at: bossAt, alive: true });
    GANGS[g].lts.forEach((n, k) => vips.push({ id: g + (k + 1), g, n, boss: false, at: pick1(land.filter(i => i !== bossAt)), alive: true }));
    str[bossAt] += 2;
  });
  const rel = {}; GKEYS.forEach(a => { rel[a] = {}; GKEYS.forEach(b => { if (a !== b) rel[a][b] = rnd(10, 30); }); });
  return { night: 1, cash: 400, ap: 3, apMax: 3, homes: 3, own, str, vips, known: {}, intel: {}, cams: {}, heat: { rats: 0, chop: 0, lucky: 0, synd: 0 }, rel,
    truce: {}, contracts: [], kit: {}, hits: [], leaks: [], wars: [], fallen: {}, arrows: [], intro: false, won: false, lost: false, warned: {},
    trust: { rats: 25, chop: 25, lucky: 25, synd: 25 }, allies: {}, pacts: [], tapped: {} };
}
function loadCity() { try { const v = JSON.parse(localStorage.getItem(SKEY)); if (v && v.own && v.own.length === TERR.length && v.vips) return Object.assign(freshGame(), v); } catch (e) {} return freshGame(); }
function saveCity() { try { localStorage.setItem(SKEY, JSON.stringify(G)); } catch (e) {} }
G = loadCity();
const vip = id => G.vips.find(v => v.id === id);
const gangAlive = g => !G.fallen[g];
const current = id => { const k = G.known[id], v = vip(id); return !!(k && v && v.alive && !v.flipped && k.night >= G.night); };
const fresh = id => { const k = G.known[id], v = vip(id); return !!(k && v && v.alive && !v.flipped && k.at === v.at); };
const seesStrength = i => G.cams[i] || G.intel[i] === G.night;
const landOf = g => G.own.map((o, i) => o === g ? i : -1).filter(i => i >= 0);
function whereNote(v) {
  const k = G.known[v.id];
  if (k.src) return `<span style='color:#fde047'>📞 ${GANGS[k.src].boss} says ${v.n.startsWith("Madame") ? "she" : "he"}'s here${k.night < G.night ? " (old tip)" : ""}</span>`;
  return current(v.id) ? "<span style='color:#86efac'>here now</span>" : `<span style='color:#94a3b8'>seen night ${k.night}, may have moved</span>`;
}
const pactOf = (a, b) => (G.pacts || []).find(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
const topEnemy = g => GKEYS.filter(x => x !== g && gangAlive(x)).sort((a, b) => G.rel[g][b] - G.rel[g][a])[0];

// ---------------------------------------------------------------- styles and overlays
const css = document.createElement("style");
css.textContent = `
#map{position:fixed;inset:0;z-index:8;background:#06131f;display:flex;flex-direction:column}
#map[hidden],#callUI[hidden],#shop[hidden]{display:none}
#mapTop{display:flex;gap:6px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 8px 6px;background:#06131fee;z-index:2;font-weight:800}
#mapTop .t{flex:1;color:#34d399;font-size:16px;white-space:nowrap}#mapTop b{background:#0008;border:1px solid #ffffff22;border-radius:12px;padding:4px 7px;font-size:13px;white-space:nowrap}
#mapTop button,#brief button,.mbtn{border:0;border-radius:12px;padding:7px 11px;background:#ffffff1a;color:#fff;font-weight:800;font-size:13px;cursor:pointer}
#gbar{display:flex;gap:5px;padding:0 6px 6px;background:#06131fee}
.gchip{flex:1;min-width:0;border:0;border-radius:12px;padding:5px 4px;color:#fff;font:800 11px system-ui;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;border-bottom:3px solid #0006;line-height:1.15}
.gchip span{font-size:17px}.gchip i{font-style:normal;font-weight:700;font-size:10px;opacity:.95;white-space:nowrap}.gchip.dead{opacity:.35;filter:grayscale(1)}
.gchip.ally{box-shadow:0 0 0 2px #fde047 inset}
#scroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;min-height:0}
#scroll svg{display:block}
.terr{cursor:pointer}.terr.sel{filter:brightness(1.4)}
#brief{position:relative;margin:0 8px;background:#0b1220f2;border:1px solid #ffffff22;border-radius:16px;padding:10px 12px;font-size:13px;color:#cbd5e1;max-height:42vh;overflow:auto}
#brief h3{color:#fff;font-size:17px;margin-bottom:2px}
#brief .acts{display:flex;flex-direction:column;gap:6px;margin-top:8px}
#brief .act{display:flex;align-items:center;gap:10px;text-align:left;background:#16203a;padding:9px 10px;font-size:14px}
#brief .act span{font-size:22px}#brief .act span+span{font-size:14px}#brief .act small{display:block;color:#94a3b8;font-weight:600;font-size:11.5px}#brief .act em{margin-left:auto;font-style:normal;color:#fde047;font-size:12px;white-space:nowrap}
#brief .act:disabled{opacity:.4}
#brief .vipl{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#brief .vipl b{background:#ffffff12;border-radius:10px;padding:3px 8px;font-size:12px;color:#fff}
#brief .back{background:#334155;margin-top:8px}
#bar{display:flex;gap:8px;padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
#bar button{flex:1;border:0;border-radius:14px;padding:12px 6px;font-weight:800;font-size:14px;color:#fff;background:#1e293b;cursor:pointer}
#bar #endN{flex:1.5;background:linear-gradient(180deg,#4f46e5,#312e81);font-size:15px}#bar #endN:disabled{opacity:.4}
.heat{height:6px;border-radius:3px;background:#ffffff1a;overflow:hidden;margin-top:3px}.heat i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#ef4444)}
#toast{position:fixed;left:10px;right:10px;top:calc(56px + env(safe-area-inset-top));z-index:12;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#toast div{background:#f8fafc;color:#111;border-radius:14px;padding:8px 12px;font-size:14px;box-shadow:0 8px 20px #0008;animation:tin .25s}
#toast div b{display:block;color:#2563eb;font-size:12px}@keyframes tin{from{transform:translateY(-10px);opacity:0}}
#callUI{position:fixed;inset:0;z-index:30;background:linear-gradient(180deg,#0f2a22,#04070c);display:flex;flex-direction:column;align-items:center;padding:calc(40px + env(safe-area-inset-top)) 20px calc(30px + env(safe-area-inset-bottom));color:#fff}
#callUI .cav{font-size:64px;width:120px;height:120px;border-radius:50%;background:#ffffff14;display:grid;place-items:center;margin-top:16px}
#callUI .cav.ring{animation:ring .5s infinite alternate}@keyframes ring{to{box-shadow:0 0 0 18px #34d39922}}
#callUI h3{font:800 26px system-ui;margin-top:14px;text-align:center}#callUI .cst{color:#8aa0b8;margin-top:4px;text-align:center}
#callUI .clines{flex:1;width:min(100%,380px);margin-top:18px;display:flex;flex-direction:column;gap:8px;overflow:auto}
#callUI .clines p{background:#ffffff12;border-radius:14px;padding:9px 12px;font-size:15px;line-height:1.35;animation:cl .3s}@keyframes cl{from{opacity:0;transform:translateY(8px)}}
#callUI .cbtns{display:flex;gap:16px;justify-content:center;width:min(100%,380px)}
#callUI .round{border:0;width:70px;height:70px;border-radius:50%;color:#fff;font-size:28px;cursor:pointer;box-shadow:0 8px 20px #0008}
#callUI .deal{flex:1;border:0;border-radius:16px;padding:14px;font-weight:800;font-size:16px;cursor:pointer}
#shop{position:fixed;inset:0;z-index:25;background:#000b;display:flex;align-items:center;justify-content:center;padding:14px}
#shop .bx{width:min(400px,100%);max-height:100%;overflow:auto;background:#0b1220;border:1px solid #ffffff22;border-radius:20px;padding:16px;color:#cbd5e1;font-size:14px}
#shop h3{color:#fde047;font-size:20px;margin-bottom:4px}#shop h4{color:#fff;margin:12px 0 2px;font-size:15px}
#shop button.it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-radius:14px;padding:11px 12px;margin-top:8px;background:#16203a;color:#fff;font:700 14px system-ui;cursor:pointer}
#shop button small{display:block;color:#94a3b8;font-weight:600;font-size:12px}#shop button:disabled{opacity:.4}
#shop .x{margin-top:12px;width:100%;border:0;border-radius:14px;padding:12px;background:#334155;color:#fff;font-weight:800;font-size:15px}
#shop .ev{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff10;line-height:1.35}#shop .ev span:first-child{font-size:20px;flex:none;width:28px;text-align:center}
.gcard{border:1px solid #ffffff18;border-radius:14px;padding:10px;margin-top:8px;background:#ffffff06}.gcard .vl{font-size:13px;margin-top:4px;line-height:1.5}`;
document.head.appendChild(css);
const el = id => { const d = document.createElement("div"); d.id = id; d.hidden = true; document.body.appendChild(d); return d; };
const mapEl = el("map"), callEl = el("callUI"), shopEl = el("shop"), toastEl = el("toast"); toastEl.hidden = false;
function toast(who, text) {
  const c = (CREW[who] || [who, ""]).slice(), d = document.createElement("div");
  if (GANGS[who] && GANGS[who].lts) { c[0] = GANGS[who].av; c[1] = GANGS[who].boss; d.style.borderLeft = `6px solid ${GANGS[who].c}`; }
  d.innerHTML = `<b>${c[0]} ${c[1]} · now</b>${text}`; toastEl.append(d); while (toastEl.children.length > 2) toastEl.firstChild.remove();
  setTimeout(() => d.remove(), 4500); Room.sound(880, .07, "sine", .04); if (navigator.vibrate) navigator.vibrate(25);
}

// ---------------------------------------------------------------- the map
let mapSel = null;
function mapSVG() {
  const terr = TERR.map((t, i) => {
    const c = GANGS[G.own[i]].c, pts = CELLS[i].map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    return `<polygon class="terr${i === mapSel ? " sel" : ""}" data-i="${i}" points="${pts}" fill="${c}" fill-opacity="${G.own[i] === "you" ? .85 : .74}" stroke="#06131f" stroke-width="2.6" stroke-linejoin="round"/>`;
  }).join("");
  // last night's attacks, like Risk arrows (yellow: the territory changed hands)
  const arrows = (G.arrows || []).map(([a, b, won]) => {
    const A = TERR[a], B = TERR[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    return `<line x1="${A.x + ux * 10}" y1="${A.y + uy * 10}" x2="${B.x - ux * 13}" y2="${B.y - uy * 13}" stroke="${won ? "#fde047" : "#fff"}" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#ah)" opacity=".95"><animate attributeName="stroke-dashoffset" from="16" to="0" dur=".8s" repeatCount="indefinite"/></line>`; }).join("");
  const ferries = FERRY.map(([a, b]) => { const A = TERR[a], Bt = TERR[b], mx = (A.x + Bt.x) / 2, my = (A.y + Bt.y) / 2, ox = mx < 150 ? -46 : 46;
    return `<path d="M${A.x},${A.y} Q${mx + ox},${my} ${Bt.x},${Bt.y}" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 3" opacity=".7"/><text x="${mx + ox * .62}" y="${my}" font-size="8" text-anchor="middle">⛴️</text>`; }).join("");
  const labels = TERR.map((t, i) => {
    const g = GANGS[G.own[i]], gang = !!g.lts, sees = seesStrength(i), army = i === HOME ? "🏠" : i === VAULT ? "💰" : sees ? G.str[i] : "?";
    const icons = G.vips.filter(v => v.alive && !v.flipped && G.known[v.id] && G.known[v.id].at === i).map(v => `<tspan opacity="${current(v.id) ? 1 : .4}">${v.boss ? "👑" : "⭐"}${G.known[v.id].src ? "?" : ""}</tspan>`).join("");
    return `<g pointer-events="none"><circle cx="${t.x}" cy="${t.y}" r="9" fill="${gang ? shade(g.c, -.55) : "#06131f"}" stroke="#fff" stroke-width="${gang ? 1.2 : .6}" stroke-opacity=".8"/>
      <text x="${t.x}" y="${t.y + 3.4}" font-size="${sees ? 10 : 9}" font-weight="900" text-anchor="middle" fill="${sees || !gang ? "#fff" : "#94a3b8"}">${army}</text>
      <text x="${t.x}" y="${t.y + 19}" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" stroke="#06131f" stroke-width="2.2" paint-order="stroke">${gang ? g.av + " " : ""}${t.n}</text>
      ${icons ? `<text x="${t.x}" y="${t.y - 11}" font-size="8" text-anchor="middle">${icons}</text>` : ""}
      ${G.cams[i] ? `<text x="${t.x + 12}" y="${t.y + 3}" font-size="7">📹</text>` : ""}
      ${G.hits.some(h => h.at === i) || G.leaks.some(l => l.at === i) ? `<text x="${t.x - 13}" y="${t.y + 3}" font-size="7">🎯</text>` : ""}</g>`;
  }).join("");
  const coast = LAND.map(p => p.join(",")).join(" ");
  const pacts = (G.pacts || []).filter(([a, b]) => G.allies[a] || G.allies[b] || G.tapped[a] >= G.night - 1 || G.tapped[b] >= G.night - 1).map(([a, b]) => {
    const ca = landOf(a), cb = landOf(b); if (!ca.length || !cb.length) return "";
    const mid = l => [l.reduce((s, i) => s + TERR[i].x, 0) / l.length, l.reduce((s, i) => s + TERR[i].y, 0) / l.length], A = mid(ca), B = mid(cb);
    return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 3" opacity=".7"/><text x="${(A[0] + B[0]) / 2}" y="${(A[1] + B[1]) / 2}" font-size="9" text-anchor="middle">🤝</text>`; }).join("");
  return `<svg viewBox="-28 -24 356 470" width="100%" height="100%">
    <defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="11"/></filter>
    <pattern id="wave" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 8q5.5-5 11 0t11 0" fill="none" stroke="#1e3a5f" stroke-width="1"/></pattern>
    <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fff"/></marker></defs>
    <rect x="-28" y="-24" width="356" height="470" fill="#0b2239"/><rect x="-28" y="-24" width="356" height="470" fill="url(#wave)"/>
    <g filter="url(#wob)"><polygon points="${coast}" fill="#d6c7a1" stroke="#d6c7a1" stroke-width="10" stroke-linejoin="round"/><polygon points="${coast}" fill="#2a2f25"/>${terr}</g>
    ${ferries}${pacts}${arrows}${labels}
    <text x="150" y="438" font-size="9" text-anchor="middle" fill="#7dd3fc" opacity=".8" font-weight="800">THE HARBOUR</text></svg>`;
}
function showMap(keepScroll) {
  mode = "story"; ST = null; over = true; Room.hide();
  const sc = $("scroll"), keep = keepScroll && sc ? [sc.scrollLeft, sc.scrollTop] : null;
  mapEl.innerHTML = `<div id="mapTop"><span class="t">🎩 Kingpin</span><b>🌙${G.night}</b><b>⚡${G.ap}/${G.apMax}</b><b>💵${money(G.cash).slice(1)}</b><b>${"🏠".repeat(Math.max(0, G.homes))}</b><button id="mBack">✕</button></div>
    <div id="gbar">${gangBar()}</div><div id="scroll"><div id="world">${mapSVG()}</div></div><div id="brief"></div>
    <div id="bar"><button id="bFile">📁 Dossier</button><button id="bShop">🛒 Market</button><button id="endN">🌙 End night</button></div>`;
  mapEl.hidden = false;
  const w = $("world"), W = Math.max(innerWidth * 1.7, 600); w.style.width = W + "px"; w.style.height = W * 470 / 356 + "px";
  const s2 = $("scroll");
  if (keep) { s2.scrollLeft = keep[0]; s2.scrollTop = keep[1]; }
  else { const f = TERR[mapSel != null ? mapSel : 9]; s2.scrollLeft = (f.x + 28) / 356 * W - s2.clientWidth / 2; s2.scrollTop = (f.y + 24) / 470 * (W * 470 / 356) - s2.clientHeight / 2; }
  mapEl.querySelectorAll(".terr").forEach(p => p.onclick = () => { mapSel = +p.dataset.i; Room.sound(520, .04); showMap(true); });
  $("mBack").onclick = () => location.reload();
  mapEl.querySelectorAll(".gchip").forEach(c => c.onclick = () => gangPanel(c.dataset.g));
  $("bShop").onclick = openShop; $("bFile").onclick = dossier; $("endN").onclick = endNight;
  $("endN").disabled = G.won || G.lost;
  brief();
  if (!G.intro) { G.intro = true; saveCity(); setTimeout(() => incoming(introCall()), 500); }
  else if (pendingCalls.length && callEl.hidden && shopEl.hidden) setTimeout(() => callEl.hidden && shopEl.hidden && incoming(pendingCalls.shift()), 700);
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }
const act = (id, av, title, sub, cost, ok = true) => `<button class="act mbtn" data-a="${id}" ${ok ? "" : "disabled"}><span>${av}</span><span>${title}<small>${sub}</small></span><em>${cost}</em></button>`;
function brief() {
  const b = $("brief");
  if (G.lost) { b.innerHTML = `<h3>💀 They found you</h3>Your last safehouse was raided. The city goes on without you.<div class="acts"><button class="act mbtn" id="bNew"><span>🔁</span><span>Start a new city</span></button></div>`; $("bNew").onclick = newCity; return; }
  if (G.won) { b.innerHTML = `<h3>👑 You're the Kingpin</h3>All four gangs are finished and the Vault is yours. It took you ${G.night - 1} nights.<div class="acts"><button class="act mbtn" id="bNew"><span>🔁</span><span>Start a new city</span></button></div>`; $("bNew").onclick = newCity; return; }
  if (mapSel == null || mapSel === HOME || mapSel === VAULT) {
    const lines = mapSel === VAULT ? "The Vault. It opens for whoever runs the city. Bring down all four gangs." : mapSel === HOME ? `Your safehouse. Nobody knows it's here… yet. You have ${G.homes} safehouse${G.homes === 1 ? "" : "s"} left.` :
      `Night ${G.night}. You have <b style="color:#fde047">${G.ap} move${G.ap === 1 ? "" : "s"}</b> left. Tap a gang's territory to work on it, then <b>End night</b> to see what happens.<br>👑 bosses and ⭐ lieutenants show on the map once you find them. Kill or turn all of a gang's leaders, or let rivals take all its land, and it's finished.`;
    b.innerHTML = `<h3>${mapSel === VAULT ? "💰 The Vault" : mapSel === HOME ? "🏠 Safehouse" : "Your moves"}</h3>${lines}`;
    return;
  }
  const i = mapSel, g = G.own[i], gd = GANGS[g], sees = seesStrength(i), ap = G.ap > 0;
  const here = G.vips.filter(v => v.alive && !v.flipped && G.known[v.id] && G.known[v.id].at === i);
  const truce = G.truce[g] > 0;
  let h = `<h3>${TERR[i].n} <small style="color:${gd.c};font-size:12px">${gd.av} ${gd.n}</small></h3>
    Guards: <b style="color:#fff">${sees ? G.str[i] : "unknown"}</b>${G.cams[i] ? " · 📹 your camera" : ""}${truce ? ` · <b style="color:#fde047">🤝 deal (${G.truce[g]} nights) – moves against them break it</b>` : ""}
    <div>${gd.n} suspect you 🔥 ${Math.round(G.heat[g])}%<div class="heat"><i style="width:${Math.min(100, G.heat[g])}%"></i></div></div>`;
  if (here.length) h += `<div class="vipl">${here.map(v => `<b>${v.boss ? "👑" : "⭐"} ${v.n} ${whereNote(v)}</b>`).join("")}</div>`;
  h += `<div class="acts">`;
  h += act("call", "📞", `Call ${bossOf(g)}`, "Ask, lie, ally or bribe. Everyone's on the phone", "⚡1", true);
  h += act("hack", "💻", "Hack the cameras", `Mika shows the guards here${G.kit.zero ? " and next door 🧬" : ""} and who's hiding`, "⚡1", ap);
  h += act("tap", "📞", `Tap ${gd.n}' phones`, "Jax listens in: a hideout, or their plans", "⚡1", ap);
  if (!G.cams[i]) h += act("cam", "📹", "Plant a camera", "Dee watches this place every night", "⚡1 · $100", ap && G.cash >= 100);
  h += act("frame", "🎭", `Frame a rival for hitting ${gd.n}`, G.kit.evidence ? "🗂️ with fake evidence: war tonight, guaranteed" : "They'll want revenge on whoever you frame", "⚡1 · $50", ap && G.cash >= 50);
  here.filter(v => current(v.id)).forEach(v => {
    h += act("hit:" + v.id, "🎯", `Send a hitman after ${v.n}`, "Pick who goes. It happens tonight", "⚡1 · $$", ap);
    h += act("leak:" + v.id, "🗣️", `Leak ${v.n}'s hideout`, "Tip off a rival gang and let them do it", "⚡1", ap);
    if (!v.boss) h += act("flip:" + v.id, "🤝", `Flip ${v.n}`, "Pay him to be your informant", "⚡1 · $300", ap && G.cash >= 300);
  });
  h += `</div>`;
  if (!ap) h += `<div style="margin-top:8px;color:#fde047">No moves left tonight. End the night, or buy a burner phone 📱 at the market.</div>`;
  b.innerHTML = h;
  b.querySelectorAll(".act").forEach(x => x.onclick = () => doAct(x.dataset.a, i));
}
function gangBar() {
  return GKEYS.map(g => { const gd = GANGS[g], land = landOf(g).length;
    return `<button class="gchip${G.fallen[g] ? " dead" : ""}${G.allies[g] ? " ally" : ""}" data-g="${g}" style="background:linear-gradient(180deg,${gd.c},${shade(gd.c, -.45)})"><span>${gd.av}</span>${gd.n.replace("The ", "")}<i>${G.fallen[g] ? "💀 finished" : `🏴${land} 🔥${Math.round(G.heat[g])} ${G.allies[g] ? "🤝" : `💬${Math.round(G.trust[g])}`}`}</i></button>`; }).join("");
}
function newCity() { G = freshGame(); G.intro = true; mapSel = null; pendingCalls.length = 0; saveCity(); showMap(); }

// ---------------------------------------------------------------- your moves
function spend(cost) { if (G.ap < 1 || G.cash < (cost || 0)) return false; G.ap--; G.cash -= cost || 0; return true; }
// a move against a gang raises its suspicion of you; sometimes they notice a lot more. Breaking a deal makes them furious.
function noticed(g, add, chance) {
  if (!g || !GANGS[g].lts) return false;
  const caught = Math.random() < (chance || 0) * (GANGS[g].para || 1);
  G.heat[g] = Math.min(100, G.heat[g] + add + (caught ? 20 : 0));
  if (G.allies[g]) { delete G.allies[g]; G.trust[g] = 0; G.heat[g] = Math.min(100, G.heat[g] + 50); pendingCalls.push({ g, kind: "betray" }); return caught; }
  if (caught) G.trust[g] = Math.max(0, G.trust[g] - 10);
  if (G.truce[g] > 0) { G.truce[g] = 0; G.heat[g] = Math.min(100, G.heat[g] + 35); pendingCalls.push({ g, kind: "betray" }); }
  return caught;
}
function reveal(i) {
  G.intel[i] = G.night;
  G.vips.forEach(v => { const k = G.known[v.id]; if (k && k.src && k.at === i && v.at !== i) { delete G.known[v.id]; toast(k.src, `${v.n} isn't here. ${GANGS[k.src].boss} lied to you.`); G.trust[k.src] = Math.max(0, G.trust[k.src] - 10); } });
  const found = G.vips.filter(v => v.alive && !v.flipped && v.at === i);
  found.forEach(v => { G.known[v.id] = { at: i, night: G.night }; });
  return found;
}
function doAct(a, i) {
  const g = G.own[i], gd = GANGS[g], [kind, id] = a.split(":");
  if (kind === "call") return gangPanel(g);
  if (kind === "hack") {
    if (!spend()) return;
    const zone = G.kit.zero ? [i, ...[...ADJ[i]].filter(j => GANGS[G.own[j]].lts)] : [i]; if (G.kit.zero) G.kit.zero--;
    const found = zone.flatMap(j => reveal(j));
    const caught = noticed(g, 4, .2);
    toast("mika", (found.length ? `Got eyes on ${found.map(v => v.n + (v.boss ? " 👑" : "")).join(" and ")}. ` : "Nobody important on the cameras. ") + `${G.str[i]} guards in ${TERR[i].n}.` + (caught ? " They spotted the hack 🔥" : ""));
  }
  if (kind === "tap") {
    if (!spend()) return;
    G.tapped[g] = G.night;
    const caught = noticed(g, 4, .15);
    const hidden = G.vips.filter(v => v.g === g && v.alive && !v.flipped && !fresh(v.id)), foe = topEnemy(g);
    if (hidden.length && Math.random() < .7) { const v = pick1(hidden); G.known[v.id] = { at: v.at, night: G.night }; toast("jax", `Heard them on the phone. ${v.n}${v.boss ? " 👑" : ""} is holed up in ${TERR[v.at].n}.` + (caught ? " Line went quiet after 🔥" : "")); }
    else if (foe) toast("jax", `${gd.n} are angry at ${gn(foe)} (${Math.round(G.rel[g][foe])}%). ${G.rel[g][foe] >= 50 ? "They're planning a hit." : "Not angry enough to start anything yet."}`);
    else toast("jax", "Nothing useful on the line tonight.");
  }
  if (kind === "cam") {
    if (!spend(100)) return;
    G.cams[i] = true; reveal(i); noticed(g, 2, .05);
    toast("dee", `Camera's in at ${TERR[i].n}. I'll watch who comes and goes.`);
  }
  if (kind === "frame") {
    const rivals = GKEYS.filter(x => x !== g && gangAlive(x));
    return choose(`🎭 Frame who for hitting ${gd.n}?`, rivals.map(x => [x, GANGS[x].av, GANGS[x].n, `${gd.n} already hate them ${Math.round(G.rel[g][x])}%`]), x => {
      if (!spend(50)) return;
      const sure = G.kit.evidence > 0; if (sure) G.kit.evidence--;
      G.rel[g][x] = Math.min(150, G.rel[g][x] + (sure ? 100 : 45));
      if (sure) G.wars.push([g, x]);
      const caught = noticed(g, 3, sure ? 0 : .12);
      if (caught) { G.rel[g][x] -= 40; toast("fixer", `${gd.n} saw through it. They know someone's playing them 🔥`); }
      else toast("fixer", `Done. ${gd.n} think ${gn(x)} hit them.${sure ? " With that evidence it's war tonight." : ""}`);
      saveCity(); showMap(true);
    });
  }
  if (kind === "hit") {
    const v = vip(id);
    return choose(`🎯 Who goes after ${v.n}?`, HITMEN.map(m => [m.id, m.av, `${m.n} · ${money(m.p)}`, `${m.d} · <b style="color:#fde047">${hitChance(m, v)}% chance</b>`, G.cash < m.p]), mid => {
      const m = HITMEN.find(x => x.id === mid);
      if (!spend(m.p)) return;
      G.hits.push({ vip: v.id, man: m.id, at: v.at });
      if (G.truce[v.g] > 0) noticed(v.g, 0, 0);
      toast("fixer", `${m.n} is on the way to ${TERR[v.at].n}. We'll know by morning.`);
      saveCity(); showMap(true);
    });
  }
  if (kind === "leak") {
    const v = vip(id), rivals = GKEYS.filter(x => x !== v.g && gangAlive(x));
    return choose(`🗣️ Who do you tip off about ${v.n}?`, rivals.map(x => [x, GANGS[x].av, GANGS[x].n, `About ${leakChance(x, v)}% they get him · they hate ${GANGS[v.g].n} ${Math.round(G.rel[x][v.g])}%`]), x => {
      if (!spend()) return;
      G.leaks.push({ vip: v.id, to: x, at: v.at }); G.rel[x][v.g] = Math.min(150, G.rel[x][v.g] + 25);
      noticed(v.g, 2, .1);
      toast("jax", `Word's out. ${gn(x)} know where ${v.n} sleeps.`);
      saveCity(); showMap(true);
    });
  }
  if (kind === "flip") {
    const v = vip(id);
    if (!spend(300)) return;
    if (Math.random() * 100 < 45 + (G.heat[v.g] < 30 ? 20 : 0)) { v.flipped = true; delete G.known[v.id]; toast("fixer", `${v.n} took the money. He's your informant now: he'll feed you ${gn(v.g)} secrets every night.`); }
    else { noticed(v.g, 25, 0); toast("fixer", `${v.n} said no, and went straight to his boss 🔥`); }
  }
  saveCity(); showMap(true);
}
const hitChance = (m, v) => Math.max(5, Math.min(95, Math.round(m.skill - Math.min(8, G.str[v.at] || 0) * 4 - (v.boss ? 15 : 0) + (G.cams[v.at] ? 10 : 0))));
const leakChance = (x, v) => Math.max(5, Math.min(80, Math.round(30 + landOf(x).reduce((s, j) => s + G.str[j], 0) * 2 - (v.boss ? 15 : 0) - G.str[v.at] * 2)));
function choose(title, opts, then) {
  shopEl.innerHTML = `<div class="bx"><h3>${title}</h3>${opts.map(o => `<button class="it" data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span style="font-size:24px">${o[1]}</span><span style="flex:1">${o[2]}<small>${o[3]}</small></span></button>`).join("")}<button class="x" id="shX">Cancel</button></div>`;
  shopEl.hidden = false;
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { shopEl.hidden = true; then(b.dataset.k); });
  $("shX").onclick = () => { shopEl.hidden = true; };
}

// ---------------------------------------------------------------- the bosses: each one is locked in a room with a phone, like you
function gangPanel(g) {
  const gd = GANGS[g];
  if (G.fallen[g]) return choose(`${gd.av} ${gd.n}`, [], () => {});
  const vl = G.vips.filter(v => v.g === g).map(v => `${v.boss ? "👑" : "⭐"} ${v.n}: ${!v.alive ? "💀 dead" : v.flipped ? "🤝 your informant" : G.known[v.id] ? `${TERR[G.known[v.id].at].n} · ${whereNote(v)}` : "❓ unknown"}`).join("<br>");
  const pact = GKEYS.filter(x => x !== g && pactOf(g, x) && (G.tapped[g] >= G.night - 1 || G.tapped[x] >= G.night - 1 || G.allies[g])).map(x => gn(x)).join(", ");
  const foe = topEnemy(g), ap = G.ap > 0, t = G.trust[g];
  const opts = [
    ["ask", "🕵️", `Ask ${bossOf(g)} what ${he(g)} knows`, t >= 30 ? `Trust ${Math.round(t)}: ${he(g)}'ll name a rival's hideout${gd.lies > .3 ? `. ${he(g, 1)} lies a lot` : ""}` : `Trust ${Math.round(t)}: too low, ${he(g)} won't say much`, !ap],
    ["lie", "🗣️", "Whisper a lie", `Tell ${him(g)} a rival is coming for ${him(g)}. Works best on hot heads${gd.temper > 1.3 ? ` like ${him(g)}` : ""}`, !ap],
    ["ally", "🤝", "Offer an alliance", G.allies[g] ? "You're already allies" : t >= 60 ? `${he(g, 1)} trusts you enough to say yes` : `Needs trust 60 (now ${Math.round(t)})`, !ap || !!G.allies[g]],
    ["bribe", "💵", `Bribe ${him(g)} · ${money(bribeCost(g))}`, `${gd.greed > 1.3 ? `${he(g, 1)} loves money: ` : ""}more trust, less suspicion`, !ap || G.cash < bribeCost(g)],
  ];
  shopEl.innerHTML = `<div class="bx" style="border-top:6px solid ${gd.c}"><h3 style="color:${gd.c}">${gd.av} ${gd.n}</h3>
    <div style="font-size:13px">Boss: <b style="color:#fff">${bossOf(g)}</b> · ${gd.trait}</div>
    <div style="font-size:13px;margin-top:4px">${landOf(g).length} territories · hate ${foe ? gn(foe) + " " + Math.round(G.rel[g][foe]) + "%" : "nobody"}${pact ? ` · 🤝 pact with ${pact}` : ""}${G.allies[g] ? ` · <b style="color:#fde047">your ally</b>` : ""}</div>
    <div style="font-size:12px;margin-top:6px">💬 Trusts you ${Math.round(t)}%</div><div class="heat"><i style="width:${t}%;background:linear-gradient(90deg,#60a5fa,#22c55e)"></i></div>
    <div style="font-size:12px;margin-top:4px">🔥 Suspects you ${Math.round(G.heat[g])}%</div><div class="heat"><i style="width:${Math.min(100, G.heat[g])}%"></i></div>
    <div class="gcard"><div class="vl">${vl}</div></div>
    <h4>📞 Call ${bossOf(g)} (⚡1)</h4>
    ${opts.map(o => `<button class="it" data-k="${o[0]}" ${o[4] ? "disabled" : ""}><span style="font-size:24px">${o[1]}</span><span style="flex:1">${o[2]}<small>${o[3]}</small></span></button>`).join("")}
    <button class="x" id="shX">Close</button></div>`;
  shopEl.hidden = false;
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => { shopEl.hidden = true; callBoss(g, b.dataset.k); });
  $("shX").onclick = () => { shopEl.hidden = true; };
}
const bribeCost = g => Math.round((150 + GANGS[g].t * 50) / Math.sqrt(GANGS[g].greed));
function callBoss(g, what) {
  const gd = GANGS[g], t = G.trust[g];
  if (what === "lie") {
    const rivals = GKEYS.filter(x => x !== g && gangAlive(x));
    return choose(`🗣️ Who do you say is coming for ${bossOf(g)}?`, rivals.map(x => [x, GANGS[x].av, GANGS[x].n, `${pactOf(g, x) ? "🤝 they have a pact: a lie could break it. " : ""}${gd.n} hate them ${Math.round(G.rel[g][x])}%`]), x => {
      if (!spend()) return;
      const chance = Math.min(.9, (.25 + t / 160) * gd.temper);
      if (Math.random() < chance) {
        G.rel[g][x] = Math.min(150, G.rel[g][x] + 55); G.trust[g] = Math.max(0, G.trust[g] - 3);
        talk(g, [`${GANGS[x].n}? Coming for me?`, pick1(["I knew it. I always knew it.", "Then I'll hit them first.", "They'll regret that."])], `${gd.n} believed you. They're turning on ${GANGS[x].n}.`);
      } else {
        G.trust[g] = Math.max(0, G.trust[g] - 20); G.heat[g] = Math.min(100, G.heat[g] + 6);
        talk(g, ["You think I'm stupid?", "I'll remember this call."], `${bossOf(g)} didn't buy it. Trust down, suspicion up.`);
      }
      saveCity();
    });
  }
  if (!spend(what === "bribe" ? bribeCost(g) : 0)) return;
  if (what === "ask") {
    if (t < 30) { G.trust[g] += 5; talk(g, ["Why would I tell you anything?", "Call me when you've done something for me."], `${bossOf(g)} won't talk yet. Do him a favour or bribe him.`); }
    else {
      const rivals = G.vips.filter(v => v.g !== g && v.alive && !v.flipped && gangAlive(v.g));
      if (!rivals.length) talk(g, ["There's nobody left worth talking about."], "");
      else { const v = pick1(rivals), lie = Math.random() < gd.lies * (t >= 60 ? .5 : 1), at = lie ? pick1(landOf(v.g)) : v.at;
        G.known[v.id] = { at, night: G.night, src: g };
        talk(g, [pick1(["Alright. Since it's you.", "This one's free.", "You didn't hear it from me."]), `${v.n}${v.boss ? ", who runs " + GANGS[v.g].n + "," : " from " + GANGS[v.g].n} is hiding in ${TERR[at].n}.`], `Tip from ${bossOf(g)}: ${v.n} in ${TERR[at].n}. Could be true. Could be a lie.`); }
    }
  }
  if (what === "ally") {
    if (GKEYS.filter(gangAlive).length === 1) { talk(g, ["Partners? Now?", "Only one of us walks out with the Vault."], `${bossOf(g)} won't ally with you any more. It's you or them.`); saveCity(); return; }
    if (t >= 60 && Math.random() < .85) { G.allies[g] = true; G.heat[g] = 0; delete G.truce[g]; talk(g, ["Partners, then.", "I'll send you what my people hear. Cross me and you're done."], `${gd.n} are your allies. They won't hunt you and they'll send you tips every night.`); }
    else { G.trust[g] = Math.max(0, G.trust[g] - 5); talk(g, ["Partners? With you?", "Prove yourself first."], `${bossOf(g)} said no. Build trust first.`); }
  }
  if (what === "bribe") { G.trust[g] = Math.min(100, G.trust[g] + 22 * gd.greed); G.heat[g] = Math.max(0, G.heat[g] - 30 * gd.greed); talk(g, [gd.greed > 1.3 ? "Now you're speaking my language." : "Money talks.", "Fine. I'll keep my people off your back. For now."], `${bossOf(g)} took the money.`); }
  saveCity();
}
// an outgoing call: dial, they pick up, they talk, you hang up
function talk(g, lines, summary) {
  const gd = GANGS[g]; let on = true;
  callEl.style.background = `linear-gradient(180deg,${shade(gd.c, -.55)},#04070c)`;
  callEl.innerHTML = `<div class="cav ring" style="box-shadow:0 0 0 4px ${gd.c}">${gd.av}</div><h3>${bossOf(g)}</h3><div class="cst" id="cSt">${gd.n} · calling…</div><div class="clines" id="cL"></div>
    <div class="cbtns" id="cB"><button class="round" style="background:#ef4444" id="cNo">📞</button></div>`;
  callEl.hidden = false;
  const close = () => { on = false; hush(); callEl.hidden = true; callEl.style.background = ""; if (summary) toast(g, summary); showMap(true); };
  $("cNo").onclick = close;
  [0, 500].forEach(d => setTimeout(() => on && Room.sound(440, .25, "sine", .05), d));
  setTimeout(() => {
    if (!on) return; callEl.querySelector(".cav").classList.remove("ring"); $("cSt").textContent = gd.n + " · on the line";
    lines.forEach((l, k) => setTimeout(() => { if (!on) return; const p = document.createElement("p"); p.textContent = l; $("cL").append(p); speak(l, gd.pitch); }, 200 + k * 1700));
    setTimeout(() => { if (on) $("cB").innerHTML = `<button class="deal" id="cOk" style="background:${gd.c};color:#fff">Hang up</button>`; if (on) $("cOk").onclick = close; }, 200 + lines.length * 1700 - 400);
  }, 1100);
}

// ---------------------------------------------------------------- the market and the dossier
function openShop() {
  shopEl.innerHTML = `<div class="bx"><h3>🛒 Black market</h3>You have <b style="color:#86efac">${money(G.cash)}</b>.
    ${SHOP.map(it => `<button class="it" data-id="${it.id}" ${G.cash < it.p ? "disabled" : ""}><span style="font-size:24px">${it.av}</span><span style="flex:1">${it.n} · ${money(it.p)}<small>${it.d}${G.kit[it.id] ? ` · you have ${G.kit[it.id]}` : ""}</small></span></button>`).join("")}
    <h4>Hitmen for hire</h4><div style="font-size:13px">${HITMEN.map(m => `${m.av} <b style="color:#fff">${m.n}</b> ${money(m.p)}: ${m.d}`).join("<br>")}<br>Find a target first, then send one from the map.</div>
    <button class="x" id="shX">Close</button></div>`;
  shopEl.hidden = false;
  shopEl.querySelectorAll(".it").forEach(b => b.onclick = () => {
    const it = SHOP.find(s => s.id === b.dataset.id); if (G.cash < it.p) return; G.cash -= it.p;
    if (it.id === "burner") G.ap++;
    else if (it.id === "fakeid") GKEYS.forEach(g => { G.heat[g] = Math.max(0, G.heat[g] - 20); });
    else G.kit[it.id] = (G.kit[it.id] || 0) + 1;
    saveCity(); Room.sound(880, .08, "triangle"); showMap(true); openShop();
  });
  $("shX").onclick = () => { shopEl.hidden = true; };
}
function dossier() {
  const cards = GKEYS.map(g => {
    const gd = GANGS[g], land = landOf(g), foe = topEnemy(g);
    if (G.fallen[g]) return `<div class="gcard" style="opacity:.5"><b style="color:${gd.c}">${gd.av} ${gd.n}</b> · finished 💀</div>`;
    const vl = G.vips.filter(v => v.g === g).map(v => `${v.boss ? "👑" : "⭐"} ${v.n}: ${!v.alive ? "💀 dead" : v.flipped ? "🤝 your informant" : G.known[v.id] ? (fresh(v.id) ? `in <b style="color:#86efac">${TERR[v.at].n}</b>` : `last seen ${TERR[G.known[v.id].at].n} (night ${G.known[v.id].night})`) : "❓ unknown"}`).join("<br>");
    return `<div class="gcard" style="border-left:6px solid ${gd.c}"><b style="color:${gd.c}">${gd.av} ${gd.n}</b> · ${land.length} territories${G.allies[g] ? " · 🤝 ally" : ""}<div style="font-size:12px">${gd.trait} · 💬 trusts you ${Math.round(G.trust[g])}%</div>${G.truce[g] > 0 ? ` · 🤝 deal ${G.truce[g]} nights` : ""}
      <div class="vl">${vl}</div><div style="font-size:12px;margin-top:4px">Hate most: ${foe ? GANGS[foe].n + " " + Math.round(G.rel[g][foe]) + "%" : "nobody"}</div>
      <div style="font-size:12px">Suspect you 🔥 ${Math.round(G.heat[g])}%</div><div class="heat"><i style="width:${Math.min(100, G.heat[g])}%"></i></div></div>`;
  }).join("");
  const plans = [...G.hits.map(h => `🎯 ${HITMEN.find(m => m.id === h.man).n} → ${vip(h.vip).n}`), ...G.leaks.map(l => `🗣️ ${GANGS[l.to].n} → ${vip(l.vip).n}`), ...G.contracts.map(c => `💵 ${GANGS[c.from].n} pay ${money(c.pay)} for ${vip(c.vip).n}`)];
  const kit = Object.entries(G.kit).filter(([, n]) => n > 0).map(([k, n]) => { const s = SHOP.find(x => x.id === k); return `${s.av} ${s.n} ×${n}`; }).join("<br>");
  shopEl.innerHTML = `<div class="bx"><h3>📁 Dossier</h3>Night ${G.night} · ${"🏠".repeat(G.homes)} safehouse${G.homes === 1 ? "" : "s"} left${cards}${plans.length ? `<h4>In motion</h4>${plans.join("<br>")}` : ""}${kit ? `<h4>Your kit</h4>${kit}` : ""}<button class="x" id="shX">Close</button></div>`;
  shopEl.hidden = false; $("shX").onclick = () => { shopEl.hidden = true; };
}

// ---------------------------------------------------------------- the night plays out
function payContracts(v, report) {
  G.contracts.filter(c => c.vip === v.id).forEach(c => { G.cash += c.pay; G.trust[c.from] = Math.min(100, G.trust[c.from] + 15); report.push(["💵", `${gn(c.from)} paid you ${money(c.pay)} for ${v.n}.`]); pendingCalls.push({ g: c.from, kind: "paid", amt: c.pay }); });
  G.contracts = G.contracts.filter(c => c.vip !== v.id);
}
function battle(from, to, report) {
  const att = G.own[from], def = G.own[to];
  let a = G.str[from] - 1, d = G.str[to];
  if (a < 1) return;
  for (let r = 0; r < 8 && a > 0 && d > 0; r++) { if (Math.random() < a / (a + d * 1.15)) d--; else a--; }
  G.arrows.push([from, to, d <= 0]);
  if (d <= 0) {
    const move = Math.max(1, Math.ceil(a / 2));
    G.str[from] = 1 + a - move; G.str[to] = move; G.own[to] = att;
    report.push(["⚔️", `<b style="color:${GANGS[att].c}">${gn(att)}</b> took <b>${TERR[to].n}</b> from ${gn(def)}.`]);
    G.vips.filter(v => v.alive && !v.flipped && v.at === to).forEach(v => {
      if (Math.random() < .55) { v.alive = false; report.push(["💀", `${v.n}${v.boss ? " 👑" : ""} of ${gn(v.g)} died in the fighting.`]); payContracts(v, report); }
      else { const land = landOf(v.g); if (land.length) { v.at = pick1(land); report.push(["🏃", `${v.n} escaped from ${TERR[to].n}.`]); } else v.alive = false; }
    });
    delete G.intel[to];
  } else {
    G.str[from] = 1 + a; G.str[to] = d;
    report.push(["🛡️", `${gn(att)} attacked ${TERR[to].n}, but ${gn(def)} held it.`]);
  }
  G.rel[def][att] = Math.min(150, G.rel[def][att] + 30); G.rel[att][def] = Math.max(0, G.rel[att][def] - 15);
}
function endNight() {
  if (G.won || G.lost) return;
  const report = [];
  G.arrows = [];
  // 1. hitmen
  G.hits.forEach(h => {
    const v = vip(h.vip), m = HITMEN.find(x => x.id === h.man);
    if (!v.alive) { report.push([m.av, `${m.n} reached ${TERR[h.at].n}, but ${v.n} was already dead.`]); return; }
    if (v.at !== h.at) { const k = G.known[v.id], liar = k && k.src && k.at === h.at ? k.src : null; report.push([m.av, `${m.n} found ${TERR[h.at].n} empty. ${liar ? `${gn(liar)} lied to you about ${v.n}.` : `${v.n} had moved on.`}`]); if (liar) G.trust[liar] = Math.max(0, G.trust[liar] - 15); return; }
    const chance = hitChance(m, v);
    if (m.id === "rosa") G.str[v.at] = Math.max(1, G.str[v.at] - 2);
    if (Math.random() * 100 < chance) {
      v.alive = false; noticed(v.g, m.heat, 0); G.str[v.at] = Math.max(1, G.str[v.at] - 1);
      report.push(["🎯", `<b>${m.n} got ${v.n}${v.boss ? " 👑" : ""}.</b> ${gn(v.g)} are reeling.`]); payContracts(v, report);
    } else {
      noticed(v.g, m.heat + 10, 0);
      const talked = m.id === "vince" && Math.random() < .5; if (talked) G.heat[v.g] = Math.min(100, G.heat[v.g] + 25);
      report.push(["❌", `${m.n} failed to get ${v.n}.${talked ? " And he talked 🔥" : ""}`]);
    }
  });
  G.hits = [];
  // 2. hideouts you leaked: the rival sends people
  G.leaks.forEach(l => {
    const v = vip(l.vip); if (!v.alive || !gangAlive(l.to)) return;
    if (v.at !== l.at) { report.push(["🗣️", `${gn(l.to)} went looking for ${v.n}, but he'd moved.`]); return; }
    if (Math.random() * 100 < leakChance(l.to, v)) { v.alive = false; report.push(["💀", `<b>${gn(l.to)} got ${v.n}${v.boss ? " 👑" : ""}</b> after your tip.`]); payContracts(v, report); }
    else report.push(["🛡️", `${gn(l.to)} went after ${v.n} and were driven off.`]);
    G.rel[v.g][l.to] = Math.min(150, G.rel[v.g][l.to] + 40);
  });
  G.leaks = [];
  // 3. a dead boss is replaced by a lieutenant
  GKEYS.filter(gangAlive).forEach(g => {
    if (!G.vips.some(v => v.g === g && v.boss && v.alive && !v.flipped)) {
      const heir = G.vips.find(v => v.g === g && v.alive && !v.flipped);
      if (heir) { heir.boss = true; report.push(["👑", `${heir.n} takes over ${gn(g)}.`]); }
    }
  });
  // 4. the gangs move: reinforce, then attack whoever they hate most
  GKEYS.filter(gangAlive).forEach(g => {
    const land = landOf(g); if (!land.length) return;
    const border = land.filter(i => [...ADJ[i]].some(j => GANGS[G.own[j]].lts && G.own[j] !== g));
    // with no rivals left on its borders a gang stops building up
    let add = border.length ? Math.max(1, Math.floor(land.length / 2)) + (G.vips.some(v => v.g === g && v.boss && v.alive) ? 1 : 0) : 0;
    while (add-- > 0) G.str[pick1(border)]++;
  });
  G.pacts = (G.pacts || []).filter(([a, b]) => gangAlive(a) && gangAlive(b) && G.rel[a][b] < 50 && G.rel[b][a] < 50);
  const alive4 = GKEYS.filter(gangAlive);
  if (alive4.length > 2 && Math.random() < .4) {
    const pairs = []; alive4.forEach(a => alive4.forEach(b => { if (a < b && !pactOf(a, b) && G.rel[a][b] < 35 && G.rel[b][a] < 35) pairs.push([a, b]); }));
    if (pairs.length) { const [a, b] = pick1(pairs); G.pacts.push([a, b, 3]);
      const heard = G.tapped[a] === G.night || G.tapped[b] === G.night || G.allies[a] || G.allies[b];
      report.push(["📞", heard ? `${gn(a)} and ${gn(b)} made a pact on the phone tonight. They won't fight each other for 3 nights. Break it with a lie.` : "Two bosses talked on the phone tonight. Tap their lines to find out who."]); }
  }
  GKEYS.filter(gangAlive).sort(() => Math.random() - .5).forEach(g => {
    const war = G.wars.find(w => w[0] === g), targets = [];
    landOf(g).forEach(i => ADJ[i].forEach(j => { const o = G.own[j]; if (GANGS[o].lts && o !== g && !G.fallen[o] && (!pactOf(g, o) || (war && war[1] === o))) targets.push([i, j, o]); }));
    if (!targets.length) return;
    const score = ([i, j, o]) => G.rel[g][o] * 1.5 + (G.str[i] - G.str[j]) * 8 + (war && war[1] === o ? 500 : 0);
    const [i, j, o] = targets.sort((x, y) => score(y) - score(x))[0];
    if (((war && war[1] === o) || G.rel[g][o] >= 50 || (G.str[i] >= G.str[j] + 3 && Math.random() < .35)) && G.str[i] >= 2) battle(i, j, report);
  });
  G.wars = [];
  G.pacts.forEach(p => p[2]--); G.pacts = G.pacts.filter(p => p[2] > 0);
  GKEYS.forEach(g => GKEYS.forEach(x => { if (x !== g) G.rel[g][x] = Math.max(0, G.rel[g][x] - 4); }));
  // a gang with no land, or nobody left to lead it, is finished; its land goes to neighbours
  GKEYS.forEach(g => {
    if (G.fallen[g]) return;
    const land = landOf(g);
    if (!land.length || !G.vips.some(v => v.g === g && v.alive && !v.flipped)) {
      G.fallen[g] = true; G.vips.filter(v => v.g === g).forEach(v => { v.alive = false; });
      report.push(["🏴", `<b>${gn(g)} are finished.</b>`]);
      land.forEach(i => { const nb = [...ADJ[i]].map(j => G.own[j]).filter(o => GANGS[o].lts && !G.fallen[o]); if (nb.length) { G.own[i] = pick1(nb); G.str[i] = Math.max(1, G.str[i] - 1); } });
    }
  });
  // leftover land of a finished gang with no live neighbours goes to whoever is still standing
  G.own.forEach((o, i) => { if (GANGS[o].lts && G.fallen[o]) { const alive = GKEYS.filter(gangAlive); if (alive.length) G.own[i] = pick1(alive); } });
  // only one walks out with the Vault: the last gang standing ends any alliance with you
  const left = GKEYS.filter(gangAlive);
  if (left.length === 1 && !G.lastCall) { const g = left[0]; G.lastCall = true; if (G.allies[g]) { delete G.allies[g]; G.heat[g] = 45; } delete G.truce[g]; pendingCalls.push({ g, kind: "last" }); }
  // 5. bosses and lieutenants move between hideouts; your cameras see who comes and goes
  G.vips.filter(v => v.alive && !v.flipped).forEach(v => {
    const land = landOf(v.g); if (!land.length) return;
    const from = v.at;
    if (!land.includes(v.at) || Math.random() < (v.boss ? .3 : .4)) v.at = pick1(land);
    if (from !== v.at && G.cams[from]) report.push(["📹", `Dee: ${v.n} left ${TERR[from].n}.`]);
    if (G.cams[v.at]) { const had = G.known[v.id] && G.known[v.id].at === v.at; G.known[v.id] = { at: v.at, night: G.night + 1 }; if (!had) report.push(["📹", `Dee: ${v.n}${v.boss ? " 👑" : ""} just walked into ${TERR[v.at].n}.`]); }
  });
  Object.keys(G.cams).forEach(i => { if (G.arrows.some(([, to, won]) => won && to === +i) && Math.random() < .5) { delete G.cams[i]; report.push(["📹", `Your camera at ${TERR[i].n} was found in the fighting.`]); } });
  // 6. informants report in
  G.vips.filter(v => v.flipped && v.alive && gangAlive(v.g)).forEach(v => {
    const tell = G.vips.filter(x => x.g === v.g && x.alive && !x.flipped);
    if (tell.length) { const x = pick1(tell); G.known[x.id] = { at: x.at, night: G.night + 1 }; report.push(["🤝", `${v.n}, your informant: ${x.n}${x.boss ? " 👑" : ""} is in ${TERR[x.at].n}.`]); }
  });
  Object.keys(G.allies).filter(gangAlive).forEach(g => {
    const rivals = G.vips.filter(x => x.g !== g && x.alive && !x.flipped && gangAlive(x.g)); if (!rivals.length) return;
    const x = pick1(rivals), lie = Math.random() < GANGS[g].lies * .6, at = lie ? pick1(landOf(x.g)) : x.at;
    G.known[x.id] = { at, night: G.night + 1, src: g };
    report.push(["🤝", `Your ally ${gn(g)}: "${x.n}${x.boss ? " 👑" : ""} is in ${TERR[at].n}."`]);
  });
  // 7. suspicion: angry gangs look for your safehouse
  GKEYS.filter(gangAlive).forEach(g => {
    if (G.truce[g] > 0 || G.allies[g]) { G.heat[g] = Math.max(0, G.heat[g] - 15); return; }
    if (G.heat[g] >= 50 && !G.warned[g]) { G.warned[g] = true; pendingCalls.push({ g, kind: "threat" }); }
    if (G.heat[g] < 40) G.warned[g] = false;
    if (G.heat[g] >= 55 && Math.random() < (G.heat[g] - 45) / 110) {
      const mole = G.vips.find(v => v.flipped && v.alive && v.g === g);
      if (mole) { report.push(["🤝", `${mole.n} warned you ${gn(g)} were coming. You slipped out in time.`]); G.heat[g] -= 25; return; }
      if (G.kit.decoy) { G.kit.decoy--; report.push(["🏚️", `${gn(g)} kicked in your decoy flat. Empty. They think you ran.`]); G.heat[g] = 30; return; }
      G.homes--; G.cash = Math.floor(G.cash / 2); G.heat[g] = 30;
      Object.keys(G.cams).forEach(i => { if (Math.random() < .5) delete G.cams[i]; });
      report.push(["🚨", `<b>${gn(g)} raided your safehouse!</b> You got out, but lost half your cash and some cameras. ${G.homes} safehouse${G.homes === 1 ? "" : "s"} left.`]);
    }
  });
  GKEYS.forEach(g => { G.heat[g] = Math.max(0, G.heat[g] - 4); if (G.truce[g] > 0) G.truce[g]--; });
  // 8. a new day
  const income = 120 + G.vips.filter(v => v.flipped && v.alive).length * 60; G.cash += income;
  report.push(["💵", `+${money(income)} from the Fixer's side business${G.vips.some(v => v.flipped && v.alive) ? " and your informants" : ""}.`]);
  G.night++; G.ap = G.apMax;
  if (G.homes <= 0) G.lost = true;
  if (GKEYS.every(g => G.fallen[g])) { G.won = true; G.own[VAULT] = "you"; }
  if (!G.won && !G.lost && Math.random() < .6) { const ev = makeCall(); if (ev) pendingCalls.push(ev); }
  saveCity();
  Room.sound(330, .3, "triangle", .06);
  nightReport(report);
}
function nightReport(report) {
  mapSel = null; shopEl.hidden = false; showMap(true);
  const head = G.lost ? "💀 They found you" : G.won ? "👑 You run this city" : `🌙 Night ${G.night - 1}`;
  shopEl.innerHTML = `<div class="bx"><h3>${head}</h3>${report.length ? report.map(([i, t]) => `<div class="ev"><span>${i}</span><span>${t}</span></div>`).join("") : "A quiet night."}
    <button class="x" id="shX" style="background:#4f46e5">${G.won || G.lost ? "See the city" : `Start night ${G.night}`}</button></div>`;
  shopEl.hidden = false;
  $("shX").onclick = () => { shopEl.hidden = true; if (pendingCalls.length && callEl.hidden) setTimeout(() => incoming(pendingCalls.shift()), 400); };
  try { if (G.won || G.lost) { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) C.sb.rpc("log_play", { g: "hotline", did_win: G.won }).then(() => {}, () => {}); } } catch (e) {}
}

// ---------------------------------------------------------------- phone calls from the bosses
function speak(text, pitch) { try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.pitch = pitch || 1; u.rate = 1.07; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const pendingCalls = [];
function introCall() {
  return { who: { n: "The Fixer", av: "🎩", pitch: .85 }, lines: ["Welcome to the city.", "Four gangs run it, each boss locked away in his own room with nothing but a phone. Just like you.", "You can't beat them in a fight, so don't fight. Talk. Lie. Make deals you don't mean.", "Call the bosses from the coloured bar at the top. Hack their cameras. Tap their phones. Find out where they sleep.", "Then make them destroy each other. Frame one for hitting another. Leak a hideout. Send a hitman when the odds are good.", "Every move makes them more suspicious. Get them too angry and they'll come looking for you.", "Bring down all four, and the Vault is yours."], btns: [["Let's begin", "#22c55e"]] };
}
function makeCall() {
  const gangs = GKEYS.filter(gangAlive), opts = [];
  gangs.filter(g => G.heat[g] >= 25 && !(G.truce[g] > 0)).forEach(g => opts.push({ g, kind: "truce" }));
  gangs.forEach(g => { const t = G.vips.filter(v => v.alive && !v.flipped && v.g !== g && gangAlive(v.g) && !G.contracts.some(c => c.vip === v.id)); if (t.length) opts.push({ g, kind: "contract", vip: pick1(t).id }); });
  gangs.filter(g => G.heat[g] >= 60).forEach(g => opts.push({ g, kind: "peace" }));
  return opts.length ? pick1(opts) : null;
}
function callScript(ev) {
  const g = GANGS[ev.g], boss = G.vips.find(v => v.g === ev.g && v.boss && v.alive && !v.flipped), who = { n: boss ? boss.n : g.boss, sub: g.n, av: g.av, pitch: g.pitch };
  if (ev.kind === "truce") { const amt = 150 + g.t * 75 + rnd(0, 3) * 25; ev.amt = amt;
    return { who, lines: [pick1(["Someone's been asking questions about my people.", "I know you're out there. I don't know where. Yet.", "You're good. Too good."]), `Here's my offer. Leave ${g.n} alone for 3 nights and ${money(amt)} is yours.`, "And I stop looking for you."], btns: [[`Deal · +${money(amt)}`, "#22c55e", "yes"], ["No deal", "#ef4444"]] }; }
  if (ev.kind === "contract") { const v = vip(ev.vip), amt = (v.boss ? 500 : 250) + GANGS[v.g].t * 60; ev.amt = amt;
    return { who, lines: [pick1(["I've got work for you.", "This stays between us.", "You want real money?"]), `${v.n}${v.boss ? ", who runs " + GANGS[v.g].n : " from " + GANGS[v.g].n}. I want him gone.`, `He's hiding in ${TERR[v.at].n}. Make it happen and I pay ${money(amt)}.`], btns: [["I'll handle it 🎯", "#22c55e", "yes"], ["Not interested", "#ef4444"]] }; }
  if (ev.kind === "peace") { const amt = 150 + g.t * 75; ev.amt = amt;
    return { who, lines: ["You've cost me a lot.", `But war is bad for business. Pay me ${money(amt)} and we forget your name.`], btns: [[`Pay ${money(amt)}`, "#22c55e", "yes"], ["Hang up", "#ef4444"]] }; }
  if (ev.kind === "threat") return { who, lines: [pick1(["We know someone's been listening to our calls.", "Funny thing. Our cameras keep glitching.", "You think we don't notice?"]), "We're getting close. When we find you, it won't be a phone call."], btns: [["Hang up", "#ef4444"]] };
  if (ev.kind === "betray") return { who, lines: ["We had a deal.", "And you went after us anyway.", "Every one of my people is looking for you now."], btns: [["Hang up", "#ef4444"]] };
  if (ev.kind === "last") return { who, lines: ["It's just you and me now.", "We both know only one of us walks out of this city with the Vault.", "Our deal is over. Good luck finding me."], btns: [["Game on", "#ef4444"]] };
  if (ev.kind === "paid") return { who, lines: ["Nice work.", `${money(ev.amt)}, as promised. Pleasure doing business.`], btns: [["Thanks", "#22c55e"]] };
  return null;
}
function incoming(ev) {
  if (!ev) return;
  if (ev.g && !ev.lines && !gangAlive(ev.g)) return pendingCalls.length && incoming(pendingCalls.shift());
  const sc = ev.lines ? ev : callScript(ev); if (!sc) return;
  const w = sc.who; let on = true;
  callEl.style.background = ev.g ? `linear-gradient(180deg,${shade(GANGS[ev.g].c, -.55)},#04070c)` : "";
  callEl.innerHTML = `<div class="cav ring">${w.av}</div><h3>${w.n}</h3><div class="cst" id="cSt">${w.sub ? w.sub + " · " : ""}incoming call…</div><div class="clines" id="cL"></div>
    <div class="cbtns" id="cB"><button class="round" style="background:#ef4444" id="cNo">📞</button><button class="round" style="background:#22c55e" id="cYes">📞</button></div>`;
  callEl.hidden = false;
  const ringT = setInterval(() => on && Room.sound(520, .18, "sine", .06), 900); Room.sound(520, .18, "sine", .06); if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  const close = yes => { on = false; clearInterval(ringT); hush(); callEl.hidden = true; callEl.style.background = ""; if (!yes && ev.g && G.trust[ev.g] != null) G.trust[ev.g] = Math.max(0, G.trust[ev.g] - 3); settle(ev, yes); showMap(true); };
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
  if (ev.kind === "truce") { G.cash += ev.amt; G.truce[ev.g] = 3; G.heat[ev.g] = 0; G.trust[ev.g] = Math.min(100, G.trust[ev.g] + 20); }
  if (ev.kind === "contract") { const v = vip(ev.vip); G.contracts.push({ from: ev.g, vip: ev.vip, pay: ev.amt }); G.known[v.id] = { at: v.at, night: G.night }; }
  if (ev.kind === "peace") { if (G.cash < ev.amt) { toast("fixer", "You can't afford that."); return; } G.cash -= ev.amt; G.heat[ev.g] = 0; }
  saveCity(); Room.sound(880, .1, "triangle");
}
// the board game's story hooks in hotline.html aren't used by this mode
function storyEnd() {} function storyText() {} function storyTap() { return false; } function drawStory() {} function phone() {} function msg() {}
// the menu's first button starts the story
const relabel = () => { const b = document.querySelector("#rLocal"); if (b && b.textContent !== "Kingpin (single player)") b.textContent = "Kingpin (single player)"; };
relabel(); new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
