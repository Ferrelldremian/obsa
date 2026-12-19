-- NPC adventurers. In dungeons they explore, loot chests, fight monsters, sometimes fight
-- players, and leave through portals. In the lobby they just wander around.
local Players = game:GetService("Players")

local Bots = {}
local Ctx, Items, Visuals, World, Mobs
local lobbyBots = {}
local usedNames = {}

local ANIMS = {
	idle = "rbxassetid://507766388",
	walk = "rbxassetid://507777826",
	slash = "rbxassetid://522635514",
}
local SKIN = {
	Color3.fromRGB(255, 204, 153), Color3.fromRGB(234, 184, 146), Color3.fromRGB(204, 142, 105),
	Color3.fromRGB(160, 110, 80), Color3.fromRGB(105, 64, 40), Color3.fromRGB(253, 234, 141),
}
local CLOTH = {
	Fighter = Color3.fromRGB(110, 110, 120), Rogue = Color3.fromRGB(35, 35, 40),
	Ranger = Color3.fromRGB(46, 90, 50), Wizard = Color3.fromRGB(70, 40, 120),
}

function Bots.init(ctx)
	Ctx = ctx
	Items = ctx.Items
	Visuals = ctx.Visuals
	World = ctx.World
	Mobs = ctx.Mobs
end

