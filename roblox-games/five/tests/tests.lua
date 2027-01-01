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
	-- parts joined to something that moved follow it, as Roblox's physics would do
	local welds = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "Weld" then local a = raw[o].p.Part0 welds[a] = welds[a] or {} table.insert(welds[a], o) end end
	local function follow(part) for _, w in ipairs(welds[part] or {}) do raw[raw[w].p.Part1].p.CFrame = raw[part].p.CFrame * raw[w].p.C0 follow(raw[w].p.Part1) end end
	for _, c in ipairs(M.bodies()) do
		if not c:FindFirstChild("HumanoidRootPart") then continue end
		local r, h = c:FindFirstChild("HumanoidRootPart"), c:FindFirstChildOfClass("Tool")
		if h then raw[h:FindFirstChild("Handle")].p.CFrame = r.CFrame * env.CFrame.new(1.4, 0.4, -1.7) follow(h:FindFirstChild("Handle")) end
		follow(r)
	end
	local lx = get("Workspace").CurrentCamera.CFrame.p
	local P, n = {}, function(x) return string.format("%.3f", x) end
	for _, o in ipairs(get("Workspace"):GetDescendants()) do
		if o:IsA("BasePart") and raw[o].p.Transparency < 1 and (raw[o].p.LocalTransparencyModifier or 0) < 1 then
			local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
			local f, c, z = r.CFrame, r.Color or env.Color3.new(.6, .6, .6), o.Size
			if (f.p - lx).Magnitude < 330 then table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end
		end
	end
	local boards = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "TextLabel" then local g = o.Parent local b = g.Parent if raw[g].c == "SurfaceGui" then local f, z = b.CFrame, b.Size table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), g.Face.Name)) end end end
	local function vp(o)
		local L, c = {}, raw[o].p.CurrentCamera
		for _, d in ipairs(o:GetDescendants()) do if d:IsA("BasePart") then local r, f, z = raw[d].p, raw[d].p.CFrame, d.Size table.insert(L, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', d:FindFirstChildOfClass("SpecialMesh") and "Ell" or raw[d].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(r.Color.R), n(r.Color.G), n(r.Color.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end end
		return string.format('{"parts":[%s],"boards":[],"cam":{"p":[%s,%s,%s],"r":[%s],"fov":30}}', table.concat(L, ","), n(c.CFrame.p.X), n(c.CFrame.p.Y), n(c.CFrame.p.Z), table.concat(c.CFrame.r, ","))
	end
	local U = {}
	local function u2(v) return v and string.format("[%s,%s,%s,%s]", n(v.X.Scale), n(v.X.Offset), n(v.Y.Scale), n(v.Y.Offset)) or "[0,0,0,0]" end
	local function go(o)
		local r = raw[o] local p, kids = r.p, {}
		if p.Visible == false or p.Enabled == false and r.c ~= "UIStroke" then return nil end
		for _, c in ipairs(r.kids) do local k = go(c) if k then table.insert(kids, k) end end
		local c = p.BackgroundColor3 or p.Color local t = p.TextColor3
		if typeof(c) ~= "Color3" then c = nil end
		local rgb = function(q) return q and string.format('"rgb(%d,%d,%d)"', q.R * 255, q.G * 255, q.B * 255) or "null" end
		return string.format('{"vp":%s,"c":"%s","pos":%s,"size":%s,"a":[%s,%s],"bg":%s,"bt":%s,"t":%s,"tc":%s,"tt":%s,"ts":%s,"scaled":%s,"pt":%s,"pl":%s,"xa":"%s","ya":"%s","z":%s,"order":%s,"r":%s,"th":%s,"en":%s,"s":%s,"cell":%s,"pad":%s,"auto":"%s","clip":%s,"font":"%s","wrap":%s,"max":%s,"mt":%s,"kids":[%s]}', r.c == "ViewportFrame" and vp(o) or "null", r.c, u2(p.Position and p.Position.X and typeof(p.Position.X) == "UDim" and p.Position or nil), u2(p.Size and typeof(p.Size) == "UDim2" and p.Size or nil), n(p.AnchorPoint and p.AnchorPoint.X or 0), n(p.AnchorPoint and p.AnchorPoint.Y or 0), rgb(c), n(p.BackgroundTransparency or p.Transparency and type(p.Transparency) == "number" and p.Transparency or 0), JSON.encode(p.Text or ""), rgb(t), n(p.TextTransparency or 0), n(p.TextSize or 14), tostring(p.TextScaled == true), p.PaddingTop and n(p.PaddingTop.Scale) or 0, p.PaddingLeft and n(p.PaddingLeft.Scale) or 0, p.TextXAlignment and p.TextXAlignment.Name or "Center", p.TextYAlignment and p.TextYAlignment.Name or "Center", p.ZIndex or 1, p.LayoutOrder or 0, p.CornerRadius and n(p.CornerRadius.Offset) or 0, n(p.Thickness or 0), tostring(p.Enabled ~= false), n(p.Scale or 1), u2(p.CellSize), typeof(p.Padding) == "UDim" and n(p.Padding.Offset) or p.CellPadding and n(p.CellPadding.X.Offset) or 0, p.AutomaticSize and p.AutomaticSize.Name or "None", tostring(p.ClipsDescendants == true or r.c == "ScrollingFrame"), p.Font and p.Font.Name or "", tostring(p.TextWrapped == true), p.FillDirectionMaxCells or 0, o:FindFirstChildOfClass("UITextSizeConstraint") and raw[o:FindFirstChildOfClass("UITextSizeConstraint")].p.MaxTextSize or 100, table.concat(kids, ","))
	end
	local cam = get("Workspace").CurrentCamera
	dumpFile(name, string.format('{"cam":{"p":[%s,%s,%s],"r":[%s],"fov":%s},"parts":[%s],"boards":[%s],"gui":%s}', n(cam.CFrame.p.X), n(cam.CFrame.p.Y), n(cam.CFrame.p.Z), table.concat(cam.CFrame.r, ","), raw[cam].p.FieldOfView or 70, table.concat(P, ","), table.concat(boards, ","), '{"kids":[' .. (go(raw[M.me].kids[1]:FindFirstChild("Main")) or "null") .. "," .. (go(raw[M.me].kids[1]:FindFirstChild("Main")) or "null") .. "]}"))
end

-- put the scripts where the place file puts them
M.free = true
local WS, shared = get("Workspace"), M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Data", "Kit", "UI", "Pets", "Games", "Arena" }) do M.make("ModuleScript", shared, n) end
local server = M.make("Folder", get("ServerScriptService"), "Server")
M.make("ModuleScript", server, "Base")
local main, client = M.make("Script", server, "Main"), M.make("LocalScript", raw[M.me].kids[2], "Client")
raw[WS].p.Terrain = M.make("Terrain", WS, "Terrain")
raw[WS].p.CurrentCamera = WS.CurrentCamera
local V = env.Vector3.new
-- things the stand-in doesn't have yet
local X = M.methods
function X.RegisterCollisionGroup() end function X.CollisionGroupSetCollidable() end
function X.IsFriendsWith() return true end
function X.PivotTo(o, to) -- exact, the way Roblox does it: every part keeps its place in the model
	local r = raw[o]
	if not r.off then r.off = {} local inv = (r.p.WorldPivot or env.CFrame.new()):Inverse() for _, d in ipairs(X.GetDescendants(o)) do if d:IsA("BasePart") then r.off[d] = inv * raw[d].p.CFrame end end end
	for d, off in pairs(r.off) do raw[d].p.CFrame = to * off end
end
function X.IsStudio() return false end
function X.ChangeState() end
function X.GetFocusedTextBox() end
function X.BindToRenderStep(_, n, p, f) get("RunService").RenderStepped:Connect(f) end
env.math = setmetatable({ noise = function() return 0.1 end }, { __index = math })
env.ColorSequence = { new = function(a, b) return env.TweenInfo and M.CSQ or nil end }
local seed = tonumber(SEED) or 11
env.Random = { new = function() local n = seed local function f() n = (n * 16807) % 2147483647 return n / 2147483647 end for _ = 1, 5 do f() end return { NextNumber = function(_, a, b) if a then return a + f() * (b - a) end return f() end, NextInteger = function(_, a, b) return a + math.floor(f() * (b - a + 1)) end } end }
-- players: walk towards M.go[plr], fall when there is nothing under them
M.go = {}
local floorAt
if GAME == "sumo" then
	floorAt = function(p) if p.Z > 60 then return p.Y > 60 and 66.5 or -100 end local c = SDATA.cell(p.X, p.Z) local w = WS:FindFirstChild("World") local t = c and w and w:FindFirstChild("T" .. c) return t and t.CanCollide and p.Y > 58 and 60 or -100 end
elseif GAME == "bomb" then floorAt = function(p) return (V(p.X, 0, p.Z)).Magnitude > 59.5 and 12 or 0 end
elseif GAME == "disco" then floorAt = function(p) if math.abs(p.X) > 65 or math.abs(p.Z) > 65 then return p.Y > 60 and 64.5 or -100 end local c = SDATA.cell(p.X, p.Z) local w = WS:FindFirstChild("World") local t = c and w and w:FindFirstChild("T" .. c) return t and t.CanCollide and p.Y > 58 and 60 or -100 end
elseif GAME == "goo" then floorAt = function(p) return (V(p.X, 0, p.Z)).Magnitude > 75.5 and 14 or 0 end
elseif GAME == "thief" then floorAt = function(p) return (V(p.X, 0, p.Z)).Magnitude > 83 and 15 or 0 end
elseif GAME == "pillow" then floorAt = function(p) return math.abs(p.Z) > 47 and 16.2 or 0 end
elseif GAME == "climb" then floorAt = function(p)
	if p.Y > SDATA.TOP + 20 then return SDATA.TOP + 34 end
	local best = 0
	local m = V(p.X, 0, p.Z).Magnitude
	if m < 17 and p.Y - 3 > SDATA.TOP - 1 then return SDATA.TOP + 0.4 end
	local f = WS:FindFirstChild("Tower")
	if f then for _, o in ipairs(f:GetChildren()) do local r = raw[o].p local y = r.CFrame.p.Y + 0.8 if r.CanCollide and p.Y - 3 >= y - 1.2 and y > best then local d = r.CFrame:Inverse() * p if math.abs(d.X) < r.Size.X / 2 + 0.6 and math.abs(d.Z) < r.Size.Z / 2 + 0.6 then best = y end end end end
	return best
end
else floorAt = function(p) return math.abs(p.X) > 75.5 or math.abs(p.Z) > 55.5 and 18 or 0 end if true then local f = floorAt floorAt = function(p) if math.abs(p.X) > 75.5 or math.abs(p.Z) > 55.5 then return 18 end return 0 end end end
function M.physics(dt)
	for _, plr in ipairs(get("Players"):GetPlayers()) do
		local c = plr.Character
		local r, h = c:FindFirstChild("HumanoidRootPart"), c:FindFirstChild("Humanoid")
		local p, v = r.CFrame.p, raw[r].p.AssemblyLinearVelocity or V(0, 0, 0)
		local g = M.go[plr]
		local d = g and (g - p) * V(1, 0, 1) or V(0, 0, 0)
		d = d.Magnitude > 0.6 and d.Unit or V(0, 0, 0)
		raw[h].p.MoveDirection = d
		local k = math.min(1, dt * 3)
		v = V(v.X * (1 - k), v.Y - 196 * dt, v.Z * (1 - k))
		local q = p + (d * (h.WalkSpeed or 16) + v) * dt
		local f = floorAt(p)
		local on = q.Y - 3 < f and p.Y - 3 >= f - 1.5
		if on then q = V(q.X, f + 3, q.Z) v = V(v.X, 0, v.Z) end
		raw[h].p.FloorMaterial = on and env.Enum.Material.SmoothPlastic or env.Enum.Material.Air
		if on and M.jump and M.jump[plr] then M.jump[plr] = nil v = V(v.X, h.JumpPower or 50, v.Z) end
		raw[r].p.AssemblyLinearVelocity = v
		raw[r].p.CFrame = d.Magnitude > 0 and env.CFrame.lookAt(q, q + d) or env.CFrame.new(q) * r.CFrame.Rotation
	end
end
M.free = false
local runS = M.side(SERVER)
local runC = M.side(CLIENT)
SDATA = runS("Data", shared:FindFirstChild("Data"))
local seen = {}
local fire = X.FireClient
function X.FireClient(o, plr, what, ...) seen[what] = (seen[what] or 0) + 1 if what == "done" or what == "ended" or what == "over" or what == "start" or what == "chosen" then print("   > " .. what, plr == M.me and "all/me" or tostring(plr), JSON.encode({ ... })) end return fire(o, plr, what, ...) end
function X.FireAllClients(o, ...) X.FireClient(o, M.me, ...) end
local remote
local function ask(plr, ...) M.fire(remote.OnServerEvent, plr, ...) end
print(GAME .. ": server starts")
env.task.spawn(function() runS("Main", main) end)
run(0.5)
local parts = 0 for _, o in ipairs(WS:GetDescendants()) do if o:IsA("BasePart") then parts += 1 end end
print("  parts in the world: " .. parts) check(parts < 2600, "light enough for phones")
remote = get("ReplicatedStorage"):FindFirstChild("Game")
M.enter(M.me)
env.task.spawn(function() runC("Client", client) end)
run(3)
check(M.me:GetAttribute("Level") == 1, "you joined")
local two, three = M.player("Zed", 2), M.player("Mia", 3)
M.others[two], M.others[three] = true, true
local all = { M.me, two, three }
local cam = WS.CurrentCamera
local function look(from, to) M.free = true raw[cam].p.CFrame = env.CFrame.lookAt(from, to) M.free = false end
local function pos(plr) return plr.Character.HumanoidRootPart.CFrame.p end
local shots = 0
local function shot(n) local b = pos(M.me) if GAME == "spot" then look(b + V(0, 14, 24), b + V(0, 2, -8)) elseif GAME == "climb" then look(b * V(1.7, 1, 1.7) + V(0, 12, 0), b + V(0, 3, 0)) elseif GAME == "sumo" or GAME == "disco" then look(b + V(0, 16, 26), b) else look(b + V(0, 18, 28), b) end M.tick(1 / 30) DUMP(GAME .. n) end
local rnd, think = math.random, 0
math.randomseed(seed)
local function play() -- how the three pretend players behave
	if M.clock < think then return end
	think = M.clock + (GAME == "climb" and 0.03 or 0.2)
	local st = WS:GetAttribute("State")
	for i, plr in ipairs(all) do if plr.Parent then
		local p = pos(plr)
		if rnd() < 0.02 then ask(plr, "vote", rnd(1, 3)) ask(plr, "emote", rnd(1, 6)) end
		if st ~= "play" then M.go[plr] = nil
		elseif GAME == "bomb" then M.go[plr] = rnd() < 0.15 and V(rnd(-40, 40), 0, rnd(-40, 40)) or M.go[plr] if rnd() < 0.05 then ask(plr, "dash") ask(plr, "help") end
		elseif GAME == "sumo" then
			if p.Y > 58 and p.Z < 66 then
				local best, bd for c = 1, 169 do local t = WS.World:FindFirstChild("T" .. c) if t and t.CanCollide then local q = SDATA.at(c) local d = (q - p * V(1, 0, 1)).Magnitude + q.Magnitude * 0.6 if not bd or d < bd then best, bd = q, d end end end
				M.go[plr] = best if rnd() < 0.5 then local a = rnd() * 6.28 ask(plr, "bonk", V(math.cos(a), 0, math.sin(a))) end
			end
		elseif GAME == "disco" then
			local k = WS:GetAttribute("Call") or 0
			if k > 0 and p.Y > 58 and math.abs(p.X) < 60 and math.abs(p.Z) < 60 and M.lastCall ~= nil then
				local best, bd for c = 1, 81 do local o = WS.World:FindFirstChild("T" .. c) local col = env.Color3.fromHex(SDATA.COL[k].c) if (o.Color.R - col.R) ^ 2 + (o.Color.G - col.G) ^ 2 + (o.Color.B - col.B) ^ 2 < 0.001 then local d = (SDATA.at(c) - p * V(1, 0, 1)).Magnitude if not bd or d < bd then best, bd = SDATA.at(c), d end end end
				if best then M.go[plr] = best end
			end
			M.lastCall = k
			if rnd() < 0.05 then ask(plr, "shove") ask(plr, "dance") end
		elseif GAME == "goo" then
			if rnd() < 0.12 then M.go[plr] = V(rnd(-50, 50), 0, rnd(-50, 50)) end
			if rnd() < 0.05 then ask(plr, "leap") ask(plr, "wash") end
		elseif GAME == "thief" then
			local den = plr:GetAttribute("Den")
			local has = false for id, q in pairs(M.items) do if q[3] == plr:GetAttribute("Me") then has = true end end
			if has then M.go[plr] = SDATA.den(den)
			elseif rnd() < 0.3 then local best, bd for id, q in pairs(M.items) do if q[3] == 0 and q[5] ~= den then local d = (q[4] - p).Magnitude + rnd() * 30 if not bd or d < bd then best, bd = q[4], d end end end M.go[plr] = best end
			if rnd() < 0.15 then ask(plr, "bonk") end
		elseif GAME == "pillow" then
			if rnd() < 0.15 then M.go[plr] = V(rnd(-60, 60), 0, rnd(-40, 40)) end
			if rnd() < 0.7 then ask(plr, "throw", V(plr:GetAttribute("Side") == 1 and 1 or -1, 0, rnd() * 1.6 - 0.8)) end
		elseif GAME == "climb" then
			local f = WS:FindFirstChild("Tower")
			if p.Y < SDATA.TOP + 15 and f and (plr.Character.Humanoid.JumpPower or 0) > 0 and raw[plr.Character.Humanoid].p.FloorMaterial ~= env.Enum.Material.Air then
				local best, bd
				for n = 1, SDATA.STEPS * 2 do local o = f:FindFirstChild("S" .. n) local at = o.CFrame.p + V(0, 0.8, 0) local up = at.Y - (p.Y - 3) if o.CanCollide and up > 2 and up < 6 and ((at - p) * V(1, 0, 1)).Magnitude < 24 then local d = ((at - p) * V(1, 0, 1)).Magnitude if not bd or d < bd then best, bd = at, d end end end
				if p.Y - 3 > SDATA.TOP - 6 then best = V(0, 0, 0) bd = 0 end
				M.go[plr] = best local way = best and (best - p) * V(1, 0, 1) if way and way.Magnitude < 24 and (way.Magnitude < 8 or floorAt(p + way.Unit * 1.6) < p.Y - 4) then M.jump = M.jump or {} M.jump[plr] = true end
			end
		else
			local role = plr:GetAttribute("Role")
			if role == "hide" and M.job and M.job[plr] then local s = SDATA.SPOTS[M.job[plr]] M.go[plr] = V(s[1], 0, s[2]) if seen.cmd ~= M.cmds then ask(plr, "dance") end
			elseif role == "hunt" then if rnd() < 0.1 then M.go[plr] = V(rnd(-60, 60), 0, rnd(-40, 40)) end if rnd() < 0.08 then for id = 1, 26 do ask(plr, "zap", id) end end end
		end
	end end
	M.cmds = seen.cmd
end
M.job, M.items = {}, {}
do local f = X.FireClient function X.FireClient(o, plr, what, a, ...) if what == "job" then M.job[plr] = a elseif what == "item" then M.items[a] = { a, ... } elseif what == "lost" then M.items[a] = nil end return f(o, plr, what, a, ...) end end
local function round(n)
	local e = M.clock + 330
	if n == 2 then while WS:GetAttribute("State") ~= "break" do M.tick(1 / 30) end run(3, 1 / 30) ask(M.me, "vote", 2) ask(M.me, "emote", 2) run(0.4) shot("v") errors() end
	while WS:GetAttribute("State") ~= "play" and M.clock < e and #M.errors == 0 do M.tick(1 / 30) play() end
	run(5, 1 / 30, play) shot(n .. "a")
	run(9, 1 / 30, play) shot(n .. "b")
	while WS:GetAttribute("State") == "play" and M.clock < e and #M.errors == 0 do M.tick(1 / 30) play() end
	check(WS:GetAttribute("State") == "end", "round " .. n .. " came to an end after " .. math.floor(330 - (e - M.clock)) .. "s")
	run(1, 1 / 30, play) shot(n .. "c") errors()
	while WS:GetAttribute("State") == "end" and #M.errors == 0 do M.tick(1 / 30) play() end
	errors()
end
print("alone against bots") round(1) round(2)
print("with two friends") M.enter(two) M.enter(three) run(1) round(3)
for _ = 1, 40 do ask(two, "zap", 0 / 0) ask(two, "bonk", V(0, 0, 0)) ask(two, "bonk", "x") ask(two, "look", 99) ask(two, "buy", {}) end run(1, 1 / 30, play)
print("somebody leaves in the middle of a round")
while WS:GetAttribute("State") ~= "play" do M.tick(1 / 30) play() end run(6, 1 / 30, play)
M.fire(get("Players").PlayerRemoving, two) M.free = true two.Character.Parent = nil two.Parent = nil M.free = false
run(20, 1 / 30, play)
local s = {} for k, v in pairs(seen) do table.insert(s, k .. "=" .. v) end table.sort(s) print("  messages: " .. table.concat(s, " "))
for _, v in ipairs(M.me:FindFirstChild("leaderstats"):GetChildren()) do print("  " .. v.Name .. " " .. v.Value) end
print(failed == 0 and "ALL GOOD" or failed .. " PROBLEMS")
return failed == 0
