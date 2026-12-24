-- Storm Train: the world rushing past, the storm behind, the dials and the USE button
local Players, RS, Run, TS, Lighting = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, F = Players.LocalPlayer, Kit.hex, UI.new, workspace, D.FLOOR
UI.start(D.CFG)
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d or 0 end return v end
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local folder = Instance.new("Folder") folder.Name = "Passing" folder.Parent = W
---------------------------------------------------------------- dials
local dash = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(470, 132), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local head = new("TextLabel", dash, { Position = UDim2.fromOffset(14, 7), Size = UDim2.fromOffset(442, 24) })
local function dial(y, icon, c)
	new("TextLabel", dash, { Position = UDim2.fromOffset(12, y + 1), Size = UDim2.fromOffset(24, 24), Text = icon })
	local t = UI.round(new("Frame", dash, { Position = UDim2.fromOffset(42, y), Size = UDim2.fromOffset(414, 26), BackgroundColor3 = hex("3a2f5c") }), 13)
	local f = UI.round(new("Frame", t, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex(c) }), 13)
	return f, new("TextLabel", t, { Position = UDim2.fromOffset(0, 2), Size = UDim2.new(1, 0, 1, -4), ZIndex = 3 })
end
local heatF, heatT = dial(36, "🔥", "ff8a2f")
local hpF, hpT = dial(66, "❤", "3fcf74")
local gapF, gapT = dial(96, "🌪", "7d8dff")
new("Frame", heatF.Parent, { Position = UDim2.new(100 / 112, -1, 0, 0), Size = UDim2.new(0, 3, 1, 0), BackgroundColor3 = UI.RED, ZIndex = 4 })
local warn = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 148), Size = UDim2.fromOffset(430, 46), BackgroundColor3 = hex("c92f3f"), BackgroundTransparency = 0.05, Visible = false }), 14), nil, 0.3, 3))
local warnT = new("TextLabel", warn, { Position = UDim2.fromOffset(12, 9), Size = UDim2.fromOffset(406, 28) })
---------------------------------------------------------------- the button
local target
local use = UI.action("USE", -24, -150, 124, "ffb52e", Enum.KeyCode.E, function(o) if target then o.wait(0.18) UI.send("use", target[1], target[2]) if target[1] == "bad" then UI.snd("thud", 1.5, 0.35) end end end)
local ring = new("Part", UI.fx, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Shape = Enum.PartType.Cylinder, Material = Enum.Material.Neon, Color = hex("ffe45c"), Transparency = 0.55, Size = Vector3.new(0.12, 6, 6) })
local bb = new("BillboardGui", ring, { Size = UDim2.fromScale(9, 2.2), AlwaysOnTop = true, StudsOffsetWorldSpace = Vector3.new(0, 6, 0) })
local bbT = new("TextLabel", bb, { Size = UDim2.fromScale(1, 1), TextColor3 = hex("ffe45c") }) new("UIStroke", bbT, { Thickness = 2, Color = UI.INK })
local function arrow(text, x, z, c) -- floating words over a place that matters now
	local p = new("Part", UI.fx, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(x, F + 6, z) })
	local g = new("BillboardGui", p, { Size = UDim2.fromScale(8, 2), AlwaysOnTop = true })
	local t = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = text, TextColor3 = hex(c) }) new("UIStroke", t, { Thickness = 2, Color = UI.INK })
	return p, t
