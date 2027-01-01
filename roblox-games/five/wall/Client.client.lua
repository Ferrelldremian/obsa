-- Wall Panic!: walls made of blocks with real holes, everybody's pose, and the pose buttons
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, F = Players.LocalPlayer, Kit.hex, UI.new, workspace, D.FLOOR
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Walls" folder.Parent = W
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function body(plr) local c = (plr or me).Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
---------------------------------------------------------------- the top and the pose buttons
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(400, 58), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local topL = new("TextLabel", bar, { Position = UDim2.fromOffset(14, 12), Size = UDim2.fromOffset(372, 34) })
local need = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 76), Size = UDim2.fromOffset(330, 44), BackgroundColor3 = hex("c92f6f"), BackgroundTransparency = 0.05, Visible = false }), 14), nil, 0.3, 3))
local needT = new("TextLabel", need, { Position = UDim2.fromOffset(10, 8), Size = UDim2.fromOffset(310, 28) })
local news, newsTill = nil, 0 -- what is special about this wall, shown in the same box for a moment
local pose = 1
local pads = {}
local tray = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -16, 1, -122), Size = UDim2.fromOffset(374, 210), BackgroundTransparency = 1 }))
local function take(k) if not D.POSES[k] then return end pose = k me:SetAttribute("Pose", k) UI.send("pose", k) UI.snd("click", 0.9 + k * 0.1, 0.4) for i, b in ipairs(pads) do b.BackgroundColor3 = i == k and hex("ff5fa8") or hex("5a45a0") end end
for i, p in ipairs(D.POSES) do
	local b = UI.edge(UI.round(new("TextButton", tray, { Position = UDim2.fromOffset(((i - 1) % 4) * 94, math.floor((i - 1) / 4) * 106), Size = UDim2.fromOffset(90, 100), BackgroundColor3 = hex("5a45a0"), BackgroundTransparency = 0.05, Text = "" }), 18), nil, 0.4, 3)
	new("TextLabel", b, { Position = UDim2.fromOffset(20, 12), Size = UDim2.fromOffset(50, 50), Text = p.e })
	new("TextLabel", b, { Position = UDim2.fromOffset(4, 68), Size = UDim2.fromOffset(82, 22), Text = (UIS.KeyboardEnabled and i .. " " or "") .. p.n })
	b.InputBegan:Connect(function(q) if q.UserInputType == Enum.UserInputType.Touch or q.UserInputType == Enum.UserInputType.MouseButton1 then take(i) end end)
	pads[i] = b
