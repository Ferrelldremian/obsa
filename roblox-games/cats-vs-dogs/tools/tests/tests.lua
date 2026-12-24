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
	dumpFile(name, string.format('{"cam":{"p":[%s,%s,%s],"r":[%s],"fov":%s},"parts":[%s],"boards":[%s],"gui":%s}', n(cam.CFrame.p.X), n(cam.CFrame.p.Y), n(cam.CFrame.p.Z), table.concat(cam.CFrame.r, ","), raw[cam].p.FieldOfView or 70, table.concat(P, ","), table.concat(boards, ","), '{"kids":[' .. (go(raw[M.me].kids[1]:FindFirstChild("Duel")) or "null") .. "," .. (go(raw[M.me].kids[1]:FindFirstChild("Aim")) or "null") .. "]}"))
end

-- put the scripts where the place file puts them
M.free = true
local shared = M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Data", "Kit", "Maps" }) do M.make("ModuleScript", shared, n) end
local server = M.make("Folder", get("ServerScriptService"), "Server")
M.make("ModuleScript", server, "World")
local main = M.make("Script", server, "Main")
local client = M.make("LocalScript", raw[M.me].kids[2], "Client")
M.make("Atmosphere", get("Lighting"), "Atmosphere")
local UIS = get("UserInputService")
raw[UIS].p.PreferredInput = env.Enum.PreferredInput.Touch
raw[UIS].p.MouseBehavior = env.Enum.MouseBehavior.Default
raw[get("Workspace")].p.Gravity = 196.2
M.free = false
local V = env.Vector3.new
local runS, envS = M.side(SERVER)
local runC, envC = M.side(CLIENT)
print("server starts")
env.task.spawn(function() runS("Main", main) end)
run(0.5)
local parts = 0
for _, o in ipairs(get("Workspace"):GetDescendants()) do if o:IsA("BasePart") then parts += 1 end end
print("  lobby: " .. parts .. " parts")
check(parts < 2600, "the lobby is light enough for phones")
M.disk.u1 = nil
M.enter(M.me)
run(1)
env.task.spawn(function() runC("Client", client) end)
run(1)
local remote = get("ReplicatedStorage"):FindFirstChild("Duel")
local Data = envC.require(shared:FindFirstChild("Data"))
local Maps = envC.require(shared:FindFirstChild("Maps"))
local gui = raw[M.me].kids[1]:FindFirstChild("Duel")
local function send(...) remote:FireServer(...) end
local V0 = {}
remote.OnClientEvent:Connect(function(w, a, ...) if w == "match" then V0.m = a elseif w == "me" then V0.me = a elseif w == "over" then V0.over = a V0.overs = (V0.overs or 0) + 1 elseif w == "lobby" then V0.m = nil elseif w == "bag" then V0.bag = a V0.cur = (...) elseif w == "chest" then V0.chests = (V0.chests or 0) + 1 elseif w == "boost" then V0.boosts = (V0.boosts or 0) + 1 elseif w == "treat" then V0.treat = a elseif w == "say" then V0.say = a end end)
local function shown(o) while o and o ~= gui do if raw[o].p.Visible == false then return false end o = o.Parent end return true end
local function button(text) for _, b in ipairs(gui:GetDescendants()) do if b:IsA("TextButton") and shown(b) then if b.Text == text then return b end for _, l in ipairs(b:GetChildren()) do if l:IsA("TextLabel") and l.Text == text then return b end end end end end
local function press(text) local b = button(text) check(b ~= nil, "button: " .. text) if b then M.fire(b.Activated) end run(0.2) end
send("me") -- nonsense the server must ignore
send("fire", V(0, 0 / 0, 0)) send("queue", "nope") send("pet", "frost") send("load", { "rocket", "laser", "bone" }) send("slot", 9) send("invite", 1, "any") send("accept", true) send("again") send("leave")
run(0.5)
check(V0.m == nil and V0.say == nil, "nonsense is ignored")
local got = false for _, l in ipairs(gui:GetDescendants()) do if l:IsA("TextLabel") and l.Text == "25" then got = true end end
check(got, "the first visit of the day gives 25 coins")
send("cry") run(0.1)
local pics = not (QUICKLY)
local function shot(n) DUMP(n) end
get("Workspace").CurrentCamera.CFrame = env.CFrame.lookAt(V(0, 12, 46), V(0, 10, 0))
shot("lobby")
press("PLAY") shot("modes") press("WEAPONS") shot("weapons") press("PETS") shot("pets") press("QUESTS") shot("stats") press("FRIENDS") shot("friends") press("X")

