-- Wall Panic!: the server builds the walls, checks every pose and counts who is left
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, F = Random.new(), workspace, D.FLOOR
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- a stage over a pool of slime, and seats for the crowd
local set = put({ { "b", 0, F - 2, 0, D.WIDE, 4, 24, "ffffff" }, { "b", 0, F - 4.6, 0, D.WIDE - 4, 2, 20, "7d5cff" }, { "b", 0, F + 0.04, 11, D.WIDE, 0.1, 1.4, "ff5fa8", 0, 0, 0, "n" }, { "b", 0, F + 0.04, -11, D.WIDE, 0.1, 1.4, "ff5fa8", 0, 0, 0, "n" }, { "b", 0, 0, 0, 260, 3, 360, "6fe04f", 0, 0, 0, "l" }, { "b", 0, -2, 0, 260, 2, 360, "3fae3a" } }):GetChildren()
local tiles = {}
for i = -3, 3 do tiles[i] = put({ { "b", i * 7, F + 0.03, 0, 3.4, 0.08, 20, i % 2 == 0 and "ffe45c" or "8dffef" } }, nil, false):GetChildren()[1] end
for s = -1, 1, 2 do
	put({ { "c", s * (D.WIDE / 2 + 3), F / 2, 0, 5, F, 5, "ff5fa8" }, { "s", s * (D.WIDE / 2 + 3), F + 2, 0, 6, 6, 6, "ffd23f" } })
	for r = 0, 4 do put({ { "b", s * (62 + r * 9), F - 6 + r * 7, 0, 9, 14, 190, r % 2 == 0 and "5a45a0" or "4a3890" } }, nil, false) end
	put({ { "b", s * 33, F + 3, 70, 3, 1, 180, "8a94a8", 0, 0, 0, "m" }, { "b", s * 33, F + 3.8, 70, 1, 0.6, 180, "4bffd0", 0, 0, 0, "n" } })
	for z = -10, 150, 40 do put({ { "c", s * 33, F / 2, z, 3, F, 3, "6a7090" } }, nil, false) end
