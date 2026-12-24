-- Giant Garden: the server grows the plants, sends the moles, makes the weather and weighs the harvest
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, V = Random.new(), workspace, Vector3.new
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid, to) return Kit.static(l, cf or CFrame.new(), 1, to or world, solid ~= false) end
---------------------------------------------------------------- the village
put({ { "b", 0, -1, 0, 560, 2, 420, "7fcf5f" }, { "b", 0, 0.05, 0, 470, 0.2, 26, "e8cf98" }, { "b", 0, 0.05, 0, 26, 0.2, 230, "e8cf98" }, { "c", 0, 0.12, 0, 46, 0.24, 46, "e8cf98" } })
for i = 1, 60 do -- hills and woods all around
	local a = i * 2.39996
	local d = 235 + i % 5 * 26
	local x, z = math.cos(a) * d * 1.15, math.sin(a) * d * 0.86
	if i % 4 == 0 then put({ { "s", x, -10, z, 90, 56, 80, i % 8 == 0 and "6fc050" or "8fd86a" } }, nil, false) else put({ { "c", x, 4, z, 2.4, 12, 2.4, "8a5f38" }, { "s", x, 13, z, 13, 12, 13, i % 3 == 0 and "5fb84f" or "4fa545" }, { "s", x + 4, 10.6, z + 2, 9, 8, 9, "6fc85a" } }, nil, false) end
end
for i = 0, 3 do local a = i * math.pi / 2 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, V(520, 80, 2), CFrame.Angles(0, a, 0) * CFrame.new(0, 38, i % 2 == 0 and 170 or 236), world end
put({ { "c", 0, 1.6, 0, 16, 3, 16, "c9ccd8" }, { "c", 0, 3, 0, 14, 0.6, 14, "4bb3ff" }, { "c", 0, 5, 0, 2, 8, 2, "c9ccd8" }, { "s", 0, 10.4, 0, 8, 6, 8, "ff8a1f" }, { "s", 0, 10.4, 0, 8.1, 6.1, 2, "ff9f45" }, { "s", 0, 10.4, 0, 2, 6.1, 8.1, "ff9f45" }, { "c", 0, 14, 0, 1, 2.4, 1, "5f8f3a", 0, 0, 0.2 } }) -- the pumpkin fountain
do -- a windmill with real sails
	put({ { "c", 226, 14, -20, 20, 32, 20, "fff0d8" }, { "k", 226, 35, -20, 25, 12, 25, "e0503f" }, { "b", 216, 4, -20, 1, 8, 5, "8a5f38" }, { "c", -226, 10, 20, 26, 22, 26, "e0503f" }, { "s", -226, 21, 20, 26, 16, 26, "f4f4f8" }, { "b", -212.6, 5, 20, 1, 10, 8, "ffffff" } })
