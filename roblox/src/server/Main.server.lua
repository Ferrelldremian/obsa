-- Vaultbreakers: Extraction (Roblox) - server
-- Lobby with merchant + stash, a shared maze vault that resets every 13 minutes,
-- chests, skeletons, a Lich King boss, PvP, bodies you can loot, and extraction portals.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local RunService = game:GetService("RunService")
local Debris = game:GetService("Debris")

local Items = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Items"))
local Classes = Items.Classes

---------------------------------------------------------------- remotes
local Remotes = Instance.new("Folder")
Remotes.Name = "Remotes"
Remotes.Parent = ReplicatedStorage
local function remote(name)
	local r = Instance.new("RemoteEvent")
	r.Name = name
	r.Parent = Remotes
	return r
end
local StateEvent = remote("State") -- server -> client: full UI state
local ActEvent = remote("Act") -- client -> server: menu actions
local AttackEvent = remote("Attack") -- client -> server: attack with look direction
local HitEvent = remote("Hit") -- server -> client: hit marker
local MsgEvent = remote("Msg") -- server -> client: on-screen message

---------------------------------------------------------------- saving
local store
pcall(function()
	store = DataStoreService:GetDataStore("VaultbreakersV1")
end)

local Profiles = {} -- [player] = saved data
local Session = {} -- [player] = raid-only data
local Dirty = {}

local function newProfile()
	return { gold = 0, stash = {}, eq = { w = 0, a = 0, t = 0 }, cls = "Fighter", pot = 2, nid = 1, raid = 0 }
end

local function loadProfile(plr)
	local data
	if store then
		local ok, res = pcall(function()
			return store:GetAsync("p_" .. plr.UserId)
		end)
		if ok and type(res) == "table" then
			data = res
		end
	end
	local p = newProfile()
	if data then
		for k, v in pairs(data) do
			p[k] = v
		end
	end
	if not Classes[p.cls] then
		p.cls = "Fighter"
	end
	return p
end

local function saveProfile(plr)
	local p = Profiles[plr]
	if not (p and store) then
		return
	end
	Dirty[plr] = nil
	pcall(function()
		store:SetAsync("p_" .. plr.UserId, p)
	end)
end

---------------------------------------------------------------- item helpers
local function give(p, item)
	item.id = p.nid
	p.nid += 1
	return item
end

-- returns list, index, item (searches stash then backpack)
local function find(plr, id)
	local p, s = Profiles[plr], Session[plr]
	if not id or id == 0 then
		return nil
	end
	for _, list in ipairs({ p.stash, s.bag }) do
		for i, it in ipairs(list) do
			if it.id == id then
				return list, i, it
			end
		end
	end
	return nil
end

local function isEquipped(p, id)
	return id ~= 0 and (p.eq.w == id or p.eq.a == id or p.eq.t == id)
end

local function stats(plr)
	local p = Profiles[plr]
	local c = Classes[p.cls]
	local function power(id)
		local _, _, it = find(plr, id)
		return it and it.p or 0
	end
	local w, a, t = power(p.eq.w), power(p.eq.a), power(p.eq.t)
	return { hp = c.hp + a * 3 + t, dm = c.dm + w, def = a }
end

local function cleanItem(i)
	return { id = i.id, k = i.k, r = i.r, p = i.p, c = i.c, n = i.n, v = i.v }
end

---------------------------------------------------------------- raid timing
local RAID = Items.RAID_SECONDS
local raidSeed, raidEnd = 0, 0
local function now()
	return workspace:GetServerTimeNow()
end

---------------------------------------------------------------- state to client
local Containers = {} -- [part] = { title=, items={} }

local function sendState(plr, msg)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) then
		return
	end
	local loot
	if s.loot and Containers[s.loot] then
		local c = Containers[s.loot]
		loot = { title = c.title, items = {} }
		for i, it in ipairs(c.items) do
			loot.items[i] = cleanItem(it)
		end
	else
		s.loot = nil
	end
	local st = stats(plr)
	StateEvent:FireClient(plr, {
		gold = p.gold,
		pot = p.pot,
		cls = p.cls,
		eq = p.eq,
		stash = p.stash,
		bag = s.bag,
		inRaid = s.inRaid,
		loot = loot,
		hp = st.hp,
		dm = st.dm,
		def = st.def,
		msg = msg,
	})
end

local function say(plr, text)
	MsgEvent:FireClient(plr, text)
end

---------------------------------------------------------------- lobby
local LOBBY_SPAWN = Vector3.new(0, 4, 0)
local lobby = Instance.new("Folder")
lobby.Name = "Lobby"
lobby.Parent = workspace

