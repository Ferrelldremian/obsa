-- Shhh! Sleeping Giant: the giant himself, his treasure, how loud everybody is, and a village for every player
local RS, Run, Lighting = game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, hex = Random.new(), Kit.hex
local G = CFrame.new(D.AT)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid, parent) return Kit.static(l, cf or CFrame.new(), 1, parent or world, solid ~= false) end
---------------------------------------------------------------- the valley
do
	put({ { "b", 0, -3, -60, 460, 6, 420, "4f9a4c", 0, 0, 0, "g" }, { "b", 0, 0.05, 34, 26, 0.3, 130, "d9c19a", 0, 0, 0, "o" } })
	for i = 0, 43 do -- hills and trees all round
		local a = i / 44 * 6.283
		local x, z = math.sin(a) * 236, -60 + math.cos(a) * 214
		put({ { "s", x, -4, z, 74, 50 + i % 4 * 14, 60, i % 2 == 0 and "3f8a4a" or "357a44" } }, nil, false)
		local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(36, 120, 2), CFrame.new(math.sin(a) * 214, 50, -60 + math.cos(a) * 192) * CFrame.Angles(0, a, 0), world
	end
	for i = 0, 33 do
		local a, r = i * 2.399, 150 + (i * 37) % 44
		local x, z, k = math.sin(a) * r, -60 + math.cos(a) * r * 0.86, 1.2 + i % 4 * 0.3
		if not (math.abs(z - D.AT.Z) < 76 and math.abs(x) < 166) and z < 84 then put({ { "c", x, 4 * k, z, 2 * k, 8 * k, 2 * k, "6b4a33", 0, 0, 0, "w" }, { "k", x, 10 * k, z, 12 * k, 10 * k, 12 * k, "2f6f4a" }, { "k", x, 16 * k, z, 8.4 * k, 8 * k, 8.4 * k, "3a8055" }, { "k", x, 20.6 * k, z, 5 * k, 6 * k, 5 * k, "459060" } }, nil, false) end
	end
	for i = 0, 39 do local a = i * 2.399 local x, z = math.sin(a) * (30 + i * 3.4), 20 + math.cos(a) * (14 + i) put({ { "c", x, 0.6, z, 0.2, 1.4, 0.2, "3f7f3a" }, { "s", x, 1.5, z, 1, 0.8, 1, ({ "ff9bd8", "ffe45c", "ffffff", "b8a0ff" })[i % 4 + 1] } }, nil, false) end