---------------------------------------------------------------- a driver that plays for the player
local me = raw[M.me].p.Character
local root, hum = me:FindFirstChild("HumanoidRootPart"), me:FindFirstChildOfClass("Humanoid")
local function foe() local a = V0.m and get("Workspace"):FindFirstChild("Arena" .. V0.m.slot) if not a then return nil end for i = 1, 2 do if V0.m.f[i].id == 0 then return a:FindFirstChild(V0.m.f[i].name) end end end
local nextShot, side = 0, 1
local function play(skill)
	local v = V0.m
	if not v then return end
	side = v.f[1].id == 1 and 1 or 2
	local f = foe() f = f and f:FindFirstChild("HumanoidRootPart")
	local mode = Data.MODE[v.mode]
	local to
	local at = env.CFrame.new(v.at) * env.CFrame.Angles(0, side == 1 and 0 or math.pi, 0)
	if v.phase ~= "fight" or v.f[side].out then raw[hum].p.MoveDirection = V() return end
	if not mode.noChest and V0.bag and V0.bag[1] == "" then to = at * Maps.CHEST
	elseif mode.win == "hill" then to = v.at + V(math.sin(M.clock) * 3, 0, math.cos(M.clock) * 3)
	elseif f then local w = Data.WEAPON[V0.bag and V0.bag[V0.cur] and V0.bag[V0.cur] ~= "" and V0.bag[V0.cur] or "paws"] local d = f.Position - root.Position to = (w.kind == "melee" or w.life or w.range and d.Magnitude > w.range or mode.win == "fall") and f.Position or f.Position + V(-d.Z, 0, d.X).Unit * 12 * math.sin(M.clock) - d.Unit * 24 end
	local go = to and to - root.Position or V()
	go = V(go.X, 0, go.Z)
	raw[hum].p.MoveDirection = go.Magnitude > 1.5 and go.Unit or V()
	if to and math.random() < 0.03 then hum.Jump = true end
	if f and M.clock > nextShot then nextShot = M.clock + 0.1 local d = (f.Position - root.Position).Magnitude send("fire", f.Position + V((math.random() - 0.5) * skill, d * d * 0.001, (math.random() - 0.5) * skill)) end
end
local function count() local n = 0 for _, o in ipairs(get("Workspace"):GetDescendants()) do if o:IsA("BasePart") then n += 1 end end return n end
local before = count()
for i, mode in ipairs(Data.MODES) do
	V0.over, V0.chests = nil, 0
	local map = Maps.LIST[(i - 1) % 8 + 1].id
	send("bot", mode.id)
	local t0 = M.clock
	run(0.4)
	if not V0.m then check(false, mode.id .. " starts") break end
	map = V0.m.map
	local busy = 0
	local moved, saw = false, false
	local e = M.clock + 400
	local spotted = false
	while M.clock < e and not V0.over do
		run(0.5, 1 / 30, function() play(6) end)
		local f = foe() f = f and f:FindFirstChild("HumanoidRootPart")
		if f and V0.m and (f.Position - V0.m.at).Magnitude < 40 then busy += 1 end
		if not spotted and M.clock - t0 > 7.5 and V0.m and V0.m.phase == "fight" and not V0.m.f[side].out then spotted = true shot("play-" .. mode.id) end
		if #M.errors > 0 then break end
	end
	local r = V0.over
	check(r ~= nil, ("%s on %s: finished in %ds, %s %s-%s, %d chests"):format(mode.id, map, M.clock - t0, r and (r.won and "won" or "lost") or "?", r and r.a or "?", r and r.b or "?", V0.chests))
	check(mode.noChest or V0.chests > 0, "  chests were opened")
	run(1.4)
	if i == 1 then shot("over") press("REMATCH") run(1) check(V0.m and V0.m.phase == "count", "a rematch starts") press("LEAVE") press("LEAVE") run(0.5) check(V0.m == nil, "leaving goes back to the lobby")
	else send("leave") run(0.6) end
	if #M.errors > 0 or failed > 6 then break end
