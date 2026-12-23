-- Skyhook's server: remembers how far everyone got. Each player's mission runs on their own screen, so nobody else can spoil it.
local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local MISSIONS, TAPES = 8, 12
Players.CharacterAutoLoads = false
local remote = Instance.new("RemoteEvent")
remote.Name = "Skyhook"
remote.Parent = ReplicatedStorage
local ok, store = pcall(function() return DataStoreService:GetDataStore("Skyhook1") end)
if not ok then store = nil end
local data, busy = {}, {}
local ENDS = { dot = true, pull = true, ask = true }
local DIFF = { easy = true, normal = true, hard = true }
local function fresh() return { open = 0, stars = { 0, 0, 0, 0, 0, 0, 0, 0 }, tapes = {}, ends = {}, diff = "normal", last = "", music = true, jobs = {}, gear = {} } end
local PRICE = { vest = 2, hands = 2, soles = 2, pouch = 3, boots = 3, sights = 3, line = 4, clock = 4 } -- the same prices as GEAR in Core.lua
-- never trust what a screen sends: only sensible values get in, and progress only goes up
local function whole(v, lo, hi) return typeof(v) == "number" and v == v and v % 1 == 0 and v >= lo and v <= hi end
local function merge(d, n)
	if typeof(n) ~= "table" then return end
	if whole(n.open, 0, MISSIONS - 1) and n.open <= d.open + 1 then d.open = math.max(d.open, n.open) end
	if typeof(n.stars) == "table" then for i = 1, MISSIONS do if whole(n.stars[i], 0, 3) and i <= d.open + 1 then d.stars[i] = math.max(d.stars[i], n.stars[i]) end end end
	if typeof(n.tapes) == "table" then for i = 1, TAPES do local t = "t" .. i if table.find(n.tapes, t) and not table.find(d.tapes, t) then table.insert(d.tapes, t) end end end
	if typeof(n.ends) == "table" then for e in pairs(ENDS) do if table.find(n.ends, e) and not table.find(d.ends, e) then table.insert(d.ends, e) end end end
	if typeof(n.jobs) == "table" then for m = 0, d.open do for i = 0, 2 do local id = m .. "." .. i if table.find(n.jobs, id) and not table.find(d.jobs, id) then table.insert(d.jobs, id) end end end end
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
end
local last = {}
remote.OnServerEvent:Connect(function(plr, what, n)
	local d = data[plr]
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
Players.PlayerRemoving:Connect(function(plr) save(plr) data[plr], last[plr] = nil, nil end)
task.spawn(function() while true do task.wait(45) for plr in pairs(data) do task.spawn(save, plr) end end end)
game:BindToClose(function() for plr in pairs(data) do save(plr) end end)
