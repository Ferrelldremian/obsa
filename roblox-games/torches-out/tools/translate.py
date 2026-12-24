"""Turns games/torches/core.js into src/shared/Core.lua, so DREX and Roblox play by the same rules.
python3 roblox-games/torches-out/tools/translate.py <folder with node_modules/acorn>. Uses Skyhook's translator, after writing a few lines in simpler JavaScript."""
import pathlib, subprocess, sys, re
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[2]
src = (ROOT / "games/torches/core.js").read_text(); tr = (ROOT / "roblox-games/skyhook/tools/translate.mjs").read_text()
def ed(a, b, n=1):
    global src
    assert src.count(a) == n, (src.count(a), a[:70]); src = src.replace(a, b)
ed('(root => {\n', '(function (root) {\n  const C = {};\n')
src = re.sub(r'  const rng = s => .*\n', '', src)
ed('Object.keys(ITEMS)', '["smoke", "decoy", "dash"]')
ed('new Uint8Array(W * H).fill(WALL)', '_fill(W * H, WALL)'); ed('new Int16Array(W * H).fill(-1)', '_fill(W * H, -1)')
ed('{ const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; }', '{ const j = (r() * (i + 1)) | 0; const v = a[i]; a[i] = a[j]; a[j] = v; }')
ed('[...Array(6).fill("cross"), ...Array(5).fill("pillars"), ...Array(4).fill("nook"), ...Array(5).fill("hall")]', '[..._fill(6, "cross"), ..._fill(5, "pillars"), ..._fill(4, "nook"), ..._fill(5, "hall")]')
ed('const up = new Map(rooms.map(q => [q, q])), top = q => up.get(q) === q ? q : top(up.get(q)), gates = []', 'for (const q of rooms) q.up = q; const top = q => { while (q.up !== q) q = q.up; return q; }; const gates = []')
ed('up.set(a, b)', 'a.up = b')
ed('g[id(x + dz, z + dx)] = g[id(x - dz, z - dx)] = 0;', 'g[id(x + dz, z + dx)] = 0; g[id(x - dz, z - dx)] = 0;')
ed('const used = new Set(G.p.filter(o => o.st === "caged").map(o => o.cage));', 'const used = G.p.filter(o => o.st === "caged").map(o => o.cage);'); ed('!used.has(i)', '!used.includes(i)')
ed('a.seen = a.go = a.who = a.goal = a.f = null;', 'a.seen = null; a.go = null; a.who = null; a.goal = null; a.f = null;'); ed('a.seen = a.go = a.who = null;', 'a.seen = null; a.go = null; a.who = null;')
ed('rng(seed ^ 0x5bd1e995)', 'rng(seed + 77)')
ed('(p.role === "hunt" ? hunt : flee)(G, p, dt);', '{ if (p.role === "hunt") hunt(G, p, dt); else flee(G, p, dt); }')
i = src.index('  // ---------- light:'); j = src.index('  const C = { ITEMS'); k = src.index('\n', j)
names = src[j:k]; names = re.search(r'\{(.*)\}', names).group(1).split(','); names = [n.strip() for n in names if n.strip() not in ('shine', 'rng')]
src = src[:i] + ''.join(f'  C.{n} = {n};\n' for n in names) + '})(this);\n'
HELP = """
local function _fill(n, v) local o = { n = n } for i = 0, n - 1 do o[i] = v end return o end
local rng = function(s) local r = Random.new(s % 2147483647) return function() return r:NextNumber() end end
"""
if __name__ == "__main__":
    tmp = H / "_core.js"; js = H / "_t.mjs"; tmp.write_text(src)
    tr = tr[:tr.index('const out = path.join(here')].replace('path.join(root, "games/skyhook", name)', 'path.join(here, name)').replace("tools/translate.mjs from games/skyhook/", "tools/translate.py from games/torches/core.js").replace('floor: "math.floor"', 'ceil: "math.ceil", floor: "math.floor"').replace('local function _push(a, v) a[a.n] = v a.n += 1 end', 'local function _push(a, v, w) a[a.n] = v a.n += 1 if w ~= nil then a[a.n] = w a.n += 1 end end').replace('const HELP = `', 'const EXTRA = ' + repr(HELP) + ';\nconst HELP = `').replace("return HELP + L", "return HELP + EXTRA + L")
    # Core.lua, and Models.lua: the same shapes as in DREX, as lists
    tr += r"""
fs.writeFileSync(path.join(here, "../src/shared/Core.lua"), file("_core.js", "C"));
const lua = v => Array.isArray(v) ? "{" + v.map(lua).join(",") + "}" : typeof v === "number" ? String(+v.toFixed(3)) : typeof v === "string" ? JSON.stringify(v.replace(/^#(.)(.)(.)$/, "$1$1$2$2$3$3").replace("#", "")) : typeof v === "boolean" ? String(v) : "{" + Object.entries(v).map(([k, x]) => `["${k}"]=${lua(x)}`).join(",") + "}";
const ms = fs.readFileSync(path.join(root, "games/torches/models.js"), "utf8").replace(/^import.*$/m, "const build = () => 0;").split("const cache = {}")[0].replace("const runner =", "export const runner =");
const M = await import("data:text/javascript," + encodeURIComponent(ms));
fs.writeFileSync(path.join(here, "../src/shared/Models.lua"), "-- Made by tools/translate.py from games/torches/models.js. Don't edit this file.\nreturn {\n\tHUNT = {\n" + Object.entries(M.HUNT).map(([k, v]) => `\t\t${k} = ${lua(v)},`).join("\n") + "\n\t},\n\tTHINGS = {\n" + Object.entries(M.THINGS).map(([k, v]) => `\t\t${k} = ${lua(v)},`).join("\n") + `\n\t},\n\tCOATS = ${lua(M.COATS)},\n\trunner = ${lua(M.runner("COAT_A", "COAT_B"))},\n}\n`);
"""
    js.write_text(tr); r = subprocess.run(["node", str(js), sys.argv[1]]); tmp.unlink(); js.unlink(); sys.exit(r.returncode)
