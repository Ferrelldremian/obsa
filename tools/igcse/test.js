// node tools/igcse/test.js: makes every question many times and checks it. Add "show" to print one of each.
const p = require("path"), d = p.join(__dirname, "../../games/igcse/"); for (const f of ["core", "bio", "chem", "phys", "math", "know/know", "know/bio", "know/chem", "know/phys", "know/math"]) require(d + f + ".js");
let bad = 0, made = 0, fixed = 0, words = 0, wr = 0, gens = 0; const err = (w, m) => { if (bad++ < 60) console.log("BAD", w, m); };
const text = h => String(h).replace(/<\/i><i>/g, " / ").replace(/<\/?su[bp]>/g, "").replace(/<[^>]+>/g, " ");
for (const s of IG.order) for (const t of IG.S[s].topics) {
  const id = s + "/" + t.id; if (!t.notes.length) err(id, "no notes"); if (new Set(t.terms.map(x => x[0])).size !== t.terms.length || t.terms.some(x => !x[0] || !x[1])) err(id, "terms"); words += t.terms.length; wr += t.w.length;
  for (const [l, q, a, w, y] of t.q) { fixed++; const c = [a, ...w.split("|")]; if (!/^[eh]$/.test(l) || !q || c.length !== 4 || new Set(c).size !== 4 || !y) err(id, q); }
  for (const [m, q, pts] of t.w) if (m !== pts.length || m < 2) err(id, "marks: " + q);
  for (const [l, nm, f] of t.g) { gens++; let none = 0, diff = new Set(), shown = 0; for (let k = 1; k <= 1500; k++) { let o; try { o = f(IG.rand(k * 7919)); if (o) o = IG.make([l, nm, f], k * 7919); } catch (e) { err(id + "/" + nm, e.stack.slice(0, 200)); break; } if (!o) { none++; continue; } made++; diff.add(o.q);
      if (!o.q || !o.x.length || /undefined|NaN|Infinity|\[object/.test(o.q + o.x.join() + (o.c || []).join() + (o.svg || ""))) { err(id + "/" + nm, "text " + k + " " + text(o.q + " # " + o.x.join(" | "))); break; }
      if (/\+ −|− −|\+ \+|--| 1x|(^|[^\d.\w])1[xt²³]/.test(text(o.q))) { err(id + "/" + nm, "form " + text(o.q)); break; }
      if (o.f) { for (const g of o.f) if (!isFinite(g.a) || !IG.ok(g, g.a, s === "math") || !IG.ok(g, IG.read(String(+g.a.toPrecision(g.t ? 4 : 3))), s === "math") && !(s === "math" && Number.isInteger(+g.a.toPrecision(9)))) { err(id + "/" + nm, "answer " + g.a + " " + text(o.q)); k = 1e9; break; } }
      else if (!o.c || o.c.length < 3 || new Set(o.c).size !== o.c.length) { err(id + "/" + nm, "choices " + o.c); break; }
      if (o.ck && !o.ck()) { err(id + "/" + nm, "PROOF " + text(o.q)); break; }
      if (process.argv[2] === "show" && !shown++) console.log(`${id}/${nm} [${l}] ${text(o.q)}\n   ${o.f ? o.f.map(g => g.l + " " + +g.a.toPrecision(6) + " " + (g.u || "")).join("; ") : text(o.c.join(" || "))}\n   ${text(o.x.join(" > "))}`); }
    if (none > 1100) err(id + "/" + nm, "mostly empty " + none); if (diff.size < 6) console.log("few", id, nm, diff.size); }
}
// the must-know lists
let know = 0, orders = 0; for (const s of IG.order) for (const t of IG.S[s].topics) { const id = s + "/" + t.id, ids = new Set(); if (!t.know || t.know.length < 4) { err(id, "no must-know list"); continue; }
  for (const k of t.know) { know++; const l = k.text || k.title; if (ids.has(k.id)) err(id, "twice: " + l); ids.add(k.id); if (k.kind === "o") { orders++; if (k.steps.length < 3 || new Set(k.steps).size !== k.steps.length) err(id, "steps: " + l); } else if (!k.gaps.length || k.gaps.length > 8 || k.gaps.some(g => !g || g.length > 44) || (l.match(/\{/g) || []).length !== (l.match(/\}/g) || []).length) err(id, "gaps: " + l); if (/[_^{}]/.test(IG.full(k))) err(id, "sign left: " + IG.full(k)); } }
console.log({ know, orders, bad, topics: IG.order.map(s => IG.S[s].topics.length), fixed, words, written: wr, makers: gens, made }); process.exit(bad ? 1 : 0);
