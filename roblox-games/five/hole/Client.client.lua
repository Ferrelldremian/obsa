-- My Pet Black Hole: draws the world's snacks, everybody's pet, and everything being swallowed
local Players, RS, Run, TS, Lighting = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new = Players.LocalPlayer, Kit.hex, UI.new
UI.start(D.CFG)
local function body(plr) local c = (plr or me).Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local function lookDown(c) -- start with the camera a bit higher than usual
	local root = c:WaitForChild("HumanoidRootPart", 10)
	task.wait(0.3)
	if root then local f = root.CFrame.LookVector workspace.CurrentCamera.CFrame = CFrame.lookAt(root.Position - f * 14 + Vector3.new(0, 10, 0), root.Position) end
end
me.CharacterAdded:Connect(lookDown)
if me.Character then task.spawn(lookDown, me.Character) end
local function level(plr) return (plr or me):GetAttribute("Level") or 1 end
---------------------------------------------------------------- the bar at the top
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(430, 64), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local badge = UI.round(new("TextLabel", bar, { Position = UDim2.fromOffset(8, 7), Size = UDim2.fromOffset(50, 50), BackgroundTransparency = 0, BackgroundColor3 = hex("7d5cff"), Text = "1" }), 25) UI.pad(badge, 0.18, 0.1)
local word = new("TextLabel", bar, { Position = UDim2.fromOffset(70, 7), Size = UDim2.fromOffset(345, 22), TextXAlignment = Enum.TextXAlignment.Left })
local track = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(70, 35), Size = UDim2.fromOffset(345, 19), BackgroundColor3 = hex("3a2f5c") }), 9)
local fill = UI.round(new("Frame", track, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = hex("ff7ae0") }), 9)
new("UIGradient", fill, { Color = ColorSequence.new(hex("ffffff"), hex("b9a0ff")) })
local snackBar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 96), Size = UDim2.fromOffset(360, 40), BackgroundTransparency = 0.12, Visible = false }), 14), nil, 0.5, 2))
local snackFill = UI.round(new("Frame", snackBar, { Position = UDim2.fromOffset(6, 6), Size = UDim2.fromOffset(348, 28), BackgroundColor3 = UI.HOT }), 10)
local snackT = new("TextLabel", snackBar, { Position = UDim2.fromOffset(6, 9), Size = UDim2.fromOffset(348, 22), ZIndex = 3 })
---------------------------------------------------------------- choosing a place
local map = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = UDim2.fromOffset(560, 440), Visible = false, ZIndex = 25, Active = true }), 20), nil, 0.6, 3))
new("TextLabel", map, { Position = UDim2.fromOffset(20, 14), Size = UDim2.fromOffset(400, 34), Text = "WHERE TO EAT?", TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("ffe45c") })
UI.btn(map, "X", UI.RED, { Position = UDim2.fromOffset(496, 12), Size = UDim2.fromOffset(48, 42) }, function() map.Visible = false end)
local rows = {}
local function drawMap()
	for i, z in ipairs(D.ZONES) do
		local open = level() >= z.lv
		rows[i].Text = open and z.n or "🔒 Level " .. z.lv
		rows[i].BackgroundColor3 = open and hex(z.wall):Lerp(Color3.new(0, 0, 0), 0.15) or hex("5a5070")
	end