end
local KEYS = { Enum.KeyCode.One, Enum.KeyCode.Two, Enum.KeyCode.Three, Enum.KeyCode.Four, Enum.KeyCode.Five, Enum.KeyCode.Six, Enum.KeyCode.Seven, Enum.KeyCode.Eight }
UIS.InputBegan:Connect(function(i, busy) if busy then return end local k = table.find(KEYS, i.KeyCode) if k then take(k) end end)
local shove = UI.action("SHOVE", -474, -24, 92, "ffb52e", Enum.KeyCode.E, function(o) if me:GetAttribute("In") then o.wait(3) UI.send("shove") end end)
---------------------------------------------------------------- one wall: blocks everywhere except where the holes are
local walls = {}
local function strip(m, x0, x1, y0, y1, c) local p = new("Part", m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.SmoothPlastic, Color = hex(c), Size = Vector3.new(x1 - x0, y1 - y0, 3), CFrame = CFrame.new((x0 + x1) / 2, (y0 + y1) / 2, 0) }) return p end
function UI.on.wall(w)
	local m = Instance.new("Model")
	local c = w.gold and D.GOLD or D.TASTE[w.look]
	local list = {}
	for i, h in ipairs(w.holes) do list[i] = h end
	table.sort(list, function(a, b) return a.x < b.x end)
	-- each hole owns a slice of the wall; the slice slides with it when the holes move
	local edgeL, slices = -D.WIDE / 2 - 1, {}
	for i, h in ipairs(list) do
		local edgeR = i < #list and (h.x + list[i + 1].x) / 2 or D.WIDE / 2 + 1
		local rows = D.POSES[h.k].hole
		local width, tall = #rows[1], #rows
		local s = { h = h, m = Instance.new("Model"), plug = Instance.new("Model") }
		local room = h.move ~= 0 and math.abs(h.move) or 0
		local a, b = edgeL - h.x, edgeR - h.x
		strip(s.m, a - room, b + room, tall, D.TALL, c[1])
		local y = 0
		while y < tall do -- same rows are put together
			local row = rows[tall - y]
			local n = 1
			while y + n < tall and rows[tall - y - n] == row do n += 1 end
			local from = a - room
			local k = 1
			while k <= width do
				if row:sub(k, k) == "#" then
					local e = k while e < width and row:sub(e + 1, e + 1) == "#" do e += 1 end
					local x0, x1 = k - 1 - width / 2, e - width / 2
					if x0 > from + 0.01 then strip(s.m, from, x0, y, y + n, c[1]) end
					strip(s.plug, x0, x1, y, y + n, c[2])
					from = x1
					k = e + 1
				else k += 1 end
			end
			if b + room > from + 0.01 then strip(s.m, from, b + room, y, y + n, c[1]) end
			y += n
		end
		for k2, p in ipairs(s.plug:GetChildren()) do p.Size = Vector3.new(p.Size.X, p.Size.Y, 0.3) p.Transparency = 0.86 p.Material = Enum.Material.Neon p.Name = "Glow" end
		local g = new("BillboardGui", new("Part", s.m, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(0, D.TALL + 2.6, 0) }), { Size = UDim2.fromScale(10, 4), AlwaysOnTop = true })
		s.sign = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = D.POSES[h.k].e .. " " .. D.POSES[h.k].n .. (h.room < 9 and "\nroom for " .. h.room or "") }) new("UIStroke", s.sign, { Thickness = 2, Color = UI.INK })
		s.m.WorldPivot, s.plug.WorldPivot = CFrame.new(), CFrame.new()
		s.m.Parent, s.plug.Parent = m, m
		slices[i] = s
		edgeL = edgeR
	end
	Kit.static({ { "b", 0, D.TALL + 0.6, 0, D.WIDE + 4, 1.2, 3.6, c[2] }, { "b", 0, -0.4, 0, D.WIDE + 4, 0.8, 3.6, c[2] } }, CFrame.new(), 1, m, false)
	m.Parent = folder
	walls[w.id] = { w = w, m = m, s = slices, cap = m:FindFirstChildWhichIsA("Model") }
	for _, q in ipairs(m:GetChildren()) do if q ~= slices and q:IsA("Model") then local mine = false for _, s in ipairs(slices) do if q == s.m or q == s.plug then mine = true end end if not mine then q.WorldPivot = CFrame.new() walls[w.id].cap = q end end end
	UI.snd("launch", 0.35, 0.4)
	local what = ({ slide = "The holes are moving!", blink = "Now you see it... now you don't!", late = "Where are the holes?!", double = "TWO WALLS!", fast = "EXPRESS WALL! QUICK!", one = "ONE HOLE! EVERYBODY IN!", dark = "LIGHTS OUT! SEE THE SHAPE?" })[w.kind]
	if w.gold then what = what and "3x GOLD! " .. what or "GOLD WALL! 3x COINS!" UI.tune({ 1.5, 1.9 }) end
	if what then news, newsTill = what, os.clock() + (w.kind == "fast" and 1.1 or 1.7) needT.TextColor3 = w.gold and hex("ffe45c") or UI.WHITE end
