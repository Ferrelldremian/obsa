// node tools/blueprints/explain_test.mjs : every gadget and every part has both explanations
import { PARTS, B } from "../../games/blueprints/data.js"; import { PART, KIND, FLOW, AIR, WIRE, power } from "../../games/blueprints/explain.js";
let bad = 0; const no = (ok, t) => { if (!ok) { bad++; console.log("FAIL", t); } };
for (const k in PARTS) no(PART[k] && KIND[PART[k][0]] && PART[k][1] && PART[k][2].length > 30, "part " + k);
for (const k in PART) no(PARTS[k], "unknown part " + k);
for (const k of [...Object.keys(FLOW), ...Object.keys(AIR)]) no(B.some(b => b.id === k), "unknown gadget " + k);
for (const b of B) {
  const f = FLOW[b.id]; no(f, "no story for " + b.id); if (!f) continue; const F = [...f, power(b)].filter(Boolean), used = new Set(F.flatMap(x => x[0]));
  for (const x of F) { no(x.length === 3 && x[1] && x[2], b.id + " step " + x[0]); for (const p of x[0]) no(b.parts[p], b.id + " has no " + p); no(x[1].split(" ").length <= 32, b.id + " too long: " + x[1]); }
  for (const p in b.parts) no(used.has(p) || ["body", "power"].includes(PART[p][0]), b.id + " never explains " + p);
  no(!b.wires.length || WIRE.some(w => w[1](b)), b.id + " wires"); for (const t of F.flat(2)) no(!/undefined|—/.test(t), t);
}
console.log(B.length, "gadgets,", Object.keys(PART).length, "parts,", bad, "fails"); process.exit(bad ? 1 : 0);
