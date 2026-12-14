"use strict";
// =====================================================================
// Werewolf X skins. Every role card has 8 art skins to collect, plus 10
// signature skins made by the characters. Skins live on your DREX account
// (Supabase: ww_skins, ww_items, ww_loadout); cases, the market, the forge,
// the casino and trades all run as server functions, so nothing here can
// make money or skins by itself. Needs wallet.js (CC) loaded first.
// =====================================================================
const WW = (() => {
  const base = (document.currentScript && document.currentScript.src) ? new URL("../", document.currentScript.src).href : "../";
  const ROLES = [["werewolf", "Werewolf"], ["alpha-wolf", "Alpha Wolf"], ["dream-wolf", "Dream Wolf"], ["minion", "Minion"], ["seer", "Seer"],
    ["aura-seer", "Aura Seer"], ["robber", "Robber"], ["witch", "Witch"], ["troublemaker", "Troublemaker"], ["villager", "Villager"]];
  const roleName = Object.fromEntries(ROLES);
  const EXT = ["jpg", "png", "png", "png", "svg", "svg", "svg", "svg", "jpg"];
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
  const MAKERS = { patrick: "Patrick", phonker: "Phonker", star: "Star", nova: "Nova", velvet: "Velvet", ghost: "Ghost", cipher: "Cipher", ember: "Ember", sable: "Sable", masterwerewolf: "Master Werewolf" };
  const SIG = [["patrick", "villager", 3], ["phonker", "troublemaker", 5], ["star", "seer", 7], ["nova", "aura-seer", 6], ["velvet", "witch", 8],
    ["ghost", "dream-wolf", 4], ["cipher", "robber", 2], ["ember", "minion", 6], ["sable", "alpha-wolf", 7], ["masterwerewolf", "werewolf", 8]];
  const SKINS = {};
  for (const [r, rn] of ROLES) for (let a = 1; a <= 8; a++) SKINS[`${r}-${a}`] = { id: `${r}-${a}`, role: r, art: a, r: ART_RAR[a], n: `${STYLE[a]} ${rn}` };
  for (const [m, r, a] of SIG) SKINS["sig-" + m] = { id: "sig-" + m, role: r, art: a, r: "signature", maker: m, n: `${MAKERS[m]}'s ${roleName[r]}` };
  const ALL = Object.values(SKINS);
  const CASES = [
    { id: "wolf", n: "Wolf Case", price: 300, col: "#64748b", e: "🐺", odds: { common: 72, rare: 20, epic: 6, legendary: 1.7, mythic: 0.3 } },
    { id: "moon", n: "Moon Case", price: 900, col: "#6366f1", e: "🌙", odds: { common: 35, rare: 40, epic: 18, legendary: 6, mythic: 1 } },
    { id: "alpha", n: "Alpha Case", price: 2500, col: "#f59e0b", e: "👑", odds: { rare: 40, epic: 38, legendary: 18, mythic: 4 } },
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
  const artURL = (role, art) => `${base}cards/${role}-${art}.${EXT[art]}`;
  const avatarURL = m => `${base}avatars/${m}.jpg`;
  // a card face with a skin; signature skins get the maker's badge
  function face(skinOrRole) {
    const s = SKINS[skinOrRole], role = s ? s.role : skinOrRole, art = s ? s.art : 0;
    return `<div class="wwf ${s ? "r-" + s.r : ""}"><img src="${artURL(role, art)}" alt="${s ? s.n : roleName[role] || ""}" loading="lazy">${s && s.maker ? `<span class="sig"><img src="${avatarURL(s.maker)}" alt=""><i>${MAKERS[s.maker]}</i></span>` : ""}</div>`;
  }
  const CSS = `.wwf{position:relative;width:100%;height:100%;border-radius:inherit;overflow:hidden;background:#000}
  .wwf>img{width:100%;height:100%;object-fit:cover;display:block}
  .wwf.r-legendary::after,.wwf.r-mythic::after,.wwf.r-signature::after{content:"";position:absolute;inset:-50%;background:linear-gradient(110deg,transparent 42%,#fff7 50%,transparent 58%);animation:wwshine 2.8s infinite;pointer-events:none}
  .wwf.r-mythic{animation:wwhue 4s linear infinite}
  @keyframes wwshine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}@keyframes wwhue{to{filter:hue-rotate(360deg)}}
  .wwf .sig{position:absolute;left:4px;right:4px;bottom:4px;display:flex;align-items:center;gap:4px;padding:2px 6px 2px 2px;border-radius:999px;background:#000b;border:1px solid #2dd4bf;z-index:1}
  .wwf .sig img{width:18%;max-width:22px;aspect-ratio:1;border-radius:50%;object-fit:cover}.wwf .sig i{font:italic 800 9px system-ui;color:#5eead4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
  function injectCSS() { if (document.getElementById("wwfcss")) return; const st = document.createElement("style"); st.id = "wwfcss"; st.textContent = CSS; document.head.appendChild(st); }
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
    return { items: it.data || [], loadout: Object.fromEntries((lo.data || []).map(r => [r.role, r.skin_id])), me: u };
  }
  return { ROLES, roleName, RAR, SKINS, ALL, CASES, RECIPES, MAKERS, artURL, avatarURL, face, injectCSS, rpc, mine, sb, clean, base };
})();
