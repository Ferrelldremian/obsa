-- Look Busy!: the server knows who is having fun, where the bosses look and who gets caught
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, hex, W = Random.new(), Kit.hex, workspace
local world, room = Instance.new("Folder"), nil
world.Name = "World"
world.Parent = W
local function build(n) -- the workplace of this week
	if room then room:Destroy() end
	room = Instance.new("Folder")
	local P = D.PLACES[n]
	local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, room, solid ~= false) end
	put({ { "b", 0, -1, 0, 88, 2, 74, P.floor }, { "b", 0, 0.03, -14, 88, 0.06, 7, P.floor2 }, { "b", 0, 0.03, 8, 88, 0.06, 7, P.floor2 }, { "b", 0, 0.03, 29, 88, 0.06, 7, P.floor2 }, { "b", 43, 9, 0, 2, 20, 74, P.wall }, { "b", -43, 9, 0, 2, 20, 74, P.wall }, { "b", 24.5, 9, -36, 39, 20, 2, P.wall }, { "b", -24.5, 9, -36, 39, 20, 2, P.wall }, { "b", 0, 16, -36, 10, 6, 2, P.wall }, { "b", 0, 1, -34.8, 84, 2, 0.4, P.trim }, { "b", 41.8, 1, 0, 0.4, 2, 72, P.trim }, { "b", -41.8, 1, 0, 0.4, 2, 72, P.trim }, { "b", 0, 6, -44, 12, 14, 1, "2b2140" }, { "b", 0, -1, -40, 12, 2, 8, P.floor2 }, { "b", 5.6, 6.5, -35.6, 1.2, 13, 2.6, P.trim }, { "b", -5.6, 6.5, -35.6, 1.2, 13, 2.6, P.trim }, { "b", 0, 13.4, -35.6, 12.4, 1.2, 2.6, P.trim } })
	if n == 1 then
		put({ { "b", 30, 10, -34.7, 16, 8, 0.4, "bfe8ff", 0, 0, 0, "n" }, { "b", 30, 10, -34.4, 0.5, 8, 0.4, "ffffff" }, { "c", 38, 2, -30, 3, 4, 3, "d9703f" }, { "s", 38, 6, -30, 6, 6, 6, "3f9a45" }, { "c", -38, 2, -30, 3, 4, 3, "d9703f" }, { "s", -38, 6, -30, 6, 6, 6, "3f9a45" }, { "b", 39, 4, 12, 4, 8, 6, "8a94a8" }, { "b", 36.9, 5.6, 12, 0.3, 2, 4, "c9ccd8" }, { "b", 36.9, 2.6, 12, 0.3, 2, 4, "c9ccd8" }, { "c", -39, 2.4, 14, 2.6, 5, 2.6, "ffffff" }, { "c", -39, 6.4, 14, 3, 3.4, 3, "7fd0ff", 0, 0, 0, "l" } })
	elseif n == 2 then
		put({ { "s", 32, 7, -33, 14, 14, 9, "c9703f", 0, 0, 0, "r" }, { "s", 32, 5, -29.6, 7, 5, 3, "2b1a14" }, { "s", 32, 4, -28.6, 4, 2.4, 2, "ff8a2f", 0, 0, 0, "n" }, { "c", 32, 16, -33, 3, 6, 3, "c9703f", 0, 0, 0, "r" }, { "c", -34, 3, -28, 8, 0.8, 8, "e8b060" }, { "c", -34, 3.5, -28, 7, 0.4, 7, "e8402f" }, { "c", -34, 3.8, -28, 6.4, 0.3, 6.4, "ffe07a" }, { "c", -34, 1.4, -28, 1.4, 2.8, 1.4, "8a90a0" }, { "b", 40, 5, 12, 3, 10, 9, "d9dde8", 0, 0, 0, "m" }, { "b", -40, 9, 12, 3, 1, 12, "b0764a" }, { "c", -40, 11, 15, 2.4, 3, 2.4, "e0302f" }, { "c", -40, 11, 11, 2.4, 3, 2.4, "3fae6a" }, { "c", -40, 11, 7, 2.4, 3, 2.4, "ffd23f" } })
	elseif n == 3 then
		put({ { "b", 26, 10, -34.7, 26, 9, 0.4, "14102c" }, { "s", 30, 11, -34.6, 5, 5, 0.6, "ff9a5a", 0, 0, 0, "n" }, { "s", 19, 8, -34.6, 2, 2, 0.6, "9ff0ff", 0, 0, 0, "n" }, { "b", -26, 10, -34.7, 26, 9, 0.4, "14102c" }, { "s", -22, 12, -34.6, 3, 3, 0.6, "ffe45c", 0, 0, 0, "n" }, { "s", -32, 9, -34.6, 6, 6, 0.6, "4bb3ff", 0, 0, 0, "n" }, { "c", 38, 6, 12, 5, 12, 5, "4bffd0", 0, 0, 0, "l" }, { "s", 38, 6, 12, 2.6, 3.4, 2.6, "8dff7a" }, { "c", 38, 0.6, 12, 6, 1.2, 6, "8a94a8" }, { "c", 38, 12, 12, 6, 1.2, 6, "8a94a8" }, { "b", -40, 5, 12, 3, 10, 12, "3a4460" }, { "b", -38.4, 7, 14, 0.3, 2, 3, "ff4b5f", 0, 0, 0, "n" }, { "b", -38.4, 4, 10, 0.3, 2, 5, "4bffd0", 0, 0, 0, "n" } })
	else
		for _, x in ipairs({ 24, -24 }) do put({ { "b", x, 8, -33, 30, 16, 3, "6f452c", 0, 0, 0, "w" } }) for r = 0, 2 do for i = 0, 12 do put({ { "b", x - 13 + i * 2.1, 3 + r * 5, -31.4, 1.5, 3.4 + i * 7 % 3 * 0.4, 0.6, ({ "c9403a", "3f8f5a", "4b6fc9", "d9a23f", "7d4fae" })[(i * 3 + r) % 5 + 1] } }, nil, false) end end end
		put({ { "c", 38, 3, 12, 1, 6, 1, "ffd23f" }, { "s", 38, 8, 12, 6, 6, 6, "4b8dff" }, { "t", 38, 8, 12, 9, 9, 0, "ffd23f" }, { "b", -39, 4, 12, 5, 8, 6, "8a5a3c" }, { "s", -39, 9.6, 12, 3.6, 4, 3.6, "f2ead8" } })
	end
	for i, at in ipairs(D.DESKS) do -- desks: top, legs, a computer that faces its worker
		put({ { "b", 0, 3, -2.6, 9, 0.5, 4.6, P.desk, 0, 0, 0, "w" }, { "b", 4, 1.4, -2.6, 0.6, 2.8, 4, P.desk, 0, 0, 0, "w" }, { "b", -4, 1.4, -2.6, 0.6, 2.8, 4, P.desk, 0, 0, 0, "w" }, { "b", 0, 1.8, -4.7, 8, 2.4, 0.3, P.trim }, { "b", 1.8, 4.9, -3.7, 3.6, 2.5, 0.3, "2b2f3a" }, { "b", 1.8, 3.6, -3.7, 0.5, 0.8, 0.4, "2b2f3a" }, { "b", 1.6, 3.35, -1.6, 2.6, 0.2, 0.9, "3a3f4c" }, { "c", -3.4, 3.7, -1.6, 0.8, 0.9, 0.8, "ffffff" }, { "b", -2.6, 3.4, -3.4, 1.6, 0.3 + i % 3 * 0.3, 2, "ffffff" } }, CFrame.new(at))
	end
	B.sign(room, Vector3.new(26, 3, 0.4), CFrame.new(-24, 15.6, -34.6) * CFrame.Angles(0, math.pi, 0), "WELCOME TO THE " .. P.n:upper(), "ffe45c")
	room.Parent = world
