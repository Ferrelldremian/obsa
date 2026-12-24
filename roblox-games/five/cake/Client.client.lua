-- Don't Drop the Cake: the swaying cake, the cars and balls, the arrow and the screen
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex = Players.LocalPlayer, Kit.hex
UI.start(D.CFG)
local tilt, vel, lastV, hurt, falls = Vector3.zero, Vector3.zero, Vector3.zero, 0, 0
---------------------------------------------------------------- cakes on heads
local cakes = {} -- player -> { model, layers = { parts }, n, look }
local function flavour(i, gold) local q = D.CFG.looks[i or 1] or D.CFG.looks[1] if gold then return "ffc21f", "fff6c8" end return q.c, q.c2 end
local function make(plr, n, look, gold)
	local old = cakes[plr]
	if old then old.m:Destroy() cakes[plr] = nil end
	if n <= 0 then return end
	local m = Instance.new("Model")
	m.Name = "Cake"
	local a, b = flavour(look, gold)
	local L = {}
	local function one(list) local g = {} for _, q in ipairs(list) do Kit.shape(q, 1, function(p, off) p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch = true, false, false, false p.Parent = m table.insert(g, { p, off }) end) end return g end
	local plate = one({ { "c", 0, 0, 0, 5.4, 0.25, 5.4, "e8edf3", 0, 0, 0, "m" } })
	for i = 1, n do
		local w = math.max(2.4, 4.7 - i * 0.14)
		local list = { { "c", 0, 0.62, 0, w, 1.1, w, i % 2 == 1 and a or b }, { "c", 0, 1.16, 0, w + 0.25, 0.26, w + 0.25, i % 2 == 1 and b or "ffffff" } }
		for k = 0, 5 do local g = k * 1.047 + i table.insert(list, { "s", math.cos(g) * w * 0.46, 0.95, math.sin(g) * w * 0.46, 0.55, 0.7, 0.55, i % 2 == 1 and b or "ffffff" }) end
		if i == n then table.insert(list, { "s", 0, 1.75, 0, 1.1, 1.1, 1.1, "ff3b4f" }) end
		L[i] = one(list)
	end
	m.Parent = UI.fx
	cakes[plr] = { m = m, plate = plate, L = L, n = n, look = look, gold = gold, w = math.random() * 6 }
end
local function pose(c, base, lean) -- each layer leans a bit more than the one below it
	for _, q in ipairs(c.plate) do q[1].CFrame = base * q[2] end
	local at = base * CFrame.new(0, 0.12, 0)
	local k = 0.34 / math.sqrt(c.n)
	local bend = CFrame.Angles(lean.Z * k, 0, -lean.X * k)
	for _, g in ipairs(c.L) do at = at * bend for _, q in ipairs(g) do q[1].CFrame = at * q[2] end at = at * CFrame.new(0, 1.24, 0) end
end
local function dropLayers(n, why)
	if n <= 0 then return end
	local c = cakes[me]
	if not c then return end
	UI.send("drop", n)
	UI.snd("thud", 0.8, 0.6) UI.snd("snap", 1.2, 0.4)
	local a, b = flavour(c.look, c.gold)
	local top = c.plate[1][1].Position + Vector3.new(0, c.n * 1.2, 0)
	UI.burst(top, 14, { a, b, "ffffff" }, 16, 1, 1)
	UI.float(top, why or "SPLAT!", "ff6f6f")
end
---------------------------------------------------------------- the moving things
local movers = {}
for i, q in ipairs(D.MOVE) do
	local m = Kit.static(q[7], CFrame.new(), 1, UI.fx, false)
	local parts = {}
	for _, p in ipairs(m:GetDescendants()) do if p:IsA("BasePart") then table.insert(parts, { p, p.CFrame }) end end
	movers[i] = { q = q, parts = parts, cf = nil }
end
local function hit(at, q)
	if os.clock() < hurt then return end
	hurt = os.clock() + 1.5
	local c = me.Character
	local r = c and c:FindFirstChild("HumanoidRootPart")
	if not r then return end
	local away = Vector3.new(r.Position.X - at.X, 0, r.Position.Z - at.Z)
	away = away.Magnitude > 0.1 and away.Unit or Vector3.new(0, 0, 1)
	r.AssemblyLinearVelocity = away * 55 + Vector3.new(0, 34, 0)
	local glue = UI.me and UI.me.up.glue or 0
	dropLayers(math.max(1, 3 - math.floor(glue / 2)), "BONK!")
	UI.burst(r.Position, 8, { "ffe45c", "ffffff" }, 20, 0.7, 0.6)