end
---------------------------------------------------------------- the giant, asleep on his back
local giant = Instance.new("Folder")
giant.Name = "Giant"
local SKIN, SHIRT, PANTS, BOOT, HAIR = "f0b48a", "4b7fc9", "7a5a3c", "4a3226", "c9632a"
do
	put({ -- boots, legs, belt, belly, chest: flat on top, so you can walk on him
		{ "b", 101, 15, 14, 18, 30, 20, BOOT }, { "b", 101, 15, -14, 18, 30, 20, BOOT }, { "b", 112, 15, 14, 5, 31, 22, "2f2018" }, { "b", 112, 15, -14, 5, 31, 22, "2f2018" }, { "b", 91, 9, 14, 4, 19, 21, "8a5a3c" }, { "b", 91, 9, -14, 4, 19, 21, "8a5a3c" },
		{ "b", 60, 8, 14, 64, 16, 20, PANTS, 0, 0, 0, "f" }, { "b", 60, 8, -14, 64, 16, 20, PANTS, 0, 0, 0, "f" }, { "b", 22, 15, 0, 14, 30, 54, PANTS, 0, 0, 0, "f" }, { "b", 14, 16, 0, 7, 32.6, 58, "3a2418" }, { "b", 14, 33, 0, 8, 2, 12, "ffc21f", 0, 0, 0, "m" },
		{ "b", -6, 16, 0, 34, 36, 56, SHIRT, 0, 0, 0, "f" }, { "b", -4, 36.4, 0, 24, 5, 38, SHIRT, 0, 0, 0, "f" }, { "b", -44, 16, 0, 44, 33, 62, SHIRT, 0, 0, 0, "f" }, { "b", -72, 14, 0, 14, 26, 26, SKIN },
		-- braces and buttons
		{ "b", -26, 33.6, 17, 60, 1, 5, "e0483f" }, { "b", -26, 33.6, -17, 60, 1, 5, "e0483f" }, { "c", -12, 39.2, 0, 4, 0.8, 4, "ffe45c" }, { "c", -34, 33, 0, 4, 1, 4, "ffe45c" }, { "c", -52, 33, 0, 4, 1, 4, "ffe45c" },
		-- arms by his sides, one hand open
		{ "b", -36, 9, 40, 40, 18, 17, SHIRT, 0, 0, 0, "f" }, { "b", -8, 6, 42, 20, 12, 15, SKIN }, { "b", 6, 4, 38, 11, 7, 4, SKIN }, { "b", 7, 4, 43, 12, 7, 4, SKIN }, { "b", 6, 4, 48, 11, 7, 4, SKIN }, { "b", -36, 9, -40, 40, 18, 17, SHIRT, 0, 0, 0, "f" }, { "b", -8, 6, -42, 20, 12, 15, SKIN }, { "b", 6, 4, -42, 11, 7, 13, SKIN },
		-- pillow
		{ "b", -106, 5, 0, 60, 10, 92, "fff6e4", 0, 0, 0, "f" }, { "b", -106, 11, 0, 50, 4, 80, "ffe8d0", 0, 0, 0, "f" },
	}, G, true, giant)
	put({ -- head
		{ "s", -104, 34, 0, 54, 54, 54, SKIN }, { "s", -104, 28, 31, 14, 16, 9, "e89a70" }, { "s", -104, 28, -31, 14, 16, 9, "e89a70" }, { "s", -98, 60, 0, 13, 13, 12, "e58a62" }, { "s", -80, 48, 0, 12, 20, 34, HAIR }, { "s", -84, 38, 15, 14, 30, 18, HAIR }, { "s", -84, 38, -15, 14, 30, 18, HAIR }, { "s", -78, 30, 0, 16, 34, 36, "b5541f" },
		{ "s", -121, 40, 0, 26, 46, 52, HAIR }, { "s", -91, 55.6, 0, 7, 5, 17, "a8503f" }, { "b", -110, 58.6, 11, 3, 2, 11, HAIR }, { "b", -110, 58.6, -11, 3, 2, 11, HAIR },
	}, G, true, giant)
	put({ { "c", -113, 61, 0, 15, 4, 15, "8a3a4a", 0, 0, 0, "f" } }, G, true, giant) -- the cushion under the crown
	local eyes = Instance.new("Folder") eyes.Name = "Eyes" eyes.Parent = giant
	for s = -1, 1, 2 do
		local shut = put({ { "s", -104, 58, s * 11, 9, 7, 12, "e8a47c" }, { "b", -101, 61.4, s * 11, 1.2, 0.8, 11, "5a2f1c" } }, G, false, eyes) shut.Name = "Shut"
		local open = put({ { "s", -104, 58.4, s * 11, 11, 9, 14, "ffffff" }, { "s", -103.4, 62, s * 11, 5, 3, 6, "20242e" }, { "s", -102.6, 63, s * 10, 1.6, 1.4, 1.8, "ffffff" } }, G, false, eyes) open.Name = "Open"
		for _, p in ipairs(open:GetDescendants()) do if p:IsA("BasePart") then p.Transparency = 1 end end
	end
	-- ladders of rope: x, z, bottom, top, which way they lean
	for _, q in ipairs({ { 114.6, 14, 0, 31 }, { 114.6, -14, 0, 31 }, { 62, 25, 0, 17 }, { 46, -25, 0, 17 }, { 30, 14, 16, 31 }, { 30, -14, 16, 31 }, { -6, 29, 0, 35 }, { -44, 49.6, 0, 19 }, { -44, 32, 18, 34 }, { -44, -49.6, 0, 19 }, { -44, -32, 18, 34 }, { 9.4, 0, 32, 40 }, { -67, 0, 26, 34 }, { -77, 27, 0, 30 }, { -112, 27.4, 13, 60 }, { -90, 26, 12, 46 } }) do
		local t = Instance.new("TrussPart")
		t.Anchored, t.Size, t.Color, t.Material = true, Vector3.new(2, math.ceil((q[4] - q[3]) / 2) * 2, 2), hex("c98b52"), Enum.Material.WoodPlanks
		t.CFrame = G * CFrame.new(q[1], (q[3] + q[4]) / 2, q[2])
		t.Parent = giant
	end
	put({ { "b", -84, 45, 24, 18, 1, 7, "a8653a", 0, 0, 0, "w" }, { "b", -92, 29, 35, 12, 1, 9, "a8653a", 0, 0, 0, "w" }, { "b", -108, 59.6, 21, 14, 1, 12, "a8653a", 0, 0, 0, "w" } }, G, true, giant) -- little planks somebody left behind