end
local roof = Instance.new("Part") roof.Anchored, roof.Transparency, roof.CanQuery, roof.Size, roof.CFrame, roof.Parent = true, 1, false, Vector3.new(100, 1, 90), CFrame.new(0, 30, 0), world
B.boardAt(world, CFrame.new(24, 3.4, -34.5) * CFrame.Angles(0, math.pi, 0), "BEST TIME WASTERS")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(20, 1, 3), CFrame.new(0, 0.6, 33), 0, world end
---------------------------------------------------------------- workers: people first, robots of flesh and paper fill the rest
local BOTS = { "Gary", "Linda", "Bob", "Priya", "Kenji", "Olga", "Tito", "Mabel" }
local seats = {} -- seat number -> { plr or bot, fun, on, act, since, hide, strikes, out }
local function clear(i, who) seats[i] = { plr = who, bot = not who and BOTS[i] or nil, fun = 0, strikes = 0, act = 1, since = 0, hide = 0 } end
for i = 1, #D.DESKS do clear(i) end
local function seatOf(plr) for i, s in ipairs(seats) do if s.plr == plr then return i, s end end end
local function show(i) -- everybody sees every desk
	local s = seats[i]
	W:SetAttribute("S" .. i, ("%s|%d|%d|%d|%d|%d|%d"):format(s.plr and tostring(s.plr.UserId) or s.bot, s.on and 1 or 0, s.act, math.floor(s.fun), s.strikes, s.out and 1 or 0, s.plr and s.plr:GetAttribute("Look") or i % 4 + 1))
