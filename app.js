"use strict";
// =====================================================================
// DREX — Instagram-style site for DREX sim racing + Werewolf bots
// Everything a visitor does (likes, comments, messages, uploads) is
// stored in their own browser. Bot activity is scripted, not real people.
// =====================================================================

// ===== reels: add new ones here (newest first); files live in videos/<id>.mp4 and videos/<id>.jpg =====
const REELS = [
  { id:"dig_to_500m",           title:"Dig to the Vault",   desc:"Can you dig 500m down? Every layer pays more, and the Vault waits at the bottom. Free on Roblox. Code DIG #roblox #digtothevault", ago:2 },
  { id:"dig_dynamite",          title:"Use Dynamite",       desc:"Pickaxe too slow? Dynamite blows a whole hole full of ore. Dig to the Vault on Roblox. #roblox #digtothevault", ago:3 },
  { id:"dig_ore_values",        title:"Ore Values",         desc:"Coal is worth 5 gold. Vaultium is worth 5,000. Which ore are you digging for? #roblox #digtothevault", ago:5 },
  { id:"vaultbreakers_trailer", title:"Vaultbreakers",      desc:"Break into the vault. Grab the gold. Get out alive. Free on Roblox. #roblox #vaultbreakers", ago:9 },
  { id:"m4_highway_weave", title:"M4 Highway Weave",  desc:"Green M4 splitting the highway pack, points stacking up fast.", ago:1 },
  { id:"civic_cutup",      title:"Civic Cut Up",      desc:"Little red Civic diving through traffic on the expressway.", ago:4 },
  { id:"blue_gap_hunt",    title:"Gap Hunt",          desc:"Hunting every gap at 230+ km/h, close calls on both sides.", ago:7 },
  { id:"m4_cutup",         title:"M4 Cut Up",         desc:"Over 300 km/h through the city traffic in the M4.", ago:12 },
  { id:"supra_weave",      title:"Supra Weave",       desc:"Red Supra slicing left and right down the highway.", ago:16 },
  { id:"bmw1m_split",      title:"1M Split",          desc:"Threading the 1M between cars at 240+ km/h.", ago:24 },
  { id:"supra_cutup",      title:"Supra Cut Up",      desc:"Lane to lane through the afternoon pack.", ago:28 },
  { id:"supra_traffic",    title:"Supra Traffic Run", desc:"Flat out in 8th, cutting past everything on the road.", ago:36 },
  { id:"blue_night_run",   title:"Dusk Run",          desc:"Weaving through the evening rush, no lifting.", ago:42 },
  { id:"m4_tunnel_run",    title:"M4 Tunnel Run",     desc:"Into the tunnel and through the traffic in the M4.", ago:48 },
];
REELS.forEach(r => { r.kind = "reel"; r.src = `videos/${r.id}.mp4`; r.poster = `videos/${r.id}.jpg`; });

// ===== YouTube videos from the original obsa.wuaze.com site =====
const YT = [
  { yt:"55tL0SFBItU", title:"DREX on YouTube", desc:"Promo from the channel. Go show some love 📺", ago:30 },
  { yt:"ojpXmydhgmw", title:"DREX on YouTube", desc:"Another one from the channel.", ago:60 },
  { yt:"WqFnbLN9cvI", title:"American Truck Sim · Episode 3", desc:"Episode 3 of the trucking series 🚛", ago:120 },
  { yt:"OIZmByA8gVw", title:"American Truck Sim · Episode 4", desc:"Episode 4. The road goes on.", ago:150 },
  { yt:"1wZ82X4vBGA", title:"American Truck Sim · Episode 5", desc:"Episode 5 is up 🚛", ago:190 },
  { yt:"YzjSb4H_gHM", title:"American Truck Sim · Episode 6", desc:"Episode 6. Long haul.", ago:230 },
];
YT.forEach(y => { y.kind = "yt"; y.id = "yt-" + y.yt; y.poster = `https://i.ytimg.com/vi/${y.yt}/hqdefault.jpg`; });

// ===== bots: the commentator characters from the DREX Werewolf game (obsa.wuaze.com/werewolf) =====
const BOTS = [
  { h:"masterwerewolf", n:"Master Werewolf", role:"werewolf",     roleName:"Werewolf",     site:"howl-daily" },
  { h:"patrick",        n:"Patrick",         role:"villager",     roleName:"Villager",     site:"gapfinder" },
  { h:"phonker",        n:"Phonker",         role:"troublemaker", roleName:"Troublemaker", site:"phonk-fm" },
  { h:"star",           n:"Star",            role:"seer",         roleName:"Seer",         site:"howl-daily" },
  { h:"nova",           n:"Nova",            role:"aura-seer",    roleName:"Aura Seer",    site:"combo-exchange" },
  { h:"velvet",         n:"Velvet",          role:"witch",        roleName:"Witch",        site:"fullsend" },
  { h:"ghost",          n:"Ghost",           role:"dream-wolf",   roleName:"Dream Wolf",   site:"lane-ministry" },
  { h:"cipher",         n:"Cipher",          role:"robber",       roleName:"Robber",       site:"combo-exchange" },
  { h:"ember",          n:"Ember",           role:"alpha-wolf",   roleName:"Alpha Wolf",   site:"gapfinder" },
  { h:"sable",          n:"Sable",           role:"minion",       roleName:"Minion",       site:"fullsend" },
  { h:"drexhq",         n:"DREX",            role:"werewolf",     roleName:"Site updates", site:"index" },
];
const botBy = h => BOTS.find(b => b.h === h);
// The Instagram side of DREX shows real people only. The bots still live in the Werewolf game,
// the DrexNet sites (news etc.) and the in-world phone. Put bots in this list to bring them back to the app.
const IG_BOTS = [botBy("patrick"), botBy("nova")];   // two characters post on the Home feed
const igBot = h => IG_BOTS.find(b => b.h === h);

const LINES = [
  "that gap at the start 😮", "clean. no contact. respect 🏁", "how is this not a crash", "smoothest lane change I've seen today",
  "the speed 🚀🚀", "bro is threading needles", "zero brakes, all vibes", "combo king fr", "send it 💯", "replay value 10/10",
  "the werewolf approves 🐺", "I'd have hit that van tbh", "certified No Hesi moment", "cleaner than my driving test",
  "frame perfect", "ok this goes hard 🔥", "teach me the way", "this is why I watch reels", "sound ON for this one",
  "traffic said move 😂", "late gap, perfect line", "no crashes. suspicious 👀", "where's the brake pedal",
  "the merge at the end 🤌", "saving this for later", "patrick couldn't do this", "phonker could never",
];
const YT_LINES = ["subbed 📺", "episode 7 when", "the trucking arc is elite 🚛", "watched the whole thing", "this channel is underrated", "more of these pls"];
const RESULT_LINES = ["I KNEW it 😤", "rigged.", "rematch tonight?", "never trusting you again", "the vote was clean 🗳️", "😂😂😂", "wolves too strong", "GG", "I was framed 🐺"];
const UP_LINES = ["first 🔥", "W post", "this is fire", "ok main character", "love this 💯", "😮😮", "frame this", "the vibes 👌", "drop more"];
const REPLIES = ["facts 💯", "agreed 🔥", "real ones know", "😂😂", "this ^", "say it louder", "🐺🐺🐺", "no cap"];
const STORY_LINES = ["Clean runs only tonight 🏁", "Who's got the fastest weave?", "New reel just dropped 👀", "The werewolf is watching 🐺",
  "No crashes. No excuses.", "Sound on for this one 🔊", "Late-night traffic hits different", "Gap. Gap. Gap. 🔥"];

// ===== deterministic random, so every visitor sees the same scripted activity =====
function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function pickN(arr, n, r) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
const rand = a => a[Math.floor(Math.random() * a.length)];
const NOW = Date.now();
// ===== things that change over time =====
const LAUNCH = new Date(2026, 11, 5).getTime();               // the day DREX went live
const daysLive = () => Math.max(0, (Date.now() - LAUNCH) / 86400000);
const today = () => new Date().toDateString();
// a number that grows a little every day, the same for every visitor
function grow(seed, base, perDay) {
  const d = daysLive(), r = rng(seed)();
  return Math.floor(base + d * perDay * (0.7 + 0.6 * r) + rng(seed + Math.floor(d))() * perDay);
}
function timeOfDay(h = new Date().getHours()) { return h < 5 ? "night" : h < 7 ? "dawn" : h < 17 ? "day" : h < 19 ? "dusk" : "night"; }
function moonPhase(t = Date.now()) { const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14); return (((t - ref) / 86400000) % syn + syn) % syn / syn; }
const isFullMoon = () => { const p = moonPhase(); return p > 0.46 && p < 0.54; };
function seedEngagement(post, lines, pool = IG_BOTS, minL = 1, maxL = 3, minC = 0, maxC = 1) {
  if (!IG_BOTS.length) { post.botLikes = []; post.botComments = []; return; }
  const r = rng(post.id);
  // bots only react to roughly one post in every 2–3
  if (r() > 0.4) { post.botLikes = []; post.botComments = []; return; }
  post.botLikes = pickN(pool, minL + Math.floor(r() * (maxL - minL + 1)), r);
  const n = minC + Math.floor(r() * (maxC - minC + 1)), who = pickN(pool, n, r), said = pickN(lines, n, r);
  post.botComments = who.map((b, i) => ({ id:"b" + i, bot:b, text:said[i % said.length], t: NOW - (post.ago * 60 - (i + 1) * 9) * 60000, likes: Math.floor(r() * 5) }));
}
REELS.forEach(p => seedEngagement(p, LINES));
// ===== photo posts on the DREX profile: swipeable pictures; files live in pics/ =====
const PHOTOS = [
  { id:"pic-dig", title:"Dig to the Vault", desc:"My new Roblox game is out! Dig 500m down and break the golden Vault. Codes: DIG, VAULT, RELEASE #roblox #digtothevault", ago:2,
    slides:["pics/dig-icon.jpg", "pics/dig-thumb.jpg"] },
  { id:"pic-dig-shop", title:"Dig to the Vault shop", desc:"The game passes: VIP, Auto Sell, Fast Dig, Huge Backpack and Extra Drone. Swipe to see them all. #roblox #digtothevault", ago:3,
    slides:["pics/dig-vip.jpg", "pics/dig-autosell.jpg", "pics/dig-fastdig.jpg", "pics/dig-backpack.jpg", "pics/dig-drone.jpg"] },
  { id:"pic-vaultbreakers", title:"Vaultbreakers", desc:"Vaultbreakers on Roblox: dungeons, loot and extraction. Squad up or go solo. #roblox #vaultbreakers", ago:10,
    slides:["pics/vb-thumb.jpg", "pics/vb-1.jpg", "pics/vb-2.jpg", "pics/vb-3.jpg", "pics/vb-4.jpg"] },
];
PHOTOS.forEach(p => { p.kind = "card"; p.img = p.slides[0]; seedEngagement(p, LINES); });
YT.forEach(p => seedEngagement(p, YT_LINES));

// ===== each bot's uploads: their own role card in every style from the game =====
const SKINS = [["0.webp","Original"],["1.webp","Gold frame"],["2.webp","Rainbow sparkle"],["3.webp","Cool gradient"],
  ["4.webp","Cinderwood Folio"],["5.webp","Moonveil Atlas"],["6.webp","Midnight Riot"],["7.webp","The Veiled Archive"],["8.webp","Hand-lettered remix"]];
const CARD_CAPS = ["new card just dropped 🃏", "the {s} edition hits different", "rate this {s} skin 1-10", "my card, my rules",
  "{s} version. thoughts?", "pulled this one tonight 👀", "who else got {s}?", "best skin in the deck", "framing this one"];
const CARD_LINES = ["this skin is clean 🔥", "{r} on top", "trade you for mine", "the {s} one is the best", "I always get dealt this 😭",
  "suspicious card… 👀", "ok the art goes hard", "need this skin", "night 1 vibes 🌙", "you're definitely lying about this card"];
const fill = (t, b, sk) => t.replace("{s}", sk).replace("{r}", b.roleName);
const CARDS = [];
BOTS.forEach(b => {
  const r = rng("cards-" + b.h);
  b.posts = SKINS.map(([f, sk], i) => {
    const others = BOTS.filter(x => x !== b);
    const n = Math.floor(r() * 3), who = pickN(others, n, r);
    const post = { id:`card-${b.h}-${i}`, kind:"card", owner:b, img:`cards/${b.role}-${f}`, title:`${b.roleName} · ${sk}`,
      desc: fill(CARD_CAPS[Math.floor(r() * CARD_CAPS.length)], b, sk), ago: 3 + i * 17 + Math.floor(r() * 12),
      botLikes: r() < 0.4 ? pickN(others, 1 + Math.floor(r() * 2), r) : [] };
    post.botComments = who.map((x, k) => ({ id:"b" + k, bot:x, text:fill(CARD_LINES[Math.floor(r() * CARD_LINES.length)], b, sk),
      t: NOW - (post.ago * 60 - (k + 1) * 11) * 60000, likes: Math.floor(r() * 4) }));
    CARDS.push(post); return post;
  }).reverse();
});

