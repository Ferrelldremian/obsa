"use strict";
// Shared by the everyday apps. Everything is kept on this phone (localStorage), under drex-plan, drex-money, drex-lists and drex-today.
const $ = i => document.getElementById(i), all = (q, f) => document.querySelectorAll(q).forEach(f), esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const D = {
  get(k, d) { try { return Object.assign(d, JSON.parse(localStorage.getItem("drex-" + k) || "{}")); } catch (e) { return d; } },
  put(k, v) { try { localStorage.setItem("drex-" + k, JSON.stringify(v)); return true; } catch (e) { D.toast("This phone's storage is full. That wasn't saved."); return false; } },
  id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  // days as "2026-12-31", in the phone's own time
  day(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; },
  date: s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); },
  add(s, n) { const d = D.date(s); d.setDate(d.getDate() + n); return D.day(d); },
  diff: (a, b) => Math.round((D.date(a) - D.date(b)) / 864e5),
  say(s) { const n = D.diff(s, D.day()), d = D.date(s); return n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : n > 1 && n < 7 ? d.toLocaleDateString("en-GB", { weekday: "long" }) : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...(d.getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) }); },
  time(t) { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`; },
  // the DREX phone around this page, if there is one
  phone() { try { return parent !== window && parent.Phone && parent.Phone.day || null; } catch (e) { return null; } },
  // Today, the planner, lists and going out are one app called Planner (1 Jan 2027). Every page shows the same row of tabs. replace() keeps the phone's back button right.
  NAV: [["today", "Today"], ["todo", "To do"], ["week", "Timetable"], ["days", "Countdown"], ["lists", "Lists"], ["out", "Going out"]],
  nav(on, here) {
    let n = $("nav"); if (!n) { n = document.createElement("nav"); n.id = "nav"; n.className = "tabs"; n.setAttribute("aria-label", "Planner"); document.body.prepend(n); let g = false; try { g = !!localStorage.getItem("drex-guest") && !(D.phone() && D.phone().user()); } catch (e) {}
      n.innerHTML = D.NAV.filter(([k]) => k !== "out" || !g || on === "out").map(([k, l]) => `<button data-nav="${k}">${l}</button>`).join(""); n.onclick = e => { const b = e.target.closest("[data-nav]"); if (!b || b.classList.contains("on")) return; const k = b.dataset.nav; if (here && here(k)) return; location.replace(({ todo: "plan", week: "plan", days: "plan" }[k] || k) + ".html" + (k === "week" || k === "days" ? "#" + k : "")); }; }
    n.querySelectorAll("button").forEach(b => { const y = b.dataset.nav === on; b.classList.toggle("on", y); y ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); if (y && D.navAt !== on) { D.navAt = on; n.scrollLeft = b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2; } });
  },
  open(id) {
    if (["today", "plan", "lists", "out"].includes(id) && $("nav")) { location.replace(id + ".html"); return true; } try { if (parent !== window && parent.Phone) { parent.Phone.openApp(id); return true; } } catch (e) {} const f = { plan: "plan.html", money: "money.html", lists: "lists.html", scan: "scan.html", today: "today.html", tools: "tools.html", out: "out.html" }[id]; if (f) location.href = f; return !!f; },
  sheet(html, f) { D.shut(); const v = document.createElement("div"); v.className = "veil"; v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; document.body.append(v); v.onclick = e => { if (e.target === v) return D.shut(); const a = e.target.closest("[data-do]"); if (a && f(a.dataset.do, a, v) !== 1) D.shut(); }; const i = v.querySelector("[autofocus]"); if (i) i.focus(); return v; },
  shut() { all(".veil", v => v.remove()); },
  toast(t, undo) { all(".toast", x => x.remove()); const e = document.createElement("div"); e.className = "toast"; e.setAttribute("role", "status"); e.textContent = t; if (undo) { const b = document.createElement("button"); b.textContent = "Undo"; b.onclick = () => { e.remove(); undo(); }; e.append(b); } document.body.append(e); clearTimeout(D.tt); D.tt = setTimeout(() => e.remove(), undo ? 6000 : 2600); },
  async share(text, title) { try { if (navigator.share) { await navigator.share({ title, text }); return; } } catch (e) { if (e.name === "AbortError") return; } try { await navigator.clipboard.writeText(text); D.toast("Copied. Paste it anywhere"); } catch (e) { D.sheet(`<h3>${esc(title)}</h3><textarea class="in" rows="9" readonly style="margin-top:10px">${esc(text)}</textarea><button class="go" data-do="x">Done</button>`, () => {}); } },
  // choose DREX people. on: names already in. add(id) gives true when it worked
  async invite(title, sub, on, add, end) {
    const ph = D.phone(), v = D.sheet(`<h3>${esc(title)}</h3><p class="dim">${esc(sub)}</p><input class="in" id="q" placeholder="Search" aria-label="Search people" autocomplete="off" style="margin-top:12px"><div id="pl"><p class="none">Loading…</p></div><button class="go l" data-do="x">Done</button>`, (a, b) => { if (a === "x") return void (end && end()); b.disabled = true; b.querySelector(".r").textContent = "…"; add(a).then(ok => { if (!b.isConnected) return; b.querySelector(".r").textContent = ok ? "Added" : "Add"; b.disabled = ok; }); return 1; });
    let P = []; try { P = [...(await ph.people()).values()].filter(u => u.id !== ph.user().id); } catch (e) {} if (!v.isConnected) return; const show = q => { const X = P.filter(u => ((u.name || "") + " " + (u.username || "")).toLowerCase().includes(q)).slice(0, 40); $("pl").innerHTML = X.map(u => { const y = on.includes(u.name || u.username); return `<button class="row" data-do="${u.id}" ${y ? "disabled" : ""}><span class="g"><b>${esc(u.name || u.username)}</b><small>@${esc(u.username || "")}</small></span><span class="r" style="color:var(--ac)">${y ? "Added" : "Add"}</span></button>`; }).join("") || `<p class="none">Nobody found.</p>`; }; show(""); $("q").oninput = () => show($("q").value.trim().toLowerCase());
  },
  OUT: "⌁ ",   // shared lists whose name starts with this are plans of the Going out tab
  file(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3e4); },
  // ---------- money, always in sen, never in broken numbers ----------
  sen(t) { const s = String(t).replace(/[^\d.,-]/g, "").replace(/,(\d{1,2})$/, ".$1").replace(/,/g, ""), n = Math.round(parseFloat(s) * 100); return Number.isFinite(n) ? n : NaN; },
  rm: (n, plain) => (n < 0 ? "−" : "") + (plain ? "" : "RM ") + (Math.abs(n) / 100).toLocaleString("en-MY", { minimumFractionDigits: Math.abs(n) % 100 ? 2 : 0, maximumFractionDigits: 2 }),
  // ---------- what's in the planner, for Today and for the reminders ----------
  plan: () => D.get("plan", { tasks: [], tt: {}, count: [], cal: 0 }),
  money: () => D.get("money", { bud: null, tx: [], goals: [], debts: [], me: "" }),
  // the budget period we're in: from which day, how much is spent, how many days are left (today counts)
  left(M) { if (!M.bud) return null; const t = D.day(), d = D.date(t), from = M.bud.k === "m" ? t.slice(0, 8) + "01" : D.add(t, -((d.getDay() + 6) % 7)), to = M.bud.k === "m" ? D.day(new Date(d.getFullYear(), d.getMonth() + 1, 0)) : D.add(from, 6), out = M.tx.filter(x => !x.in && x.d >= from && x.d <= to).reduce((a, x) => a + x.a, 0), days = D.diff(to, t) + 1; return { from, to, out, left: M.bud.v - out, days, today: M.tx.filter(x => !x.in && x.d === t).reduce((a, x) => a + x.a, 0) }; },
  // "maths homework friday 5pm" -> { t: "maths homework", d: "2027-01-01", tm: "17:00" }
  read(text, now = new Date()) {
    let t = " " + text.trim() + " ", d = "", tm = ""; const T = D.day(now), W = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], M = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], cut = (re, f) => { const m = re.exec(t); if (m && f(m) !== false) t = t.slice(0, m.index) + " " + t.slice(m.index + m[0].length); };
    const wk = "(sun(?:day)?|mon(?:day)?|tue(?:s(?:day)?)?|wed(?:nesday)?|thu(?:r(?:s(?:day)?)?)?|fri(?:day)?|sat(?:urday)?)", mo = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
    cut(/\s(?:at |by )?(\d{1,2})(?:[:.](\d{2}))?\s?(am|pm)(?=\s)/i, m => { let h = +m[1]; if (h > 12 || h < 1 || +(m[2] || 0) > 59) return false; h = h % 12 + (/pm/i.test(m[3]) ? 12 : 0); tm = String(h).padStart(2, "0") + ":" + (m[2] || "00"); });
    if (!tm) cut(/\s(?:at |by )?([01]?\d|2[0-3]):([0-5]\d)(?=\s)/, m => { tm = m[1].padStart(2, "0") + ":" + m[2]; });
    cut(/\s(?:by |on |due )?(day after tomorrow|today|tonight|tomorrow|tmr|tmrw)(?=\s)/i, m => { const k = m[1].toLowerCase(); d = D.add(T, k[0] === "d" ? 2 : /^tom|^tm/.test(k) ? 1 : 0); if (k === "tonight" && !tm) tm = "20:00"; });
    if (!d) cut(/\sin (\d{1,3}) (day|week)s?(?=\s)/i, m => { d = D.add(T, m[1] * (/w/i.test(m[2]) ? 7 : 1)); });
    const md = (a, b, y) => { const k = M.indexOf(b.slice(0, 3).toLowerCase()); let x = new Date(y ? +y : now.getFullYear(), k, +a); if (x.getMonth() !== k) return false; if (!y && D.day(x) < T) x = new Date(now.getFullYear() + 1, k, +a); d = D.day(x); };
    if (!d) cut(new RegExp(`\\s(?:by |on |due )?(\\d{1,2})(?:st|nd|rd|th)? ${mo}(?: (20\\d\\d))?(?=\\s)`, "i"), m => md(m[1], m[2], m[3])); if (!d) cut(new RegExp(`\\s(?:by |on |due )?${mo} (\\d{1,2})(?:st|nd|rd|th)?(?=\\s)`, "i"), m => md(m[2], m[1]));
    if (!d) cut(/\s(?:by |on |due )?(\d{1,2})\/(\d{1,2})(?=\s)/, m => m[2] >= 1 && m[2] <= 12 ? md(m[1], M[m[2] - 1]) : false);
    if (!d) cut(new RegExp(`\\s(?:by |on |due )?(next )?${wk}(?=\\s)`, "i"), m => { if (/\b(the|a|an|my)$/i.test(t.slice(0, m.index)) || /^(sun|sat|wed)$/i.test(m[2]) && !/^\s(by|on|due|next)/i.test(m[0]) && m.index + m[0].length < t.trimEnd().length) return false; const k = W.indexOf(m[2].slice(0, 3).toLowerCase()); let n = (k - now.getDay() + 7) % 7 || 7; if (m[1] && n < 7 && k >= 1 && now.getDay() >= 1 && k > now.getDay()) n += 7; d = D.add(T, n); });
    if (tm && !d) d = tm > `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}` ? T : D.add(T, 1);
    t = t.replace(/\s+/g, " ").trim(); return { t: t ? t[0].toUpperCase() + t.slice(1) : "", d, tm };
  },
  done(P, k) { const x = P.tasks.find(q => q.i === k); if (!x) return; if (x.done) x.done = 0; else { x.done = Date.now(); if (x.rep && x.d) { let d = x.d; do d = D.add(d, x.rep === "d" ? 1 : 7); while (d < D.day()); P.tasks.push({ ...x, i: D.id(), d, done: 0, rung: 0 }); } } D.put("plan", P); return x; },
};
addEventListener("keydown", e => { if (e.key === "Escape") D.shut(); });
