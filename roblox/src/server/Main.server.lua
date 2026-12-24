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
local AbilitiesMod = require(script.Parent:WaitForChild("Abilities"))
local Status = require(script.Parent:WaitForChild("Status"))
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
local XrayEvent = remote("Xray") -- S->C hunter sees players through walls (seconds)
local HitEvent = remote("Hit") -- S->C damage number (position, amount, crit)
local MsgEvent = remote("Msg") -- S->C centre message
local FeedEvent = remote("Feed") -- S->C kill feed line
local ResultEvent = remote("Result") -- S->C raid result card
local InviteEvent = remote("Invite") -- S->C party invite
local ExtractFx = remote("ExtractFx") -- S->C extraction cutscene (portal position, names)
local CombatEvent = remote("Combat") -- S->C "parry" | "dodge" | "block" feedback
Remotes.Parent = ReplicatedStorage

---------------------------------------------------------------- saving
local store
pcall(function()
	store = DataStoreService:GetDataStore("VaultbreakersV1")
end)

local Profiles, Session, Dirty = {}, {}, {}

local function newProfile()
	return { gold = 0, stash = {}, eq = { w = 0, h = 0, a = 0, b = 0, t = 0 }, cls = "Fighter", pot = 2, nid = 1, raid = 0, kills = 0, extracts = 0, deaths = 0, xp = 0, level = 1, storyFloor = 1, lastDaily = "", mats = {}, load = {}, skins = { owned = {}, weapon = "default", outfit = "default" }, bossKills = 0, huntKills = 0 }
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
		if type(data.hex) ~= "table" then
			p.hexNew = true -- a returning player who has not seen the hex spellbook yet
		end
	end
	if not Classes[p.cls] then
		p.cls = "Fighter"
	end
	for _, slot in ipairs(Items.Slots) do
		p.eq[slot] = p.eq[slot] or 0
	end
	p.xp, p.level, p.storyFloor, p.lastDaily = p.xp or 0, p.level or 1, p.storyFloor or 1, p.lastDaily or ""
	p.mats, p.load = p.mats or {}, p.load or {}
	p.skins = p.skins or { owned = {}, weapon = "default", outfit = "default" }
	p.skins.owned = p.skins.owned or {}
	p.bossKills, p.huntKills = p.bossKills or 0, p.huntKills or 0
	p.parries, p.uniques, p.questsDone = p.parries or 0, p.uniques or 0, p.questsDone or 0
	p.ach, p.codes, p.settings = p.ach or {}, p.codes or {}, p.settings or {}
	p.quests = p.quests or { day = "", list = {} }
	for _, it in ipairs(p.stash) do
		if it.k == "w" and not it.wt then
			it.wt = Items.WeaponName[it.c]
		end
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
	if not id or id == 0 then
		return false
	end
	for _, sl in ipairs(Items.Slots) do
		if p.eq[sl] == id then
			return true
		end
	end
	return false
end

local function hunterStats(plr, s)
	local hd = Items.Hunters[s.hunter]
	local sc = s.hunterScale or { hp = 1, dm = 1 }
	local st = { hp = math.floor(hd.hp * sc.hp), dm = hd.dm * sc.dm, def = 10, sp = hd.sp, crit = 12, cdr = 0, ls = 0, dmgp = 0 }
	local t = os.clock()
	local dmgB, drB, asB, lsB, spB = 0, 0, 0, 0, 0
	for i = #(s.buffs or {}), 1, -1 do
		local b = s.buffs[i]
		if b.untilT < t then
			table.remove(s.buffs, i)
		else
			dmgB += b.dmg or 0
			drB = math.max(drB, b.def or 0)
			asB += b.as or 0
			lsB += b.ls or 0
			spB += b.sp or 0
		end
	end
	st.dm = math.floor(st.dm * (1 + dmgB) + 0.5)
	st.cd = hd.cd * 1.3 / (1 + asB) -- weighty: slower, more deliberate swings
	st.rg = hd.rg
	st.sp = math.max(8, (st.sp + spB) * 0.84) -- heavier movement
	st.ls = lsB
	st.dr = math.min(0.8, drB)
	st.gs = 0
	st.wt = { model = hd.model, scale = 1, dm = 1, cd = 1, rg = 1 }
	return st
end

-- the hex spellbook: the hexes this player has learned for their current class, and what their boosts add up to
local NO_PX = {}
local function hexOf(p)
	if type(p.hex) ~= "table" then
		p.hex = {}
	end
	local h = p.hex[p.cls]
	if type(h) ~= "table" or type(h.own) ~= "table" then
		h = Items.newHex(p.cls)
		p.hex[p.cls] = h
	end
	if type(h.va) ~= "table" then
		h.va = {}
	end
	return h
end
local function passives(plr)
	local p, s = Profiles[plr], Session[plr]
	if not p or (s and s.hunter and s.inRaid) then
		return NO_PX
	end
	if s and s.px and s.pxCls == p.cls then
		return s.px
	end
	local px = Items.passiveTotals(p.cls, hexOf(p).own)
	if type(p.tomes) == "table" then
		local _, _, body = find(plr, p.eq.a)
		Items.tomeTotals(p.tomes, body and Items.canEquip(body, p.cls) and (body.at or "Leather") or nil, px)
	end
	if s then
		s.px, s.pxCls = px, p.cls
	end
	return px
end

local function stats(plr)
	local p, s = Profiles[plr], Session[plr]
	if s and s.hunter and s.inRaid then
		return hunterStats(plr, s)
	end
	local c = Classes[p.cls]
	local lb = Items.levelBonus(p.level)
	local gs, e = 0, {}
	for _, slot in ipairs(Items.Slots) do
		local _, _, it = find(plr, p.eq[slot])
		if it and Items.canEquip(it, p.cls) then
			gs += Items.gearScore(it)
			e[slot] = it
		end
	end
	local w = e.w
	local wt = Items.weaponType(w, p.cls)
	local st = { hp = c.hp + lb.hp, dm = c.dm + lb.dm, def = 0, sp = c.sp, crit = 10, cdr = 0, ls = 0, dmgp = 0 }
	if w then
		st.dm += Items.power(w)
	end
	for _, k in ipairs({ "h", "a" }) do
		local it = e[k]
		if it then
			local at = Items.ArmorTypes[it.at or "Leather"]
			local pw = Items.power(it)
			st.def += pw * at.def
			st.hp += pw * (k == "a" and 3 or 2)
			st.cdr += at.cdr or 0
			st.crit += at.crit or 0
			st.sp += at.sp or 0
		end
	end
	if e.b then
		st.sp += e.b.r + math.floor((e.b.up or 0) / 3)
	end
	if e.t then
		st.hp += Items.power(e.t)
	end
	if e.r then
		st.crit += Items.power(e.r)
	end
	for _, it in pairs(e) do
		for _, f in ipairs(it.fx or {}) do
			if st[f.s] then
				st[f.s] += f.v
			end
		end
	end
	-- boosts learned on the hex board
	local px = passives(plr)
	st.hp = st.hp * (1 + (px.hpx or 0))
	st.dmgp += px.dmgp or 0
	st.sp += px.sp or 0
	st.crit += px.crit or 0
	st.cdr += px.cdr or 0
	st.ls += px.ls or 0
	st.def += px.def or 0
	-- temporary buffs from abilities
	local t = os.clock()
	local dmgB, drB, asB, lsB, spB = 0, 0, 0, 0, 0
	local ignB, venB = px.ign ~= nil, px.ven ~= nil
	if s and s.buffs then
		for i = #s.buffs, 1, -1 do
			local b = s.buffs[i]
			if b.untilT < t then
				table.remove(s.buffs, i)
			else
				dmgB += b.dmg or 0
				drB = math.max(drB, b.def or 0)
				asB += b.as or 0
				lsB += b.ls or 0
				spB += b.sp or 0
				ignB = ignB or b.ign ~= nil
				venB = venB or b.ven ~= nil
			end
		end
	end
	st.dm = math.floor(st.dm * wt.dm * (1 + st.dmgp / 100 + dmgB) + 0.5)
	st.cd = c.cd * wt.cd * 1.3 / (1 + asB + (px.as or 0)) -- weighty: slower, more deliberate swings
	st.rg = c.rg * wt.rg
	st.sp = math.max(8, (st.sp + spB) * 0.84) -- heavier movement
	st.cdr = math.min(45, st.cdr)
	st.crit = math.min(60, st.crit)
	st.ls = st.ls / 100 + lsB
	st.dr = math.min(0.8, 1 - (1 - drB) * (1 - (px.arm or 0)))
	st.ign, st.ven, st.px = ignB, venB, px
	st.hp = math.floor(st.hp)
	st.def = math.floor(st.def)
	st.gs, st.weapon, st.helmet, st.wt = gs, w, e.h, wt
	st.bodyArmor = e.a and (e.a.at or "Leather") or nil
	return st
end

local function cleanItem(i)
	return { id = i.id, k = i.k, r = i.r, p = i.p, c = i.c, n = i.n, v = i.v, wt = i.wt, at = i.at, up = i.up, fx = i.fx, il = i.il, u = i.u, uname = i.uname }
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
		ls.Level.Value = p.level or 1
		ls.Gold.Value = p.gold
		ls.Kills.Value = p.kills or 0
		ls.Extracts.Value = p.extracts or 0
	end
end

local MsgEventRef = MsgEvent
local function addXP(plr, amount)
	local p = Profiles[plr]
	if not p or amount <= 0 then
		return
	end
	p.xp += math.floor(amount * (1 + (passives(plr).xpp or 0)))
	local leveled = false
	while p.level < Items.MAX_LEVEL and p.xp >= Items.xpFor(p.level) do
		p.xp -= Items.xpFor(p.level)
		p.level += 1
		leveled = true
	end
	if leveled then
		MsgEventRef:FireClient(plr, "LEVEL UP! You are now level " .. p.level .. ". More health and damage, and a point for your Hex Spellbook.")
		local hrp = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
		if hrp then
			local sp = Instance.new("Sparkles")
			sp.SparkleColor = Color3.fromRGB(255, 210, 90)
			sp.Parent = hrp
			Debris:AddItem(sp, 2)
		end
	end
	Dirty[plr] = true
	updateLeaderstats(plr)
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

local function adventurers(D, includeHunters)
	local list = {}
	local t = os.clock()
	for plr, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id and (includeHunters or not s.hunter) then
			local hrp, hum = root(plr)
			if hrp and hum and hum.Health > 0 then
				table.insert(list, { kind = "player", plr = plr, root = hrp, hum = hum, model = plr.Character, name = plr.Name, hidden = (s.hiddenUntil or 0) > t or (s.protectUntil or 0) > t, party = s.party })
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

local function realCount(D, withHunters)
	local n = 0
	for _, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id and (withHunters or not s.hunter) then
			n += 1
		end
	end
	return n
end

