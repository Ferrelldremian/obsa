-- NPC adventurers. In dungeons they explore, loot chests, fight monsters, sometimes fight
-- players, and leave through portals. In the lobby they wander, talk to each other and to the
-- people who work there, and greet players (see 'lobby life' at the end).
local Players = game:GetService("Players")
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")
local Talk = require(script.Parent:WaitForChild("Talk"))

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

---------------------------------------------------------------- lobby life
-- The people who work in the hall stand at their stations; adventurers wander between them, stop to talk to each
-- other and to the staff, and greet players who pass. Speech shows as a bubble over the speaker's head.
local staff = {}
local convos = {}
local lifeT = { talk = 4, greet = 1 }
local saidTo = setmetatable({}, { __mode = "k" })
local lastLine = {}
local hall = {}

local function pick(list, key)
	if not list or #list == 0 then
		return nil
	end
	local i = math.random(1, #list)
	if #list > 1 and lastLine[key or list] == i then
		i = i % #list + 1
	end
	lastLine[key or list] = i
	return list[i]
end

local function named(line, plr)
	local name = plr and plr.DisplayName or "friend"
	return (string.gsub(line, "{name}", function()
		return name
	end))
end

local function lineTime(line)
	return math.clamp(2 + #line * 0.05, 2.4, 4.8)
end

local function say(b, line, dur)
	local head = b.model:FindFirstChild("Head") or b.root
	if not head or not head.Parent then
		return
	end
	local old = head:FindFirstChild("Say")
	if old then
		old:Destroy()
	end
	local long = #line > 30
	local bb = Instance.new("BillboardGui")
	bb.Name = "Say"
	bb.Size = UDim2.fromScale(math.clamp(#line * 0.24 + 1.8, 4.5, long and 9 or 10), long and 2.7 or 1.5)
	bb.StudsOffset = Vector3.new(0, long and 4.2 or 3.6, 0)
	bb.MaxDistance = 64
	bb.LightInfluence = 0
	local tl = Instance.new("TextLabel")
	tl.Size = UDim2.fromScale(1, 1)
	tl.BackgroundColor3 = Color3.fromRGB(246, 238, 216)
	tl.BackgroundTransparency = 0.06
	tl.BorderSizePixel = 0
	tl.TextColor3 = Color3.fromRGB(46, 34, 24)
	tl.Font = Enum.Font.GothamMedium
	tl.TextScaled = true
	tl.TextWrapped = true
	tl.Text = line
	local cr = Instance.new("UICorner")
	cr.CornerRadius = UDim.new(0.28, 0)
	cr.Parent = tl
	local pd = Instance.new("UIPadding")
	pd.PaddingLeft = UDim.new(0.05, 0)
	pd.PaddingRight = UDim.new(0.05, 0)
	pd.PaddingTop = UDim.new(0.1, 0)
	pd.PaddingBottom = UDim.new(0.1, 0)
	pd.Parent = tl
	local st = Instance.new("UIStroke")
	st.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	st.Color = Color3.fromRGB(96, 70, 44)
	st.Thickness = 1.5
	st.Parent = tl
	tl.Parent = bb
	bb.Parent = head
	Debris:AddItem(bb, (dur or lineTime(line)) + 0.3)
end

local function flat(a, b)
	return Vector3.new(a.X - b.X, 0, a.Z - b.Z).Magnitude
end

-- turn to look at a point
local function face(b, pos)
	local p = b.root.Position
	local at = Vector3.new(pos.X, p.Y, pos.Z)
	if (at - p).Magnitude < 0.6 then
		return
	end
	local goal = CFrame.lookAt(p, at)
	if b.staff then
		TweenService:Create(b.root, TweenInfo.new(0.4, Enum.EasingStyle.Sine, Enum.EasingDirection.Out), { CFrame = goal }):Play()
	else
		b.root.CFrame = goal
	end
end

local function attachKit(model, kit, shirt)
	local head = model:FindFirstChild("Head")
	local torso = model:FindFirstChild("UpperTorso") or model:FindFirstChild("Torso")
	local hand = model:FindFirstChild("RightHand") or model:FindFirstChild("RightArm")
	local function piece(base, size, offset, color, material)
		if not base then
			return
		end
		local p = Instance.new("Part")
		p.Size = size
		p.Color = color
		p.Material = material or Enum.Material.SmoothPlastic
		p.TopSurface = Enum.SurfaceType.Smooth
		p.BottomSurface = Enum.SurfaceType.Smooth
		weldTo(base, p, offset)
		return p
	end
	local steel, leather, wood = Color3.fromRGB(160, 164, 174), Color3.fromRGB(92, 62, 40), Color3.fromRGB(96, 66, 40)
	if kit == "hammer" then
		piece(torso, Vector3.new(2.1, 2.2, 0.25), CFrame.new(0, -0.3, -0.6), leather, Enum.Material.Fabric)
		piece(hand, Vector3.new(0.25, 0.25, 2.2), CFrame.new(0, -0.2, -0.9), wood, Enum.Material.Wood)
		piece(hand, Vector3.new(0.7, 0.9, 0.7), CFrame.new(0, -0.2, -2), Color3.fromRGB(70, 70, 80), Enum.Material.Metal)
		piece(head, Vector3.new(1.3, 0.35, 1.3), CFrame.new(0, 0.45, 0), Color3.fromRGB(140, 40, 40), Enum.Material.Fabric)
	elseif kit == "turban" then
		piece(head, Vector3.new(1.5, 0.8, 1.5), CFrame.new(0, 0.6, 0), Color3.fromRGB(70, 30, 90), Enum.Material.Fabric)
		piece(head, Vector3.new(0.4, 0.4, 0.2), CFrame.new(0, 0.6, -0.76), Color3.fromRGB(217, 164, 65), Enum.Material.Metal)
		piece(torso, Vector3.new(2.3, 0.4, 1.3), CFrame.new(0, 0.7, 0), Color3.fromRGB(217, 164, 65), Enum.Material.Fabric)
	elseif kit == "helm" then
		piece(head, Vector3.new(1.35, 1, 1.35), CFrame.new(0, 0.3, 0), steel, Enum.Material.Metal)
		piece(torso, Vector3.new(2.9, 0.7, 1.4), CFrame.new(0, 0.75, 0), steel, Enum.Material.Metal)
		piece(torso, Vector3.new(2.1, 1.5, 0.25), CFrame.new(0, -0.1, -0.6), steel, Enum.Material.Metal)
	elseif kit == "beret" then
		piece(head, Vector3.new(1.5, 0.35, 1.5), CFrame.new(0.15, 0.62, 0), Color3.fromRGB(150, 40, 90), Enum.Material.Fabric)
		piece(torso, Vector3.new(0.3, 2.2, 0.2), CFrame.new(-0.4, 0, -0.56) * CFrame.Angles(0, 0, math.rad(20)), Color3.fromRGB(240, 220, 120), Enum.Material.Fabric)
	elseif kit == "cape" then
		piece(head, Vector3.new(1.35, 1, 1.35), CFrame.new(0, 0.3, 0), steel, Enum.Material.Metal)
		piece(head, Vector3.new(0.25, 0.9, 1.5), CFrame.new(0, 1, 0), Color3.fromRGB(170, 40, 45), Enum.Material.Fabric)
		piece(torso, Vector3.new(2.2, 3.4, 0.2), CFrame.new(0, -0.8, 0.62), Color3.fromRGB(150, 34, 40), Enum.Material.Fabric)
		piece(torso, Vector3.new(2.9, 0.7, 1.4), CFrame.new(0, 0.75, 0), Color3.fromRGB(217, 164, 65), Enum.Material.Metal)
	elseif kit == "apron" then
		piece(torso, Vector3.new(2.1, 2.3, 0.25), CFrame.new(0, -0.4, -0.6), Color3.fromRGB(232, 222, 200), Enum.Material.Fabric)
		piece(hand, Vector3.new(0.7, 0.9, 0.7), CFrame.new(0, -0.4, -0.3), Color3.fromRGB(150, 120, 80), Enum.Material.Metal)
	elseif kit == "sage" then
		piece(head, Vector3.new(1.1, 1.8, 1.1), CFrame.new(0, 1.1, 0), shirt, Enum.Material.Fabric)
		piece(head, Vector3.new(2, 0.15, 2), CFrame.new(0, 0.45, 0), shirt, Enum.Material.Fabric)
		piece(head, Vector3.new(0.9, 1.1, 0.3), CFrame.new(0, -0.85, -0.5), Color3.fromRGB(236, 236, 236), Enum.Material.Fabric)
	elseif kit == "scroll" then
		piece(head, Vector3.new(1.4, 0.5, 1.4), CFrame.new(0, 0.5, 0), Color3.fromRGB(92, 62, 40), Enum.Material.Fabric)
		piece(head, Vector3.new(1.9, 0.12, 1.9), CFrame.new(0, 0.3, 0), Color3.fromRGB(92, 62, 40), Enum.Material.Fabric)
		piece(hand, Vector3.new(0.5, 0.5, 2.2), CFrame.new(0, -0.3, -0.2), Color3.fromRGB(235, 220, 190))
	elseif kit == "spear" then
		piece(head, Vector3.new(1.4, 1.3, 1.4), CFrame.new(0, 0.15, 0), steel, Enum.Material.Metal)
		piece(head, Vector3.new(0.9, 0.2, 0.2), CFrame.new(0, 0.2, -0.66), Color3.fromRGB(20, 20, 24))
		piece(torso, Vector3.new(2.2, 1.6, 1.25), CFrame.new(0, 0, 0), steel, Enum.Material.Metal)
		piece(hand, Vector3.new(0.25, 8, 0.25), CFrame.new(0, 2.2, -0.4), wood, Enum.Material.Wood)
		piece(hand, Vector3.new(0.4, 1.1, 0.15), CFrame.new(0, 6.6, -0.4), steel, Enum.Material.Metal)
	end
end

local function makeStaff(def, i)
	local skin = SKIN[(i - 1) % #SKIN + 1]
	local model
	local ok = pcall(function()
		local desc = Instance.new("HumanoidDescription")
		desc.HeadColor = skin
		desc.LeftArmColor = skin
		desc.RightArmColor = skin
		desc.TorsoColor = def.shirt
		desc.LeftLegColor = def.pants
		desc.RightLegColor = def.pants
		desc.HeightScale = def.tall or 1
		model = Players:CreateHumanoidModelFromDescription(desc, Enum.HumanoidRigType.R15)
	end)
	if not ok or not model then
		model = Mobs.buildBody({ hp = 100, sp = 16, scale = 1, color = def.shirt, eye = Color3.new(1, 1, 1) }, def.name, Vector3.new(0, 0, 0))
	end
	model.Name = def.name
	local hum = model:FindFirstChildOfClass("Humanoid")
	local root = model:FindFirstChild("HumanoidRootPart")
	if not hum or not root then
		model:Destroy()
		return nil
	end
	hum.DisplayName = def.name
	hum.NameDisplayDistance = 46
	hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
	local animate = model:FindFirstChild("Animate")
	if animate then
		animate:Destroy()
	end
	if not hum:FindFirstChildOfClass("Animator") then
		Instance.new("Animator").Parent = hum
	end
	return model, hum, root
end

-- stand a model on the floor at pos, facing look, and hold it there
local function plant(model, root, pos, look, folder)
	local dir = Vector3.new(look.X - pos.X, 0, look.Z - pos.Z)
	if dir.Magnitude < 0.1 then
		dir = Vector3.new(0, 0, 1)
	end
	model:PivotTo(CFrame.lookAt(Vector3.new(pos.X, 6, pos.Z), Vector3.new(pos.X, 6, pos.Z) + dir))
	model.Parent = folder
	local box, size = model:GetBoundingBox()
	local feet = box.Position.Y - size.Y / 2
	model:PivotTo(model:GetPivot() + Vector3.new(0, pos.Y - feet, 0))
	root.Anchored = true
end

function Bots.spawnStaff(lobby, folder)
	hall = lobby
	for i, def in ipairs(lobby.staff or {}) do
		local model, hum, root = makeStaff(def, i)
		if model then
			plant(model, root, def.pos, def.look, folder)
			pcall(attachKit, model, def.kit, def.shirt)
			local b = { name = def.name, model = model, hum = hum, root = root, tracks = loadTracks(hum), staff = true, role = def.role, def = def, home = root.CFrame }
			setAnim(b, false)
			table.insert(staff, b)
		end
	end
end

-- a player used a station: the person who runs it looks up and says something
function Bots.greet(station, plr)
	for _, s in ipairs(staff) do
		if s.def.station == station and s.root.Parent then
			local hrp = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			local now = os.clock()
			if hrp and not s.talk and now > (s.greetAt or 0) then
				s.greetAt = now + 8
				s.barkAt = now + 20
				if not s.def.fixed then
					face(s, hrp.Position)
				end
				local line = pick(Talk.greet[s.role], "g" .. s.role)
				if line then
					say(s, named(line, plr))
				end
			end
			return
		end
	end
end

local function endTalk(c)
	local a, b = c.a, c.b
	a.talk, b.talk = nil, nil
	a.wait = 1 + math.random() * 2
	if b.staff then
		if b.root.Parent and not b.def.fixed then
			TweenService:Create(b.root, TweenInfo.new(0.6), { CFrame = b.home }):Play()
		end
	else
		b.wait = 2.5 + math.random() * 3
	end
end

local function lobbyLife(dt)
	local now = os.clock()
	-- conversations already under way
	for i = #convos, 1, -1 do
		local c = convos[i]
		local a, b = c.a, c.b
		local over = not (a.root.Parent and b.root.Parent)
		if not over then
			if c.i == 0 then
				-- still walking over
				if flat(a.root.Position, c.spot) < 3.5 or now > c.meet then
					if flat(a.root.Position, b.root.Position) > 15 then
						over = true
					else
						a.hum:MoveTo(a.root.Position)
						face(a, b.root.Position)
						if not (b.staff and b.def.fixed) then
							face(b, a.root.Position)
						end
						c.i = 1
						c.next = now + lineTime(c.lines[1])
						say(a, c.lines[1])
					end
				end
			elseif now >= c.next then
				c.i += 1
				local line = c.lines[c.i]
				if not line then
					over = true
				else
					c.next = now + lineTime(line)
					say(c.i % 2 == 1 and a or b, line)
				end
			end
		end
		if over then
			endTalk(c)
			table.remove(convos, i)
		end
	end
	-- now and then an adventurer walks over to someone and starts talking
	lifeT.talk -= dt
	if lifeT.talk <= 0 then
		lifeT.talk = 3 + math.random() * 5
		local free = {}
		for _, b in ipairs(lobbyBots) do
			if not b.talk and b.root.Parent then
				table.insert(free, b)
			end
		end
		if #convos < 2 and #free > 0 then
			local a = free[math.random(1, #free)]
			local best, bestD
			for _, list in ipairs({ lobbyBots, staff }) do
				for _, o in ipairs(list) do
					if o ~= a and not o.talk and o.root.Parent then
						local d = flat(o.root.Position, a.root.Position) * (0.6 + math.random() * 0.8)
						if d < 70 and (not bestD or d < bestD) then
							best, bestD = o, d
						end
					end
				end
			end
			local lines = best and (best.staff and pick(Talk.staff[best.role], "s" .. best.role) or pick(Talk.patrons, "p"))
			if lines then
				local spot
				if best.staff then
					spot = best.def.stand + Vector3.new(math.random(-10, 10) / 10, 0, math.random(-10, 10) / 10)
				else
					local away = a.root.Position - best.root.Position
					away = Vector3.new(away.X, 0, away.Z)
					spot = best.root.Position + (away.Magnitude > 0.5 and away.Unit or Vector3.new(1, 0, 0)) * 4
					best.hum:MoveTo(best.root.Position)
				end
				local c = { a = a, b = best, lines = lines, i = 0, spot = spot, meet = now + 10 }
				a.talk, best.talk = c, c
				a.hum:MoveTo(Vector3.new(spot.X, a.root.Position.Y, spot.Z))
				table.insert(convos, c)
			end
		end
	end
	-- the smith works the anvil
	for _, s in ipairs(staff) do
		if s.def.kit == "hammer" and s.root.Parent and now > (s.hamAt or 0) then
			s.hamAt = now + (s.talk and 4 or 2.2 + math.random() * 1.6)
			if not s.talk then
				local tr = s.tracks.slash
				if tr then
					tr:Play(0.1)
				end
				task.delay(0.3, function()
					if hall.sparks and hall.sparks.Parent then
						hall.sparks:Emit(12)
					end
					if hall.clang and hall.clang.Parent then
						hall.clang:Play()
					end
				end)
			end
		end
	end
	-- people notice players who come close
	lifeT.greet -= dt
	if lifeT.greet <= 0 then
		lifeT.greet = 1
		for _, plr in ipairs(Players:GetPlayers()) do
			local hrp = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			local p = hrp and hrp.Position
			if p and math.abs(p.X) < 72 and math.abs(p.Z) < 72 and p.Y < 40 and p.Y > -6 then
				for _, s in ipairs(staff) do
					if not s.talk and s.root.Parent then
						local d = flat(s.root.Position, p)
						if d < 15 and not s.def.fixed then
							face(s, p)
							s.turned = true
						elseif s.turned and d > 22 then
							s.turned = nil
							TweenService:Create(s.root, TweenInfo.new(0.6), { CFrame = s.home }):Play()
						end
						if d < 12 and now > (s.barkAt or 0) and now > (saidTo[plr] or 0) then
							s.barkAt = now + 24 + math.random() * 16
							saidTo[plr] = now + 6
							local line = pick(Talk.bark[s.role], "b" .. s.role)
							if line then
								say(s, named(line, plr))
							end
						end
					end
				end
				for _, b in ipairs(lobbyBots) do
					if not b.talk and b.root.Parent and now > (b.hiAt or 0) and flat(b.root.Position, p) < 8 then
						b.hiAt = now + 45 + math.random() * 30
						if now > (saidTo[plr] or 0) and math.random() < 0.6 then
							saidTo[plr] = now + 8
							b.hum:MoveTo(b.root.Position)
							b.wait = math.max(b.wait, 2.5)
							face(b, p)
							say(b, named(pick(Talk.toPlayer, "tp"), plr))
						end
					end
				end
			end
		end
	end
end

function Bots.stepLobby(points, dt)
	for _, b in ipairs(lobbyBots) do
		if b.root.Parent then
			local vel = b.root.AssemblyLinearVelocity
			setAnim(b, Vector3.new(vel.X, 0, vel.Z).Magnitude > 1)
			if not b.talk then
				b.wait -= dt
				if b.wait <= 0 then
					b.wait = 5 + math.random() * 9
					b.hum:MoveTo(points[math.random(1, #points)] + Vector3.new(math.random(-3, 3), 0, math.random(-3, 3)))
				end
			end
		end
	end
	-- the talking and greeting never gets to stop the rest of the game: a failure is reported once and switched off
	if not lifeT.broken then
		local ok, err = pcall(lobbyLife, dt)
		if not ok then
			lifeT.broken = true
			task.spawn(function()
				error("Lobby life: " .. tostring(err), 0)
			end)
		end
	end
end

return Bots
