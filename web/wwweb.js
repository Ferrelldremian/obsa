// helpers shared by the Werewolf X DrexNet sites (needs wallet.js, web.js and ../games/wwskins.js)
WW.injectCSS();
const wesc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// one skin as a tile; extra = attributes, tag = small label on top, price = CC under it
function itTile(skinId, { extra = "", cls = "", tag = "", price = null } = {}) {
  const s = WW.SKINS[skinId]; if (!s) return "";
  return `<div class="it ${cls}" style="--rc:${WW.RAR[s.r].col}" ${extra}>${tag ? `<span class="tagw">${wesc(tag)}</span>` : ""}<div class="pv">${WW.face(s.id)}</div><b>${wesc(s.n)}</b><small>${WW.RAR[s.r].n}</small>${price != null ? `<span class="pr">${Number(price).toLocaleString("en-US")} CC</span>` : ""}</div>`;
}
// names for a list of user ids
async function wwNames(ids) {
  ids = [...new Set(ids)].filter(Boolean); if (!ids.length) return {};
  const { c } = await WW.sb(); const { data } = await c.from("profiles").select("id, username, name").in("id", ids);
  return Object.fromEntries((data || []).map(p => [p.id, p.name || p.username || "Player"]));
}
// show a login note instead of the page when nobody is signed in
async function wwNeedLogin(el) {
  try { await WW.sb(); return false; }
  catch (e) { el.innerHTML = `<div class="boxw loginw"><h2>Log in to DREX first</h2><p class="muted">Skins and CC live on your DREX account.</p></div>`; return true; }
}
const wwFail = e => wtoast(e && e.message ? e.message : String(e));
