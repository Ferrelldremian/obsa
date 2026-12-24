-- Torches Out. Everything that decides something happens here: the rules are in Core, which is made from the DREX game.
-- The dungeon itself is built on each player's own screen from the same number (the seed), so the server only keeps count.
local Players, RS, Run, DSS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("DataStoreService")
local Shared = RS:WaitForChild("Shared")
local C, Data = require(Shared:WaitForChild("Core")), require(Shared:WaitForChild("Data"))
local K, AT = Data.K, Data.AT
local function event(name) local e = Instance.new("RemoteEvent") e.Name = name e.Parent = RS return e end
local remote, state = event("Torches"), event("TorchesState")
local okStore, store = pcall(function() return DSS:GetDataStore("Torches_v1") end)
if not okStore then store = nil end
local people = {} -- what we know about each player
local G, seats, phase, clock, wait0 = nil, {}, "wait", 0, Data.WAIT
local rnd, lastHunter = Random.new(), ""
local function spot(x, z, y) return AT + Vector3.new(x * K, y or 3, z * K) end
local function body(plr) local c = plr.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end

---------------------------------------------------------------- the camp, where everyone waits
local lobby = Instance.new("Folder")
lobby.Name, lobby.Parent = "Lobby", workspace
local Kit, Models = require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("Models"))
local function block(x, y, z, w, h, d, c, mat, shape)
	local p = Instance.new("Part")
	p.Size, p.CFrame, p.Color, p.Material, p.Anchored = Vector3.new(w, h, d), CFrame.new(x, y, z), Color3.fromHex(c), mat or Enum.Material.Rock, true
	p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	if shape then p.Shape = shape end
	p.Parent = lobby
	return p
end
do
	block(0, -2, 0, 150, 4, 150, "4a5a45", Enum.Material.Grass)
	block(0, 0.05, 0, 0.5, 46, 46, "6d6076", Enum.Material.Cobblestone, Enum.PartType.Cylinder).CFrame = CFrame.new(0, 0.05, 0) * CFrame.Angles(0, 0, math.pi / 2)
	for i = 0, 27 do -- old walls all round
		local a = i / 28 * math.pi * 2
		local h = 13 + (i * 7) % 9
		local w = block(math.sin(a) * 62, h / 2, math.cos(a) * 62, 14.6, h, 5, i % 2 == 0 and "5f586e" or "565066", Enum.Material.Cobblestone)
		w.CFrame = CFrame.new(math.sin(a) * 62, h / 2, math.cos(a) * 62) * CFrame.Angles(0, a, 0)
	end
	for i = 0, 6 do -- the fire in the middle
		local a = i / 7 * math.pi * 2
		block(math.sin(a) * 3.6, 0.7, math.cos(a) * 3.6, 1.9, 1.5, 1.9, "77707f")
	end
	for i = 0, 2 do local l = block(0, 1, 0, 5.4, 0.9, 0.9, "6b4526", Enum.Material.Wood) l.CFrame = CFrame.new(0, 0.9, 0) * CFrame.Angles(0, i * 1.05, 0.16) end
	local fire = block(0, 1.6, 0, 2, 2, 2, "ffb347", Enum.Material.Neon, Enum.PartType.Ball)
	fire.CanCollide = false
	local f = Instance.new("Fire") f.Size, f.Heat, f.Parent = 9, 12, fire
	local l = Instance.new("PointLight") l.Range, l.Brightness, l.Color, l.Shadows, l.Parent = 52, 3, Color3.fromRGB(255, 170, 90), true, fire
	local order = { "warden", "hound", "moth", "mimic" }
	for i, k in ipairs(order) do -- the four hunters, as statues to get to know
		local a = math.pi + (i - 2.5) * 0.46
		local at = CFrame.new(math.sin(a) * 34, 0, math.cos(a) * 34) * CFrame.Angles(0, a + math.pi, 0)
		local base = block(0, 0, 0, 9, 2.4, 9, "3f3a4c", Enum.Material.Slate) base.CFrame = at * CFrame.new(0, 1.2, 0)
		local P = Models.HUNT[k]
		local up = at * CFrame.new(0, 2.4, 0)
		local function put(list, x, y, z, flip) if list then Kit.static(list, up * CFrame.new(x * K, y * K, z * K) * CFrame.Angles(0, flip and math.pi or 0, 0), K, lobby) end end
		for _, q in ipairs(P.four and { { -1, 0.5 }, { 1, 0.5 }, { -1, -0.6 }, { 1, -0.6 } } or P.float and { { 0, 0 } } or { { -1, 0 }, { 1, 0 } }) do put(P.leg, q[1] * P.gap, P.hip, q[2]) end
		put(P.body, 0, P.hip + 0.02, 0)
		local hy, hz = k == "hound" and 0.62 or k == "mimic" and 0.7 or k == "moth" and 1.12 or 1.16, k == "hound" and 0.8 or k == "mimic" and -0.42 or 0.06
		put(P.head, 0, P.hip + hy, hz) put(P.glow, 0, P.hip + hy, hz)
		if P.arm then for s = -1, 1, 2 do put(P.arm, s * P.reach, P.hip + (k == "moth" and 0.82 or k == "mimic" and 0.5 or 0.96), 0.05) end end
		if P.wing then put(P.wing, 0.12, P.hip + 0.7, -0.3) put(P.wing, -0.12, P.hip + 0.7, -0.3, true) end
		local sign = Instance.new("BillboardGui") sign.Size, sign.StudsOffset, sign.MaxDistance = UDim2.fromScale(13, 4), Vector3.new(0, 13, 0), 90
		local t = Instance.new("TextLabel") t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3, t.TextStrokeTransparency = UDim2.fromScale(1, 1), 1, true, Enum.Font.FredokaOne, Color3.fromRGB(255, 226, 170), 0.4
		t.Text = Data.HUNTER[k].icon .. " " .. C.HUNTERS[k].n t.Parent = sign sign.Parent = base
		local g = Instance.new("PointLight") g.Range, g.Brightness, g.Color, g.Parent = 18, 1.4, Color3.fromHex(P.light[1]:gsub("#", "")), base
	end
	for i = 0, 5 do local a = 0.6 + i * 0.9 Kit.static(Models.THINGS["p" .. i % 5], CFrame.new(math.sin(a) * 25, 0.3, math.cos(a) * 25) * CFrame.Angles(0, i, 0), K, lobby, true) end
	local s = Instance.new("SpawnLocation") s.Size, s.CFrame, s.Anchored, s.Transparency, s.CanCollide, s.Neutral, s.Duration = Vector3.new(16, 1, 8), CFrame.new(0, 0.6, 18), true, 1, false, true, 0
	s.Parent = lobby