end
giant.Parent = world
local shutT, openT = {}, {}
for _, m in ipairs(giant.Eyes:GetChildren()) do for _, p in ipairs(m:GetDescendants()) do if p:IsA("BasePart") then table.insert(m.Name == "Shut" and shutT or openT, p) end end end
local function eyes(open) for _, p in ipairs(shutT) do p.Transparency = open and 1 or 0 end for _, p in ipairs(openT) do p.Transparency = open and 0 or 1 end end
for _, h in ipairs(D.HIDE) do local x, z = h[1], h[2] put({ { "s", x, 2.6, z, 14, 9, 14, "3f9f45" }, { "s", x + 5, 2, z + 4, 9, 7, 9, "58bb55" }, { "s", x - 5, 2, z + 3, 9, 7, 9, "2f8a3f" }, { "s", x, 2, z - 5, 10, 7, 9, "4aa84c" }, { "s", x + 3, 6, z - 2, 1.4, 1.4, 1.4, "ff6f9f" }, { "s", x - 3, 5.6, z + 2, 1.4, 1.4, 1.4, "ffe45c" }, { "t", x, 0.3, z, 21, 21, 0.8, "8dff7a", 1.571 } }, G, false) end
for i, q in ipairs(D.LOUD) do -- squeaky ducks, bells and dry leaves
	local cf = G * CFrame.new(q[1], q[2], q[3])
	if q[4] == "duck" then put({ { "s", 0, 1, 0, 3, 2, 3.4, "ffd23f" }, { "s", 0, 2.6, -1, 1.9, 1.9, 1.9, "ffd23f" }, { "s", 0, 2.4, -2.1, 1, 0.5, 0.9, "ff8f3a" } }, cf, false) elseif q[4] == "bell" then put({ { "s", 0, 1, 0, 2.6, 2.6, 2.6, "ffc21f", 0, 0, 0, "m" }, { "b", 0, 0.5, 0, 2.7, 0.4, 0.5, "20242e" } }, cf, false) else put({ { "s", 0, 0.2, 0, 5, 0.6, 4, "c9632a" }, { "s", 2, 0.3, 1.4, 3, 0.5, 3, "e08a3a" }, { "s", -2, 0.3, 1, 3, 0.5, 2.6, "a8502a" } }, cf, false) end