end
---------------------------------------------------------------- where to go
local goal = Kit.static({ { "c", 0, 0.3, 0, 13, 0.4, 13, "8dff7a", 0, 0, 0, "n" }, { "k", 0, 15, 0, 6, 6, 6, "8dff7a", math.pi, 0, 0, "n" } }, CFrame.new(0, -500, 0), 1, UI.fx, false)
local arrow = Kit.static({ { "b", 0, 0, 0.6, 0.6, 0.25, 2, "8dff7a", 0, 0, 0, "n" }, { "k", 0, 0, -1, 1.7, 1.5, 0.4, "8dff7a", -math.pi / 2, 0, 0, "n" } }, CFrame.new(0, -500, 0), 1, UI.fx, false)
arrow.PrimaryPart = arrow:FindFirstChildWhichIsA("BasePart")
goal.PrimaryPart = goal:FindFirstChildWhichIsA("BasePart")
local goalOff, arrowOff = {}, {}
for _, p in ipairs(goal:GetDescendants()) do if p:IsA("BasePart") then table.insert(goalOff, { p, CFrame.new(0, 500, 0) * p.CFrame }) end end
for _, p in ipairs(arrow:GetDescendants()) do if p:IsA("BasePart") then table.insert(arrowOff, { p, CFrame.new(0, 500, 0) * p.CFrame }) end end
local function set(list, cf) for _, q in ipairs(list) do q[1].CFrame = cf * q[2] end end
local meter = UI.scaled(UI.edge(UI.round(UI.new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -66), Size = UDim2.fromOffset(380, 26), BackgroundTransparency = 0.2, Visible = false }), 13)))
local mid = UI.round(UI.new("Frame", meter, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0, 22, 1, 8), BackgroundColor3 = UI.GREEN }), 11)
local homeB = UI.scaled(UI.new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 60), Size = UDim2.fromOffset(170, 44), BackgroundTransparency = 1 }))
UI.btn(homeB, "🏠 BAKERY", hex("4b8dff"), { Size = UDim2.fromScale(1, 1) }, function() UI.send("home") end)
function UI.on.order(i, n, gold)
	tilt, vel = Vector3.zero, Vector3.zero
	local h = D.HOUSE[i]
	UI.big(gold and "GOLDEN ORDER! 3x coins" or n .. " layers for " .. h.who, D.DIST[h.d].n .. ". Keep it steady!", gold and "ffd23f" or nil, 2.4)
	UI.tune(gold and { 1, 1.33, 1.66, 2 } or { 1, 1.33 })
end
function UI.on.paid(pay, n, full, fresh, i)
	local h = D.HOUSE[i]
	UI.big("+" .. UI.nice(pay) .. " coins", (n == full and "Perfect cake! " or n .. " of " .. full .. " layers. ") .. (fresh and "Still fresh!" or ""), n == full and "8dff7a" or "ffe45c", 2.4)
	UI.tune(n == full and { 1, 1.25, 1.5, 2 } or { 1.2, 1.5 })
	UI.burst(Vector3.new(h.x * 0.75, 8, h.z), 30, { "ff8ac4", "ffd23f", "8dff7a", "4bb3ff", "ffffff" }, 30, 0.9, 1.4)