end
B.boardAt(world, CFrame.new(0, 0, 34) , "HEAVIEST VEGETABLES IN THE WORLD (KG)")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, V(30, 1, 10), CFrame.new(0, 0.6, 14), 0, world end
world.Parent = W
---------------------------------------------------------------- gardens
local gardens = {}
for h = 1, D.GARDENS do gardens[h] = { h = h, beds = {} } end
local function open(o) return o.plr and D.FIRST + B.level(o.plr, "beds") or 0 end
local function build(o)
	if o.model then o.model:Destroy() end
	local m = Instance.new("Folder") m.Name = "Garden" .. o.h
	local at, f = D.origin(o.h)
	local cf = CFrame.new(at) * CFrame.Angles(0, f == 1 and 0 or math.pi, 0) -- the gate is at +Z
	if not o.plr then
		put({ { "b", 0, 0.1, 0, 80, 0.3, 80, "a8d880" }, { "b", 0, 5, 36, 26, 8, 0.8, "a8704a", 0, 0, 0, "w" }, { "b", 10, 2, 35, 1, 6, 1, "6f452c" }, { "b", -10, 2, 35, 1, 6, 1, "6f452c" } }, cf, true, m)
		B.sign(m, V(24, 6, 0.4), cf * CFrame.new(0, 5, 36.8) * CFrame.Angles(0, math.pi, 0), "FREE GARDEN", "ffe45c", "4a2f1c")
		o.model = m m.Parent = world
		return
	end
	local q = D.CFG.looks[o.plr:GetAttribute("Look") or 1]
	local g = q.glow and "n" or nil
	put({ { "b", 0, 0.1, 0, 80, 0.3, 80, "8fd866" }, { "b", 0, 0.2, 20, 7, 0.3, 40, "e8cf98" } }, cf, true, m)
	for i = 0, 19 do local x = -38 + i * 4 for _, z in ipairs({ -40, 40 }) do if z < 0 or math.abs(x) > 6 then put({ { "b", x, 2, z, 1.6, 4, 0.5, q.c }, { "k", x, 4.6, z, 1.6, 1.2, 0.5, q.c } }, cf, false, m) end end for _, s in ipairs({ -40, 40 }) do put({ { "b", s, 2, x, 0.5, 4, 1.6, q.c }, { "k", s, 4.6, x, 0.5, 1.2, 1.6, q.c } }, cf, false, m) end end
	put({ { "b", 0, 2.6, -40, 80, 0.6, 0.7, q.c2, 0, 0, 0, g }, { "b", 40, 2.6, 0, 0.7, 0.6, 80, q.c2, 0, 0, 0, g }, { "b", -40, 2.6, 0, 0.7, 0.6, 80, q.c2, 0, 0, 0, g }, { "b", 23, 2.6, 40, 34, 0.6, 0.7, q.c2, 0, 0, 0, g }, { "b", -23, 2.6, 40, 34, 0.6, 0.7, q.c2, 0, 0, 0, g }, { "b", 6, 6, 40, 1.4, 12, 1.4, q.c }, { "b", -6, 6, 40, 1.4, 12, 1.4, q.c }, { "b", 0, 12.4, 40, 16, 1.2, 1.8, q.c2, 0, 0, 0, g } }, cf, false, m)
	B.sign(m, V(18, 3.4, 0.4), cf * CFrame.new(0, 15, 40.6) * CFrame.Angles(0, math.pi, 0), o.plr.DisplayName .. "'s garden", "ffffff", "3f7a3a")
	-- the scarecrow gets better with every level
	local l = B.level(o.plr, "crow")
	put({ { "c", 34, 4, 33, 0.7, 9, 0.7, "8a5f38" }, { "c", 34, 6.4, 33, 0.6, 9, 0.6, "8a5f38", 0, 0, 1.57 }, { "b", 34, 5.4, 33, 3, 3.6, 1.8, q.c2 }, { "b", 36.6, 6.4, 33, 2.6, 1.2, 1.2, q.c2 }, { "b", 31.4, 6.4, 33, 2.6, 1.2, 1.2, q.c2 }, { "s", 34, 9, 33, 3, 3, 3, l >= 5 and "ff8a1f" or "f0dca0" }, { "s", 34.6, 9.3, 34.4, 0.5, 0.6, 0.3, l >= 8 and "ff3f3f" or "14101c", 0, 0, 0, l >= 8 and "n" or nil }, { "s", 33.4, 9.3, 34.4, 0.5, 0.6, 0.3, l >= 8 and "ff3f3f" or "14101c", 0, 0, 0, l >= 8 and "n" or nil }, { "c", 34, 10.4, 33, 5, 0.4, 5, "c9a24a" }, { "c", 34, 11.2, 33, 3, 1.6, 3, "c9a24a" } }, cf, false, m)
	for i = 1, D.BEDS do
		local p = D.bed(o.h, i)
		if i <= open(o) then put({ { "b", p.X, 0.5, p.Z, 15, 0.8, 15, "6f452c" }, { "b", p.X, 0.9, p.Z, 13.4, 0.5, 13.4, "5a3a26" }, { "b", p.X, 1.2, p.Z - 4, 12, 0.3, 1.4, "6b4630" }, { "b", p.X, 1.2, p.Z, 12, 0.3, 1.4, "6b4630" }, { "b", p.X, 1.2, p.Z + 4, 12, 0.3, 1.4, "6b4630" } }, nil, false, m)
		else put({ { "b", p.X, 0.3, p.Z, 14, 0.2, 14, "7fc05a" }, { "b", p.X, 2.2, p.Z, 0.6, 4, 0.6, "8a5f38" } }, nil, false, m) B.sign(m, V(6, 2, 0.3), CFrame.new(p + V(0, 4, 0)) * CFrame.Angles(0, f == 1 and math.pi or 0, 0), "MORE SOIL", "ffe45c", "4a2f1c") end
	end
	o.model = m m.Parent = world
end
local function mine(plr) for _, o in ipairs(gardens) do if o.plr == plr then return o end end end
local function keep(o) -- the garden is written into the save, so it waits for you
	local p = B.people[o.plr]
	if not p then return end
	local st = p.s.st
	for i = 1, D.BEDS do local b = o.beds[i] st["c" .. i], st["g" .. i], st["m" .. i] = b and b.k or 0, b and math.floor(b.g * 1000) or 0, b and b.w or 0 end
	st.T = os.time()