end
run(3)
check(math.abs(count() - before) < 60, "every arena is cleaned up")
check((V0.boosts or 0) > 0, "Chaos changes the rules")

---------------------------------------------------------------- the player's own controls
send("bot", "classic") run(4)
M.fire(gui:GetPropertyChangedSignal("Name"))
local hits0 = M.sent
raw[UIS].p.PreferredInput = env.Enum.PreferredInput.KeyboardAndMouse
run(0.2)
check(UIS.MouseBehavior == env.Enum.MouseBehavior.LockCenter, "the mouse aims on a computer")
local E = env.Enum
local fired = 0
local c = remote.OnServerEvent:Connect(function(_, w) if w == "fire" then fired += 1 end end)
M.fire(UIS.InputBegan, { UserInputType = E.UserInputType.MouseButton1, KeyCode = E.KeyCode.World0 }, false)
run(1.5)
check(fired >= 2, "holding the button keeps hitting (" .. fired .. ")")
M.fire(UIS.InputEnded, { UserInputType = E.UserInputType.MouseButton1, KeyCode = E.KeyCode.World0 })
local best = 0
for i = 0, 30 do -- one of the four ways may have something in it, and the round may be over
	if best > 8 then break end
	run(0.3)
	if V0.m and V0.m.phase == "over" then send("again") run(4) end
	if V0.m and V0.m.phase == "fight" and not V0.m.f[V0.m.f[1].id == 1 and 1 or 2].out then
	raw[hum].p.MoveDirection = V(math.sin(i * 1.571), 0, math.cos(i * 1.571))
	local z0 = root.Position
	M.fire(UIS.InputBegan, { UserInputType = E.UserInputType.Keyboard, KeyCode = E.KeyCode.Q }, false)
	run(0.25) best = math.max(best, (root.Position - z0).Magnitude)
	end
	run(1.2)
end
check(best > 8, ("dash moves you %.1f studs"):format(best))
raw[hum].p.MoveDirection = V()
raw[UIS].p.PreferredInput = E.PreferredInput.Touch
run(0.3)
check(button("FIRE") ~= nil, "phones get the FIRE button")
send("leave") run(0.6)

