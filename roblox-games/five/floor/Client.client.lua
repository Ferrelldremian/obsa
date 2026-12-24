-- One More Floor: the clock, the bag, the choice, and drawing every danger
local Players, RS, Run, Lighting = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, HALF = Players.LocalPlayer, Kit.hex, D.W / 2
UI.start(D.CFG)
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local function now() return workspace:GetServerTimeNow() end
local new = UI.new
local clock = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(300, 78), BackgroundTransparency = 0.15, Visible = false }), 18), UI.HOT, 0.2, 3))
local clockT = new("TextLabel", clock, { Position = UDim2.fromOffset(10, 4), Size = UDim2.fromOffset(100, 70) })
local floorT = new("TextLabel", clock, { Position = UDim2.fromOffset(116, 8), Size = UDim2.fromOffset(174, 28), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("ffe45c") })
local heartT = new("TextLabel", clock, { Position = UDim2.fromOffset(116, 42), Size = UDim2.fromOffset(174, 26), TextXAlignment = Enum.TextXAlignment.Left })
local ask = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.6), Size = UDim2.fromOffset(620, 210), Visible = false, ZIndex = 25 }), 22), nil, 0.4, 3))
local askT = new("TextLabel", ask, { Position = UDim2.fromOffset(20, 14), Size = UDim2.fromOffset(580, 40) })
local askS = new("TextLabel", ask, { Position = UDim2.fromOffset(20, 58), Size = UDim2.fromOffset(580, 24), TextColor3 = hex("d9cfff") })
local function vote(v) UI.send("vote", v) ask.Visible = false UI.tip(v == "more" and "Going up..." or nil) end
local cashB = UI.btn(ask, "CASH OUT", UI.GREEN, { Position = UDim2.fromOffset(20, 100), Size = UDim2.fromOffset(280, 88) }, function() vote("cash") end)
UI.btn(ask, "ONE MORE FLOOR", hex("ff4b5f"), { Position = UDim2.fromOffset(320, 100), Size = UDim2.fromOffset(280, 88) }, function() vote("more") end)
local till, askTill, lift, bad, drawn, O = 0, 0, nil, {}, {}, nil
---------------------------------------------------------------- light for each kind of floor
local HOME = { a = Color3.fromRGB(170, 150, 140), o = Color3.fromRGB(190, 170, 160), e = 0.05 }
local lamp
local function light(id)
	local T
	for _, q in ipairs(D.THEME) do if q.id == id then T = q end end
	if T then
		local c = hex(T.light)
		Lighting.Ambient = T.dark and c:Lerp(Color3.new(0, 0, 0), 0.55) or c:Lerp(Color3.new(0.5, 0.5, 0.55), 0.35)
		Lighting.OutdoorAmbient = Lighting.Ambient
		workspace.Gravity = T.gravity or 196.2
	else Lighting.Ambient, Lighting.OutdoorAmbient = HOME.a, HOME.o workspace.Gravity = 196.2 end
	local r = body()
	if lamp then lamp:Destroy() lamp = nil end
	if T and T.dark and r then lamp = new("PointLight", r, { Range = 26, Brightness = 1.6, Color = Color3.fromRGB(255, 226, 170) }) end
