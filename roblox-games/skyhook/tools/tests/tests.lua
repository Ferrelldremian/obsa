local M = MOCK
local raw, env = M.raw, M.env
local game = M.game
local get = function(n) return game:GetService(n) end
local failed = 0
local typeof = env.typeof
local function check(ok, what) if ok then print("  ok   " .. what) else failed += 1 print("  FAIL " .. what) end end
local function errors() for _, e in ipairs(M.errors) do failed += 1 print("  ERROR " .. e) end M.errors = {} end
local function run(secs, dt, each) local e = M.clock + secs while M.clock < e do M.tick(dt or 1 / 30) if each then each() end if #M.errors > 5 then break end end errors() end
-- pictures: every part and every bit of the screen, written out for view.py
function DUMP(name)
	if not dumpFile then return end
	local P, n = {}, function(x) return string.format("%.3f", x) end
	for _, o in ipairs(get("Workspace"):GetDescendants()) do
		if o:IsA("BasePart") and raw[o].p.Transparency < 1 and (raw[o].p.LocalTransparencyModifier or 0) < 1 then
			local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
			local f, c, z = r.CFrame, r.Color or env.Color3.new(.6, .6, .6), o.Size
			if f.p.Y > -4000 then table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end
		end
	end
	local boards = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "TextLabel" then local g = o.Parent local b = g.Parent if raw[g].c == "SurfaceGui" then local f, z = b.CFrame, b.Size table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), g.Face.Name)) end end end
	local U = {}
	local function u2(v) return v and string.format("[%s,%s,%s,%s]", n(v.X.Scale), n(v.X.Offset), n(v.Y.Scale), n(v.Y.Offset)) or "[0,0,0,0]" end
	local function go(o)
		local r = raw[o] local p, kids = r.p, {}
		if p.Visible == false or p.Enabled == false and r.c ~= "UIStroke" then return nil end
		for _, c in ipairs(r.kids) do local k = go(c) if k then table.insert(kids, k) end end
		local c = p.BackgroundColor3 or p.Color local t = p.TextColor3
		if typeof(c) ~= "Color3" then c = nil end
		local rgb = function(q) return q and string.format('"rgb(%d,%d,%d)"', q.R * 255, q.G * 255, q.B * 255) or "null" end
		return string.format('{"c":"%s","pos":%s,"size":%s,"a":[%s,%s],"bg":%s,"bt":%s,"t":%s,"tc":%s,"tt":%s,"ts":%s,"scaled":%s,"pt":%s,"pl":%s,"xa":"%s","ya":"%s","z":%s,"order":%s,"r":%s,"th":%s,"en":%s,"s":%s,"cell":%s,"pad":%s,"auto":"%s","clip":%s,"font":"%s","wrap":%s,"max":%s,"kids":[%s]}', r.c, u2(p.Position and p.Position.X and typeof(p.Position.X) == "UDim" and p.Position or nil), u2(p.Size and typeof(p.Size) == "UDim2" and p.Size or nil), n(p.AnchorPoint and p.AnchorPoint.X or 0), n(p.AnchorPoint and p.AnchorPoint.Y or 0), rgb(c), n(p.BackgroundTransparency or p.Transparency and type(p.Transparency) == "number" and p.Transparency or 0), JSON.encode(p.Text or ""), rgb(t), n(p.TextTransparency or 0), n(p.TextSize or 14), tostring(p.TextScaled == true), p.PaddingTop and n(p.PaddingTop.Scale) or 0, p.PaddingLeft and n(p.PaddingLeft.Scale) or 0, p.TextXAlignment and p.TextXAlignment.Name or "Center", p.TextYAlignment and p.TextYAlignment.Name or "Center", p.ZIndex or 1, p.LayoutOrder or 0, p.CornerRadius and n(p.CornerRadius.Offset) or 0, n(p.Thickness or 0), tostring(p.Enabled ~= false), n(p.Scale or 1), u2(p.CellSize), typeof(p.Padding) == "UDim" and n(p.Padding.Offset) or p.CellPadding and n(p.CellPadding.X.Offset) or 0, p.AutomaticSize and p.AutomaticSize.Name or "None", tostring(p.ClipsDescendants == true or r.c == "ScrollingFrame"), p.Font and p.Font.Name or "", tostring(p.TextWrapped == true), p.FillDirectionMaxCells or 0, table.concat(kids, ","))
	end
	local cam = get("Workspace").CurrentCamera
	dumpFile(name, string.format('{"cam":{"p":[%s,%s,%s],"r":[%s],"fov":%s},"parts":[%s],"boards":[%s],"gui":%s}', n(cam.CFrame.p.X), n(cam.CFrame.p.Y), n(cam.CFrame.p.Z), table.concat(cam.CFrame.r, ","), raw[cam].p.FieldOfView or 70, table.concat(P, ","), table.concat(boards, ","), (function() local l = {} for _, k in ipairs(raw[M.me].kids[1]:GetChildren()) do local q = go(k) if q then table.insert(l, q) end end return '{"kids":[' .. table.concat(l, ",") .. ']}' end)()))
