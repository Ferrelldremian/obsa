// Checks the parts that all small games share (saving, goals, welcome coins, GAMES tab, invites, weekend) without Roblox.
// LUAU=<folder with node_modules/luau-web> node shared_test.mjs [game,game]
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const here = path.dirname(new URL(import.meta.url).pathname), dep = process.env.LUAU || "/tmp/lu", R = path.join(here, "../../five") + "/", rd = f => fs.readFileSync(f, "utf8");
const { LuauState } = await import(pathToFileURL(path.join(dep, "node_modules/luau-web/src/index.js")).href);
let bad = 0;
for (const k of (process.argv[2] || "cake,hole").split(",")) {
  const w = (n, f) => `${n} = function(script)\n${rd(R + f)}\nend`, store = rd(R + k + "/Data.lua").match(/store = "(\w+)"/)[1], up = rd(R + k + "/Data.lua").match(/upgrades = \{\s*\{\s*id = "(\w+)"/)?.[1];
  const src = rd(path.join(here, "mock.lua")) + `\nSEED = 7 NOW = 1798120000\nSAVES["${store}u12345"] = { coins = 5000, day = 1, days = 3, q = { 0, 0, 0 }, up = { ${up} = 1 }, looks = { true }, look = 1, st = { Stars = 1, Earned = 4000 }, seen = true, tot = {}, tro = {}, pets = { true, true }, pet = 2, codes = { DREX = true } } JOIN = { ReferredByPlayerId = 777 }\nlocal function main(script)\n${rd(R + k + "/Main.server.lua")}\nend\nlocal function client(script)\n${rd(R + k + "/Client.client.lua")}\nend\nBEGIN({\n${["Kit", "Pets", "Games", "UI", "Arena", "Base"].map(n => w(n, `common/${n}.lua`)).join(",\n")},\n${w("Data", k + "/Data.lua")}\n}, main, client)\n${rd(path.join(here, "shared_test.lua"))}`;
  try { const r = String(await (await LuauState.createAsync({})).loadstring(src, k, true)()); console.log(`== ${k}\n${r}`); if (r.includes("  BAD  ") || !r.includes(" 0 errors")) bad++; } catch (e) { bad++; console.log(`== ${k} FAILED\n  ${String(e.message || e).slice(0, 900)}`); }
}
process.exit(bad ? 1 : 0);
