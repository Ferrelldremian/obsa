"use strict";
// =====================================================================
// CC wallet (pretend money). When you're logged in to DREX it lives on
// your account (Supabase wallets table, changed only through capped
// server functions), so it follows you to any device. Logged out, it
// falls back to this browser. Used by Cove Mart, the other DrexNet sites,
// Pure Deception and Gap Runner.
// =====================================================================
const CC = (() => {
  const KEY = "surfr-wallet";
  const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co", SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";
  const base = (document.currentScript && document.currentScript.src) ? new URL(".", document.currentScript.src).href : "./";
  let sb = null, user = null, server = false, ready = null;
  const local = () => { try { return Object.assign({ cash: 25000, shares: {}, cars: [], policy: null, items: {}, equip: {} }, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return { cash: 25000, shares: {}, cars: [], policy: null, items: {}, equip: {} }; } };
  const store = w => { try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {} document.querySelectorAll("[data-wallet]").forEach(el => el.textContent = Math.round(w.cash).toLocaleString("en-US") + " CC"); };
  // copy the account wallet into this browser so every page shows the same numbers
  function mirror(row) {
    if (!row) return local();
    const w = local(); w.cash = Number(row.cash); w.items = row.items || {}; w.equip = row.equip || {}; w.bonus = row.bonus_day ? new Date(row.bonus_day + "T00:00:00").toDateString() : w.bonus;
    store(w); try { parent.postMessage({ drexShop: 1 }, location.origin); } catch (e) {} dispatchEvent(new CustomEvent("cc-change", { detail: w }));
    return w;
  }
  function loadSb() {
    if (window.supabase) return Promise.resolve();
    return new Promise(res => { const s = document.createElement("script"); s.src = base + "vendor/supabase.js"; s.onload = res; s.onerror = res; document.head.appendChild(s); });
  }
  async function init() {
    await loadSb();
    try { sb = window.supabase.createClient(SB_URL, SB_KEY); const { data } = await sb.auth.getSession(); user = data.session ? data.session.user : null; } catch (e) { sb = null; }
    if (!user) return false;
    const { data, error } = await sb.rpc("wallet_me");
    if (error) return false;            // the database update with wallets hasn't been run yet
    server = true; mirror(data); return true;
  }
  const whenReady = () => ready || (ready = init());
  async function call(fn, args) {
    await whenReady();
    if (!server) return { local: true };
    const { data, error } = await sb.rpc(fn, args || {});
    if (error) return { error: error.message.replace(/^.*?: /, "") };
    return { w: mirror(data), raw: data };
  }
  return {
    ready: whenReady, reset() { ready = null; server = false; return whenReady(); }, isServer: () => server, user: () => user, sb: () => sb, local, store,
    async earn(src, n) { const r = await call("wallet_earn", { src, amount: Math.round(n) }); if (r.local) { const w = local(); w.cash += n; store(w); return n; } return r.error ? 0 : n; },
    async spend(n) { const r = await call("wallet_spend", { amount: Math.round(n) }); if (r.local) { const w = local(); if (w.cash < n) return false; w.cash -= n; store(w); return true; } return !r.error; },
    async bonus() { const r = await call("wallet_bonus"); if (r.local) { const w = local(), d = new Date().toDateString(); if (w.bonus === d) return false; w.bonus = d; w.cash += 1000; store(w); return true; } return !r.error; },
    async buy(item, price, kind) {
      const r = await call("wallet_buy", { item });
      if (r.local) { const w = local(); if (w.cash < price) return "not enough CC"; w.cash -= price; w.items[item] = (w.items[item] || 0) + 1; if (kind !== "gift") w.equip[kind] = item; store(w); return null; }
      return r.error || null;
    },
    async equip(kind, item) { const r = await call("wallet_equip", { kind, item }); if (r.local) { const w = local(); if (item) w.equip[kind] = item; else delete w.equip[kind]; store(w); } return r.error || null; },
    async send(item, to) { const r = await call("wallet_send", { item, recipient: to }); return r.local ? "local" : r.error || null; },
    async board() { await whenReady(); if (!sb || !user) return null; const { data, error } = await sb.rpc("rich_board", { lim: 20 }); return error ? null : data; },
    // daily streak: once a day, pays 500 CC x streak (max 7 days)
    async checkin() {
      const r = await call("streak_checkin");
      const d = new Date().toDateString(), y = new Date(Date.now() - 864e5).toDateString();
      if (r.local) { const w = local(); if (w.sday === d) return { already: true, streak: w.streak || 1 }; w.streak = w.sday === y ? (w.streak || 0) + 1 : 1; w.sday = d; const pay = 500 * Math.min(w.streak, 7); w.cash += pay; store(w); return { streak: w.streak, pay }; }
      if (r.error) return null;
      return { streak: r.raw.streak, pay: 500 * Math.min(r.raw.streak || 1, 7) };
    },
    async claimMission(id, reward) {
      const r = await call("mission_claim", { mid: id });
      if (r.local) { const w = local(); w.cash += reward; store(w); return null; }
      return r.error || null;
    },
  };
})();
CC.ready();

// ===================== daily missions =====================
// Progress is counted on this device; the reward is paid by the server (once per mission per day).
const Missions = (() => {
  const KEY = "drex-missions";
  const ALL = [
    { id: "ww_play", n: "Play a game of Werewolf", goal: 1, cc: 500, e: "🐺" },
    { id: "ww_win", n: "Win a game of Werewolf", goal: 1, cc: 1000, e: "🏆" },
    { id: "gap_run", n: "Score 20,000 in one Gap Runner run", goal: 20000, cc: 500, e: "🏁", max: true },
    { id: "gap_near", n: "Get 15 near misses in Gap Runner", goal: 15, cc: 1000, e: "💨" },
    { id: "post", n: "Post something on DREX", goal: 1, cc: 800, e: "📸" },
    { id: "story", n: "Add to your story", goal: 1, cc: 600, e: "✨" },
    { id: "msg", n: "Send 5 messages", goal: 5, cc: 300, e: "💬" },
    { id: "gift", n: "Send someone a gift", goal: 1, cc: 700, e: "🎁" },
  ];
  const BONUS = { id: "all", n: "Finish all of today's missions", cc: 2500, e: "⭐" };
  const day = () => new Date().toDateString();
  // the same 5 missions for everyone on a given day
  function today() {
    let h = 0; for (const c of day()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const pool = ALL.slice(), pick = [];
    while (pick.length < 5) { h = (h * 1103515245 + 12345) >>> 0; pick.push(pool.splice(h % pool.length, 1)[0]); }
    return pick;
  }
  function data() { let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!d || d.day !== day()) d = { day: day(), p: {}, claimed: [] }; return d; }
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} dispatchEvent(new CustomEvent("missions-change")); };
  function track(id, n = 1) {
    const d = data(), m = ALL.find(x => x.id === id); if (!m) return;
    const before = d.p[id] || 0;
    d.p[id] = m.max ? Math.max(before, n) : before + n; save(d);
    if (before < m.goal && d.p[id] >= m.goal && today().some(x => x.id === id)) {
      try { (window.toast || (t => {}))(`${m.e} Mission done: ${m.n}. Claim it in Missions.`); } catch (e) {}
    }
  }
  function list() {
    const d = data(), t = today().map(m => ({ ...m, have: Math.min(m.goal, d.p[m.id] || 0), done: (d.p[m.id] || 0) >= m.goal, claimed: d.claimed.includes(m.id) }));
    const allDone = t.every(m => m.claimed);
    return { list: t, bonus: { ...BONUS, done: allDone, claimed: d.claimed.includes("all") }, ready: t.filter(m => m.done && !m.claimed).length + (allDone && !d.claimed.includes("all") ? 1 : 0) };
  }
  async function claim(id) {
    const L = list(), m = id === "all" ? L.bonus : L.list.find(x => x.id === id);
    if (!m || !m.done || m.claimed) return "not ready";
    const err = await CC.claimMission(id, m.cc);
    if (err && err !== "already claimed") return err;
    const d = data(); d.claimed.push(id); save(d); return null;
  }
  return { track, list, claim, ALL };
})();