end
-- put the scripts where the place file puts them
M.free = true
local shared = M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Core", "Story", "Models", "Rig", "World", "Screen", "Hi", "Ids", "Sound" }) do M.make("ModuleScript", shared, n) end
local server = M.make("Folder", get("ServerScriptService"), "Server")
local main = M.make("Script", server, "Main")
local client = M.make("LocalScript", raw[M.me].kids[2], "Client")
if ART then local a = M.make("Folder", get("ReplicatedStorage"), "Art") for n in pairs(ART) do M.make("MeshPart", a, n) end end
for _, k in ipairs({ "Atmosphere", "ColorCorrectionEffect" }) do M.make(k, get("Lighting"), k) end
M.free = false
M.disk["p1"] = JSON.encode({ open = 2, stars = { 3, 2, 0, 0, 0, 0, 0, 0 }, tapes = { "t11", "t1", "nonsense" }, ends = {}, diff = "normal", last = "", music = true })
local SK
M.env._G = { SkyTest = function(t) SK = t end }
local runS = M.side(SERVER)
local runC, envC = M.side(CLIENT)
print("server and screen start")
env.task.spawn(function() runS("Main", main) end)
env.task.spawn(function() runC("Client", client) end)
run(0.5) M.enter(M.me) run(2)
for _, e in ipairs(M.errors) do print("ERROR", e) end
check(SK ~= nil, "the screen is running")
local C = SK.C
check(SK.save.open == 2 and #SK.save.tapes == 2, "saved progress came back, nonsense left out")
DUMP("a-menu")
local function parts() local n = 0 for _, o in ipairs(get("Workspace"):GetDescendants()) do if o:IsA("BasePart") then n += 1 end end return n end
-- play whole missions through the real screen code, using a computer player's button presses
local step, start = C.step, C.start
local list, at
C.start = function(n, o) o.seed = 5 o.diff = "normal" return start(n, o) end
C.step = function(G, I, dt)
	if list then at += 1 local v = list[at] if v then v = string.split(v, ",") local b = tonumber(v[5]) I.mx, I.mz, I.yaw, I.pitch = tonumber(v[1]), tonumber(v[2]), tonumber(v[3]), tonumber(v[4]) SK.view.yaw, SK.view.pitch = I.yaw, I.pitch
		I.fire, I.jump, I.dash, I.hook, I.emp, I.focus, I.reload = b % 2 >= 1, b // 2 % 2 == 1, b // 4 % 2 == 1, b // 8 % 2 == 1, b // 16 % 2 == 1, b // 32 % 2 == 1, b // 64 % 2 == 1 I.swap = if v[6] == "0" then false else v[6] I.assist = 0.1 else I.fire = false end end
	return step(G, I, dt)
end
for _, n in ipairs(MISSIONS) do
	list, at = string.split(INPUT(n), ";"), 0
	env.task.spawn(function() SK.go(n) end) M.tick(0.05) run(8.2, 0.1)
	local G, mode, film = SK.get()
	local seen, most, shots = {}, 0, 0
	local t = M.clock
	while M.clock - t < 230 do
		M.tick(0.1) G, mode, film = SK.get() if not G then continue end
		if #M.errors > 0 then break end
		local key = (film and film.boss and film.t > 1 and "boss") or (not film and G.st == "play" and G.stepT > 1.2 and "s" .. G.step)
		if key and not seen[key] then seen[key] = true DUMP(string.format("m%d-%s", n + 1, key)) local c = parts() most = math.max(most, c) end
		if mode ~= "play" then break end
	end
	errors()
	check(#M.errors == 0, string.format("mission %d played on the screen: %s, step %d of %d, up to %d parts", n + 1, G.st, G.step, G.W.steps.n, most))
	list = nil
	for _ = 1, 300 do M.tick(0.1) G, mode = SK.get() if mode ~= "won" and mode ~= "play" then break end end
	DUMP(string.format("m%d-end-%s", n + 1, mode)) errors()
end
if #MISSIONS > 1 then
	env.task.spawn(function() SK.menu() end) run(0.6) SK.missions() DUMP("p-missions") SK.tapes() DUMP("p-tapes") SK.save.jobs = { "0.0", "0.1", "1.0", "2.2", "2.0" } SK.save.gear = { "vest" } SK.workshop(SK.missions) DUMP("p-workshop") run(0.2)
	env.task.spawn(function() SK.go(6, true) end) run(0.6) SK.pause() DUMP("p-pause") SK.choose() DUMP("p-choice") run(0.2)
	env.task.spawn(function() SK.go(7, true) end) run(0.6) SK.ending() run(3) DUMP("p-ending") run(40) DUMP("p-theend") errors()
	env.task.spawn(function() SK.menu() end) run(0.6) SK.racePage() DUMP("p-race") run(0.2)
	local sky = get("ReplicatedStorage").Skyhook
	M.fire(sky.OnServerEvent, M.me, "raced", 40) run(1) check(SK.race.best == nil, "a race time without a race doesn't count")
	M.fire(sky.OnServerEvent, M.me, "race") run(5, 0.1) M.fire(sky.OnServerEvent, M.me, "raced", 60) run(1) check(SK.race.best == nil, "a race can't be longer than it really took")
	M.fire(sky.OnServerEvent, M.me, "race") run(64, 0.25) M.fire(sky.OnServerEvent, M.me, "raced", 61.27) run(2) check(SK.race.best == 61.27 and #SK.race.top == 1 and SK.race.top[1][2] == 61.27, "a real race time is on today's list")
	SK.racePage(true) DUMP("p-raced") env.task.spawn(function() SK.go(SK.race.n, true, true) end) run(1) check(SK.race.on, "the race starts") env.task.spawn(function() SK.menu() end) run(0.5)
	-- the server doesn't believe nonsense
	M.fire(get("ReplicatedStorage").Skyhook.OnServerEvent, M.me, "save", { open = 99, gear = { "vest", "line" }, jobs = { "0.0", "9.9" }, stars = { 9, 9, 9 }, tapes = { "x" }, diff = "god" }) M.clock += 1
	M.fire(get("ReplicatedStorage").Skyhook.OnServerEvent, M.me, "save", "rubbish") env.task.spawn(function() M.closing() end) run(1)
	local d = JSON.decode(M.disk["p1"]) local cost = 0 for _, g in ipairs(d.gear) do cost += ({ vest = 2, line = 4 })[g] or 9 end check(cost <= #d.jobs and #d.jobs <= 24 and not table.find(d.jobs, "9.9"), "gear can't be had without jobs") check(d.open <= 7 and d.stars[1] <= 3 and d.diff == "normal", "the server ignores impossible progress")
end
errors()
print(failed == 0 and "ALL GOOD" or failed .. " PROBLEMS")
return failed == 0
