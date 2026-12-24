// Compiles every .lua file with real Luau, the way Roblox does, and fails if one would not start
// (for example "Out of local registers": more than 200 values at the top of one script).
// node luau_check.mjs <folder that has node_modules/luau-web> <folder or file>...
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const dep = path.resolve(process.argv[2]);
const { LuauState } = await import(pathToFileURL(path.join(dep, "node_modules/luau-web/src/index.js")).href);
const state = await LuauState.createAsync({});
const files = [];
const walk = (f) => fs.statSync(f).isDirectory() ? fs.readdirSync(f).filter((n) => n !== "node_modules" && n !== "tests").forEach((n) => walk(path.join(f, n))) : /\.luau?$/.test(f) && files.push(f);
process.argv.slice(3).forEach(walk);
let bad = 0;
for (const f of files) {
  try { state.loadstring(fs.readFileSync(f, "utf8"), path.basename(f), true); }
  catch (e) { bad++; console.log("BROKEN " + f + "\n   " + String(e.message || e).slice(0, 300)); }
}
console.log(`${files.length} scripts checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
