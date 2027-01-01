-- Shared by the five games, server side: saving, coins, upgrades, looks, quests, the daily gift and the board of best players.
-- Players only ask; every number is decided here.
local Players, RS, DSS, Text = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("DataStoreService"), nil
local B = { people = {}, on = {}, ready = {}, gone = {} }
local remote = Instance.new("RemoteEvent")
remote.Name = "Game"
local cfg, store, board
local Shared = RS:WaitForChild("Shared")
local PETS, Kit, GAMES = require(Shared:WaitForChild("Pets")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("Games"))
local Tele = game:GetService("TeleportService")
local GIFTS = { { 2, 1 }, { 5, 2 }, { 10, 4 }, { 18, 7 }, { 30, 12 } } -- minutes of playing, size of the gift
local CODES = { DREX = 8, MYGAMES = 5, HAPPY2027 = 10 } -- each works once for every player
local TIERS = { { 5, 2 }, { 20, 5 }, { 60, 12 }, { 200, 30 }, { 600, 80 } } -- trophies: how much more than the quest, how much more it pays
local function kinds() -- every kind of quest is also a row of trophies
	if B.kinds then return B.kinds end
	local l, seen = {}, {}
	for _, t in ipairs(cfg.quests) do if not seen[t[1]] then seen[t[1]] = true table.insert(l, t) end end
	B.kinds = l
	return l
