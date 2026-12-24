-- Cart Crash: every screen builds the hill, drives its own cart and draws all the others
local Players, RS, Run, TS, UIS, Light = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, V = Players.LocalPlayer, Kit.hex, UI.new, workspace, Vector3.new
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function model(l, k, to) local m = Kit.static(l, CFrame.new(), k or 1, to or folder, false) m.WorldPivot = CFrame.new() return m end
---------------------------------------------------------------- dials
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(400, 72), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local topL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 5), Size = UDim2.fromOffset(376, 34), TextColor3 = hex("ffe45c") })
local road = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(18, 48), Size = UDim2.fromOffset(364, 12), BackgroundColor3 = hex("4a4266") }), 6)
local dots = {}
local rankL = UI.scaled(new("TextLabel", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -18, 0, 10), Size = UDim2.fromOffset(170, 84), TextColor3 = hex("ffd23f"), TextXAlignment = Enum.TextXAlignment.Right })) new("UIStroke", rankL, { Thickness = 4, Color = UI.INK })
local coinL = UI.scaled(new("TextLabel", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -18, 0, 96), Size = UDim2.fromOffset(170, 30), TextXAlignment = Enum.TextXAlignment.Right })) new("UIStroke", coinL, { Thickness = 3, Color = UI.INK })
local speedL = UI.scaled(new("TextLabel", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -14), Size = UDim2.fromOffset(240, 40) })) new("UIStroke", speedL, { Thickness = 3, Color = UI.INK })
---------------------------------------------------------------- the hill
local track, things, hill, spin = nil, {}, nil, {}
local ART = {
	cone = { { "k", 0, 1.7, 0, 2, 3.4, 2, "ff7a2f" }, { "b", 0, 0.2, 0, 2.6, 0.4, 2.6, "ff7a2f" }, { "c", 0, 1.5, 0, 1.3, 0.6, 1.3, "ffffff" } },
	crate = { { "b", 0, 2, 0, 4.4, 4, 4.4, "c9935a", 0, 0.2, 0, "w" }, { "b", 0, 4.4, 0, 3, 1, 3, "7ddc4f", 0, 0.5 }, { "s", 0.7, 5, 0.4, 1.4, 1.4, 1.4, "f0504f" }, { "s", -0.8, 5, -0.4, 1.4, 1.4, 1.4, "ffd23f" } },
	car = { { "b", 0, 2, 0, 8.4, 2.2, 4.6, "ff4b5f" }, { "b", 0.3, 3.9, 0, 4.6, 1.8, 4, "bfe8ff" }, { "b", 0.3, 4.9, 0, 4.8, 0.4, 4.2, "ff4b5f" }, { "c", 2.6, 1, 2.2, 1.9, 0.8, 1.9, "20242e", 1.57 }, { "c", -2.6, 1, 2.2, 1.9, 0.8, 1.9, "20242e", 1.57 }, { "c", 2.6, 1, -2.2, 1.9, 0.8, 1.9, "20242e", 1.57 }, { "c", -2.6, 1, -2.2, 1.9, 0.8, 1.9, "20242e", 1.57 }, { "s", 4.2, 2.2, 1.4, 0.5, 0.8, 0.8, "fff4b0", 0, 0, 0, "n" }, { "s", 4.2, 2.2, -1.4, 0.5, 0.8, 0.8, "fff4b0", 0, 0, 0, "n" } },
	oil = { { "s", 0, 0.1, 0, 8, 0.4, 6, "2b2140" }, { "s", 2, 0.16, 1.6, 4, 0.4, 3, "2b2140" }, { "s", -1, 0.3, -0.6, 2.4, 0.2, 1.4, "7d6ab0" } },
	turbo = { { "b", 0, 0.14, 0, 8.8, 0.3, 11, "2b2140" }, { "b", 1.5, 0.34, -2.6, 5, 0.2, 1.4, "4bffd0", 0, 0.7, 0, "n" }, { "b", -1.5, 0.34, -2.6, 5, 0.2, 1.4, "4bffd0", 0, -0.7, 0, "n" }, { "b", 1.5, 0.34, 1.6, 5, 0.2, 1.4, "4bffd0", 0, 0.7, 0, "n" }, { "b", -1.5, 0.34, 1.6, 5, 0.2, 1.4, "4bffd0", 0, -0.7, 0, "n" } },
	ramp = { { "b", 0, 1.5, 0, 12, 0.7, 13, "ffd23f", 0.32 }, { "b", 3, 1.9, 0, 1.2, 0.5, 13, "f0504f", 0.32 }, { "b", -3, 1.9, 0, 1.2, 0.5, 13, "f0504f", 0.32 }, { "b", 0, 1.8, -5.6, 11, 3.4, 0.6, "8a5f38", 0, 0, 0, "w" } },
	coin = { { "c", 0, 2.6, 0, 2.8, 0.5, 2.8, "ffc92f", 1.57, 0, 0, "n" }, { "c", 0, 2.6, 0, 1.8, 0.6, 1.8, "fff0a0", 1.57 } },
	box = { { "b", 0, 3.2, 0, 3.6, 3.6, 3.6, "8fe0ff", 0, 0, 0, "l" }, { "b", 0, 3.2, 0, 2.3, 2.3, 2.3, "ff5fa8", 0, 0, 0, "n" }, { "b", 0, 3.2, 0, 3.7, 0.5, 3.7, "ffffff" } },
	wall = { { "b", 0, 2.6, 0, 16, 5.2, 1.6, "ffffff" }, { "b", -5, 2.6, -0.1, 2.6, 5.3, 1.7, "f0504f", 0, 0, 0.5 }, { "b", 0, 2.6, -0.1, 2.6, 5.3, 1.7, "f0504f", 0, 0, 0.5 }, { "b", 5, 2.6, -0.1, 2.6, 5.3, 1.7, "f0504f", 0, 0, 0.5 }, { "s", -7, 5.8, 0, 1.4, 1.4, 1.4, "ffb52e", 0, 0, 0, "n" }, { "s", 7, 5.8, 0, 1.4, 1.4, 1.4, "ffb52e", 0, 0, 0, "n" } },
	banana = { { "s", 0, 0.7, 0, 1.4, 1.2, 1.4, "ffe45c" }, { "s", 1.2, 0.4, 0, 1.8, 0.5, 0.9, "ffe45c", 0, 0, -0.3 }, { "s", -1.2, 0.4, 0, 1.8, 0.5, 0.9, "ffe45c", 0, 0, 0.3 }, { "s", 0, 0.4, 1.2, 0.9, 0.5, 1.8, "ffe45c", 0.3 }, { "c", 0, 1.6, 0, 0.4, 0.8, 0.4, "8a5f38" } },
}
local function deco(kind, r, i) -- something for the side of the road
	local n = r:NextInteger(1, 3)
	if kind == "town" then
		if n == 1 then local c = ({ "ffb0a0", "ffe08a", "a0d8ff", "c8f0a0" })[i % 4 + 1] return { { "b", 0, 9, 0, 16, 26, 16, c }, { "k", 0, 25, 0, 19, 7, 19, "c9503f" }, { "b", 0, 12, 8.1, 3, 3.6, 0.3, "bfe8ff", 0, 0, 0, "n" }, { "b", 5, 12, 8.1, 3, 3.6, 0.3, "bfe8ff", 0, 0, 0, "n" }, { "b", -5, 12, 8.1, 3, 3.6, 0.3, "5a7a9a" }, { "b", 0, 2.6, 8.2, 3.4, 6, 0.3, "8a5f38" } } end
		return { { "c", 0, 3, 0, 1.4, 10, 1.4, "8a5f38" }, { "s", 0, 10, 0, 9, 8, 9, "5fbf4f" }, { "s", 2.6, 8.4, 1.6, 6, 5, 6, "6fd05f" } }
	elseif kind == "snow" then
		if n == 1 then return { { "s", 0, 2.4, 0, 6, 5.4, 6, "ffffff" }, { "s", 0, 7, 0, 4.4, 4.2, 4.4, "ffffff" }, { "s", 0, 10.4, 0, 3.2, 3, 3.2, "ffffff" }, { "k", 0, 10.3, 2, 0.6, 1.8, 0.6, "ff8a2f", 1.57 }, { "s", 0.6, 11, 1.4, 0.4, 0.4, 0.4, "14101c" }, { "s", -0.6, 11, 1.4, 0.4, 0.4, 0.4, "14101c" }, { "c", 0, 12.4, 0, 2.6, 1.6, 2.6, "2b2140" } } end
		return { { "c", 0, 2, 0, 1.4, 6, 1.4, "7a5238" }, { "k", 0, 7, 0, 10, 8, 10, "3f8f6a" }, { "k", 0, 11, 0, 7.6, 7, 7.6, "e8f4ff" }, { "k", 0, 15, 0, 5, 6, 5, "ffffff" } }
	elseif kind == "candy" then
		if n == 1 then return { { "c", 0, 7, 0, 1.6, 18, 1.6, "ffffff" }, { "c", 0, 18, 0, 11, 2.4, 11, "ff5fa8", 1.57 }, { "c", 0, 18, 0, 7, 2.6, 7, "ffffff", 1.57 }, { "c", 0, 18, 0, 3.4, 2.8, 3.4, "ff5fa8", 1.57 } } end
		return { { "k", 0, 3, 0, 9, 9, 9, "e8a860" }, { "s", 0, 9, 0, 9, 7, 9, n == 2 and "7ff0d0" or "fff0d8" }, { "s", 0, 13.6, 0, 6, 5, 6, "ffb0dc" }, { "s", 0, 17, 0, 1.8, 1.8, 1.8, "f0304f" } }
	end
	local c = ({ "ff3fd0", "4bd0ff", "8dff5f", "ffe45c" })[i % 4 + 1]
	return { { "b", 0, 14 + n * 4, 0, 14, 40 + n * 8, 14, "1f1a3c" }, { "b", 0, 34 + n * 8, 0, 14.6, 1, 14.6, c, 0, 0, 0, "n" }, { "b", 0, 12, 7.2, 10, 1, 0.4, c, 0, 0, 0, "n" }, { "b", 0, 18, 7.2, 10, 1, 0.4, c, 0, 0, 0, "n" }, { "b", 0, 24, 7.2, 10, 1, 0.4, c, 0, 0, 0, "n" } }