// carousel posts for the home feed: three of each bot's skins in one swipeable post
function rand2(r, a) { return a[Math.floor(r() * a.length)]; }
const CAROUSELS = BOTS.map(b => {
  const r = rng("caro-" + b.h), pick = pickN(SKINS, 3, r);
  const p = { id:`caro-${b.h}`, kind:"card", owner:b, slides: pick.map(([f]) => `cards/${b.role}-${f}`), title:`${b.roleName} skins`,
    desc: rand2(r, ["dumping my favourite {r} skins 🃏", "which one is best? 1, 2 or 3 👇", "{r} card collection update", "swipe → for the best one"]).replace("{r}", b.roleName),
    ago: 1 + Math.floor(r() * 20) };
  p.img = p.slides[0];
  seedEngagement(p, CARD_LINES.map(l => fill(l, b, "gold")), BOTS.filter(x => x !== b));
  b.posts.unshift(p); return p;
});

// ===== Werewolf round recaps, posted by the bots =====
const RESULTS = [
  { by:"masterwerewolf", win:"wolf", t:"Werewolves win", d:"Patrick the Villager got voted out. Nobody ever suspected the wolf at the head of the table. 🐺", cards:["werewolf","villager"], ago:5 },
  { by:"star",  win:"vill", t:"Village wins", d:"The Seer peeked night one and called it. Ember the Alpha Wolf voted out 4–1. 🔮", cards:["seer","alpha-wolf"], ago:27 },
  { by:"phonker", win:"vill", t:"Chaos round", d:"Troublemaker swapped Velvet and Ghost. Nobody knew what they were. Village still won somehow. 🃏", cards:["troublemaker","witch","dream-wolf"], ago:44 },
  { by:"velvet", win:"vill", t:"Village wins", d:"The Witch slid the wolf card onto Cipher. Cipher got voted out and still doesn't know how. 🧪", cards:["witch","robber"], ago:70 },
  { by:"sable", win:"wolf", t:"Werewolves win", d:"The Minion took the vote for the team. Worth it. Long live the pack. 🐺", cards:["minion","werewolf"], ago:96 },
  { by:"ghost", win:"wolf", t:"Dream Wolf wins", d:"Slept through the whole night. Woke up. Won. 💤", cards:["dream-wolf"], ago:130 },
  { by:"nova",  win:"vill", t:"Village wins", d:"Aura Seer saw who moved a card at night. Robber exposed. Easy. ✨", cards:["aura-seer","robber"], ago:160 },
];
RESULTS.forEach((x, i) => {
  x.kind = "result"; x.id = "result-" + i; x.owner = botBy(x.by); x.title = x.t; x.desc = x.d;
  seedEngagement(x, RESULT_LINES, BOTS.filter(b => b !== x.owner));
});

// ===== your own uploads (kept in this browser with IndexedDB) =====
const UPLOADS = [];
const POSTS = new Map();
function indexPosts() {
  POSTS.clear();
  [...REELS, ...PHOTOS, ...(IG_BOTS.length ? [...CARDS, ...CAROUSELS, ...RESULTS] : []), ...YT, ...UPLOADS, ...CLOUD, ...(window.INFO || [])].forEach(x => POSTS.set(x.id, x));
}
indexPosts();

// ===== icons =====
const CARO_ICON = '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="14" height="14" rx="2"/><path d="M3 17V5a2 2 0 0 1 2-2h12"/></svg>';
const I = {
  heart:'<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  comment:'<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  send:'<svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
  save:'<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  play:'<svg viewBox="0 0 24 24" width="34" height="34" style="fill:#fff;stroke:none"><path d="M7 4l13 8-13 8z"/></svg>',
  on:'<svg viewBox="0 0 24 24" width="16" height="16"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
  off:'<svg viewBox="0 0 24 24" width="16" height="16"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M23 9l-6 6"/><path d="M17 9l6 6"/></svg>',
  music:'<svg viewBox="0 0 24 24" width="13" height="13"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  reel:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10 12v5l4-2.5z" style="fill:#fff"/></svg>',
};

// ===== storage (this browser only) =====
function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
const state = {
  liked: new Set(load("drex-liked", [])), saved: new Set(load("drex-saved", [])), comments: load("drex-comments", {}),
  name: load("drex-name", ""), following: load("drex-following", false), seenStories: new Set(load("drex-stories", [])),
  live: load("drex-live", {}), activity: load("drex-activity", []), clikes: new Set(load("drex-clikes", [])),
  dms: load("drex-dms", {}), dmUnread: new Set(load("drex-dmunread", [])), botFollows: new Set(load("drex-botfollows", [])),
  me: Object.assign({ name:"DREX", handle:"drex", bio:"Sim racing · Assetto Corsa · No Hesi\nClean, fast traffic weaves. 🏁", pic:"" }, load("drex-me", {})),
  muted: true,
};
if (!IG_BOTS.length) {
  state.activity = state.activity.filter(a => !botBy(a.h)); state.dmUnread = new Set([...state.dmUnread].filter(h => !botBy(h)));
  state.botFollows = new Set(); for (const id in state.live) state.live[id] = state.live[id].filter(c => igBot(c.h));
}
function persist() {
  state.activity = state.activity.slice(0, 80);
  for (const h in state.dms) state.dms[h] = state.dms[h].slice(-80);
  store("drex-liked", [...state.liked]); store("drex-saved", [...state.saved]); store("drex-comments", state.comments);
  store("drex-name", state.name); store("drex-following", state.following); store("drex-stories", [...state.seenStories]);
  store("drex-live", state.live); store("drex-activity", state.activity); store("drex-clikes", [...state.clikes]);
  store("drex-me", state.me);
  store("drex-dms", state.dms); store("drex-dmunread", [...state.dmUnread]); store("drex-botfollows", [...state.botFollows]);
}

// ===== helpers =====
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const initials = n => (n.trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2) || "?").toUpperCase();
const botAv = b => `<span class="avatar pic" data-bot="${b.h}" style="background-image:url(avatars/${b.h}.jpg)"></span>`;
const botName = b => `<span data-bot="${b.h}">${esc(b.h)}</span><span class="bot">bot</span>`;
const meAv = (cls = "avatar") => state.me.pic ? `<span class="${cls} pic" style="background-image:url(${state.me.pic})"></span>` : `<span class="${cls}">${esc(initials(state.me.name))}</span>`;
const meName = () => esc(state.me.handle);
const VERIFIED = '<svg class="vbadge" viewBox="0 0 24 24"><path d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.6-1.3 3.2 1.3 3.2-3 1.6-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.6 1.3-3.2L2.1 9.9l3-1.6.9-3.3 3.4.4z" fill="#0095f6" stroke="none"/><path d="M8 12.5l2.5 2.5L16 9.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const short = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(".0", "") + "M" : n >= 1e4 ? Math.round(n / 1e3) + "K" : n >= 1e3 ? (n / 1e3).toFixed(1).replace(".0", "") + "K" : String(n);
const reelById = id => REELS.find(r => r.id === id);
const postById = id => POSTS.get(id);
const thumbOf = p => p.kind === "cloud" ? (p.poster || "icons/icon-192.png") : p.kind === "card" ? (p.slides ? p.slides[0] : p.img) : p.kind === "result" ? `cards/${p.cards[0]}-0.webp` : p.poster;
function ago(t) { const s = Math.max(0, Math.floor((Date.now() - t) / 1000));
  if (s < 60) return "now"; if (s < 3600) return Math.floor(s / 60) + "m"; if (s < 86400) return Math.floor(s / 3600) + "h";
  if (s < 604800) return Math.floor(s / 86400) + "d"; return Math.floor(s / 604800) + "w"; }
function shortAgo(h) { if (h < 1) return "now"; if (h < 24) return h + "h"; if (h < 168) return Math.floor(h / 24) + "d"; return Math.floor(h / 168) + "w"; }
function longAgo(h) { if (h < 1) return "just now"; return h < 24 ? `${h} hour${h === 1 ? "" : "s"} ago` : `${Math.floor(h / 24)} day${h < 48 ? "" : "s"} ago`; }
// #hashtags in captions: tap one to search for it
const tagify = h => h.replace(/(^|\s)#([A-Za-z0-9_]{2,30})/g, '$1<a class="htag" data-tag="$2">#$2</a>');
addEventListener("click", e => {
  const t = e.target.closest && e.target.closest(".htag"); if (!t) return;
  e.preventDefault(); e.stopPropagation();
  show("explore"); const q = $("#q"); q.value = "#" + t.dataset.tag; search(q.value);
}, true);
function toast(html, onClick) {
  const t = $("#toast"); t.innerHTML = html; t.classList.add("show"); t.onclick = onClick || null;
  t.style.pointerEvents = onClick ? "auto" : "none";
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3000);
}
const isOpen = id => $("#" + id).classList.contains("open");

function allComments(id) {
  const p = postById(id); if (!p) return [];
  if (p.kind === "cloud") return p.comments || [];
  const live = (state.live[id] || []).map(c => ({ ...c, bot: igBot(c.h) })).filter(c => c.bot);
  const mine = (state.comments[id] || []).map(c => ({ ...c, mine: true }));
  return [...p.botComments, ...live, ...mine].sort((a, b) => a.t - b.t);
}
const likeCount = id => { const p = postById(id); if (p && p.kind === "cloud") return p.likeN; return p ? p.botLikes.length + (state.liked.has(id) ? 1 : 0) : 0; };

// =====================================================================
// HOME
// =====================================================================
function buildStories() {
  const box = $("#stories");
  const mine = Cloud.myStory(), real = Cloud.stories.filter(g => !Cloud.user || g.user.id !== Cloud.user.id);
  box.innerHTML = `<button class="story mine" id="myStory"><div class="ring ${mine ? "" : "none"}">${meAv()}<i class="plus">+</i></div><span>Your story</span></button>` +
    real.map(g => `<button class="story ${g.seen ? "seen" : ""}" data-uid="${g.user.id}"><div class="ring">${userAv(g.user)}</div><span>${esc(g.user.username)}</span></button>`).join("") +
    [...IG_BOTS].sort((a, b) => state.seenStories.has(a.h) - state.seenStories.has(b.h)).map(b =>
      `<button class="story ${state.seenStories.has(b.h) ? "seen" : ""}" data-h="${b.h}"><div class="ring"><span class="avatar pic" style="background-image:url(avatars/${b.h}.jpg)"></span></div><span>${esc(b.h)}</span></button>`).join("");
  $$(".story[data-h]", box).forEach(s => s.addEventListener("click", () => openStory(s.dataset.h)));
  $$(".story[data-uid]", box).forEach(s => s.addEventListener("click", () => Cloud.openStories(s.dataset.uid)));
  $("#myStory").addEventListener("click", e => {
    if (!Cloud.user) return Cloud.sb ? Cloud.openAuth("login") : openUpload();
    if (mine && !e.target.closest(".plus")) Cloud.openStories(Cloud.user.id); else Cloud.pickStory();
  });
}
function burst(el) { const b = $(".burst", el); if (!b) return; b.classList.remove("show"); void b.offsetWidth; b.classList.add("show"); }

