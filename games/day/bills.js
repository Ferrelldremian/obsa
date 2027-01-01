"use strict";
// The Bills tab of Money: things that come back every week, month or year, out or in. Kept in drex-money under M.due.
const DUE = {
  EV: { w: "every week", m: "every month", y: "every year" },
  // the next date. day keeps the 31st: 31 January, 28 February, 31 March
  next(d, k, day) { if (k === "w") return D.add(d, 7); const x = D.date(d), m = x.getMonth() + (k === "y" ? 12 : 1), last = new Date(x.getFullYear(), m + 1, 0).getDate(); return D.day(new Date(x.getFullYear(), m, Math.min(day, last))); },
  list: () => [...(M.due || [])].sort((a, b) => a.d.localeCompare(b.d)),
  // what still goes out up to a day, every repeat counted
  until(to) { let s = 0; for (const b of M.due || []) if (!b.in) for (let d = b.d, n = 0; d <= to && n < 60; d = DUE.next(d, b.k, b.day), n++) s += b.a; return s; },
  month: l => Math.round(l.reduce((s, b) => s + b.a * (b.k === "w" ? 52 / 12 : b.k === "y" ? 1 / 12 : 1), 0)),
  row(b) { const n = D.diff(b.d, D.day()); return `<div class="row"><button class="tk" data-pay="${b.i}" aria-label="${b.in ? "Got it" : "Paid"}: ${esc(b.n)}"><i></i></button><button class="g" data-due="${b.i}"><b>${esc(b.n)}</b><small class="${n < 0 ? "over" : ""}">${n < 0 ? `${-n} day${n < -1 ? "s" : ""} late` : D.say(b.d)}, ${DUE.EV[b.k]}</small></button><span class="r${b.in ? " plus" : ""}">${b.in ? "+" : ""}${D.rm(b.a)}</span></div>`; },
  // on the Spending tab: only what's due by the day after tomorrow
  soon() { const l = DUE.list().filter(b => D.diff(b.d, D.day()) <= 2); return l.length ? `<h2>Coming up</h2><div class="card">${l.map(DUE.row).join("")}</div>` : ""; },
  html() {
    const l = DUE.list(), out = l.filter(b => !b.in), inn = l.filter(b => b.in); if (!l.length) return `<div class="none" style="padding-top:50px"><b>What comes back every month?</b>Phone, internet, rent, pocket money. Add it once. When it's paid, one tap writes it down.</div><button class="go" id="dn">Add the first one</button>`;
    return `${out.length ? `<div class="big">${D.rm(DUE.month(out))}</div><p style="font-weight:650;margin-top:6px">goes out in a normal month</p>` : ""}${inn.length ? `<p class="dim" style="margin-top:6px">${D.rm(DUE.month(inn))} comes in.</p>` : ""}${[["To pay", out], ["To get", inn]].map(([t, x]) => x.length ? `<h2>${t}</h2><div class="card">${x.map(DUE.row).join("")}</div>` : "").join("")}<p class="dim" style="margin-top:8px">Tap the circle when it's paid. It goes into Spending and moves to the next date.</p><button class="go" id="dn">Add</button>`;
  },
  bind() { if ($("dn")) $("dn").onclick = () => DUE.edit(); all("[data-due]", b => b.onclick = () => DUE.edit(M.due.find(x => x.i === b.dataset.due))); all("[data-pay]", b => b.onclick = () => { const x = M.due.find(q => q.i === b.dataset.pay), was = x.d, t = { i: D.id(), a: x.a, c: x.c, n: x.n, d: D.day(), ...(x.in ? { in: 1 } : {}), ...(x.r ? { r: x.r } : {}) }; M.tx.push(t); x.d = DUE.next(x.d, x.k, x.day); save(); draw(); D.toast(`${x.in ? "Got it" : "Paid"}. Next: ${D.say(x.d)}`, () => { M.tx = M.tx.filter(q => q !== t); x.d = was; save(); draw(); }); }); },
  edit(x) {
    let dir = x && x.in ? 1 : 0, k = x ? x.k : "m"; D.sheet(`<h3>${x ? "Change it" : "What comes back?"}</h3><div class="chips" id="uD"><button data-do="d:0" class="${dir ? "" : "on"}">I pay it</button><button data-do="d:1" class="${dir ? "on" : ""}">I get it</button></div><label class="f">Name<input class="in" id="uN" maxlength="40" value="${esc(x ? x.n : "")}" placeholder="Phone" ${x ? "" : "autofocus"}></label><div class="two"><label class="f" style="flex:1">How much<input class="in" id="uA" inputmode="decimal" placeholder="RM 0" value="${x ? D.rm(x.a, 1) : ""}"></label><label class="f" style="flex:1.2">Next time<input class="in" id="uT" type="date" value="${x ? x.d : D.day()}"></label></div><div class="chips" id="uK">${[["w", "Every week"], ["m", "Every month"], ["y", "Every year"]].map(([v, l]) => `<button data-do="k:${v}" class="${v === k ? "on" : ""}">${l}</button>`).join("")}</div><div id="uR" ${dir ? "hidden" : ""}>${claimPick("uC", x && x.r)}</div><button class="go" data-do="ok">Save</button>${x ? '<button class="go l x" data-do="del">Delete</button>' : ""}`, (a, b) => {
      if (a[1] === ":") { if (a[0] === "d") { dir = +a[2]; $("uR").hidden = !!dir; } else k = a[2]; [...b.parentNode.children].forEach(z => z.classList.toggle("on", z === b)); return 1; }
      if (a === "del") { const old = M.due; M.due = M.due.filter(z => z !== x); save(); draw(); return D.toast("Deleted", () => { M.due = old; save(); draw(); }); }
      const n = $("uN").value.trim(); if (!n) { $("uN").focus(); return 1; } const v = cash("uA"); if (!v) return 1; const d = $("uT").value || D.day(), o = { n, a: v, k, d, day: x && x.d === d ? x.day : D.date(d).getDate(), c: dir ? "Other" : "Bills", in: dir, r: dir ? "" : $("uC").value }; x ? Object.assign(x, o) : (M.due = M.due || []).push({ i: D.id(), ...o }); save(); draw(); });
  },
};