local function pickName()
	for _ = 1, 30 do
		local n = Items.BotNames[math.random(1, #Items.BotNames)]
		if not usedNames[n] and not Players:FindFirstChild(n) then
			usedNames[n] = true
			return n
		end
	end
	local n = "Adventurer" .. math.random(100, 999)
	usedNames[n] = true
	return n
end

local function weldTo(base, p, offset)
	p.CFrame = base.CFrame * offset
	p.CanCollide = false
	p.CanQuery = false
	p.Massless = true
	p.Anchored = false
	local w = Instance.new("WeldConstraint")
	w.Part0 = base
	w.Part1 = p
	w.Parent = p
	p.Parent = base.Parent
end

local function makeAvatar(name, cls, rarity)
	local skin = SKIN[math.random(1, #SKIN)]
	local cloth = CLOTH[cls] or Color3.fromRGB(90, 70, 60)
	local model
	local ok = pcall(function()
		local desc = Instance.new("HumanoidDescription")
		desc.HeadColor = skin
		desc.LeftArmColor = skin
		desc.RightArmColor = skin
		desc.TorsoColor = cloth
		desc.LeftLegColor = cloth:Lerp(Color3.new(0, 0, 0), 0.4)
		desc.RightLegColor = cloth:Lerp(Color3.new(0, 0, 0), 0.4)
		desc.HeightScale = 0.95 + math.random() * 0.1
		model = Players:CreateHumanoidModelFromDescription(desc, Enum.HumanoidRigType.R15)
	end)
	if not ok or not model then
		-- fallback: a simple blocky body
		local m = Mobs.buildBody({ hp = 100, sp = 16, scale = 1, color = cloth, eye = Color3.new(1, 1, 1) }, name, Vector3.new(0, 0, 0))
		model = m
	end
	model.Name = name
	local hum = model:FindFirstChildOfClass("Humanoid")
	hum.DisplayName = name
	hum.NameDisplayDistance = 60
	hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.DisplayWhenDamaged
	local animate = model:FindFirstChild("Animate")
	if animate then
		animate:Destroy()
	end
	-- headgear by class, tinted by gear rarity
	local head = model:FindFirstChild("Head")
	local tint = Items.RarityColor[rarity]
	if head then
		local hat = Instance.new("Part")
		if cls == "Fighter" then
			hat.Size = Vector3.new(1.35, 1.05, 1.35)
			hat.Material = Enum.Material.Metal
			hat.Color = Color3.fromRGB(150, 150, 160):Lerp(tint, 0.35)
			weldTo(head, hat, CFrame.new(0, 0.25, 0))
		elseif cls == "Wizard" then
			hat.Size = Vector3.new(1.1, 1.8, 1.1)
			hat.Color = cloth
			hat.Material = Enum.Material.Fabric
			weldTo(head, hat, CFrame.new(0, 1.1, 0))
			local brim = Instance.new("Part")
			brim.Size = Vector3.new(2, 0.15, 2)
			brim.Color = cloth
			weldTo(head, brim, CFrame.new(0, 0.45, 0))
		else
			hat.Size = Vector3.new(1.3, 1.1, 1.4)
			hat.Color = cloth
			hat.Material = Enum.Material.Fabric
			weldTo(head, hat, CFrame.new(0, 0.2, 0.12))
		end
	end
	local hand = model:FindFirstChild("RightHand") or model:FindFirstChild("RightArm")
	if hand then
		local att = hand:FindFirstChild("RightGripAttachment")
		local skin = math.random() < 0.3 and Items.WeaponSkins[math.random(2, #Items.WeaponSkins)] or nil
		Visuals.attach(Visuals.weapon(Visuals.ClassWeapon[cls], tint, 1, skin), hand, att and att.CFrame or CFrame.new(0, -0.6, 0))
	end
	if math.random() < 0.35 then
		pcall(Visuals.outfit, model, Items.Outfits[math.random(2, #Items.Outfits)].id)
	end
	if not hum:FindFirstChildOfClass("Animator") then
		Instance.new("Animator").Parent = hum
	end
	return model, hum, model:FindFirstChild("HumanoidRootPart")
end

-- animations can only load once the model is in the game
local function loadTracks(hum)
	local animator = hum:FindFirstChildOfClass("Animator")
	local tracks = {}
	for k, id in pairs(ANIMS) do
		local a = Instance.new("Animation")
		a.AnimationId = id
		local ok, tr = pcall(function()
			return animator:LoadAnimation(a)
		end)
		if ok then
			tracks[k] = tr
		end
	end
	return tracks
end

local function setAnim(b, moving)
	local want = moving and "walk" or "idle"
	if b.anim == want then
		return
	end
	b.anim = want
	for k, tr in pairs(b.tracks) do
		if k ~= "slash" and k ~= want and tr.IsPlaying then
			tr:Stop(0.2)
		end
	end
	local tr = b.tracks[want]
	if tr and not tr.IsPlaying then
		tr.Looped = true
		tr:Play(0.2)
	end
end

local function flatDist(a, b)
	local d = a - b
	return Vector3.new(d.X, 0, d.Z).Magnitude
end

---------------------------------------------------------------- dungeon bots
function Bots.spawnDungeon(D, pos)
	local cls = Items.ClassOrder[math.random(1, 4)]
	local c = Items.Classes[cls]
	local r = Items.rollRarity(D.def.lootBonus)
	local name = pickName()
	local model, hum, root = makeAvatar(name, cls, r)
	if not root or not D.folder.Parent then
		model:Destroy()
		usedNames[name] = nil
		return
	end
	model:PivotTo(CFrame.new(pos + Vector3.new(math.random(-3, 3), 4, math.random(-3, 3))))
	model.Parent = D.folder
	pcall(function()
		root:SetNetworkOwner(nil)
	end)
	local tracks = loadTracks(hum)
	local mult = D.mult or { hp = 1, dm = 1 }
	local hp = math.floor((c.hp + r * 12) * mult.hp)
	hum.MaxHealth = hp
	hum.Health = hp
	hum.WalkSpeed = c.sp * 0.9
	local light = Instance.new("PointLight")
	light.Range = 16
	light.Brightness = 1
	light.Color = Color3.fromRGB(255, 200, 140)
	light.Parent = root
	local b = {
		kind = "bot", name = name, cls = cls, c = c, r = r, model = model, hum = hum, root = root, D = D, tracks = tracks,
		dm = (c.dm + 4 + r * 6) * mult.dm, armorDef = (3 + r * 5) * mult.hp, bag = {}, aggro = {}, path = {},
		hostile = math.random() < 0.55, lastAttack = 0, potions = 1 + math.random(0, 1),
		leaveAt = os.clock() + math.random(150, 360), lastProgress = os.clock(), lastPos = root.Position,
	}
	hum.Died:Connect(function()
		Bots.kill(b, b.lastSrc)
	end)
	table.insert(D.bots, b)
	setAnim(b, false)
	return b
end

function Bots.kill(b, src)
	if b.dead then
		return
	end
	b.dead = true
	usedNames[b.name] = nil
	local list = b.D.bots
	for i, x in ipairs(list) do
		if x == b then
			table.remove(list, i)
			break
		end
	end
	local items = {}
	for _, it in ipairs(b.bag) do
		table.insert(items, it)
	end
	local kinds = { "w", "a", "t" }
	for _ = 1, math.random(1, 2) do
		table.insert(items, Items.make(kinds[math.random(1, 3)], math.max(1, b.r - math.random(0, 1)), math.random() < 0.5 and b.cls or nil, nil, nil, Ctx.ilvlOf and Ctx.ilvlOf(b.D) or nil))
	end
	local pos = Vector3.new(b.root.Position.X, b.D.origin.Y, b.root.Position.Z)
	Ctx.onBotDied(b, src, items, pos)
	task.delay(4, function()
		if b.model then
			b.model:Destroy()
		end
	end)
end

local function remove(b)
	b.dead = true
	usedNames[b.name] = nil
	for i, x in ipairs(b.D.bots) do
		if x == b then
			table.remove(b.D.bots, i)
			break
		end
	end
	b.model:Destroy()
end
Bots.remove = remove

local function walkPath(b, goal)
	if not b.pathGoal or (b.pathGoal - goal).Magnitude > 4 or #b.path == 0 then
		b.pathGoal = goal
		b.path = World.path(b.D, b.root.Position, goal)
	end
	local wp = b.path[1]
	if wp and flatDist(wp, b.root.Position) < 4 then
		table.remove(b.path, 1)
		wp = b.path[1]
	end
	if wp then
		b.hum:MoveTo(wp)
	end
	return #b.path == 0
end

local function attack(b, target, dist)
	local now = os.clock()
	local c = b.c
	if c.melee then
		b.hum:MoveTo(target.root.Position)
		if dist <= c.rg + 2.5 and now - b.lastAttack >= c.cd * 1.3 then
			b.lastAttack = now
			if b.tracks.slash then
				b.tracks.slash:Play(0.05)
			end
			if Ctx.damage(target, b.dm * (0.9 + math.random() * 0.2), b) > 0 then
				Ctx.botHit(b, target)
			end
		end
	else
		local pos = b.root.Position
		if dist > c.rg * 0.45 then
			b.hum:MoveTo(target.root.Position)
		elseif dist < 14 then
			b.hum:MoveTo(pos + (pos - target.root.Position).Unit * 10)
		else
			b.hum:MoveTo(pos)
			b.root.CFrame = CFrame.lookAt(pos, Vector3.new(target.root.Position.X, pos.Y, target.root.Position.Z))
		end
		if dist <= c.rg * 0.6 and now - b.lastAttack >= c.cd * 1.5 then
			b.lastAttack = now
			if b.tracks.slash then
				b.tracks.slash:Play(0.05)
			end
			local from = pos + Vector3.new(0, 1.5, 0)
			local hit = math.random() < 0.7
			local to = target.root.Position + (hit and Vector3.zero or Vector3.new(math.random(-4, 4), math.random(0, 3), math.random(-4, 4)))
			if b.cls == "Wizard" then
				Ctx.bolt(from, to, Color3.fromRGB(150, 110, 255), 0.5)
			elseif b.cls == "Warlock" then
				Ctx.bolt(from, to, Color3.fromRGB(200, 60, 90), 0.45)
			else
				Ctx.arrowFx(from, to, 320, workspace) -- rangers shoot arrows
			end
			if hit and Ctx.damage(target, b.dm * (0.9 + math.random() * 0.2), b) > 0 then
				Ctx.botHit(b, target)
			end
		end
	end
end

function Bots.step(D, dt)
	local advs = Ctx.adventurers(D)
	for i = #D.bots, 1, -1 do
		local b = D.bots[i]
		if b and not b.dead and b.root.Parent and b.hum.Health > 0 then
			local pos = b.root.Position
			if (b.stunUntil or 0) > os.clock() then
				b.hum:MoveTo(pos) -- stunned: stands still and cannot hit
				continue
			end
			local vel = b.root.AssemblyLinearVelocity
			setAnim(b, Vector3.new(vel.X, 0, vel.Z).Magnitude > 1.5)
			if b.hum.Health < b.hum.MaxHealth * 0.35 and b.potions > 0 then
				b.potions -= 1
				b.hum.Health = math.min(b.hum.MaxHealth, b.hum.Health + b.hum.MaxHealth * 0.5)
			end
			-- stuck? jump and re-plan
			if (pos - b.lastPos).Magnitude > 2 then
				b.lastPos = pos
				b.lastProgress = os.clock()
			elseif os.clock() - b.lastProgress > 4 then
				b.hum.Jump = true
				b.path = {}
				b.lastProgress = os.clock()
			end
			-- choose a target
			local best, bestD
			for _, m in ipairs(D.mobs) do
				local d = (m.root.Position - pos).Magnitude
				if d < 32 and (not bestD or d < bestD) and Ctx.lineClear(pos, m.root.Position, { b.model, m.model }) then
					best, bestD = m, d
				end
			end
			for _, a in ipairs(advs) do
				if a.kind == "player" and (b.hostile or b.aggro[a.plr]) then
					local d = (a.root.Position - pos).Magnitude
					if d < 45 and (not bestD or d < bestD) and not (a.hidden and d > 7) and Ctx.lineClear(pos, a.root.Position, { b.model, a.model }) then
						best, bestD = a, d
					end
				end
			end
			if best then
				attack(b, best, bestD)
			elseif os.clock() > b.leaveAt or #b.bag >= 6 or Ctx.timeLeft(D) < 110 then
				-- head to the nearest portal and leave
				local portal, pd
				for _, p in ipairs(D.portals) do
					local d = (p.Position - pos).Magnitude
					if not p:GetAttribute("Red") and p.Parent and (not pd or d < pd) then
						portal, pd = p, d
					end
				end
				if portal then
					local ground = Vector3.new(portal.Position.X, D.origin.Y + 3, portal.Position.Z)
					walkPath(b, ground)
					if flatDist(ground, pos) < 7 then
						Ctx.feed(D, b.name .. " extracted")
						remove(b)
					end
				end
			else
				-- loot nearby containers, otherwise explore
				if b.lootTarget and not (b.lootTarget.Parent and Ctx.containerOf(b.lootTarget)) then
					b.lootTarget = nil
				end
				if not b.lootTarget then
					b.lootTarget = Ctx.containerNear(D, pos, 26)
				end
				if b.lootTarget then
					local lp = b.lootTarget.Position
					b.hum:MoveTo(lp)
					if flatDist(lp, pos) < 6 then
						Ctx.botLoot(b, b.lootTarget)
						b.lootTarget = nil
					end
				else
					if #b.path == 0 then
						local gx, gy = math.random(0, b.D.GN - 1), math.random(0, b.D.GN - 1)
						b.pathGoal = nil
						walkPath(b, D.roomCenter(gx, gy) + Vector3.new(0, 3, 0))
					else
						walkPath(b, b.pathGoal)
					end
				end
			end
		end
	end
end

---------------------------------------------------------------- lobby NPCs
function Bots.lobbyCount()
	return #lobbyBots
end

function Bots.spawnLobby(points, folder)
	local cls = Items.ClassOrder[math.random(1, 4)]
	local name = pickName()
	local model, hum, root = makeAvatar(name, cls, math.random(1, 4))
	if not root then
		model:Destroy()
		usedNames[name] = nil
		return
	end
	model:PivotTo(CFrame.new(points[math.random(1, #points)] + Vector3.new(0, 2, 0)))
	model.Parent = folder
	local tracks = loadTracks(hum)
	hum.WalkSpeed = 10
	local b = { name = name, model = model, hum = hum, root = root, tracks = tracks, wait = math.random() * 5 }
	table.insert(lobbyBots, b)
	setAnim(b, false)
end

function Bots.removeLobby()
	local b = table.remove(lobbyBots)
	if b then
		usedNames[b.name] = nil
		b.model:Destroy()
	end
end

function Bots.stepLobby(points, dt)
	for _, b in ipairs(lobbyBots) do
		if b.root.Parent then
			local vel = b.root.AssemblyLinearVelocity
			setAnim(b, Vector3.new(vel.X, 0, vel.Z).Magnitude > 1)
			b.wait -= dt
			if b.wait <= 0 then
				b.wait = 4 + math.random() * 8
				b.hum:MoveTo(points[math.random(1, #points)] + Vector3.new(math.random(-4, 4), 0, math.random(-4, 4)))
			end
		end
	end
end

return Bots
