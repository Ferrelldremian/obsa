-- Rocket Toilet: the server hands out toilets, watches how high everybody gets and pays for it
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local hex, W = Kit.hex, workspace
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- a garden, a bathroom without walls and eight launch pads
put({ { "b", 0, -3, 0, 420, 6, 420, "63b552", 0, 0, 0, "g" }, { "c", 0, 0.1, 0, 124, 0.5, 124, "dfe8f0", 0, 0, 0, "o" }, { "c", 0, 0.25, 0, 40, 0.5, 40, "8fd0ff" } })
for i = 0, 35 do local a = i / 36 * 6.283 put({ { "s", math.sin(a) * 200, -4, math.cos(a) * 200, 60, 44 + i % 4 * 12, 60, i % 2 == 0 and "4f9f4a" or "458f42" } }, nil, false) end
for i = 0, 27 do local a, r = i * 2.399, 82 + (i * 37) % 70 local x, z = math.sin(a) * r, math.cos(a) * r put({ { "c", x, 4, z, 2, 8, 2, "7a5033", 0, 0, 0, "w" }, { "s", x, 11, z, 11, 10, 11, i % 3 == 0 and "ff9ac8" or "4aa94f" }, { "s", x + 3, 9, z + 2, 6, 6, 6, i % 3 == 0 and "ffb0d8" or "5cbf5a" } }, nil, false) end
for i = 0, 35 do local a = i / 36 * 6.283 local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(32, 60, 2), CFrame.new(math.sin(a) * 172, 28, math.cos(a) * 172) * CFrame.Angles(0, a, 0), world end
put({ { "c", 0, 1.4, 0, 10, 2.4, 10, "ffffff" }, { "c", 0, 7, 0, 5, 9, 5, "ffffff" }, { "s", 0, 13, 0, 13, 5, 13, "f4f4f8" }, { "s", 0, 14.2, 0, 10, 3.4, 10, "6fc8ff" }, { "s", 0, 17, 0, 4, 5, 4, "ffd23f" } }) -- the statue of the first loo
local pads = {}
for i = 1, 8 do
	local a = (i - 0.5) / 8 * 6.283
	local cf = CFrame.new(math.sin(a) * 42, 0, math.cos(a) * 42) * CFrame.Angles(0, a + math.pi, 0)
	pads[i] = cf
	put({ { "c", 0, 0.6, 0, 13, 0.8, 13, "2b2140" }, { "c", 0, 0.9, 0, 11, 0.5, 11, "ffe45c" }, { "c", 0, 1, 0, 9, 0.5, 9, "5a45a0" }, { "c", 5.6, 6, 0, 0.7, 11, 0.7, "ffffff" }, { "c", -5.6, 6, 0, 0.7, 11, 0.7, "ffffff" }, { "s", 5.6, 12, 0, 1.6, 1.6, 1.6, "ff5fa8", 0, 0, 0, "n" }, { "s", -5.6, 12, 0, 1.6, 1.6, 1.6, "ff5fa8", 0, 0, 0, "n" } }, cf)