end
---------------------------------------------------------------- arms and legs
local POSE = { -- shoulders and hips: turn forward (x) and sideways (z), left then right; how deep to crouch
	{ la = { 0, 0 }, ra = { 0, 0 }, ll = { 0, 0 }, rl = { 0, 0 }, y = 0 }, { la = { 0, -2.3 }, ra = { 0, 2.3 }, ll = { 0, -0.6 }, rl = { 0, 0.6 }, y = 0 }, { la = { 1.5, 0.2 }, ra = { 1.5, -0.2 }, ll = { 1.9, 0 }, rl = { 1.9, 0 }, y = -1.7 },
	{ la = { 0, -1.45 }, ra = { 0, 1.45 }, ll = { 0, 0 }, rl = { 1.4, 0.5 }, y = 0 }, { la = { 0, -1.5 }, ra = { 0, 1.5 }, ll = { 0, -0.25 }, rl = { 0, 0.25 }, elbow = 1.5, y = 0 }, { la = { 1.5, 0 }, ra = { 1.5, 0 }, ll = { 0, 0 }, rl = { 0, 0 }, side = true, y = 0 },
	{ la = { 0, -0.75 }, ra = { 0, 3 }, ll = { 0, -0.25 }, rl = { 0, 0.25 }, y = 0 }, { la = { 0, -1.2 }, ra = { 0, 1.2 }, ll = { 0, -1.4 }, rl = { 0, 1.4 }, y = -1.7 },
}
local rigs = {}
local function rig(c)
	local r = rigs[c]
	if r then return r end
	r = {}
	for _, m in ipairs(c:GetDescendants()) do if m:IsA("Motor6D") or m:IsA("AnimationConstraint") then r[m.Name] = m end end
	rigs[c] = r
	c.Destroying:Once(function() rigs[c] = nil end)
	return r
end
Run.PreSimulation:Connect(function()
	for _, plr in ipairs(Players:GetPlayers()) do
		local c = plr.Character
		local k = plr:GetAttribute("In") and plr:GetAttribute("Pose") or 1
		if c and k ~= 1 then
			local r, p = rig(c), POSE[k]
			local function set(n, x, z) local m = r[n] if m then m.Transform = CFrame.Angles(x, 0, z) end end
			set("LeftShoulder", p.la[1], p.la[2]) set("RightShoulder", p.ra[1], p.ra[2])
			set("LeftElbow", p.elbow and 0 or 0, p.elbow and -p.elbow or 0) set("RightElbow", 0, p.elbow or 0)
			set("LeftHip", p.ll[1], p.ll[2]) set("RightHip", p.rl[1], p.rl[2])
			set("LeftKnee", k == 3 and -2.2 or 0, 0) set("RightKnee", (k == 3 or k == 4) and -2.1 or 0, 0)
			local root = r.Root or r.RootJoint
			if root and r.Root then root.Transform = CFrame.new(0, p.y, 0) * CFrame.Angles(0, p.side and -math.pi / 2 or 0, 0) end
		end
	end
end)
---------------------------------------------------------------- bots
local bots, names = {}, {}
local COL = { "ff5f6f", "4bb3ff", "ffd23f", "8dd44a", "ff8ac4", "b06bff", "ff9a4f", "4bd0c0" }
local function joint(m, name, size, c, at, off) local p = new("Part", m, { Name = name, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.SmoothPlastic, Color = c, Size = size }) return { p = p, at = at, off = off } end
local function makeBot(id)
	local i = tonumber(id:sub(2)) or 1
	local m = Instance.new("Model")
	local c, d = hex(COL[(i - 1) % 8 + 1]), hex("f5d0a8")
	local o = { m = m, x = 0, z = 0, k = 1, cur = {} }
	o.la, o.ra = joint(m, "la", Vector3.new(0.9, 2.2, 0.9), c, Vector3.new(-1.45, 4.3, 0), Vector3.new(0, -1, 0)), joint(m, "ra", Vector3.new(0.9, 2.2, 0.9), c, Vector3.new(1.45, 4.3, 0), Vector3.new(0, -1, 0))
	o.ll, o.rl = joint(m, "ll", Vector3.new(0.95, 2.2, 0.95), hex("3a3f58"), Vector3.new(-0.55, 2.2, 0), Vector3.new(0, -1.1, 0)), joint(m, "rl", Vector3.new(0.95, 2.2, 0.95), hex("3a3f58"), Vector3.new(0.55, 2.2, 0), Vector3.new(0, -1.1, 0))
	o.body = Kit.static({ { "b", 0, 3.3, 0, 2, 2.2, 1.1, COL[(i - 1) % 8 + 1] }, { "b", 0, 5.4, 0, 1.9, 1.9, 1.9, "e8c48a" }, { "s", 0.42, 5.6, 0.98, 0.42, 0.5, 0.2, "20242e" }, { "s", -0.42, 5.6, 0.98, 0.42, 0.5, 0.2, "20242e" }, { "b", 0, 5, 0.98, 0.8, 0.2, 0.1, "7a4a2f" } }, CFrame.new(), 1, m, false) o.body.WorldPivot = CFrame.new()
	local head = o.body:GetChildren()[2]
	local g = new("BillboardGui", head, { Size = UDim2.fromOffset(120, 26), StudsOffset = Vector3.new(0, 2.2, 0), MaxDistance = 90 })
	local t = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = names[id] or "Bot" }) new("UIStroke", t, { Thickness = 2, Color = UI.INK })
	m.Parent = folder
	o.cur = { la = { 0, 0 }, ra = { 0, 0 }, ll = { 0, 0 }, rl = { 0, 0 }, y = 0, side = 0 }
	return o