end
local function home(plr)
	local r, h, c = body(plr)
	if not r then return end
	r.Anchored = false
	h.WalkSpeed, h.UseJumpPower, h.JumpPower = 16, true, 50
	for _, d in ipairs(c:GetDescendants()) do local was = d:GetAttribute("Was") if was then d.Transparency = was d:SetAttribute("Was", nil) end end
	r.CFrame = CFrame.new(rnd:NextInteger(-9, 9), 5, 19 + rnd:NextInteger(-3, 3))
end

---------------------------------------------------------------- saving
local function save(plr)
	local p = people[plr]
	if not p or not p.safe or not store then return end
	pcall(function() store:SetAsync("u" .. plr.UserId, { esc = p.esc, got = p.got, rounds = p.rounds, flame = p.flame, role = p.role, seen = p.seen }) end)
end
local function up(plr, key, n) plr:SetAttribute(key, (plr:GetAttribute(key) or 0) + n) end
local function stats(plr) local p = people[plr] p.ls.Escapes.Value, p.ls.Catches.Value = p.esc, p.got remote:FireClient(plr, "me", { esc = p.esc, got = p.got, rounds = p.rounds, flame = p.flame, role = p.role, seen = p.seen }) end

---------------------------------------------------------------- rounds
local function roundFor(plr)
	if not G then return nil end
	local who, mine = {}, 0
	for i = 0, G.p.n - 1 do local p = G.p[i] who[i + 1] = { name = p.name, role = p.role, bot = p.bot, c = p.c, id = p.uid or 0, f = p.f or 1 } if p.plr == plr then mine = i + 1 end end
	return { seed = G.seed, hunter = G.hunter, level = G.level, who = who, me = mine }