end
for i in ipairs(D.ZONES) do rows[i] = UI.btn(map, "", UI.GREEN, { Position = UDim2.fromOffset(20 + ((i - 1) % 2) * 264, 66 + math.floor((i - 1) / 2) * 90), Size = UDim2.fromOffset(254, 78) }, function() if level() >= D.ZONES[i].lv then UI.send("go", i) map.Visible = false UI.snd("whoosh", 0.7, 0.4) else UI.snd("thud", 1.4, 0.3) end end) end
UI.scaled(UI.btn(UI.gui, "🗺 PLACES", hex("2f9fe0"), { Position = UDim2.fromOffset(10, 112), Size = UDim2.fromOffset(150, 46) }, function() drawMap() map.Visible = not map.Visible end))
local gulp = UI.action("GULP!", -24, -150, 118, "b06bff", Enum.KeyCode.E, function(o) o.wait(24 - 1.4 * (UI.me and UI.me.up.gulp or 0)) UI.send("gulp") end)
---------------------------------------------------------------- the things to eat live on this screen only
local folder = Instance.new("Folder") folder.Name = "Snacks" folder.Parent = workspace
local gone, golden, models, flying, proto = {}, {}, {}, {}, {}
local function build(id)
	local q = D.PLACES[id]
	local key = q.z * 10 + q.t
	local m = proto[key]
	if not m then -- built once, copied after that
		m = Instance.new("Model")
		for _, s in ipairs(D.ZONES[q.z].things[q.t].s) do Kit.shape(s, D.ZONES[q.z].k or 1, function(p, off) p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CFrame, p.Parent = true, false, false, false, off, m end) end
		m.WorldPivot = CFrame.new()
		proto[key] = m
	end
	m = m:Clone()
	if golden[id] then
		for _, p in ipairs(m:GetDescendants()) do if p:IsA("BasePart") then p.Color, p.Material = hex(p.Color.G > 0.6 and "ffe88a" or "ffc21f"), Enum.Material.Foil end end
		local a = m:FindFirstChildWhichIsA("BasePart")
		new("Sparkles", a, { SparkleColor = hex("ffd23f") })
	end
	m:PivotTo(CFrame.new(q.at) * CFrame.Angles(0, q.a, 0))
	m.Parent = folder
	return m
end
local queue, showZ = {}, 0
local function want(z)
	if z == showZ then return end
	showZ = z
	queue = {}
	for id, m in pairs(models) do if math.abs(D.PLACES[id].z - z) > 1 then m:Destroy() models[id] = nil end end
	for _, zi in ipairs({ z, z + 1, z - 1 }) do for _, id in ipairs(D.BY[zi] or {}) do if not models[id] and not gone[id] then table.insert(queue, id) end end end
end
local function pop(m) -- springs up out of the ground
	local s = m:GetScale()
	local t0 = os.clock()
	task.spawn(function() while m.Parent and os.clock() - t0 < 0.35 do local k = (os.clock() - t0) / 0.35 m:ScaleTo(math.max(0.05, s * (k + math.sin(k * math.pi) * 0.25))) Run.RenderStepped:Wait() end if m.Parent then m:ScaleTo(s) end end)
end
function UI.on.state(d, g) for _, id in ipairs(d) do gone[id] = true if models[id] then models[id]:Destroy() models[id] = nil end end for _, id in ipairs(g) do golden[id] = true if models[id] then models[id]:Destroy() models[id] = nil table.insert(queue, id) end end end
function UI.on.back(ids, g)
	for _, id in ipairs(g) do golden[id] = true end
	for _, id in ipairs(ids) do
		gone[id] = nil
		if math.abs(D.PLACES[id].z - showZ) <= 1 and not models[id] then models[id] = build(id) pop(models[id]) end
	end
end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("state") end)
---------------------------------------------------------------- pets
local pets = {}
local function makePet(plr)
	local look = D.CFG.looks[plr:GetAttribute("Look") or 1] or D.CFG.looks[1]
	local m = Instance.new("Folder")
	local o = { m = m, look = plr:GetAttribute("Look") or 1, d = 2, at = nil, full = 0, ring = {}, bits = {}, rain = look.rainbow }
	local function part(shape, c, mat) return new("Part", m, { Shape = shape, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = mat or Enum.Material.Neon, Color = c, Size = Vector3.one }) end
	o.core = part(Enum.PartType.Ball, Color3.new(0, 0, 0), Enum.Material.SmoothPlastic)
	o.halo = part(Enum.PartType.Ball, hex(look.c), Enum.Material.ForceField)
	for i = 1, 18 do o.ring[i] = part(Enum.PartType.Block, hex(i % 3 == 0 and look.c2 or look.c)) end
	for i = 1, 10 do o.bits[i] = part(Enum.PartType.Block, hex(look.c2)) end
	o.eyes = {}
	for s = 1, 2 do o.eyes[s] = { part(Enum.PartType.Ball, Color3.new(1, 1, 1), Enum.Material.SmoothPlastic), part(Enum.PartType.Ball, hex("20162e"), Enum.Material.SmoothPlastic) } end
	o.light = new("PointLight", o.core, { Color = hex(look.c), Range = 16, Brightness = 0.8 })
	local g = new("BillboardGui", o.core, { Size = UDim2.fromOffset(190, 40), StudsOffset = Vector3.new(0, 3, 0), MaxDistance = 130 })
	o.gui, o.tag = g, new("TextLabel", g, { Size = UDim2.fromScale(1, 1) })
	new("UIStroke", o.tag, { Thickness = 2, Color = UI.INK })
	m.Parent = UI.fx
	return o