end
local function sit(plr)
	local i = seatOf(plr)
	local r, h = B.body(plr)
	if not i or not r then return end
	h.WalkSpeed, h.JumpPower, h.JumpHeight = 0, 0, 0
	h.Sit = true
	r.Anchored = true
	r.CFrame = CFrame.new(D.DESKS[i] + Vector3.new(0, 2.2 + r.Size.Y / 2 + (h.RigType == Enum.HumanoidRigType.R15 and 0 or 0.4), 1.6))
end
table.insert(B.ready, function(plr)
	local spot for i, s in ipairs(seats) do if not s.plr then spot = i break end end
	if not spot then return end
	clear(spot, plr) show(spot)
	plr:SetAttribute("Seat", spot)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.3) sit(plr) end)
	sit(plr)
end)
table.insert(B.gone, function(plr) local i = seatOf(plr) if i then clear(i) show(i) end end)
B.dressed = function(plr) local i = seatOf(plr) if i then show(i) end end
---------------------------------------------------------------- having fun
local state, day, week = "break", 0, 1
local function unlocked(plr, a) return D.ACTS[a] and B.stat(plr, "Earned") >= D.ACTS[a].at end
function B.on.act(plr, p, a) local i, s = seatOf(plr) if s and type(a) == "number" and unlocked(plr, a) and not s.on then s.act = a show(i) end end
function B.on.goof(plr, p, on)
	local i, s = seatOf(plr)
	if not s or s.out or state ~= "work" then return end
	local t = os.clock()
	if on == true and not s.on and t > s.hide then s.on, s.since, s.tripled = true, t, nil show(i)
	elseif on ~= true and s.on then s.on = false s.hide = t + D.ACTS[s.act].stop * (1 - 0.08 * B.level(plr, "fast")) s.left = t show(i) end
end
local noise = nil -- the last loud thing: bosses go and look
function B.on.throw(plr, p, to)
	local i, s = seatOf(plr)
	local t = os.clock()
	if not s or s.out or state ~= "work" or t < (p.throwAt or 0) or type(to) ~= "number" or not seats[to] or to == i then return end
	p.throwAt = t + 12 - B.level(plr, "throw")
	B.count(plr, "throw")
	B.all("paper", i, to)
	task.delay(0.6, function() noise = { at = D.DESKS[to], t = os.clock() } end)
