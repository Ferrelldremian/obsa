// One line for games that don't use arcade.js: DrexScore("touge", 12345) keeps the best on the phone (the BEST on the game's card) and sends it to the DREX leaderboard.
// Higher is always better. For times use DrexScore.time("rally", ms): it is kept as an hour minus the time, and phone.js turns it back into a time.
window.DrexScore = (id, v) => {
  v = Math.round(v); if (!(v > 0) || v >= 1e7) return;
  try { if (window.parent !== window) window.parent.postMessage({ drexPlay: { g: id, s: v, best: +(localStorage.getItem("drex-arcade-" + id) || 0), end: 1 } }, location.origin); } catch (e) {}   // "New best" in the game overlay
  try { if (v > +(localStorage.getItem("drex-arcade-" + id) || 0)) localStorage.setItem("drex-arcade-" + id, v); } catch (e) {}
  try { const C = window.parent !== window && window.parent.Cloud; if (C && C.sb && C.user) C.sb.rpc("submit_score", { g: id, s: v }).then(() => {}, () => {}); } catch (e) {}
};
window.DrexScore.time = (id, ms) => window.DrexScore(id, 3600000 - ms);