end
for i = 0, 119 do -- the crowd
	local s, r = i % 2 * 2 - 1, i % 5
	local z = -88 + (i // 2) * 3 % 176
	put({ { "s", s * (60 + r * 9), F + 3.4 + r * 7, z, 3, 4, 3, ({ "ff5f6f", "4bb3ff", "ffd23f", "8dd44a", "ff8ac4", "b06bff", "ff9a4f" })[i % 7 + 1] }, { "s", s * (60 + r * 9), F + 6.4 + r * 7, z, 2.4, 2.4, 2.4, ({ "f5c8a0", "8a5a3c", "ffdcc0", "c98a62" })[i % 4 + 1] } }, nil, false)
end
put({ { "b", 0, F - 1, -66, 60, 2, 34, "ffd9ea" }, { "b", 0, F + 1.4, -50, 60, 3, 0.8, "ff5fa8" }, { "b", 0, F + 12, -84, 60, 26, 2, "4a3890" } }) -- the balcony where you wait
local function dress(k) -- another studio: new colours for the pool and the floor
	local q = D.STAGES[k]
	W:SetAttribute("Stage", k)
	set[1].Color, set[3].Color, set[4].Color, set[5].Color, set[6].Color = Kit.hex(q.floor), Kit.hex(q.edge), Kit.hex(q.edge), Kit.hex(q.pool), Kit.hex(q.deep)
	for i, p in pairs(tiles) do p.Color = Kit.hex(q.tile[i % 2 + 1]) end
end
dress(1)
B.boardAt(world, CFrame.new(-15, F + 1, -82.4) * CFrame.Angles(0, math.pi, 0), "MOST WALLS IN THE WORLD")
B.sign(world, Vector3.new(26, 5, 0.6), CFrame.new(15, F + 14, -82.6) * CFrame.Angles(0, math.pi, 0), "WALL PANIC!", "ff8ac4")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(30, 1, 10), CFrame.new(0, F + 0.6, -64) * CFrame.Angles(0, math.pi, 0), 0, world end
local rails = {}
for _, q in ipairs({ { D.WIDE / 2 + 0.5, 0, 1, 26 }, { -D.WIDE / 2 - 0.5, 0, 1, 26 }, { 0, 12.5, D.WIDE, 1 }, { 0, -12.5, D.WIDE, 1 } }) do local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(q[3], 30, q[4]), CFrame.new(q[1], F + 15, q[2]), world table.insert(rails, p) end
for s = -1, 1, 2 do local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(1, 30, 34), CFrame.new(s * 30.5, F + 14, -66), world end
do local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(62, 30, 1), CFrame.new(0, F + 14, -49), world end
world.Parent = W
---------------------------------------------------------------- the game: people and paper-headed bots
local NAMES = { "Wobbly", "Noodle", "Biscuit", "Pickle", "Sir Bonk", "Turnip", "Bubbles", "Gerald" }
local game_ = nil -- { alive = { [key] = person }, n = walls so far }
local walls, wallId = {}, 0
local function walk(plr) local _, h = B.body(plr) if h then h.WalkSpeed = 24 + B.level(plr, "feet") * 1.6 end end
B.bought = function(plr) walk(plr) end
local function balcony(plr) local r = B.body(plr) if r then r.CFrame = CFrame.new(rnd:NextNumber(-14, 14), F + 4, -62) * CFrame.Angles(0, math.pi, 0) r.AssemblyLinearVelocity = Vector3.zero end end
table.insert(B.ready, function(plr) plr:SetAttribute("Pose", 1) plr:SetAttribute("In", nil) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") task.wait(0.2) walk(plr) end) walk(plr) end)
table.insert(B.gone, function(plr) if game_ then game_.alive[plr] = nil end end)
function B.on.pose(plr, p, k) if type(k) == "number" and D.POSES[k] then plr:SetAttribute("Pose", k) end end
local function where(who) if typeof(who) == "Instance" then local r = B.body(who) return r and r.Position end local b = game_ and game_.alive[who] return b and Vector3.new(b.x, F + 3, b.z) end
local function left() local n = 0 for _ in pairs(game_.alive) do n += 1 end return n end
local function people() local n = 0 for who in pairs(game_.alive) do if typeof(who) == "Instance" then n += 1 end end return n end
function B.on.shove(plr, p) -- a small push to whoever is closest
	local t = os.clock()
	if not game_ or not game_.alive[plr] or t < (p.shoveAt or 0) then return end
	p.shoveAt = t + 3
	local at = where(plr)
	local best, bd
	for who in pairs(game_.alive) do if who ~= plr then local q = where(who) local d = q and (q - at).Magnitude if d and d < 9 and (not bd or d < bd) then bd, best = d, who end end end
	if not best then B.tell(plr, "shoved") return end
	if rnd:NextNumber() > 0.55 + B.level(plr, "push") * 0.07 then B.tell(plr, "shoved", false) return end
	local way = (where(best) - at) * Vector3.new(1, 0, 1)
	way = way.Magnitude > 0.1 and way.Unit or Vector3.new(1, 0, 0)
	if typeof(best) == "Instance" then B.tell(best, "pushed", way * 46, plr.DisplayName) else local b = game_.alive[best] b.x = math.clamp(b.x + way.X * 7, -22, 22) b.z = math.clamp(b.z + way.Z * 4, -9, 9) end
	B.count(plr, "push")
	B.all("bonk", at + way * 3)
	B.tell(plr, "shoved", true)
end
local function out(who, why)
	local g = game_
	local b = g.alive[who]
	if not b then return end
	local at = where(who) or Vector3.new(0, F, 0)
	g.alive[who] = nil
	b.wall = g.n
	table.insert(g.fallen, b)
	B.all("splat", typeof(who) == "Instance" and who or who, at, why)
	if typeof(who) == "Instance" then
		who:SetAttribute("In", nil)
		if B.people[who] then
			local best = B.best(who, "Best", g.score[who] or 0)
			B.tell(who, "out", g.score[who] or 0, g.won[who] or 0, best)
		end
		task.delay(1.6, function() if who.Parent and not (game_ and game_.alive[who]) then balcony(who) end end)
	end
end
local function send(n, kind, alive, delay) -- a new wall: holes with a pose, a place and how many may pass
	wallId += 1
	local w = { id = wallId, kind = kind, gold = n % 5 == 0 or nil, speed = kind == "fast" and math.min(80, D.speed(n) * 1.4) or D.speed(n), look = rnd:NextInteger(1, #D.TASTE), holes = {}, t = W:GetServerTimeNow() + (delay or 0.3) }
	local count = kind == "one" and 1 or D.holes(n, alive)
	local slots = {}
	for i = 1, count do table.insert(slots, -D.WIDE / 2 + D.WIDE * (i - 0.5) / count) end
	local most = math.min(#D.POSES, 3 + n // 2)
	local used = {}
	for i = 1, count do
		local k repeat k = rnd:NextInteger(1, most) until not used[k] or count > most
		used[k] = true
		local half = #D.POSES[k].hole[1] / 2
		local space = D.WIDE / count / 2 - half - 0.6
		w.holes[i] = { k = k, x = slots[i] + rnd:NextNumber(-1, 1) * math.max(0, space), room = (kind == "double" or kind == "one") and 99 or D.room(n), move = kind == "slide" and rnd:NextNumber(-1, 1) * math.max(1.5, space) or 0, seed = rnd:NextNumber(0, 6) }
	end
	B.all("wall", w)
	walls[w.id] = w
	return w
end
local function holeX(h, t) return h.x + (h.move ~= 0 and math.sin(t * 1.7 + h.seed) * h.move or 0) end
local function judge(w) -- the wall is on top of the players
	local g, t = game_, W:GetServerTimeNow()
	local want = {}
	for who, b in pairs(g.alive) do
		local at = where(who)
		if at then
			local pose = typeof(who) == "Instance" and who:GetAttribute("Pose") or b.pose
			local best, bd, bh
			for i, h in ipairs(w.holes) do
				local d = math.abs(at.X - holeX(h, t))
				local ok = 2.5 + (typeof(who) == "Instance" and B.level(who, "bend") * 0.3 or 0.4)
				if pose == h.k and d < ok and (not bd or d < bd) then best, bd, bh = i, d, h end
			end
			table.insert(want, { who = who, hole = best, d = bd or 99, h = bh })
		end
	end
	table.sort(want, function(a, b) return a.d < b.d end)
	local used = {}
	for _, q in ipairs(want) do
		local plr = typeof(q.who) == "Instance" and q.who
		if q.hole and (used[q.hole] or 0) < q.h.room then
			used[q.hole] = (used[q.hole] or 0) + 1
			g.score[q.who] = (g.score[q.who] or 0) + 1
			if plr then
				local perfect = q.d < 0.9
				local row = perfect and (g.streak[plr] or 0) + 1 or 0 -- perfect poses in a row pay more and more
				g.streak[plr] = row
				local n = B.earn(plr, (4 + g.n * 2.2) * (1 + 0.15 * B.level(plr, "pay")) * (perfect and 1.5 + 0.1 * B.level(plr, "style") or 1) * (1 + 0.25 * math.clamp(row - 1, 0, 4)) * (w.gold and 3 or 1))
				g.won[plr] = (g.won[plr] or 0) + n
				B.count(plr, "wall") if perfect then B.count(plr, "perfect") end
				if g.score[plr] == 10 then B.count(plr, "far") end
				B.tell(plr, "through", n, perfect, g.score[plr], row, w.gold)
			end
		elseif plr and not g.saved[plr] and rnd:NextNumber() < B.level(plr, "helmet") * 0.1 then
			g.saved[plr] = true
			B.tell(plr, "saved")
		else out(q.who, q.hole and "full" or "wall") end
	end
end
---------------------------------------------------------------- bots look at the wall, choose a hole and walk; sometimes too late
task.spawn(function()
	while true do
		task.wait(0.1)
		if not game_ then continue end
		local w for _, q in pairs(walls) do if not w or q.id < w.id then w = q end end
		local list = {}
		for who, b in pairs(game_.alive) do
			if typeof(who) ~= "Instance" then
				if w and b.saw ~= w.id then
					b.saw = w.id
					local i = rnd:NextInteger(1, #w.holes)
					b.go, b.want = w.holes[i], w.holes[i].k
					b.ready = os.clock() + rnd:NextNumber(0.3, 1.5)
					b.err = rnd:NextNumber(-1, 1) * (0.9 + game_.n * 0.17)
					b.dumb = rnd:NextNumber() < 0.03 + game_.n * 0.012
				end
				if b.go and os.clock() > b.ready then
					local x = math.clamp(holeX(b.go, W:GetServerTimeNow()) + b.err, -22.5, 22.5)
					b.x += math.clamp(x - b.x, -2.7, 2.7)
					if math.abs(x - b.x) < 5 then b.pose = b.dumb and rnd:NextInteger(1, 3) or b.want end
				end
				table.insert(list, { who, math.floor(b.x * 10) / 10, math.floor(b.z * 10) / 10, b.pose })
			end
		end
		B.all("bots", list)
	end
end)
task.spawn(function()
	local played = 0
	while true do
		W:SetAttribute("State", "wait")
		dress(played % #D.STAGES + 1)
		played += 1
		walls = {}
		local e = os.clock() + D.BREAK
		W:SetAttribute("Next", W:GetServerTimeNow() + D.BREAK)
		while os.clock() < e or not next(B.people) do task.wait(0.2) if not next(B.people) then e = os.clock() + 4 W:SetAttribute("Next", W:GetServerTimeNow() + 4) end end
		local g = { alive = {}, n = 0, score = {}, won = {}, saved = {}, fallen = {}, streak = {} }
		local i, people_ = 0, 0
		for plr in pairs(B.people) do
			local r = B.body(plr)
			if r then
				i += 1 people_ += 1
				g.alive[plr] = { name = plr.DisplayName }
				plr:SetAttribute("In", true) plr:SetAttribute("Pose", 1)
				r.CFrame = CFrame.new(-20 + (i * 7) % 40, F + 4, rnd:NextNumber(-6, 6)) r.AssemblyLinearVelocity = Vector3.zero
				B.count(plr, "play") walk(plr)
			end
		end
		for k = 1, math.max(0, 6 - people_) do g.alive["b" .. k] = { name = NAMES[(k + i) % #NAMES + 1], x = -20 + ((i + k) * 7) % 40, z = rnd:NextNumber(-7, 7), pose = 1 } end
		game_ = g
		local names = {} for who, b in pairs(g.alive) do if typeof(who) ~= "Instance" then names[who] = b.name end end
		B.all("start", names)
		W:SetAttribute("State", "play") W:SetAttribute("Wall", 0) W:SetAttribute("Left", left())
		task.wait(3.4)
		while true do
			g.n += 1
			W:SetAttribute("Wall", g.n)
			local kind = g.n < 4 and "plain" or D.KINDS[rnd:NextInteger(1, #D.KINDS)]
			local list = { send(g.n, kind == "double" and "double" or kind, left()) }
			if kind == "double" then table.insert(list, send(g.n, "double", left(), 1.5)) end
			for _, w in ipairs(list) do
				local hit = w.t + D.FAR / w.speed
				while W:GetServerTimeNow() < hit do task.wait() end
				judge(w)
				walls[w.id] = nil
				W:SetAttribute("Left", left())
			end
			for plr in pairs(g.alive) do if typeof(plr) == "Instance" and not B.body(plr) then out(plr, "gone") end end
			if left() <= 1 or people() == 0 then break end
			task.wait(math.max(0.5, 1.5 - g.n * 0.06))
		end
		-- who won?
		local who, b = next(g.alive)
		if not who and #g.fallen > 0 then local top = g.fallen[#g.fallen] b = top end
		if who and typeof(who) == "Instance" and B.people[who] then
			local n = B.earn(who, (40 + g.n * 12) * (1 + 0.15 * B.level(who, "pay")))
			B.add(who, "Wins", 1) B.count(who, "win")
			local best = B.best(who, "Best", g.score[who] or 0)
			B.tell(who, "won", n, g.score[who] or 0, best)
		end
		B.all("over", b and b.name or "Nobody", g.n)
		task.wait(4)
		for plr in pairs(B.people) do if plr:GetAttribute("In") then plr:SetAttribute("In", nil) balcony(plr) end end
		game_ = nil
		B.all("bots", {})
	end
end)
task.spawn(function() -- nobody stays in the slime
	while true do task.wait(0.3) for plr in pairs(B.people) do local r = B.body(plr) if r and r.Position.Y < F - 14 then if game_ and game_.alive[plr] then out(plr, "fell") end balcony(plr) end end end
end)
B.start(D.CFG)
