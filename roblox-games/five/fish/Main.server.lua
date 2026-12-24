-- Sky Fishing: the server decides what bites, what it weighs and what the shop pays
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, hex, V = Random.new(), workspace, Kit.hex, Vector3.new
local world = Instance.new("Folder")
world.Name = "World"
---------------------------------------------------------------- islands
local R = D.R
for z, q in ipairs(D.ISLES) do
	local cf = CFrame.new(q.at)
	local function put(l, off, solid) return Kit.static(l, off and cf * off or cf, 1, world, solid ~= false) end
	put({ { "c", 0, -1.5, 0, R * 2, 3, R * 2, q.top }, { "c", 0, -4.5, 0, R * 1.9, 4, R * 1.9, q.side }, { "c", 0, -9, 0, R * 1.5, 7, R * 1.5, q.side }, { "c", 0, -16, 0, R * 1.05, 9, R * 1.05, q.side }, { "c", 0, -25, 0, R * 0.6, 12, R * 0.6, q.side }, { "c", 0, -34, 0, R * 0.25, 10, R * 0.25, q.side }, { "c", 0, 0.06, 0, 30, 0.12, 30, "e8d8a8" } })
	for i = 0, 3 do -- wooden piers reach out over the clouds
		local p = CFrame.Angles(0, i * math.pi / 2 + 0.4, 0)
		put({ { "b", 0, 0.1, -R - 5, 9, 0.8, 18, "b98a5a", 0, 0, 0, "w" }, { "c", 4, 0.9, -R - 13, 0.8, 2.6, 0.8, "8a5f38" }, { "c", -4, 0.9, -R - 13, 0.8, 2.6, 0.8, "8a5f38" }, { "c", 4, 0.9, -R - 1, 0.8, 2.6, 0.8, "8a5f38" }, { "c", -4, 0.9, -R - 1, 0.8, 2.6, 0.8, "8a5f38" }, { "s", 4, 2.6, -R - 13, 1.1, 1.1, 1.1, q.glow, 0, 0, 0, "n" }, { "s", -4, 2.6, -R - 13, 1.1, 1.1, 1.1, q.glow, 0, 0, 0, "n" } }, p)
	end
	for i = 1, 13 do -- trees, bushes and stones
		local a, d = i * 2.4, 18 + i % 4 * 3.6
		local x, y = math.cos(a) * d, math.sin(a) * d
		if (V(x, 0, y) - V(0, 0, 14)).Magnitude > 10 and (V(x, 0, y) - V(-15, 0, -8)).Magnitude > 9 then
			if i % 3 == 0 then put({ { "s", x, 0.8, y, 3.4, 2.6, 3, z == 2 and "4a5562" or q.side }, { "s", x + 1.6, 0.5, y + 1, 1.8, 1.6, 1.8, q.side } })
			elseif z == 3 then put({ { "c", x, 4, y, 0.8, 8, 0.8, "ffffff" }, { "c", x, 9, y, 5.6, 1.4, 5.6, i % 2 == 0 and "ff5f8f" or "7ff0d0", 1.57, a }, { "c", x, 9, y, 3.4, 1.5, 3.4, "ffffff", 1.57, a } })
			elseif z == 5 then put({ { "k", x, 3.5, y, 3, 8, 3, "3a2430" }, { "k", x + 1.6, 2, y, 1.6, 4, 1.6, "ff7a2f", 0, 0, -0.3, "n" } })
			elseif z == 4 then put({ { "c", x, 2, y, 0.9, 4, 0.9, "e8ecff" }, { "s", x, 4.6, y, 5, 2.6, 5, q.tree }, { "s", x + 1, 5.4, y - 0.8, 0.8, 0.5, 0.8, "ffffff", 0, 0, 0, "n" }, { "s", x - 1.2, 5.2, y + 0.6, 1, 0.5, 1, "ffffff", 0, 0, 0, "n" } })
			else put({ { "c", x, 2.6, y, 1, 5.4, 1, "8a5f38" }, { "s", x, 6.8, y, 5.4, 4.4, 5.4, q.tree }, { "s", x + 1.6, 5.9, y + 1, 3.4, 2.8, 3.4, q.tree }, { "s", x - 1.5, 6.2, y - 1, 3.4, 3, 3.4, q.tree } }) end
		end
	end
	-- the shop: a little hut with a fish on the roof
	put({ { "b", 0, 0.4, 14, 13, 0.8, 9, "b98a5a", 0, 0, 0, "w" }, { "b", 0, 2.4, 11.4, 11, 3.2, 1.4, "f4e2c0", 0, 0, 0, "w" }, { "b", 0, 4.2, 11.2, 12, 0.5, 2.4, "8a5f38" }, { "b", 5.6, 5, 17, 0.8, 9, 0.8, "8a5f38" }, { "b", -5.6, 5, 17, 0.8, 9, 0.8, "8a5f38" }, { "b", 5.6, 5, 10.6, 0.8, 9, 0.8, "8a5f38" }, { "b", -5.6, 5, 10.6, 0.8, 9, 0.8, "8a5f38" }, { "b", 0, 5, 17.6, 12, 9, 0.5, "f4e2c0", 0, 0, 0, "w" } })
	for i = 0, 5 do put({ { "b", -5.5 + i * 2.2, 10, 13.4, 2.2, 0.5, 10, i % 2 == 0 and "f0504f" or "ffffff", -0.12 } }) end
	put({ { "s", 0, 12.6, 13, 6, 3.4, 3, "4bb3ff" }, { "b", 3.6, 12.6, 13, 2, 3, 0.4, "2f8fe0", 0, 0, 0.5 }, { "s", -1.9, 13.2, 11.7, 0.8, 0.8, 0.5, "ffffff" }, { "s", -2, 13.2, 11.5, 0.4, 0.4, 0.4, "14101c" }, { "b", 0, 1.9, 15, 2, 2.6, 1.6, "ffd23f" }, { "s", 0, 4.6, 15, 2.8, 2.8, 2.6, "f4b88a" }, { "s", 0.6, 4.9, 13.8, 0.4, 0.5, 0.2, "14101c" }, { "s", -0.6, 4.9, 13.8, 0.4, 0.5, 0.2, "14101c" }, { "s", 0, 4.1, 13.8, 1.8, 0.7, 0.6, "e8ecf4" }, { "c", 0, 6, 15, 3.8, 0.4, 3.8, "3f8f5a" }, { "c", 0, 6.7, 15, 2.4, 1.2, 2.4, "3f8f5a" } }, nil, false)
	put({ { "c", 0, 0.2, 6, 9, 0.16, 9, "8dff7a", 0, 0, 0, "n" }, { "c", 0, 0.24, 6, 7.4, 0.16, 7.4, "e8d8a8" } }, nil, false)
	B.sign(world, V(9, 1.6, 0.3), cf * CFrame.new(0, 2.4, 10.5), "WE BUY FISH", "ffe45c", "4a2f1c")
	-- the balloon to the other islands
	put({ { "c", -15, 0.2, -8, 10, 0.16, 10, "4bd0ff", 0, 0, 0, "n" }, { "c", -15, 0.24, -8, 8.4, 0.16, 8.4, "e8d8a8" }, { "b", -15, 2, -8, 4.4, 2.6, 4.4, "b9793c", 0, 0, 0, "w" }, { "b", -15, 3.4, -8, 4.8, 0.4, 4.8, "8a5f38" } }, nil, false)
	put({ { "s", -15, 17, -8, 13, 14, 13, q.glow == "ffffff" and "ff5f6f" or q.glow }, { "s", -15, 17, -8, 13.2, 14.1, 5, "ffffff" }, { "c", -15, 10.4, -8, 4, 1.4, 4, "8a5f38" }, { "c", -13, 6.9, -6, 0.15, 7, 0.15, "ffffff" }, { "c", -17, 6.9, -6, 0.15, 7, 0.15, "ffffff" }, { "c", -13, 6.9, -10, 0.15, 7, 0.15, "ffffff" }, { "c", -17, 6.9, -10, 0.15, 7, 0.15, "ffffff" } }, nil, false)
	B.sign(world, V(8, 1.5, 0.3), cf * CFrame.new(-15, 5.6, -10.6), "BALLOON TRIPS", "4bd0ff", "2b2140")
	if z == 5 then put({ { "k", 14, 8, -12, 26, 18, 26, "3a2430" }, { "c", 14, 14.4, -12, 6.5, 2, 6.5, "ff5a1f", 0, 0, 0, "n" }, { "b", 14, 7, -2.6, 2, 13, 0.6, "ff7a2f", -0.72, 0, 0, "n" } }) end
	if z == 4 then put({ { "s", 0, 44, 60, 34, 34, 34, "fff4c8", 0, 0, 0, "n" } }, nil, false) end
	for i = 1, 26 do -- a sea of clouds round every island
		local a, d = i * 2.4 + z, R + 8 + (i % 9) * 9
		put({ { "s", math.cos(a) * d, D.CLOUD - 7 - i % 3, math.sin(a) * d, 34 + i % 4 * 6, 14, 30 + i % 5 * 5, q.cloud } }, nil, false)
	end