// ===================== profile flex (frames, badges, name colours) =====================
const Flex = (() => {
  const LOOK = {
    "frame-fire": "fx-fire", "frame-ice": "fx-ice", "frame-gold": "fx-gold", "frame-rainbow": "fx-rainbow",
    "badge-flag": "🏁", "badge-wolf": "🐺", "badge-bolt": "⚡", "badge-goat": "🐐",
    "color-pink": "#ff4f9a", "color-cyan": "#22d3ee", "color-lime": "#84cc16", "color-gold": "#eab308",
  };
  const cache = new Map(); let rich = null, richAt = 0, pending = new Set(), timer = null, queue = [];
  const css = `.fx-fire{box-shadow:0 0 0 2px #fff,0 0 0 4px #f97316,0 0 10px #ef4444!important}
.fx-ice{box-shadow:0 0 0 2px #fff,0 0 0 4px #38bdf8,0 0 10px #a5f3fc!important}
.fx-gold{box-shadow:0 0 0 2px #fff,0 0 0 4px #eab308,0 0 10px #fde047!important}
.fx-rainbow{box-shadow:0 0 0 2px #fff,0 0 0 4px #a855f7,0 0 0 6px #ec4899,0 0 12px #f59e0b!important}
.fxb{margin-left:3px;font-style:normal}`;
  function addCss() { if (document.getElementById("fxcss")) return; const st = document.createElement("style"); st.id = "fxcss"; st.textContent = css; document.head.appendChild(st); }
  async function fetchFor(ids) {
    await CC.ready(); const sb = CC.sb(); if (!sb || !CC.user()) return;
    const need = ids.filter(id => !cache.has(id)); if (!need.length && Date.now() - richAt < 6e5) return;
    if (need.length) { const { data, error } = await sb.rpc("flex_of", { uids: need }); if (error) { need.forEach(id => cache.set(id, {})); } else { need.forEach(id => cache.set(id, {})); (data || []).forEach(r => cache.set(r.user_id, r.equip || {})); } }
    if (Date.now() - richAt > 6e5) { richAt = Date.now(); const r = await sb.rpc("richest_id"); rich = r.error ? null : r.data; }
  }
  function apply(el) {
    const uid = el.dataset.user || el.dataset.fx, eq = cache.get(uid); if (!eq) return;
    el.dataset.fxd = "1";
    if (el.classList.contains("avatar")) { Object.values(LOOK).forEach(c => typeof c === "string" && c.startsWith("fx-") && el.classList.remove(c)); if (eq.frame && LOOK[eq.frame]) el.classList.add(LOOK[eq.frame]); return; }
    if (eq.color && LOOK[eq.color]) el.style.color = LOOK[eq.color];
    if (el.querySelector(".fxb") || (el.nextElementSibling && el.nextElementSibling.classList && el.nextElementSibling.classList.contains("fxb"))) return;
    const marks = (eq.badge && LOOK[eq.badge] ? LOOK[eq.badge] : "") + (rich && rich === uid ? "👑" : "");
    if (marks) el.insertAdjacentHTML("afterend", `<i class="fxb" title="Cove Mart flex">${marks}</i>`);
  }
  function scan(root) {
    const els = [...(root || document).querySelectorAll("[data-user]:not([data-fxd='1']),[data-fx]:not([data-fxd='1'])")].filter(e => /^[0-9a-f-]{36}$/.test(e.dataset.user || e.dataset.fx));
    if (!els.length) return;
    queue.push(...els); els.forEach(e => { e.dataset.fxd = "0"; pending.add(e.dataset.user || e.dataset.fx); });
    clearTimeout(timer); timer = setTimeout(async () => { const ids = [...pending], q = queue; pending.clear(); queue = []; await fetchFor(ids); q.forEach(e => e.isConnected && apply(e)); }, 150);
  }
  function start() {
    addCss(); scan();
    new MutationObserver(() => scan()).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
  return { scan, forget: id => { cache.delete(id); document.querySelectorAll(`[data-user="${id}"],[data-fx="${id}"]`).forEach(e => { delete e.dataset.fxd; }); scan(); }, LOOK };
})();
