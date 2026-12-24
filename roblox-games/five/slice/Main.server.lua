-- Last Slice: rounds, slices that get eaten, computer toppings and every shove
local RS, Run, Players = game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("Players")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd = Random.new()
local hex = Kit.hex
local AT = D.AT
---------------------------------------------------------------- the pizzeria: a giant table, and a balcony to wait on
local room = Instance.new("Folder")
room.Name = "Room"
local HOME = CFrame.new(0, 126, 150)
do
	local L = { { "c", 0, 60, 0, 330, 6, 330, "8a4a2c", 0, 0, 0, "w" }, { "c", 0, 56, 0, 316, 4, 316, "6b3a24", 0, 0, 0, "w" }, { "c", 0, 0, 0, 40, 120, 40, "5a3020", 0, 0, 0, "w" }, { "c", 0, 74, 0, 172, 3, 172, "c9ced8", 0, 0, 0, "m" }, { "c", 0, 66, 0, 24, 12, 24, "9aa3b2", 0, 0, 0, "m" } }
	for i = 0, 11 do local a = i / 12 * 6.283 table.insert(L, { "b", math.sin(a) * 118, 63.2, math.cos(a) * 118, 34, 0.5, 34, i % 2 == 0 and "e0483f" or "fff6e4", 0, a, 0, "f" }) end
	-- a fork, a knife, a glass of soda and salt, all huge
	for _, q in ipairs({ { "b", -130, 66, 20, 7, 3, 90, "dfe6ee", 0, 0.2, 0, "m" }, { "b", 136, 66, -10, 9, 2, 100, "dfe6ee", 0, -0.15, 0, "m" }, { "c", -96, 92, -104, 36, 58, 36, "8fd6ff", 0, 0, 0, "l" }, { "c", -96, 84, -104, 32, 40, 32, "7a3a1f" }, { "c", -88, 118, -98, 3, 60, 3, "ff4b4b", 0.1, 0, -0.2 }, { "c", 104, 82, -104, 22, 38, 22, "f4fbff", 0, 0, 0, "l" }, { "c", 104, 104, -104, 23, 8, 23, "9aa3b2", 0, 0, 0, "m" }, { "s", 60, 70, 126, 22, 16, 22, "e04a32" }, { "s", 84, 68, 116, 18, 13, 18, "e04a32" }, { "s", -70, 67, 128, 13, 11, 13, "2f3a2a" } }) do table.insert(L, q) end
	Kit.static(L, CFrame.new(), 1, room, true)
	-- the balcony
	Kit.static({ { "b", 0, 119, 160, 90, 4, 40, "a8653a", 0, 0, 0, "w" }, { "b", 0, 124, 140.6, 90, 6, 1, "e8edf3", 0, 0, 0, "l" }, { "b", 0, 128, 140.6, 90, 1, 1.6, "ffd23f" }, { "b", -45, 130, 160, 1.4, 20, 40, "d8402c" }, { "b", 45, 130, 160, 1.4, 20, 40, "d8402c" }, { "b", 0, 137, 180, 92, 36, 2, "fff0d8" }, { "b", 0, 88, 172, 12, 62, 12, "8a4a2c", 0, 0, 0, "w" } }, CFrame.new(), 1, room, true)
	for i = -4, 4 do Kit.static({ { "b", i * 10, 152, 170, 10, 0.8, 22, i % 2 == 0 and "e0483f" or "ffffff", 0.3 } }, CFrame.new(), 1, room, false) end
	B.sign(room, Vector3.new(44, 9, 0.6), CFrame.new(0, 146, 178.6), "LAST SLICE", "ffd23f", "c9201f")
	B.boardAt(room, CFrame.new(-28, 122, 178), "MOST WINS")
	for i, h in ipairs(D.HAT) do if i > 1 then local x = 6 + (i - 2) * 5.4 Kit.static({ { "c", x, 122.4, 176, 3, 3, 3, "fff6e4" }, { "s", x, 125, 176, 1.7, 1.7, 1.7, "ffd9b0" } }, CFrame.new(), 1, room, true) Kit.static(h, CFrame.new(x, 125, 176) * CFrame.Angles(0, math.pi, 0), 1, room, false) end end
	-- the hungry giant looking over the table
	Kit.static({ { "s", 0, 150, -250, 170, 170, 130, "f0b48a" }, { "s", -34, 176, -188, 34, 40, 20, "ffffff" }, { "s", 34, 176, -188, 34, 40, 20, "ffffff" }, { "s", -30, 172, -177, 15, 19, 8, "2a1f3a" }, { "s", 30, 172, -177, 15, 19, 8, "2a1f3a" }, { "s", 0, 148, -178, 28, 24, 26, "e89a70" }, { "s", 0, 112, -186, 76, 30, 20, "7a1f2a" }, { "b", 0, 121, -178, 50, 7, 8, "ffffff" }, { "b", -34, 204, -186, 34, 7, 8, "5a3020", 0, 0, -0.2 }, { "b", 34, 204, -186, 34, 7, 8, "5a3020", 0, 0, 0.2 }, { "s", 0, 226, -258, 150, 60, 116, "5a3020" }, { "b", 0, 40, -262, 230, 90, 90, "4b8dff", 0, 0, 0, "f" }, { "b", 0, 78, -212, 74, 60, 6, "ffffff", 0.2, 0, 0, "f" } }, CFrame.new(), 1, room, false)
	local s = Instance.new("SpawnLocation")
	s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration = true, Vector3.new(40, 1, 14), CFrame.new(0, 121.4, 156), 1, false, true, 0
	s.Parent = room
