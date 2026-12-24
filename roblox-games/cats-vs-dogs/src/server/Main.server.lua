-- Cats vs Dogs: server. Finds you someone to play, runs every match, and decides every hit. Players only say what they want to do.
local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local PathfindingService = game:GetService("PathfindingService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Data = require(Shared:WaitForChild("Data"))
local Maps = require(Shared:WaitForChild("Maps"))
local Kit = require(Shared:WaitForChild("Kit"))
local World = require(script.Parent:WaitForChild("World"))
local rng = Random.new()
local function rnd() return rng:NextNumber() end
local function pick(l) return l[rng:NextInteger(1, #l)] end
local function now() return workspace:GetServerTimeNow() end
local WALK, WAIT, REFILL, PROTECT = 21, 8, 13, 1.5

local remote = Instance.new("RemoteEvent")
remote.Name = "Duel"
World.lobby()
remote.Parent = ReplicatedStorage

---------------------------------------------------------------- saving
local okS, store = pcall(function() return DataStoreService:GetDataStore("CatsVsDogs_v1") end)
if not okS then store = nil end
local okT, topWins = pcall(function() return DataStoreService:GetOrderedDataStore("CatsVsDogsWins_v1") end)
if not okT then topWins = nil end
local people = {} -- player -> { s = save, match, wait = queue entry, asked = { from = , mode = , at = } }
local function save(plr)
	local p = people[plr]
	if not p or not p.safe or not store then return end
	local copy = table.clone(p.s)
	for try = 1, 3 do
		if pcall(function() store:SetAsync("u" .. plr.UserId, copy) end) then
			if topWins and copy.wins > 0 and p.topped ~= copy.wins and pcall(function() topWins:SetAsync(tostring(plr.UserId), copy.wins) end) then p.topped = copy.wins end
			return
		end
		task.wait(try)
	end
end
local function push(plr) local p = people[plr] if p then if p.win then p.win.Value = p.s.wins end remote:FireClient(plr, "me", p.s) end end

local function newDay(plr) -- the daily gift, and three new quests
	local p, day = people[plr], math.floor(os.time() / 86400)
	if not p or p.s.day >= day then return end
	local s = p.s
	s.days = s.day == day - 1 and s.days + 1 or 1
	s.day, s.q, s.qm = day, { 0, 0, 0 }, {}
	s.coins += Data.gift(s.days)
	push(plr)
	if p.ready then remote:FireClient(plr, "gift", s.days, Data.gift(s.days)) else p.gift = true end
end
local function quest(plr, what, n) -- something happened that a quest may be counting
	local p = plr and people[plr]
	if not p then return end
	for i, q in ipairs(Data.today(p.s.day)) do
		if q[1] == what and p.s.q[i] < q[2] then
			p.s.q[i] = math.min(q[2], p.s.q[i] + n)
			if p.s.q[i] == q[2] then p.s.coins += q[4] remote:FireClient(plr, "quest", q[3], q[4]) end
		end
	end
end

---------------------------------------------------------------- what fighters wear and hold
local function dress(char, pet)
	local old = char:FindFirstChild("PetWear")
	if old then old:Destroy() end
	local head, root = char:FindFirstChild("Head"), char:FindFirstChild("HumanoidRootPart")
	if not head or not root then return end
	local m = Instance.new("Model")
	m.Name = "PetWear"
	m.Parent = char
	Kit.stick(Data.ears(pet), head, CFrame.new(), head.Size.Y / 1.15, m)
	Kit.stick(Data.tail(pet), root, CFrame.new(0, -0.9, 0.7), 1, m)
end
local function painter(kos)
	local n = Data.paintOf(kos)
	local c = Data.PAINT[n][3]
	if not c then return nil end
	return function(p) if p.Material ~= Enum.Material.Neon then p.Color = p.Color:Lerp(Kit.hex(c), 0.6) p.Material = n == 4 and Enum.Material.Neon or Enum.Material.Metal end end
end
local function hold(f) -- put the weapon that's chosen now in their hand
	if f.held then f.held:Destroy() f.held = nil end
	local w = Data.WEAPON[f.slots[f.cur] or "paws"]
	if not f.char or not f.char.Parent or #w.m == 0 then return end
	local paint = f.plr and people[f.plr] and painter(people[f.plr].s.kos[w.id])
	if f.bot then
		local m = Instance.new("Model")
		m.Name = "Held"
		m.Parent = f.char
		Kit.stick(w.m, f.root, CFrame.new(1.45, -0.55, -1.5), 1, m, paint)
		f.held = m
	else
		local t = Instance.new("Tool")
		t.Name, t.CanBeDropped, t.ManualActivationOnly, t.RequiresHandle = w.n, false, true, true
		local h = Instance.new("Part")
		h.Name, h.Size, h.Transparency, h.CanCollide, h.CanQuery, h.Massless = "Handle", Vector3.new(0.3, 0.3, 0.3), 1, false, false, true
		h.Parent = t
		Kit.stick(w.m, h, CFrame.new(), 0.9, t, paint)
		t.Parent = f.char
		f.held = t
	end
end
local function botChar(pet, name)
	local c = Instance.new("Model")
	c.Name = name
	local root = Instance.new("Part")
	root.Name, root.Size, root.Transparency, root.CanCollide = "HumanoidRootPart", Vector3.new(2, 2, 1.6), 1, true
	root.Parent = c
	local hum = Instance.new("Humanoid")
	hum.RigType, hum.HipHeight, hum.RequiresNeck, hum.BreakJointsOnDeath = Enum.HumanoidRigType.R15, 2, false, false
	hum.DisplayDistanceType, hum.MaxHealth, hum.Health, hum.UseJumpPower, hum.JumpPower = Enum.HumanoidDisplayDistanceType.None, 100, 100, true, 52
	hum.Parent = c
	Kit.stick(Data.body(pet), root, CFrame.new(0, -3, 0), 1, c)
	Kit.stick(Data.head(pet), root, CFrame.new(0, 0.95, -0.2), 1, c)
	Kit.stick(Data.tail(pet), root, CFrame.new(0, -1.7, 0.85), 1, c)
	c.PrimaryPart = root
	return c, root, hum
end

---------------------------------------------------------------- matches
local matches, slots, uid = {}, {}, 0
local queue = {}
local function tell(m, ...) for _, f in ipairs(m.f) do if f.plr and people[f.plr] and people[f.plr].match == m then remote:FireClient(f.plr, ...) end end end
local function view(m) -- everything a screen needs to draw the match
	local o = { slot = m.slot, mode = m.mode.id, map = m.map.id, phase = m.phase, till = m.till, round = m.round, at = m.arena.at.Position, chest = m.arena.chest, f = {}, ready = { m.chest[1].ready, m.chest[2].ready }, boost = m.boost and m.boost[1] or "", boostN = m.boost and m.boost[2] or "", next = m.nextBoost or 0 }
	for i, f in ipairs(m.f) do o.f[i] = { id = f.plr and f.plr.UserId or 0, name = f.name, pet = f.pet.id, hp = f.hp, max = f.max, score = math.floor(f.score), out = f.out } end
	return o
end
local function sync(m) tell(m, "match", view(m)) end
local function bag(f) if f.plr then local a = {} for i = 1, 3 do a[i] = f.slots[i] and f.ammo[f.slots[i]] or 0 end remote:FireClient(f.plr, "bag", { f.slots[1] or "", f.slots[2] or "", f.slots[3] or "" }, f.cur, a, f.reload and f.reload - now() or 0) end end
local function kick(f, v) if f.plr then remote:FireClient(f.plr, "kick", v) elseif f.root then f.root.AssemblyLinearVelocity = v f.push, f.stun = v, now() + 0.3 end end
local function speed(m, f) local k = f.slowTill > now() and 0.5 or 1 if m.boost and m.boost[1] == "speed" then k *= 1.6 end return m.phase == "count" and 0 or WALK * (m.map.fast or 1) * k end
local function pace(m, f) if f.hum and f.hum.Parent then local s = speed(m, f) if f.hum.WalkSpeed ~= s then f.hum.WalkSpeed = s end local j = m.phase == "count" and 0 or 52 if f.hum.JumpPower ~= j then f.hum.UseJumpPower = true f.hum.JumpPower = j end end end

local function place(m, f)
	if not f.char or not f.root or not f.root.Parent then return end
	f.out, f.hp, f.slowTill, f.safe, f.taken = false, f.max, 0, now() + PROTECT, 0
	f.hum.PlatformStand = false
	f.hum.Health = f.hum.MaxHealth
	f.root.AssemblyLinearVelocity = Vector3.zero
	f.char:PivotTo(m.arena.spawn[f.side])
	pace(m, f)
end
local function give(m, f, id, slot)
	if not slot then
		for i = 1, 3 do if f.slots[i] == id then f.ammo[id] = Data.WEAPON[id].clip or 0 f.cur = i hold(f) bag(f) return end end
		for i = 1, 3 do if not f.slots[i] then slot = i break end end
		slot = slot or (f.cur > 0 and f.cur or 1)
	end
	f.slots[slot], f.cur, f.reload = id, slot, nil
	f.ammo[id] = Data.WEAPON[id].clip or 0
	hold(f)
	bag(f)
end
local function empty(m, f)
	f.slots, f.ammo, f.cur, f.reload, f.next, f.opens = {}, {}, 0, nil, 0, 0
	if m.mode.loadout then
		local l = f.plr and people[f.plr] and people[f.plr].s.load or f.load
		for i, id in ipairs(l) do f.slots[i], f.ammo[id] = id, Data.WEAPON[id].clip or 0 end
		f.cur = 1
	elseif m.mode.ladder then
		local id = m.mode.ladder[math.min(#m.mode.ladder, math.floor(f.score) + 1)]
		if id ~= "paws" then f.slots[1], f.ammo[id], f.cur = id, Data.WEAPON[id].clip or 0, 1 end
	end
	hold(f)
	bag(f)
end
local function bind(m, f, char) -- take over a player's character
	f.char, f.root, f.hum = char, char:WaitForChild("HumanoidRootPart", 5), char:WaitForChild("Humanoid", 5)
	if not f.root or not f.hum then return false end
	dress(char, f.pet)
	return true
end
local function startRound(m)
	m.round += 1
	m.phase, m.till, m.shots, m.treats, m.snack, m.boost = "count", now() + 3.2, {}, {}, nil, nil
	m.nextBoost = m.mode.chaos and m.till + 4 or nil
	m.nextSnack, m.nextTreat = m.till + 12, m.till + 1
	m.tiers = {}
	for i = 1, 40 do m.tiers[i] = pick(Data.TIERS) end
	for i = 1, 2 do m.chest[i].ready = 0 end
	for _, f in ipairs(m.f) do empty(m, f) place(m, f) end
	tell(m, "clear")
	sync(m)
end
local function finish(m, win, why)
	if m.phase == "over" then return end
	m.phase, m.till, m.win, m.why = "over", now() + 20, win, why
	for i, f in ipairs(m.f) do
		local p = f.plr and people[f.plr]
		if p then
			local won = i == win
			local s, coins = p.s, (won and (m.bot and 20 or 35) or 10) + f.kos * 2
			s.games += 1 s.coins += coins
			local was = s.rp
			s.rp = Data.points(was, won, m.bot)
			quest(f.plr, "play", 1) quest(f.plr, "dmg", math.floor(f.dealt))
			if won then quest(f.plr, "win", 1) end
			if not m.bot and why ~= "left" then quest(f.plr, "friend", 1) end
			if not s.qm[m.mode.id] then s.qm[m.mode.id] = true quest(f.plr, "modes", 1) end
			if won then s.wins += 1 s.streak += 1 s.best = math.max(s.best, s.streak) s.mw[m.mode.id] = (s.mw[m.mode.id] or 0) + 1 else s.streak = 0 end
			push(f.plr)
			if p.match == m then remote:FireClient(f.plr, "over", { won = won, coins = coins, kos = f.kos, dealt = math.floor(f.dealt), foe = m.f[3 - i].name, a = math.floor(f.score), b = math.floor(m.f[3 - i].score), why = why or "", streak = s.streak, rp = s.rp - was, up = Data.rankOf(s.rp) > Data.rankOf(was) and Data.rankOf(s.rp) or 0, bot = m.bot, mode = m.mode.id }) end
			task.spawn(save, f.plr)
		end
	end
	sync(m)
end
local function point(m, i) -- a round goes to fighter i
	if i then m.f[i].score += 1 end
	if i and m.f[i].score >= m.mode.to then return finish(m, i) end
	m.phase, m.till = "rest", now() + 2.6
	tell(m, "round", i or 0)
	sync(m)
end
local function ko(m, f, how)
	if f.out or m.phase ~= "fight" then return end
	local foe = m.f[3 - f.side]
	f.out, f.hp = true, 0
	foe.kos += 1
	local w = f.lastW
	if foe.plr and people[foe.plr] and w and w ~= "lava" and how ~= "fell" then local k = people[foe.plr].s.kos k[w] = (k[w] or 0) + 1 end
	if foe.plr and how ~= "fell" then
		quest(foe.plr, "ko", 1)
		if w and Data.WEAPON[w].kind == "melee" then quest(foe.plr, "melee", 1) end
		if w and Data.WEAPON[w].t == 3 then quest(foe.plr, "epic", 1) end
	end
	if foe.bot and rnd() < 0.4 then task.delay(0.5, function() if matches[m] then tell(m, "cry", foe.side) end end) end
	tell(m, "ko", f.side, how or w or "", f.root and f.root.Position or Vector3.zero)
	if f.hum then f.hum.PlatformStand = true end
	local win = m.mode.win
	if win == "ko" or win == "fall" then return point(m, foe.side) end
	if win == "steps" then
		if how ~= "fell" then
			foe.score += 1
			if foe.score >= m.mode.to then return finish(m, foe.side) end
			local id = m.mode.ladder[math.floor(foe.score) + 1]
			foe.slots, foe.ammo, foe.cur = {}, {}, 0
			if id == "paws" then hold(foe) bag(foe) else give(m, foe, id, 1) end
		end
	elseif win == "treats" then local n = math.min(2, f.score) f.score -= n foe.score += n if foe.score >= m.mode.to then return finish(m, foe.side) end end
	f.back = now() + (m.mode.back or 2)
	sync(m)
end
local function hurt(m, by, f, dmg, w, dir, pos)
	if f.out or m.phase ~= "fight" or f.safe > now() then return end
	if m.boost and m.boost[1] == "double" then dmg *= 2 end
	local push2 = (m.mode.push or 1) * (m.boost and m.boost[1] == "slip" and 1.9 or 1)
	f.lastW = w.id
	by.dealt += math.min(dmg, f.hp)
	if m.mode.win == "fall" then f.taken += dmg push2 *= 1 + f.taken / 75 f.hp = math.max(1, f.max - f.taken) else f.hp -= dmg end
	if w.slow then f.slowTill = now() + w.slow pace(m, f) end
	local flat = Vector3.new(dir.X, 0, dir.Z)
	flat = flat.Magnitude > 0.01 and flat.Unit or Vector3.zero
	if w.knock > 0 or w.lift then kick(f, flat * w.knock * push2 + Vector3.new(0, math.min(60, w.knock * 0.42 * push2) + (w.lift or 0), 0)) end
	tell(m, "hit", f.side, math.max(0, math.ceil(f.hp)), math.floor(dmg + 0.5), pos or f.root.Position, w.id)
	if f.hp <= 0 then ko(m, f) end
end

---------------------------------------------------------------- shooting
local function wall(m, a, d)
	local q = RaycastParams.new()
	q.FilterType, q.FilterDescendantsInstances = Enum.RaycastFilterType.Include, m.map.own and { m.arena.folder, workspace.Terrain } or { m.arena.folder }
	return workspace:Raycast(a, d, q)
end
local function touch(a, b, f, r) -- does the line from a to b pass through a fighter? returns how far along, 0 to 1
	if f.out or not f.root or not f.root.Parent then return nil end
	local c, d = f.root.Position, b - a
	local flat = d.X * d.X + d.Z * d.Z
	local t = flat > 1e-4 and math.clamp(((c.X - a.X) * d.X + (c.Z - a.Z) * d.Z) / flat, 0, 1) or (math.abs(d.Y) > 1e-4 and math.clamp((c.Y - a.Y) / d.Y, 0, 1) or 0)
	local p = a + d * t
	local x, z = p.X - c.X, p.Z - c.Z
	if x * x + z * z < (r + 1.5) ^ 2 and p.Y > c.Y - 3 - r and p.Y < c.Y + 2.5 + r then return t end
	return nil
end
local function boom(m, by, pos, w)
	tell(m, "boom", pos, w.id)
	for _, f in ipairs(m.f) do
		if not f.out and f.root then
			local d = f.root.Position - pos
			local far = math.max(0, d.Magnitude - 2)
			if far < w.splash then
				local k = 1 - far / w.splash * 0.65
				if f == by then kick(f, d.Unit * w.knock * 0.9 * k + Vector3.new(0, 26 * k, 0)) else hurt(m, by, f, w.dmg * k, w, d.Magnitude > 0.1 and d or Vector3.new(0, 1, 0), pos) end
			end
		end
	end
end
local function attack(m, f, aim)
	local t = now()
	if m.phase ~= "fight" or f.out or t < f.next or f.reload then return end
	local w = Data.WEAPON[f.slots[f.cur] or "paws"]
	local foe, eye = m.f[3 - f.side], f.root.Position + Vector3.new(0, 0.9, 0)
	local d = aim - eye
	if d.Magnitude < 0.5 then d = f.root.CFrame.LookVector end
	d = d.Unit
	f.next = t + w.rate * 0.94
	f.safe = 0
	if w.kind == "melee" then
		tell(m, "swing", f.side, w.id)
		if foe.out or not foe.root then return end
		local to = foe.root.Position - f.root.Position
		local flat = Vector3.new(to.X, 0, to.Z)
		local look = Vector3.new(d.X, 0, d.Z)
		if flat.Magnitude < w.range and math.abs(to.Y) < 7 and (flat.Magnitude < 3 or look.Magnitude < 0.1 or flat.Unit:Dot(look.Unit) > 0.45) and not wall(m, eye, to) then hurt(m, f, foe, w.dmg, w, to) end
		return
	end
	f.ammo[w.id] = (f.ammo[w.id] or 0) - 1
	if f.ammo[w.id] <= 0 then f.reload = t + 1.35 bag(f) end
	local from = eye + d * 1.6
	if w.kind == "ray" then
		local hit = wall(m, eye, d * w.range)
		local stop = hit and hit.Position or eye + d * w.range
		local k = touch(eye, stop, foe, w.wide)
		if k then stop = eye + (stop - eye) * k end
		tell(m, "beam", f.side, from, stop, w.id)
		if k then hurt(m, f, foe, w.dmg, w, d, stop) end
		return
	end
	local list = {}
	for i = 1, w.pellets or 1 do
		local s = math.rad(w.spread or 0)
		local v = (CFrame.lookAt(Vector3.zero, d) * CFrame.Angles((rnd() - 0.5) * 2 * s, (rnd() - 0.5) * 2 * s, 0)).LookVector * w.speed
		if w.kind == "lob" and w.grav > 0 then v += Vector3.new(0, w.speed * 0.16, 0) end
		uid += 1
		m.shots[uid] = { id = uid, by = f, w = w, p = from, v = v, born = t, n = 0 }
		table.insert(list, { uid, v })
	end
	tell(m, "shot", f.side, w.id, from, list)
end
local function flyShots(m, dt)
	local t = now()
	for id, s in pairs(m.shots) do
		local w, foe = s.w, m.f[3 - s.by.side]
		local age = t - s.born
		local gone
		s.v += Vector3.new(0, -w.grav * dt, 0)
		if w.back then -- a frisbee slows, stops and flies home
			if age > 0.55 then local home = s.by.root and s.by.root.Parent and (s.by.root.Position - s.p) or Vector3.zero if home.Magnitude < 4 or age > 2.2 then gone = "" elseif not s.home then s.home, s.done = true, nil end if home.Magnitude > 0.1 then s.v = home.Unit * w.speed end end
		end
		local step = s.v * dt
		local hit = not s.home and wall(m, s.p, step)
		local to = hit and hit.Position or s.p + step
		local k = not s.done and touch(s.p, to, foe, (w.size or 1) * 0.5 + 0.35)
		if k then
			local at = s.p + (to - s.p) * k
			if w.kind == "lob" then boom(m, s.by, at, w) gone = "" else hurt(m, s.by, foe, w.dmg, w, s.v, at) if w.back then s.done = true else gone = "x" end end
		elseif hit then
			if w.bounce and s.n < 3 then
				local n = hit.Normal
				s.v = (s.v - n * (2 * s.v:Dot(n))) * w.bounce
				s.n += 1
				to = hit.Position + n * 0.3
				tell(m, "bounce", id, to, s.v)
			elseif w.kind == "lob" then boom(m, s.by, to, w) gone = ""
			elseif w.back then s.born = t - 0.56 to = hit.Position + hit.Normal * 0.5 tell(m, "turn", id)
			else gone = "x" end
		end
		s.p = to
		if not gone then if w.fuse and age > w.fuse then boom(m, s.by, s.p, w) gone = "" elseif age > (w.life or 4) or s.p.Y < m.arena.at.Position.Y - 40 then gone = "" end end
		if gone then m.shots[id] = nil tell(m, "gone", id, s.p, gone) end
	end
end

---------------------------------------------------------------- the computer player
local LEVEL = { { err = 9, react = 0.5, dodge = 0.5 }, { err = 5.5, react = 0.3, dodge = 0.8 }, { err = 3.2, react = 0.18, dodge = 1 }, { err = 1.8, react = 0.08, dodge = 1.1 } }
local NAMES = { { "Whiskers", "Mittens", "Pounce", "Tuna", "Noodle" }, { "Barkley", "Waffles", "Chewy", "Rufus", "Pickle" } }
local function think(m, f, dt)
	f.wait -= dt
	if f.wait > 0 or f.out or m.phase ~= "fight" then return end
	f.wait = 0.1
	local t, L, foe = now(), LEVEL[f.lv], m.f[3 - f.side]
	if t < (f.stun or 0) or not f.root.Parent then return end
	local me, at = f.root.Position, m.arena.at.Position
	local w = Data.WEAPON[f.slots[f.cur] or "paws"]
	local goal
	local home = m.arena.chest[f.side]
	local far = (foe.root and foe.root.Position or at) - me
	-- what to do: get a weapon, go for the treat or the ring, or fight
	if not m.mode.noChest and m.chest[f.side].ready <= t and (not f.slots[1] or (not f.slots[3] and far.Magnitude > 40)) then goal = home
	elseif m.mode.win == "hill" and (me - at).Magnitude > 6 then goal = at + Vector3.new(math.sin(t) * 3, 0, math.cos(t) * 3)
	elseif m.mode.win == "treats" and next(m.treats) then local best for _, q in pairs(m.treats) do local d = (q - me).Magnitude if not best or d < best then best, goal = d, q end end
	elseif m.snack and f.hp < f.max * 0.5 then goal = m.snack end
	-- the best weapon for this distance
	if f.swap < t and #f.slots > 1 then
		f.swap = t + 1.2
		local best, bs = f.cur, -1
		for i, id in ipairs(f.slots) do local q = Data.WEAPON[id] local s = q.kind == "melee" and (far.Magnitude < 14 and 3 or 0) or q.life and (far.Magnitude < 22 and 4 or 0.5) or (q.range and far.Magnitude > q.range and 0) or 2 + q.t * 0.3 if s > bs then best, bs = i, s end end
		if best ~= f.cur then f.cur = best f.reload = nil hold(f) w = Data.WEAPON[f.slots[best]] end
	end
	local clear = not foe.out and not wall(m, me + Vector3.new(0, 0.9, 0), far)
	if not goal then
		local want = w.kind == "melee" and 4 or w.life and 13 or w.range and math.min(24, w.range * 0.7) or 24
		local flat = Vector3.new(far.X, 0, far.Z)
		local dir = flat.Magnitude > 0.1 and flat.Unit or Vector3.new(1, 0, 0)
		local side = Vector3.new(-dir.Z, 0, dir.X) * math.sin(t * 1.7 + f.seed) * 9 * L.dodge
		goal = clear and me + dir * (flat.Magnitude - want) + side or me + dir * 12 + side * 1.4
	end
	local HX, HZ = (m.map.hx or Maps.HX) - (m.mode.open and 8 or 3), (m.map.hz or Maps.HZ) - (m.mode.open and 7 or 3)
	goal = Vector3.new(math.clamp(goal.X, at.X - HX, at.X + HX), me.Y, math.clamp(goal.Z, at.Z - HZ, at.Z + HZ))
	-- round corners: ask for a path now and then, and follow it
	if t > f.pathAt then
		f.pathAt = t + 0.7
		local target = goal
		task.spawn(function()
			local path = PathfindingService:CreatePath({ AgentRadius = 2.2, AgentHeight = 5, AgentCanJump = true, Costs = { CrackedLava = math.huge } })
			local ok = pcall(function() path:ComputeAsync(me, target) end)
			f.path = ok and path.Status == Enum.PathStatus.Success and path:GetWaypoints() or nil
			f.step = 2
		end)
	end
	local go = goal
	if f.path and f.path[f.step] then
		local q = f.path[f.step]
		if (Vector3.new(q.Position.X, me.Y, q.Position.Z) - me).Magnitude < 3 then f.step += 1 q = f.path[f.step] end
		if q then go = q.Position if q.Action == Enum.PathWaypointAction.Jump then f.hum.Jump = true end end
	end
	f.hum:MoveTo(go)
	if (me - f.last).Magnitude < 0.6 and (goal - me).Magnitude > 4 then f.stuck += 1 if f.stuck > 3 then f.hum.Jump = true f.stuck = 0 f.seed += 2 end else f.stuck = 0 end
	f.last = me
	if rnd() < 0.02 * L.dodge then f.hum.Jump = true end
	-- aim: lead the target, allow for the drop, and miss a bit
	if foe.out or foe.safe > t then return end
	if not clear then f.saw = nil return end
	f.saw = f.saw or t
	f.hum.AutoRotate = false
	f.root.CFrame = CFrame.lookAt(me, Vector3.new(me.X + far.X, me.Y, me.Z + far.Z))
	if t - f.saw < L.react then return end
	local reach = w.kind == "melee" and w.range - 1 or w.life and w.life * w.speed or w.range or 95
	if far.Magnitude > reach then return end
	local aim = foe.root.Position
	if w.speed then local fly = far.Magnitude / w.speed aim += foe.root.AssemblyLinearVelocity * fly * 0.7 + Vector3.new(0, w.grav * fly * fly * 0.5 - (w.kind == "lob" and w.grav > 0 and far.Magnitude * 0.16 or 0), 0) end
	local e = L.err * far.Magnitude / 60
	attack(m, f, aim + Vector3.new((rnd() - 0.5) * 2 * e, (rnd() - 0.5) * 1.4 * e, (rnd() - 0.5) * 2 * e))
end

---------------------------------------------------------------- one step of a match
local function ground(m, x, z) local at = m.arena.at.Position local h = wall(m, at + Vector3.new(x, 26, z), Vector3.new(0, -40, 0)) return at + Vector3.new(x, h and h.Position.Y - at.Y or 0, z) end
local function close(m)
	matches[m] = nil
	slots[m.slot] = nil
	for _, f in ipairs(m.f) do
		if f.held then f.held:Destroy() end
		if f.bot and f.char then f.char:Destroy() end
		local p = f.plr and people[f.plr]
		if p and p.match == m then
			p.match = nil
			if f.char and f.char.Parent and f.hum then
				local wear = f.char:FindFirstChild("PetWear") if wear then wear:Destroy() end
				f.hum.PlatformStand = false f.hum.WalkSpeed = 20 f.hum.JumpPower = 52
				f.char:PivotTo(World.home + Vector3.new(rng:NextInteger(-6, 6), 0, rng:NextInteger(-3, 3)))
			end
			remote:FireClient(f.plr, "lobby")
		end
	end
	m.arena.folder:Destroy()
end
local BOOST = {}
function BOOST.swap(m) local a, b = m.f[1], m.f[2] a.slots, b.slots = b.slots, a.slots for _, f in ipairs(m.f) do f.ammo = {} for _, id in pairs(f.slots) do f.ammo[id] = Data.WEAPON[id].clip or 0 end f.reload = nil if not f.slots[f.cur] then f.cur = f.slots[1] and 1 or 0 end hold(f) bag(f) end end
function BOOST.gift(m) for _, f in ipairs(m.f) do if not f.out then give(m, f, pick(Data.pool(m.mode, 3))) end end end
local function step(m, dt)
	local t = now()
	if m.phase == "over" then
		if t > m.till or (m.f[1].plr == nil or people[m.f[1].plr] == nil or people[m.f[1].plr].match ~= m) and (m.f[2].plr == nil or people[m.f[2].plr] == nil or people[m.f[2].plr].match ~= m) then close(m) end
		return
	end
	if m.phase == "count" then if t >= m.till then m.phase = "fight" m.till = t + ((m.mode.win == "ko" or m.mode.win == "fall") and 80 or 180) for _, f in ipairs(m.f) do f.safe = t + 0.5 pace(m, f) end sync(m) end return end
	if m.phase == "rest" then if t >= m.till then startRound(m) end return end
	flyShots(m, dt)
	if m.phase ~= "fight" then return end
	local at = m.arena.at.Position
	for i, f in ipairs(m.f) do
		if f.reload and t >= f.reload then f.reload = nil local id = f.slots[f.cur] if id then f.ammo[id] = Data.WEAPON[id].clip or 0 end bag(f) end
		if f.out and f.back and t >= f.back then f.back = nil place(m, f) sync(m) end
		if not f.out and f.root and f.root.Parent then
			local p = f.root.Position
			if p.Y < at.Y - 12 then ko(m, f, "fell") if m.phase ~= "fight" then return end end
			if m.map.own and t > (f.burn or 0) then
				local low = wall(m, p, Vector3.new(0, -4.2, 0))
				if low and low.Material == Enum.Material.CrackedLava then f.burn = t + 0.45 hurt(m, m.f[3 - i], f, Data.WEAPON.lava.dmg, Data.WEAPON.lava, Vector3.zero) if m.phase ~= "fight" then return end end
			end
			if f.slowTill > 0 and f.slowTill <= t then f.slowTill = 0 pace(m, f) end
			if not m.mode.noChest and not f.opening then
				for c = 1, 2 do
					local d = m.arena.chest[c] - p
					if m.chest[c].ready <= t and d.X * d.X + d.Z * d.Z < 42 and math.abs(d.Y) < 8 then
						m.chest[c].ready = t + REFILL
						f.opens += 1
						quest(f.plr, "chest", 1)
						local pool, has = Data.pool(m.mode, m.tiers[(f.opens - 1) % 40 + 1]), {}
						for _, id in pairs(f.slots) do has[id] = true end
						local fresh = {}
						for _, id in ipairs(pool) do if not has[id] then table.insert(fresh, id) end end
						local id = pick(#fresh > 0 and fresh or pool)
						f.opening = { id = id, at = t + 1.05, round = m.round }
						tell(m, "chest", c, f.side, id, m.chest[c].ready)
						break
					end
				end
			end
			if m.snack and (m.snack - p).Magnitude < 5 then f.hp = math.min(f.max, f.hp + 35) m.snack = nil m.nextSnack = t + 18 tell(m, "snack", false, p, f.side, f.hp) end
			for id, q in pairs(m.treats) do if (q - p).Magnitude < 5 then m.treats[id] = nil f.score += 1 tell(m, "treat", id, false, q, f.side) if f.score >= m.mode.to then return finish(m, i) end sync(m) end end
		end
		if f.opening and t >= f.opening.at then local o = f.opening f.opening = nil if o.round == m.round and not f.out then give(m, f, o.id) end end
		if f.bot and f.root.Parent then -- the computer player is moved by the server, so pushes and low gravity happen here
			local v = f.root.AssemblyLinearVelocity
			if f.push and t < f.stun then local k = (f.stun - t) / 0.3 f.root.AssemblyLinearVelocity = Vector3.new(f.push.X * k, v.Y, f.push.Z * k) end
			local g = m.mode.gravity or m.boost and m.boost[1] == "moon" and 70
			if g and f.hum.FloorMaterial == Enum.Material.Air then f.root.AssemblyLinearVelocity += Vector3.new(0, (196.2 - g) * dt, 0) end
		end
		if f.bot then think(m, f, dt) if m.phase ~= "fight" then return end end
	end
	if m.mode.win == "hill" then
		local inn = {}
		for i, f in ipairs(m.f) do local d = f.root and f.root.Position - at if d and not f.out and d.X * d.X + d.Z * d.Z < 100 then table.insert(inn, i) end end
		if #inn == 1 then local f = m.f[inn[1]] f.score += dt if f.score >= m.mode.to then return finish(m, inn[1]) end end
		if t > (m.tick or 0) then m.tick = t + 0.33 tell(m, "ring", math.floor(m.f[1].score), math.floor(m.f[2].score), #inn == 1 and inn[1] or #inn == 2 and 3 or 0) end
	end
	if m.mode.win == "treats" and t > m.nextTreat then
		local n = 0 for _ in pairs(m.treats) do n += 1 end
		m.nextTreat = t + 1.8
		if n < 5 then uid += 1 local q = ground(m, (rnd() - 0.5) * 60, (rnd() - 0.5) * 38) + Vector3.new(0, 2, 0) m.treats[uid] = q tell(m, "treat", uid, true, q, 0) end
	end
	if not m.snack and t > m.nextSnack and m.mode.hp > 1 and m.mode.win ~= "fall" then m.snack = ground(m, 0, (rnd() - 0.5) * 8) + Vector3.new(0, 2, 0) tell(m, "snack", true, m.snack, 0, 0) end
	if m.nextBoost and t >= m.nextBoost then
		m.nextBoost = t + 8
		local b repeat b = pick(Data.CHAOS) until b ~= m.boost
		m.boost = b
		if BOOST[b[1]] then BOOST[b[1]](m) end
		for _, f in ipairs(m.f) do pace(m, f) end
		tell(m, "boost", b[2])
		sync(m)
	end
	if t >= m.till then -- out of time: whoever has more left wins it
		local a, b = m.f[1], m.f[2]
		if m.mode.win == "ko" or m.mode.win == "fall" then local x, y = a.hp / a.max, b.hp / b.max tell(m, "time") return point(m, x > y and 1 or y > x and 2 or nil) end
		if a.score ~= b.score then return finish(m, a.score > b.score and 1 or 2, "time") end
		m.till = t + 30
	end
end

local lastMap
local function begin(modeId, a, b, map)
	local slot
	for i = 1, 8 do if not slots[i] then slot = i break end end
	if not slot then return false end
	local mode = Data.MODE[modeId] or pick(Data.MODES)
	local id = map
	if not id then repeat id = World.own and rnd() < 0.25 and "lava" or pick(Maps.LIST).id until id ~= lastMap and not (id == "lava" and mode.open) end
	lastMap = id
	local m = { slot = slot, mode = mode, map = Maps.BY[id], phase = "load", till = now() + 3, round = 0, f = {}, shots = {}, treats = {}, chest = { { ready = 0 }, { ready = 0 } }, again = {}, bot = b == nil }
	slots[slot] = m
	m.arena = World.arena(id, CFrame.new(slot * 700, 400, 0), mode.open)
	m.arena.folder.Name = "Arena" .. slot
	if rnd() < 0.5 then a, b = b, a end
	for side = 1, 2 do
		local plr
		if side == 1 then plr = a else plr = b end
		local f = { side = side, plr = plr, bot = plr == nil, score = 0, kos = 0, dealt = 0, hp = mode.hp, max = mode.hp, slots = {}, ammo = {}, cur = 0, next = 0, opens = 0, slowTill = 0, safe = 0, taken = 0 }
		if plr then
			local p = people[plr]
			f.name, f.pet = plr.DisplayName, Data.PET[side == 1 and p.s.cat or p.s.dog]
			p.match, p.wait, p.asked = m, nil, nil
		else
			local other = people[a or b].s
			local kinds = {}
			for _, q in ipairs(Data.PETS) do if q.side == side then table.insert(kinds, q) end end
			f.pet, f.name = pick(kinds), pick(NAMES[side]) .. " (bot)"
			f.lv = math.clamp(1 + (other.wins >= 2 and 1 or 0) + (other.streak >= 3 and 1 or 0) + (Data.rankOf(other.rp) >= 3 and 1 or 0) + (Data.rankOf(other.rp) >= 5 and 1 or 0), 1, 4)
			f.wait, f.swap, f.seed, f.pathAt, f.step, f.last, f.stuck = 0, 0, rnd() * 9, 0, 2, Vector3.zero, 0
			f.load = { "yarn", "bone", "tennis" }
			f.char, f.root, f.hum = botChar(f.pet, f.name)
			f.char.Parent = m.arena.folder
			f.char:PivotTo(m.arena.spawn[side])
			pcall(function() f.root:SetNetworkOwner(nil) end)
		end
		m.f[side] = f
	end
	for _, f in ipairs(m.f) do
		if f.plr and (not f.plr.Character or not bind(m, f, f.plr.Character)) then
			for _, g in ipairs(m.f) do if g.plr and people[g.plr] then people[g.plr].match = nil remote:FireClient(g.plr, "lobby") end end
			slots[slot] = nil m.arena.folder:Destroy()
			return false
		end
	end
	matches[m] = true
	startRound(m)
	return true
end
local function leave(plr)
	local p = people[plr]
	local m = p and p.match
	if not m then return end
	if m.phase ~= "over" then
		local side = m.f[1].plr == plr and 1 or 2
		p.s.streak = 0
		p.match = nil
		if m.bot then m.phase, m.till = "over", 0 else finish(m, 3 - side, "left") end
		p.match = m
	end
	-- take just this player home; the arena closes when both are gone
	local f = m.f[1].plr == plr and m.f[1] or m.f[2]
	p.match = nil
	if f.held then f.held:Destroy() f.held = nil end
	if f.char and f.char.Parent and f.hum then
		local wear = f.char:FindFirstChild("PetWear") if wear then wear:Destroy() end
		f.hum.PlatformStand = false f.hum.WalkSpeed = 20 f.hum.JumpPower = 52
		f.char:PivotTo(World.home + Vector3.new(rng:NextInteger(-6, 6), 0, 0))
	end
	f.root, f.char, f.hum = nil, nil, nil
	remote:FireClient(plr, "lobby")
	push(plr)
end

---------------------------------------------------------------- finding someone to play
local function unwait(plr) local p = people[plr] if p and p.wait then local i = table.find(queue, p.wait) if i then table.remove(queue, i) end p.wait = nil end end
local function matchUp()
	local t = now()
	for i = 1, #queue do
		for j = i + 1, #queue do
			local a, b = queue[i], queue[j]
			if a.mode == b.mode or a.mode == "any" or b.mode == "any" then
				local mode = a.mode ~= "any" and a.mode or b.mode
				unwait(a.plr) unwait(b.plr)
				begin(mode, a.plr, b.plr)
				return
			end
		end
		if t - queue[i].at > WAIT then local a = queue[i] unwait(a.plr) begin(a.mode, a.plr, nil) return end
	end
end

---------------------------------------------------------------- what players may ask for
local Do = {}
local function mine(plr) local p = people[plr] local m = p and p.match if not m then return nil end return m, m.f[1].plr == plr and m.f[1] or m.f[2] end
function Do.fire(plr, p, aim) local m, f = mine(plr) if m and typeof(aim) == "Vector3" and aim.X == aim.X and aim.Y == aim.Y and aim.Z == aim.Z and f.root and f.root.Parent and (aim - f.root.Position).Magnitude < 2000 then attack(m, f, aim) end end
function Do.slot(plr, p, n)
	local m, f = mine(plr)
	if not m or type(n) ~= "number" or m.mode.ladder then return end
	if n ~= 0 and not f.slots[n] or f.cur == n then return end
	f.cur, f.reload, f.next = n, nil, now() + 0.18
	local id = f.slots[n]
	if id and f.ammo[id] == 0 and Data.WEAPON[id].clip then f.reload = now() + 1.35 end
	hold(f) bag(f)
end
function Do.reload(plr) local m, f = mine(plr) if not m or f.reload then return end local id = f.slots[f.cur] local w = id and Data.WEAPON[id] if w and w.clip and f.ammo[id] < w.clip then f.reload = now() + 1.35 bag(f) end end
function Do.queue(plr, p, mode)
	if p.match and p.match.phase ~= "over" or type(mode) ~= "string" or mode ~= "any" and not Data.MODE[mode] then return end
	if p.match then leave(plr) end
	unwait(plr)
	p.wait = { plr = plr, mode = mode, at = now() }
	table.insert(queue, p.wait)
	remote:FireClient(plr, "wait", mode, p.wait.at + WAIT)
end
function Do.cancel(plr) unwait(plr) remote:FireClient(plr, "wait") end
function Do.bot(plr, p, mode)
	if p.match and p.match.phase ~= "over" then return end
	local want = p.wait and p.wait.mode or type(mode) == "string" and (Data.MODE[mode] and mode) or "any"
	if p.match then leave(plr) end
	unwait(plr)
	begin(want, plr, nil)
end
function Do.again(plr, p)
	local m = p.match
	if not m or m.phase ~= "over" or m.again[plr] then return end
	m.again[plr] = true
	local a, b = m.f[1].plr, m.f[2].plr
	if m.bot then local mode = m.mode.id leave(plr) begin(mode, plr, nil) return end
	if not people[a] or not people[b] or people[a].match ~= m or people[b].match ~= m then remote:FireClient(plr, "gone1") return end
	if m.again[a] and m.again[b] then local mode = m.mode.id leave(a) leave(b) begin(mode, a, b) else remote:FireClient(plr == a and b or a, "wants", plr.DisplayName) end
end
function Do.leave(plr) leave(plr) end
function Do.hello(plr, p) -- their screen is ready: anything sent before this may have been missed
	if p.ready then return end
	p.ready = true
	push(plr)
	if p.gift then p.gift = nil remote:FireClient(plr, "gift", p.s.days, Data.gift(p.s.days)) end
end
function Do.cry(plr, p) local m, f = mine(plr) if m and now() - (p.cried or 0) > 1.5 then p.cried = now() tell(m, "cry", f.side) end end
function Do.invite(plr, p, id, mode)
	if p.match or type(id) ~= "number" or type(mode) ~= "string" or mode ~= "any" and not Data.MODE[mode] or now() - (p.askAt or 0) < 3 then return end
	local to = Players:GetPlayerByUserId(id)
	local q = to and people[to]
	if not q or to == plr then return end
	if q.match then remote:FireClient(plr, "say", to.DisplayName .. " is in a match") return end
	p.askAt = now()
	q.asked = { from = plr, mode = mode, at = now() }
	remote:FireClient(to, "asked", plr.DisplayName, mode)
	remote:FireClient(plr, "say", "Asked " .. to.DisplayName .. " to play")
end
function Do.accept(plr, p, yes)
	local a = p.asked
	p.asked = nil
	if not a or now() - a.at > 30 or not people[a.from] then return end
	if yes ~= true then remote:FireClient(a.from, "say", plr.DisplayName .. " said not now") return end
	if p.match or people[a.from].match then return end
	unwait(plr) unwait(a.from)
	begin(a.mode, a.from, plr)
end
function Do.pet(plr, p, id)
	local q = type(id) == "string" and Data.PET[id]
	if not q then return end
	if not p.s.pets[id] then if p.s.coins < q.price then return end p.s.coins -= q.price p.s.pets[id] = true end
	p.s[q.side == 1 and "cat" or "dog"] = id
	push(plr)
end
function Do.load(plr, p, l) if Data.goodLoad(l) then p.s.load = { l[1], l[2], l[3] } push(plr) end end
function Do.seen(plr, p) p.s.seen = 1 end
remote.OnServerEvent:Connect(function(plr, what, ...)
	local p = people[plr]
	if not p or type(what) ~= "string" or not Do[what] or p.budget <= 0 then return end
	p.budget -= 1
	Do[what](plr, p, ...)
end)

---------------------------------------------------------------- people coming and going
local function character(plr, char)
	local p = people[plr]
	if not p then return end
	local m = p.match
	if not m then return end
	local f = m.f[1].plr == plr and m.f[1] or m.f[2]
	if f.char == char then return end
	task.wait(0.2)
	if not bind(m, f, char) or p.match ~= m then return end
	if m.phase == "fight" and not f.out then ko(m, f, "fell") end
	if m.phase ~= "over" then f.char:PivotTo(m.arena.spawn[f.side]) hold(f) pace(m, f) end
end
local function join(plr)
	if people[plr] then return end
	local data, ok = nil, store == nil
	for try = 1, 3 do if store then ok = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if ok then break end task.wait(try) end
	if not plr.Parent then return end
	people[plr] = { s = Data.load(data), safe = ok, budget = 60 }
	local ls, win = Instance.new("Folder"), Instance.new("IntValue")
	ls.Name, win.Name, win.Value = "leaderstats", "Wins", people[plr].s.wins
	win.Parent = ls ls.Parent = plr
	people[plr].win = win
	plr.CharacterAdded:Connect(function(c) character(plr, c) end)
	push(plr)
	if ok then newDay(plr) end
	if not ok then remote:FireClient(plr, "say", "Saving is down right now. This visit won't be kept.") end
end
Players.PlayerAdded:Connect(join)
for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
Players.PlayerRemoving:Connect(function(plr) unwait(plr) leave(plr) save(plr) people[plr] = nil end)
game:BindToClose(function() local n = 0 for plr in pairs(people) do n += 1 task.spawn(function() save(plr) n -= 1 end) end local e = os.clock() + 20 while n > 0 and os.clock() < e do task.wait(0.1) end end)

---------------------------------------------------------------- the clock
local slow, saveAt, topAt = 0, 90, 4
RunService.Heartbeat:Connect(function(dt)
	dt = math.min(dt, 0.1)
	for m in pairs(matches) do step(m, dt) end
	slow += dt
	if slow < 0.5 then return end
	for _, p in pairs(people) do p.budget = math.min(60, p.budget + slow * 34) end
	saveAt -= slow topAt -= slow slow = 0
	matchUp()
	if saveAt < 0 then saveAt = 120 for plr, p in pairs(people) do if p.safe and not p.match then newDay(plr) end task.spawn(save, plr) end end
	if topAt < 0 and topWins then
		topAt = 120
		task.spawn(function()
			local ok, page = pcall(function() return topWins:GetSortedAsync(false, 8):GetCurrentPage() end)
			if not ok then return end
			for i = 1, 8 do
				local e, name = page[i], nil
				if e then pcall(function() name = Players:GetNameFromUserIdAsync(tonumber(e.key)) end) end
				World.names[i].Text = e and i .. ".  " .. (name or "A mystery player") or i == 1 and "Nobody yet" or ""
				World.nums[i].Text = e and tostring(e.value) or ""
			end
		end)
	end
end)