end
---------------------------------------------------------------- the bosses
local bosses = {}
local function newBoss(q, k)
	local part = Instance.new("Part")
	part.Name, part.Anchored, part.CanCollide, part.CanQuery, part.Transparency, part.Size, part.CFrame = "Boss", true, false, false, 1, Vector3.one, CFrame.new(D.DOOR + Vector3.new(0, 0, -9))
	part:SetAttribute("Kind", table.find(D.BOSSES, q)) part:SetAttribute("Mood", "away") part:SetAttribute("Look", 0) part:SetAttribute("Door", false)
	part.Parent = world
	local b = { q = q, part = part, k = k, eyes = false }
	table.insert(bosses, b)
	return b
end
local function mood(b, m) b.part:SetAttribute("Mood", m) end
local function face(b, a, secs) -- turn towards an angle
	local from = b.face or 0
	local d = (a - from + math.pi) % (2 * math.pi) - math.pi
	local t0 = os.clock()
	repeat local k = math.min(1, (os.clock() - t0) / secs) b.face = from + d * k b.part:SetAttribute("Look", b.face) task.wait() until k >= 1 or not b.part.Parent
end
local function angle(a, c) return math.atan2(-(c.X - a.X), -(c.Z - a.Z)) end
local function go(b, to, speed)
	local p = b.part
	local from = p.Position
	local len = ((to - from) * Vector3.new(1, 0, 1)).Magnitude
	if len < 0.5 then return end
	if not b.q.spin then face(b, angle(from, to), 0.22) end
	local t0, secs = os.clock(), len / speed
	while p.Parent do
		local k = (os.clock() - t0) / secs
		p.CFrame = CFrame.new(from:Lerp(to, math.min(1, k)))
		if k >= 1 or b.stop and os.clock() < b.stop then break end
		if noise and noise ~= b.heard and os.clock() - noise.t < 3 and b.eyes and b.k == 1 then b.heard = noise b.go = noise.at break end
		task.wait()
	end
	while b.stop and os.clock() < b.stop and p.Parent do task.wait(0.05) end
