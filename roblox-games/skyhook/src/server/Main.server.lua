-- Skyhook's server: remembers how far everyone got. Each player's mission runs on their own screen, so nobody else can spoil it.
local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local MISSIONS, TAPES, EXTRA = 8, 12, 9 -- mission 9 is the flying bank: it is open from the start
Players.CharacterAutoLoads = false
local remote = Instance.new("RemoteEvent")
remote.Name = "Skyhook"
remote.Parent = ReplicatedStorage
local ok, store = pcall(function() return DataStoreService:GetDataStore("Skyhook1") end)
if not ok then store = nil end
local data, busy, tellRace = {}, {}, nil
local ENDS = { dot = true, pull = true, ask = true }
local DIFF = { easy = true, normal = true, hard = true }
local function fresh() return { open = 0, stars = { 0, 0, 0, 0, 0, 0, 0, 0, 0 }, tapes = {}, ends = {}, diff = "normal", last = "", music = true, jobs = {}, gear = {} } end
local PRICE = { vest = 2, hands = 2, soles = 2, pouch = 3, boots = 3, sights = 3, line = 4, clock = 4 } -- the same prices as GEAR in Core.lua
-- never trust what a screen sends: only sensible values get in, and progress only goes up
local function whole(v, lo, hi) return typeof(v) == "number" and v == v and v % 1 == 0 and v >= lo and v <= hi end
local function merge(d, n)
	if typeof(n) ~= "table" then return end
	if whole(n.open, 0, MISSIONS - 1) and n.open <= d.open + 1 then d.open = math.max(d.open, n.open) end
	if typeof(n.stars) == "table" then for i = 1, EXTRA do if whole(n.stars[i], 0, 3) and (i <= d.open + 1 or i == EXTRA) then d.stars[i] = math.max(d.stars[i], n.stars[i]) end end end
	if typeof(n.tapes) == "table" then for i = 1, TAPES do local t = "t" .. i if table.find(n.tapes, t) and not table.find(d.tapes, t) then table.insert(d.tapes, t) end end end
	if typeof(n.ends) == "table" then for e in pairs(ENDS) do if table.find(n.ends, e) and not table.find(d.ends, e) then table.insert(d.ends, e) end end end
	if typeof(n.jobs) == "table" then for m = 0, EXTRA - 1 do for i = 0, 2 do if m > d.open and m ~= EXTRA - 1 then break end local id = m .. "." .. i if table.find(n.jobs, id) and not table.find(d.jobs, id) then table.insert(d.jobs, id) end end end end
	if typeof(n.gear) == "table" then for id, cost in pairs(PRICE) do
		local spent = 0 for _, g in ipairs(d.gear) do spent += PRICE[g] end
		if table.find(n.gear, id) and not table.find(d.gear, id) and spent + cost <= #d.jobs then table.insert(d.gear, id) end
	end end
	if DIFF[n.diff] then d.diff = n.diff end
	if ENDS[n.last] then d.last = n.last end
	if typeof(n.music) == "boolean" then d.music = n.music end
end
local function total(d) local s = 0 for _, v in ipairs(d.stars) do s += v end return s end
local function save(plr)
	local d = data[plr]
	if not d or not d.loaded or not d.dirty or not store or busy[plr] then return end
	busy[plr], d.dirty = true, false
	local copy = { open = d.open, stars = d.stars, tapes = d.tapes, ends = d.ends, diff = d.diff, last = d.last, music = d.music, jobs = d.jobs, gear = d.gear }
	local good = pcall(function() store:SetAsync("p" .. plr.UserId, copy) end)
	if not good then d.dirty = true end
	busy[plr] = nil
end
local function join(plr)
	local d = fresh()
	local got, old = false, nil
	if store then for _ = 1, 3 do got, old = pcall(function() return store:GetAsync("p" .. plr.UserId) end) if got then break end task.wait(1) end end
	if typeof(old) == "table" then d.open = if whole(old.open, 0, MISSIONS - 1) then old.open else 0 merge(d, old) end
	d.loaded = got -- if loading failed, nothing is saved, so good progress is never replaced by nothing
	data[plr] = d
	local board = Instance.new("Folder")
	board.Name = "leaderstats"
	local s = Instance.new("IntValue")
	s.Name, s.Value = "Stars", total(d)
	s.Parent = board
	board.Parent = plr
	remote:FireClient(plr, "load", { open = d.open, stars = d.stars, tapes = d.tapes, ends = d.ends, diff = d.diff, last = d.last, music = d.music, jobs = d.jobs, gear = d.gear, saved = got })
	if tellRace then tellRace(plr) end
end
-- today's race: one mission a day, the same for everybody, and a list of the fastest
local started, racing = {}, { day = -1, top = {} }
local function today() return math.floor(os.time() / 86400) end
local function board(day) local fine, b = pcall(function() return DataStoreService:GetOrderedDataStore("SkyRace_" .. day) end) return if fine then b else nil end
local function tell(plr) local day = today() if racing.day ~= day then racing = { day = day, top = {} } end local d = data[plr] remote:FireClient(plr, "race", { n = day % 4, day = day, top = racing.top, best = if d and d.raceDay == day then d.race else nil }) end
local function readTop()
	local day, b = today(), board(today())
	if not b then return end
	local fine, list = pcall(function() return b:GetSortedAsync(true, 5):GetCurrentPage() end)
	if not fine then return end
	local top = {}
	for _, q in ipairs(list) do
		local id = tonumber(q.key)
		local known, name = false, nil
		if id then known, name = pcall(function() return Players:GetNameFromUserIdAsync(id) end) end
		table.insert(top, { if known then name else "Somebody", q.value / 100 })
	end
	racing = { day = day, top = top }
	for plr in pairs(data) do tell(plr) end
end
local function raced(plr, t)
	local d, s = data[plr], started[plr]
	started[plr] = nil
	if not s or s.day ~= today() or typeof(t) ~= "number" or t ~= t or t < 25 or t > 3600 or os.clock() - s.at < t - 1 then return end -- faster than anybody can be
	local day = today()
	if d.raceDay == day and d.race and d.race <= t then return end
	d.raceDay, d.race = day, math.floor(t * 100) / 100
	tell(plr)
	local b = board(day)
	if b then
		pcall(function() local old = b:GetAsync(tostring(plr.UserId)) if not old or old > d.race * 100 then b:SetAsync(tostring(plr.UserId), math.floor(d.race * 100 + 0.5)) end end)
		readTop()
	end
end
local last = {}
remote.OnServerEvent:Connect(function(plr, what, n)
	local d = data[plr]
	if d and what == "race" then started[plr] = { day = today(), at = os.clock() } return end
	if d and what == "raced" then raced(plr, n) return end
	if what ~= "save" or not d then return end
	local t = os.clock()
	if last[plr] and t - last[plr] < 0.4 then return end
	last[plr] = t
	merge(d, n)
	d.dirty = true
	local b = plr:FindFirstChild("leaderstats")
	if b then b.Stars.Value = total(d) end
end)
Players.PlayerAdded:Connect(join)
for _, p in ipairs(Players:GetPlayers()) do task.spawn(join, p) end
Players.PlayerRemoving:Connect(function(plr) save(plr) data[plr], last[plr], started[plr] = nil, nil, nil end)
tellRace = tell
task.spawn(function() while true do readTop() task.wait(120) end end)
task.spawn(function() while true do task.wait(45) for plr in pairs(data) do task.spawn(save, plr) end end end)
game:BindToClose(function() for plr in pairs(data) do save(plr) end end)
