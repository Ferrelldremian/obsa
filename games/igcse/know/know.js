"use strict";
// Must know: reads the lists in bio.js, chem.js, phys.js and math.js and hangs them on the topics: t.know = [{ id, sec, kind: "g" gaps | "o" order, text, gaps, any, title, steps }], t.tips = { section: [...] }
(() => {
  const fmt = IG.fmt = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/_\(([^)]*)\)/g, "<sub>$1</sub>").replace(/_([0-9a-zA-Z]+?)(?![a-z])/g, "<sub>$1</sub>").replace(/\^\(([^()]*(?:\([^()]*\))?[^()]*)\)/g, "<sup>$1</sup>").replace(/\^([−+]?[0-9]+|[0-9]*[−+]|[A-Za-z])/g, "<sup>$1</sup>");
  // the same line always has the same id, wherever it stands, so nothing learned is lost when lines are added
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  IG.know = (s, txt) => { let t = null, sec = ""; for (const raw of txt.split("\n")) { const l = raw.trim(); if (!l) continue; if (l[0] === "#") { const id = l.slice(1).trim(); t = IG.S[s].topics.find(x => x.id === id); if (!t) throw Error("no topic " + s + "/" + id); t.know = []; t.tips = {}; sec = ""; continue; } if (l.startsWith("= ")) { sec = l.slice(2); continue; } if (l.startsWith("! ")) { (t.tips[sec] ||= []).push(l.slice(2)); continue; }
      if (l.startsWith("> ")) { const i = l.indexOf(": "); t.know.push({ id: hash(l.slice(2, i)), sec, kind: "o", title: l.slice(2, i), steps: l.slice(i + 2).split(" > ").map(x => x.trim()) }); continue; }
      const any = l.startsWith("~ "), text = any ? l.slice(2) : l, gaps = [...text.matchAll(/\{([^}]*)\}/g)].map(m => m[1]); t.know.push({ id: hash(text.replace(/[{}]/g, "")), sec, kind: "g", text, gaps, any }); } };
  // the whole line with every answer marked
  IG.full = k => k.kind === "o" ? `<b>${fmt(k.title)}:</b> ${k.steps.map(fmt).join(" → ")}` : k.text.split(/\{|\}/).map((p, i) => i % 2 ? `<b>${fmt(p)}</b>` : fmt(p)).join("");
})();