end
function UI.on.gone() UI.big("SPLAT!", "No cake left. Back to the bakery!", "ff6f6f", 2) UI.tune({ 0.8, 0.6 }) end
function UI.changed(s) UI.chipL.Text = ("🎂 %s delivered"):format(UI.nice(s.st.Delivered or 0)) end
---------------------------------------------------------------- every frame
Run.RenderStepped:Connect(function(dt)
	dt = math.min(dt, 0.05)
	local t = workspace:GetServerTimeNow()
	local c = me.Character
	local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid")
	for _, m in ipairs(movers) do
		local at, way = D.where(m.q, t)
		local cf = CFrame.new(at) * CFrame.Angles(0, way > 0 and 0 or math.pi, 0)
		local near = not r or math.abs(r.Position.Z - at.Z) < 230
		if near or not m.cf then
			m.cf = cf
			for _, q in ipairs(m.parts) do q[1].CFrame = cf * q[2] end
			local high = m.q[1] == "swing" and 0 or 2
			if r and (r.Position - at - Vector3.new(0, high, 0)).Magnitude < m.q[6] + 1.6 then hit(at, m.q) end
		end
	end
	for _, plr in ipairs(Players:GetPlayers()) do
		local n, look, gold = plr:GetAttribute("Cake") or 0, plr:GetAttribute("Look") or 1, plr:GetAttribute("Gold") == true
		local k = cakes[plr]
		if (k and k.n or 0) ~= n or k and (k.look ~= look or k.gold ~= gold) then make(plr, n, look, gold) k = cakes[plr] end
		if k then
			local ch = plr.Character
			local head = ch and ch:FindFirstChild("HumanoidRootPart")
			if head then pose(k, CFrame.new(head.Position + Vector3.new(0, 4.1, 0)) * CFrame.Angles(0, 0, 0), plr == me and tilt or Vector3.new(math.sin(t * 2 + k.w) * 0.25, 0, math.cos(t * 1.7 + k.w) * 0.25)) end
		end
	end
	for plr, k in pairs(cakes) do if not plr.Parent then k.m:Destroy() cakes[plr] = nil end end
	if not r or not h then return end
	local mine = cakes[me]
	meter.Visible = mine ~= nil
	local i = me:GetAttribute("House") or 0
	if mine then
		-- the cake is a wobbly tower: it leans away from every push, and swings back
		local v = Vector3.new(r.AssemblyLinearVelocity.X, 0, r.AssemblyLinearVelocity.Z)
		local push = (v - lastV) / math.max(dt, 1e-3)
		if push.Magnitude > 260 then push = push.Unit * 260 end
		lastV = lastV:Lerp(v, math.min(1, dt * 9))
		local hands = UI.me and UI.me.up.hands or 0
		local soft = (0.55 + mine.n * 0.055) / (1 + hands * 0.11)
		local wind = 0
		if r.Position.Z < D.START - 5 * D.LEN and i > 0 then wind = math.sin(t * 0.9) * 1.6 + math.sin(t * 2.3) * 0.8 end
		vel += (-(push * 0.062) * soft - tilt * (8.5 - math.min(4, mine.n * 0.22)) - vel * 1.5 + Vector3.new(wind * soft, 0, 0)) * dt
		tilt += vel * dt
		local a = tilt.Magnitude
		if a > 1 and os.clock() > falls then falls = os.clock() + 0.7 dropLayers(1) tilt *= 0.45 vel *= 0.3 a = tilt.Magnitude end
		local side = workspace.CurrentCamera.CFrame.RightVector:Dot(tilt) + tilt.Magnitude * 0.0
		mid.Position = UDim2.fromScale(0.5 + math.clamp(side, -1, 1) * 0.47, 0.5)
		mid.BackgroundColor3 = a < 0.45 and UI.GREEN or a < 0.75 and UI.HOT or UI.RED
	else lastV = Vector3.zero end
	local target = i > 0 and Vector3.new(D.HOUSE[i].x - (D.HOUSE[i].x < 0 and -6 or 6), 0, D.HOUSE[i].z) or Vector3.new(0, 0, -8)
	set(goalOff, CFrame.new(target + Vector3.new(0, i > 0 and 0 or 0.2, 0)) * CFrame.Angles(0, t * 1.5, 0))
	local d = target - r.Position
	set(arrowOff, d.Magnitude > 16 and CFrame.lookAt(r.Position + Vector3.new(0, -2.5, 0), r.Position + Vector3.new(d.X, -2.5, d.Z)) * CFrame.new(0, 0, -6) or CFrame.new(0, -500, 0))
	UI.tip(i > 0 and ("%s's house: %d m away"):format(D.HOUSE[i].who, math.floor(d.Magnitude / 3)) or d.Magnitude > 9 and "Step on the glowing circle to pick up a cake" or nil)
	if r.Position.Y < -14 then -- fell in a gap: back to the edge, two layers poorer
		local z = r.Position.Z
		for _, g in ipairs(D.GAPS) do local z0 = D.START - (g[1] - 1) * D.LEN - g[2] if z < z0 + 4 and z > z0 - g[3] - 4 then z = z0 + 7 break end end
		r.CFrame = CFrame.new(0, 4, z)
		r.AssemblyLinearVelocity = Vector3.zero
		tilt, vel, lastV = Vector3.zero, Vector3.zero, Vector3.zero
		dropLayers(2, "SPLASH!")
	end
end)