end
function UI.on.start(n) names = n for _, o in pairs(bots) do o.m:Destroy() end bots = {} take(1) UI.big(D.STAGES[A("Stage", 1)].n, "Find the hole. Copy the pose. Don't fall in!", "ffe45c", 3) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.bots(l)
	local now = {}
	for _, q in ipairs(l) do now[q[1]] = true local o = bots[q[1]] if not o then o = makeBot(q[1]) o.x, o.z = q[2], q[3] bots[q[1]] = o end o.tx, o.tz, o.k = q[2], q[3], q[4] end
	for id, o in pairs(bots) do if not now[id] and not o.fall then o.fall = os.clock() end end
end
---------------------------------------------------------------- what happens to you
local shake = 0
function UI.on.through(n, perfect, s, row, gold) UI.snd("ping", perfect and 1.9 or 1.4, 0.4) if perfect then UI.big(row and row > 1 and "PERFECT x" .. row .. "!" or "PERFECT!", "+" .. UI.nice(n), (gold or row and row > 2) and "ffd23f" or "8dff7a", 0.9) UI.tune({ 1.6, 2 }) local r = body() if r then UI.burst(r.Position, 14, { "8dff7a", "ffe45c", "ffffff" }, 26, 0.6, 0.8) end else local r = body() if r then UI.float(r.Position + Vector3.new(0, 4, 0), "Through! +" .. UI.nice(n), gold and "ffd23f" or "8dff7a") end end end
function UI.on.saved() UI.big("CLONK!", "Your hard hat saved you", "ffb52e", 1.6) shake = 0.8 UI.snd("thud", 0.7, 0.9) end
function UI.on.pushed(v, who) local r = body() if r then r.AssemblyLinearVelocity += v + Vector3.new(0, 14, 0) end shake = 0.5 UI.say(who .. " shoved you!", "ff9a9a") UI.snd("thud", 1.1, 0.6) end
function UI.on.shoved(ok) if ok == true then UI.say("Shoved!", "8dff7a", 1) elseif ok == false then UI.say("They did not move", "d9cfff", 1) end end
function UI.on.bonk(at) UI.burst(at, 8, { "ffe45c", "ffffff" }, 18, 0.5, 0.5) end
function UI.on.splat(who, at, why)
	UI.snd("launch", 0.6, 0.4)
	task.delay(0.8, function() UI.burst(Vector3.new(at.X, 4, -34), 22, { D.STAGES[A("Stage", 1)].pool, D.STAGES[A("Stage", 1)].deep, D.STAGES[A("Stage", 1)].edge }, 40, 1.4, 1.1) UI.snd("thud", 0.45, 0.5) end)
	if who == me then
		shake = 1.2
		local r = body()
		if r then r.AssemblyLinearVelocity = Vector3.new(0, 34, -70) end
		UI.big(why == "full" and "THE HOLE WAS FULL!" or "SPLAT!", why == "full" and "Be the first next time" or "The wall got you", "ff6a6a", 1.8)
	elseif bots[who] then bots[who].fall = os.clock() end
