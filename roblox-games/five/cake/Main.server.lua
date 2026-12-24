-- Don't Drop the Cake: the town, the orders and the pay
local RS, SS = game:GetService("ReplicatedStorage"), game:GetService("ServerScriptService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd = Random.new()
local town = Instance.new("Folder")
town.Name = "Town"
local function put(list, cf, solid) return Kit.static(list, cf, 1, town, solid) end
local function box(x, y, z, w, h, d, c, look, solid) return put({ { "b", x, y, z, w, h, d, c, 0, 0, 0, look } }, CFrame.new(), solid ~= false) end
---------------------------------------------------------------- the bakery
do
	box(0, -2, -10, 110, 4, 76, "6cc04a", "g") box(0, 0.05, -14, 46, 0.3, 64, "e8dcc8", "o")
	put({ { "b", 0, 9, 22, 52, 18, 10, "ffd9e8" }, { "b", 0, 19, 20, 56, 3, 16, "ff6f9f" }, { "b", 0, 5, 16.6, 34, 10, 1, "8a4a5a", 0, 0, 0, "w" }, { "b", 0, 6.4, 16.2, 28, 6, 0.6, "fff0c8" }, { "b", 0, 2, 12, 34, 4, 4, "c98b52", 0, 0, 0, "w" }, { "b", 0, 4.2, 12, 36, 0.6, 5, "fff6e4", 0, 0, 0, "o" } }, CFrame.new(), true)
	for i = -3, 3 do put({ { "b", i * 7.4, 12.6, 12.6, 7.4, 0.5, 9, i % 2 == 0 and "ffffff" or "ff6f9f", 0.35 } }, CFrame.new(), false) end
	-- a cake as big as a house on the roof
	for i, c in ipairs({ "ff8ac4", "fff6e4", "ffb3d9", "fff6e4" }) do put({ { "c", 0, 18 + i * 4.4, 22, 26 - i * 4.4, 4.4, 26 - i * 4.4, c }, { "t", 0, 20 + i * 4.4, 22, 32 - i * 5.4, 32 - i * 5.4, 1, "ffffff", 1.571 } }, CFrame.new(), false) end
	put({ { "s", 0, 41, 22, 5, 5, 5, "ff3b4f" }, { "c", 0.6, 44, 22, 0.5, 4, 0.5, "3f7f3a", 0, 0, 0.3 } }, CFrame.new(), false)
	B.sign(town, Vector3.new(38, 6, 0.6), CFrame.new(0, 16.4, 14.4) * CFrame.Angles(0, 0, 0), "DON'T DROP THE CAKE", "ffffff", "e0407a")
	for i = 0, 9 do local a = i < 5 and -1 or 1 local z = 8 - (i % 5) * 11 put({ { "c", a * 45, 3.6, z, 1.8, 7.2, 1.8, "7a5236", 0, 0, 0, "w" }, { "s", a * 45, 10, z, 9, 8, 9, i % 2 == 0 and "3f9f45" or "58bb55" }, { "s", a * 43.4, 13, z + 1, 6, 6, 6, "6bd06a" } }, CFrame.new(), false) end
	for _, x in ipairs({ -54, 54 }) do box(x, 5, -10, 2, 10, 76, "fff4e0", "w") end
	B.boardAt(town, CFrame.new(-38, 1, 8) * CFrame.Angles(0, 0.55, 0) * CFrame.Angles(0, 0, 0), "MOST LAYERS DELIVERED")
	local s = Instance.new("SpawnLocation")
	s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration = true, Vector3.new(24, 1, 8), CFrame.new(0, 0.6, -24), 1, false, true, 0
	s.Parent = town
end
local PICK = Vector3.new(0, 0.3, -8)
put({ { "c", PICK.X, 0.3, PICK.Z, 15, 0.3, 15, "ffe45c", 0, 0, 0, "n" }, { "c", PICK.X, 0.36, PICK.Z, 12.6, 0.3, 12.6, "ff8ac4" } }, CFrame.new(), false)
---------------------------------------------------------------- the six parts of town
local half = D.ROAD / 2
local function solidRoad(d, a, b) -- the road from a to b metres into a part of town, without its gaps
	local q = D.DIST[d]
	local z0 = D.START - (d - 1) * D.LEN
	local cuts = {}
	for _, g in ipairs(D.GAPS) do if g[1] == d then table.insert(cuts, g) end end
	table.sort(cuts, function(x, y) return x[2] < y[2] end)
	local at = a
	table.insert(cuts, { d, b, 0 })
	for _, g in ipairs(cuts) do
		if g[2] > at then
			local len = g[2] - at
			box(0, -1.5, z0 - at - len / 2, D.ROAD, 3, len, q.floor, d == 1 and "r" or d == 2 and "r" or d == 6 and "i" or q.sm)
			for _, s in ipairs({ -1, 1 }) do box(s * (half + 22), -1.7, z0 - at - len / 2, 44, 3, len, q.side, q.sm) end
			for _, s in ipairs({ -1, 1 }) do box(s * (half - 0.4), 0.15, z0 - at - len / 2, 0.8, 0.4, len, "ffffff", nil, false) end
		end
		at = g[2] + g[3]
	end
end
for d, q in ipairs(D.DIST) do
	local z0 = D.START - (d - 1) * D.LEN
	solidRoad(d, 0, D.LEN)
	-- a gate with the name
	put({ { "b", -half - 1, 8, z0 - 3, 2, 16, 2, q.roof[1] }, { "b", half + 1, 8, z0 - 3, 2, 16, 2, q.roof[1] }, { "s", -half - 1, 17, z0 - 3, 3, 3, 3, "ffd23f" }, { "s", half + 1, 17, z0 - 3, 3, 3, 3, "ffd23f" } }, CFrame.new(), true)
	B.sign(town, Vector3.new(D.ROAD, 4, 0.8), CFrame.new(0, 14.5, z0 - 3) * CFrame.Angles(0, math.pi, 0), q.n, "ffffff", q.roof[1])
	for _, s in ipairs({ -1, 1 }) do -- walls so you can't walk around, and scenery behind them
		local wall = Instance.new("Part") wall.Anchored, wall.Transparency, wall.CanQuery, wall.Size, wall.Position, wall.Parent = true, 1, false, Vector3.new(2, 60, D.LEN), Vector3.new(s * 58, 28, z0 - D.LEN / 2), town
		for i = 0, 8 do
			local x, z, k = s * (46 + (i * 7) % 9), z0 - 10 - i * 19.5, 1 + (i * 5 % 4) * 0.16
			if d == 1 or d == 3 then put({ { "c", x, 3 * k, z, 1.6 * k, 6 * k, 1.6 * k, "7a5236", 0, 0, 0, "w" }, { "s", x, 8.5 * k, z, 9 * k, 8 * k, 9 * k, i % 2 == 0 and "3f9f45" or "58bb55" }, { "s", x + 2, 11.5 * k, z, 6 * k, 6 * k, 6 * k, "6bd06a" } }, CFrame.new(), false)
			elseif d == 2 then put({ { "b", x, 2, z, 8, 4, 5, "a8703f", 0, 0, 0, "w" }, { "b", x, 8.4, z, 9, 0.6, 7, q.roof[i % 3 + 1], 0, 0, s * 0.16 }, { "c", x - 4, 4.4, z + 3, 0.5, 8.4, 0.5, "7a5236" }, { "c", x + 4, 4.4, z + 3, 0.5, 8.4, 0.5, "7a5236" }, { "s", x - 2, 4.7, z, 1.8, 1.8, 1.8, "e0483f" }, { "s", x, 4.7, z + 0.6, 1.8, 1.8, 1.8, "ff8f3a" }, { "s", x + 2, 4.7, z, 1.8, 1.8, 1.8, "45c97b" } }, CFrame.new(), false)
			elseif d == 4 then put({ { "c", x, 6, z, 1.4, 12, 1.4, "b08a5a", 0, 0, s * 0.12 }, { "s", x, 12.4, z + 3.4, 2.4, 0.8, 8, "3f9f45", 0.35 }, { "s", x, 12.4, z - 3.4, 2.4, 0.8, 8, "58bb55", -0.35 }, { "s", x + 3.4, 12.4, z, 8, 0.8, 2.4, "3f9f45", 0, 0, -0.35 }, { "s", x - 3.4, 12.4, z, 8, 0.8, 2.4, "58bb55", 0, 0, 0.35 }, { "s", x, 11.6, z + 0.8, 1.3, 1.3, 1.3, "7a5236" } }, CFrame.new(), false)
			elseif d == 5 then put(i % 3 == 0 and { { "b", x, 18, z, 2, 36, 2, "ffb52e", 0, 0, 0, "m" }, { "b", x - s * 10, 35, z, 30, 2, 2, "ffb52e", 0, 0, 0, "m" } } or { { "b", x, 2.4, z, 9, 4.8, 6, "c98b52", 0, 0.3, 0, "w" }, { "c", x + 1, 6, z, 1.4, 7, 1.4, "8d99a8", 1.571, 0, 0, "m" }, { "k", x - 5, 1.5, z + 4, 3, 3.4, 3, "ff7a1f" } }, CFrame.new(), false)
			else put({ { "s", x, -1 + i % 3 * 5, z, 15, 7, 12, "dbe4f8" }, { "s", x + 5, 1 + i % 3 * 5, z + 3, 10, 7, 9, "e6e0fa" } }, CFrame.new(), false) end
		end
	end
end
for _, g in ipairs(D.GAPS) do -- the gaps: stones to jump on, water or sky below
	local z0 = D.START - (g[1] - 1) * D.LEN - g[2]
	local sky = g[1] == 6
	if not sky then put({ { "b", 0, -7, z0 - g[3] / 2, 116, 1, g[3], g[1] == 5 and "8a6a4a" or "4bb3ff", 0, 0, 0, g[1] == 5 and "a" or "l" }, { "b", 0, -9, z0 - g[3] / 2, 116, 3, g[3], g[1] == 5 and "6b4a33" or "2b7fd0" } }, CFrame.new(), false) end
	local n = math.floor(g[3] / 9)
	for i = 1, n do
		local z = z0 - (i - 0.5) * g[3] / n
		for _, x in ipairs({ -6.5, 6.5 }) do
			x += (i % 2 == 0 and 2 or -2)
			if sky then put({ { "s", x, -1.6, z, 9, 3, 7.6, "dbe4f8" }, { "c", x, -0.35, z, 7, 0.7, 7, "c2b2f2" } }, CFrame.new(), true)
			elseif g[1] == 5 then put({ { "b", x, -0.4, z, 7, 0.8, 6.6, "ffb52e", 0, 0, 0, "m" }, { "c", x, -4, z, 1.4, 7, 1.4, "5a6478", 0, 0, 0, "m" } }, CFrame.new(), true)
			else put({ { "c", x, -1.6, z, 7.4, 3.2, 7.4, g[1] == 3 and "8d99a8" or "e8c88a", 0, 0, 0, "o" } }, CFrame.new(), true) end
		end
	end
end
for i, h in ipairs(D.HOUSE) do -- the houses
	local q, s = D.DIST[h.d], h.x < 0 and -1 or 1
	local n = (i - 1) % 3 + 1
	local cf = CFrame.new(h.x, 0, h.z) * CFrame.Angles(0, s * math.pi / 2, 0) -- the front looks at the road
	put({ { "b", 0, 6, 8, 18, 12, 14, q.wall[n] }, { "b", 0, 13.6, 4.4, 20, 1.2, 10, q.roof[n], -0.6 }, { "b", 0, 13.6, 11.6, 20, 1.2, 10, q.roof[n], 0.6 }, { "b", 0, 4, 0.8, 5, 8, 0.8, "8a5a3c", 0, 0, 0, "w" }, { "s", 1.7, 4, 0.2, 0.6, 0.6, 0.6, "ffd23f" }, { "b", -6, 7, 0.8, 3.6, 4, 0.6, "fff0a8" }, { "b", 6, 7, 0.8, 3.6, 4, 0.6, "fff0a8" }, { "b", 0, 0.3, -2.4, 7, 0.6, 5, "c9ced8", 0, 0, 0, "o" }, { "b", 5, 17, 10, 2.4, 6, 2.4, "a8503f", 0, 0, 0, "r" }, { "s", -6, 1.4, -1, 4, 3, 3, "58bb55" }, { "s", 6, 1.4, -1, 4, 3, 3, "58bb55" }, { "s", -6.4, 2.6, -1.8, 0.9, 0.9, 0.9, "ff6f9f" }, { "s", 5.6, 2.6, -1.8, 0.9, 0.9, 0.9, "ffd23f" } }, cf, true)
	B.sign(town, Vector3.new(11, 2, 0.5), cf * CFrame.new(0, 9.8, 0.6), h.who, "ffffff", q.roof[n])
end
box(0, -2, D.PLACES - 20, 116, 4, 42, "cdd8f4") -- the end of Sky Town: a castle
put({ { "b", 0, 12, D.PLACES - 34, 50, 24, 10, "f2c4e4" }, { "c", -27, 17, D.PLACES - 32, 12, 34, 12, "e6dcff" }, { "c", 27, 17, D.PLACES - 32, 12, 34, 12, "e6dcff" }, { "k", -27, 41, D.PLACES - 32, 15, 14, 15, "b06bff" }, { "k", 27, 41, D.PLACES - 32, 15, 14, 15, "b06bff" }, { "b", 0, 7, D.PLACES - 28.6, 12, 14, 1, "8a5a3c", 0, 0, 0, "w" } }, CFrame.new(), true)
town.Parent = workspace
---------------------------------------------------------------- orders
local order = {} -- player -> { house, n, full, at, gold }
local function where(plr) local r = B.body(plr) return r and r.Position end
local function show(plr)
	local o = order[plr]
	plr:SetAttribute("Cake", o and o.n or 0)
	plr:SetAttribute("House", o and o.house or 0)
	plr:SetAttribute("Gold", o and o.gold or false)
end
local function pace(plr) local _, h = B.body(plr) if h then h.WalkSpeed = D.speed(B.level(plr, "shoes")) h.UseJumpPower = true h.JumpPower = 46 end end
local function open(plr) return math.min(#D.HOUSE, 2 + math.floor(B.stat(plr, "Delivered") / 2) + B.stat(plr, "Stars") * 3) end
local function begin(plr)
	local max = open(plr)
	local lo = math.max(1, max - 7)
	local i = rnd:NextInteger(lo, max)
	if B.people[plr].last == i and max > 1 then i = i == lo and i + 1 or i - 1 end
	B.people[plr].last = i
	local n = D.layers(B.level(plr, "tray"))
	order[plr] = { house = i, n = n, full = n, at = os.clock(), gold = rnd:NextNumber() < 0.08 + 0.04 * B.level(plr, "gold") }
	show(plr)
	B.tell(plr, "order", i, n, order[plr].gold)
end
local function home(plr) local r = B.body(plr) if r then r.CFrame = CFrame.new(rnd:NextInteger(-7, 7), 4, -22) end end
local function deliver(plr)
	local o = order[plr]
	local h = D.HOUSE[o.house]
	local took = os.clock() - o.at
	local far = math.abs(h.z) / (D.speed(12) * 1.35)
	if took < far * 0.55 then return end -- nobody runs that fast
	order[plr] = nil
	show(plr)
	local fresh = took < math.abs(h.z) / D.speed(B.level(plr, "shoes")) * 1.55 + 5
	local perfect = o.n == o.full
	local pay = h.pay * o.n * (1 + 0.15 * B.level(plr, "tips")) * (perfect and 1.5 or 1) * (fresh and 1.25 or 1) * (o.gold and 3 or 1)
	pay = B.earn(plr, pay)
	B.add(plr, "Delivered", 1) B.add(plr, "Layers", o.n)
	B.count(plr, "deliver", 1) B.count(plr, "layers", o.n)
	if perfect then B.count(plr, "perfect", 1) end
	if fresh then B.count(plr, "fast", 1) end
	if o.gold then B.count(plr, "gold", 1) end
	local was = math.min(#D.HOUSE, open(plr))
	if o.house > was - 3 then B.count(plr, "far", 1) end
	B.tell(plr, "paid", pay, o.n, o.full, fresh, o.house)
	task.delay(2.4, function() if plr.Parent and not order[plr] then home(plr) end end)
end
function B.on.drop(plr, p, n) -- their own screen feels the cake, so it says when a layer falls
	local o = order[plr]
	if not o or type(n) ~= "number" then return end
	o.n = math.max(0, o.n - math.clamp(math.floor(n), 1, 5))
	if o.n == 0 then order[plr] = nil B.tell(plr, "gone") task.delay(1.6, function() if plr.Parent and not order[plr] then home(plr) end end) end
	show(plr)
end
function B.on.home(plr, p) if os.clock() - (p.homeAt or 0) > 2 then p.homeAt = os.clock() order[plr] = nil show(plr) home(plr) end end
B.bought = pace
table.insert(B.ready, function(plr) show(plr) pace(plr) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid", 5) task.wait(0.3) order[plr] = nil show(plr) pace(plr) end) end)
table.insert(B.gone, function(plr) order[plr] = nil end)
B.start(D.CFG)
while true do
	task.wait(0.15)
	for plr in pairs(B.people) do
		local at = where(plr)
		if at then
			local o = order[plr]
			if not o then if (at - PICK).Magnitude < 9 then begin(plr) end
			else
				local h = D.HOUSE[o.house]
				if (Vector3.new(at.X, 0, at.Z) - Vector3.new(h.x - (h.x < 0 and -6 or 6), 0, h.z)).Magnitude < 9 and at.Y < 14 then deliver(plr) end
			end
		end
	end
end