end
local tint = new("ColorCorrectionEffect", Light, {})
local building = 0
local function build()
	local seed = A("Seed")
	if not seed then return end
	building += 1
	local mine = building
	local P = D.PLACES[A("Place", 1)]
	local t = D.make(seed)
	local h = Instance.new("Folder") h.Name = "Hill"
	local old = hill
	hill, track, things, spin = h, t, {}, {}
	if old then old:Destroy() end
	h.Parent = folder
	tint.TintColor = hex(P.tint) Light.ClockTime = P.night and 0.5 or 14 Light.Brightness = P.night and 1.4 or 2 Light.OutdoorAmbient = hex(P.night and "7a70b8" or "a8b4cc")
	local at = Light:FindFirstChildOfClass("Atmosphere") if at then at.Color, at.Density = hex(P.sky), 0.3 end
	local r = Random.new(seed)
	for i = -2, #t.nodes - 1 do -- one piece of road, two rails, wide ground and now and then a house
		local a, b = D.at(t, math.max(0, i) * D.STEP), D.at(t, (math.max(0, i) + 1) * D.STEP)
		local cf = i < 0 and a * CFrame.new(0, 0, -i * D.STEP - D.STEP / 2) or CFrame.lookAt((a.Position + b.Position) / 2, b.Position)
		local l = { { "b", 0, -1, 0, D.W * 2 + 6, 2, D.STEP + 3, P.road }, { "b", 0, -3, 0, 190, 2.4, D.STEP + 12, P.side }, { "b", D.W + 2.2, 1, 0, 1.4, 2.4, D.STEP + 1.4, i % 2 == 0 and P.rail or P.rail2, 0, 0, 0, P.night and "n" or nil }, { "b", -D.W - 2.2, 1, 0, 1.4, 2.4, D.STEP + 1.4, i % 2 == 0 and P.rail or P.rail2, 0, 0, 0, P.night and "n" or nil } }
		if i % 2 == 0 then table.insert(l, { "b", 8, 0.04, 0, 0.7, 0.1, 10, P.line, 0, 0, 0, P.night and "n" or nil }) table.insert(l, { "b", -8, 0.04, 0, 0.7, 0.1, 10, P.line, 0, 0, 0, P.night and "n" or nil }) end
		Kit.static(l, cf, 1, h, false)
		if i % 3 == 0 then for s = -1, 1, 2 do Kit.static(deco(P.deco, r, i), cf * CFrame.new(s * r:NextNumber(40, 78), -2, r:NextNumber(-8, 8)) * CFrame.Angles(0, -s * math.pi / 2, 0), r:NextNumber(0.8, 1.25), h, false) end end
		if i % 12 == 0 then task.wait() if building ~= mine then h:Destroy() return end end
	end
	for _, s in ipairs({ 32, D.LEN }) do -- start and finish
		local cf = D.at(t, s)
		local l = { { "c", D.W + 1, 9, 0, 2, 20, 2, "f0504f" }, { "c", -D.W - 1, 9, 0, 2, 20, 2, "f0504f" }, { "b", 0, 19, 0, D.W * 2 + 6, 5, 1.6, s == 32 and "3fcf74" or "2b2140" } }
		for x = 0, 10 do for z = 0, 1 do table.insert(l, { "b", -20 + x * 4, 0.08, z * 4 - 2, 4, 0.14, 4, (x + z) % 2 == 0 and "ffffff" or "20242e" }) end end
		Kit.static(l, cf, 1, h, false)
		local p = new("Part", h, { Anchored = true, CanCollide = false, Transparency = 1, Size = V(40, 4.4, 0.4), CFrame = cf * CFrame.new(0, 19, 1.1) })
		local g = new("SurfaceGui", p, { Face = Enum.NormalId.Back, SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud, PixelsPerStud = 20 })
		new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = s == 32 and P.n:upper() or "FINISH", TextColor3 = s == 32 and UI.WHITE or hex("ffd23f") })
	end
	for n, q in ipairs(t.things) do
		local m = Kit.static(ART[q.k], CFrame.new(), 1, h, false) m.WorldPivot = CFrame.new()
		m:PivotTo(D.at(t, q.s) * CFrame.new(q.x, 0, 0))
		things[n] = { q = q, m = m, w = D.THINGS[q.k] }
		if q.k == "coin" or q.k == "box" or q.k == "car" then table.insert(spin, things[n]) end
		if n % 14 == 0 then task.wait() if building ~= mine then h:Destroy() return end end
	end