end
B.boardAt(world, CFrame.new(0, 1, -74) * CFrame.Angles(0, math.pi, 0), "HIGHEST TOILETS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(24, 1, 8), CFrame.new(0, 1, 26), 0, world end
-- planets that hang in the sky, a long way up
put({ { "s", 0, 10700, -900, 900, 900, 900, "d9d4c4" }, { "s", 200, 10900, -520, 200, 200, 90, "bdb8a8" }, { "s", -180, 10600, -500, 240, 240, 90, "bdb8a8" }, { "s", 40, 10480, -500, 120, 120, 60, "bdb8a8" } }, nil, false)
put({ { "s", 0, 14700, -900, 900, 900, 900, "ff8ac4" }, { "c", 0, 14700, -900, 1500, 14, 1500, "ffe0a0", 0.3, 0, 0.2, "l" }, { "s", 200, 14900, -520, 180, 180, 100, "9ff0d8" }, { "s", -200, 14600, -540, 200, 200, 100, "ffe45c" } }, nil, false)
put({ { "s", 0, 18800, -900, 700, 700, 700, "050308" }, { "c", 0, 18800, -900, 1700, 16, 1700, "ff8a2f", 0.35, 0, 0.25, "n" }, { "c", 0, 18800, -900, 1300, 20, 1300, "ffe45c", 0.35, 0, 0.25, "n" } }, nil, false)
put({ { "c", 0, D.TOP - 6, 0, 150, 6, 150, "ffe9a0" }, { "c", 0, D.TOP - 2, 0, 60, 4, 60, "ffc21f" }, { "b", 0, D.TOP + 6, -6, 14, 14, 6, "ffc21f" }, { "s", 0, D.TOP + 8, 4, 16, 8, 18, "ffd23f" }, { "s", 0, D.TOP + 11, 4, 11, 3, 13, "6fc8ff" }, { "b", 0, D.TOP + 18, -7, 16, 16, 4, "ffc21f" }, { "k", 5, D.TOP + 29, -7, 4, 6, 4, "ffe45c" }, { "k", 0, D.TOP + 30, -7, 4, 8, 4, "ffe45c" }, { "k", -5, D.TOP + 29, -7, 4, 6, 4, "ffe45c" } }, nil, false)
for i = 0, 39 do local a, r, h = i * 2.399, 150 + (i * 53) % 190, 480 + (i * 131) % 900 put({ { "s", math.sin(a) * r, h, math.cos(a) * r, 90, 30, 60, "ffffff" }, { "s", math.sin(a) * r + 30, h + 8, math.cos(a) * r, 50, 32, 46, "ffffff" } }, nil, false) end
world.Parent = W
---------------------------------------------------------------- flights
local function dress(plr) -- the toilet is stuck to its owner while flying
	local r, _, c = B.body(plr)
	if not r then return end
	local old = c:FindFirstChild("Loo") if old then old:Destroy() end
	if not plr:GetAttribute("Flying") then return end
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local f = Instance.new("Folder") f.Name = "Loo"
	local n = q.glow and "n" or nil
	Kit.stick({ { "c", 0, -2.6, 0, 2, 1.8, 2, q.c }, { "s", 0, -1.5, -0.3, 3.4, 1.8, 4, q.c }, { "t", 0, -0.8, -0.3, 3.4, 3.8, 0, q.c2, math.pi / 2 }, { "b", 0, 0.4, 2, 3.4, 3.2, 1.2, q.c }, { "b", 0, 2.1, 2, 3.7, 0.4, 1.5, q.c2, 0, 0, 0, n }, { "b", 1.4, 1.3, 1.3, 0.8, 0.25, 0.3, "ffd23f" }, { "c", 1.7, -2.4, 1.6, 1, 2.6, 1, "5a6078" }, { "c", -1.7, -2.4, 1.6, 1, 2.6, 1, "5a6078" }, { "b", 2.6, -1.4, 0.8, 2.2, 0.3, 2, q.c2, 0, 0, -0.2, n }, { "b", -2.6, -1.4, 0.8, 2.2, 0.3, 2, q.c2, 0, 0, 0.2, n } }, r, CFrame.new(0, 0.2, 0), 1, f)
	f.Parent = c
end
B.dressed = dress
local function ground(plr, p)
	p.fly = nil
	plr:SetAttribute("Flying", nil)
	local r, h = B.body(plr)
	dress(plr)
	if r then r.CFrame = pads[plr:GetAttribute("Pad") or 1] * CFrame.new(0, 5, -11) r.AssemblyLinearVelocity = Vector3.zero end
end
function B.on.launch(plr, p)
	local r = B.body(plr)
	if p.fly or not r or os.clock() < (p.nextFly or 0) then return end
	p.fly = { t = os.clock(), top = 0, rings = 0, coins = 0, bumps = 0 }
	plr:SetAttribute("Flying", true)
	dress(plr)
	r.CFrame = pads[plr:GetAttribute("Pad") or 1] * CFrame.new(0, 5, 0)
	B.add(plr, "Flights", 1) B.count(plr, "fly")
	B.tell(plr, "go", { power = D.power(B.level(plr, "power")), fuel = D.fuel(B.level(plr, "fuel")), turn = D.turn(B.level(plr, "turn")), hull = 1 + B.level(plr, "hull"), magnet = 7 + B.level(plr, "magnet") * 2.4, ring = 1 + B.level(plr, "ring") * 0.03, seed = math.random(1, 1e6) })
end
function B.on.ring(plr, p) local f = p.fly if f and f.rings < (os.clock() - f.t) * 4 + 3 then f.rings += 1 B.count(plr, "ring") end end
function B.on.coin(plr, p) local f = p.fly if f and f.coins < f.top / 14 + 12 then f.coins += 1 B.count(plr, "coin") end end
function B.on.bump(plr, p) if p.fly then p.fly.bumps += 1 end end
function B.on.land(plr, p)
	local f = p.fly
	if not f then return end
	local h = math.floor(f.top)
	p.nextFly = os.clock() + 0.5
	local n = B.earn(plr, D.pay(h) + f.coins * (3 + h / 500) + 5)
	local rec = B.best(plr, "Highest", h)
	B.count(plr, "high", h)
	if f.bumps == 0 and h > 200 then B.count(plr, "clean") end
	for i, g in ipairs(D.GOALS) do
		if h >= g[1] and B.stat(plr, "Goal") < i then p.s.st.Goal = i local c = B.earn(plr, g[3]) B.tell(plr, "goal", g[2], c) if i >= 5 then B.all("news", plr.DisplayName, g[2]) end end
	end
	ground(plr, p)
	B.tell(plr, "down", h, n, f.coins, rec)
end
table.insert(B.ready, function(plr, p)
	local used = {} for o in pairs(B.people) do if o ~= plr then used[o:GetAttribute("Pad") or 0] = true end end
	local n = 1 while used[n] and n < 8 do n += 1 end
	plr:SetAttribute("Pad", n)
	plr:SetAttribute("Flying", nil)
	local function on(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") p.fly = nil plr:SetAttribute("Flying", nil) task.wait(0.2) if c.Parent then c:PivotTo(pads[n] * CFrame.new(0, 5, -11)) end end
	plr.CharacterAdded:Connect(on)
	if plr.Character then task.spawn(on, plr.Character) end
end)
task.spawn(function() -- how high is everybody? Nobody can climb faster than the best toilet
	while true do
		task.wait(0.1)
		for plr, p in pairs(B.people) do
			local f, r = p.fly, B.body(plr)
			if f and r then
				local most = (os.clock() - f.t + 1) * (D.power(B.level(plr, "power")) * 2.2 + 60)
				local h = math.min(r.Position.Y - 5, most, D.TOP)
				if h > f.top then f.top = h end
			elseif f then p.fly = nil plr:SetAttribute("Flying", nil) end
		end
	end
end)
if Run:IsStudio() then table.insert(B.ready, function(plr) plr:GetAttributeChangedSignal("TestCoins"):Connect(function() B.coins(plr, plr:GetAttribute("TestCoins")) end) end) end -- for testing in Studio only
B.start(D.CFG)