local function hunterCount(D)
	return realCount(D, true) - realCount(D)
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
local safeSpawn -- forward
local openRed -- forward
local skinUnlocked, wearOutfit -- forward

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
---------------------------------------------------------------- daily quests
local function rollQuests(p)
	local today = os.date("!%Y-%m-%d")
	if p.quests.day == today then
		return
	end
	-- pay out anything finished yesterday but not claimed, so nothing is lost at midnight
	for _, q in ipairs(p.quests.list or {}) do
		if q.have >= q.need and not q.claimed then
			p.gold += q.gold
			p.questsDone = (p.questsDone or 0) + 1
		end
	end
	local pool = table.clone(Items.QuestOrder)
	local list = {}
	for i = 1, 3 do
		local id = table.remove(pool, math.random(1, #pool))
		local q = Items.Quests[id]
		local tier = math.clamp(i, 1, 3)
		table.insert(list, { id = id, need = q.n[tier], have = 0, gold = math.floor(q.g * (0.8 + 0.3 * tier)), claimed = false })
	end
	p.quests = { day = today, list = list }
end
-- count progress toward today's quests (and lifetime stats used by achievements)
local function quest(plr, id, amt)
	local p = Profiles[plr]
	if not p then
		return
	end
	rollQuests(p)
	for _, q in ipairs(p.quests.list) do
		if q.id == id and q.have < q.need then
			q.have = math.min(q.need, q.have + (amt or 1))
			if q.have >= q.need then
				FeedEvent:FireClient(plr, "Quest complete: " .. string.format(Items.Quests[id].text, q.need) .. "  (claim it at the Quest Board)")
			end
		end
	end
	Dirty[plr] = true
end

local function damage(target, amount, src, crit)
	if not target or not target.hum or target.hum.Health <= 0 then
		return 0
	end
	local now = os.clock()
	-- a parried (stunned) attacker deals nothing until it recovers
	if src and (src.stunUntil or 0) > now then
		return 0
	end
	-- riposte: the first hit after a perfect parry deals double damage
	if src and src.kind == "player" then
		local ss = Session[src.plr]
		if ss and (ss.riposteUntil or 0) > now then
			ss.riposteUntil = 0
			amount *= 2 + (passives(src.plr).rip or 0)
			crit = true
			Status.combo(src.plr, "riposte")
		end
	end
	local applied = math.floor(amount + 0.5)
	if target.model then
		target.model:SetAttribute("Hurt", os.clock())
	end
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
		if not (s and s.inRaid) or (s.protectUntil or 0) > os.clock() then
			return 0
		end
		-- skill: dodge rolls avoid everything, blocks from the front cut damage, a well-timed block is a parry
		if (s.dodgeUntil or 0) > now then
			CombatEvent:FireClient(target.plr, "dodge")
			quest(target.plr, "dodge")
			return 0
		end
		-- parry only: the guard is up for half a second after you press it. Holding it does nothing.
		if s.blockSince and now - s.blockSince < 0.5 * (1 + (passives(target.plr).parry or 0)) and src and src.root and src.root.Parent then
			local to = src.root.Position - target.root.Position
			to = Vector3.new(to.X, 0, to.Z)
			if to.Magnitude < 0.5 or target.root.CFrame.LookVector:Dot(to.Unit) > 0.2 then
				do
					s.riposteUntil = now + 2.5
					if src.kind ~= "player" then
						src.stunUntil = now + 1.4
						if src.fx then
							src.fx.crushed = nil -- a parried enemy can be Crushed
						end
						if src.model then
							src.model:SetAttribute("Stun", now + 1.4)
						end
					end
					CombatEvent:FireClient(target.plr, "parry")
					Profiles[target.plr].parries = (Profiles[target.plr].parries or 0) + 1
					quest(target.plr, "parry")
					return 0
				end
			end
		end
		local tst = stats(target.plr)
		applied = math.floor(reduce(amount, tst.def) * (1 - tst.dr) + 0.5)
		if s.shield and s.shield > 0 and (s.shieldUntil or 0) > os.clock() then
			local absorb = math.min(s.shield, applied)
			s.shield -= absorb
			applied -= absorb
		end
		if applied >= target.hum.Health and not s.secondUsed and passives(target.plr).second then
			-- Second Chance: once per run a killing blow leaves you standing
			s.secondUsed = true
			s.protectUntil = os.clock() + 1.5
			target.hum.Health = math.max(target.hum.Health, target.hum.MaxHealth * 0.3)
			MsgEvent:FireClient(target.plr, "SECOND CHANCE! You survive with 30% health. It won't save you again this run.")
			return 0
		end
		s.lastSrc = src
		target.hum.Health -= applied
	end
	if src and src.kind == "player" then
		HitEvent:FireClient(src.plr, target.root.Position + Vector3.new(0, 3, 0), applied, crit)
		local ls = Profiles[src.plr] and stats(src.plr).ls or 0
		if ls > 0 then
			local _, ahum = root(src.plr)
			if ahum and ahum.Health > 0 then
				ahum.Health = math.min(ahum.MaxHealth, ahum.Health + applied * ls)
			end
		end
	end
	return applied
end

-- damage that skips dodging, parrying and armour: burn, poison and combo blasts
local function rawDamage(target, amount, src)
	if not target or not target.hum or not target.hum.Parent or target.hum.Health <= 0 or amount <= 0 then
		return 0
	end
	local applied = math.max(1, math.floor(amount + 0.5))
	if target.kind == "mob" then
		if target.dead then
			return 0
		end
		target.hum.Health -= applied
		if target.hum.Health <= 0 then
			Mobs.kill(target, src)
		end
	elseif target.kind == "bot" then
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
		if not (s and s.inRaid) or (s.protectUntil or 0) > os.clock() then
			return 0
		end
		if s.shield and s.shield > 0 and (s.shieldUntil or 0) > os.clock() then
			local absorb = math.min(s.shield, applied)
			s.shield -= absorb
			applied -= absorb
		end
		if applied >= target.hum.Health and not s.secondUsed and passives(target.plr).second then
			-- Second Chance: once per run a killing blow leaves you standing
			s.secondUsed = true
			s.protectUntil = os.clock() + 1.5
			target.hum.Health = math.max(target.hum.Health, target.hum.MaxHealth * 0.3)
			MsgEvent:FireClient(target.plr, "SECOND CHANCE! You survive with 30% health. It won't save you again this run.")
			return 0
		end
		s.lastSrc = src
		target.hum.Health -= applied
	end
	if applied > 0 and src and src.kind == "player" and target.root and target.root.Parent then
		HitEvent:FireClient(src.plr, target.root.Position + Vector3.new(0, 3, 0), applied, false)
	end
	return applied
end

-- deeper in, a monster's hit does more than damage: spiders poison, imps burn, zombies and wraiths slow, demons and trolls stagger.
-- Floor 1 of the campaign and Novice vaults stay simple.
local function inflict(D, target, def, src)
	local inf = def and def.inflict
	if not inf or target.kind ~= "player" or not D then
		return
	end
	if not ((D.floor or 1) >= 2 or (D.bracket or 1) >= 2 or D.depths or D.trial) then
		return
	end
	Status.afflict(target, { burn = inf.burn and def.dm * inf.burn, pois = inf.pois and def.dm * inf.pois, slow = inf.slow, stun = inf.stun }, src)
end

-- a tome found in the vault is yours for good, even if you die on the way out
local function findTome(plr, chance)
	local p = Profiles[plr]
	if not p or math.random() >= chance then
		return
	end
	p.tomes = type(p.tomes) == "table" and p.tomes or {}
	local missing = {}
	for _, tid in ipairs(Items.TomeOrder) do
		if not p.tomes[tid] then
			table.insert(missing, tid)
		end
	end
	if #missing == 0 then
		return
	end
	local tid = missing[math.random(1, #missing)]
	p.tomes[tid] = { own = {} }
	Dirty[plr] = true
	MsgEvent:FireClient(plr, "YOU FOUND A TOME: " .. Items.Tomes[tid].name .. ". Open it at the Mirror back in the hall.")
end

local function credit(src, xp)
	if src and src.kind == "player" and Profiles[src.plr] then
		local p = Profiles[src.plr]
		p.kills = (p.kills or 0) + 1
		quest(src.plr, "kill")
		Dirty[src.plr] = true
		addXP(src.plr, xp or 5)
		updateLeaderstats(src.plr)
	end
end

---------------------------------------------------------------- crafting materials
-- in a dungeon they go in your run pouch (lost if you die in a raid); otherwise straight to the bank
local function addMats(plr, mats, quiet)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) then
		return
	end
	local pouch = s.inRaid and s.mats or p.mats
	local parts = {}
	for k, n in pairs(mats) do
		if n > 0 and Items.Mats[k] then
			pouch[k] = (pouch[k] or 0) + n
			table.insert(parts, "+" .. n .. " " .. Items.Mats[k].name)
		end
	end
	Dirty[plr] = true
	if not quiet and #parts > 0 then
		FeedEvent:FireClient(plr, table.concat(parts, ", "))
	end
end

local function rareChance(D)
	local b = Items.Brackets[D.bracket or 1]
	return (b and b.rare or 0) + (D.depths and 0.12 or 0) + (D.floor and math.min(0.2, D.floor * 0.02) or 0)
end

-- item level of loot from a place: higher brackets, the Depths, deep floors and late waves give better gear
local function ilvlOf(D)
	local base = ({ 4, 16, 32 })[D and D.bracket or 1] or 4
	local il = base + (D and D.depths and 6 or 0) + ((D and D.floor and not D.trial) and D.floor * 1.5 or 0) + (D and D.wave or 0) + math.random(-2, 2)
	return math.clamp(math.floor(il), 1, 50)
end

-- an arrow in flight: wooden shaft, steel head, feathers and a faint streak so you can see it coming.
-- Purely for show; whoever fired it decides what it hits.
local function arrowFx(from, to, speed, parent)
	local dist = (to - from).Magnitude
	if dist < 1 then
		return 0
	end
	local travel = dist / speed
	local cf = CFrame.lookAt(from, to)
	local function piece(size, offset, color, mat)
		local p = Instance.new("Part")
		p.Anchored = true
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.CastShadow = false
		p.Size = size
		p.Color = color
		p.Material = mat
		p.CFrame = cf * offset
		p.Parent = parent or workspace
		TweenService:Create(p, TweenInfo.new(travel, Enum.EasingStyle.Linear), { CFrame = p.CFrame + (to - from) }):Play()
		Debris:AddItem(p, travel + 0.05)
		return p
	end
	local shaft = piece(Vector3.new(0.14, 0.14, 2.4), CFrame.new(0, 0, 1.2), Color3.fromRGB(150, 110, 70), Enum.Material.Wood)
	piece(Vector3.new(0.3, 0.3, 0.5), CFrame.new(0, 0, -0.2) * CFrame.Angles(0, 0, math.rad(45)), Color3.fromRGB(190, 195, 205), Enum.Material.Metal)
	piece(Vector3.new(0.5, 0.05, 0.55), CFrame.new(0, 0, 2.2), Color3.fromRGB(225, 220, 205), Enum.Material.SmoothPlastic)
	piece(Vector3.new(0.05, 0.5, 0.55), CFrame.new(0, 0, 2.2), Color3.fromRGB(225, 220, 205), Enum.Material.SmoothPlastic)
	local a0, a1 = Instance.new("Attachment"), Instance.new("Attachment")
	a0.Position, a1.Position = Vector3.new(0, 0.07, 1.2), Vector3.new(0, -0.07, 1.2)
	a0.Parent, a1.Parent = shaft, shaft
	local trail = Instance.new("Trail")
	trail.Attachment0, trail.Attachment1 = a0, a1
	trail.Lifetime = 0.22
	trail.Color = ColorSequence.new(Color3.fromRGB(235, 230, 215))
	trail.Transparency = NumberSequence.new(0.55, 1)
	trail.LightEmission = 0.3
	trail.Parent = shaft
	return travel
end

local function projectile(D, from, target, opts)
	local aim = target.root.Position
	local dist = (aim - from).Magnitude
	local travel = dist / opts.speed
	local def = opts.src and opts.src.def
	local ball
	if def and def.weapon == "bow" then
		-- archers shoot arrows, not glowing balls
		arrowFx(from, aim, opts.speed, D.folder)
	else
		ball = Instance.new("Part")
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
		if def and def.fire then
			-- fireballs are on fire
			local f = Instance.new("Fire")
			f.Heat = 4
			f.Size = opts.size * 3
			f.Color = opts.color
			f.SecondaryColor = Color3.fromRGB(255, 220, 120)
			f.Parent = ball
		end
		TweenService:Create(ball, TweenInfo.new(travel, Enum.EasingStyle.Linear), { CFrame = CFrame.new(aim) }):Play()
	end
	task.delay(travel, function()
		if ball then
			ball:Destroy()
		end
		if target.root.Parent and (target.root.Position - aim).Magnitude < 4.5 then
			local dealt = damage(target, opts.damage, opts.src)
			if dealt > 0 and opts.src and opts.src.def then
				inflict(D, target, opts.src.def, opts.src)
			end
		end
	end)
end

---------------------------------------------------------------- module context
local Ctx = {
	Items = Items, Visuals = Visuals, World = World, Mobs = Mobs,
	adventurers = adventurers, damage = damage, lineClear = lineClear, projectile = projectile,
	bolt = bolt, feed = feed, containerOf = containerOf, ilvlOf = ilvlOf, arrowFx = arrowFx, inflict = inflict,
}
-- NPC adventurers fight by class too: rogues and rangers poison, wizards chill, warlocks and clerics burn,
-- and a fighter or barbarian who catches you chilled shatters you (a short stun)
local BOT_FX = { Rogue = { pois = 0.12 }, Ranger = { pois = 0.1 }, Wizard = { slow = 0.4 }, Warlock = { burn = 0.14 }, Cleric = { burn = 0.14 } }
function Ctx.botHit(b, target)
	if target.kind ~= "player" then
		return
	end
	local f = BOT_FX[b.cls]
	if f then
		Status.afflict(target, { burn = f.burn and b.dm * f.burn, pois = f.pois and b.dm * f.pois, slow = f.slow }, b)
	else
		local fx = Status.fx(target)
		if fx and (fx.slowUntil or 0) > os.clock() then
			fx.slowUntil = 0
			Status.stun(target, 0.7)
		end
	end
end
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
			c.items[i] = Items.roll(c.rich, 0.3, ilvlOf(c.D))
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
	credit(src, m.boss and 120 or 6)
	if src and src.kind == "player" and not m.boss then
		local mm = Items.MobMats[m.name]
		if mm and math.random() < mm[2] * (D.depths and 1.4 or 1) then
			addMats(src.plr, { [mm[1]] = (D.bracket or 1) >= 3 and 2 or 1 })
		end
		if math.random() < rareChance(D) * 0.25 then
			addMats(src.plr, { essence = 1 })
		end
	end
	if m.boss and src and src.kind == "player" and Profiles[src.plr] then
		Profiles[src.plr].bossKills = (Profiles[src.plr].bossKills or 0) + 1
		quest(src.plr, "boss")
		findTome(src.plr, Items.TOME_FIND.boss)
	end
	if m.boss then
		-- every adventurer in the dungeon gets boss materials
		for _, a in ipairs(adventurers(D)) do
			if a.kind == "player" then
				local drop = { crystal = math.random(1, 2) + ((D.bracket or 1) - 1), essence = math.random(1, 2) }
				if math.random() < 0.15 + rareChance(D) * 2 then
					drop.ancient = 1
				end
				addMats(a.plr, drop)
			end
		end
	end
	if m.boss and D.story and not D.trial then
		Ctx.storyBossDown(D, pos)
	elseif m.boss and D.depthsD then
		openRed(D, pos + Vector3.new(6, 0, 0))
	end
	if m.boss then
		local hoard = {}
		for i = 1, 6 do
			hoard[i] = Items.roll(25 + D.def.lootBonus, 0.6, ilvlOf(D) + 3)
		end
		-- a small chance of a unique item tied to this boss
		if math.random() < 0.08 + (D.depths and 0.07 or 0) + (D.trial and 0.04 or 0) then
			local pool = {}
			for _, u in ipairs(Items.Uniques) do
				if u.boss == m.name or u.boss == "any" then
					table.insert(pool, u)
				end
			end
			if #pool > 0 then
				hoard[6] = Items.makeUnique(pool[math.random(1, #pool)], ilvlOf(D) + 3)
				feed(D, "A UNIQUE item dropped in the " .. m.name .. "'s hoard!")
			end
		end
		makeContainer(D, "hoard", pos, hoard)
		feed(D, (src and src.name or "Someone") .. " slew the " .. m.name .. "!")
	elseif math.random() < 0.5 then
		makeContainer(D, "body", pos, { Items.roll(D.def.lootBonus, 0.35, ilvlOf(D)) })
	end
end
function Ctx.onBotDied(b, src, items, pos)
	credit(src, 35)
	feed(b.D, (src and src.name or "The dungeon") .. " killed " .. b.name)
	local drop = {}
	for i = 1, math.min(12, #items) do
		drop[i] = items[i]
	end
	makeContainer(b.D, "body", pos, drop)
end
Mobs.init(Ctx)
Bots.init(Ctx)
-- the people who work in the hall take their places
task.spawn(Bots.spawnStaff, Lobby, LOBBY_FOLDER)

local function clearDungeon(old)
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
	Dungeons[old.def.id] = nil
	workspace:SetAttribute("Count_" .. old.def.id, 0)
end

local function populate(D, def, mult, bossMult)
	for _, c in ipairs(D.chestSpots) do
		makeContainer(D, "chest", c.pos, nil, c.rich)
	end
	for _, s in ipairs(D.mobSpots) do
		Mobs.spawn(D, s.type, s.pos, mult)
	end
	Mobs.spawn(D, def.boss, D.bossSpot, bossMult)
end

-- blue portals: escape with your loot. They open one by one as the raid goes on.
local function openBlue(D)
	local i = (D.blueOpened or 0) + 1
	local spot = D.portalSpots and D.portalSpots[i]
	if spot then
		D.blueOpened = i
		D.makePortal(spot[1], spot[2], "Extract", "Escape", World.BLUE)
		if i > 1 then
			feed(D, "A blue portal has opened somewhere. Hold E in it to escape!")
		end
	end
end

-- red portals: go deeper into the Depths (harder monsters, better loot)
function openRed(D, pos)
	if not D.depthsD or D.depthsD.folder.Parent == nil then
		return
	end
	local gx, gy = D.roomOf(pos)
	local p = D.makePortal(gx, gy, "Deeper", "Go deeper", World.RED)
	p:SetAttribute("Red", true)
	p.Position = Vector3.new(pos.X, p.Position.Y, pos.Z)
	feed(D, "A red portal has opened! It leads deeper, to the Depths.")
end

-- raids are split by level bracket so you only meet players near your level.
-- Each bracket has its own copy of each dungeon (and its Depths), built when someone enters.
local function getRaid(def, k)
	local key = def.id .. "_b" .. k
	local idx, endT = cycle(def)
	local D = Dungeons[key]
	if D and D.idx == idx and D.folder.Parent then
		return D
	end
	if D then
		if D.depthsD then
			clearDungeon(D.depthsD)
		end
		clearDungeon(D)
	end
	local B = Items.Brackets[k]
	local rdef = table.clone(def)
	rdef.id = key
	rdef.theme = def.id
	rdef.name = def.name .. (k > 1 and (" · " .. B.name) or "")
	rdef.origin = def.origin + Vector3.new((k - 1) * 900, 0, 0)
	rdef.lootBonus = def.lootBonus + B.loot
	rdef.index = def.index + k * 3
	D = World.buildDungeon(rdef, idx)
	D.mobs, D.bots, D.raidEnd, D.botSpawns, D.idx, D.bracket, D.raid, D.base = {}, {}, endT, 0, idx, k, true, def
	D.mult = { hp = B.hp, dm = B.dm }
	Dungeons[key] = D
	populate(D, rdef, D.mult, D.mult)
	openBlue(D)
	-- the Depths: a second, harder level of the same dungeon reached by red portals
	local ddef = table.clone(rdef)
	ddef.id = key .. "_depths"
	ddef.name = rdef.name .. " · Depths"
	ddef.origin = rdef.origin + Vector3.new(420, 0, 0)
	ddef.lootBonus = rdef.lootBonus + 14
	ddef.index = rdef.index + 20
	local DD = World.buildDungeon(ddef, idx)
	DD.mobs, DD.bots, DD.raidEnd, DD.botSpawns, DD.idx, DD.depths, DD.bracket, DD.base = {}, {}, endT, 0, idx, true, k, def
	DD.mult = { hp = B.hp * 1.5, dm = B.dm * 1.3 }
	Dungeons[ddef.id] = DD
	populate(DD, ddef, DD.mult, { hp = B.hp * 1.3, dm = B.dm * 1.2 })
	openBlue(DD)
	openBlue(DD)
	D.depthsD = DD
	return D
end

local function loadoutOf(p)
	local l = p.load[p.cls]
	if type(l) ~= "table" then
		l = Items.defaultLoadout(p.cls)
		p.load[p.cls] = l
	end
	-- only abilities learned on the hex board can sit in a slot
	local own = hexOf(p).own
	for i = 1, 3 do
		if l[i] == nil or (l[i] ~= "" and not own[l[i]]) then
			l[i] = ""
		end
	end
	return l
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
	local open = {}
	for _, party in ipairs(Parties) do
		if party ~= s.party and party.open and #party.members < Items.PARTY_MAX then
			table.insert(open, { leader = party.leader.Name, id = party.leader.UserId, size = #party.members })
		end
	end
	if party then
		party.open = s.party.open
	end
	local area
	local D = s.inRaid and s.dungeon and Dungeons[s.dungeon]
	if D then
		area = { name = D.def.name, theme = D.def.theme or D.def.id, story = D.story == true, trial = D.trial == true, sanctuary = D.sanctuary == true, depths = D.depths == true, floor = D.floor, endKey = D.base and ("End_" .. D.base.id) or nil }
	end
	if p.hexNew and not msg then
		p.hexNew = nil
		msg = "NEW: the Hex Spellbook. Abilities and boosts are now learned with points at the Mirror in the hall. You have " .. math.max(0, Items.hexPoints(p.level, p.cls, hexOf(p).own)) .. " points to spend."
	end
	local st = stats(plr)
	StateEvent:FireClient(plr, {
		level = p.level, xp = p.xp, xpNext = Items.xpFor(p.level), storyFloor = p.storyFloor or 1,
		cd = st.cd, rg = st.rg, sp = st.sp, wtModel = st.wt.model, wtScale = st.wt.scale or 1, area = area, openParties = open,
		crit = st.crit, cdr = st.cdr, ls = math.floor(st.ls * 100 + 0.5), mats = p.mats, runMats = s.mats or {},
		loadout = (s.hunter and s.inRaid) and Items.Hunters[s.hunter].abilities or loadoutOf(p), bracket = Items.bracketFor(p.level),
		hex = hexOf(p), points = Items.hexPoints(p.level, p.cls, hexOf(p).own), combos = p.combos or {}, tomes = p.tomes or {}, bodyArmor = st.bodyArmor,
		hunter = s.inRaid and s.hunter or nil, huntQueue = s.huntQueue, allowHunters = p.allowHunters ~= false,
		skins = p.skins, bossKills = p.bossKills or 0, huntKills = p.huntKills or 0, tut = p.tut or 0, quests = p.quests, ach = p.ach, parries = p.parries or 0, uniques = p.uniques or 0, questsDone = p.questsDone or 0, settings = p.settings,
		runShop = s.shopOpen and D and D.sanctuary or nil,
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
	if #party.members == 0 then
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
local function weaponOn(plr, st)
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
	local skin = Profiles[plr] and Items.WeaponSkinById[Profiles[plr].skins.weapon]
	Visuals.attach(Visuals.weapon(st.wt.model, st.weapon and Items.RarityColor[st.weapon.r] or nil, st.wt.scale or 1, skin), hand, att and att.CFrame or CFrame.new(0, -1, 0))
	-- helmet
	local oldHelm = ch:FindFirstChild("VB_Helmet")
	if oldHelm then
		oldHelm:Destroy()
	end
	local head = ch:FindFirstChild("Head")
	if st.helmet and head then
		local helm = Instance.new("Part")
		helm.Name = "VB_Helmet"
		helm.Size = head.Size * Vector3.new(1.15, 0.8, 1.15)
		helm.Color = Color3.fromRGB(140, 140, 150):Lerp(Items.RarityColor[st.helmet.r], 0.45)
		helm.Material = Enum.Material.Metal
		helm.CanCollide = false
		helm.CanQuery = false
		helm.Massless = true
		helm.CFrame = head.CFrame * CFrame.new(0, head.Size.Y * 0.25, 0)
		local w = Instance.new("WeldConstraint")
		w.Part0 = head
		w.Part1 = helm
		w.Parent = helm
		helm.Parent = ch
	end
end

local function enterOne(plr, D, spawnPos)
	local p, s = Profiles[plr], Session[plr]
	local hrp, hum = root(plr)
	if not (hrp and hum and hum.Health > 0) or s.inRaid then
		return false
	end
	s.blockSince = nil
	s.secondUsed, s.chain, s.chainT, s.dashAt, s.nextHit, s.nextSt, s.nextAll, s.nextEm = nil, 0, 0, 0, nil, nil, nil, nil
	Status.reset(plr)
	s.bag = {}
	local _, _, weapon = find(plr, p.eq.w)
	if not weapon then
		local w = give(p, Items.make("w", 1, p.cls, Items.WeaponName[p.cls]))
		w.p, w.v, w.n = 4, 1, "Rusty " .. Items.WeaponName[p.cls]
		table.insert(s.bag, w)
		p.eq.w = w.id
	end
	local st = stats(plr)
	hum.MaxHealth = st.hp
	hum.Health = st.hp
	hum.WalkSpeed = st.sp
	hrp.CFrame = CFrame.new(spawnPos + Vector3.new(math.random(-3, 3), 4, math.random(-3, 3)))
	local torch = Instance.new("PointLight")
	torch.Name = "Torch"
	torch.Range = 36
	torch.Brightness = 2
	torch.Color = Color3.fromRGB(255, 200, 140)
	torch.Parent = hrp
	weaponOn(plr, st)
	s.inRaid, s.dungeon, s.loot, s.lastSrc, s.enteredAt, s.raidKills = true, D.def.id, nil, nil, os.clock(), p.kills or 0
	s.extracting = false
	s.huntQueue = nil
	s.mats, s.buffs, s.shield, s.nextHit, s.cds = {}, {}, 0, nil, {}
	s.protectUntil = os.clock() + 8
	local ff = Instance.new("ForceField")
	ff.Visible = true
	ff.Parent = plr.Character
	Debris:AddItem(ff, 8)
	p.raid = D.story and 0 or 1
	Dirty[plr] = true
	sendState(plr)
	say(plr, D.trial and (D.def.name .. ": survive in the arena. A blue portal opens at each reward.") or D.story and (D.def.name .. ": beat the boss in the far corner to go deeper.") or (D.def.name .. ": loot, survive, and find a portal to extract. Other adventurers may attack you!"))
	return true
end

-- pick the edge room with the fewest monsters nearby, then clear anything right at the spawn
function safeSpawn(D)
	local best, bestScore
	for _, e in ipairs(D.edgeRooms) do
		local c = D.roomCenter(e[1], e[2])
		local score = 0
		for _, m in ipairs(D.mobs) do
			local d = (m.root.Position - c).Magnitude
			if d < 40 then
				score += m.boss and 100 or (40 - d)
			end
		end
		for _, a in ipairs(adventurers(D)) do
			if (a.root.Position - c).Magnitude < 40 then
				score += 30
			end
		end
		score += math.random() * 5
		if not bestScore or score < bestScore then
			best, bestScore = c, score
		end
	end
	for i = #D.mobs, 1, -1 do
		local m = D.mobs[i]
		if not m.boss and (m.root.Position - best).Magnitude < 28 then
			m.dead = true
			table.remove(D.mobs, i)
			m.model:Destroy()
		end
	end
	return best
end

local function enterDungeon(plr, id)
	local s, p = Session[plr], Profiles[plr]
	local def = Items.DungeonById[id]
	if not def or s.inRaid then
		return
	end
	-- the group's bracket is set by its highest-level member
	local k = 1
	for _, m in ipairs(s.party and s.party.members or { plr }) do
		if Profiles[m] then
			k = math.max(k, Items.bracketFor(Profiles[m].level))
		end
	end
	if s.party and s.party.leader ~= plr then
		say(plr, "Only your party leader can choose the dungeon.")
		return
	end
	local _, cycleEnd = cycle(def)
	if cycleEnd - now() < 90 then
		say(plr, def.name .. " is about to collapse. Try another dungeon or wait.")
		return
	end
	local D = getRaid(def, k)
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
			if (Profiles[m].level or 1) < (D.def.minLevel or 1) then
				say(plr, D.def.name .. " needs level " .. D.def.minLevel .. ". " .. (m == plr and "You are" or (m.Name .. " is")) .. " level " .. Profiles[m].level .. ".")
				return
			end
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
	local spawnPos = safeSpawn(D)
	for _, m in ipairs(going) do
		Profiles[m].gold -= D.def.fee
		enterOne(m, D, spawnPos)
		updateLeaderstats(m)
	end
end


---------------------------------------------------------------- story mode: The Descent
local storySlots = {}

local nextRun = 0

-- every 3rd floor is a Sanctuary: campfire, merchant, blue portal home, red portal onward
local function isSanctuary(floor)
	return floor % 3 == 0
end

local function buildStory(floor, runId, bracket, allowHunters)
	local slot = 1
	while storySlots[slot] do
		slot += 1
	end
	storySlots[slot] = true
	local theme = Items.Story.themes[((floor - 1) % #Items.Story.themes) + 1]
	local base = Items.DungeonById[theme]
	local def = table.clone(base)
	def.id = "story_" .. slot
	def.theme = theme
	def.origin = Vector3.new(-1400, 0, -1600 + slot * 260)
	def.lootBonus = math.min(32, math.floor(base.lootBonus / 2) + floor * 2)
	def.index = 10 + slot
	-- (the floor number lives on D.floor below; def.floor is the floor's colour and must stay a colour)
	local D
	if isSanctuary(floor) then
		def.name = "Sanctuary · Floor " .. floor
		D = World.buildSanctuary(def, def.origin)
	else
		def.name = "The Descent · Floor " .. floor
		D = World.buildDungeon(def, (os.time() % 100000) + floor, { gn = 4, story = true })
	end
	D.mobs, D.bots, D.raidEnd, D.botSpawns, D.slot, D.floor, D.runId = {}, {}, math.huge, 0, slot, floor, runId
	D.bracket = bracket or 1
	D.allowHunters = allowHunters ~= false
	local B = Items.Brackets[D.bracket]
	Dungeons[def.id] = D
	if not D.sanctuary then
		local mult = { hp = (1 + 0.18 * (floor - 1)) * B.hp, dm = (1 + 0.1 * (floor - 1)) * B.dm }
		for _, c in ipairs(D.chestSpots) do
			makeContainer(D, "chest", c.pos, nil, c.rich)
		end
		for _, sp in ipairs(D.mobSpots) do
			Mobs.spawn(D, sp.type, sp.pos, mult)
		end
		Mobs.spawn(D, base.boss, D.bossSpot, { hp = (0.3 + 0.07 * floor) * B.hp, dm = (0.7 + 0.06 * floor) * B.dm })
	end
	D.initialMobs = #D.mobs
	D.builtAt = os.clock()
	return D
end

local function storySpawn(D)
	return D.spawnPos or D.roomCenter(0, 0)
end

local function destroyStory(D)
	for part, c in pairs(Containers) do
		if c.D == D then
			Containers[part] = nil
		end
	end
	for _, m in ipairs(D.mobs) do
		m.dead = true
	end
	D.folder:Destroy()
	Dungeons[D.def.id] = nil
	storySlots[D.slot] = nil
end

local function storyIntro(plr, D)
	if D.sanctuary then
		ResultEvent:FireClient(plr, { good = true, title = "SANCTUARY", lines = {
			"Floor " .. D.floor .. ". A safe place. The campfire has healed you.",
			"Trade with the Wandering Merchant: potions, healing and gear crates.",
			"BLUE portal: extract and keep your loot (ends the run).  RED portal: keep going deeper.",
			"Checkpoint saved: next time you can start from floor " .. (D.floor + 1) .. ".",
		} })
		return
	end
	local lore = Items.Story.lore[math.min(D.floor, #Items.Story.lore)]
	ResultEvent:FireClient(plr, { good = true, title = "FLOOR " .. D.floor, lines = {
		lore,
		"Defeat the boss in the far corner. A red portal will open to go deeper.",
		"You can only extract at a Sanctuary (every 3rd floor). Monsters get a bit stronger every floor.",
	} })
end

local function startStory(plr, floor)
	local s, p = Session[plr], Profiles[plr]
	if s.inRaid then
		return
	end
	if s.party and s.party.leader ~= plr then
		say(plr, "Only your party leader can start the campaign.")
		return
	end
	floor = math.floor(tonumber(floor) or 1)
	if floor ~= 1 then
		floor = math.max(1, p.storyFloor or 1)
	end
	nextRun += 1
	local group = s.party and s.party.members or { plr }
	local D = buildStory(floor, nextRun, Items.bracketFor(p.level), p.allowHunters ~= false)
	local any = false
	for _, m in ipairs(group) do
		local ms = Session[m]
		local _, hum = root(m)
		if ms and not ms.inRaid and hum and hum.Health > 0 then
			if enterOne(m, D, storySpawn(D)) then
				any = true
				ms.runWait = nil
				storyIntro(m, D)
			end
		end
	end
	if not any then
		destroyStory(D)
	end
end

local function descend(D)
	local members = {}
	for plr, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id then
			if s.hunter then
				Ctx.endHunt(plr, "Your prey escaped deeper. The hunt is over.")
			else
				table.insert(members, plr)
			end
		end
	end
	for _, plr in ipairs(members) do
		quest(plr, "floor")
	end
	local nextD = buildStory(D.floor + 1, D.runId, D.bracket, D.allowHunters)
	local spawnPos = storySpawn(nextD)
	for _, plr in ipairs(members) do
		local s, p = Session[plr], Profiles[plr]
		local hrp, hum = root(plr)
		s.dungeon = nextD.def.id
		s.loot, s.shopOpen = nil, false
		s.protectUntil = os.clock() + 5
		if hrp then
			hrp.CFrame = CFrame.new(spawnPos + Vector3.new(math.random(-4, 4), 4, math.random(-4, 4)))
		end
		if nextD.sanctuary and hum then
			hum.Health = hum.MaxHealth
			p.storyFloor = math.max(p.storyFloor or 1, nextD.floor + 1)
		end
		if not D.sanctuary then
			addXP(plr, 60 + 20 * D.floor)
		end
		Dirty[plr] = true
		sendState(plr)
		storyIntro(plr, nextD)
	end
	-- teammates who fell rejoin on the next floor
	for plr, s in pairs(Session) do
		local _, hum = root(plr)
		if s.runWait == D.runId and not s.inRaid and hum and hum.Health > 0 then
			s.runWait = nil
			if enterOne(plr, nextD, spawnPos) then
				say(plr, "You rejoined your team on floor " .. nextD.floor .. "!")
				storyIntro(plr, nextD)
			end
		end
	end
	destroyStory(D)
end

function Ctx.storyBossDown(D, pos)
	local stairs = D.makePortal(D.GN - 1, D.GN - 1, "Descend", "Go deeper", World.RED)
	stairs.Position = Vector3.new(pos.X + 6, stairs.Position.Y, pos.Z)
	feed(D, "A red portal opened! Go deeper to floor " .. (D.floor + 1) .. (isSanctuary(D.floor + 1) and " (a Sanctuary)" or ""))
end

local function toLobby(plr)
	task.defer(function()
		if plr.Parent then
			plr:LoadCharacter()
		end
	end)
end

---------------------------------------------------------------- trials: arena loot modes (Survival Waves, Boss Rush)
local BOSS_ORDER = { "Lich King", "Cave Troll", "Ash Lord" }
local THEMES = { "crypt", "caves", "inferno" }

local function trialPlayers(D)
	local list = {}
	for plr, s in pairs(Session) do
		if s.inRaid and s.dungeon == D.def.id and not s.hunter then
			table.insert(list, plr)
		end
	end
	return list
end

local function trialAnnounce(D, title, lines)
	for _, plr in ipairs(trialPlayers(D)) do
		ResultEvent:FireClient(plr, { good = true, title = title, lines = lines })
		sendState(plr)
	end
end

local function trialLoop(D)
	task.wait(6)
	local B = Items.Brackets[D.bracket or 1]
	while D.folder.Parent do
		if #D.mobs == 0 and not D.waiting then
			if D.wave > 0 and D.rewardedWave ~= D.wave then
				D.rewardedWave = D.wave
				-- wave cleared: XP for everyone, and every 5 waves (or every boss) a reward and a way out
				for _, plr in ipairs(trialPlayers(D)) do
					addXP(plr, 30 + 10 * D.wave)
				end
				local rewardWave = D.mode == "bossrush" or D.wave % 5 == 0
				if rewardWave then
					if D.mode == "waves" then
						makeContainer(D, "chest", D.center + Vector3.new(math.random(-6, 6), 0, math.random(-6, 6)), nil, 10 + D.wave * 2)
						makeContainer(D, "chest", D.center + Vector3.new(math.random(-6, 6), 0, math.random(-6, 6)), nil, 10 + D.wave * 2)
					end
					D.waiting = true
					local portal = D.makePortal(0, 0, "Extract", "Escape with your loot", World.BLUE, D.center + Vector3.new(0, 0, -30))
					feed(D, "Reward! A blue portal is open for 25 seconds. Escape now, or keep fighting for more.")
					task.delay(25, function()
						if portal.Parent then
							portal:Destroy()
						end
						D.waiting = false
					end)
				end
			end
			if not D.waiting then
				D.wave += 1
				local w = D.wave
				D.def.name = Items.Trials[D.mode].name .. " · " .. (D.mode == "bossrush" and "Boss " or "Wave ") .. w
				if D.mode == "bossrush" then
					local boss = BOSS_ORDER[((w - 1) % 3) + 1]
					Mobs.spawn(D, boss, D.gates[math.random(1, #D.gates)], { hp = B.hp * (0.45 + 0.15 * (w - 1)), dm = B.dm * (0.8 + 0.08 * w) })
					trialAnnounce(D, "BOSS " .. w, { boss .. " enters the arena!" })
				else
					local theme = Items.DungeonById[THEMES[(math.floor((w - 1) / 5) % 3) + 1]]
					local count = 3 + w + #trialPlayers(D)
					local mult = { hp = B.hp * (1 + 0.12 * (w - 1)), dm = B.dm * (1 + 0.06 * (w - 1)) }
					for k = 1, count do
						task.delay(k * 0.4, function()
							if D.folder.Parent then
								local g = D.gates[math.random(1, #D.gates)]
								Mobs.spawn(D, theme.enemies[math.random(1, #theme.enemies)], g + Vector3.new(math.random(-5, 5), 0, math.random(-5, 5)), mult)
							end
						end)
					end
					if w % 5 == 0 then
						Mobs.spawn(D, theme.boss, D.gates[1], { hp = B.hp * (0.3 + 0.05 * w), dm = B.dm * (0.7 + 0.04 * w) })
					end
					feed(D, "Wave " .. w .. ": " .. count .. " monsters" .. (w % 5 == 0 and " and a boss!" or ""))
					task.wait(count * 0.4 + 1)
					for _, plr in ipairs(trialPlayers(D)) do
						sendState(plr)
					end
				end
			end
		end
		task.wait(1)
	end
end

local function startTrial(plr, mode)
	local s, p = Session[plr], Profiles[plr]
	if s.inRaid or not Items.Trials[mode] then
		return
	end
	if s.party and s.party.leader ~= plr then
		say(plr, "Only your party leader can start a Trial.")
		return
	end
	local slot = 1
	while storySlots[slot] do
		slot += 1
	end
	storySlots[slot] = true
	local def = table.clone(Items.DungeonById.crypt)
	def.id = "story_" .. slot
	def.theme = "crypt"
	def.name = Items.Trials[mode].name
	def.origin = Vector3.new(-2300, 0, -1600 + slot * 260)
	def.lootBonus = 6
	def.index = 40 + slot
	local D = World.buildArena(def, def.origin)
	nextRun += 1
	D.mobs, D.bots, D.raidEnd, D.botSpawns, D.slot, D.floor, D.runId = {}, {}, math.huge, 0, slot, 1, nextRun
	D.trial, D.mode, D.wave, D.bracket, D.allowHunters, D.initialMobs, D.builtAt = true, mode, 0, Items.bracketFor(p.level), false, 0, os.clock()
	Dungeons[def.id] = D
	local any = false
	for _, m in ipairs(s.party and s.party.members or { plr }) do
		local ms = Session[m]
		local _, hum = root(m)
		if ms and not ms.inRaid and hum and hum.Health > 0 then
			if enterOne(m, D, D.spawnPos) then
				any = true
				ResultEvent:FireClient(m, { good = true, title = string.upper(Items.Trials[mode].name), lines = { Items.Trials[mode].info, "No PvP. If you fall you keep your gear, but lose your backpack." } })
			end
		end
	end
	if any then
		task.spawn(trialLoop, D)
	else
		destroyStory(D)
	end
end

---------------------------------------------------------------- hunters: invade campaign runs
-- Doppelganger disguise: look like a skeleton until you attack
function Ctx.undisguise(plr)
	local s = Session[plr]
	if not (s and s.disguised) then
		return
	end
	local d = s.disguised
	s.disguised = nil
	for part, props in pairs(d.parts) do
		if part.Parent then
			part.Color, part.Transparency = props[1], props[2]
		end
	end
	for _, x in ipairs(d.extra) do
		x:Destroy()
	end
	local _, hum = root(plr)
	if hum then
		hum.DisplayName = plr.DisplayName
		hum.NameDisplayDistance = 100
	end
end

local function disguise(plr, dur)
	local s = Session[plr]
	local ch = plr.Character
	local _, hum = root(plr)
	if not (s and ch and hum) or s.disguised then
		return
	end
	local d = { parts = {}, extra = {} }
	local bone = Items.Enemies["Skeleton"].color
	for _, part in ipairs(ch:GetDescendants()) do
		if part:IsA("BasePart") and part.Name ~= "HumanoidRootPart" then
			d.parts[part] = { part.Color, part.Transparency }
			if part.Parent:IsA("Accessory") or part.Parent.Name == "Weapon" or part:FindFirstAncestor("VB_Outfit") then
				part.Transparency = 1
			else
				part.Color = bone
			end
		end
	end
	local head = ch:FindFirstChild("Head")
	if head then
		for _, x in ipairs({ -0.25, 0.25 }) do
			local eye = Instance.new("Part")
			eye.Size = Vector3.new(0.22, 0.22, 0.05)
			eye.Color = Color3.fromRGB(255, 60, 40)
			eye.Material = Enum.Material.Neon
			eye.CanCollide = false
			eye.CanQuery = false
			eye.Massless = true
			eye.CFrame = head.CFrame * CFrame.new(x, 0.1, -head.Size.Z / 2 - 0.03)
			local w = Instance.new("WeldConstraint")
			w.Part0 = head
			w.Part1 = eye
			w.Parent = eye
			eye.Parent = ch
			table.insert(d.extra, eye)
		end
	end
	hum.DisplayName = "Skeleton"
	hum.NameDisplayDistance = 35
	s.disguised = d
	task.delay(dur, function()
		if Session[plr] and Session[plr].disguised == d then
			Ctx.undisguise(plr)
		end
	end)
end

function Ctx.endHunt(plr, why, died)
	local s, p = Session[plr], Profiles[plr]
	if not (s and s.hunter) then
		return
	end
	Ctx.undisguise(plr)
	local kills = s.huntKills or 0
	-- hunters keep the materials they earned (unless they died)
	if not died then
		for k, n in pairs(s.mats or {}) do
			p.mats[k] = (p.mats[k] or 0) + n
		end
	end
	s.hunter, s.huntKills, s.hunterScale = nil, 0, nil
	s.inRaid, s.dungeon, s.loot, s.bag, s.mats, s.buffs = false, nil, nil, {}, {}, {}
	s.skipDeath = true
	if kills > 0 then
		addXP(plr, 80 * kills)
	end
	Dirty[plr] = true
	if not died then
		toLobby(plr)
	end
	ResultEvent:FireClient(plr, { good = kills > 0, title = "HUNT OVER", lines = { why, "Players hunted: " .. kills } })
	sendState(plr)
end

local function spawnHunter(plr, D, pos)
	local s = Session[plr]
	local hrp, hum = root(plr)
	if not (hrp and hum and hum.Health > 0) then
		return false
	end
	local B = Items.Brackets[D.bracket or 1]
	local f = D.floor or 1
	s.hunter = s.huntQueue
	s.huntQueue = nil
	s.hunterScale = { hp = B.hp * (1 + 0.12 * (f - 1)), dm = B.dm * (1 + 0.06 * (f - 1)) }
	s.inRaid, s.dungeon, s.loot, s.bag, s.mats, s.buffs, s.shield, s.cds, s.huntKills = true, D.def.id, nil, {}, {}, {}, 0, {}, 0
	s.extracting = false
	s.protectUntil = os.clock() + 4
	local st = stats(plr)
	hum.MaxHealth = st.hp
	hum.Health = st.hp
	hum.WalkSpeed = st.sp
	hrp.CFrame = CFrame.new(pos + Vector3.new(0, 4, 0))
	weaponOn(plr, st)
	local glow = Instance.new("PointLight")
	glow.Color = Color3.fromRGB(255, 60, 60)
	glow.Range = 14
	glow.Brightness = 1.5
	glow.Parent = hrp
	sendState(plr)
	ResultEvent:FireClient(plr, { good = true, title = "THE HUNT BEGINS", lines = {
		"You invaded " .. D.def.name .. " as a " .. s.hunter .. ".",
		"Monsters ignore you. Hunt down the players, but they can fight back and kill you.",
		"The hunt ends if you die or your prey goes deeper.",
	} })
	feed(D, "⚠ A " .. s.hunter .. " hunter has invaded your run!")
	for other, os2 in pairs(Session) do
		if os2.inRaid and os2.dungeon == D.def.id and not os2.hunter then
			ResultEvent:FireClient(other, { good = false, title = "INVADED!", lines = { "A " .. s.hunter .. " hunter has broken into your run.", "Stay together. Kill it for a gold reward." } })
		end
	end
	return true
end

-- find a campaign run with few monsters left near a quiet room, and fewer hunters than players
local function tryMatchHunters()
	for plr, s in pairs(Session) do
		local _, hum = root(plr)
		if s.huntQueue and not s.inRaid and not s.party and hum and hum.Health > 0 then
			local best, bestPos
			for _, D in pairs(Dungeons) do
				if D.story and not D.sanctuary and D.allowHunters and D.initialMobs and not D.descending then
					local players = realCount(D)
					local fewMobs = #D.mobs <= math.ceil(D.initialMobs * 0.65)
					local settled = os.clock() - (D.builtAt or 0) > 25
					if players > 0 and hunterCount(D) < players and fewMobs and settled then
						-- the quietest room: no monsters nearby, far from the players
						local adv = adventurers(D)
						local pickPos, pickScore
						for gx = 0, D.GN - 1 do
							for gy = 0, D.GN - 1 do
								local c = D.roomCenter(gx, gy)
								local mobsNear, nearest = 0, math.huge
								for _, m in ipairs(D.mobs) do
									if (m.root.Position - c).Magnitude < 35 then
										mobsNear += 1
									end
								end
								for _, a in ipairs(adv) do
									nearest = math.min(nearest, (a.root.Position - c).Magnitude)
								end
								if mobsNear == 0 and nearest > 45 and (not pickScore or nearest > pickScore) then
									pickPos, pickScore = c, nearest
								end
							end
						end
						if pickPos then
							best, bestPos = D, pickPos
							break
						end
					end
				end
			end
			if best then
				spawnHunter(plr, best, bestPos)
			end
		end
	end
end

local function extract(plr)
	local p, s = Profiles[plr], Session[plr]
	if not s.inRaid then
		return
	end
	s.extracting, s.shopOpen, s.runWait = false, false, nil
	quest(plr, "extract")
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
	addXP(plr, 40 + value / 10)
	local matCount = 0
	for k, n in pairs(s.mats or {}) do
		p.mats[k] = (p.mats[k] or 0) + n
		matCount += n
	end
	s.mats = {}
	s.bag, s.inRaid, s.loot, s.dungeon = {}, false, nil, nil
	p.raid = 0
	p.extracts = (p.extracts or 0) + 1
	Dirty[plr] = true
	s.skipDeath = true
	updateLeaderstats(plr)
	toLobby(plr)
	table.insert(lines, 1, "Loot value: " .. value .. " gold   ·   Kills: " .. kills .. (matCount > 0 and ("   ·   Materials: " .. matCount) or ""))
	if sold > 0 then
		table.insert(lines, 2, "Stash full: auto-sold " .. sold .. " items.")
	end
	ResultEvent:FireClient(plr, { good = true, title = "EXTRACTED", lines = lines })
	sendState(plr)
end

-- the extraction cutscene: everyone in your party standing near the portal leaves together
local function beginExtract(plr, portal)
	local s = Session[plr]
	if not s or s.extracting or not s.inRaid then
		return
	end
	local group = { plr }
	if s.party then
		for _, m in ipairs(s.party.members) do
			local ms = Session[m]
			local hrp = root(m)
			if m ~= plr and ms and ms.inRaid and not ms.extracting and ms.dungeon == s.dungeon and hrp and (hrp.Position - portal.Position).Magnitude < 22 then
				table.insert(group, m)
			end
		end
	end
	local names = {}
	for _, m in ipairs(group) do
		table.insert(names, m.Name)
	end
	for _, m in ipairs(group) do
		local ms = Session[m]
		ms.extracting = true
		ms.protectUntil = os.clock() + 10
		local hrp = root(m)
		if hrp then
			hrp.Anchored = true
			local goal = CFrame.new(portal.Position + Vector3.new(math.random(-2, 2), 3, 0))
			TweenService:Create(hrp, TweenInfo.new(2.6, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { CFrame = goal }):Play()
			local sp = Instance.new("Sparkles")
			sp.SparkleColor = portal.Color
			sp.Parent = hrp
		end
		ExtractFx:FireClient(m, portal.Position, names, portal.Color)
	end
	task.delay(3.3, function()
		for _, m in ipairs(group) do
			local ms = Session[m]
			if m.Parent and ms and ms.inRaid then
				extract(m)
			elseif m.Parent then
				if ms then
					ms.extracting = false
				end
				local hrp = root(m)
				if hrp then
					hrp.Anchored = false
				end
			end
		end
	end)
end

function die(plr, why)
	if Session[plr] then
		Session[plr].blockSince = nil
		Status.reset(plr)
	end
	local p, s = Profiles[plr], Session[plr]
	if not (s and s.inRaid) then
		return
	end
	s.mats, s.buffs, s.shield = {}, {}, 0
	local D = Dungeons[s.dungeon]
	if s.lastSrc and s.lastSrc.kind == "player" and s.lastSrc.plr ~= plr then
		credit(s.lastSrc, 50)
		local ks = Session[s.lastSrc.plr]
		if ks and ks.hunter and Profiles[s.lastSrc.plr] and D then
			local gold = 80 + 15 * (D.floor or 1)
			Profiles[s.lastSrc.plr].gold += gold
			ks.huntKills = (ks.huntKills or 0) + 1
			Profiles[s.lastSrc.plr].huntKills = (Profiles[s.lastSrc.plr].huntKills or 0) + 1
			addMats(s.lastSrc.plr, { essence = 1, crystal = math.random() < 0.3 and 1 or 0 })
			say(s.lastSrc.plr, "You hunted down " .. plr.Name .. "! +" .. gold .. " gold")
		elseif s.hunter and Profiles[s.lastSrc.plr] then
			Profiles[s.lastSrc.plr].gold += 100
			say(s.lastSrc.plr, "You killed the hunter " .. plr.Name .. "! +100 gold")
		end
	end
	if s.hunter then
		feed(D or { def = { id = "" } }, "The hunter " .. plr.Name .. " has been slain!")
		Ctx.endHunt(plr, "You were slain while hunting.", true)
		return
	end
	if D and D.story then
		-- campaign is relaxed: keep equipped gear, only the backpack is lost
		local n = #s.bag
		local teamAlive = false
		for other, os2 in pairs(Session) do
			if other ~= plr and os2.inRaid and os2.dungeon == D.def.id and not os2.hunter then
				teamAlive = true
			end
		end
		s.runWait = (teamAlive and not D.trial) and D.runId or nil
		s.bag, s.inRaid, s.loot, s.dungeon, s.shopOpen = {}, false, nil, nil, false
		p.raid = 0
		p.deaths = (p.deaths or 0) + 1
		Dirty[plr] = true
		feed(D, why)
		ResultEvent:FireClient(plr, { good = false, title = "YOU FELL", lines = {
			D.trial and ("You fell in the " .. Items.Trials[D.mode].name .. " (wave " .. (D.wave or 1) .. ").") or ("Floor " .. D.floor .. " of The Descent."),
			"Your equipped gear is safe. Your backpack (" .. n .. " items) was lost.",
			D.trial and "Your loot from earlier rewards is safe once someone extracts it. Try again any time!" or teamAlive and "Your team fights on. You'll rejoin them automatically when they reach the next floor!" or ("Run over. Start again from floor 1 or your checkpoint (floor " .. p.storyFloor .. ")."),
		} })
		sendState(plr)
		return
	end
	local lost = {}
	for _, it in ipairs(s.bag) do
		table.insert(lost, it)
	end
	for _, slot in ipairs(Items.Slots) do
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
	local isHunter = Session[plr] and Session[plr].hunter
	if not isHunter then
		for _, m in ipairs(D.mobs) do
			if not m.dead then
				table.insert(list, m)
			end
		end
	end
	for _, a in ipairs(adventurers(D, true)) do
		if a.kind == "bot" or (a.kind == "player" and not samePartyOrSelf(plr, a.plr)) then
			table.insert(list, a)
		end
	end
	return list
end

local function rollDamage(base, critPct)
	local crit = math.random() * 100 < (critPct or 10)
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

-- what a player's shot looks like: Rangers loose arrows, Wizards and Warlocks throw bolts of magic, Hunters fire tracers
local function shotFx(plr, from, to)
	local p, s = Profiles[plr], Session[plr]
	if s and s.hunter and s.inRaid then
		bolt(from, to, Color3.fromRGB(255, 230, 150), 0.12)
	elseif p.cls == "Wizard" then
		bolt(from, to, Color3.fromRGB(150, 110, 255), 0.5)
	elseif p.cls == "Warlock" then
		bolt(from, to, Color3.fromRGB(200, 60, 90), 0.45)
	else
		arrowFx(from, to, 320, workspace)
	end
end

-- one shot or swing. mult = damage multiplier. o is set when an ability fires the shot: { ability = true, st = effects, em, nm, mark }
-- Plain attacks build combos: the third hit in a row is a Finisher, a hit straight out of a roll or dash is a Dash Strike,
-- the first hit on a stunned enemy is a Crush.
local function strike(plr, dir, mult, o)
	local p, s = Profiles[plr], Session[plr]
	local c = (s.hunter and s.inRaid) and Items.Hunters[s.hunter] or Classes[p.cls]
	if s.disguised and Ctx.undisguise then
		Ctx.undisguise(plr)
	end
	local ch = plr.Character
	local head = ch and ch:FindFirstChild("Head")
	if not head then
		return
	end
	o = o or {}
	local origin = head.Position
	local st = stats(plr)
	local px = st.px or NO_PX
	local srcInfo = { kind = "player", plr = plr, name = plr.Name }
	local bonus, nextSt, nextAll, nextEm
	if s.nextHit and s.inRaid then
		bonus, nextSt, nextAll, nextEm = s.nextHit, s.nextSt, s.nextAll, s.nextEm
		s.nextHit, s.nextSt, s.nextAll, s.nextEm = nil, nil, nil, nil
	end

	if not s.inRaid then
		-- lobby: only the training dummy can be hit
		local dummy = Lobby.dummy
		local off = dummy.Position - origin
		local ok
		if c.melee then
			ok = off.Magnitude < st.rg + 3 and off.Unit:Dot(dir) > 0.5
		else
			rayParams.FilterDescendantsInstances = { ch }
			local res = workspace:Raycast(origin, dir * st.rg, rayParams)
			ok = res and res.Instance:IsDescendantOf(LOBBY_FOLDER) and (res.Position - dummy.Position).Magnitude < 5
			shotFx(plr, origin + Vector3.new(0, -0.6, 0), res and res.Position or origin + dir * st.rg)
		end
		if ok then
			local dmg, crit = rollDamage(st.dm * mult * (bonus or 1), st.crit)
			HitEvent:FireClient(plr, dummy.Position + Vector3.new(0, 4, 0), dmg, crit)
		end
		return
	end

	local D = Dungeons[s.dungeon]
	if not D then
		return
	end
	revealRogue(plr)
	local now = os.clock()
	local basic = not o.ability
	local chainN, fin, ds = 1, false, false
	local cmult = 1
	if basic then
		chainN = (now - (s.chainT or 0) < st.cd + 0.8) and (s.chain or 0) + 1 or 1
		fin = chainN >= 3
		ds = now - (s.dashAt or 0) < 0.95
		cmult = (fin and 1.7 or 1) * (ds and (1.5 + (px.moment or 0)) or 1)
	end
	local _, myHum = root(plr)
	if px.grit and myHum and myHum.Health < myHum.MaxHealth * 0.4 then
		cmult *= 1 + px.grit
	end
	local list = targetsFor(plr, D)
	local hitAny = false
	local function land(t)
		local m = mult * cmult
		local full = not hitAny or nextAll -- the big-hit bonus lands on the first enemy only, unless it is the Group version
		if bonus and full then
			m *= bonus
			if nextEm then
				m *= Status.big(t) and 1.5 or 0.9
			end
		end
		if o.em then
			m *= Status.big(t) and o.em or (o.nm or 1)
		end
		if px.exec and t.hum.Health < t.hum.MaxHealth * 0.3 then
			m *= 1 + px.exec
		end
		local tfx = Status.fx(t)
		if tfx and not tfx.crushed and Status.stunned(t) then
			tfx.crushed = true
			m *= 1.5
			Status.combo(plr, "crush")
		end
		local dmg, crit = rollDamage(st.dm * m, st.crit)
		local dealt = damage(t, dmg, srcInfo, crit)
		if dealt > 0 then
			-- effects riding on this hit: from the ability, the big-hit buff, and your boosts
			local on = {}
			for _, src in ipairs({ o.st or false, (bonus and full and nextSt) or false }) do
				if src then
					on.burn = math.max(on.burn or 0, src.burn or 0)
					on.pois = math.max(on.pois or 0, src.pois or 0)
					on.slow = math.max(on.slow or 0, src.slow or 0)
					on.stun = math.max(on.stun or 0, src.stun or 0)
					on.shock = on.shock or src.shock
				end
			end
			if st.ign then
				on.burn = math.max(on.burn or 0, 0.85)
			end
			if st.ven then
				on.pois = math.max(on.pois or 0, 0.9)
			end
			if fin and px.concuss then
				on.stun = math.max(on.stun or 0, 1)
			end
			if px.static then
				on.shock = true
				for _, other in ipairs(list) do
					if other.root ~= t.root and other.hum.Health > 0 and (other.root.Position - t.root.Position).Magnitude <= 18 then
						bolt(t.root.Position, other.root.Position, Color3.fromRGB(120, 200, 255), 0.3)
						rawDamage(other, dealt * 0.5, srcInfo)
						Status.apply(other, { shock = true }, srcInfo, st.dm)
						break
					end
				end
			end
			Status.apply(t, on, srcInfo, st.dm)
			if (o.mark or (bonus and full and nextEm)) and Status.big(t) then
				XrayEvent:FireClient(plr, 5)
			end
			hitAny = true
		end
	end
	if c.melee then
		local cosCone = math.cos(fin and 1.0 or 0.7)
		local flatDir = Vector3.new(dir.X, 0, dir.Z)
		flatDir = flatDir.Magnitude > 0.01 and flatDir.Unit or Vector3.new(0, 0, -1)
		for _, t in ipairs(list) do
			local off = t.root.Position - origin
			local flat = Vector3.new(off.X, 0, off.Z)
			local reach = st.rg + (t.boss and 4 or 1.5) + (fin and 1.5 or 0)
			if off.Magnitude <= reach and (flat.Magnitude < 3 or flat.Unit:Dot(flatDir) > cosCone) and lineClear(origin, t.root.Position, { ch, t.model }) then
				land(t)
			end
		end
	else
		rayParams.FilterDescendantsInstances = { ch }
		local res = workspace:Raycast(origin, dir * st.rg, rayParams)
		local hitPos = res and res.Position or (origin + dir * st.rg)
		shotFx(plr, origin + Vector3.new(0, -0.6, 0), hitPos)
		if res then
			local model = res.Instance:FindFirstAncestorOfClass("Model")
			while model and model.Parent and model.Parent ~= workspace and model.Parent:IsA("Model") do
				model = model.Parent -- weapon models sit inside characters
			end
			local t = model and targetByModel(list, model)
			if t then
				land(t)
			end
		end
	end
	if bonus and not hitAny then
		-- a big hit that missed is not wasted: it stays ready
		s.nextHit, s.nextSt, s.nextAll, s.nextEm = bonus, nextSt, nextAll, nextEm
	end
	if basic and hitAny then
		s.chain, s.chainT = fin and 0 or chainN, now
		if fin then
			Status.combo(plr, "finisher")
		end
		if ds then
			s.dashAt = 0
			Status.combo(plr, "dashstrike")
		end
	end
end

AttackEvent.OnServerEvent:Connect(function(plr, dir)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s) or typeof(dir) ~= "Vector3" or dir.Magnitude < 0.5 then
		return
	end
	local t = os.clock()
	if lastAttack[plr] and t - lastAttack[plr] < stats(plr).cd * 0.95 then
		return
	end
	if s.blockSince and t - s.blockSince < 0.5 then
		return
	end
	if (s.stunUntil or 0) > t then
		return -- stunned
	end
	lastAttack[plr] = t
	local _, hum = root(plr)
	if not (hum and hum.Health > 0) then
		return
	end
	strike(plr, dir.Unit, 1)
end)

local function allies(plr, radius)
	local s = Session[plr]
	local hrp = root(plr)
	local list = { plr }
	if s.party and hrp then
		for _, m in ipairs(s.party.members) do
			local ms = Session[m]
			local mh = root(m)
			if m ~= plr and ms and ms.inRaid and ms.dungeon == s.dungeon and mh and (mh.Position - hrp.Position).Magnitude <= radius then
				table.insert(list, m)
			end
		end
	end
	return list
end

AbilitiesMod.init({
	Items = Items, Session = Session, Profiles = Profiles, Dungeons = Dungeons, stats = stats, root = root,
	targetsFor = targetsFor, damage = damage, rollDamage = rollDamage, strike = strike, allies = allies,
	Status = Status, lineClear = lineClear, bolt = bolt,
	xray = function(plr, dur)
		XrayEvent:FireClient(plr, dur)
	end,
	disguise = disguise,
})

Status.init({
	Items = Items, Session = Session, Profiles = Profiles, Dungeons = Dungeons, stats = stats, passives = passives,
	targetsFor = targetsFor, raw = rawDamage, bolt = bolt, addXP = addXP,
	combat = function(plr, kind, what)
		CombatEvent:FireClient(plr, kind, what)
	end,
	msg = function(plr, text)
		MsgEvent:FireClient(plr, text)
	end,
	dirty = function(plr)
		Dirty[plr] = true
	end,
})
RunService.Heartbeat:Connect(Status.step)

AbilityEvent.OnServerEvent:Connect(function(plr, slot, dir)
	local p, s = Profiles[plr], Session[plr]
	if not (p and s and s.inRaid) or type(slot) ~= "number" or typeof(dir) ~= "Vector3" or dir.Magnitude < 0.5 then
		return
	end
	slot = math.floor(slot)
	local ab
	if s.hunter then
		if slot < 1 or slot > 3 then
			return
		end
		ab = Items.Abilities[Items.Hunters[s.hunter].abilities[slot]]
	else
		if slot < 1 or slot > 3 or p.level < Items.SLOT_LEVELS[slot] then
			return
		end
		ab = Items.Abilities[loadoutOf(p)[slot] or ""]
		local h = hexOf(p)
		if not ab or ab.cls ~= p.cls or not h.own[ab.id] or s.extracting then
			return
		end
		ab = Items.tune(ab, h.va[ab.id] or "s") -- the Solo, Group or Hunt version this player picked
	end
	if not ab then
		return
	end
	local t = os.clock()
	s.cds = s.cds or {}
	if (s.cds[ab.id] or 0) > t or (s.stunUntil or 0) > t then
		return
	end
	local _, hum = root(plr)
	if not (hum and hum.Health > 0) then
		return
	end
	local cd = ab.cd * (ab.cdm or 1) * (1 - stats(plr).cdr / 100)
	s.cds[ab.id] = t + cd
	AbilityEvent:FireClient(plr, slot, cd)
	if ab.kind ~= "invis" and ab.kind ~= "heal_self" and ab.kind ~= "shield" then
		revealRogue(plr)
	end
	if AbilitiesMod.use(plr, ab, dir.Unit) == false then
		-- nothing to aim at: give the ability straight back
		s.cds[ab.id] = t + 1
		AbilityEvent:FireClient(plr, slot, 1)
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
	if s.hunter and s.inRaid then
		return
	end
	if Items.Stations[pp.Name] then
		-- the menus themselves open on the player's screen; here the person who runs the place greets them
		if not s.inRaid then
			Bots.greet(pp.Name, plr)
		end
	elseif pp.Name == "Gate" then
		enterDungeon(plr, pp:GetAttribute("Dungeon"))
	elseif pp.Name == "Extract" and s.inRaid and near(plr, obj, 14) then
		beginExtract(plr, obj)
	elseif pp.Name == "Deeper" and s.inRaid and near(plr, obj, 14) then
		local D = Dungeons[s.dungeon]
		local target = D and D.depthsD
		if target and target.folder.Parent then
			local group = { plr }
			if s.party then
				for _, m in ipairs(s.party.members) do
					local hrp = root(m)
					if m ~= plr and Session[m] and Session[m].inRaid and Session[m].dungeon == s.dungeon and hrp and (hrp.Position - obj.Position).Magnitude < 22 then
						table.insert(group, m)
					end
				end
			end
			local spawnPos = safeSpawn(target)
			for _, m in ipairs(group) do
				local ms = Session[m]
				local hrp = root(m)
				ms.dungeon = target.def.id
				ms.loot = nil
				ms.protectUntil = os.clock() + 6
				if hrp then
					hrp.CFrame = CFrame.new(spawnPos + Vector3.new(math.random(-3, 3), 4, math.random(-3, 3)))
				end
				addXP(m, 25)
				sendState(m)
				ResultEvent:FireClient(m, { good = true, title = "THE DEPTHS", lines = { "You went deeper into " .. D.def.name .. ".", "Stronger monsters, better loot. Blue portals still lead home.", "The Depths collapse at the same time as the level above." } })
			end
		end
	elseif pp.Name == "RunShop" and s.inRaid then
		local D = Dungeons[s.dungeon]
		if D and D.sanctuary then
			s.shopOpen = true
			sendState(plr)
		end
	elseif pp.Name == "Descend" and s.inRaid and near(plr, obj, 14) then
		local D = Dungeons[s.dungeon]
		if D and D.story and not D.descending then
			D.descending = true
			descend(D)
		end
	elseif pp.Name == "Search" and s.inRaid and Containers[obj] and near(plr, obj, 14) then
		local c = Containers[obj]
		if not c.items and c.title == "Chest" then
			quest(plr, "chest")
			local D = c.D
			local drop = {}
			if math.random() < 0.6 then drop.iron = math.random(1, 2) end
			if math.random() < 0.4 then drop.hide = 1 end
			if math.random() < rareChance(D) then drop[math.random() < 0.5 and "essence" or "crystal"] = 1 end
			addMats(plr, drop)
		end
		if not c.items then
			findTome(plr, Items.TOME_FIND.chest) -- the first to open a chest may find a tome in it
			c.items = {}
			for i = 1, math.random(1, 3) do
				c.items[i] = Items.roll(c.rich, 0.3, ilvlOf(c.D))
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

local pendingStart = {}
local onAct
function onAct(plr, action, arg)
	local p, s = Profiles[plr], Session[plr]
	if type(action) ~= "string" then
		return
	end
	-- starting a run right after joining: your save or your character may still be loading, so wait for them
	if action == "story" or action == "enter" or action == "trial" then
		local _, hum = root(plr)
		if not (p and s and hum and hum.Health > 0 and os.clock() - (s.charAt or 0) > 1) then
			if pendingStart[plr] then
				return
			end
			pendingStart[plr] = true
			say(plr, "Getting your adventurer ready...")
			task.spawn(function()
				local ok = false
				for _ = 1, 60 do
					task.wait(0.25)
					if not plr.Parent then
						break
					end
					local _, h = root(plr)
					if Profiles[plr] and Session[plr] and h and h.Health > 0 and os.clock() - (Session[plr].charAt or 0) > 1 then
						ok = true
						break
					end
				end
				pendingStart[plr] = nil
				if ok then
					task.wait(0.3)
					onAct(plr, action, arg)
				elseif plr.Parent then
					say(plr, "Couldn't start the run. Please try again in a moment.")
				end
			end)
			return
		end
	end
	if not (p and s) then
		return
	end
	local msg
	if action == "sync" then
		sendState(plr)
		return
	elseif action == "enter" and type(arg) == "string" then
		enterDungeon(plr, arg)
		return
	elseif action == "runbuy" and type(arg) == "string" and s.inRaid and Dungeons[s.dungeon] and Dungeons[s.dungeon].sanctuary then
		local D = Dungeons[s.dungeon]
		local _, hum = root(plr)
		if arg == "potion" and p.gold >= 25 and p.pot < 9 then
			p.gold -= 25
			p.pot += 1
		elseif arg == "heal" and p.gold >= 20 and hum then
			p.gold -= 20
			hum.Health = hum.MaxHealth
		elseif arg == "sell" then
			local keep, got = {}, 0
			for _, it in ipairs(s.bag) do
				if it.k == "l" then
					got += it.v
				else
					table.insert(keep, it)
				end
			end
			s.bag = keep
			p.gold += got
			msg = "Sold treasures for " .. got .. " gold"
		elseif arg == "crate" and p.gold >= 150 and #s.bag < Items.BAG_MAX then
			p.gold -= 150
			local kinds = { "w", "h", "a", "b", "t" }
			local it = give(p, Items.make(kinds[math.random(1, #kinds)], Items.rollRarity(D.floor * 2), math.random() < 0.7 and p.cls or nil, nil, nil, ilvlOf(D) + 2))
			table.insert(s.bag, it)
			msg = "Crate: " .. it.n
		end
	elseif action == "closeshop" then
		s.shopOpen = false
	elseif action == "setability" and type(arg) == "table" and not s.inRaid then
		local slot, id = tonumber(arg.slot), arg.id
		local ab = Items.Abilities[id or ""]
		if slot and slot >= 1 and slot <= 3 and p.level >= Items.SLOT_LEVELS[slot] and ab and ab.cls == p.cls and hexOf(p).own[id] then
			local l = loadoutOf(p)
			for i = 1, 3 do
				if l[i] == id then
					l[i] = ""
				end
			end
			l[slot] = id
		end
	elseif action == "hexlearn" and type(arg) == "string" and not s.inRaid then
		local h = hexOf(p)
		local ok, why = Items.canLearn(p.cls, h.own, p.level, arg)
		if ok then
			h.own[arg] = true
			s.px = nil
			if Items.Abilities[arg] then
				-- a new ability drops into the first free slot
				local l = loadoutOf(p)
				for i = 1, 3 do
					if l[i] == "" and p.level >= Items.SLOT_LEVELS[i] then
						l[i] = arg
						break
					end
				end
			end
		else
			msg = why
		end
	elseif action == "hexforget" and type(arg) == "string" and not s.inRaid then
		local h = hexOf(p)
		if Items.canForget(p.cls, h.own, arg) then
			h.own[arg] = nil
			s.px = nil
		else
			msg = "Other hexes hang off that one. Forget those first."
		end
	elseif action == "hexvar" and type(arg) == "table" and not s.inRaid then
		local id, v = arg.id, arg.v
		if type(id) == "string" and type(v) == "string" and Items.Hex[p.cls][id] and Items.Abilities[id] and Items.Variants[v] then
			hexOf(p).va[id] = v
		end
	elseif action == "tomebuy" and type(arg) == "string" and Items.Tomes[arg] and not s.inRaid then
		p.tomes = type(p.tomes) == "table" and p.tomes or {}
		if p.tomes[arg] then
			msg = "You already have that tome."
		elseif p.gold < Items.TOME_PRICE then
			msg = "Not enough gold (" .. Items.TOME_PRICE .. " needed)."
		else
			p.gold -= Items.TOME_PRICE
			p.tomes[arg] = { own = {} }
		end
	elseif action == "tomelearn" and type(arg) == "table" and not s.inRaid then
		local book = type(p.tomes) == "table" and type(arg.t) == "string" and p.tomes[arg.t]
		if type(book) == "table" and type(arg.n) == "string" then
			book.own = type(book.own) == "table" and book.own or {}
			local ok, why = Items.tomeCanLearn(arg.t, book.own, p.gold, arg.n)
			if ok then
				p.gold -= Items.Tomes[arg.t].byId[arg.n].cost
				book.own[arg.n] = true
			else
				msg = why
			end
		end
	elseif action == "hexreset" and not s.inRaid then
		p.hex[p.cls] = Items.newHex(p.cls)
		p.load[p.cls] = Items.defaultLoadout(p.cls)
		s.px = nil
	elseif (action == "upgrade" or action == "ascend" or action == "reforge" or action == "salvage") and type(arg) == "number" and not s.inRaid then
		local it
		for _, x in ipairs(p.stash) do
			if x.id == arg then
				it = x
			end
		end
		if it and it.k ~= "l" then
			local function canPay(gold, mats)
				if p.gold < gold then
					return false
				end
				for k, n in pairs(mats) do
					if (p.mats[k] or 0) < n then
						return false
					end
				end
				return true
			end
			local function pay(gold, mats)
				p.gold -= gold
				for k, n in pairs(mats) do
					p.mats[k] -= n
				end
			end
			if action == "upgrade" and (it.up or 0) < Items.MAX_UPGRADE then
				local gold, mats = Items.upgradeCost(it)
				if canPay(gold, mats) then
					pay(gold, mats)
					it.up = (it.up or 0) + 1
					Items.rename(it)
					it.v = Items.value(it)
					msg = "Upgraded: " .. it.n
				else
					msg = "Not enough gold or materials."
				end
			elseif action == "ascend" and it.r < 5 then
				local gold, mats = Items.ascendCost(it)
				if canPay(gold, mats) then
					pay(gold, mats)
					it.r += 1
					it.p = math.max(it.p, math.floor(Items.basePower(it.k, it.r) * Items.ilvlMult(it.il) + 0.5))
					Items.rollAffixes(it)
					Items.rename(it)
					it.v = Items.value(it)
					msg = "Ascended to " .. Items.RarityName[it.r] .. "!"
				else
					msg = "Not enough gold or materials."
				end
			elseif action == "reforge" then
				local gold, mats = Items.reforgeCost(it)
				if canPay(gold, mats) and it.r >= 3 and not it.u then
					pay(gold, mats)
					Items.rollAffixes(it)
					it.v = Items.value(it)
					msg = "Bonus stats rerolled."
				else
					msg = "Needs Fine rarity or better, plus gold and materials."
				end
			elseif action == "salvage" and not isEquipped(p, it.id) then
				removeFromStash(p, it.id)
				local y = Items.salvageYield(it)
				for k, n in pairs(y) do
					p.mats[k] = (p.mats[k] or 0) + n
				end
				msg = "Salvaged " .. it.n .. " into materials."
			end
		end
	elseif action == "craft" and type(arg) == "table" and not s.inRaid then
		local rc = Items.RecipeById[arg.recipe or ""]
		local kind = arg.kind
		if rc and #p.stash < Items.STASH_MAX then
			if rc.kind == "w" then
				kind = "w"
			elseif rc.kind == "armor" then
				kind = (kind == "h" or kind == "a" or kind == "b") and kind or nil
			elseif rc.kind == "any" then
				kind = Items.SlotName[kind or ""] and kind or nil
			else
				kind = rc.kind
			end
			local ok = kind ~= nil and p.gold >= rc.gold
			for k, n in pairs(rc.mats) do
				if (p.mats[k] or 0) < n then
					ok = false
				end
			end
			if ok then
				p.gold -= rc.gold
				for k, n in pairs(rc.mats) do
					p.mats[k] -= n
				end
				local r = math.clamp(Items.rollRarity(rc.rb or 0), rc.minR or 1, rc.maxR or 5)
				local wt = arg.wt
				if kind == "w" and not table.find(Items.ClassWeapons[p.cls], wt) then
					wt = nil
				end
				local at = table.find(Items.ArmorOrder, arg.at) and arg.at or nil
				local it = give(p, Items.make(kind, r, p.cls, wt, at, p.level))
				table.insert(p.stash, it)
				msg = "Forged: " .. it.n
			else
				msg = "Not enough gold or materials."
			end
		end
	elseif (action == "buyskin" or action == "equipskin") and type(arg) == "table" then
		local list = arg.t == "w" and Items.WeaponSkinById or Items.OutfitById
		local skin = list[arg.id or ""]
		if skin then
			if action == "buyskin" and skin.gold and not p.skins.owned[skin.id] then
				if p.gold >= skin.gold then
					p.gold -= skin.gold
					p.skins.owned[skin.id] = true
					msg = "Unlocked " .. skin.name .. "!"
				else
					msg = "Not enough gold."
				end
			elseif action == "equipskin" and skinUnlocked(p, skin) then
				if arg.t == "w" then
					p.skins.weapon = skin.id
					if s.inRaid then
						weaponOn(plr, stats(plr))
					end
				else
					p.skins.outfit = skin.id
					wearOutfit(plr)
				end
			end
		end
	elseif action == "hunt" and type(arg) == "string" and Items.Hunters[arg] and not s.inRaid then
		if s.party then
			msg = "Leave your party to go hunting."
		else
			s.huntQueue = arg
			msg = "Searching for a run to invade as a " .. arg .. "..."
		end
	elseif action == "cancelhunt" then
		s.huntQueue = nil
	elseif action == "allowhunters" then
		p.allowHunters = p.allowHunters == false
	elseif action == "trial" and type(arg) == "string" then
		startTrial(plr, arg)
		return
	elseif action == "story" and type(arg) == "number" then
		startStory(plr, arg)
		return
	elseif action == "createparty" and not s.party and not s.inRaid then
		local party = { leader = plr, members = { plr }, open = true }
		table.insert(Parties, party)
		s.party = party
		sendAll()
		return
	elseif action == "joinparty" and type(arg) == "number" and not s.party and not s.inRaid then
		for _, party in ipairs(Parties) do
			if party.leader.UserId == arg and party.open and #party.members < Items.PARTY_MAX then
				table.insert(party.members, plr)
				s.party = party
				for _, m in ipairs(party.members) do
					say(m, plr.Name .. " joined the party")
				end
				break
			end
		end
		sendAll()
		return
	elseif action == "partyopen" and s.party and s.party.leader == plr then
		s.party.open = not s.party.open
		sendAll()
		return
	elseif action == "class" and Classes[arg] and not s.inRaid then
		p.cls = arg
		local _, _, w = find(plr, p.eq.w)
		if w and w.c ~= p.cls then
			p.eq.w = 0
		end
	elseif action == "equip" and type(arg) == "number" then
		local _, _, it = find(plr, arg)
		if it and Items.canEquip(it, p.cls) then
			p.eq[it.k] = it.id
			if s.inRaid then
				local _, hum = root(plr)
				local st = stats(plr)
				if hum then
					hum.MaxHealth = st.hp
					hum.Health = math.min(hum.Health, hum.MaxHealth)
				end
				if it.k == "w" or it.k == "h" then
					weaponOn(plr, st)
				end
				if hum then
					hum.WalkSpeed = st.sp
				end
			end
		end
	elseif action == "unequip" and type(arg) == "string" and Items.SlotName[arg] and not s.inRaid then
		p.eq[arg] = 0
	elseif action == "sell" and type(arg) == "number" and not s.inRaid and not isEquipped(p, arg) then
		local it = removeFromStash(p, arg)
		if it then
			p.gold += math.floor(it.v * (1 + (passives(plr).sellp or 0)) + 0.5)
		end
	elseif action == "sellall" and not s.inRaid then
		local keep = {}
		for _, it in ipairs(p.stash) do
			if it.k == "l" then
				p.gold += math.floor(it.v * (1 + (passives(plr).sellp or 0)) + 0.5)
			else
				table.insert(keep, it)
			end
		end
		p.stash = keep
	elseif action == "claimquest" and type(arg) == "number" then
		rollQuests(p)
		local q = p.quests.list[arg]
		if q and q.have >= q.need and not q.claimed then
			q.claimed = true
			p.gold += q.gold
			p.questsDone = (p.questsDone or 0) + 1
			addXP(plr, 60)
			msg = "Quest reward: +" .. q.gold .. " gold, +60 XP"
		end
	elseif action == "claimach" and type(arg) == "string" then
		for _, a in ipairs(Items.Achievements) do
			if a.id == arg and not p.ach[a.id] and (p[a.stat] or 0) >= a.goal then
				p.ach[a.id] = true
				p.gold += a.gold
				msg = "Achievement unlocked: " .. a.name .. "  (+" .. a.gold .. " gold)"
			end
		end
	elseif action == "code" and type(arg) == "string" then
		local CODES = { VAULTBREAKERS = { gold = 500 }, PARRY = { pot = 3 }, UPDATE8 = { gold = 300, pot = 1 }, DEPTHS = { gold = 250, xp = 150 } }
		local code = string.upper((arg:gsub("%s", "")))
		local c = CODES[code]
		if not c then
			msg = "That code doesn't exist."
		elseif p.codes[code] then
			msg = "You already used that code."
		else
			p.codes[code] = true
			p.gold += c.gold or 0
			p.pot = math.min(9, p.pot + (c.pot or 0))
			if c.xp then
				addXP(plr, c.xp)
			end
			msg = "Code redeemed! " .. ((c.gold and ("+" .. c.gold .. " gold ")) or "") .. ((c.pot and ("+" .. c.pot .. " potions ")) or "") .. ((c.xp and ("+" .. c.xp .. " XP")) or "")
		end
	elseif action == "settings" and type(arg) == "table" then
		local st = {}
		for _, k in ipairs({ "sfx", "fx", "dmg", "cam", "tips", "bright" }) do
			local v = arg[k]
			if type(v) == "number" then
				st[k] = math.clamp(v, 0, 1)
			elseif type(v) == "boolean" then
				st[k] = v
			end
		end
		p.settings = st
		Dirty[plr] = true
		return
	elseif action == "dodge" then
		if os.clock() - (s.lastDodge or 0) >= 1.0 then
			s.lastDodge = os.clock()
			s.dodgeUntil = os.clock() + 0.45 -- nothing can hurt you for the whole roll
			s.dashAt = os.clock() -- an attack straight out of the roll is a Dash Strike
			s.blockSince = nil
			for _, other in ipairs(Players:GetPlayers()) do
				if other ~= plr then
					CombatEvent:FireClient(other, "roll", plr)
				end
			end
		end
		return
	elseif action == "block" then
		-- a parry attempt: 0.5s guard, then 1.2s before you can try again (so it can't be spammed or held)
		if arg == true and os.clock() - (s.blockSince or 0) >= 1.15 then
			s.blockSince = os.clock()
		end
		return
	elseif action == "tut" and type(arg) == "number" then
		local cur = p.tut or 0
		if arg == 99 then
			p.tut = 99
		elseif arg == cur + 1 and arg <= 8 then
			p.tut = arg
			if arg == 8 then
				p.gold += 250
				p.pot = math.min(9, p.pot + 2)
				ResultEvent:FireClient(plr, { good = true, title = "GUIDE COMPLETE", lines = { "You're ready, adventurer.", "+250 gold and +2 potions" } })
			end
		end
	elseif action == "potion" then
		local _, hum = root(plr)
		if s.inRaid and hum and p.pot > 0 and hum.Health < hum.MaxHealth and hum.Health > 0 then
			p.pot -= 1
			hum.Health = math.min(hum.MaxHealth, hum.Health + hum.MaxHealth * 0.5 * (1 + (passives(plr).pot or 0)))
			Status.cleanse(plr) -- a potion washes burn, poison and slow off
		end
	elseif action == "buypot" and p.gold >= Items.POTION_PRICE and p.pot < 9 then
		p.gold -= Items.POTION_PRICE
		p.pot += 1
	elseif action == "crate" and p.gold >= Items.CRATE_PRICE and #p.stash < Items.STASH_MAX and not s.inRaid then
		p.gold -= Items.CRATE_PRICE
		local kinds = { "w", "h", "a", "b", "t" }
		local it = give(p, Items.make(kinds[math.random(1, #kinds)], math.min(3, Items.rollRarity(0)), math.random() < 0.6 and p.cls or nil, nil, nil, p.level))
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
			if it.u and not it.counted then
				it.counted = true
				p.uniques = (p.uniques or 0) + 1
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
				party = { leader = from, members = { from }, open = true }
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
	s.px = nil -- gear, class or boosts may have changed
	Dirty[plr] = true
	updateLeaderstats(plr)
	if not s.inRaid then
		pcall(weaponOn, plr, stats(plr)) -- lobby: show gear, class and skin changes straight away
	end
	sendState(plr, msg)
end
ActEvent.OnServerEvent:Connect(onAct)

---------------------------------------------------------------- players
function skinUnlocked(p, skin)
	if not skin then
		return false
	end
	if skin.id == "default" or p.skins.owned[skin.id] then
		return true
	end
	return skin.req ~= nil and (p[skin.req[1]] or 0) >= skin.req[2]
end

function wearOutfit(plr)
	local p, ch = Profiles[plr], plr.Character
	if p and ch and ch:FindFirstChild("Head") and (ch:FindFirstChild("UpperTorso") or ch:FindFirstChild("Torso")) then
		Visuals.outfit(ch, p.skins.outfit)
	end
end

local function onCharacter(plr, ch)
	task.spawn(function()
		ch:WaitForChild("Head", 10)
		task.wait(0.5)
		if plr.Character == ch then
			wearOutfit(plr)
			-- carry your weapon in the lobby too, so swings always show a weapon
			if Profiles[plr] then
				pcall(weaponOn, plr, stats(plr))
			end
		end
	end)
	local hum = ch:WaitForChild("Humanoid")
	local s = Session[plr]
	if s then
		s.skipDeath = false
		s.charAt = os.clock() -- a freshly spawned character can't be teleported for a moment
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
	for _, n in ipairs({ "Level", "Gold", "Kills", "Extracts" }) do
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
		for _, slot in ipairs(Items.Slots) do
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
	rollQuests(p)
	local today = os.date("!%Y-%m-%d")
	if p.lastDaily ~= today then
		-- a week of gifts that grow: miss a day and it starts again
		p.dayRow = p.lastDaily == os.date("!%Y-%m-%d", os.time() - 86400) and (tonumber(p.dayRow) or 1) % 7 + 1 or 1
		p.lastDaily = today
		local week = { 75, 100, 130, 160, 200, 250, 500 }
		local gift, nextGift = week[p.dayRow], week[p.dayRow % 7 + 1]
		p.gold += gift
		Dirty[plr] = true
		task.delay(6, function()
			if plr.Parent then
				say(plr, "Day " .. p.dayRow .. " of 7: +" .. gift .. " gold! Come back tomorrow for +" .. nextGift)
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
	local inStory = s and s.dungeon and Dungeons[s.dungeon] and Dungeons[s.dungeon].story
	if p and s and s.inRaid and not inStory then
		for _, slot in ipairs(Items.Slots) do
			removeFromStash(p, p.eq[slot])
			p.eq[slot] = 0
		end
		p.pot, p.raid = 0, 0
	end
	if s then
		leaveParty(plr)
		if s.hunter then
			Ctx.undisguise(plr)
		end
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
local function updateEnds()
	for _, def in ipairs(Items.Dungeons) do
		local _, endT = cycle(def)
		workspace:SetAttribute("End_" .. def.id, endT)
	end
end
updateEnds()

local aiT, slowT, lavaT, lobbyT, trapT = 0, 0, 0, 0, 0
RunService.Heartbeat:Connect(function(dt)
	local t = now()
	for key, D in pairs(Dungeons) do
		if D.raid and t >= D.raidEnd then
			local depthsId = D.depthsD and D.depthsD.def.id
			for plr, s in pairs(Session) do
				if s.inRaid and (s.dungeon == key or s.dungeon == depthsId) then
					die(plr, plr.Name .. " was crushed when " .. D.def.name .. " collapsed")
					toLobby(plr)
				end
			end
			if D.depthsD then
				clearDungeon(D.depthsD)
			end
			clearDungeon(D)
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

	trapT += dt
	if trapT >= 0.25 then
		local step = trapT
		trapT = 0
		local nowc = os.clock()
		for _, D in pairs(Dungeons) do
			if D.traps and #D.traps > 0 and realCount(D) > 0 then
				local advs = adventurers(D)
				for _, tr in ipairs(D.traps) do
					if tr.kind == "darts" then
						if nowc >= (tr.ready or 0) then
							for _, a in ipairs(advs) do
								local off = a.root.Position - tr.pos
								if Vector3.new(off.X, 0, off.Z).Magnitude < tr.radius then
									tr.ready = nowc + tr.cooldown
									projectile(D, tr.launcher.Position, a, { damage = tr.damage, src = { kind = "env", name = "a dart trap" }, speed = 90, color = Color3.fromRGB(200, 190, 160), size = 0.4 })
									break
								end
							end
						end
					else
						local ph = (nowc + tr.phase) % tr.period
						local state = ph >= tr.activeAt and "active" or (ph >= tr.warnAt and "warn" or "idle")
						if state ~= tr.state then
							tr.state = state
							if tr.plate then
								tr.plate.Color = state == "warn" and Color3.fromRGB(200, 60, 40) or tr.idleColor
							end
							for _, sp in ipairs(tr.spikes or {}) do
								sp.Transparency = state == "active" and 0 or 1
							end
							if tr.fx then
								tr.fx.Enabled = state == "active"
							end
						end
						if state == "active" then
							for _, a in ipairs(advs) do
								local off = a.root.Position - tr.pos
								local inside = tr.kind == "spikes" and (math.abs(off.X) < tr.radius and math.abs(off.Z) < tr.radius) or Vector3.new(off.X, 0, off.Z).Magnitude < tr.radius
								if inside and off.Y < 9 then
									damage(a, tr.dps * step, { kind = "env", name = tr.kind == "spikes" and "spike trap" or (tr.kind == "gas" and "poison gas" or "a fire vent") })
								end
							end
						end
					end
				end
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
		updateEnds()
		tryMatchHunters()
		-- NPC adventurers fill quiet dungeons
		for id, D in pairs(Dungeons) do
			local n = realCount(D)
			if D.story then
				if n == 0 and not D.descending then
					for plr, ps in pairs(Session) do
						if ps.hunter and ps.inRaid and ps.dungeon == id then
							Ctx.endHunt(plr, "Your prey left the dungeon.")
						end
					end
					destroyStory(D)
				end
				continue
			end
			workspace:SetAttribute("Count_" .. id, n)
			-- more blue portals as the raid runs out of time; one random red portal mid-raid
			local frac = (D.raidEnd - t) / Items.RAID_SECONDS
			if (frac < 0.55 and (D.blueOpened or 0) < 2) or (frac < 0.3 and (D.blueOpened or 0) < 4) then
				openBlue(D)
			end
			if D.depthsD and not D.redRandom and frac < 0.6 then
				D.redRandom = true
				openRed(D, D.roomCenter(math.random(0, D.GN - 1), math.random(0, D.GN - 1)))
			end
			if D.depths then
				continue
			end
			local want = n > 0 and math.clamp(4 - n, 0, 3) or 0
			if #D.bots < want and D.botSpawns < 8 and D.raidEnd - t > 200 then
				D.botSpawns += 1
				local e = D.edgeRooms[math.random(1, #D.edgeRooms)]
				task.spawn(Bots.spawnDungeon, D, D.roomCenter(e[1], e[2]))
			end
		end
		-- adventurers in the hall: always a few, more when it's quiet
		local lobbyWant = math.clamp(7 - #Players:GetPlayers(), 3, 6)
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

---------------------------------------------------------------------
-- ADMIN POWERS (owner only): open with the red ADMIN button or chat ;commands
---------------------------------------------------------------------
task.spawn(function()
	local MAP = { Gold = "gold", Level = "level", XP = "xp", Potions = "pot", Kills = "kills", Extracts = "extracts" }
	local ADAPTER = { game = "Vaultbreakers", stats = { "Gold", "Level", "XP", "Potions", "Kills", "Extracts" }, items = {} }
	local function refresh(plr)
		Dirty[plr] = true
		pcall(updateLeaderstats, plr)
		if sendState then pcall(sendState, plr) end
	end
	function ADAPTER.get(plr, s)
		local p = Profiles[plr]
		return p and tonumber(p[MAP[s]]) or 0
	end
	local function clampField(s, n)
		n = math.max(0, math.floor(n))
		if s == "Level" then n = math.clamp(n, 1, Items.MAX_LEVEL) end
		return n
	end
	function ADAPTER.set(plr, s, n)
		local p = Profiles[plr]
		if not p then return end
		p[MAP[s]] = clampField(s, n)
		refresh(plr)
	end
	function ADAPTER.resetAll(plr)
		local p = Profiles[plr]
		if not p or not store then return end
		if Session[plr] and Session[plr].inRaid then error("They're in a raid - reset them in the lobby") end
		pcall(function() store:RemoveAsync("p_" .. plr.UserId) end)
		local fresh = loadProfile(plr) -- a brand-new profile, set up the normal way
		for k in pairs(p) do p[k] = nil end
		for k, v in pairs(fresh) do p[k] = v end
		refresh(plr)
	end
	if store then
		ADAPTER.offline = { store = store, key = function(id) return "p_" .. id end, set = function(d, s, n) d[MAP[s]] = clampField(s, n) end }
	end

	-------------------------------------------------------------- shared admin core
	-- Only the game owner (and admins the owner adds) can use any of this.
	-- Every command is checked here on the server by UserId, so nobody can unlock it from their own device.
	local OWNER_ID = 2554475170 -- Drexsterdreboy

	local A_Players = game:GetService("Players")
	local A_Replicated = game:GetService("ReplicatedStorage")
	local A_DataStores = game:GetService("DataStoreService")
	local A_Run = game:GetService("RunService")

	local adminStore
	pcall(function() adminStore = A_DataStores:GetDataStore("AdminList_v1") end)
	local extraAdmins = {} -- [userId] = name
	if adminStore then
		local ok, saved = pcall(function() return adminStore:GetAsync("admins") end)
		if ok and type(saved) == "table" then
			for id, name in pairs(saved) do extraAdmins[tonumber(id)] = name end
		end
	end
	local function saveAdmins()
		if not adminStore then return end
		local t = {}
		for id, name in pairs(extraAdmins) do t[tostring(id)] = name end
		pcall(function() adminStore:SetAsync("admins", t) end)
	end

	local function isOwner(p) return p.UserId == OWNER_ID or (game.CreatorType == Enum.CreatorType.User and p.UserId == game.CreatorId) end
	local function isAdmin(p) return isOwner(p) or extraAdmins[p.UserId] ~= nil end

	local cmdRemote = Instance.new("RemoteFunction")
	cmdRemote.Name = "AdminCmd"
	cmdRemote.Parent = A_Replicated
	local msgRemote = Instance.new("RemoteEvent")
	msgRemote.Name = "AdminMsg"
	msgRemote.Parent = A_Replicated

	local function markAdmin(p)
		p:SetAttribute("IsAdmin", isAdmin(p) or nil)
		p:SetAttribute("IsOwner", isOwner(p) or nil)
	end
	A_Players.PlayerAdded:Connect(markAdmin)
	for _, p in ipairs(A_Players:GetPlayers()) do markAdmin(p) end

	------------------------------------------------------------ helpers
	local function humOf(p) return p.Character and p.Character:FindFirstChildOfClass("Humanoid") end
	local function rootOf(p) return p.Character and p.Character:FindFirstChild("HumanoidRootPart") end

	-- "me", "all", "others" or the start of a name / display name
	local function findPlayers(caller, who)
		who = tostring(who or "me"):lower()
		local list = {}
		if who == "me" or who == "" then return { caller } end
		for _, p in ipairs(A_Players:GetPlayers()) do
			if who == "all" or (who == "others" and p ~= caller)
				or p.Name:lower():sub(1, #who) == who or p.DisplayName:lower():sub(1, #who) == who then
				table.insert(list, p)
			end
		end
		return list
	end

	-- God mode: huge health that refills, plus an invisible force field (blocks explosions)
	local gods = {}
	local function applyGod(p)
		local hum, char = humOf(p), p.Character
		if not hum or not char then return end
		if hum.MaxHealth < 1e9 then hum.MaxHealth = 1e9 end
		if hum.Health < hum.MaxHealth then hum.Health = hum.MaxHealth end
		if not char:FindFirstChild("AdminGodField") then
			local ff = Instance.new("ForceField")
			ff.Name = "AdminGodField"
			ff.Visible = false
			ff.Parent = char
		end
	end
	local function setGod(p, on)
		gods[p] = on or nil
		p:SetAttribute("AdminGod", on or nil)
		if on then
			applyGod(p)
		else
			local char = p.Character
			local ff = char and char:FindFirstChild("AdminGodField")
			if ff then ff:Destroy() end
			local hum = humOf(p)
			if hum and hum.MaxHealth >= 1e9 then hum.MaxHealth = 100; hum.Health = 100 end
		end
	end
	A_Run.Heartbeat:Connect(function()
		for p in pairs(gods) do
			if p.Parent then applyGod(p) else gods[p] = nil end
		end
	end)
	A_Players.PlayerAdded:Connect(function(p)
		p.CharacterAdded:Connect(function()
			if gods[p] then task.wait(0.5); applyGod(p) end
			local speed = p:GetAttribute("AdminSpeed")
			if speed then task.wait(0.5); local h = humOf(p); if h then h.WalkSpeed = speed end end
		end)
	end)
	for _, p in ipairs(A_Players:GetPlayers()) do
		p.CharacterAdded:Connect(function()
			if gods[p] then task.wait(0.5); applyGod(p) end
		end)
	end
	A_Players.PlayerRemoving:Connect(function(p) gods[p] = nil end)

	local function userIdFromName(name)
		for _, p in ipairs(A_Players:GetPlayers()) do
			if p.Name:lower() == tostring(name):lower() then return p.UserId, p end
		end
		local ok, id = pcall(function() return A_Players:GetUserIdFromNameAsync(name) end)
		if ok and id then return id, nil end
		return nil, nil
	end

	local function statOk(stat)
		for _, s in ipairs(ADAPTER.stats) do
			if s:lower() == tostring(stat):lower() then return s end
		end
		return nil
	end

	------------------------------------------------------------ commands
	-- Each returns a message for the admin.
	local COMMANDS = {}
	local function each(caller, who, fn)
		local list = findPlayers(caller, who)
		if #list == 0 then return "No player matches '" .. tostring(who) .. "'" end
		local names = {}
		for _, p in ipairs(list) do
			local ok, err = pcall(fn, p)
			if ok then table.insert(names, p.DisplayName) else warn("Admin command failed: " .. tostring(err)) end
		end
		return table.concat(names, ", ")
	end

	COMMANDS.god = function(c, who) return "God mode ON: " .. each(c, who, function(p) setGod(p, true) end) end
	COMMANDS.ungod = function(c, who) return "God mode OFF: " .. each(c, who, function(p) setGod(p, false) end) end
	COMMANDS.heal = function(c, who) return "Healed: " .. each(c, who, function(p) local h = humOf(p); if h then h.Health = h.MaxHealth end end) end
	COMMANDS.kill = function(c, who) return "Killed: " .. each(c, who, function(p) setGod(p, false); local h = humOf(p); if h then h.Health = 0 end end) end
	COMMANDS.respawn = function(c, who) return "Respawned: " .. each(c, who, function(p) p:LoadCharacter() end) end
	COMMANDS.speed = function(c, who, n)
		n = math.clamp(tonumber(n) or 16, 0, 250)
		return "Speed " .. n .. ": " .. each(c, who, function(p)
			p:SetAttribute("AdminSpeed", n ~= 16 and n or nil)
			local h = humOf(p); if h then h.WalkSpeed = n end
		end)
	end
	COMMANDS.fly = function(c, who) return "Fly ON: " .. each(c, who, function(p) p:SetAttribute("AdminFly", true) end) end
	COMMANDS.unfly = function(c, who) return "Fly OFF: " .. each(c, who, function(p) p:SetAttribute("AdminFly", nil) end) end
	COMMANDS.bring = function(c, who)
		local r = rootOf(c)
		if not r then return "You need a character" end
		return "Brought: " .. each(c, who, function(p)
			if p ~= c and p.Character then p.Character:PivotTo(r.CFrame * CFrame.new(0, 0, -5)) end
		end)
	end
	COMMANDS["goto"] = function(c, who)
		local target = findPlayers(c, who)[1]
		local r = target and rootOf(target)
		if not r or not c.Character then return "Can't find them" end
		c.Character:PivotTo(r.CFrame * CFrame.new(0, 0, 5))
		return "Teleported to " .. target.DisplayName
	end
	COMMANDS.kick = function(c, who, reason)
		return "Kicked: " .. each(c, who, function(p)
			if isOwner(p) then return end
			p:Kick(reason and reason ~= "" and reason or "Kicked by an admin")
		end)
	end
	COMMANDS.ban = function(c, who, reason)
		local id, p = userIdFromName(who)
		if not id then return "No Roblox user called " .. tostring(who) end
		if id == OWNER_ID then return "You can't ban the owner" end
		local ok, err = pcall(function()
			A_Players:BanAsync({ UserIds = { id }, ApplyToUniverse = true, Duration = -1, DisplayReason = (reason and reason ~= "") and reason or "Banned by an admin", PrivateReason = "Banned by " .. c.Name, ExcludeAltAccounts = false })
		end)
		if not ok then return "Ban failed: " .. tostring(err) end
		return "Banned " .. tostring(who) .. " from this game"
	end
	COMMANDS.unban = function(c, who)
		local id = userIdFromName(who)
		if not id then return "No Roblox user called " .. tostring(who) end
		local ok, err = pcall(function() A_Players:UnbanAsync({ UserIds = { id }, ApplyToUniverse = true }) end)
		return ok and ("Unbanned " .. tostring(who)) or ("Unban failed: " .. tostring(err))
	end
	COMMANDS.announce = function(c, text)
		text = tostring(text or "")
		if text == "" then return "Type a message first" end
		msgRemote:FireAllClients("announce", text, c.DisplayName)
		return "Announced"
	end

	-- stats (online players)
	COMMANDS.set = function(c, who, stat, n)
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: set <player> <" .. table.concat(ADAPTER.stats, "/") .. "> <number>" end
		return s .. " = " .. n .. ": " .. each(c, who, function(p) ADAPTER.set(p, s, n) end)
	end
	COMMANDS.add = function(c, who, stat, n)
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: add <player> <stat> <number>" end
		return s .. " +" .. n .. ": " .. each(c, who, function(p) ADAPTER.set(p, s, (ADAPTER.get(p, s) or 0) + n) end)
	end
	COMMANDS.reset = function(c, who)
		if not ADAPTER.resetAll then return "Reset isn't available in this game" end
		return "Progress reset: " .. each(c, who, function(p) ADAPTER.resetAll(p) end)
	end
	COMMANDS.give = function(c, who, item)
		if not ADAPTER.give then return "This game has no items to give" end
		local found
		for _, it in ipairs(ADAPTER.items or {}) do
			if it:lower() == tostring(item):lower() then found = it end
		end
		if not found then return "No item called " .. tostring(item) end
		return "Gave " .. found .. ": " .. each(c, who, function(p) ADAPTER.give(p, found) end)
	end

	-- stats for someone who isn't in this server (saved data)
	COMMANDS.setoffline = function(c, name, stat, n)
		if not ADAPTER.offline then return "Offline edits aren't available in this game" end
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: setoffline <username> <stat> <number>" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		if online then ADAPTER.set(online, s, n) return "They're here - set " .. s .. " to " .. n end
		local o = ADAPTER.offline
		local ok, err = pcall(function()
			o.store:UpdateAsync(o.key(id), function(d)
				d = type(d) == "table" and d or {}
				o.set(d, s, n)
				return d
			end)
		end)
		return ok and ("Saved: " .. name .. "'s " .. s .. " is now " .. n .. " (if they're in another server right now, that server may overwrite it)") or ("Failed: " .. tostring(err))
	end
	COMMANDS.resetoffline = function(c, name)
		if not ADAPTER.offline then return "Offline edits aren't available in this game" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		if id == OWNER_ID and c.UserId ~= OWNER_ID then return "You can't reset the owner" end
		if online then
			if ADAPTER.resetAll then ADAPTER.resetAll(online) end
			return "They're here - progress reset"
		end
		local ok, err = pcall(function() ADAPTER.offline.store:RemoveAsync(ADAPTER.offline.key(id)) end)
		return ok and ("Wiped all saved progress for " .. name) or ("Failed: " .. tostring(err))
	end

	-- owner only: add / remove admins (saved, for this game)
	COMMANDS.addadmin = function(c, name)
		if not isOwner(c) then return "Only the owner can add admins" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		extraAdmins[id] = name
		saveAdmins()
		if online then markAdmin(online) end
		return name .. " is now an admin in this game"
	end
	COMMANDS.removeadmin = function(c, name)
		if not isOwner(c) then return "Only the owner can remove admins" end
		local id, online = userIdFromName(name)
		if not id or not extraAdmins[id] then return tostring(name) .. " isn't an admin" end
		extraAdmins[id] = nil
		saveAdmins()
		if online then markAdmin(online); setGod(online, false); online:SetAttribute("AdminFly", nil) end
		return name .. " is no longer an admin"
	end
	COMMANDS.admins = function()
		local names = { "Owner" }
		for _, n in pairs(extraAdmins) do table.insert(names, n) end
		return "Admins: " .. table.concat(names, ", ")
	end

	local function run(caller, cmd, ...)
		if not isAdmin(caller) then return "Not allowed" end
		local f = COMMANDS[tostring(cmd):lower()]
		if not f then return "Unknown command: " .. tostring(cmd) end
		local ok, res = pcall(f, caller, ...)
		if not ok then warn("Admin error: " .. tostring(res)) return "Error: " .. tostring(res) end
		return res
	end

	cmdRemote.OnServerInvoke = function(player, cmd, a, b, c)
		if cmd == "info" then
			if not isAdmin(player) then return nil end
			return { game = ADAPTER.game, stats = ADAPTER.stats, items = ADAPTER.items or {}, owner = isOwner(player), canReset = ADAPTER.resetAll ~= nil, offline = ADAPTER.offline ~= nil }
		end
		return run(player, cmd, a, b, c)
	end

	-- chat commands, e.g.  ;god me   ;speed all 50   ;set bob Gold 1000   ;give me Ray Gun
	local function onChat(p, text)
		if not isAdmin(p) or text:sub(1, 1) ~= ";" then return end
		local words = string.split(text:sub(2), " ")
		local cmd = table.remove(words, 1)
		local reply
		if cmd == "announce" then
			reply = run(p, cmd, table.concat(words, " "))
		elseif cmd == "give" then
			reply = run(p, cmd, words[1], table.concat(words, " ", 2))
		elseif cmd == "kick" or cmd == "ban" then
			reply = run(p, cmd, words[1], table.concat(words, " ", 2))
		else
			reply = run(p, cmd, words[1], words[2], words[3])
		end
		msgRemote:FireClient(p, "reply", reply)
	end
	local function hookChat(p) p.Chatted:Connect(function(t) onChat(p, t) end) end
	A_Players.PlayerAdded:Connect(hookChat)
	for _, p in ipairs(A_Players:GetPlayers()) do hookChat(p) end
end)