end
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, V(14, 1, 10), CFrame.new(0, 0.6, -6), 0, world end
B.boardAt(world, CFrame.new(20, 0, 10) * CFrame.Angles(0, -math.pi / 2 - 0.5 + math.pi, 0), "HEAVIEST FISH IN THE WORLD (KG)")
world.Parent = W
---------------------------------------------------------------- people
local function zones(plr) return math.max(1, B.stat(plr, "Zone")) end
local function room(plr) return 8 + 3 * B.level(plr, "bag") end
local function bagSend(plr, p) local n = 0 for _, f in ipairs(p.bag) do n += f.worth end B.tell(plr, "bag", #p.bag, room(plr), n) end
local function line(plr, at) plr:SetAttribute("Line", at) end
local function rod(plr)
	local c = plr.Character
	local hand = c and (c:FindFirstChild("RightHand") or c:FindFirstChild("Right Arm"))
	if not hand then return end
	local old = c:FindFirstChild("Rod") if old then old:Destroy() end
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local f = Instance.new("Folder") f.Name = "Rod"
	local g = q.glow and "n" or nil
	Kit.stick({ { "c", 0, 0, 0, 0.42, 1.8, 0.42, "2b2140" }, { "c", 0, 3.4, 0, 0.26, 5.4, 0.26, q.c, 0, 0, 0, g }, { "c", 0, 7.6, 0, 0.15, 3.4, 0.15, q.c2 }, { "c", 0.35, 1.1, 0, 0.8, 0.4, 0.8, q.c2, 0, 0, 1.57 } }, hand, CFrame.new(0, -0.2, -0.1) * CFrame.Angles(-1.05, 0, 0), 1, f)
	local tip = Instance.new("Attachment") tip.Name = "Tip" tip.Position = (CFrame.new(0, -0.2, -0.1) * CFrame.Angles(-1.05, 0, 0) * V(0, 9.2, 0)) tip.Parent = hand
	f.Parent = c
end
table.insert(B.ready, function(plr, p)
	p.bag = {}
	local function up(c)
		c:WaitForChild("Humanoid", 8) c:WaitForChild("HumanoidRootPart", 8) task.wait(0.3)
		local r, h = B.body(plr)
		if not r then return end
		h.WalkSpeed = 22 rod(plr) p.line = nil line(plr, nil)
		local z = plr:GetAttribute("At") or 1
		if z > 1 then r.CFrame = CFrame.new(D.ISLES[z].at + V(0, 4, -6)) end
	end
	plr.CharacterAdded:Connect(up)
	if plr.Character then task.spawn(up, plr.Character) end
	plr:SetAttribute("At", 1)
	bagSend(plr, p)
end)
B.dressed = rod
B.bought = function(plr, id) local p = B.people[plr] if id == "bag" then bagSend(plr, p) end if id == "star" then p.s.st.Zone = 1 p.bag = {} bagSend(plr, p) plr:SetAttribute("At", 1) local r = B.body(plr) if r then r.CFrame = CFrame.new(0, 4, -6) end end end
local whaleTill, whaleNext = 0, os.clock() + 120
local function whale() return os.clock() < whaleTill end
local function pick(plr, z)
	local luck = 1 + 0.09 * B.level(plr, "luck") + (whale() and 1 or 0)
	local sum, l = 0, {}
	for id, q in ipairs(D.FISH) do if q.z == z then local w = D.RARE[q.r].w * luck ^ ((q.r - 1) * 0.8) sum += w table.insert(l, { id, w }) end end
	local x = rnd:NextNumber() * sum
	for _, q in ipairs(l) do x -= q[2] if x <= 0 then return q[1] end end
	return l[1][1]
end
function B.on.cast(plr, p)
	local r = B.body(plr)
	if not r or not p.bag or p.line then return end
	if #p.bag >= room(plr) then B.tell(plr, "full") return end
	local z, isle for i, q in ipairs(D.ISLES) do if ((r.Position - q.at) * V(1, 0, 1)).Magnitude < R + 22 and math.abs(r.Position.Y - q.at.Y) < 24 then z, isle = i, q end end
	if not z then return end
	local look = (r.CFrame.LookVector * V(1, 0, 1)).Unit
	local at = r.Position + look * rnd:NextNumber(19, 26)
	if ((at - isle.at) * V(1, 0, 1)).Magnitude < R + 3 then B.tell(plr, "edge") return end
	at = V(at.X, isle.at.Y + D.CLOUD + 3, at.Z)
	local wait = rnd:NextNumber(2.4, 6.5) * 0.94 ^ B.level(plr, "bait") * (whale() and 0.6 or 1)
	p.line = { z = z, at = at, from = r.Position, bite = os.clock() + wait + 0.7 }
	line(plr, at)
	B.tell(plr, "cast", at, wait + 0.7)
end
function B.on.pull(plr, p) -- pulled in before anything bit, or walked away
	if p.line then p.line = nil line(plr, nil) B.tell(plr, "nothing") end
end
function B.on.hook(plr, p)
	local l, t = p.line, os.clock()
	if not l or l.id then return end
	if t < l.bite - 0.25 or t > l.bite + D.WINDOW + 0.8 then p.line = nil line(plr, nil) B.tell(plr, "gone") return end
	l.id, l.t = pick(plr, l.z), t
	B.tell(plr, "fight", D.FISH[l.id].r, B.level(plr, "reel"))
end
function B.on.land(plr, p, ok, perfect)
	local l, t = p.line, os.clock()
	if not l or not l.id then return end
	p.line = nil line(plr, nil)
	if ok ~= true or t - l.t < 1.1 then B.tell(plr, "away") return end
	local q = D.FISH[l.id]
	local w, more = 1, 1 + 0.15 * B.level(plr, "magic") + (whale() and 1 or 0)
	for i = 4, 2, -1 do if rnd:NextNumber() < D.WILD[i].p * more then w = i break end end
	local kg = q.kg * math.exp(rnd:NextNumber(-0.7, 0.7) + (rnd:NextNumber() < 0.05 and 1 or 0)) * (perfect == true and 1.15 or 1)
	kg = math.floor(kg * 10 + 0.5) / 10
	local worth = D.worth(l.id, kg, w)
	table.insert(p.bag, { id = l.id, worth = worth })
	local key = "f" .. l.id
	local new = B.stat(plr, key) == 0
	B.best(plr, key, math.max(1, math.floor(kg * 10)))
	local rec = B.best(plr, "Heaviest", math.floor(kg))
	B.add(plr, "Fish", 1) B.count(plr, "catch") if q.r >= 3 then B.count(plr, "rare") end if w > 1 then B.count(plr, "wild") end if perfect == true then B.count(plr, "perfect") end if whale() then B.count(plr, "whale") end
	local bonus = 0
	if new then B.count(plr, "new") bonus = math.max(10, math.floor(q.price * 2)) B.coins(plr, bonus) end
	B.all("caught", plr.UserId, l.id, w, kg, l.at)
	B.tell(plr, "mine", l.id, w, kg, worth, new and bonus or 0, rec and kg >= 10, perfect == true)
	if q.r >= 5 or w == 4 then for o in pairs(B.people) do if o ~= plr then B.say(o, ("%s caught a %s%s! (%.1f kg)"):format(plr.DisplayName, D.WILD[w].n, q.n, kg), "ffd23f") end end end
	bagSend(plr, p)
end
function B.on.trip(plr, p, z)
	local q = type(z) == "number" and D.ISLES[z]
	local r = B.body(plr)
	if not q or not r then return end
	local near = false for _, o in ipairs(D.ISLES) do if (r.Position - (o.at + V(-15, 2, -8))).Magnitude < 14 then near = true end end
	if not near then return end
	if z > zones(plr) then
		if z ~= zones(plr) + 1 or p.s.coins < q.cost then return end
		B.coins(plr, -q.cost) B.best(plr, "Zone", z) B.tell(plr, "island", z)
	end
	p.line = nil line(plr, nil)
	plr:SetAttribute("At", z)
	r.CFrame = CFrame.new(q.at + V(-8, 4, -4))
	B.tell(plr, "there", z)
end
task.spawn(function()
	while true do
		task.wait(0.2)
		local t = os.clock()
		if t > whaleNext then whaleNext, whaleTill = t + 240, t + D.WHALE W:SetAttribute("Whale", W:GetServerTimeNow() + D.WHALE) B.all("whale") end
		for plr, p in pairs(B.people) do
			local r = B.body(plr)
			if r and p.bag then
				local isle = D.ISLES[plr:GetAttribute("At") or 1]
				if r.Position.Y < isle.at.Y - 13 then r.AssemblyLinearVelocity = Vector3.zero r.CFrame = CFrame.new(isle.at + V(0, 5, -6)) p.line = nil line(plr, nil) B.tell(plr, "splash") end
				if #p.bag > 0 and (r.Position - (isle.at + V(0, 3, 6))).Magnitude < 5.5 then
					local n, c = 0, #p.bag
					for _, f in ipairs(p.bag) do n += f.worth end
					p.bag = {}
					n = B.earn(plr, n * (1 + 0.1 * B.level(plr, "price")))
					B.count(plr, "sell", n) B.tell(plr, "sold", c, n) bagSend(plr, p)
				end
				if p.line then
					if (r.Position - p.line.from).Magnitude > 9 then B.on.pull(plr, p)
					elseif not p.line.id and t > p.line.bite + D.WINDOW + 1 then p.line = nil line(plr, nil) B.tell(plr, "gone")
					elseif p.line.id and t > p.line.t + 45 then p.line = nil line(plr, nil) B.tell(plr, "away") end
				end
			end
		end
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestCoins"):Connect(function() for p in pairs(B.people) do B.coins(p, W:GetAttribute("TestCoins")) end end) end -- for testing in Studio only
B.start(D.CFG)
