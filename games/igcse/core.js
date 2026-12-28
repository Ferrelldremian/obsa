"use strict";
// IGCSE: small tools shared by the question makers. Runs in the browser and in node (tools/igcse/test.js).
// A question maker is a function (R) => question, where R is random numbers from a seed, so the same id and seed always give the same question.
// Question: { q: text, f: [{ l: label, a: number, t: tolerance, u: unit }] or c: [right, wrong, wrong, wrong], x: [steps], nc: 1 no calculator / 0 calculator, svg, any: 1 fields in any order, ck: proof for the test }
const IG = globalThis.IG = { S: {}, order: ["bio", "chem", "phys", "math"] };
(() => {
  IG.rand = seed => {
    let s = seed | 0; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const R = { r, i: (a, b) => a + Math.floor(r() * (b - a + 1)), nz: (a, b) => { let v; do v = R.i(a, b); while (!v); return v; }, p: l => l[Math.floor(r() * l.length)], sh: l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, two: (a, b) => { const x = R.i(a, b); let y; do y = R.i(a, b); while (y === x); return x < y ? [x, y] : [y, x]; } };
    return R;
  };
  // numbers as text, with a real minus sign and thin spaces in long numbers
  const n = IG.n = v => { v = +(+v).toPrecision(12); let s = String(Math.abs(v)); if (/e/.test(s)) { const [m, e] = v.toExponential().replace("-", v < 0 ? "−" : "-").split("e"); return `${m} × 10<sup>${n(+e)}</sup>`; } const [w, d] = s.split("."); s = (w.length > 4 ? w.replace(/\B(?=(\d{3})+$)/g, " ") : w) + (d ? "." + d : ""); return (v < 0 ? "−" : "") + s; };
  IG.sf = (v, k = 3) => { if (!v) return "0"; const a = Math.abs(v); if (a >= 1e6 || a < 1e-3) { const [m, e] = v.toExponential(k - 1).split("e"); return `${n(+m)} × 10<sup>${n(+e)}</sup>`; } return n(+v.toPrecision(k)); };
  IG.near = (v, k = 3) => Math.abs(v - +v.toPrecision(k)) < Math.abs(v) * 1e-9 ? "" : ` (to ${k} s.f.)`;
  const gcd = IG.gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  IG.fr = (a, b = 1) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? n(a) : `${a < 0 ? "−" : ""}<span class="fr"><i>${Math.abs(a)}</i><i>${b}</i></span>`; };
  IG.over = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹"; IG.sup = k => (k < 0 ? "⁻" : "") + String(Math.abs(k)).split("").map(d => SUP[d]).join("");
  // poly([2,-3,1]) is 2x² − 3x + 1
  IG.poly = (c, x = "x") => { const d = c.length - 1; let s = ""; c.forEach((k, i) => { if (!k) return; const p = d - i, a = Math.abs(k); s += (s ? (k < 0 ? " − " : " + ") : k < 0 ? "−" : "") + (a === 1 && p ? "" : n(a)) + (p ? x + (p > 1 ? IG.sup(p) : "") : ""); }); return s || "0"; };
  IG.lin = (a, b, x = "x") => IG.poly([a, b], x);
  IG.br = (r, x = "x") => r ? `(${x} ${r > 0 ? "−" : "+"} ${n(Math.abs(r))})` : x;   // the factor whose root is r
  IG.pm = v => v < 0 ? `− ${n(-v)}` : `+ ${n(v)}`;
  IG.b = v => v < 0 ? `(${n(v)})` : n(v);
  IG.mc = (right, wrong) => { const c = [String(right)]; for (const w of wrong) if (!c.includes(String(w)) && c.length < 4) c.push(String(w)); return c; };
  IG.vec = (a, b) => { const p = (k, u) => (Math.abs(k) === 1 ? "" : n(Math.abs(k))) + `<b>${u}</b>`; return !a && !b ? "0" : (a ? (a < 0 ? "−" : "") + p(a, "i") : "") + (b ? (a ? (b < 0 ? " − " : " + ") : b < 0 ? "−" : "") + p(b, "j") : ""); };
  // what someone typed as a number: 3/4, 1,200, 2.5e3, 2.5x10^3, 4√3, 2π
  IG.read = t => {
    t = String(t).toLowerCase().replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(/,/g, ".").replace(/^[a-zθ]=/, "").replace(/×|\*/g, "x").replace(/x10\^?\(?([-+]?\d+)\)?/, "e$1").replace(/π/g, "pi").replace(/√\(?(\d+(?:\.\d+)?)\)?/g, (m, k) => "r" + k);
    const one = s => { const m = /^([-+]?)(\d*\.?\d*(?:e[-+]?\d+)?)(r\d+(?:\.\d+)?)?(pi)?$/.exec(s); if (!m || !(m[2] || m[3] || m[4])) return NaN; const v = (m[2] ? +m[2] : 1) * (m[3] ? Math.sqrt(+m[3].slice(1)) : 1) * (m[4] ? Math.PI : 1); return m[1] === "-" ? -v : v; };
    const m = t.replace(/[^\d.eprix/+-]+$/, "").replace(/^\((.*)\)$/, "$1").split("/"); if (m.length > 2) return NaN; return m.length === 2 ? one(m[0]) / one(m[1]) : one(m[0]);
  };
  // right if it rounds to the answer: whole-number answers have to be exact, the others within 1%
  // (in science a long whole number like 8 983 may also be given to 3 significant figures)
  IG.ok = (f, v, strict) => { if (!isFinite(v)) return false; const whole = Number.isInteger(+f.a.toPrecision(9)) && Math.abs(f.a) < 1e5 && (strict || +f.a.toPrecision(3) === f.a), t = f.t != null ? f.t : whole ? 1e-6 : Math.abs(f.a) * .0101 + 1e-12; return Math.abs(v - f.a) <= t; };
  // pictures
  IG.graph = (pts, o) => { const W = 300, H = 170, L = 40, B = 32, mx = o.x, my = o.y, X = v => L + v / mx * (W - L - 14), Y = v => H - B - v / my * (H - B - 14); let s = ""; for (let i = 0; i <= o.nx; i++) { const v = mx / o.nx * i; s += `<path d="M${X(v)} ${Y(0)}V14" class="gl"/><text x="${X(v)}" y="${H - B + 14}" text-anchor="middle">${+v.toFixed(2)}</text>`; } for (let i = 0; i <= o.ny; i++) { const v = my / o.ny * i; s += `<path d="M${L} ${Y(v)}H${W - 14}" class="gl"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end">${+v.toFixed(2)}</text>`; } return `<svg viewBox="0 0 ${W} ${H}" class="pic" role="img" aria-label="${o.al}">${s}<path d="M${pts.map(p => X(p[0]) + " " + Y(p[1])).join("L")}" class="ln"/><text x="${(W + L) / 2}" y="${H - 3}" text-anchor="middle">${o.lx}</text><text x="11" y="${(H - B) / 2 + 6}" text-anchor="middle" transform="rotate(-90 11 ${(H - B) / 2 + 6})">${o.ly}</text></svg>`; };
  IG.sector = (th, r, o = {}) => { const q = 62, cx = th > 2 ? 100 : 60, cy = 82, a0 = 0, x = cx + q * Math.cos(-th), y = cy + q * Math.sin(-th), big = th > Math.PI ? 1 : 0; return `<svg viewBox="0 0 200 104" class="pic sm" role="img" aria-label="Sector of a circle"><path d="M${cx} ${cy}L${cx + q} ${cy}A${q} ${q} 0 ${big} 0 ${x} ${y}Z" class="${o.seg ? "o" : "sh"}"/>${o.seg ? `<path d="M${cx + q} ${cy}A${q} ${q} 0 ${big} 0 ${x} ${y}Z" class="sh"/>` : ""}<text x="${cx + q / 2}" y="${cy + 15}" text-anchor="middle">${r}</text><text x="${cx + 21 * Math.cos(th / 2)}" y="${cy - 21 * Math.sin(th / 2) + 4}" text-anchor="middle">${o.a || "θ"}</text></svg>`; };
  // a subject: { n, code, c: colour, papers, topics: [{ id, n, notes: [...], terms: "a = b" lines, q: [[e|h, question, right, "wrong|wrong|wrong", why]], w: [[marks, question, [points]]], g: [[e|h, name, maker]] }] }
  IG.add = (id, s) => { s.id = id; s.topics.forEach(t => { t.terms = (t.terms || "").trim().split("\n").filter(Boolean).map(l => { const i = l.indexOf(" = "); return [l.slice(0, i).trim(), l.slice(i + 3).trim()]; }); t.q = t.q || []; t.w = t.w || []; t.g = t.g || []; }); IG.S[id] = s; };
  // one made question. The same maker and seed always give the same one
  const tidy = t => t.replace(/\b([Aa]) (?=8[\d .]|8 |11 |18 )/g, "$1n ").replace(/ \(to (\d) s\.f\.\)([^<]*)<\/b>/g, "$2</b> (to $1 s.f.)").replace(/([^\d.\w])1(?=[xt](?!\w))/g, "$1");
  IG.make = (g, seed) => { let o = null; for (let k = 0; !o && k < 60; k++) o = g[2](IG.rand(seed + k * 104729)); o.q = tidy(o.q); o.x = o.x.map(tidy); (o.f || []).forEach(f => { if (/^%/.test(f.l)) f.l = "Answer ="; f.l = f.l.replace("× =", "= ×"); }); return o; };
})();
