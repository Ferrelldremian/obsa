// Plays the small games without Roblox, with a fake player who presses everything. Finds script errors, not bad looks or boring games.
// node sim.mjs <game,game> [seconds] [seed] [Luau to run first]
import fs from "node:fs"; import { pathToFileURL } from "node:url";
const { LuauState } = await import(pathToFileURL("/home/claude/lu/node_modules/luau-web/src/index.js").href);
const R = "/home/claude/obsa/roblox-games/five/", rd = f => fs.readFileSync(f, "utf8");
const [,, keys, secs = "150", seed = "7", setup = ""] = process.argv;
for (const k of keys.split(",")) {
  const w = (n, f) => `${n} = function(script)\n${rd(R + f)}\nend`;
  const src = rd("/home/claude/obsa/roblox-games/tools/sim/mock.lua") + `\nLOGN = {} KEY = "${k}" SECS = ${secs} SEED = ${seed}\nlocal mods = {\n${["Kit","Pets","UI"].map(n => w(n, `common/${n}.lua`)).join(",\n")},\n${w("Base","common/Base.lua")},\n${w("Data", k + "/Data.lua")}\n}\nlocal function main(script)\n${rd(R + k + "/Main.server.lua")}\nend\nlocal function client(script)\n${rd(R + k + "/Client.client.lua")}\nend\nBEGIN(mods, main, client)\n${setup}\ndo\n${rd("/home/claude/obsa/roblox-games/tools/sim/play.lua")}\nend\nlocal ev = {} for a, n in pairs(LOGN) do table.insert(ev, a .. "=" .. n) end table.sort(ev)\nreturn REPORT() .. "\\n  events: " .. table.concat(ev, " ")`;
  const t0 = Date.now();
  fs.writeFileSync(`/tmp/sim/out_${k}.lua`, src);
  try { const st = await LuauState.createAsync({}); const f = st.loadstring(src, k, true); const r = await f(); console.log(`== ${k} (${((Date.now()-t0)/1000).toFixed(0)}s)\n${Array.isArray(r) ? r[0] : r}`); }
  catch (e) { console.log(`== ${k} FAILED\n  ${String(e.message || e).slice(0, 900)}`); }
}