end
W:GetAttributeChangedSignal("Seed"):Connect(build)
task.spawn(build)
---------------------------------------------------------------- carts
local who, carts = {}, {}
local function art(c, c2, glow)
	local g = glow and "n" or nil
	local l = { { "b", 0, 1.3, 0, 4, 0.4, 5.6, c }, { "b", 1.9, 2.7, 0, 0.3, 2.6, 5.6, c }, { "b", -1.9, 2.7, 0, 0.3, 2.6, 5.6, c }, { "b", 0, 2.7, -2.8, 4, 2.6, 0.3, c }, { "b", 0, 3.2, 2.8, 4, 1.6, 0.3, c }, { "b", 0, 4.1, 0, 4.3, 0.3, 6, c2, 0, 0, 0, g }, { "b", 0, 3, 0, 4.1, 0.2, 5.8, c2 }, { "c", 0, 5, 3.4, 0.5, 4.4, 0.5, c2, 0, 0, 1.57, g }, { "b", 1.9, 4.5, 3.2, 0.3, 1.2, 0.3, c }, { "b", -1.9, 4.5, 3.2, 0.3, 1.2, 0.3, c } }
	for _, w in ipairs({ { 1.6, -2.1 }, { -1.6, -2.1 }, { 1.6, 2.1 }, { -1.6, 2.1 } }) do table.insert(l, { "c", w[1], 0.6, w[2], 1.2, 0.5, 1.2, "20242e", 0, 0, 1.57 }) table.insert(l, { "c", w[1], 0.6, w[2], 0.6, 0.6, 0.6, c2, 0, 0, 1.57, g }) end
	return l