end
room.Parent = workspace
---------------------------------------------------------------- the pizza
local pizza, slices, kind -- slices[i] = { parts = { {part, offset} }, state = "ok" | "warn" | "gone" }
local turn = 0
local function wedge(i, k, R) -- one slice, made of three wide blocks that get wider towards the crust
	local a = (i - 0.5) / D.SLICES * 6.283
	local m = Instance.new("Model")
	m.Name = "Slice" .. i
	local out = {}
	local function part(r0, r1, y, h, c, mat, extra)
		local w = 2 * r1 * math.tan(math.pi / D.SLICES) + (extra or 0)
		local p = Instance.new("Part")
		p.Size, p.Color, p.Material, p.Anchored = Vector3.new(w, h, r1 - r0), hex(c), mat or Enum.Material.SmoothPlastic, true
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		if k.slip then p.CustomPhysicalProperties = PhysicalProperties.new(0.7, 0.02, 0, 100, 1) end
		table.insert(out, { p, CFrame.Angles(0, a, 0) * CFrame.new(0, y, (r0 + r1) / 2), c })
		p.Parent = m
		return p
	end
	local n = 7
	for s = 1, n do local r0, r1 = R * 0.93 * (s - 1) / n, R * 0.93 * s / n part(r0, r1 + 0.05, -1.5 + (i % 2) * 0.02, 3, k.cheese, k.slip and Enum.Material.Ice or Enum.Material.SmoothPlastic) end
	part(R * 0.2, R * 0.95, -3.4, 1.4, k.sauce)
	part(R * 0.92, R, -1.1, 4.6, k.crust, Enum.Material.Sand)
	for t = 1, 3 do -- toppings that lie flat
		local r, g = R * (0.3 + t * 0.17), (rnd:NextNumber() - 0.5) * 0.3
		local p = Instance.new("Part")
		p.Shape, p.Size, p.Color, p.Material, p.Anchored, p.CanCollide, p.CanQuery = Enum.PartType.Cylinder, Vector3.new(0.4, 6.5, 6.5), hex(k.spot), Enum.Material.SmoothPlastic, true, false, false
		table.insert(out, { p, CFrame.Angles(0, a + g, 0) * CFrame.new(0, 0.12, r) * CFrame.Angles(0, 0, math.pi / 2), k.spot })
		p.Parent = m
	end
	m.Parent = pizza
	return { parts = out, state = "ok", a = a, m = m, y = 0 }
end
local function lay(s) local base = CFrame.new(AT + Vector3.new(0, s.y, 0)) * CFrame.Angles(0, turn, 0) for _, q in ipairs(s.parts) do q[1].CFrame = base * q[2] end end
local function bake(k)
	if pizza then pizza:Destroy() end
	pizza = Instance.new("Folder")
	pizza.Name, turn, kind = "Pizza", 0, k
	slices = {}
	for i = 1, D.SLICES do slices[i] = wedge(i, k, D.R * (k.small or 1)) lay(slices[i]) end
	pizza.Parent = workspace