end
local function home(plr) local o = mine(plr) local r, h = B.body(plr) if r then h.WalkSpeed = 24 if o then local at, f = D.origin(o.h) r.CFrame = CFrame.new(at + V(0, 4, 34 * f)) * CFrame.Angles(0, f == 1 and 0 or math.pi, 0) end end end
table.insert(B.ready, function(plr, p)
	for _, h in ipairs({ 2, 3, 6, 7, 1, 4, 5, 8 }) do
		local o = gardens[h]
		if not o.plr then
			o.plr, o.beds = plr, {}
			local st = p.s.st
			local away = math.clamp(os.time() - (st.T or os.time()), 0, 864000)
			local grown = 0
			for i = 1, open(o) do local k = st["c" .. i] or 0 if D.CROPS[k] then
				local g = (st["g" .. i] or 0) / 1000
				if g < D.AWAY then g = math.min(D.AWAY, g + away / D.CROPS[k].t * (1 + 0.07 * B.level(plr, "grow"))) end
				o.beds[i] = { k = k, g = g, w = D.WILD[st["m" .. i]] and st["m" .. i] or 1, water = 0, pull = 0 } grown += 1
			end end
			build(o)
			plr:SetAttribute("Garden", h)
			if away > 120 and grown > 0 then task.delay(4, B.tell, plr, "away", grown) end
			break
		end
	end
	if not mine(plr) then B.say(plr, "All gardens are taken. Help your friends with their moles!", "ffe45c") end
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.2) home(plr) end)
	home(plr)
end)
table.insert(B.gone, function(plr) local o = mine(plr) if o then keep(o) o.plr = nil o.beds = {} build(o) end end)
B.dressed = function(plr) local o = mine(plr) if o then build(o) end end
B.bought = function(plr, id) local o = mine(plr) if not o then return end if id == "star" then o.beds = {} end if id == "beds" or id == "crow" or id == "star" then build(o) end end
---------------------------------------------------------------- work
local sky, skyTill, skyNext = 0, 0, os.clock() + 50
local function near(plr, h, i, d) local r = B.body(plr) return r and ((r.Position - D.bed(h, i)) * V(1, 0, 1)).Magnitude < (d or 13) end
local function num(v) return type(v) == "number" and v == math.floor(v) end
function B.on.plant(plr, p, i, k)
	local o = mine(plr)
	local q = num(k) and D.CROPS[k]
	if not o or not q or not num(i) or i < 1 or i > open(o) or o.beds[i] or p.s.coins < q.cost or not near(plr, o.h, i) then return end
	B.coins(plr, -q.cost)
	o.beds[i] = { k = k, g = 0, w = 1, water = 0, pull = 0 }
	B.count(plr, "plant") B.all("planted", o.h, i)
end
function B.on.pull(plr, p, i)
	local o = mine(plr)
	local b = o and num(i) and o.beds[i]
	local t = os.clock()
	if not b or b.g < 1 or not near(plr, o.h, i) or t < (p.tugAt or 0) then return end
	p.tugAt = t + 0.06
	b.pull += 1 b.tug = t
	local need = math.max(2, math.ceil((3 + b.g * 2.2) * 0.93 ^ B.level(plr, "arm")))
	B.all("tug", o.h, i, b.pull / need)
	if b.pull < need then return end
	o.beds[i] = nil
	local kg = D.kilos(b.k, b.g) * rnd:NextNumber(0.94, 1.08)
	local n = B.earn(plr, D.worth(b.k, b.g, b.w) * (1 + 0.1 * B.level(plr, "pay")))
	B.add(plr, "Pulled", 1) B.count(plr, "pull") B.count(plr, "kilo", math.max(1, math.floor(kg))) if b.g >= 3 then B.count(plr, "giant") end if b.w > 1 then B.count(plr, "wild") end
	local rec = B.best(plr, "Heaviest", math.floor(kg))
	B.all("out", o.h, i, b.k, b.w, b.g, plr.UserId)
	B.tell(plr, "sold", b.k, b.w, b.g, kg, n, rec)
	if W:GetAttribute("Contest") and kg > (W:GetAttribute("BestKg") or 0) then W:SetAttribute("BestKg", kg) W:SetAttribute("BestWho", plr.DisplayName) W:SetAttribute("BestId", plr.UserId) end
	if b.g >= 5 or b.w >= 3 then for x in pairs(B.people) do if x ~= plr then B.say(x, ("%s pulled out a %.0f kg %s%s!"):format(plr.DisplayName, kg, D.WILD[b.w].n, D.CROPS[b.k].n), "ffd23f") end end end
