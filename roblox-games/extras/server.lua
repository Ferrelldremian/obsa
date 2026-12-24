task.spawn(function() -- EXTRAS: levels, daily quests, daily gift, trails and pets. Made in roblox-games/extras, put in by inject.py
	local CFG = --[[CONFIG]]
	local Players, RS = game:GetService("Players"), game:GetService("ReplicatedStorage")
	local DSS = game:GetService("DataStoreService")
	local remote = Instance.new("RemoteEvent")
	remote.Name = "Extras"
	local ok1, store = pcall(function() return DSS:GetDataStore("Extras_v1") end) if not ok1 then store = nil end
	local ok2, board = pcall(function() return DSS:GetOrderedDataStore("ExtrasXP_v1") end) if not ok2 then board = nil end
	local TRAILS, PETS = { 2, 4, 6, 9, 12, 16, 20, 25 }, { 3, 5, 7, 10, 14, 18, 22, 30 } -- the level each one needs
	local DAY, MAX = 86400, 50
	local people, top = {}, {}
	local function level(xp) local l, need = 1, 80 while xp >= need and l < MAX do xp -= need l += 1 need += 40 end return l, xp, need end
	local function today(day) local o, n = {}, #CFG.quests for i = 0, 2 do table.insert(o, CFG.quests[(day + (i == 2 and 3 or i)) % n + 1]) end return o end
	local function num(v, max) v = tonumber(v) return v and v == v and math.clamp(math.floor(v), 0, max) or 0 end
	local function send(plr)
		local p = people[plr]
		if not p or not p.ready then return end
		local l, have, need = level(p.xp)
		local q = {}
		for i, t in ipairs(today(p.day)) do q[i] = { t[3], math.min(p.q[i], t[2]), t[2], t[4] } end
		remote:FireClient(plr, "me", { level = l, have = have, need = need, q = q, trail = p.trail, pet = p.pet, days = p.days, hide = CFG.hide or "" })
	end
	local function show(plr)
		local p = people[plr]
		plr:SetAttribute("XLevel", (level(p.xp)))
		plr:SetAttribute("XTrail", p.trail)
		plr:SetAttribute("XPet", p.pet)
	end
	local function xp(plr, n)
		local p = people[plr]
		local was = level(p.xp)
		p.xp = math.min(1e7, p.xp + n)
		local l = level(p.xp)
		if l > was then
			local prize = nil
			for i, at in ipairs(TRAILS) do if at > was and at <= l then prize = "a new trail" if p.trail == 0 then p.trail = i end end end
			for i, at in ipairs(PETS) do if at > was and at <= l then prize = "a new pet" if p.pet == 0 then p.pet = i end end end
			show(plr)
			remote:FireClient(plr, "up", l, prize)
		end
	end
	local function count(plr, what, n) -- something happened: it may give points and may be part of a quest
		local p = people[plr]
		if not p then return end
		if CFG.xp[what] then xp(plr, CFG.xp[what] * math.min(n, 200)) end
		for i, t in ipairs(today(p.day)) do
			if t[1] == what and p.q[i] < t[2] then
				p.q[i] = math.min(t[2], p.q[i] + n)
				if p.q[i] >= t[2] then xp(plr, t[4]) remote:FireClient(plr, "quest", t[3], t[4]) end
			end
		end
		p.dirty = true
	end
	local function newDay(plr)
		local p, day = people[plr], math.floor(os.time() / DAY)
		if p.day >= day then return end
		p.days = p.day == day - 1 and p.days + 1 or 1
		p.day, p.q, p.dirty = day, { 0, 0, 0 }, true
		local n = 40 * math.min(p.days, 7)
		xp(plr, n)
		if p.ready then remote:FireClient(plr, "gift", p.days, n) else p.gift = n end
	end
	local function save(plr)
		local p = people[plr]
		if not p or not p.safe or not store then return end
		local data = { xp = p.xp, day = p.day, days = p.days, q = p.q, trail = p.trail, pet = p.pet }
		if pcall(function() store:SetAsync("u" .. plr.UserId, data) end) and board and p.xp > 0 then pcall(function() board:SetAsync(tostring(plr.UserId), p.xp) end) end
	end
	local function watch(plr) -- notice when the game's own numbers go up
		local wait0 = os.clock()
		while plr.Parent and CFG.loaded and plr:GetAttribute(CFG.loaded) == nil and os.clock() - wait0 < 40 do task.wait(0.5) end
		task.wait(1)
		local ls = plr:FindFirstChild("leaderstats")
		for _, key in ipairs(CFG.stats or {}) do
			local v = ls and ls:FindFirstChild(key)
			if v then local last = v.Value v:GetPropertyChangedSignal("Value"):Connect(function() local d = v.Value - last last = v.Value if d > 0 then count(plr, key, d) end end) end
		end
		for key, as in pairs(CFG.attrs or {}) do
			local last = plr:GetAttribute(key)
			plr:GetAttributeChangedSignal(key):Connect(function()
				local v = plr:GetAttribute(key)
				local old = last
				last = v
				if as.starts then if v and not old then count(plr, as.starts, 1) end -- a switch turning on
				elseif type(v) == "number" then
					local d = v - (tonumber(old) or 0)
					if d > 0 and as.up then count(plr, as.up, d) elseif v == 0 and d < 0 and as.zero then count(plr, as.zero, 1) end
				end
			end)
		end
	end
	local function join(plr)
		if people[plr] then return end
		local data, ok = nil, store == nil
		for try = 1, 3 do if store then ok = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if ok then break end task.wait(try) end
		if not plr.Parent or people[plr] then return end
		data = type(data) == "table" and data or {}
		local q = type(data.q) == "table" and data.q or {}
		local p = { xp = num(data.xp, 1e7), day = num(data.day, 1e6), days = num(data.days, 1e6), q = { num(q[1], 1e6), num(q[2], 1e6), num(q[3], 1e6) }, trail = num(data.trail, 8), pet = num(data.pet, 8), safe = ok, at = nil, walked = 0, mins = 0 }
		people[plr] = p
		if ok then newDay(plr) end
		show(plr)
		send(plr)
		watch(plr)
	end
	remote.OnServerEvent:Connect(function(plr, what, n)
		local p = people[plr]
		if not p then return end
		if what == "hello" then
			if p.ready then return end
			p.ready = true
			send(plr)
			remote:FireClient(plr, "top", top)
			if p.gift then remote:FireClient(plr, "gift", p.days, p.gift) p.gift = nil end
		elseif (what == "trail" or what == "pet") and type(n) == "number" and n == math.floor(n) and n >= 0 and n <= 8 then
			if n > 0 and level(p.xp) < (what == "trail" and TRAILS or PETS)[n] then return end
			p[what], p.dirty = n, true
			show(plr)
		end
	end)
	remote.Parent = RS
	Players.PlayerAdded:Connect(join)
	for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
	Players.PlayerRemoving:Connect(function(plr) save(plr) people[plr] = nil end)
	game:BindToClose(function() for plr in pairs(people) do task.spawn(save, plr) end task.wait(2) end)
	local names, ticks = {}, 0
	while true do
		task.wait(1)
		ticks += 1
		for plr, p in pairs(people) do
			local r = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			if r then
				local at = r.Position
				if p.at then local d = (Vector3.new(at.X, 0, at.Z) - Vector3.new(p.at.X, 0, p.at.Z)).Magnitude if d > 1 and d < 120 then p.walked += d if p.walked >= 50 then count(plr, "Studs", math.floor(p.walked)) p.walked = 0 end end end
				p.at = at
			end
			p.mins += 1
			if p.mins >= 60 then p.mins = 0 count(plr, "Time", 1) if p.safe then newDay(plr) end end
			if p.dirty then p.dirty = nil send(plr) end
		end
		if ticks % 150 == 0 then for plr in pairs(people) do task.spawn(save, plr) end end
		if board and ticks % 120 == 5 then task.spawn(function()
			local ok, page = pcall(function() return board:GetSortedAsync(false, 10):GetCurrentPage() end)
			if not ok then return end
			local list = {}
			for i, e in ipairs(page) do
				local id = tonumber(e.key)
				if id and not names[id] then pcall(function() names[id] = Players:GetNameFromUserIdAsync(id) end) end
				list[i] = { names[id] or "A mystery player", (level(e.value)) }
			end
			top = list
			for plr, p in pairs(people) do if p.ready then remote:FireClient(plr, "top", top) end end
		end) end
	end
end)
