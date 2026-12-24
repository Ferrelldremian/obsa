-- Kitchen Defence: the server walks the bugs, fires the machines and guards the cake
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, hex = Random.new(), workspace, Kit.hex
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- a giant kitchen table
local top = put({ { "b", 0, -3, 0, 220, 6, 170, "e6b980", 0, 0, 0, "w" } }):GetChildren()[1]
put({ { "b", 0, -5, 0, 226, 5, 176, "a86f40", 0, 0, 0, "w" }, { "b", 0, -80, 0, 900, 2, 900, "c9d4de" } })
for x = -4, 4 do for z = -4, 4 do if (x + z) % 2 == 0 then put({ { "b", x * 80, -78.9, z * 80, 80, 0.2, 80, "9fb4c4" } }, nil, false) end end end
put({ { "b", 95, -45, 70, 14, 74, 14, "a86f40" }, { "b", -95, -45, 70, 14, 74, 14, "a86f40" }, { "b", 95, -45, -70, 14, 74, 14, "a86f40" }, { "b", -95, -45, -70, 14, 74, 14, "a86f40" } }, nil, false)
put({ { "s", -102, 5, -50, 10, 16, 18, "3a2a20" }, { "c", -105, 4, -50, 24, 8, 24, "8a5a3c" }, { "b", -110, 14, -50, 8, 40, 90, "f2e2c4" }, { "s", -105.6, 6, -50, 3, 13, 14, "1a1210" } }, nil, false) -- the hole in the wall
for i = 0, 3 do local a = i * math.pi / 2 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(230, 60, 2), CFrame.Angles(0, a, 0) * CFrame.new(0, 28, i % 2 == 0 and 86 or 111), world end
-- big things on the table
put({ { "c", 92, 9, -66, 14, 20, 14, "4bb3ff" }, { "c", 92, 20, -66, 15, 2, 15, "ffffff" }, { "t", 100.5, 10, -66, 9, 11, 0, "4bb3ff" }, { "c", 92, 20.6, -66, 12, 1.4, 12, "6a3a20" } })
put({ { "s", 92, 7, 30, 15, 14, 15, "ff4b4b" }, { "c", 92, 15, 30, 0.9, 4, 0.9, "6f452c", 0, 0, 0.2 }, { "s", 94.6, 16, 30, 4.6, 0.8, 2.4, "5fc24a", 0, 0, 0.3 }, { "s", 98, 6.4, 46, 13, 12.6, 13, "8dd44a" }, { "c", 98, 14, 46, 0.8, 3.4, 0.8, "6f452c" } })
put({ { "c", -92, 12, 24, 12, 26, 12, "d8f0ff", 0, 0, 0, "l" }, { "c", -92, 9, 24, 10.6, 18, 10.6, "ffffff" }, { "c", -92, 26, 24, 12.6, 2, 12.6, "ff8ac4" } })
put({ { "c", 0, 0.4, 76, 1.8, 60, 1.8, "d9dde8", 0, 0, 1.57, "m" }, { "s", 36, 0.8, 76, 13, 1.6, 8, "d9dde8", 0, 0, 0, "m" }, { "b", -88, 2.4, -76, 26, 5, 14, "ffcf5a", 0, 0.2 }, { "s", -82, 5, -73.4, 3, 1.2, 3, "e0a83a" }, { "s", -92, 5, -77, 2.4, 1.2, 2.4, "e0a83a" } })
-- the cake
local cake = {}
do
	local h = D.HOME
	put({ { "c", h.X, 0.8, h.Z, 24, 1.6, 24, "ffffff" }, { "c", h.X, 1.7, h.Z, 21, 0.4, 21, "9fd8ff" } })
	for i = 0, D.CAKE - 1 do -- one piece of cake for every slice you still have
		local r, a = i < 12 and 7.2 or 3.4, i < 12 and i / 12 * math.pi * 2 or (i - 12) / 8 * math.pi * 2
		local y = i < 12 and 4 or 8.6
		local m = put({ { "b", 0, 0, 0, i < 12 and 4 or 2.9, 4.4, 5, "f7c98a" }, { "b", 0, 0.2, 0, i < 12 and 4.1 or 3, 0.8, 5.1, "ff6a8a" }, { "b", 0, 2.4, 0, i < 12 and 4.2 or 3, 0.7, 5.2, "fff0f6" }, { "s", 0, 3.3, 1.2, 1.5, 1.5, 1.5, i % 2 == 0 and "e8203f" or "ff9ad0" } }, CFrame.new(h.X, y, h.Z) * CFrame.Angles(0, a, 0) * CFrame.new(0, 0, r), false)
		cake[i + 1] = m
	end