function mediaHTML(p) {
  if (p.slides) return `<div class="media card caro"><div class="track">${p.slides.map(s => `<img src="${s}" alt="" loading="lazy">`).join("")}</div>
      <span class="count">1/${p.slides.length}</span><div class="burst">${I.heart}</div></div>`;
  switch (p.kind) {
    case "card": return `<div class="media card"><img src="${p.img}" alt="${esc(p.title)}" loading="lazy"><div class="burst">${I.heart}</div></div>`;
    case "result": return `<div class="media result ${p.win}"><span class="rk">Werewolf · round recap</span><span class="rt">${esc(p.t)}</span>
        <span class="rd">${esc(p.d)}</span><span class="rcards">${p.cards.map(c => `<img src="cards/${c}-0.webp" alt="">`).join("")}</span><div class="burst">${I.heart}</div></div>`;
    case "info": return `<div class="media result info"><span class="rk">How DREX was made · ${p.n}/${BUILD.length}</span><span class="rt">${esc(p.t)}</span><span class="rd">${esc(p.d)}</span><div class="burst">${I.heart}</div></div>`;
    case "yt": return `<div class="media yt" data-yt="${p.yt}"><img src="${p.poster}" alt="${esc(p.title)}" loading="lazy">
        <span class="ytplay">${I.play}</span><div class="burst">${I.heart}</div></div>`;
    case "cloud":
    case "upload": return `<div class="media up">${p.video ? `<video src="${p.src}" muted playsinline loop preload="metadata"></video>` : `<img src="${p.src}" alt="">`}<div class="burst">${I.heart}</div></div>`;
    default: return `<div class="media"><video src="${p.src}" poster="${p.poster}" muted playsinline loop preload="none"></video>
        <button class="snd" aria-label="Sound">${state.muted ? I.off : I.on}</button><div class="burst">${I.heart}</div></div>`;
  }
}
const postAge = p => p.kind === "upload" || p.kind === "cloud" ? Math.floor((Date.now() - p.t) / 3600000) : p.ago;
function makePostBase(p) {
  const bot = p.owner;
  const el = document.createElement("article");
  el.className = "post"; el.dataset.id = p.id;
  const sub = { info:"About this site", card:"", result:"Werewolf · Cove City", yt:"YouTube", upload:"", reel:`${I.music} ${meName()} · Original audio` }[p.kind];
  const ring = bot && !state.seenStories.has(bot.h);
  const who = bot ? `<span class="pav-sm ${ring ? "ring" : ""}">${botAv(bot)}</span>` : `<span class="pav-sm">${meAv()}</span>`;
  const nameLine = bot ? botName(bot) : `<span>${meName()}</span>${VERIFIED}`;
  const follow = bot && !state.botFollows.has(bot.h) ? `<span class="sep">•</span><button class="flw" data-follow="${bot.h}">Follow</button>` : "";
  const capText = p.kind === "reel" || p.kind === "yt" ? `${p.title} · ${p.desc}` : (p.desc || "");
  el.innerHTML = `
    <div class="phd">${who}<div class="hdtx"><div class="hdn"><b>${nameLine}</b><span class="sep">•</span><span class="tm">${shortAgo(postAge(p))}</span>${follow}</div>${sub ? `<div class="sub">${sub}</div>` : ""}</div><button class="dots" aria-label="More">⋯</button></div>
    ${mediaHTML(p)}
    ${p.slides ? `<div class="cdots">${p.slides.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}
    <div class="pacts">
      <button class="like" aria-label="Like">${I.heart}<span class="n"></span></button>
      <button class="cmt" aria-label="Comment">${I.comment}<span class="n"></span></button>
      <button class="share" aria-label="Share">${I.send}<span class="n"></span></button>
      <button class="save" aria-label="Save">${I.save}</button>
    </div>
    <div class="likes"></div>
    ${capText ? `<div class="pcap clamp"><b>${bot ? botName(bot) : meName()}</b> <span class="ct">${tagify(esc(capText))}</span><button class="more">more</button></div>` : ""}
    <button class="viewall"></button>
    <div class="previews"></div>
    <div class="when">${longAgo(postAge(p))}</div>`;
  const m = $(".media", el);
  if (p.slides) {
    const tr = $(".track", m);
    tr.addEventListener("scroll", () => { const i = Math.round(tr.scrollLeft / tr.clientWidth);
      $(".count", m).textContent = `${i + 1}/${p.slides.length}`; $$(".cdots i", el).forEach((d, k) => d.classList.toggle("on", k === i)); }, { passive: true });
  }
  let last = 0, timer;
  m.addEventListener("click", e => {
    if (e.target.closest(".snd")) return;
    const now = Date.now();
    if (now - last < 300) { clearTimeout(timer); last = 0; setLike(p.id, true); burst(el); return; }
    last = now;
    timer = setTimeout(() => {
      if (p.kind === "reel") openReel(p.id);
      else if (p.kind === "yt" && !$("iframe", m)) {
        m.insertAdjacentHTML("afterbegin", `<iframe src="https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(p.title)}"></iframe>`);
        $("img", m).remove(); $(".ytplay", m).remove();
      } else if (p.kind === "upload" && p.video) { const v = $("video", m); v.paused ? v.play().catch(() => {}) : v.pause(); }
    }, 300);
  });
  if (p.kind === "reel") { $(".snd", el).addEventListener("click", () => setMuted(!state.muted)); feedIO.observe(m); }
  if (p.kind === "upload" && p.video) feedIO.observe(m);
  $(".like", el).addEventListener("click", () => { const b = $(".like", el); setLike(p.id, !state.liked.has(p.id)); b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 300); });
  $(".save", el).addEventListener("click", () => toggleSave(p.id));
  $(".cmt", el).addEventListener("click", () => openComments(p.id));
  $(".viewall", el).addEventListener("click", () => openComments(p.id));
  $(".share", el).addEventListener("click", () => share(p));
  const more = $(".more", el);
  if (more) more.addEventListener("click", () => $(".pcap", el).classList.remove("clamp"));
  const fb = $(".flw", el); if (fb) fb.addEventListener("click", e => { e.stopPropagation(); followBot(fb.dataset.follow, true); });
  $(".dots", el).addEventListener("click", () => postMenu(p));
  return el;
}
function makePost(p) { return p.kind === "cloud" ? makeCloudPost(p) : makePostBase(p); }
function makeCloudPost(p) {
  const fake = Object.assign({}, p, { kind: "upload" });
  POSTS.set(p.id, p);
  const el = makePostBase(fake);
  el.dataset.id = p.id;
  const u = p.user;
  $(".phd .pav-sm", el).innerHTML = userAv(u);
  $(".hdn b", el).innerHTML = `<span data-user="${u.id}">${esc(u.username)}</span>${u.admin ? VERIFIED : ""}`;
  const cap = $(".pcap b", el); if (cap) cap.innerHTML = `<span data-user="${u.id}">${esc(u.username)}</span>`;
  if (p.hidden) el.insertAdjacentHTML("afterbegin", `<div class="hiddenbar">Hidden by admin</div>`);
  const dots = $(".dots", el), nd = dots.cloneNode(true); dots.replaceWith(nd); nd.addEventListener("click", () => openMenu(Cloud.postMenuItems(p)));
  const lk = $(".like", el), nl = lk.cloneNode(true); lk.replaceWith(nl);
  nl.addEventListener("click", () => { Cloud.like(p, !p.iLike); nl.classList.add("pop"); setTimeout(() => nl.classList.remove("pop"), 300); });
  const m = $(".media", el), nm = m.cloneNode(true); m.replaceWith(nm);
  let last = 0; nm.addEventListener("click", () => { const now = Date.now(); if (now - last < 300) { if (!p.iLike) Cloud.like(p, true); burst(el); last = 0; return; } last = now;
    const v = $("video", nm); if (v) setTimeout(() => { if (last) v.paused ? v.play().catch(() => {}) : v.pause(); }, 300); });
  if (p.video) feedIO.observe(nm);
  return el;
}
// the home feed is only what real people post; the DREX videos live on the owner's profile
const isOwnerMe = () => typeof Cloud !== "undefined" && Cloud.me && Cloud.me.is_admin;
// how DREX was made, in order; posted by the DREX account on the Home feed
const BUILD = [
  ["Part 1 · The idea", "DREX started as a plain HTML page on free hosting to show clean Assetto Corsa traffic weaves."],
  ["Part 2 · Reels", "The site became an Instagram-style app: a scrolling Shorts feed, likes, saves and comments."],
  ["Part 3 · GitHub Pages", "Moved to GitHub Pages so updates can be pushed from a phone in minutes."],
  ["Part 4 · Real accounts", "Supabase added sign-ups, shared posts, follows, messages and stories between real people."],
  ["Part 5 · The phone", "DREX turned into a game-style smartphone with apps: Messages, Contacts, Camera, calls and Settings."],
  ["Part 6 · Werewolf", "The Pure Deception werewolf game came in, first solo, then online with room codes."],
  ["Part 7 · Games", "An arcade of solo and 2-player games with online leaderboards."],
  ["Part 8 · DrexNet", "A fake in-world internet: news, radio, a shop and sites made by the game's characters."],
  ["Part 9 · Skins and cases", "Werewolf X got 700+ card skins, cases, a market, a forge and trades, all run on the server."],
  ["Part 10 · Sharp cards", "Every card was redrawn at 4x size, with animated Legendary and Mythic skins."],
  ["Part 11 · Missions", "Daily missions and achievements that pay CC for playing games, including beating Drex's best."],
  ["Part 12 · Casino", "DrexNet's car sites became casino games: Plinko, Blackjack and Roulette, using pretend CC."],
];
var INFO = BUILD.map(([t, d], i) => ({ id: "info-" + i, kind: "info", owner: botBy("drexhq"), t, d, title: t, desc: d, n: i + 1, ago: (BUILD.length - i) * 30, botLikes: [], botComments: [] }));
INFO.forEach(x => POSTS.set(x.id, x));
function feedOrder() {
  // real people's Home posts first, newest first; the two characters' posts and the DREX build story mixed in
  const ppl = CLOUD.filter(x => (!x.hidden || x.mine) && x.home !== false);
  const bots = [...CAROUSELS, ...RESULTS].filter(x => IG_BOTS.includes(x.owner)), info = [...INFO], out = [];   // the build story reads in order, Part 1 first
  let b = 0, k = 0;
  ppl.forEach((p, i) => { out.push(p); if (i % 2 === 1 && b < bots.length) out.push(bots[b++]); });
  while (b < bots.length || k < info.length) { if (k < info.length) out.push(info[k++]); if (b < bots.length) out.push(bots[b++]); }
  return out;
}
function buildFeed() {
  const feed = $("#feed"); feed.innerHTML = "";
  const list = feedOrder();
  list.forEach(x => feed.appendChild(makePost(x)));
  if (!list.some(x => x.kind === "cloud")) feed.insertAdjacentHTML("beforeend", `<div class="caught"><b>${typeof Cloud !== "undefined" && Cloud.user ? "No posts yet" : "Log in to see posts"}</b><span>${typeof Cloud !== "undefined" && Cloud.user ? "When people on DREX post, it shows up here. Tap + to post something." : "Everyone on DREX can post here once they're logged in."}</span></div>`);
  else feed.insertAdjacentHTML("beforeend", `<div class="caught"><div class="ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><b>You're all caught up</b></div>`);
  refreshPosts();
}
function suggestedBlock() {
  const d = document.createElement("div"); d.className = "suggest";
  const hidden = load("drex-sugx", []);
  const list = IG_BOTS.filter(b => !state.botFollows.has(b.h) && !hidden.includes(b.h));
  if (!list.length) return d;
  d.innerHTML = `<div class="sg-h"><b>Suggested for you</b><button>See all</button></div><div class="sg-row">${list.map((b, i) => {
    const mut = IG_BOTS.filter(x => x !== b)[(i * 3 + 1) % (IG_BOTS.length - 1)] || b;
    return `<div class="sg" data-h="${b.h}"><button class="x" aria-label="Dismiss">&times;</button><span class="sgav">${botAv(b)}</span><b>${esc(b.h)}<span class="bot">bot</span></b><span class="sub">Followed by ${esc(mut.h)}</span><button class="primary sgf">Follow</button></div>`; }).join("")}</div>`;
  $(".sg-h button", d).addEventListener("click", () => show("explore"));
  $$(".sg", d).forEach(c => {
    $(".sgf", c).addEventListener("click", () => followBot(c.dataset.h, !state.botFollows.has(c.dataset.h)));
    $(".x", c).addEventListener("click", () => { store("drex-sugx", [...load("drex-sugx", []), c.dataset.h]); c.remove(); });
  });
  return d;
}
function followBot(h, on) {
  on ? state.botFollows.add(h) : state.botFollows.delete(h); persist();
  $$(`.flw[data-follow="${h}"]`).forEach(b => { const s = b.previousElementSibling; if (s && s.classList.contains("sep")) s.remove(); b.remove(); });
  $$(`.sg[data-h="${h}"] .sgf`).forEach(b => { b.textContent = on ? "Following" : "Follow"; b.classList.toggle("primary", !on); });
  if (bpBot && bpBot.h === h) updateBotFollow();
  if (on) { toast(`Following ${esc(h)}`); setTimeout(() => receiveDM(h, rand(["thanks for the follow 🙏", "followed back ✅", "welcome to the pack 🐺"])), 4000); }
  refresh();
}
function postMenu(p) {
  const items = [];
  if (p.kind === "upload") items.push(["Delete", "red", () => { if (confirm("Delete this post from this device?")) deleteUpload(p.id); }]);
  if (p.owner) items.push([state.botFollows.has(p.owner.h) ? "Unfollow" : "Follow", state.botFollows.has(p.owner.h) ? "red" : "", () => followBot(p.owner.h, !state.botFollows.has(p.owner.h))]);
  items.push([state.saved.has(p.id) ? "Remove from saved" : "Save", "", () => toggleSave(p.id)]);
  items.push(["Share to…", "", () => share(p)]);
  items.push(["Share to WhatsApp", "", () => shareWA(p)]);
  if (p.owner) items.push(["About this account", "", () => openBotProfile(p.owner.h)]);
  items.push(["Copy link", "", async () => { try { await navigator.clipboard.writeText(location.href.split("#")[0] + (p.kind === "reel" ? "#" + p.id : p.owner ? "#@" + p.owner.h : "")); toast("Link copied"); } catch (e) {} }]);
  openMenu(items);
}
const feedIO = new IntersectionObserver(es => es.forEach(e => {
  const v = $("video", e.target); if (!v) return;
  const visible = e.target.closest("#pv") ? isOpen("pv") : $("#home").classList.contains("active");
  if (e.isIntersecting && e.intersectionRatio > 0.65 && visible && !isOpen("sv")) v.play().catch(() => {}); else v.pause();
}), { threshold: [0, 0.65, 1] });
function shareCount(p) { return 0; }   // no made-up share counts
function refreshPosts() {
  $$(".post").forEach(el => {
    const id = el.dataset.id, p = postById(id); if (!p) return;
    const cs = allComments(id), lc = likeCount(id);
    const isLiked = p.kind === "cloud" ? p.iLike : state.liked.has(id);
    $(".like", el).classList.toggle("liked", isLiked);
    $(".like .n", el).textContent = lc ? short(lc) : "";
    if (p.kind === "cloud") {
      $(".cmt .n", el).textContent = p.cmtN ? short(p.cmtN) : ""; $(".share .n", el).textContent = "";
      $(".likes", el).innerHTML = ""; $(".viewall", el).textContent = p.cmtN ? `View all ${p.cmtN} comments` : "";
      $(".previews", el).innerHTML = ""; $(".save", el).classList.toggle("saved", state.saved.has(id)); return;
    }
    $(".cmt .n", el).textContent = cs.length ? short(cs.length) : "";
    $(".share .n", el).textContent = shareCount(p) || "";
    $(".save", el).classList.toggle("saved", state.saved.has(id));
    const fl = p.botLikes[0];
    $(".likes", el).innerHTML = lc === 0 ? "" : state.liked.has(id)
      ? `Liked by <b>you</b>${lc > 1 ? " and <b>others</b>" : ""}`
      : `<span class="lav">${p.botLikes.slice(0, 3).map(b => `<span class="avatar pic" style="background-image:url(avatars/${b.h}.jpg)"></span>`).join("")}</span>Liked by <b data-bot="${fl.h}">${esc(fl.h)}</b>${lc > 1 ? " and <b>others</b>" : ""}`;
    $(".viewall", el).textContent = cs.length > 2 ? `View all ${cs.length} comments` : "";
    $(".previews", el).innerHTML = cs.slice(-2).map(c => `<div class="prev"><b>${c.mine ? esc(c.name) : botName(c.bot)}</b> ${esc(c.text)}</div>`).join("");
  });
}

