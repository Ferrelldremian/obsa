// Pages opened inside the DREX phone match the phone's style (Tank Team, GTA VI or GTA V).
// The phone saves the style in this browser and tells open pages when it changes.
(function () {
  if (window.top === window) return;
  const root = document.documentElement;
  function set(k) {
    if (!["tank", "gta6", "gta5"].includes(k)) k = "tank";
    root.classList.remove("skin-tank", "skin-gta6", "skin-gta5");
    root.classList.add("in-phone", "skin-" + k);
  }
  let k = "tank";
  try { k = JSON.parse(localStorage.getItem("drex-phone-skin")) || "tank"; } catch (e) {}
  set(k);
  addEventListener("message", e => { if (e.origin === location.origin && e.data && e.data.drexSkin) set(e.data.drexSkin); });
})();