end
B.sign(world, Vector3.new(44, 7, 0.8), CFrame.new(0, 16, -34), "SHHH! SLEEPING GIANT", "ffe45c", "3a2a5e")
put({ { "c", -21, 8, -34, 1.6, 16, 1.6, "7a5236", 0, 0, 0, "w" }, { "c", 21, 8, -34, 1.6, 16, 1.6, "7a5236", 0, 0, 0, "w" } })
B.sign(world, Vector3.new(44, 7, 0.8), CFrame.new(0, 16, -33.6) * CFrame.Angles(0, math.pi, 0), "SHHH! SLEEPING GIANT", "ffe45c", "3a2a5e")
B.boardAt(world, CFrame.new(-46, 1, -30) * CFrame.Angles(0, math.pi - 0.5, 0), "MOST TREASURE STOLEN")
do local s = Instance.new("SpawnLocation") s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration, s.Parent = true, Vector3.new(20, 1, 12), CFrame.new(0, 0.6, 24), 1, false, true, 0, world end
world.Parent = workspace
---------------------------------------------------------------- villages
local plots, mine = {}, {} -- plots[i] = player; mine[player] = { i, folder, n }
local C1, C2 = "ffe0b8", "c9504a"
local function cottage(x, z, a, wall, roof) return { { "b", x, 4, z, 10, 8, 9, wall, 0, a }, { "k", x, 11.4, z, 14, 7, 13, roof, 0, a }, { "b", x - math.sin(a) * 4.7, 2.4, z - math.cos(a) * 4.7, 2.8, 4.8, 0.6, "7a4a2c", 0, a, 0, "w" } } end
local STAGE = {
	function() return { { "k", -10, 4, 2, 11, 8, 11, "ff8f5a", 0, 0, 0, "f" }, { "c", -10, 8.4, 2, 0.3, 3, 0.3, "7a5236" }, { "k", -9.4, 9.4, 2, 1.6, 1.2, 0.2, "ffe45c" } } end,
	function() return { { "c", 8, 1.6, -3, 6, 3.2, 6, "8d99a8", 0, 0, 0, "r" }, { "c", 5.4, 4.6, -3, 0.5, 6, 0.5, "7a5236" }, { "c", 10.6, 4.6, -3, 0.5, 6, 0.5, "7a5236" }, { "k", 8, 9, -3, 8, 3, 7, "c9504a" } } end,
	function() return cottage(-16, 16, 0.4, C1, C2) end,
	function() local l = {} for i = 0, 11 do local x, z = 15 + i % 4 * 2.8, 5 + i // 4 * 3 table.insert(l, { "c", x, 0.8, z, 0.3, 1.6, 0.3, "3f7f3a" }) table.insert(l, { "s", x, 1.8, z, 1.7, 1.5, 1.7, ({ "ff6f9f", "ffd23f", "ff8f3a", "b06bff" })[i % 4 + 1] }) end table.insert(l, { "b", 19.4, 0.2, 8, 13, 0.5, 11, "6b4a33" }) return l end,
	function() return { { "c", 20, 8, 22, 9, 16, 9, "fff6e4" }, { "k", 20, 19, 22, 12, 6, 12, "8a5a3c" }, { "b", 20, 14, 16.6, 20, 2.2, 0.5, "e8edf3", 0, 0, 0.6 }, { "b", 20, 14, 16.5, 2.2, 20, 0.5, "e8edf3", 0, 0, 0.6 }, { "s", 20, 14, 16.2, 1.6, 1.6, 1.2, "c9504a" } } end,
	function() return cottage(-1, 25, 0, "d8e8ff", "4b6fd6") end,
	function() local l = cottage(-25, 4, 1.2, "ffd9e8", "ff6f9f") table.insert(l, { "s", -25, 16, 4, 4, 3, 4, "ffe0a0" }) return l end,
	function() return { { "b", 6, 13, 34, 8, 26, 8, "c9ced8", 0, 0, 0, "r" }, { "k", 6, 30, 34, 11, 9, 11, "4b6fd6" }, { "c", 6, 21, 29.8, 5.6, 0.6, 5.6, "ffffff", 1.571 }, { "b", 6, 22, 29.4, 0.4, 2.4, 0.3, "20242e" }, { "b", 6.8, 21, 29.4, 1.8, 0.4, 0.3, "20242e" } } end,
	function() local l = {} for i = 0, 2 do local x = 29 local z = -6 + i * 8 for _, q in ipairs({ { "b", x, 2, z, 6, 4, 5, "a8703f", 0, 0, 0, "w" }, { "b", x, 8, z, 8, 0.6, 7, ({ "ff5f4a", "ffd23f", "45c97b" })[i + 1], 0, 0, -0.2 }, { "c", x + 3, 4, z + 2.6, 0.4, 8, 0.4, "7a5236" }, { "c", x + 3, 4, z - 2.6, 0.4, 8, 0.4, "7a5236" } }) do table.insert(l, q) end end return l end,
	function() local l = cottage(-20, 34, 0.2, "fff0d0", "8a5cf0") for _, q in ipairs({ { "b", -20, 11, 34, 11, 8, 10, "fff0d0", 0, 0.2 }, { "k", -20, 19.4, 34, 15, 9, 14, "8a5cf0", 0, 0.2 } }) do table.insert(l, q) end return l end,
	function() return { { "c", -9, 8, 48, 8, 16, 8, "a8b0c0", 0, 0, 0, "r" }, { "c", 9, 8, 48, 8, 16, 8, "a8b0c0", 0, 0, 0, "r" }, { "k", -9, 19, 48, 10, 7, 10, "c9504a" }, { "k", 9, 19, 48, 10, 7, 10, "c9504a" }, { "b", 0, 11, 48, 12, 8, 4, "a8b0c0", 0, 0, 0, "r" } } end,
	function() return { { "b", 0, 14, 64, 32, 28, 20, "c2c8d6", 0, 0, 0, "r" }, { "c", -17, 20, 56, 9, 40, 9, "a8b0c0", 0, 0, 0, "r" }, { "c", 17, 20, 56, 9, 40, 9, "a8b0c0", 0, 0, 0, "r" }, { "k", -17, 45, 56, 12, 11, 12, "8a5cf0" }, { "k", 17, 45, 56, 12, 11, 12, "8a5cf0" }, { "c", 0, 34, 64, 11, 24, 11, "a8b0c0", 0, 0, 0, "r" }, { "k", 0, 52, 64, 15, 13, 15, "ffc21f" }, { "b", 0, 6, 53.8, 8, 12, 0.6, "7a4a2c", 0, 0, 0, "w" } } end,
}
local function village(plr, loud)
	local m = mine[plr]
	if not m or m.guest then return end
	local t = B.stat(plr, "Treasures")
	for i, q in ipairs(D.BUILD) do
		if t >= q[1] and m.n < i then
			m.n = i
			put(STAGE[i](), D.plot(m.i), true, m.f)
			if loud then B.tell(plr, "built", q[2], (D.plot(m.i) * CFrame.new(0, 10, 12)).Position) end
		end
	end
	local nxt = D.BUILD[m.n + 1]
	m.sign.Text = nxt and ("%s: %d / %d"):format(nxt[2], t, nxt[1]) or "The village is finished!"