end
local function driver(c, c2) return { { "b", 0, 3, 0.4, 2, 2.2, 1.2, c }, { "b", 1.4, 3.4, -0.4, 0.7, 0.7, 2.2, c }, { "b", -1.4, 3.4, -0.4, 0.7, 0.7, 2.2, c }, { "b", 0.5, 1.9, -0.7, 0.8, 0.8, 2.2, c2 }, { "b", -0.5, 1.9, -0.7, 0.8, 0.8, 2.2, c2 }, { "b", 0, 5.1, 0.4, 1.8, 1.8, 1.8, "ffe0b8" }, { "s", 0.42, 5.3, -0.5, 0.4, 0.5, 0.2, "14101c" }, { "s", -0.42, 5.3, -0.5, 0.4, 0.5, 0.2, "14101c" }, { "s", 0, 5.9, 0.5, 2.2, 1.6, 2.2, c2 }, { "b", 0, 5.7, -0.8, 1.6, 0.25, 1, c } } end
local function drop(i) local o = carts[i] if o then o.m:Destroy() if o.d then o.d:Destroy() end o.tag:Destroy() if o.shell then o.shell:Destroy() end if dots[i] then dots[i]:Destroy() dots[i] = nil end carts[i] = nil end end
local function cartOf(i)
	local q = who[i]
	local o = carts[i]
	if o and o.q ~= q then drop(i) o = nil end
	if not o and q then
		o = { q = q, m = model(art(q[2], q[3], q[5])), d = q[4] == 0 and model(driver(q[2], q[3])) or nil, s = 0, x = 0, y = 0, ts = 0, tx = 0, ty = 0, fl = 0, turn = 0, flip = 0 }
		o.tag = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one })
		local g = new("BillboardGui", o.tag, { Size = UDim2.fromScale(9, 1.3), MaxDistance = 260, LightInfluence = 0 })
		local t = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = q[1], TextColor3 = hex(q[2]):Lerp(UI.WHITE, 0.5) }) new("UIStroke", t, { Thickness = 2, Color = UI.INK })
		if q[4] == me.UserId then g.Enabled = false end
		local flame = new("ParticleEmitter", o.m:GetChildren()[1], { Texture = "rbxasset://textures/particles/fire_main.dds", Rate = 60, Lifetime = NumberRange.new(0.2, 0.45), Speed = NumberRange.new(14, 22), EmissionDirection = Enum.NormalId.Back, SpreadAngle = Vector2.new(8, 8), Size = NumberSequence.new(2.4, 0.2), Color = ColorSequence.new(hex("ffe45c"), hex("ff5a1f")), LightEmission = 1, Enabled = false })
		o.flame = flame
		dots[i] = UI.round(new("Frame", road, { AnchorPoint = Vector2.new(0.5, 0.5), Size = UDim2.fromOffset(q[4] == me.UserId and 22 or 14, q[4] == me.UserId and 22 or 14), BackgroundColor3 = hex(q[2]), ZIndex = q[4] == me.UserId and 5 or 3 }), 11)
		new("UIStroke", dots[i], { Color = UI.WHITE, Thickness = 2 })
		carts[i] = o
	end
	return o
