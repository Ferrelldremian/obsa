-- My Pet Black Hole: the server decides what every pet eats, how much it grows and what falls from the sky
local RS, Players = game:GetService("ReplicatedStorage"), game:GetService("Players")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, hex = Random.new(), Kit.hex
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, solid, parent) return Kit.static(l, CFrame.new(), 1, parent or world, solid ~= false) end
---------------------------------------------------------------- eight places in a row, each behind its own gate
for i, z in ipairs(D.ZONES) do
	local s, mid = D.start(i), D.start(i) + D.LEN / 2
	put({ { "b", 0, -2, mid, D.W + 24, 4, D.LEN, z.floor, 0, 0, 0, z.mat }, { "b", D.W / 2 + 14, 9, mid, 6, 26, D.LEN, z.wall }, { "b", -D.W / 2 - 14, 9, mid, 6, 26, D.LEN, z.wall }, { "b", D.W / 2 + 14, 23, mid, 8, 2, D.LEN, "ffffff" }, { "b", -D.W / 2 - 14, 23, mid, 8, 2, D.LEN, "ffffff" } })
	for k = 0, 5 do put({ { "b", (k % 2 == 0 and 1 or -1) * D.W / 4, 0.04, s + 40 + k * 36, D.W / 2 - 6, 0.1, 30, z.floor2, 0, 0, 0, z.mat } }, false) end
	for side = -1, 1, 2 do local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(4, 220, D.LEN), CFrame.new(side * (D.W / 2 + 13), 100, mid), world end
	put({ { "c", 30, 10, s + 4, 7, 20, 7, "ffffff" }, { "c", -30, 10, s + 4, 7, 20, 7, "ffffff" }, { "s", 30, 23, s + 4, 9, 9, 9, z.wall }, { "s", -30, 23, s + 4, 9, 9, 9, z.wall }, { "b", 0, 21, s + 4, 60, 7, 4, "2b2140" }, { "b", 46, 6, s + 4, 26, 12, 4, z.wall }, { "b", -46, 6, s + 4, 26, 12, 4, z.wall }, { "b", 72, 6, s + 4, 26, 12, 4, z.wall }, { "b", -72, 6, s + 4, 26, 12, 4, z.wall } })
	B.sign(world, Vector3.new(56, 5.6, 0.3), CFrame.new(0, 21, s + 1.8), z.n:upper(), "ffe45c")
	B.sign(world, Vector3.new(56, 5.6, 0.3), CFrame.new(0, 21, s + 6.2) * CFrame.Angles(0, math.pi, 0), i > 1 and "BACK TO " .. D.ZONES[i - 1].n:upper() or "EAT EVERYTHING!", "ffffff")
	if i > 1 then -- a door of light: each player's own game lets them through when their pet is big enough
		local g = Instance.new("Part")
		g.Name, g.Anchored, g.CanQuery, g.Material, g.Color, g.Transparency, g.Size, g.CFrame, g.Parent = "Gate" .. i, true, false, Enum.Material.ForceField, hex("ff5fd0"), 0.1, Vector3.new(54, 18, 1), CFrame.new(0, 9, s + 4), world
	end
