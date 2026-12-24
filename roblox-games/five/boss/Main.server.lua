-- Boss for a Day: the village, a lair for every boss, waves of heroes and every hit
local RS, Run, Physics = game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("PhysicsService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, hex, R = Random.new(), Kit.hex, D.R
pcall(function() Physics:RegisterCollisionGroup("Hero") Physics:CollisionGroupSetCollidable("Hero", "Hero", false) end)
local function pick(l) return l[rnd:NextInteger(1, #l)] end
local function flat(v) return Vector3.new(v.X, 0, v.Z) end
---------------------------------------------------------------- the village under the boss's hill
local town = Instance.new("Folder")
town.Name = "Village"
local PAD = Vector3.new(0, 0.4, -26)
do
	local L = { { "c", 0, -3, 0, 170, 6, 170, "5fae4a", 0, 0, 0, "g" }, { "c", 0, -10, 0, 150, 9, 150, "6b4a33" }, { "c", 0, 0.1, 0, 46, 0.3, 46, "d9c19a", 0, 0, 0, "o" }, { "b", 0, 0.12, -30, 12, 0.3, 40, "d9c19a", 0, 0, 0, "o" }, { "c", PAD.X, 0.3, PAD.Z, 17, 0.4, 17, "ff3b3b", 0, 0, 0, "n" }, { "c", PAD.X, 0.42, PAD.Z, 14, 0.4, 14, "4a1420" },
		{ "b", -13, 8, -40, 5, 16, 5, "4a3f5c", 0, 0, 0, "r" }, { "b", 13, 8, -40, 5, 16, 5, "4a3f5c", 0, 0, 0, "r" }, { "b", 0, 18, -40, 34, 6, 6, "4a3f5c", 0, 0, 0, "r" }, { "k", -13, 24, -40, 6, 7, 6, "d8302c" }, { "k", 13, 24, -40, 6, 7, 6, "d8302c" }, { "b", 0, 8, -39, 21, 16, 1, "1a1020" } }
	for i = 0, 6 do local a = -1.2 + i * 0.4 + math.pi local x, z = math.sin(a) * -54, math.cos(a) * -54 local c = ({ "ffe0b8", "ffd0c0", "d8e8ff" })[i % 3 + 1] local r = ({ "c9504a", "4b6fd6", "3f8f5a" })[i % 3 + 1] for _, q in ipairs({ { "b", x, 5, z, 13, 10, 11, c, 0, a }, { "k", x, 14, z, 17, 9, 15, r, 0, a }, { "b", x * 0.9, 3, z * 0.9, 3, 6, 1, "7a4a2c", 0, a, 0, "w" } }) do table.insert(L, q) end end
	for i = 0, 11 do local a = i / 12 * 6.283 + 0.26 local x, z, k = math.sin(a) * 74, math.cos(a) * 74, 1.1 + i % 3 * 0.3 for _, q in ipairs({ { "c", x, 3 * k, z, 1.6 * k, 6 * k, 1.6 * k, "7a5236", 0, 0, 0, "w" }, { "k", x, 8 * k, z, 10 * k, 9 * k, 10 * k, "2f7f4a" }, { "k", x, 13 * k, z, 7 * k, 7 * k, 7 * k, "3f9f5a" } }) do table.insert(L, q) end end
	Kit.static(L, CFrame.new(), 1, town, true)
	B.sign(town, Vector3.new(30, 5, 0.6), CFrame.new(0, 18, -36.6) * CFrame.Angles(0, math.pi, 0), "BOSS FOR A DAY", "ffd23f", "8a1f2a")
	B.sign(town, Vector3.new(18, 3, 0.4), CFrame.new(0, 11, -36.8) * CFrame.Angles(0, math.pi, 0), "BECOME THE BOSS", "ff6f6f", "1a1020")
	B.boardAt(town, CFrame.new(0, 1, 44), "HIGHEST WAVE")
	-- one of every hero, posing
	for i, h in ipairs(D.HERO) do local a = math.pi + (i <= 4 and -0.62 - (i - 1) * 0.33 or 0.62 + (i - 5) * 0.33) local cf = CFrame.lookAt(Vector3.new(math.sin(a) * 27, 3.2, math.cos(a) * 27), Vector3.new(0, 3.2, 0)) Kit.static({ { "c", 0, -2.9, 0, 5, 1, 5, "8d99a8", 0, 0, 0, "o" } }, cf, 1, town, true) Kit.static(D.look(h), cf * CFrame.new(0, 0.6, 0), h.big and 1.3 or 1, town, false) B.sign(town, Vector3.new(6, 1.4, 0.3), cf * CFrame.new(0, 6.4, 0), h.n, "ffffff") end
	for i = 0, 19 do local a = i / 20 * 6.283 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(28, 50, 2), CFrame.Angles(0, a, 0) * CFrame.new(0, 24, 83), town end
	local s = Instance.new("SpawnLocation")
	s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration = true, Vector3.new(18, 1, 10), CFrame.new(0, 0.6, 8), 1, false, true, 0
	s.Parent = town
end
town.Parent = workspace
---------------------------------------------------------------- lairs
local lairs = {}
for i = 1, D.LAIRS do lairs[i] = { i = i, O = CFrame.new((i - 5.5) * D.GAP, 300, -900) } end
local function dress(L, t) -- build the lair in the colours of this part of the run
	if L.room then L.room:Destroy() end
	local f, l = Instance.new("Folder"), {}
	f.Name = "Lair" .. L.i
	local function add(...) for _, q in ipairs({ ... }) do table.insert(l, q) end end
	add({ "c", 0, -2, 0, R * 2 + 8, 4, R * 2 + 8, t.floor, 0, 0, 0, "o" }, { "c", 0, 0.08, 0, R * 1.2, 0.2, R * 1.2, t.ring, 0, 0, 0, "o" }, { "c", 0, 0.14, 0, R * 0.5, 0.2, R * 0.5, t.floor, 0, 0, 0, "o" })
	for i = 0, 23 do
		local a = i / 24 * 6.283
		local gate = i % 6 == 0
		local x, z = math.sin(a) * (R + 4), math.cos(a) * (R + 4)
		if gate then add({ "b", x, 20, z, 19, 10, 6, t.wall, 0, a, 0, "r" }, { "b", x * 1.06, 8, z * 1.06, 17, 16, 1, "120c1a", 0, a })
		else add({ "b", x, 12, z, 18.6, 24 + i % 3 * 4, 6, t.wall, 0, a, 0, "r" }) end
		if i % 6 == 3 then local bx, bz = math.sin(a) * (R - 3), math.cos(a) * (R - 3) add({ "c", bx, 3, bz, 2.4, 6, 2.4, "3a4252", 0, 0, 0, "m" }, { "s", bx, 7.4, bz, 3.4, 4.4, 3.4, t.glow, 0, 0, 0, "n" }) end
		if i % 6 == 1 or i % 6 == 5 then add({ "b", math.sin(a) * (R + 0.6), 14, math.cos(a) * (R + 0.6), 6, 14, 0.4, "8a1f2a", 0, a, 0, "f" }, { "s", math.sin(a) * (R + 0.2), 15, math.cos(a) * (R + 0.2), 3, 3, 0.6, "ffd23f", 0, a }) end
	end
	-- the throne
	add({ "c", 0, 0.8, -R * 0.72, 22, 1.6, 22, t.wall, 0, 0, 0, "o" }, { "b", 0, 5, -R * 0.78, 9, 7, 6, "8a1f2a", 0, 0, 0, "f" }, { "b", 0, 12, -R * 0.83, 10, 20, 2, "ffc21f", 0, 0, 0, "m" }, { "k", -4, 24, -R * 0.83, 2, 5, 2, "ffc21f" }, { "k", 4, 24, -R * 0.83, 2, 5, 2, "ffc21f" }, { "s", 0, 23, -R * 0.83, 4, 4, 3, "f3ead8" })
	Kit.static(l, L.O, 1, f, true)
	for i = 0, 3 do local a = i * 1.571 + 0.785 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanCollide, p.CanQuery, p.Size, p.CFrame = true, 1, false, false, Vector3.one, L.O * CFrame.new(math.sin(a) * (R - 12), 14, math.cos(a) * (R - 12)) local g = Instance.new("PointLight") g.Range, g.Brightness, g.Color, g.Parent = 58, 1.05, hex(t.light), p p.Parent = f end
	for i = 0, 15 do local a = i / 16 * 6.283 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.CollisionGroup, p.Parent = true, 1, false, Vector3.new(30, 60, 2), L.O * CFrame.Angles(0, a, 0) * CFrame.new(0, 28, R + 1.6), "Default", f p.Name = "Edge" p.CanCollide = false p:SetAttribute("Edge", true) end
	f.Parent = workspace
	L.room = f
end
---------------------------------------------------------------- the boss
local games = {} -- player -> run
local function tell(g, ...) B.tell(g.plr, ...) end
local function bar(g) g.plr:SetAttribute("HP", math.max(0, math.floor(g.hp))) g.plr:SetAttribute("Max", g.max) g.plr:SetAttribute("Wave", g.wave) g.plr:SetAttribute("Left", #g.heroes + g.coming) g.plr:SetAttribute("Loot", g.pay) end
local function horns(c, look, k)
	local old = c:FindFirstChild("BossWear") if old then old:Destroy() end
	local head, root = c:FindFirstChild("Head"), c:FindFirstChild("HumanoidRootPart")
	if not head or not root then return end
	local q = D.CFG.looks[look]
	local m = Instance.new("Model") m.Name = "BossWear" m.Parent = c
	Kit.stick({ { "k", 0.75, 1, 0, 0.6, 1.7, 0.6, q.c2, 0, 0, -0.45 }, { "k", -0.75, 1, 0, 0.6, 1.7, 0.6, q.c2, 0, 0, 0.45 }, { "c", 0, 0.62, 0, 1.5, 0.35, 1.5, q.c } }, head, CFrame.new(), k, m)
	Kit.stick({ { "s", 1.5, 1, 0, 1.5, 1.2, 1.5, q.c }, { "s", -1.5, 1, 0, 1.5, 1.2, 1.5, q.c }, { "k", 1.6, 1.8, 0, 0.5, 1, 0.5, q.c2 }, { "k", -1.6, 1.8, 0, 0.5, 1, 0.5, q.c2 }, { "b", 0, -0.4, 0.75, 2.6, 3.6, 0.15, q.c, 0.12 } }, root, CFrame.new(), k, m)
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = hex(q.c), 20, 1.4, root
end
local function out(plr) -- back to the village
	local g = games[plr]
	if g then g.over = true games[plr] = nil g.L.boss = nil if g.L.room then g.L.room:Destroy() g.L.room = nil end if g.stuff then g.stuff:Destroy() end end
	plr:SetAttribute("Boss", nil)
	if plr.Parent then plr:LoadCharacterAsync() end
end
local function finish(g)
	if g.over then return end
	g.over = true
	local plr = g.plr
	B.best(plr, "Best wave", g.wave)
	tell(g, "over", g.wave, g.kills, g.pay)
	task.delay(3.4, function() out(plr) end)
end
local function hurt(g, n, from)
	if g.over or os.clock() < g.safe then return end
	n *= 0.88 ^ (g.plan.hide or 0)
	g.hp -= n
	if from and (g.plan.thorns or 0) > 0 then from.hp -= 6 * g.plan.thorns end
	tell(g, "hurt", math.floor(n + 0.5))
	bar(g)
	if g.hp <= 0 then finish(g) end
end
local function gone(g, h, how) -- a hero is beaten
	if h.dead then return end
	h.dead = true
	g.kills += 1
	local pay = math.max(1, math.floor(h.t.pay * (1 + g.wave * 0.05) * (1 + 0.25 * (g.plan.greed or 0)) * (1 + 0.15 * B.level(g.plr, "greed"))))
	pay = B.earn(g.plr, pay)
	g.pay += pay
	if g.plan.blood then g.hp = math.min(g.max, g.hp + 3 * g.plan.blood) end
	B.add(g.plr, "Heroes", 1) B.count(g.plr, "hero", 1)
	if how == "fire" then B.count(g.plr, "fire", 1) end
	if h.t.id == "champion" then B.count(g.plr, "champ", 1) end
	tell(g, "ko", h.root.Position, pay, h.t.c, h.name, h.t.id == "champion")
	h.c:Destroy()
	table.remove(g.heroes, table.find(g.heroes, h))
	bar(g)
end
local function hit(g, h, n, push, how)
	if h.dead then return end
	n *= 1 + 0.1 * B.level(g.plr, "power")
	h.hp -= n
	h.bar.Size = UDim2.fromScale(math.clamp(h.hp / h.max, 0, 1), 1)
	tell(g, "dmg", h.root.Position, math.floor(n + 0.5))
	if h.hp <= 0 then gone(g, h, how) return end
	if push and push.Magnitude > 0.1 then h.root.AssemblyLinearVelocity = push * (h.t.big and 0.35 or 1) h.stun = os.clock() + (h.t.big and 0.25 or 0.7) end
end
local function hero(g, id)
	local t = D.BY[id]
	local gate = rnd:NextInteger(0, 3) * 1.5708
	local c = Instance.new("Model")
	local k = t.big or 1
	c.Name = "Hero"
	local r = Instance.new("Part")
	r.Name, r.Size, r.Transparency, r.CollisionGroup = "HumanoidRootPart", Vector3.new(2, 2, 1.4) * k, 1, "Hero"
	r.Parent = c
	local h = Instance.new("Humanoid")
	h.RigType, h.HipHeight, h.RequiresNeck, h.BreakJointsOnDeath, h.WalkSpeed, h.DisplayDistanceType = Enum.HumanoidRigType.R15, 2 * k, false, false, t.run * math.min(1.3, 1 + g.wave * 0.008), Enum.HumanoidDisplayDistanceType.None
	h.Parent = c
	Kit.stick(D.look(t), r, CFrame.new(0, 0, 0), k, c)
	local name = t.big and pick(D.CHAMPS) or pick(D.NAMES)
	local b = Instance.new("BillboardGui") b.Size, b.StudsOffset, b.MaxDistance = UDim2.fromScale(t.big and 9 or 4.4, t.big and 2.2 or 1.1), Vector3.new(0, 4.6 * k, 0), 130
	local w = Instance.new("TextLabel") w.Size, w.BackgroundTransparency, w.TextScaled, w.Font, w.TextColor3, w.TextStrokeTransparency, w.Text, w.Parent = UDim2.fromScale(1, 0.62), 1, true, Enum.Font.FredokaOne, Color3.new(1, 1, 1), 0.3, name, b
	local back = Instance.new("Frame") back.Position, back.Size, back.BackgroundColor3, back.BorderSizePixel, back.Parent = UDim2.fromScale(0.1, 0.68), UDim2.fromScale(0.8, 0.26), Color3.fromRGB(35, 26, 58), 0, b
	local fill = Instance.new("Frame") fill.Size, fill.BackgroundColor3, fill.BorderSizePixel, fill.Parent = UDim2.fromScale(1, 1), t.big and hex("ffd23f") or hex("ff5f6f"), 0, back
	b.Parent = r
	c.PrimaryPart = r
	r.CFrame = g.L.O * CFrame.Angles(0, gate, 0) * CFrame.new((rnd:NextNumber() - 0.5) * 11, 3.4 * k, R - 3) 
	c.Parent = g.stuff
	r:SetNetworkOwner(nil)
	local hp = t.hp * (1 + (g.wave - 1) * 0.13)
	table.insert(g.heroes, { c = c, root = r, hum = h, t = t, hp = hp, max = hp, bar = fill, next = os.clock() + 1 + rnd:NextNumber(), name = name, side = rnd:NextNumber() < 0.5 and -1 or 1 })
end
local function wave(g)
	g.wave += 1
	local n = g.wave
	local t = D.LAIR[(math.floor((n - 1) / 5)) % #D.LAIR + 1]
	if t ~= g.look then g.look = t dress(g.L, t) if n > 1 then tell(g, "place", t.n) end end
	local bag = {}
	for _, h in ipairs(D.HERO) do if h.from <= n then for _ = 1, h.id == "farmer" and math.max(1, h.many - n // 3) or h.many do table.insert(bag, h.id) end end end
	local list = {}
	for _ = 1, math.min(24, 3 + math.floor(n * 1.15)) do table.insert(list, pick(bag)) end
	if n % 5 == 0 then for _ = 1, 1 + n // 15 do table.insert(list, 1, "champion") end end
	g.coming = #list
	bar(g)
	tell(g, "wave", n, #list, n % 5 == 0)
	task.spawn(function() task.wait(1.6) for _, id in ipairs(list) do if g.over then return end while #g.heroes >= 16 do task.wait(0.3) if g.over then return end end hero(g, id) g.coming -= 1 bar(g) task.wait(math.max(0.25, 0.8 - n * 0.02)) end end)
	g.state = "fight"
end
local function trap(g) -- spikes that jump up when heroes come near
	local a, r = rnd:NextNumber() * 6.283, 18 + rnd:NextNumber() * (R - 34)
	local at = g.L.O * CFrame.new(math.sin(a) * r, 0, math.cos(a) * r)
	local l = { { "c", 0, 0.2, 0, 11, 0.3, 11, "3a4252", 0, 0, 0, "m" } }
	for i = 0, 8 do local b, q = i * 0.785, i == 8 and 0 or 3.6 table.insert(l, { "k", math.sin(b) * q, 1, math.cos(b) * q, 1.3, 2.2, 1.3, "c9ced8", 0, 0, 0, "m" }) end
	Kit.static(l, at, 1, g.stuff, false)
	table.insert(g.traps, { at = at.Position, next = 0 })
end
local function tower(g)
	local a = #g.towers * 2.399 + 0.6
	local at = g.L.O * CFrame.new(math.sin(a) * (R - 14), 0, math.cos(a) * (R - 14))
	Kit.static({ { "c", 0, 5, 0, 5, 10, 5, "5f586e", 0, 0, 0, "r" }, { "s", 0, 12, 0, 6, 5.4, 6, "f3ead8" }, { "s", 1.2, 12.4, -2.6, 1.6, 1.8, 1, "ff4a1f", 0, 0, 0, "n" }, { "s", -1.2, 12.4, -2.6, 1.6, 1.8, 1, "ff4a1f", 0, 0, 0, "n" }, { "b", 0, 9.8, -1.6, 2.6, 1, 1.6, "f3ead8" } }, at, 1, g.stuff, true)
	table.insert(g.towers, { at = at.Position + Vector3.new(0, 12, 0), next = 0 })
end
local function pet(g)
	local c, r, h = Instance.new("Model"), Instance.new("Part"), Instance.new("Humanoid")
	r.Name, r.Size, r.Transparency, r.CollisionGroup, r.Parent = "HumanoidRootPart", Vector3.new(2, 2, 1.4), 1, "Hero", c
	h.RigType, h.HipHeight, h.RequiresNeck, h.WalkSpeed, h.DisplayDistanceType, h.Parent = Enum.HumanoidRigType.R15, 2, false, 18, Enum.HumanoidDisplayDistanceType.None, c
	local W = "f3ead8"
	Kit.stick({ { "s", 0, 2, 0, 2, 2, 1.9, W }, { "s", 0.42, 2.1, -0.85, 0.5, 0.6, 0.3, "8dff7a", 0, 0, 0, "n" }, { "s", -0.42, 2.1, -0.85, 0.5, 0.6, 0.3, "8dff7a", 0, 0, 0, "n" }, { "b", 0, 0.1, 0, 0.4, 2, 0.4, W }, { "b", 0, 0.7, 0, 1.8, 0.3, 0.9, W }, { "b", 0, 0.1, 0, 1.6, 0.3, 0.8, W }, { "b", 0, -0.8, 0, 1.4, 0.5, 0.7, W }, { "b", 0.5, -2, 0, 0.35, 2, 0.35, W }, { "b", -0.5, -2, 0, 0.35, 2, 0.35, W }, { "b", 1.2, 0.3, -0.7, 0.35, 0.35, 1.8, W }, { "b", 1.2, 1.4, -1.8, 0.25, 3.4, 0.5, "9aa3b2", 0, 0, 0, "m" } }, r, CFrame.new(), 1, c)
	c.Name, c.PrimaryPart = "Pet", r
	r.CFrame = g.L.O * CFrame.new(rnd:NextInteger(-10, 10), 3.4, rnd:NextInteger(-10, 10))
	c.Parent = g.stuff
	r:SetNetworkOwner(nil)
	table.insert(g.pets, { root = r, hum = h, next = 0 })
end
local function take(g, id) -- an evil plan
	g.plan[id] = (g.plan[id] or 0) + 1
	if id == "heal" then g.hp = math.min(g.max, g.hp + g.max * 0.5) elseif id == "spikes" then trap(g) trap(g) elseif id == "tower" then tower(g) elseif id == "pet" then pet(g) end
	bar(g)
end
local function offer(g)
	local all, o = table.clone(D.PLAN), {}
	for i = 1, 3 do o[i] = table.remove(all, rnd:NextInteger(1, #all)) end
	if g.hp > g.max * 0.8 then for i, q in ipairs(o) do if q.id == "heal" then o[i] = table.remove(all, 1) end end end
	g.offer, g.state, g.till = {}, "plan", os.clock() + 15
	for i, q in ipairs(o) do g.offer[i] = q.id end
	tell(g, "plans", g.offer, g.wave)
end
function B.on.plan(plr, p, i)
	local g = games[plr]
	if not g or g.state ~= "plan" or type(i) ~= "number" or not g.offer[i] then return end
	take(g, g.offer[i])
	B.count(plr, "plan", 1)
	g.offer = nil
	if g.bonus > 0 then g.bonus -= 1 offer(g) else wave(g) end
end
local function begin(plr)
	local L
	for _, l in ipairs(lairs) do if not l.boss then L = l break end end
	if not L then B.say(plr, "Every lair is full. Try again in a moment!") return end
	local r, h, c = B.body(plr)
	if not r then return end
	L.boss = plr
	local max = 200 + 30 * B.level(plr, "hp")
	local g = { plr = plr, L = L, hp = max, max = max, wave = 0, heroes = {}, coming = 0, kills = 0, pay = 0, plan = {}, traps = {}, towers = {}, pets = {}, cd = {}, safe = 0, bonus = B.level(plr, "start"), stuff = Instance.new("Folder") }
	games[plr] = g
	g.look = D.LAIR[1]
	dress(L, g.look)
	g.stuff.Name = "Stuff" .. L.i
	g.stuff.Parent = workspace
	pcall(function() c:ScaleTo(1.9) end)
	horns(c, B.people[plr].s.look, 1.9)
	h.WalkSpeed, h.UseJumpPower, h.JumpPower = 20 + B.level(plr, "speed") * 0.8, true, 55
	r.CFrame = L.O * CFrame.new(0, 8, -R * 0.4) * CFrame.Angles(0, math.pi, 0)
	plr:SetAttribute("Boss", L.i)
	bar(g)
	tell(g, "begin", L.i)
	if g.bonus > 0 then g.bonus -= 1 offer(g) else task.delay(2, function() if not g.over then wave(g) end end) end
end
local function scale(g) return 0.88 ^ (g.plan.quick or 0) end
local function ready(g, k, t) if g.over or os.clock() < (g.cd[k] or 0) then return false end g.cd[k] = os.clock() + t * scale(g) * 0.92 return true end
function B.on.smash(plr)
	local g, r = games[plr], B.body(plr)
	if not g or not r or not ready(g, "smash", 0.9) then return end
	local reach = 13 + 2.5 * (g.plan.wide or 0)
	local at = r.Position + r.CFrame.LookVector * 5
	tell(g, "boom", at, reach)
	for _, h in ipairs(table.clone(g.heroes)) do local d = flat(h.root.Position - at) if d.Magnitude < reach then hit(g, h, 15 * (1 + 0.3 * (g.plan.smash or 0)), (d.Magnitude > 0.2 and d.Unit or Vector3.xAxis) * 34 + Vector3.new(0, 26, 0), "smash") end end
end
function B.on.fire(plr)
	local g, r = games[plr], B.body(plr)
	if not g or not r or not ready(g, "fire", 5) then return end
	local at, look = r.Position, flat(r.CFrame.LookVector).Unit
	tell(g, "flame", at, look)
	for _ = 1, 3 do for _, h in ipairs(table.clone(g.heroes)) do local d = flat(h.root.Position - at) if d.Magnitude < 42 and (d.Magnitude < 5 or d.Unit:Dot(look) > 0.72) then hit(g, h, 11 * (1 + 0.4 * (g.plan.fire or 0)), nil, "fire") end end task.wait(0.22) if g.over then return end end
end
function B.on.charge(plr)
	local g, r = games[plr], B.body(plr)
	if not g or not r or not ready(g, "charge", 6) then return end
	g.safe = os.clock() + 0.7
	local done = {}
	local e = os.clock() + 0.6
	while os.clock() < e and not g.over and r.Parent do for _, h in ipairs(table.clone(g.heroes)) do local d = flat(h.root.Position - r.Position) if not done[h] and d.Magnitude < 9 then done[h] = true hit(g, h, 22 * (1 + 0.15 * (g.plan.smash or 0)), (d.Magnitude > 0.2 and d.Unit or Vector3.xAxis) * 52 + Vector3.new(0, 34, 0), "charge") end end task.wait() end
end
function B.on.roar(plr)
	local g, r = games[plr], B.body(plr)
	if not g or not r or not ready(g, "roar", 14) then return end
	tell(g, "roar", r.Position)
	for _, h in ipairs(g.heroes) do if (h.root.Position - r.Position).Magnitude < 60 then h.stun = os.clock() + 2.6 h.hum:MoveTo(h.root.Position) end end
end
function B.on.quit(plr) local g = games[plr] if g then finish(g) end end
---------------------------------------------------------------- everything that thinks
local function step(g)
	local now = os.clock()
	local r = B.body(g.plr)
	if not r then finish(g) return end
	if r.Position.Y < g.L.O.Y - 20 or flat(r.Position - g.L.O.Position).Magnitude > R + 6 then r.CFrame = g.L.O * CFrame.new(0, 8, 0) r.AssemblyLinearVelocity = Vector3.zero end
	for _, h in ipairs(table.clone(g.heroes)) do
		if h.hp <= 0 then gone(g, h) elseif not h.root.Parent then table.remove(g.heroes, table.find(g.heroes, h))
		else
			local d = r.Position - h.root.Position
			local f = flat(d)
			if h.root.Position.Y < g.L.O.Y - 12 or flat(h.root.Position - g.L.O.Position).Magnitude > R + 9 then h.root.CFrame = g.L.O * CFrame.new(rnd:NextInteger(-20, 20), 5, rnd:NextInteger(-20, 20)) end
			if not h.stun or now > h.stun then
				local t = h.t
				if t.heal then -- stay behind and heal friends
					h.hum:MoveTo(f.Magnitude < 30 and h.root.Position - f.Unit * 14 or h.root.Position + Vector3.new(math.sin(now + h.side), 0, math.cos(now)) * 6)
					if now > h.next then h.next = now + t.rate for _, o in ipairs(g.heroes) do if o ~= h and o.hp < o.max and (o.root.Position - h.root.Position).Magnitude < t.reach then o.hp = math.min(o.max, o.hp + t.heal * (1 + g.wave * 0.08)) o.bar.Size = UDim2.fromScale(o.hp / o.max, 1) tell(g, "heal", h.root.Position, o.root.Position) break end end end
				elseif f.Magnitude > t.reach + (t.reach < 12 and 2.4 or 0) then h.hum:MoveTo(r.Position)
				else
					if t.reach > 12 then h.hum:MoveTo(f.Magnitude < 18 and h.root.Position - f.Unit * 10 or h.root.Position + f.Unit:Cross(Vector3.yAxis) * h.side * 5) end
					h.root.CFrame = CFrame.lookAt(h.root.Position, h.root.Position + f)
					if now > h.next then
						h.next = now + t.rate * (0.9 + rnd:NextNumber() * 0.3)
						local dmg = t.dmg * (1 + (g.wave - 1) * 0.07)
						if t.boom then tell(g, "bang", h.root.Position) hurt(g, dmg) h.hp = 0
						elseif t.shot then -- it flies: step aside and it misses
							local aim, time = r.Position, f.Magnitude / (t.slow and 42 or 62)
							tell(g, "shot", h.root.Position + Vector3.new(0, 1, 0), aim, time, t.shot, t.slow == true)
							task.delay(time, function() local q = B.body(g.plr) if q and not g.over and flat(q.Position - aim).Magnitude < (t.slow and 8 or 5) then hurt(g, dmg) end end)
						else tell(g, "swing", h.root.Position) hurt(g, dmg, h) end
					end
				end
			end
		end
	end
	for _, t in ipairs(g.traps) do if now > t.next then local got = false for _, h in ipairs(table.clone(g.heroes)) do if flat(h.root.Position - t.at).Magnitude < 5.5 then got = true hit(g, h, 14 + g.wave, Vector3.new(0, 38, 0), "trap") end end if got then t.next = now + 2.2 tell(g, "spike", t.at) end end end
	for _, t in ipairs(g.towers) do if now > t.next and #g.heroes > 0 then t.next = now + 2 local h = pick(g.heroes) tell(g, "shot", t.at, h.root.Position, 0.45, "ff5a1f", false) task.delay(0.45, function() if h.root.Parent and not g.over then hit(g, h, 12 + g.wave * 1.2, nil, "tower") end end) end end
	for _, p in ipairs(g.pets) do
		if p.root.Parent then
			local best, bd
			for _, h in ipairs(g.heroes) do local q = (h.root.Position - p.root.Position).Magnitude if not bd or q < bd then best, bd = h, q end end
			if best then if bd > 5 then p.hum:MoveTo(best.root.Position) elseif now > p.next then p.next = now + 0.9 hit(g, best, 8 + g.wave * 0.8, nil, "pet") end else p.hum:MoveTo(r.Position + Vector3.new(8, 0, 8)) end
		end
	end
	if g.state == "fight" and g.coming == 0 and #g.heroes == 0 then
		B.count(g.plr, "wave", 1) if g.wave == 10 then B.count(g.plr, "ten", 1) end
		B.best(g.plr, "Best wave", g.wave)
		local pay = B.earn(g.plr, (8 + g.wave * 4) * (1 + 0.15 * B.level(g.plr, "greed")))
		g.pay += pay
		g.hp = math.min(g.max, g.hp + g.max * (0.12 + 0.03 * B.level(g.plr, "heal")))
		bar(g)
		tell(g, "clear", g.wave, pay)
		offer(g)
	elseif g.state == "plan" and now > g.till then take(g, g.offer[1]) g.offer = nil if g.bonus > 0 then g.bonus -= 1 offer(g) else wave(g) end end
end
table.insert(B.gone, function(plr) local g = games[plr] if g then g.over = true games[plr] = nil g.L.boss = nil if g.L.room then g.L.room:Destroy() g.L.room = nil end g.stuff:Destroy() end end)
table.insert(B.ready, function(plr) plr.CharacterAdded:Connect(function(c) local h = c:WaitForChild("Humanoid", 5) if h then h.WalkSpeed = 20 end local g = games[plr] if g then finish(g) end end) end)
B.start(D.CFG)
while true do
	task.wait(0.1)
	for plr in pairs(B.people) do if not games[plr] then local r = B.body(plr) if r and (r.Position - PAD).Magnitude < 8.5 then begin(plr) end end end
	for _, g in pairs(table.clone(games)) do if not g.over then local ok, why = pcall(step, g) if not ok then warn("lair: " .. tostring(why)) end end end
end
