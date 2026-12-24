-- Dragon Thieves: the server knows where every treasure is, who carries it and how loud it was
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, S.who, Vector3.new(1, 0, 1)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- the cave
put({ { "c", 0, -2, 0, D.R * 2 + 4, 4, D.R * 2 + 4, "6a5f80" } })
put({ { "c", 0, 0.05, 0, D.NEST * 2, 0.3, D.NEST * 2, "ffc02f" }, { "c", 0, 0.1, 0, D.NEST * 2 - 3, 0.34, D.NEST * 2 - 3, "8a6a3c" } }, nil, false)
for i = 0, 23 do
	local cf = CFrame.Angles(0, i * math.pi / 12, 0)
	put({ { "b", 0, D.UP / 2 - 4, D.R + 9, 24, D.UP + 8, 16, i % 2 == 0 and "54496c" or "4a4062" }, { "b", 0, D.UP + 0.4, D.R + 13, 27, 1, 24, "7a6e96" }, { "s", i % 3 * 3 - 3, D.UP + 16, D.R + 34, 30, 44 + i % 4 * 8, 24, i % 2 == 0 and "473d5e" or "3e3554" } }, cf)
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(23, 60, 1.4), cf * CFrame.new(0, 30, D.R + 0.8), world
	if i % 3 == 0 then put({ { "c", 0, 7, D.R - 2, 1, 5, 1, "8a5a34" }, { "s", 0, 10.4, D.R - 2, 2.2, 3.4, 2.2, "ff9a2f", 0, 0, 0, "n" } }, cf * CFrame.Angles(0, math.pi / 24, 0), false) end
end
for i = 1, 8 do -- the dens
	local c, at = D.COL[i], D.den(i)
	local cf = CFrame.lookAt(at, Vector3.zero)
	put({ { "c", 0, 0.1, 0, D.DENR * 2, 0.4, D.DENR * 2, c }, { "c", 0, 0.16, 0, D.DENR * 2 - 2, 0.44, D.DENR * 2 - 2, "fff4e0" } }, cf, false)
	put({ { "b", 0, 5, D.DENR + 1, 15, 10, 1.4, c }, { "b", 0, 10.6, D.DENR - 1.5, 17, 1.2, 7, "fff4e0", 0.25 }, { "b", 0, 11, D.DENR - 1.5, 6, 1.3, 7.1, c, 0.25 } }, cf)