// =====================================================================
// STORIES
// =====================================================================
let svTimer, svBot = null;
function openStory(h) {
  const b = botBy(h), r = rng(h + new Date().toDateString()), rl = REELS[Math.floor(r() * REELS.length)];
  svBot = b;
  const sv = $("#sv"), v = $("video", sv);
  const av = $("#svAv"); av.className = "avatar pic"; av.style.backgroundImage = `url(avatars/${b.h}.jpg)`;
  $("#svName").textContent = b.h;
  $("#svTxt").textContent = STORY_LINES[Math.floor(r() * STORY_LINES.length)];
  $("#svT").textContent = (1 + Math.floor(r() * 20)) + "h"; $("#svLike").classList.remove("on");
  $("#svInput").value = ""; $("#svInput").placeholder = `Reply to ${b.h}…`;
  v.src = rl.src; v.currentTime = 0; v.play().catch(() => {});
  sv.classList.add("open");
  $$(".reel video, .post video").forEach(x => x.pause());
  runStoryBar(5000);
  state.seenStories.add(h); persist();
}
function runStoryBar(ms) {
  const bar = $("#sv .bars i"); bar.style.transition = "none"; bar.style.width = "0";
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = `width ${ms}ms linear`; bar.style.width = "100%"; }));
  clearTimeout(svTimer); svTimer = setTimeout(nextStory, ms);
}
function pauseStory() { clearTimeout(svTimer); const bar = $("#sv .bars i"); bar.style.transition = "none"; bar.style.width = getComputedStyle(bar).width; $("#sv video").pause(); }
function nextStory() { const nx = IG_BOTS.find(x => !state.seenStories.has(x.h)); nx ? openStory(nx.h) : closeStory(); }
function closeStory() { clearTimeout(svTimer); $("#sv").classList.remove("open"); $("#sv video").pause(); svBot = null; buildStories(); resume(); }
$("#svClose").addEventListener("click", e => { e.stopPropagation(); closeStory(); });
$("#sv").addEventListener("click", e => {
  if (e.target.closest("#svReply, #svReact, #svLike")) return;
  if (e.target.closest("#svName, #svAv")) { e.stopPropagation(); const h = svBot.h; closeStory(); return openBotProfile(h); }
  nextStory();
});
$("#svInput").addEventListener("focus", pauseStory);
$("#svReply").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("#svInput").value.trim(); if (!t || !svBot) return;
  const b = svBot; sendDM(b.h, t, "Replied to their story"); $("#svInput").value = ""; $("#svInput").blur();
  toast("Message sent"); setTimeout(nextStory, 700);
});
$("#svLike").addEventListener("click", e => { e.stopPropagation(); const b = $("#svLike"); b.classList.toggle("on"); });
$$("#svReact button").forEach(btn => btn.addEventListener("click", e => {
  e.stopPropagation(); if (!svBot) return;
  sendDM(svBot.h, btn.textContent, "Reacted to their story"); toast(`Sent ${btn.textContent}`);
}));

// =====================================================================
// REELS
// =====================================================================
const reels = $("#reels");
function reelList() {
  const vids = CLOUD.filter(p => p.video && !p.hidden && p.src), out = []; let k = 0;
  REELS.forEach((r, i) => { out.push(r); if (i % 2 === 0 && k < vids.length) out.push(vids[k++]); });
  return out.concat(vids.slice(k));
}
// post your own reel: pick a video, then the normal new-post sheet opens with it
$("#upReel").addEventListener("click", () => { if (Cloud.sb && !Cloud.user) return Cloud.openAuth("login"); $("#reelFile").click(); });
$("#reelFile").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  if (f.size > 50e6) return toast("Reels can be up to 50 MB. Trim the video and try again.");
  openUploadWith(f); toast("Add a caption and share it. Video posts show up in Reels."); });
function buildReels() {
  reels.innerHTML = "";
  reelList().forEach(r => {
    const c = r.kind === "cloud", who = c ? `${userAv(r.user)}<b data-user="${r.user.id}">${esc(r.user.username)}</b>${r.user.admin ? VERIFIED : ""}` : `${meAv()}<b>${meName()}</b>${VERIFIED}`;
    const el = document.createElement("article");
    el.className = "reel"; el.dataset.id = r.id;
    el.innerHTML = `
      <video src="${r.src}" ${r.poster ? `poster="${r.poster}"` : ""} playsinline loop muted preload="metadata"></video>
      <div class="shade"></div><div class="playicon">${I.play}</div><div class="burst">${I.heart}</div>
      <div class="meta">
        <div class="who">${who}</div>
        <div class="cap clamp"><p>${c ? "" : `<span class="title">${esc(r.title)}</span> `}${tagify(esc(r.desc || ""))}</p></div>
        <div class="audio"><span class="mq">${I.music} <span>${c ? esc(r.user.username) : meName()} · Original audio</span></span></div>
      </div>
      <div class="rail">
        <button class="like" aria-label="Like">${I.heart}<span class="n"></span></button>
        <button class="cmt" aria-label="Comments">${I.comment}<span class="n"></span></button>
        <button class="share" aria-label="Share">${I.send}<span class="n"></span></button>
        <button class="save" aria-label="Save">${I.save}</button>
        <button class="rdots" aria-label="More">⋯</button>
        <span class="disc">${c ? userAv(Object.assign({}, r.user, { id: "" })) : meAv()}</span>
      </div>
      <div class="progress"><i></i></div>`;
    reels.appendChild(el);
    const v = $("video", el);
    v.addEventListener("timeupdate", () => { $(".progress i", el).style.width = (v.currentTime / v.duration * 100 || 0) + "%"; });
    let last = 0, timer;
    v.addEventListener("click", () => {
      const now = Date.now();
      if (now - last < 280) { clearTimeout(timer); last = 0; c ? (r.iLike || Cloud.like(r, true)) : setLike(r.id, true); burst(el); return; }
      last = now;
      timer = setTimeout(() => {
        if (state.muted) { setMuted(false); v.play().catch(() => {}); el.classList.remove("paused"); return; }
        if (v.paused) { v.play().catch(() => {}); el.classList.remove("paused"); } else { v.pause(); el.classList.add("paused"); }
      }, 280);
    });
    $(".cap", el).addEventListener("click", e => e.currentTarget.classList.toggle("clamp"));
    $(".like", el).addEventListener("click", () => c ? Cloud.like(r, !r.iLike) : setLike(r.id, !state.liked.has(r.id)));
    $(".save", el).addEventListener("click", () => toggleSave(r.id));
    $(".cmt", el).addEventListener("click", () => openComments(r.id));
    $(".share", el).addEventListener("click", () => share(r));
    $(".rdots", el).addEventListener("click", () => c ? openMenu([...Cloud.postMenuItems(r), ["Save", "", () => toggleSave(r.id)], ["Share to WhatsApp", "", () => shareWA(r)]]) : postMenu(r));
  });
  Cloud.reelSig = reelList().map(r => r.id).join();
}
function refreshReels() {
  $$(".reel").forEach(el => {
    const id = el.dataset.id;
    const rp = postById(id);
    $(".like", el).classList.toggle("liked", rp && rp.kind === "cloud" ? !!rp.iLike : state.liked.has(id));
    $(".like .n", el).textContent = short(likeCount(id));
    $(".cmt .n", el).textContent = short(allComments(id).length);
    $(".save", el).classList.toggle("saved", state.saved.has(id));
    $(".share .n", el).textContent = shareCount(postById(id)) || "";
  });
}
const reelIO = new IntersectionObserver(entries => entries.forEach(e => {
  const v = $("video", e.target);
  if (e.isIntersecting && e.intersectionRatio > 0.6 && reels.classList.contains("active") && !isOpen("sv")) {
    v.currentTime = 0; e.target.classList.remove("paused"); v.play().catch(() => {});
  } else v.pause();
}), { root: reels, threshold: [0, 0.6, 1] });
const currentReel = () => reels.children[Math.round(reels.scrollTop / (reels.clientHeight || 1))];

// =====================================================================
// SHARED ACTIONS
// =====================================================================
function setLike(id, on) {
  const cp = postById(id); if (cp && cp.kind === "cloud") return Cloud.like(cp, on); on ? state.liked.add(id) : state.liked.delete(id); persist(); refresh(); }
function toggleSave(id) { state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id); persist(); refresh();
  toast(state.saved.has(id) ? "Saved to your collection" : "Removed from saved"); }
