"use strict";
// =====================================================================
// DREX phone: a game-style smartphone home screen. Every app on it opens
// a part of DREX, a page of this site, or the Werewolf game.
// =====================================================================
const Phone = (() => {
  const THEMES = [["Steel", "#4f7fb5"], ["Navy", "#2f4f7f"], ["Teal", "#2f8f8a"], ["Grass", "#4f9a3a"],
    ["Plum", "#6b4a9a"], ["Rose", "#b5527f"], ["Sand", "#b08a4a"], ["Slate", "#5a6270"]];
  const opt = (k, d) => { try { const v = localStorage.getItem("drex-phone-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const setOpt = (k, v) => { try { localStorage.setItem("drex-phone-" + k, JSON.stringify(v)); } catch (e) {} };
  const svg = p => `<svg viewBox="0 0 24 24">${p}</svg>`;
  const ICONS = {
    radio: svg('<path d="M15.500 1.500a1 1 0 0 1 2 0V7h-2z"/><rect x="5" y="6" width="14" height="16.500" rx="2.500"/><rect class="hole" x="7.500" y="8.500" width="9" height="4" rx="1"/><circle class="hole" cx="12" cy="17.500" r="3"/>'),
    maps: svg('<path d="M2.500 15.500l9.500-4.500 9.500 4.500-9.500 6z" opacity=".55"/><path d="M12 1.500a5.500 5.500 0 0 0-5.500 5.500c0 4 5.500 9.500 5.500 9.500s5.500-5.500 5.500-9.500A5.500 5.500 0 0 0 12 1.500z"/><circle cx="12" cy="7" r="2" class="hole"/>'),
    arcade: svg('<path d="M7.5 7h9a5 5 0 0 1 4.9 6l-.8 3.9a2.6 2.6 0 0 1-4.6 1L14.5 16h-5L8 17.9a2.6 2.6 0 0 1-4.6-1L2.6 13A5 5 0 0 1 7.5 7z"/><path fill="#000" fill-opacity=".45" d="M7 9.5h1.6v1.6h1.6v1.6H8.6v1.6H7v-1.6H5.4v-1.6H7zM16.2 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm2 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>'),
    math: svg('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M7 3.5v6M4 6.5h6M14 6.5h6M4.5 15.5l5 5M9.5 15.5l-5 5M14 16h6M14 20h6"/>'),
    blue: svg('<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 2.200l8.500 4.900v9.800L12 21.800l-8.500-4.900V7.100zM3.500 7.100L12 12l8.500-4.900M12 12v9.800"/><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="1.6 1.6" d="M12 2.200V12M3.500 16.900L12 12l8.500 4.900"/>'),
    beats: svg('<path d="M3 4h4v4H3zM10 4h4v4h-4zM17 10h4v4h-4zM3 16h4v4H3zM10 10h4v4h-4zM17 16h4v4h-4z"/><path d="M17 4h4v4h-4zM3 10h4v4H3zM10 16h4v4h-4z" opacity=".3"/>'),
    tools: svg('<path d="M14.8 3.2a5.3 5.3 0 0 0-5 7L3.3 16.7a2.5 2.5 0 0 0 0 3.5l.5.5a2.5 2.5 0 0 0 3.5 0l6.5-6.5a5.3 5.3 0 0 0 6.8-6.6l-3.3 3.3-2.9-.8-.8-2.9 3.3-3.3a5.3 5.3 0 0 0-2.1-.7z"/>'),
    plan: svg('<path d="M4 4.500h16a1.5 1.5 0 0 1 1.5 1.500v14a1.5 1.5 0 0 1-1.5 1.500H4A1.5 1.5 0 0 1 2.5 20V6A1.5 1.5 0 0 1 4 4.500z"/><path d="M7 1.500v5M17 1.500v5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path class="hole" d="M7.2 14.200l3 3 6.6-6.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="fill:none"/>'),
    money: svg('<path d="M2 6.500h20v11H2z"/><circle cx="12" cy="12" r="3.2" class="hole"/><path d="M4 3.500h16v1.500H4zM4 19h16v1.500H4z" opacity=".65"/>'),
    igcse: svg('<path d="M12 3L1 8.500l11 5.500 11-5.500z"/><path d="M5.500 12.300v5.200c1.600 1.900 3.800 2.800 6.500 2.800s4.900-.9 6.500-2.800v-5.200L12 15.600z"/><path d="M20.700 10v7.500h1.800V9.200z"/>'),
    addmath: svg('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M18 5H6l6.5 7L6 19h12"/>'),
    physics: svg('<circle cx="12" cy="12" r="2.1"/><ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-60 12 12)"/>'),
    vault: svg('<circle cx="10" cy="7.5" r="4.2"/><path d="M1.5 21c0-5 3.8-8 8.5-8s8.5 3 8.5 8z"/><circle cx="19" cy="6" r="3.2"/><circle cx="19" cy="6" r="1.4" class="hole"/>'),
    goal: svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6" class="hole"/><circle cx="12" cy="12" r="2.6"/>'),
    mod: svg('<path d="M12 1.5l9 3.5v6.5c0 5.5-3.8 9.6-9 11-5.2-1.4-9-5.5-9-11V5z"/><path d="M12 6.5l4.2 1.7v3.2c0 2.7-1.8 4.8-4.2 5.6-2.4-.8-4.2-2.9-4.2-5.6V8.2z" class="hole"/>'),
    split: svg('<path d="M4 2.5h16a2 2 0 0 1 2 2v6H2v-6a2 2 0 0 1 2-2z"/><path d="M2 13.500h8.500v8H4a2 2 0 0 1-2-2zM13.500 13.500H22v6a2 2 0 0 1-2 2h-6.500z" opacity=".7"/>'),
    drex: `<span class="lg">DX</span>`,
    wolf: svg('<path d="M3 3l5 5h8l5-5v10l-3 5-6 4-6-4-3-5z"/><circle cx="9" cy="13" r="1.4" class="hole"/><circle cx="15" cy="13" r="1.4" class="hole"/>'),
    wolfx: svg('<path d="M3 3l5 5h8l5-5v10l-3 5-6 4-6-4-3-5z"/><path class="hole" d="M8.2 10.6l1.6-1.6 2.2 2.2 2.2-2.2 1.6 1.6-2.2 2.2 2.2 2.2-1.6 1.6-2.2-2.2-2.2 2.2-1.6-1.6 2.2-2.2z"/>'),
    bmarket: svg('<path d="M3 4h18l-1.5 5H4.5z"/><path d="M5 10h14v10H5z"/><path class="hole" d="M10 13h4v7h-4z"/><path d="M8 2h8v2H8z"/>'),
    custom: svg('<path d="M4 20l4-1 11-11-3-3L5 16z" fill="#fff"/><path d="M15 4l3-3 3 3-3 3z" fill="#fde047"/><circle cx="17" cy="17" r="4" fill="#fff"/><circle cx="17" cy="17" r="1.6"/>'),
    forge: svg('<path d="M3 10h14c0 2.8-2.2 4.6-5 4.6v2.4h3v3H6v-3h3v-2.6C5.6 14 3 12.6 3 10z" fill="#fff"/><path d="M13.5 2.5l3 3-6.5 6.5-3-3z" fill="#fff"/><path d="M15.5 1l5 5-2 2-5-5z" fill="#fde047"/>'),
    cases: svg('<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path class="hole" d="M12 12L3.6 7.8M12 12l8.4-4.2M12 12v8.4" stroke-width="1.6" fill="none" stroke="#000" stroke-opacity=".35"/><path class="hole" d="M10.6 9.4h2.8v3.2h-2.8z"/>'),
    plus: svg('<path d="M10.2 3h3.6v7.2H21v3.6h-7.2V21h-3.6v-7.2H3v-3.6h7.2z"/>'),
    wolfnet: svg('<path d="M3 3l5 5h8l5-5v10l-3 5-6 4-6-4-3-5z"/><circle cx="18" cy="18" r="5" class="hole"/><circle cx="18" cy="18" r="3.2"/>'),
    web: svg('<circle cx="12" cy="12" r="10"/><path class="hole" d="M7 6c2 1 3 3 2 5s-3 2-3 4 2 3 1 5c-2-1-4-4-4-8 0-3 1-5 4-6zM15 4c2 1 2 3 1 4s-1 3 1 4 3 2 2 5c2-2 3-4 3-6 0-4-3-7-7-7z"/>'),
    titan: svg('<path d="M12 1.5l9 5.200v10.600l-9 5.200-9-5.200V6.700z"/><path class="hole" d="M12 5l6 3.500v7L12 19l-6-3.500v-7z"/><circle cx="12" cy="12" r="3.400"/>'),
    office: svg('<path d="M3 21V4.500L14 2v19h-2.500v-4.500h-4V21zM6 7v2.500h2V7zm4-.5V9h2V6.500zM6 11.500V14h2v-2.500zm4 0V14h2v-2.500z"/><path d="M15.500 8H21v13h-5.500zM17.500 10.500v2h1.700v-2zm0 4.500v2h1.700v-2z"/>'),
    desk: svg('<path d="M12 1.500l9 3v7.500c0 5.200-3.700 8.900-9 10.500-5.300-1.600-9-5.300-9-10.500V4.500z"/><path class="hole" d="M9 17.500v-6.300a1 1 0 0 1 1.900-.3V7a1.100 1.100 0 0 1 2.200 0v3.400a1 1 0 0 1 1.900.6v3.700c0 1.700-1.200 2.800-3 2.800z"/>'),
    control: svg('<circle cx="12" cy="12" r="10"/><path class="hole" d="M12 4.500a7.500 7.500 0 1 0 7.500 7.500h-2a5.500 5.500 0 1 1-5.500-5.500z"/><path class="hole" d="M11 11l6.500-6.500 1.800 1.800L13 13z"/><circle class="hole" cx="8.500" cy="14.500" r="1.300"/>'),
    dash: svg('<path d="M3 13h4.500v8H3zM9.750 3h4.500v18h-4.500zM16.500 8.500H21V21h-4.500z"/>'),
    contacts: svg('<circle cx="8" cy="8" r="3.6"/><circle cx="17" cy="8" r="3"/><path d="M1.5 20c0-4.2 3-6.8 6.5-6.8s6.5 2.6 6.5 6.8z"/><path d="M15.5 13.6c3.6-.6 7 1.6 7 5.6h-6.4c0-2.4-.2-4-.6-5.6z"/>'),
    msg: svg('<path d="M12 2.5c5.8 0 10 3.9 10 8.8s-4.2 8.8-10 8.8c-1.3 0-2.5-.2-3.6-.5L3 21.5l1.6-4.6C3.2 15.3 2 13.4 2 11.3 2 6.4 6.2 2.5 12 2.5z"/><circle cx="7.5" cy="11.3" r="1.4" class="hole"/><circle cx="12" cy="11.3" r="1.4" class="hole"/><circle cx="16.5" cy="11.3" r="1.4" class="hole"/>'),
    cam: svg('<path d="M2 7.5h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13.5" r="4.6" class="hole"/><circle cx="12" cy="13.5" r="2.8"/>'),
    race: svg('<path d="M4 2.5h2.2v19H4z"/><path d="M6.2 3.5c3.5-1.6 6 1.6 9.5 0s4.5-.5 5.3 0v10c-.8-.5-2.8-1.4-5.3 0s-6 1.6-9.5 0z"/>'),
    roblox: svg('<path d="M5.2 2.2l16.6 3-3 16.6-16.6-3z"/><path class="hole" d="M10.3 9.3l4.4.8-.8 4.4-4.4-.8z"/>'),
    gear: svg('<path d="M10.3 1.5h3.4l.6 2.9 2.2 1 2.5-1.6 2.4 2.4-1.6 2.5.9 2.2 2.9.6v3.4l-2.9.6-.9 2.2 1.6 2.5-2.4 2.4-2.5-1.6-2.2.9-.6 2.9h-3.4l-.6-2.9-2.2-.9-2.5 1.6-2.4-2.4 1.6-2.5-.9-2.2-2.9-.6v-3.4l2.9-.6.9-2.2-1.6-2.5 2.4-2.4 2.5 1.6 2.2-1z"/><circle cx="12" cy="12" r="3.6" class="hole"/>'),
  };
  const APPS = [
    // the everyday apps (games/day/): everything stays on the phone, only shared lists are in the database
    { id: "plan", name: "Planner", c: "#dfe7ff", sc: ["#5a6fd0", "#16205a"], ic: "#e8431f", lt: 1, go: () => frame("Planner", "games/today.html") },   // Today, to do, timetable, countdown, lists and going out: one app, the pages link to each other (D.nav in games/day/day.js)
    { id: "money", name: "Money", c: "#0d3b2c", sc: ["#16513d", "#07231a"], ic: "#c8f560", go: () => frame("Money", "games/money.html") },
    { id: "tools", name: "Toolbox", c: "#ffc400", sc: ["#d9a400", "#5c4300"], ic: "#17191c", lt: 1, go: () => frame("Toolbox", "games/tools.html") },   // the scanner is in here too
    { id: "beats", name: "Beats", c: "#ff8a1f", sc: ["#e06a10", "#5c2200"], ic: "#17131f", lt: 1, go: () => frame("Beats", "games/beats.html") },   // make songs out of loops, and 16 ready songs (games/beats/)
    { id: "drex", name: "DREX", c: "#ff5fc4", sc: ["#e0559f", "#9c2a66"], go: () => toDrex("home") },
    { id: "wolfx", name: "Werewolf", c: "#d91f2c", sc: ["#c81e2a", "#6d1018"], ic: "#fff", go: () => wolfM() },   // every Werewolf game, the cards, cases, forge and market in one app
    { id: "split", name: "Split Screen", c: "#5f7a1c", sc: ["#14161b", "#0b0c0f"], ic: "#fff", go: () => Split.open() },   // several apps at once (split.js)
    { id: "web", name: "DrexNet", c: "#1763e6", sc: ["#1a5fd6", "#0c2f7a"], ic: "#fff", go: () => frame("DrexNet", "web/") },
    { id: "blue", name: "Blueprints", c: "#134a9e", sc: ["#1a5cc0", "#0a2c66"], ic: "#fff", go: () => frame("Blueprints", "games/blueprints.html") },   // gadgets to build, with 3D drawings, wiring and code (games/blueprints/)
    { id: "titan", name: "Titan", c: "#0e141d", sc: ["#0a1420", "#04070c"], ic: "#4cc3ff", go: () => Titan.open() },   // the talking assistant (titan.js)
    { id: "dash", name: "Dashboard", c: "#7d1538", sc: ["#4a1026", "#140d17"], ic: "#fff", go: () => Dash.open() },   // games and Instagram numbers (dash.js)
    { id: "office", name: "Game Office", c: "#123f2c", sc: ["#17573d", "#07150f"], ic: "#fff", go: () => frame("Game Office", "games/office.html") },   // a 3D office with a studio for every game (games/office/). Only the owner sees it
    { id: "desk", name: "Night Desk", c: "#1b2547", sc: ["#1b2547", "#0b1020"], ic: "#ffb02e", go: () => frame("Night Desk", "games/desk.html") },   // the owner's locked page: hand signs, police lookups, case files (games/desk/, tools/desk/README.md). Also opens when he holds the small clock at the top
    { id: "control", name: "Control", c: "#6b3f2a", sc: ["#12343b", "#081a1e"], ic: "#ffd166", go: () => window.open("https://claude.ai/artifact/5HG9DSWwaD8xrBQW1UT9sX", "_blank", "noopener") },   // the owner's private Claude page: agents, chats and scheduled tasks (tools/control/README.md). It needs his Claude account, so it can't run inside DREX
    { id: "contacts", name: "Contacts", c: "#0a9d63", sc: ["#0d9a62", "#06492f"], ic: "#fff", go: () => contacts() },
    { id: "msg", name: "Messages", c: "#b5ff3a", sc: ["#7cc242", "#2e7d1f"], lt: 1, go: () => messages() },
    { id: "cam", name: "Camera", c: "#f1f4f8", sc: ["#7f8a9a", "#39424f"], ic: "#1b2430", lt: 1, go: () => camera() },
    { id: "goal", name: "Missions", c: "#ff7a1a", sc: ["#e8660c", "#7d3203"], go: () => frame("Missions", "games/missions.html") },
    { id: "mod", name: "Admin", c: "#334155", sc: ["#334155", "#0f172a"], ic: "#fff", go: () => admin() },
    { id: "arcade", name: "Games", c: "#ffd21f", sc: ["#e0a800", "#7a5600"], lt: 1, go: () => arcade() },
    { id: "maps", name: "Maps", c: "#12c7bd", sc: ["#0f9f97", "#064a47"], go: () => frame("Maps", "games/placemap.html?world=1") },
    { id: "radio", name: "Radio", c: "#d98516", sc: ["#a35f12", "#3d2205"], ic: "#fff", go: () => frame("Radio", "games/radio.html") },
    { id: "igcse", name: "IGCSE", c: "#3730a3", sc: ["#3d38b8", "#17144f"], ic: "#ffe45c", go: () => frame("IGCSE", "games/igcse.html") },   // endless practice for four subjects (games/igcse/)
    { id: "roblox", name: "My Games", c: "#cdb4ff", sc: ["#8f6fe0", "#40287f"], ic: "#3f2487", lt: 1, go: () => robloxApp() },
    { id: "gear", name: "Settings", c: "#a7b1bf", sc: ["#6f7b8b", "#363f4b"], ic: "#222b36", lt: 1, go: () => settings() },
  ];
  // every app has a colour of its own; `ic` is the picture on it, `lt` marks light tiles that need a dark picture in the GTA looks
  const tint = a => `--c:${a.c}${a.ic ? `;--ic:${a.ic}` : ""}${a.lt || a.id === "titan" ? `;--ig:${a.ic || "#20260c"}` : ""}`;
  const DOCK = ["drex", "msg", "contacts", "cam"];
  // things bought at Cove Mart (DrexNet): gifts show up in chats, wallpapers and cases change the phone
  const GIFTS = { rose: ["Rose", "🌹"], energy: ["Energy Drink", "🥤"], nitro: ["Nitro Boost", "🔥"], trophy: ["Clean Run Trophy", "🏆"], plush: ["Wolf Plush", "🐺"], keys: ["Supra Keychain", "🔑"], diamond: ["Diamond", "💎"] };
  const GEAR = { "wall-sunset": "linear-gradient(165deg,#ff3d8b,#ff8a5c 45%,#ffc46b 60%,#1fc8c8)", "wall-neon": "linear-gradient(160deg,#0f0c29,#302b63 50%,#ff00cc)",
    "wall-forest": "linear-gradient(170deg,#14532d,#22c55e 55%,#bef264)", "wall-tarmac": "repeating-linear-gradient(90deg,#1f2937 0 46%,#facc15 46% 54%,#1f2937 54% 100%)",
    "case-carbon": "repeating-linear-gradient(45deg,#18181b 0 6px,#3f3f46 6px 12px)", "case-gold": "linear-gradient(135deg,#a16207,#facc15 45%,#a16207)", "case-candy": "linear-gradient(135deg,#f472b6,#a78bfa)" };
  // the account wallet decides what's equipped (refreshed once a minute while the phone is open)
  let gearAt = 0;
  async function gearSync() {
    if (!Cloud.user || Date.now() - gearAt < 60000) return; gearAt = Date.now();
    try { const { data, error } = await Cloud.sb.rpc("wallet_me"); if (error || !data) return;
      const w = JSON.parse(localStorage.getItem("surfr-wallet") || "{}"); w.cash = Number(data.cash); w.items = data.items || {}; w.equip = data.equip || {};
      localStorage.setItem("surfr-wallet", JSON.stringify(w)); gear(true); } catch (e) {}
  }
  function gear(fromSync) {
    if (!fromSync) gearSync();
    let w = {}; try { w = JSON.parse(localStorage.getItem("surfr-wallet")) || {}; } catch (e) {}
    const e = w.equip || {}, wall = GEAR[e.wall], cs = GEAR[e.case];
    el.classList.toggle("has-wall", !!wall); el.style.setProperty("--shopwall", wall || "none");
    el.classList.toggle("has-case", !!cs); el.style.setProperty("--case", cs || "none");
  }
  const giftOf = body => { const k = (String(body).match(/\[gift:([a-z-]+)\]/) || [])[1]; return k && GIFTS[k] ? GIFTS[k] : null; };
  const plain = body => String(body).replace(/\s*\[gift:[a-z-]+\]/, "");
  const bubbleBody = body => { const g = giftOf(body), rm = String(body).match(/(werewolf|wolfx)\.html\?room=([A-Z0-9]{5})/) || [], room = rm[2];
    if (room) return `${esc(String(body).replace(/:?\s*https?:\S+/, ""))}<button class="joinww" data-room="${room}" data-x="${rm[1] === "wolfx" ? 1 : ""}">🐺 JOIN GAME</button>`;
    const gm = String(body).match(/games\/([a-z0-9-]+)\.html\?room=([A-Z0-9]{4,6})\b/) || [], rc = String(body).match(/game\.html\?race=([A-Z0-9]{5})\b/);
    if (gm[2] || rc) return `${esc(String(body).replace(/:?\s*https?:\S+/, ""))}<button class="joinww" data-src="${gm[2] ? `games/${gm[1]}.html?room=${gm[2]}` : `game.html?race=${rc[1]}`}">🎮 JOIN GAME</button>`;
    const cg = String(body).match(/games\/code\.html#(play=[a-z]{2,20}|g=[01][A-Za-z0-9_-]{4,900})(?![A-Za-z0-9_=-])/);
    if (cg) return `${esc(String(body).replace(/:?\s*https?:\S+/, ""))}<button class="joinww" data-src="games/code.html#${cg[1]}">🎮 PLAY</button>`;
    const sg = String(body).match(/games\/street\.html#(t=[\w-]{12,1500}&b=\d{3,6}&l=[1-5]&n=[\w%.,'-]{0,400})/);   // a dare from My Street GP
    if (sg) return `${esc(String(body).replace(/:?\s*https?:\S+/, ""))}<button class="joinww" data-src="games/street.html#${sg[1]}">🎮 RACE</button>`;
    return g ? `<span class="gift"><span class="ge">${g[1]}</span><b>${esc(g[0])}</b><small>GIFT FROM COVE MART</small></span>` : esc(body); };   // GTA VI style keeps these in a dock at the bottom
  const SKINS = [["tank", "Tank Team", "Bright, chunky and cartoony"], ["gta6", "GTA VI", "Vice City glass, sunset wallpaper"], ["gta5", "GTA V", "The classic DREX phone"]];
  let el, depth = 0, sel = -1, ac = null, lastHash = location.hash;

  // ---------- little phone sounds, made in the browser ----------
  function beep(f = 880, d = .05, type = "square") {
    if (opt("vib", false) && navigator.vibrate) try { navigator.vibrate(8); } catch (e) {}
    if (!opt("sound", true)) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime([.025, .06, .13][opt("vol", 1)] || .06, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d);
      o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }

  function build() {
    el = document.createElement("div"); el.id = "phone"; el.hidden = true;
    const appBtn = (a, i, dock) => `<button class="app" data-i="${i}" aria-label="${a.name}"><span class="tile" style="${tint(a)}">${ICONS[a.id]}</span><span class="lb">${a.name}</span>${dock ? "" : `<span class="bd" id="phBd-${a.id}"></span>`}</button>`;
    el.innerHTML = `<div class="park"><i class="h1"></i><i class="h2"></i><i class="t1"></i><i class="t2"></i></div>
      <div class="vice"><i class="sun"></i><i class="sea"></i><i class="palm p1"></i><i class="palm p2"></i></div><div class="shell"><div class="body"><i class="island"></i>
      <div class="stat"><span id="phClock"></span><span class="sp"></span><svg class="wifi" viewBox="0 0 24 18"><path d="M2 6a15 15 0 0 1 20 0M5.5 9.5a10 10 0 0 1 13 0M9 13a5 5 0 0 1 6 0"/><circle cx="12" cy="16" r="1.6"/></svg><span class="bat"><i></i></span></div>
      <div class="screen">
        <div class="ttl"><button class="tback" id="phTBack" aria-label="Back">‹</button><span class="t" id="phTitle">DREX</span><span class="tclock" id="phTClock"></span></div>
        <div class="home"><div class="lock"><b id="phBig"></b><span id="phDay"></span></div><button class="guestbar" id="phGuest" hidden><span></span><b>Sign up</b></button>
          <div class="grid">${APPS.map((a, i) => appBtn(a, i)).join("")}<button class="app addapp" id="phAdd" aria-label="Add apps"><span class="tile" style="--c:#ffffff">${ICONS.plus}</span><span class="lb">Add apps</span></button><div class="emptyhome" id="phEmpty">Your home screen is empty.<br>Tap <b>Add apps</b> to choose your apps.</div></div>
          <label class="srch"><input id="phFind" placeholder="SEARCH" autocomplete="off"></label>
          <div class="dock">${DOCK.map(id => { const i = APPS.findIndex(a => a.id === id); return appBtn(APPS[i], i, true); }).join("")}</div></div>
        <div class="scr" id="phScr"></div><button class="fback" id="phFBack" aria-label="Back">‹</button><button class="fsplit" id="phFSplit" aria-label="Split screen"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18"/></svg></button>
      </div>
      <div class="nav"><button id="phBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M17 4L6 12l11 8z"/></svg></button><button id="phHome" aria-label="Home"><i></i></button></div>
    </div></div>`;
    document.body.appendChild(el);
    el.querySelector("#phGuest").onclick = () => { beep(820, .05); Gate.join("signup"); };
    el.querySelector("#phAdd").onclick = () => { beep(820, .05); appStore(); };
    el.querySelectorAll(".app:not(.addapp)").forEach(b => {
      b.addEventListener("pointerdown", () => highlight(+b.dataset.i));
      b.addEventListener("click", () => openApp(+b.dataset.i));
    });
    el.querySelector("#phBack").onclick = () => { if (el.classList.contains("inapp")) back(); };
    el.querySelector("#phTBack").onclick = () => { if (el.classList.contains("inapp")) back(); };
    el.querySelector("#phFBack").onclick = () => { if (el.classList.contains("inapp")) back(); };
    el.querySelector("#phFSplit").onclick = splitThis;
    el.querySelector("#phHome").onclick = () => { if (el.classList.contains("inapp")) { beep(520, .05); home(); } };
    el.querySelector("#phFind").addEventListener("input", e => { const q = e.target.value.trim().toLowerCase(); if (q === "gravity") { e.target.value = ""; e.target.blur(); applyHome(""); gravity(); return; }
      applyHome(q); });
    el.classList.toggle("split-on", splitOn()); theme(opt("theme", 0)); skin(opt("skin", "tank")); gear(); applyHome(); if (!PANE) drawMine(); tick(); setInterval(tick, 15000); setInterval(() => { if (tick.boss !== boss()) tick(); if (tick.guest !== guest()) { tick.guest = guest(); applyHome(); } }, 1000);
    if (navigator.getBattery) navigator.getBattery().then(b => { const up = () => { el.querySelector(".bat i").style.setProperty("--b", Math.round(b.level * 100) + "%"); }; up(); b.onlevelchange = up; }).catch(() => {});
    addEventListener("keydown", e => {
      if (el.hidden || el.classList.contains("inapp")) return;
      const k = e.key; if (!/^Arrow|Enter$/.test(k)) return; e.preventDefault();
      if (k === "Enter") return sel >= 0 && openApp(sel);
      const s = sel < 0 ? 0 : sel, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k];
      highlight((s + d + 9) % 9);
    });
    // the app pages inside the phone ask to go back to DREX through this message
    addEventListener("message", e => {
      if (e.origin === location.origin && e.data && e.data.drexShop) { gear(); return; }
      if (e.origin !== location.origin || !e.data || e.data.drexPhone !== "open") return;
      const h = e.data.hash || "";
      toDrex("home"); if (h) setTimeout(() => { location.hash = h; }, 50);
    });
    addEventListener("message", e => { const g = e.origin === location.origin && e.data && e.data.drexGame; if (g && [...el.querySelectorAll("#phScr iframe")].some(f => f.contentWindow === e.source)) sendGame(g, e.source); });
    // Night Desk: the page inside the phone may hand a question to Titan, and the owner can open it without its icon by holding the small clock at the top
    window.DrexDesk = { titan: t => boss() && !PANE && Titan.send(String(t || "").slice(0, 600)) };
    { const big = el.querySelector(".stat"); let hold = 0; const off = () => clearTimeout(hold); big.addEventListener("pointerdown", () => { off(); if (boss()) hold = setTimeout(() => { beep(520, .08); launchApp("desk"); }, 900); }); for (const n of ["pointerup", "pointercancel", "pointerleave"]) big.addEventListener(n, off); big.addEventListener("contextmenu", e => { if (boss()) e.preventDefault(); }); }
    addEventListener("popstate", onPop);
    addEventListener("drex-online", () => { tick(); if (el.querySelector("#phScr.contacts")) contacts(true); if (el.querySelector("#phML") && messages.tab === 1) messages(true); });
  }
  // ---------- Gravity Mode (gravity.js): shake hard and the icons fall down. Also in Settings, or type "gravity" in the search box ----------
  let grav = null; async function gravity() {
    if (grav || el.hidden || PANE || el.classList.contains("inapp")) return; grav = {}; const D = window.DeviceMotionEvent; if (D && D.requestPermission) try { await D.requestPermission(); } catch (e) {}
    try { if (!window.DrexGravity) await new Promise((f, x) => { const s = document.createElement("script"); s.src = "gravity.js?v=" + APP_V; s.onload = f; s.onerror = x; document.head.append(s); }); } catch (e) { grav = null; return; } if (el.classList.contains("inapp")) { grav = null; return; }
    beep(180, .3, "triangle"); if (navigator.vibrate) navigator.vibrate(80); grav = window.DrexGravity({ el, open: openApp, beep, vib: n => navigator.vibrate && navigator.vibrate(n), titan: typeof Titan !== "undefined" && Titan.allowed(), done: () => { grav = null; } }) || null;
  }
  const jolts = []; addEventListener("devicemotion", e => { const a = e.accelerationIncludingGravity; if (grav || !a || a.x == null || !el || el.hidden || el.classList.contains("inapp") || !opt("shake", true) || opt("calm", false) || document.querySelector(".ttcall, .phstreak")) return; if (Math.abs(Math.hypot(a.x, a.y, a.z) - 9.8) < 15) return; const n = performance.now(); while (jolts.length && n - jolts[0] > 1200) jolts.shift(); if (jolts.length && n - jolts[jolts.length - 1] < 110) return; jolts.push(n); if (jolts.length > 3) { jolts.length = 0; gravity(); } });
  // ---------- your own home screen: it starts empty and you pick the apps (saved on this device) ----------
  const HOME_KEY = "drex-home-apps", MOVED = { physics: "igcse", math: "igcse", addmath: "igcse", vault: "contacts", today: "plan", lists: "plan", out: "plan", scan: "tools" };   // apps that went into another one (31 Dec 2026: nothing may be there twice). Habits is gone since 1 Jan 2027; what people ticked stays in drex-habits
  const PARTS = { today: "games/today.html", lists: "games/lists.html", out: "games/out.html", scan: "games/scan.html", todo: "games/plan.html", week: "games/plan.html#week", days: "games/plan.html#days" };   // where those went, so links, Titan and ?pane= still open the right page
  const homeKey = () => guest() ? "drex-home-guest" : HOME_KEY, GUESTHOME = ["arcade", "wolfx", "beats", "tools", "igcse", "web", "blue", "roblox", "gear"];
  const homeApps = () => { try { const v = JSON.parse(localStorage.getItem(homeKey())); if (v === null && guest()) return GUESTHOME; return Array.isArray(v) ? [...new Set(v.map(id => MOVED[id] || id))].filter(id => id !== "split" && APPS.some(a => a.id === id)) : []; } catch (e) { return []; } };
  // Dashboard and Admin are only for the owner's account: nobody else sees them anywhere. Titan is for everyone, behind his password (titan.js)
  const MINE = ["dash", "office", "desk", "control", "mod"];
  // guests have no account (gate.js): apps that live on other people's accounts aren't there for them, and they have a home screen of their own
  const NOGUEST = ["drex", "msg", "contacts", "goal", "titan", "maps", "radio"], guest = () => { try { return !(typeof Cloud !== "undefined" && Cloud.user) && localStorage.getItem("drex-guest") || ""; } catch (e) { return ""; } };
  const boss = () => !!(typeof Cloud !== "undefined" && Cloud.isOwner()), hid = a => MINE.includes(a.id) && !boss() || NOGUEST.includes(a.id) && !!guest();
  // Split Screen isn't an app: it's opened from Settings. The switch there adds a split button to open games.
  const splitOn = () => opt("split", false) === true;
  function setSplit(on) { setOpt("split", on); el.classList.toggle("split-on", on); }
  const setHome = ids => { try { localStorage.setItem(homeKey(), JSON.stringify(ids)); } catch (e) {} applyHome(); };
  function applyHome(q) {
    if (!el) return;
    q = (q ?? (el.querySelector("#phFind") || {}).value ?? "").trim().toLowerCase();
    const mine = homeApps(), gn = guest(), gb = el.querySelector("#phGuest"); el.classList.toggle("guest", !!gn); gb.hidden = !gn || !!q; if (gn) gb.firstElementChild.textContent = `Hi ${gn}. You're playing as a guest.`;
    el.querySelectorAll(".home .grid .app:not(.addapp)").forEach(b => {
      const a = APPS[+b.dataset.i], k = mine.indexOf(a.id);
      // searching shows every app that matches, even ones not on your home screen
      b.hidden = a.id === "split" || hid(a) || (q ? !a.name.toLowerCase().includes(q) : k < 0);
      b.style.order = q ? 0 : k;
    });
    const add = el.querySelector("#phAdd"); add.hidden = !!q; add.style.order = 999;
    let extra = 0; el.querySelectorAll(".myapp").forEach(b => { extra++; b.hidden = !!q && !b.textContent.toLowerCase().includes(q); });
    el.querySelector("#phEmpty").hidden = !!q || mine.filter(id => !hid(APPS.find(a => a.id === id))).length + extra > 0;
  }
  // ---------- the apps installed on this phone (only in the DREX Android app: a website isn't allowed to see them) ----------
  const APK = "https://github.com/Ferrelldremian/obsa/releases/download/nearby/DREX-Nearby.apk";
  const Mine = {
    on: / DrexApp\//.test(navigator.userAgent), get: /Android/.test(navigator.userAgent) && !/ DrexApp\//.test(navigator.userAgent),
    ask(q) { try { return this.on ? prompt("drex-apps:" + q) || "" : ""; } catch (e) { return ""; } },
    list() { try { return JSON.parse(this.ask("list") || "[]"); } catch (e) { return []; } },
    // beside: next to DREX in Android's own split screen
    open(a, beside) { if (this.ask((beside ? "side:" : "open:") + a.p) !== "ok") toast(`${esc(a.n)} didn't open. It may have been removed.`); },
    home: () => { const v = opt("phoneapps", []); return Array.isArray(v) ? v : []; },
  };
  function drawMine() {
    const g = el.querySelector(".home .grid"); g.querySelectorAll(".myapp").forEach(b => b.remove()); if (!Mine.on) return;
    const want = Mine.home(); if (!want.length) return;
    const all = Mine.list(); want.map(p => all.find(a => a.p === p)).filter(Boolean).forEach(a => {
      const b = document.createElement("button"); b.className = "app addapp myapp"; b.setAttribute("aria-label", a.n); b.style.order = 998;
      b.innerHTML = `<span class="tile"><img src="${esc(a.i)}" alt=""></span><span class="lb">${esc(a.n)}</span>`;
      b.onclick = () => { beep(660, .08, "triangle"); Mine.open(a, false); }; g.appendChild(b);
    });
    applyHome();
  }
  const STORE = [["Every day", ["plan", "money", "tools"]], ["Friends", ["drex", "msg", "contacts", "cam", "maps", "radio"]], ["Learn and build", ["beats", "igcse", "web", "blue"]], ["Play", ["arcade", "wolfx", "roblox", "goal"]], ["Your phone", ["titan", "gear", "desk", "control", "dash", "office", "mod"]]];
  function appStore(same) {
    const mine = homeApps();
    const row = a => `<button class="storeapp ${mine.includes(a.id) ? "on" : ""}" data-id="${a.id}"><span class="tile" style="${tint(a)}">${ICONS[a.id]}</span><b>${esc(a.name)}</b><i>${mine.includes(a.id) ? "On home ✓" : "Add"}</i></button>`;
    const s = screen("Add apps", `<p class="storenote">Tap an app to put it on your home screen, or tap again to take it off. New apps go at the end.</p>
      <div class="storebtns"><button class="pill" id="stAll">ADD ALL</button><button class="pill sec" id="stNone">CLEAR</button></div>
      ${STORE.map(([n, ids]) => { const l = ids.map(id => APPS.find(a => a.id === id)).filter(a => a && !hid(a)); return l.length ? `<h3 class="storeh">${n}</h3><div class="storelist">${l.map(row).join("")}</div>` : ""; }).join("")}${Mine.on ? `<h3 class="storeh">On this phone</h3><div class="storelist" id="stMine"></div>` : Mine.get ? `<h3 class="storeh">On this phone</h3><p class="storenote">To add apps you've already downloaded, use DREX's Android app.</p><div class="storebtns"><a class="pill" href="${APK}">GET THE ANDROID APP</a></div>` : ""}`, "store", same, () => appStore(true));
    if (Mine.on) { const all = Mine.list(), box = s.querySelector("#stMine");
      box.innerHTML = all.map((a, i) => { const on = Mine.home().includes(a.p); return `<button class="storeapp mineapp ${on ? "on" : ""}" data-k="${i}"><span class="tile"><img src="${esc(a.i)}" alt="" loading="lazy"></span><b>${esc(a.n)}</b><i>${on ? "On home ✓" : "Add"}</i></button>`; }).join("") || `<p class="storenote">Couldn't read this phone's apps. Close DREX and open it again.</p>`;
      box.querySelectorAll(".mineapp").forEach(b => b.onclick = () => { const p = all[+b.dataset.k].p, list = Mine.home(), k = list.indexOf(p); if (k < 0) list.push(p); else list.splice(k, 1);
        setOpt("phoneapps", list); drawMine(); beep(k < 0 ? 900 : 500, .04); b.classList.toggle("on", k < 0); b.querySelector("i").textContent = k < 0 ? "On home ✓" : "Add"; }); }
    s.querySelectorAll(".storeapp:not(.mineapp)").forEach(b => b.onclick = () => {
      const id = b.dataset.id, list = homeApps(), k = list.indexOf(id);
      if (k < 0) list.push(id); else list.splice(k, 1);
      setHome(list); beep(k < 0 ? 900 : 500, .04);
      b.classList.toggle("on", k < 0); b.querySelector("i").textContent = k < 0 ? "On home ✓" : "Add";
    });
    s.querySelector("#stAll").onclick = () => { setHome(APPS.filter(a => a.id !== "split").map(a => a.id)); appStore(true); };
    s.querySelector("#stNone").onclick = () => { if (confirm("Take every app off your home screen?")) { setHome([]); appStore(true); } };
  }
  // how many missions are ready to claim (checked every 2 minutes)
  let qbAt = 0, qbN = 0;
  function questBadge() {
    el.querySelector("#phBd-goal").textContent = qbN ? qbN : "";
    if (typeof Cloud === "undefined" || !Cloud.sb || !Cloud.user || Date.now() - qbAt < 120000) return; qbAt = Date.now();
    Promise.all([Cloud.sb.rpc("quest_state"), Cloud.sb.rpc("ach_state")]).then(([q, a]) => { qbN = [...(q.data || []), ...(a.data || [])].filter(x => !x.claimed && +x.have >= +x.goal).length; }, () => {});
  }
  function tick() {
    const d = new Date(), t = d.toLocaleTimeString([], { hour: opt("h12", false) ? "numeric" : "2-digit", minute: "2-digit", hour12: opt("h12", false) }).replace(/\s?[AP]M$/i, "");
    el.querySelector("#phClock").textContent = t; el.querySelector("#phTClock").textContent = t; el.querySelector("#phBig").textContent = t;
    el.querySelector("#phDay").textContent = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
    const dm = (typeof Cloud !== "undefined" && Cloud.unread) || 0;
    el.querySelector("#phBd-msg").textContent = dm ? dm : "";
    const on = (typeof Live !== "undefined") ? Live.online.size : 0, cb = el.querySelector("#phBd-contacts"); cb.textContent = on ? on : ""; cb.classList.toggle("live", !!on);
    questBadge();
    const isAdm = boss(); el.querySelectorAll(".home .grid .app:not(.addapp)").forEach(b => { const id = (APPS[+b.dataset.i] || {}).id; if (MINE.includes(id)) b.classList.toggle("adm-off", !isAdm); });
    if (tick.boss !== isAdm) { tick.boss = isAdm;
      if (isAdm && !PANE) for (const id of ["desk", "control", "dash", "office", "igcse", "blue", "plan", "money", "tools", "beats"]) if (!opt(id + "-added", false)) { setOpt(id + "-added", true); if (homeApps().length && !homeApps().includes(id)) setHome([...homeApps(), id]); }   // they put themselves on the owner's home screen once
      applyHome(); }
    streak();
  }
  // ---------- daily streak: the first time the phone opens each day ----------
  async function streak() {
    const call = () => document.querySelector(".ttcall, .ttbar"); if (call()) return;   // never on top of a call from Titan: it comes back afterwards
    if (PANE || !Cloud.user || typeof CC === "undefined" || streak.busy) return;
    const k = "drex-streak-shown", d = new Date().toDateString(); if (localStorage.getItem(k) === d + Cloud.user.id) return;
    streak.busy = true;
    try { const r = await CC.checkin(); if (r && !r.already) { localStorage.setItem(k, d + Cloud.user.id); while (call()) await new Promise(q => setTimeout(q, 1000)); showStreak(r); } else if (r) localStorage.setItem(k, d + Cloud.user.id); } finally { streak.busy = false; }
  }
  function showStreak(r) {
    const n = r.streak || 1, pay = r.pay || 500 * Math.min(n, 7);
    const box = document.createElement("div"); box.className = "phstreak";
    box.innerHTML = `<div class="in"><div class="fl">🔥</div><b>${n}-day streak</b><p>+${pay.toLocaleString()} CC for coming back${n < 7 ? `. Tomorrow pays ${(500 * Math.min(n + 1, 7)).toLocaleString()} CC.` : "."}</p>
      <div class="days">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i class="${i <= Math.min(n, 7) ? "on" : ""}">${i}</i>`).join("")}</div><button id="phStkGo">See today's missions</button><button class="alt" id="phStkX">Nice</button></div>`;
    el.querySelector(".screen").appendChild(box); beep(1200, .08);
    box.querySelector("#phStkX").onclick = () => box.remove();
    box.querySelector("#phStkGo").onclick = () => { box.remove(); const a = APPS.find(x => x.id === "goal"); appColors(a); a.go(); };
  }
  function theme(i) { const t = THEMES[i] || THEMES[0]; el.style.setProperty("--home", t[1]); }
  function appColors(a) { el.style.setProperty("--ph", a.sc[0]); el.style.setProperty("--ph2", a.sc[1]); el.style.setProperty("--ac", a.c); }
  // the phone's look: Tank Team, GTA VI or GTA V. Pages opened inside the phone read the same setting.
  function skin(k) {
    if (!SKINS.some(x => x[0] === k)) k = "tank";
    SKINS.forEach(([x]) => { el.classList.toggle("skin-" + x, x === k); document.documentElement.classList.toggle("phone-" + x, x === k); });
    const dx = opt("dxlook", "match") === "normal" ? "normal" : k;
    ["normal", "tank", "gta6", "gta5"].forEach(x => document.documentElement.classList.toggle("dx-" + x, x === dx));
    el.classList.toggle("dx-normal", dx === "normal");
    el.querySelector("#phFind").placeholder = k === "gta6" ? "Search" : "SEARCH";
    el.querySelectorAll("#phScr iframe").forEach(f => { try { f.contentWindow.postMessage({ drexSkin: k }, location.origin); } catch (e) {} });
  }
  function title(t) { el.querySelector("#phTitle").textContent = t; }
  function highlight(i) {
    sel = i; el.querySelectorAll(".app").forEach(b => b.classList.toggle("sel", +b.dataset.i === i));
    if (!el.classList.contains("inapp")) title("DREX"); beep(1200, .03);
  }
  function openApp(i) { if (hid(APPS[i])) return; highlight(i); beep(660, .08, "triangle"); appColors(APPS[i]); setTimeout(() => APPS[i].go(), 90); }

  // ---------- screens inside the phone ----------
  let cleanup = null;
  function leave() { if (cleanup) { const c = cleanup; cleanup = null; try { c(); } catch (e) {} } }
  // screens you can go Back to: each one remembers how to redraw itself
  const stack = [];
  function screen(name, html, cls = "", same, re) {
    leave();
    const s = el.querySelector("#phScr"); s.className = "scr " + cls; s.innerHTML = html; s.scrollTop = 0;
    el.classList.add("inapp", "full"); el.classList.toggle("fullframe", cls.includes("frame")); title(name); status(name === "Werewolf X" ? "Playing Werewolf X" : cls.includes("frame") ? "In " + name : "Browsing " + name);
    if (!same) { depth++; if (!PANE) history.pushState({ drexPhone: depth }, ""); stack.push(re || null); }
    return s;
  }
  // tell the server what you're doing (the owner sees it in Admin)
  let stNow = "", stAt = 0;
  // other people only see the game's name, never which other app you're in, and nothing at all if it's turned off in Settings
  function share() { if (PANE || typeof Live === "undefined" || !Live.setDoing) return; const m = /^(?:In|Playing) (.+)$/.exec(stNow), n = m && m[1];
    Live.setDoing(!opt("showdoing", true) ? "" : document.hidden ? "Away" : n === "Maps" || n === "Place Map" ? "On the map" : n && (/^Werewolf|^Skin Duel|^Card Flip|^Gap Runner/.test(n) || [GAMES, GROUP, DUOS, CARDS, OG].some(a => a.some(g => g.name === n))) ? "Playing " + n : ""); }
  document.addEventListener("visibilitychange", share);
  function status(t, force) { stNow = t || stNow; share(); if (PANE || typeof Cloud === "undefined" || !Cloud.sb || !Cloud.user) return; if (!force && Date.now() - stAt < 4000) return; stAt = Date.now(); Cloud.sb.rpc("set_status", { s: stNow }).then(() => {}, () => {}); }
  setInterval(() => status(document.hidden ? "Away" : stNow || "On the home screen", true), 60000);
  function home() {
    status("On the home screen");
    leave(); stack.length = 0;
    const s = el.querySelector("#phScr"); s.innerHTML = ""; s.className = "scr";   // the last app's screen mustn't take up space on the home screen
    el.classList.remove("inapp", "full", "fullframe"); highlight(-1); title("DREX");
    try { vstate.key = null; } catch (e) {}   // Hashtag locks again whenever you leave it
  }
  // the wrappers match a Split Screen window, so an open game can be split without moving its iframe (moving it would restart the game)
  let framed = null;
  function frame(name, src) {
    screen(name, `<div class="spwrap"><div class="spg"><section class="spane"><div class="spb"><iframe src="${src}" title="${name}" allow="autoplay; fullscreen; camera; microphone"></iframe></div></section></div></div>`, PANE ? "frame" : "frame can-split");
    framed = { n: name, src, c: (APPS.find(a => a.name === name) || CARDS.concat(GAMES, GROUP, DUOS, CASINO, OG).find(g => g.name === name) || {}).c };
    // the game overlay (overlay.js): only on games, not on apps like the planner
    if (PANE || typeof Over === "undefined") return; const g = CARDS.concat(GAMES, GROUP, DUOS, CASINO, OG).find(g => g.name === name) || (APPS.some(a => a.name === name) ? null : { name });
    if (g) { Over.enter(g, el.querySelector("#phScr iframe")); const c0 = cleanup; cleanup = () => { c0 && c0(); Over.leave(); }; }
  }
  function splitThis() {
    const s = el.querySelector("#phScr"); if (!framed || !s.classList.contains("can-split")) return;
    beep(820, .05); Split.open(false, { d: framed, box: s.querySelector(".spg"), pane: s.querySelector(".spane") });
  }
  // Werewolf M: everything for the Werewolf cards in one app. Forge on the left, Werewolf X and Customize in the middle, Black Market on the right.
  function wolfM(start = "wolfx.html") {
    const tabs = guest() ? [["wolfx.html", "Werewolf X", "🐺"], ["werewolf.html", "Classic", "🌕"]] : [["web/forge.html", "Forge", "🔨"], ["games/cases.html", "Cases", "📦"], ["games/custom.html", "Customize", "🎨"], ["wolfx.html", "Werewolf X", "🐺"], ["werewolf.html", "Classic", "🌕"], ["https://obsa.wuaze.com/werewolf/", "Online", "🌐"], ["web/black-market.html", "Black Market", "🕶️"], ["web/pelt-market.html", "Market", "🏷️"], ["web/trade-post.html", "Trade", "🤝"], ["games/flip.html", "Card Flip", "🃏"], ["games/duel.html", "Skin Duel", "⚔️"]];
    const s = screen("Werewolf", `<div class="wmbar">${tabs.map(([src, n, e]) => `<button data-src="${src}" class="${src === start ? "on" : ""}"><i>${e}</i>${n}</button>`).join("")}</div><iframe src="${start}" title="Werewolf" allow="autoplay; fullscreen; camera; microphone"></iframe>`, "frame wm");
    s.querySelectorAll(".wmbar button").forEach(b => b.onclick = () => {
      if (b.classList.contains("on")) return; beep && beep(520);
      s.querySelectorAll(".wmbar button").forEach(x => x.classList.toggle("on", x === b));
      s.querySelector("iframe").src = b.dataset.src; b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); status(/wolf/.test(b.dataset.src) ? "Playing Werewolf" : "In " + b.textContent.trim()); });
    const on = s.querySelector(".wmbar button.on"); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
  }
  // the multiplayer Werewolf game lives on the old site; some browsers block it inside the phone, so offer a full-screen link too
  function wolfOnline() {
    const url = "https://obsa.wuaze.com/werewolf/";
    screen("Wolf Online", `<a class="openfull" href="${url}" target="_blank" rel="noopener">Open full screen ↗</a><iframe src="${url}" title="Werewolf online" allow="autoplay; fullscreen; clipboard-write"></iframe>`, "frame wolfnet");
  }
  // ---------- shared bits for the Tank Team style screens ----------
  const tabsHTML = (label) => `<div class="tabs"><button class="arr" data-d="-1" aria-label="Previous">‹</button><b>${esc(label)}</b><button class="arr" data-d="1" aria-label="Next">›</button></div>`;
  const avTile = (u, cls = "") => `<span class="avt ${cls}" style="${u.pic ? `background-image:url(${u.pic})` : ""}">${u.pic ? "" : esc((u.username || u.n || "?").slice(0, 2).toUpperCase())}</span>`;
  const LOCK = '<svg class="lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  async function people() {
    const out = new Map();
    if (typeof Live !== "undefined") Live.online.forEach(u => out.set(u.id, Object.assign({}, u)));
    if (!Cloud.user) return out;
    try {
      // everyone on DREX is a contact: you can text or call anyone
      const ask = c => Cloud.sb.from("profiles").select("id, username, name, avatar_path" + c).neq("id", Cloud.user.id).order("username").limit(300); let { data, error } = await ask(", status, last_seen"); if (error) ({ data } = await ask(""));   // before the 013 update there's no status
      const rows = (data || []).filter(Boolean);
      const urls = await Cloud.urlsFor(rows.map(r => r.avatar_path));
      rows.forEach(r => out.set(r.id, Object.assign({}, out.get(r.id) || {}, { id: r.id, username: r.username, name: r.name, status: r.status, last_seen: r.last_seen, pic: urls[r.avatar_path] || (out.get(r.id) || {}).pic || "" })));
    } catch (e) {}
    (Cloud.threads || []).forEach(t => { if (!out.has(t.user.id)) out.set(t.user.id, t.user); });
    return out;
  }
  const isOn = id => typeof Live !== "undefined" && Live.isOnline(id);

  const CT_TABS = ["Everyone", "Online"], seenAgo = t => { if (!t) return "OFFLINE"; const m = (Date.now() - new Date(t)) / 6e4; return m < 60 ? Math.max(1, Math.round(m)) + "M AGO" : m < 2880 ? Math.round(m / 60) + "H AGO" : Math.round(m / 1440) + "D AGO"; };
  async function contacts(same, tab) {
    tab = tab ?? contacts.tab ?? 0; contacts.tab = tab;
    const s = screen("Contacts", `${tabsHTML(CT_TABS[tab])}<div class="tiles" id="phTiles"><div class="note">Loading…</div></div><label class="srch"><input id="phCtQ" placeholder="SEARCH" autocomplete="off"></label>`, "contacts tt", same, () => contacts(true));
    s.querySelectorAll(".tabs .arr").forEach(b => b.onclick = () => { beep(900, .03); contacts(true, (tab + +b.dataset.d + CT_TABS.length) % CT_TABS.length); });
    const box = s.querySelector("#phTiles");
    let list = [];
    if (!Cloud.user) { box.innerHTML = `<div class="note big">Log in to see who's online, call them and send messages.</div><button class="pill" id="phLogin">LOG IN</button>`; box.querySelector("#phLogin").onclick = () => toDrex(null, () => Cloud.openAuth("login")); return; }
    else { const all = [...(await people()).values()]; list = (tab === 1 ? all.filter(u => isOn(u.id)) : all).sort((a, b) => isOn(b.id) - isOn(a.id) || (b.last_seen || "").localeCompare(a.last_seen || "") || (a.username || "").localeCompare(b.username || "")); }
    if (!el.querySelector("#phTiles")) return;
    contacts.list = list;
    const draw = q => {
      const shown = list.filter(u => !q || ((u.name || u.n || "") + " " + (u.username || "")).toLowerCase().includes(q));
      box.innerHTML = shown.length ? shown.map((u, i) => { const on = u.bot ? false : isOn(u.id);
        return `<button class="ctile ${u.bot ? "bot" : on ? "on" : "off"}" data-k="${list.indexOf(u)}">${avTile(u)}<b>${esc(u.name || u.n || u.username)}</b>${u.bot ? '<em class="tag">BOT</em>' : `<em class="tag ${on ? "live" : ""}">${on ? esc((u.status || "ONLINE").toUpperCase()) : seenAgo(u.last_seen)}</em>`}</button>`; }).join("")
        : `<div class="note big">${tab === 1 ? "Nobody's online right now. Message them anyway, they'll see it later." : q ? "No one by that name." : "Nobody else has joined DREX yet."}</div>${tab !== 2 && !q ? `<button class="pill" id="phFindP">FIND PEOPLE</button>` : ""}`;
      box.querySelectorAll(".ctile").forEach(t => t.onclick = () => { beep(700, .04); const u = list[+t.dataset.k]; contactCard(u.bot ? { bot: u.bot } : { user: u }); });
      const fp = box.querySelector("#phFindP"); if (fp) fp.onclick = () => toDrex("explore", () => { const q = document.getElementById("q"); q && q.focus(); });
    };
    s.querySelector("#phCtQ").oninput = e => draw(e.target.value.trim().toLowerCase());
    draw("");
  }
  function contactCard({ bot, user }, same) {
    const name = bot ? bot.n : user.name || user.username, pic = bot ? `avatars/${bot.h}.jpg` : user.pic, on = user && isOn(user.id);
    const s = screen(name, `<div class="card"><div class="bigav ${bot ? "bot" : on ? "on" : "off"}" style="${pic ? `background-image:url(${pic})` : ""}">${pic ? "" : esc((user.username || "?").slice(0, 2).toUpperCase())}</div>
      <h2>${esc(name)}</h2><p>${bot ? `${esc(bot.roleName)} · scripted character` : "@" + esc(user.username)}</p>
      ${user ? `<p class="st ${on ? "on" : ""}">${on ? "● " + esc(((Live.online.get(user.id) || {}).doing || "Online").toUpperCase()) : "● OFFLINE"}</p>` : ""}
      <div class="btns"><button id="phCall" class="g">CALL</button><button id="phText" class="g">MESSAGE</button><button id="phProf">PROFILE</button></div></div>`, "tt", same, () => contactCard({ bot, user }, true));
    const cb = s.querySelector("#phCall"), tb = s.querySelector("#phText"), pb = s.querySelector("#phProf");
    if (bot) {
      // bots aren't on the DREX app: their "profile" is their DrexNet site, and you can't text them
      tb.textContent = "WEBSITE"; tb.onclick = () => frame(bot.n, `web/${bot.site}.html`); pb.hidden = true;
      cb.onclick = () => call(name, pic, true);
    } else {
      if (!on) cb.title = "They're offline: they'll get a notification and can answer when they open DREX";
      cb.onclick = () => Live.callUser(user);
      pb.insertAdjacentHTML("beforebegin", `<button id="phVid" class="g">VIDEO</button><button id="phGame" class="g">SEND A GAME</button>`);
      s.querySelector("#phGame").onclick = () => giveGame(user);
      s.querySelector("#phVid").onclick = () => Live.callUser(user, { video: true });
      tb.onclick = () => chat(user);
      pb.onclick = () => toDrex(null, () => Cloud.openProfile(user.id));
    }
  }

  // ---------- messages: chats, requests and groups live in the phone ----------
  // A chat from someone you haven't talked to (and don't follow) lands in Requests until you accept or reply.
  const MS_TABS = ["Chats", "Requests", "Groups", "Online"];
  const REACTS = ["❤️", "😂", "😮", "😢", "🔥", "👍"];
  let accepted = new Set(), following = new Set(), blocked = new Set(), extrasLoaded = 0;
  const dismissed = () => new Set(opt("dismissed", []));
  async function loadExtras(force) {
    if (!Cloud.user || (!force && Date.now() - extrasLoaded < 20000)) return;
    extrasLoaded = Date.now();
    const me = Cloud.user.id;
    const [a, f, b] = await Promise.all([
      Cloud.sb.from("chat_accepts").select("other").eq("owner", me).then(r => r, () => ({})),
      Cloud.sb.from("follows").select("followee").eq("follower", me).eq("status", "accepted").then(r => r, () => ({})),
      Cloud.sb.from("blocks").select("blocked").eq("blocker", me).then(r => r, () => ({})),
    ]);
    accepted = new Set((a.data || []).map(x => x.other).concat(opt("accepted", [])));
    following = new Set((f.data || []).map(x => x.followee));
    blocked = new Set((b.data || []).map(x => x.blocked));
  }
  const isRequest = t => t.last && !accepted.has(t.user.id) && !following.has(t.user.id) && !t.iSent;
  async function accept(uid) {
    accepted.add(uid); setOpt("accepted", [...new Set(opt("accepted", []).concat(uid))]);
    try { await Cloud.sb.from("chat_accepts").upsert({ other: uid }); } catch (e) {}
  }
  async function myGroups() {
    if (!Cloud.user) return [];
    const { data: mem, error } = await Cloud.sb.from("group_members").select("group_id, last_read").eq("user_id", Cloud.user.id);
    if (error || !mem || !mem.length) return [];
    const ids = mem.map(m => m.group_id);
    const [{ data: gs }, { data: last }] = await Promise.all([
      Cloud.sb.from("groups").select("id, name").in("id", ids),
      Cloud.sb.from("group_messages").select("group_id, sender, body, created_at").in("group_id", ids).order("created_at", { ascending: false }).limit(200),
    ]);
    return (gs || []).map(g => { const lr = mem.find(m => m.group_id === g.id).last_read, msgs = (last || []).filter(m => m.group_id === g.id);
      return { g, last: msgs[0], unread: msgs.filter(m => m.sender !== Cloud.user.id && new Date(m.created_at) > new Date(lr)).length }; })
      .sort((a, b) => new Date(b.last ? b.last.created_at : 0) - new Date(a.last ? a.last.created_at : 0));
  }
  const grpAv = g => `<span class="avt grp">${esc(g.name.slice(0, 1).toUpperCase())}</span>`;

  async function messages(same, tab) {
    if (msgMode() === "wa") return waMessages(same);
    tab = tab ?? messages.tab ?? 0; messages.tab = tab;
    const s = screen("Messages", `${modeBar("drex")}${tabsHTML(MS_TABS[tab])}<div class="mlist" id="phML"><div class="note">Loading…</div></div><div class="srch row2"><input id="phMsQ" placeholder="SEARCH" autocomplete="off"><button class="plus" id="phNew" aria-label="New">+</button></div>`, "msgs tt", same, () => messages(true));
    s.querySelectorAll(".tabs .arr").forEach(b => b.onclick = () => { beep(900, .03); messages(true, (tab + +b.dataset.d + MS_TABS.length) % MS_TABS.length); });
    bindMode(s);
    const box = s.querySelector("#phML");
    if (!Cloud.user) { box.innerHTML = `<div class="note big">Log in to DREX to send and get messages.</div><button class="pill" id="phLogin">LOG IN</button>`; box.querySelector("#phLogin").onclick = () => toDrex(null, () => Cloud.openAuth("login")); s.querySelector("#phNew").hidden = true; return; }
    s.querySelector("#phNew").onclick = () => { beep(800, .04); tab === 2 ? newGroup() : newMessage(); };
    let rows = [];
    try {
      await loadExtras();
      if (tab === 0 || tab === 1) {
        await Cloud.loadThreads();
        const gone = dismissed();
        const ts = Cloud.threads.filter(t => !blocked.has(t.user.id));
        rows = (tab === 0 ? ts.filter(t => !isRequest(t)) : ts.filter(t => isRequest(t) && !gone.has(t.user.id))).map(t => ({ u: t.user, last: t.last, unread: t.unread }));
        const reqs = ts.filter(t => isRequest(t) && !gone.has(t.user.id)).length;
        if (tab === 0 && reqs) box.dataset.reqs = reqs;
      } else if (tab === 2) rows = (await myGroups()).map(x => ({ g: x.g, last: x.last, unread: x.unread }));
      else rows = [...(await people()).values()].filter(u => isOn(u.id) && !blocked.has(u.id)).map(u => ({ u }));
    } catch (e) { rows = []; }
    if (!el.querySelector("#phML")) return;
    const draw = q => {
      const shown = rows.filter(r => !q || (r.g ? r.g.name : (r.u.name || "") + " " + r.u.username).toLowerCase().includes(q));
      const reqBar = tab === 0 && box.dataset.reqs ? `<button class="reqbar" id="phReq">📨 ${box.dataset.reqs} message request${box.dataset.reqs > 1 ? "s" : ""}</button>` : "";
      box.innerHTML = reqBar + (shown.length ? shown.map((r, i) => {
        const lastBody = r.last ? (r.last.sender === Cloud.user.id ? "You: " : "") + esc(plain(r.last.body)) : r.g ? "New group" : "Tap to say hi";
        const t = r.last ? ago(new Date(r.last.created_at).getTime()) : "";
        return `<button class="mrow ${r.unread ? "unread" : ""}" data-k="${rows.indexOf(r)}">${r.g ? grpAv(r.g) : avTile(r.u, isOn(r.u.id) ? "on" : "")}<span class="mt"><b>${esc(r.g ? r.g.name : r.u.name || r.u.username)}</b><small>${lastBody}</small></span><span class="mr">${t ? `<i>${t}</i>` : ""}${r.unread ? `<em>${r.unread}</em>` : ""}</span></button>`; }).join("")
        : `<div class="note big">${["No messages yet. Tap + to start one.", "No message requests. When someone new messages you, it shows up here first.", "No groups yet. Tap + to make one.", "Nobody's online right now."][tab]}</div>`);
      box.querySelectorAll(".mrow").forEach(b => b.onclick = () => { beep(700, .04); const r = rows[+b.dataset.k]; r.g ? groupChat(r.g) : chat(r.u); });
      const rq = box.querySelector("#phReq"); if (rq) rq.onclick = () => messages(true, 1);
    };
    s.querySelector("#phMsQ").oninput = e => draw(e.target.value.trim().toLowerCase());
    draw("");
  }
  // ---------- WhatsApp mode: your own contact list, chats open in the real WhatsApp ----------
  const msgMode = () => { try { return localStorage.getItem("drex-msg-mode") || "drex"; } catch (e) { return "drex"; } };
  const modeBar = m => `<div class="msmode"><button data-m="drex" class="${m === "drex" ? "on" : ""}">DREX</button><button data-m="wa" class="${m === "wa" ? "on" : ""}">WhatsApp</button></div>`;
  function bindMode(s) {
    s.querySelectorAll(".msmode button").forEach(b => b.onclick = () => {
      if (b.classList.contains("on")) return;
      beep(880, .04); try { localStorage.setItem("drex-msg-mode", b.dataset.m); } catch (e) {}
      messages(true);
    });
  }
  const WAK = "drex-wa-contacts";
  const waAll = () => { try { return JSON.parse(localStorage.getItem(WAK)) || []; } catch (e) { return []; } };
  const waSave = list => { try { localStorage.setItem(WAK, JSON.stringify(list)); } catch (e) { toast("Couldn't save on this device."); } };
  const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  // numbers starting with 0 are taken as Malaysian (+60)
  const waNum = v => { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("00")) d = d.slice(2); else if (d.startsWith("0")) d = "60" + d.slice(1); return d.length >= 8 && d.length <= 15 ? d : ""; };
  const waPretty = d => { if (d.startsWith("60")) { const r = d.slice(2); return `+60 ${r.slice(0, 2)}-${r.slice(2, -4)} ${r.slice(-4)}`; } return "+" + d; };
  const waGo = (num, text) => window.open(num ? `https://wa.me/${num}${text ? "?text=" + encodeURIComponent(text) : ""}` : (isMobile() ? "whatsapp://" : "https://web.whatsapp.com/"), "_blank", "noopener");
  const waAv = c => `<span class="avt wa" style="--h:${[...c.name].reduce((h, ch) => h + ch.charCodeAt(0), 0) % 360}">${esc(c.name.trim().slice(0, 1).toUpperCase() || "?")}</span>`;
  function waMessages(same) {
    const s = screen("Messages", `${modeBar("wa")}<button class="waopen" id="waOpen">Open WhatsApp</button><div class="mlist" id="waL"></div><div class="srch row2"><input id="waQ" placeholder="SEARCH" autocomplete="off"><button class="plus" id="waNew" aria-label="Add a contact">+</button></div>`, "msgs tt wa", same, () => waMessages(true));
    bindMode(s);
    s.querySelector("#waOpen").onclick = () => { beep(700, .04); waGo(); };
    s.querySelector("#waNew").onclick = () => { beep(800, .04); waEdit(); };
    const box = s.querySelector("#waL"), list = waAll().sort((a, b) => (b.at || 0) - (a.at || 0));
    const draw = q => {
      const shown = list.filter(c => !q || (c.name + " " + c.num).toLowerCase().includes(q));
      box.innerHTML = shown.length ? shown.map(c => {
        const last = c.sent && c.sent.length ? c.sent[c.sent.length - 1] : null;
        return `<button class="mrow" data-id="${c.id}">${waAv(c)}<span class="mt"><b>${esc(c.name)}</b><small>${last ? "You: " + esc(last.t) : waPretty(c.num)}</small></span><span class="mr">${last ? `<i>${ago(last.at)}</i>` : ""}</span></button>`; }).join("")
        : `<div class="note big">${list.length ? "Nobody matches that." : "Add the people you WhatsApp with. Tap + and type their name and number. They're only saved on this device."}</div>`;
      box.querySelectorAll(".mrow").forEach(b => b.onclick = () => { beep(700, .04); waChat(list.find(c => c.id === b.dataset.id)); });
    };
    s.querySelector("#waQ").oninput = e => draw(e.target.value.trim().toLowerCase());
    draw("");
  }
  function waEdit(c) {
    const s = screen(c ? "Edit contact" : "New contact", `<form class="waform" id="waF">
      <label>Name<input id="waN" maxlength="40" autocomplete="off" value="${c ? esc(c.name) : ""}" required></label>
      <label>WhatsApp number<input id="waP" type="tel" inputmode="tel" maxlength="20" autocomplete="off" placeholder="012-345 6789 or +44 7700 900123" value="${c ? "+" + c.num : ""}" required></label>
      <small>Numbers starting with 0 are treated as Malaysian. For other countries, start with + and the country code.</small>
      <button class="pill" type="submit">SAVE</button>${c ? `<button class="pill del" type="button" id="waDel">DELETE</button>` : ""}</form>`, "msgs tt wa", false, null);
    s.querySelector("#waF").onsubmit = e => {
      e.preventDefault();
      const name = s.querySelector("#waN").value.trim(), num = waNum(s.querySelector("#waP").value);
      if (!name) return toast("Type a name.");
      if (!num) return toast("That number doesn't look right.");
      const list = waAll();
      if (c) Object.assign(list.find(x => x.id === c.id) || {}, { name, num });
      else list.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, num, at: Date.now(), sent: [] });
      waSave(list); beep(900, .05); toast("Saved"); back();
    };
    const d = s.querySelector("#waDel");
    if (d) d.onclick = () => { if (!confirm(`Delete ${c.name} from this list? Nothing changes in WhatsApp.`)) return; waSave(waAll().filter(x => x.id !== c.id)); back(); setTimeout(() => back(), 80); };
  }
  function waChat(c, same) {
    c = waAll().find(x => x.id === c.id) || c;
    const s = screen(c.name, `<div class="wahead">${waAv(c)}<span><b>${esc(c.name)}</b><small>${waPretty(c.num)}</small></span><button class="waedit" id="waEd" aria-label="Edit">✎</button></div>
      <div class="bubbles" id="waB">${(c.sent || []).map(m => `<div class="bub me"><span>${esc(m.t)}</span><i>${ago(m.at)}</i></div>`).join("") || `<div class="note">Type a message and tap send. WhatsApp opens with it ready, and you send it there.</div>`}</div>
      <button class="waopen sm" id="waOpenC">Open chat in WhatsApp</button>
      <form class="srch row2 send" id="waS"><input id="waM" placeholder="TYPE A MESSAGE" autocomplete="off" maxlength="1000"><button class="plus go" aria-label="Send in WhatsApp">➤</button></form>`, "chat tt wa", same, () => waChat(c, true));
    const b = s.querySelector("#waB"); b.scrollTop = b.scrollHeight;
    s.querySelector("#waEd").onclick = () => waEdit(c);
    s.querySelector("#waOpenC").onclick = () => { beep(700, .04); waGo(c.num); };
    s.querySelector("#waS").onsubmit = e => {
      e.preventDefault();
      const t = s.querySelector("#waM").value.trim(); if (!t) return;
      waGo(c.num, t);
      const list = waAll(), me = list.find(x => x.id === c.id);
      if (me) { me.sent = [...(me.sent || []), { t, at: Date.now() }].slice(-30); me.at = Date.now(); waSave(list); }
      beep(900, .05); waChat(c, true);
    };
  }
  async function newMessage(same) {
    const s = screen("New message", `<div class="tabs"><b>To:</b></div><div class="mlist" id="phNL"><div class="note">Loading…</div></div><label class="srch"><input id="phNQ" placeholder="SEARCH PEOPLE" autocomplete="off"></label>`, "msgs tt", same, () => newMessage(true));
    const box = s.querySelector("#phNL"); await loadExtras(); const mine = [...(await people()).values()].filter(u => !blocked.has(u.id));
    const draw = list => {
      box.innerHTML = list.length ? list.map((u, i) => `<button class="mrow" data-k="${i}">${avTile(u, isOn(u.id) ? "on" : "")}<span class="mt"><b data-fx="${u.id || ""}">${esc(u.name || u.username)}</b><small>@${esc(u.username)}${isOn(u.id) ? " · online" : ""}</small></span></button>`).join("")
        : `<div class="note big">Type a name to find someone on DREX.</div>`;
      box.querySelectorAll(".mrow").forEach(b => b.onclick = () => { accept(list[+b.dataset.k].id); chat(list[+b.dataset.k]); });
    };
    draw(mine);
    s.querySelector("#phNQ").oninput = e => { const q = e.target.value.trim().toLowerCase(); draw(mine.filter(u => ((u.name || "") + " " + u.username).toLowerCase().includes(q))); };
  }

  // ---------- one chat (a person or a group) ----------
  let chatUser = null, chatGroup = null, gChan = null, typingT = 0;
  function chatShell(title, head, same, re) {
    const s = screen(title, `${head}<div class="bubbles" id="phB"><div class="note">Loading…</div></div><div class="typing" id="phTyp" hidden><i></i><i></i><i></i></div>
      <div class="reqbox" id="phReqBox" hidden></div>
      <form class="srch row2 send" id="phSend"><button type="button" class="plus att" id="phAtt" aria-label="Send a photo">📷</button><input id="phMsg" placeholder="TYPE A MESSAGE" autocomplete="off" maxlength="1000"><button type="button" class="plus mic" id="phMic" aria-label="Record a voice note">🎤</button><button class="plus go" aria-label="Send">➤</button></form>
      <input type="file" id="phFile" accept="image/*,video/*" hidden>`, "chat tt", same, re);
    const inp = s.querySelector("#phMsg"), go = s.querySelector(".plus.go"), mic = s.querySelector("#phMic");
    const sync = () => { const has = !!inp.value.trim(); go.hidden = !has; mic.hidden = has; };
    inp.addEventListener("input", () => { sync(); if (chatUser && Date.now() - typingT > 2500) { typingT = Date.now(); Live.typing && Live.typing(chatUser.id); } });
    sync();
    s.querySelector("#phAtt").onclick = () => s.querySelector("#phFile").click();
    s.querySelector("#phFile").onchange = e => { const f = e.target.files[0]; e.target.value = ""; if (f) sendMedia(f); };
    voiceButton(mic);
    return s;
  }
  async function chat(u, same) {
    if (!Cloud.user) return toDrex(null, () => Cloud.openAuth("login"));
    chatUser = u; chatGroup = null;
    const on = isOn(u.id);
    const s = chatShell(u.name || u.username, `<div class="chd">${avTile(u, on ? "on" : "")}<span><b>${esc(u.name || u.username)}</b><small id="phSub">${on ? "● online" : "offline · they'll see it later"}</small></span>
      <button class="callb" id="phCC" aria-label="Voice call">📞</button><button class="callb" id="phCV" aria-label="Video call">🎥</button><button class="callb more" id="phMore" aria-label="More">⋯</button></div>`, same, () => chat(u, true));
    s.querySelector("#phCC").onclick = () => Live.callUser(u);
    s.querySelector("#phCV").onclick = () => Live.callUser(u, { video: true });
    s.querySelector("#phMore").onclick = () => chatMenu(u);
    s.querySelector("#phSend").onsubmit = async e => {
      e.preventDefault(); const inp = s.querySelector("#phMsg"), text = inp.value.trim(); if (!text) return;
      inp.value = ""; inp.dispatchEvent(new Event("input")); addBubble({ me: true, body: text, t: Date.now(), pending: true }); beep(1000, .04);
      const { error } = await Cloud.sb.from("messages").insert({ recipient: u.id, body: text.slice(0, 1000) });
      if (error) { failBubble(); return; }
      accept(u.id); pushTo(u.id, "msg", text); loadChat(); if (typeof Missions !== "undefined") Missions.track("msg");
    };
    const c0 = cleanup; cleanup = () => { c0 && c0(); chatUser = null; };
    await loadExtras(); await loadChat();
  }
  function failBubble() { toast("Couldn't send. They may have blocked you, or the DREX phone update hasn't been run yet."); const p = el.querySelector("#phB .bub.pending:last-of-type"); if (p) p.classList.add("fail"); }
  function chatMenu(u) {
    const blk = blocked.has(u.id);
    menu([[`🎮 Send a game`, () => giveGame(u)], [`👤 View profile`, () => toDrex(null, () => Cloud.openProfile(u.id))],
      [`🚩 Report @${u.username}`, () => report(u)],
      [blk ? `✅ Unblock @${u.username}` : `⛔ Block @${u.username}`, () => blk ? unblock(u) : block(u)]]);
  }
  function menu(items) {
    const m = document.createElement("div"); m.className = "phmenu";
    m.innerHTML = `<div class="in">${items.map(([t], i) => `<button data-i="${i}">${esc(t)}</button>`).join("")}<button class="x">Cancel</button></div>`;
    el.querySelector(".screen").appendChild(m);
    m.onclick = e => { const b = e.target.closest("button"); if (!b && e.target !== m) return; m.remove(); if (b && b.dataset.i) items[+b.dataset.i][1](); };
  }
  async function report(u) {
    const reason = prompt(`Why are you reporting @${u.username}? (spam, harassment, …)`); if (!reason) return;
    const { error } = await Cloud.sb.from("reports").insert({ user_id: u.id, reason: reason.slice(0, 300) });
    toast(error ? "Couldn't send the report." : "Thanks, the report was sent to the DREX admins.");
  }
  async function block(u) {
    if (!confirm(`Block @${u.username}? They won't be able to message or call you, and you'll stop following each other.`)) return;
    const { error } = await Cloud.sb.from("blocks").insert({ blocked: u.id });
    if (error) return toast("Couldn't block right now.");
    blocked.add(u.id); toast(`@${u.username} is blocked.`); back();
  }
  async function unblock(u) { await Cloud.sb.from("blocks").delete().eq("blocked", u.id); blocked.delete(u.id); toast(`@${u.username} is unblocked.`); chat(u, true); }

  async function groupChat(g, same) {
    if (!Cloud.user) return;
    chatGroup = g; chatUser = null;
    const s = chatShell(g.name, `<div class="chd">${grpAv(g)}<span><b>${esc(g.name)}</b><small id="phSub">Group chat</small></span><button class="callb more" id="phMore" aria-label="Group options">⋯</button></div>`, same, () => groupChat(g, true));
    s.querySelector("#phMore").onclick = () => menu([["🎮 Send a game", () => giveGame({ id: g.id, name: g.name, group: true })], ["👥 Members", () => groupMembers(g)], ["➕ Add people", () => addToGroup(g)], ["✏️ Rename group", () => renameGroup(g)], ["🚪 Leave group", () => leaveGroup(g)]]);
    s.querySelector("#phSend").onsubmit = async e => {
      e.preventDefault(); const inp = s.querySelector("#phMsg"), text = inp.value.trim(); if (!text) return;
      inp.value = ""; inp.dispatchEvent(new Event("input")); addBubble({ me: true, body: text, t: Date.now(), pending: true }); beep(1000, .04);
      const { error } = await Cloud.sb.from("group_messages").insert({ group_id: g.id, body: text.slice(0, 1000) });
      if (error) { failBubble(); return; }
      pushGroup(g, text); loadChat(); if (typeof Missions !== "undefined") Missions.track("msg");
    };
    // live: new group messages
    if (gChan) try { Cloud.sb.removeChannel(gChan); } catch (e) {}
    gChan = Cloud.sb.channel("g-" + g.id).on("postgres_changes", { event: "INSERT", schema: "public", table: "group_messages", filter: `group_id=eq.${g.id}` },
      ({ new: m }) => { if (chatGroup && chatGroup.id === g.id && m.sender !== Cloud.user.id) { loadChat(); beep(1300, .05); } }).subscribe();
    const c0 = cleanup; cleanup = () => { c0 && c0(); chatGroup = null; if (gChan) try { Cloud.sb.removeChannel(gChan); } catch (e) {} gChan = null; };
    await loadChat();
  }
  async function groupMembers(g) {
    const { data } = await Cloud.sb.from("group_members").select("user_id, who:profiles(id, username, name)").eq("group_id", g.id);
    alert(`${g.name}\n\n` + (data || []).map(m => m.who ? `${m.who.name || m.who.username} (@${m.who.username})` : "").join("\n"));
  }
  async function renameGroup(g) {
    const n = (prompt("New group name", g.name) || "").trim().slice(0, 40); if (!n) return;
    const { error } = await Cloud.sb.from("groups").update({ name: n }).eq("id", g.id); if (error) return toast("Couldn't rename it.");
    g.name = n; groupChat(g, true);
  }
  async function leaveGroup(g) {
    if (!confirm(`Leave "${g.name}"?`)) return;
    await Cloud.sb.from("group_members").delete().eq("group_id", g.id).eq("user_id", Cloud.user.id); toast("You left the group."); back();
  }
  async function pickPeople(title, done, skip = new Set(), over, groups = []) {
    const s = over || screen(title, "", "msgs tt"); s.insertAdjacentHTML("beforeend", `<div class="mlist" id="phPL"><div class="note">Loading…</div></div><div class="srch row2"><input id="phPQ" placeholder="SEARCH${groups.length ? "" : " PEOPLE"}" autocomplete="off"><button class="plus go" id="phPOk" aria-label="Done">✓</button></div>`);
    await loadExtras(); const all = [...groups, ...[...(await people()).values()].filter(u => !blocked.has(u.id) && !skip.has(u.id))], picked = new Set();
    const box = s.querySelector("#phPL");
    const draw = q => { const list = all.filter(u => !q || ((u.name || "") + " " + (u.username || "")).toLowerCase().includes(q));
      box.innerHTML = list.length ? list.map(u => `<button class="mrow ${picked.has(u.id) ? "picked" : ""}" data-id="${u.id}">${u.group ? grpAv(u) : avTile(u)}<span class="mt"><b>${esc(u.name || u.username)}</b><small>${u.group ? "Group chat" : "@" + esc(u.username)}</small></span><span class="mr"><em class="tick">${picked.has(u.id) ? "✓" : ""}</em></span></button>`).join("") : `<div class="note big">Nobody to add.</div>`;
      box.querySelectorAll(".mrow").forEach(b => b.onclick = () => { const id = b.dataset.id; picked.has(id) ? picked.delete(id) : picked.add(id); draw(s.querySelector("#phPQ").value.trim().toLowerCase()); }); };
    s.querySelector("#phPQ").oninput = e => draw(e.target.value.trim().toLowerCase());
    s.querySelector("#phPOk").onclick = () => { if (!picked.size) return toast(groups.length ? "Pick a person or a group." : "Pick at least one person."); done(all.filter(u => picked.has(u.id))); };
    draw("");
  }
  function newGroup() {
    pickPeople("New group", async list => {
      const name = (prompt("Group name", list.slice(0, 3).map(u => u.username).join(", ")) || "").trim().slice(0, 40); if (!name) return;
      const { data: g, error } = await Cloud.sb.from("groups").insert({ name }).select().single();
      if (error || !g) return toast("Couldn't make the group. The DREX phone update may not have been run yet.");
      await Cloud.sb.from("group_members").insert([{ group_id: g.id, user_id: Cloud.user.id }, ...list.map(u => ({ group_id: g.id, user_id: u.id }))]);
      await Cloud.sb.from("group_messages").insert({ group_id: g.id, body: `👋 ${Cloud.me.username} made the group` });
      list.forEach(u => pushTo(u.id, "group", `${Cloud.me.username} added you to "${name}"`));
      back(); groupChat(g);
    });
  }
  async function addToGroup(g) {
    const { data } = await Cloud.sb.from("group_members").select("user_id").eq("group_id", g.id);
    pickPeople("Add people", async list => {
      const { error } = await Cloud.sb.from("group_members").insert(list.map(u => ({ group_id: g.id, user_id: u.id })));
      if (error) return toast("Couldn't add them.");
      await Cloud.sb.from("group_messages").insert({ group_id: g.id, body: `➕ ${Cloud.me.username} added ${list.map(u => u.username).join(", ")}` });
      back(); groupChat(g, true);
    }, new Set((data || []).map(m => m.user_id)));
  }

  // ---------- a DREX Code game, sent as its own picture with the game inside (games/code/app.js puts it there) ----------
  const GAME_MSG = /^🎮 Game: ([\p{L}\p{N}_-]{1,24})$/u;
  let gameFor = null;   // the person or group "Send a game" was opened from
  function giveGame(u) { appColors(APPS.find(a => a.id === "arcade")); frame("DREX Code", "games/code.html?to=" + encodeURIComponent((u.name || u.username || "").slice(0, 40))); gameFor = u; const c = cleanup; cleanup = () => { c && c(); gameFor = null; }; }
  async function sendGame({ name, picture }, win) {
    const say = t => { try { win.postMessage({ drexGameSent: t }, location.origin); } catch (e) {} };
    if (!Cloud.user) return say("Log in to DREX first, then you can send it to people");
    const body = "🎮 Game: " + name; if (!GAME_MSG.test(body) || !(picture instanceof Blob) || picture.type !== "image/png" || picture.size > 600e3) return say("This game is too big to send");
    const send = async list => {
      say("Sending…");
      const path = `${Cloud.user.id}/dm-game-${Date.now().toString(36)}.png`, up = await Cloud.sb.storage.from("media").upload(path, picture, { contentType: "image/png" }).catch(e => ({ error: e }));
      if (up.error) return say("Couldn't send it. Check your internet and try again");
      const got = [];
      const row = { body, media_path: path, media_type: "image" };
      for (const u of list) {
        const { error } = await (u.group ? Cloud.sb.from("group_messages").insert({ group_id: u.id, ...row }) : Cloud.sb.from("messages").insert({ recipient: u.id, ...row })).then(r => r, e => ({ error: e }));
        if (!error) { got.push(u.name || u.username); if (u.group) pushGroup(u, body); else { accept(u.id); pushTo(u.id, "msg", body); } }
      }
      if (got.length && typeof Missions !== "undefined") Missions.track("msg");
      beep(got.length ? 1000 : 200, .06); say(got.length ? `Sent to ${got.join(", ")}${got.length < list.length ? `. ${list.length - got.length} didn't get it, they may have blocked you` : ""}` : list[0].group ? "Couldn't send it. You may not be in this group any more" : "Couldn't send it. They may have blocked you");
    };
    if (gameFor) return send([gameFor]);
    el.querySelectorAll(".gsend").forEach(x => x.remove());
    const o = document.createElement("div"); o.className = "scr msgs tt gsend"; o.innerHTML = `<div class="gshd"><b>Send ${esc(name)} to</b><button aria-label="Close">✕</button></div>`;
    el.querySelector(".screen").appendChild(o); const c = cleanup; cleanup = () => { c && c(); o.remove(); };
    o.querySelector(".gshd button").onclick = () => { o.remove(); say(""); };
    const groups = (await myGroups().catch(() => [])).map(x => ({ id: x.g.id, name: x.g.name, group: true })); if (!o.isConnected) return;
    pickPeople("", list => { o.remove(); send(list); }, new Set(), o, groups);
  }
  async function playGame(url) {
    try {
      const r = await fetch(url), u = new Uint8Array(await r.arrayBuffer()); if (!r.ok || u.length > 1e6) throw 0;
      const v = new DataView(u.buffer); let at = 8, t = "";
      while (at + 12 <= u.length) { const n = v.getUint32(at); if (at + 12 + n > u.length) break; if (String.fromCharCode(...u.subarray(at + 4, at + 8)) === "drCd") { t = new TextDecoder().decode(u.subarray(at + 8, at + 8 + n)); break; } at += 12 + n; }
      if (!/^(play=[a-z]{2,20}|g=[01][A-Za-z0-9_-]{4,200000})$/.test(t)) throw 0;
      gameFrame({ name: "DREX Code" }, "games/code.html#" + t)();
    } catch (e) { toast("Couldn't open this game. Ask them to send it again."); }
  }

  // ---------- photos and voice notes ----------
  async function sendMedia(file, kind) {
    if (!Cloud.user) return;
    const type = kind || (file.type.startsWith("video") ? "video" : file.type.startsWith("audio") ? "audio" : "image");
    if (file.size > 50e6) return toast("That file is too big (50 MB max).");
    addBubble({ me: true, body: type === "audio" ? "🎤 Voice note" : type === "video" ? "🎬 Video" : "📷 Photo", t: Date.now(), pending: true });
    const ext = (file.name && file.name.split(".").pop()) || (type === "audio" ? "webm" : "jpg");
    const path = `${Cloud.user.id}/${chatGroup ? "grp" : "dm"}-${Date.now().toString(36)}.${ext.slice(0, 5)}`;
    const up = await Cloud.sb.storage.from("media").upload(path, file, { contentType: file.type || (type === "audio" ? "audio/webm" : "image/jpeg") });
    if (up.error) { failBubble(); return; }
    const body = type === "audio" ? "🎤 Voice note" : type === "video" ? "🎬 Video" : "📷 Photo";
    const row = { body, media_path: path, media_type: type };
    const { error } = chatGroup ? await Cloud.sb.from("group_messages").insert({ group_id: chatGroup.id, ...row }) : await Cloud.sb.from("messages").insert({ recipient: chatUser.id, ...row });
    if (error) { failBubble(); return; }
    chatGroup ? pushGroup(chatGroup, body) : (accept(chatUser.id), pushTo(chatUser.id, "msg", body));
    loadChat();
  }
  function voiceButton(mic) {
    let rec = null, chunks = [], t0 = 0, timer = null;
    const stop = send => { if (!rec) return; rec._send = send; rec.stop(); };
    mic.onclick = async () => {
      if (rec) return stop(true);
      if (!navigator.mediaDevices || !window.MediaRecorder) return toast("Voice notes aren't supported in this browser.");
      let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast("Allow the microphone to record voice notes."); }
      const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find(t => MediaRecorder.isTypeSupported(t)) || "";
      chunks = []; rec = new MediaRecorder(stream, type ? { mimeType: type } : {});
      rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); clearInterval(timer); mic.classList.remove("rec"); mic.textContent = "🎤";
        const mt = (rec.mimeType || type || "audio/webm").split(";")[0], send = rec._send; rec = null;
        if (send && Date.now() - t0 > 700) sendMedia(new File([new Blob(chunks, { type: mt })], `voice.${mt.includes("mp4") ? "m4a" : "webm"}`, { type: mt }), "audio"); };
      rec.start(250); t0 = Date.now(); mic.classList.add("rec");
      timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); mic.textContent = `■ ${s}s`; if (s >= 120) stop(true); }, 250);
      toast("Recording… tap ■ to send");
    };
    cleanup = (c => () => { stop(false); c && c(); })(cleanup);
  }

  // ---------- drawing bubbles ----------
  function addBubble(m) {
    const b = el.querySelector("#phB"); if (!b) return;
    const n = b.querySelector(".note"); if (n) n.remove();
    b.insertAdjacentHTML("beforeend", `<div class="bub ${m.me ? "me" : ""} ${m.pending ? "pending" : ""}">${bubbleBody(m.body)}<i>${new Date(m.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</i></div>`);
    b.scrollTop = 1e9;
  }
  function mediaHTML(m, url) {
    if (!m.media_path) return "";
    if (!url) return `<span class="mmedia">⏳</span>`;
    if (m.media_type === "audio") return `<audio class="mmedia" controls preload="none" src="${url}"></audio>`;
    if (m.media_type === "video") return `<video class="mmedia" controls playsinline preload="metadata" src="${url}"></video>`;
    return `<img class="mmedia" src="${url}" alt="Photo" loading="lazy">`;
  }
  async function loadChat() {
    const me = Cloud.user && Cloud.user.id; if (!me) return;
    const u = chatUser, g = chatGroup; if (!u && !g) return;
    let data, names = {};
    if (g) {
      ({ data } = await Cloud.sb.from("group_messages").select("*").eq("group_id", g.id).order("created_at").limit(300));
      const ids = [...new Set((data || []).map(m => m.sender))];
      if (ids.length) { const { data: ps } = await Cloud.sb.from("profiles").select("id, username").in("id", ids); (ps || []).forEach(p => names[p.id] = p.username); }
    } else ({ data } = await Cloud.sb.from("messages").select("*").or(`and(sender.eq.${me},recipient.eq.${u.id}),and(sender.eq.${u.id},recipient.eq.${me})`).order("created_at").limit(300));
    const urls = await Cloud.urlsFor((data || []).map(m => m.media_path).filter(Boolean));
    const b = el.querySelector("#phB"); if (!b || chatUser !== u || chatGroup !== g) return;
    let html = "", day = "", prev = null;
    (data || []).forEach(m => { const t = new Date(m.created_at), d = t.toDateString(), mine = m.sender === me;
      if (d !== day) { day = d; html += `<div class="day">${t.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }).toUpperCase()}</div>`; }
      const who = g && !mine && prev !== m.sender ? `<b class="who">${esc(names[m.sender] || "someone")}</b>` : "";
      const rx = [m.r_sender, m.r_recipient].filter(Boolean);
      const gm = m.media_type === "image" && GAME_MSG.exec(m.body), body = m.media_path ? mediaHTML(m, urls[m.media_path]) + (gm && urls[m.media_path] ? `<b class="gname">${esc(gm[1])}</b><button class="joinww" data-game="${esc(urls[m.media_path])}">🎮 PLAY</button>` : "") : bubbleBody(m.body);
      html += `<div class="bub ${mine ? "me" : ""} ${giftOf(m.body) ? "isgift" : ""} ${m.media_path ? "hasmedia" : ""}" data-id="${m.id}">${who}${body}<i>${t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}${!g && mine && m.read_at ? " ✓✓" : ""}</i>${rx.length ? `<span class="rx">${rx.join("")}</span>` : ""}</div>`;
      prev = m.sender; });
    b.innerHTML = html || `<div class="note big">No messages yet. Say hi${u ? " to " + esc(u.username) : ""} 👋</div>`;
    b.querySelectorAll(".joinww").forEach(x => x.onclick = e => { e.stopPropagation(); if (x.dataset.game) return playGame(x.dataset.game); if (x.dataset.src) { const id = x.dataset.src.replace(/^games\/|\.html.*/g, ""), g = [GAMES, GROUP, DUOS, CARDS, OG].flat().find(q => q.id === id); return gameFrame({ name: g ? g.name : id === "game" ? "Gap Runner" : "Game" }, x.dataset.src)(); } const wx = !!x.dataset.x; appColors(APPS.find(a => a.id === (wx ? "wolfx" : "wolf"))); frame(wx ? "Werewolf X" : "Werewolf", (wx ? "wolfx" : "werewolf") + ".html?room=" + x.dataset.room); });
    b.scrollTop = 1e9;
    // double-tap (or long-press) a bubble to react
    if (!g) b.querySelectorAll(".bub[data-id]").forEach(x => { let lt = 0, hold;
      x.addEventListener("click", () => { if (Date.now() - lt < 320) reactPicker(x, (data || []).find(m => String(m.id) === x.dataset.id)); lt = Date.now(); });
      x.addEventListener("touchstart", () => { hold = setTimeout(() => reactPicker(x, (data || []).find(m => String(m.id) === x.dataset.id)), 520); }, { passive: true });
      x.addEventListener("touchend", () => clearTimeout(hold)); x.addEventListener("touchmove", () => clearTimeout(hold), { passive: true }); });
    // requests: accept / delete / block before you reply
    const rb = el.querySelector("#phReqBox");
    if (u && rb) {
      const t = (Cloud.threads || []).find(x => x.user.id === u.id), req = t && isRequest({ ...t, iSent: (data || []).some(m => m.sender === me) });
      rb.hidden = !req;
      if (req) {
        rb.innerHTML = `<b>@${esc(u.username)} wants to message you.</b><small>They won't know you've seen this until you accept.</small><div><button id="rqA">ACCEPT</button><button id="rqD">DELETE</button><button id="rqB">BLOCK</button></div>`;
        rb.querySelector("#rqA").onclick = async () => { await accept(u.id); rb.hidden = true; markRead(u); };
        rb.querySelector("#rqD").onclick = () => { setOpt("dismissed", [...dismissed()].concat(u.id)); back(); };
        rb.querySelector("#rqB").onclick = () => block(u);
        return;   // no read receipts for requests until accepted
      }
    }
    if (u) markRead(u);
    if (g) Cloud.sb.from("group_members").update({ last_read: new Date().toISOString() }).eq("group_id", g.id).eq("user_id", me).then(() => {}, () => {});
  }
  async function markRead(u) {
    await Cloud.sb.from("messages").update({ read_at: new Date().toISOString() }).eq("sender", u.id).eq("recipient", Cloud.user.id).is("read_at", null);
    Cloud.loadThreads().then(() => { typeof updateDmBadge === "function" && updateDmBadge(); tick(); });
  }
  function reactPicker(bubble, m) {
    if (!m) return;
    el.querySelectorAll(".rxpick").forEach(x => x.remove());
    const p = document.createElement("div"); p.className = "rxpick";
    p.innerHTML = REACTS.map(r => `<button>${r}</button>`).join("") + `<button class="clr">✕</button>`;
    bubble.appendChild(p);
    p.onclick = async e => {
      e.stopPropagation(); const b = e.target.closest("button"); if (!b) return; p.remove();
      const mine = m.sender === Cloud.user.id, col = mine ? "r_sender" : "r_recipient", val = b.classList.contains("clr") ? null : b.textContent;
      const { error } = await Cloud.sb.from("messages").update({ [col]: val }).eq("id", m.id);
      if (error) return toast("Reactions need the DREX phone update.");
      beep(1200, .04); Live.ping && Live.ping(chatUser.id, "react"); loadChat();
    };
    setTimeout(() => document.addEventListener("click", function off(ev) { if (!p.contains(ev.target)) { p.remove(); document.removeEventListener("click", off, true); } }, true), 0);
  }

  // ---------- push notifications to the other person ----------
  function pushTo(to, kind, text) {
    try { Cloud.sb.functions.invoke("push", { body: { to, kind, text: String(text).slice(0, 120) } }).catch(() => {}); } catch (e) {}
  }
  async function pushGroup(g, text) {
    const { data } = await Cloud.sb.from("group_members").select("user_id").eq("group_id", g.id);
    (data || []).filter(m => m.user_id !== Cloud.user.id).forEach(m => pushTo(m.user_id, "group", `${g.name}: ${text}`));
  }

  // a new message arrived: if that chat is open in the phone, show it there
  function onMessage(m) {
    if (!el || el.hidden || !chatUser || m.sender !== chatUser.id) { if (el) setTimeout(tick, 600); if (el && !el.hidden && el.querySelector("#phML")) messages(true); return false; }
    loadChat(); beep(1300, .05); return true;
  }
  // someone is typing to you / reacted
  addEventListener("drex-typing", e => {
    if (!el || !chatUser || e.detail.from !== chatUser.id) return;
    if (e.detail.kind === "react") return loadChat();
    const t = el.querySelector("#phTyp"); if (!t) return;
    t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500);
    const b = el.querySelector("#phB"); if (b) b.scrollTop = 1e9;
  });
  function call(name, pic, bot) {
    const c = document.createElement("div"); c.className = "call";
    c.innerHTML = `<span class="av" style="${pic ? `background-image:url(${pic})` : ""}"></span><b>${esc(name)}</b><span id="phCallSt">Calling…</span><button aria-label="Hang up">✕</button>`;
    el.querySelector(".shell").appendChild(c);
    let n = 0; const ring = setInterval(() => { beep(440, .35, "sine"); setTimeout(() => beep(480, .35, "sine"), 400); if (++n === 3) end(bot ? "No answer. They're busy hunting tonight 🐺" : "No answer. Send them a message instead."); }, 1600);
    beep(440, .35, "sine");
    function end(msg) { clearInterval(ring); const st = c.querySelector("#phCallSt"); if (st) st.textContent = msg; setTimeout(() => c.remove(), 1800); }
    c.querySelector("button").onclick = () => { clearInterval(ring); c.remove(); beep(300, .12); };
  }
  // ---------- camera: a real viewfinder using the phone's camera ----------
  function camera() {
    const s = screen("Camera", `<div class="cam">
      <video id="camV" autoplay playsinline muted></video><img id="camShot" hidden alt=""><video id="camClip" hidden playsinline controls loop></video>
      <div class="camTop"><span id="camRec" hidden>● REC <b id="camT">0:00</b></span></div>
      <div class="camMsg" id="camMsg" hidden></div>
      <div class="camModes"><button data-m="photo" class="on">Photo</button><button data-m="video">Video</button></div>
      <div class="camBar"><button id="camLast" class="last" aria-label="Last shot"></button><button id="camShut" class="shut" aria-label="Take photo"></button><button id="camFlip" class="flip" aria-label="Flip camera">⟲</button></div>
      <div class="camAfter" hidden><button id="camRetake">Retake</button><button id="camSave">Save</button><button id="camStory">Story</button><button id="camPost" class="go">Post</button></div>
      <input type="file" id="camFile" accept="image/*,video/*" capture="environment" hidden></div>`, "camscr");
    let stream = null, facing = "environment", mode = "photo", rec = null, chunks = [], recT = 0, recTimer = null, shot = null;
    const $c = q => s.querySelector(q), v = $c("#camV");
    async function startCam() {
      stopCam();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fallback("This browser can't open the camera here.");
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1080 }, height: { ideal: 1920 } }, audio: mode === "video" });
        v.srcObject = stream; v.classList.toggle("mirror", facing === "user"); $c("#camMsg").hidden = true;
      } catch (e) { fallback(e && e.name === "NotAllowedError" ? "Camera access was blocked. Allow it in your browser settings, or use your phone's camera app." : "Couldn't start the camera."); }
    }
    function stopCam() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
    function fallback(msg) {
      const m = $c("#camMsg"); m.hidden = false;
      m.innerHTML = `<p>${esc(msg)}</p><button id="camNative">Open the camera app</button>`;
      m.querySelector("#camNative").onclick = () => $c("#camFile").click();
    }
    $c("#camFile").onchange = e => { const f = e.target.files[0]; if (f) review(f); };
    function review(file) {
      shot = file; stopCam(); const url = URL.createObjectURL(file), vid = file.type.startsWith("video");
      v.hidden = true; $c(".camModes").hidden = true; $c(".camBar").hidden = true; $c(".camAfter").hidden = false; $c("#camMsg").hidden = true;
      if (vid) { const c = $c("#camClip"); c.src = url; c.hidden = false; c.play().catch(() => {}); } else { const i = $c("#camShot"); i.src = url; i.hidden = false; }
      const l = $c("#camLast"); l.style.backgroundImage = vid ? "" : `url(${url})`;
    }
    function back() {
      shot = null; $c("#camShot").hidden = true; const c = $c("#camClip"); c.pause(); c.hidden = true; v.hidden = false;
      $c(".camModes").hidden = false; $c(".camBar").hidden = false; $c(".camAfter").hidden = true; startCam();
    }
    function snap() {
      if (!stream) return $c("#camFile").click();
      const c = document.createElement("canvas"); c.width = v.videoWidth || 1080; c.height = v.videoHeight || 1920; const x = c.getContext("2d");
      if (facing === "user") { x.translate(c.width, 0); x.scale(-1, 1); }
      x.drawImage(v, 0, 0, c.width, c.height); beep(1500, .05);
      s.querySelector(".cam").classList.add("flash"); setTimeout(() => s.querySelector(".cam").classList.remove("flash"), 200);
      c.toBlob(b => review(new File([b], `drex-${Date.now()}.jpg`, { type: "image/jpeg" })), "image/jpeg", .92);
    }
    function record() {
      if (!stream) return $c("#camFile").click();
      if (rec) { rec.stop(); return; }
      if (!window.MediaRecorder) return toast("Video recording isn't supported in this browser.");
      const type = ["video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].find(t => MediaRecorder.isTypeSupported(t)) || "";
      chunks = []; rec = new MediaRecorder(stream, type ? { mimeType: type } : {});
      rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      rec.onstop = () => { clearInterval(recTimer); $c("#camRec").hidden = true; $c("#camShut").classList.remove("rec");
        const t = rec.mimeType || type || "video/webm"; const b = new Blob(chunks, { type: t.split(";")[0] }); rec = null;
        review(new File([b], `drex-${Date.now()}.${t.includes("mp4") ? "mp4" : "webm"}`, { type: t.split(";")[0] })); };
      rec.start(250); recT = Date.now(); $c("#camRec").hidden = false; $c("#camShut").classList.add("rec");
      recTimer = setInterval(() => { const sec = Math.floor((Date.now() - recT) / 1000); $c("#camT").textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; if (sec >= 60) rec && rec.stop(); }, 250);
    }
    $c("#camShut").onclick = () => mode === "photo" ? snap() : record();
    $c("#camFlip").onclick = () => { if (rec) return; facing = facing === "user" ? "environment" : "user"; startCam(); };
    s.querySelectorAll(".camModes button").forEach(b => b.onclick = () => { if (rec) return; mode = b.dataset.m; s.querySelectorAll(".camModes button").forEach(x => x.classList.toggle("on", x === b)); $c("#camShut").classList.toggle("vid", mode === "video"); startCam(); });
    $c("#camLast").onclick = () => $c("#camFile").click();
    $c("#camRetake").onclick = back;
    $c("#camSave").onclick = () => { if (!shot) return; const a = document.createElement("a"); a.href = URL.createObjectURL(shot); a.download = shot.name; a.click(); toast("Saved"); };
    $c("#camPost").onclick = () => { if (!shot) return; const f = shot; toDrex(null, () => openUploadWith(f)); };
    $c("#camStory").onclick = async () => { if (!shot) return; if (!Cloud.user) return toDrex(null, () => Cloud.openAuth("login")); const f = shot; await Cloud.addStory(f); };
    cleanup = () => { if (rec) try { rec.stop(); } catch (e) {} stopCam(); };
    startCam();
  }
  // ---------- admin: reports, people and posts (admins only) ----------
  // ---------- Admin > Players (owner only): status, CC and skins for everyone ----------
  async function adminPlayers(s, box, redraw) {
    const sb = Cloud.sb, q = s.querySelector("#phAdQ"); q.value = admin.q || "";
    const ago = t => { if (!t) return "never"; const m = (Date.now() - new Date(t)) / 6e4; return m < 1 ? "just now" : m < 60 ? Math.round(m) + "m ago" : m < 2880 ? Math.round(m / 60) + "h ago" : Math.round(m / 1440) + "d ago"; };
    const load = async () => {
      const { data, error } = await sb.rpc("admin_players", { q: (admin.q || "").trim() });
      if (!el.querySelector("#phAdm")) return;
      if (error) { box.innerHTML = `<div class="note">${/owner only/.test(error.message) ? "Only the DREX owner can see players." : "Couldn't load players. Run the 013 database update first."}</div>`; return; }
      box.innerHTML = `<button class="pill" id="apMe">MY STASH: SPAWN CC AND CARDS</button><div class="note">${data.length} players · tap one to manage</div>` + data.map(u => { const on = u.last_seen && Date.now() - new Date(u.last_seen) < 150000;
        return `<div class="aus pl" data-id="${u.id}"><span class="dot ${on ? "on" : ""}"></span><div class="t"><b>@${esc(u.username)}</b>${u.banned ? ` <span class="tag">BANNED</span>` : ""}
          <small>${on ? esc(u.status || "Online") : "Last seen " + ago(u.last_seen)}</small><small>${Number(u.cash).toLocaleString()} CC · ${u.skins} skins · ${u.plays} games · ${u.ww_wins} WX wins</small></div></div>`; }).join("");
      box.querySelectorAll(".pl").forEach(r => r.onclick = () => player(data.find(x => x.id === r.dataset.id)));
      box.querySelector("#apMe").onclick = () => player(data.find(x => x.id === Cloud.user.id) || { id: Cloud.user.id, username: Cloud.me.username, cash: 0, banned: false });
    };
    const needWW = () => window.WW ? Promise.resolve() : new Promise(res => { const sc = document.createElement("script"); sc.src = "games/wwskins.js"; sc.onload = () => { if (window.WW) window.WW.injectCSS(); res(); }; sc.onerror = res; document.head.appendChild(sc); });
    async function player(u) {
      await needWW();
      const [its, ex] = await Promise.all([sb.rpc("admin_items", { target: u.id }), sb.rpc("admin_extras", { target: u.id })]), items = its.data || [], extra = ex.data || { stickers: [], wilds: [] };
      box.innerHTML = `<button class="pill" id="apBack">‹ ALL PLAYERS</button><div class="apcard"><b>@${esc(u.username)}</b><small>${esc(u.status || "")} · last seen ${ago(u.last_seen)}</small>
        <div class="apcc">${Number(u.cash).toLocaleString()} CC</div>
        <div class="aprow"><input id="apAmt" type="number" inputmode="numeric" placeholder="Amount"><button data-m="add">ADD</button><button data-m="take">TAKE</button><button data-m="set">SET</button></div>
        <div class="aprow"><button data-q="10000">+10K</button><button data-q="100000">+100K</button><button data-q="1000000">+1M</button></div>
        <div class="apsk"><input id="apSkQ" placeholder="Search skins: name, card or rarity" autocomplete="off">
          <div class="aprar">${["all", "common", "rare", "epic", "legendary", "mythic", "signature", "field"].map(r => `<button data-rr="${r}" class="${r === "all" ? "on" : ""}" style="--rc:${RCOL[r] || "#1f2937"}">${r}</button>`).join("")}</div>
          <div class="apres" id="apSkR"></div></div>
        <div class="aprow"><select id="apRar">${["common", "rare", "epic", "legendary", "mythic"].map(r => `<option>${r}</option>`).join("")}</select><button id="apRand">5 RANDOM</button><button id="apWild">WILD CARD</button></div>
        <div class="note dark">Give a sticker (tap one)</div><div class="apres st" id="apStR"></div>
        <button class="pill ${u.banned ? "" : "red"}" id="apBan" ${u.id === Cloud.user.id ? "hidden" : ""}>${u.banned ? "UNBAN" : "BAN"}</button></div>
        <div class="note">${items.length} skins · tap one to remove it</div><div class="apres own">${items.map(i => `<button data-i="${i.id}" style="--rc:${RCOL[skinRar(i.skin)] || "#94a3b8"}"><span class="pv">${window.WW && WW.SKINS[i.skin] ? WW.face(i.skin) : ""}</span><b>${esc(skinName(i.skin))}${i.listed ? " (listed)" : ""}</b></button>`).join("")}</div>
        <div class="note">${extra.stickers.length} stickers · tap one to remove it${ex.error ? " (run update 019)" : ""}</div><div class="apres st">${extra.stickers.map(x => `<button data-st="${x.id}"><span class="sp">${window.WW ? WW.stickerSVG(x.sticker) : ""}</span><b>${esc(STN[x.sticker] || x.sticker)}</b></button>`).join("")}</div>
        <div class="note">${extra.wilds.length} wild cards · tap one to remove it</div><div class="apitems">${extra.wilds.map(w => `<button data-wd="${w.id}">${esc(w.rarity)} ${esc(w.kind || "wild")}${w.roles ? " (" + w.roles.length + " cards)" : ""}</button>`).join("")}</div>`;
      box.querySelector("#apBack").onclick = load;
      box.querySelectorAll("[data-m]").forEach(b => b.onclick = async () => { const n = Math.abs(parseInt(box.querySelector("#apAmt").value, 10)); if (!n && b.dataset.m !== "set") return toast("Type an amount first.");
        const m = b.dataset.m, { data, error } = await sb.rpc("admin_cash", { target: u.id, amount: m === "take" ? -n : (n || 0), mode: m === "set" ? "set" : "add" });
        if (error) return toast("Couldn't change their CC."); u.cash = data; toast(`@${u.username} now has ${Number(data).toLocaleString()} CC`); player(u); });
      // searchable skin picker: type to filter, tap a rarity, tap a skin to give it
      let rr = "all";
      const showSk = () => { const q = box.querySelector("#apSkQ").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const hits = WWX.filter(x => (rr === "all" || skinRar(x[0]) === rr) && q.every(w => (x[1] + " " + (window.WW && WW.SKINS[x[0]] ? WW.SKINS[x[0]].n : "") + " " + skinRar(x[0]) + " " + x[0]).toLowerCase().includes(w))).slice(0, 40);
        // card pictures come from the same skin code the Cases app uses (loaded once)
        const pic = id => window.WW && WW.SKINS[id] ? WW.face(id) : "";
        box.querySelector("#apSkR").innerHTML = hits.map(x => `<button data-gv="${x[0]}" style="--rc:${RCOL[skinRar(x[0])]}"><span class="pv">${pic(x[0])}</span><b>${esc(window.WW && WW.SKINS[x[0]] ? WW.SKINS[x[0]].n : x[1])}</b><small>${skinRar(x[0])}</small></button>`).join("") || `<div class="note">No skins match.</div>`;
        box.querySelectorAll("[data-gv]").forEach(b => b.onclick = async () => { const sk = b.dataset.gv, { error } = await sb.rpc("admin_give_skin", { target: u.id, skin: sk }); toast(error ? "Couldn't give the skin." : "Gave " + skinName(sk)); if (!error) b.classList.add("done"); }); };
      box.querySelector("#apSkQ").oninput = showSk;
      box.querySelectorAll("[data-rr]").forEach(b => b.onclick = () => { rr = b.dataset.rr; box.querySelectorAll("[data-rr]").forEach(c => c.classList.toggle("on", c === b)); showSk(); });
      showSk();
      box.querySelectorAll("[data-q]").forEach(b => b.onclick = async () => { const { data, error } = await sb.rpc("admin_cash", { target: u.id, amount: +b.dataset.q, mode: "add" });
        if (error) return toast("Couldn't add CC."); u.cash = data; toast(`+${(+b.dataset.q).toLocaleString()} CC`); player(u); });
      box.querySelector("#apRand").onclick = async () => { const r = box.querySelector("#apRar").value, ST = { common: [1,3,9,10,17,18], rare: [2,4,11,12,19,20,21], epic: [5,6,7,13,14,15,16,22], legendary: [23,24], mythic: [8] }[r];
        const ids = Array.from({ length: 5 }, () => { const x = WWX[Math.floor(Math.random() * 29) * 24][0].replace(/-\d+$/, ""); return x + "-" + ST[Math.floor(Math.random() * ST.length)]; });
        for (const sk of ids) await sb.rpc("admin_give_skin", { target: u.id, skin: sk }); toast("Gave 5 " + r + " skins"); player(u); };
      // sticker picker: every sticker as a picture, sorted Common to Mythic
      const SR = ["common", "rare", "epic", "legendary", "mythic"], stPic = id => window.WW ? WW.stickerSVG(id) : "";
      const showSt = () => { const list = Object.keys(STN).sort((a, b) => window.WW ? SR.indexOf(WW.STICKERS[a].r) - SR.indexOf(WW.STICKERS[b].r) : 0);
        box.querySelector("#apStR").innerHTML = list.map(k => { const r = window.WW ? WW.STICKERS[k].r : ""; return `<button data-gst="${k}" style="--rc:${RCOL[r] || "#94a3b8"}"><span class="sp">${stPic(k)}</span><b>${esc(STN[k].replace(/ \(Mythic\)/, ""))}</b><small>${r}</small></button>`; }).join("");
        box.querySelectorAll("[data-gst]").forEach(b => b.onclick = async () => { const { error } = await sb.rpc("admin_give_sticker", { target: u.id, st: b.dataset.gst }); toast(error ? "Couldn't give it (run update 019)." : "Gave " + STN[b.dataset.gst]); if (!error) b.classList.add("done"); }); };
      showSt();
      box.querySelectorAll("[data-st]").forEach(b => b.onclick = async () => { const { error } = await sb.rpc("admin_take_sticker", { sid: +b.dataset.st }); toast(error ? "Couldn't remove it." : "Sticker removed"); player(u); });
      box.querySelectorAll("[data-wd]").forEach(b => b.onclick = async () => { const { error } = await sb.rpc("admin_take_wild", { wid: +b.dataset.wd }); toast(error ? "Couldn't remove it." : "Wild card removed"); player(u); });
      box.querySelector("#apWild").onclick = async () => { const { error } = await sb.rpc("admin_give_wild", { target: u.id, rar: box.querySelector("#apRar").value, card: "" }); toast(error ? "Couldn't give a wild card (run update 014)." : "Gave a Super Wild card"); };
      box.querySelector("#apBan").onclick = async () => { if (!u.banned && !confirm(`Ban @${u.username}? They won't be able to post, message or spend CC.`)) return;
        const { error } = await sb.rpc("admin_ban", { target: u.id, ban: !u.banned }); if (error) return toast("Couldn't change the ban."); u.banned = !u.banned; toast(u.banned ? "Banned" : "Unbanned"); player(u); };
      box.querySelectorAll("[data-i]").forEach(b => b.onclick = async () => { const { error } = await sb.rpc("admin_take_skin", { item: +b.dataset.i }); toast(error ? "Couldn't remove it." : "Removed"); player(u); });
    }
    let t; q.oninput = () => { clearTimeout(t); t = setTimeout(() => { admin.q = q.value; load(); }, 300); };
    load();
  }
  // skin names for the Admin give-skin list (same names as the Cases app)
  const WWX = (() => { const R = { werewolf: "Werewolf", "alpha-wolf": "Alpha Wolf", "dream-wolf": "Dream Wolf", minion: "Minion", seer: "Seer", "aura-seer": "Aura Seer", robber: "Robber", witch: "Witch", troublemaker: "Troublemaker", villager: "Villager", copycat: "Copycat", doppelganger: "Doppelgänger", "giant-wolf": "Giant Wolf", "mystic-wolf": "Mystic Wolf", "apprentice-tanner": "Apprentice Tanner", mason: "Mason", "apprentice-seer": "Apprentice Seer", "paranormal-investigator": "Paranormal Investigator", gremlin: "Gremlin", drunk: "Drunk", insomniac: "Insomniac", squire: "Squire", beholder: "Beholder", revealer: "Revealer", tanner: "Tanner", hunter: "Hunter", bodyguard: "Bodyguard", prince: "Prince", cursed: "Cursed" };
    const ST = ["", "Gold Trim", "Rainbow Edge", "Blue Frame", "Fable", "Field Notes", "Wild Ink", "Arcana", "Mythic", "Neon", "Frost", "Gold Leaf", "Prism", "Glitch", "Holo", "Inferno", "Eclipse", "Sunset", "Mono", "Toxic", "Comic", "Chrome", "Shadow", "Legendary I", "Legendary II"];
    const out = []; for (const r in R) for (let a = 1; a <= 24; a++) out.push([`${r}-${a}`, `${ST[a]} ${R[r]}`]);
    for (const r in R) out.push([`${r}-25`, `Forged ${R[r]}`]);
    ["robber", "seer", "witch", "hunter", "werewolf", "tanner"].forEach(r => out.push([`${r}-f1`, `Field Issue ${R[r]}`]));
    ["patrick", "phonker", "star", "nova", "velvet", "ghost", "cipher", "ember", "sable", "masterwerewolf"].forEach(m => { out.push(["sig-" + m, `Signature: ${m}`], ["sig2-" + m, `Signature 2: ${m}`]); });
    return out; })();
  const STN = { howl: "Howl", paw: "Paw Print", moon: "Crescent", gg: "GG", zzz: "Sleepy", coin: "Lucky Coin", heart: "Wolf Love", nice: "Nice", fang: "Fang", crown: "Crown", eye: "Seer Eye", drex: "DREX",
    bolt: "Thunder", star: "Gold Star", rose: "Night Rose", dice: "High Roller", fire: "On Fire", bloodmoon: "Blood Moon", dagger: "Backstab", rocket: "To the Moon", ghost: "Boo",
    holowolf: "Holo Wolf", holodrex: "Holo DREX", goldpaw: "Golden Paw", holomoon: "Holo Moon", holocrown: "Holo Crown", prismwolf: "Prismatic Wolf (Mythic)", cosmic: "Cosmic DREX (Mythic)", phoenix: "Phoenix (Mythic)" };
  // rarity of a skin id (matches the server): number at the end decides it
  const RCOL = { common: "#94a3b8", rare: "#3b82f6", epic: "#a855f7", legendary: "#f59e0b", mythic: "#f43f5e", signature: "#14b8a6", field: "#65a30d" };
  const skinRar = id => { if (/^sig/.test(id) || /-25$/.test(id)) return "signature"; if (/-f1$/.test(id)) return "field"; const n = +id.split("-").pop();
    return [1, 3, 9, 10, 17, 18].includes(n) ? "common" : [2, 4, 11, 12, 19, 20, 21].includes(n) ? "rare" : [23, 24].includes(n) ? "legendary" : n === 8 ? "mythic" : "epic"; };
  const skinName = id => window.WW && WW.SKINS[id] ? WW.SKINS[id].n : (WWX.find(x => x[0] === id) || [id, id])[1];
  const ADM_TABS = ["Reports", "People", "Posts", "Players"];
  async function admin(same, tab) {
    if (!Cloud.me && Cloud.isOwner()) {   // this phone knows you're the owner, but your account is still loading
      const w = screen("Admin", `<div class="adm"><div class="note">Signing you in…</div></div>`, "admin tt", same, () => admin(true)), note = w.querySelector(".note");
      for (let i = 0; i < 60 && !Cloud.me; i++) { await new Promise(r => setTimeout(r, 250)); if (!note.isConnected) return; }
      if (!Cloud.me) { note.textContent = "Can't reach your account. Check your internet, then open Admin again."; return; } same = true;
    }
    if (!(Cloud.me && Cloud.me.is_admin)) return toast("Only DREX admins can open this.");
    tab = tab ?? admin.tab ?? 3; admin.tab = tab;
    const s = screen("Admin", `${tabsHTML(ADM_TABS[tab])}${tab === 1 || tab === 3 ? `<label class="srch top"><input id="phAdQ" placeholder="SEARCH PEOPLE" autocomplete="off"></label>` : ""}<div class="adm" id="phAdm"><div class="note">Loading…</div></div>`, "admin tt", same, () => admin(true));
    s.querySelectorAll(".tabs .arr").forEach(b => b.onclick = () => { beep(900, .03); admin(true, (tab + +b.dataset.d + ADM_TABS.length) % ADM_TABS.length); });
    const box = s.querySelector("#phAdm"), sb = Cloud.sb, ago = t => { const h = (Date.now() - new Date(t)) / 36e5; return h < 1 ? Math.max(1, Math.round(h * 60)) + "m" : h < 48 ? Math.round(h) + "h" : Math.round(h / 24) + "d"; };
    const thumb = (p, urls) => p && p.media_path ? (p.media_type === "video" ? `<video src="${urls[p.media_path] || ""}" muted playsinline preload="metadata"></video>` : `<img src="${urls[p.media_path] || ""}" alt="">`) : "";
    const ban = async (uid, on, name) => { if (on && !confirm(`Ban @${name}? They won't be able to post, comment or message.`)) return false;
      const { error } = await sb.rpc("admin_set_ban", { target: uid, ban: on }); toast(error ? "Couldn't change the ban." : on ? `@${name} is banned.` : `@${name} is unbanned.`); return !error; };
    const hide = async (pid, on) => { const { error } = await sb.from("posts").update({ hidden: on }).eq("id", pid); toast(error ? "Couldn't change that post." : on ? "Post hidden." : "Post visible again."); return !error; };
    const del = async pid => { if (!confirm("Delete this post for good?")) return false; const { error } = await sb.from("posts").delete().eq("id", pid); toast(error ? "Couldn't delete it." : "Post deleted."); return !error; };
    const redraw = () => admin(true, tab);
    if (tab === 3) return adminPlayers(s, box, redraw);
    if (tab === 0) {
      const { data, error } = await sb.from("reports").select("id, reason, created_at, post_id, user_id, post:posts(id, media_path, media_type, caption, hidden, user_id, author:profiles!posts_user_id_fkey(id, username, banned)), who:profiles!reports_user_id_fkey(id, username, banned), by:profiles!reports_reporter_fkey(username)").eq("resolved", false).order("created_at", { ascending: false }).limit(50);
      if (!el.querySelector("#phAdm")) return;
      if (error) { box.innerHTML = `<div class="note">Couldn't load reports.</div>`; return; }
      const urls = await Cloud.urlsFor((data || []).map(r => r.post && r.post.media_path));
      box.innerHTML = (data || []).length ? data.map(r => { const tgt = r.post ? r.post.author : r.who;
        return `<div class="arep" data-id="${r.id}">${thumb(r.post, urls)}<div class="t"><b>${r.post ? "Post by" : "Account"} @${esc(tgt ? tgt.username : "?")}</b>${tgt && tgt.banned ? ` <span class="tag">BANNED</span>` : ""}${r.post && r.post.hidden ? ` <span class="tag">HIDDEN</span>` : ""}
          <small>“${esc(r.reason)}” · from @${esc(r.by ? r.by.username : "?")} · ${ago(r.created_at)}</small>${r.post && r.post.caption ? `<small class="cap">${esc(r.post.caption.slice(0, 120))}</small>` : ""}
          <div class="acts">${r.post ? `<button data-a="hide">${r.post.hidden ? "Unhide" : "Hide"}</button><button data-a="del">Delete</button>` : ""}${tgt ? `<button data-a="ban">${tgt.banned ? "Unban" : "Ban"}</button><button data-a="see">Profile</button>` : ""}<button data-a="ok" class="ok">Resolve</button></div></div></div>`; }).join("")
        : `<div class="note big">No open reports 🎉</div>`;
      box.querySelectorAll(".arep").forEach(row => { const r = data.find(x => x.id === row.dataset.id), tgt = r.post ? r.post.author : r.who;
        row.querySelectorAll("[data-a]").forEach(b => b.onclick = async () => { const a = b.dataset.a;
          if (a === "hide" && await hide(r.post.id, !r.post.hidden)) redraw();
          if (a === "del" && await del(r.post.id)) { await sb.from("reports").update({ resolved: true }).eq("id", r.id); redraw(); }
          if (a === "ban" && await ban(tgt.id, !tgt.banned, tgt.username)) redraw();
          if (a === "see") toDrex(null, () => Cloud.openProfile(tgt.id));
          if (a === "ok") { await sb.from("reports").update({ resolved: true }).eq("id", r.id); toast("Resolved"); redraw(); } }); });
    } else if (tab === 1) {
      const q = s.querySelector("#phAdQ"); q.value = admin.q || "";
      const load = async () => {
        const { data, error } = await sb.rpc("admin_users", { q: (admin.q || "").trim(), lim: 60 });
        if (!el.querySelector("#phAdm")) return;
        if (error) { box.innerHTML = `<div class="note">Couldn't load people. Run the 006 database update first.</div>`; return; }
        const urls = await Cloud.urlsFor(data.map(u => u.avatar_path));
        box.innerHTML = data.map(u => `<div class="aus" data-id="${u.id}">${avTile({ username: u.username, pic: urls[u.avatar_path] || "" })}<div class="t"><b data-fx="${u.id}">@${esc(u.username)}</b>${u.is_admin ? ` <span class="tag ad">ADMIN</span>` : ""}${u.banned ? ` <span class="tag">BANNED</span>` : ""}
          <small>${u.posts} posts · ${u.reports ? `<span class="rd">${u.reports} open reports</span>` : "no reports"} · joined ${ago(u.created_at)} ago</small></div>
          <div class="acts"><button data-a="see">View</button>${u.is_admin ? "" : `<button data-a="ban">${u.banned ? "Unban" : "Ban"}</button>`}</div></div>`).join("") || `<div class="note">No one found.</div>`;
        box.querySelectorAll(".aus").forEach(row => { const u = data.find(x => x.id === row.dataset.id);
          row.querySelector("[data-a=see]").onclick = () => toDrex(null, () => Cloud.openProfile(u.id));
          const b = row.querySelector("[data-a=ban]"); if (b) b.onclick = async () => { if (await ban(u.id, !u.banned, u.username)) load(); }; });
      };
      let t; q.oninput = () => { admin.q = q.value; clearTimeout(t); t = setTimeout(load, 300); }; load();
    } else {
      const { data, error } = await sb.from("posts").select("id, media_path, media_type, caption, hidden, created_at, author:profiles!posts_user_id_fkey(id, username, banned)").order("created_at", { ascending: false }).limit(40);
      if (!el.querySelector("#phAdm")) return;
      if (error) { box.innerHTML = `<div class="note">Couldn't load posts.</div>`; return; }
      const urls = await Cloud.urlsFor(data.map(p => p.media_path));
      box.innerHTML = `<div class="apgrid">${data.map(p => `<div class="apost ${p.hidden ? "hid" : ""}" data-id="${p.id}">${thumb(p, urls)}<div class="t"><b>@${esc(p.author ? p.author.username : "?")}</b><small>${ago(p.created_at)}${p.hidden ? " · hidden" : ""}</small></div>
        <div class="acts"><button data-a="hide">${p.hidden ? "Unhide" : "Hide"}</button><button data-a="del">Delete</button></div></div>`).join("")}</div>`;
      box.querySelectorAll(".apost").forEach(row => { const p = data.find(x => x.id === row.dataset.id);
        row.querySelector("[data-a=hide]").onclick = async () => { if (await hide(p.id, !p.hidden)) redraw(); };
        row.querySelector("[data-a=del]").onclick = async () => { if (await del(p.id)) redraw(); }; });
    }
  }
  // ---------- Hashtag: a black vault app. Notes and photos are encrypted on this device with the passcode ----------
  const VKEY = "drex-vault", VDB = "drexvault";
  const vstate = { key: null, tries: 0, until: 0 };
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const vmeta = () => { try { return JSON.parse(localStorage.getItem(VKEY)); } catch (e) { return null; } };
  async function vderive(pin, salt) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function venc(key, data) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), ct: await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, data) }; }
  async function vdec(key, rec) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(rec.iv) }, key, rec.ct); }
  function vdb() { return new Promise((res, rej) => { const o = indexedDB.open(VDB, 1); o.onupgradeneeded = () => o.result.createObjectStore("items", { keyPath: "id" }); o.onsuccess = () => res(o.result); o.onerror = () => rej(o.error); }); }
  async function vall() { const db = await vdb(); return new Promise(r => { const q = db.transaction("items").objectStore("items").getAll(); q.onsuccess = () => r(q.result || []); q.onerror = () => r([]); }); }
  async function vput(rec) { const db = await vdb(); return new Promise(r => { const t = db.transaction("items", "readwrite"); t.objectStore("items").put(rec); t.oncomplete = r; }); }
  async function vdel(id) { const db = await vdb(); return new Promise(r => { const t = db.transaction("items", "readwrite"); t.objectStore("items").delete(id); t.oncomplete = r; }); }
  async function vwipe() { localStorage.removeItem(VKEY); vstate.key = null; await new Promise(r => { const q = indexedDB.deleteDatabase(VDB); q.onsuccess = q.onerror = q.onblocked = r; }); }

  // the fake screen shown blurred behind the lock: looks like a busy chat list
  function vfake() {
    const names = ["Mum", "Work group", "Gym", "Delivery", "Bank", "Carl", "Uni notes", "Landlord", "Mia", "Football", "Pharmacy", "Steam"];
    const cols = ["#5b8def", "#f2994a", "#27ae60", "#9b51e0", "#eb5757", "#2d9cdb", "#f2c94c", "#56ccf2", "#bb6bd9", "#6fcf97", "#e0577f", "#828282"];
    return `<div class="vfake" aria-hidden="true">${names.map((n, i) => `<div class="vf"><i style="background:${cols[i]}"></i><div><b>${n}</b><span style="width:${40 + (i * 37) % 50}%"></span></div><em>${(9 + i) % 12 + 1}:${String((i * 17) % 60).padStart(2, "0")}</em></div>`).join("")}</div>`;
  }
  // ---------- People (was Hashtag): everyone on DREX, what they're doing, and their profile ----------
  function vault() {
    if (vstate.key) return vaultOpen();
    const m = vmeta(), setup = !m;
    let pin = "", first = "";
    const s = screen("Hashtag", `${vfake()}<div class="vlock">
        <div class="vlogo">#</div><p id="vMsg">${setup ? "Create a passcode" : "Enter passcode"}</p><div class="vdots" id="vDots"></div>
        <div class="vpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(k => k === "" ? `<span></span>` : `<button data-k="${k}">${k}</button>`).join("")}</div>
        ${setup ? `<small>4 to 8 digits. If you forget it, the vault can only be reset (everything inside is deleted).</small>` : `<button class="vok" id="vGo">Unlock</button><a href="#" id="vForgot">Forgot passcode?</a>`}
      </div>`, "vault", false, () => vault());
    const msg = s.querySelector("#vMsg"), dots = s.querySelector("#vDots");
    const draw = () => { dots.innerHTML = Array.from({ length: Math.max(4, pin.length) }, (_, i) => `<i class="${i < pin.length ? "on" : ""}"></i>`).join(""); };
    const shake = t => { msg.textContent = t; dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake"); if (navigator.vibrate) navigator.vibrate(120); pin = ""; draw(); };
    async function submit() {
      if (setup) {
        if (pin.length < 4) return shake("At least 4 digits");
        if (!first) { first = pin; pin = ""; draw(); msg.textContent = "Type it again"; return; }
        if (pin !== first) { first = ""; return shake("Didn't match. Create a passcode"); }
        const salt = crypto.getRandomValues(new Uint8Array(16)), key = await vderive(pin, salt), check = await venc(key, new TextEncoder().encode("drex-vault-ok"));
        localStorage.setItem(VKEY, JSON.stringify({ salt: b64(salt), iv: check.iv, ct: b64(check.ct) }));
        vstate.key = key; beep(1200, .06); return vaultOpen();
      }
      if (Date.now() < vstate.until) return shake(`Try again in ${Math.ceil((vstate.until - Date.now()) / 1000)}s`);
      msg.textContent = "Checking…";
      try { const key = await vderive(pin, unb64(m.salt)); await vdec(key, { iv: m.iv, ct: unb64(m.ct) }); vstate.key = key; vstate.tries = 0; beep(1200, .06); vaultOpen(); }
      catch (e) { vstate.tries++; if (vstate.tries >= 5) { vstate.until = Date.now() + 30000; vstate.tries = 0; } shake(vstate.until > Date.now() ? "Too many tries. Wait 30s" : "Wrong passcode"); }
    }
    s.querySelectorAll(".vpad button").forEach(b => b.onclick = () => {
      const k = b.dataset.k; beep(700, .02);
      if (k === "⌫") pin = pin.slice(0, -1); else if (pin.length < 8) pin += k;
      draw(); if (setup && pin.length === 8) submit();
    });
    const go = s.querySelector("#vGo"); if (go) go.onclick = submit;
    if (setup) s.querySelector(".vlock").insertAdjacentHTML("beforeend", `<button class="vok" id="vSet">Next</button>`), s.querySelector("#vSet").onclick = submit;
    const fg = s.querySelector("#vForgot"); if (fg) fg.onclick = async e => { e.preventDefault(); if (confirm("Reset Hashtag? Everything inside will be deleted for good.")) { await vwipe(); toast("Hashtag reset"); vault(); } };
    draw();
  }
  async function vaultOpen(tab) {
    tab = tab || vaultOpen.tab || "notes"; vaultOpen.tab = tab;
    const s = screen("Hashtag", `<div class="vin"><div class="vtop"><div class="vlogo sm">#</div><div class="vtabs"><button data-t="notes" class="${tab === "notes" ? "on" : ""}">Notes</button><button data-t="photos" class="${tab === "photos" ? "on" : ""}">Photos</button></div><button id="vLock" title="Lock">🔒</button></div>
      <div id="vBody"><p class="vnote">Opening…</p></div>
      <button class="vadd" id="vAdd">${tab === "notes" ? "+ New note" : "+ Add photos"}</button><input type="file" id="vFile" accept="image/*" multiple hidden></div>`, "vault in", true, () => vault());
    s.querySelector("#vLock").onclick = () => { vstate.key = null; vault(); };
    s.querySelectorAll(".vtabs button").forEach(b => b.onclick = () => vaultOpen(b.dataset.t));
    const body = s.querySelector("#vBody"), key = vstate.key;
    const items = (await vall()).filter(x => x.kind === (tab === "notes" ? "note" : "photo")).sort((a, b) => b.at - a.at);
    if (tab === "notes") {
      const out = [];
      for (const it of items) { try { out.push({ ...it, text: new TextDecoder().decode(await vdec(key, it)) }); } catch (e) {} }
      body.innerHTML = out.length ? out.map(n => `<div class="vnoteit" data-id="${n.id}"><p>${esc(n.text).replace(/\n/g, "<br>")}</p><small>${new Date(n.at).toLocaleString()}</small><button data-del="${n.id}">Delete</button></div>`).join("") : `<p class="vnote">No notes yet. Everything you add here is locked with your passcode.</p>`;
      s.querySelector("#vAdd").onclick = () => {
        const sc = screen("New note", `<div class="vin"><textarea id="vTxt" placeholder="Write something private…"></textarea><button class="vadd" id="vSave">Save</button></div>`, "vault in", false, () => vaultOpen("notes"));
        sc.querySelector("#vTxt").focus();
        sc.querySelector("#vSave").onclick = async () => { const t = sc.querySelector("#vTxt").value.trim(); if (!t) return; const e = await venc(key, new TextEncoder().encode(t)); await vput({ id: crypto.randomUUID(), kind: "note", at: Date.now(), iv: e.iv, ct: e.ct }); back(); };
      };
    } else {
      const urls = [];
      for (const it of items) { try { urls.push({ id: it.id, url: URL.createObjectURL(new Blob([await vdec(key, it)], { type: it.type || "image/jpeg" })) }); } catch (e) {} }
      body.innerHTML = urls.length ? `<div class="vgrid">${urls.map(u => `<button data-id="${u.id}" style="background-image:url(${u.url})"></button>`).join("")}</div>` : `<p class="vnote">No photos yet. Photos you add are encrypted and only open here.</p>`;
      body.querySelectorAll(".vgrid button").forEach(b => b.onclick = () => {
        const u = urls.find(x => x.id === b.dataset.id), sc = screen("Photo", `<div class="vin vphoto"><img src="${u.url}" alt=""><button class="vadd red" id="vDelP">Delete photo</button></div>`, "vault in", false, () => vaultOpen("photos"));
        sc.querySelector("#vDelP").onclick = async () => { if (confirm("Delete this photo?")) { await vdel(u.id); back(); } };
      });
      const f = s.querySelector("#vFile");
      s.querySelector("#vAdd").onclick = () => f.click();
      f.onchange = async () => { for (const file of f.files) { const e = await venc(key, await file.arrayBuffer()); await vput({ id: crypto.randomUUID(), kind: "photo", type: file.type, at: Date.now(), iv: e.iv, ct: e.ct }); } toast(`Added ${f.files.length} photo${f.files.length > 1 ? "s" : ""}`); vaultOpen("photos"); };
    }
    body.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => { if (confirm("Delete this note?")) { await vdel(b.dataset.del); vaultOpen("notes"); } });
  }
  // ---------- Games: a little arcade of quick games (each one lives in games/) ----------
  // simple drawn icons for each game (no emoji)
  const GI = {
    flappy: '<path d="M4 13c0-4 3-7 7-7 3 0 5 1.6 6 4l3 1-3 1.5c-.6 3.4-3.4 5.5-6.5 5.5C6.6 18 4 16 4 13z"/><circle cx="14" cy="10" r="1.3" class="h"/><path d="M5 12l5 1-4 3z" class="h"/>',
    blocks: '<path d="M3 13h6v6H3zM9 13h6v6H9zM9 7h6v6H9zM15 13h6v6h-6z"/>',
    bricks: '<path d="M2 4h6v3H2zM9 4h6v3H9zM16 4h6v3h-6zM5 8h6v3H5zM12 8h6v3h-6z"/><circle cx="12" cy="16" r="2"/><path d="M7 20h10v2H7z"/>',
    stack: '<path d="M6 18h12v3H6zM7 14h10v3H7zM8 10h8v3H8zM9 6h6v3H9z"/>',
    runner: '<path d="M3 15l2-5h9l3 5h4v4H3z"/><circle cx="7" cy="19" r="2" class="h"/><circle cx="17" cy="19" r="2" class="h"/><path d="M19 6l2 6h-4z"/>',
    higher: '<path d="M12 2l7 8h-4v4H9v-4H5z"/><path d="M12 22l-7-8h4v-4h6v4h4z" class="h"/>',
    mines: '<circle cx="12" cy="13" r="6"/><path d="M12 3v4M12 19v3M3 13h3M18 13h3M5.6 6.6l2 2M16.4 17.4l2 2M18.4 6.6l-2 2M5.6 19.4l2-2" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="11" r="1.5" class="h"/>',
    gap: '<path d="M2 20L8 4h2L6 20zM22 20L16 4h-2l4 16z"/><path d="M11 6h2v3h-2zM11 11h2v3h-2zM11 16h2v4h-2z"/>',
    pong: '<path d="M3 5h3v8H3zM18 11h3v8h-3z"/><circle cx="12" cy="10" r="2"/>',
    connect4: '<rect x="3" y="4" width="18" height="16" rx="2"/><g class="h"><circle cx="8" cy="9" r="2"/><circle cx="16" cy="9" r="2"/><circle cx="8" cy="15" r="2"/><circle cx="12" cy="15" r="2"/><circle cx="16" cy="15" r="2"/><circle cx="12" cy="9" r="2"/></g>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M10 2h4v2h-4z"/><path d="M12 13V8.5M12 13l3 2" stroke="#000" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>',
    checkers: '<circle cx="9" cy="10" r="5"/><circle cx="15" cy="15" r="5" class="h"/>',
    dots: '<circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M6 4h12v2H6zM4 6h2v12H4zM6 18h12v2H6z"/>',
    tug: '<path d="M2 11h20v2H2z"/><circle cx="5" cy="12" r="3"/><circle cx="19" cy="12" r="3"/><path d="M11 6h2v12h-2z" class="h"/>',
    bikes: '<path d="M3 20V8h6v6h6V4h6" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
    hangman: '<path d="M4 21h10v-2H4zM6 3h2v16H6zM6 3h10v2H6zM15 5h2v3h-2z"/><circle cx="16" cy="10.5" r="2.4"/>',
    reversi: '<circle cx="8" cy="8" r="4.5"/><circle cx="16" cy="16" r="4.5"/><circle cx="16" cy="8" r="4.5" class="h"/><circle cx="8" cy="16" r="4.5" class="h"/>',
    gomoku: '<path d="M3 3h18v18H3z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke="currentColor" stroke-width="1"/><circle cx="9" cy="9" r="2.4"/><circle cx="15" cy="15" r="2.4"/><circle cx="15" cy="9" r="2.4" class="h"/>',
    plinko: '<circle cx="12" cy="4" r="2.5"/><circle cx="8" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/><circle cx="5" cy="15" r="1.5"/><circle cx="12" cy="15" r="1.5"/><circle cx="19" cy="15" r="1.5"/><path d="M2 19h20v3H2z"/>',
    blackjack: '<rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-10 8 12)"/><rect x="10" y="4" width="11" height="15" rx="2" class="h" transform="rotate(8 15 11)"/>',
    roulette: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4" class="h"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6" stroke="#000" stroke-opacity=".4" stroke-width="2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6" class="h"/>',
    reflex: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    hotline: '<path d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm1 3v12h8V5zm4 13.2a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z" fill-rule="evenodd"/><path d="M10 8h4v2h-4zM10 12h4v2h-4z"/>',
    vaultbreakers: '<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z"/><path d="M12 7.5l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z" class="h"/>',
    headwind: '<path d="M7 7.5h10l1.5 4h-13z"/><rect x="9.5" y="4" width="5" height="3.5"/><path d="M6.5 10L3 13l-1 7M17.5 10l3.5 3 1 7M9 11.5l-1.5 4.5 1 4M15 11.5l1.5 4.5-1 4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
    skyhook: '<path d="M2 9l6 1 5-7h3l-2 8 6 1 2-3h2l-1 5 1 5h-2l-2-3-6 1 2 5h-3l-5-5-6-1z" transform="translate(-1 -1)"/><path d="M4 18v2a2 2 0 004 0" fill="none" stroke="currentColor" stroke-width="2"/>',
    torches: '<path d="M12 1c1 3 5 5 5 9a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-2-1-4 1-8z"/><path d="M9.500 16h5l-1.200 7h-2.600z" class="h"/>',
    dungeon: '<path d="M3 21V9l3-2 2 2V6l4-3 4 3v3l2-2 3 2v12h-6v-5a3 3 0 00-6 0v5z"/><circle cx="12" cy="9" r="1.800" class="hole"/>',
    go: '<path d="M12 2a7.500 7.500 0 00-7.500 7.500C4.500 15 12 22 12 22s7.500-7 7.500-12.500A7.500 7.500 0 0012 2z"/><path class="h" d="M8.300 12.500V6l2 1.800h3.400l2-1.800v6.500L12 14.800z"/>',
    xray: '<path d="M2 8V3.500A1.500 1.500 0 013.500 2H8M16 2h4.500A1.500 1.500 0 0122 3.500V8M22 16v4.500a1.500 1.500 0 01-1.500 1.500H16M8 22H3.500A1.500 1.500 0 012 20.500V16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="7.500" r="2.600"/><path d="M12 11v7M8 12.500h8M8.700 15.300h6.600M9.500 19.500L12 17.500l2.500 2" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/>',
    guess: '<path d="M12 1.500a7 7 0 00-7 7c0 5 7 14 7 14s7-9 7-14a7 7 0 00-7-7z"/><path d="M9.800 7a2.200 2.200 0 114 1.200c-.7.8-1.700 1-1.700 2.300M12.100 13v.1" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="1.900" stroke-linecap="round"/>',
    placemap: '<path d="M3 15l9-4.500 9 4.500-9 4.500z" class="h"/><path d="M12 1.500a5 5 0 00-5 5c0 3.500 5 8.500 5 8.500s5-5 5-8.500a5 5 0 00-5-5z"/><circle cx="12" cy="6.500" r="1.800" class="hole"/>',
    faces: '<circle cx="12" cy="12" r="10"/><circle cx="8.5" cy="9.5" r="1.5" class="hole"/><circle cx="15.5" cy="9.5" r="1.5" class="hole"/><path d="M7.5 14c2.5 3 6.5 3 9 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>',
    dice: '<rect x="2" y="8" width="12" height="12" rx="3"/><rect x="10" y="3" width="12" height="12" rx="3" class="h" transform="rotate(12 16 9)"/><circle cx="6" cy="12" r="1.3" class="hole"/><circle cx="10" cy="16" r="1.3" class="hole"/>',
    spell: '<path d="M7 13V6a1.500 1.500 0 013 0v5h1V9.500a1.400 1.400 0 012.800 0V11h.4V9.800a1.400 1.400 0 012.800 0V11h.3V5.500a1.500 1.500 0 013 0V15a6.500 6.500 0 01-6.500 6.500h-1.300A6 6 0 017 16z"/><path d="M3.500 2l.9 2.100L6.500 5l-2.100.9L3.500 8l-.9-2.100L.5 5l2.100-.9z" class="h"/>',
    hands: '<path d="M7 12V5.500a1.500 1.500 0 013 0V11h1V3.500a1.500 1.500 0 013 0V11h1V5a1.500 1.500 0 013 0v9a7 7 0 01-7 7 7 7 0 01-6-3.500L2.500 13a1.500 1.500 0 012.500-1.500z"/><circle cx="12.500" cy="15.500" r="1.700" class="h"/>',
    paper: '<path d="M2 14l3-5h9l4 5h4v4h-3a3 3 0 01-6 0h-3a3 3 0 01-6 0H2z"/><path d="M8 3h7v3H8z" class="h"/>',
    planet: '<circle cx="12" cy="12" r="7"/><path d="M1 15.500c2 3 9 1.500 14-1.500s9-7 7-9c-1-1-3-.700-5 0l1.500 1.600c1-.200 1.500-.100 1.600.200.300 1-3 3.800-6.600 5.800-4.500 2.500-9 3.500-9.800 2.600-.300-.400 0-1 .700-1.700L3.300 11.500C1.300 13.300.300 14.500 1 15.500z" class="h"/>',
    phonk: '<path d="M2 21L9 5h2l-3 16zM22 21L15 5h-2l3 16z"/><path d="M11 8h2v4h-2zM10.500 15h3v6h-3z" class="h"/>',
    barcode: '<path d="M2 4h3v16H2zM7 4h1.500v16H7zM11 4h4v16h-4zM17 4h1.500v16H17zM20.500 4H22v16h-1.500z"/>',
    code: '<path d="M8.500 5L2 12l6.500 7 2-2L6 12l4.500-5zM15.500 5l-2 2L18 12l-4.500 5 2 2L22 12z"/>',
    magnet: '<path d="M4 3h5v9a3 3 0 006 0V3h5v9a8 8 0 01-16 0z"/><path d="M4 3h5v3H4zM15 3h5v3h-5z" class="h"/>',
    dig: '<path d="M4 3c5-1 11 0 16 4l-2.4 2.4C14.5 7 10 6 5 6.6z"/><path d="M13.2 8.2l2.6 2.6L6 20.6 3.4 18z"/>',
  };
  const gIcon = id => `<svg viewBox="0 0 24 24">${GI[id] || ""}</svg>`;
  const CARDS = [
    { id: "fox", name: "Said the Fox", c: "#4a1d13", d: "Lay a card face down and say which animal it is. Everybody gets the same cards, so only the better liar wins", at: "2027-01-01", k: "bluff liar lie skill coup animals owl hedgehog badger party bots 3-6 players strategy" },
    { id: "faces", name: "Good Face Bad Face", c: "#e6a700", d: "Pass the stack or turn one over" },
    { id: "trio", name: "Trio", c: "#d8385e", d: "Find three matching numbers" },
    { id: "skull", name: "Skull", c: "#74265f", d: "Bid on roses, bluff the skull" },
    { id: "nothanks", name: "No Thanks!", c: "#0f8a86", d: "Pay a chip or take the card" },
    { id: "cheat", name: "Cheat", c: "#e03131", d: "Lie about your cards" },
    { id: "eights", name: "Crazy Eights", c: "#2f4bd0", d: "Match it, dump your hand" },
  ];
  // at: the day it came to DREX (the card says NEW for two weeks). f: where it lives, if that isn't games/<id>.html. s: how to write its score. nb: no leaderboard. k: extra words for the filters and the search
  const lapTime = v => { const t = 3600000 - v; return Math.floor(t / 60000) + ":" + (t % 60000 / 1000).toFixed(2).padStart(5, "0"); };
  const GAMES = [
    { id: "tabledrums", name: "Table Drums", c: "#ff7a2f", d: "Every place on your table is another drum. Knock a beat, add layers and send it to a friend", at: "2027-01-01", k: "knock music beat loop rhythm drum machine hidden sensor microphone make song" },
    { id: "tablemoles", name: "Table Moles", c: "#3fcf92", d: "Your phone learns your table and hears where you knock. Hit the moles, not the hedgehog, or sneak up on a cat", at: "2027-01-01", k: "knock table distance close far perfect hot cold treasure hidden sensor microphone party", s: b => b + (b === 1 ? " MOLE" : " MOLES") },
    { id: "lie", name: "Lie Detector", c: "#c99a00", d: "Put a finger on the camera. It sees your heartbeat, and your friends ask the questions", at: "2027-01-01", k: "heart pulse beat camera finger truth questions party hot seat calm scare hidden sensor", s: b => b + "% CALM" },
    { id: "maghunt", name: "Magnet Hunt", c: "#e5343b", d: "Your phone can feel magnets. Hide one and hunt it, or do a trick with three cups", at: "2027-01-01", k: "compass metal detector magic trick cups hide seek party hidden sensor", s: b => b + " IN A ROW" },
    { id: "safe", name: "Safe Cracker", c: "#1d5c4a", d: "Your whole phone is the dial. Turn it, feel for the deep click, and don't let the guard hear you", at: "2027-01-01", k: "vibration vibrate sensor turn gyroscope heist lock dial thief feel hidden", s: b => "SAFE " + b },
    { id: "knock", name: "Knock Knock", c: "#8f4a1c", d: "Put your phone on a table. Somebody lives in the wood. Knock on it, and he knocks back. A little scary", at: "2027-01-01", k: "ghost table knock sensor vibration rhythm story horror scary spooky feel hidden", s: b => b + (b === 1 ? " RHYTHM" : " RHYTHMS") },
    { id: "wordthief", name: "Word Thief", c: "#2589b8", d: "Steal a word out of the story and put it somewhere else. The locked door opens, and now the wolf is locked", at: "2026-12-31", k: "puzzle words story book brain logic daily reading english", s: b => b + (b === 1 ? " STAR" : " STARS") },
    { id: "nightbus", name: "Night Bus", c: "#123044", d: "3D! You drive the last bus. One passenger isn't human. Watch the mirror and find out who. A little scary", at: "2026-12-31", k: "bus drive horror scary detective mirror night monster spooky", s: b => "NIGHT " + b },
    { id: "toytitan", name: "Toy to Titan", c: "#f0a21c", d: "3D! Start as a toy car under the sofa. Smash, grow, and end up bigger than the city", at: "2026-12-31", k: "cars grow smash destroy city robot katamari quick hole", s: b => b < 100 ? b + " CM" : b < 1e5 ? Math.round(b / 100).toLocaleString("en") + " M" : (b / 1e5).toFixed(2) + " KM" },
    { id: "oneshot", name: "One Shot", c: "#1f6b73", d: "3D! You have one arrow. Slow down time and steer it through the whole hall", at: "2026-12-31", k: "bow arrow slow motion aim statues skill replay quick", s: b => "HALL " + b },
    { id: "hates", name: "The Game That Hates You", c: "#ff4b8b", d: "18 rooms, and it cheats in every one. You'll need your whole phone", at: "2026-12-31", k: "puzzle funny troll trick brain phone sensor microphone", s: b => b.toLocaleString("en") },
    { id: "five", name: "Five Worlds", c: "#e0672c", d: "3D! Jump through the golden door and the whole game changes: fighter, soldier, raider, knight, beast rider", at: "2026-12-30", k: "bounty below story action boxing shooting driving sword dinosaur quick", s: b => "$" + b.toLocaleString("en") },
    { id: "undo", name: "Undo", c: "#f4b942", d: "Take back your last ten steps. Only what you're holding stays in your hand", at: "2026-12-30", k: "puzzle time rewind rooms key doors think brain quick", s: b => b + " ROOMS" },
    { id: "echo", name: "Echo", c: "#05070c", d: "The world is black. Clap to see it, and something hears you clap", at: "2026-12-30", k: "sound dark horror stealth sneak maze puzzle clap microphone headphones scary", s: b => b + " ROOMS" },
    { id: "replay", name: "Ghost Replay", c: "#6b8f3a", d: "Park the car. Then do it again while every drive you made is still driving", at: "2026-12-30", k: "cars parking driving ghosts yourself clones dodge town quick", s: b => b.toLocaleString("en") },
    { id: "flipcity", name: "Flip City", c: "#ff8d78", d: "3D! A city folded into a box. Turn your phone and the wall becomes the road", at: "2026-12-30", k: "cars driving runner gravity quick turn phone sensor", s: b => b.toLocaleString("en") },
    { id: "tower", name: "DREX Tower", c: "#f5b82e", d: "Every floor is a tiny game, and every floor is faster. Alone or against friends", at: "2026-12-30", k: "wario quick mini games race climb floor online multiplayer", s: b => "FLOOR " + b },
    { id: "livewire", name: "Live Wire", c: "#0a6f8f", d: "Pull glowing wires out of the air with your real hands. New: press every button in the air", at: "2026-12-30", k: "bone doctor learn body names xray x-ray skeleton skull bones heat ghost phone camera hands music rhythm songs harp quick action hologram", s: b => b.toLocaleString("en") },
    { id: "crewofme", name: "Crew of Me", c: "#2340c8", d: "Rob a vault in 20 seconds, helped by copies of yourself", at: "2026-12-29", k: "quick puzzle brain heist time", s: b => b + " / 48 ★" },
    { id: "nightguard", name: "Night Guard", c: "#0f1a24", d: "3D! Alone in the mall at night. Spot what has changed before morning", at: "2026-12-29", k: "horror story tamarind mall puzzle", s: b => b + " / 40 FOUND" },
    { id: "other", name: "The Other You", c: "#3b4a47", d: "A mirror that slowly stops copying you. Creepy", at: "2026-12-29", nb: 1, k: "phone camera story horror" },
    { id: "bodyball", name: "Body Pinball", c: "#0f5a4e", d: "Your real arms and head are the flippers", at: "2026-12-29", k: "phone camera quick action", s: b => b.toLocaleString("en") },
    { id: "zoom", name: "Zoom Out", c: "#14549a", d: "From inside an atom to the edge of the universe, with one finger", at: "2026-12-29", k: "quick space science", s: b => b.toLocaleString("en") + " / 8,000" },
    { id: "window", name: "Magic Window", c: "#1f7f6c", d: "Your phone becomes a box you can look into. Move your head to see round the corners", at: "2026-12-29", k: "phone camera sensor hologram quick", s: b => b + (b === 1 ? " PICTURE" : " PICTURES") },
    { id: "trick", name: "Trick Cam", c: "#e04a1e", d: "Melt, vanish, clone yourself, or open a black hole in your room", at: "2026-12-29", nb: 1, k: "phone camera video friends" },
    { id: "street", name: "My Street GP", c: "#0a6b3c", d: "3D! Race any real place in the world, live with friends or on Google's 3D map", at: "2026-12-29", k: "cars race map real world friends online multiplayer google", s: b => b + (b === 1 ? " TRACK WON" : " TRACKS WON") },
    { id: "getaway", name: "Getaway", c: "#1d2f6f", d: "3D police chase. Bank the cash, or drive on and risk it all", at: "2026-12-28", k: "cars race action", s: b => "$" + b.toLocaleString("en") },
    { id: "bosses", name: "100 Bosses", c: "#8f2458", d: "Fast moves, hard mode and full boss fights where everything happens at once", at: "2026-12-28", k: "quick action", s: b => b + (b === 1 ? " BOSS" : " BOSSES") },
    { id: "king", name: "King of the Mountain", c: "#2f6f8f", d: "Bump 29 cars off a mountain that is falling apart", at: "2026-12-28", k: "cars action quick" },
    { id: "carday", name: "Car of the Day", c: "#d9a400", d: "Guess the car from a tiny piece of a photo. A new one every day, or an endless run", at: "2026-12-28", k: "cars quiz quick" },
    { id: "pads", name: "Soundboard", c: "#454c50", d: "Record your own sounds, loop them, or copy a pattern that keeps growing", at: "2026-12-28", k: "phone music sound quick" },
    { id: "capsule", name: "Time Capsule", c: "#6b3f27", d: "Bury a message, a photo and three guesses. Dig it up on the day", at: "2026-12-28", nb: 1, k: "phone camera story" },
    { id: "wrapped", name: "DREX Wrapped", c: "#1d2bff", d: "Your year in DREX, page by page, with a card to post", at: "2026-12-28", nb: 1, k: "quick year" },
    { id: "spell", name: "Spellfists", c: "#b5482f", d: "50 spells you cast with real hand signs. Beat 16 wizards, or duel a friend 1v1, on two phones or side by side on one", at: "2026-12-28", k: "phone camera fighting magic action friends online 1v1 duel story" },
    { id: "headwind", name: "Headwind", c: "#a8501c", d: "3D! New: dive onto a flying plane, rob it and jump out. Also a train heist, 8 story chapters, raids with friends", at: "2027-01-01", nb: 1, k: "story shooter friends online" },
    { id: "touge", name: "DREX Touge", c: "#1c4f9c", d: "3D! Drift down four Japanese mountains. 8 rivals, races with friends, replays you can save as video", at: "2026-12-28", k: "cars drift race friends online rivals" },
    { id: "rally", name: "DREX Snow Rally", c: "#20616b", d: "3D snow rally with jumps and a frozen lake. Wheels work too", at: "2026-12-28", s: lapTime, k: "cars race" },
    { id: "survive", name: "Compass Survival", c: "#1f2a24", d: "3D! Survive five nights with friends in Tamarind Square or any real place", at: "2026-12-29", k: "compass coop online multiplayer friends real world map mall loot zombies bots 2d", s: b => b + (b === 1 ? " NIGHT" : " NIGHTS") },
    { id: "compass", name: "Compass Arena", c: "#3d6b2f", d: "Stand up and turn round. Your phone's compass is the controller", at: "2026-12-28", k: "phone friends online sensor" },
    { id: "vault", name: "The World's Vault", c: "#8e1526", d: "Tap locks off a giant vault. Five doors and 12 secrets", at: "2026-12-28", f: "vault/index.html", nb: 1, k: "quick tap" },
    { id: "code", name: "DREX Code", c: "#c9302a", d: "15 games in DREX's own coding language. Play them, change them, make yours", at: "2026-12-28", nb: 1, k: "make programming quick" },
    { id: "planet", name: "The Echo Planet", c: "#7d8c12", d: "Zoom from space into its towns, then fly an airship to wake the wells", at: "2026-12-28", k: "story explore" },
    { id: "hands", name: "Titan Hands", c: "#0f5f96", d: "Grab a hologram with your bare hands and pull it apart", at: "2026-12-28", nb: 1, k: "phone camera hologram" },
    { id: "phonk", name: "House Phonk", c: "#8f2a4a", d: "Record noises at home and play them as a phonk track", at: "2026-12-28", k: "phone music sound" },
    { id: "codecity", name: "Code City", c: "#10194f", d: "3D! Scan any QR code. Its squares rise up into a city, and you go in", at: "2026-12-30", k: "phone camera qr code scan ar maze bugs keys jump", s: b => b + (b === 1 ? " CITY" : " CITIES") },
    { id: "barcode", name: "Barcode Beasts", c: "#0b7a4b", d: "3D! Scan any barcode or QR code and catch the beast inside. Millions of them, only 16 with a name", at: "2026-12-28", k: "phone camera qr code monster catch collect pet battle evolve" },
    { id: "skyhook", name: "Skyhook", c: "#c2482f", d: "3D spy story. 8 missions, 7 bosses and a hook", at: "2026-12-23", k: "story shooter" },
    { id: "go", name: "DREX Go", c: "#4a35b8", d: "Walk around and catch Werewolf and game characters with your camera", at: "2026-12-23", k: "phone camera walk" },
    { id: "magnet", name: "Magnet for Robots", c: "#7a3fc8", d: "3D! Catch robots with a giant magnet, then mix two into one", at: "2026-12-22", k: "robots" },
    { id: "dice", name: "Bluff Dice", c: "#a8622c", d: "Bet on hidden dice, call out liars. Every bot has a tell.", at: "2026-12-20", k: "bluff" },
    { id: "vaultbreakers", name: "Vaultbreakers 2D", c: "#1e6f8f", d: "Raid the vault, loot gear, get out alive", k: "story dungeon" },
    { id: "dig", name: "Vault Digger", c: "#9a5a2b", d: "Dig deep, outrun the lava", k: "quick" },
    { id: "flappy", name: "Flappy Dragon", c: "#8a3f6b", d: "Fly the temple gates and burn down the doors", k: "quick dragon" },
    { id: "blocks", name: "Blocks", c: "#15467a", d: "Fill rows, hold a piece, chain combos", k: "quick puzzle" },
    { id: "stack", name: "Stack", c: "#e8590c", d: "Stack it straight and turn the tower gold", k: "quick" },
    { id: "runner", name: "Runner", c: "#8a3fd1", d: "Jump cones, drive over lorries, hit the nitro", k: "quick cars" },
    { id: "mines", name: "Mines", c: "#5f8a2f", d: "Clear the board. Easy, normal or hard", k: "quick puzzle" },
  ];
  // group games: rooms for up to 8, online or over Bluetooth in the DREX Nearby Android app
  const GROUP = [
    { id: "discduel", name: "Disc Duel", c: "#c8552b", d: "Made for exactly two. Throw, curve and catch the disc. No luck, only better thumbs", tag: "2 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest disc frisbee duel throw catch curve", s: b => "ROBOT LEVEL " + b },
    { id: "triangle", name: "Triangle", c: "#12868a", d: "Made for exactly three. You hunt one, and the other one hunts you", tag: "3 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest tag chase run catch hunt", s: b => "ROBOT LEVEL " + b },
    { id: "partners", name: "Three Partners", c: "#2f9e4f", d: "Made for exactly four. Two against two, and everybody is your partner once", tag: "4 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest football soccer ball goal pass team", s: b => "ROBOT LEVEL " + b },
    { id: "pentagon", name: "Pentagon", c: "#1d36a8", d: "Made for exactly five. Five walls, five balls, and nobody straight in front of you", tag: "5 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest pong paddle ball smash wall", s: b => "ROBOT LEVEL " + b },
    { id: "threegoals", name: "Three Goals", c: "#3d6a8f", d: "Made for exactly six. Three teams of two, three goals, five matches, five partners", tag: "6 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest hockey ice puck goal team pass", s: b => "ROBOT LEVEL " + b },
    { id: "eightup", name: "Eight Up", c: "#a33d1c", d: "Made for exactly eight. Four duels at once, and every place from 1st to 8th is played for", tag: "8 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest tournament cup disc duel bracket", s: b => "ROBOT LEVEL " + b },
    { id: "nines", name: "Nine Meet Nine", c: "#0b6a6e", d: "Made for exactly nine. Three hunts at once, and everybody meets everybody exactly once", tag: "9 PLAYERS", at: "2027-01-01", k: "exact skill fair esports competitive no luck practise robots multiplayer guest tournament tag chase hunt", s: b => "ROBOT LEVEL " + b },
    { id: "radar", name: "Two-Phone Radar", c: "#16aee6", d: "Two phones listen to your table together and find the square you knocked on. Three in a row, a minefield and a rush", tag: "2 PLAYERS", at: "2027-01-01", k: "knock table mines minesweeper tic tac toe coop teamwork hidden sensor microphone multiplayer", s: b => b + " HITS" },
    { id: "twomonster", name: "Two Phones, One Monster", c: "#ff7fa8", d: "Lay two phones side by side. A hungry monster walks from one screen to the other. Throw him food across the gap", tag: "1-2 PLAYERS", at: "2027-01-01", k: "coop teamwork two screens pet feed bump knock table multiplayer cute", s: b => b + " EATEN" },
    { id: "panic", name: "Titan Panic", c: "#e23d28", d: "Titan is falling apart. Your orders are for buttons on somebody else's phone. Shout!", tag: "2-8 PLAYERS", at: "2027-01-01", k: "party coop teamwork shout loud robot buttons panel space together one room multiplayer guest", s: b => "LEVEL " + b },
    { id: "letgo", name: "Let Go", c: "#ffb300", d: "Everybody holds a thumb on the screen while the fuse burns. Let go in time, or get nothing", tag: "2-11 PLAYERS", at: "2027-01-01", k: "party thumb hold bomb firecracker nerves quick bluff together multiplayer guest", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "spill", name: "Don't Spill", c: "#1c9fb5", d: "Your phone is a bowl of hot soup. Move with the music, and make the others spill theirs", tag: "2-11 PLAYERS", at: "2027-01-01", k: "party soup music move motion sensor statues balance phone one room multiplayer guest", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "brain", name: "Same Brain", c: "#8fd6ff", d: "One question, secret answers. Score when the others wrote the same as you", tag: "2-11 PLAYERS", at: "2027-01-01", k: "party quiz words think family question answer together multiplayer guest", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "oddword", name: "Odd Word", c: "#1b7a4b", d: "Everybody knows the secret word, except one of you. Find out who's bluffing", tag: "3-11 PLAYERS", at: "2027-01-01", k: "party impostor imposter bluff spy word vote liar secret multiplayer guest", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "doodle", name: "Doodle Chain", c: "#ffd9e6", d: "Write it, draw it, guess it, draw it again. Then see what became of your sentence", tag: "3-8 PLAYERS", at: "2027-01-01", k: "party draw drawing telephone funny guess pictures multiplayer guest", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "signal", name: "Ghost Signal", c: "#4b2fe0", d: "Phones talk with sound nobody can hear. Hide a ghost, find the spy, send secret messages. No internet", tag: "2-8 PLAYERS", at: "2027-01-01", k: "ultrasound sound microphone hide and seek spy secret message offline room party multiplayer hot cold hidden" },
    { id: "camera9", name: "Camera 9", c: "#1b1430", d: "3D! One sneaks in, the other watches the cameras and opens the doors", tag: "2 PLAYERS", at: "2026-12-29", k: "coop teamwork heist online multiplayer two" },
    { id: "hotcode", name: "Hot Code", c: "#ff5a1f", d: "Tag with phones. Scan a friend's screen to give them the bomb, or bite them as a zombie", tag: "2-8 PLAYERS", at: "2026-12-30", k: "qr code scan camera phone bomb zombies tag chase party run multiplayer", s: b => b + (b === 1 ? " WIN" : " WINS") },
    { id: "scanhunt", name: "Scan Hunt", c: "#0b5d57", d: "Bingo with the barcodes and QR codes in your house, or make a treasure hunt", tag: "1-8 PLAYERS", at: "2026-12-30", k: "qr code scan barcode camera phone bingo treasure riddle family multiplayer" },
    { id: "lastscan", name: "Last Scan", c: "#d9a400", d: "Spill ink on a QR code. Whoever makes it unreadable loses", tag: "1-6 PLAYERS", at: "2026-12-30", k: "qr code scan party one phone pass dare jenga ink friends" },
    { id: "poker", name: "Poker Face", c: "#7b1626", d: "One Joker. The others may not smile, and the camera sees it", tag: "1-6 PLAYERS", at: "2026-12-30", k: "laugh smile funny joker camera face party friends multiplayer filter jokes don't laugh", s: b => b + " SECONDS" },
    { id: "blink", name: "Don't Blink", c: "#141a26", d: "Statues that move when you really blink. Your camera watches your eyes", tag: "1-6 PLAYERS", at: "2026-12-30", k: "horror scary museum camera eyes wink coop teamwork phone multiplayer", s: b => "NIGHT " + b },
    { id: "mamak", name: "Mamak Rush", c: "#0f4c4a", d: "Run a stall at midnight. One of you sees the orders, the others flip roti and pull tea", tag: "1-4 PLAYERS", at: "2026-12-30", k: "cooking food kitchen restaurant teh tarik nasi lemak coop teamwork shout party multiplayer", s: b => "RM " + b },
    { id: "plane", name: "Paper Plane", c: "#e2573d", d: "3D! Fold it with your finger, then fly it over a paper city. A crooked fold pulls to one side", tag: "1-8 PLAYERS", at: "2026-12-30", k: "origami flying glide kl city race quick wind multiplayer", s: b => b.toLocaleString("en") + " M" },
    { id: "titantower", name: "Titan's Tower", c: "#f2542d", d: "Build a tower with a giant robot. One of you is secretly paid to make it fall", tag: "1-6 PLAYERS", at: "2026-12-30", k: "stack physics traitor impostor bluff secret robot crane balance party multiplayer", s: b => b + " M" },
    { id: "heist", name: "Heist Call", c: "#24367a", d: "One of you is in the bank, the others have the plan. Talk fast, five minutes", tag: "1-5 PLAYERS", at: "2026-12-30", k: "coop teamwork talk rob vault safe lasers wires phone call plan puzzle multiplayer", s: b => b + " COINS" },
    { id: "seat", name: "Last Seat", c: "#ff3d9a", d: "Musical chairs with cars. The music stops and there's one space too few", tag: "1-8 PLAYERS", at: "2026-12-30", k: "cars parking disco music party boost bump derby multiplayer", s: b => b + (b === 1 ? " WIN" : " WINS IN A ROW") },
    { id: "normal", name: "Act Normal", c: "#1b2146", d: "Hide in a night market by walking like the computer people. One of you is the guard, with tomatoes", tag: "1-8 PLAYERS", at: "2026-12-30", k: "hide seek party spy crowd pasar malam bluff online multiplayer", s: b => b + " CAUGHT" },
    { id: "side", name: "Side by Side", c: "#1f5b57", d: "Put your phones next to each other. One train drives across all of them", tag: "1-6 PLAYERS", at: "2026-12-30", k: "coop teamwork train track puzzle together table phones multiplayer", s: b => b + " STARS" },
    { id: "klu", name: "KL Underground", c: "#04553a", d: "3D! The real streets of KL at night. Jobs, races, police and your own garage, alone or with friends", tag: "1-6 PLAYERS", at: "2026-12-30", k: "gta open world kuala lumpur klcc bukit bintang cars police driving multiplayer online real map", s: b => "RM " + b.toLocaleString("en") },
    { id: "years", name: "100 Years Apart", c: "#1f5a55", d: "Same house. One of you is in 1926, the other in 2026", tag: "2 PLAYERS", at: "2026-12-30", k: "coop teamwork puzzle time escape room story online multiplayer two", s: b => b + (b > 1 ? " HOUSES SAVED" : " HOUSE SAVED") },
    { id: "halfcar", name: "Half a Car", c: "#f2542d", d: "3D! One steers, one has the pedals, and there's a bomb on board", tag: "2-4 PLAYERS", at: "2026-12-29", k: "cars coop teamwork online multiplayer two" },
    { id: "dare", name: "Photo Dare", c: "#e0482a", d: "Everyone gets the same dare. Send your photo to see the others", tag: "1-8 PLAYERS", at: "2026-12-28", k: "phone camera friends" },
    { id: "paper", name: "Paper Racers", c: "#1f3fa8", d: "Draw a car, its weapons and shots. Race it, wreck it, keep it in your garage", tag: "1-6 PLAYERS", at: "2026-12-28", k: "cars race draw" },
    { id: "torches", name: "Torches Out", c: "#4a2a63", d: "3D! Escape the dungeon, or be the hunter. Alone or with friends", tag: "1-5 PLAYERS", at: "2026-12-23", k: "dungeon horror story" },
    { id: "radio", name: "Road Radio", c: "#a35f12", d: "Hold to talk like truckers, or a group voice chat", tag: "2-8 PEOPLE", at: "2026-12-23", k: "phone talk" },
    { id: "line", name: "Dead Line", c: "#8f2f20", d: "Locked rooms, one phone each. Lie, scam, survive", tag: "3-8 PLAYERS", at: "2026-12-23", k: "bluff" },
    { id: "table", name: "Werewolf at the Table", c: "#5b4a1c", d: "Sit together. Each phone is a secret card", tag: "3-8 PLAYERS", at: "2026-12-23", k: "bluff phone" },
    { id: "screen", name: "Big Screen", c: "#b5502c", d: "Play on a TV with phones as gamepads", tag: "1-7 PHONES", at: "2026-12-23", k: "phone" },
    { id: "chat", name: "Nearby Chat", c: "#15795a", d: "Message with no signal, and friend alerts", tag: "2-8 PEOPLE", at: "2026-12-23", k: "phone" },
    { id: "dungeon", name: "Dungeon Party", c: "#b4531a", d: "Drop into a friend's dungeon and fight together", tag: "2-8 PLAYERS", k: "dungeon" },
    { id: "xray", name: "X-Ray", c: "#0d5f7f", d: "See where your friends are through the walls, or play a hunt", tag: "2-8 PEOPLE", k: "phone map" },
    { id: "guess", name: "Where in Tamarind", c: "#0f6b52", d: "Dropped somewhere in the mall. Guess the spot, closest wins", tag: "2-8 PLAYERS", k: "map" },
    { id: "placemap", name: "Place Map", c: "#17795a", d: "See everyone on one map, in 2D or 3D", tag: "2-8 PEOPLE", k: "map phone" },
  ];
  const DUOS = [
    { id: "connect4", name: "Connect 4", c: "#1864d8", d: "Four in a row wins", tag: "ONLINE" },
    { id: "clock", name: "Stop the Clock", c: "#0ca678", d: "Stop closest to the time", tag: "ONLINE" },
    { id: "checkers", name: "Checkers", c: "#7a3f1d", d: "Jump and crown your pieces", tag: "ONLINE" },
    { id: "dots", name: "Dots & Boxes", c: "#e0608a", d: "Close boxes to claim them", tag: "ONLINE" },
    { id: "bikes", name: "Light Bikes", c: "#0d6f8f", d: "Make them crash into your trail", tag: "ONLINE" },
    { id: "hangman", name: "Hangman", c: "#2b6a52", d: "Guess your friend's word", tag: "ONLINE" },
    { id: "reversi", name: "Reversi", c: "#0b8a55", d: "Trap and flip their discs", tag: "ONLINE" },
    { id: "hotline", name: "Hotline Raid", c: "#4b2690", d: "7 rooms, 6 guests, one phone each. Lie, send the Cleaner, survive the vote.", tag: "BLUFF" },
    { id: "gomoku", name: "Five in a Row", c: "#b07a30", d: "Get 5 stones in a line", tag: "ONLINE" },
    { id: "reflex", name: "Reflex Duel", c: "#e0304f", d: "Tap first when it goes green", tag: "1 PHONE" },
  ];
  const CASINO = [
    { id: "plinko", name: "Plinko", c: "#6a2bd9", d: "Drop the ball, up to 60×", f: "web/plinko.html" },
    { id: "blackjack", name: "Blackjack", c: "#0e7a4d", d: "Beat the dealer to 21", f: "web/blackjack.html" },
    { id: "roulette", name: "Roulette", c: "#9c1c2a", d: "Red, black or one number", f: "web/roulette.html" },
    { id: "coin", name: "Flip & Crash", c: "#2757c9", d: "Coin flip and the rocket", f: "web/lucky-den.html" },
  ];
  // OG: the first games of the app. They sit in their own section at the very bottom of the Games screen
  const OG = [
    { id: "snake", name: "Snake", c: "#3f7d2a", d: "Swipe to turn and eat apples" },
    { id: "2048", name: "2048", c: "#a5822a", d: "Swipe to join the numbers" },
    { id: "bricks", name: "Bricks", c: "#a83a78", d: "Bounce the ball, break the bricks" },
    { id: "blaster", name: "Blaster", c: "#1b3f8a", d: "Blast the rocks in space" },
    { id: "dragon", name: "Dragon Dash", c: "#c2471a", d: "Fly the D.R.E.X. dragon, burn the drones" },
    { id: "whack", name: "Whack", c: "#4f8f2f", d: "Tap the moles, not the bombs" },
    { id: "memory", name: "Memory", c: "#6d28d9", d: "Find all the matching pairs" },
    { id: "higher", name: "Higher or Lower", c: "#17854a", d: "Guess which skin is worth more" },
    { id: "faces-speed", name: "Happy or Sad: Speed", c: "#a87410", d: "Happy or sad? Tap before the time runs out" },
    { id: "tictactoe", name: "Tic-Tac-Toe", c: "#1f5a9c", d: "Three in a row", tag: "2 PLAYERS", nb: 1 },
    { id: "pong", name: "Pong", c: "#0f6f63", d: "First to 7", tag: "2 PLAYERS", nb: 1 },
    { id: "rps", name: "Rock Paper Scissors", c: "#862e9c", d: "First to 3", tag: "2 PLAYERS", nb: 1 },
    { id: "battleship", name: "Battleships", c: "#1c6ea4", d: "Sink your friend's fleet", tag: "2 PLAYERS", nb: 1 },
    { id: "paintbombs", name: "Paint Bombs", c: "#a8335a", d: "A DREX original: bomb and paint the board", tag: "2 PLAYERS", nb: 1 },
    { id: "tug", name: "Tug of War", c: "#b3262e", d: "Tap fast to pull the rope", tag: "1 PHONE", nb: 1 },
    { id: "hockey", name: "Air Hockey", c: "#1c5fb0", d: "Smash the puck in the goal", tag: "1 PHONE", nb: 1 },
    { id: "mathduel", name: "Math Duel", c: "#5a36c4", d: "Fastest right answer wins", tag: "1 PHONE", nb: 1 },
  ];
  const isNew = g => !!g.at && Date.now() - Date.parse(g.at) < 14 * 864e5, src = g => g.f || `games/${g.id}.html`;
  // the games you opened last, newest first (their names), for "Keep playing"
  const recent = n => { let l = []; try { l = JSON.parse(localStorage.getItem("drex-recent") || "[]"); } catch (e) {} l = Array.isArray(l) ? l : []; if (n) { l = [n, ...l.filter(x => x !== n)].slice(0, 8); try { localStorage.setItem("drex-recent", JSON.stringify(l)); } catch (e) {} } return l; };
  // the shelves of the Games screen, in order. Every game stands on one shelf: the ids say which and in what order. Games not named here go to the shelf of their list (def)
  const SHELVES = [
    ["Best of DREX", "fox radar tabledrums tablemoles twomonster lie signal maghunt safe knock wordthief nightbus toytitan oneshot codecity hotcode poker blink mamak plane titantower heist undo klu livewire street", "", 1],
    ["Made for your number", "discduel triangle partners pentagon threegoals eightup nines", ""],
    ["Party", "fox panic letgo spill brain oddword doodle", ""],
    ["Together", "twomonster lie signal poker mamak blink plane titantower heist seat normal side camera9 halfcar years klu survive tower torches dungeon paper dare", ""],
    ["Cars", "klu toytitan seat replay flipcity street touge getaway halfcar king rally carday gap runner", ""],
    ["Adventure", "wordthief nightbus knock oneshot hates echo undo five nightguard bosses headwind skyhook spell planet magnet vaultbreakers", "solo"],
    ["Scan codes", "codecity hotcode scanhunt lastscan barcode", ""],
    ["Camera and phone", "radar tabledrums tablemoles lie maghunt twomonster signal safe knock hates poker livewire blink other bodyball window trick hands go compass", ""],
    ["Quick", "wordthief toytitan oneshot undo plane replay crewofme zoom vault stack flappy blocks mines dig", ""],
    ["Make and listen", "code pads phonk capsule wrapped", ""],
    ["In one room", "radar tabledrums tablemoles twomonster lie signal maghunt guess line table screen dice radio xray placemap chat", "group"],
    ["2 players", "", "duos"], ["Cards", "", "cards"], ["Casino", "", "casino"], ["OG", "", "og"],
  ].map(([n, ids, def, best]) => ({ n, ids: ids.split(" ").filter(Boolean), def, best }));
  const pins = id => { let l = []; try { l = JSON.parse(localStorage.getItem("drex-pins") || "[]"); } catch (e) {} l = Array.isArray(l) ? l : []; if (id) { l = l.includes(id) ? l.filter(x => x !== id) : [id, ...l].slice(0, 9); try { localStorage.setItem("drex-pins", JSON.stringify(l)); } catch (e) {} } return l; };
  // your own groups of games: [{ i: number, n: name, g: [game ids in your order] }]. A group can travel in a link: ?group=Name~id.id.id
  const gameSets = l => { if (l) { try { localStorage.setItem("drex-groups", JSON.stringify(l.slice(0, 24))); } catch (e) { toast("Couldn't save on this device."); } return l; } try { l = JSON.parse(localStorage.getItem("drex-groups") || "[]"); } catch (e) {} return Array.isArray(l) ? l.filter(q => q && q.i && q.n && Array.isArray(q.g)) : []; };
  let sentGroup = null; { const m = /^([^~]{1,60})~([\w.-]{1,900})$/.exec(new URLSearchParams(location.search).get("group") || ""); if (m && !PANE) { sentGroup = { n: m[1].slice(0, 24), g: [...new Set(m[2].split("."))].slice(0, 60) }; try { history.replaceState(history.state, "", location.pathname + location.hash); } catch (e) {} const w = setInterval(() => { if (document.body.classList.contains("gated") || !el || !el.isConnected) return; clearInterval(w); if (sentGroup && !el.classList.contains("inapp")) arcade(); }, 700); } }
  let arcF = "All", arcS = "", arcP = 0, arcO = null;   // stays while DREX is open, so Back brings you to the same list. arcP: the group you're picking games for, arcO: changing the order
  function arcade(same) { if (!same) { arcP = 0; arcO = null; }
    const best = id => { try { return +(localStorage.getItem("drex-arcade-" + id) || 0); } catch (e) { return 0; } }, note = g => { const b = best(g.id); return b && !g.nb ? (g.s ? g.s(b) : "BEST " + b.toLocaleString("en")) : isNew(g) ? "NEW" : "SOLO"; };
    const go = (g, f) => () => { recent(g.name); frame(g.name, f || src(g)); }, mk = (l, k, tag, f) => l.map(g => ({ ...g, k: k + " " + (g.k || ""), tag: isNew(g) && f !== 1 ? "NEW · " + tag(g) : tag(g), open: go(g) }));
    const L = { cards: mk(CARDS, "card friends online", () => "ONLINE"), group: mk(GROUP.filter(g => g.id !== "placemap" && !(guest() && /^(radio|xray)$/.test(g.id))), "friends", g => g.tag), solo: mk(GAMES, "solo", note, 1).concat({ id: "gap", name: "Gap Runner", c: "#ffa53a", d: "Weave through traffic", tag: "DREX", k: "cars race quick friends online", open: go({ name: "Gap Runner" }, "game.html") }), casino: guest() ? [] : mk(CASINO, "casino", () => "CC"), duos: mk(DUOS, "friends 2 players quick", g => g.tag), og: OG.map(g => mk([g], g.nb ? "og old classic friends 2 players quick" : "og old classic quick", g.nb ? g => g.tag : g => best(g.id) ? note(g) : "OG", 1)[0]) };
    // how many people can play it, from what stands on the card ("2-8 PLAYERS")
    const CARD = { faces: [3, 3], eights: [2, 6] }, room = g => { if (L.cards.includes(g)) return CARD[g.id] || [3, 6]; if (L.duos.includes(g) || g.k.startsWith("og") && g.nb) return [2, 2]; const m = /(\d+)(?:-(\d+))? (?:PLAYERS?|PEOPLE|PHONES)/.exec(g.tag || ""); return m ? [+m[1], +(m[2] || m[1])] : [1, 1]; }, fits = n => ALL.filter(g => { const [a, b] = room(g); return n >= a && n <= b; }).sort((a, b) => room(b)[0] - room(a)[0] || (b.at || "").localeCompare(a.at || ""));
    const ALL = [...L.solo, ...L.group, ...L.cards, ...L.duos, ...L.casino, ...L.og], low = t => String(t).toLowerCase(), byId = id => ALL.find(g => g.id === id);
    // each game on its shelf. A game may be named on two (Half a Car is a car game too), the rest go where their list belongs
    const named = new Set(SHELVES.flatMap(q => q.best ? [] : q.ids)), shelf = q => q.ids.map(byId).filter(Boolean).concat((L[q.def] || []).filter(g => !named.has(g.id)).sort((a, b) => (b.at || "").localeCompare(a.at || "")));
    const fresh = ALL.filter(g => isNew(g)).sort((a, b) => b.at.localeCompare(a.at));
    // what stands under the name: your best, or for how many people it is
    const sub = g => { const t = String(g.tag || "").replace(/^NEW( · )?/, ""), v = !t || t === "SOLO" ? (/friends|online|coop/.test(g.k) ? "1 or more" : "1 player") : t; return /^[A-Z0-9 -]+$/.test(v) && !/^(CC|1V1|OG|DREX)$/.test(v) ? v[0] + v.slice(1).toLowerCase() : v; };
    const grp = i => gameSets().find(q => q.i === +i), inG = id => { const q = grp(arcP); return !!q && q.g.includes(id); }, change = (i, f) => { const l = gameSets(), q = l.find(x => x.i === +i); if (q) { f(q); gameSets(l); } }, num = n => n + (n === 1 ? " game" : " games"), pic = g => g.img || `games/covers/${g.id}.webp`;
    const tile = q => { const l = q.g.map(byId).filter(Boolean); return `<button class="arcg gt grp" data-g="${q.i}"><span class="ph">${[0, 1, 2, 3].map(i => l[i] ? `<img src="${pic(l[i])}" alt="" loading="lazy">` : "<s></s>").join("")}</span><b>${esc(q.n)}</b><small>${num(l.length)}</small></button>`; };
    const card = g => `<button class="arcg gt${arcP && inG(g.id) ? " tick" : ""}${arcO && arcO.id === g.id ? " lift" : ""}" data-n="${esc(g.name)}" style="--g:${g.c}"><span class="ph"><img src="${g.img || `games/covers/${g.id}.webp`}" alt="" loading="lazy" width="480" height="300">${g.at && Date.now() - Date.parse(g.at) < 3 * 864e5 ? '<i class="new">New</i>' : ""}</span><b>${esc(g.name)}</b><small>${esc(sub(g))}</small></button>`;
    const sec = (t, l, all) => l.length ? `<div class="arch2"><h3>${t}</h3>${all ? `<button data-f="${t}">All ${all}</button>` : ""}</div><div class="arcgrid three">${l.map(card).join("")}</div>` : "";
    const s = screen("Games", `<div class="arcwrap"><div class="arcbar"><input class="arcs" id="arcS" type="search" placeholder="Search ${ALL.length} games" aria-label="Search games" autocomplete="off" value="${esc(arcS)}"><div class="lbchips arcf">${["All", "New", ...SHELVES.filter(q => q.n !== "Casino" || !guest()).map(q => q.n)].map(n => `<button data-f="${n}">${n}</button>`).join("")}</div></div><div class="arctop howmany"><button id="arcN">How many of you are there?</button></div><div class="arctop three"${guest() ? ' style="grid-template-columns:1fr"' : ""}><button id="arcR">Surprise me</button><button id="arcLb" ${guest() ? "hidden" : ""}>Best scores</button><button id="arcQ" ${guest() ? "hidden" : ""}>Missions</button></div><div id="arcB"></div><div class="arcpick" hidden><span></span><button data-gp="done">Done</button></div></div>`, "arcade", same, () => arcade(true));
    const box = s.querySelector("#arcB"), wrap = s, draw = () => {
      const G = arcF[1] === ":" ? grp(arcF.slice(2)) : null, mine = gameSets(), chips = s.querySelector(".arcf"), pk = s.querySelector(".arcpick"), pg = arcP && grp(arcP); chips.querySelectorAll("[data-m]").forEach(b => b.remove()); chips.children[1].insertAdjacentHTML("afterend", mine.map(q => `<button data-m data-f="g:${q.i}">${esc(q.n)}</button>`).join("")); if (!pg) arcP = 0; pk.hidden = !pg; if (pg) pk.firstElementChild.textContent = `${num(pg.g.length)} in ${pg.n}`;
      const NP = /^p:(\d+)$/.exec(arcF); if (arcF !== "All" && arcF !== "New" && !G && !NP && !SHELVES.some(q => q.n === arcF)) arcF = "All"; s.querySelectorAll(".arcf button").forEach(b => b.classList.toggle("on", !arcS && b.dataset.f === arcF)); s.querySelectorAll(".arcbar ~ .arctop").forEach(e => e.hidden = !!arcS || arcF !== "All" && !(NP && e.classList.contains("howmany")) || !!arcP); s.querySelector("#arcN").textContent = NP ? `${NP[1]} of you. Change` : "How many of you are there?";
      if (arcS) { const q = low(arcS).split(/\s+/).filter(Boolean), rate = g => q.reduce((n, w) => n + (low(g.name).startsWith(w) ? 4 : 0) + (new RegExp("\\b" + w.replace(/\W/g, "") + "s?\\b").test(low(g.name + " " + g.d + " " + g.k)) ? 5 : 0) + (low(g.name).includes(w) ? 2 : 0), 0), hit = ALL.filter(g => q.every(w => low(g.name + " " + g.d + " " + g.k).includes(w))).sort((x, y) => rate(y) - rate(x));
        box.innerHTML = sec(hit.length + (hit.length === 1 ? " game" : " games"), hit) || `<div class="note big">No game called that. Try a shorter word, like "car".</div>`; }
      else if (G) { const l = G.g.map(byId).filter(Boolean); box.innerHTML = `<div class="arcgh"><h3>${esc(G.n)}</h3><div class="arctop three"><button data-gp="any" ${l.length ? "" : "disabled"}>Surprise me</button><button data-gp="add">Add games</button><button data-gp="share" ${l.length ? "" : "disabled"}>Share</button></div>${arcO ? `<p>${arcO.id ? "Now tap where it should go." : "Tap the game you want to move."}</p>` : ""}</div>${l.length ? `<div class="arcgrid three">${l.map(card).join("")}</div>` : `<div class="note big">No games in here yet.</div>`}<div class="arcgo">${l.length > 1 ? `<button data-gp="order">${arcO ? "Done moving" : "Change the order"}</button>` : ""}<button data-gp="name">Rename</button><button data-gp="del">Delete group</button></div>`; }
      else if (NP) { const l = fits(+NP[1]); box.innerHTML = sec(`${num(l.length)} for ${NP[1]}`, l); }
      else if (arcF !== "All") box.innerHTML = sec(arcF, arcF === "New" ? fresh : shelf(SHELVES.find(q => q.n === arcF)));
      else { const p = pins().map(byId).filter(Boolean), r = recent().map(n => ALL.find(g => g.name === n)).filter(g => g && !p.includes(g)).slice(0, 3); const got = sentGroup && sentGroup.g.map(byId).filter(Boolean); box.innerHTML = (arcP ? "" : (got && got.length ? `<div class="arcgot"><b>${esc(sentGroup.n)}</b><p>Somebody sent you this group: ${num(got.length)}.</p><div><button data-gp="yes">Add to my groups</button><button data-gp="no">No thanks</button></div></div>` : "") + `<div class="arch2"><h3>My groups</h3></div><div class="arcgrid three">${mine.map(tile).join("")}<button class="arcg gt grp new" data-gp="new"><span class="ph"><u></u></span><b>New group</b><small>Pick the games</small></button></div>`) + sec("Pinned", p) + sec("Keep playing", r) + sec("New", fresh.slice(0, 6), fresh.length > 6 ? fresh.length : 0) + SHELVES.map(q => { const l = shelf(q); return sec(q.n, l.slice(0, 6), l.length > 6 ? l.length : 0); }).join("") + `<p class="arcnote">Hold a game to pin it, put it in a group or see what it is.</p>`; }
    }, only = f => { beep(700, .03); arcS = s.querySelector("#arcS").value = ""; arcF = f; arcO = null; draw(); wrap.scrollTop = 0; const on = s.querySelector(".arcf .on"); if (on) on.scrollIntoView({ inline: "center", block: "nearest" }); }; draw();
    // a sheet from below, the same one for everything
    const sheet = (html, f) => { const o = s.querySelector(".arcinfo"); o && o.remove(); const e = document.createElement("div"); e.className = "arcinfo"; e.innerHTML = `<div role="dialog">${html}</div>`; s.append(e); beep(620, .05); e.onclick = x => { if (x.target === e) return e.remove(); const a = x.target.closest("[data-a]"); if (a) { beep(820, .05); if (f(a.dataset.a, a, e) !== 1) e.remove(); } }; return e; };
    const askName = (t, v, ok, f) => { const e = sheet(`<h3>${t}</h3><input class="arcs" maxlength="24" placeholder="Name of the group" aria-label="Name of the group" autocomplete="off" value="${esc(v)}">${v ? "" : `<div class="arcs2">${["My best", "With friends", "Best cars", "Short games", "Late night"].filter(n => !gameSets().some(q => q.n === n)).map(n => `<button data-a="=${n}">${n}</button>`).join("")}</div>`}<button class="a" data-a="ok">${ok}</button>`, a => { const i = e.querySelector("input"); if (a[0] === "=") { i.value = a.slice(1); return 1; } const n = i.value.trim().slice(0, 24); if (!n) { i.focus(); return 1; } f(n); }); e.querySelector("input").onkeydown = k => { if (k.key === "Enter") e.querySelector(".a").click(); }; };
    const newGroup = id => { if (gameSets().length >= 24) return toast("24 groups is the most. Delete one first."); askName("New group", "", id ? "Make it" : "Next: pick games", n => { const i = Date.now(); gameSets([...gameSets(), { i, n, g: id ? [id] : [] }]); if (id) { toast("Added to " + esc(n)); draw(); } else { only("All"); arcP = i; draw(); } }); };
    const putIn = g => { const rows = () => gameSets().map(q => `<button class="r${q.g.includes(g.id) ? " on" : ""}" data-a="${q.i}">${esc(q.n)}<i>${num(q.g.length)}</i></button>`).join(""), e = sheet(`<h3>${esc(g.name)}</h3><p>Tap the groups it belongs in.</p><section>${rows()}</section><button data-a="new">New group</button><button class="a" data-a="ok">Done</button>`, a => { if (a === "new") return void setTimeout(() => newGroup(g.id)); if (a === "ok") return void draw(); change(a, q => { q.g = q.g.includes(g.id) ? q.g.filter(x => x !== g.id) : [...q.g, g.id]; }); e.querySelector("section").innerHTML = rows(); return 1; }); };
    const act = async a => { const G = arcF[1] === ":" ? grp(arcF.slice(2)) : null; beep(820, .05);
      if (a === "new") return newGroup(); if (a === "no") { sentGroup = null; return draw(); } if (a === "yes") { const i = Date.now(); gameSets([...gameSets(), { i, n: sentGroup.n, g: sentGroup.g.filter(byId) }]); sentGroup = null; return only("g:" + i); }
      if (a === "done") { const i = arcP; arcP = 0; return only("g:" + i); } if (!G) return;
      if (a === "add") { only("All"); arcP = G.i; draw(); } if (a === "order") { arcO = arcO ? null : { id: "" }; draw(); }
      if (a === "any") { const l = G.g.map(byId).filter(Boolean); info(l[Math.floor(Math.random() * l.length)]); }
      if (a === "name") askName("Rename", G.n, "Save", n => { change(G.i, q => { q.n = n; }); draw(); });
      if (a === "del") sheet(`<h3>Delete ${esc(G.n)}?</h3><p>The games stay in DREX. Only the group goes.</p><button class="a" data-a="y">Delete group</button><button data-a="n">Keep it</button>`, x => { if (x === "y") { gameSets(gameSets().filter(q => q.i !== G.i)); only("All"); } });
      if (a === "share") { const url = `${location.origin}${location.pathname}?group=${encodeURIComponent(G.n.replace(/~/g, " "))}~${G.g.join(".")}`, text = `My DREX games: ${G.n}`; if (navigator.share) try { return await navigator.share({ text, url }); } catch (e) { if (e.name === "AbortError") return; } try { await navigator.clipboard.writeText(url); toast("Link copied"); } catch (e) { toast("Couldn't copy the link."); } } };
    // hold a game: what it is, pin it, see the scores
    const info = g => { const old = s.querySelector(".arcinfo"); old && old.remove(); const e = document.createElement("div"), on = pins().includes(g.id), board = BOARD.some(b => b.id === g.id); e.className = "arcinfo"; e.innerHTML = `<div role="dialog" aria-label="${esc(g.name)}"><img src="${g.img || `games/covers/${g.id}.webp`}" alt=""><h3>${esc(g.name)}</h3><p>${esc(g.d)}</p><small>${esc(sub(g))}</small><button class="a" data-a="play">Play</button><div><button data-a="grp">Add to a group</button><button data-a="pin">${on ? "Unpin" : "Pin"}</button>${board ? '<button data-a="lb">Best scores</button>' : ""}</div></div>`; s.append(e); beep(620, .05); e.onclick = x => { const a = x.target.closest("[data-a]"); if (!a && x.target !== e) return; e.remove(); if (!a) return; beep(820, .05); if (a.dataset.a === "play") g.open(); if (a.dataset.a === "pin") { pins(g.id); draw(); } if (a.dataset.a === "grp") { if (gameSets().length) putIn(g); else newGroup(g.id); } if (a.dataset.a === "lb") leaderboard(g.id); }; };
    let hold = 0, held = false; const find = e => { const b = e.target.closest(".arcg"); return b && ALL.find(x => x.name === b.dataset.n); }, stop = () => clearTimeout(hold); box.addEventListener("pointerdown", e => { const g = find(e); held = false; stop(); if (g) hold = setTimeout(() => { held = true; info(g); }, 480); }); for (const n of ["pointerup", "pointercancel", "pointerleave"]) box.addEventListener(n, stop); let py = 0; box.addEventListener("pointerdown", e => { py = e.clientY; }); box.addEventListener("pointermove", e => { if (Math.abs(e.clientY - py) > 9) stop(); }); box.addEventListener("contextmenu", e => { const g = find(e); if (g) { e.preventDefault(); if (!s.querySelector(".arcinfo")) { stop(); held = true; info(g); } } });
    box.onclick = e => { const f = e.target.closest("[data-f]"); if (f) return only(f.dataset.f); const p = e.target.closest("[data-gp]"); if (p) return act(p.dataset.gp); const q = e.target.closest("[data-g]"); if (q) return only("g:" + q.dataset.g); if (held) { held = false; return; } const g = find(e); if (!g) return; beep(820, .05);
      if (arcP) { change(arcP, q => { q.g = q.g.includes(g.id) ? q.g.filter(x => x !== g.id) : [...q.g, g.id].slice(0, 60); }); const y = wrap.scrollTop; draw(); wrap.scrollTop = y; return; }
      if (arcO) { if (!arcO.id) arcO.id = g.id; else { const id = arcO.id; if (id !== g.id) change(arcF.slice(2), q => { const to = q.g.indexOf(g.id); q.g = q.g.filter(x => x !== id); q.g.splice(to, 0, id); }); arcO.id = ""; } return draw(); }
      g.open(); }; s.querySelector(".arcpick").onclick = e => { if (e.target.closest("[data-gp]")) act("done"); };
    s.querySelector("#arcS").oninput = e => { arcS = e.target.value.trim(); draw(); };
    s.querySelector(".arcf").onclick = e => { const b = e.target.closest("[data-f]"); if (b) only(b.dataset.f); };
    s.querySelector("#arcN").onclick = () => sheet(`<h3>How many of you are there?</h3><p>You get every game that works for that many. Friends without an account can join as guests.</p><div class="nums">${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => `<button data-a="${n}">${n}</button>`).join("")}</div>`, a => only("p:" + a));
    s.querySelector("#arcQ").onclick = () => { beep(820, .05); frame("Missions", "games/missions.html"); };
    s.querySelector("#arcLb").onclick = () => { beep(820, .05); leaderboard(BOARD[0].id); };
    // any game you haven't opened lately
    s.querySelector("#arcR").onclick = () => { const r = recent(), l = ALL.filter(g => !r.includes(g.name) && !/casino|skins/i.test(g.k + g.tag) && g.id !== "roblox" && g.id !== "chat"); info(l[Math.floor(Math.random() * l.length)]); };
    const on = s.querySelector(".arcf .on"); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
  }
  // ---------- Leaderboards: everyone's best score in each 1-player game ----------
  const BOARD = GAMES.concat(CARDS, OG).filter(g => !g.nb);
  async function leaderboard(game, same) {
    const g = BOARD.find(x => x.id === game) || BOARD[0];
    const s = screen("Leaderboards", `<div class="lbchips">${BOARD.map(x => `<button data-id="${x.id}" class="${x.id === g.id ? "on" : ""}">${esc(x.name)}</button>`).join("")}</div><div class="lblist" id="lbL"><div class="note">Loading…</div></div>`, "arcade lb", same, () => leaderboard(g.id, true));
    s.querySelectorAll(".lbchips button").forEach(b => b.onclick = () => { beep(700, .03); leaderboard(b.dataset.id, true); });
    const on = s.querySelector(".lbchips .on"); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
    const box = s.querySelector("#lbL");
    if (!Cloud.sb || !Cloud.user) { box.innerHTML = `<div class="note big">Log in to see the leaderboards.</div>`; return; }
    let { data, error } = await Cloud.sb.from("arcade_scores").select("best,user_id,updated_at,profiles(username,name)").eq("game", g.id).order("best", { ascending: false }).limit(25);
    if (!box.isConnected) return;
    if (error) { box.innerHTML = `<div class="note big">${/relation|does not exist|schema cache/i.test(error.message) ? "Leaderboards aren't switched on yet." : "Couldn't load the leaderboard. Try again in a moment."}</div>`; return; }
    data = Array.isArray(data) ? data : [];
    let mine = data.findIndex(r => r.user_id === Cloud.user.id), myRow = null;
    if (mine < 0) { const r = await Cloud.sb.from("arcade_scores").select("best").eq("game", g.id).eq("user_id", Cloud.user.id).maybeSingle(); if (r.data) { const c = await Cloud.sb.from("arcade_scores").select("user_id", { count: "exact", head: true }).eq("game", g.id).gt("best", r.data.best); myRow = { rank: (c.count || 0) + 1, best: r.data.best }; } }
    const medal = i => `${i + 1}`;
    box.innerHTML = (data.length ? data.map((r, i) => `<div class="lbrow${r.user_id === Cloud.user.id ? " me" : ""}"><span class="lbr">${medal(i)}</span><span class="lbn"><b>${esc(r.profiles ? r.profiles.name || r.profiles.username : "Player")}</b><small>@${esc(r.profiles ? r.profiles.username : "")}</small></span><span class="lbs">${g.s ? g.s(r.best) : r.best.toLocaleString()}</span></div>`).join("")
      : `<div class="note big">No scores yet for ${esc(g.name)}. Play it and be first!</div>`)
      + (myRow ? `<div class="lbrow me"><span class="lbr">${myRow.rank}</span><span class="lbn"><b>You</b></span><span class="lbs">${g.s ? g.s(myRow.best) : myRow.best.toLocaleString()}</span></div>` : "")
      + `<button class="pill lbplay" id="lbPlay">PLAY ${esc(g.name.toUpperCase())}</button>`;
    box.querySelector("#lbPlay").onclick = () => { beep(820, .05); recent(g.name); frame(g.name, src(g)); };
  }
  // ---------- My Games: DREX's own Roblox games and the Unreal Engine one, with pictures, characters and codes ----------
  const PG = n => `pics/games/${n}.webp`;
  const RBX = [
    { id: "kd", name: "Kitchen Defence", isNew: 1, img: PG("kd-icon"), place: "105768732432349", tag: "TOWER DEFENCE", c: "#c2571f",
      d: "Bugs want your cake! Build toasters, ketchup bottles and popcorn pots to stop them, and squash the rest with your spatula. A boss every ten waves.", codes: ["DREX", "MYGAMES"], pics: ["kd-1", "kd-2"], chars: [] },
    { id: "mh", name: "Monster Hotel", isNew: 1, img: PG("mh-icon"), place: "92231816738350", tag: "TYCOON", c: "#6a3fa0",
      d: "Run a hotel for ghosts, zombies and dragons. Check them in, bring them brain jelly and spider soup, mop up the slime, and build it four floors high.", codes: ["DREX", "MYGAMES"], pics: ["mh-1", "mh-2"], chars: [] },
    { id: "cc", name: "Colour Clash", isNew: 1, img: PG("cc-icon"), place: "112663798052330", tag: "PARTY GAME", c: "#c22f8a",
      d: "Paint the biggest piece of a giant sheet of paper. Run out, draw a loop and get home before somebody cuts your line.", codes: ["DREX", "MYGAMES"], pics: ["cc-1", "cc-2"], chars: [] },
    { id: "wp", name: "Wall Panic!", isNew: 1, img: PG("wp-icon"), place: "108203283874571", tag: "PARTY GAME", c: "#c2417f",
      d: "A giant wall is coming with holes in it. Run to one, copy its pose, or end up in the slime. Last one standing wins.", codes: ["DREX", "MYGAMES"], pics: ["wp-1", "wp-2"], chars: [] },
    { id: "rt", name: "Rocket Toilet", isNew: 1, img: PG("rt-icon"), place: "73634100090713", tag: "FLYING", c: "#2563a8",
      d: "Flush to take off. Fly through rings, dodge cows and UFOs, and ride your toilet past the Moon, the Candy Planet and a black hole to the Golden Throne.", codes: ["DREX", "MYGAMES"], pics: ["rt-1", "rt-2", "rt-3"], chars: [] },
    { id: "bh", name: "My Pet Black Hole", isNew: 1, img: PG("bh-icon"), place: "122481930889179", tag: "GROW", c: "#6d28d9",
      d: "Your pet starts by eating socks. Then cars. Then a whole city, and then the stars. Eight places and lots of golden snacks.", codes: ["DREX", "MYGAMES"], pics: ["bh-1", "bh-2"], chars: [] },
    { id: "st", name: "Storm Train", isNew: 1, img: PG("st-icon"), place: "124725146404734", tag: "TEAMWORK", c: "#a3372b",
      d: "A huge storm is chasing your train. Feed the fire, fix what breaks, blast the rocks and keep rolling, alone with robots or with friends.", codes: ["DREX", "MYGAMES"], pics: ["st-1", "st-2"], chars: [] },
    { id: "lb", name: "Look Busy!", isNew: 1, img: PG("lb-icon"), place: "90417317567944", tag: "SNEAKY", c: "#2f6fb5",
      d: "Play games at your desk, but let go before the boss sees you. Five bosses, from Mr Grumble to a robot whose head spins round.", codes: ["DREX", "MYGAMES"], pics: ["lb-1", "lb-2"], chars: [] },
    { id: "sg", name: "Shhh! Sleeping Giant", isNew: 1, img: PG("sg-icon"), place: "116234600808354", tag: "SNEAKY", c: "#2f7a4a",
      d: "Climb a giant while he sleeps and steal his treasure. Make too much noise and he wakes up.", codes: ["DREX", "MYGAMES"], pics: ["sg-1", "sg-2"], chars: [] },
    { id: "bd", name: "Boss for a Day", isNew: 1, img: PG("bd-icon"), place: "70901839166447", tag: "FIGHTING", c: "#a32638",
      d: "This time you are the big boss. Smash, roar and breathe fire at waves of heroes, and pick a new evil plan after each one.", codes: ["DREX", "MYGAMES"], pics: ["bd-1", "bd-2"], chars: [] },
    { id: "of", name: "One More Floor", isNew: 1, img: PG("of-icon"), place: "106159369400273", tag: "LUCK", c: "#b7791f",
      d: "Grab the gold and get back to the lift in time. Go home with it, or risk one more floor?", codes: ["DREX", "MYGAMES"], pics: ["of-1", "of-2"], chars: [] },
    { id: "cd", name: "Cats vs Dogs 1v1", isNew: 1, img: PG("cd-icon"), place: "16836275959", tag: "1V1", c: "#0f8a8a",
      d: "Run to the chest, get a random weapon and beat the other pet. Twelve modes, nineteen weapons and nine maps.", codes: [], pics: ["cd-1", "cd-2"], chars: [] },
    { id: "ls", name: "Last Slice", isNew: 1, img: PG("ls-icon"), place: "95426597060000", tag: "PARTY GAME", c: "#c2571a",
      d: "You are standing on a pizza and somebody is eating it. Shove the others and be on the last slice.", codes: ["DREX", "MYGAMES"], pics: ["ls-1", "ls-2"], chars: [] },
    { id: "dc", name: "Don't Drop the Cake", isNew: 1, img: PG("dc-icon"), place: "77486284544470", tag: "BALANCE", c: "#b83280",
      d: "Carry a wobbly cake across town. The taller it gets, the more it pays, if it arrives.", codes: ["DREX", "MYGAMES"], pics: ["dc-1", "dc-2"], chars: [] },
    { id: "to", name: "Torches Out", isNew: 1, mine: 1, img: PG("to-icon"), place: "132168439553619", tag: "DUNGEON", c: "#7a2e12",
      d: "Wake the rune stones and get out. Your torch lets you see, but it lets the hunter see you too.", codes: [], pics: ["to-1", "to-2"], chars: [], play: ["torches", "Play the DREX version now"] },
    { id: "mg", name: "Magnet for Robots", img: PG("mg-icon"), place: "87002703389836", tag: "ROBOTS", c: "#be185d",
      d: "Fire a giant magnet, win the tug of war and put your robots to work. Mix any two into a new one and beat the Mega Bot with the whole server.", codes: ["ROBOT", "MAGNET"], pics: ["mg-1", "mg-2", "mg-3", "mg-4"], chars: [], play: ["magnet", "Play it here in DREX"] },
    { id: "sk", name: "Skyhook", img: PG("sk-icon"), place: "124758117988603", tag: "SPY STORY", c: "#2f8f86",
      d: "You're a courier with a grapple hook, and Captain Vale owns the sky. Eight spy missions, big robot bosses, side jobs and three endings. For ages 16 and up on Roblox.", codes: [], pics: ["sk-1", "sk-2", "sk-3", "sk-4"], chars: [], play: ["skyhook", "Play it here in DREX"] },
    { id: "dig", name: "Dig to the Vault", img: "icons/rbx-dig.jpg", place: "107112033949597", tag: "DIGGING", c: "#d97706",
      d: "Dig 500m down, sell your ores, and break the golden Vault with the whole server. Then prestige for permanent bonuses.", codes: ["DIG", "VAULT", "RELEASE"],
      pics: ["dig-vault", "dig-surface", "dig-gold", "dig-door"], chars: [["dig-miner", "The Miner", "Found Vaultium at 300m"]], play: ["dig", "Play Vault Digger here"] },
    { id: "vb", name: "Vaultbreakers", img: "icons/rbx-vaultbreakers.jpg", place: "98578764390774", tag: "DUNGEONS", c: "#4338ca",
      d: "Break into the vault, grab the gold and get out alive. Squad up with friends or go solo.", codes: ["RELEASE", "VAULT"],
      pics: ["vb-key", "vb-fight"], chars: [["vb-fighter", "Fighter", "Sturdy melee tank"], ["vb-rogue", "Rogue", "Fast, sneaky, huge burst"], ["vb-ranger", "Ranger", "Traps and volleys"], ["vb-wizard", "Wizard", "Fire and frost"], ["vb-cleric", "Cleric", "Heals and shields"], ["vb-barbarian", "Barbarian", "Rage and leap"], ["vb-warlock", "Warlock", "Drains life"], ["vb-hunter", "The Hunter", "Comes if you stay too long"], ["vb-lich", "Lich King", "Boss of the old vault"]], play: ["vaultbreakers", "Play the 2D version here"] },
    { id: "bt", name: "Battles", img: PG("bt-icon"), place: "99513036756871", tag: "FIGHTING", c: "#b45309",
      d: "Everyone gets a random weapon and an ability. Fight it out in the arena, find the traitor, or play the bot modes on your own.", codes: [],
      pics: ["bt-1", "bt-2", "bt-arena"], chars: [["bt-red", "Red", "Big sword"], ["bt-blue", "Blue", "Blaster"], ["bt-pink", "Pink", "Whatever she's given"]] },
    { id: "fd", name: "FD's Game", img: PG("fd-icon"), place: "91559309335714", tag: "SANDBOX", c: "#0e7490",
      d: "Open the spawn menu and make cars, weapons and buildings in one huge random world. Play Murder Mystery with friends.", codes: [], pics: ["fd-1", "fd-2"], chars: [] },
    { id: "hw", name: "Headwind", mine: 1, img: PG("hw-icon"), place: "123721791674028", tag: "ADVENTURE", c: "#b8621b",
      d: "Drive a walking base across a cyberpunk desert, shoot from its deck and board the raiders'. Five guns, five missions and three bosses.", codes: [], pics: ["hw-1"], chars: [], play: ["headwind", "Play the DREX version now"] },
    { id: "cs", name: "Cart Crash", mine: 1, img: PG("cs-icon"), place: "109396157884668", tag: "RACING", c: "#c2571f",
      d: "Race shopping carts down the hill. Hop over junk, land a flip for a turbo, and watch out for bananas.", codes: ["DREX", "MYGAMES"], pics: ["cs-1", "cs-2"], chars: [] },
    { id: "sf", name: "Sky Fishing", mine: 1, img: PG("sf-icon"), place: "80206723232754", tag: "FISHING", c: "#2b7fae",
      d: "Fish from islands in the sky. 40 kinds of fish, five floating islands, and a Sky Whale that makes everybody lucky.", codes: ["DREX", "MYGAMES"], pics: ["sf-1", "sf-2"], chars: [] },
    { id: "gg", name: "Giant Garden", mine: 1, img: PG("gg-icon"), place: "70980593870523", tag: "GROW", c: "#4d8a2b",
      d: "Grow the biggest vegetable in the world. Plant, water, wait, and keep the moles away.", codes: ["DREX", "MYGAMES"], pics: ["gg-1", "gg-2"], chars: [] },
    { id: "dt", name: "Dragon Thieves!", mine: 1, img: PG("dt-icon"), place: "131027844986443", tag: "SNEAKY", c: "#5b3f8c",
      d: "Steal from the dragon. Steal from your friends. Just don't wake it up.", codes: [], pics: ["dt-1", "dt-2"], chars: [] },
    { id: "pw", name: "Pillow War!", mine: 1, img: PG("pw-icon"), place: "77430127841328", tag: "TEAMS", c: "#b0487f",
      d: "Pink against Blue in a giant bedroom. Put the other team to sleep with pillows and bring the teddy home.", codes: [], pics: ["pw-1", "pw-2"], chars: [] },
    { id: "sr", name: "Slime Rising!", mine: 1, img: PG("sr-icon"), place: "83834386283812", tag: "CLIMBING", c: "#2f8f4a",
      d: "Climb! The slime is coming. A new tower every round, with trampolines and steps that break.", codes: [], pics: ["sr-1", "sr-2"], chars: [] },
    { id: "sh", name: "Spot the Human!", mine: 1, img: PG("sh-icon"), place: "81354472657883", tag: "HIDING", c: "#5a6a86",
      d: "Everybody looks like a robot. Some of them are people. Hide by acting like one, or be the Inspector.", codes: [], pics: ["sh-1", "sh-2"], chars: [] },
    { id: "pb", name: "Pass the Bomb!", mine: 1, img: PG("pb-icon"), place: "84082563085941", tag: "PARTY GAME", c: "#b3372b",
      d: "You have the bomb? Touch somebody, quick. The last one standing wins.", codes: [], pics: ["pb-1", "pb-2"], chars: [] },
    { id: "hs", name: "Hamster Sumo!", mine: 1, img: PG("hs-icon"), place: "104113016932240", tag: "PARTY GAME", c: "#c2741f",
      d: "Bonk the other hamsters into the bath. The more they're hit, the further they fly.", codes: [], pics: ["hs-1", "hs-2"], chars: [] },
    { id: "dd", name: "Disco Drop!", mine: 1, img: PG("dd-icon"), place: "138235154129336", tag: "PARTY GAME", c: "#8a2fb0",
      d: "Red! Blue! Pink! Stand on the right colour before the floor drops.", codes: [], pics: ["dd-1", "dd-2"], chars: [] },
    { id: "gt", name: "Goo Tag!", mine: 1, img: PG("gt-icon"), place: "118545710757787", tag: "TAG", c: "#3f8f2f",
      d: "One goo monster, and everybody it touches turns to goo too. Use soap to wash them clean.", codes: [], pics: ["gt-1", "gt-2"], chars: [] },
    { id: "tv", name: "Bluff Tavern", img: "games/covers/dice.webp", tag: "COMING SOON", c: "#7c2d12",
      d: "Hidden dice, big lies. Sit at a table, bet on everyone's dice and call out the liars.", codes: [], pics: [], chars: [], play: ["dice", "Try the dice game here"] },
  ];
  // Unreal Engine version of Vaultbreakers. Screenshots: put pics/games/ue-*.webp in the repo and add their names here.
  const UE_SHOTS = ["ue-boss", "ue-slam", "ue-lobby", "ue-class"];
  const UI = {
    sword: '<path d="M19 2l3 3L11 16l-3-3zM7 12l5 5-1.500 1.500-1.700-1.700L5 20.600 3.400 19l3.800-3.800-1.700-1.700z"/>', axe: '<path d="M11 3h2.500v18H11z"/><path d="M13.500 4c5-1 7 2 7 5s-2 6-7 5zM11 4C6 3 4 6 4 9s2 6 7 5z"/>', dagger: '<path d="M10.500 14V6L12 2l1.500 4v8zM7 14h10v2H7zM11 16h2v5h-2z"/>',
    bow: '<path d="M6 2c12 3 12 17 0 20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 2v20M2 12h17M16 9l4 3-4 3" fill="none" stroke="currentColor" stroke-width="1.500"/>', staff: '<circle cx="15" cy="6" r="4"/><path d="M13 8l2 2L6 22l-2-1.500z"/>', cross: '<path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z"/>',
  };
  const UE = {
    classes: [["Fighter", "sword", "#64748b", "Sword and greatsword", "Second Wind: heal 40%"], ["Barbarian", "axe", "#b4441c", "Greatsword only", "Rage: hit harder, take more"], ["Rogue", "dagger", "#0f766e", "Sword only, very fast", "Hide: enemies can't see you"], ["Ranger", "bow", "#4d7c0f", "Bow and sword", "Multishot: five arrows"], ["Wizard", "staff", "#6d28d9", "Staff only", "Meditate: restore 70 mana"], ["Cleric", "cross", "#b8860b", "Sword and staff", "Holy Purge: hurt skeletons, heal friends"]],
    maps: [["The Forgotten Crypt", 1, "#57534e", "Portals always open"], ["The Sunken Halls", 3, "#166534", "Fast skulls, more treasure"], ["The Frozen Catacombs", 5, "#1e5a8c", "More archers, better loot"], ["The Infernal Depths", 8, "#9a2413", "Portals sealed until the last 4 minutes"], ["The Bone King's Hall", 12, "#4c1d95", "Champions and the best loot"], ["The Mine", 0, "#8a5a12", "The roof falls in. Find the daylight"]],
    bosses: [["Warden Aldric", "Keeper of the Crypt", "#8f1d1d"], ["Captain Morrow", "Drowned Lord of the Halls", "#166534"], ["Ysolde the Pale", "Queen Under the Ice", "#1e5a8c"], ["Vargoth", "Lord of Embers", "#b4441c"], ["The Bone King", "He Who Never Lay Down", "#4c1d95"], ["Foreman Grull", "Buried Alive, Working Still", "#8a5a12"]],
    foes: ["Skeleton Swordsman", "Skeleton Archer", "Death Skull", "Skeleton Champion", "Crypt Spider", "Wraith", "The Collector"],
    stories: [["The Last Shift", "Sneak past Warden Aldric and put out his six lamps", "#8f1d1d"], ["The Bell Rope", "Cut five banners and tie them under the bell", "#1e5a8c"]],
    news: ["Block, parry and dodge", "Go deeper: a new floor after each guardian", "The golden idol", "Barrels that smash", "Ray traced torchlight"], spells: ["Fireball", "Frost Nova", "Chain Lightning", "Healing Light", "Teleport"], skins: ["5 hooded robes", "Iron Sentinel", "Gold Sentinel", "Blood Red Sentinel", "Bone Walker"],
  };
  let rbxF = "Play now";
  function robloxApp(same, tab = "rb") {
    const RF = { "Play now": g => g.place && !g.mine, "Coming soon": g => !g.place || g.mine, "Has codes": g => g.codes.length && !g.mine, "Play in DREX": g => g.play }, count = k => RBX.filter(RF[k]).length;
    const strip = (p, name) => p.length ? `<div class="rbxpics">${p.map((x, i) => `<img src="${PG(x)}" alt="${esc(name)} picture ${i + 1}" loading="lazy" width="880" height="550">`).join("")}</div>` : "";
    const chips = a => `<div class="uechips">${a.map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
    const roblox = () => `<div class="lbchips rbxf">${Object.keys(RF).map(k => `<button data-rf="${k}" class="${k === rbxF ? "on" : ""}">${k} ${count(k)}</button>`).join("")}</div>` + RBX.filter(RF[rbxF]).map(g => `<div class="rbxcard" style="--g:${g.c}">
        <div class="rbxtop"><span class="rbximg" style="background-image:url(${g.img})"></span><div><i>${g.mine ? "COMING SOON · " : g.isNew ? "NEW · " : ""}${g.tag}</i><b>${esc(g.name)}</b></div></div>
        ${strip(g.pics, g.name)}<p>${esc(g.d)}</p>
        ${g.chars.length ? `<h4>Characters</h4><div class="rbxchars">${g.chars.map(c => `<figure><img src="${PG(c[0])}" alt="" loading="lazy" width="360" height="420"><figcaption><b>${esc(c[1])}</b>${esc(c[2])}</figcaption></figure>`).join("")}</div>` : ""}
        ${g.codes.length ? `<div class="rbxcodes"><small>CODES · tap to copy</small>${g.codes.map(c => `<button data-code="${c}">${c}</button>`).join("")}</div>` : ""}
        ${g.play && g.place ? `<button class="pill rbxplay here" data-game="${g.play[0]}">${esc(g.play[1])}</button>` : ""}${g.place ? `<button class="pill rbxplay${g.mine ? " soon" : ""}" data-place="${g.place}">PLAY ON ROBLOX</button>${g.mine ? `<small class="rbxmine">Not public yet: only DREX's own account can open it</small>` : `<button class="rbxshare" data-share="${g.place}" data-name="${esc(g.name)}">Share with a friend</button>`}` : `<button class="pill rbxplay" data-game="${g.play[0]}">${esc(g.play[1])}</button>`}</div>`).join("") + `<div class="note">Some pictures are promo art. Codes are typed in each game's CODES menu.</div>`;
    const unreal = () => `<div class="rbxcard ue"><div class="uehero"><i>IN DEVELOPMENT · UNREAL ENGINE 5</i><b>Vaultbreakers</b><span>The dark one. Slow, heavy fights, real dungeons, and you lose your gear if you die.</span></div>
        ${UE_SHOTS.length ? strip(UE_SHOTS, "Vaultbreakers Unreal") : `<div class="uesoon">Screenshots are on the way</div>`}
        <h4>Pick your class</h4><div class="uecls">${UE.classes.map(c => `<div style="--g:${c[2]}"><svg viewBox="0 0 24 24" fill="currentColor">${UI[c[1]]}</svg><b>${c[0]}</b><small>${c[3]}</small><em>${c[4]}</em></div>`).join("")}</div>
        <h4>Six dungeons</h4><div class="uemaps">${UE.maps.map(m => `<div style="--g:${m[2]}"><b>${m[0]}</b><small>${m[3]}</small><i>${m[1] ? "LVL " + m[1] : "NEW"}</i></div>`).join("")}</div>
        <h4>A guardian at every vault</h4><div class="uemaps">${UE.bosses.map(m => `<div style="--g:${m[2]}"><b>${m[0]}</b><small>${m[1]}</small><i>BOSS</i></div>`).join("")}</div>
        <h4>Story missions</h4><div class="uemaps">${UE.stories.map(m => `<div style="--g:${m[2]}"><b>${m[0]}</b><small>${m[1]}</small><i>STORY</i></div>`).join("")}</div><h4>Lately added</h4>${chips(UE.news)}<h4>Enemies</h4>${chips(UE.foes)}<h4>Wizard spells</h4>${chips(UE.spells)}<h4>Skins</h4>${chips(UE.skins)}</div>
        <div class="note">Not out yet. The Roblox version is free to play now.</div>`;
    const s = screen("My Games", `<div class="rbxtabs"><button data-t="rb" class="${tab === "rb" ? "on" : ""}">Roblox</button><button data-t="ue" class="${tab === "ue" ? "on" : ""}">Unreal Engine</button></div><div class="rbxwrap">${tab === "ue" ? unreal() : roblox()}</div>`, "tt rbx", same, () => robloxApp(true, tab));
    s.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { beep(700, .04); stack[stack.length - 1] = () => robloxApp(true, b.dataset.t); robloxApp(true, b.dataset.t); });
    s.querySelectorAll("[data-game]").forEach(b => b.onclick = () => { beep(820, .05); const g = GAMES.concat(GROUP).find(x => x.id === b.dataset.game); if (!g) return; recent(g.name); frame(g.name, src(g)); });
    s.querySelectorAll("[data-rf]").forEach(b => b.onclick = () => { beep(700, .04); rbxF = b.dataset.rf; robloxApp(true, tab); });
    const link = id => "https://www.roblox.com/games/" + id;
    s.querySelectorAll("[data-place]").forEach(b => b.onclick = () => { beep(820, .05); window.open(link(b.dataset.place), "_blank", "noopener"); });
    s.querySelectorAll("[data-code]").forEach(b => b.onclick = async () => { beep(1100, .04);
      try { await navigator.clipboard.writeText(b.dataset.code); toast("Copied " + b.dataset.code); } catch (e) { toast("Code: " + b.dataset.code); } });
    s.querySelectorAll("[data-share]").forEach(b => b.onclick = async () => { beep(820, .05);
      const url = link(b.dataset.share), text = "Play " + b.dataset.name + " with me on Roblox!";
      try { if (navigator.share) await navigator.share({ title: b.dataset.name, text, url }); else { await navigator.clipboard.writeText(text + " " + url); toast("Link copied"); } } catch (e) {} });
  }
  const APP_V = 223;
  function settings() {
    const s = screen("Settings", "");
    const draw = () => {
      const th = opt("theme", 0);
      s.className = "scr tt settings";
      const sk = opt("skin", "tank");
      s.innerHTML = `<div class="sec">Phone style</div><div class="skins">${SKINS.map(([k, n, d]) => `<button class="skinb s-${k} ${k === sk ? "on" : ""}" data-s="${k}"><span class="pvw"><i></i><i></i><i></i><i></i></span><b>${n}</b><small>${d}</small></button>`).join("")}</div>
        <div class="sec">DREX app look</div><div class="skins two">${[["match", "Match phone", "DREX follows the phone style"], ["normal", "Normal Instagram", "The classic DREX look"]].map(([k, n, d]) => `<button class="skinb s-dx-${k} ${k === opt("dxlook", "match") ? "on" : ""}" data-dx="${k}"><span class="pvw"><i></i><i></i><i></i><i></i></span><b>${n}</b><small>${d}</small></button>`).join("")}</div>
        <div class="sec">${sk === "gta6" ? "Wallpaper" : sk === "gta5" ? "Colour" : "Home screen"}</div><div class="swatches">${THEMES.map((t, i) => `<button data-t="${i}" class="${i === th ? "on" : ""}" style="--c:${t[1]}" aria-label="${t[0]}"></button>`).join("")}</div>
        <div class="sec">Phone</div>
        <button class="row" id="phNtf" ${guest() ? "hidden" : ""}>Notifications for messages and calls<span class="tog ${Notify.on() ? "on" : ""}"></span></button>
        ${Cloud.user ? `<button class="row" id="phDoing">Show people what I'm playing<span class="tog ${opt("showdoing", true) ? "on" : ""}"></span></button>` : ""}
        <button class="row" id="phSnd">Phone sounds<span class="tog ${opt("sound", true) ? "on" : ""}"></span></button>
        ${opt("sound", true) ? `<button class="row" id="phVol">Sound volume<span class="val">${["Quiet", "Normal", "Loud"][opt("vol", 1)] || "Normal"}</span></button>` : ""}
        ${navigator.vibrate ? `<button class="row" id="phVib">Vibrate on taps<span class="tog ${opt("vib", false) ? "on" : ""}"></span></button>` : ""}
        <button class="row" id="phH12">12-hour clock<span class="tog ${opt("h12", false) ? "on" : ""}"></span></button>
        <button class="row" id="phCalm">Less animation<span class="tog ${opt("calm", false) ? "on" : ""}"></span></button>
        ${PANE || typeof Titan === "undefined" || !Titan.allowed() ? "" : `<div class="sec">Titan</div>
        <button class="row" id="phTitan" role="switch" aria-checked="${Titan.over.on()}">Titan button on every app<span class="tog ${Titan.over.on() ? "on" : ""}"></span></button>`}
        ${PANE || typeof Over === "undefined" ? "" : `<button class="row" id="phOver">Overlay in games<span class="val">${{ all: "Everything", ask: "Only questions", off: "Off" }[opt("over", "all")] || "Everything"}</span></button>${OverOut.row()}`}
        ${PANE || guest() ? "" : `<div class="sec">Split Screen with Claude</div>
        <button class="row" id="phClaude">Open Claude next to DREX</button>
        <button class="row" id="phSplitGo">My Claude projects and windows</button>
        <button class="row" id="phSplit" role="switch" aria-checked="${splitOn()}">Split button on games<span class="tog ${splitOn() ? "on" : ""}"></span></button>`}
        <div class="sec">Home screen</div>
        <button class="row" id="phApps">Add or remove apps<span class="val">${homeApps().filter(id => !hid(APPS.find(a => a.id === id))).length} of ${APPS.filter(a => a.id !== "split" && !hid(a)).length}</span></button>
        <button class="row" id="phGrav">Drop all the icons</button>
        <button class="row" id="phShake">Shake the phone to drop them<span class="tog ${opt("shake", true) ? "on" : ""}"></span></button>
        <button class="row" id="phAllApps">Put every app on the home screen</button>
        <div class="sec">Private</div>
        <button class="row" id="phVault">Private vault<span class="val">with a passcode</span></button>
        <div class="sec">Account</div>
        ${Cloud.user ? `<button class="row" id="phEdit">Edit profile</button>${PANE ? "" : `<button class="row" id="phPw">Change password</button>`}<button class="row" id="phOut">Log out @${esc(Cloud.me ? Cloud.me.username : "")}</button>` : guest() ? `<button class="row" id="phNick">Your name<span class="val">${esc(guest())}</span></button><button class="row" id="phIn">Make an account or log in</button><button class="row" id="phBye">Stop being a guest</button>` : `<button class="row" id="phIn">Log in or sign up</button>`}
        ${typeof installed === "function" && !installed() ? `<button class="row" id="phInst">Install the DREX app</button>` : ""}
        <div class="sec">App</div>
        <button class="row" id="phFresh">Get the latest version<span class="val">v${APP_V}</span></button>
        ${Versions.ok && !PANE ? `<button class="row" id="phOld">See every version, back to the start</button>` : ""}
        <div class="note">DREX phone · Calls are direct voice calls between phones. Some networks block them; messages always work.</div>`;
      s.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { setOpt("skin", b.dataset.s); skin(b.dataset.s); beep(1100, .05); draw(); });
      s.querySelectorAll("[data-dx]").forEach(b => b.onclick = () => { setOpt("dxlook", b.dataset.dx); skin(opt("skin", "tank")); beep(1100, .05); draw(); });
      s.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { setOpt("theme", +b.dataset.t); theme(+b.dataset.t); beep(990, .04); draw(); });
      s.querySelector("#phNtf").onclick = async () => { await Notify.toggle(); draw(); };
      const dg = s.querySelector("#phDoing"); if (dg) dg.onclick = () => { setOpt("showdoing", !opt("showdoing", true)); share(); draw(); beep(); };
      s.querySelector("#phSnd").onclick = () => { setOpt("sound", !opt("sound", true)); draw(); beep(); };
      const on = (id, fn) => { const b = s.querySelector(id); if (b) b.onclick = fn; };
      on("#phVol", () => { setOpt("vol", (opt("vol", 1) + 1) % 3); draw(); beep(); });
      on("#phVib", () => { setOpt("vib", !opt("vib", false)); draw(); beep(); });
      on("#phH12", () => { setOpt("h12", !opt("h12", false)); tick(); draw(); beep(990, .04); });
      on("#phGrav", () => { home(); gravity(); }); on("#phShake", () => { setOpt("shake", !opt("shake", true)); draw(); beep(); });
      on("#phCalm", () => { setOpt("calm", !opt("calm", false)); document.documentElement.classList.toggle("calm", opt("calm", false)); draw(); beep(990, .04); });
      on("#phTitan", () => { const y = s.scrollTop; Titan.over.set(!Titan.over.on()); beep(990, .04); draw(); s.scrollTop = y; });
      on("#phOver", () => { const y = s.scrollTop; setOpt("over", { all: "ask", ask: "off" }[opt("over", "all")] || "all"); beep(990, .04); draw(); s.scrollTop = y; });
      on("#phOvGames", async () => { const y = s.scrollTop; beep(990, .04); await OverOut.toggle(t => toast(t)); draw(); s.scrollTop = y; });
      on("#phSplit", () => { const y = s.scrollTop; setSplit(!splitOn()); beep(990, .04); draw(); s.scrollTop = y; });
      on("#phClaude", () => { beep(820, .05); Split.claude(); });
      on("#phSplitGo", () => { beep(820, .05); launchApp("split"); });
      on("#phApps", () => { beep(820, .05); appStore(); });
      on("#phAllApps", () => { setHome(APPS.filter(a => a.id !== "split").map(a => a.id)); beep(1100, .05); toast("Every app is on your home screen"); draw(); });
      on("#phEdit", () => toDrex("profile", () => { const b = document.getElementById("editProf"); b && b.click(); }));
      on("#phVault", () => { beep(820, .05); vault(); });
      on("#phFresh", () => { toast("Getting the latest version…"); Versions.latest(); });   // keeps Titan's voice
      on("#phOld", () => { beep(820, .05); olderApp(); });
      const o = s.querySelector("#phOut"); if (s.querySelector("#phPw")) s.querySelector("#phPw").onclick = () => Gate.change(); if (o) o.onclick = async () => { if (!confirm("Log out? You'll need your password to get back in.")) return; await Cloud.logout(); draw(); };
      const li = s.querySelector("#phIn"); if (li) li.onclick = () => guest() ? Gate.join("signup") : toDrex(null, () => Cloud.openAuth("login"));
      on("#phNick", () => { const n = prompt("Your name in the games", guest()); if (n && n.trim()) { Gate.rename(n); draw(); applyHome(); } });
      on("#phBye", () => { if (confirm("Leave guest mode? Your scores stay on this phone.")) { home(); Gate.leave(); } });
      const ins = s.querySelector("#phInst"); if (ins) ins.onclick = () => toDrex("home", () => { const b = document.getElementById("installBtn"); b && b.click(); });
    };
    draw();
  }

  // ---------- older versions ----------
  async function olderApp() {
    const s = screen("Older versions", `<div class="note" id="ovNote">Looking for older versions…</div>`, "tt settings", false, () => olderApp()), note = t => { const n = s.querySelector("#ovNote"); if (n) n.textContent = t; };
    let l; try { l = await Versions.list(); } catch (e) { return note("I couldn't get the list. Check your internet and try again."); }
    if (!s.querySelector("#ovNote")) return;   // you moved on to another screen
    if (!l.length) return note("There are no older versions to go back to.");
    const day = d => new Date(d).toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }), time = d => new Date(d).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), name = x => /^pre/.test(x.v) ? cap1(x.v) : "v" + x.v;
    function cap1(t) { return t[0].toUpperCase() + t.slice(1); }
    let last = ""; const cards = l.map((x, i) => { const d = day(x.at), h = d === last ? "" : `<h3>${esc(d)}</h3>`; last = d;
      return `${h}<button class="ovc" data-i="${i}"><span class="ovp">${x.pic ? `<img src="${esc(x.pic)}" alt="" loading="lazy" width="240" height="480">` : ""}</span><b>${esc(name(x))}</b><small>${esc(x.what)}</small></button>`; }).join("");
    s.innerHTML = `<div class="note" id="ovNote">You're on v${Versions.now()}. Here are ${boss() ? "all " : ""}${l.length} older versions, back to the very first page. "Pre" versions are from before DREX had numbers.</div><div class="ovg">${cards}</div>`;
    s.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { beep(820, .05);
      const x = l[+b.dataset.i], d = document.createElement("div"); d.className = "ovbig"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", name(x));
      d.innerHTML = `<div class="ovtop"><b>${esc(name(x))}</b><button class="ovx" aria-label="Close">✕</button></div>${x.pic ? `<img src="${esc(x.pic)}" alt="How ${esc(name(x))} looked">` : ""}<p>${esc(x.what)}</p><small>${esc(day(x.at))}, ${esc(time(x.at))}</small>
        <button class="pill" id="ovGo">OPEN ${esc(name(x).toUpperCase())}</button><small id="ovMsg">Only your phone changes. Your account and messages stay. Things in very old versions may not work any more.</small>`;
      el.querySelector(".screen").appendChild(d); const shut = () => d.remove(), c0 = cleanup; cleanup = () => { c0 && c0(); shut(); };
      d.querySelector(".ovx").onclick = () => { if (!d.busy) shut(); };
      d.querySelector("#ovGo").onclick = async () => { if (d.busy) return; d.busy = true; const m = d.querySelector("#ovMsg");
        try { await Versions.go(x, q => { m.textContent = `Getting ${name(x)}… ${Math.round(q * 100)}%`; }); } catch (e) { d.busy = false; m.textContent = "That didn't work, so nothing changed. Check your internet and try again."; } };
    });
  }

  // ---------- open / close ----------
  function open(fromStart) {
    if (!el) build();
    home(); tick(); el.hidden = false; el.classList.add("down");
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("down")));
    document.querySelectorAll("video").forEach(v => v.pause());
    if (!fromStart) beep(740, .06);
    depth = 0;
  }
  function close() { try { vstate.key = null; } catch (e) {}
    if (!el || el.hidden) return;
    el.classList.add("down"); beep(520, .06);
    setTimeout(() => { el.hidden = true; home(); }, 300);
  }
  function toDrex(view, after) {
    close();
    // so the phone's Back button brings the phone back up
    if (!PANE) history.pushState({ drexApp: 1 }, "");
    if (view) show(view);
    if (after) setTimeout(after, 320);
    setTimeout(() => typeof resume === "function" && resume(), 350);
  }
  function onPop() {
    if (!el) return;
    if (location.hash !== lastHash) { lastHash = location.hash; return; }   // a link to a post, not the Back button
    if (el.hidden) { open(); return; }
    if (el.querySelector(".call")) { el.querySelector(".call").remove(); return; }
    if (!el.classList.contains("inapp")) { history.pushState({ drexPhone: 0 }, ""); return; }   // the phone is the start screen: stay on it
    if (el.classList.contains("inapp")) up();
  }
  function up() {
    depth = Math.max(0, depth - 1); stack.pop();
    const prev = stack[stack.length - 1];
    if (prev) prev(); else home();
  }
  // split windows share one browser history, so a window goes back by itself instead of using the browser's Back
  function back() { if (PANE) up(); else history.back(); }
  // open a chat from a notification
  async function openDM(uid) {
    for (let i = 0; i < 20 && !Cloud.user; i++) await new Promise(r => setTimeout(r, 500));
    if (!Cloud.user) return;
    const { data } = await Cloud.sb.from("profiles").select("id, username, name, avatar_path").eq("id", uid).maybeSingle(); if (!data) return;
    const urls = await Cloud.urlsFor([data.avatar_path]);
    if (!el || el.hidden) open(true);
    appColors(APPS.find(a => a.id === "msg")); chat({ id: data.id, username: data.username, name: data.name, pic: urls[data.avatar_path] || "" });
  }
  function launch(id, src) { if (!el || el.hidden) open(true); if (PARTS[id]) { src = src || PARTS[id]; id = MOVED[id] || "plan"; } const a = APPS.find(x => x.id === id); if (!a || hid(a)) return; appColors(a); if (src) frame(a.name, src); else a.go(); }
  // a message sent from inside another app, like the map; returns an error or nothing
  async function quickMsg(uid, text) {
    if (!Cloud.user || !text) return "Log in first"; const { error } = await Cloud.sb.from("messages").insert({ recipient: uid, body: String(text).slice(0, 1000) }).then(r => r, e => ({ error: e }));
    if (error) return error.message || "Couldn't send"; accept(uid); pushTo(uid, "msg", text); if (typeof Missions !== "undefined") Missions.track("msg"); return "";
  }
  // what Titan is allowed to do on this phone
  const launchApp = id => { const a = APPS.find(x => x.id === id); if (hid(a)) return; appColors(a); a.go(); };
  const gameFrame = (g, f) => () => { appColors(APPS.find(a => a.id === "arcade")); frame(g.name, f || src(g)); recent(g.name); };
  if (typeof Titan !== "undefined") Titan.setup({
    apk: APK, screen, beep, people, home, app: launchApp, colors: () => appColors(APPS.find(a => a.id === "titan")), host: () => el && !el.hidden ? el.querySelector(".screen") : document.body,
    onLeave: fn => { const c0 = cleanup; cleanup = () => { c0 && c0(); fn(); }; },
    online: () => typeof Live === "undefined" ? [] : [...Live.online.values()].filter(u => !Cloud.user || u.id !== Cloud.user.id),
    chat: u => { appColors(APPS.find(a => a.id === "msg")); chat(u); }, call: (u, video) => Live.callUser(u, video ? { video: true } : undefined),
    async message(u, text, note) { try { const { error } = await Cloud.sb.from("messages").insert({ recipient: u.id, body: text.slice(0, 1000) }); if (error) return false; accept(u.id); pushTo(u.id, "msg", note || text); if (typeof Missions !== "undefined") Missions.track("msg"); return true; } catch (e) { return false; } },
    games: () => RBX.map(g => ({ name: g.name, d: g.d, codes: g.codes, go: g.place ? () => window.open("https://www.roblox.com/games/" + g.place, "_blank", "noopener") : null })),
    // locations people sent you in a chat (the database only gives you your own messages)
    async shared(u) { try { let q = Cloud.sb.from("messages").select("sender, body, created_at").eq("recipient", Cloud.user.id).ilike("body", "%maps.google.com/?q=%"); if (u) q = q.eq("sender", u.id); const { data } = await q.order("created_at", { ascending: false }).limit(u ? 3 : 60); return (data || []).map(m => ({ from: m.sender, body: m.body, at: Date.parse(m.created_at) })); } catch (e) { return []; } },
    things() {
      const also = { arcade: ["arcade"], msg: ["texts", "chats", "inbox"], gear: ["options"], web: ["internet", "browser", "the web", "drex net", "articles"], blue: ["blueprint", "gadgets", "build something"], cam: ["selfie"], drex: ["feed", "instagram", "reels"], roblox: ["my roblox", "unreal"], office: ["the office", "my office", "game studio", "my studios"], desk: ["the desk", "my desk", "police desk", "case files"], control: ["control center", "my agents", "agents", "claude agents", "mission control", "command center"], dash: ["my dashboard", "stats", "my stats", "my numbers"], maps: ["map"], igcse: ["physics", "math", "maths", "add math", "add maths", "revision", "study", "my revision", "quiz me on school", "biology", "chemistry"], plan: ["calendar"], money: ["budget", "spending", "split the bill", "split a bill", "savings"], tools: ["tools", "tuner", "guitar tuner", "ruler", "converter", "stopwatch", "magnifier", "spirit level", "sound meter"], beats: ["beat maker", "song maker", "music maker", "make a song", "make a beat", "songs", "music"], contacts: ["people"], radio: ["walkie talkie", "cb radio", "road radio", "voice chat"] };
      const tabs = ["control"], admin = !!(Cloud.me && Cloud.me.is_admin);
      return APPS.filter(a => a.id !== "titan" && (!MINE.includes(a.id) || admin)).map(a => ({ name: a.name, also: also[a.id], out: tabs.includes(a.id) ? "a new tab" : "", go: tabs.includes(a.id) ? a.go : () => launchApp(a.id) }))
        .concat([["Today", "today", "my day"], ["To do", "todo", "homework", "my homework"], ["Timetable", "week", "my timetable"], ["Countdown", "days"], ["Lists", "lists", "shopping list", "my lists", "notes app"], ["Scanner", "scan", "scan", "scan a page", "document scanner"], ["Going Out", "out", "hang out", "vote where to go"]].map(([name, id, ...also]) => ({ name, also, go: () => launch(id) })))
        .concat(CARDS.concat(GAMES, GROUP, DUOS, OG).map(g => ({ name: g.name, go: gameFrame(g) })), CASINO.map(g => ({ name: g.name, go: gameFrame(g, g.f) })), [{ name: "Gap Runner", go: gameFrame({ name: "Gap Runner" }, "game.html") }, { name: "Skin Duel", go: gameFrame({ name: "Skin Duel" }, "games/duel.html") }, { name: "Card Flip", go: gameFrame({ name: "Card Flip" }, "games/flip.html") }],
          RBX.filter(g => g.place).map(g => ({ name: g.name, out: "Roblox", go: () => window.open("https://www.roblox.com/games/" + g.place, "_blank", "noopener") })));
    },
  });
  if (!PANE && typeof Over !== "undefined") Over.setup({ beep, opt, boss, unread: () => guest() ? 0 : (typeof Cloud !== "undefined" && Cloud.unread) || 0, msg: quickMsg, control: () => APPS.find(a => a.id === "control").go(), titan: () => typeof Titan !== "undefined" && Titan.allowed(), askTitan: () => Titan.send("") });
  if (typeof Dash !== "undefined") Dash.setup({ screen, beep, games: () => RBX, onLeave: fn => { const c0 = cleanup; cleanup = () => { c0 && c0(); fn(); }; } });
  Split.setup({
    mine: PANE ? { list: () => [] } : Mine, apk: APK, screen, beep, exit: up, toast: t => toast(t), onLeave: fn => { const c0 = cleanup; cleanup = () => { c0 && c0(); fn(); }; },
    // turn the app that's open now into a split screen, keeping it running
    adopt() { leave(); const s = el.querySelector("#phScr"); s.className = "scr frame split"; stack[stack.length - 1] = () => Split.open(true); title("Split Screen"); status("In Split Screen"); return s; },
    things() {
      const own = { web: "web/", goal: "games/missions.html", maps: "games/placemap.html?world=1", radio: "games/radio.html", igcse: "games/igcse.html", blue: "games/blueprints.html", plan: "games/today.html", money: "games/money.html", tools: "games/tools.html", beats: "games/beats.html" }, no = ["split", "titan", "dash", "office", "desk", "control", "mod"], g = (l, n) => l.map(x => ({ g: n, n: x.name, c: x.c, src: x.f || `games/${x.id}.html` }));
      return APPS.filter(a => !no.includes(a.id)).map(a => ({ g: "Apps", n: a.name, c: a.c, src: own[a.id] || "./?pane=" + a.id }))
        .concat([["ExamForge Physics", "#7c3aed", "7CC0AC8C"], ["ExamForge Math", "#2f94c4", "21CC748D"], ["ExamForge Add Math", "#8a4a24", "D611821C"]].map(x => ({ g: "School", n: x[0], c: x[1], src: "https://examforge.uk/join/" + x[2] })))
        .concat(g(GAMES, "Solo games"), [{ g: "Solo games", n: "Gap Runner", c: "#ffa53a", src: "game.html" }], g(CARDS, "Card games"), g(GROUP.filter(x => x.id !== "placemap").concat(DUOS), "With friends"), g(CASINO, "Casino, pretend CC"), g(OG, "OG games"),
          [["Black Market", "web/black-market.html"], ["Forge", "web/forge.html"], ["Pelt Market", "web/pelt-market.html"], ["Trade Post", "web/trade-post.html"], ["Cases", "games/cases.html"], ["Customize", "games/custom.html"]].map(x => ({ g: "Werewolf cards", n: x[0], c: "#ef4444", src: x[1] })));
    },
  });
  // inside a Split Screen window: go straight to the one app this window is for
  function pane(id) { open(true); el.classList.remove("down"); if (PARTS[id]) return launch(id); const a = APPS.find(x => x.id === id && x.id !== "split"); if (a && !hid(a)) { appColors(a); a.go(); } }
  const day = { sb: () => Cloud.sb, user: () => Cloud.user, me: () => Cloud.me, unread: () => Cloud.unread || 0, people, msg: quickMsg };
  // the planner's reminders: they ring while DREX is open, up to 12 hours late if it was closed
  function dayRing() {
    if (PANE || document.querySelector(".ttcall, .phring")) return; let P; try { P = JSON.parse(localStorage.getItem("drex-plan") || "null"); } catch (e) {} if (!P || !Array.isArray(P.tasks)) return;
    // something that comes every day or week and wasn't ticked rings again on its next day
    const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, T0 = ymd(new Date()); let moved = 0; P.tasks.forEach(t => { if (!t.rep || t.done || !t.d || !t.rung || t.d >= T0) return; const [y, m, d] = t.d.split("-").map(Number); let q = new Date(y, m - 1, d); while (ymd(q) < T0) q.setDate(q.getDate() + (t.rep === "d" ? 1 : 7)); t.d = ymd(q); t.rung = 0; moved = 1; }); if (moved) try { localStorage.setItem("drex-plan", JSON.stringify(P)); } catch (e) {}
    const now = Date.now(), at = t => { const [y, m, d] = t.d.split("-").map(Number), [h, q] = t.tm.split(":").map(Number); return +new Date(y, m - 1, d, h, q); }, t = P.tasks.find(t => t.r && t.d && t.tm && !t.done && !t.rung && at(t) <= now && at(t) > now - 432e5); if (!t) return;
    const put = f => { try { const Q = JSON.parse(localStorage.getItem("drex-plan")), x = Q.tasks.find(q => q.i === t.i); if (x) { f(x, Q); localStorage.setItem("drex-plan", JSON.stringify(Q)); dispatchEvent(new StorageEvent("storage", { key: "drex-plan" })); } } catch (e) {} }; put(x => { x.rung = 1; });
    const act = k => { if (k === "10") put(x => { const d = new Date(Date.now() + 6e5), z = v => String(v).padStart(2, "0"); x.rung = 0; x.d = ymd(d); x.tm = z(d.getHours()) + ":" + z(d.getMinutes()); }); if (k === "ok") put((x, Q) => { x.done = Date.now(); if (x.rep) { const [y, m, d] = x.d.split("-").map(Number), q = new Date(y, m - 1, d + (x.rep === "d" ? 1 : 7)); Q.tasks.push({ ...x, i: Date.now().toString(36) + "r", d: ymd(q), done: 0, rung: 0 }); } }); el.querySelectorAll("#phScr iframe").forEach(f => { try { f.contentWindow.dispatchEvent(new StorageEvent("storage", { key: "drex-plan" })); } catch (e) {} }); };
    // in a game the reminder is a small card, not a window over everything. If the game closes first, it rings again
    if (typeof Over !== "undefined" && Over.live()) return Over.ask({ from: "Planner", text: `${t.tm}  ${t.t}`, loud: true, acts: [{ t: "Done", go: () => act("ok") }, { t: "In 10 minutes", go: () => act("10") }, { t: "OK" }], later: () => put(x => { x.rung = 0; }) });
    const b = document.createElement("div"); b.className = "phring"; b.setAttribute("role", "alertdialog"); b.innerHTML = `<div><small>Planner</small><b>${esc(t.t)}</b><p>${now - at(t) > 9e4 ? "This was for " : ""}${esc(t.tm)}</p><button data-r="ok">Done</button><button data-r="10">In 10 minutes</button><button data-r="x">OK</button></div>`; document.body.append(b); let n = 0; const ring = () => { if (!b.isConnected || n++ > 5) return; beep(880, .16); setTimeout(() => beep(1175, .22), 190); if (navigator.vibrate) navigator.vibrate([220, 90, 220]); setTimeout(ring, 1600); }; ring();
    try { if (document.hidden && Notification.permission === "granted") navigator.serviceWorker.ready.then(r => r.showNotification(t.t, { body: "From your planner", icon: "icons/icon-192.png" })); } catch (e) {}
    b.onclick = e => { const k = e.target.dataset && e.target.dataset.r; if (!k) return; b.remove(); act(k); };
  }
  setInterval(dayRing, 10000); setTimeout(dayRing, 4000);
  return { guestIn: () => { tick.guest = guest(); home(); applyHome(); }, day, pane, people, quickMsg, open, close, openApp: launch, isOpen: () => !!el && !el.hidden, onMessage, openDM, messages: () => { if (!el || el.hidden) open(true); appColors(APPS.find(a => a.id === "msg")); messages(); } };
})();
window.Phone = Phone;   // lets the map message people