end
function UI.on.out(s, n, best) task.delay(1.9, function() UI.big(best and "NEW BEST: " .. s .. " WALLS!" or s .. " walls", "+" .. UI.nice(n) .. " coins. Watch the others!", best and "ffe45c" or "ffffff", 2.6) if best then UI.tune({ 1, 1.25, 1.5, 2 }) end end) end
function UI.on.won(n, s, best) UI.big("YOU WIN!", ("%d walls   +%s coins%s"):format(s, UI.nice(n), best and "   NEW BEST!" or ""), "ffd23f", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2, 2.5 }) local r = body() if r then for i = 0, 3 do task.delay(i * 0.3, UI.burst, r.Position + Vector3.new(0, 6, 0), 20, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 34, 0.8, 1.4) end end end
function UI.on.over(name, n) if not me:GetAttribute("In") then UI.big(name:upper() .. " WINS!", "after " .. n .. " walls", "ffe45c", 3) end end
function UI.changed(s) UI.chipL.Text = ("🏆 Best %d walls  ·  %d wins"):format(s.st.Best or 0, s.st.Wins or 0) end
---------------------------------------------------------------- trails
local function trail(plr) local r, _, c = body(plr) if not r or c:FindFirstChild("WallTrail") then return end local q = D.CFG.looks[plr:GetAttribute("Look") or 1] local a, b = new("Attachment", r, { Position = Vector3.new(0, 1, 0) }), new("Attachment", r, { Position = Vector3.new(0, -2, 0) }) local t = new("Trail", c, { Name = "WallTrail", Attachment0 = a, Attachment1 = b, Lifetime = 0.45, LightEmission = 0.6, Color = ColorSequence.new(hex(q.c), hex(q.c2)), Transparency = NumberSequence.new(0.25, 1) }) t:SetAttribute("Look", plr:GetAttribute("Look") or 1) end
task.spawn(function() while true do task.wait(1) for _, plr in ipairs(Players:GetPlayers()) do local c = plr.Character local t = c and c:FindFirstChild("WallTrail") if t and t:GetAttribute("Look") ~= (plr:GetAttribute("Look") or 1) then t:Destroy() end trail(plr) end end end)
---------------------------------------------------------------- every frame
local cam, was = W.CurrentCamera, nil
local Light, night = game:GetService("Lighting"), 0 -- how dark it is, 0 to 1
local day = Light.ExposureCompensation
Run:BindToRenderStep("Stage", Enum.RenderPriority.Camera.Value + 1, function(dt)
	shake = math.max(0, shake - dt * 1.7)
	local in_ = me:GetAttribute("In")
	if in_ or A("State") == "play" then -- see the stage and the wall together
		cam.CameraType = Enum.CameraType.Scriptable
		local r = body()
		local x = in_ and r and r.Position.X * 0.45 or 0
		local goal = CFrame.lookAt(Vector3.new(x, F + 25, -33), Vector3.new(x * 0.8, F + 2, 16))
		was = was and was:Lerp(goal, math.min(1, dt * 6)) or goal
		cam.CFrame = was * CFrame.new(math.noise(os.clock() * 15, 1) * shake * 2, math.noise(os.clock() * 15, 6) * shake * 2, 0)
		cam.FieldOfView = 66
	else was = nil if cam.CameraType == Enum.CameraType.Scriptable then cam.CameraType = Enum.CameraType.Custom end end
end)
Run.RenderStepped:Connect(function(dt)
	local now, t = W:GetServerTimeNow(), os.clock()
	local first, fz, dark = nil, nil, false
	for id, q in pairs(walls) do
		local w = q.w
		local z = D.FAR - (now - w.t) * w.speed
		if z < -22 then q.m:Destroy() walls[id] = nil
		else
			local zz = math.min(D.FAR, z)
			if q.cap then q.cap:PivotTo(CFrame.new(0, F, zz)) end
			for _, s in ipairs(q.s) do
				local x = s.h.x + (s.h.move ~= 0 and math.sin(now * 1.7 + s.h.seed) * s.h.move or 0)
				s.m:PivotTo(CFrame.new(x, F, zz)) s.plug:PivotTo(CFrame.new(x, F, zz - 1.2))
				local hidden = w.kind == "late" and z > 74 or w.kind == "blink" and z > 26 and (now * 1.3) % 1 > 0.5
				local black = w.kind == "dark"
				if black and z > 0 then dark = true end
				s.sign.Visible = not hidden and not (black and z > 48) -- in the dark you read the shape, and get the name late
				local want = hidden and 0 or black and 0.35 or 0.86
				if s.want ~= want then s.want = want for _, p in ipairs(s.plug:GetChildren()) do p.Transparency = want p.Material = hidden and Enum.Material.SmoothPlastic or Enum.Material.Neon p.Color = hex((w.gold and D.GOLD or D.TASTE[w.look])[hidden and 1 or 2]) p.Size = Vector3.new(p.Size.X, p.Size.Y, hidden and 0.8 or 0.3) end end
			end
			if z > 0 and (not fz or z < fz) then first, fz = q, z end
		end
	end
	local was_ = night
	night += ((dark and 1 or 0) - night) * math.min(1, dt * 5)
	if night < 0.01 and not dark then night = 0 end
	if night ~= was_ then Light.ExposureCompensation = day - 2 * night end
	-- bots
	for id, o in pairs(bots) do
		if o.fall then
			local a = t - o.fall
			if a > 1.6 then o.m:Destroy() bots[id] = nil continue end
			o.x += 0 o.z -= dt * 38
		else o.x += ((o.tx or o.x) - o.x) * math.min(1, dt * 11) o.z += ((o.tz or o.z) - o.z) * math.min(1, dt * 11) end
		local p, c = POSE[o.k] or POSE[1], o.cur
		local kk = math.min(1, dt * 14)
		for _, n in ipairs({ "la", "ra", "ll", "rl" }) do for i = 1, 2 do c[n][i] += (p[n][i] - c[n][i]) * kk end end
		c.y += (p.y - c.y) * kk c.side += ((p.side and 1.57 or 0) - c.side) * kk
		local move = math.abs((o.tx or o.x) - o.x) > 0.3 and not o.fall
		local fallY = o.fall and (t - o.fall) * 26 - (t - o.fall) ^ 2 * 46 or 0
		local root = CFrame.new(o.x, F + c.y + fallY + (move and math.abs(math.sin(t * 14)) * 0.3 or 0), o.z) * CFrame.Angles(o.fall and -(t - o.fall) * 7 or 0, c.side, 0)
		o.body:PivotTo(root)
		for _, n in ipairs({ "la", "ra", "ll", "rl" }) do local j = o[n] local sw = move and (n == "la" or n == "rl") and math.sin(t * 14) * 0.7 or move and -math.sin(t * 14) * 0.7 or 0 j.p.CFrame = root * CFrame.new(j.at) * CFrame.Angles(-c[n][1] + sw, 0, c[n][2]) * CFrame.new(j.off) end
	end
	-- words
	local st = A("State", "wait")
	topL.Text = st == "play" and ("WALL %d  ·  %d left"):format(A("Wall", 0), A("Left", 0)) or ("Next game in %d"):format(math.max(0, math.ceil(A("Next", now) - now)))
	local in_ = me:GetAttribute("In")
	tray.Visible, shove.b.Visible = in_ == true, in_ == true
	need.Visible = false
	if in_ and t < newsTill then
		need.Visible, needT.Text, need.BackgroundColor3 = true, news, hex("5a3f9a")
	elseif news then news, needT.TextColor3 = nil, UI.WHITE end
	if in_ and first and t >= newsTill then
		local r = body()
		local best, bd
		if r and first.s[1].sign.Visible then for _, s in ipairs(first.s) do local d = math.abs(s.m:GetPivot().X - r.Position.X) if not bd or d < bd then bd, best = d, s.h end end end
		if best then
			local good = pose == best.k and bd < 2.6
			need.Visible = true
			needT.Text = good and "PERFECT, STAY THERE!" or pose == best.k and "GOOD POSE! MOVE TO THE HOLE" or "DO THE " .. D.POSES[best.k].n .. " " .. D.POSES[best.k].e
			need.BackgroundColor3 = good and hex("2f9a55") or hex("c92f6f")
		end
	end
	UI.tip(st == "wait" and "The game starts soon. Buy upgrades while you wait!" or not in_ and "You're out. The next game starts soon" or nil)
end)