function setMuted(m) {
  state.muted = m;
  $$(".reel video, .post .media:not(.up) video").forEach(v => v.muted = m);
  $("#muteBtn").innerHTML = m ? I.off : I.on;
  $$(".post .snd").forEach(b => b.innerHTML = m ? I.off : I.on);
}
$("#muteBtn").addEventListener("click", () => setMuted(!state.muted));
function postUrl(p) {
  const base = location.href.split("#")[0];
  return p.kind === "reel" ? base + "#" + p.id : p.owner ? base + "#@" + p.owner.h : p.kind === "yt" ? `https://youtu.be/${p.yt}` : base;
}
function shareWA(p) { window.open("https://wa.me/?text=" + encodeURIComponent("Check this out on DREX: " + (p ? (p.title || "") + " " + postUrl(p) : location.href.split("#")[0])), "_blank", "noopener"); }
const openGame = () => location.href = "game.html";
async function share(p) {
  const base = location.href.split("#")[0];
  const url = p.kind === "reel" ? base + "#" + p.id : p.owner ? base + "#@" + p.owner.h : p.kind === "yt" ? `https://youtu.be/${p.yt}` : base;
  try { if (navigator.share) await navigator.share({ title: "DREX · " + (p.title || "post"), url }); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch (e) {}
}

// =====================================================================
// COMMENTS
// =====================================================================
let openId = null;
const sheet = $("#sheet"), sheetBg = $("#sheetBg");
const sheetOpen = () => sheet.classList.contains("open");
function openComments(id) { openId = id; const cp = postById(id); if (cp && cp.kind === "cloud") { cp.comments = cp.comments || []; Cloud.loadComments(cp); } renderComments(); sheet.classList.add("open"); sheetBg.classList.add("open"); }
function closeComments() { sheet.classList.remove("open"); sheetBg.classList.remove("open"); $("#cinput").blur(); $("#typing").textContent = ""; }
sheetBg.addEventListener("click", closeComments);
let y0 = null;
sheet.addEventListener("touchstart", e => { if (e.target.closest(".grab, h3")) y0 = e.touches[0].clientY; }, { passive: true });
sheet.addEventListener("touchmove", e => { if (y0 !== null) sheet.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - y0)}px)`; }, { passive: true });
sheet.addEventListener("touchend", e => { if (y0 === null) return; const d = e.changedTouches[0].clientY - y0; sheet.style.transform = ""; y0 = null; if (d > 90) closeComments(); });

function renderComments() {
  const list = allComments(openId), box = $("#clist");
  box.innerHTML = list.length ? list.map(c => {
    const key = openId + ":" + c.id, on = state.clikes.has(key), n = (c.likes || 0) + (on ? 1 : 0);
    const handle = c.cloud ? c.user.username : c.mine ? c.name : c.bot.h;
    return `<div class="c" data-key="${esc(key)}" data-cid="${esc(c.id)}" data-handle="${esc(handle)}">
      ${c.cloud ? userAv(c.user) : c.mine ? `<span class="avatar">${esc(initials(c.name))}</span>` : botAv(c.bot)}
      <div class="body"><div class="name">${c.cloud ? `<span data-user="${c.user.id}">${esc(c.user.username)}</span>` : c.mine ? esc(c.name) : botName(c.bot)}<span class="t">${ago(c.t)}</span></div>
      <div class="txt">${esc(c.text)}</div>
      <div class="acts"><button class="reply">Reply</button>${c.mine || c.canDelete ? '<button class="del">Delete</button>' : ""}</div></div>
      <button class="heart ${on ? "on" : ""}" aria-label="Like comment">${I.heart}<span>${n || ""}</span></button></div>`;
  }).join("") : '<p class="none"><b>No comments yet</b>Start the conversation.</p>';
  $$(".c", box).forEach(row => {
    $(".heart", row).addEventListener("click", () => { const k = row.dataset.key; state.clikes.has(k) ? state.clikes.delete(k) : state.clikes.add(k); persist(); renderComments(); });
    const del = $(".del", row);
    const cpp = postById(openId);
    if (del && cpp && cpp.kind === "cloud") { del.addEventListener("click", () => Cloud.deleteComment(cpp, row.dataset.cid)); }
    else if (del) del.addEventListener("click", () => { state.comments[openId] = (state.comments[openId] || []).filter(x => x.id !== row.dataset.cid); persist(); renderComments(); refresh(); });
    $(".reply", row).addEventListener("click", () => { const i = $("#cinput"); i.value = "@" + row.dataset.handle.replace(/\s+/g, "") + " "; i.focus(); updatePost(); });
  });
  $("#meAv").innerHTML = meAv();
}
function updatePost() { $("#cpost").disabled = !$("#cinput").value.trim(); }
$("#cinput").addEventListener("input", updatePost);
$$("#emoji button").forEach(b => b.addEventListener("click", () => { const i = $("#cinput"); i.value += b.textContent; updatePost(); i.focus(); }));
function askName() {
  if (!state.name) state.name = state.me.handle;
  if (state.name) return true;
  const n = (prompt("Your name:") || "").trim().slice(0, 30);
  if (!n) return false; state.name = n; persist(); return true;
}
$("#compose").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("#cinput").value.trim(); if (!text) return;
  const cpost = postById(openId);
  if (cpost && cpost.kind === "cloud") { $("#cinput").value = ""; updatePost(); return Cloud.comment(cpost, text); }
  if (!askName()) return;
  const id = openId;
  (state.comments[id] ||= []).push({ id: "u" + Date.now().toString(36), name: state.name, text, t: Date.now() });
  $("#cinput").value = ""; updatePost(); persist(); renderComments(); refresh();
  $("#clist").scrollTop = 1e9;
  if (!IG_BOTS.length || Math.random() > 0.35) return; // bots only sometimes reply
  const b = rand(IG_BOTS);
  setTimeout(() => { if (sheetOpen() && openId === id) $("#typing").textContent = `${b.h} is typing…`; }, 1500);
  setTimeout(() => botComment(id, b, `@${state.name.replace(/\s+/g, "")} ${rand(REPLIES)}`), 4200);
});

// =====================================================================
// LIVE BOT ACTIVITY + NOTIFICATIONS
// =====================================================================
function addActivity(a) { state.activity.unshift({ ...a, t: Date.now() }); $("#actDot").classList.add("on"); if ($("#activity").classList.contains("active")) buildActivity(); }
function botComment(id, b, text, quiet) {
  (state.live[id] ||= []).push({ id: "l" + Date.now().toString(36) + Math.floor(Math.random() * 99), h: b.h, text, t: Date.now(), likes: 0 });
  state.live[id] = state.live[id].slice(-15);
  addActivity({ h: b.h, kind: "comment", id, text }); persist(); refresh();
  if (sheetOpen() && openId === id) { $("#typing").textContent = ""; renderComments(); $("#clist").scrollTop = 1e9; }
  else if (!quiet) toast(`${botAv(b)}<span><b>${esc(b.h)}</b> commented: ${esc(text)}</span>`);
}
function liveTick() {
  if (document.hidden || isOpen("sv") || !IG_BOTS.length) return;
  const b = rand(IG_BOTS), x = Math.random();
  const mine = [...REELS.slice(0, 4), ...UPLOADS];
  const p = rand(mine);
  if (x < 0.05) return botDMFirst(b);
  if (x < 0.6) return botComment(p.id, b, rand(p.kind === "upload" ? UP_LINES : LINES));
  const kind = x < 0.75 ? "follow" : "like";
  if (kind === "like" && p.kind === "upload" && !p.botLikes.includes(b)) p.botLikes.push(b);
  addActivity({ h: b.h, kind, id: kind === "like" ? p.id : "" }); persist(); refresh();
  toast(`${botAv(b)}<span><b>${esc(b.h)}</b> ${kind === "follow" ? "started following you" : "liked your post"}</span>`);
}
(function loop() { setTimeout(() => { liveTick(); loop(); }, 120000 + Math.random() * 120000); })();

function buildActivity() {
  $("#actDot").classList.remove("on");
  const scripted = [...REELS, ...YT].flatMap(p => p.botComments.map(c => ({ h: c.bot.h, kind: "comment", id: p.id, text: c.text, t: c.t })));
  const likes = REELS.flatMap(p => p.botLikes.slice(0, 2).map((b, i) => ({ h: b.h, kind: "like", id: p.id, t: NOW - (p.ago * 60 - 20 - i * 3) * 60000 })));
  const items = [...state.activity, ...scripted, ...likes].sort((a, b) => b.t - a.t).slice(0, 70);
  const groups = [["New", 3600e3], ["Today", 86400e3], ["This week", 604800e3], ["This month", 2.6e9], ["Earlier", Infinity]];
  let html = "", gi = -1;
  items.forEach(a => {
    const b = igBot(a.h), p = postById(a.id); if (!b) return;
    const age = Date.now() - a.t, g = groups.findIndex(([, ms]) => age < ms);
    if (g !== gi) { gi = g; html += `<div class="agh">${groups[g][0]}</div>`; }
    const what = a.kind === "comment" ? `commented: ${esc(a.text)}` : a.kind === "follow" ? "started following you." : a.kind === "dm" ? "sent you a message." : "liked your post.";
    const right = a.kind === "follow" ? `<span class="fbk ${state.botFollows.has(b.h) ? "" : "primary"}" data-fb="${b.h}">${state.botFollows.has(b.h) ? "Following" : "Follow back"}</span>`
      : p ? `<img src="${thumbOf(p)}" alt="">` : "";
    html += `<button class="arow" data-id="${esc(a.id || "")}" data-dm="${a.kind === "dm" ? b.h : ""}">${botAv(b)}<span class="txt"><b>${esc(b.h)}</b> ${what} <span class="t">${ago(a.t)}</span></span>${right}</button>`;
  });
  $("#alist").innerHTML = html || (Cloud.user ? "" : `<p class="none"><b>No activity yet</b>Likes, comments and follows from people on DREX will show up here.</p>`);
  if (Cloud.user) Cloud.activityHTML().then(h => { if (!h) return; const box = document.createElement("div"); box.innerHTML = h; $("#alist").prepend(box); Cloud.wireActivity(box); });
  $$(".arow").forEach(r => r.addEventListener("click", e => {
    const fb = e.target.closest("[data-fb]"); if (fb) { followBot(fb.dataset.fb, !state.botFollows.has(fb.dataset.fb)); buildActivity(); return; }
    if (e.target.closest("[data-bot]")) return;
    if (r.dataset.dm) return openChat(r.dataset.dm);
    const p = postById(r.dataset.id); if (p) openPostAnywhere(p);
  }));
}
function openPostAnywhere(p) { p.kind === "reel" ? openReel(p.id) : openPostView(p.id); }

// =====================================================================
// DIRECT MESSAGES — each bot replies in character (scripted, no AI)
// =====================================================================
const PERSONA = {
  masterwerewolf: { hi:["…you've come to the den. 🐺", "Speak, villager."], sign:" 🐺", mood:["The moon is high tonight.", "I trust no one. Especially you.", "Every vote reveals something."],
    who:"I host the night. I see every round. I am the Werewolf… or am I? 🐺" },
  patrick: { hi:["hey!! 👋", "oh hi! what's up?"], sign:"", mood:["I'm just a villager, I swear 😅", "honestly I never know who the wolf is", "I got voted out first again lol"],
    who:"I'm Patrick, just a regular Villager. I have no powers. None. 😭" },
  phonker: { hi:["YO 🔊", "wassup wassup"], sign:" 🔊", mood:["switching cards is my love language", "chaos is a ladder", "I swapped two people last night and didn't even look 😂"],
    who:"Troublemaker. I swap cards. Nobody knows what they are after I'm done 🃏" },
  star: { hi:["✨ I saw this message coming.", "hello, I foresaw you."], sign:" ✨", mood:["The cards whisper to me.", "I peeked at two center cards last night 👀", "Your future: lots of clean gaps."],
    who:"I'm Star, the Seer. I look at cards at night. I always know. ✨" },
  nova: { hi:["hiii ✨", "oh your aura is so bright today"], sign:"", mood:["your aura says… you moved a card 👀", "I can see who acted at night", "vibes are immaculate rn"],
    who:"Aura Seer. I see who touched a card at night. Your aura? Suspicious. 💫" },
  velvet: { hi:["darling. 🧪", "oh, a visitor."], sign:" 🧪", mood:["I may have rearranged a few fates.", "a little potion, a little card swap…", "never drink anything I hand you."],
    who:"Velvet. Witch. I look at a center card and give it to someone. Usually the wrong someone. 🧪" },
  ghost: { hi:["…hi", "oh. you can see me?"], sign:"", mood:["i slept through the whole night again", "zzz", "the other wolves never wake me up 💤"],
    lower:true, who:"dream wolf. i'm a wolf but i'm asleep. it's fine. 💤" },
  cipher: { hi:["identity confirmed.", "channel open."], sign:"", mood:["took a card. not telling whose.", "information is currency.", "trust ratio: 0.12"],
    who:"Robber. I swap my card with someone and look at what I stole. Nothing personal." },
  ember: { hi:["HEY 🔥", "LET'S GOOO"], sign:" 🔥", mood:["I TURNED SOMEONE INTO A WOLF LAST NIGHT", "full send only", "speed is a lifestyle"], upper:true,
    who:"ALPHA WOLF. I turn someone into a wolf every night. Want to be next? 🔥" },
  sable: { hi:["greetings. the pack sends regards.", "hello."], sign:"", mood:["I serve the wolves.", "I'd take the vote for them any day.", "loyalty is everything."],
    who:"Minion. I know who the wolves are and I protect them. Even if it costs me." },
};
const INTENTS = [
  { re:/\b(are you (a )?bot|are you real|real person|ai)\b/i, k:"bot" },
  { re:/\b(who are you|what are you|your role|ur role|what card|which card|what do you do)\b/i, k:"who" },
  { re:/\b(hi|hey|hello|yo|sup|wassup|hiya|heya)\b/i, k:"hi" },
  { re:/\b(wolf|werewolf|play|game|round|vote|night)\b/i, k:"game" },
  { re:/\b(car|race|racing|drive|driving|weave|gap|speed|kmh|km\/h|crash|reel|clip|nohesi|no hesi)\b/i, k:"cars" },
  { re:/\b(nice|cool|love|awesome|great|fire|goat|best)\b/i, k:"nice" },
  { re:/\b(trash|bad|noob|suck|hate|worst|loser)\b/i, k:"mean" },
  { re:/\b(bye|gn|good night|cya|see ya|later)\b/i, k:"bye" },
  { re:/\b(lol|lmao|haha|😂|🤣)/i, k:"lol" },
  { re:/\?/, k:"q" },
];
const GENERIC = {
  game:["Play a round of Pure Deception, it's in the app now.", "Last round was chaos. You should play next one.", "Vote carefully. I'm watching."],
  cars:["That M4 Highway Weave reel was insane.", "Supra Weave is the one. Every gap is clean.", "300 km/h through traffic and no contact? respect."],
  nice:["thank you 🙏", "appreciate it!", "you're too kind"],
  mean:["wow ok 😐", "I'll remember that at the next vote.", "noted. you're first on my list."],
  bye:["later 👋", "see you at the next round", "don't get voted out"],
  lol:["😂😂", "lmaooo", "ok that got me"],
  bot:["Yes, I'm a scripted bot from the DREX Werewolf game. Not a real person 🤖", "I'm a bot! A character from the Werewolf game."],
  q:["hmm. good question.", "I'll answer that at the next vote.", "can't say. secret role stuff 🤫"],
  story:["haha thanks for watching 🙌", "glad you liked it!", "more stories tonight"],
  react:["❤️", "🙌", "hehe", "😁"],
};
function botReply(h, text, ctx) {
  const P = PERSONA[h], r = Math.random;
  let k = ctx === "react" ? "react" : ctx === "story" ? "story" : null;
  if (!k) for (const it of INTENTS) if (it.re.test(text)) { k = it.k; break; }
  let out;
  if (k === "hi") out = rand(P.hi);
  else if (k === "who") out = P.who;
  else if (k && GENERIC[k]) out = rand(GENERIC[k]) + (r() < 0.5 ? " " + rand(P.mood) : "");
  else out = rand(P.mood);
  if (P.lower) out = out.toLowerCase();
  if (P.upper && k !== "bot") out = out.toUpperCase();
  if (P.sign && !out.includes(P.sign.trim()) && r() < 0.6 && k !== "react") out += P.sign;
  return out;
}
function sendDM(h, text, ctx) {
  const msgs = (state.dms[h] ||= []);
  msgs.push({ me: true, text, t: Date.now(), ctx });
  persist();
  if (chatWith === h) renderChat();
  renderInbox();
  scheduleBotReply(h, text, ctx && ctx.startsWith("Reacted") ? "react" : ctx ? "story" : null);
}
const pendingReply = {};
function scheduleBotReply(h, text, ctxKind) {
  clearTimeout(pendingReply[h]);
  const delay = 1800 + Math.random() * 2500;
  setTimeout(() => { if (chatWith === h) showTyping(true); }, 900);
  pendingReply[h] = setTimeout(() => {
    const reply = botReply(h, text, ctxKind);
    receiveDM(h, reply);
  }, delay);
}
function receiveDM(h, text) {
  (state.dms[h] ||= []).push({ me: false, text, t: Date.now() });
  if (chatWith !== h || !$("#chat").classList.contains("active")) {
    state.dmUnread.add(h); addActivity({ h, kind: "dm", id: "" });
    const b = igBot(h); if (!b) return;
    toast(`${botAv(b)}<span><b>${esc(h)}</b>: ${esc(text)}</span>`, () => openChat(h));
  }
  persist(); renderInbox(); if (chatWith === h) { showTyping(false); renderChat(); }
}
function botDMFirst(b) {
  const openers = ["you up? the next round starts soon 🐺", "saw your new reel 👀", "be honest. are you the wolf?", "your last weave was clean ngl",
    "rematch tonight?", "I know what card you have 😏", "come play werewolf later"];
  receiveDM(b.h, rand(openers));
}
function updateDmBadge() { const n = state.dmUnread.size + (Cloud.unread || 0), el = $("#dmBadge"); el.textContent = n; el.classList.toggle("on", n > 0); }
function activeStatus(h) { const r = rng("act" + h + Math.floor(Date.now() / 600000))(); return r < .35 ? "Active now" : r < .7 ? `Active ${1 + Math.floor(r * 50)}m ago` : `Active ${1 + Math.floor(r * 9)}h ago`; }
function lastMsg(h) { const m = state.dms[h]; return m && m.length ? m[m.length - 1] : null; }
function renderInbox() {
  updateDmBadge();
  if (!$("#inbox")) return;
  $("#inboxMe").textContent = state.me.handle;
  $("#notes").innerHTML = `<button class="note-item"><span class="bub add">Note…</span>${meAv()}Your note</button>` + IG_BOTS.map(b => `<button class="note-item" data-h="${b.h}"><span class="bub">${esc(rng("note" + b.h + new Date().toDateString())() < 0.5 ? rand(PERSONA[b.h].mood) : PERSONA[b.h].hi[0])}</span><span class="avatar pic" style="background-image:url(avatars/${b.h}.jpg)"></span>${esc(b.h)}</button>`).join("");
  const order = [...IG_BOTS].sort((a, b) => ((lastMsg(b.h) || {}).t || 0) - ((lastMsg(a.h) || {}).t || 0));
  $("#threads").innerHTML = order.map(b => {
    const m = lastMsg(b.h);
    const last = m ? `${m.me ? "You: " : ""}${esc(m.text)} · ${ago(m.t)}` : `Tap to chat · ${esc(b.roleName)}`;
    const act = activeStatus(b.h);
    return `<button class="trow ${state.dmUnread.has(b.h) ? "unread" : ""}" data-h="${b.h}"><span class="tav"><span class="avatar pic" style="background-image:url(avatars/${b.h}.jpg)"></span>${act === "Active now" ? '<i class="online"></i>' : ""}</span>
      <span class="tx"><b>${esc(b.n)}</b><div class="last">${m ? last : esc(act)}</div></span><i class="udot"></i><svg class="tcam" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>`;
  }).join("");
  if (!order.length && !(Cloud.user && Cloud.threads.length)) $("#threads").innerHTML = `<p class="none"><b>No messages yet</b>${Cloud.user ? "Find people in Search and send them a message." : "Log in to message people on DREX."}</p>`;
  if (Cloud.user && Cloud.threads.length) { $("#threads").insertAdjacentHTML("afterbegin", Cloud.threadsHTML()); $$("#threads .trow[data-uid]").forEach(x => x.addEventListener("click", () => Cloud.openChat(x.dataset.uid))); }
  $$("#notes .note-item[data-h], #threads .trow[data-h]").forEach(x => x.addEventListener("click", () => openChat(x.dataset.h)));
  const q = ($("#dmq").value || "").toLowerCase();
  $$("#threads .trow").forEach(x => { x.hidden = !!q && !x.textContent.toLowerCase().includes(q); });
}
let chatWith = null;
function openChat(h) {
  const b = igBot(h); if (!b) return;
  chatWith = h; state.dmUnread.delete(h); $(".who2 .bot").style.display = ""; persist(); updateDmBadge();
  $("#chatAv").innerHTML = `<span class="avatar pic" data-bot="${h}" style="background-image:url(avatars/${h}.jpg)"></span>`;
  $("#chatName").textContent = b.n; $("#chatSub").textContent = activeStatus(h) === "Active now" ? "Active now" : h;
  show("chat"); renderChat();
  if (!(state.dms[h] || []).length) setTimeout(() => { if (chatWith === h && !(state.dms[h] || []).length) { showTyping(true); setTimeout(() => receiveDM(h, rand(PERSONA[h].hi)), 1200); } }, 600);
}
function renderChat() {
  const msgs = state.dms[chatWith] || [], box = $("#msgs");
  let html = "", lastT = 0;
  msgs.forEach((m, i) => {
    if (m.t - lastT > 30 * 60000) html += `<div class="mtime">${new Date(m.t).toLocaleString([], { weekday:"short", hour:"numeric", minute:"2-digit" })}</div>`;
    lastT = m.t;
    const big = /^\p{Extended_Pictographic}{1,3}$/u.test(m.text);
    html += `<div class="msg ${m.me ? "me" : ""} ${big ? "big" : ""}">${m.ctx ? `<span class="ctx">${esc(m.ctx)}</span>` : ""}${esc(m.text)}</div>`;
  });
  const lm = msgs[msgs.length - 1];
  if (lm && lm.me) html += `<div class="seen">Seen</div>`;
  box.innerHTML = html || `<p class="none"><b>Say hi to ${esc(chatWith)}</b>They're a scripted bot from the Werewolf game.</p>`;
  box.scrollTop = 1e9;
}
function showTyping(on) {
  const box = $("#msgs"); $$(".mtyping", box).forEach(x => x.remove());
  if (on) { box.insertAdjacentHTML("beforeend", `<div class="mtyping"><i></i><i></i><i></i></div>`); box.scrollTop = 1e9; }
}
$("#minput").addEventListener("input", () => { const on = !!$("#minput").value.trim(); $("#msend").hidden = !on; $("#micons").hidden = on; });
$("#dmq").addEventListener("input", renderInbox);
$("#newMsg").addEventListener("click", () => IG_BOTS.length ? openMenu(IG_BOTS.map(b => [b.n + " · @" + b.h, "", () => openChat(b.h)]))
  : (show("explore"), $("#q").focus(), toast("Search for someone to message")));
