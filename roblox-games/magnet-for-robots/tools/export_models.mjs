// Turns the DREX robots (games/magnet/models.js) into src/shared/RobotData.lua, so both versions share the same art.
import fs from "node:fs"; const here = new URL(".", import.meta.url).pathname, src = fs.readFileSync(here + "../../../games/magnet/models.js", "utf8");
const body = src.slice(src.indexOf("const W ="), src.indexOf("// ---------- shapes into one mesh")).replace("export const PARTS", "const PARTS");
const legs = src.slice(src.indexOf("const LEGS ="), src.indexOf("const geo = {}")), props = src.slice(src.indexOf("export const PROPS"), src.indexOf("export const HERO")).replace("export ", ""), hero = src.slice(src.indexOf("export const HERO")).replace("export ", "");
const { PARTS, LEGS, PROPS, HERO } = new Function(body + legs + props + hero + "return {PARTS,LEGS,PROPS,HERO}")();
const f = x => typeof x === "string" ? JSON.stringify(x.replace(/^#/, "")) : String(+(+x).toFixed(3)), part = p => "{" + p.map(f).join(",") + "}";
const tiny = p => Math.max(p[4], p[5], p[6]) < .1, list = a => "{" + a.filter(p => !tiny(p)).map(part).join(",") + "}";   // details nobody can see are left out
const o = ["-- Made by tools/export_models.mjs from the DREX version. Don't edit by hand.", "-- {shape, x, y, z, width, height, depth, colour, rotX, rotY, rotZ}: b box, c cylinder, k cone, s ball, h half ball, t ring", "local D = {}", "D.PARTS = {"];
for (const [k, [hh, h, bh, b, kind, c]] of Object.entries(PARTS)) { const l = LEGS[kind](c); o.push(`\t${k} = { headH = ${hh}, head = ${list(h)}, bodyH = ${bh}, body = ${list(b)}, kind = "${kind}", base = ${l[0]}, leg = ${list(l[1])}, gap = ${l[2]} },`); }
o.push("}", "D.PROPS = {", ...PROPS.map(z => "\t{ " + z.map(list).join(", ") + " },"), "}", `D.MAGNET = ${list(HERO.magnet)}`, `D.GUN = ${list(HERO.gun)}`, "return D"); fs.writeFileSync(here + "../src/shared/RobotData.lua", o.join("\n") + "\n"); console.log("ok", o.join("\n").length);