---------------------------------------------------------------- somebody else joins
M.free = true local two = M.player("Ferrell", 2) M.others[two] = true M.free = false
M.enter(two) run(1)
local function as2(...) M.fire(remote.OnServerEvent, two, ...) end
press("FRIENDS") shot("friends2") M.fire(button("ASK").Activated) run(0.3) press("X")
as2("accept", true) run(1)
check(V0.m and V0.m.f[1].id + V0.m.f[2].id == 3, "asking a friend starts a match with them")
local mine, theirs = V0.m.f[1].id == 1 and 1 or 2, 0
run(3)
raw[raw[two].p.Character:FindFirstChild("Humanoid")].p.MoveDirection = V()
V0.over = nil
M.fire(get("Players").PlayerRemoving, two)
run(0.4)
check(V0.over and V0.over.won and V0.over.why == "left", "if they leave, you win")
run(1.2) shot("over2") send("leave") run(0.5)
send("queue", "sumo") run(2) check(V0.m == nil, "waiting for a player") shot("waiting") run(8) check(V0.m and V0.m.mode == "sumo", "a bot joins if nobody comes") send("leave") run(0.5)
---------------------------------------------------------------- ranks, quests, taunts
check(V0.me.rp > 0, "rank points were earned: " .. V0.me.rp .. ", " .. Data.RANKS[Data.rankOf(V0.me.rp)][2])
local sum = 0 for i, q in ipairs(Data.today(V0.me.day)) do sum += V0.me.q[i] check(V0.me.q[i] <= q[2], q[3] .. ": " .. V0.me.q[i] .. " of " .. q[2]) end
check(sum > 0, "quests count what you do")
for d = 0, 40 do local a = Data.today(d) if a[1] == a[2] or a[2] == a[3] or a[1] == a[3] then check(false, "the same quest twice on day " .. d) end end
check(Data.points(101, false, false) == 100 and Data.points(0, false, true) == 0 and Data.points(99, true, true) == 111, "losing never drops you out of a rank")
local cries = 0 local c2 = remote.OnClientEvent:Connect(function(w) if w == "cry" then cries += 1 end end)
send("bot", "classic") run(4) for _ = 1, 5 do send("cry") run(0.1) end check(cries == 1, "MEOW works, and can't be spammed (" .. cries .. ")") send("leave") run(0.5)
---------------------------------------------------------------- saving
local coins = V0.me.coins
check(coins > 100, "coins were earned: " .. coins)
send("pet", "shadow") run(0.3) check(V0.me.cat == "shadow" and V0.me.coins == coins - 150, "buying a pet with coins")
send("load", { "rocket", "bone", "yarn" }) run(0.3) check(V0.me.load[1] == "rocket", "choosing a loadout")
env.task.spawn(M.closing) run(1)
local s = JSON.decode(M.disk.u1) check(s.cat == "shadow" and s.load[1] == "rocket" and s.rp == V0.me.rp and s.day == V0.me.day and s.coins == V0.me.coins, "everything is saved")
for _, w in ipairs(Data.WEAPONS) do if w.t > 0 then local used = false for _, q in ipairs(Data.MODES) do if q.ladder and table.find(q.ladder, w.id) or q.pool and q.pool(w) then used = true end end check(used, w.n .. " is used") end end
for _, q in ipairs(Data.MODES) do if q.pool then check(#Data.pool(q, 1) > 0 and #Data.pool(q, 3) > 0, q.n .. " chests are never empty") end end
-- a look at every map from above
raw[M.me].kids[1]:FindFirstChild("Duel").Enabled = false raw[M.me].kids[1]:FindFirstChild("Aim").Enabled = false
local World = envS.require(server:FindFirstChild("World"))
for i, q in ipairs(Maps.LIST) do
	local a = World.arena(q.id, env.CFrame.new(-i * 900, 400, 0), false)
	local n = 0 for _, o in ipairs(a.folder:GetDescendants()) do if o:IsA("BasePart") then n += 1 end end
	check(n < 420, q.n .. ": " .. n .. " parts")
	-- both starts and both chests must be free of walls
	for side = 1, 2 do for _, p in ipairs({ a.spawn[side].Position, a.chest[side] + V(0, 1.5, 0), a.chest[side] + V(side == 1 and 5 or -5, 1.5, 0) }) do
		local clear = true
		for _, o in ipairs(a.folder:GetDescendants()) do if o:IsA("BasePart") and o.CanCollide and o.Parent.Name ~= "Chest" then local l = o.CFrame:Inverse() * p local z = o.Size if math.abs(l.X) < z.X / 2 + 1 and math.abs(l.Y) < z.Y / 2 + 1 and math.abs(l.Z) < z.Z / 2 + 1 then clear = false end end end
		check(clear, q.n .. ": side " .. side .. " has room at " .. math.floor(p.X - a.at.Position.X) .. " " .. math.floor(p.Z))
	end end
	get("Workspace").CurrentCamera.CFrame = env.CFrame.lookAt(V(-i * 900 - 34, 452, 62), V(-i * 900, 398, 0))
	DUMP("map" .. i .. q.id)
	a.folder:Destroy()
end
errors()
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0