end
B.boardAt(world, CFrame.new(20, 0, 84) , "BEST CHEFS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(20, 1, 8), CFrame.new(10, 0.6, 5) , 0, world end
local pads = {}
for i, at in ipairs(D.PADS) do
	local p = Instance.new("Part") p.Name, p.Shape, p.Anchored, p.CanQuery, p.Size, p.CFrame, p.Color, p.Material = "Pad" .. i, Enum.PartType.Cylinder, true, false, Vector3.new(0.7, 9, 9), CFrame.new(at + Vector3.new(0, 0.3, 0)) * CFrame.Angles(0, 0, math.pi / 2), hex("ffffff"), Enum.Material.SmoothPlastic
	p.Parent = world
	pads[i] = { part = p, at = at }
end
local function show(i) local p = pads[i] p.part:SetAttribute("T", p.kind and ("%d|%d|%d"):format(p.kind, p.lvl, p.owner and p.owner.UserId or 0) or "") end
local cloth, map = nil, 0
local function lay(m) -- the runner of cloth shows the way; the plates move to their new places
	map = m
	D.use(m)
	if cloth then cloth:Destroy() end
	cloth = Instance.new("Folder")
	local q = D.MAP
	top.Color = hex(q.table_)
	for i = 2, #D.WAY do
		local a, b = D.WAY[i - 1], D.WAY[i]
		local v = b - a
		local wide = math.abs(v.X) > 1
		Kit.static({ { "b", 0, 0.05, 0, wide and v.Magnitude + 11 or 11, 0.2, wide and 11 or v.Magnitude + 11, q.cloth }, { "b", 0, 0.16, 0, wide and v.Magnitude + 7.5 or 7.5, 0.1, wide and 7.5 or v.Magnitude + 7.5, q.light } }, CFrame.new((a + b) / 2 + Vector3.new(0, i % 2 * 0.01, 0)), 1, cloth, false)
	end
	for i, at in ipairs(D.PADS) do pads[i].at = at pads[i].part.CFrame = CFrame.new(at + Vector3.new(0, 0.3, 0)) * CFrame.Angles(0, 0, math.pi / 2) Kit.static({ { "c", at.X, 0.7, at.Z, 7, 0.2, 7, "7fd0e8" }, { "c", at.X, 0.75, at.Z, 5.6, 0.2, 5.6, "ffffff" } }, CFrame.new(), 1, cloth, false) end
	cloth.Parent = world
	W:SetAttribute("Map", m)
end
lay(1)
world.Parent = W
---------------------------------------------------------------- crumbs and the game so far
local bugs, nextId = {}, 0
local wave, slices, state, lostCake = 0, D.CAKE, "wait", false
local queue = {}
local function crowd() local n = 0 for _ in pairs(B.people) do n += 1 end return math.max(1, n) end
local function crumbs(plr, n) if B.people[plr] then plr:SetAttribute("Crumbs", math.max(0, math.floor((plr:GetAttribute("Crumbs") or 0) + n))) end end
local function info() W:SetAttribute("Wave", wave) W:SetAttribute("Cake", slices) W:SetAttribute("State", state) for i, m in ipairs(cake) do local on = i <= slices for _, p in ipairs(m:GetChildren()) do p.Transparency = on and 0 or 1 end end end
local function begin(plr) plr:SetAttribute("Crumbs", 120 + 20 * B.level(plr, "start")) end
table.insert(B.ready, function(plr)
	begin(plr)
	if wave > 1 then crumbs(plr, wave * 25) end
	local function hat(c)
		local head = c:WaitForChild("Head", 8)
		local h = c:WaitForChild("Humanoid", 8)
		if not head or not h then return end
		h.WalkSpeed = 27
		local old = c:FindFirstChild("ChefHat") if old then old:Destroy() end
		local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
		local f = Instance.new("Folder") f.Name = "ChefHat"
		local g = q.glow and "n" or nil
		Kit.stick({ { "c", 0, 0.75, 0, 1.5, 0.8, 1.5, q.c }, { "c", 0, 0.5, 0, 1.56, 0.25, 1.56, q.c2, 0, 0, 0, g }, { "s", 0, 1.5, 0, 1.9, 1.1, 1.9, q.c }, { "s", 0.55, 1.45, 0.3, 1.1, 1, 1.1, q.c }, { "s", -0.55, 1.45, 0.2, 1.1, 1, 1.1, q.c }, { "s", 0, 1.45, -0.5, 1.1, 1, 1.1, q.c } }, head, CFrame.new(), 1, f)
		f.Parent = c
	end
	plr.CharacterAdded:Connect(hat)
	plr:GetAttributeChangedSignal("Look"):Connect(function() if plr.Character then hat(plr.Character) end end)
	if plr.Character then hat(plr.Character) end
end)
table.insert(B.gone, function(plr) for i, p in ipairs(pads) do if p.owner == plr then p.owner = nil show(i) end end end) -- machines of players who left keep working
---------------------------------------------------------------- building
local function near(plr, i) local r = B.body(plr) return r and pads[i] and ((r.Position - pads[i].at) * Vector3.new(1, 0, 1)).Magnitude < 16 end
function B.on.build(plr, _, i, k)
	local p, t = pads[i], D.TOOLS[k]
	if not p or not t or p.kind or not near(plr, i) or state == "over" then return end
	local c = D.price(t, 1)
	if math.max(B.stat(plr, "Best"), wave) < t.at or (plr:GetAttribute("Crumbs") or 0) < c then return end
	crumbs(plr, -c)
	p.kind, p.lvl, p.owner, p.spent, p.ready = k, 1, plr, c, os.clock() + 0.4
	show(i) B.count(plr, "build") B.all("built", i)
end
function B.on.raise(plr, _, i)
	local p = pads[i]
	if not p or not p.kind or p.lvl >= 3 or not near(plr, i) or (p.owner and p.owner ~= plr) then return end
	local c = D.price(D.TOOLS[p.kind], p.lvl + 1)
	if (plr:GetAttribute("Crumbs") or 0) < c then return end
	crumbs(plr, -c)
	p.lvl += 1 p.spent += c p.owner = plr
	show(i) B.count(plr, "up") B.all("built", i)
end
function B.on.sell(plr, _, i)
	local p = pads[i]
	if not p or not p.kind or p.owner ~= plr or not near(plr, i) then return end
	crumbs(plr, p.spent * 0.7)
	p.kind, p.lvl, p.owner, p.spent = nil, nil, nil, nil
	show(i)
end
function B.on.go() if state == "wait" and wave > 0 or state == "wait" and W:GetAttribute("Ends") - W:GetServerTimeNow() > 3 then W:SetAttribute("Ends", W:GetServerTimeNow() + 1) end end
---------------------------------------------------------------- bugs
local function spawnBug(k, d, w)
	local q = D.BUGS[k]
	nextId = nextId % 60000 + 1
	local b = { id = nextId, k = k, q = q, d = d or 0, hp = q.hp * D.hp(w or wave) * (0.65 + 0.35 * crowd()), slow = 0, stop = 0, t = os.clock() + rnd:NextNumber(1, 3) }
	b.max = b.hp
	bugs[b.id] = b
	return b
end
local popped = {}
local function kill(b, plr, swat)
	if not bugs[b.id] then return end
	bugs[b.id] = nil
	table.insert(popped, b.id)
	local share = 1 / (0.55 + 0.45 * crowd())
	for p in pairs(B.people) do crumbs(p, math.max(1, b.q.pay * (p == plr and math.max(share, 0.6) or share) * (1 + 0.05 * B.level(p, "crumb")) + rnd:NextNumber())) if b.q.boss then B.count(p, "boss") B.tell(p, "boss", b.q.n, B.earn(p, (60 + wave * 8) * (1 + 0.12 * B.level(p, "pay")))) end end
	if plr and B.people[plr] then B.add(plr, "Squashed", 1) B.count(plr, "squash") if swat then B.count(plr, "swat") end end
	if b.q.split then for i = 1, b.q.split do spawnBug(1, math.max(0, b.d - i * 2.5)) end end
end
local function hurt(b, n, plr, pierce, swat) if not bugs[b.id] then return end if b.q.shell and not pierce then n = math.max(n * 0.25, n - b.q.shell * D.hp(wave) ^ 0.5) end b.hp -= n if b.hp <= 0 then kill(b, plr, swat) end end
local function spot(b) return (D.along(b.d, b.q.air)) end
function B.on.swat(plr, p)
	local t = os.clock()
	local r = B.body(plr)
	if not r or t < (p.swatAt or 0) then return end
	p.swatAt = t + 0.55
	local at = r.Position + r.CFrame.LookVector * 5
	B.all("swat", plr.UserId, at)
	local n = (9 + 5 * B.level(plr, "swat")) * D.hp(math.max(1, wave)) ^ 0.45
	for _, b in pairs(table.clone(bugs)) do if ((spot(b) - at) * Vector3.new(1, 0, 1)).Magnitude < 8 + b.q.size then hurt(b, n, plr, true, true) end end
end
local function fire(i, p, t, shots) -- one machine looks for the bug that is closest to the cake
	local q = D.TOOLS[p.kind]
	local dmg, range, rate = D.power(q, p.lvl)
	local plr = p.owner
	if plr then dmg *= 1 + 0.06 * B.level(plr, "power") range += B.level(plr, "range") end
	local best, bd, all = nil, 1e9, {}
	for _, b in pairs(bugs) do
		if not (q.ground and b.q.air) then
			local at = spot(b)
			if ((at - p.at) * Vector3.new(1, 0, 1)).Magnitude < range + b.q.size then
				table.insert(all, b)
				local left = (b.q.air and D.LENAIR or D.LEN) - b.d
				if q.slow and t < b.slow then left += 500 end -- ketchup looks for bugs that are still clean
				if left < bd then best, bd = b, left end
			end
		end
	end
	if not best then p.ready = t + 0.1 return end
	p.ready = t + rate
	table.insert(shots, { i, best.id })
	if q.all then for _, b in ipairs(all) do if q.freeze then b.stop = t + q.freeze * (1 + 0.25 * (p.lvl - 1)) * (b.q.boss and 0.35 or 1) end hurt(b, dmg, plr) end return end
	local wait = q.pierce and 0 or math.min(0.4, (spot(best) - p.at).Magnitude / 90)
	task.delay(wait, function()
		if q.splash then
			local at = spot(best)
			for _, b in pairs(table.clone(bugs)) do if not (q.ground and b.q.air) and (spot(b) - at).Magnitude < q.splash + b.q.size then if q.slow then b.slow = os.clock() + q.slow * (1 + 0.2 * (p.lvl or 1)) end hurt(b, dmg, plr) end end
		else hurt(best, dmg, plr, q.pierce) end
	end)
end
local function compose(w) -- what comes out of the hole in this wave
	local l, left = {}, 5 + w * 3.1
	local boss = D.boss(w)
	if boss then left *= 0.55 end
	local kinds = {}
	for k, q in ipairs(D.BUGS) do if q.from and q.from <= w then table.insert(kinds, k) end end
	local star = kinds[rnd:NextInteger(math.max(1, #kinds - 2), #kinds)] -- every wave has a favourite
	while left > 0 do local k = rnd:NextNumber() < 0.45 and star or kinds[rnd:NextInteger(1, #kinds)] table.insert(l, k) left -= D.BUGS[k].pt end
	if boss then table.insert(l, math.ceil(#l / 2), boss) end
	return l, star
end
local function send(l) -- 7 bytes for a bug
	local n = 0 for _ in pairs(bugs) do n += 1 end
	local bf, o, t = buffer.create(n * 7), 0, os.clock()
	for id, b in pairs(bugs) do buffer.writeu16(bf, o, id) buffer.writeu8(bf, o + 2, b.k) buffer.writeu16(bf, o + 3, math.clamp(math.floor(b.d * 20), 0, 65535)) buffer.writeu8(bf, o + 5, math.clamp(math.ceil(b.hp / b.max * 255), 0, 255)) buffer.writeu8(bf, o + 6, (t < b.slow and 1 or 0) + (t < b.stop and 2 or 0)) o += 7 end
	B.all("bugs", bf)
end
local function over()
	state = "over" info()
	queue = {} bugs = {} send()
	local cleared = wave - 1
	for plr in pairs(B.people) do
		local c = B.earn(plr, (15 + cleared * 9 + cleared ^ 1.6) * (1 + 0.12 * B.level(plr, "pay")))
		B.tell(plr, "over", cleared, c, B.best(plr, "Best", cleared))
	end
	task.wait(9)
	for i, p in ipairs(pads) do p.kind, p.lvl, p.owner, p.spent = nil, nil, nil, nil show(i) end
	lay(map % #D.MAPS + 1)
	for plr in pairs(B.people) do begin(plr) end
	wave, slices, state = 0, D.CAKE, "wait"
	W:SetAttribute("Ends", W:GetServerTimeNow() + 20) info() B.all("fresh")
end
for i in ipairs(pads) do show(i) end
info()
W:SetAttribute("Ends", W:GetServerTimeNow() + 20)
local gap, nextAt = 1, 0
task.spawn(function()
	local last, st = os.clock(), 0
	while true do
		task.wait(0.05)
		local t = os.clock()
		local dt = math.min(0.2, t - last)
		last = t
		if not next(B.people) then W:SetAttribute("Ends", math.max(W:GetAttribute("Ends"), W:GetServerTimeNow() + 15)) end
		if state == "wait" and W:GetServerTimeNow() >= W:GetAttribute("Ends") and next(B.people) then
			wave += 1 state = "fight" lostCake = false
			local star
			queue, star = compose(wave)
			gap, nextAt = math.max(0.28, 1.25 - wave * 0.035), t
			info() B.all("wave", wave, D.boss(wave) or star)
		end
		if state == "fight" then
			if #queue > 0 and t >= nextAt then nextAt = t + gap spawnBug(table.remove(queue, 1)) end
			for id, b in pairs(table.clone(bugs)) do
				if bugs[id] and t >= b.stop then
					local s = b.q.speed * (t < b.slow and (b.q.boss and 0.72 or 0.5) or 1)
					if b.q.dash and (t * 0.5 + b.id) % 4 < 0.7 then s *= 2.6 end
					b.d += s * dt
				end
				if t > b.t then b.t = t + 2.4
					if b.q.heal then for _, o in pairs(bugs) do if math.abs(o.d - b.d) < 14 then o.hp = math.min(o.max, o.hp + o.max * 0.08) end end end
					if b.q.lay and b.d > 5 then spawnBug(b.q.lay, math.max(0, b.d - 6)) end
				end
				if bugs[id] and b.d >= (b.q.air and D.LENAIR or D.LEN) then
					bugs[id] = nil lostCake = true
					slices = math.max(0, slices - b.q.bite) info() B.all("bite", b.q.n, b.q.bite)
				end
			end
			local shots = {}
			for i, p in ipairs(pads) do if p.kind and t >= p.ready then fire(i, p, t, shots) end end
			if #shots > 0 then B.all("shots", shots) end
			if #popped > 0 then B.all("pop", popped) popped = {} end
			if t > st then st = t + 0.1 send() end
			if slices <= 0 then over() last = os.clock()
			elseif #queue == 0 and not next(bugs) then
				state = "wait" W:SetAttribute("Ends", W:GetServerTimeNow() + D.WAIT)
				if wave % 5 == 0 and slices < D.CAKE then slices = math.min(D.CAKE, slices + 2) end
				info() send()
				for plr in pairs(B.people) do
					crumbs(plr, 20 + wave * 3)
					local c = B.earn(plr, (6 + wave * 2.2) * (1 + 0.12 * B.level(plr, "pay")))
					B.best(plr, "Best", wave) B.count(plr, "wave") if not lostCake then B.count(plr, "clean") end
					B.tell(plr, "clear", wave, c, 20 + wave * 3, not lostCake)
				end
			end
		end
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestMap"):Connect(function() for i, p in ipairs(pads) do p.kind, p.lvl, p.owner, p.spent = nil, nil, nil, nil show(i) end lay(W:GetAttribute("TestMap")) end) W:GetAttributeChangedSignal("TestWave"):Connect(function() wave = W:GetAttribute("TestWave") for p in pairs(B.people) do crumbs(p, 3000) end info() end) end -- for testing in Studio only
B.start(D.CFG)
