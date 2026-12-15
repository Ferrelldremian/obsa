"use strict";
// =====================================================================
// Werewolf X skins. All 29 role cards have 24 skins each, one of them Mythic, and every Legendary and Mythic one animated, plus 20 signature skins made by the characters. Skins live on your DREX account
// (Supabase: ww_skins, ww_items, ww_loadout); cases, the market, the forge,
// the casino and trades all run as server functions, so nothing here can
// make money or skins by itself. Needs wallet.js (CC) loaded first.
// =====================================================================
const WW = window.WW = (() => {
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
    legendary: { n: "Legendary", col: "#f59e0b", v: 6000 },
    signature: { n: "Signature", col: "#14b8a6", v: 9000 },
    mythic:    { n: "Mythic",    col: "#f43f5e", v: 20000 },
  };
  const ART_RAR = [null, "common", "rare", "common", "rare", "epic", "epic", "epic", "mythic"];
  // one Mythic per card; most effect skins are Common, Rare or Epic
  const NUM_RAR = { 9: "common", 10: "common", 11: "rare", 12: "rare", 13: "epic", 14: "epic", 15: "epic", 16: "epic", 17: "common", 18: "common", 19: "rare", 20: "rare", 21: "rare", 22: "epic", 23: "legendary", 24: "legendary" };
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
  // ---- every character's own Legendary (2) and Mythic (1) skins: different names, colours, particles and animations ----
  const UNIQ = {
    "werewolf": ["Blood Moon", "Howling Storm", "Alpha Eclipse"], "alpha-wolf": ["Crimson Crown", "Pack Fury", "Eternal Alpha"],
    "dream-wolf": ["Lucid Night", "Sleepwalker", "Endless Dream"], "minion": ["Loyal Flame", "Shadow Servant", "Devoted Inferno"],
    "seer": ["Third Eye", "Crystal Vision", "Oracle of Stars"], "aura-seer": ["Spirit Glow", "Halo Sight", "Aura Ascendant"],
    "robber": ["Midnight Heist", "Golden Grab", "Phantom Thief"], "witch": ["Cauldron Brew", "Hex Bloom", "Coven Queen"],
    "troublemaker": ["Chaos Spark", "Party Crasher", "Total Mayhem"], "villager": ["Harvest Gold", "Village Hero", "Legend of the Town"],
    "copycat": ["Mirror Mirror", "Nine Lives", "Perfect Copy"], "doppelganger": ["Twin Flame", "Split Soul", "The Other You"],
    "giant-wolf": ["Earthshaker", "Mountain Howl", "Titan Wolf"], "mystic-wolf": ["Rune Hunter", "Arcane Fang", "Mystic Overlord"],
    "apprentice-tanner": ["Rising Rope", "Last Laugh", "The Understudy"], "mason": ["Brick Bond", "Stone Oath", "Grand Lodge"],
    "apprentice-seer": ["First Glimpse", "Candle Sight", "Prodigy"], "paranormal-investigator": ["Ghost Lamp", "Ectoplasm", "Case Closed"],
    "gremlin": ["Short Circuit", "Gear Goblin", "Total Malfunction"], "drunk": ["Last Round", "Spinning Room", "Bottomless Night"],
    "insomniac": ["3 A.M.", "Wide Awake", "Never Sleeps"], "squire": ["Iron Oath", "Shield Bearer", "Knight of Wolves"],
    "beholder": ["Watchful Eye", "Silent Witness", "All-Seeing"], "revealer": ["Flashpoint", "Truth Beam", "The Unmasking"],
    "tanner": ["Hangman's Joy", "Rope Burn", "Sweet Release"], "hunter": ["Silver Bullet", "Last Shot", "Apex Hunter"],
    "bodyguard": ["Iron Wall", "Bulletproof", "Guardian Angel"], "prince": ["Royal Decree", "Untouchable", "King of Cove City"],
    "cursed": ["Dark Mark", "Hex Born", "Doomed One"],
  };
  const KINDS = ["rise", "orbit", "sweep", "pulse", "flicker", "ripple", "rain", "hue", "smoke", "spin"];
  const SHAPES = ['<path d="M15 3a9 9 0 1 0 6 15A7 7 0 0 1 15 3z"/>', '<path d="M12 2l2.6 6.6L21 9l-5 4.6L17.5 21 12 17.3 6.5 21 8 13.6 3 9l6.4-.4z"/>', '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3" fill="#000" fill-opacity=".5"/>',
    '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z"/>', '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/>', '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', '<path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/>',
    '<path d="M12 2l8 10-8 10-8-10z"/>', '<path d="M12 21s-9-6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12z"/>', '<path d="M3 8l4 4 5-7 5 7 4-4-2 12H5z"/>'];
  const pat = (sh, col) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='${col}'>${SHAPES[sh]}</svg>`)}")`;
  ROLES.forEach(([r, rn], i) => {
    const [na, nb, nm] = UNIQ[r] || ["Legend", "Hero", "Myth"], h = (i * 37) % 360;
    const mk = (id, n, rar, art, k, sh, h1, h2) => SKINS[id] = { id, role: r, art, r: rar, anim: true, n: `${n} ${rn}`,
      u: { k, my: rar === "mythic", c1: `hsl(${h1} 95% 60%)`, c2: `hsl(${h2} 95% 55%)`, p: pat(sh, `hsl(${h1} 100% 75%)`) } };
    mk(`${r}-23`, na, "legendary", [1, 2, 3, 4, 5, 6, 7][i % 7], KINDS[i % 10], i % 10, h, (h + 50) % 360);
    mk(`${r}-24`, nb, "legendary", [1, 2, 3, 4, 5, 6, 7][(i + 3) % 7], KINDS[(i + 4) % 10], (i + 3) % 10, (h + 120) % 360, (h + 200) % 360);
    mk(`${r}-8`, nm, "mythic", 8, KINDS[(i + 7) % 10], (i + 6) % 10, (h + 240) % 360, (h + 300) % 360);
  });
  // second signatures: animated versions each character makes from their first one
  const SIG2 = { patrick: ["Lucky", "holo"], phonker: ["Bass Boosted", "glitch"], star: ["Starfall", "holo"], nova: ["Supernova", "inferno"], velvet: ["Velvet Night", "eclipse"],
    ghost: ["Sleepwalker", "frostanim"], cipher: ["Encrypted", "glitch"], ember: ["Wildfire", "inferno"], sable: ["Shadow", "eclipse"], masterwerewolf: ["Blood Moon", "bloodmoon"] };
  // Field Edition skins: only from the Field Case, and every one has a condition (wear)
  [["robber", "common"], ["seer", "rare"], ["witch", "rare"], ["hunter", "epic"], ["werewolf", "epic"], ["tanner", "legendary"]].forEach(([r, rar]) =>
    SKINS[`${r}-f1`] = { id: `${r}-f1`, role: r, art: 0, r: rar, maker: "field", fx: "field", n: `Field Issue ${roleName[r]}` });
  // Forged skins: one per character, only made at the Forge (1 Rare + 1 Epic + 1 Legendary of that character)
  for (const [r] of ROLES) SKINS[`${r}-25`] = { id: `${r}-25`, role: r, art: 0, r: "signature", maker: "forge", fx: "forged", anim: true, v: 12000, n: `Forged ${roleName[r]}` };
  for (const [m, r, a] of SIG) SKINS["sig2-" + m] = { id: "sig2-" + m, role: r, art: a, r: "signature", maker: m, fx: SIG2[m][1], anim: true, v: 14000, n: `${MAKERS[m]}'s ${SIG2[m][0]} ${roleName[r]}` };
  const ALL = Object.values(SKINS);
  const WW_ALL = () => ALL;
  const CASES = [
    { id: "wolf", n: "Wolf Case", price: 300, col: "#64748b", odds: { common: 70, rare: 24, epic: 5.6, legendary: 0.35, mythic: 0.05 } },
    { id: "moon", n: "Moon Case", price: 900, col: "#6366f1", odds: { common: 50, rare: 35, epic: 14.3, legendary: 0.6, mythic: 0.1 } },
    { id: "alpha", n: "Alpha Case", price: 2500, col: "#f59e0b", odds: { rare: 60, epic: 38.8, legendary: 1, mythic: 0.2 } },
    { id: "eclipse", n: "Eclipse Case", price: 1500, col: "#0ea5e9", fx: true, note: "Only animated and effect skins.", odds: { rare: 62, epic: 37.1, legendary: 0.75, mythic: 0.15 } },
    { id: "field", n: "Field Case", price: 500, col: "#4d7c0f", field: true, note: "New: Field Edition skins have a condition, from Factory New to Battle-Scarred. Cleaner ones are worth more.", odds: { common: 40, rare: 40, epic: 18, legendary: 2 } },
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
  function casePool(c) { return WW_ALL().filter(s => c.field ? s.maker === "field" && c.odds[s.r] : !s.maker && c.odds[s.r] && (!c.fx || s.fx || s.u)); }
  function caseFiller(c) {
    let x = Math.random() * 100, rar = null;
    for (const [k, p] of Object.entries(c.odds)) { if ((x -= p) < 0) { rar = k; break; } }
    rar = rar || Object.keys(c.odds)[0];
    const p = casePool(c).filter(s => s.r === rar); return p[Math.floor(Math.random() * p.length)];
  }
  // wild cards: which characters one works for, and its name
  const wildRoles = w => w.roles || (w.role ? [w.role] : null);
  const wildName = w => { const r = wildRoles(w); return w.kind === "team" ? (w.label || "Team") + " wild card" : !r ? "Wild card" : r.length === 1 ? roleName[r[0]] + " wild card" : r.map(x => roleName[x]).join(", ") + " wild card"; };
  // ---- condition (wear) like CS skins: 0 = perfect, 1 = wrecked ----
  const COND = [[0.07, "Factory New", "FN", "#22c55e"], [0.15, "Minimal Wear", "MW", "#84cc16"], [0.38, "Field-Tested", "FT", "#eab308"], [0.45, "Well-Worn", "WW", "#f97316"], [1.01, "Battle-Scarred", "BS", "#ef4444"]];
  const cond = w => w == null ? null : COND.find(c => w < c[0]);
  const wearMult = w => w == null ? 1 : w < 0.07 ? 1.6 + (0.07 - w) * 6 : w < 0.15 ? 1.25 : w < 0.38 ? 1 : w < 0.45 ? 0.8 : 0.6;
  // ---- stickers ----
  const ST = { howl: ["Howl", "common"], paw: ["Paw Print", "common"], moon: ["Crescent", "common"], gg: ["GG", "common"], fang: ["Fang", "rare"], crown: ["Crown", "rare"], eye: ["Seer Eye", "rare"],
    drex: ["DREX", "rare"], fire: ["On Fire", "epic"], bloodmoon: ["Blood Moon", "epic"], holowolf: ["Holo Wolf", "legendary"], holodrex: ["Holo DREX", "legendary"],
    zzz: ["Sleepy", "common"], coin: ["Lucky Coin", "common"], heart: ["Wolf Love", "common"], nice: ["Nice", "common"],
    bolt: ["Thunder", "rare"], star: ["Gold Star", "rare"], rose: ["Night Rose", "rare"], dice: ["High Roller", "rare"],
    dagger: ["Backstab", "epic"], rocket: ["To the Moon", "epic"], ghost: ["Boo", "epic"],
    goldpaw: ["Golden Paw", "legendary"], holomoon: ["Holo Moon", "legendary"], holocrown: ["Holo Crown", "legendary"],
    prismwolf: ["Prismatic Wolf", "mythic"], cosmic: ["Cosmic DREX", "mythic"], phoenix: ["Phoenix", "mythic"] };
  const STV = { common: 60, rare: 250, epic: 900, legendary: 3000, mythic: 12000 };
  const STICKERS = Object.fromEntries(Object.entries(ST).map(([id, [n, r]]) => [id, { id, n, r, v: STV[r] }]));
  const stTxt = (t, bg, fg, sz = 9) => `<rect x="1" y="7" width="30" height="18" rx="5" fill="${bg}" stroke="#fff" stroke-width="2"/><text x="16" y="${16 + sz / 3}" font-family="Arial Black,system-ui" font-weight="900" font-size="${sz}" text-anchor="middle" fill="${fg}">${t}</text>`;
  const STSVG = {
    howl: stTxt("HOWL", "#1e293b", "#e2e8f0", 8), gg: stTxt("GG", "#16a34a", "#fff", 12), drex: stTxt("DREX", "#db2777", "#fff", 8), holodrex: stTxt("DREX", "url(#sth)", "#fff", 8),
    paw: '<circle cx="16" cy="16" r="14" fill="#f59e0b" stroke="#fff" stroke-width="2"/><g fill="#7c2d12"><ellipse cx="16" cy="20" rx="6" ry="5"/><circle cx="9" cy="13" r="2.4"/><circle cx="13.5" cy="9.5" r="2.4"/><circle cx="18.5" cy="9.5" r="2.4"/><circle cx="23" cy="13" r="2.4"/></g>',
    moon: '<circle cx="16" cy="16" r="14" fill="#312e81" stroke="#fff" stroke-width="2"/><path d="M19 7a9 9 0 1 0 5 15 7 7 0 0 1-5-15z" fill="#fde047"/>',
    fang: '<circle cx="16" cy="16" r="14" fill="#fff" stroke="#111" stroke-width="2"/><path d="M8 10h16l-4 4-2 10-2-6-2 6-2-10z" fill="#e11d48"/>',
    crown: '<circle cx="16" cy="16" r="14" fill="#7c3aed" stroke="#fff" stroke-width="2"/><path d="M7 21l2-10 4 4 3-6 3 6 4-4 2 10z" fill="#fde047"/>',
    eye: '<circle cx="16" cy="16" r="14" fill="#0f766e" stroke="#fff" stroke-width="2"/><path d="M5 16s5-7 11-7 11 7 11 7-5 7-11 7-11-7-11-7z" fill="#ccfbf1"/><circle cx="16" cy="16" r="4" fill="#0f172a"/>',
    fire: '<circle cx="16" cy="16" r="14" fill="#111" stroke="#f97316" stroke-width="2"/><path d="M16 5c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-6 2-9z" fill="#f97316"/><path d="M16 14c1 3 3 4 3 7a3 3 0 0 1-6 0c0-2 2-3 3-7z" fill="#fde047"/>',
    bloodmoon: '<circle cx="16" cy="16" r="14" fill="#450a0a" stroke="#fff" stroke-width="2"/><circle cx="16" cy="16" r="8" fill="#dc2626"/><path d="M6 24l4-5 3 3 3-4 3 4 3-3 4 5z" fill="#111"/>',
    holowolf: '<circle cx="16" cy="16" r="14" fill="url(#sth)" stroke="#fff" stroke-width="2"/><path d="M8 8l4 4h8l4-4v9l-3 5-5 3-5-3-3-5z" fill="#0f172a"/>',
    zzz: '<circle cx="16" cy="16" r="14" fill="#1e3a8a" stroke="#fff" stroke-width="2"/><text x="16" y="21" font-family="Arial Black" font-size="11" text-anchor="middle" fill="#bfdbfe">Zz</text>',
    coin: '<circle cx="16" cy="16" r="14" fill="#ca8a04" stroke="#fde047" stroke-width="2"/><circle cx="16" cy="16" r="9" fill="none" stroke="#fde047" stroke-width="1.5"/><text x="16" y="20.5" font-family="Arial Black" font-size="11" text-anchor="middle" fill="#fef9c3">CC</text>',
    heart: '<circle cx="16" cy="16" r="14" fill="#fff" stroke="#e11d48" stroke-width="2"/><path d="M16 24s-8-5-8-10a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 5-8 10-8 10z" fill="#e11d48"/>',
    nice: stTxt("NICE", "#0ea5e9", "#fff", 8),
    bolt: '<circle cx="16" cy="16" r="14" fill="#111827" stroke="#facc15" stroke-width="2"/><path d="M18 4l-9 14h6l-2 10 9-14h-6z" fill="#facc15"/>',
    star: '<circle cx="16" cy="16" r="14" fill="#1e1b4b" stroke="#fff" stroke-width="2"/><path d="M16 5l3 7 7 .6-5.4 4.6 1.7 7.3L16 20.8 9.7 24.5l1.7-7.3L6 12.6l7-.6z" fill="#fbbf24"/>',
    rose: '<circle cx="16" cy="16" r="14" fill="#14532d" stroke="#fff" stroke-width="2"/><circle cx="16" cy="12" r="6" fill="#be123c"/><path d="M13 11a3 3 0 0 1 6 0" stroke="#fda4af" fill="none"/><path d="M16 18v9M16 22l-4-2" stroke="#4ade80" stroke-width="2"/>',
    dice: '<rect x="4" y="4" width="24" height="24" rx="6" fill="#fff" stroke="#111" stroke-width="2"/><g fill="#dc2626"><circle cx="10" cy="10" r="2.2"/><circle cx="16" cy="16" r="2.2"/><circle cx="22" cy="22" r="2.2"/><circle cx="22" cy="10" r="2.2"/><circle cx="10" cy="22" r="2.2"/></g>',
    dagger: '<circle cx="16" cy="16" r="14" fill="#450a0a" stroke="#fff" stroke-width="2"/><path d="M22 6l-9 13-2-2z" fill="#e5e7eb"/><path d="M9 17l6 6-2 1-5-5z" fill="#a16207"/><path d="M8 22l2 2-3 2z" fill="#a16207"/>',
    rocket: '<circle cx="16" cy="16" r="14" fill="#0f172a" stroke="#fff" stroke-width="2"/><path d="M22 6c-6 1-10 6-11 11l4 4c5-1 10-5 11-11z" fill="#e5e7eb"/><circle cx="19" cy="13" r="2" fill="#38bdf8"/><path d="M11 17l-4 1 2 2zM15 21l-1 4-2-2z" fill="#f97316"/>',
    ghost: '<circle cx="16" cy="16" r="14" fill="#4c1d95" stroke="#fff" stroke-width="2"/><path d="M9 26V14a7 7 0 0 1 14 0v12l-2.5-2-2.5 2-2-2-2 2-2.5-2z" fill="#f5f3ff"/><circle cx="13.5" cy="14" r="1.6"/><circle cx="18.5" cy="14" r="1.6"/>',
    goldpaw: '<circle cx="16" cy="16" r="14" fill="url(#stg)" stroke="#fff" stroke-width="2"/><g fill="#78350f"><ellipse cx="16" cy="20" rx="6" ry="5"/><circle cx="9" cy="13" r="2.4"/><circle cx="13.5" cy="9.5" r="2.4"/><circle cx="18.5" cy="9.5" r="2.4"/><circle cx="23" cy="13" r="2.4"/></g>',
    holomoon: '<circle cx="16" cy="16" r="14" fill="url(#sth)" stroke="#fff" stroke-width="2"/><path d="M19 7a9 9 0 1 0 5 15 7 7 0 0 1-5-15z" fill="#0f172a"/>',
    holocrown: '<circle cx="16" cy="16" r="14" fill="url(#sth)" stroke="#fff" stroke-width="2"/><path d="M7 21l2-10 4 4 3-6 3 6 4-4 2 10z" fill="#0f172a"/>',
    prismwolf: '<path d="M16 1l13 8v14l-13 8-13-8V9z" fill="url(#stm)" stroke="#fff" stroke-width="2"/><path d="M9 9l4 4h6l4-4v9l-3 5-4 2-4-2-3-5z" fill="#fff"/><circle cx="13.5" cy="16" r="1.3" fill="#7c3aed"/><circle cx="18.5" cy="16" r="1.3" fill="#7c3aed"/>',
    cosmic: '<circle cx="16" cy="16" r="15" fill="#020617" stroke="url(#stm)" stroke-width="2.5"/><g fill="#fff"><circle cx="8" cy="9" r=".9"/><circle cx="24" cy="8" r=".7"/><circle cx="25" cy="22" r=".9"/><circle cx="7" cy="23" r=".7"/></g><text x="16" y="19.5" font-family="Arial Black" font-weight="900" font-size="8" text-anchor="middle" fill="url(#stm)">DREX</text>',
    phoenix: '<circle cx="16" cy="16" r="15" fill="#1c0701" stroke="url(#stm)" stroke-width="2.5"/><path d="M16 26c-3-3-9-5-11-13 4 3 7 3 8 1-2-3-1-7 3-9 4 2 5 6 3 9 1 2 4 2 8-1-2 8-8 10-11 13z" fill="url(#stf)"/>',
  };
  const HOLO = '<defs><linearGradient id="sth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f472b6"/><stop offset=".33" stop-color="#facc15"/><stop offset=".66" stop-color="#22d3ee"/><stop offset="1" stop-color="#a78bfa"/></linearGradient><linearGradient id="stg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fef08a"/><stop offset=".5" stop-color="#eab308"/><stop offset="1" stop-color="#a16207"/></linearGradient><linearGradient id="stm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".25" stop-color="#a855f7"/><stop offset=".5" stop-color="#f43f5e"/><stop offset=".75" stop-color="#facc15"/><stop offset="1" stop-color="#22d3ee"/></linearGradient><linearGradient id="stf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#dc2626"/><stop offset=".5" stop-color="#f97316"/><stop offset="1" stop-color="#fde047"/></linearGradient></defs>';
  // Legendary stickers glow and shimmer; Mythic ones pulse, sparkle and shift colour
  const stickerSVG = id => { const r = STICKERS[id] && STICKERS[id].r; return `<svg viewBox="0 0 32 32" class="st-${r}">${HOLO}${STSVG[id] || ""}${r === "mythic" ? '<g class="spk" fill="#fff"><path d="M27 3l.8 2.2L30 6l-2.2.8L27 9l-.8-2.2L24 6l2.2-.8z"/><path d="M5 24l.6 1.6L7 26l-1.4.6L5 28l-.6-1.4L3 26l1.4-.4z"/></g>' : ""}</svg>`; };
  // what one skin you own is worth: its skin x condition + its stickers
  const itemValue = it => { const s = SKINS[it.skin_id]; if (!s) return 0; return Math.round((s.v || RAR[s.r].v) * wearMult(it.wear)) + (it.stickers || []).reduce((a, x) => a + ((STICKERS[x.s] || {}).v || 0), 0); };
  // pixel damage drawn over a worn card: more wear = more scuffs, dents and scratches
  function wearSVG(it) {
    if (it.wear == null) return "";
    let seed = (it.id * 2654435761) >>> 0; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    const n = Math.floor(it.wear * it.wear * 900 + it.wear * 40), cols = ["#000", "#1f1f1f", "#4a3b2c", "#6b5b47", "#d6d3d1"]; let out = "";
    for (let i = 0; i < n; i++) {
      const edge = rnd() < 0.55, x = edge ? (rnd() < 0.5 ? rnd() * 6 : 50 + rnd() * 6) : rnd() * 56, y = edge && rnd() < 0.5 ? (rnd() < 0.5 ? rnd() * 6 : 85 + rnd() * 6) : rnd() * 91;
      const w = 1 + Math.floor(rnd() * (it.wear > 0.4 ? 3 : 2)), h = 1 + Math.floor(rnd() * 2);
      out += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w}" height="${h}" fill="${cols[Math.floor(rnd() * cols.length)]}" opacity="${(0.35 + rnd() * 0.55).toFixed(2)}"/>`;
    }
    for (let i = 0; i < Math.floor(Math.max(0, it.wear - 0.3) * 14); i++) { // scratches on badly worn cards
      const x = Math.floor(rnd() * 46), y = Math.floor(rnd() * 88), len = 4 + Math.floor(rnd() * 10);
      out += `<rect x="${x}" y="${y}" width="${len}" height="1" fill="#e7e5e4" opacity=".55" transform="rotate(${(rnd() * 60 - 30).toFixed(0)} ${x} ${y})"/>`;
    }
    return `<svg class="wear" viewBox="0 0 56 91" preserveAspectRatio="none" shape-rendering="crispEdges">${out}</svg>`;
  }
  const stickersHTML = it => (it.stickers || []).map((x, i) => `<span class="stk" style="left:${(x.x * 100).toFixed(1)}%;top:${(x.y * 100).toFixed(1)}%;--r:${((it.id * 7 + i * 23) % 30) - 15}deg">${stickerSVG(x.s)}</span>`).join("");
  // a skin you own, with its condition and stickers drawn on
  const itemFace = it => face(it.skin_id).replace(/<\/div>$/, `${wearSVG(it)}${stickersHTML(it)}</div>`);
  const value = id => (SKINS[id] && (SKINS[id].v || RAR[SKINS[id].r].v)) || 0;
  const artURL = (role, art) => `${base}cards/${role}-${art}.${EXT[art]}`;
  const avatarURL = m => `${base}avatars/${m}.jpg`;
  // a card face with a skin; signature skins get the maker's badge
  function face(skinOrRole) {
    const s = SKINS[skinOrRole], role = s ? s.role : skinOrRole, art = s ? s.art : 0;
    const u = s && s.u, us = u ? ` style="--c1:${u.c1};--c2:${u.c2};--p:${u.p.replace(/"/g, "'")}"` : "";
    return `<div class="wwf ${s ? "r-" + s.r : ""} ${s && s.fx ? "fx-" + s.fx : ""} ${u ? "uq k-" + u.k + (u.my ? " my" : "") : ""}"${us}><img src="${artURL(role, art)}" alt="${s ? s.n : roleName[role] || ""}" loading="lazy">${u ? `<i class="u1"></i><i class="u2"></i>${u.my ? `<i class="u3"></i>` : ""}` : ""}${s && s.anim ? `<span class="anim">\u25B6 LIVE</span>` : ""}${s && s.maker && s.maker !== "forge" && s.maker !== "field" ? `<span class="sig"><img src="${avatarURL(s.maker)}" alt=""><i>${MAKERS[s.maker]}</i></span>` : ""}</div>`;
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
  /* unique Legendary and Mythic skins: two layers (u1 particles, u2 light) per skin, coloured with --c1/--c2 */
  .wwf.uq>i{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit}
  .wwf.uq .u1{background:var(--p) 0 0/22px 22px;opacity:.75;mix-blend-mode:screen}
  .wwf.uq .u2{box-shadow:inset 0 0 0 3px var(--c1),inset 0 0 26px var(--c2)}
  .wwf.k-rise .u1{animation:uqup 3s linear infinite}.wwf.k-rain .u1{animation:uqdn 2.2s linear infinite}
  @keyframes uqup{to{background-position:0 -66px}}@keyframes uqdn{to{background-position:0 66px}}
  .wwf.k-rise .u2{background:linear-gradient(0deg,var(--c2),transparent 45%);opacity:.7}.wwf.k-rain .u2{background:linear-gradient(180deg,var(--c1),transparent 40%);opacity:.6}
  .wwf.k-orbit .u2{box-shadow:none;padding:4px;background:conic-gradient(from var(--wwa,0deg),transparent 0 55%,var(--c1) 70%,var(--c2) 85%,transparent 95%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:wwspin 2.4s linear infinite}
  .wwf.k-orbit .u1{animation:uqbreath 2.4s ease-in-out infinite}
  .wwf.k-sweep .u2{background:linear-gradient(115deg,transparent 35%,color-mix(in srgb,var(--c1) 70%,#fff) 50%,transparent 65%) -150% 0/250% 100% no-repeat;animation:uqsweep 2.6s ease-in-out infinite}@keyframes uqsweep{to{background-position:150% 0}}
  .wwf.k-pulse .u2{animation:uqpulse 1.6s ease-in-out infinite}@keyframes uqpulse{50%{box-shadow:inset 0 0 0 4px var(--c2),inset 0 0 60px var(--c1)}}
  .wwf.k-pulse .u1{animation:uqbreath 1.6s ease-in-out infinite}@keyframes uqbreath{50%{opacity:.9;background-size:26px 26px}}
  .wwf.k-flicker .u2{background:var(--c1);mix-blend-mode:screen;animation:uqflick 3s steps(1) infinite}@keyframes uqflick{0%,100%{opacity:0}4%{opacity:.55}7%{opacity:0}9%{opacity:.35}12%{opacity:0}}
  .wwf.k-flicker .u1{animation:uqjit .25s steps(2) infinite}@keyframes uqjit{50%{background-position:3px -2px}}
  .wwf.k-ripple .u2{background:repeating-radial-gradient(circle at 50% 55%,transparent 0 14px,color-mix(in srgb,var(--c1) 55%,transparent) 15px 17px);mix-blend-mode:screen;animation:uqrip 2s linear infinite}@keyframes uqrip{from{background-size:100% 100%}to{background-size:140% 140%}}
  .wwf.k-hue>img{animation:wwhue 5s linear infinite}.wwf.k-hue .u1{animation:uqdiag 4s linear infinite}@keyframes uqdiag{to{background-position:44px 44px}}
  .wwf.k-smoke .u1{background:radial-gradient(circle at 20% 30%,var(--c1),transparent 35%),radial-gradient(circle at 80% 70%,var(--c2),transparent 35%),var(--p) 0 0/22px 22px;filter:blur(1px);opacity:.6;animation:uqsmoke 5s ease-in-out infinite alternate}@keyframes uqsmoke{to{background-position:30px -20px,-30px 20px,0 -44px}}
  .wwf.k-spin .u1{inset:-50%;background-size:26px 26px;animation:wwspinr 12s linear infinite}@keyframes wwspinr{to{transform:rotate(360deg)}}
  .wwf.k-spin .u2{background:radial-gradient(circle,transparent 45%,color-mix(in srgb,var(--c2) 60%,transparent))}
  .wwf.uq.my .u3{padding:3px;background:conic-gradient(from var(--wwa,0deg),var(--c1),#fff,var(--c2),#fde047,var(--c1));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:wwspin 2s linear infinite;z-index:2}
  .wwf.uq.my>img{filter:saturate(1.3) contrast(1.1)}.wwf.uq.r-mythic{animation:none}
  .wwf .wear{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;image-rendering:pixelated}
  .wwf .stk{position:absolute;z-index:3;width:28%;aspect-ratio:1;transform:translate(-50%,-50%) rotate(var(--r));filter:drop-shadow(0 2px 2px #0008);pointer-events:none}
  .wwf .stk svg,.stkb svg{width:100%;height:100%;display:block}.st-legendary{animation:stglow 1.8s ease-in-out infinite;overflow:visible}@keyframes stglow{0%,100%{filter:drop-shadow(0 0 2px #fde047)}50%{filter:drop-shadow(0 0 7px #fde047) brightness(1.15)}}
  .st-mythic{animation:stmyth 2.4s ease-in-out infinite;overflow:visible}@keyframes stmyth{0%{filter:drop-shadow(0 0 4px #a855f7) hue-rotate(0)}50%{filter:drop-shadow(0 0 10px #22d3ee) hue-rotate(180deg);transform:scale(1.08)}100%{filter:drop-shadow(0 0 4px #a855f7) hue-rotate(360deg)}}
  .st-mythic .spk{animation:stspk 1.2s ease-in-out infinite;transform-origin:center}@keyframes stspk{0%,100%{opacity:0}50%{opacity:1}}
  .wwf.fx-field>img{filter:sepia(.35) saturate(.85) contrast(1.05)}.wwf.fx-field::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;box-shadow:inset 0 0 0 3px #65a30d;background:repeating-linear-gradient(-45deg,transparent 0 10px,#3f621208 10px 20px)}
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
    const [it, lo] = await Promise.all([c.from("ww_items").select("*").eq("user_id", u.id).order("id", { ascending: false }), c.from("ww_loadout").select("role, skin_id").eq("user_id", u.id)]);
    if (it.error) throw new Error(off(it.error) ? "Skins aren't switched on yet (the database update hasn't been run)." : clean(it.error));
    const items = (it.data || []).sort((a, b) => (SKINS[a.skin_id] && SKINS[b.skin_id]) ? byRarity(SKINS[a.skin_id], SKINS[b.skin_id]) : 0);
    return { items, loadout: Object.fromEntries((lo.data || []).map(r => [r.role, r.skin_id])), me: u };
  }
  return { COND, cond, wearMult, STICKERS, stickerSVG, itemValue, itemFace, wearSVG, PACKS, wildRoles, wildName, RANK, byRarity, casePool, caseFiller, ROLES, roleName, RAR, SKINS, ALL, CASES, RECIPES, RECIPES2, MAKERS, value, artURL, avatarURL, face, injectCSS, rpc, mine, sb, clean, base };
})();
