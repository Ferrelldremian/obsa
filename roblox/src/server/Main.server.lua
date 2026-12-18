-- Vaultbreakers: Extraction (Roblox) - main server script
-- Lobby (merchant, stash, training dummy, leaderboard, parties), three dungeons on their own
-- 13-minute cycles, monsters and bosses, NPC adventurers, PvP, loot and extraction.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local RunService = game:GetService("RunService")
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared:WaitForChild("Items"))
local Visuals = require(Shared:WaitForChild("Visuals"))
local World = require(script.Parent:WaitForChild("World"))
local Mobs = require(script.Parent:WaitForChild("Mobs"))
local Bots = require(script.Parent:WaitForChild("Bots"))
local Classes = Items.Classes

---------------------------------------------------------------- remotes
local Remotes = Instance.new("Folder")
Remotes.Name = "Remotes"
local function remote(name)
	local r = Instance.new("RemoteEvent")
	r.Name = name
	r.Parent = Remotes
	return r
end
local StateEvent = remote("State") -- S->C full menu state
local ActEvent = remote("Act") -- C->S menu actions
local AttackEvent = remote("Attack") -- C->S attack (look direction)
local AbilityEvent = remote("Ability") -- C->S use ability; S->C cooldown seconds
local HitEvent = remote("Hit") -- S->C damage number (position, amount, crit)
local MsgEvent = remote("Msg") -- S->C centre message
local FeedEvent = remote("Feed") -- S->C kill feed line
local ResultEvent = remote("Result") -- S->C raid result card
local InviteEvent = remote("Invite") -- S->C party invite
Remotes.Parent = ReplicatedStorage

---------------------------------------------------------------- saving
local store
pcall(function()
	store = DataStoreService:GetDataStore("VaultbreakersV1")
end)

local Profiles, Session, Dirty = {}, {}, {}

local function newProfile()
	return { gold = 0, stash = {}, eq = { w = 0, a = 0, t = 0 }, cls = "Fighter", pot = 2, nid = 1, raid = 0, kills = 0, extracts = 0, deaths = 0 }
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
	Dirty[plr] = nil
	if not (p and store) then
		return
	end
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

local function find(plr, id)
	local p, s = Profiles[plr], Session[plr]
	if not id or id == 0 or not p then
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
	local gs = 0
	local function item(id)
		local _, _, it = find(plr, id)
		if it then
			gs += Items.gearScore(it)
		end
		return it
	end
	local w, a, t = item(p.eq.w), item(p.eq.a), item(p.eq.t)
	return { hp = c.hp + (a and a.p * 3 or 0) + (t and t.p or 0), dm = c.dm + (w and w.p or 0), def = a and a.p or 0, gs = gs, weapon = w }
end

local function cleanItem(i)
	return { id = i.id, k = i.k, r = i.r, p = i.p, c = i.c, n = i.n, v = i.v }
end

local function now()
	return workspace:GetServerTimeNow()
end

local function root(plr)
	local ch = plr.Character
	return ch and ch:FindFirstChild("HumanoidRootPart"), ch and ch:FindFirstChildOfClass("Humanoid")
end

local function updateLeaderstats(plr)
	local p = Profiles[plr]
	local ls = plr:FindFirstChild("leaderstats")
	if p and ls then
		ls.Gold.Value = p.gold
		ls.Kills.Value = p.kills or 0
		ls.Extracts.Value = p.extracts or 0
	end
end

---------------------------------------------------------------- lobby
local Lobby = World.buildLobby(Items)
local LOBBY_FOLDER = workspace:WaitForChild("Lobby")

---------------------------------------------------------------- dungeons
local Dungeons = {} -- [id] = D
local Containers = {} -- [part] = { D, title, items, rich }

local function cycle(def)
	local t = now() + def.offset
	local idx = math.floor(t / Items.RAID_SECONDS)
	return idx, (idx + 1) * Items.RAID_SECONDS - def.offset
end

local function containerOf(part)
	return Containers[part]
end

