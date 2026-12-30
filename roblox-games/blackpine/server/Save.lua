-- Keeps what a player owns. If loading failed nothing is ever written over the old save
local Players, DSS = game:GetService("Players"), game:GetService("DataStoreService")
local D, C = require(game:GetService("ReplicatedStorage"):WaitForChild("Shared"):WaitForChild("Data")), require(game:GetService("ReplicatedStorage").Shared:WaitForChild("Cars"))
local S = {}
local ok, store = pcall(function() return DSS:GetDataStore("Blackpine_v1") end)
if not ok then store = nil end
local function num(v, most) v = tonumber(v) return v and v == v and math.clamp(math.floor(v), 0, most or 1e10) or 0 end
local function tab(v) return type(v) == "table" and v or {} end
function S.load(plr)
	local data, good = nil, store == nil
	for try = 1, 3 do if store then good = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if good then break end task.wait(try) end
	data = tab(data)
	local s = { cash = data.cash and num(data.cash) or 250, carry = num(data.carry), rep = num(data.rep), story = math.clamp(num(data.story), 1, #D.STORY + 1), gun = 1, guns = { [1] = true }, cars = { dart = 1 }, up = {}, codes = {}, best = num(data.best, 1e6), busts = num(data.busts), day = num(data.day), jobs = num(data.jobs), seen = data.seen == true, items = {}, pines = {}, odd = {} }
	for _, q in ipairs(D.THROW) do s.items[q.id] = data.items and num(tab(data.items)[q.id], D.CARRY) or 2 end -- two of each to start with
	for i in ipairs(D.PINES) do s.pines[i] = tab(data.pines)[i] == true end
	for _, q in ipairs(D.ODD) do s.odd[q.id] = num(tab(data.odd)[q.id], 999) end
	for i in ipairs(D.GUNS) do s.guns[i] = i == 1 or tab(data.guns)[i] == true end
	if s.guns[num(data.gun, 99)] then s.gun = data.gun end
	for _, k in ipairs(C.SHOP) do local v = tab(data.cars)[k] if v then s.cars[k] = math.clamp(num(v), 1, #C.PAINT) end end
	s.cars.dart = math.clamp(num(tab(data.cars).dart), 1, #C.PAINT)
	for _, t in ipairs(D.TUNE) do s.up[t.id] = num(tab(data.up)[t.id], t.max) end
	for k in pairs(D.CODES) do s.codes[k] = tab(data.codes)[k] == true or nil end
	return s, good
end
function S.write(plr, p)
	if not p.safe or not store then return end
	for try = 1, 3 do if pcall(function() store:SetAsync("u" .. plr.UserId, p.s) end) then return true end task.wait(try) end
end
return S