end
local last = D.start(#D.ZONES) + D.LEN
put({ { "b", 0, 40, -5, D.W + 40, 84, 6, D.ZONES[1].wall }, { "b", 0, 40, last + 3, D.W + 40, 84, 6, D.ZONES[#D.ZONES].wall } })
B.boardAt(world, CFrame.new(0, 4, -1.6) * CFrame.Angles(0, math.pi, 0), "HUNGRIEST PETS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(30, 1, 10), CFrame.new(0, 0.6, 14) * CFrame.Angles(0, math.pi, 0), 0, world end
world.Parent = workspace
---------------------------------------------------------------- everybody's pet
local alive, gold, back = {}, {}, {}
for id in ipairs(D.PLACES) do alive[id] = true if rnd:NextNumber() < 0.04 then gold[id] = true end end
local function walk(plr) local _, h = B.body(plr) if h then h.WalkSpeed = 27 + 2.2 * B.level(plr, "legs") + math.min(14, (plr:GetAttribute("Level") or 1) * 0.16) end end
local function sized(plr, quiet)
	local l, was = D.level(B.stat(plr, "Mass")), plr:GetAttribute("Level") or 0
	plr:SetAttribute("Pull", B.level(plr, "pull"))
	if l == was then return end
	plr:SetAttribute("Level", l)
	local p = B.people[plr]
	if p then p.s.st.Level = l B.best(plr, "Biggest", l) if p.ls.Level then p.ls.Level.Value = l end end
	walk(plr)
	if quiet or l < was then return end
	B.count(plr, "grow", l - was)
	for i, z in ipairs(D.ZONES) do if z.lv > was and z.lv <= l and i > 1 then B.tell(plr, "open", i) end end
	B.tell(plr, "grew", l)
end
B.dressed = nil
B.bought = function(plr, id)
	if id == "star" then local p = B.people[plr] p.s.st.Mass = 0 sized(plr, true) local r = B.body(plr) if r then r.CFrame = CFrame.new(0, 4, 14) * CFrame.Angles(0, math.pi, 0) end end
	plr:SetAttribute("Pull", B.level(plr, "pull"))
	walk(plr)
end
table.insert(B.ready, function(plr)
	sized(plr, true)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") task.wait() walk(plr) end)
	walk(plr)
end)
function B.on.state(plr, p) -- a new screen asks what is missing right now
	if p.asked and os.clock() - p.asked < 3 then return end
	p.asked = os.clock()
	local d, g = {}, {}
	for id in ipairs(D.PLACES) do if not alive[id] then table.insert(d, id) end end
	for id in pairs(gold) do table.insert(g, id) end
	B.tell(plr, "state", d, g)
end
function B.on.go(plr, p, z)
	if type(z) ~= "number" or not D.ZONES[z] or (plr:GetAttribute("Level") or 1) < D.ZONES[z].lv or os.clock() < (p.went or 0) then return end
	p.went = os.clock() + 1.5
	local r = B.body(plr)
	if r then r.CFrame = CFrame.new(rnd:NextNumber(-12, 12), 4, D.start(z) + 14) * CFrame.Angles(0, math.pi, 0) r.AssemblyLinearVelocity = Vector3.zero end
end
function B.on.gulp(plr, p)
	local t = os.clock()
	if t < (p.gulpAt or 0) or not B.body(plr) then return end
	local l = B.level(plr, "gulp")
	p.gulpAt, p.gulpTill = t + 24 - l * 1.4, t + 4 + l * 0.5
	B.count(plr, "gulp")
	B.all("gulp", plr, 4 + l * 0.5)
end
local snack = nil
local function eatFor(plr, p, t)
	local r = B.body(plr)
	if not r then return end
	local l, at = plr:GetAttribute("Level") or 1, r.Position
	local zi = D.zoneAt(at.Z)
	if D.ZONES[zi].lv > l then -- squeezed past a gate
		r.CFrame = CFrame.new(at.X, 4, D.start(zi) - 8)
		return
	end
	local big = t < (p.gulpTill or 0)
	local reach, room = D.reach(l, B.level(plr, "pull")) * (big and 1.9 or 1), (2 + B.level(plr, "bite") + math.floor(l / 18)) * (big and 3 or 1)
	local got, mass, coins = {}, 0, 0
	local near = {}
	for z = zi - 1, zi + 1 do
		if D.BY[z] and (z == zi or z < zi and at.Z - D.start(zi) < reach + 24 or z > zi and D.start(zi + 1) - at.Z < reach + 24) then
			for _, id in ipairs(D.BY[z]) do
				if alive[id] then
					local q = D.PLACES[id]
					local th = D.ZONES[q.z].things[q.t]
					if th.need <= l then
						local d = math.sqrt((q.at.X - at.X) ^ 2 + (q.at.Z - at.Z) ^ 2) - th.r * 0.75
						if d < reach then table.insert(near, { d, id, th }) end
					end
				end
			end
		end
	end
	if #near > 0 then
		table.sort(near, function(a, b) return a[1] < b[1] end)
		for i = 1, math.min(room, #near) do
			local id, th = near[i][2], near[i][3]
			alive[id] = false
			back[id] = t + rnd:NextNumber(11, 19)
			local k = gold[id] and 8 or 1
			if gold[id] then B.count(plr, "gold") gold[id] = nil end
			if th.need >= l - 4 and th.r > 3 then B.count(plr, "big") end
			mass += (1 + th.need ^ 1.2) * k
			coins += (1 + th.need ^ 1.25 * 0.42) * k
			table.insert(got, id)
		end
		coins = B.earn(plr, coins * (1 + 0.15 * B.level(plr, "tips")))
		B.add(plr, "Mass", math.ceil(mass * (1 + 0.1 * B.level(plr, "belly"))))
		B.add(plr, "Eaten", #got)
		B.count(plr, "eat", #got)
		B.all("ate", plr, got, coins)
		sized(plr)
	end
	if snack and snack.on and (snack.at - at).Magnitude < reach + 20 then
		snack.hp -= (2 + l) * (2 + B.level(plr, "bite") * 0.3) * (big and 2.5 or 1)
		snack.who[plr] = true
		workspace:SetAttribute("Snack", math.max(0, snack.hp / snack.full))
	end
end
task.spawn(function()
	while true do
		task.wait(0.14)
		local t = os.clock()
		for plr, p in pairs(B.people) do eatFor(plr, p, t) end
		local ids, g = {}, {}
		for id, when in pairs(back) do if t > when then back[id] = nil alive[id] = true gold[id] = rnd:NextNumber() < 0.04 or nil table.insert(ids, id) if gold[id] then table.insert(g, id) end end end
		if #ids > 0 then B.all("back", ids, g) end
	end
end)
---------------------------------------------------------------- a Mega Snack falls from the sky for everyone to share
workspace:SetAttribute("Snack", 0)
task.spawn(function()
	while true do
		task.wait(game:GetService("RunService"):IsStudio() and 45 or rnd:NextNumber(120, 170))
		local list = {}
		for plr in pairs(B.people) do if B.body(plr) then table.insert(list, plr) end end
		if #list > 0 then
			local zi = D.zoneAt(B.body(list[rnd:NextInteger(1, #list)]).Position.Z)
			local hp = 0
			for _, plr in ipairs(list) do if D.zoneAt(B.body(plr).Position.Z) == zi then hp += (2 + (plr:GetAttribute("Level") or 1)) * 100 end end
			local kind = rnd:NextInteger(1, #D.SNACKS)
			snack = { hp = math.max(200, hp), full = math.max(200, hp), who = {}, at = Vector3.new(0, 3, D.start(zi) + D.LEN / 2) }
			workspace:SetAttribute("Snack", 1)
			B.all("snack", kind, snack.at, zi)
			task.wait(3.2)
			snack.on = true
			local e = os.clock() + 50
			while os.clock() < e and snack.hp > 0 do task.wait(0.2) end
			local won = snack.hp <= 0
			B.all("snackEnd", won)
			if won then for plr in pairs(snack.who) do if B.people[plr] then
				local l = plr:GetAttribute("Level") or 1
				local n = B.earn(plr, (40 + l ^ 1.25 * 22) * (1 + 0.15 * B.level(plr, "tips")))
				B.add(plr, "Mass", math.ceil((D.need(l + 1) - D.need(l)) * 0.6))
				B.count(plr, "snack")
				B.tell(plr, "shared", n)
				sized(plr)
			end end end
			snack = nil
			workspace:SetAttribute("Snack", 0)
		end
	end
end)
if game:GetService("RunService"):IsStudio() then -- for testing in Studio only: set these attributes on a player from the command bar
	table.insert(B.ready, function(plr) plr:GetAttributeChangedSignal("TestLevel"):Connect(function() B.people[plr].s.st.Mass = math.ceil(D.need(plr:GetAttribute("TestLevel"))) B.add(plr, "Mass", 1) B.earn(plr, 5000) sized(plr) end) end)
end
B.start(D.CFG)