local function makeContainer(D, kind, pos, items, rich)
	local size, color, title
	if kind == "chest" then
		size, color, title = Vector3.new(3, 2, 2), Color3.fromRGB(168, 116, 47), "Chest"
	elseif kind == "hoard" then
		size, color, title = Vector3.new(5, 3, 3), Color3.fromRGB(255, 211, 77), "Boss hoard"
	else
		size, color, title = Vector3.new(4, 0.8, 2), Color3.fromRGB(138, 44, 44), "Remains"
	end
	local p = World.part({ Name = title, Size = size, Position = pos + Vector3.new(0, size.Y / 2, 0), Color = color, Material = kind == "hoard" and Enum.Material.Neon or Enum.Material.Wood, Parent = D.folder })
	if kind == "chest" then
		World.part({ Size = Vector3.new(3.1, 0.3, 2.1), Position = p.Position + Vector3.new(0, 0.6, 0), Color = Color3.fromRGB(90, 80, 70), Material = Enum.Material.Metal, CanCollide = false, CanQuery = false, Parent = D.folder }).Name = "ChestBand"
	end
	if kind ~= "body" then
		local l = Instance.new("PointLight")
		l.Range = kind == "hoard" and 20 or 7
		l.Brightness = kind == "hoard" and 2 or 0.5
		l.Color = Color3.fromRGB(255, 200, 100)
		l.Parent = p
	end
	World.prompt(p, "Search", "Search", title, kind == "chest" and 0.5 or 0, 10)
	Containers[p] = { D = D, title = title, items = items, rich = rich or 0 }
	return p
end

local function adventurers(D)
	local list = {}
	local t = os.clock()
	for plr, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id then
			local hrp, hum = root(plr)
			if hrp and hum and hum.Health > 0 then
				table.insert(list, { kind = "player", plr = plr, root = hrp, hum = hum, model = plr.Character, name = plr.Name, hidden = (s.hiddenUntil or 0) > t, party = s.party })
			end
		end
	end
	for _, b in ipairs(D.bots) do
		if not b.dead and b.hum.Health > 0 then
			table.insert(list, b)
		end
	end
	return list
end

local function realCount(D)
	local n = 0
	for _, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id then
			n += 1
		end
	end
	return n
end

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Exclude
local function lineClear(from, to, ignore)
	rayParams.FilterDescendantsInstances = ignore
	return workspace:Raycast(from, to - from, rayParams) == nil
end

local function feed(D, text)
	for plr, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id then
			FeedEvent:FireClient(plr, text)
		end
	end
end

local function say(plr, text)
	MsgEvent:FireClient(plr, text)
end

local function bolt(from, to, color, width)
	local b = Instance.new("Part")
	b.Anchored = true
	b.CanCollide = false
	b.CanQuery = false
	b.CanTouch = false
	b.Material = Enum.Material.Neon
	b.Color = color
	local len = (to - from).Magnitude
	b.Size = Vector3.new(width, width, len)
	b.CFrame = CFrame.lookAt(from, to) * CFrame.new(0, 0, -len / 2)
	b.Parent = workspace
	Debris:AddItem(b, 0.12)
end

---------------------------------------------------------------- damage
local sendState -- forward
local die -- forward

local function samePartyOrSelf(a, b)
	if a == b then
		return true
	end
	local sa, sb = Session[a], Session[b]
	return sa and sb and sa.party ~= nil and sa.party == sb.party
end

local function reduce(amount, def)
	return math.max(1, math.floor(amount * 100 / (100 + def * 4) + 0.5))
end

-- target: a mob, a bot, or a player entry; src: { kind, plr?, name } or a mob/bot
local function damage(target, amount, src, crit)
	if not target or not target.hum or target.hum.Health <= 0 then
		return 0
	end
	local applied = math.floor(amount + 0.5)
	if target.kind == "mob" then
		target.hum.Health -= applied
		if target.hum.Health <= 0 then
			Mobs.kill(target, src)
		end
	elseif target.kind == "bot" then
		applied = reduce(amount, target.armorDef)
		target.lastSrc = src
		if src and src.kind == "player" then
			target.aggro[src.plr] = true
		end
		target.hum.Health -= applied
	elseif target.kind == "player" then
		if src and src.kind == "player" and samePartyOrSelf(src.plr, target.plr) then
			return 0
		end
		local s = Session[target.plr]
		if not (s and s.inRaid) then
			return 0
		end
		applied = reduce(amount, stats(target.plr).def)
		s.lastSrc = src
		target.hum.Health -= applied
	end
	if src and src.kind == "player" then
		HitEvent:FireClient(src.plr, target.root.Position + Vector3.new(0, 3, 0), applied, crit)
	end
	return applied
end

local function credit(src)
	if src and src.kind == "player" and Profiles[src.plr] then
		local p = Profiles[src.plr]
		p.kills = (p.kills or 0) + 1
		Dirty[src.plr] = true
		updateLeaderstats(src.plr)
	end
end