local function part(props)
	local p = Instance.new("Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	-- CanCollide must be set before CanQuery, and Parent last
	if props.CanCollide ~= nil then
		p.CanCollide = props.CanCollide
	end
	for k, v in pairs(props) do
		if k ~= "Parent" then
			p[k] = v
		end
	end
	p.Parent = props.Parent
	return p
end

local function sign(parentPart, text, color)
	local bb = Instance.new("BillboardGui")
	bb.Size = UDim2.fromOffset(220, 50)
	bb.StudsOffset = Vector3.new(0, parentPart.Size.Y / 2 + 2, 0)
	bb.AlwaysOnTop = false
	bb.MaxDistance = 80
	local tl = Instance.new("TextLabel")
	tl.Size = UDim2.fromScale(1, 1)
	tl.BackgroundTransparency = 1
	tl.Text = text
	tl.TextColor3 = color or Color3.fromRGB(217, 164, 65)
	tl.TextStrokeTransparency = 0.3
	tl.TextScaled = true
	tl.Font = Enum.Font.GothamBold
	tl.Parent = bb
	bb.Parent = parentPart
end

local function prompt(parentPart, name, action, object, hold)
	local pp = Instance.new("ProximityPrompt")
	pp.Name = name
	pp.ActionText = action
	pp.ObjectText = object or ""
	pp.HoldDuration = hold or 0
	pp.MaxActivationDistance = 10
	pp.RequiresLineOfSight = false
	pp.Parent = parentPart
	return pp
end

do
	part({ Name = "Floor", Size = Vector3.new(120, 2, 120), Position = Vector3.new(0, -1, 0), Color = Color3.fromRGB(40, 36, 44), Material = Enum.Material.Slate, Parent = lobby })
	for _, w in ipairs({ { 0, 60, 120, 2 }, { 0, -60, 120, 2 }, { 60, 0, 2, 120 }, { -60, 0, 2, 120 } }) do
		part({ Size = Vector3.new(w[3], 30, w[4]), Position = Vector3.new(w[1], 15, w[2]), Color = Color3.fromRGB(60, 54, 70), Material = Enum.Material.Cobblestone, Parent = lobby })
	end
	for _, xz in ipairs({ { -25, -25 }, { 25, -25 }, { -25, 25 }, { 25, 25 } }) do
		local torch = part({ Size = Vector3.new(1, 8, 1), Position = Vector3.new(xz[1], 4, xz[2]), Color = Color3.fromRGB(90, 60, 30), Parent = lobby })
		local fire = part({ Size = Vector3.new(1.4, 1.4, 1.4), Position = Vector3.new(xz[1], 8.7, xz[2]), Color = Color3.fromRGB(255, 160, 60), Material = Enum.Material.Neon, CanCollide = false, Parent = lobby })
		local light = Instance.new("PointLight")
		light.Range = 40
		light.Brightness = 2
		light.Color = Color3.fromRGB(255, 170, 90)
		light.Parent = fire
		local f = Instance.new("Fire")
		f.Size = 3
		f.Heat = 4
		f.Parent = fire
		_ = torch
	end
	local merchant = part({ Name = "Merchant", Size = Vector3.new(3, 6, 2), Position = Vector3.new(-20, 3, 0), Color = Color3.fromRGB(120, 70, 150), Parent = lobby })
	sign(merchant, "Merchant", Color3.fromRGB(255, 210, 120))
	prompt(merchant, "Merchant", "Trade", "Merchant")
	local stash = part({ Name = "Stash", Size = Vector3.new(5, 3, 3), Position = Vector3.new(-20, 1.5, 14), Color = Color3.fromRGB(150, 105, 45), Parent = lobby })
	sign(stash, "Stash & Gear")
	prompt(stash, "Stash", "Open", "Stash")
	local gate = part({ Name = "VaultGate", Size = Vector3.new(10, 14, 1), Position = Vector3.new(0, 7, -45), Color = Color3.fromRGB(95, 211, 255), Material = Enum.Material.Neon, Transparency = 0.25, CanCollide = false, Parent = lobby })
	sign(gate, "ENTER THE VAULT", Color3.fromRGB(150, 230, 255))
	prompt(gate, "Enter", "Enter the vault", "Vault", 1)
	local gl = Instance.new("PointLight")
	gl.Range = 30
	gl.Color = Color3.fromRGB(95, 211, 255)
	gl.Parent = gate
end

---------------------------------------------------------------- vault (maze)
local GN, TS = 6, 6
local MW = GN * TS + 1
local T = 8 -- studs per tile
local WALL_H = 14
local ORIGIN = Vector3.new(600, 0, -150)

local vault -- Folder
local vaultMap -- [y][x] = 1 wall / 0 open
local edgeRooms = {}
local mobs = {} -- list of { model, hum, root, boss, cd }

local function tileToWorld(tx, ty, y)
	return ORIGIN + Vector3.new(tx * T, y or 0, ty * T)
end

local function makeMob(pos, boss)
	local scale = boss and 2 or 1
	local model = Instance.new("Model")
	model.Name = boss and "Lich King" or "Skeleton"
	local root = Instance.new("Part")
	root.Name = "HumanoidRootPart"
	root.Size = Vector3.new(2, 2, 1) * scale
	root.Color = boss and Color3.fromRGB(154, 75, 224) or Color3.fromRGB(214, 209, 189)
	root.Material = Enum.Material.SmoothPlastic
	root.Position = pos + Vector3.new(0, 3 * scale, 0)
	root.Parent = model
	local head = Instance.new("Part")
	head.Name = "Head"
	head.Size = Vector3.new(1.4, 1.4, 1.4) * scale
	head.Color = root.Color
	head.CFrame = root.CFrame * CFrame.new(0, 1.7 * scale, 0)
	head.Parent = model
	local legs = Instance.new("Part")
	legs.Name = "Legs"
	legs.Size = Vector3.new(1.6, 2, 0.8) * scale
	legs.Color = root.Color:Lerp(Color3.new(0, 0, 0), 0.3)
	legs.CFrame = root.CFrame * CFrame.new(0, -2 * scale, 0)
	legs.CanCollide = false
	legs.Massless = true
	legs.Parent = model
	for _, pr in ipairs({ head, legs }) do
		local w = Instance.new("WeldConstraint")
		w.Part0 = root
		w.Part1 = pr
		w.Parent = root
	end
	for _, side in ipairs({ -0.35, 0.35 }) do
		local eye = Instance.new("Part")
		eye.Size = Vector3.new(0.25, 0.25, 0.1) * scale
		eye.Color = boss and Color3.fromRGB(255, 60, 255) or Color3.fromRGB(255, 60, 40)
		eye.Material = Enum.Material.Neon
		eye.CanCollide = false
		eye.Massless = true
		eye.CFrame = head.CFrame * CFrame.new(side * scale, 0.15 * scale, -0.71 * scale)
		eye.Parent = model
		local w = Instance.new("WeldConstraint")
		w.Part0 = head
		w.Part1 = eye
		w.Parent = eye
	end
	local hum = Instance.new("Humanoid")
	hum.MaxHealth = boss and 1400 or 70
	hum.Health = hum.MaxHealth
	hum.WalkSpeed = boss and 9 or (8 + math.random() * 4)
	hum.HipHeight = 2 * scale
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.Viewer
	hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOn
	hum.Parent = model
	model.PrimaryPart = root
	model:SetAttribute("Mob", true)
	model.Parent = vault
	pcall(function()
		root:SetNetworkOwner(nil)
	end)
	local m = { model = model, hum = hum, root = root, boss = boss, cd = 0, dm = boss and 32 or 11 }
	table.insert(mobs, m)
	return m
end

local makeContainer -- defined below

local function buildVault(seed)
	if vault then
		vault:Destroy()
	end
	for k in pairs(Containers) do
		Containers[k] = nil
	end
	mobs = {}
	vault = Instance.new("Folder")
	vault.Name = "Vault"
	vault.Parent = workspace

	local R = Random.new(seed)
	local m = {}
	for y = 0, MW - 1 do
		m[y] = {}
		for x = 0, MW - 1 do
			m[y][x] = 1
		end
	end
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			for y = 1, TS - 1 do
				for x = 1, TS - 1 do
					m[gy * TS + y][gx * TS + x] = 0
				end
			end
		end
	end
	local function door(a, b, c, d)
		local wx = (a == c) and (a * TS + 3) or (math.max(a, c) * TS)
		local wy = (b == d) and (b * TS + 3) or (math.max(b, d) * TS)
		m[wy][wx] = 0
	end
	-- maze of rooms (depth-first), then a few extra doors so there are loops
	local seen = { ["0,0"] = true }
	local st = { { 0, 0 } }
	while #st > 0 do
		local cur = st[#st]
		local a, b = cur[1], cur[2]
		local opts = {}
		for _, d in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do
			local x, y = a + d[1], b + d[2]
			if x >= 0 and y >= 0 and x < GN and y < GN and not seen[x .. "," .. y] then
				table.insert(opts, { x, y })
			end
		end
		if #opts == 0 then
			table.remove(st)
		else
			local n = opts[R:NextInteger(1, #opts)]
			door(a, b, n[1], n[2])
			seen[n[1] .. "," .. n[2]] = true
			table.insert(st, n)
		end
	end
	for _ = 1, 10 do
		local a, b = R:NextInteger(0, GN - 2), R:NextInteger(0, GN - 1)
		if R:NextNumber() < 0.5 then
			door(a, b, a + 1, b)
		else
			door(b, a, b, a + 1)
		end
	end
	vaultMap = m

	-- geometry: merge wall runs per row to keep the part count low
	local wallColor = Color3.fromRGB(70, 62, 84)
	for y = 0, MW - 1 do
		local x = 0
		while x < MW do
			if m[y][x] == 1 then
				local x0 = x
				while x < MW and m[y][x] == 1 do
					x += 1
				end
				local len = x - x0
				part({
					Size = Vector3.new(len * T, WALL_H, T),
					Position = tileToWorld(x0 + len / 2, y + 0.5, WALL_H / 2),
					Color = wallColor,
					Material = Enum.Material.Cobblestone,
					Parent = vault,
				})
			else
				x += 1
			end
		end
	end
	part({ Name = "VaultFloor", Size = Vector3.new(MW * T, 2, MW * T), Position = tileToWorld(MW / 2, MW / 2, -1), Color = Color3.fromRGB(34, 31, 40), Material = Enum.Material.Slate, Parent = vault })
	part({ Name = "VaultCeiling", Size = Vector3.new(MW * T, 2, MW * T), Position = tileToWorld(MW / 2, MW / 2, WALL_H + 1), Color = Color3.fromRGB(15, 14, 20), Parent = vault })

	local function center(gx, gy)
		return tileToWorld(gx * TS + 3.5, gy * TS + 3.5, 0)
	end
	local function randIn(gx, gy)
		return tileToWorld(gx * TS + 1.5 + R:NextNumber() * 4, gy * TS + 1.5 + R:NextNumber() * 4, 0)
	end

	-- a dim torch in every room
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			local c = center(gx, gy)
			local t = part({ Size = Vector3.new(0.8, 0.8, 0.8), Position = c + Vector3.new(0, WALL_H - 1.5, 0), Color = Color3.fromRGB(255, 150, 60), Material = Enum.Material.Neon, CanCollide = false, Parent = vault })
			local l = Instance.new("PointLight")
			l.Range = 22
			l.Brightness = 0.9
			l.Color = Color3.fromRGB(255, 160, 90)
			l.Parent = t
		end
	end

	-- extraction portals in 3 edge rooms
	edgeRooms = {}
	for i = 0, GN - 1 do
		table.insert(edgeRooms, { i, 0 })
		table.insert(edgeRooms, { i, GN - 1 })
		table.insert(edgeRooms, { 0, i })
		table.insert(edgeRooms, { GN - 1, i })
	end
	local used, portals = {}, 0
	while portals < 3 do
		local e = edgeRooms[R:NextInteger(1, #edgeRooms)]
		local key = e[1] .. "," .. e[2]
		if not used[key] then
			used[key] = true
			portals += 1
			local p = part({ Name = "Portal", Size = Vector3.new(5, 10, 1), Position = center(e[1], e[2]) + Vector3.new(0, 5, 0), Color = Color3.fromRGB(95, 211, 255), Material = Enum.Material.Neon, Transparency = 0.2, CanCollide = false, CanQuery = false, Parent = vault })
			local l = Instance.new("PointLight")
			l.Range = 26
			l.Color = p.Color
			l.Parent = p
			prompt(p, "Extract", "Extract", "Portal", 4)
		end
	end

	-- chests and skeletons; the Lich King guards the middle
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			if gx == 3 and gy == 3 then
				makeMob(center(gx, gy), true)
			else
				local near = math.abs(gx - 3) + math.abs(gy - 3)
				for _ = 1, R:NextInteger(0, 2) do
					makeContainer("chest", randIn(gx, gy), nil, math.max(0, 8 - near * 2))
				end
				for _ = 1, R:NextInteger(0, 2) do
					makeMob(randIn(gx, gy), false)
				end
			end
		end
	end
end

-- kinds: chest (items rolled when first opened), body, hoard
function makeContainer(kind, pos, items, rich)
	local size, color, title
	if kind == "chest" then
		size, color, title = Vector3.new(3, 2, 2), Color3.fromRGB(168, 116, 47), "Chest"
	elseif kind == "hoard" then
		size, color, title = Vector3.new(4, 3, 3), Color3.fromRGB(255, 211, 77), "Lich King's hoard"
	else
		size, color, title = Vector3.new(4, 0.8, 2), Color3.fromRGB(138, 44, 44), "Remains"
	end
	local p = part({ Name = title, Size = size, Position = pos + Vector3.new(0, size.Y / 2, 0), Color = color, Parent = vault })
	if kind == "hoard" then
		p.Material = Enum.Material.Neon
	end
	prompt(p, "Search", "Search", title)
	Containers[p] = { title = title, items = items, rich = rich or 0 }
	return p
end

---------------------------------------------------------------- raid flow
local function root(plr)
	local ch = plr.Character
	return ch and ch:FindFirstChild("HumanoidRootPart"), ch and ch:FindFirstChildOfClass("Humanoid")
end

local function countVault()
	local n = 0
	for _, s in pairs(Session) do
		if s.inRaid then
			n += 1
		end
	end
	workspace:SetAttribute("InVault", n)
end

local function enterRaid(plr)
	local p, s = Profiles[plr], Session[plr]
	if s.inRaid then
		return
	end
	if now() >= raidEnd - 90 then
		say(plr, "The vault is closing. Wait for the next one.")
		return
	end
	local hrp, hum = root(plr)
	if not (hrp and hum and hum.Health > 0) then
		return
	end
	s.bag = {}
	local _, _, weapon = find(plr, p.eq.w)
	if not weapon then
		local w = give(p, Items.make("w", 1, p.cls))
		w.p, w.v, w.n = 4, 1, "Rusty " .. Items.WeaponName[p.cls]
		table.insert(s.bag, w)
		p.eq.w = w.id
	end
	local st = stats(plr)
	hum.MaxHealth = st.hp
	hum.Health = st.hp
	hum.WalkSpeed = Classes[p.cls].sp
	local e = edgeRooms[math.random(1, #edgeRooms)]
	hrp.CFrame = CFrame.new(tileToWorld(e[1] * TS + 3.5, e[2] * TS + 3.5, 4))
	local torch = Instance.new("PointLight")
	torch.Name = "Torch"
	torch.Range = 18
	torch.Brightness = 1.2
	torch.Color = Color3.fromRGB(255, 200, 140)
	torch.Parent = hrp
	s.inRaid = true
	p.raid = 1
	Dirty[plr] = true
	countVault()
	sendState(plr)
	say(plr, "You entered the vault. Loot, survive, and find a cyan portal to extract. Other players can attack you!")
end

local function toLobby(plr)
	task.defer(function()
		if plr.Parent then
			plr:LoadCharacter()
		end
	end)
end

local function extract(plr)
	local p, s = Profiles[plr], Session[plr]
	if not s.inRaid then
		return
	end
	local value, sold = 0, 0
	for _, it in ipairs(s.bag) do
		value += it.v
		if #p.stash < Items.STASH_MAX then
			table.insert(p.stash, it)
		else
			p.gold += it.v
			sold += 1
		end
	end
	s.bag, s.inRaid, s.loot = {}, false, nil
	p.raid = 0
	Dirty[plr] = true
	countVault()
	s.skipDeath = true
	toLobby(plr)
	sendState(plr, "EXTRACTED! Loot worth " .. value .. " gold moved to your stash." .. (sold > 0 and (" Stash full: auto-sold " .. sold .. ".") or ""))
end

local function die(plr, why)
	local p, s = Profiles[plr], Session[plr]
	if not (s and s.inRaid) then
		return
	end
	local lost = {}
	for _, it in ipairs(s.bag) do
		table.insert(lost, it)
	end
	for _, slot in ipairs({ "w", "a", "t" }) do
		local list, i, it = find(plr, p.eq[slot])
		if list == p.stash then
			table.remove(p.stash, i)
			table.insert(lost, it)
		end
		p.eq[slot] = 0
	end
	p.pot, p.raid = 0, 0
	s.bag, s.inRaid, s.loot = {}, false, nil
	local hrp = root(plr)
	if #lost > 0 and hrp and vault then
		local drop = {}
		for i = 1, math.min(12, #lost) do
			drop[i] = cleanItem(lost[i])
		end
		makeContainer("body", Vector3.new(hrp.Position.X, ORIGIN.Y, hrp.Position.Z), drop)
	end
	Dirty[plr] = true
	countVault()
	sendState(plr, why .. " You lost your gear and loot (" .. #lost .. " items). Gold and stash are safe.")
end

local function damagePlayer(plr, amount, attacker)
	local s = Session[plr]
	local _, hum = root(plr)
	if not (s and s.inRaid and hum and hum.Health > 0) then
		return
	end
	local def = stats(plr).def
	local d = math.max(1, math.floor(amount * 100 / (100 + def * 4) + 0.5))
	if attacker then
		s.lastAttacker = attacker
	end
	hum.Health -= d
end

---------------------------------------------------------------- combat
local lastAttack = {}
local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Exclude

local function clearLine(from, to, ignore)
	rayParams.FilterDescendantsInstances = ignore
	local res = workspace:Raycast(from, to - from, rayParams)
	return res == nil
end

local function mobByModel(model)
	for _, m in ipairs(mobs) do
		if m.model == model then
			return m
		end
	end
end

local function killMob(m)
	for i, x in ipairs(mobs) do
		if x == m then
			table.remove(mobs, i)
			break
		end
	end
	local pos = Vector3.new(m.root.Position.X, ORIGIN.Y, m.root.Position.Z)
	m.model:Destroy()
	if m.boss then
		local hoard = {}
		for i = 1, 5 do
			hoard[i] = Items.roll(25, 0.6)
		end
		makeContainer("hoard", pos, hoard)
		for plr, s in pairs(Session) do
			if s.inRaid then
				say(plr, "The Lich King has fallen! His hoard waits in the middle of the vault.")
			end
		end
	elseif math.random() < 0.5 then
		makeContainer("body", pos, { Items.roll(0, 0.35) })
	end
end

local function hitTarget(plr, target, dmg)
	if target.mob then
		local m = target.mob
		m.hum.Health -= dmg
		if m.hum.Health <= 0 then
			killMob(m)
		end
	else
		damagePlayer(target.plr, dmg, plr)
	end
	HitEvent:FireClient(plr)
end

AttackEvent.OnServerEvent:Connect(function(plr, dir)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s and s.inRaid) or typeof(dir) ~= "Vector3" or dir.Magnitude < 0.5 then
		return
	end
	dir = dir.Unit
	local c = Classes[p.cls]
	local t = os.clock()
	if lastAttack[plr] and t - lastAttack[plr] < c.cd * 0.95 then
		return
	end
	lastAttack[plr] = t
	local ch = plr.Character
	local head = ch and ch:FindFirstChild("Head")
	local _, hum = root(plr)
	if not (head and hum and hum.Health > 0) then
		return
	end
	local st = stats(plr)
	local function roll()
		local d = st.dm * (0.9 + math.random() * 0.2)
		if math.random() < 0.1 then
			d *= 1.75
		end
		return math.floor(d + 0.5)
	end
	local origin = head.Position

	if c.melee then
		-- cleave: everything in a cone in front of you
		local cosCone = math.cos(0.65)
		local targets = {}
		for _, m in ipairs(mobs) do
			if m.hum.Health > 0 then
				table.insert(targets, { pos = m.root.Position, mob = m, model = m.model, reach = m.boss and 4 or 1.5 })
			end
		end
		for other, os2 in pairs(Session) do
			local ohrp = root(other)
			if other ~= plr and os2.inRaid and ohrp then
				table.insert(targets, { pos = ohrp.Position, plr = other, model = other.Character, reach = 1.5 })
			end
		end
		for _, tg in ipairs(targets) do
			local off = tg.pos - origin
			local flat = Vector3.new(off.X, 0, off.Z)
			local dist = off.Magnitude
			if dist <= c.rg + tg.reach and (dist < 3 or flat.Unit:Dot(Vector3.new(dir.X, 0, dir.Z).Unit) > cosCone)
				and clearLine(origin, tg.pos, { ch, tg.model }) then
				hitTarget(plr, tg, roll())
			end
		end
	else
		-- ranged: first thing the shot hits
		rayParams.FilterDescendantsInstances = { ch }
		local res = workspace:Raycast(origin, dir * c.rg, rayParams)
		local hitPos = res and res.Position or (origin + dir * c.rg)
		local bolt = Instance.new("Part")
		bolt.Anchored = true
		bolt.CanCollide = false
		bolt.CanQuery = false
		bolt.Material = Enum.Material.Neon
		bolt.Color = p.cls == "Wizard" and Color3.fromRGB(150, 110, 255) or Color3.fromRGB(230, 220, 180)
		local len = (hitPos - origin).Magnitude
		bolt.Size = Vector3.new(p.cls == "Wizard" and 0.5 or 0.15, p.cls == "Wizard" and 0.5 or 0.15, len)
		bolt.CFrame = CFrame.lookAt(origin, hitPos) * CFrame.new(0, -0.6, -len / 2)
		bolt.Parent = workspace
		Debris:AddItem(bolt, 0.12)
		if res then
			local model = res.Instance:FindFirstAncestorOfClass("Model")
			if model then
				local m = mobByModel(model)
				local other = Players:GetPlayerFromCharacter(model)
				if m then
					hitTarget(plr, { mob = m }, roll())
				elseif other and other ~= plr and Session[other] and Session[other].inRaid then
					hitTarget(plr, { plr = other }, roll())
				end
			end
		end
	end
end)

---------------------------------------------------------------- prompts
local function near(plr, partObj, range)
	local hrp = root(plr)
	return hrp and partObj and partObj.Parent and (hrp.Position - partObj.Position).Magnitude <= (range or 14)
end

game:GetService("ProximityPromptService").PromptTriggered:Connect(function(pp, plr)
	local s, p = Session[plr], Profiles[plr]
	if not (s and p) then
		return
	end
	local obj = pp.Parent
	if pp.Name == "Enter" then
		enterRaid(plr)
	elseif pp.Name == "Extract" and s.inRaid and near(plr, obj, 14) then
		extract(plr)
	elseif pp.Name == "Search" and s.inRaid and Containers[obj] and near(plr, obj, 14) then
		local c = Containers[obj]
		if not c.items then
			c.items = {}
			for i = 1, math.random(1, 3) do
				c.items[i] = Items.roll(c.rich, 0.3)
			end
		end
		s.loot = obj
		sendState(plr)
	end
end)

---------------------------------------------------------------- menu actions
local function removeFromStash(p, id)
	for i, it in ipairs(p.stash) do
		if it.id == id then
			table.remove(p.stash, i)
			return it
		end
	end
end

ActEvent.OnServerEvent:Connect(function(plr, action, arg)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) or type(action) ~= "string" then
		return
	end
	local msg
	if action == "enter" then
		enterRaid(plr)
		return
	elseif action == "class" and Classes[arg] and not s.inRaid then
		p.cls = arg
		local _, _, w = find(plr, p.eq.w)
		if w and w.c ~= p.cls then
			p.eq.w = 0
		end
	elseif action == "equip" and type(arg) == "number" then
		local _, _, it = find(plr, arg)
		if it and it.k ~= "l" and not (it.k == "w" and it.c ~= p.cls) then
			p.eq[it.k] = it.id
			if s.inRaid then
				local _, hum = root(plr)
				if hum then
					hum.MaxHealth = stats(plr).hp
					hum.Health = math.min(hum.Health, hum.MaxHealth)
				end
			end
		end
	elseif action == "unequip" and (arg == "w" or arg == "a" or arg == "t") and not s.inRaid then
		p.eq[arg] = 0
	elseif action == "sell" and type(arg) == "number" and not s.inRaid and not isEquipped(p, arg) then
		local it = removeFromStash(p, arg)
		if it then
			p.gold += it.v
		end
	elseif action == "sellall" and not s.inRaid then
		local keep = {}
		for _, it in ipairs(p.stash) do
			if it.k == "l" then
				p.gold += it.v
			else
				table.insert(keep, it)
			end
		end
		p.stash = keep
	elseif action == "potion" then
		if s.inRaid then
			local _, hum = root(plr)
			if hum and p.pot > 0 and hum.Health < hum.MaxHealth and hum.Health > 0 then
				p.pot -= 1
				hum.Health = math.min(hum.MaxHealth, hum.Health + hum.MaxHealth * 0.5)
			end
		end
	elseif action == "buypot" and p.gold >= Items.POTION_PRICE and p.pot < 9 then
		p.gold -= Items.POTION_PRICE
		p.pot += 1
	elseif action == "crate" and p.gold >= Items.CRATE_PRICE and #p.stash < Items.STASH_MAX and not s.inRaid then
		p.gold -= Items.CRATE_PRICE
		local kinds = { "w", "a", "t" }
		local it = give(p, Items.make(kinds[math.random(1, 3)], math.min(3, Items.rollRarity(0)), math.random() < 0.6 and p.cls or nil))
		table.insert(p.stash, it)
		msg = "Crate: " .. it.n
	elseif action == "drop" and type(arg) == "number" and s.inRaid and not isEquipped(p, arg) then
		for i, it in ipairs(s.bag) do
			if it.id == arg then
				table.remove(s.bag, i)
				break
			end
		end
	elseif (action == "take" or action == "takeall") and s.inRaid and s.loot and Containers[s.loot] and near(plr, s.loot, 16) then
		local c = Containers[s.loot]
		local function take(i)
			if #s.bag >= Items.BAG_MAX then
				msg = "Backpack full"
				return false
			end
			local it = table.remove(c.items, i)
			if not it then
				return false
			end
			table.insert(s.bag, give(p, it))
			return true
		end
		if action == "takeall" then
			while #c.items > 0 and take(1) do
			end
		elseif type(arg) == "number" then
			take(arg)
		end
		if #c.items == 0 then
			Containers[s.loot] = nil
			s.loot:Destroy()
			s.loot = nil
		end
	elseif action == "closeloot" then
		s.loot = nil
	elseif action == "sync" then
		sendState(plr)
		return
	else
		return
	end
	Dirty[plr] = true
	sendState(plr, msg)
end)

---------------------------------------------------------------- players
local function onCharacter(plr, ch)
	local hum = ch:WaitForChild("Humanoid")
	local s = Session[plr]
	if s then
		s.skipDeath = false
	end
	hum.Died:Connect(function()
		local ss = Session[plr]
		if ss and ss.inRaid and not ss.skipDeath then
			local by = ss.lastAttacker
			die(plr, (by and by.Parent) and (by.Name .. " killed you.") or "You died.")
		end
	end)
	sendState(plr)
end

Players.PlayerAdded:Connect(function(plr)
	local p = loadProfile(plr)
	Profiles[plr] = p
	Session[plr] = { bag = {}, inRaid = false }
	if p.raid == 1 then
		-- left during a raid last time: equipped gear is lost
		for _, slot in ipairs({ "w", "a", "t" }) do
			removeFromStash(p, p.eq[slot])
			p.eq[slot] = 0
		end
		p.pot, p.raid = 0, 0
		Dirty[plr] = true
		task.delay(3, function()
			if plr.Parent then
				say(plr, "You left a raid unfinished and lost your equipped gear.")
			end
		end)
	end
	plr.CharacterAdded:Connect(function(ch)
		onCharacter(plr, ch)
	end)
	if plr.Character then
		onCharacter(plr, plr.Character)
	end
end)

Players.PlayerRemoving:Connect(function(plr)
	local p, s = Profiles[plr], Session[plr]
	if p and s and s.inRaid then
		for _, slot in ipairs({ "w", "a", "t" }) do
			removeFromStash(p, p.eq[slot])
			p.eq[slot] = 0
		end
		p.pot, p.raid = 0, 0
	end
	saveProfile(plr)
	Profiles[plr], Session[plr], lastAttack[plr], Dirty[plr] = nil, nil, nil, nil
	countVault()
end)

game:BindToClose(function()
	for plr in pairs(Profiles) do
		saveProfile(plr)
	end
end)

task.spawn(function()
	while true do
		task.wait(30)
		for plr in pairs(Dirty) do
			saveProfile(plr)
		end
	end
end)

---------------------------------------------------------------- main loop: raid clock + monsters
local function newRaid()
	raidSeed = math.floor(now() / RAID)
	raidEnd = (raidSeed + 1) * RAID
	workspace:SetAttribute("RaidEnd", raidEnd)
	buildVault(raidSeed)
end
newRaid()

local mobTimer = 0
RunService.Heartbeat:Connect(function(dt)
	if now() >= raidEnd then
		for plr, s in pairs(Session) do
			if s.inRaid then
				die(plr, "The vault collapsed!")
				toLobby(plr)
			end
		end
		newRaid()
		return
	end
	mobTimer += dt
	if mobTimer < 0.2 then
		return
	end
	local step = mobTimer
	mobTimer = 0
	for _, m in ipairs(mobs) do
		if m.hum.Health > 0 and m.root.Parent then
			m.cd -= step
			local best, bestD
			for plr, s in pairs(Session) do
				local hrp, hum = root(plr)
				if s.inRaid and hrp and hum and hum.Health > 0 then
					local d = (hrp.Position - m.root.Position).Magnitude
					if d < 70 and (not bestD or d < bestD) and clearLine(m.root.Position, hrp.Position, { m.model, plr.Character }) then
						best, bestD = plr, d
					end
				end
			end
			if best then
				local hrp = root(best)
				m.hum:MoveTo(hrp.Position)
				if bestD < (m.boss and 10 or 6) and m.cd <= 0 then
					m.cd = 1.1
					damagePlayer(best, m.dm)
				end
			end
		elseif m.hum.Health <= 0 and m.model.Parent then
			killMob(m)
			break
		end
	end
end)