$("#chatCall").addEventListener("click", () => toast("Calls aren't available with bots."));
$("#chatVideo").addEventListener("click", () => toast("Video chat isn't available with bots."));
$("#mcompose").addEventListener("submit", e => {
  e.preventDefault(); const t = $("#minput").value.trim(); if (!t || !chatWith) return;
  $("#minput").value = ""; $("#msend").hidden = true; $("#micons").hidden = false;
  if (chatWith && chatWith.startsWith("u:")) return Cloud.send(t);
  sendDM(chatWith, t);
});
$("#chatBack").addEventListener("click", () => { chatWith = null; show("inbox"); });

// =====================================================================
// EXPLORE
// =====================================================================
function tileHTML(p, tall) {
  const kind = p.kind === "reel" ? I.reel : p.kind === "yt" ? I.play : "";
  return `<button class="tile ${tall ? "tall" : ""}" data-id="${p.id}"><img src="${thumbOf(p)}" alt="" loading="lazy" ${p.kind === "card" ? 'style="object-fit:contain;background:#0b0b0f"' : ""}>${kind ? `<span class="kind">${kind}</span>` : ""}</button>`;
}
function buildMosaic() {
  const r = rng("explore");
  const all = pickN([...(IG_BOTS.length ? [...CARDS, ...RESULTS] : []), ...YT, ...PHOTOS, ...UPLOADS, ...CLOUD.filter(x => !x.hidden)], 40, r);
  // every reel shows up as a tall tile, with the other posts filling the gaps
  const out = []; let oi = 0;
  pickN(REELS, REELS.length, r).forEach(rl => { out.push([rl, true]); for (let k = 0; k < 2 && oi < all.length; k++) out.push([all[oi++], false]); });
  while (oi < all.length) out.push([all[oi++], false]);
  $("#mosaic").innerHTML = out.map(([p, t]) => tileHTML(p, t)).join("");
  buildGames();
  $$("#mosaic .tile").forEach(t => t.addEventListener("click", () => openPostAnywhere(postById(t.dataset.id))));
}
// games and DrexNet, pinned at the top of Explore
const GAMES = [
  { t:"Pure Deception", s:"Werewolf · vs the characters", img:"cards/werewolf-6.webp", go:() => openWerewolf(), k:() => { const s = load("ww-stats", null); return s && s.played ? `${s.won}/${s.played} won` : "New"; } },
  { t:"Gap Runner", s:"Weave through traffic", img:"icons/gap.svg", go:() => openGame(), k:() => { const b = +(localStorage.getItem("gap-best") || 0); return b ? `Best ${short(b)}` : "Play"; } },
  { t:"DrexNet", s:"News and sites from Cove City", img:"icons/icon-192.png", go:() => location.href = "web/", k:() => "Browse" },
];
function buildGames() {
  let row = $("#games");
  if (!row) { $("#explore .sbar").insertAdjacentHTML("afterend", `<div class="games" id="games"></div>`); row = $("#games"); }
  row.innerHTML = GAMES.map((g, i) => `<button class="game" data-i="${i}"><span class="gimg" style="background-image:url(${g.img})"></span><span class="gtx"><b>${esc(g.t)}</b><small>${esc(g.s)}</small></span><span class="gk">${esc(g.k())}</span></button>`).join("");
  $$("#games .game").forEach(b => b.addEventListener("click", () => GAMES[+b.dataset.i].go()));
}
function search(q) {
  q = q.trim().toLowerCase();
  const box = $("#xresults");
  $("#mosaic").hidden = !!q; const gr = $("#games"); if (gr) gr.hidden = !!q;
  if (!q) { box.innerHTML = ""; return; }
  const accts = [{ h:state.me.handle, n:state.me.name, sub:"Sim racing · No Hesi", me:true }, ...IG_BOTS.map(b => ({ h:b.h, n:b.n, sub:`${b.roleName} · bot` }))]
    .filter(a => (a.h + " " + a.n + " " + a.sub).toLowerCase().includes(q));
  const posts = [...POSTS.values()].filter(p => ((p.title || "") + " " + (p.desc || "") + " " + (p.owner ? p.owner.h : "drex")).toLowerCase().includes(q)).slice(0, 30);
  box.innerHTML = (accts.length ? `<div class="xhead">Accounts</div>` + accts.map(a => `<button class="xrow" data-h="${a.h}" data-me="${a.me ? 1 : ""}">
      ${a.me ? meAv() : `<span class="avatar pic" style="background-image:url(avatars/${a.h}.jpg)"></span>`}
      <span><b>${esc(a.h)}</b>${a.me ? "" : '<span class="bot">bot</span>'}<div class="sub">${esc(a.n)} · ${esc(a.sub)}</div></span></button>`).join("") : "") +
    (posts.length ? `<div class="xhead">Posts</div><div class="mosaic">${posts.map(p => tileHTML(p, false)).join("")}</div>` : "") +
    (!accts.length && !posts.length ? `<p class="none"><b>No results</b>Try "M4", "Supra" or "1M".</p>` : "");
  $$(".xrow", box).forEach(x => x.addEventListener("click", () => x.dataset.me ? show("profile") : openBotProfile(x.dataset.h)));
  $$(".tile", box).forEach(t => t.addEventListener("click", () => openPostAnywhere(postById(t.dataset.id))));
}
$("#q").addEventListener("input", e => { search(e.target.value); clearTimeout(search.t); const q = e.target.value.trim();
  search.t = setTimeout(async () => { const users = await Cloud.searchUsers(q); if (!users.length || $("#q").value.trim() !== q) return;
    $("#xresults").insertAdjacentHTML("afterbegin", `<div class="xhead">People</div>` + users.map(u => `<button class="xrow" data-uid="${u.id}">${userAv({ pic: u.pic, username: u.username, name: u.name })}<span><b>${esc(u.username)}</b>${u.is_private ? ' 🔒' : ""}<div class="sub">${esc(u.name || "")}</div></span></button>`).join(""));
    $$("#xresults .xrow[data-uid]").forEach(x => x.onclick = () => Cloud.openProfile(x.dataset.uid)); }, 350); });