local function projectile(D, from, target, opts)
	local aim = target.root.Position
	local dist = (aim - from).Magnitude
	local ball = Instance.new("Part")
	ball.Shape = Enum.PartType.Ball
	ball.Size = Vector3.new(opts.size, opts.size, opts.size)
	ball.Color = opts.color
	ball.Material = Enum.Material.Neon
	ball.Anchored = true
	ball.CanCollide = false
	ball.CanQuery = false
	ball.CanTouch = false
	ball.CFrame = CFrame.new(from)
	ball.Parent = D.folder
	local l = Instance.new("PointLight")
	l.Color = opts.color
	l.Range = 8
	l.Parent = ball
	local travel = dist / opts.speed
	TweenService:Create(ball, TweenInfo.new(travel, Enum.EasingStyle.Linear), { CFrame = CFrame.new(aim) }):Play()
	task.delay(travel, function()
		ball:Destroy()
		if target.root.Parent and (target.root.Position - aim).Magnitude < 4.5 then
			damage(target, opts.damage, opts.src)
		end
	end)
end

---------------------------------------------------------------- module context
local Ctx = {
	Items = Items, Visuals = Visuals, World = World, Mobs = Mobs,
	adventurers = adventurers, damage = damage, lineClear = lineClear, projectile = projectile,
	bolt = bolt, feed = feed, containerOf = containerOf,
}
function Ctx.timeLeft(D)
	return D.raidEnd - now()
end
function Ctx.containerNear(D, pos, range)
	local best, bd
	for part, c in pairs(Containers) do
		if c.D == D and part.Parent then
			local d = (part.Position - pos).Magnitude
			if d < range and (not bd or d < bd) then
				best, bd = part, d
			end
		end
	end
	return best
end
function Ctx.botLoot(b, part)
	local c = Containers[part]
	if not c then
		return
	end
	if not c.items then
		c.items = {}
		for i = 1, math.random(1, 3) do
			c.items[i] = Items.roll(c.rich, 0.3)
		end
	end
	while #c.items > 0 and #b.bag < 8 do
		table.insert(b.bag, table.remove(c.items, 1))
	end
	if #c.items == 0 then
		Containers[part] = nil
		part:Destroy()
	end
end
function Ctx.onMobDied(m, src, pos)
	local D = m.D
	credit(src)
	if m.boss then
		local hoard = {}
		for i = 1, 6 do
			hoard[i] = Items.roll(25 + D.def.lootBonus, 0.6)
		end
		makeContainer(D, "hoard", pos, hoard)
		feed(D, (src and src.name or "Someone") .. " slew the " .. m.name .. "!")
	elseif math.random() < 0.5 then
		makeContainer(D, "body", pos, { Items.roll(D.def.lootBonus, 0.35) })
	end
end
function Ctx.onBotDied(b, src, items, pos)
	credit(src)
	feed(b.D, (src and src.name or "The dungeon") .. " killed " .. b.name)
	local drop = {}
	for i = 1, math.min(12, #items) do
		drop[i] = items[i]
	end
	makeContainer(b.D, "body", pos, drop)
end
Mobs.init(Ctx)
Bots.init(Ctx)

local function buildDungeon(def)
	local old = Dungeons[def.id]
	if old then
		for part, c in pairs(Containers) do
			if c.D == old then
				Containers[part] = nil
			end
		end
		for _, b in ipairs(old.bots) do
			b.dead = true
		end
		for _, m in ipairs(old.mobs) do
			m.dead = true
		end
		old.folder:Destroy()
	end
	local idx, endT = cycle(def)
	local D = World.buildDungeon(def, idx)
	D.mobs, D.bots, D.raidEnd, D.botSpawns, D.idx = {}, {}, endT, 0, idx
	Dungeons[def.id] = D
	for _, c in ipairs(D.chestSpots) do
		makeContainer(D, "chest", c.pos, nil, c.rich)
	end
	for _, s in ipairs(D.mobSpots) do
		Mobs.spawn(D, s.type, s.pos)
	end
	Mobs.spawn(D, def.boss, D.bossSpot)
	workspace:SetAttribute("End_" .. def.id, endT)
	return D
end

---------------------------------------------------------------- state to client
local Parties = {} -- list of { leader = plr, members = { plr, ... } }
local Invites = {} -- [target] = from

function sendState(plr, msg)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) then
		return
	end
	local loot
	if s.loot and Containers[s.loot] and Containers[s.loot].items then
		local c = Containers[s.loot]
		loot = { title = c.title, items = {} }
		for i, it in ipairs(c.items) do
			loot.items[i] = cleanItem(it)
		end
	else
		s.loot = nil
	end
	local party
	if s.party then
		party = { leader = s.party.leader.Name, isLeader = s.party.leader == plr, members = {} }
		for _, m in ipairs(s.party.members) do
			table.insert(party.members, m.Name)
		end
	end
	local others = {}
	for _, o in ipairs(Players:GetPlayers()) do
		if o ~= plr and Session[o] then
			table.insert(others, { name = o.Name, id = o.UserId, busy = Session[o].party ~= nil or Session[o].inRaid })
		end
	end
	local st = stats(plr)
	StateEvent:FireClient(plr, {
		gold = p.gold, pot = p.pot, cls = p.cls, eq = p.eq, stash = p.stash, bag = s.bag,
		inRaid = s.inRaid, dungeon = s.dungeon, loot = loot,
		hp = st.hp, dm = st.dm, def = st.def, gs = st.gs,
		kills = p.kills or 0, extracts = p.extracts or 0, deaths = p.deaths or 0,
		party = party, others = others, msg = msg,
	})