end
---------------------------------------------------------------- trouble on board
local bad, badM = {}, {}
local ART = {
	fire = { { "k", 0, 1.6, 0, 2.6, 3.6, 2.6, "ff6a1f", 0, 0, 0, "n" }, { "k", 0.9, 1.1, 0.5, 1.7, 2.4, 1.7, "ffb52e", 0, 0.6, 0, "n" }, { "k", -0.9, 1, -0.4, 1.7, 2.2, 1.7, "ffe45c", 0, 0.3, 0, "n" } },
	leak = { { "c", 0, 1.6, 0, 1.3, 1.2, 1.3, "4a4f5c", 0, 0, 1.2 }, { "s", 0.9, 2.4, 0, 1.8, 1.8, 1.8, "ffffff", 0, 0, 0, "l" }, { "s", 1.8, 3.5, 0, 2.6, 2.6, 2.6, "ffffff", 0, 0, 0, "l" } },
	wheel = { { "t", 0, 1.6, 0, 3.6, 3.6, 0, "8a90a0" }, { "b", 0, 1.6, 0, 3, 0.3, 0.3, "8a90a0" }, { "b", 0, 1.6, 0, 0.3, 3, 0.3, "8a90a0" }, { "s", 0, 1.6, 0, 0.9, 0.9, 0.9, "ffd23f" } },
	crow = { { "s", 0, 1.6, 0, 1.6, 1.5, 2.4, "2b2140" }, { "s", 0, 2.7, 0.9, 1.3, 1.3, 1.3, "2b2140" }, { "k", 0, 2.6, 1.9, 0.5, 1, 0.5, "ffb52e", math.pi / 2 }, { "s", 0.4, 2.9, 1.4, 0.35, 0.35, 0.35, "ffffff" }, { "s", -0.4, 2.9, 1.4, 0.35, 0.35, 0.35, "ffffff" }, { "b", 1.3, 1.8, 0, 1.8, 0.2, 1.4, "3a2f5c", 0, 0, 0.5 }, { "b", -1.3, 1.8, 0, 1.8, 0.2, 1.4, "3a2f5c", 0, 0, -0.5 }, { "c", 0, 2.4, 2.4, 0.9, 0.2, 0.9, "ffd23f", math.pi / 2 } },
}
function UI.on.bad(l)
	local now = {}
	for _, q in ipairs(l) do now[q[1]] = { kind = q[2], slot = q[3], hits = q[4] } end
	for id, m in pairs(badM) do if not now[id] then m:Destroy() badM[id] = nil end end
	bad = now
	for id, h in pairs(bad) do if not badM[id] then
		local q = D.SLOTS[h.slot]
		local m = Kit.static(ART[h.kind], CFrame.new(q[2], F, q[3]) * CFrame.Angles(0, h.kind == "wheel" and math.pi / 2 or 0, 0), 1, folder, false)
		local a = arrow(D.TROUBLE[h.kind].n, q[2], q[3], D.TROUBLE[h.kind].c) a.Parent = m
		if h.kind == "fire" then new("PointLight", m:FindFirstChildWhichIsA("BasePart"), { Color = hex("ff8a2f"), Range = 14, Brightness = 2 }) end
		badM[id] = m
	end end
