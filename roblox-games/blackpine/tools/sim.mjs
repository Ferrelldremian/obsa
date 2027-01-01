// Plays Blackpine without Roblox. node roblox-games/blackpine/tools/sim.mjs <folder with node_modules/luau-web> <test.lua> [out.json]
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [,, dep, test] = process.argv, here = path.dirname(new URL(import.meta.url).pathname), R = path.join(here, ".."), rd = f => fs.readFileSync(f, "utf8");
const { LuauState } = await import(pathToFileURL(path.join(path.resolve(dep), "node_modules/luau-web/src/index.js")).href);
const mod = (n, f) => `${n} = function(script)\n${rd(path.join(R, f))}\nend`;
const code = `KEY = "shot"\n` + rd(path.join(here, "../../tools/sim/mock.lua")) + "\ndo\n" + rd(path.join(here, "world.lua")) + `\nend\nlocal function serverMain(script)\n${rd(path.join(R, "server/Main.server.lua")).replace("local function pack()", "SF, SP, SN, SC, SB = F, P, N, cars, bank\nlocal function pack()")}\nend\nlocal function clientMain(script)\n${rd(path.join(R, "client/Client.client.lua"))}\nend
MODULES = { ${mod("Data", "shared/Data.lua")}, ${mod("Make", "shared/Make.lua")}, ${mod("Guns", "shared/Guns.lua")}, ${mod("Cars", "shared/Cars.lua")}, ${mod("Draw", "client/Draw.lua")}, ${mod("Noise", "client/Noise.lua")}, ${mod("Hud", "client/Hud.lua")}, ${mod("More", "client/More.lua")}, ${mod("Life", "client/Life.lua")}, ${mod("Eyes", "client/Eyes.lua")} }
SERVER = { ${mod("World", "server/World.lua")}, ${mod("Save", "server/Save.lua")}, ${mod("Heists", "server/Heists.lua")} }
MAIN, CLIENT = serverMain, clientMain
function GO()
	local rs = game:GetService("ReplicatedStorage") local sh = Instance.new("Folder") sh.Name = "Shared" sh.Parent = rs
	for n, f in pairs(MODULES) do module(sh, n, f) end
	local sf = Instance.new("Folder") sf.Name = "Server" sf.Parent = game:GetService("ServerScriptService")
	for n, f in pairs(SERVER) do module(sf, n, f) end
	local ms = module(sf, "Main", nil, "Script") task.spawn(MAIN, ms)
end
function JOIN()
	ME = Instance.new("Folder") rawset(ME, "class", "Player") rawget(ME, "p").Name = "Tester" rawget(ME, "p").DisplayName = "Tester" rawget(ME, "p").UserId = 12345
	DEF.Player = { CameraMaxZoomDistance = 60, CameraMinZoomDistance = 0.5, CameraMode = 0 }
	local PS = game:GetService("Players") ME.Parent = PS
	local pg = Instance.new("Folder") rawset(pg, "class", "PlayerGui") pg.Name = "PlayerGui" pg.Parent = ME
	rawget(PS, "p").LocalPlayer = ME
	local cs = module(ME, "Client", nil, "LocalScript") task.spawn(CLIENT, cs)
	PS.PlayerAdded:Fire(ME)
end
do\n${rd(path.join(here, "../../tools/sim/shots.lua")).split("local UI = require")[0].replace("function SHOT(name)", "function SHOT(name) WELDS()").replace('type(kind) == "table" and kind.Name', 'kind and kind.Name').replace("< 420", "< (FAR or 420)").replace("o.Transparency < 1 and", "o.Transparency < 1 and (o.LocalTransparencyModifier or 0) < 1 and").replace('and "Cor" or s', 'and "Cor" or o.class == "WedgePart" and "Wed" or s').replace('"boards":[],"gui"', '"boards":[],"land":%s,"gui"').replace('table.concat(P, ","), table.concat(L', 'table.concat(P, ","), LAND(at), table.concat(L').replace("local me = HOLD().ME", "local me = setmetatable({}, { __index = function(_, k) return ME[k] end })")}\nend
function BOTS()\n${rd(path.join(here, 'bot.lua'))}\nend\ndo\n${rd(test)}\nend\nreturn REPORT()`;
fs.writeFileSync(`/tmp/bp-${process.pid}.luau`, code);
const t0 = Date.now();
const S = await LuauState.createAsync({ save: (n, s) => { fs.writeFileSync(`/tmp/bp-${n}.json`, s); }, say: s => console.log(s), ms: () => Date.now() });
try { const r = await S.loadstring(code, "sim", true)(); console.log(String(r).slice(0, 6000)); } catch (e) { console.log("FAILED " + String(e.message || e).slice(0, 2500)); }
console.log(((Date.now() - t0) / 1000).toFixed(1) + " s of work");