end
function B.on.bonk(plr, p, h, i) -- anybody may chase a mole away
	local o = num(h) and gardens[h]
	local b = o and num(i) and o.beds[i]
	if not b or not b.mole or not near(plr, h, i, 15) then return end
	b.mole = nil b.calm = os.clock() + 25
	B.count(plr, "mole") local n = B.earn(plr, 10 + D.CROPS[b.k].pay * 0.04)
	B.all("bonked", h, i, plr.UserId, n)
end
task.spawn(function()
	local last, tick = os.clock(), 0
	while true do
		task.wait(0.2)
		local t = os.clock()
		local dt = math.min(1, t - last)
		last = t
		if t > skyNext then
			sky = rnd:NextNumber() < 0.4 and 1 or rnd:NextNumber() < 0.5 and 2 or rnd:NextNumber() < 0.65 and 3 or 4
			skyTill, skyNext = t + 32, t + rnd:NextInteger(95, 130)
			W:SetAttribute("Sky", sky) W:SetAttribute("SkyEnds", W:GetServerTimeNow() + 32) B.all("sky", sky)
		elseif sky > 0 and t > skyTill then sky = 0 W:SetAttribute("Sky", 0) end
		local S = D.SKY[sky]
		for _, o in ipairs(gardens) do
			local plr = o.plr
			if plr and B.people[plr] then
				local speed = (1 + 0.07 * B.level(plr, "grow")) * (S and S.grow or 1)
				for i, b in pairs(o.beds) do
					local q = D.CROPS[b.k]
					local r = B.body(plr)
					if t > b.water and r and ((r.Position - D.bed(o.h, i)) * V(1, 0, 1)).Magnitude < 9.5 and b.g < D.MAX then b.water = t + D.WATER * (1 + 0.1 * B.level(plr, "can")) B.count(plr, "water") B.all("water", o.h, i, plr.UserId) end
					if not b.mole then b.g = math.min(D.MAX, b.g + dt / q.t * speed * (t < b.water and 2 or 1) * (b.g > 1 and 0.6 or 1)) end
					if b.pull > 0 and t > (b.tug or 0) + 2 then b.pull = 0 end
					if S and S.wild and b.w < S.wild and rnd:NextNumber() < dt * 0.006 * (1 + 0.15 * B.level(plr, "luck")) then b.w = S.wild B.all("turned", o.h, i, b.w) end
					if b.g > 1.4 and not b.mole and t > (b.calm or 0) and rnd:NextNumber() < dt * 0.011 * math.min(3, b.g) * 0.88 ^ B.level(plr, "crow") then b.mole = t + D.CHEW B.all("mole", o.h, i) end
					if b.mole and t > b.mole then b.mole = nil b.calm = t + 15 b.g = math.max(1, b.g * 0.5) B.all("chewed", o.h, i) end
				end
			end
		end
		if t > tick then
			tick = t + 0.5
			local l = {}
			for h, o in ipairs(gardens) do for i, b in pairs(o.beds) do table.insert(l, h * 10 + i) table.insert(l, b.k) table.insert(l, math.floor(b.g * 1000)) table.insert(l, (t < b.water and 1 or 0) + (b.mole and 2 or 0) + b.w * 4) end if o.plr then keep(o) end end
			B.all("beds", l)
		end
	end
end)
task.spawn(function() -- the contest of giants
	while true do
		task.wait(170)
		W:SetAttribute("BestKg", 0) W:SetAttribute("BestWho", "") W:SetAttribute("BestId", 0) W:SetAttribute("Contest", W:GetServerTimeNow() + 90)
		B.all("contest", true)
		task.wait(90)
		W:SetAttribute("Contest", nil)
		local id, kg = W:GetAttribute("BestId"), W:GetAttribute("BestKg")
		local plr = id ~= 0 and Players:GetPlayerByUserId(id)
		local n = 0
		if plr and B.people[plr] then n = B.earn(plr, 150 + (B.stat(plr, "Earned") ^ 0.75) * 0.6) end
		B.all("contest", false, W:GetAttribute("BestWho"), kg, n)
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestCoins"):Connect(function() for p in pairs(B.people) do B.coins(p, W:GetAttribute("TestCoins")) end end) W:GetAttributeChangedSignal("TestGrow"):Connect(function() for _, o in ipairs(gardens) do for _, b in pairs(o.beds) do b.g = W:GetAttribute("TestGrow") end end end) end -- for testing in Studio only
B.start(D.CFG)