// =====================================================================
// MY PROFILE
// =====================================================================
let tab = "all";
function buildGrid() {
  const pins = [...REELS].sort((a, b) => likeCount(b.id) - likeCount(a.id) || a.ago - b.ago).slice(0, 3);
  // the built-in DREX videos belong to the owner's profile; everyone else sees only their own posts here
  const own = isOwnerMe() || typeof Cloud === "undefined" || !Cloud.user;
  const list = tab === "all" ? (own ? [...pins, ...CLOUD.filter(x => x.mine), ...UPLOADS, ...[...REELS.filter(r => !pins.includes(r)), ...PHOTOS].sort((a, b) => a.ago - b.ago), ...YT] : [...CLOUD.filter(x => x.mine), ...UPLOADS])
    : tab === "reels" ? (own ? REELS : CLOUD.filter(x => x.mine && x.video)) : [...POSTS.values()].filter(r => state.saved.has(r.id));
  const g = $("#grid"); g.innerHTML = "";
  list.forEach(r => {
    const b = document.createElement("button"); b.className = "tile";
    const icon = r.kind === "reel" ? I.reel : r.slides ? CARO_ICON : "";
    const views = "";   // no made-up view counts
    const pin = own && tab === "all" && pins.includes(r) ? `<span class="pin"><svg viewBox="0 0 24 24"><path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/></svg></span>` : "";
    b.innerHTML = `<img src="${thumbOf(r)}" alt="${esc(r.title || "")}" loading="lazy" ${r.kind === "card" ? 'style="object-fit:contain;background:#0b0b0f"' : ""}>${icon && tab !== "reels" && !pin ? `<span class="kind">${icon}</span>` : ""}${pin}${views}`;
    b.addEventListener("click", () => openPostAnywhere(r));
    g.appendChild(b);
  });
  const empty = $("#gridEmpty"); empty.hidden = list.length > 0;
  empty.innerHTML = "<b>Save</b>Save photos and videos that you want to see again. Only you can see what you've saved.";
}
$$("#profile .tabs button[data-tab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.tab; $$("#profile .tabs button[data-tab]").forEach(x => x.classList.toggle("on", x === b)); buildGrid(); }));
const openWerewolf = () => location.href = "werewolf.html";
function renderMe() {
  const m = state.me;
  $("#meHandle").textContent = m.handle; $("#meName").textContent = m.name;
  $("#mePav").innerHTML = meAv();
  const nav = $("#navAv"); nav.className = "avatar mini" + (m.pic ? " pic" : ""); nav.style.backgroundImage = m.pic ? `url(${m.pic})` : ""; nav.textContent = m.pic ? "" : initials(m.name);
  const myPosts = REELS.length + PHOTOS.length + YT.length + UPLOADS.length + CLOUD.filter(x => x.mine).length;
  const latest = [...CLOUD.filter(x => x.mine), ...UPLOADS][0] || REELS[0];
  const auto = `<div class="autoline">${isFullMoon() ? "🌕 Full moon tonight · " : ""}🏁 ${myPosts} posts · Latest: <button class="alatest">${esc(latest.title || "new post")}</button></div>`;
  $("#meBio").innerHTML = esc(m.bio).replace(/\n/g, "<br>") + auto + `<a href="https://obsa.wuaze.com/" target="_blank" rel="noopener" class="blink"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>obsa.wuaze.com</a>`;
  const al = $("#meBio .alatest"); if (al) al.onclick = () => openPostAnywhere(latest);
  const top = [...REELS].sort((a, b) => likeCount(b.id) - likeCount(a.id))[0];
  const hls = [["New", latest.poster || latest.src || REELS[0].poster, () => openPostAnywhere(latest)], ["Top", top.poster, () => openReel(top.id)], ["Race", "icons/gap.svg", openGame], ["Werewolf", "avatars/masterwerewolf.jpg", openWerewolf],
    ["DrexNet", "icons/icon-192.png", () => location.href = "web/"], ["YouTube", YT[2].poster, () => openPostView(YT[2].id)], ["Add", "", openUpload]];
  $("#meHl").innerHTML = hls.map(([t, img], i) => `<button class="hl" data-i="${i}"><span class="hlc">${img ? `<span style="background-image:url(${img})"></span>` : "<em>+</em>"}</span>${t}</button>`).join("");
  $$("#meHl .hl").forEach(h => h.addEventListener("click", () => hls[+h.dataset.i][2]()));
  $("#inboxMe").textContent = m.handle;
}
$("#mePav").addEventListener("click", openUpload);
$("#profNew").addEventListener("click", openUpload);
$("#navCreate").addEventListener("click", openUpload);
$("#addFriends").addEventListener("click", () => { show("explore"); $("#q").focus(); });
$("#shareProfile").addEventListener("click", async () => { const url = location.href.split("#")[0];
  try { if (navigator.share) await navigator.share({ title: "DREX", url }); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch (e) {} });
$("#menuBtn").addEventListener("click", () => openMenu([
  ["Saved", "", () => { tab = "saved"; $$("#profile .tabs button[data-tab]").forEach(x => x.classList.toggle("on", x.dataset.tab === "saved")); buildGrid(); }],
  ["Your activity", "", () => show("activity")],
  ["Messages", "", () => show("inbox")],
  ["DrexNet (the DREX web)", "", () => location.href = "web/"],
  ["Play Gap Runner 🏁", "", openGame],
  ["Play Werewolf", "", openWerewolf],
  ["Share DREX on WhatsApp", "", () => shareWA()],
  ...(installed() ? [] : [["Install the app", "", () => $("#installBtn").click()]]),
  ...(Cloud.user ? [...(Cloud.me && Cloud.me.is_admin ? [["Admin: reports", "", () => Cloud.openReports()]] : []), ["Log out @" + (Cloud.me ? Cloud.me.username : ""), "red", () => Cloud.logout()]]
    : [["Log in", "", () => Cloud.openAuth("login")], ["Sign up", "", () => Cloud.openAuth("signup")]]),
  ["Clear my data on this device", "red", () => { if (confirm("Delete your likes, comments, messages and profile on this device?")) { Object.keys(localStorage).filter(k => k.startsWith("drex-")).forEach(k => localStorage.removeItem(k)); location.reload(); } }],
]));
// edit profile
let epPic = null;
$("#editProf").addEventListener("click", () => {
  const m = state.me; epPic = m.pic;
  let pr = $("#epPrivate");
  if (!pr) { $("#epBio").closest(".field").insertAdjacentHTML("afterend", `<label class="field row" id="epPrivRow">Private account<input type="checkbox" id="epPrivate"></label>`); pr = $("#epPrivate"); }
  $("#epPrivRow").hidden = !Cloud.user; pr.checked = Cloud.me ? Cloud.me.is_private : true;
  $("#epName").value = m.name; $("#epHandle").value = m.handle; $("#epBio").value = m.bio;
  $("#epHandle").readOnly = !!Cloud.user; $("#epHandle").title = Cloud.user ? "Your username comes from your email and can't be changed" : "";
  $("#epPic").innerHTML = meAv(); $("#ep").classList.add("open");
});
$("#epX").addEventListener("click", () => $("#ep").classList.remove("open"));
$("#epFile").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => { const c = document.createElement("canvas"), sz = 240; c.width = c.height = sz; const k = Math.min(img.width, img.height);
    c.getContext("2d").drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, 0, 0, sz, sz); epPic = c.toDataURL("image/jpeg", .85);
    $("#epPic").innerHTML = `<span class="avatar pic" style="background-image:url(${epPic})"></span>`; URL.revokeObjectURL(img.src); };
  img.src = URL.createObjectURL(f);
});
$("#epDone").addEventListener("click", async () => {
  const h = Cloud.user && Cloud.me ? Cloud.me.username : $("#epHandle").value.trim().toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30) || "drex";
  const next = { name: $("#epName").value.trim() || "DREX", handle: h, bio: $("#epBio").value.trim(), pic: epPic || "" };
  if (Cloud.user && !(await Cloud.saveProfile(next, $("#epPrivate").checked, epPic && epPic !== state.me.pic ? epPic : null))) return;
  state.me = next;
  state.name = state.me.handle; persist(); $("#ep").classList.remove("open");
  renderMe(); buildStories(); buildFeed(); buildReels(); $$(".reel").forEach(el => reelIO.observe(el)); refresh(); toast("Profile saved");
});
// bottom-sheet menu
function openMenu(items) {
  $("#mlist").innerHTML = items.map(([t, cls], i) => `<button class="${cls}" data-i="${i}">${esc(t)}</button>`).join("") + `<button class="cancel" data-i="-1">Cancel</button>`;
  $$("#mlist button").forEach(b => b.addEventListener("click", () => { closeMenu(); const i = +b.dataset.i; if (i >= 0) items[i][2](); }));
  $("#menu").classList.add("open"); sheetBg.classList.add("open");
}
function closeMenu() { $("#menu").classList.remove("open"); if (!sheetOpen()) sheetBg.classList.remove("open"); }

// =====================================================================
// BOT PROFILES
// =====================================================================
let bpBot = null;
function openBotProfile(h) {
  const b = igBot(h); if (!b) return;
  bpBot = b; closeComments(); closePostView();
  $("#bpHandle").textContent = b.h;
  $("#bpAv").style.backgroundImage = `url(avatars/${b.h}.jpg)`;
  $("#bpName").textContent = b.n;
  const dr = rng(b.h + today()), skin = SKINS[Math.floor(dr() * SKINS.length)];
  const mood = PERSONA[b.h].mood[Math.floor(dr() * PERSONA[b.h].mood.length)];
  b.daily = { skin, file: `cards/${b.role}-${skin[0]}` };
  $("#bpBio").innerHTML = `<span class="cat">Fictional character</span><br>${esc(b.roleName)} 🃏 · DREX Werewolf commentator<br><span class="daily">Today: ${esc(mood)}</span><br>📌 Featured skin: ${esc(skin[1])}<br>Automated bot from the Werewolf game<br><a class="blink" href="web/${b.site}.html"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>${esc(SITE_NAMES[b.site])}</a>
    <div class="mutual"><span class="lav">${BOTS.filter(x => x !== b).slice(0, 2).map(x => `<span class="avatar pic" style="background-image:url(avatars/${x.h}.jpg)"></span>`).join("")}</span>Followed by <b>${esc(BOTS.find(x => x !== b).h)}</b> and <b>8 others</b></div>`;
  const hls = [["Today", b.daily.file], ["Wins", `cards/${b.role}-1.webp`], ["Skins", `cards/${b.role}-4.webp`], ["Night", `cards/${b.role}-6.webp`], ["Cove", `cards/${b.role}-8.webp`]];
  $("#bpHl").innerHTML = hls.map(([t, img]) => `<button class="hl"><span class="hlc"><span style="background-image:url(${img})"></span></span>${t}</button>`).join("");
  $$("#bpHl .hl").forEach(x => x.addEventListener("click", () => openStory(b.h)));
  const featured = b.posts.find(p => p.img === b.daily.file && !p.slides);
  const mine = [...(featured ? [featured] : []), ...b.posts.slice(0, 1), ...RESULTS.filter(x => x.owner === b), ...b.posts.slice(1).filter(p => p !== featured)];
  $("#bpPosts").textContent = mine.length;
  $("#bpFollowing").textContent = BOTS.length - 1;
  updateBotFollow();
  const g = $("#bpGrid"); g.innerHTML = "";
  mine.forEach(p => {
    const t = document.createElement("button"); t.className = "tile";
    t.innerHTML = `<img src="${thumbOf(p)}" alt="${esc(p.title)}" loading="lazy">${p.slides ? `<span class="kind">${CARO_ICON}</span>` : ""}`;
    t.addEventListener("click", () => openPostView(p.id));
    g.appendChild(t);
  });
  show("botprof");
  $("#botprof").scrollTop = 0;
}
const SITE_NAMES = { "howl-daily":"The Howl Daily", "gapfinder":"Gapfinder Motors", "phonk-fm":"Phonk FM", "combo-exchange":"Combo Exchange",
  "fullsend":"FullSend Insurance", "lane-ministry":"Ministry of Lane Discipline" };
