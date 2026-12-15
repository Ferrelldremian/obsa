"use strict";
// =====================================================================
// Werewolf X skins. All 29 role cards have 24 skins each, one of them Mythic, and every Legendary and Mythic one animated, plus 20 signature skins made by the characters. Skins live on your DREX account
// (Supabase: ww_skins, ww_items, ww_loadout); cases, the market, the forge,
// the casino and trades all run as server functions, so nothing here can
// make money or skins by itself. Needs wallet.js (CC) loaded first.
// =====================================================================
const WW = (() => {
  const base = (document.currentScript && document.currentScript.src) ? new URL("../", document.currentScript.src).href : "../";
  const ROLES = [["werewolf", "Werewolf"], ["alpha-wolf", "Alpha Wolf"], ["dream-wolf", "Dream Wolf"], ["minion", "Minion"], ["seer", "Seer"],
    ["aura-seer", "Aura Seer"], ["robber", "Robber"], ["witch", "Witch"], ["troublemaker", "Troublemaker"], ["villager", "Villager"],
    // the rest of the cards from the original game
    ["copycat", "Copycat"], ["doppelganger", "Doppelgänger"], ["giant-wolf", "Giant Wolf"], ["mystic-wolf", "Mystic Wolf"], ["apprentice-tanner", "Apprentice Tanner"],
    ["mason", "Mason"], ["apprentice-seer", "Apprentice Seer"], ["paranormal-investigator", "Paranormal Investigator"], ["gremlin", "Gremlin"], ["drunk", "Drunk"],
    ["insomniac", "Insomniac"], ["squire", "Squire"], ["beholder", "Beholder"], ["revealer", "Revealer"], ["tanner", "Tanner"], ["hunter", "Hunter"],
    ["bodyguard", "Bodyguard"], ["prince", "Prince"], ["cursed", "Cursed"]];
  const roleName = Object.fromEntries(ROLES);
  const EXT = ["webp","webp","webp","webp","webp","webp","webp","webp","webp"];
  const STYLE = ["Classic", "Gold Trim", "Rainbow Edge", "Blue Frame", "Fable", "Field Notes", "Wild Ink", "Arcana", "Sketchbook"];
  const RAR = {
    common:    { n: "Common",    col: "#9ca3af", v: 100 },
    rare:      { n: "Rare",      col: "#3b82f6", v: 350 },
    epic:      { n: "Epic",      col: "#a855f7", v: 1200 },
    legendary: { n: "Legendary", col: "#f59e0b", v: 4500 },
    signature: { n: "Signature", col: "#14b8a6", v: 9000 },
    mythic:    { n: "Mythic",    col: "#f43f5e", v: 15000 },
  };
  const ART_RAR = [null, "common", "rare", "common", "rare", "epic", "epic", "legendary", "mythic"];
  // one Mythic per card; most effect skins are Common, Rare or Epic
  const NUM_RAR = { 9: "common", 10: "common", 11: "rare", 12: "rare", 13: "epic", 14: "epic", 15: "legendary", 16: "legendary", 17: "common", 18: "common", 19: "rare", 20: "rare", 21: "rare", 22: "epic", 23: "legendary", 24: "legendary" };
  const MAKERS = { patrick: "Patrick", phonker: "Phonker", star: "Star", nova: "Nova", velvet: "Velvet", ghost: "Ghost", cipher: "Cipher", ember: "Ember", sable: "Sable", masterwerewolf: "Master Werewolf", forge: "The Forge" };
  const SIG = [["patrick", "villager", 3], ["phonker", "troublemaker", 5], ["star", "seer", 7], ["nova", "aura-seer", 6], ["velvet", "witch", 8],
    ["ghost", "dream-wolf", 4], ["cipher", "robber", 2], ["ember", "minion", 6], ["sable", "alpha-wolf", 7], ["masterwerewolf", "werewolf", 8]];
  const SKINS = {};
  // the Legendary (Arcana) and Mythic (Sketchbook) art skins move too
  const ART_FX = { 7: "arcana", 8: "royal" };
  for (const [r, rn] of ROLES) for (let a = 1; a <= 8; a++) SKINS[`${r}-${a}`] = { id: `${r}-${a}`, role: r, art: a, r: ART_RAR[a], fx: ART_FX[a], anim: !!ART_FX[a], n: `${STYLE[a]} ${rn}` };
  for (const [m, r, a] of SIG) SKINS["sig-" + m] = { id: "sig-" + m, role: r, art: a, r: "signature", maker: m, n: `${MAKERS[m]}'s ${roleName[r]}` };
  // effect skins (art 9-16): a base picture with a look on top; the animated ones move
  const FX = [[9, "Neon", 0, "rare", "neon"], [10, "Frost", 3, "rare", "frost"], [11, "Gold Leaf", 1, "epic", "gold"], [12, "Prism", 0, "epic", "prism"],
    [13, "Glitch", 6, "legendary", "glitch", 1], [14, "Holo", 5, "legendary", "holo", 1], [15, "Inferno", 7, "mythic", "inferno", 1], [16, "Eclipse", 8, "mythic", "eclipse", 1],
    [17, "Sunset", 0, "common", "sunset"], [18, "Mono", 3, "common", "mono"], [19, "Toxic", 2, "rare", "toxic"], [20, "Comic", 4, "rare", "comic"],
    [21, "Chrome", 1, "epic", "chrome"], [22, "Shadow", 6, "epic", "shadow"], [23, "Aurora", 5, "legendary", "aurora", 1], [24, "Galaxy", 8, "mythic", "galaxy", 1]];
  for (const [r, rn] of ROLES) for (const [a, nm, b, rar, fx, anim] of FX) SKINS[`${r}-${a}`] = { id: `${r}-${a}`, role: r, art: b, r: NUM_RAR[a] || rar, fx, anim: !!anim, n: `${nm} ${rn}` };
  // second signatures: animated versions each character makes from their first one
  const SIG2 = { patrick: ["Lucky", "holo"], phonker: ["Bass Boosted", "glitch"], star: ["Starfall", "holo"], nova: ["Supernova", "inferno"], velvet: ["Velvet Night", "eclipse"],
    ghost: ["Sleepwalker", "frostanim"], cipher: ["Encrypted", "glitch"], ember: ["Wildfire", "inferno"], sable: ["Shadow", "eclipse"], masterwerewolf: ["Blood Moon", "bloodmoon"] };
  // Forged skins: one per character, only made at the Forge (1 Rare + 1 Epic + 1 Legendary of that character)
  for (const [r] of ROLES) SKINS[`${r}-25`] = { id: `${r}-25`, role: r, art: 0, r: "signature", maker: "forge", fx: "forged", anim: true, v: 12000, n: `Forged ${roleName[r]}` };
  for (const [m, r, a] of SIG) SKINS["sig2-" + m] = { id: "sig2-" + m, role: r, art: a, r: "signature", maker: m, fx: SIG2[m][1], anim: true, v: 14000, n: `${MAKERS[m]}'s ${SIG2[m][0]} ${roleName[r]}` };
  const ALL = Object.values(SKINS);
  const WW_ALL = () => ALL;
  const CASES = [
    { id: "wolf", n: "Wolf Case", price: 300, col: "#64748b", e: "🐺", odds: { common: 50, rare: 28, epic: 14, legendary: 6, mythic: 2 } },
    { id: "moon", n: "Moon Case", price: 900, col: "#6366f1", e: "🌙", odds: { common: 25, rare: 30, epic: 25, legendary: 14, mythic: 6 } },
    { id: "alpha", n: "Alpha Case", price: 2500, col: "#f59e0b", e: "👑", odds: { rare: 25, epic: 35, legendary: 28, mythic: 12 } },
    { id: "eclipse", n: "Eclipse Case", price: 1500, col: "#0ea5e9", e: "🌘", fx: true, note: "Only effect skins and the animated Arcana and Sketchbook cards.", odds: { rare: 35, epic: 32, legendary: 23, mythic: 10 } },
  ];
  // 3-card packs: same odds as the matching case, three cards at once
  const PACKS = [
    { id: "wolf", n: "Wolf Pack", price: 750, col: "#64748b" },
    { id: "moon", n: "Moon Pack", price: 2200, col: "#6366f1" },
    { id: "alpha", n: "Alpha Pack", price: 6000, col: "#f59e0b" },
  ];
  const RECIPES = [
    { maker: "patrick", need: [["common", 6]], cc: 200, line: "I-I made this myself… please be nice about it." },
    { maker: "ghost", need: [["common", 4], ["rare", 2]], cc: 300, line: "zzz… oh, a trade? Sure, sure…" },
    { maker: "nova", need: [["rare", 4]], cc: 500, line: "No rush. Good things take four rares." },
    { maker: "cipher", need: [["rare", 3], ["epic", 1]], cc: 400, line: "Exact change only. Don't waste my time." },
    { maker: "phonker", need: [["epic", 3]], cc: 800, line: "BRO this card goes HARD. Three epics, let's go!" },
    { maker: "ember", need: [["epic", 2], ["rare", 2]], cc: 600, line: "Burned the first batch. This one's perfect." },
    { maker: "star", need: [["epic", 2], ["legendary", 1]], cc: 700, line: "I foresaw you'd come. The stars want a legendary." },
    { maker: "sable", need: [["legendary", 1], ["epic", 2]], cc: 900, line: "Only for someone who's earned it." },
    { maker: "velvet", need: [["legendary", 2]], cc: 1000, line: "Darling, quality costs. Two legendaries, please." },
    { maker: "masterwerewolf", need: [["mythic", 1]], cc: 1500, line: "Bring me a Mythic, and you'll carry my mark." },
  ];
  // second signatures: bring the character's first signature back with extra skins
  const RECIPES2 = [
    { maker: "patrick", need: [["rare", 3]], cc: 400, line: "You kept my card?! I made a better one, look!" },
    { maker: "ghost", need: [["epic", 2]], cc: 600, line: "I dreamt of this one… zzz…" },
    { maker: "nova", need: [["epic", 3]], cc: 900, line: "This one burns brighter. Patience paid off." },
    { maker: "cipher", need: [["epic", 2], ["legendary", 1]], cc: 1000, line: "Version two. Encrypted. Don't ask how." },
    { maker: "phonker", need: [["legendary", 1], ["epic", 1]], cc: 1200, line: "BASS BOOSTED EDITION. It literally moves, bro." },
    { maker: "ember", need: [["legendary", 2]], cc: 1300, line: "Set the whole workshop on fire for this one." },
    { maker: "star", need: [["legendary", 2], ["epic", 1]], cc: 1500, line: "The stars fell for you. Literally." },
    { maker: "sable", need: [["mythic", 1]], cc: 1800, line: "Few people see this one. Fewer own it." },
    { maker: "velvet", need: [["mythic", 1], ["legendary", 1]], cc: 2200, line: "My finest work, darling. Don't scratch it." },
    { maker: "masterwerewolf", need: [["mythic", 2]], cc: 3000, line: "The Blood Moon rises. Only for the worthy." },
  ];
  // rarity order, so lists keep each rarity together
  const RANK = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4, signature: 5 };
  const byRarity = (a, b) => (RANK[a.r] - RANK[b.r]) || ((a.v || 0) - (b.v || 0)) || a.n.localeCompare(b.n);
  // what a case can drop, weighted by its odds (used for the spinning reel)
  function casePool(c) { return WW_ALL().filter(s => !s.maker && c.odds[s.r] && (!c.fx || s.fx)); }
  function caseFiller(c) {
    let x = Math.random() * 100, rar = null;
    for (const [k, p] of Object.entries(c.odds)) { if ((x -= p) < 0) { rar = k; break; } }
    rar = rar || Object.keys(c.odds)[0];
    const p = casePool(c).filter(s => s.r === rar); return p[Math.floor(Math.random() * p.length)];
  }
  // wild cards: which characters one works for, and its name
  const wildRoles = w => w.roles || (w.role ? [w.role] : null);
  const wildName = w => { const r = wildRoles(w); return w.kind === "team" ? (w.label || "Team") + " wild card" : !r ? "Wild card" : r.length === 1 ? roleName[r[0]] + " wild card" : r.map(x => roleName[x]).join(", ") + " wild card"; };
  const value = id => (SKINS[id] && (SKINS[id].v || RAR[SKINS[id].r].v)) || 0;
  const artURL = (role, art) => `${base}cards/${role}-${art}.${EXT[art]}`;
  const avatarURL = m => `${base}avatars/${m}.jpg`;
  // a card face with a skin; signature skins get the maker's badge
  function face(skinOrRole) {
    const s = SKINS[skinOrRole], role = s ? s.role : skinOrRole, art = s ? s.art : 0;
    return `<div class="wwf ${s ? "r-" + s.r : ""} ${s && s.fx ? "fx-" + s.fx : ""}"><img src="${artURL(role, art)}" alt="${s ? s.n : roleName[role] || ""}" loading="lazy">${s && s.anim ? `<span class="anim">\u25B6 LIVE</span>` : ""}${s && s.maker && s.maker !== "forge" ? `<span class="sig"><img src="${avatarURL(s.maker)}" alt=""><i>${MAKERS[s.maker]}</i></span>` : ""}</div>`;
  }
  const CSS = `.wwf{position:relative;width:100%;height:100%;border-radius:inherit;overflow:hidden;background:#000}
  .wwf>img{width:100%;height:100%;object-fit:cover;display:block;image-rendering:auto}
  .wwf.r-legendary::after,.wwf.r-mythic::after,.wwf.r-signature::after{content:"";position:absolute;inset:-50%;background:linear-gradient(110deg,transparent 42%,#fff7 50%,transparent 58%);animation:wwshine 2.8s infinite;pointer-events:none}
  .wwf.r-mythic{animation:wwhue 4s linear infinite}
  @keyframes wwshine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}@keyframes wwhue{to{filter:hue-rotate(360deg)}}
  .wwf.fx-neon>img{filter:saturate(2.2) contrast(1.25) brightness(1.1) hue-rotate(-20deg)}.wwf.fx-neon{box-shadow:inset 0 0 0 3px #f0f,inset 0 0 18px #0ff}
  .wwf.fx-frost>img{filter:saturate(.4) brightness(1.15) hue-rotate(170deg)}.wwf.fx-frost::before,.wwf.fx-frostanim::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(circle at 15% 10%,#fff9 0,transparent 30%),radial-gradient(circle at 90% 85%,#dbeafeaa 0,transparent 35%),linear-gradient(#bae6fd33,#e0f2fe55);box-shadow:inset 0 0 0 3px #e0f2fe}
  .wwf.fx-gold>img{filter:sepia(1) saturate(2.4) brightness(1.05) contrast(1.15)}.wwf.fx-gold{box-shadow:inset 0 0 0 3px #facc15}
  .wwf.fx-prism>img{filter:saturate(1.5) contrast(1.1)}.wwf.fx-prism::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;mix-blend-mode:overlay;background:linear-gradient(135deg,#ff000055,#ffff0044 25%,#00ff8844 50%,#00aaff55 75%,#ff00ff55)}
  .wwf.fx-glitch>img{animation:wwglitch 1.6s steps(1) infinite}@keyframes wwglitch{0%,100%{filter:none;transform:none}10%{filter:drop-shadow(3px 0 #f0f) drop-shadow(-3px 0 #0ff);transform:translateX(2px)}12%{transform:translate(-3px,1px)}14%{filter:none;transform:none}60%{filter:drop-shadow(-4px 0 #0f0) drop-shadow(4px 0 #f00) hue-rotate(90deg)}62%{filter:none}}
  .wwf.fx-holo::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;mix-blend-mode:color-dodge;opacity:.55;background:linear-gradient(125deg,#f0f,#0ff,#ff0,#0f0,#f0f);background-size:300% 300%;animation:wwholo 3s linear infinite}@keyframes wwholo{to{background-position:300% 0}}
  .wwf.fx-inferno>img{animation:wwfire .9s ease-in-out infinite alternate}.wwf.fx-inferno::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(0deg,#f97316cc,#ef444466 30%,transparent 60%);mix-blend-mode:screen;animation:wwfire2 1.3s ease-in-out infinite alternate}
  @keyframes wwfire{from{filter:saturate(1.6) hue-rotate(-15deg) brightness(1)}to{filter:saturate(2) hue-rotate(5deg) brightness(1.2)}}@keyframes wwfire2{from{opacity:.6;transform:translateY(4%)}to{opacity:1;transform:translateY(-2%)}}
  .wwf.fx-eclipse>img{filter:brightness(.7) contrast(1.3) saturate(.8)}.wwf.fx-eclipse::before{content:"";position:absolute;left:50%;top:30%;width:70%;aspect-ratio:1;z-index:1;pointer-events:none;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 3px #fde68a,0 0 30px 8px #fbbf24,inset 0 0 20px #000;background:#0009;animation:wwecl 4s ease-in-out infinite}@keyframes wwecl{0%,100%{opacity:.35}50%{opacity:.9}}
  .wwf.fx-frostanim>img{filter:saturate(.5) hue-rotate(170deg) brightness(1.1)}.wwf.fx-frostanim::before{animation:wwbreath 2.5s ease-in-out infinite}@keyframes wwbreath{50%{opacity:.4}}
  .wwf.fx-bloodmoon>img{animation:wwblood 2.4s ease-in-out infinite}@keyframes wwblood{0%,100%{filter:sepia(.6) saturate(3) hue-rotate(-30deg) brightness(.8)}50%{filter:sepia(.8) saturate(4) hue-rotate(-40deg) brightness(1.05)}}
  .wwf.fx-arcana::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 0 3px #fbbf24,inset 0 0 22px #f59e0b;animation:wwarc 2s ease-in-out infinite}@keyframes wwarc{50%{box-shadow:inset 0 0 0 3px #fde68a,inset 0 0 40px #fbbf24}}
  .wwf.fx-royal::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:conic-gradient(from var(--wwa,0deg),transparent 0 70%,#f43f5e 80%,#fde047 88%,transparent 95%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;padding:3px;border-radius:inherit;animation:wwspin 3s linear infinite}
  @property --wwa{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes wwspin{to{--wwa:360deg}}
  .wwf.fx-sunset>img{filter:sepia(.5) saturate(2) hue-rotate(-25deg) brightness(1.05)}.wwf.fx-sunset::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(#f9731655,transparent 50%,#db277744);mix-blend-mode:soft-light}
  .wwf.fx-mono>img{filter:grayscale(1) contrast(1.4)}
  .wwf.fx-toxic>img{filter:hue-rotate(80deg) saturate(2.2) brightness(1.05)}.wwf.fx-toxic{box-shadow:inset 0 0 0 3px #84cc16,inset 0 0 16px #65a30d}
  .wwf.fx-comic>img{filter:contrast(1.6) saturate(1.8)}.wwf.fx-comic::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(#0005 1px,transparent 1.5px) 0 0/5px 5px;mix-blend-mode:multiply;box-shadow:inset 0 0 0 3px #000}
  .wwf.fx-chrome>img{filter:grayscale(1) contrast(1.3) brightness(1.15)}.wwf.fx-chrome::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(135deg,#fff6,transparent 40%,#fff3 60%,transparent);box-shadow:inset 0 0 0 3px #e5e7eb}
  .wwf.fx-shadow>img{filter:brightness(.7) saturate(1.3) hue-rotate(20deg)}.wwf.fx-shadow::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(transparent 40%,#1e0638cc)}
  .wwf.fx-aurora::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;mix-blend-mode:screen;background:linear-gradient(170deg,transparent 10%,#22d3ee66 25%,#a3e63566 40%,#c084fc66 55%,transparent 70%);background-size:100% 250%;animation:wwaur 4s ease-in-out infinite alternate}@keyframes wwaur{from{background-position:0 0}to{background-position:0 100%}}
  .wwf.fx-forged{box-shadow:inset 0 0 0 3px #f97316}.wwf.fx-forged>img{filter:sepia(.6) saturate(2.2) hue-rotate(-18deg) contrast(1.15);animation:wwforge 1.6s ease-in-out infinite alternate}
  .wwf.fx-forged::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(circle at 50% 110%,#ff7a1acc,transparent 55%),radial-gradient(#ffd27a 1px,transparent 1.6px) 0 0/19px 23px;mix-blend-mode:screen;animation:wwember 2.4s linear infinite}
  .wwf.fx-forged::after{content:"FORGED";position:absolute;inset:auto auto 4% 50%;width:auto;height:auto;background-image:none;animation:none;opacity:1;transform:translateX(-50%);z-index:2;font:900 9px system-ui;letter-spacing:.2em;color:#fff;background:#ea580c;padding:2px 6px;border-radius:4px}
  @keyframes wwforge{from{filter:sepia(.6) saturate(2.2) hue-rotate(-18deg) contrast(1.15) brightness(.9)}to{filter:sepia(.6) saturate(2.6) hue-rotate(-8deg) contrast(1.2) brightness(1.15)}}
  @keyframes wwember{from{background-position:0 0,0 0}to{background-position:0 0,0 -46px}}
  .wwf.fx-galaxy>img{filter:saturate(1.4) brightness(.85);animation:wwhue 8s linear infinite}.wwf.fx-galaxy::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(#fff 1px,transparent 1.5px) 0 0/23px 29px,radial-gradient(#fff 1px,transparent 1.5px) 11px 13px/31px 37px,radial-gradient(circle at 70% 20%,#7c3aed66,transparent 50%);animation:wwtwinkle 1.8s ease-in-out infinite alternate}@keyframes wwtwinkle{from{opacity:.5}to{opacity:1}}
  .wwf .anim{position:absolute;top:4px;right:4px;z-index:2;font:800 8px system-ui;color:#fff;background:#000a;padding:1px 4px;border-radius:4px}
  .wwf .sig{position:absolute;left:4px;right:4px;bottom:4px;display:flex;align-items:center;gap:4px;padding:2px 6px 2px 2px;border-radius:999px;background:#000b;border:1px solid #2dd4bf;z-index:1}
  .wwf .sig img{width:18%;max-width:22px;aspect-ratio:1;border-radius:50%;object-fit:cover}.wwf .sig i{font:italic 800 9px system-ui;color:#5eead4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
  function injectCSS() { if (document.getElementById("wwfcss")) return; const st = document.createElement("style"); st.id = "wwfcss"; st.textContent = CSS; document.head.appendChild(st);
}
  // ---------- server calls ----------
  async function sb() { await CC.ready(); const c = CC.sb(), u = CC.user(); if (!c || !u) throw new Error("Log in to DREX first."); return { c, u }; }
  const clean = e => String((e && e.message) || e).replace(/^.*?: /, "");
  const off = e => /relation|schema cache|does not exist|Could not find the function/i.test(String((e && e.message) || e));
  async function rpc(fn, args) {
    const { c } = await sb(); const { data, error } = await c.rpc(fn, args || {});
    if (error) throw new Error(off(error) ? "Skins aren't switched on yet (the database update hasn't been run)." : clean(error));
    CC.reset(); return data;
  }
  async function mine() {
    const { c, u } = await sb();
    const [it, lo] = await Promise.all([c.from("ww_items").select("id, skin_id, listed, created_at").eq("user_id", u.id).order("id", { ascending: false }), c.from("ww_loadout").select("role, skin_id").eq("user_id", u.id)]);
    if (it.error) throw new Error(off(it.error) ? "Skins aren't switched on yet (the database update hasn't been run)." : clean(it.error));
    const items = (it.data || []).sort((a, b) => (SKINS[a.skin_id] && SKINS[b.skin_id]) ? byRarity(SKINS[a.skin_id], SKINS[b.skin_id]) : 0);
    return { items, loadout: Object.fromEntries((lo.data || []).map(r => [r.role, r.skin_id])), me: u };
  }
  return { PACKS, wildRoles, wildName, RANK, byRarity, casePool, caseFiller, ROLES, roleName, RAR, SKINS, ALL, CASES, RECIPES, RECIPES2, MAKERS, value, artURL, avatarURL, face, injectCSS, rpc, mine, sb, clean, base };
})();
