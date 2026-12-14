// Shared helpers for the DrexNet parody web: fake browser bar, wallet, toast.
(function () {
  const here = document.body.dataset.url || "drexnet.drex";
  const bar = document.createElement("div");
  bar.className = "chrome";
  bar.innerHTML = `
    <a href="javascript:history.back()" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></a>
    <a href="./" aria-label="DrexNet home"><svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z"/></svg></a>
    <div class="url"><svg class="lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><b>${here}</b></div>
    <a class="drex" href="../" aria-label="Back to DREX">DREX</a>`;
  document.body.prepend(bar);
  const foot = document.createElement("p");
  foot.className = "parody";
  foot.textContent = "Parody site in the DREX world. Not a real business, product or organisation. All money here is pretend.";
  document.body.append(foot);
})();

const Wallet = {
  key: "surfr-wallet",
  get() { return CC.local(); },
  // pages change cash locally (buying a car, selling shares); when logged in the change is made on your account too
  set(w) {
    const before = CC.local().cash, delta = Math.round(w.cash - before);
    CC.store(w);
    if (delta < 0) CC.spend(-delta).then(ok => { if (!ok) wtoast("Your account doesn't have enough CC for that."); });
    // no free money: a page can't add CC any more. If one tries, the real balance is loaded again.
    else if (delta > 0 && CC.isServer()) CC.reset();
  },
};
function money(n) { return Math.round(n).toLocaleString("en-US") + " CC"; }
function wtoast(msg) {
  let t = document.querySelector(".toastw");
  if (!t) { t = document.createElement("div"); t.className = "toastw"; document.body.append(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(wtoast.t); wtoast.t = setTimeout(() => t.classList.remove("show"), 2600);
}
document.addEventListener("DOMContentLoaded", () => Wallet.set(Wallet.get()));
// deterministic random for consistent "live" data across visitors
function wrng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// When this page runs inside the DREX phone, links back to DREX close the app instead of loading DREX inside it.
if (window.top !== window) document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"); if (!a) return;
  const u = new URL(a.href, location.href), root = new URL("../", location.href).pathname;
  if (u.origin === location.origin && (u.pathname === root || u.pathname === root + "index.html")) {
    e.preventDefault(); parent.postMessage({ drexPhone: "open", hash: u.hash }, location.origin);
  }
}, true);