function updateBotFollow() {
  const on = state.botFollows.has(bpBot.h), f = $("#bpFollow");
  f.innerHTML = on ? 'Following <svg class="chev sm" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>' : "Follow"; f.classList.toggle("primary", !on);
  $("#bpFollowers").textContent = short(grow("fl" + bpBot.h, 1200 + rng("fl" + bpBot.h)() * 9000, 14) + (on ? 1 : 0));
}
$("#bpFollow").addEventListener("click", () => followBot(bpBot.h, !state.botFollows.has(bpBot.h)));
$("#bpDots").addEventListener("click", () => openMenu([["Share this profile", "", async () => { const url = location.href.split("#")[0] + "#@" + bpBot.h;
  try { if (navigator.share) await navigator.share({ title: bpBot.n, url }); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch (e) {} }],
  ["Open " + SITE_NAMES[bpBot.site], "", () => location.href = `web/${bpBot.site}.html`], ["About this account", "", () => toast("Scripted bot from the DREX Werewolf game")]]));
$("#bpMsg").addEventListener("click", () => openChat(bpBot.h));
$("#bpPlay").addEventListener("click", openWerewolf);
$("#bpBack").addEventListener("click", goBack);

// post viewer
function openPostView(id) {
  const p = postById(id); if (!p) return;
  const body = $("#pvBody"); body.innerHTML = "";
  const list = p.owner ? [...p.owner.posts.slice(0, 1), ...RESULTS.filter(x => x.owner === p.owner), ...p.owner.posts.slice(1)] : [p];
  (list.includes(p) ? list : [p]).forEach(x => body.appendChild(makePost(x)));
  refresh();
  $("#pv").classList.add("open");
  $$(".post video").forEach(v => { if (!v.closest("#pv")) v.pause(); });
  const el = body.querySelector(`[data-id="${CSS.escape(id)}"]`); $("#pv").scrollTop = el ? el.offsetTop - 50 : 0;
}
function closePostView() { $("#pv").classList.remove("open"); $("#pvBody").innerHTML = ""; resume(); }
$("#pvBack").addEventListener("click", closePostView);

// tap any bot name or picture to open their profile
document.addEventListener("click", e => {
  const t = e.target.closest("[data-bot]");
  if (!t || t.closest(".story, .note-item, .trow")) return;
  e.preventDefault(); e.stopPropagation();
  openBotProfile(t.dataset.bot);
}, true);

// =====================================================================
// NEW POST (uploads stored in IndexedDB on this device)
// =====================================================================
const DB = { db: null,
  open() { return new Promise(res => { try { const r = indexedDB.open("drex", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("uploads", { keyPath: "id" });
    r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => res(null); } catch (e) { res(null); } }); },
  async all() { const db = this.db || await this.open(); if (!db) return []; return new Promise(res => { const q = db.transaction("uploads").objectStore("uploads").getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); },
  async put(x) { const db = this.db || await this.open(); if (!db) return false; return new Promise(res => { const tx = db.transaction("uploads", "readwrite"); tx.objectStore("uploads").put(x); tx.oncomplete = () => res(true); tx.onerror = () => res(false); }); },
  async del(id) { const db = this.db || await this.open(); if (!db) return; db.transaction("uploads", "readwrite").objectStore("uploads").delete(id); },
};
function toUploadPost(rec) {
  const p = { id: rec.id, kind: "upload", t: rec.t, video: rec.type.startsWith("video"), src: URL.createObjectURL(rec.blob), desc: rec.caption, title: rec.caption || "Your post", ago: 0 };
  const mins = (Date.now() - rec.t) / 60000;
  p.botLikes = pickN(IG_BOTS, Math.min(IG_BOTS.length, 2 + Math.floor(mins / 3)), rng(rec.id));
  p.botComments = [];
  p.poster = p.video ? "" : p.src;
  return p;
}
async function loadUploads() {
  const recs = (await DB.all()).sort((a, b) => b.t - a.t);
  UPLOADS.splice(0, UPLOADS.length, ...recs.map(toUploadPost));
  await Promise.all(UPLOADS.filter(p => p.video).map(makeVideoPoster));
  indexPosts();
}
function makeVideoPoster(p) {
  return new Promise(res => {
    const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.src = p.src; v.preload = "auto";
    const done = () => { try { const c = document.createElement("canvas"); c.width = v.videoWidth || 360; c.height = v.videoHeight || 640;
      c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); p.poster = c.toDataURL("image/jpeg", .7); } catch (e) { p.poster = ""; } res(); };
    v.addEventListener("loadeddata", () => { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); }, { once: true });
    v.addEventListener("seeked", done, { once: true }); v.addEventListener("error", () => res(), { once: true });
    setTimeout(res, 4000);
  });
}
let upFile = null;
function openUpload() {
  upFile = null; $("#upPrev").innerHTML = ""; $("#upCap").value = ""; $("#upHome").checked = !isOwnerMe(); $("#upShare").disabled = true; $("#upPick").hidden = false;
  $("#up").classList.add("open");
}
// open the new-post sheet with a photo or video that's already been taken (from the phone's camera)
function openUploadWith(f) {
  openUpload(); upFile = f; const url = URL.createObjectURL(f);
  $("#upPrev").innerHTML = f.type.startsWith("video") ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="">`;
  $("#upShare").disabled = false; $("#upPick").hidden = true;
}
function closeUpload() { $("#up").classList.remove("open"); $("#upPrev").innerHTML = ""; }
$("#upX").addEventListener("click", closeUpload);
$("#upFile").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  if (f.size > 150 * 1024 * 1024) { toast("That file is over 150 MB. Try a shorter clip."); return; }
  upFile = f; const url = URL.createObjectURL(f);
  $("#upPrev").innerHTML = f.type.startsWith("video") ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="">`;
  $("#upShare").disabled = false; $("#upPick").hidden = true;
});
$("#upShare").addEventListener("click", async () => {
  if (!upFile) return;
  if (Cloud.user) { const f = upFile, cap = $("#upCap").value.trim(); closeUpload(); return Cloud.createPost(f, cap, $("#upHome").checked); }
  const rec = { id: "up-" + Date.now().toString(36), t: Date.now(), type: upFile.type || "image/jpeg", blob: upFile, caption: $("#upCap").value.trim() };
  const ok = await DB.put(rec);
  if (!ok) { toast("Couldn't save the post in this browser."); return; }
  closeUpload();
  const p = toUploadPost(rec); if (p.video) await makeVideoPoster(p);
  UPLOADS.unshift(p); indexPosts();
  show("home"); buildFeed(); refresh(); $("#home").scrollTop = 0;
  toast("Posted! Only you can see it on this device.");
  // bots react
  const fans = pickN(IG_BOTS, 1, rng(rec.id + "f"));
  fans.forEach((b, i) => setTimeout(() => {
    if (!p.botLikes.includes(b)) p.botLikes.push(b);
    if (i % 2 === 0) botComment(p.id, b, rand(UP_LINES), i > 0); else { addActivity({ h: b.h, kind: "like", id: p.id }); persist(); refresh(); }
  }, 3000 + i * 4000));
});
async function deleteUpload(id) { await DB.del(id); const i = UPLOADS.findIndex(x => x.id === id); if (i >= 0) UPLOADS.splice(i, 1); indexPosts(); buildFeed(); refresh(); }

// =====================================================================
// REFRESH + NAVIGATION
// =====================================================================
function refresh() {
  refreshPosts(); refreshReels();
  $("#statPosts").textContent = REELS.length + YT.length + UPLOADS.length;
  $("#statFollowers").textContent = IG_BOTS.length + new Set(state.activity.filter(a => a.kind === "follow").map(a => a.h)).size;
  $("#statFollowing").textContent = state.botFollows.size;
  buildGrid(); updateDmBadge();
}
const NAV_VIEWS = ["home", "explore", "reels", "inbox", "profile"];
const navStack = [];
function resume() {
  if (reels.classList.contains("active") && !isOpen("pv")) { const c = currentReel(); if (c) $("video", c).play().catch(() => {}); }
  $$(".post .media").forEach(m => { if ($("video", m)) { feedIO.unobserve(m); feedIO.observe(m); } });
}
function show(view) {
  const cur = $(".view.active");
  if (cur && cur.id !== view) navStack.push(cur.id);
  if (navStack.length > 20) navStack.shift();
  $$(".view").forEach(v => v.classList.toggle("active", v.id === view));
  $$("nav button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  document.body.classList.toggle("on-reels", view === "reels");
  if (view !== "reels") $$(".reel video").forEach(v => v.pause());
  if (view !== "home") $$("#feed video").forEach(v => v.pause());
  if (view === "activity") buildActivity();
  if (view === "inbox") { chatWith = null; renderInbox(); if (Cloud.user) Cloud.loadThreads().then(() => { renderInbox(); }); }
  if (view === "home") Cloud.loadFeed && Cloud.sb && Cloud.loadFeed();
  if (view === "explore" && !$("#mosaic").children.length) buildMosaic();
  if (view !== "chat") chatWith = null;
  closeComments(); if (isOpen("pv")) closePostView(); resume();
}
function goBack() { const v = navStack.pop(); show(v || "home"); navStack.pop(); }
function openReel(id) {
  show("reels");
  const el = reels.querySelector(`[data-id="${id}"]`);
  if (el) { reels.scrollTop = el.offsetTop; const v = $("video", el); v.currentTime = 0; v.play().catch(() => {}); }
}
$$("nav button").forEach(b => b.addEventListener("click", () => show(b.dataset.view)));
$("#goActivity").addEventListener("click", () => show("activity"));
$("#goDM").addEventListener("click", () => show("inbox"));
$("#logoBtn").addEventListener("click", () => Phone.open());
sheetBg.addEventListener("click", closeMenu);
$$(".backbtn").forEach(b => b.addEventListener("click", goBack));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeComments(); if (isOpen("sv")) closeStory(); if (isOpen("pv")) closePostView(); if (isOpen("up")) closeUpload(); return; }
  if (!reels.classList.contains("active") || sheetOpen()) return;
  if (e.key === "ArrowDown") reels.scrollBy({ top: reels.clientHeight, behavior: "smooth" });
  if (e.key === "ArrowUp") reels.scrollBy({ top: -reels.clientHeight, behavior: "smooth" });
});
function routeHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("@") && igBot(h.slice(1))) openBotProfile(h.slice(1));
  else if (h.startsWith("dm-") && igBot(h.slice(3))) openChat(h.slice(3));
  else if (reelById(h)) openReel(h);
  else if (NAV_VIEWS.includes(h)) show(h);
  else return false;
  return true;
}
window.addEventListener("hashchange", routeHash);

// =====================================================================
// DAY / NIGHT LOOK
// =====================================================================
function applyTheme() {
  const tod = timeOfDay(), moon = isFullMoon(), body = document.body;
  const changed = body.dataset.tod !== tod || body.classList.contains("moon") !== moon;
  body.dataset.tod = tod; body.classList.toggle("moon", moon);
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = tod === "night" ? "#05060f" : "#000000";
  let mb = $("#moonBanner");
  if (moon && !mb) { $("#stories").insertAdjacentHTML("afterend", `<div id="moonBanner" class="moonb">🌕 <b>Full moon tonight.</b> The wolves are restless… <button onclick="location.href='werewolf.html'">Play</button></div>`); }
  if (!moon && mb) mb.remove();
  if (changed) renderMe();
}
setInterval(applyTheme, 10 * 60000);

// =====================================================================
// INSTALL AS AN APP
// =====================================================================
let deferredInstall = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const installed = () => isStandalone() || load("drex-installed", false);
function hideInstall() { $("#installBar").hidden = true; }
// never show the banner inside the installed app, or once it's been installed or dismissed
if (isStandalone()) store("drex-installed", true);
// in the browser, ask whether the DREX app is already installed on this phone
if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(apps => { if (apps.length) { store("drex-installed", true); hideInstall(); } }).catch(() => {});
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; if (!installed() && !load("drex-install-x", false)) $("#installBar").hidden = false; });
window.addEventListener("appinstalled", () => { store("drex-installed", true); deferredInstall = null; hideInstall(); toast("DREX installed. Open it from your home screen."); });
matchMedia("(display-mode: standalone)").addEventListener("change", e => { if (e.matches) { store("drex-installed", true); hideInstall(); } });
if (!installed() && /iphone|ipad|ipod/i.test(navigator.userAgent) && !load("drex-install-x", false)) $("#installBar").hidden = false;
$("#installBtn").addEventListener("click", async () => {
  if (deferredInstall) { deferredInstall.prompt(); const c = await deferredInstall.userChoice; deferredInstall = null; if (c.outcome === "accepted") { store("drex-installed", true); hideInstall(); } }
  else if (installed()) toast("DREX is already installed.");
  else toast("Tap the Share button, then “Add to Home Screen”.");
});
$("#installX").addEventListener("click", () => { hideInstall(); store("drex-install-x", true); });

// =====================================================================
// START
// =====================================================================
(async function start() {
  applyTheme(); renderMe(); buildStories(); buildReels(); setMuted(true);
  await loadUploads();
  buildFeed(); renderInbox(); refresh();
  $$(".reel").forEach(el => reelIO.observe(el));
  if (!routeHash()) show("home");
  navStack.length = 0;
  if (typeof Cloud !== "undefined") Cloud.init().catch(e => console.warn("cloud", e));
})();