end
local function settle(plr)
	for i = 1, D.PLOTS do
		if not plots[i] then
			plots[i] = plr
			local f = Instance.new("Folder") f.Name = "Village" .. i f.Parent = world
			local cf = D.plot(i)
			put({ { "c", 0, 0.12, -14, 17, 0.3, 17, "ffe45c", 0, 0, 0, "n" }, { "c", 0, 0.2, -14, 14.6, 0.3, 14.6, "7a4a2c", 0, 0, 0, "w" }, { "c", -13, 4, -18, 0.8, 8, 0.8, "7a5236" }, { "c", 13, 4, -18, 0.8, 8, 0.8, "7a5236" } }, cf, false, f)
			B.sign(f, Vector3.new(26, 3.4, 0.5), cf * CFrame.new(0, 9.6, -18), plr.DisplayName .. "'s village", "ffffff", "5a3a2a")
			local s = B.sign(f, Vector3.new(26, 2.2, 0.5), cf * CFrame.new(0, 6.8, -18), "", "ffe45c", "3a2a1e")
			mine[plr] = { i = i, f = f, n = 0, sign = s }
			plr:SetAttribute("Plot", i)
			village(plr, false)
			return
		end
	end
	-- every plot is taken: use a neighbour's yellow circle until next time
	local i = rnd:NextInteger(1, D.PLOTS)
	mine[plr] = { i = i, guest = true }
	plr:SetAttribute("Plot", i)
	B.say(plr, "The valley is full, so you can share a neighbour's circle", "ffe45c")