end
local function stare(b, secs) local e = os.clock() + secs while os.clock() < e and b.part.Parent and state == "work" do task.wait(0.05) end end
local function door(b, open) b.part:SetAttribute("Door", open) end
local function glance(b, a) mood(b, "tell") task.wait(b.q.tell * 0.75) mood(b, "look") face(b, a, 0.22) stare(b, rnd:NextNumber(0.9, 1.7)) end
local function round(b) -- one walk through the room
	local q = b.q
	mood(b, "look") b.eyes = true
	local z = D.AISLE[rnd:NextInteger(1, 3)]
	local side = rnd:NextInteger(0, 1) * 2 - 1
	local path = { Vector3.new(0, 0, -20), Vector3.new(side * 37, 0, D.AISLE[1]), Vector3.new(side * 37, 0, z), Vector3.new(-side * 37, 0, z), Vector3.new(-side * 37, 0, D.AISLE[1]), Vector3.new(0, 0, -20) }
	if rnd:NextNumber() < 0.45 then path = { Vector3.new(0, 0, -20), Vector3.new(side * 9, 0, D.AISLE[1]), Vector3.new(0, 0, D.AISLE[2]), Vector3.new(0, 0, -20) } end
	for _, to in ipairs(path) do
		if state ~= "work" or not b.part.Parent then return end
		go(b, to, q.speed)
		if b.go then -- a paper ball! who threw that?
			local at = b.go
			b.go = nil
			B.all("huh", b.part)
			mood(b, "tell") task.wait(0.35)
			mood(b, "look")
			go(b, Vector3.new(at.X, 0, at.Z + 10), q.speed * 1.4)
			face(b, angle(b.part.Position, at), 0.2)
			stare(b, 1.6)
		elseif rnd:NextNumber() < 0.4 then
			local d = D.DESKS[rnd:NextInteger(1, #D.DESKS)]
			glance(b, angle(b.part.Position, d))
		end
	end
end
local function live(b)
	local q = b.q
	task.wait(b.k == 2 and 6 or 2.5)
	while b.part.Parent and state == "work" do
		-- outside: nobody can be seen
		b.eyes = false mood(b, "away") door(b, false)
		b.part.CFrame = CFrame.new(D.DOOR + Vector3.new(b.k == 2 and 3 or 0, 0, -9))
		b.face = math.pi b.part:SetAttribute("Look", b.face)
		stare(b, rnd:NextNumber(q.away[1], q.away[2]))
		if state ~= "work" then break end
		-- the door handle moves: the only warning
		B.all("knob", q.loud)
		mood(b, "tell")
		task.wait(q.tell)
		if state ~= "work" then break end
		door(b, true)
		go(b, D.DOOR + Vector3.new(b.k == 2 and 2 or 0, 0, 1), 16)
		b.wide, b.eyes = true, true
		mood(b, "look")
		face(b, math.pi, 0.1)
		stare(b, rnd:NextNumber(1.2, 2.4))
		b.wide = false
		if rnd:NextNumber() < 0.68 then
			if q.spin then -- the robot rolls to the middle and its head turns
				go(b, Vector3.new(0, 0, D.AISLE[rnd:NextInteger(1, 2)]), q.speed)
				for _ = 1, rnd:NextInteger(4, 7) do if state ~= "work" then break end B.all("beep") glance(b, rnd:NextNumber(0, 6.28)) end
				go(b, Vector3.new(0, 0, -20), q.speed)
			else round(b) end
		end
		if state ~= "work" then break end
		go(b, D.DOOR + Vector3.new(0, 0, 1), q.speed * 1.2)
		b.eyes = false mood(b, "away")
		go(b, D.DOOR + Vector3.new(0, 0, -6), 14)
		if q.fake and rnd:NextNumber() < q.fake and state == "work" then -- "goodbye!" ... or not
			task.wait(rnd:NextNumber(0.6, 1.3))
			mood(b, "tell") task.wait(q.tell * 0.7)
			go(b, D.DOOR + Vector3.new(0, 0, 1), 20)
			face(b, math.pi, 0.1)
			b.wide, b.eyes = true, true mood(b, "look")
			B.all("haha", b.part)
			stare(b, 1.6)
			b.wide = false
		end
	end
	door(b, false)
end
local function sees(b, at)
	if not b.eyes or b.part:GetAttribute("Mood") ~= "look" then return false end
	local v = (at - b.part.Position) * Vector3.new(1, 0, 1)
	if b.wide then return v.Magnitude < 90 end
	if v.Magnitude > b.q.range then return false end
	local a = b.face or 0
	return Vector3.new(-math.sin(a), 0, -math.cos(a)):Dot(v.Unit) > math.cos(math.rad(b.q.fov / 2)) or v.Magnitude < 5
end
local function caught(i, b)
	local s = seats[i]
	local keep = s.plr and 0.08 * B.level(s.plr, "excuse") or 0
	local lost = math.floor(s.fun * (1 - keep))
	s.fun -= lost
	s.on, s.hide, s.left = false, 0, nil
	s.strikes += 1
	s.out = s.strikes >= 3
	show(i)
	b.stop = os.clock() + 1.5
	B.all("caught", i, b.part, lost, s.strikes, s.out)
	if s.plr then B.add(s.plr, "Caught", 1) end
end
---------------------------------------------------------------- time
task.spawn(function()
	local last = os.clock()
	while true do
		task.wait(0.1)
		local t = os.clock()
		local dt = math.min(0.3, t - last)
		last = t
		if state ~= "work" then continue end
		for i, s in ipairs(seats) do
			local seen for _, b in ipairs(bosses) do if sees(b, D.DESKS[i]) then seen = b break end end
			if s.bot and not s.out then -- bots are lazy, and a bit slow
				if s.on then
					if seen and not s.panic then s.panic = t + (rnd:NextNumber() < 0.75 and 0 or 0.4) end
					local warned = false for _, b in ipairs(bosses) do if b.part:GetAttribute("Mood") ~= "away" then warned = true end end
					if warned and rnd:NextNumber() < dt * 2.6 then s.on = false s.since = t show(i) end
				elseif not seen and t > s.since + 1.5 and rnd:NextNumber() < dt * 0.6 then s.on, s.since, s.panic = true, t, nil if rnd:NextNumber() < 0.3 then s.act = rnd:NextInteger(1, math.min(6, week + 2)) end show(i) end
			end
			if seen and not s.out and (s.on or t < s.hide) then
				if t > (s.grace or 0) then s.grace = t + 2 caught(i, seen) end
			elseif seen and s.left and s.plr then
				if t - s.left < 1.1 then B.count(s.plr, "close") B.tell(s.plr, "phew") s.fun += D.ACTS[s.act].pay * 3 end
				s.left = nil
			end
			if s.on and not s.out then
				local k = D.streak(t - s.since)
				if k >= 3 and not s.tripled then s.tripled = true if s.plr then B.count(s.plr, "streak") end end
				s.fun += D.ACTS[s.act].pay * k * dt * (s.plr and 1 + 0.15 * B.level(s.plr, "fun") or 0.8)
				if t > (s.sent or 0) then s.sent = t + 0.4 show(i) end
			end
		end
	end
end)
task.spawn(function()
	build(1)
	W:SetAttribute("Place", 1)
	while true do
		day = day % #D.BOSSES + 1
		if day == 1 and W:GetAttribute("Day") then week = week + 1 local n = (week - 1) % #D.PLACES + 1 build(n) W:SetAttribute("Place", n) end
		W:SetAttribute("Day", day) W:SetAttribute("Week", week) W:SetAttribute("State", "break")
		for i, s in ipairs(seats) do s.fun, s.strikes, s.out, s.on, s.hide, s.since, s.left = 0, 0, false, false, 0, os.clock(), nil show(i) end
		B.all("morning", day, week)
		local e = os.clock() + D.BREAK
		while os.clock() < e or not next(B.people) do task.wait(0.2) end
		for plr in pairs(B.people) do if not seatOf(plr) then for i, s in ipairs(seats) do if not s.plr then clear(i, plr) plr:SetAttribute("Seat", i) show(i) break end end end sit(plr) end
		state = "work"
		W:SetAttribute("State", "work") W:SetAttribute("Ends", W:GetServerTimeNow() + D.SHIFT)
		B.all("bell", true)
		local q = D.BOSSES[day]
		for k = 1, q.two and 2 or 1 do task.spawn(live, newBoss(q, k)) end
		e = os.clock() + D.SHIFT
		while os.clock() < e do task.wait(0.1) end
		state = "break"
		W:SetAttribute("State", "break")
		for _, b in ipairs(bosses) do b.part:Destroy() end
		bosses = {}
		local best, top = -1, nil
		for i, s in ipairs(seats) do if s.fun > best then best, top = s.fun, i end end
		for i, s in ipairs(seats) do
			local plr = s.plr
			if plr and B.people[plr] then
				local n = B.earn(plr, (10 + s.fun * (day == 5 and 2 or 1) * (i == top and 1.25 or 1)) * (1 + 0.1 * B.level(plr, "over")))
				B.count(plr, "fun", math.floor(s.fun)) B.count(plr, "day")
				if s.strikes == 0 then B.count(plr, "clean") end
				if i == top then B.count(plr, "top") end
				local rec = B.best(plr, "Best", math.floor(s.fun))
				B.tell(plr, "done", n, math.floor(s.fun), i == top, rec, s.strikes)
			end
		end
		B.all("bell", false, top)
		task.wait(6)
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestDay"):Connect(function() day = W:GetAttribute("TestDay") - 1 end) end -- for testing in Studio only
B.start(D.CFG)