end
local function at(slot) local q = D.SLOTS[slot] return Vector3.new(q[2], F + 2, q[3]) end
function UI.on.trouble(_, kind, slot) UI.say(D.TROUBLE[kind].n .. "  " .. D.WAGONS[D.SLOTS[slot][1]], D.TROUBLE[kind].c, 2.4) UI.snd("ping", 0.6, 0.4) UI.burst(at(slot), 10, { D.TROUBLE[kind].c }, 16, 0.6, 0.7) end
function UI.on.fixed(_, kind, slot, who) UI.burst(at(slot), 14, { "8dff7a", "ffffff", D.TROUBLE[kind].c }, 20, 0.6, 0.8) UI.snd("ping", 1.7, 0.3) if who == me then UI.float(at(slot), "FIXED!", "8dff7a") end end
function UI.on.hit(id) local h = bad[id] if h then UI.burst(at(h.slot), 5, { D.TROUBLE[h.kind].c, "ffffff" }, 12, 0.4, 0.4) UI.snd("thud", 1.3, 0.3) local m = badM[id] if m then m:ScaleTo(m:GetScale() * 0.85) end end end
function UI.on.fed() UI.burst(Vector3.new(0, F + 2, -3), 8, { "ff8a2f", "ffe45c" }, 12, 0.5, 0.6) UI.snd("launch", 0.7, 0.25) end
function UI.on.toot() UI.snd("ping", 0.42, 0.9) UI.snd("ping", 0.5, 0.9) UI.snd("ping", 0.42, 0.9, 0.35) UI.float(Vector3.new(0, F + 13, 6), "TOOOOT!", "ffffff") end
function UI.on.lever() UI.snd("click", 0.6, 0.8) end
function UI.on.yum(s) UI.say(("Yummy! Super fast for %d seconds"):format(s), "ffb0d0") UI.tune({ 1.2, 1.5 }) end
---------------------------------------------------------------- the track ahead
local ahead
local function clearAhead() if ahead and ahead.m then ahead.m:Destroy() end ahead = nil warn.Visible = false end
function UI.on.ahead(kind, where, want)
	clearAhead()
	if not kind then return end
	ahead = { kind = kind, at = where, want = want }
	if kind == "rock" then
		ahead.m = Kit.static({ { "s", 0, 5, 0, 15, 12, 11, "6a6f7c" }, { "s", 5, 3, 1, 8, 7, 8, "5a5f6c" }, { "s", -4, 3, -2, 8, 7, 8, "7a808c" }, { "s", 0, 9, -3, 6, 4, 5, "8a909c" } }, CFrame.new(), 1, folder, false)
		UI.snd("ping", 0.5, 0.6)
	else
		ahead.m = Kit.static({ { "c", 12, 8, 0, 1, 16, 1, "ffffff" }, { "b", 12, 15, 0, 14, 7, 0.8, "2b2140" }, { "b", 12 + (want == 1 and -1 or 1), 15, -0.5, 8, 1.6, 0.3, "8dff7a", 0, 0, 0, "n" }, { "k", 12 + (want == 1 and 5 or -5), 15, -0.5, 4, 3, 0.4, "8dff7a", 0, 0, want == 1 and -math.pi / 2 or math.pi / 2, "n" } }, CFrame.new(), 1, folder, false)
		UI.snd("ping", 0.9, 0.6)
	end
	ahead.m.WorldPivot = CFrame.new()
end
local shake = 0
local seen = 0
local function studs(metres) return (metres - seen) * D.STUDS end
function UI.on.boom(hit, where, who, n)
	UI.snd("thud", 0.5, 1) UI.snd("launch", 0.5, 0.7)
	shake = 0.6
	UI.burst(Vector3.new(0, F + 4, 15), 16, { "ffffff", "d9d4e8", "ffb52e" }, 26, 1.2, 0.8)
	if hit then
		local z = math.min(260, studs(where))
		local ball = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Size = Vector3.one * 2, Anchored = true, CanCollide = false, Color = hex("20242e"), CFrame = CFrame.new(0, F + 4, 15) })
		TS:Create(ball, TweenInfo.new(0.35, Enum.EasingStyle.Linear), { CFrame = CFrame.new(0, 7, z) }):Play()
		task.delay(0.35, function() ball:Destroy() UI.burst(Vector3.new(0, 7, z - 10), 26, { "6a6f7c", "8a909c", "ffd23f", "ffb52e" }, 46, 3, 1.3) clearAhead() UI.say("ROCK SMASHED!  +" .. n .. " for everyone", "ffe45c") UI.tune({ 1.2, 1.6 }) end)
	else UI.say("BOOM! Nothing there, but fun", "d9cfff") end