end
---------------------------------------------------------------- treasure
local spots = {}
local treasure = Instance.new("Folder") treasure.Name = "Treasure" treasure.Parent = workspace
for i, q in ipairs(D.SPOT) do spots[i] = { at = (G * CFrame.new(q[2], q[3], q[4])).Position, kind = q[1], wait = q[5], back = 0 } end
local sack = {} -- player -> { list, weight }
local function room(plr) return 3 + 2 * B.level(plr, "bag") end
local function show(plr) local s = sack[plr] local w, v = 0, 0 for _, k in ipairs(s) do w += D.KIND[k].w v += D.KIND[k].v end plr:SetAttribute("Sack", w) plr:SetAttribute("Worth", v) plr:SetAttribute("Room", room(plr)) plr:SetAttribute("Things", #s) return w, v end
local dream = 0
local function bank(plr)
	local s = sack[plr]
	if #s == 0 then return end
	local v = 0
	for _, k in ipairs(s) do v += D.KIND[k].v B.count(plr, "take", 1) if k == "gem" then B.count(plr, "gem", 1) elseif k == "ruby" then B.count(plr, "ruby", 1) elseif k == "ring" or k == "crown" then B.count(plr, "top", 1) end end
	B.count(plr, "worth", v)
	local n = #s
	v = B.earn(plr, v * (1 + 0.15 * B.level(plr, "sell")) * (os.clock() < dream and 2 or 1))
	B.add(plr, "Treasures", n)
	sack[plr] = {}
	show(plr)
	B.tell(plr, "home", v, n)
	task.defer(village, plr, true)
end
---------------------------------------------------------------- noise, snoring and waking up
local noise, state, clock, snore, snoring = 0, "sleep", 0, 8, false
local function near(p) local q = G:PointToObjectSpace(p) return math.abs(q.X) < 150 and math.abs(q.Z) < 66 end
local function hidden(p) local q = G:PointToObjectSpace(p) for _, h in ipairs(D.HIDE) do if (q.X - h[1]) ^ 2 + (q.Z - h[2]) ^ 2 < h[3] ^ 2 and q.Y < 12 then return true end end return false end
local function loud(n, plr, why) if state ~= "sleep" or snoring then return end noise += n if why then B.tell(plr, "noise", why) end end
local function pace(plr) local _, h = B.body(plr) if h then local s = plr:GetAttribute("Sneak") h.WalkSpeed = s and 9 + B.level(plr, "legs") * 0.25 or 19 + B.level(plr, "legs") * 0.8 h.UseJumpPower = true h.JumpPower = s and 0 or 46 end end
function B.on.sneak(plr, p, on) plr:SetAttribute("Sneak", on == true or nil) pace(plr) end
function B.on.sing(plr, p)
	local t = os.clock()
	if t < (p.sing or 0) then return end
	p.sing = t + 40 - 3 * B.level(plr, "lull")
	if state == "sleep" then noise = math.max(0, noise - 45) end
	local r = B.body(plr)
	if r then B.all("song", r.Position) end
end
local function caught(plr)
	local s = sack[plr]
	local _, v = show(plr)
	local keep = math.floor(v * 0.12 * B.level(plr, "hold"))
	if keep > 0 then keep = B.earn(plr, keep) end
	sack[plr] = {}
	show(plr)
	B.tell(plr, "caught", #s, keep)
	local r = B.body(plr)
	if r then r.CFrame = CFrame.new(rnd:NextInteger(-8, 8), 60, 20) r.AssemblyLinearVelocity = Vector3.new(0, -10, 0) end
end
local function wake()
	state = "warn"
	workspace:SetAttribute("State", state)
	B.all("wake", 4.5)
	task.wait(4.5)
	state = "awake"
	workspace:SetAttribute("State", state)
	eyes(true)
	B.all("awake", 7)
	local e, safe = os.clock() + 7, {}
	while os.clock() < e do
		for plr in pairs(B.people) do local r = B.body(plr) if r and near(r.Position) then if hidden(r.Position) then safe[plr] = true else caught(plr) safe[plr] = nil end end end
		task.wait(0.2)
	end
	for plr in pairs(safe) do if plr.Parent then B.count(plr, "hide", 1) B.coins(plr, 15) B.say(plr, "He didn't see you! +15", "8dff7a") end end
	eyes(false)
	noise, state, snore, snoring = 0, "sleep", 6, false
	workspace:SetAttribute("State", state)
	B.all("asleep")
end
table.insert(B.ready, function(plr) sack[plr] = {} show(plr) settle(plr) pace(plr) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid", 5) task.wait(0.2) if sack[plr] then sack[plr] = {} show(plr) end pace(plr) end) end)
table.insert(B.gone, function(plr) local m = mine[plr] if m then if not m.guest then plots[m.i] = nil m.f:Destroy() end mine[plr] = nil end sack[plr] = nil end)
B.bought = function(plr, id) pace(plr) show(plr) end
workspace:SetAttribute("State", state)
B.start(D.CFG)
task.spawn(function() while true do task.wait(210) dream = os.clock() + 40 B.all("dream", 40) end end)
local was, air = {}, {}
while true do
	local dt = task.wait(0.1)
	local t = os.clock()
	for _, s in ipairs(spots) do
		if not s.m and t > s.back then s.m = Kit.static(D.KIND[s.kind].m, CFrame.new(s.at), 1, treasure, false) s.m.Name = s.kind s.m:SetAttribute("At", s.at) end
	end
	if state == "sleep" then
		snore -= dt
		if snore <= 0 then snoring = not snoring snore = snoring and 5 or 9 + rnd:NextNumber() * 5 workspace:SetAttribute("Snore", snoring) end
		noise = math.max(0, noise - dt * 3.2)
	end
	for plr in pairs(B.people) do
		local r, h = B.body(plr)
		local s = sack[plr]
		if r and s then
			local p = r.Position
			if p.Y < -30 then r.CFrame = CFrame.new(0, 5, 20) end
			local w = plr:GetAttribute("Sack") or 0
			if near(p) then
				local v = r.AssemblyLinearVelocity
				local soft = 1 / (1 + 0.12 * B.level(plr, "soft"))
				local on = G:PointToObjectSpace(p).Y > 9
				if v.Magnitude > 11 and not plr:GetAttribute("Sneak") then loud((on and 8.5 or 3.4) * soft * (1 + w * 0.03) * dt) end
				local fly = h.FloorMaterial == Enum.Material.Air
				if air[plr] and not fly and air[plr] - p.Y > 3 then loud(math.min(26, (air[plr] - p.Y) * 1.5) * soft * (on and 1 or 0.5), plr) end
				if fly then air[plr] = math.max(air[plr] or p.Y, p.Y) else air[plr] = nil end
				for i, q in ipairs(D.LOUD) do if ((G * CFrame.new(q[1], q[2], q[3])).Position - p).Magnitude < 4.6 and v.Magnitude > 1 then local key = plr.UserId .. ":" .. i if t > (was[key] or 0) then was[key] = t + 4 B.all("squeak", (G * CFrame.new(q[1], q[2], q[3])).Position, q[4]) loud(17 * soft, plr, q[4]) end end end
				for _, q in ipairs(spots) do
					if q.m and (q.at + Vector3.new(0, 1.5, 0) - p).Magnitude < 6 then
						local k = D.KIND[q.kind]
						if w + k.w <= room(plr) then
							table.insert(s, q.kind)
							q.m:Destroy() q.m = nil
							q.back = t + q.wait
							w = show(plr)
							B.tell(plr, "got", q.at, k.n, k.v)
						elseif t > (was[plr] or 0) then was[plr] = t + 3 B.say(plr, "Your sack is too full. Take it home!", "ffb52e") end
					end
				end
			else air[plr] = nil end
			local m = mine[plr]
			if m and #s > 0 and ((D.plot(m.i) * CFrame.new(0, 3, -14)).Position - p).Magnitude < 9.5 then bank(plr) end
		end
	end
	workspace:SetAttribute("Noise", math.floor(math.min(100, noise)))
	if noise >= 100 and state == "sleep" then task.spawn(wake) end
end