end
function UI.on.who(l) local n = {} for i, q in pairs(l) do n[tonumber(i)] = q end who = n for i in pairs(carts) do if not who[i] then drop(i) end end end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("hill") end)
local function mine() return me:GetAttribute("Cart") or 0 end
local place, total = 0, 8
function UI.on.carts(l)
	local seen = {}
	local order = {}
	for _, q in ipairs(l) do
		local i = q[1]
		seen[i] = true
		local o = cartOf(i)
		if o then o.ts, o.tx, o.ty, o.fl, o.done = q[2], q[3], q[4], q[5], q[6] if math.abs(o.ts - o.s) > 150 then o.s, o.x = o.ts, o.tx end table.insert(order, { i, q[6] > 0 and 1e6 - q[6] or q[2] }) end
	end
	table.sort(order, function(a, b) return a[2] > b[2] end)
	total = #order
	for k, q in ipairs(order) do if q[1] == mine() then if place ~= k and place > 0 and k < place and A("State") == "race" then UI.snd("ping", 1.6, 0.35) end place = k end end
	for i in pairs(carts) do if not seen[i] and i ~= mine() then drop(i) end end
end
---------------------------------------------------------------- my own cart
local S = { s = 0, x = 0, y = 0, v = 0, vx = 0, vy = 0, next = 1, crash = 0, coins = 0, stun = 0, boost = 0, slip = 0, safe = 0, flip = 0, air = false }
local shake, sent = 0, 0
local peels = {}
local function up(id) return UI.me and UI.me.up[id] or 0 end
local function boost(n) S.boost = math.max(S.boost, os.clock() + n * (1 + 0.08 * up("tank"))) UI.snd("launch", 0.8, 0.5) end
local function crash(k)
	if os.clock() < S.safe then return end
	S.crash += 1 S.v *= 0.22 S.stun, S.safe, shake = os.clock() + 0.7, os.clock() + 1.8, 1.3
	UI.snd("thud", 0.7, 0.8) UI.snd("snap", 0.6, 0.4)
end
local controls
task.spawn(function() local ok, m = pcall(function() return require(me:WaitForChild("PlayerScripts"):WaitForChild("PlayerModule", 10)) end) if ok and m then controls = m:GetControls() end end)
local tilt = 0
local function steer() local v = 0 if controls then local ok, m = pcall(function() return controls:GetMoveVector() end) if ok then v = m.X end end return math.abs(v) > 0.08 and v or tilt end
local function racing() return A("State") == "race" and not S.done and not me:GetAttribute("Watch") end
local function hop()
	if not racing() then return end
	if not S.air then S.vy = 30 + up("hop") * 1.6 S.air = true S.flipped = false UI.snd("whoosh", 1.4, 0.4)
	elseif not S.flipped and S.y > 4 then S.flipped = true S.flip = 1 UI.snd("whoosh", 0.8, 0.5) end
