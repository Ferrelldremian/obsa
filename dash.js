// Dashboard: every Roblox game and both Instagram accounts in one app. Only the owner sees it (hid() in phone.js).
// Numbers: stats.json and history.json (titan-data branch, saved every hour by tools/titan/stats.py) and insta.json and queue.json
// (titan-insta branch, refreshed twice a day by the "Titan calls at 12 45" and "Evening Instagram numbers" tasks). Videos left to post: posting.json on titan-insta (what
// the posting tasks will post and when) and videos/shorts/*.txt on main (car Shorts, ticked off after each post). See stock().
const Dash = (() => {
  const RAW = "https://raw.githubusercontent.com/Ferrelldremian/obsa/", KEY = "drex-dash", DAY = 86400000;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const full = n => Math.round(n || 0).toLocaleString("en-US"), big = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e4 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : full(n);
  const many = (n, w) => `${full(n)} ${w}${n === 1 ? "" : "s"}`;
  const ago = t => { const m = Math.max(0, Date.now() - t) / 60000; return m < 2 ? "just now" : m < 60 ? `${m | 0} min ago` : m < 1440 ? `${m / 60 | 0} h ago` : `${m / 1440 | 0} day${m < 2880 ? "" : "s"} ago`; };
  const COL = ["#3987e5", "#d95926", "#2ea37c", "#b06be0"], day = (d, o) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", Object.assign({ timeZone: "UTC" }, o));
  let P, D = null, tab = "all", span = 28, whole = false, sort = "views", table = false, pick = null, s, busy = false, failed = [];

  const get = async (branch, f, txt) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(`${RAW}${branch}/${f}?t=${Date.now() / 60000 | 0}`, { signal: c.signal, cache: "no-store" }); if (!r.ok) throw 0; return await (txt ? r.text() : r.json()); } finally { clearTimeout(t); } };
  const SH = "videos/shorts/", VID = { plan: ["titan-insta", "posting.json"], caps: ["main", SH + "captions.txt", 1], "posted.txt": ["main", SH + "posted.txt", 1], "posted_first_yt.txt": ["main", SH + "posted_first_yt.txt", 1], "posted_second_yt.txt": ["main", SH + "posted_second_yt.txt", 1] };
  async function load() {
    if (busy) return; busy = true; draw();
    const want = { stats: ["titan-data", "stats.json"], hist: ["titan-data", "history.json"], ig: ["titan-insta", "insta.json"], queue: ["titan-insta", "queue.json"], ...VID }, got = {};
    failed = [];
    await Promise.all(Object.entries(want).map(([k, [b, f, txt]]) => get(b, f, txt).then(j => { got[k] = j; }, () => failed.push(k))));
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

  // ---------- videos left to post ----------
  const MY = 288e5, HOUR = 36e5, dayOf = t => new Date(t + MY).toISOString().slice(0, 10), at8 = (d, hm) => Date.parse(`${d}T${hm}:00+08:00`);   // the posting tasks run on Malaysia time
  const clock = t => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kuala_Lumpur" });
  const date8 = (t, o = { weekday: "short", day: "numeric", month: "short" }) => day(dayOf(t), o);
  const near = t => { const d = dayOf(t), n = Date.now(); return d === dayOf(n) ? "Today" : d === dayOf(n + DAY) ? "Tomorrow" : date8(t); };
  function times(slots, from, n) {   // the next n posting times from `from` on
    const out = []; let d = dayOf(from);
    for (let i = 0; i < 400 && out.length < n; i++, d = dayOf(at8(d, "12:00") + DAY)) out.push(...slots.filter(s => (!s.from || d >= s.from) && (!s.to || d <= s.to)).flatMap(s => s.t).sort().map(t => at8(d, t)).filter(t => t >= from));
    return out.slice(0, n);
  }
  // every account: how many videos are left, and when each one goes up. A set of game Reels has no list of what's posted, so each posting time that has
  // passed counts as one video, unless Instagram's own post list was read after it and shows nothing went up then.
  function stock(d = D, now = Date.now()) {
    if (!d || !d.plan) return null;
    const names = k => d[k] == null ? null : new Set(d[k].match(/^\w+\.mp4/gm) || []), caps = d.caps == null ? null : [...d.caps.matchAll(/^(\w+\.mp4): ([^#\n]*)/gm)].map(m => ({ file: m[1], title: m[2].trim() }));
    const out = d.plan.accounts.map(a => {
      const r = { name: a.name, on: a.on, what: a.what, per: 0, soon: [], loose: 0, unseen: 0, left: null };
      if (a.sets) {
        const ig = d.ig && d.ig.accounts.find(x => x.name === a.name), seen = ig && d.ig.at;
        for (const s of a.sets) {
          let i = 0; const first = Math.min(...s.slots.map(x => at8(x.from, "00:00")));
          for (const t of times(s.slots, first, 999).filter(t => t < now)) { if (i >= s.items.length) break; if (seen && seen > t + HOUR && seen - t < 26 * DAY) {   // its post list goes back 28 days
            if (ig.posts.some(p => p.at > t - 6e5 && p.at < t + HOUR)) i++; } else { i++; r.unseen++; } }
          const rest = s.items.slice(i), T = times(s.slots, now, rest.length); T.forEach((t, k) => r.soon.push({ t, title: rest[k].title, game: rest[k].game })); r.loose += rest.length - T.length;
        }
        const q = d.queue && d.queue[a.name]; if (q) r.loose += q.filter(x => !x.posted).length;   // made, but no posting time yet
        r.left = r.soon.length + r.loose;
      } else {
        const done = names(a.done); if (!done || !caps) return r;
        const rest = caps.filter(c => !done.has(c.file) && !(a.skip || []).includes(c.file)); r.left = rest.length; r.rest = rest; r.slots = a.slots; r.copies = a.copies && names(a.copies);
        if (a.on !== "YouTube") r.soon = times(a.slots, now, rest.length).map((t, k) => ({ t, title: rest[k].title }));
      }
      return r;
    });
    // YouTube takes one upload a day for both channels together: a Short the first channel already has goes to the second, otherwise the first gets a new one
    const [y1, y2] = [out.find(a => a.on === "YouTube" && !a.copies), out.find(a => a.copies)];
    if (y1 && y2 && y1.rest && y2.rest) {
      const A = y1.rest.slice(), B = y2.rest.slice(), has = new Set(y2.copies);
      for (const t of times(y1.slots, now, A.length + B.length)) { const k = B.findIndex(x => has.has(x.file)); if (k >= 0) y2.soon.push({ t, title: B.splice(k, 1)[0].title }); else if (A.length) { const x = A.shift(); has.add(x.file); y1.soon.push({ t, title: x.title }); } }
    }
    out.forEach(a => { a.soon.sort((x, y) => x.t - y.t); a.next = a.soon[0]; a.until = a.soon.length ? a.soon[a.soon.length - 1].t : 0; const e = dayOf(now + DAY); a.per = a.soon.filter(x => dayOf(x.t) === e).length; });
    return out;
  }
  async function fresh() {   // for Titan, who counts the same way
    const d = {}; await Promise.all(Object.entries({ ...VID, ig: ["titan-insta", "insta.json"], queue: ["titan-insta", "queue.json"] }).map(([k, v]) => get(...v).then(j => { d[k] = j; }, () => {}))); return stock(d);
  }
  const vcol = a => { const i = accs().find(x => x.name === a.name); return a.on === "Instagram" && i ? i.col : a.name === "FerrellDremian" ? COL[2] : COL[3]; };
  const vname = a => a.on === "Instagram" ? a.name : `${a.name} (YouTube)`;
  const vrow = a => `<button class="dg" data-vids><i class="dot" style="background:${vcol(a)}"></i><span class="dn"><b>${esc(a.name)}</b><small>${a.on} · ${esc(near2(a))}</small></span><span class="dv"><b>${a.left == null ? "?" : full(a.left)}</b><small>left</small></span></button>`;
  const near2 = a => a.left == null ? "couldn't read the list" : !a.left ? "nothing left to post" : !a.next ? "no posting time yet" : `next ${near(a.next.t) === "Today" ? "today" : near(a.next.t) === "Tomorrow" ? "tomorrow" : near(a.next.t)}, ${clock(a.next.t)}`;
  const low = a => a.left != null && (!a.next || a.until - Date.now() < 3 * DAY);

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
  const left = () => { const S = stock(); return `<section class="dc"><div class="dh"><h3>Videos left to post</h3>${S ? `<button class="dlink" data-vids>See the plan</button>` : ""}</div>${S ? S.map(vrow).join("") : "<p>The posting plan isn't ready yet.</p>"}</section>`; };
  function latest() {   // the newest finished day against the day before, the newest posts, and the last game update
    const A = accs(), L = days().slice(-2), N = L[L.length - 1], G = games().slice().sort((a, b) => Date.parse(b.updated) - Date.parse(a.updated))[0]; if (!N) return "";
    const line = A.map((a, k) => { const v = N.v[k], w = L.length > 1 ? v - L[0].v[k] : 0; return `<div class="dl"><i class="dot" style="background:${a.col}"></i><span>${esc(a.name)}</span><b>${full(v)}</b>${L.length > 1 ? `<em class="${w > 0 ? "up" : w < 0 ? "dn" : ""}">${w ? (w > 0 ? "▲ " : "▼ ") + full(Math.abs(w)) : "same"}</em>` : ""}</div>`; }).join("");
    const P3 = A.flatMap(a => (a.posts || []).map(p => Object.assign({ acc: a }, p))).sort((a, b) => b.at - a.at).slice(0, 4);
    return `<section class="dc"><h3>Latest</h3><p class="dsub">${day(N.d, { weekday: "long", day: "numeric", month: "short" })}: views, and the change in a day</p>${line}<p class="dsub">Newest posts</p>${P3.map(p => `<a class="dp" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="dn"><b>${esc(p.hook)}</b><small><i style="background:${p.acc.col}"></i>${esc(p.acc.name)} · ${near(p.at) === "Today" ? "today" : date8(p.at, { day: "numeric", month: "short" })}, ${clock(p.at)}</small></span><span class="dv">${p.views ? `<b>${big(p.views)}</b><small>${many(p.likes, "like")}</small>` : `<small>too new<br>to count</small>`}</span></a>`).join("")}${G ? `<p class="dsub">Last game update</p><div class="dl"><span>${esc(G.name)}</span><b>${ago(Date.parse(G.updated))}</b></div>` : ""}</section>`;
  }

  function pageAll() {
    const L = days(), A = accs(), G = games(), v = sum(L, x => sum(x.v, y => y)), l = sum(L, x => sum(x.l, y => y)), f = sum(A, a => a.followers || 0), vis = sum(G, g => g.visits), on = sum(G, g => g.playing);
    return `${left()}${spans()}<div class="dts">${tile(D.ig ? big(v) : "?", "Instagram views", when())}${tile(D.ig ? big(l) : "?", "Instagram likes", when())}${tile(D.ig ? big(f) : "?", "Followers", `on ${A.length} accounts`)}${tile(D.stats ? big(vis) : "?", "Roblox visits", on ? `${full(on)} playing now` : `in ${G.length} games`)}</div>
      ${latest()}${chart()}
      <section class="dc"><h3>My Roblox games</h3>${G.length ? G.slice().sort((a, b) => b.playing - a.playing || b.visits - a.visits).map(row).join("") : "<p>The game numbers aren't ready yet.</p>"}</section>
      <section class="dc"><h3>Best posts, last ${span} days</h3>${posts().sort((a, b) => b.views - a.views).slice(0, 3).map(post).join("") || "<p>No posts in this time.</p>"}</section>`;
  }
  function pageVids() {
    const S = stock(); if (!S) return `<section class="dc"><p>I couldn't get the posting plan. Check your internet, then tap the arrow at the top.</p></section>`;
    const all = S.flatMap(a => a.soon.map(x => Object.assign({ a }, x))).sort((x, y) => x.t - y.t), n = all[0], today = all.filter(x => near(x.t) === "Today").length, ig = S.filter(a => a.on === "Instagram"), unseen = sum(S, a => a.unseen);
    const by = {}; all.forEach(x => (by[dayOf(x.t)] = by[dayOf(x.t)] || []).push(x)); const D8 = Object.keys(by), show = whole ? D8 : D8.slice(0, 3), held = D.plan.held || [];
    return `<div class="dts">${tile(ig.some(a => a.left == null) ? "?" : full(sum(ig, a => a.left)), "Left on Instagram", "both accounts")}${tile(n ? clock(n.t).replace(" ", "&nbsp;") : "–", "Next post", n ? `${near(n.t)} · ${full(today)} more today` : "Nothing planned")}</div>`
      + S.map(a => `<section class="dc"><div class="dh"><h3><i class="dot" style="background:${vcol(a)}"></i>${esc(a.name)}</h3><small class="don">${a.on}</small></div>
        <div class="dleft"><b>${a.left == null ? "?" : full(a.left)}</b><span>${a.left == null ? "I couldn't read this list." : a.left ? `${esc(a.what)}${a.left === 1 ? "" : "s"} left to post${a.until ? `<br>Last one: ${date8(a.until)}` : ""}` : "Nothing left to post"}</span></div>
        ${a.next ? `<p class="dq"><u>Next</u> ${near(a.next.t)}, ${clock(a.next.t)}: ${esc(a.next.title)}${a.next.game ? ` (${esc(a.next.game)})` : ""}</p>` : ""}${a.loose ? `<p class="dq">${many(a.loose, "video")} ready without a posting time</p>` : ""}${low(a) ? `<p class="dq warn">${a.left ? "Running out soon. Ask Claude for more." : "Ask Claude for more videos."}</p>` : ""}</section>`).join("")
      + `<section class="dc"><h3>Coming up</h3>${show.map(d => `<p class="dsub">${near(by[d][0].t)}</p>${by[d].map(x => `<div class="dl up"><time>${clock(x.t)}</time><i class="dot" style="background:${vcol(x.a)}"></i><span>${esc(x.title)}<small>${esc(x.game ? x.game + " · " : "")}${esc(vname(x.a))}</small></span></div>`).join("")}`).join("") || "<p>Nothing is planned.</p>"}${D8.length > 3 ? `<button class="dbtn" data-whole>${whole ? "Show less" : `Show all ${full(D8.length)} days`}</button>` : ""}</section>`
      + (held.length ? `<section class="dc"><h3>Made, but on hold</h3>${held.map(h => `<div class="dl up"><span>${esc(h.title)}<small>${esc(h.on)} · ${esc(h.why)}</small></span></div>`).join("")}</section>` : "")
      + `<p class="dfoot">Times are Malaysia time. Both YouTube channels share one upload a day. Car Shorts are ticked off right after they go up. Game Reels count as posted at their posting time, then get checked against Instagram at the next refresh${unseen ? ` (${full(unseen)} not checked yet)` : ""}.</p>`;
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
    const S = stock() || [], all = posts().sort((a, b) => sort === "views" ? b.views - a.views : sort === "likes" ? b.likes - a.likes : b.at - a.at);
    return spans() + A.map((a, k) => `<section class="dc"><div class="dh"><h3><i class="dot" style="background:${a.col}"></i>${esc(a.name)}</h3><a class="dlink" href="https://www.instagram.com/${esc(a.name)}/" target="_blank" rel="noopener">Open</a></div>
        <div class="d4"><div><b>${big(a.followers)}</b><small>follower${a.followers === 1 ? "" : "s"}</small></div><div><b>${big(sum(L, x => x.v[k]))}</b><small>views</small></div><div><b>${big(sum(L, x => x.l[k]))}</b><small>likes</small></div><div><b>${big(a.media || a.posts.length)}</b><small>posts ever</small></div></div>
        ${up(fans(a.name))}${S.filter(x => x.on === "Instagram" && x.name === a.name && x.left != null).map(x => `<p class="dq">${x.left ? `${many(x.left, x.what)} left to post${x.next ? `, ${near2(x)}` : ""}` : "No videos left to post"}</p>`).join("")}</section>`).join("") + chart()
      + `<section class="dc"><h3>Posts, last ${span} days</h3><div class="dseg" role="group" aria-label="Sort posts">${[["views", "Most views"], ["likes", "Most likes"], ["new", "Newest"]].map(([k, t]) => `<button data-sort="${k}" class="${sort === k ? "on" : ""}">${t}</button>`).join("")}</div>${all.map(post).join("") || "<p>No posts in this time.</p>"}</section>`;
  }

  function draw() {
    if (!s || !s.isConnected || !s.classList.contains("dash")) return;
    const box = s.querySelector(".dbody"), y = box.scrollTop, none = !D || !(D.stats || D.ig);
    s.querySelectorAll(".dtabs button").forEach(b => { b.classList.toggle("on", b.dataset.tab === tab); b.setAttribute("aria-pressed", b.dataset.tab === tab); });
    s.querySelector(".dat").innerHTML = busy ? "Getting the newest numbers…" : failed.length && !none ? "No connection. These are the last numbers saved." : none ? "" : `Roblox ${D.stats ? ago(D.stats.at) : "not ready"} · Instagram ${D.ig ? ago(D.ig.at) : "not ready"}`;
    s.querySelector("[data-again]").classList.toggle("spin", busy);
    box.innerHTML = none ? `<section class="dc"><p>${busy ? "Loading…" : "I couldn't get the numbers. Check your internet, then tap the arrow at the top."}</p></section>` : (tab === "games" ? pageGames() : tab === "insta" ? pageInsta() : tab === "vids" ? pageVids() : pageAll()) + `<p class="dfoot">Roblox numbers refresh every hour. Instagram refreshes twice a day, around 12:40 PM and 10:55 PM, and counts a day after it ends.</p>`;
    box.scrollTop = y;
    const on = (q, f) => box.querySelectorAll(q).forEach(b => { b.onclick = () => f(b); });
    on("[data-span]", b => { span = +b.dataset.span; pick = null; P.beep(700, .04); draw(); });
    on("[data-sort]", b => { sort = b.dataset.sort; P.beep(700, .04); draw(); });
    on("[data-vids]", () => { tab = "vids"; P.beep(700, .04); draw(); box.scrollTop = 0; });
    on("[data-whole]", () => { whole = !whole; P.beep(700, .04); draw(); });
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
    s = P.screen("Dashboard", `<div class="dtop"><div class="dtabs">${[["all", "All"], ["vids", "Videos"], ["games", "Games"], ["insta", "Insta"]].map(([k, t]) => `<button data-tab="${k}">${t}</button>`).join("")}</div><button class="dre" data-again aria-label="Get the newest numbers"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 0 7.700 10h-2.900A5.300 5.300 0 1 1 12 6.700c1.500 0 2.800.6 3.700 1.600L13 11h8V3l-3.300 3.300A8 8 0 0 0 12 4z"/></svg></button></div><div class="dat" role="status"></div><div class="dbody"></div>`, "tt dash", same, () => open(true));
    s.querySelectorAll("[data-tab]").forEach(b => { b.onclick = () => { tab = b.dataset.tab; P.beep(700, .04); draw(); s.querySelector(".dbody").scrollTop = 0; }; });
    s.querySelector("[data-again]").onclick = () => { P.beep(820, .05); load(); };
    if (!D) try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    load(); const t = setInterval(() => { if (!document.hidden) load(); }, 300000), z = () => draw(); addEventListener("resize", z);
    P.onLeave(() => { clearInterval(t); removeEventListener("resize", z); });
  }
  return { setup: p => { P = p; }, open, stock: fresh };
})();
