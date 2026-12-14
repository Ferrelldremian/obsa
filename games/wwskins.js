"use strict";
// =====================================================================
// Werewolf X skins: card backs everyone sees at your seat, and decks
// (the art on the face of every card you look at). You get them by
// opening cases in the Cases app. Saved on this device.
// =====================================================================
const WWSkins = (() => {
  const KEY = "drex-wwx";
  const RAR = {
    common:    { n: "Common",    col: "#9ca3af", refund: 100 },
    rare:      { n: "Rare",      col: "#3b82f6", refund: 300 },
    epic:      { n: "Epic",      col: "#a855f7", refund: 800 },
    legendary: { n: "Legendary", col: "#f59e0b", refund: 2000 },
    mythic:    { n: "Mythic",    col: "#f43f5e", refund: 2000 },
  };
  // pattern makers: two colours in, a CSS background out
  const P = {
    stripes: (a, b) => `repeating-linear-gradient(45deg,${a} 0 6px,${b} 6px 12px)`,
    dots:    (a, b) => `radial-gradient(${b} 22%, transparent 24%) 0 0/12px 12px, ${a}`,
    checks:  (a, b) => `conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0) 0 0/16px 16px`,
    waves:   (a, b) => `radial-gradient(circle at 50% 0, transparent 40%, ${b} 41% 55%, transparent 56%) 0 0/18px 12px, ${a}`,
    diamonds:(a, b) => `linear-gradient(135deg, ${b} 25%, transparent 25%) -8px 0/16px 16px, linear-gradient(225deg, ${b} 25%, transparent 25%) -8px 0/16px 16px, linear-gradient(315deg, ${b} 25%, transparent 25%) 0 0/16px 16px, linear-gradient(45deg, ${b} 25%, ${a} 25%) 0 0/16px 16px`,
    grid:    (a, b) => `linear-gradient(${b} 2px, transparent 2px) 0 0/14px 14px, linear-gradient(90deg, ${b} 2px, ${a} 2px) 0 0/14px 14px`,
    plaid:   (a, b) => `repeating-linear-gradient(0deg, ${b}66 0 4px, transparent 4px 14px), repeating-linear-gradient(90deg, ${b}66 0 4px, transparent 4px 14px), ${a}`,
    sun:     (a, b) => `repeating-conic-gradient(from 0deg at 50% 50%, ${a} 0 12deg, ${b} 12deg 24deg)`,
    glow:    (a, b) => `radial-gradient(circle at 50% 45%, ${b} 0%, ${a} 70%)`,
  };
  // id, name, rarity, pattern, colour A, colour B, emblem, fx (moving effect)
  const BACKS = [
    ["classic", "Classic", "common", "stripes", "#3b0764", "#4c1d95", "🐺"],
    ["midnight", "Midnight Stripes", "common", "stripes", "#0f172a", "#1e293b", "🌙"],
    ["forest", "Forest Dots", "common", "dots", "#14532d", "#22c55e", "🌲"],
    ["ash", "Ash Checks", "common", "checks", "#374151", "#4b5563", "🐾"],
    ["rust", "Rust Waves", "common", "waves", "#7c2d12", "#c2410c", "🐾"],
    ["slate", "Slate Diamonds", "common", "diamonds", "#334155", "#475569", "◆"],
    ["moss", "Moss Plaid", "common", "plaid", "#365314", "#a3e635", "🍃"],
    ["dune", "Sand Dunes", "common", "waves", "#a16207", "#facc15", "🏜️"],
    ["navy", "Navy Grid", "common", "grid", "#172554", "#1e40af", "⚓"],
    ["clay", "Clay Stripes", "common", "stripes", "#9a3412", "#b45309", "🏺"],
    ["fog", "Fog Dots", "common", "dots", "#475569", "#cbd5e1", "🌫️"],
    ["pine", "Pine Checks", "common", "checks", "#064e3b", "#065f46", "🌲"],
    ["ember", "Ember Waves", "common", "waves", "#450a0a", "#dc2626", "🔥"],
    ["iron", "Iron Grid", "common", "grid", "#1f2937", "#6b7280", "⚙️"],
    ["berry", "Berry Dots", "common", "dots", "#500724", "#db2777", "🫐"],
    ["teal", "Teal Stripes", "common", "stripes", "#134e4a", "#0f766e", "🌊"],
    ["bloodmoon", "Blood Moon", "rare", "glow", "#1a0505", "#dc2626", "🌕"],
    ["frost", "Frost Fang", "rare", "diamonds", "#0c4a6e", "#7dd3fc", "❄️"],
    ["neon", "Neon Howl", "rare", "grid", "#0a0a0a", "#22d3ee", "🐺"],
    ["toxic", "Toxic Paw", "rare", "dots", "#052e16", "#84cc16", "☣️"],
    ["ocean", "Ocean Pack", "rare", "waves", "#082f49", "#0ea5e9", "🌊"],
    ["lava", "Lava Claw", "rare", "waves", "#1c0a00", "#f97316", "🌋"],
    ["violet", "Violet Night", "rare", "sun", "#2e1065", "#4c1d95", "🔮"],
    ["copper", "Copper Wolf", "rare", "diamonds", "#431407", "#c2410c", "🐺"],
    ["mint", "Mint Fang", "rare", "checks", "#064e3b", "#34d399", "🌿"],
    ["cobalt", "Cobalt Moon", "rare", "glow", "#020617", "#2563eb", "🌙"],
    ["phantom", "Phantom Mist", "epic", "glow", "#0b0b12", "#94a3b8", "👻", "drift"],
    ["thunder", "Thunder Pack", "epic", "sun", "#1e1b4b", "#facc15", "⚡", "flash"],
    ["cyber", "Cyber Wolf", "epic", "grid", "#020617", "#f0abfc", "🤖", "scan"],
    ["sakura", "Sakura Night", "epic", "dots", "#3b0a2a", "#f9a8d4", "🌸", "drift"],
    ["inferno", "Inferno", "epic", "glow", "#1c0500", "#f97316", "🔥", "pulse"],
    ["galaxy", "Galaxy Fang", "epic", "dots", "#0b0420", "#c4b5fd", "🌌", "drift"],
    ["aurora", "Aurora", "epic", "glow", "#022c22", "#5eead4", "🌠", "hue"],
    ["golden", "Golden Alpha", "legendary", "sun", "#78350f", "#f59e0b", "👑", "shine"],
    ["diamond", "Diamond Fang", "legendary", "diamonds", "#0e7490", "#a5f3fc", "💎", "shine"],
    ["drex", "D.R.E.X. Dragon", "legendary", "glow", "#0b0b10", "#e5e7eb", "🐉", "shine"],
    ["royal", "Royal Moon", "legendary", "glow", "#1e1b4b", "#fde68a", "🌕", "shine"],
    ["prism", "Prismatic Howl", "mythic", "sun", "#ef4444", "#3b82f6", "🌈", "rainbow"],
    ["void", "Void King", "mythic", "glow", "#000000", "#7c3aed", "🕳️", "void"],
  ].map(([id, n, r, p, a, b, e, fx]) => ({ id: "b-" + id, kind: "back", n, r, bg: P[p](a, b), e, fx: fx || "" }));
  // decks = the nine card art sets already in the game (cards/<role>-<n>.<ext>)
  const DECKS = [
    [0, "Classic Deck", "common"], [1, "Gold Trim Deck", "rare"], [3, "Blue Frame Deck", "rare"], [2, "Rainbow Edge Deck", "epic"],
    [4, "Fable Deck", "epic"], [5, "Field Notes Deck", "epic"], [6, "Wild Ink Deck", "legendary"], [7, "Arcana Deck", "legendary"], [8, "Sketchbook Deck", "mythic"],
  ].map(([i, n, r]) => ({ id: "d-" + i, kind: "deck", n, r, deck: i }));
  const ALL = [...BACKS, ...DECKS], byId = Object.fromEntries(ALL.map(s => [s.id, s]));
  const DECK_EXT = ["jpg", "png", "png", "png", "svg", "svg", "svg", "svg", "jpg"];
  const CASES = [
    { id: "wolf", n: "Wolf Case", price: 1000, col: "#64748b", e: "🐺", odds: { common: 70, rare: 22, epic: 6.5, legendary: 1.3, mythic: 0.2 } },
    { id: "moon", n: "Moon Case", price: 3000, col: "#6366f1", e: "🌙", odds: { common: 40, rare: 35, epic: 18, legendary: 6, mythic: 1 } },
    { id: "alpha", n: "Alpha Case", price: 8000, col: "#f59e0b", e: "👑", odds: { common: 0, rare: 45, epic: 35, legendary: 16, mythic: 4 } },
  ];
  function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.owned) return v; } catch (e) {} return { owned: { "b-classic": 1, "d-0": 1 }, back: "b-classic", deck: 0 }; }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function roll(caseId) {
    const c = CASES.find(x => x.id === caseId), r = Math.random() * 100; let acc = 0, rar = "common";
    for (const [k, p] of Object.entries(c.odds)) { acc += p; if (r < acc) { rar = k; break; } }
    const pool = ALL.filter(s => s.r === rar);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // a card back as HTML (used by Cases and by the game)
  const backHTML = (id, extra = "") => { const s = byId[id] || byId["b-classic"]; return `<div class="wwb fx-${s.fx || "none"} r-${s.r}" style="background:${s.bg}" ${extra}><span>${s.e}</span></div>`; };
  const deckPreview = i => `../cards/werewolf-${i}.${DECK_EXT[i]}`;
  // styles for the backs, shared by the pages that show them
  const CSS = `.wwb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;border-radius:inherit;overflow:hidden;border:2px solid #ffffff40}
  .wwb span{filter:drop-shadow(0 2px 3px #0008);position:relative;z-index:1}
  .wwb.r-rare{border-color:#60a5fa}.wwb.r-epic{border-color:#c084fc}.wwb.r-legendary{border-color:#fbbf24;box-shadow:inset 0 0 12px #fbbf2466}.wwb.r-mythic{border-color:#fb7185;box-shadow:inset 0 0 14px #fb718588}
  .wwb.fx-shine::after{content:"";position:absolute;inset:-50%;background:linear-gradient(110deg,transparent 40%,#fff8 50%,transparent 60%);animation:wwshine 2.6s infinite}
  @keyframes wwshine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}
  .wwb.fx-pulse{animation:wwpulse 1.6s infinite}@keyframes wwpulse{50%{filter:brightness(1.35)}}
  .wwb.fx-drift{animation:wwdrift 6s linear infinite;background-size:200% 200%!important}@keyframes wwdrift{to{background-position:24px 24px}}
  .wwb.fx-flash{animation:wwflash 3s infinite}@keyframes wwflash{0%,90%,100%{filter:none}93%{filter:brightness(2.2)}}
  .wwb.fx-scan::after{content:"";position:absolute;left:0;right:0;height:30%;background:linear-gradient(transparent,#f0abfc55,transparent);animation:wwscan 2s linear infinite}@keyframes wwscan{from{top:-30%}to{top:100%}}
  .wwb.fx-hue{animation:wwhue 5s linear infinite}@keyframes wwhue{to{filter:hue-rotate(360deg)}}
  .wwb.fx-rainbow{animation:wwhue 3s linear infinite}
  .wwb.fx-void span{animation:wwvoid 3s ease-in-out infinite}@keyframes wwvoid{50%{transform:scale(1.25) rotate(10deg);filter:drop-shadow(0 0 8px #a78bfa)}}`;
  function injectCSS() { if (document.getElementById("wwbcss")) return; const s = document.createElement("style"); s.id = "wwbcss"; s.textContent = CSS; document.head.appendChild(s); }
  return { RAR, BACKS, DECKS, ALL, byId, CASES, DECK_EXT, load, save, roll, backHTML, deckPreview, injectCSS };
})();