end
local hopB = UI.action("⬆\nHOP", -26, -120, 118, "3fcf74", nil, hop)
local lastJump = 0
UIS.JumpRequest:Connect(function() local t = os.clock() if t - lastJump > 0.15 then hop() end lastJump = t end) -- holding the key counts once
local itemB = UI.action("", -156, -150, 100, "a05cff", Enum.KeyCode.E, function() if (me:GetAttribute("Item") or 0) > 0 then UI.send("use") end end)
UIS.InputBegan:Connect(function(i, busy) if not busy and i.UserInputType == Enum.UserInputType.MouseButton1 and racing() then itemB.go() end end)
me:GetAttributeChangedSignal("Item"):Connect(function() local k = me:GetAttribute("Item") or 0 if k > 0 then UI.say(D.ITEMS[k].n .. "!", "ffffff", 1.2) UI.tune({ 1.3, 1.6, 2 }) end end)
function UI.on.go() S = { s = S.s, x = S.x, y = 0, v = 0, vx = 0, vy = 0, next = 1, crash = 0, coins = 0, stun = 0, boost = 0, slip = 0, safe = 0, flip = 0, air = false } for _, p in pairs(peels) do p.m:Destroy() end peels = {} UI.close() UI.big("GO!", nil, "8dff7a", 1.2) UI.snd("ping", 2.4, 0.7) end
function UI.on.turbo(n) boost(n) UI.big("TURBO!", nil, "4bffd0", 0.9) end
function UI.on.bonk(why) if os.clock() < S.safe then return end crash(why) UI.big(why == "banana" and "SLIPPED!" or why == "zap" and "ZAPPED!" or "SPLAT!", nil, "ff6a6a", 1.1) if why == "tomato" then for _ = 1, 5 do local f = UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.25 + math.random() * 0.5, 0.2 + math.random() * 0.5), Size = UDim2.fromOffset(60 + math.random(120), 50 + math.random(110)), BackgroundColor3 = hex("f0402f"), ZIndex = 2 }), 60) TS:Create(f, TweenInfo.new(1.8, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { BackgroundTransparency = 1, Position = f.Position + UDim2.fromScale(0, 0.12) }):Play() task.delay(1.8, function() f:Destroy() end) end end end
function UI.on.gotcha(n) UI.say("Got " .. n .. "!", "ffe45c", 1.6) UI.tune({ 1.4, 1.9 }) end
local function posOf(i) local o = carts[i] return o and track and (D.at(track, o.s) * CFrame.new(o.x, o.y + 2, 0)).Position end
function UI.on.hit(i, why) local p = posOf(i) if p then UI.burst(p, 14, why == "zap" and { "ffe45c", "ffffff" } or why == "tomato" and { "f0402f", "ff8a6a" } or { "ffffff", "ffb52e" }, 24, 1, 0.8) end if why == "zap" and i ~= mine() and p then local b = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("ffe45c"), Size = V(1.4, 60, 1.4), CFrame = CFrame.new(p + V(0, 28, 0)) }) TS:Create(b, TweenInfo.new(0.4), { Size = V(0, 60, 0), Transparency = 1 }):Play() task.delay(0.4, function() b:Destroy() end) end end
function UI.on.pop(i) local p = posOf(i) if p then UI.burst(p, 18, { "bfe8ff", "ffffff" }, 20, 0.8, 0.7) end if i == mine() then UI.say("Your bubble saved you!", "8fe0ff") UI.snd("snap", 1.4, 0.6) end end
function UI.on.used(i, k) if k == 5 then UI.say((who[i] and who[i][1] or "?") .. " used LIGHTNING!", "ffe45c", 2) UI.snd("thud", 0.5, 0.8) shake = 0.6 end end
function UI.on.throw(i, j) local m = model({ { "s", 0, 0, 0, 2.2, 2, 2.2, "f0402f" }, { "k", 0, 1.1, 0, 0.8, 0.5, 0.8, "4f9a3a" } }) local t0 = os.clock() task.spawn(function() while os.clock() - t0 < 0.8 do local a, b = posOf(i), posOf(j) local k = (os.clock() - t0) / 0.8 if a and b then m:PivotTo(CFrame.new(a:Lerp(b, k) + V(0, 4 + math.sin(k * math.pi) * 16, 0)) * CFrame.Angles(k * 14, k * 9, 0)) end task.wait() end m:Destroy() end) end
function UI.on.drop(id, s, x) if track then local m = model(ART.banana) m:PivotTo(D.at(track, s) * CFrame.new(x, 0, 0)) peels[id] = { m = m, s = s, x = x, t = os.clock() } end end
function UI.on.undrop(id) if peels[id] then peels[id].m:Destroy() peels[id] = nil end end
function UI.on.finish(i, n) if i ~= mine() and n <= 3 then UI.say((who[i] and who[i][1] or "?") .. (n == 1 and " wins the race!" or " is number " .. n), "ffffff", 1.8) end end
function UI.on.done(n, c, secs, coins) S.done = true UI.big(n == 1 and "YOU WIN!" or n .. (n == 2 and "ND" or n == 3 and "RD" or "TH") .. " PLACE", ("%.1f seconds   %d coins on the road   +%s coins"):format(secs, coins, UI.nice(c)), n == 1 and "ffd23f" or n <= 3 and "8dff7a" or "ffffff", 5) UI.tune(n == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or n <= 3 and { 1.2, 1.5, 1.8 } or { 1, 1.2 }) end
function UI.on.hurry() if not S.done then UI.say("25 seconds left to finish!", "ff9a6a", 2.4) end end
local podium
function UI.on.over(l) podium = l end
W:GetAttributeChangedSignal("State"):Connect(function() if A("State") == "wait" then podium = nil S.done = nil S.s, S.x, S.y, S.v, S.air = -10, 0, 0, 0, false for _, p in pairs(peels) do p.m:Destroy() end peels = {} end end)
function UI.changed(s) UI.chipL.Text = ("🏆 %d wins  ·  🏁 %d races"):format(s.st.Wins or 0, s.st.Races or 0) end
local function take(o) o.gone = true o.m.Parent = nil end
local function step(dt, t)
	local top = 84 + up("speed") * 1.1
	local go = t < S.boost
	if go then top *= 1.42 end
	if t < S.stun then top = 10 end
	local n = track.nodes[math.clamp(math.floor(S.s / D.STEP), 0, #track.nodes - 1)]
	top += -(n and n.s or 0) * 60 - 6
	S.v += (top - S.v) * math.min(1, dt * (go and 2.6 or t < S.stun and 4 or 0.62 + up("push") * 0.06))
	S.s += S.v * dt
	local k = steer()
	local grip = t < S.slip and 1.2 or S.air and 3 or 9
	S.vx += (k * 34 * math.clamp(S.v / 50, 0.35, 1.15) - S.vx) * math.min(1, dt * grip)
	if t < S.slip then S.vx += math.sin(t * 9) * 60 * dt end
	S.x += S.vx * dt
	if math.abs(S.x) > D.W - 1.4 then S.x = math.sign(S.x) * (D.W - 1.4) if math.abs(S.vx) > 14 then shake = math.max(shake, 0.35) UI.snd("thud", 1.7, 0.25) local p = posOf(mine()) if p then UI.burst(p, 5, { "ffe45c", "ffb52e" }, 14, 0.4, 0.4) end end S.vx *= -0.35 S.v *= 0.985 end
	if S.air then
		S.vy -= 62 * dt S.y += S.vy * dt
		if S.y <= 0 then S.y, S.air = 0, false shake = math.max(shake, 0.3) UI.snd("thud", 1.3, 0.3) if S.flipped then if S.flip <= 0 then boost(0.9) UI.send("flip") UI.say("FLIP! +3", "8dff7a", 1) else crash("flip") UI.say("Bad landing!", "ff8a8a", 1.2) end S.flipped, S.flip = false, 0 end end
	end
	if S.flip > 0 then S.flip = math.max(0, S.flip - dt * 2.1) end
	local now = W:GetServerTimeNow()
	for i = S.next, #things do
		local o = things[i]
		if not o then break end
		local d = o.q.s - S.s
		if d > 6 then break end
		if d < -8 then S.next = i + 1 elseif not o.gone then
			local x = o.q.k == "car" and D.carX(o.q, now) or o.q.x
			if math.abs(d) < math.max(3, S.v * dt + 1.5) and math.abs(x - S.x) < o.w.w + 1.6 and S.y < o.w.h then
				if o.w.coin then if S.y < 9 then take(o) S.coins += 1 UI.snd("ping", 1.4 + S.coins % 8 * 0.1, 0.3) end
				elseif o.w.box then take(o) UI.send("box") UI.burst(o.m:GetPivot().Position + V(0, 3, 0), 12, { "ff5fa8", "8fe0ff" }, 24, 0.9, 0.7) UI.snd("snap", 1.2, 0.5)
				elseif o.w.boost then if t > (S.pad or 0) then S.pad = t + 0.8 boost(1.1) end
				elseif o.w.ramp then if not S.air then S.vy, S.air, S.flipped = 37 + up("hop") * 1.4, true, false UI.snd("launch", 1.2, 0.5) end
				elseif o.w.slip then if t > S.slip then S.slip = t + 1 UI.snd("whoosh", 0.6, 0.5) end
				elseif t >= S.safe then crash(o.q.k) take(o) UI.burst(o.m:GetPivot().Position + V(0, 2, 0), 18, { ART[o.q.k][1][8], "ffffff" }, 34, 1.2, 1) end
			end
		end
	end
	for id, p in pairs(peels) do if t - p.t > 0.8 and math.abs(p.s - S.s) < 4 and math.abs(p.x - S.x) < 3 and S.y < 2 then UI.send("peel", id) p.t = t + 3 end end
	if t > sent then sent = t + 0.1 UI.send("pos", S.s, S.x, S.y, (go and 1 or 0) + (t < S.stun and 2 or 0), S.crash, S.coins) end
end
---------------------------------------------------------------- every frame
local cam, eye = W.CurrentCamera, nil
local count = 0
Run:BindToRenderStep("Race", Enum.RenderPriority.Camera.Value + 1, function(dt)
	dt = math.min(dt, 0.05)
	local t, now, st = os.clock(), W:GetServerTimeNow(), A("State", "wait")
	if not track then return end
	if racing() and #things > 0 then step(dt, t) elseif S.done then S.v += (0 - S.v) * math.min(1, dt * 0.8) S.s = math.min(D.LEN + 200, S.s + S.v * dt) S.y = 0 end
	local m = mine()
	if me:GetAttribute("Watch") then local lead for _, o in pairs(carts) do if not lead or o.s > lead.s then lead = o end end if lead then S.s, S.x, S.y, S.vx, S.v = lead.s, lead.x, lead.y, 0, 80 end end
	for i, o in pairs(carts) do
		if i == m and st ~= "wait" and not (podium and false) then o.s, o.x, o.y, o.vx = S.s, S.x, S.y, S.vx
		else
			local k = math.min(1, dt * 10)
			if st == "race" and (o.done or 0) == 0 then o.ts += 80 * dt * 0.9 end
			local was = o.x
			o.s += (o.ts - o.s) * k o.x += (o.tx - o.x) * k o.y += (o.ty - o.y) * k
			o.vx = (o.x - was) / math.max(dt, 0.001)
		end
		if i == m and st == "wait" then S.s, S.x = o.s, o.x end
		local stun = o.fl % 4 >= 2 or i == m and t < S.stun
		o.spin = stun and (o.spin or 0) + dt * 13 or 0
		o.turn += ((o.vx or 0) * -0.012 - o.turn) * math.min(1, dt * 8)
		local cf = D.at(track, o.s) * CFrame.new(o.x, o.y + (st == "race" and math.abs(math.sin(t * 21 + i)) * 0.1 or 0), 0) * CFrame.Angles(i == m and S.flip > 0 and (1 - S.flip) * math.pi * 2 or o.y > 1 and 0.16 or 0, o.turn + o.spin, o.turn * 0.6)
		o.m:PivotTo(cf)
		if o.d then o.d:PivotTo(cf) else local p = Players:GetPlayerByUserId(o.q[4]) local r = p and p.Character and p.Character:FindFirstChild("HumanoidRootPart") if r and r.Anchored then r.CFrame = cf * CFrame.new(0, 3.7, 0.5) end end
		o.tag.CFrame = cf + V(0, 8.4, 0)
		o.flame.Enabled = o.fl % 2 == 1 or i == m and t < S.boost
		local sh = o.fl >= 8
		if sh and not o.shell then o.shell = new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("8fe0ff"), Size = Vector3.one * 11 }) elseif not sh and o.shell then o.shell:Destroy() o.shell = nil end
		if o.shell then o.shell.CFrame = cf * CFrame.new(0, 3, 0) end
		if dots[i] then dots[i].Position = UDim2.fromScale(math.clamp(o.s / D.LEN, 0, 1), 0.5) end
	end
	for _, o in ipairs(spin) do if not o.gone and math.abs(o.q.s - S.s) < 420 then local cf = D.at(track, o.q.s) if o.q.k == "car" then local x = D.carX(o.q, now) local d = math.cos(now * 1.1 + o.q.s) o.m:PivotTo(cf * CFrame.new(x, 0, 0) * CFrame.Angles(0, d < 0 and math.pi or 0, 0)) else o.m:PivotTo(cf * CFrame.new(o.q.x, math.sin(t * 3 + o.q.s) * 0.3, 0) * CFrame.Angles(0, t * 2.4, 0)) end end end
	-- the camera rides behind; faster means wider
	cam.CameraType = Enum.CameraType.Scriptable
	shake = math.max(0, shake - dt * 1.8)
	local base = D.at(track, S.s)
	if podium and carts[podium[1]] then
		local f = D.at(track, carts[podium[1]].s) * CFrame.new(carts[podium[1]].x, 0, 0)
		local a = t * 0.5
		eye = CFrame.lookAt((f * CFrame.new(math.sin(a) * 18, 9, math.cos(a) * 18)).Position, f.Position + V(0, 3.5, 0))
	else
		local to = base * CFrame.new(S.x * 0.72, 11 + S.y * 0.7, 21) * CFrame.Angles(-0.2, 0, -S.vx * 0.0014)
		eye = eye and (eye.Position - to.Position).Magnitude < 120 and eye:Lerp(to, math.min(1, dt * 14)) or to
	end
	cam.CFrame = eye * CFrame.new(math.noise(t * 15, 1) * shake * 3, math.noise(t * 15, 6) * shake * 3, 0)
	cam.FieldOfView += ((68 + math.clamp(S.v - 70, 0, 70) * 0.34) - cam.FieldOfView) * math.min(1, dt * 5)
	local left = math.max(0, A("Ends", 0) - now)
	if st == "wait" then
		topL.Text = ("%s in %d"):format(D.PLACES[A("Place", 1)].n, math.ceil(left))
		local c = math.ceil(left) if c <= 3 and c > 0 and c ~= count then count = c UI.big(tostring(c), nil, "ffe45c", 0.8) UI.snd("ping", 1.2, 0.6) end if c > 3 then count = 0 end
	else topL.Text = st == "race" and ("%d m to go"):format(math.max(0, (D.LEN - S.s) / 3)) or "Next hill coming up!" end
	rankL.Text = st == "race" and place > 0 and ("%d / %d"):format(place, total) or ""
	coinL.Text = st == "race" and "🟡 " .. S.coins or ""
	speedL.Text = st == "race" and ("%d km/h"):format(S.v * 1.1) or ""
	speedL.TextColor3 = t < S.boost and hex("4bffd0") or UI.WHITE
	local k = me:GetAttribute("Item") or 0
	itemB.b.Text = k > 0 and D.ITEMS[k].e or ""
	itemB.b.Visible, hopB.b.Visible = st == "race" and k > 0, st == "race"
	UI.tip(me:GetAttribute("Watch") and "You race on the next hill. Watch the leader!" or st == "wait" and (UI.me and (UI.me.st.Races or 0) < 2 and "Steer left and right. HOP over cones, and tap again in the air to flip!" or "Buy upgrades while you wait") or nil)
end)