end
local function radius() return D.R * (kind.small or 1) end
local function sliceAt(p) local d = p - AT return math.floor(((math.atan2(d.X, d.Z) - turn) % 6.283185) / 6.283185 * D.SLICES) % D.SLICES + 1, math.sqrt(d.X * d.X + d.Z * d.Z) end
local function spot(i, r) local a = (i - 0.5) / D.SLICES * 6.283 + turn return AT + Vector3.new(math.sin(a) * r, 0, math.cos(a) * r) end
---------------------------------------------------------------- toppings: players and computer players
local list, phase, clock, left0, round = {}, "wait", 5, 0, 0
local stuff = nil
local function clearStuff() if stuff then stuff:Destroy() end stuff = Instance.new("Folder") stuff.Name = "Stuff" stuff.Parent = workspace end
clearStuff()
local function hat(c, i) local old = c:FindFirstChild("Hat") if old then old:Destroy() end local head = c:FindFirstChild("Head") or c:FindFirstChild("HumanoidRootPart") local h = D.HAT[i] if head and h and #h > 0 then local m = Instance.new("Model") m.Name = "Hat" m.Parent = c Kit.stick(h, head, CFrame.new(), 1, m) end end
local function bot(n)
	local c = Instance.new("Model")
	local root = Instance.new("Part")
	root.Name, root.Size, root.Transparency = "HumanoidRootPart", Vector3.new(2.2, 2.2, 1.8), 1
	root.Parent = c
	local hum = Instance.new("Humanoid")
	hum.RigType, hum.HipHeight, hum.RequiresNeck, hum.BreakJointsOnDeath, hum.UseJumpPower, hum.JumpPower = Enum.HumanoidRigType.R15, 1.9, false, false, true, 46
	hum.Parent = c
	local i = (n - 1) % #D.BOT + 1
	local col = D.BOT[i]
	c.Name = D.NAMES[i]
	hum.DisplayName = D.NAMES[i]
	Kit.stick({ { "s", 0, 0, 0, 3.6, 3.8, 3.2, col }, { "s", 0.7, 0.6, -1.35, 1, 1.25, 0.6, "ffffff" }, { "s", -0.7, 0.6, -1.35, 1, 1.25, 0.6, "ffffff" }, { "s", 0.65, 0.55, -1.62, 0.5, 0.65, 0.3, "20242e" }, { "s", -0.65, 0.55, -1.62, 0.5, 0.65, 0.3, "20242e" }, { "s", 0, -0.45, -1.55, 1, 0.5, 0.3, "5a1f2a" }, { "c", 0.8, -2.3, 0, 0.8, 1.4, 0.8, col }, { "c", -0.8, -2.3, 0, 0.8, 1.4, 0.8, col }, { "s", 0.8, -2.9, -0.25, 1.1, 0.6, 1.6, "ffffff" }, { "s", -0.8, -2.9, -0.25, 1.1, 0.6, 1.6, "ffffff" }, { "s", 2, -0.3, -0.4, 0.9, 0.9, 1.4, col }, { "s", -2, -0.3, -0.4, 0.9, 0.9, 1.4, col } }, root, CFrame.new(0, 0.1, 0), 1, c)
	hat(c, rnd:NextInteger(1, #D.HAT))
	c.PrimaryPart = root
	return c, root, hum
end
local function left() local n = 0 for _, t in ipairs(list) do if t.alive then n += 1 end end return n end
local function legs(t) return (t.plr and 20 + B.level(t.plr, "legs") * 0.55 or t.run) * (t.power == "chili" and 1.5 or 1) end
local function pace(t) if t.hum and t.hum.Parent then local s = phase == "count" and 0 or legs(t) if t.hum.WalkSpeed ~= s then t.hum.WalkSpeed = s end end end
local function kick(t, v) if t.plr then B.tell(t.plr, "kick", v) elseif t.root.Parent then t.root.AssemblyLinearVelocity = v t.stun = os.clock() + 0.55 end end
local function home(plr)
	local r, h = B.body(plr)
	if r then r.Anchored = false r.CFrame = HOME * CFrame.new(rnd:NextInteger(-16, 16), 0, 4) r.AssemblyLinearVelocity = Vector3.zero h.WalkSpeed = 18 h.UseJumpPower = true h.JumpPower = 50 end
	plr:SetAttribute("In", nil)
end
local function info() local names = {} for i, t in ipairs(list) do names[i] = { t.name, t.alive } end B.all("left", left(), #list) end
local function out(t)
	if not t.alive then return end
	if t.plr and not t.saved and B.level(t.plr, "luck") > 0 and left() > 1 then -- second chance: bounce back onto the pizza
		t.saved = true
		local ok = {}
		for i, s in ipairs(slices) do if s.state == "ok" then table.insert(ok, i) end end
		if #ok > 0 and t.root.Parent then t.root.CFrame = CFrame.new(spot(ok[rnd:NextInteger(1, #ok)], radius() * 0.5) + Vector3.new(0, 14 + 3 * B.level(t.plr, "luck"), 0)) B.tell(t.plr, "kick", Vector3.zero) B.say(t.plr, "Second chance!", "8dff7a") return end
	end
	t.alive = false
	local place = left() + 1
	local by = t.hitBy and os.clock() - t.hitAt < 5 and t.hitBy
	if by and by.plr and by.plr.Parent then B.add(by.plr, "Shoves", 1) B.count(by.plr, "ko", 1) B.earn(by.plr, 8) B.tell(by.plr, "ko", t.name) by.kos += 1 end
	B.all("off", t.name, by and by.name or nil)
	if t.plr then
		if place <= 3 then B.count(t.plr, "top3", 1) end
		local pay = B.earn(t.plr, (6 + (#list - place) * 4) * (1 + 0.15 * B.level(t.plr, "tips")))
		B.tell(t.plr, "out", place, #list, pay)
		home(t.plr)
	elseif t.char then t.char:Destroy() end
	info()
end
local function shove(t, dir)
	local now = os.clock()
	if phase ~= "fight" or not t.alive or now < t.next then return end
	t.next = now + 0.7
	local at = t.root.Position
	B.all("shove", t.plr and t.plr.UserId or 0, at, dir)
	local power = (t.plr and 50 + B.level(t.plr, "shove") * 3.4 or t.str) * (t.power == "garlic" and 2 or 1) * (kind.push or 1)
	for _, o in ipairs(list) do
		if o ~= t and o.alive and o.root.Parent then
			local d = o.root.Position - at
			local flat = Vector3.new(d.X, 0, d.Z)
			if flat.Magnitude < (t.power == "garlic" and 15 or 9) and math.abs(d.Y) < 7 and (flat.Magnitude < 2.5 or flat.Unit:Dot(dir) > 0.25) then
				if o.power ~= "cheese" then
					local k = power / (o.plr and 1 + B.level(o.plr, "heavy") * 0.045 or 1)
					local v = (flat.Magnitude > 0.5 and (flat.Unit + dir).Unit or dir) * k
					kick(o, v + Vector3.new(0, 24, 0))
					o.hitBy, o.hitAt = t, now
				end
				B.all("bonk", o.root.Position)
			end
		end
	end
end
function B.on.shove(plr, p, dir)
	if typeof(dir) ~= "Vector3" or dir ~= dir then return end
	dir = Vector3.new(dir.X, 0, dir.Z)
	if dir.Magnitude < 0.1 then return end
	for _, t in ipairs(list) do if t.plr == plr then shove(t, dir.Unit) end end
end
local function start()
	local ready = {}
	for plr, p in pairs(B.people) do if p.hello and B.body(plr) then table.insert(ready, plr) end end
	if #ready == 0 then clock = 2 return end
	round += 1
	local first = false
	for _, plr in ipairs(ready) do if B.stat(plr, "Rounds") == 0 then first = true end end
	local k = D.PIZZA[first and 1 or (round - 1) % #D.PIZZA + 1]
	bake(k)
	clearStuff()
	workspace.Gravity = k.gravity or 196.2
	list = {}
	for _, plr in ipairs(ready) do if #list < 16 then local r, h, c = B.body(plr) table.insert(list, { plr = plr, name = plr.DisplayName, root = r, hum = h, char = c }) end end
	local best = 0
	for _, plr in ipairs(ready) do best = math.max(best, B.stat(plr, "Wins")) end
	local hard = math.clamp(best / 40, 0, 1) -- they get better as you win more
	local o = rnd:NextInteger(0, 20)
	for i = #list + 1, D.SEATS do local c, r, h = bot(i + o) c.Parent = stuff table.insert(list, { name = c.Name, root = r, hum = h, char = c, run = 16 + hard * 6 + rnd:NextNumber() * 2, str = 40 + hard * 30, wit = 0.45 + hard * 0.45 + rnd:NextNumber() * 0.1 }) end
	for i, t in ipairs(list) do
		t.alive, t.next, t.kos, t.think = true, 0, 0, 0
		local a = i / #list * 6.283
		t.root.CFrame = CFrame.lookAt(AT + Vector3.new(math.sin(a) * radius() * 0.6, 4, math.cos(a) * radius() * 0.6), AT + Vector3.new(0, 4, 0))
		t.root.AssemblyLinearVelocity = Vector3.zero
		if t.plr then t.hum.UseJumpPower = true t.hum.JumpPower = 50 t.plr:SetAttribute("In", true) hat(t.char, B.people[t.plr].s.look) B.add(t.plr, "Rounds", 1) else t.root:SetNetworkOwner(nil) end
	end
	phase, clock = "count", 3.4
	for _, t in ipairs(list) do pace(t) end
	B.all("round", k.n, k.d, round)
	info()
	left0 = 0
end
local eat, power, bang, roll, shakes = 0, 0, 0, 0, 0
local function finish()
	phase, clock = "over", 6
	local w
	for _, t in ipairs(list) do if t.alive then w = t end end
	if w and w.plr then
		local pay = B.earn(w.plr, (60 + w.kos * 5) * (1 + 0.15 * B.level(w.plr, "tips")))
		B.add(w.plr, "Wins", 1) B.count(w.plr, "win", 1) B.count(w.plr, "top3", 1)
		B.tell(w.plr, "won", pay)
	end
	for _, t in ipairs(list) do if t.plr and t.plr.Parent then B.count(t.plr, "round", 1) end end
	B.all("over", w and w.name or "Nobody", w and w.plr and w.plr.UserId or 0)
end
---------------------------------------------------------------- computer toppings think
local function think(t, dt)
	local now = os.clock()
	if t.stun and now < t.stun then return end
	t.think -= dt
	local at = t.root.Position
	local i, r = sliceAt(at)
	local s = slices[i]
	if t.think <= 0 then
		t.think = 0.25 + rnd:NextNumber() * 0.35
		local bad = s.state ~= "ok" and rnd:NextNumber() < t.wit
		if bad then -- run to the nearest safe slice
			local best, bd
			for j, q in ipairs(slices) do if q.state == "ok" then local d = (spot(j, math.clamp(r, 16, radius() * 0.7)) - at).Magnitude if not bd or d < bd then best, bd = j, d end end end
			if best then t.go = spot(best, math.clamp(r, 16, radius() * 0.65)) t.think = 0.5 end
		elseif r > radius() * 0.78 then t.go = spot(i, radius() * 0.45)
		else
			local foe, fd
			for _, o in ipairs(list) do if o ~= t and o.alive and o.root.Parent then local d = (o.root.Position - at).Magnitude + rnd:NextNumber() * 16 if not fd or d < fd then foe, fd = o, d end end end
			if foe and rnd:NextNumber() < 0.75 then t.go, t.foe = foe.root.Position, foe
			else local j = rnd:NextInteger(1, D.SLICES) if slices[j].state == "ok" then t.go = spot(j, radius() * (0.25 + rnd:NextNumber() * 0.4)) end t.foe = nil end
		end
	end
	if t.go then t.hum:MoveTo(t.go) end
	if t.foe and t.foe.alive and t.foe.root.Parent then
		local d = t.foe.root.Position - at
		if d.Magnitude < 7.5 and now > t.next and rnd:NextNumber() < dt * (1.4 + t.wit * 2) then local f = Vector3.new(d.X, 0, d.Z) if f.Magnitude > 0.2 then shove(t, f.Unit) end end
	end
end
local function drop() -- something good to grab
	local ok = {}
	for i, s in ipairs(slices) do if s.state == "ok" then table.insert(ok, i) end end
	if #ok == 0 then return end
	local q = D.POWER[rnd:NextInteger(1, #D.POWER)]
	local at = spot(ok[rnd:NextInteger(1, #ok)], radius() * (0.25 + rnd:NextNumber() * 0.5)) + Vector3.new(0, 3, 0)
	local m = Kit.static({ { "s", 0, 0, 0, 3.4, 3.4, 3.4, q.c, 0, 0, 0, "n" }, { "t", 0, 0, 0, 5.4, 5.4, 0.6, "ffffff", 1.571 } }, CFrame.new(at), 1, stuff, false)
	m.Name = "Power"
	m:SetAttribute("Id", q.id)
	task.delay(12, function() m:Destroy() end)
end
local rolling = {}
Run.Heartbeat:Connect(function(dt)
	dt = math.min(dt, 0.1)
	clock -= dt
	if phase == "wait" then
		if clock <= 0 then start() elseif math.ceil(clock) ~= left0 then left0 = math.ceil(clock) B.all("wait", left0) end
		return
	end
	if kind.spin and phase == "fight" then
		turn += kind.spin * dt
		for _, s in ipairs(slices) do if s.state ~= "gone" then lay(s) end end
		for _, t in ipairs(list) do if t.alive and not t.plr and t.root.Parent and t.root.Position.Y < AT.Y + 6 then local d = t.root.Position - AT local v = CFrame.Angles(0, kind.spin * dt, 0) * d t.root.CFrame += Vector3.new(v.X - d.X, 0, v.Z - d.Z) end end
	end
	for _, s in ipairs(slices) do if s.state == "gone" and s.y < 300 then s.v = (s.v or 0) + dt * 30 s.y += s.v * dt * 3 if s.y >= 300 then s.m:Destroy() else lay(s) end end end
	if phase == "count" then if clock <= 0 then phase = "fight" eat, power, bang, roll, shakes = 7, 5, 4, 3, 0 for _, t in ipairs(list) do pace(t) end B.all("go") end return end
	if phase == "over" then
		if clock <= 0 then
			for _, t in ipairs(list) do if t.plr and t.plr.Parent then if t.alive then home(t.plr) end elseif t.char and not t.plr then t.char:Destroy() end end
			list, phase, clock, left0 = {}, "wait", D.WAIT, 0
			workspace.Gravity = 196.2
			clearStuff() rolling = {}
		end
		return
	end
	-- the giant eats a slice
	eat -= dt
	if eat <= 0 then
		local ok = {}
		for i, s in ipairs(slices) do if s.state == "ok" then table.insert(ok, i) end end
		if #ok > 1 then
			local i = ok[rnd:NextInteger(1, #ok)]
			local s = slices[i]
			s.state = "warn"
			local quick = kind.quick or 1
			local time = 3.4 * math.max(0.6, quick)
			B.all("warn", i, time)
			task.spawn(function()
				local e = os.clock() + time
				local n = 0
				while os.clock() < e and s.m.Parent do n += 1 for _, q in ipairs(s.parts) do q[1].Color = n % 2 == 1 and Color3.fromRGB(255, 60, 60) or hex(q[3]) end task.wait(0.22) end
				if not s.m.Parent then return end
				s.state, s.y = "gone", 0
				for _, q in ipairs(s.parts) do q[1].CanCollide = false q[1].Color = hex(q[3]) end
				B.all("eat", i)
			end)
			eat = (#ok > 8 and 6.5 or #ok > 4 and 5.5 or 5) * quick
		else -- one slice left: the giant shakes the table, harder every time
			shakes += 1
			eat = 3
			B.all("shake", shakes)
			local one = rnd:NextNumber() * 6.283
			for i, t in ipairs(list) do if t.alive and t.root.Parent then local g = one + i * 2.4 kick(t, Vector3.new(math.sin(g), 0, math.cos(g)) * (16 + shakes * 9) + Vector3.new(0, 26 + shakes * 3, 0)) end end
		end
	end
	power -= dt
	if power <= 0 then power = 7 drop() end
	if kind.burst then
		bang -= dt
		if bang <= 0 then
			bang = kind.burst
			local i = rnd:NextInteger(1, D.SLICES)
			local aim = list[rnd:NextInteger(1, #list)]
			local at = aim.alive and aim.root.Parent and rnd:NextNumber() < 0.5 and Vector3.new(aim.root.Position.X, AT.Y, aim.root.Position.Z) or spot(i, radius() * (0.2 + rnd:NextNumber() * 0.65))
			B.all("hot", at, 1.1)
			task.delay(1.1, function() if phase ~= "fight" then return end B.all("bang", at) for _, t in ipairs(list) do if t.alive and t.root.Parent then local d = t.root.Position - at if Vector3.new(d.X, 0, d.Z).Magnitude < 8 and math.abs(d.Y) < 9 then local f = Vector3.new(d.X, 0, d.Z) kick(t, (f.Magnitude > 0.3 and f.Unit or Vector3.xAxis) * 48 + Vector3.new(0, 62, 0)) end end end end)
		end
	end
	if kind.olives then
		roll -= dt
		if roll <= 0 then
			roll = kind.olives
			local a = rnd:NextNumber() * 6.283
			local dir = -Vector3.new(math.sin(a), 0, math.cos(a))
			dir = (CFrame.Angles(0, (rnd:NextNumber() - 0.5) * 0.7, 0) * dir)
			local p = Instance.new("Part")
			p.Shape, p.Size, p.Color, p.Material, p.Anchored, p.CanCollide = Enum.PartType.Ball, Vector3.one * 8, hex("2f3a2a"), Enum.Material.SmoothPlastic, true, false
			p.Position = AT + Vector3.new(math.sin(a), 0, math.cos(a)) * (radius() + 14) + Vector3.new(0, 4, 0)
			p.Parent = stuff
			table.insert(rolling, { p = p, dir = dir, hit = {}, t = 0 })
		end
		for i = #rolling, 1, -1 do
			local o = rolling[i]
			o.t += dt
			o.p.CFrame = CFrame.new(o.p.Position + o.dir * 42 * dt) * CFrame.Angles(o.t * 7, 0, 0)
			for _, t in ipairs(list) do if t.alive and not o.hit[t] and t.root.Parent and (t.root.Position - o.p.Position).Magnitude < 5.6 then o.hit[t] = true kick(t, o.dir * 58 + Vector3.new(0, 30, 0)) end end
			if o.t > 4.5 then o.p:Destroy() table.remove(rolling, i) end
		end
	end
	for _, t in ipairs(list) do
		if t.alive then
			if t.plr and (not t.plr.Parent or not t.root.Parent or t.hum.Health <= 0) or not t.root.Parent then t.alive = false info()
			elseif t.root.Position.Y < AT.Y - 16 then out(t)
			else
				if t.power and os.clock() > t.till then t.power = nil if t.plr then t.plr:SetAttribute("Power", nil) end end
				for _, m in ipairs(stuff:GetChildren()) do
					if m.Name == "Power" and (m:GetPivot().Position - t.root.Position).Magnitude < 6 then
						for _, q in ipairs(D.POWER) do if q.id == m:GetAttribute("Id") then t.power, t.till = q.id, os.clock() + q.t if t.plr then t.plr:SetAttribute("Power", q.id) B.say(t.plr, q.n, q.c) B.count(t.plr, "power", 1) end end end
						B.all("grab", m:GetPivot().Position)
						m:Destroy()
					end
				end
				pace(t)
				if not t.plr then think(t, dt) end
			end
		end
	end
	if left() <= 1 then finish() end
end)
B.dressed = function(plr) local _, _, c = B.body(plr) if c then hat(c, B.people[plr].s.look) end end
table.insert(B.ready, function(plr) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid", 5) task.wait(0.4) plr:SetAttribute("In", nil) B.dressed(plr) end) end)
bake(D.PIZZA[1])
B.start(D.CFG)