end

local function sendAll()
	for _, o in ipairs(Players:GetPlayers()) do
		sendState(o)
	end
end

---------------------------------------------------------------- parties
local function leaveParty(plr)
	local s = Session[plr]
	local party = s and s.party
	if not party then
		return
	end
	s.party = nil
	for i, m in ipairs(party.members) do
		if m == plr then
			table.remove(party.members, i)
			break
		end
	end
	if #party.members <= 1 then
		for _, m in ipairs(party.members) do
			if Session[m] then
				Session[m].party = nil
			end
		end
		for i, x in ipairs(Parties) do
			if x == party then
				table.remove(Parties, i)
				break
			end
		end
	elseif party.leader == plr then
		party.leader = party.members[1]
	end
end

---------------------------------------------------------------- raid flow
local function weaponOn(plr, cls, weapon)
	local ch = plr.Character
	local hand = ch and (ch:FindFirstChild("RightHand") or ch:FindFirstChild("Right Arm"))
	if not hand then
		return
	end
	local old = ch:FindFirstChild("Weapon")
	if old then
		old:Destroy()
	end
	local att = hand:FindFirstChild("RightGripAttachment")
	Visuals.attach(Visuals.weapon(Visuals.ClassWeapon[cls], weapon and Items.RarityColor[weapon.r] or nil, 1), hand, att and att.CFrame or CFrame.new(0, -1, 0))
end

local function enterOne(plr, D, spawnPos)
	local p, s = Profiles[plr], Session[plr]
	local hrp, hum = root(plr)
	if not (hrp and hum and hum.Health > 0) or s.inRaid then
		return false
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
	hrp.CFrame = CFrame.new(spawnPos + Vector3.new(math.random(-3, 3), 4, math.random(-3, 3)))
	local torch = Instance.new("PointLight")
	torch.Name = "Torch"
	torch.Range = 20
	torch.Brightness = 1.2
	torch.Color = Color3.fromRGB(255, 200, 140)
	torch.Parent = hrp
	weaponOn(plr, p.cls, st.weapon)
	s.inRaid, s.dungeon, s.loot, s.lastSrc, s.enteredAt, s.raidKills = true, D.def.id, nil, nil, os.clock(), p.kills or 0
	p.raid = 1
	Dirty[plr] = true
	sendState(plr)
	say(plr, D.def.name .. ": loot, survive, and find a portal to extract. Other adventurers may attack you!")
	return true
end

