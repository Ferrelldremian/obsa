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
    return { w: mirror(data) };
  }
  return {
    ready: whenReady, isServer: () => server, user: () => user, sb: () => sb, local, store,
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
  };
})();
CC.ready();
