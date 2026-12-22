// Asks Titan real questions (through the live fact services) and writes the answers to a file, to catch services changing.
const fs = require("fs"), path = require("path");
globalThis.window = {}; globalThis.localStorage = { getItem: () => null, setItem() {} };
const F = globalThis.fetch; globalThis.fetch = async (u, o) => { await new Promise(r => setTimeout(r, 400)); return F(u, Object.assign({}, o, { headers: { "User-Agent": "DREX-Titan-check/1.0 (https://github.com/Ferrelldremian/obsa)" } })); };
const T = new Function(fs.readFileSync(path.join(__dirname, "../../titan.js"), "utf8") + "\nreturn Titan;")()._t;
(async () => {
  const out = [];
  for (const q of ["how tall is mount everest", "how tall is the eiffel tower", "who is the president of the united states", "who is the prime minister of malaysia", "what's the capital of france", "what is the population of japan", "how old is lionel messi", "how old is he", "when did albert einstein die", "how old is albert einstein", "who wrote harry potter", "who invented the telephone", "who directed titanic", "how long is the nile", "how big is malaysia", "what currency does japan use", "what language do they speak in brazil", "when was roblox released", "who founded microsoft", "who is the ceo of apple", "what's japan's population", "where was cristiano ronaldo born", "who made minecraft", "who directed the lion king", "who is the king of malaysia", "how tall is lionel messi", "who is the ceo of tesla", "when was google founded", "who wrote romeo and juliet", "how many people live in singapore"]) {
    let a; try { const f = T.parseFact(q); a = f ? await T.answer(f) : "NOT UNDERSTOOD"; } catch (e) { a = "ERROR " + e.message; } out.push(`${q} -> ${a && a.text || a}`);
  }
  try { out.push("time in tokyo -> " + await T.timeIn("Tokyo")); out.push("define gravity -> " + await T.define("gravity")); const w = await T.fact("black holes"); out.push(`wikipedia black holes -> [${w.title}] ${w.text}`); } catch (e) { out.push("ERROR " + e.message); }
  fs.writeFileSync(process.argv[2], out.join("\n") + "\n"); console.log(out.join("\n"));
})();