local function enterDungeon(plr, id)
	local s, p = Session[plr], Profiles[plr]
	local D = Dungeons[id]
	if not D or s.inRaid then
		return
	end
	if s.party and s.party.leader ~= plr then
		say(plr, "Only your party leader can choose the dungeon.")
		return
	end
	if D.raidEnd - now() < 90 then
		say(plr, D.def.name .. " is about to collapse. Try another dungeon or wait.")
		return
	end
	local group = s.party and s.party.members or { plr }
	local going = {}
	for _, m in ipairs(group) do
		local ms = Session[m]
		local _, hum = root(m)
		if ms and not ms.inRaid and hum and hum.Health > 0 then
			if Profiles[m].gold < D.def.fee then
				say(plr, m.Name .. " needs " .. D.def.fee .. " gold for this dungeon.")
				if m ~= plr then
					say(m, "You need " .. D.def.fee .. " gold for " .. D.def.name .. ".")
				end
				return
			end
			table.insert(going, m)
		end
	end
	local e = D.edgeRooms[math.random(1, #D.edgeRooms)]
	local spawnPos = D.roomCenter(e[1], e[2])
	for _, m in ipairs(going) do
		Profiles[m].gold -= D.def.fee
		enterOne(m, D, spawnPos)
		updateLeaderstats(m)
	end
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
	local value, sold, lines = 0, 0, {}
	for _, it in ipairs(s.bag) do
		value += it.v
		if #p.stash < Items.STASH_MAX then
			table.insert(p.stash, it)
		else
			p.gold += it.v
			sold += 1
		end
		if #lines < 8 then
			table.insert(lines, it.n)
		end
	end
	local kills = (p.kills or 0) - (s.raidKills or 0)
	s.bag, s.inRaid, s.loot, s.dungeon = {}, false, nil, nil
	p.raid = 0
	p.extracts = (p.extracts or 0) + 1
	Dirty[plr] = true
	s.skipDeath = true
	updateLeaderstats(plr)
	toLobby(plr)
	table.insert(lines, 1, "Loot value: " .. value .. " gold   ·   Kills: " .. kills)
	if sold > 0 then
		table.insert(lines, 2, "Stash full: auto-sold " .. sold .. " items.")
	end
	ResultEvent:FireClient(plr, { good = true, title = "EXTRACTED", lines = lines })
	sendState(plr)
end

function die(plr, why)
	local p, s = Profiles[plr], Session[plr]
	if not (s and s.inRaid) then
		return
	end
	local D = Dungeons[s.dungeon]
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
	p.deaths = (p.deaths or 0) + 1
	s.bag, s.inRaid, s.loot, s.dungeon = {}, false, nil, nil
	local hrp = root(plr)
	if D and hrp and #lost > 0 and D.folder.Parent then
		local drop = {}
		for i = 1, math.min(12, #lost) do
			drop[i] = cleanItem(lost[i])
		end
		makeContainer(D, "body", Vector3.new(hrp.Position.X, D.origin.Y, hrp.Position.Z), drop)
	end
	if D then
		feed(D, why)
	end
	Dirty[plr] = true
	ResultEvent:FireClient(plr, { good = false, title = "YOU DIED", lines = { why, "You lost " .. #lost .. " items. Your gold and stash are safe." } })
	sendState(plr)
end

---------------------------------------------------------------- combat
local lastAttack = {}

local function targetsFor(plr, D)
	local list = {}
	for _, m in ipairs(D.mobs) do
		if not m.dead then
			table.insert(list, m)
		end
	end
	for _, a in ipairs(adventurers(D)) do
		if a.kind == "bot" or (a.kind == "player" and not samePartyOrSelf(plr, a.plr)) then
			table.insert(list, a)
		end
	end
	return list
end

local function rollDamage(base)
	local crit = math.random() < 0.1
	return math.floor(base * (0.9 + math.random() * 0.2) * (crit and 1.75 or 1) + 0.5), crit
end

local function targetByModel(list, model)
	for _, t in ipairs(list) do
		if t.model == model then
			return t
		end
	end
end

local function revealRogue(plr)
	local s = Session[plr]
	if s and s.hiddenUntil and s.hiddenUntil > os.clock() then
		s.hiddenUntil = 0
	end
end

-- one shot or swing. mult = damage multiplier, spreadDir = override direction
local function strike(plr, dir, mult)
	local p, s = Profiles[plr], Session[plr]
	local c = Classes[p.cls]
	local ch = plr.Character
	local head = ch and ch:FindFirstChild("Head")
	if not head then
		return
	end
	local origin = head.Position
	local st = stats(plr)
	local srcInfo = { kind = "player", plr = plr, name = plr.Name }

	if not s.inRaid then
		-- lobby: only the training dummy can be hit
		local dummy = Lobby.dummy
		local off = dummy.Position - origin
		local ok
		if c.melee then
			ok = off.Magnitude < c.rg + 3 and off.Unit:Dot(dir) > 0.5
		else
			rayParams.FilterDescendantsInstances = { ch }
			local res = workspace:Raycast(origin, dir * c.rg, rayParams)
			ok = res and res.Instance:IsDescendantOf(LOBBY_FOLDER) and (res.Position - dummy.Position).Magnitude < 5
			bolt(origin + Vector3.new(0, -0.6, 0), res and res.Position or origin + dir * c.rg, Color3.fromRGB(230, 220, 180), 0.15)
		end
		if ok then
			local dmg, crit = rollDamage(st.dm * mult)
			HitEvent:FireClient(plr, dummy.Position + Vector3.new(0, 4, 0), dmg, crit)
		end
		return
	end

	local D = Dungeons[s.dungeon]
	if not D then
		return
	end
	revealRogue(plr)
	local list = targetsFor(plr, D)
	if c.melee then
		local cosCone = math.cos(0.7)
		local flatDir = Vector3.new(dir.X, 0, dir.Z)
		flatDir = flatDir.Magnitude > 0.01 and flatDir.Unit or Vector3.new(0, 0, -1)
		for _, t in ipairs(list) do
			local off = t.root.Position - origin
			local flat = Vector3.new(off.X, 0, off.Z)
			local reach = c.rg + (t.boss and 4 or 1.5)
			if off.Magnitude <= reach and (flat.Magnitude < 3 or flat.Unit:Dot(flatDir) > cosCone) and lineClear(origin, t.root.Position, { ch, t.model }) then
				local dmg, crit = rollDamage(st.dm * mult)
				damage(t, dmg, srcInfo, crit)
			end
		end
	else
		rayParams.FilterDescendantsInstances = { ch }
		local res = workspace:Raycast(origin, dir * c.rg, rayParams)
		local hitPos = res and res.Position or (origin + dir * c.rg)
		bolt(origin + Vector3.new(0, -0.6, 0), hitPos, p.cls == "Wizard" and Color3.fromRGB(150, 110, 255) or Color3.fromRGB(230, 220, 180), p.cls == "Wizard" and 0.5 or 0.15)
		if res then
			local model = res.Instance:FindFirstAncestorOfClass("Model")
			while model and model.Parent and model.Parent ~= workspace and model.Parent:IsA("Model") do
				model = model.Parent -- weapon models sit inside characters
			end
			local t = model and targetByModel(list, model)
			if t then
				local dmg, crit = rollDamage(st.dm * mult)
				damage(t, dmg, srcInfo, crit)
			end
		end
	end
end

AttackEvent.OnServerEvent:Connect(function(plr, dir)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) or typeof(dir) ~= "Vector3" or dir.Magnitude < 0.5 then
		return
	end
	local c = Classes[p.cls]
	local t = os.clock()
	if lastAttack[plr] and t - lastAttack[plr] < c.cd * 0.95 then
		return
	end
	lastAttack[plr] = t
	local _, hum = root(plr)
	if not (hum and hum.Health > 0) then
		return
	end
	strike(plr, dir.Unit, 1)
end)

AbilityEvent.OnServerEvent:Connect(function(plr, dir)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s and s.inRaid) or typeof(dir) ~= "Vector3" or dir.Magnitude < 0.5 then
		return
	end
	dir = dir.Unit
	local c = Classes[p.cls]
	local t = os.clock()
	if (s.abilityReady or 0) > t then
		return
	end
	local hrp, hum = root(plr)
	if not (hrp and hum and hum.Health > 0) then
		return
	end
	s.abilityReady = t + c.ability.cd
	AbilityEvent:FireClient(plr, c.ability.cd)
	if p.cls == "Fighter" then
		hum.Health = math.min(hum.MaxHealth, hum.Health + hum.MaxHealth * 0.3)
		local sp = Instance.new("Sparkles")
		sp.SparkleColor = Color3.fromRGB(120, 255, 140)
		sp.Parent = hrp
		Debris:AddItem(sp, 1.5)
	elseif p.cls == "Rogue" then
		s.hiddenUntil = t + 6
		hum.WalkSpeed = c.sp + 8
		local ch = plr.Character
		local saved = {}
		for _, part in ipairs(ch:GetDescendants()) do
			if part:IsA("BasePart") and part.Name ~= "HumanoidRootPart" then
				saved[part] = part.Transparency
				part.Transparency = math.max(part.Transparency, 0.85)
			end
		end
		local smoke = Instance.new("Smoke")
		smoke.Color = Color3.fromRGB(60, 60, 70)
		smoke.Size = 3
		smoke.Parent = hrp
		Debris:AddItem(smoke, 1)
		task.delay(6, function()
			for part, tr in pairs(saved) do
				if part.Parent then
					part.Transparency = tr
				end
			end
			if hum.Parent and Session[plr] and Session[plr].inRaid then
				hum.WalkSpeed = c.sp
			end
		end)
	elseif p.cls == "Ranger" then
		for i = -2, 2 do
			strike(plr, (CFrame.fromAxisAngle(Vector3.yAxis, math.rad(i * 6)) * dir), 0.8)
		end
	elseif p.cls == "Wizard" then
		local ch = plr.Character
		local head = ch:FindFirstChild("Head")
		rayParams.FilterDescendantsInstances = { ch }
		local res = workspace:Raycast(head.Position, dir * c.rg, rayParams)
		local at = res and res.Position or head.Position + dir * c.rg
		bolt(head.Position, at, Color3.fromRGB(255, 120, 30), 1.2)
		local boom = Instance.new("Explosion")
		boom.Position = at
		boom.BlastRadius = 0
		boom.BlastPressure = 0
		boom.DestroyJointRadiusPercent = 0
		boom.Parent = workspace
		local D = Dungeons[s.dungeon]
		if D then
			revealRogue(plr)
			local st = stats(plr)
			for _, tg in ipairs(targetsFor(plr, D)) do
				if (tg.root.Position - at).Magnitude <= 13 then
					local dmg, crit = rollDamage(st.dm * 2.2)
					damage(tg, dmg, { kind = "player", plr = plr, name = plr.Name }, crit)
				end
			end
		end
	end
end)

---------------------------------------------------------------- prompts
local function near(plr, part, range)
	local hrp = root(plr)
	return hrp and part and part.Parent and (hrp.Position - part.Position).Magnitude <= (range or 14)
end

game:GetService("ProximityPromptService").PromptTriggered:Connect(function(pp, plr)
	local s = Session[plr]
	if not s then
		return
	end
	local obj = pp.Parent
	if pp.Name == "Gate" then
		enterDungeon(plr, pp:GetAttribute("Dungeon"))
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
	if action == "sync" then
		sendState(plr)
		return
	elseif action == "enter" and type(arg) == "string" then
		enterDungeon(plr, arg)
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
				local st = stats(plr)
				if hum then
					hum.MaxHealth = st.hp
					hum.Health = math.min(hum.Health, hum.MaxHealth)
				end
				if it.k == "w" then
					weaponOn(plr, p.cls, st.weapon)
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
		local _, hum = root(plr)
		if s.inRaid and hum and p.pot > 0 and hum.Health < hum.MaxHealth and hum.Health > 0 then
			p.pot -= 1
			hum.Health = math.min(hum.MaxHealth, hum.Health + hum.MaxHealth * 0.5)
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
			if type(i) ~= "number" or i % 1 ~= 0 or i < 1 or i > #c.items then
				return false
			end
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
	elseif action == "invite" and type(arg) == "number" and not s.inRaid then
		local target = Players:GetPlayerByUserId(arg)
		local ts = target and Session[target]
		if not ts or ts.party or ts.inRaid or target == plr then
			msg = "That player can't be invited right now."
		elseif s.party and #s.party.members >= Items.PARTY_MAX then
			msg = "Your party is full."
		else
			Invites[target] = plr
			InviteEvent:FireClient(target, plr.Name, plr.UserId)
			msg = "Invite sent to " .. target.Name
		end
	elseif action == "accept" and type(arg) == "number" and not s.inRaid then
		local from = Players:GetPlayerByUserId(arg)
		local fs = from and Session[from]
		if from and Invites[plr] == from and fs and not fs.inRaid and not s.party then
			Invites[plr] = nil
			local party = fs.party
			if not party then
				party = { leader = from, members = { from } }
				table.insert(Parties, party)
				fs.party = party
			end
			if #party.members < Items.PARTY_MAX then
				table.insert(party.members, plr)
				s.party = party
				for _, m in ipairs(party.members) do
					say(m, plr.Name .. " joined the party")
				end
			end
		end
		sendAll()
		return
	elseif action == "decline" then
		Invites[plr] = nil
	elseif action == "leaveparty" then
		local party = s.party
		leaveParty(plr)
		if party then
			sendAll()
		end
	else
		return
	end
	Dirty[plr] = true
	updateLeaderstats(plr)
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
			local by = ss.lastSrc
			die(plr, plr.Name .. " was killed by " .. ((by and by.name) or "the dungeon"))
		end
	end)
	sendState(plr)
end

local function onPlayerAdded(plr)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	for _, n in ipairs({ "Gold", "Kills", "Extracts" }) do
		local v = Instance.new("IntValue")
		v.Name = n
		v.Parent = ls
	end
	ls.Parent = plr
	local p = loadProfile(plr)
	if not plr.Parent then
		return
	end
	Profiles[plr] = p
	Session[plr] = { bag = {}, inRaid = false }
	if p.raid == 1 then
		for _, slot in ipairs({ "w", "a", "t" }) do
			removeFromStash(p, p.eq[slot])
			p.eq[slot] = 0
		end
		p.pot, p.raid = 0, 0
		Dirty[plr] = true
		task.delay(4, function()
			if plr.Parent then
				say(plr, "You left a raid unfinished and lost your equipped gear.")
			end
		end)
	end
	updateLeaderstats(plr)
	plr.CharacterAdded:Connect(function(ch)
		onCharacter(plr, ch)
	end)
	if plr.Character then
		onCharacter(plr, plr.Character)
	end
	sendAll()
end
Players.PlayerAdded:Connect(onPlayerAdded)
for _, plr in ipairs(Players:GetPlayers()) do
	task.spawn(onPlayerAdded, plr)
end

Players.PlayerRemoving:Connect(function(plr)
	local p, s = Profiles[plr], Session[plr]
	if p and s and s.inRaid then
		for _, slot in ipairs({ "w", "a", "t" }) do
			removeFromStash(p, p.eq[slot])
			p.eq[slot] = 0
		end
		p.pot, p.raid = 0, 0
	end
	if s then
		leaveParty(plr)
	end
	Invites[plr] = nil
	saveProfile(plr)
	Profiles[plr], Session[plr], lastAttack[plr], Dirty[plr] = nil, nil, nil, nil
	task.defer(sendAll)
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

---------------------------------------------------------------- main loop
for _, def in ipairs(Items.Dungeons) do
	buildDungeon(def)
end

local aiT, slowT, lavaT, lobbyT = 0, 0, 0, 0
RunService.Heartbeat:Connect(function(dt)
	local t = now()
	for _, def in ipairs(Items.Dungeons) do
		local D = Dungeons[def.id]
		if t >= D.raidEnd then
			for plr, s in pairs(Session) do
				if s.inRaid and s.dungeon == def.id then
					die(plr, plr.Name .. " was crushed when " .. def.name .. " collapsed")
					toLobby(plr)
				end
			end
			buildDungeon(def)
		end
	end

	aiT += dt
	if aiT >= 0.2 then
		local step = aiT
		aiT = 0
		for _, D in pairs(Dungeons) do
			if realCount(D) > 0 or #D.bots > 0 then
				Mobs.step(D, step)
				Bots.step(D, step)
			end
		end
	end

	lavaT += dt
	if lavaT >= 0.5 then
		lavaT = 0
		for _, D in pairs(Dungeons) do
			if #D.lava > 0 then
				for _, a in ipairs(adventurers(D)) do
					local pos = a.root.Position
					for _, lava in ipairs(D.lava) do
						local rel = lava.CFrame:PointToObjectSpace(pos)
						if math.abs(rel.X) < lava.Size.X / 2 and math.abs(rel.Z) < lava.Size.Z / 2 and rel.Y < 6 then
							damage(a, 6, { kind = "env", name = "lava" })
							break
						end
					end
				end
			end
		end
	end

	lobbyT += dt
	if lobbyT >= 0.5 then
		Bots.stepLobby(Lobby.walkPoints, lobbyT)
		lobbyT = 0
	end

	slowT += dt
	if slowT >= 4 then
		slowT = 0
		-- NPC adventurers fill quiet dungeons
		for id, D in pairs(Dungeons) do
			local n = realCount(D)
			workspace:SetAttribute("Count_" .. id, n)
			local want = n > 0 and math.clamp(4 - n, 0, 3) or 0
			if #D.bots < want and D.botSpawns < 8 and D.raidEnd - t > 200 then
				D.botSpawns += 1
				local e = D.edgeRooms[math.random(1, #D.edgeRooms)]
				task.spawn(Bots.spawnDungeon, D, D.roomCenter(e[1], e[2]))
			end
		end
		-- a few NPCs in the lobby when it's quiet
		local lobbyWant = math.clamp(5 - #Players:GetPlayers(), 0, 4)
		if Bots.lobbyCount() < lobbyWant then
			task.spawn(Bots.spawnLobby, Lobby.walkPoints, LOBBY_FOLDER)
		elseif Bots.lobbyCount() > lobbyWant then
			Bots.removeLobby()
		end
		-- leaderboard
		local rows = {}
		for plr, p in pairs(Profiles) do
			table.insert(rows, { plr.Name, p.gold, p.extracts or 0 })
		end
		table.sort(rows, function(a, b)
			return a[2] > b[2]
		end)
		local text = '<font size="60"><b>TOP RAIDERS</b></font>\n'
		for i = 1, math.min(8, #rows) do
			text ..= i .. ". " .. rows[i][1] .. " - " .. rows[i][2] .. "g, " .. rows[i][3] .. " extracts\n"
		end
		Lobby.boardLabel.Text = text
	end
end)
