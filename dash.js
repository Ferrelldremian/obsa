// Dashboard: every Roblox game and both Instagram accounts in one app. Only the owner sees it (hid() in phone.js).
// Numbers: stats.json and history.json (titan-data branch, saved every hour by tools/titan/stats.py) and insta.json and queue.json
// (titan-insta branch, refreshed once a day by the "Titan calls at 12 45" task). Nothing here is estimated.
const Dash = (() => {
  const RAW = "https://raw.githubusercontent.com/Ferrelldremian/obsa/", KEY = "drex-dash", DAY = 86400000;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const full = n => Math.round(n || 0).toLocaleString("en-US"), big = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e4 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : full(n);
  const many = (n, w) => `${full(n)} ${w}${n === 1 ? "" : "s"}`;
  const ago = t => { const m = Math.max(0, Date.now() - t) / 60000; return m < 2 ? "just now" : m < 60 ? `${m | 0} min ago` : m < 1440 ? `${m / 60 | 0} h ago` : `${m / 1440 | 0} day${m < 2880 ? "" : "s"} ago`; };
  const COL = ["#3987e5", "#d95926", "#2ea37c", "#b06be0"], day = (d, o) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", Object.assign({ timeZone: "UTC" }, o));
  let P, D = null, tab = "all", span = 28, sort = "views", table = false, pick = null, s, busy = false, failed = [];

  const get = async (branch, f) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(`${RAW}${branch}/${f}?t=${Date.now() / 60000 | 0}`, { signal: c.signal, cache: "no-store" }); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } };
  async function load() {
    if (busy) return; busy = true; draw();
    const want = { stats: ["titan-data", "stats.json"], hist: ["titan-data", "history.json"], ig: ["titan-insta", "insta.json"], queue: ["titan-insta", "queue.json"] }, got = {};
    failed = [];
    await Promise.all(Object.entries(want).map(([k, [b, f]]) => get(b, f).then(j => { got[k] = j; }, () => failed.push(k))));
    D = Object.assign({}, D, got); busy = false;
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {}
    draw();
  }

  // ---------- working things out ----------
  const accs = () => ((D.ig && D.ig.accounts) || []).slice().sort((a, b) => a.name < b.name ? -1 : 1).map((a, i) => Object.assign({}, a, { col: COL[i % COL.length] }));
  function days() {   // the last `span` days that Instagram has finished counting
    const A = accs(), all = [...new Set(A.flatMap(a => (a.daily || []).map(x => x.d)))].sort().slice(-span);
    return all.map(d => ({ d, v: A.map(a => ((a.daily || []).find(x => x.d === d) || {}).v || 0), l: A.map(a => ((a.daily || []).find(x => x.d === d) || {}).l || 0) }));
  }
  // "last 28 days", or the day it stops at if the daily numbers have fallen behind
  const when = () => { const L = days(), d = L.length && L[L.length - 1].d; return d && Date.now() - Date.parse(d) > 3.5 * DAY ? `${span} days up to ${day(d, { day: "numeric", month: "short" })}` : `last ${span} days`; };
  const sum = (l, f) => l.reduce((z, x) => z + f(x), 0), games = () => (D.stats && D.stats.games) || [];
  // how much a game's visits grew since the oldest saved day in the last week
  function grown(name) { const h = ((D.hist && D.hist.days) || []).filter(x => x.g && name in x.g).slice(-8); return h.length > 1 ? [h[h.length - 1].g[name] - h[0].g[name], (Date.parse(h[h.length - 1].d) - Date.parse(h[0].d)) / DAY] : null; }
  function fans(name) { const h = ((D.hist && D.hist.days) || []).filter(x => x.ig && name in x.ig).slice(-8); return h.length > 1 ? [h[h.length - 1].ig[name] - h[0].ig[name], (Date.parse(h[h.length - 1].d) - Date.parse(h[0].d)) / DAY] : null; }
  const up = x => { if (!x) return ""; const [n, d] = x, t = d === 1 ? "since yesterday" : `in ${d} days`; return n ? `<em class="${n > 0 ? "up" : "dn"}">${n > 0 ? "▲" : "▼"} ${full(Math.abs(n))} ${t}</em>` : `<em>No change ${t}</em>`; };

  // ---------- pieces ----------
  const tile = (n, l, sub = "") => `<div class="dt"><small>${l}</small><b>${n}</b><span>${sub}</span></div>`;
  const spans = () => `<div class="dseg" role="group" aria-label="How many days">${[7, 28].map(n => `<button data-span="${n}" class="${span === n ? "on" : ""}">${n} days</button>`).join("")}</div>`;
  function chart() {
    const L = days(), A = accs(); if (!L.length) return `<section class="dc"><h3>Views each day</h3><p>Daily numbers aren't ready yet.</p></section>`;
    const at = pick && L.find(x => x.d === pick) || L[L.length - 1], W = Math.max(260, Math.min(620, (s.clientWidth || 393) - 60)), H = 150, L0 = 38, top = Math.max(1, ...L.map(x => sum(x.v, y => y)));
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1e6].find(q => q * 3 >= top) || top / 3, max = step * Math.ceil(top / step), y = v => H - v / max * (H - 8), slot = (W - L0) / L.length, bw = Math.min(24, slot - 2);
    const grid = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step).map(v => `<line x1="${L0}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="${L0 - 6}" y="${y(v) + 4}" text-anchor="end">${big(v)}</text>`).join("");
    const bars = L.map((x, i) => {
      const X = L0 + i * slot + (slot - bw) / 2; let base = 0; const last = x.v.reduce((z, v, k) => v ? k : z, -1);
      return `<g class="${x.d === at.d ? "on" : ""}">` + x.v.map((v, k) => { if (!v) return ""; const y1 = y(base) - (base ? 2 : 0); base += v; const y0 = Math.min(y(base), y1 - 1), r = k === last ? Math.min(4, bw / 2, y1 - y0) : 0; return `<path fill="${A[k].col}" d="M${X} ${y1}V${y0 + r}Q${X} ${y0} ${X + r} ${y0}H${X + bw - r}Q${X + bw} ${y0} ${X + bw} ${y0 + r}V${y1}Z"/>`; }).join("") + "</g>";
    }).join("");
    const every = Math.ceil(L.length / 5), ticks = L.map((x, i) => (L.length - 1 - i) % every ? "" : `<text x="${Math.min(W - 22, L0 + i * slot + slot / 2)}" y="${H + 17}" text-anchor="middle">${day(x.d, { day: "numeric", month: "short" })}</text>`).join("");
    return `<section class="dc"><div class="dh"><h3>Views each day</h3><button class="dlink" data-table>${table ? "Show chart" : "Show numbers"}</button></div>
      <div class="dread"><b>${day(at.d, { weekday: "short", day: "numeric", month: "short" })}: ${full(sum(at.v, x => x))} views</b>${A.map((a, k) => `<span><i style="background:${a.col}"></i>${esc(a.name)} <u>${full(at.v[k])}</u></span>`).join("")}</div>
      ${table ? `<div class="dtab"><table><thead><tr><th>Day</th>${A.map(a => `<th>${esc(a.name)}</th>`).join("")}<th>Likes</th></tr></thead><tbody>${L.slice().reverse().map(x => `<tr><td>${day(x.d, { day: "numeric", month: "short" })}</td>${x.v.map(v => `<td>${full(v)}</td>`).join("")}<td>${full(sum(x.l, y => y))}</td></tr>`).join("")}</tbody></table></div>`
        : `<svg class="dsvg" width="${W}" height="${H + 24}" viewBox="0 0 ${W} ${H + 24}" role="img" aria-label="Views each day, ${many(sum(L, x => sum(x.v, y => y)), "view")} in total" data-l0="${L0}" data-slot="${slot}">${grid}${bars}${ticks}</svg><p class="dtip">Touch a day to see its numbers.</p>`}</section>`;
  }
  const pic = n => { const g = (P.games() || []).find(x => x.name === n); return g ? g.img : ""; };
  const row = g => `<button class="dg" data-game="${esc(g.name)}"><span class="dic" style="background-image:url(${esc(pic(g.name))})"></span><span class="dn"><b>${esc(g.name)}</b><small>${g.playing ? `${full(g.playing)} playing now` : "Nobody playing now"}</small></span><span class="dv"><b>${big(g.visits)}</b><small>visit${g.visits === 1 ? "" : "s"}</small></span></button>`;
  const post = (p, i) => `<a class="dp" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="rank">${i + 1}</span><span class="dn"><b>${esc(p.hook)}</b><small><i style="background:${p.acc.col}"></i>${esc(p.acc.name)} · ${new Date(p.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}${p.reel ? "" : " · picture"}</small></span><span class="dv"><b>${big(p.views)}</b><small>${many(p.likes, "like")}</small></span></a>`;
  const posts = () => { const A = accs(); return A.flatMap(a => (a.posts || []).filter(p => D.ig.at - p.at < span * DAY).map(p => Object.assign({ acc: a }, p))); };
  const waiting = () => { const q = D.queue && D.queue.vaultbreakersroblox; return q ? q.filter(x => !x.posted).length : null; };

  function pageAll() {
    const L = days(), A = accs(), G = games(), v = sum(L, x => sum(x.v, y => y)), l = sum(L, x => sum(x.l, y => y)), f = sum(A, a => a.followers || 0), vis = sum(G, g => g.visits), on = sum(G, g => g.playing);
    return `${spans()}<div class="dts">${tile(D.ig ? big(v) : "?", "Instagram views", when())}${tile(D.ig ? big(l) : "?", "Instagram likes", when())}${tile(D.ig ? big(f) : "?", "Followers", `on ${A.length} accounts`)}${tile(D.stats ? big(vis) : "?", "Roblox visits", on ? `${full(on)} playing now` : `in ${G.length} games`)}</div>
      ${chart()}
      <section class="dc"><h3>My Roblox games</h3>${G.length ? G.slice().sort((a, b) => b.playing - a.playing || b.visits - a.visits).map(row).join("") : "<p>The game numbers aren't ready yet.</p>"}</section>
      <section class="dc"><h3>Best posts, last ${span} days</h3>${posts().sort((a, b) => b.views - a.views).slice(0, 3).map(post).join("") || "<p>No posts in this time.</p>"}</section>`;
  }
  function pageGames() {
    const G = games(); if (!G.length) return `<section class="dc"><p>The game numbers aren't ready yet.</p></section>`;
    return `<div class="dts">${tile(big(sum(G, g => g.visits)), "Visits in total", `in ${G.length} games`)}${tile(full(sum(G, g => g.playing)), "Playing now", ago(D.stats.at))}</div>` + G.slice().sort((a, b) => b.playing - a.playing || b.visits - a.visits).map(g => {
      const votes = g.up + g.down;
      return `<section class="dc" id="dg-${esc(g.name.replace(/\W/g, ""))}"><div class="dgt"><span class="dic big" style="background-image:url(${esc(pic(g.name))})"></span><div><h3>${esc(g.name)}</h3><small>Updated ${ago(Date.parse(g.updated))}</small></div></div>
        <div class="d4"><div><b>${big(g.visits)}</b><small>visits</small></div><div><b>${full(g.playing)}</b><small>playing</small></div><div><b>${big(g.favorites)}</b><small>favourites</small></div><div><b>${votes ? Math.round(g.up / votes * 100) + "%" : "–"}</b><small>${votes ? `liked it (${full(votes)})` : "no votes"}</small></div></div>
        ${up(grown(g.name))}<button class="dbtn" data-place="${esc(g.place || "")}">Open on Roblox</button></section>`; }).join("");
  }
  function pageInsta() {
    const A = accs(), L = days(); if (!A.length) return `<section class="dc"><p>The Instagram numbers aren't ready yet.</p></section>`;
    const w = waiting(), all = posts().sort((a, b) => sort === "views" ? b.views - a.views : sort === "likes" ? b.likes - a.likes : b.at - a.at);
    return spans() + A.map((a, k) => `<section class="dc"><div class="dh"><h3><i class="dot" style="background:${a.col}"></i>${esc(a.name)}</h3><a class="dlink" href="https://www.instagram.com/${esc(a.name)}/" target="_blank" rel="noopener">Open</a></div>
        <div class="d4"><div><b>${big(a.followers)}</b><small>follower${a.followers === 1 ? "" : "s"}</small></div><div><b>${big(sum(L, x => x.v[k]))}</b><small>views</small></div><div><b>${big(sum(L, x => x.l[k]))}</b><small>likes</small></div><div><b>${big(a.media || a.posts.length)}</b><small>posts ever</small></div></div>
        ${up(fans(a.name))}${a.name === "vaultbreakersroblox" && w != null ? `<p class="dq">${w ? `${many(w, "Reel")} ready and waiting to post` : "No Reels waiting to post"}</p>` : ""}</section>`).join("") + chart()
      + `<section class="dc"><h3>Posts, last ${span} days</h3><div class="dseg" role="group" aria-label="Sort posts">${[["views", "Most views"], ["likes", "Most likes"], ["new", "Newest"]].map(([k, t]) => `<button data-sort="${k}" class="${sort === k ? "on" : ""}">${t}</button>`).join("")}</div>${all.map(post).join("") || "<p>No posts in this time.</p>"}</section>`;
  }

  function draw() {
    if (!s || !s.isConnected || !s.classList.contains("dash")) return;
    const box = s.querySelector(".dbody"), y = box.scrollTop, none = !D || !(D.stats || D.ig);
    s.querySelectorAll(".dtabs button").forEach(b => { b.classList.toggle("on", b.dataset.tab === tab); b.setAttribute("aria-pressed", b.dataset.tab === tab); });
    s.querySelector(".dat").innerHTML = busy ? "Getting the newest numbers…" : failed.length && !none ? "No connection. These are the last numbers saved." : none ? "" : `Roblox ${D.stats ? ago(D.stats.at) : "not ready"} · Instagram ${D.ig ? ago(D.ig.at) : "not ready"}`;
    s.querySelector("[data-again]").classList.toggle("spin", busy);
    box.innerHTML = none ? `<section class="dc"><p>${busy ? "Loading…" : "I couldn't get the numbers. Check your internet, then tap the arrow at the top."}</p></section>` : (tab === "games" ? pageGames() : tab === "insta" ? pageInsta() : pageAll()) + `<p class="dfoot">Roblox numbers refresh every hour. Instagram refreshes once a day, around 12:40, and counts a day after it ends.</p>`;
    box.scrollTop = y;
    const on = (q, f) => box.querySelectorAll(q).forEach(b => { b.onclick = () => f(b); });
    on("[data-span]", b => { span = +b.dataset.span; pick = null; P.beep(700, .04); draw(); });
    on("[data-sort]", b => { sort = b.dataset.sort; P.beep(700, .04); draw(); });
    on("[data-table]", () => { table = !table; draw(); });
    on("[data-game]", b => { tab = "games"; P.beep(700, .04); draw(); const c = box.querySelector("#dg-" + b.dataset.game.replace(/\W/g, "")); box.scrollTop = c ? c.offsetTop - box.offsetTop - 10 : 0; });
    on("[data-place]", b => window.open("https://www.roblox.com/games/" + b.dataset.place, "_blank", "noopener"));
    const g = box.querySelector(".dsvg");
    if (g) { const L = days(), hit = e => { const r = g.getBoundingClientRect(), i = Math.max(0, Math.min(L.length - 1, Math.floor(((e.clientX - r.left) * g.viewBox.baseVal.width / r.width - g.dataset.l0) / g.dataset.slot))); if (L[i].d !== pick) { pick = L[i].d; read(g, L[i], i); } }; g.onpointerdown = hit; g.onpointermove = hit; }
  }
  function read(g, x, i) {   // only the day's line changes, so your finger can keep sliding
    g.querySelectorAll("g").forEach((q, k) => q.classList.toggle("on", k === i)); const r = s.querySelector(".dread");
    r.querySelector("b").textContent = `${day(x.d, { weekday: "short", day: "numeric", month: "short" })}: ${full(sum(x.v, y => y))} views`; r.querySelectorAll("u").forEach((u, k) => { u.textContent = full(x.v[k]); });
  }
  function open(same) {
    s = P.screen("Dashboard", `<div class="dtop"><div class="dtabs">${[["all", "All"], ["games", "Games"], ["insta", "Instagram"]].map(([k, t]) => `<button data-tab="${k}">${t}</button>`).join("")}</div><button class="dre" data-again aria-label="Get the newest numbers"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 0 7.700 10h-2.900A5.300 5.300 0 1 1 12 6.700c1.500 0 2.800.6 3.700 1.600L13 11h8V3l-3.300 3.300A8 8 0 0 0 12 4z"/></svg></button></div><div class="dat" role="status"></div><div class="dbody"></div>`, "tt dash", same, () => open(true));
    s.querySelectorAll("[data-tab]").forEach(b => { b.onclick = () => { tab = b.dataset.tab; P.beep(700, .04); draw(); s.querySelector(".dbody").scrollTop = 0; }; });
    s.querySelector("[data-again]").onclick = () => { P.beep(820, .05); load(); };
    if (!D) try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    load(); const t = setInterval(() => { if (!document.hidden) load(); }, 300000), z = () => draw(); addEventListener("resize", z);
    P.onLeave(() => { clearInterval(t); removeEventListener("resize", z); });
  }
  return { setup: p => { P = p; }, open };
})();