// apply the saved phone style and DREX look right away, even if the phone isn't opened (links straight to a post)
(function () {
  const get = (k, d) => { try { const v = localStorage.getItem("drex-phone-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  let k = get("skin", "tank"); if (!["tank", "gta6", "gta5"].includes(k)) k = "tank";
  const dx = get("dxlook", "match") === "normal" ? "normal" : k, r = document.documentElement;
  r.classList.add("phone-" + k, "dx-" + dx);
  if (get("calm", false)) r.classList.add("calm");
})();
// ---------- notifications: service worker + push subscription ----------
const Notify = (() => {
  async function offer() {
    try {
      if (await Versions.pinned()) return;   // on an older version on purpose
      const top = Math.max(0, ...(await caches.keys()).map(k => +(/^drex-v(\d+)$/.exec(k) || [])[1] || 0)), home = document.querySelector("#phone .home");
      if (!home || top <= Versions.now() || home.querySelector("#phNew")) return;
      const b = document.createElement("button"); b.id = "phNew"; b.type = "button"; b.textContent = "New version ready. Tap to update";
      b.onclick = () => { b.disabled = true; b.textContent = "Updating…"; location.reload(); };
      home.insertBefore(b, home.querySelector(".grid"));
    } catch (e) {}
  }
  const KEY = "BBCBMiuL2MDAM1YoCfS-3wR6-XInkLZ50OmmA0FGZ2SfiE4P2Op_nG-HgGR6fLjf6hm1XQm7cCga9KD2DZ5b-5M";
  const ok = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  if ("serviceWorker" in navigator) {
    // when a new version is installed, never reload by itself: that closed games, chats and calls in the middle. The home screen
    // shows a button instead, and without a tap the new version opens the next time DREX starts
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!PANE) offer(); });
    navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {});
  }
  const b64 = s => { const p = "=".repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
  const on = () => ok && Notification.permission === "granted" && localStorage.getItem("drex-push") === "1";
  async function save(sub) {
    const j = sub.toJSON();
    await Cloud.sb.from("push_subs").upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
  }
  async function enable() {
    if (!ok) return toast(/iPhone|iPad/.test(navigator.userAgent) ? "On iPhone, add DREX to your Home Screen first (Share → Add to Home Screen), then turn notifications on there." : "This browser can't show notifications.");
    if (!Cloud.user) return toast("Log in first to get notifications.");
    if (await Notification.requestPermission() !== "granted") return toast("Notifications are blocked. Allow them in your browser's site settings.");
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(KEY) });
    try { await save(sub); } catch (e) {}
    localStorage.setItem("drex-push", "1"); toast("Notifications are on 🔔");
  }
  async function disable() {
    localStorage.setItem("drex-push", "0");
    try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
      if (sub) { await Cloud.sb.from("push_subs").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); } } catch (e) {}
    toast("Notifications are off");
  }
  // keep this phone's subscription linked to whoever is logged in
  addEventListener("load", () => setTimeout(async () => { if (on() && Cloud.user) try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(); if (sub) save(sub); } catch (e) {} }, 4000));
  // tapping a notification
  function route(href) {
    const u = new URL(href, location.href), open = u.searchParams.get("open");
    if (open === "dm" && u.searchParams.get("u")) setTimeout(() => Phone.openDM(u.searchParams.get("u")), 800);
    else if (open === "messages") setTimeout(() => Phone.messages(), 800);
  }
  if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { if (!PANE && e.data && e.data.drexOpen) route(e.data.drexOpen); });
  if (/[?&]open=/.test(location.search)) { route(location.href); history.replaceState(null, "", location.pathname + location.hash); }
  return { on, toggle: () => on() ? disable() : enable() };
})();

// the site starts on the phone, unless someone followed a link to a post or profile
// open right away instead of waiting for every picture and video on the DREX page to load
if (PANE) { document.documentElement.classList.add("in-pane"); try { Phone.pane(PANE); } catch (e) { addEventListener("load", () => Phone.pane(PANE)); } }
else if (!location.hash) { try { Phone.open(true); } catch (e) { addEventListener("load", () => Phone.open(true)); } }
document.documentElement.classList.remove("phone-boot");