end
local function eyesOf(o, cf, d, t, busy)
	local blink = (t % 3.7) < 0.13 and 0.12 or 1
	for s, e in ipairs(o.eyes) do
		local x = (s == 1 and -0.21 or 0.21) * d
		local k = d * (busy and 0.27 or 0.23)
		e[1].Size = Vector3.one * k
		e[1].CFrame = cf * CFrame.new(x, d * 0.17, d * 0.43)
		e[2].Size = Vector3.one * k * 0.58 * math.max(blink, 0.3)
		e[2].CFrame = cf * CFrame.new(x * 0.94 + math.sin(t * 1.1) * d * 0.02, d * 0.17 + (busy and 0.02 or 0) * d, d * 0.43 + k * 0.3)
		e[1].Transparency = blink < 1 and 1 or 0 e[2].Transparency = blink < 1 and 1 or 0
	end
end
local gulping = {}
function UI.on.gulp(plr, t) gulping[plr] = os.clock() + t if plr == me then UI.big("MEGA GULP!", nil, "ff9bf0", 1.4) UI.snd("launch", 0.45, 0.8) UI.tune({ 1, 0.8, 0.6 }) end end
---------------------------------------------------------------- being swallowed
local combo, comboAt = 0, 0
function UI.on.ate(plr, ids, coins)
	local o = pets[plr]
	for _, id in ipairs(ids) do
		gone[id] = true
		local q, g = D.PLACES[id], golden[id]
		golden[id] = nil
		local m = models[id]
		models[id] = nil
		if m then
			if o and #flying < 70 then table.insert(flying, { m = m, o = o, plr = plr, t = 0, from = m:GetPivot(), s = m:GetScale(), r = D.ZONES[q.z].things[q.t].r, turn = math.random() < 0.5 and -1 or 1 }) else m:Destroy() end
		end
		if g and plr == me then UI.big("GOLDEN " .. D.ZONES[q.z].things[q.t].n:upper() .. "!", "8 times the food", "ffd23f", 1.6) UI.tune({ 1.2, 1.5, 1.8, 2.4 }) end
	end
	if o then o.full = math.min(1, o.full + 0.25) end
	if plr == me then
		combo = os.clock() - comboAt < 1.3 and combo + #ids or #ids
		comboAt = os.clock()
		UI.snd("ping", 0.8 + math.min(combo, 40) * 0.03, 0.16)
		if #ids >= 1 then UI.snd("launch", 1.6 - math.min(1, level() / 90) * 0.9, 0.16) end
		local r = body()
		if r and (combo % 5 == 0 or #ids > 2) then UI.float((o and o.at or r.Position) + Vector3.new(0, 2, 0), "+" .. UI.nice(coins), "ffe45c") end
	end
end
function UI.on.grew(l)
	local f = D.form(l)
	if f ~= D.form(l - 1) then UI.big("YOUR PET IS A " .. f:upper() .. "!", "Level " .. l, "ff9bf0", 3) UI.tune({ 1, 1.25, 1.5, 1.75, 2 }) else UI.say("Level " .. l .. "! Bigger mouth, bigger snacks", "ff9bf0", 1.8) UI.tune({ 1.3, 1.7 }) end
	local o = pets[me]
	if o and o.at then UI.burst(o.at, 18, { "ff9bf0", "b06bff", "ffffff", "ffe45c" }, 20 + l * 0.5, 0.6 + l * 0.02, 1) end
end
function UI.on.open(i) task.delay(1.2, function() UI.big(D.ZONES[i].n:upper() .. " IS OPEN!", "Go through the gate, or tap PLACES", "8dff7a", 3.4) UI.tune({ 1, 1.33, 1.66, 2, 2.5 }) end) end
---------------------------------------------------------------- the Mega Snack
local snack
function UI.on.snack(kind, at, z)
	local q = D.SNACKS[kind]
	if snack then snack.m:Destroy() end
	local m = Instance.new("Model")
	for _, s in ipairs(q[2]) do Kit.shape(s, 1, function(p, off) p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CFrame, p.Parent = true, false, false, false, off, m end) end
	m.WorldPivot = CFrame.new()
	m.Parent = UI.fx
	snack = { m = m, at = at, t = os.clock(), n = q[1], k = 1 }
	UI.big("A " .. q[1] .. " IS FALLING!", "In " .. D.ZONES[z].n .. ". Everyone eat it together!", "ffb52e", 4)
	UI.snd("launch", 0.35, 0.8) UI.tune({ 2, 1.6, 1.3, 1 })
end
function UI.on.snackEnd(won)
	if snack then if won then for i = 0, 3 do task.delay(i * 0.15, UI.burst, snack.at + Vector3.new(0, 8, 0), 16, { "ffd23f", "ff7ab8", "8dff7a", "ffffff" }, 44, 1.6, 1.4) end end snack.m:Destroy() snack = nil end
	if not won then UI.say("The Mega Snack rolled away. More pets next time!", "d9cfff") end
end
function UI.on.shared(n) UI.big("YUM! +" .. UI.nice(n), "You helped eat the Mega Snack", "8dff7a", 2.6) UI.tune({ 1, 1.25, 1.5, 2, 2.5 }) end
---------------------------------------------------------------- too big to eat yet: say so
local tag = new("BillboardGui", UI.fx, { Size = UDim2.fromScale(12, 3), AlwaysOnTop = true, Enabled = false, StudsOffset = Vector3.new(0, 2, 0) })
local tagP = new("Part", UI.fx, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = Vector3.one })
tag.Adornee = tagP
local tagT = new("TextLabel", tag, { Size = UDim2.fromScale(1, 1), TextColor3 = hex("ff9a9a") }) new("UIStroke", tagT, { Thickness = 2, Color = UI.INK })
function UI.changed(s)
	local l = D.level(s.st.Mass or 0)
	local a, b = D.need(l), D.need(l + 1)
	badge.Text = tostring(l)
	word.Text = D.form(l) .. "  ·  " .. UI.nice(s.st.Eaten or 0) .. " eaten"
	TS:Create(fill, TweenInfo.new(0.2), { Size = UDim2.fromScale(math.clamp(((s.st.Mass or 0) - a) / (b - a), 0.03, 1), 1) }):Play()
	local nextZ for _, z in ipairs(D.ZONES) do if z.lv > l then nextZ = z break end end
	UI.chipL.Text = nextZ and ("🔒 %s: level %d"):format(nextZ.n, nextZ.lv) or "🌌 Eat the stars!"
	for i = 2, #D.ZONES do local g = workspace:FindFirstChild("World") and workspace.World:FindFirstChild("Gate" .. i) if g then local o = l >= D.ZONES[i].lv g.CanCollide, g.Transparency = not o, o and 1 or 0.1 end end
	if map.Visible then drawMap() end