end
local function lobbyInfo(plr) remote:FireClient(plr, "wait", math.max(0, math.ceil(clock))) end
local function start()
	local hu, run = {}, {}
	for _, plr in ipairs(Players:GetPlayers()) do if people[plr] and people[plr].ready and body(plr) then table.insert(run, plr) end end
	if #run == 0 then clock = 3 return end
	for _, plr in ipairs(run) do if people[plr].role == "hunt" then table.insert(hu, plr) end end
	if #hu == 0 and #run >= 3 then for _, plr in ipairs(run) do if people[plr].role == "any" then table.insert(hu, plr) end end end
	table.sort(hu, function(a, b) return people[a].hunted < people[b].hunted end) -- whoever waited longest
	local hunter = hu[1]
	local kinds, best = { "warden", "hound", "moth", "mimic" }, 0
	table.remove(kinds, table.find(kinds, lastHunter) or 5)
	local kind = kinds[rnd:NextInteger(1, #kinds)]
	lastHunter = kind
	local who = { n = 0 }
	local function add(t) who[who.n] = t who.n += 1 end
	for _, plr in ipairs(run) do
		local p = people[plr]
		best = math.max(best, p.esc)
		if plr ~= hunter and who.n < 8 then add({ name = plr.DisplayName, role = "run", bot = false, plr = plr, uid = plr.UserId, c = who.n, f = p.flame }) end
	end
	local names = table.clone(Data.NAMES)
	while who.n < Data.SEATS - 1 do add({ name = table.remove(names, rnd:NextInteger(1, #names)), role = "run", bot = true, c = who.n, f = 1 }) end
	if hunter then people[hunter].hunted = os.clock() add({ name = hunter.DisplayName, role = "hunt", bot = false, plr = hunter, uid = hunter.UserId, c = 0 })
	else add({ name = C.HUNTERS[kind].n, role = "hunt", bot = true, c = 0 }) end
	G = C.round(rnd:NextInteger(1, 1000000), kind, who, math.clamp(1 + math.floor(best / 2), 1, 6))
	seats, phase, clock = {}, "load", 5
	for i = 0, G.p.n - 1 do
		local p = G.p[i]
		if p.plr then seats[p.plr] = p p.pace = 0 end
	end
	for _, plr in ipairs(Players:GetPlayers()) do if people[plr] then people[plr].built = false remote:FireClient(plr, "round", roundFor(plr)) end end
end
local function place(p) -- put a player where the rules say
	local r, h, c = body(p.plr)
	if not r then return end
	r.CFrame = CFrame.new(spot(p.x, p.z)) * CFrame.Angles(0, p.a + math.pi, 0)
	r.AssemblyLinearVelocity = Vector3.zero
	r.Anchored = p.st == "caged"
	p.lx, p.lz, p.seenTp, p.pace = p.x, p.z, p.tp, 0.6
	return r, h, c
end
local function enter()
	phase = "play"
	for plr, p in pairs(seats) do
		local r, h, c = place(p)
		if r then
			h.UseJumpPower, h.JumpPower = true, 0
			if p.role == "hunt" then for _, d in ipairs(c:GetDescendants()) do if d:IsA("BasePart") or d:IsA("Decal") then d:SetAttribute("Was", d.Transparency) d.Transparency = 1 end end end
			plr:SetAttribute("TORole", p.role)
			plr:SetAttribute("THide", p.role == "hunt" or nil)
			up(plr, "TRounds", 1)
			people[plr].rounds += 1
		else p.bot = true seats[plr] = nil end
	end
	remote:FireAllClients("go")
end
local function out(plr, p) -- someone's round is over, or they left: a computer player carries on if they were still in it
	seats[plr] = nil
	if G and not G.over and (p.st == "run" or p.st == "caged") then p.bot = true p.plr = nil p.name ..= " 🤖" p.use = false C.leave(p) remote:FireAllClients("bot", p.n + 1, p.name) end
	plr:SetAttribute("TORole", nil) plr:SetAttribute("THide", nil)
	home(plr)
end
local function finish()
	local o, list = G.over, {}
	for i = 0, G.p.n - 1 do local p = G.p[i] list[i + 1] = { p.st, p.did.runes, p.did.saves, p.did.caught } end
	remote:FireAllClients("over", { free = o.free, of = o.of, list = list, t = math.floor(G.t) })
	phase, clock = "over", 8
end
local EV = { caught = true, saved = true, rune = true, open = true, exit = true, free = true, out = true, gate = true, power = true, wrong = true, right = true, found = true, item = true, swing = true, leap = true, fooled = true }
local function events()
	local list = {}
	for i = 0, G.ev.n - 1 do
		local e = G.ev[i]
		if EV[e.k] then
			local s = { k = e.k, n = (e.n or -1) + 1, i = e.i, by = e.by and e.by + 1 or nil, x = e.x, z = e.z }
			table.insert(list, s)
			local who = e.n and G.p[e.n]
			local plr = who and who.plr
			if e.k == "free" and plr then people[plr].esc += 1 up(plr, "TFree", 1) stats(plr)
			elseif e.k == "rune" and plr then up(plr, "TRunes", 1)
			elseif e.k == "saved" and G.p[e.by].plr then up(G.p[e.by].plr, "TSaves", 1)
			elseif e.k == "caught" then local h = C.hunterOf(G) if h and h.plr then people[h.plr].got += 1 up(h.plr, "TCatch", 1) stats(h.plr) end end
		end
	end
	G.ev = { n = 0 }
	if #list > 0 then remote:FireAllClients("ev", list) end
end
local r2 = function(v) return math.floor(v * 100 + 0.5) / 100 end
local function snapshot()
	local s = { t = r2(G.t), w = G.power, r = {}, e = {}, g = {}, i = {}, f = {}, p = {}, b = r2(G.reveal) }
	for i = 0, G.runes.n - 1 do s.r[i + 1] = r2(G.runes[i]) end
	for i = 0, G.exits.n - 1 do s.e[i + 1] = r2(G.exits[i]) end
	for i = 0, G.gates.n - 1 do s.g[i + 1] = G.gates[i].shut > 0 and 1 or G.gates[i].cd > 0 and 2 or 0 end
	for i = 0, G.items.n - 1 do s.i[i + 1] = G.items[i] end
	for i = 0, G.fx.n - 1 do local f = G.fx[i] s.f[i + 1] = { f.k, r2(f.x), r2(f.z), f.f } end
	for i = 0, G.p.n - 1 do
		local p = G.p[i]
		local bits = (p.torch and 1 or 0) + (p.rune >= 0 and 2 or 0) + (p.hide > 0 and 4 or 0) + (p.dash > 0 and 8 or 0) + (p.grab > 0.7 and 16 or 0) + (p.safe > 0 and 32 or 0)
		s.p[i + 1] = { r2(p.x), r2(p.z), r2(p.a), p.st, bits, p.st == "caged" and math.ceil(C.CAGE - p.cageT) or 0, r2(p.mv) }
	end
	for _, plr in ipairs(Players:GetPlayers()) do
		if people[plr] and people[plr].ready then
			local p, mine = seats[plr], nil
			if p then
				local b = C.near(G, p)
				mine = { cd = r2(p.cd), item = p.item, dark = r2(p.dark), slow = r2(p.slow), hold = r2(p.hold), lock = r2(p.lock), near = b and b.k or "", grab = r2(p.grab), hide = r2(p.hide), rune = p.rune + 1 }
				if p.q then mine.g = p.q.g + 1 mine.o = { p.q.o[0] + 1, p.q.o[1] + 1, p.q.o[2] + 1, p.q.o[3] + 1 } end
			end
			state:FireClient(plr, s, mine)
		end
	end
end
local function track(plr, p, dt) -- read where a player walked, and pull them back if that isn't possible
	local r, h = body(plr)
	if not r then out(plr, p) return end
	if p.st ~= "run" then p.mv = 0 return end
	local v = r.Position - AT
	local x, z = v.X / K, v.Z / K
	local sp = C.speed(G, p)
	local dx, dz = x - p.lx, z - p.lz
	local d = math.sqrt(dx * dx + dz * dz)
	p.pace = math.min(2.5, p.pace + (sp * 1.25 + 0.3) * dt) -- metres they may have walked by now
	local tx, tz = C.tile(x), C.tile(z)
	local wall = C.solid(G, tx, tz, p.role == "hunt") and C.id and tx >= 0 and tz >= 0 and tx < C.W and tz < C.H and G.M.g[C.id(tx, tz)]
	if d > p.pace + 0.6 or r.Position.Y < AT.Y - 12 or wall == C.WALL or wall == C.EXIT or tx < 0 or tz < 0 or tx >= C.W or tz >= C.H then
		p.x, p.z = p.lx, p.lz
		place(p)
		return
	end
	p.pace -= math.min(d, p.pace)
	p.x, p.z, p.lx, p.lz = x, z, x, z
	local w = r.AssemblyLinearVelocity
	local flat = math.sqrt(w.X * w.X + w.Z * w.Z)
	p.mv = math.min(1, flat / (5 * K))
	local look = r.CFrame.LookVector
	p.a = math.atan2(look.X, look.Z)
	if p.rune >= 0 and flat > 6 then C.leave(p) end
end
local stepT, sendT = 0, 0
Run.Heartbeat:Connect(function(dt)
	dt = math.min(dt, 0.25)
	if phase == "play" then
		stepT += dt
		while stepT >= 0.05 and G and not G.over do
			stepT -= 0.05
			for plr, p in pairs(seats) do track(plr, p, 0.05) end
			C.step(G, 0.05)
			for plr, p in pairs(seats) do
				if p.tp ~= p.seenTp then place(p) end
				local _, h = body(plr)
				if h then local s = C.speed(G, p) * K if math.abs(h.WalkSpeed - s) > 0.05 then h.WalkSpeed = s end end
			end
			events()
			for plr, p in pairs(seats) do if p.st == "free" or p.st == "out" then out(plr, p) end end
		end
		sendT += dt
		if sendT >= 0.1 then sendT = 0 snapshot() end
		if G.over then snapshot() finish() end
		return
	end
	if next(people) == nil then return end
	clock -= dt
	if phase == "load" then
		local all = true
		for plr in pairs(seats) do if not (people[plr] and people[plr].built) then all = false end end
		if all or clock <= 0 then enter() end
	elseif phase == "over" then
		if clock <= 0 then
			for plr, p in pairs(seats) do out(plr, p) end
			for plr in pairs(people) do task.spawn(save, plr) end
			G, seats, phase, clock, wait0 = nil, {}, "wait", Data.WAIT, -1
		end
	elseif phase == "wait" then
		local s = math.ceil(clock)
		if s ~= wait0 then wait0 = s remote:FireAllClients("wait", math.max(0, s)) end
		if clock <= 0 then start() end
	end
end)

---------------------------------------------------------------- what players ask for
local PICK = { any = true, run = true, hunt = true }
remote.OnServerEvent:Connect(function(plr, what, a)
	local p = people[plr]
	if not p then return end
	if what == "hello" and not p.ready then p.ready = true if #Players:GetPlayers() == 1 and phase == "wait" then clock = math.max(clock, 9) end stats(plr) if G and phase ~= "over" then remote:FireClient(plr, "round", roundFor(plr)) remote:FireClient(plr, "go") else lobbyInfo(plr) end
	elseif what == "built" then p.built = true
	elseif what == "role" and PICK[a] then p.role = a stats(plr)
	elseif what == "seen" then p.seen = true stats(plr)
	elseif what == "now" and phase == "wait" and #Players:GetPlayers() == 1 then clock = math.min(clock, 0.5)
	elseif what == "flame" and type(a) == "number" and Data.FLAMES[a] and p.esc >= Data.FLAMES[a][2] then p.flame = a stats(plr)
	elseif phase == "play" and seats[plr] then
		local s = seats[plr]
		if what == "torch" or what == "item" or what == "grab" or what == "power" then C.act(G, s.n, what)
		elseif what == "use" then C.act(G, s.n, "use", a == true)
		elseif what == "pick" and type(a) == "number" and a % 1 == 0 and a >= 1 and a <= #Data.GLYPHS then C.act(G, s.n, "pick", a - 1)
		elseif what == "quit" then out(plr, s) end
	end
end)
local function join(plr)
	if people[plr] then return end
	local data, ok = nil, store == nil
	for try = 1, 3 do if store then ok = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if ok then break end task.wait(try) end
	if not plr.Parent then return end
	data = type(data) == "table" and data or {}
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	for _, n in ipairs({ "Escapes", "Catches" }) do local v = Instance.new("IntValue") v.Name = n v.Parent = ls end
	ls.Parent = plr
	local n = function(v) return type(v) == "number" and v == v and math.max(0, math.floor(v)) or 0 end
	people[plr] = { esc = n(data.esc), got = n(data.got), rounds = n(data.rounds), flame = Data.FLAMES[data.flame] and data.flame or 1, role = PICK[data.role] and data.role or "any", seen = data.seen == true, ls = ls, safe = ok, hunted = os.clock() - 1000 }
	for _, k in ipairs({ "TRounds", "TRunes", "TSaves", "TFree", "TCatch" }) do plr:SetAttribute(k, 0) end
	plr:SetAttribute("TOLoaded", true)
	ls.Escapes.Value, ls.Catches.Value = people[plr].esc, people[plr].got
end
Players.PlayerAdded:Connect(join)
for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
Players.PlayerRemoving:Connect(function(plr) local p = seats[plr] if p then seats[plr] = nil p.bot = true p.plr = nil end save(plr) people[plr] = nil end)
game:BindToClose(function() for plr in pairs(people) do task.spawn(save, plr) end task.wait(2) end)