end
function UI.on.crash() clearAhead() shake = 1.6 UI.snd("thud", 0.35, 1) UI.burst(Vector3.new(0, 6, 16), 30, { "6a6f7c", "8a909c", "d8322f" }, 50, 2.4, 1.4) end
function UI.on.track(ok) clearAhead() if ok then UI.say("Right track! Bonus for everyone", "8dff7a") UI.tune({ 1.2, 1.5, 1.8 }) else shake = 1.2 end end
function UI.on.ouch(why, n) UI.big(why, "-" .. n .. " train health", "ff6a6a", 2) end
---------------------------------------------------------------- stations, and the end of the ride
local names = { "Buttercup", "Rattlesnake", "Snowball", "Lollipop", "Boo", "Ember", "Comet" }
function UI.on.paid(n, s) UI.big(names[(s - 1) % 7 + 1]:upper() .. " STATION", ("Everyone is paid! +%s"):format(UI.nice(n)), "ffe45c", 3.6) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.wagon(i) UI.big("NEW WAGON: " .. D.WAGONS[i]:upper() .. "!", ({ [4] = "Eat a pie to run faster", [5] = "Watch the storm from up here", [6] = "All that gold is worth protecting" })[i], "8dff7a", 3.4) UI.snd("thud", 0.6, 0.8) shake = 0.5 end
function UI.on.go(s) UI.big("ALL ABOARD!", "Next: " .. D.LANDS[D.land(s)].n, "ffffff", 2.6) UI.on.toot() end
function UI.on.over(why, dist, n, best) clearAhead() UI.big(why, ("%d m   +%s coins%s"):format(dist, UI.nice(n), best and "   NEW RECORD!" or ""), best and "ffe45c" or "ff8a8a", 8) UI.snd("thud", 0.3, 1) shake = 2 end
function UI.on.again() UI.big("A NEW RIDE BEGINS", "Coal in the fire! Go go go!", "8dff7a", 3) end
---------------------------------------------------------------- the ground, the rails and everything beside them
local ground = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Size = Vector3.new(700, 2, 900), CFrame = CFrame.new(0, -1.2, 60), Material = Enum.Material.Grass })
Kit.static({ { "b", 0, 0, 60, 18, 0.6, 900, "8a8078", 0, 0, 0, "o" }, { "b", 4.4, 1, 60, 0.7, 0.8, 900, "b8c0cc", 0, 0, 0, "m" }, { "b", -4.4, 1, 60, 0.7, 0.8, 900, "b8c0cc", 0, 0, 0, "m" } }, CFrame.new(), 1, folder, false)
local ties = {}
for i = 1, 60 do ties[i] = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Size = Vector3.new(13, 0.6, 2), Color = hex("6b4a33"), Material = Enum.Material.WoodPlanks }) end
local LEN, props, landNow = 620, {}, 0
local fresh = {} -- while a land changes, new scenery only starts at the front
local function dressLand(n)
	local L = D.LANDS[n]
	landNow = n
	for _, p in ipairs(props) do p.old = true end
	local rnd = Random.new(n * 77)
	for _, q in ipairs(L.props) do for _ = 1, q[1] do
		local big = 0 for _, s in ipairs(q[2]) do big = math.max(big, s[5] / 2 + math.abs(s[2]), s[7] / 2) end
		local m = Kit.static(q[2], CFrame.new(), 1, nil, false)
		m.WorldPivot = CFrame.new()
		table.insert(props, { m = m, x = (rnd:NextInteger(0, 1) * 2 - 1) * (15 + big + rnd:NextNumber() ^ 1.6 * 130), z = rnd:NextNumber(0, LEN), a = rnd:NextNumber(0, 6.28), wait = #fresh > 0 })
	end end
	TS:Create(ground, TweenInfo.new(4), { Color = hex(L.g) }):Play()
	ground.Material = ({ g = Enum.Material.Grass, a = Enum.Material.Sand, o = Enum.Material.Marble, l = Enum.Material.SmoothPlastic })[L.mat]
	local dim = L.t < 8 or L.t > 17 -- evening and space still have to be easy to see
	TS:Create(Lighting, TweenInfo.new(4), { ClockTime = L.t, Ambient = dim and Color3.fromRGB(150, 140, 185) or Color3.fromRGB(140, 138, 155), OutdoorAmbient = dim and Color3.fromRGB(165, 155, 200) or Color3.fromRGB(145, 145, 160), ExposureCompensation = dim and 0.35 or 0 }):Play()
	if #fresh > 0 then task.delay(2, function() UI.say("Welcome to " .. L.n .. "!", "ffe45c", 3) end) end
	fresh[1] = true
end
local stationM = Kit.static({ { "b", 17, 2, 0, 14, 4, 90, "c9b8a0", 0, 0, 0, "o" }, { "b", 10.4, 4.1, 0, 0.8, 0.3, 90, "ffe45c" }, { "b", 22, 12, 0, 8, 16, 40, "d9703f", 0, 0, 0, "r" }, { "b", 17, 21, 0, 20, 1, 50, "2f6f5a" }, { "c", 11, 12, 22, 0.8, 17, 0.8, "ffffff" }, { "c", 11, 12, -22, 0.8, 17, 0.8, "ffffff" }, { "b", 17.8, 11, 8, 0.3, 5, 5, "ffe9a0", 0, 0, 0, "n" }, { "b", 17.8, 11, -8, 0.3, 5, 5, "ffe9a0", 0, 0, 0, "n" }, { "c", 14, 6, 14, 1.4, 4, 1.4, "4bb3ff" }, { "s", 14, 9, 14, 1.8, 1.8, 1.8, "f5c8a0" }, { "c", 14, 6, 2, 1.4, 4, 1.4, "ff7ab8" }, { "s", 14, 9, 2, 1.8, 1.8, 1.8, "a5714a" }, { "c", 14, 6, -12, 1.4, 4, 1.4, "8dff7a" }, { "s", 14, 9, -12, 1.8, 1.8, 1.8, "7a4f33" } }, CFrame.new(), 1, folder, false)
stationM.WorldPivot = CFrame.new()
---------------------------------------------------------------- the storm
local cloud, bolts = {}, {}
for i = 1, 46 do cloud[i] = { p = new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Color = hex(({ "2b2540", "3a3358", "241f36", "4a4270" })[i % 4 + 1]), Size = Vector3.one * (34 + i % 5 * 11) }), a = i * 2.399, r = 8 + i * 1.75, s = 0.35 + i % 3 * 0.2 } end
for i = 1, 5 do bolts[i] = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("dff0ff"), Size = Vector3.new(1.4, 50, 1.4), Transparency = 1 }) end
local gloom = new("ColorCorrectionEffect", Lighting, {})
local wheels = {}
local function wheelsFor(n) for _, w in ipairs(wheels) do w:Destroy() end wheels = {} for c = 1, n do for _, z in ipairs({ 8, 0, -8 }) do for s = -1, 1, 2 do local m = Kit.static({ { "c", 0, 0, 0, 3.6, 0.9, 3.6, "2b2f3a", 0, 0, math.pi / 2 }, { "b", s * 0.5, 0, 0, 0.2, 3, 0.5, "ffd23f" } }, CFrame.new(), 1, folder, false) m.WorldPivot = CFrame.new() m:SetAttribute("X", s * 5.2) m:SetAttribute("Z", D.mid(c) + z) table.insert(wheels, m) end end end end
local lever = Kit.static({ { "b", 0, 1.8, 0, 0.4, 3.6, 0.4, "c9ccd8" }, { "s", 0, 3.7, 0, 1.1, 1.1, 1.1, "ff4b5f" } }, CFrame.new(), 1, folder, false) lever.WorldPivot = CFrame.new()
local cannon = Kit.static({ { "c", 0, 0, 1.4, 2.2, 5.6, 2.2, "2b2f3a", math.pi / 2 }, { "c", 0, 0, 4, 2.6, 0.7, 2.6, "ffd23f", math.pi / 2 }, { "s", 0, 0, -1.4, 2.4, 2.4, 2.4, "2b2f3a" } }, CFrame.new(0, F + 2.8, 11) * CFrame.Angles(-0.15, 0, 0), 1, folder, false)
local robots = {}
for i = 1, 2 do robots[i] = Kit.static({ { "b", 0, 2.4, 0, 2, 2.2, 1.5, "8fd0ff" }, { "b", 0, 4.4, 0, 1.8, 1.4, 1.5, "ffffff" }, { "b", 0.4, 4.5, 0.8, 0.35, 0.5, 0.1, "2b2140" }, { "b", -0.4, 4.5, 0.8, 0.35, 0.5, 0.1, "2b2140" }, { "c", 0, 5.6, 0, 0.2, 1, 0.2, "8a90a0" }, { "s", 0, 6.2, 0, 0.6, 0.6, 0.6, "ff5f6f", 0, 0, 0, "n" }, { "c", 0.6, 0.7, 0, 0.9, 1.4, 0.9, "5a6078" }, { "c", -0.6, 0.7, 0, 0.9, 1.4, 0.9, "5a6078" }, { "s", 0, 2.6, 1.4, 1.5, 1.2, 1.2, "1f1c22" } }, CFrame.new(), 1, folder, false) robots[i].WorldPivot = CFrame.new() end
local carry = {} -- what everybody has in their hands
local puffs, puffAt, spin, carsNow = {}, 0, 0, 0
local function spot(what, q, r) return (math.abs(r.X - q.x) < q.r and math.abs(r.Z - q.z) < q.r) and Vector2.new(r.X - q.x, r.Z - q.z).Magnitude or nil end
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	local v, dist = A("V"), A("Dist")
	seen += v * dt
	if math.abs(dist - seen) > 60 then seen = dist else seen += (dist - seen) * math.min(1, dt * 3) end
	local move = seen * D.STUDS
	if A("Land", 1) ~= landNow then dressLand(A("Land", 1)) end
	if A("Cars", 3) ~= carsNow then carsNow = A("Cars", 3) wheelsFor(carsNow) end
	for i, p in ipairs(ties) do p.CFrame = CFrame.new(0, 0.35, 250 - (i * 7.5 + move) % 450) end
	for i = #props, 1, -1 do
		local p = props[i]
		local z = LEN - 230 - (p.z + move) % LEN
		local jumped = p.last and z > p.last + 100
		p.last = z
		if jumped and p.old or p.old and landNow == 0 then p.m:Destroy() table.remove(props, i)
		else
			if jumped then p.wait = false end
			if not p.wait then if not p.m.Parent then p.m.Parent = folder end p.m:PivotTo(CFrame.new(p.x, 0, z) * CFrame.Angles(0, p.a, 0)) end
		end
	end
	local st = A("State", "ride")
	local nextStop = (st == "stop" and A("Stop") or A("Stop") + 1) * D.STOP
	local sz = studs(nextStop)
	if st == "ride" and sz > 420 and A("Stop") > 0 then sz = studs(A("Stop") * D.STOP) end
	stationM:PivotTo(CFrame.new(0, 0, math.clamp(sz, -600, 600) - 28))
	spin -= v * D.STUDS * dt / 1.8
	for _, w in ipairs(wheels) do w:PivotTo(CFrame.new(w:GetAttribute("X"), 2.1, w:GetAttribute("Z")) * CFrame.Angles(-spin, 0, 0)) end
	lever:PivotTo(CFrame.new(5.4, F + 0.8, -9) * CFrame.Angles(0, 0, A("Side", 1) == 1 and -0.5 or 0.5))
	-- smoke from the chimney
	if t > puffAt and st == "ride" then
		puffAt = t + 0.34 - A("Heat") * 0.002
		local p = new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Color = A("Heat") > 100 and hex("5a3030") or hex("e8e4f2"), Size = Vector3.one * 2, Transparency = 0.2 })
		table.insert(puffs, { p = p, t = 0, x = math.random() - 0.5 })
	end
	for i = #puffs, 1, -1 do local q = puffs[i] q.t += dt local k = q.t / 2.4 if k >= 1 then q.p:Destroy() table.remove(puffs, i) else q.p.Size = Vector3.one * (2 + k * 8) q.p.Transparency = 0.25 + k * 0.75 q.p.CFrame = CFrame.new(q.x * 8 * k, F + 13 + k * 14, 6 - k * k * (30 + v * 2.4)) end end
	-- the storm: a turning wall of cloud, closer and closer
	local gap = st == "over" and -60 or A("Gap", 300)
	local base = D.mid(carsNow) - 70 - gap * 0.62
	for _, c in ipairs(cloud) do
		local a = c.a + t * c.s
		c.p.CFrame = CFrame.new(math.cos(a) * c.r * 1.5, 34 + math.sin(a) * c.r * 0.8, base - 20 + math.sin(a * 2 + c.a) * 14)
	end
	for i, b in ipairs(bolts) do
		if math.random() < dt * 0.5 then b:SetAttribute("Till", t + 0.14) b.CFrame = CFrame.new(math.random(-80, 80), 26, base + 30) * CFrame.Angles(math.random() - 0.5, 0, math.random() - 0.5) if gap < 200 then UI.snd("thud", 0.3 + math.random() * 0.1, math.clamp(0.7 - gap / 300, 0.08, 0.7)) end end
		b.Transparency = t < (b:GetAttribute("Till") or 0) and 0 or 1
	end
	local dark = math.clamp(1 - gap / 170, 0, 1)
	gloom.Brightness, gloom.Saturation, gloom.TintColor = -0.1 * dark, -0.35 * dark, Color3.new(1, 1, 1):Lerp(hex("b0a8e8"), dark)
	-- robots fetch coal when there are few people
	for i, m in ipairs(robots) do
		local on = i <= A("Bots")
		local k = (t / 6.4 + i * 0.5) % 1
		local to = k < 0.5
		local z = to and -24 + k * 2 * 19 or -5 - (k - 0.5) * 2 * 19
		m:PivotTo(on and CFrame.new(i == 1 and -3.6 or 3.6, F + math.abs(math.sin(t * 9)) * 0.25, z) * CFrame.Angles(0, to and 0 or math.pi, 0) or CFrame.new(0, -80, 0))
	end
	-- hands
	for _, plr in ipairs(Players:GetPlayers()) do
		local what = plr:GetAttribute("Hold") or ""
		local c = carry[plr]
		if c and c.what ~= what then c.m:Destroy() carry[plr] = nil c = nil end
		local r = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
		if what ~= "" and r and not c then c = { what = what, m = Kit.static(what == "coal" and { { "s", 0, 0, 0, 2.2, 1.7, 2, "1f1c22" }, { "s", 0.7, 0.6, 0, 1.2, 1, 1.2, "3a3642" }, { "s", -0.6, 0.6, 0.3, 1.2, 1, 1.2, "2a2630" } } or { { "s", 0, 0, 0, 1.9, 1.9, 1.9, "20242e" }, { "s", 0.4, 0.5, -0.5, 0.5, 0.5, 0.5, "8a90a0" } }, CFrame.new(), 1, folder, false) } c.m.WorldPivot = CFrame.new() carry[plr] = c end
		if c then if r then c.m:PivotTo(r.CFrame * CFrame.new(0, 0.6, -1.9)) else c.m:Destroy() carry[plr] = nil end end
	end
	for plr, c in pairs(carry) do if not plr.Parent then c.m:Destroy() carry[plr] = nil end end
	-- what is ahead
	if ahead and ahead.m then
		local z = studs(ahead.at) + (ahead.kind == "rock" and 14 or 0)
		ahead.m:PivotTo(CFrame.new(0, 0, z))
		local secs = math.max(0, (ahead.at - seen) / math.max(6, v))
		warn.Visible = st == "ride"
		if ahead.kind == "rock" then warnT.Text = ("ROCK AHEAD! Load the cannon! %d"):format(math.ceil(secs)) warn.BackgroundColor3 = hex("c92f3f")
		else local good = A("Side", 1) == ahead.want warnT.Text = good and ("Lever is right! %d"):format(math.ceil(secs)) or ("TRACK SPLITS! Pull the lever to the %s! %d"):format(ahead.want == 1 and "LEFT" or "RIGHT", math.ceil(secs)) warn.BackgroundColor3 = good and hex("2f9a55") or hex("c97a1f") end
	else warn.Visible = false end
	-- dials
	local heat, hp = A("Heat"), A("HP", 100)
	heatF.Size = UDim2.fromScale(math.clamp(heat / 112, 0.03, 1), 1) heatT.Text = heat > 100 and "TOO HOT!" or heat < 25 and "FIRE IS DYING!" or ("%d km/h"):format(v * 3.6)
	heatF.BackgroundColor3 = heat > 100 and UI.RED or heat < 25 and hex("6a7ab8") or hex("ff8a2f")
	hpF.Size = UDim2.fromScale(math.clamp(hp / 100, 0.03, 1), 1) hpT.Text = "Train " .. hp hpF.BackgroundColor3 = hp > 50 and UI.GREEN or hp > 25 and UI.HOT or UI.RED
	gapF.Size = UDim2.fromScale(math.clamp(gap / 420, 0.03, 1), 1) gapT.Text = ("Storm %d m behind"):format(math.max(0, gap)) gapF.BackgroundColor3 = gap < 90 and UI.RED or hex("7d8dff")
	head.Text = st == "stop" and "Station! Catch your breath" or ("%s  ·  %d m  ·  station in %d m"):format(D.LANDS[landNow].n, seen, math.max(0, nextStop - seen))
	UI.chipL.Text = "🎁 Station pay " .. A("Pot")
	-- the nearest useful thing
	local r, h = body()
	target = nil
	local best, words, place = 1e9, nil, nil
	if r and st ~= "over" then
		local p = r.Position
		local holding = me:GetAttribute("Hold") or ""
		for id, b in pairs(bad) do local q = D.SLOTS[b.slot] local d = Vector2.new(p.X - q[2], p.Z - q[3]).Magnitude if d < 7 and d < best then best, target, words, place = d, { "bad", id }, D.TROUBLE[b.kind].act, Vector3.new(q[2], F, q[3]) end end
		if not target then for k, q in pairs(D.SPOTS) do
			local d = (q.car or 1) <= carsNow and spot(k, q, p)
			local ok = k == "coal" and holding ~= "coal" or k == "fire" and holding == "coal" or k == "balls" and holding ~= "ball" and ahead and ahead.kind == "rock" or k == "cannon" and holding == "ball" or k == "lever" and ahead and ahead.kind == "fork" or k == "whistle" or k == "food"
			if d and ok and d + (k == "whistle" and 3 or 0) < best then best, target, words, place = d + (k == "whistle" and 3 or 0), { k }, q.n, Vector3.new(q.x, F, q.z) end
		end end
		UI.tip(st == "stop" and "The train is mended and everyone is paid" or holding == "coal" and "Carry the coal forward to the fire" or holding == "ball" and "Take the ball to the cannon at the very front" or ahead and ahead.kind == "rock" and "Get a cannonball from the workshop box" or ahead and A("Side", 1) ~= ahead.want and "Pull the red lever in the cab" or next(bad) and "Something is broken! Run to it" or heat < 60 and "Fetch coal from the black pile" or nil)
	end
	use.b.Text = words or "USE"
	use.b.BackgroundTransparency = target and 0.05 or 0.6
	ring.Transparency = target and 0.5 or 1
	bb.Enabled = target ~= nil
	if target then ring.CFrame = CFrame.new(place + Vector3.new(0, 0.12, 0)) * CFrame.Angles(0, 0, math.pi / 2) bbT.Text = words end
	-- a train rattles
	shake = math.max(0, shake - dt * 1.6)
	if h then h.CameraOffset = Vector3.new((math.noise(t * 9, 1) * shake) * 2, math.sin(t * 11) * 0.02 * math.min(1, v / 20) + math.noise(t * 9, 5) * shake * 2, 0) end
end)