end
for i = 1, 26 do local a, r = i * 2.4, rnd:NextNumber(6, D.NEST - 3) put({ { "s", math.cos(a) * r, 0.2, math.sin(a) * r, rnd:NextNumber(3, 7), 1.6, rnd:NextNumber(3, 7), i % 3 == 0 and "ffe07a" or "ffc02f" } }, nil, false) end
B.boardAt(world, CFrame.new(0, D.UP + 3, -D.R - 26) * CFrame.Angles(0, math.pi, 0), "RICHEST THIEVES IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(36, 1, 10), CFrame.new(0, D.UP + 1.4, D.R + 13), 0, world end
do local w = Instance.new("Part") w.Shape, w.Anchored, w.Transparency, w.Size, w.CFrame, w.Parent = Enum.PartType.Cylinder, true, 1, Vector3.new(30, 21, 21), CFrame.new(0, 15, 0) * CFrame.Angles(0, 0, math.pi / 2), world end -- the dragon itself, drawn by every screen
world.Parent = W
---------------------------------------------------------------- treasure
local night = D.NIGHTS[1]
local guard = {} -- den -> safe until
local items, itemId, noise, awake = {}, 0, 0, nil -- awake: when it goes back to sleep
local function now() return os.clock() end
local function where(q) if q.by then local v = S.pos(q.by) return v or q.at end return q.at end
local function tell(q, plr) local f = plr and function(...) B.tell(plr, ...) end or B.all f("item", q.id, q.k, q.by and q.by.id or 0, q.at, q.den or 0) end
local function pickKind() if night.eggs and rnd:NextNumber() < 0.45 then return #D.LOOT end local n = 0 for _, l in ipairs(D.LOOT) do n += l.w end n = rnd:NextNumber(0, n) for i, l in ipairs(D.LOOT) do n -= l.w if n <= 0 then return i end end return 1 end
local function spawn(out) itemId += 1 local a, r = rnd:NextNumber(0, 6.283), out and rnd:NextNumber(D.NEST + 4, 48) or rnd:NextNumber(13.5, D.NEST - 3) local q = { id = itemId, k = pickKind(), at = Vector3.new(math.cos(a) * r, 0, math.sin(a) * r), nest = not out or nil } items[q.id] = q tell(q) end
local function gone(q) items[q.id] = nil B.all("lost", q.id) end
local function worth(p) local n = 0 for _, q in pairs(items) do if q.den == p.den then n += D.LOOT[q.k].v end end return n end
local function scores() local l = {} for id, p in pairs(who) do p.score = p.gone and 0 or worth(p) table.insert(l, { id, p.score }) end table.sort(l, function(a, b) if a[2] ~= b[2] then return a[2] > b[2] end return a[1] < b[1] end) B.all("score", l) return l end
local function speed(p)
	if now() < p.stun then return 0 end
	local v = p.plr and 20 + B.level(p.plr, "feet") * 0.5 or p.base
	if p.has then v *= 1 - (1 - D.LOOT[p.has.k].slow) * (p.plr and 0.93 ^ B.level(p.plr, "arms") or 1) end
	return v
end
local function pace(p) if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = speed(p) end end end
local function free(den) local used = {} for _, q in pairs(items) do if q.den == den then used[q.slot] = true end end for k = 1, 12 do if not used[k] then return k end end return 12 end
local function lift(p, q)
	local from = q.den
	q.den, q.slot, q.nest, q.by = nil, nil, nil, p
	p.has = q
	tell(q) pace(p)
	return from
end
local function drop(p, v) -- it rolls out of your hands
	local q = p.has
	if not q then return end
	local at = (S.pos(p) or q.at) * FLAT + (v or Vector3.zero)
	local m = at.Magnitude
	if m > D.R - 4 then at = at / m * (D.R - 4) elseif m < 13 then at = m > 0.1 and at / m * 13 or Vector3.new(13, 0, 0) end
	p.has, q.by, q.at, q.free = nil, nil, at, now() + 0.7
	p.empty = now() + 0.9
	tell(q) pace(p)
end
local function bank(p)
	local q = p.has
	q.by, p.has, q.den, q.slot = nil, nil, p.den, free(p.den)
	q.at = D.slot(p.den, q.slot)
	tell(q) pace(p) scores()
	if p.plr then
		local l = D.LOOT[q.k]
		B.count(p.plr, "loot") if q.k == #D.LOOT then B.count(p.plr, "egg") end
		B.tell(p.plr, "banked", l.n, l.v, B.earn(p.plr, l.v * 0.3 * (1 + 0.15 * B.level(p.plr, "pay"))))
	end
end
local function wake()
	awake = now() + 9.5
	noise = D.WAKE
	B.all("wake")
	W:SetAttribute("Awake", W:GetServerTimeNow() + 1.6)
end
local function hush(n, p) if awake then return end noise = math.min(D.WAKE, noise + n * (night.noise or 1) * (p.plr and 0.92 ^ B.level(p.plr, "soft") or 1)) if noise >= D.WAKE then wake() end end
local function fling(p, d, k) if p.plr then B.tell(p.plr, "knock", d * k + Vector3.new(0, k * 0.7, 0)) else p.vx, p.vz = d.X * k, d.Z * k end end
function B.on.bonk(plr) local p = S.me(plr) if S.state == "play" and p then S.bonk(p) end end
function S.bonk(p) -- a sack over the head: the nearest thief drops everything
	local t, at = now(), S.pos(p)
	if t < p.bonkAt or t < p.stun or not at then return end
	p.bonkAt = t + (p.plr and 1.4 or 2.2)
	local best, bd
	for _, q in pairs(who) do if q ~= p and not q.gone and t > q.safe then local v = S.pos(q) local d = v and (v - at).Magnitude - (q.has and 3 or 0) if d and d < 8.5 and (not bd or d < bd) then best, bd = q, d end end end
	if not best then B.all("swing", p.id) return end
	if night.wide then for _, q in pairs(who) do if q ~= p and q ~= best and not q.gone and t > q.safe and q.has then local v = S.pos(q) if v and (v - at).Magnitude < 9 then q.safe = t + 2.4 drop(q) B.all("hit", p.id, q.id) end end end end
	local v = S.pos(best)
	local d = (v - at) * FLAT d = d.Magnitude > 0.1 and d.Unit or Vector3.new(1, 0, 0)
	best.safe = t + 2.4
	best.stun = t + 0.8 task.delay(0.85, pace, best)
	if best.has then if p.plr then B.count(p.plr, "bonk") B.earn(p.plr, 5) end drop(best, d * 5) end
	pace(best) fling(best, d, 38)
	B.all("hit", p.id, best.id)
end
---------------------------------------------------------------- bots
local function plan(p)
	local at, t = S.pos(p), now()
	p.think = t + rnd:NextNumber(0.6, 1.6)
	if p.has then p.goal, p.want = D.den(p.den), nil return end
	if awake then local a = math.atan2(at.Z, at.X) if at.Magnitude < D.NEST + 14 then p.goal, p.want = Vector3.new(math.cos(a), 0, math.sin(a)) * (D.NEST + 20), nil return end end
	local best, bs
	for _, q in pairs(items) do
		if not q.by and q.den ~= p.den then
			if not (awake and q.nest) and t > (q.free or 0) then
				local s = D.LOOT[q.k].v * p.greed - (q.at - at).Magnitude * 0.55 + rnd:NextNumber(0, 12) - (q.den and 8 + 20 * p.shy or 0) + (q.nest and -noise * 0.2 * p.shy or 8)
				if not bs or s > bs then best, bs = q, s end
			end
		end
	end
	p.want = best
	p.goal = best and best.at or D.den(p.den)
end
local function think(p, dt)
	local t = now()
	if t > p.think or p.want and (p.want.by or not items[p.want.id]) then plan(p) end
	local at = Vector3.new(p.x, 0, p.z)
	if rnd:NextNumber() < dt * 1.6 and not p.has then for _, q in pairs(who) do if q ~= p and q.has and not q.gone then local v = S.pos(q) if v and (v - at).Magnitude < 8 then S.bonk(p) break end end end end
	local drag = math.min(1, dt * 5)
	p.vx, p.vz = p.vx * (1 - drag), p.vz * (1 - drag)
	local go = Vector3.zero
	if p.goal then
		local d = (p.goal - at) * FLAT
		if d.Magnitude > 1.2 then
			go = d.Unit
			-- go round the dragon, not through it
			local near = at.Magnitude if near < 22 and at:Dot(d) < 0 and near > 0.1 then local side = Vector3.new(-at.Z, 0, at.X).Unit if side:Dot(d) < 0 then side = -side end go = (go * 0.4 + side + at.Unit * math.max(0, 15 - near) * 0.3).Unit end
		end
	end
	local s = speed(p)
	local x, z = p.x + (go.X * s + p.vx) * dt, p.z + (go.Z * s + p.vz) * dt
	local m = math.sqrt(x * x + z * z)
	if m > D.R - 2 then x, z = x / m * (D.R - 2), z / m * (D.R - 2) elseif m < 12 and m > 0.01 then x, z = x / m * 12, z / m * 12 end
	p.x, p.z = x, z
end
---------------------------------------------------------------- one step
local function step(dt)
	local t = now()
	if awake then if t > awake then awake = nil noise = 0 B.all("sleep") for _, p in pairs(who) do if p.brave and p.plr then B.count(p.plr, "awake") end p.brave = nil end end else noise = math.max(0, noise - dt * 2.2) end
	local fire = awake and t > awake - 7.9
	for _, p in pairs(who) do
		if not p.gone then
			if p.bot then think(p, dt) end
			local at = S.pos(p)
			if at then
				if p.plr and at.Y < -14 then S.put(p.plr, CFrame.new(D.den(p.den) + Vector3.new(0, 5, 0))) end
				at *= FLAT
				if awake and at.Magnitude < D.NEST + 6 then
					p.brave = true
					if fire and t > p.burnt and at.Magnitude < D.NEST + 4 then -- toasted
						p.burnt, p.brave = t + 2.5, nil
						p.stun = t + 1.4 task.delay(1.45, pace, p)
						if p.has then local q = p.has drop(p) gone(q) end
						pace(p) fling(p, at.Magnitude > 0.1 and at.Unit or Vector3.new(1, 0, 0), 62)
						B.all("burn", p.id)
						if p.plr then B.tell(p.plr, "toast") end
					end
				end
				if p.has then if (at - D.den(p.den)).Magnitude < D.DENR then bank(p) end
				elseif t > p.stun and t > p.empty then
					local best, bd
					for _, q in pairs(items) do if not q.by and q.den ~= p.den and t > (q.free or 0) and (not q.den or t > (guard[q.den] or 0)) then local d = (q.at - at).Magnitude if d < 3.8 and (not bd or d < bd) then best, bd = q, d end end end
					if best and best.den then -- somebody's den: that takes a moment
						if p.on ~= best then p.on, p.since = best, t if p.plr then B.tell(p.plr, "stealing", D.STEAL * 0.88 ^ B.level(p.plr, "pick")) end end
						if t - p.since > D.STEAL * (p.plr and 0.88 ^ B.level(p.plr, "pick") or 1.7) then
							local den = lift(p, best) p.on = nil
							guard[den] = t + 4 -- one thief at a time
							local from for _, q in pairs(who) do if q.den == den then from = q end end
							if p.plr then B.count(p.plr, "steal") B.add(p.plr, "Steals", 1) end
							if from and from.plr then B.tell(from.plr, "robbed", p.name, D.LOOT[best.k].n) end
							scores()
						end
					elseif best then local nest = best.nest lift(p, best) p.on = nil if nest then hush(D.LOOT[best.k].noise, p) end if p.plr then B.tell(p.plr, "lift", best.k) end
					elseif p.on then p.on = nil if p.plr then B.tell(p.plr, "stealing", 0) end end
				end
			end
		end
	end
end
---------------------------------------------------------------- rounds
local function dress(plr, on)
	local _, _, c = B.body(plr)
	local h = c and c:FindFirstChild("Head")
	if not h then return end
	local old = c:FindFirstChild("Mask") if old then old:Destroy() end
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local f = Instance.new("Folder") f.Name = "Mask"
	Kit.stick({ { "b", 0, 0.12, -0.05, 1.42, 0.42, 1.36, q.c }, { "s", 0.3, 0.14, -0.72, 0.34, 0.26, 0.1, q.c2 }, { "s", -0.3, 0.14, -0.72, 0.34, 0.26, 0.1, q.c2 }, { "b", 0.25, -0.1, 0.85, 0.24, 0.8, 0.14, q.c, -0.4, 0, 0.3 }, { "b", -0.2, -0.05, 0.85, 0.24, 0.7, 0.14, q.c, -0.4, 0, -0.3 } }, h, CFrame.new(), 1, f)
	f.Parent = c
end
function B.dressed(plr) dress(plr) end
local function enter(plr, den) local id = S.free() local p = { id = id, den = den, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or D.BOTS[den], c = D.COL[den], stun = 0, safe = 0, bonkAt = 0, burnt = 0, empty = 0, think = 0, vx = 0, vz = 0, base = rnd:NextNumber(16.5, 19.5), greed = rnd:NextNumber(0.35, 1), shy = rnd:NextNumber(0.2, 1.4), score = 0 } who[id] = p local v = D.den(den) p.x, p.z = v.X, v.Z if plr then plr:SetAttribute("Me", id) plr:SetAttribute("Den", den) S.put(plr, CFrame.lookAt(v + Vector3.new(0, 4, 0), Vector3.new(0, 4, 0))) pace(p) end return p end
table.insert(B.ready, function(plr)
	plr:SetAttribute("Me", 0)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") c:WaitForChild("Head") task.wait(0.3) dress(plr) local p = S.me(plr) if p and S.state == "play" then S.put(plr, CFrame.new(D.den(p.den) + Vector3.new(0, 4, 0))) pace(p) end end)
	dress(plr)
	if S.state == "play" and not S.me(plr) and B.body(plr) then -- take over from a bot, with its den and its loot
		for id, p in pairs(who) do if p.bot and not p.gone then if p.has then drop(p) end who[id] = nil enter(plr, p.den) break end end
		scores()
	end
	S.name()
end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then if p.has then drop(p) end local v = D.den(p.den) p.plr, p.bot, p.x, p.z, p.name = nil, true, v.X, v.Z, D.BOTS[p.den] S.name() end end) -- a bot takes over
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() for _, q in pairs(items) do tell(q, plr) end scores() end
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
task.spawn(function() while true do task.wait(0.25) W:SetAttribute("Noise", math.floor(noise)) end end)
while true do
	night = D.NIGHTS[S.pause(D.BREAK, D.NIGHTS)]
	for id in pairs(who) do who[id] = nil end
	for _, q in pairs(items) do gone(q) end
	items, noise, awake, guard = {}, 0, nil, {}
	local list = S.ready()
	for i = 1, 8 do if i <= #list or i <= D.CROWD then enter(list[i], i) end end
	S.name() scores()
	S.set("play", D.ROUND)
	B.all("start")
	for _ = 1, 9 do spawn() end
	local last, more, e = now(), now() + 3, now() + D.ROUND
	while now() < e and next(B.people) do
		task.wait(0.05)
		local t = now()
		step(math.min(0.2, t - last))
		last = t
		if t > more then more = t + rnd:NextNumber(1.6, 3) local n, all = 0, 0 for _, q in pairs(items) do all += 1 if q.nest then n += 1 end end if n < 9 * (night.more or 1) and all < 90 and not awake then spawn() if night.more then spawn() end end if night.rain and all < 90 then spawn(true) spawn(true) end end
	end
	S.set("end")
	if awake then awake = nil B.all("sleep") end
	for _, p in pairs(who) do if p.has then drop(p) end end
	local l = scores()
	for place, q in ipairs(l) do
		local p = who[q[1]]
		if p.plr and B.people[p.plr] then
			local win = place == 1 and q[2] > 0
			local c = B.earn(p.plr, (20 + q[2] * 0.4 + (win and 90 or math.max(0, 40 - place * 7))) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if win then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) S.win(p.plr) end
			B.tell(p.plr, "done", win and 1 or math.max(2, place), q[2], c, B.best(p.plr, "Best", q[2]))
		end
	end
	local w = l[1] and who[l[1][1]]
	B.all("over", w and w.name or "Nobody", w and w.id or 0)
	task.wait(6)
end