end
local tick2, tick3, faded = 0, 0, {}
local function fade(m, a) for _, p in ipairs(m:GetDescendants()) do if p:IsA("BasePart") then p.LocalTransparencyModifier = a end end end
local function seeThrough(o) -- whatever stands between you and your pet turns into glass
	local a = workspace.CurrentCamera.CFrame.Position
	local v = o.at - a
	local len = v.Magnitude
	local now = {}
	for id, m in pairs(models) do
		local q = D.PLACES[id]
		local rr = D.ZONES[q.z].things[q.t].r
		if rr > 3 then
			local u = Vector3.new(q.at.X - a.X, 0, q.at.Z - a.Z)
			local k = math.clamp(u:Dot(v) / (len * len), 0, 0.92)
			local d = u - Vector3.new(v.X, 0, v.Z) * k
			if d.Magnitude < rr * 1.25 + 2 then now[m] = true if not faded[m] then fade(m, 0.8) end end
		end
	end
	for m in pairs(faded) do if not now[m] and m.Parent then fade(m, 0) end end
	faded = now
end
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	local r, h = body()
	if r then want(D.zoneAt(r.Position.Z)) end
	for _ = 1, 5 do local id = table.remove(queue, 1) if not id then break end if not gone[id] and not models[id] then models[id] = build(id) end end
	-- pets
	for _, plr in ipairs(Players:GetPlayers()) do
		local root = body(plr)
		local o = pets[plr]
		if o and (o.look ~= (plr:GetAttribute("Look") or 1) or not root) then o.m:Destroy() pets[plr] = nil o = nil end
		if root and not o then o = makePet(plr) pets[plr] = o end
		if o then
			local l = level(plr)
			local g = gulping[plr] and t < gulping[plr]
			o.full = math.max(0, o.full - dt * 1.4)
			local want2 = D.wide(l) * (1 + o.full * 0.14) * (g and 1.45 or 1)
			o.d += (want2 - o.d) * math.min(1, dt * 7)
			local d = o.d
			local goal = (root.CFrame * CFrame.new(0, d * 0.5 + 2.2 + math.sin(t * 1.8) * 0.3, -(d * 0.42 + 3.6))).Position
			o.at = o.at and (o.at - goal).Magnitude < 90 and o.at:Lerp(goal, math.min(1, dt * 7)) or goal
			local cf = CFrame.lookAt(o.at, o.at - root.CFrame.LookVector) -- its face looks ahead, away from you, unless you stand still
			local cam = workspace.CurrentCamera.CFrame.Position
			local still = root.AssemblyLinearVelocity.Magnitude < 2
			o.look2 = (o.look2 or 0) + ((still and 1 or 0) - (o.look2 or 0)) * math.min(1, dt * 4)
			local a, b = root.CFrame.LookVector, ((cam - o.at) * Vector3.new(1, 0.4, 1)).Unit
			local f = a:Lerp(b, o.look2) if f.Magnitude < 0.1 then f = b end
			cf = CFrame.lookAt(o.at, o.at - f)
			o.core.Size = Vector3.one * d o.core.CFrame = cf
			o.halo.Size = Vector3.one * d * 1.16 o.halo.CFrame = cf
			local tilt = CFrame.new(o.at) * CFrame.Angles(0.42 + math.sin(t * 0.7) * 0.12, 0, 0.3)
			local spin = t * (g and 7 or 2.2 + o.full * 3)
			for i, p in ipairs(o.ring) do
				local a2 = i / #o.ring * 6.283 + spin
				local rr = d * (0.86 + 0.08 * math.sin(i * 1.7 + t * 3))
				p.Size = Vector3.new(d * 0.27, d * 0.05, d * 0.13)
				p.CFrame = tilt * CFrame.Angles(0, a2, 0) * CFrame.new(0, 0, rr)
				if o.rain then p.Color = Color3.fromHSV((i / #o.ring + t * 0.2) % 1, 0.7, 1) end
			end
			for i, p in ipairs(o.bits) do -- crumbs spiralling in
				local k = (t * (g and 1.6 or 0.55) + i / #o.bits) % 1
				local rr = d * (0.5 + (1 - k) * (g and 2.6 or 1.1))
				p.Size = Vector3.one * d * 0.07 * (0.3 + 1 - k)
				p.CFrame = CFrame.new(o.at) * CFrame.Angles(0, i * 2.4 + k * 7, 0) * CFrame.new(0, (1 - k) * d * 0.5 * math.sin(i * 5), rr) * CFrame.Angles(t * 3, i, 0)
			end
			eyesOf(o, cf, d, t + plr.UserId % 7, o.full > 0.3 or g)
			o.light.Range = math.min(40, 10 + d * 1.6)
			o.gui.StudsOffset = Vector3.new(0, d * 0.75 + 1.6, 0)
			o.gui.Enabled = plr ~= me
			o.tag.Text = plr.DisplayName .. "'s " .. D.form(l) .. "  " .. l
		end
	end
	for plr, o in pairs(pets) do if not plr.Parent then o.m:Destroy() pets[plr] = nil end end
	-- everything on its way in: a curl, a stretch and it is gone
	for i = #flying, 1, -1 do
		local f = flying[i]
		f.t += dt / math.clamp(0.34 + f.r * 0.02, 0.34, 0.85)
		if f.t >= 1 or not f.o.at or not f.m.Parent then f.m:Destroy() table.remove(flying, i)
		else
			local k = f.t * f.t
			local side = Vector3.new(-(f.o.at.Z - f.from.Z), 0, f.o.at.X - f.from.X) * 0.45 * math.sin(f.t * math.pi) * f.turn
			f.m:ScaleTo(math.max(0.03, f.s * (1 - k * 0.97)))
			f.m:PivotTo(CFrame.new(f.from.Position:Lerp(f.o.at, k) + side + Vector3.new(0, math.sin(f.t * math.pi) * 3, 0)) * CFrame.Angles(k * 5, f.t * 9 * f.turn, k * 4))
		end
	end
	-- the snack from the sky
	if snack then
		local a = t - snack.t
		local fall = math.clamp(a / 3, 0, 1)
		local left = workspace:GetAttribute("Snack") or 0
		snack.k += (0.25 + left * 0.75 - snack.k) * math.min(1, dt * 6)
		snack.m:ScaleTo(math.max(0.05, snack.k))
		snack.m:PivotTo(CFrame.new(snack.at + Vector3.new(0, (1 - fall * fall) * 220 - 3, 0)) * CFrame.Angles(0, t * 0.7, 0))
		if fall >= 1 and not snack.hit then snack.hit = true UI.snd("thud", 0.35, 1) UI.burst(snack.at, 26, { "ffffff", "ffe45c", "ff7ab8" }, 40, 1.4, 1) end
		snackFill.Size = UDim2.fromOffset(math.max(20, 348 * left), 28)
		snackT.Text = snack.n
	end
	snackBar.Visible = snack ~= nil
	tick3 -= dt
	if tick3 <= 0 and pets[me] and pets[me].at then tick3 = 0.12 seeThrough(pets[me]) end
	tick2 -= dt
	if tick2 <= 0 and r then
		tick2 = 0.25
		local l, best, bd = level(), nil, 1e9
		local reach = D.reach(l, me:GetAttribute("Pull") or 0)
		local food = 1e9
		for _, id in ipairs(D.BY[showZ] or {}) do
			if not gone[id] then
				local q = D.PLACES[id]
				local th = D.ZONES[q.z].things[q.t]
				local d = ((q.at - r.Position) * Vector3.new(1, 0, 1)).Magnitude - th.r
				if th.need > l then if d < bd then bd, best = d, q end elseif d < food then food = d end
			end
		end
		tag.Enabled = best ~= nil and bd < reach * 0.8
		if tag.Enabled then local th = D.ZONES[best.z].things[best.t] tagP.CFrame = CFrame.new(best.at + Vector3.new(0, th.r + 2, 0)) tagT.Text = "Too big! Level " .. th.need end
		local cur = D.ZONES[showZ]
		UI.tip(snack and "Run to the " .. snack.n:lower() .. " and eat it!" or food > 60 and "Walk up to things and your pet eats them" or cur and l >= cur.lv + 12 and D.ZONES[showZ + 1] and l >= D.ZONES[showZ + 1].lv and "Tiny snacks here! Go on to " .. D.ZONES[showZ + 1].n or nil)
		local dw = D.wide(l)
		me.CameraMaxZoomDistance = 40 + dw * 4
		me.CameraMinZoomDistance = 9 + dw * 1.9
		h.CameraOffset = Vector3.new(0, dw * 0.55, 0)
		local space = showZ == #D.ZONES
		TS:Create(Lighting, TweenInfo.new(1.5), { ClockTime = space and 0 or 14, Ambient = space and Color3.fromRGB(165, 150, 215) or Color3.fromRGB(150, 145, 165), OutdoorAmbient = space and Color3.fromRGB(175, 160, 225) or Color3.fromRGB(150, 150, 170), ExposureCompensation = space and 0.35 or -0.25 }):Play()
	end
end)