end
light(nil)
me:GetAttributeChangedSignal("Theme"):Connect(function() light(me:GetAttribute("Theme")) end)
local function clear() for _, h in ipairs(drawn) do h.m:Destroy() end drawn = {} end
local function draw()
	clear()
	for _, h in ipairs(bad) do
		local m = Instance.new("Model")
		local o = { h = h, m = m, parts = {} }
		local function one(list, cf) local s = Kit.static(list, cf or CFrame.new(0, -900, 0), 1, m, false) for _, p in ipairs(s:GetDescendants()) do if p:IsA("BasePart") then table.insert(o.parts, { p, (cf or CFrame.new(0, -900, 0)):Inverse() * p.CFrame }) end end end
		if h.k == "laser" then one({ { "c", 0, 1.6, 0, 0.5, D.W - 2, 0.5, "ff2f4f", 1.571, 0, 0, "n" }, { "s", 0, 1.6, HALF - 1.6, 2.6, 2.6, 2.6, "3a4252", 0, 0, 0, "m" }, { "s", 0, 1.6, -HALF + 1.6, 2.6, 2.6, 2.6, "3a4252", 0, 0, 0, "m" } })
		elseif h.k == "tiles" then for i = 0, 5 do for j = 0, 5 do local p = new("Part", m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Size = Vector3.new(D.W / 6 - 0.5, 0.16, D.W / 6 - 0.5), CFrame = O * CFrame.new((i + 0.5) * D.W / 6 - HALF, 0.09, (j + 0.5) * D.W / 6 - HALF), Material = Enum.Material.SmoothPlastic, Transparency = 1 }) table.insert(o.parts, { p, i, j }) end end
		elseif h.k == "drop" then
			one({ { "k", 0, 0, 0, 5, 9, 5, h.c, math.pi, 0, 0, "i" }, { "s", 0, 4.4, 0, 5, 3, 5, h.c, 0, 0, 0, "i" } })
			o.ring = new("Part", m, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Color = hex("ff3b4f"), Material = Enum.Material.Neon, Size = Vector3.new(0.2, 10, 10), Transparency = 0.5 })
		elseif h.k == "roll" then one({ { "s", 0, 0, 0, 10, 10, 10, h.c }, { "s", 0, 0, 0, 10.1, 10.1, 3, "ffffff" }, { "s", 0, 0, 0, 3, 10.1, 10.1, "ffffff" } }) end
		m.Parent = UI.fx
		table.insert(drawn, o)
	end
end
function UI.on.floor(n, name, words, len, i, list)
	till, lift, bad, O = now() + len, i, list, CFrame.new(i * D.GAP, 400, 0)
	ask.Visible = false
	UI.tip()
	UI.big((n % 10 == 0 and "PENTHOUSE " or "FLOOR ") .. n, name .. ": " .. words, "ffd23f", 3)
	UI.tune({ 1, 1.25 }) UI.snd("ping", 0.75, 0.5, 1.5)
	draw()
end
function UI.on.choose(n, s)
	askTill = now() + s
	local w = me:GetAttribute("Worth") or 0
	askT.Text = ("Floor %d done! You carry %s coins"):format(n, UI.nice(w))
	cashB.Text = "CASH OUT  💰" .. UI.nice(w)
	ask.Visible = true
	bad = {} clear()
	UI.tune({ 1.2, 1.5, 1.8 })