end
local function weekly() -- one big goal for the whole week, from Monday to Sunday: ten times a daily quest, pays eight times as much
	local w, l = math.floor((os.time() / 86400 + 3) / 7), kinds()
	local t = l[w % #l + 1]
	return w, t, t[2] * 10, t[4] * 8
end
local function party() local d = (math.floor(os.time() / 86400) + 4) % 7 return d == 0 or d == 6 end -- Saturday and Sunday: half as many coins again
local function num(v, max) v = tonumber(v) return v and v == v and math.clamp(math.floor(v), 0, max or 1e12) or 0 end
function B.tell(plr, ...) if plr and plr.Parent then remote:FireClient(plr, ...) end end
function B.all(...) remote:FireAllClients(...) end
function B.say(plr, text, colour) B.tell(plr, "say", text, colour) end
local function today(day) local o, n = {}, #cfg.quests for i = 0, 2 do o[i + 1] = cfg.quests[(day * 2 + i) % n + 1] end return o end
function B.push(plr)
	local p = B.people[plr]
	if not p then return end
	local q = {}
	for i, t in ipairs(today(p.s.day)) do q[i] = { t[3], math.min(p.s.q[i], t[2]), t[2], t[4] } end
	local _, wt, need, pay = weekly()
	B.tell(plr, "me", { week = { Kit.goal(wt, need), math.min(p.s.wq, need), need, pay }, party = party(), coins = p.s.coins, up = p.s.up, looks = p.s.looks, look = p.s.look, st = p.s.st, q = q, days = p.s.days, seen = p.s.seen, star = B.starCost(plr), pets = p.s.pets, pet = p.s.pet, tot = p.s.tot, tro = p.s.tro, mute = p.s.mute, free = p.g + 1, freeIn = GIFTS[p.g + 1] and math.max(0, GIFTS[p.g + 1][1] * 60 - (os.clock() - p.t0)), friends = p.friends, mult = B.mult(plr) })
end
local function soon(plr) -- many changes in one moment are sent once
	local p = B.people[plr]
	if not p or p.soon then return end
	p.soon = true
	task.delay(0.15, function() p.soon = nil for k, v in pairs(p.ls) do v.Value = p.s.st[k] or 0 end B.push(plr) end)
end
function B.coins(plr, n) local p = B.people[plr] if p then p.s.coins = math.max(0, p.s.coins + math.floor(n)) soon(plr) end end
function B.stat(plr, k) local p = B.people[plr] return p and p.s.st[k] or 0 end
function B.add(plr, k, n) local p = B.people[plr] if p then p.s.st[k] = (p.s.st[k] or 0) + n soon(plr) end end
function B.best(plr, k, v) local p = B.people[plr] if p and v > (p.s.st[k] or 0) then p.s.st[k] = v soon(plr) return true end return false end
function B.level(plr, id) local p = B.people[plr] return p and p.s.up[id] or 0 end
function B.count(plr, what, n) -- something happened that a quest may be counting
	local p = B.people[plr]
	if not p then return end
	p.s.tot[what] = (p.s.tot[what] or 0) + (n or 1)
	local w, wt, need, pay = weekly()
	if w == p.s.wk and wt[1] == what and p.s.wq < need then
		p.s.wq = math.min(need, p.s.wq + (n or 1))
		if p.s.wq >= need then B.coins(plr, pay) B.tell(plr, "week", pay) end
		soon(plr)
	end
	for i, t in ipairs(today(p.s.day)) do
		if t[1] == what and p.s.q[i] < t[2] then
			p.s.q[i] = math.min(t[2], p.s.q[i] + (n or 1))
			if p.s.q[i] >= t[2] then B.coins(plr, t[4]) B.tell(plr, "quest", t[3], t[4]) end
			soon(plr)
		end
	end
end
-- stars: start again from nothing, but earn more for ever
function B.mult(plr) local p = B.people[plr] return p and (1 + (p.s.st.Stars or 0) * 0.5) * (1 + (PETS[p.s.pet] and PETS[p.s.pet].plus or 0) / 100) * (1 + 0.1 * math.min(3, p.friends or 0)) * (party() and 1.5 or 1) or 1 end
function B.earn(plr, n) n = math.max(1, math.floor(n * B.mult(plr))) B.coins(plr, n) B.add(plr, "Earned", n) B.levelUp(plr) return n end
local function tag(plr) -- the level floats over every head
	local h = plr.Character and plr.Character:FindFirstChild("Head")
	local p = B.people[plr]
	if not h or not p then return end
	local g = h:FindFirstChild("LevelTag")
	if not g then
		g = Instance.new("BillboardGui") g.Name, g.Size, g.StudsOffset, g.MaxDistance, g.LightInfluence = "LevelTag", UDim2.fromScale(4, 0.8), Vector3.new(0, 3.1, 0), 70, 0
		local t = Instance.new("TextLabel") t.Name, t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3 = "T", UDim2.fromScale(1, 1), 1, true, Enum.Font.FredokaOne, Color3.fromRGB(255, 228, 92)
		local k = Instance.new("UIStroke") k.Thickness, k.Color, k.Parent = 2, Color3.fromRGB(35, 26, 58), t
		t.Parent = g g.Parent = h
	end
	g.T.Text = ("Level %d%s"):format(p.lvl or 1, (p.s.st.Stars or 0) > 0 and "  ⭐" .. p.s.st.Stars or "")
end
function B.levelUp(plr)
	local p = B.people[plr]
	if not p then return end
	local l = Kit.level(p.s.st.Earned or 0)
	local was = p.lvl
	if was == l then return end
	p.lvl = l
	plr:SetAttribute("Level", l)
	tag(plr)
	if was and l > was then local n = 0 for i = was + 1, l do n += 15 * i end B.coins(plr, n) B.tell(plr, "level", l, n) end
end
function B.on.pet(plr, p, i)
	local q = type(i) == "number" and (i == 0 or PETS[i])
	if not q then return end
	if i > 0 and not p.s.pets[i] then local c = B.petCost(i) if p.s.coins < c then return end p.s.coins -= c p.s.pets[i] = true B.tell(plr, "newpet", i) end
	p.s.pet = i
	plr:SetAttribute("Pet", i)
	B.push(plr)
end
function B.petCost(i) return math.floor(cfg.star * PETS[i].f / 10 + 0.5) * 10 end
function B.on.trophy(plr, p, k)
	for _, t in ipairs(kinds()) do
		if t[1] == k then
			local i = (p.s.tro[k] or 0) + 1
			if not TIERS[i] or (p.s.tot[k] or 0) < t[2] * TIERS[i][1] then return end
			p.s.tro[k] = i
			local n = t[4] * TIERS[i][2]
			B.coins(plr, n) B.tell(plr, "trophy", i, n) B.push(plr)
		end
	end
end
function B.on.free(plr, p)
	local q = GIFTS[p.g + 1]
	if not q or os.clock() - p.t0 < q[1] * 60 then return end
	p.g += 1
	local n = cfg.gift * q[2]
	B.coins(plr, n) B.tell(plr, "free", n) B.push(plr)
end
function B.on.code(plr, p, c)
	if type(c) ~= "string" or #c > 20 then return end
	c = c:upper():gsub("%s", "")
	if not CODES[c] then B.tell(plr, "code", false, "That code doesn't exist") return end
	if p.s.codes[c] then B.tell(plr, "code", false, "You already used that code") return end
	p.s.codes[c] = true
	local n = cfg.gift * CODES[c]
	B.coins(plr, n) B.tell(plr, "code", true, "+" .. n .. " coins!") B.push(plr)
end
-- off to another game of the list. What you have here is saved when you leave, as always
function B.on.hop(plr, p, i)
	local q = type(i) == "number" and GAMES[i]
	if not q or q.place == game.PlaceId or os.clock() < (p.hop or 0) then return end
	p.hop = os.clock() + 8
	B.tell(plr, "hop", i)
	local ok = pcall(function()
		local o = Instance.new("TeleportOptions")
		o:SetTeleportData({ from = game.PlaceId })
		Tele:TeleportAsync(q.place, { plr }, o)
	end)
	if not ok then B.tell(plr, "nohop") end
end
Tele.TeleportInitFailed:Connect(function(plr) B.tell(plr, "nohop") end)
local function arrived(plr, p, new) -- welcome coins: once for every other game you come from, and once for a friend's invite
	local ok, j = pcall(function() return plr:GetJoinData() end)
	if not ok or type(j) ~= "table" then return end
	local from = tonumber(j.SourcePlaceId) or 0
	if from == 0 and type(j.TeleportData) == "table" then from = tonumber(j.TeleportData.from) or 0 end
	for _, q in ipairs(GAMES) do
		if q.place == from and from ~= game.PlaceId and not p.s.from[tostring(from)] then
			p.s.from[tostring(from)] = true
			p.s.coins += cfg.gift * 2
			table.insert(p.news, { ("Welcome from %s! +%d coins"):format(q.n, cfg.gift * 2), "8dff7a" })
		end
	end
	local by = tonumber(j.ReferredByPlayerId) or 0
	if new and by > 0 and by ~= plr.UserId then
		p.s.coins += cfg.gift * 3
		table.insert(p.news, { ("You came with a friend's invite! +%d coins"):format(cfg.gift * 3), "8dff7a" })
		local o = Players:GetPlayerByUserId(by)
		if o and B.people[o] then B.coins(o, cfg.gift * 3) B.say(o, ("%s joined from your invite! +%d coins"):format(plr.DisplayName, cfg.gift * 3), "8dff7a") end
	end
end
function B.on.mute(plr, p, v) p.s.mute = v == true end
local function friends() -- playing with friends pays 10% more for each of them, up to three
	for plr, p in pairs(B.people) do task.spawn(function()
		local n = 0
		for o in pairs(B.people) do if o ~= plr then local ok, yes = pcall(function() return plr:IsFriendsWith(o.UserId) end) if ok and yes then n += 1 end end end
		if p.friends ~= n then if n > (p.friends or 0) then B.say(plr, ("Friend bonus: +%d%% coins!"):format(math.min(3, n) * 10), "8dff7a") end p.friends = n if B.people[plr] then B.push(plr) end end
	end) end
end
function B.starCost(plr) return math.floor(cfg.star * 2.2 ^ B.stat(plr, "Stars")) end
function B.on.star(plr, p)
	local c = B.starCost(plr)
	if p.s.coins < c then return end
	p.s.coins = 0
	for _, u in ipairs(cfg.upgrades) do p.s.up[u.id] = 0 end
	p.s.st.Stars = (p.s.st.Stars or 0) + 1
	if B.bought then B.bought(plr, "star") end
	B.tell(plr, "star", p.s.st.Stars)
	B.push(plr)
end
function B.cost(u, l) return math.floor(u.cost * u.grow ^ l / 5 + 0.5) * 5 end
function B.body(plr) local c = plr.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
local function newDay(plr)
	local p, day = B.people[plr], math.floor(os.time() / 86400)
	local w = weekly()
	if p.s.wk < w then p.s.wk, p.s.wq = w, 0 end
	if p.s.day >= day then return end
	p.s.days = p.s.day == day - 1 and p.s.days + 1 or 1
	p.s.day, p.s.q = day, { 0, 0, 0 }
	local n = cfg.gift * math.min(7, p.s.days)
	p.s.coins += n
	p.gift = n
end
local function save(plr)
	local p = B.people[plr]
	if not p or not p.safe or not store then return end
	local s = p.s
	for try = 1, 3 do if pcall(function() store:SetAsync("u" .. plr.UserId, s) end) then break end task.wait(try) end
	local v = s.st[cfg.board] or 0
	if board and v > 0 and p.sent ~= v and pcall(function() board:SetAsync(tostring(plr.UserId), math.floor(v)) end) then p.sent = v end
end
local function join(plr)
	if B.people[plr] then return end
	local data, ok = nil, store == nil
	for try = 1, 3 do if store then ok = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if ok then break end task.wait(try) end
	if not plr.Parent or B.people[plr] then return end
	local new = data == nil
	data = type(data) == "table" and data or {}
	local s = { coins = num(data.coins), day = num(data.day, 1e6), days = num(data.days, 1e6), q = {}, up = {}, looks = { [1] = true }, look = 1, st = {}, seen = data.seen == true, mute = data.mute == true, tot = {}, tro = {}, pets = {}, pet = 0, codes = {}, wk = num(data.wk, 1e6), wq = num(data.wq, 1e9), from = {}, fav = data.fav == true }
	for i = 1, 3 do s.q[i] = num(type(data.q) == "table" and data.q[i], 1e9) end
	for _, u in ipairs(cfg.upgrades) do s.up[u.id] = num(type(data.up) == "table" and data.up[u.id], u.max) end
	for i in ipairs(cfg.looks) do s.looks[i] = i == 1 or type(data.looks) == "table" and data.looks[i] == true end
	if s.looks[num(data.look, 99)] then s.look = data.look end
	if type(data.st) == "table" then for k, v in pairs(data.st) do s.st[k] = num(v) end end
	if type(data.tot) == "table" then for k, v in pairs(data.tot) do if type(k) == "string" then s.tot[k] = num(v) end end end
	if type(data.tro) == "table" then for k, v in pairs(data.tro) do if type(k) == "string" then s.tro[k] = num(v, #TIERS) end end end
	if type(data.codes) == "table" then for k in pairs(CODES) do s.codes[k] = data.codes[k] == true or nil end end
	if type(data.from) == "table" then for _, q in ipairs(GAMES) do local k = tostring(q.place) s.from[k] = data.from[k] == true or nil end end
	for i in ipairs(PETS) do s.pets[i] = type(data.pets) == "table" and data.pets[i] == true end
	if s.pets[num(data.pet, 99)] then s.pet = data.pet end
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local p = { s = s, safe = ok, ls = {}, budget = 40, t0 = os.clock(), g = 0, friends = 0, news = {} }
	for _, k in ipairs(cfg.show) do local v = Instance.new("IntValue") v.Name, v.Value, v.Parent = k, s.st[k] or 0, ls p.ls[k] = v end
	B.people[plr] = p
	ls.Parent = plr
	plr:SetAttribute("Look", s.look)
	plr:SetAttribute("Pet", s.pet)
	B.levelUp(plr)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Head", 8) tag(plr) end)
	tag(plr)
	friends()
	if ok then newDay(plr) arrived(plr, p, new) else B.say(plr, "Saving is down right now. This visit won't be kept.") end
	for _, f in ipairs(B.ready) do task.spawn(f, plr, p) end
	B.push(plr)
end
function B.on.hello(plr, p)
	if p.hello then return end
	p.hello = true
	B.push(plr)
	B.tell(plr, "top", B.top or {})
	if p.gift then B.tell(plr, "gift", p.s.days, p.gift) p.gift = nil end
	if party() then table.insert(p.news, { "WEEKEND PARTY! Half as many coins again 🎉", "ff9adf" }) end
	task.spawn(function() for _, q in ipairs(p.news) do task.wait(3.2) B.say(plr, q[1], q[2]) end p.news = {} end)
end
function B.on.seen(plr, p) p.s.seen = true end
function B.on.buy(plr, p, id)
	for _, u in ipairs(cfg.upgrades) do
		if u.id == id then
			local l = p.s.up[id]
			local c = B.cost(u, l)
			if l >= u.max or p.s.coins < c then return end
			p.s.coins -= c
			p.s.up[id] = l + 1
			B.tell(plr, "bought", u.n)
			if B.bought then B.bought(plr, id) end
			B.push(plr)
		end
	end
end
function B.on.look(plr, p, i)
	local q = type(i) == "number" and cfg.looks[i]
	if not q then return end
	if not p.s.looks[i] then if p.s.coins < q.price then return end p.s.coins -= q.price p.s.looks[i] = true end
	p.s.look = i
	plr:SetAttribute("Look", i)
	if B.dressed then B.dressed(plr) end
	B.push(plr)
end
function B.start(c)
	cfg = c
	local ok, a = pcall(function() return DSS:GetDataStore(c.store) end) store = ok and a or nil
	local ok2, b = pcall(function() return DSS:GetOrderedDataStore(c.store .. "_top") end) board = ok2 and b or nil
	remote.Parent = RS
	remote.OnServerEvent:Connect(function(plr, what, ...)
		local p = B.people[plr]
		if not p or type(what) ~= "string" or not B.on[what] or p.budget <= 0 then return end
		p.budget -= 1
		B.on[what](plr, p, ...)
	end)
	Players.PlayerAdded:Connect(join)
	for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
	Players.PlayerRemoving:Connect(function(plr) for _, f in ipairs(B.gone) do pcall(f, plr) end save(plr) B.people[plr] = nil friends() end)
	game:BindToClose(function() local n = 0 for plr in pairs(B.people) do n += 1 task.spawn(function() save(plr) n -= 1 end) end local e = os.clock() + 20 while n > 0 and os.clock() < e do task.wait(0.1) end end)
	task.spawn(function() while true do task.wait(1) for _, p in pairs(B.people) do p.budget = math.min(40, p.budget + 20) end end end)
	task.spawn(function() while true do task.wait(90) for plr in pairs(B.people) do newDay(plr) save(plr) if B.people[plr] and B.people[plr].gift then local p = B.people[plr] B.tell(plr, "gift", p.s.days, p.gift) p.gift = nil B.push(plr) end
		local p = B.people[plr] if p and not p.s.fav and os.clock() - p.t0 > 480 then p.s.fav = true B.tell(plr, "fav") end -- asked once in a lifetime
	end end end)
	task.spawn(function() -- the best players in the world
		task.wait(4)
		while true do
			local got, list = {}, nil
			if board and pcall(function() list = board:GetSortedAsync(false, 8):GetCurrentPage() end) and list then
				for i, e in ipairs(list) do local n = "Player" pcall(function() n = Players:GetNameFromUserIdAsync(tonumber(e.key)) end) got[i] = { n, e.value } end
				B.top = got
				B.all("top", got)
				if B.board then B.board(got) end
			end
			task.wait(120)
		end
	end)
	return B
end
-- a sign with words on it
function B.sign(parent, size, cf, text, colour, back)
	local p = Instance.new("Part")
	p.Size, p.CFrame, p.Anchored, p.CanCollide, p.CanQuery, p.Color, p.Material = size, cf, true, false, false, Color3.fromHex(back or "2b2140"), Enum.Material.SmoothPlastic
	local g = Instance.new("SurfaceGui")
	g.Face, g.SizingMode, g.PixelsPerStud = Enum.NormalId.Front, Enum.SurfaceGuiSizingMode.PixelsPerStud, 24
	local t = Instance.new("TextLabel")
	t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3, t.Text = UDim2.fromScale(1, 1), 1, true, Enum.Font.FredokaOne, Color3.fromHex(colour or "ffffff"), text
	t.Parent = g g.Parent = p p.Parent = parent
	return t, p
end
function B.boardAt(parent, cf, title) -- a big board that fills itself in
	B.sign(parent, Vector3.new(22, 3, 0.6), cf * CFrame.new(0, 13, 0), title, "ffd23f")
	local rows = {}
	for i = 1, 8 do rows[i] = B.sign(parent, Vector3.new(22, 1.4, 0.6), cf * CFrame.new(0, 11.4 - i * 1.4, 0), i == 1 and "Nobody yet. Be the first!" or "", i == 1 and "ffe45c" or "ffffff", i % 2 == 0 and "3a2f5c" or "2b2140") end
	B.board = function(l) for i = 1, 8 do rows[i].Text = l[i] and ("%d. %s   %s"):format(i, l[i][1], tostring(l[i][2])) or "" end end
end
return B
