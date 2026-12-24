// Slime Rising: are all jumps possible? Measures every gap in many towers. node tower.mjs <folder with luau-web>
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const me = path.dirname(new URL(import.meta.url).pathname), { LuauState } = await import(pathToFileURL(path.join(path.resolve(process.argv[2]), "node_modules/luau-web/src/index.js")).href);
const S = await LuauState.createAsync({ print: (...a) => console.log(...a.map(String)) });
await S.loadstring(`
Vector3 = { new = function(x, y, z) return { X = x, Y = y, Z = z } end }
Random = { new = function(s) local n = (s * 7919 + 13) % 2147483647 local function f() n = (n * 16807) % 2147483647 return n / 2147483647 end for _ = 1, 5 do f() end return { NextNumber = function(_, a, b) return a and a + f() * (b - a) or f() end } end }
local D = (function() ${fs.readFileSync(path.join(me, "../climb/Data.lua"), "utf8")} end)()
local function edge(s) local l, c, q = {}, math.cos(s.turn), math.sin(s.turn) for i = -4, 4 do for j = -4, 4 do local x, z = i / 8 * s.size.X, j / 8 * s.size.Z table.insert(l, { s.at.X + x * c + z * q, s.at.Z - x * q + z * c }) end end return l end
local worst, far, tight, n = 0, 0, 0, 0
for seed = 1, 250 do
	local t = D.make(seed, D.TOWERS[seed % #D.TOWERS + 1])
	for i = 1, #t - 1 do local a, b = t[i], t[i + 1] if a.lane == b.lane then
		local m = 99 for _, p in ipairs(edge(a)) do for _, q in ipairs(edge(b)) do m = math.min(m, math.sqrt((p[1] - q[1]) ^ 2 + (p[2] - q[2]) ^ 2)) end end
		n += 1 if m > 7 then far += 1 end if m < 0.8 then tight += 1 end if m > worst then worst = m print(string.format("  tower %d step %d: gap %.1f (kinds %d > %d)", seed, a.i, m, a.kind, b.kind)) end
	end end
	local z = t[D.STEPS] worst = math.max(worst, math.sqrt(z.at.X ^ 2 + z.at.Z ^ 2) - z.size.X / 2 - 17)
end
print(string.format("%d jumps, biggest gap %.1f, over 7: %d, nearly touching: %d. A normal jump reaches about 9.", n, worst, far, tight))
`, "tower", true)();