end
function UI.on.up() ask.Visible = false UI.snd("launch", 0.5, 0.4) end
local function back() ask.Visible = false lift = nil bad = {} clear() UI.tip() end
function UI.on.cashed(pay, n) back() UI.big("+" .. UI.nice(pay) .. " coins", "Safe! You reached floor " .. n, "8dff7a", 3) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.lost(why, worth, keep, n) back() UI.big(why, worth > 0 and ("You lost a bag of " .. UI.nice(worth) .. (keep > 0 and ", but kept " .. UI.nice(keep) or "")) or "You reached floor " .. n, "ff6f6f", 3.4) UI.tune({ 0.9, 0.7, 0.5 }) end
function UI.on.ouch(why, n) UI.say(why .. " " .. n .. (n == 1 and " heart left!" or " hearts left"), "ff6f6f", 2) UI.snd("thud", 0.9, 0.6) local r = body() if r then UI.burst(r.Position, 10, { "ff4b5f", "ffffff" }, 18, 0.7, 0.5) end end
function UI.on.kick(v) local r = body() if r then r.AssemblyLinearVelocity = v end end
function UI.on.got(at, v, q) UI.snd("ping", ({ 1.3, 1.6, 1.9, 2.3 })[q], 0.4) UI.float(at, "+" .. v, ({ "ffe45c", "7fd8ff", "ffb52e", "ff8ac4" })[q]) UI.burst(at, 3 + q * 3, { "ffe45c", "ffffff" }, 10 + q * 3, 0.5, 0.5) if q == 4 then UI.say("A CROWN!", "ffd23f") end end
function UI.changed(s) UI.chipL.Text = ("🏢 Best floor: %d"):format(s.st["Best floor"] or 0) end
---------------------------------------------------------------- every frame
local trailT = 0
Run.RenderStepped:Connect(function(dt)
	local t = now()
	local worth, floor = me:GetAttribute("Worth") or 0, me:GetAttribute("Floor") or 0
	clock.Visible = lift ~= nil and floor > 0
	if clock.Visible then
		local left = math.max(0, till - t)
		local s = math.ceil(left)
		if ask.Visible then clockT.Text = "OK" else clockT.Text = tostring(s) end
		clockT.TextColor3 = s <= 8 and not ask.Visible and UI.RED or UI.WHITE
		if s <= 8 and s > 0 and not ask.Visible and s ~= clock:GetAttribute("S") then clock:SetAttribute("S", s) UI.snd("ping", s <= 3 and 1.3 or 0.9, 0.35) if s == 8 then UI.say("Back to the lift!", "ff6f6f", 2) end end
		floorT.Text = "Floor " .. floor .. "   💰" .. UI.nice(worth)
		heartT.Text = ("❤️"):rep(math.min(7, me:GetAttribute("Hearts") or 0)) .. "  🎒" .. (me:GetAttribute("Bag") or 0) .. "/" .. (me:GetAttribute("Room") or 8)
	elseif UI.me then local r = body() UI.tip(r and r.Position.Y < 100 and "Walk into a lift to start. Friends can ride with you" or nil) end
	if ask.Visible then askS.Text = ("Leave with it, or risk it all? %d"):format(math.max(0, math.ceil(askTill - t))) if t > askTill then ask.Visible = false end end
	for _, o in ipairs(drawn) do
		local h = o.h
		if h.k == "laser" then
			local a = D.laser(h, t)
			local cf = O * (h.x and CFrame.new(a, 0, 0) or CFrame.new(0, 0, a) * CFrame.Angles(0, math.pi / 2, 0))
			for _, q in ipairs(o.parts) do q[1].CFrame = cf * q[2] end
		elseif h.k == "tiles" then
			for _, q in ipairs(o.parts) do local k = D.tile(h, t, q[2], q[3]) if q[4] ~= k then q[4] = k q[1].Transparency = k == 0 and 1 or k == 1 and 0.45 or 0 q[1].Color = k == 1 and hex("ffb52e") or hex("ff3b1f") q[1].Material = k == 2 and Enum.Material.Neon or Enum.Material.SmoothPlastic end end
		elseif h.k == "drop" then
			local at, left, n = D.dropAt(h, t)
			o.ring.CFrame = O * CFrame.new(at + Vector3.new(0, 0.12, 0)) * CFrame.Angles(0, 0, math.pi / 2)
			o.ring.Transparency = 0.35 + math.sin(t * 16) * 0.2
			local y = 5 + math.max(0, left) ^ 1.5 * 34
			for _, q in ipairs(o.parts) do q[1].CFrame = O * CFrame.new(at.X, math.min(D.H + 6, y), at.Z) * q[2] end
			if o.n ~= n then if o.n then local was = D.dropAt(h, t, 1) UI.burst((O * CFrame.new(was + Vector3.new(0, 1, 0))).Position, 9, { h.c, "ffffff" }, 20, 1.2, 0.6) UI.snd("snap", 0.8, 0.2) end o.n = n end
		elseif h.k == "roll" then
			local at, k = D.ball(h, t)
			local cf = O * CFrame.new(at) * CFrame.Angles(h.turn and 0 or k * 18, 0, h.turn and -k * 18 or 0)
			for _, q in ipairs(o.parts) do q[1].CFrame = cf * q[2] end
		end
	end
	trailT -= dt
	if trailT <= 0 then -- everybody leaves a little trail in the look they wear
		trailT = 0.12
		for _, plr in ipairs(Players:GetPlayers()) do
			local c, i = plr.Character, plr:GetAttribute("Look") or 1
			local r = c and c:FindFirstChild("HumanoidRootPart")
			local q = D.CFG.looks[i]
			if r and i > 1 and r.AssemblyLinearVelocity.Magnitude > 6 and (r.Position - workspace.CurrentCamera.CFrame.Position).Magnitude < 140 then UI.burst(r.Position - Vector3.new(0, 2.2, 0), 2, { q.c, q.c2 or "ffffff" }, 4, 0.7, 0.7) end
		end
	end
end)
