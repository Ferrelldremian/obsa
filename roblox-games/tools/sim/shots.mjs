// Pictures of the small games without Roblox, to look at menus and worlds. Not the real thing: no floating words, no real light.
// node roblox-games/tools/sim/shots.mjs <folder with node_modules/luau-web> <game,game> [844x390], then cats-vs-dogs/tools/tests/view.py 844x390
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [,, dep, keys, size = "844x390"] = process.argv, here = path.dirname(new URL(import.meta.url).pathname), R = path.join(here, "../../five");
const { LuauState } = await import(pathToFileURL(path.join(path.resolve(dep), "node_modules/luau-web/src/index.js")).href), rd = f => fs.readFileSync(f, "utf8"), [W, H] = size.split("x");
const all = fs.readdirSync(R).filter(k => fs.existsSync(path.join(R, k, "Main.server.lua")));
for (const k of keys === "all" ? all : keys.split(",")) {
  const mods = ["Kit", "Pets", "Games", "UI", "Arena", "Base"].filter(n => fs.existsSync(path.join(R, "common", n + ".lua"))).map(n => `${n} = function(script)\n${rd(path.join(R, "common", n + ".lua"))}\nend`);
  const code = rd(path.join(here, "mock.lua")) + `\nworkspace.CurrentCamera.p.ViewportSize = Vector2.new(${W}, ${H}) KEY = "${k}" SEED = 7 ALLTABS = ${k === "cake" || !!process.env.TABS}\nlocal function main(script)\n${rd(path.join(R, k, "Main.server.lua"))}\nend\nlocal function client(script)\n${rd(path.join(R, k, "Client.client.lua"))}\nend\nBEGIN({${mods.join(",\n")},\nData = function(script)\n${rd(path.join(R, k, "Data.lua"))}\nend}, main, client)\ndo\n${rd(path.join(here, "shots.lua"))}\nend\nreturn REPORT()`;
  try { const S = await LuauState.createAsync({ save: (n, s) => { fs.writeFileSync(`/tmp/cd-${n}.json`, s); } }), r = await S.loadstring(code, k, true)(); console.log("== " + k + "\n" + String(r).slice(0, 700)); } catch (e) { console.log("== " + k + " FAILED " + String(e.message || e).slice(0, 700)); }
}
