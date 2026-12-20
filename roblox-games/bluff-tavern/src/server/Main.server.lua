-- Bluff Tavern: server
-- Builds the tavern, runs the dice tables (Bluff Dice rules in Shared.Rules),
-- fills empty chairs with bot players that each have a tell, and saves Wins and Coins.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local DataStoreService = game:GetService("DataStoreService")

local Rules = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Rules"))
local rng = Random.new()
local function rnd()
	return rng:NextNumber()
end

local remote = Instance.new("RemoteEvent")
remote.Name = "Bluff"
remote.Parent = ReplicatedStorage

--------------------------------------------------------------------------
-- Saving: Wins and Coins
--------------------------------------------------------------------------
local okStore, store = pcall(function()
	return DataStoreService:GetDataStore("BluffTavern_v1")
end)
if not okStore then
	store = nil
end

local function stat(player, name)
	local ls = player:FindFirstChild("leaderstats")
	return ls and ls:FindFirstChild(name)
end
local function addStat(player, name, n)
	local v = stat(player, name)
	if v then
		v.Value += n
	end
end

Players.PlayerAdded:Connect(function(player)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	for _, n in ipairs({ "Wins", "Coins" }) do
		local v = Instance.new("IntValue")
		v.Name = n
		v.Parent = ls
	end
	ls.Parent = player
	if store then
		local ok, saved = pcall(function()
			return store:GetAsync("p" .. player.UserId)
		end)
		if ok and type(saved) == "table" then
			stat(player, "Wins").Value = saved.Wins or 0
			stat(player, "Coins").Value = saved.Coins or 0
		end
	end
end)
local function save(player)
	if not store or not stat(player, "Wins") then
		return
	end
	local d = { Wins = stat(player, "Wins").Value, Coins = stat(player, "Coins").Value }
	pcall(function()
		store:SetAsync("p" .. player.UserId, d)
	end)
end
Players.PlayerRemoving:Connect(save)
game:BindToClose(function()
	for _, p in ipairs(Players:GetPlayers()) do
		save(p)
	end
end)

--------------------------------------------------------------------------
-- The tavern
--------------------------------------------------------------------------
local WOOD = Color3.fromRGB(110, 70, 42)
local DARK = Color3.fromRGB(60, 38, 24)
local map = Instance.new("Folder")
map.Name = "Tavern"
map.Parent = workspace

local function part(props, parent)
	local p = Instance.new(props.ClassName or "Part")
	props.ClassName = nil
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	for k, v in pairs(props) do
		p[k] = v
	end
	p.Parent = parent or map
	return p
end

local function sign(parentPart, face, text, size, color)
	local sg = Instance.new("SurfaceGui")
	sg.Face = face
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 30
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Size = UDim2.fromScale(1, 1)
	t.Font = Enum.Font.Fondamento
	t.TextScaled = true
	t.TextWrapped = true
	t.TextColor3 = color or Color3.fromRGB(255, 220, 150)
	t.Text = text
	t.Parent = sg
	local c = Instance.new("UITextSizeConstraint")
	c.MaxTextSize = size or 60
	c.Parent = t
	sg.Parent = parentPart
	return t
end

-- floor, walls, beams
part({ Name = "Floor", Size = Vector3.new(120, 1, 100), Position = Vector3.new(0, -0.5, 0), Material = Enum.Material.WoodPlanks, Color = WOOD })
for _, w in ipairs({
	{ Vector3.new(120, 22, 2), Vector3.new(0, 11, -50) },
	{ Vector3.new(120, 22, 2), Vector3.new(0, 11, 50) },
	{ Vector3.new(2, 22, 100), Vector3.new(-60, 11, 0) },
	{ Vector3.new(2, 22, 100), Vector3.new(60, 11, 0) },
}) do
	part({ Size = w[1], Position = w[2], Material = Enum.Material.Brick, Color = Color3.fromRGB(92, 60, 48) })
end
part({ Name = "Roof", Size = Vector3.new(120, 1, 100), Position = Vector3.new(0, 22.5, 0), Material = Enum.Material.WoodPlanks, Color = DARK })
for x = -45, 45, 15 do
	part({ Size = Vector3.new(1.5, 1.5, 100), Position = Vector3.new(x, 21, 0), Material = Enum.Material.Wood, Color = DARK })
end

-- the bar along the back wall
part({ Name = "Bar", Size = Vector3.new(40, 4, 4), Position = Vector3.new(0, 2, -42), Material = Enum.Material.Wood, Color = DARK })
part({ Size = Vector3.new(42, 0.6, 5), Position = Vector3.new(0, 4.3, -42), Material = Enum.Material.Wood, Color = WOOD })
local board = part({ Name = "Sign", Size = Vector3.new(30, 6, 0.6), Position = Vector3.new(0, 15, -48.8), Material = Enum.Material.Wood, Color = DARK })
sign(board, Enum.NormalId.Back, "🎲 BLUFF TAVERN 🎲", 90)
-- shelves of bottles for looks
for i = -8, 8 do
	part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(1.6, 0.6, 0.6), CFrame = CFrame.new(i * 2, 9, -48) * CFrame.Angles(0, 0, math.rad(90)),
		Material = Enum.Material.Glass, Transparency = 0.25, Color = ({ Color3.fromRGB(60, 140, 70), Color3.fromRGB(150, 60, 40), Color3.fromRGB(200, 160, 60) })[(i % 3) + 1] })
end
part({ Size = Vector3.new(40, 0.4, 1.5), Position = Vector3.new(0, 8.1, -48.2), Material = Enum.Material.Wood, Color = WOOD })

-- how to play board on the side wall
local rulesBoard = part({ Name = "HowToPlay", Size = Vector3.new(0.6, 12, 18), Position = Vector3.new(-58.8, 8, 0), Material = Enum.Material.Wood, Color = DARK })
sign(rulesBoard, Enum.NormalId.Right, "HOW TO PLAY\n\nSit at a table. Everyone rolls 5 hidden dice.\nBet how many of a number are on the WHOLE table.\nRaise the bet, or call LIAR!\nWrong call or caught lying = lose a die.\nSPOT ON = exactly right: win a die back.\nOnes are wild. Last one with dice wins.\n\nThe regulars each have a tell...", 34)

-- lanterns
local function lantern(pos)
	local l = part({ Size = Vector3.new(1.2, 1.6, 1.2), Position = pos, Material = Enum.Material.Neon, Color = Color3.fromRGB(255, 170, 70) })
	local light = Instance.new("PointLight")
	light.Range = 26
	light.Brightness = 1.6
	light.Color = Color3.fromRGB(255, 170, 90)
	light.Shadows = true
	light.Parent = l
	part({ Size = Vector3.new(0.2, 20.2 - pos.Y, 0.2), Position = Vector3.new(pos.X, (pos.Y + 21) / 2, pos.Z), Color = Color3.fromRGB(30, 30, 30) })
end
for _, p in ipairs({ Vector3.new(-22, 14, -14), Vector3.new(22, 14, -14), Vector3.new(-22, 14, 18), Vector3.new(22, 14, 18), Vector3.new(0, 15, -34), Vector3.new(0, 15, 34) }) do
	lantern(p)
end
-- fireplace
part({ Size = Vector3.new(12, 10, 3), Position = Vector3.new(0, 5, 48), Material = Enum.Material.Slate, Color = Color3.fromRGB(70, 70, 75) })
local fireSpot = part({ Size = Vector3.new(6, 1, 2), Position = Vector3.new(0, 1, 46.5), Material = Enum.Material.Neon, Color = Color3.fromRGB(255, 100, 30) })
local fire = Instance.new("Fire")
fire.Size = 6
fire.Heat = 8
fire.Parent = fireSpot
local fireLight = Instance.new("PointLight")
fireLight.Range = 30
fireLight.Color = Color3.fromRGB(255, 120, 50)
fireLight.Brightness = 2
fireLight.Parent = fireSpot

local spawnPad = Instance.new("SpawnLocation")
spawnPad.Anchored = true
spawnPad.Size = Vector3.new(10, 0.4, 10)
spawnPad.Position = Vector3.new(0, 0.2, 38)
spawnPad.Material = Enum.Material.Fabric
spawnPad.Color = Color3.fromRGB(120, 30, 30)
spawnPad.Duration = 0
spawnPad.Parent = map

--------------------------------------------------------------------------
-- Dice parts (shown on the table when the cups lift)
--------------------------------------------------------------------------
local PIPS = { [1] = { 5 }, [2] = { 1, 9 }, [3] = { 1, 5, 9 }, [4] = { 1, 3, 7, 9 }, [5] = { 1, 3, 5, 7, 9 }, [6] = { 1, 3, 4, 6, 7, 9 } }
local function makeDie(face, cf, hit, parent)
	local d = part({ Name = "Die", Size = Vector3.new(0.9, 0.9, 0.9), CFrame = cf, Material = Enum.Material.SmoothPlastic, Color = Color3.fromRGB(250, 245, 230), CanCollide = false }, parent)
	local sg = Instance.new("SurfaceGui")
	sg.Face = Enum.NormalId.Top
	sg.CanvasSize = Vector2.new(90, 90)
	sg.LightInfluence = 0
	for _, i in ipairs(PIPS[face]) do
		local f = Instance.new("Frame")
		f.Size = UDim2.fromScale(0.2, 0.2)
		f.Position = UDim2.fromScale(0.1 + ((i - 1) % 3) * 0.3, 0.1 + math.floor((i - 1) / 3) * 0.3)
		f.BackgroundColor3 = face == 1 and Color3.fromRGB(210, 30, 30) or Color3.fromRGB(30, 20, 15)
		f.BorderSizePixel = 0
		Instance.new("UICorner", f).CornerRadius = UDim.new(1, 0)
		f.Parent = sg
	end
	sg.Parent = d
	if hit then
		local box = Instance.new("SelectionBox")
		box.Adornee = d
		box.Color3 = Color3.fromRGB(80, 255, 120)
		box.LineThickness = 0.05
		box.Parent = d
	else
		d.Transparency = 0.35
	end
	return d
end

--------------------------------------------------------------------------
-- Bot players
--------------------------------------------------------------------------
local function bubble(head, text)
	if not head then
		return
	end
	local old = head:FindFirstChild("Bubble")
	if old then
		old:Destroy()
	end
	local bb = Instance.new("BillboardGui")
	bb.Name = "Bubble"
	bb.Size = UDim2.fromOffset(170, 40)
	bb.StudsOffset = Vector3.new(0, 2.6, 0)
	bb.AlwaysOnTop = true
	bb.MaxDistance = 70
	local t = Instance.new("TextLabel")
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundColor3 = Color3.new(1, 1, 1)
	t.TextColor3 = Color3.fromRGB(20, 20, 20)
	t.Font = Enum.Font.GothamBold
	t.TextScaled = true
	t.Text = text
	Instance.new("UICorner", t).CornerRadius = UDim.new(0, 12)
	local pad = Instance.new("UIPadding", t)
	pad.PaddingLeft, pad.PaddingRight = UDim.new(0, 8), UDim.new(0, 8)
	t.Parent = bb
	bb.Parent = head
	task.delay(2.6, function()
		if bb.Parent then
			bb:Destroy()
		end
	end)
end

local SKIN = { Color3.fromRGB(255, 205, 160), Color3.fromRGB(200, 150, 110), Color3.fromRGB(140, 95, 65), Color3.fromRGB(90, 60, 40) }
local SHIRT = { Color3.fromRGB(150, 40, 40), Color3.fromRGB(40, 90, 150), Color3.fromRGB(60, 120, 60), Color3.fromRGB(90, 60, 130), Color3.fromRGB(180, 140, 40) }

local function makeBot(persona, seat)
	local model
	local ok = pcall(function()
		local desc = Instance.new("HumanoidDescription")
		local skin = SKIN[rng:NextInteger(1, #SKIN)]
		local shirt = SHIRT[rng:NextInteger(1, #SHIRT)]
		desc.HeadColor, desc.LeftArmColor, desc.RightArmColor = skin, skin, skin
		desc.TorsoColor = shirt
		desc.LeftLegColor, desc.RightLegColor = Color3.fromRGB(50, 45, 40), Color3.fromRGB(50, 45, 40)
		model = Players:CreateHumanoidModelFromDescription(desc, Enum.HumanoidRigType.R15)
	end)
	if not ok or not model then
		-- simple stand-in if the rig can't be made
		model = Instance.new("Model")
		local torso = part({ Name = "HumanoidRootPart", Size = Vector3.new(2, 2, 1), Color = SHIRT[1] }, model)
		local head = part({ Name = "Head", Size = Vector3.new(1.2, 1.2, 1.2), Color = SKIN[1] }, model)
		head.CFrame = torso.CFrame * CFrame.new(0, 1.6, 0)
		Instance.new("Humanoid").Parent = model
		model.PrimaryPart = torso
		model:PivotTo(seat.CFrame * CFrame.new(0, 1.5, 0))
		model.Name = persona.name
		model.Parent = workspace
		return model
	end
	model.Name = persona.name
	local hum = model:FindFirstChildOfClass("Humanoid")
	hum.DisplayName = "🎲 " .. persona.name
	hum.NameDisplayDistance = 60
	model:PivotTo(seat.CFrame * CFrame.new(0, 3, 0))
	model.Parent = workspace
	task.defer(function()
		if seat.Occupant == nil and hum.Parent then
			seat:Sit(hum)
		end
	end)
	return model
end

--------------------------------------------------------------------------
-- Tables
--------------------------------------------------------------------------
local TABLE_SPOTS = { Vector3.new(-22, 0, -14), Vector3.new(22, 0, -14), Vector3.new(-22, 0, 18), Vector3.new(22, 0, 18) }
local tables = {}

local function buildTable(id, c)
	local model = Instance.new("Model")
	model.Name = "Table" .. id
	model.Parent = map
	part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.6, 9, 9), CFrame = CFrame.new(c + Vector3.new(0, 3.2, 0)) * CFrame.Angles(0, 0, math.rad(90)), Material = Enum.Material.Wood, Color = WOOD }, model)
	part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.2, 7.4, 7.4), CFrame = CFrame.new(c + Vector3.new(0, 3.55, 0)) * CFrame.Angles(0, 0, math.rad(90)), Material = Enum.Material.Fabric, Color = Color3.fromRGB(30, 90, 50) }, model)
	part({ Size = Vector3.new(1.2, 3, 1.2), Position = c + Vector3.new(0, 1.5, 0), Material = Enum.Material.Wood, Color = DARK }, model)
	local T = { id = id, center = c, seats = {}, cups = {}, cupHome = {}, entries = {}, phase = "waiting", log = "Sit down to play", reveal = nil }
	for k = 1, Rules.SEATS do
		local a = math.rad(90 * (k - 1) + 45)
		local dir = Vector3.new(math.cos(a), 0, math.sin(a))
		local seatPos = c + dir * 6.2 + Vector3.new(0, 1.6, 0)
		local seat = part({ ClassName = "Seat", Name = "Seat" .. k, Size = Vector3.new(2.4, 0.6, 2.4), Material = Enum.Material.Wood, Color = DARK,
			CFrame = CFrame.lookAt(seatPos, Vector3.new(c.X, seatPos.Y, c.Z)) }, model)
		part({ Size = Vector3.new(2.4, 3, 0.4), CFrame = seat.CFrame * CFrame.new(0, 1.6, 1.1), Material = Enum.Material.Wood, Color = DARK }, model)
		part({ Size = Vector3.new(0.4, 1.6, 0.4), CFrame = seat.CFrame * CFrame.new(0, -0.9, 0), Material = Enum.Material.Wood, Color = DARK }, model)
		local cupPos = c + dir * 2.7 + Vector3.new(0, 4.4, 0)
		local cup = part({ Shape = Enum.PartType.Cylinder, Name = "Cup" .. k, Size = Vector3.new(1.6, 1.7, 1.7), CFrame = CFrame.new(cupPos) * CFrame.Angles(0, 0, math.rad(90)),
			Material = Enum.Material.Leather, Color = Color3.fromRGB(90, 40, 20), Transparency = 1, CanCollide = false }, model)
		T.seats[k], T.cups[k], T.cupHome[k] = seat, cup, cup.CFrame
	end
	-- floating status above the table
	local anchor = part({ Name = "StatusAnchor", Size = Vector3.new(1, 1, 1), Position = c + Vector3.new(0, 9, 0), Transparency = 1, CanCollide = false, CanQuery = false }, model)
	local bb = Instance.new("BillboardGui")
	bb.Size = UDim2.fromOffset(300, 70)
	bb.MaxDistance = 90
	bb.LightInfluence = 0
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Size = UDim2.fromScale(1, 1)
	t.Font = Enum.Font.GothamBold
	t.TextScaled = true
	t.TextColor3 = Color3.fromRGB(255, 225, 160)
	t.TextStrokeTransparency = 0.3
	t.Text = "🎲 Table " .. id .. "\nSit down to play"
	t.Parent = bb
	bb.Parent = anchor
	T.status = t
	T.dieFolder = Instance.new("Folder")
	T.dieFolder.Name = "Dice"
	T.dieFolder.Parent = model
	return T
end

local function humansIn(T)
	local n = 0
	for _, e in pairs(T.entries) do
		if e.player and e.player.Parent == Players then
			n += 1
		end
	end
	return n
end
local function aliveSeats(T)
	local t = {}
	for k = 1, Rules.SEATS do
		local e = T.entries[k]
		if e and e.n > 0 then
			table.insert(t, k)
		end
	end
	return t
end
local function totalDice(T)
	local n = 0
	for _, e in pairs(T.entries) do
		n += e.n
	end
	return n
end
local function nextAlive(T, k)
	for i = 1, Rules.SEATS do
		local j = (k + i - 1) % Rules.SEATS + 1
		local e = T.entries[j]
		if e and e.n > 0 then
			return j
		end
	end
	return k
end

-- send each seated player the table (and only their own dice)
local function push(T)
	local seats = {}
	for k = 1, Rules.SEATS do
		local e = T.entries[k]
		seats[k] = e and { name = e.name, n = e.n, bot = e.bot ~= nil, userId = e.player and e.player.UserId or 0 } or false
	end
	local base = {
		id = T.id, phase = T.phase, seats = seats, turn = T.turn, bid = T.bid, bidder = T.bidder,
		log = T.log, turnEnds = T.turnEnds, total = totalDice(T), reveal = T.reveal,
	}
	for k = 1, Rules.SEATS do
		local e = T.entries[k]
		if e and e.player and e.player.Parent == Players then
			local copy = table.clone(base)
			copy.me = k
			copy.dice = e.dice
			remote:FireClient(e.player, "state", copy)
		end
	end
	-- the sign above the table, for anyone walking past
	local line
	if T.phase == "waiting" then
		line = "Sit down to play"
	elseif T.phase == "countdown" then
		line = T.log
	elseif T.bid then
		local who = T.entries[T.bidder]
		line = (who and who.name or "?") .. " bets " .. T.bid.q .. " × " .. T.bid.f .. "s"
	else
		line = T.log
	end
	T.status.Text = "🎲 Table " .. T.id .. "  ·  " .. totalDice(T) .. " dice\n" .. line
end

local function setLog(T, text)
	T.log = text
	push(T)
end

local function standUp(player)
	local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
	if hum then
		hum.Sit = false
		hum.Jump = true
	end
end

local function clearBots(T)
	for k = 1, Rules.SEATS do
		local e = T.entries[k]
		if e and e.bot then
			if e.model then
				e.model:Destroy()
			end
			T.entries[k] = nil
		end
	end
end

local function watchSeat(T, k)
	local seat = T.seats[k]
	seat:GetPropertyChangedSignal("Occupant"):Connect(function()
		local hum = seat.Occupant
		local player = hum and Players:GetPlayerFromCharacter(hum.Parent)
		local e = T.entries[k]
		if player then
			if T.phase == "playing" or T.phase == "over" then
				if not (e and e.player == player) then
					remote:FireClient(player, "toast", "A game is on at this table. Wait for it to end, or try another table.")
					task.defer(standUp, player)
				end
				return
			end
			-- already sitting somewhere else? leave that seat
			for _, other in ipairs(tables) do
				for j, oe in pairs(other.entries) do
					if oe.player == player and (other ~= T or j ~= k) then
						other.entries[j] = nil
						push(other)
					end
				end
			end
			T.entries[k] = { player = player, name = player.DisplayName, n = Rules.START_DICE, dice = {} }
			push(T)
		elseif hum == nil and e and e.player then
			-- a player stood up
			if T.phase == "playing" then
				e.n, e.dice = 0, {}
				T.entries[k] = { name = e.name .. " (left)", n = 0, dice = {}, left = true }
				setLog(T, e.name .. " left the table")
			else
				T.entries[k] = nil
				push(T)
			end
			remote:FireClient(e.player, "left")
		end
	end)
end

--------------------------------------------------------------------------
-- Playing
--------------------------------------------------------------------------
local function liftCups(T, up)
	for k, cup in ipairs(T.cups) do
		local e = T.entries[k]
		local goal = up and (T.cupHome[k] + Vector3.new(0, 2.5, 0)) or T.cupHome[k]
		cup.Transparency = (e and e.n > 0) and 0 or 1
		TweenService:Create(cup, TweenInfo.new(0.5, Enum.EasingStyle.Back), { CFrame = goal }):Play()
	end
end

local function showDice(T, face)
	T.dieFolder:ClearAllChildren()
	for k = 1, Rules.SEATS do
		local e = T.entries[k]
		if e and #e.dice > 0 then
			local a = math.rad(90 * (k - 1) + 45)
			local dir = Vector3.new(math.cos(a), 0, math.sin(a))
			local side = Vector3.new(-dir.Z, 0, dir.X)
			for i, d in ipairs(e.dice) do
				local pos = T.center + dir * 2.7 + side * ((i - (#e.dice + 1) / 2) * 1.05) + Vector3.new(0, 4.1, 0)
				local yaw = CFrame.lookAt(pos, pos + dir)
				makeDie(d, yaw, d == face or d == 1, T.dieFolder)
			end
		end
	end
end

local function waitHuman(T, k)
	local e = T.entries[k]
	T.pending = { seat = k, action = nil }
	T.turnEnds = workspace:GetServerTimeNow() + Rules.TURN_SECONDS
	push(T)
	local deadline = os.clock() + Rules.TURN_SECONDS
	while os.clock() < deadline do
		if T.pending.action then
			break
		end
		if T.entries[k] ~= e or e.n == 0 or not e.player or e.player.Parent ~= Players then
			break
		end
		task.wait(0.1)
	end
	local a = T.pending.action
	T.pending, T.turnEnds = nil, nil
	if a then
		return a
	end
	if T.entries[k] ~= e or e.n == 0 then
		return { kind = "skip" }
	end
	-- out of time: the smallest raise, or a call if the bet is already huge
	if T.bid and T.bid.q > totalDice(T) / 2 then
		return { kind = "liar", auto = true }
	end
	return { kind = "bid", bid = Rules.smallestRaise(T.bid), auto = true }
end

local function botTurn(T, k)
	local e = T.entries[k]
	local kind, b, info = Rules.botMove(e.bot, e.dice, totalDice(T), T.bid, rnd)
	local head = e.model and e.model:FindFirstChild("Head")
	if info.wait > 2 then
		bubble(head, "...")
	end
	task.wait(info.wait)
	if info.talk then
		bubble(head, info.talk)
	end
	if kind ~= "bid" then
		bubble(head, kind == "liar" and "LIAR!" or "Spot on!")
	end
	return { kind = kind, bid = b }
end

local function playRound(T, first)
	for _, k in ipairs(aliveSeats(T)) do
		local e = T.entries[k]
		e.dice = {}
		for i = 1, e.n do
			e.dice[i] = rng:NextInteger(1, 6)
		end
		table.sort(e.dice)
	end
	T.bid, T.bidder, T.reveal, T.turn = nil, nil, nil, first
	T.dieFolder:ClearAllChildren()
	liftCups(T, false)
	setLog(T, "New round! " .. totalDice(T) .. " dice on the table")
	task.wait(1.5)

	while true do
		if #aliveSeats(T) < 2 or humansIn(T) == 0 then
			return nil
		end
		local k = T.turn
		local e = T.entries[k]
		if not e or e.n == 0 then
			T.turn = nextAlive(T, k)
			continue
		end
		push(T)
		local a = e.bot and botTurn(T, k) or waitHuman(T, k)
		if a.kind == "skip" then
			T.turn = nextAlive(T, k)
			continue
		end
		if a.kind == "bid" and a.bid and Rules.higher(a.bid, T.bid) then
			T.bid, T.bidder = a.bid, k
			T.log = e.name .. (a.auto and " (out of time)" or "") .. " bets " .. a.bid.q .. " × " .. a.bid.f .. "s"
			T.turn = nextAlive(T, k)
		elseif (a.kind == "liar" or a.kind == "spot") and T.bid then
			-- show everything
			local all = {}
			for _, s in ipairs(aliveSeats(T)) do
				table.insert(all, T.entries[s].dice)
			end
			local holds, count = Rules.check(all, T.bid)
			local reveal = {}
			for s = 1, Rules.SEATS do
				local se = T.entries[s]
				reveal[s] = se and se.dice or false
			end
			T.reveal = reveal
			liftCups(T, true)
			showDice(T, T.bid.f)
			local bidder = T.entries[T.bidder]
			local loser, gainer, text
			if a.kind == "liar" then
				if holds then
					loser, text = k, ("%d × %ds on the table. The bet was TRUE!"):format(count, T.bid.f)
				else
					loser, text = T.bidder, ("Only %d × %ds. %s was bluffing!"):format(count, T.bid.f, bidder and bidder.name or "?")
				end
			else
				if count == T.bid.q then
					gainer, text = k, ("Exactly %d! SPOT ON!"):format(count)
				else
					loser, text = k, ("%d on the table, not %d."):format(count, T.bid.q)
				end
			end
			T.log = e.name .. (a.kind == "liar" and " calls LIAR! " or " calls SPOT ON! ") .. text
			push(T)
			task.wait(2.2)
			if loser then
				local le = T.entries[loser]
				if le and le.n > 0 then
					le.n -= 1
					if le.n == 0 then
						T.log = le.name .. " is out of dice!"
						if le.player then
							addStat(le.player, "Coins", 5)
						end
					else
						T.log = le.name .. " loses a die"
					end
				end
			elseif gainer then
				local ge = T.entries[gainer]
				if ge and ge.n < Rules.MAX_DICE then
					ge.n += 1
				end
				T.log = e.name .. " wins a die back"
			end
			push(T)
			task.wait(2.6)
			T.reveal = nil
			local nextFirst = loser or k
			if not T.entries[nextFirst] or T.entries[nextFirst].n == 0 then
				nextFirst = nextAlive(T, nextFirst)
			end
			return nextFirst
		else
			-- an action that doesn't fit (e.g. LIAR with no bet): treat as smallest raise
			T.bid, T.bidder = Rules.smallestRaise(T.bid), k
			T.log = e.name .. " bets " .. T.bid.q .. " × " .. T.bid.f .. "s"
			T.turn = nextAlive(T, k)
		end
	end
end

local function runTable(T)
	while true do
		-- wait for a player to sit
		T.phase = "waiting"
		T.bid, T.bidder, T.turn, T.reveal = nil, nil, nil, nil
		push(T)
		while humansIn(T) == 0 do
			task.wait(0.5)
		end
		-- countdown so friends can sit too
		T.phase = "countdown"
		local cancelled = false
		for t = 8, 1, -1 do
			if humansIn(T) == 0 then
				cancelled = true
				break
			end
			setLog(T, "Starting in " .. t .. "... (bots fill empty chairs)")
			task.wait(1)
		end
		if not cancelled then
			-- fill empty chairs with regulars
			local pool = table.clone(Rules.BOTS)
			for k = 1, Rules.SEATS do
				if not T.entries[k] and #pool > 0 then
					local persona = table.remove(pool, rng:NextInteger(1, #pool))
					T.entries[k] = { bot = persona, name = persona.name, n = Rules.START_DICE, dice = {}, model = makeBot(persona, T.seats[k]) }
				end
			end
			for _, e in pairs(T.entries) do
				e.n = Rules.START_DICE
			end
			T.phase = "playing"
			local alive = aliveSeats(T)
			local first = alive[rng:NextInteger(1, #alive)]
			while first do
				first = playRound(T, first)
				if #aliveSeats(T) < 2 or humansIn(T) == 0 then
					break
				end
			end
			-- result
			T.phase = "over"
			local alive2 = aliveSeats(T)
			local w = alive2[1] and T.entries[alive2[1]]
			if w and #alive2 == 1 then
				T.log = "🏆 " .. w.name .. " wins the table!"
				if w.player then
					addStat(w.player, "Wins", 1)
					addStat(w.player, "Coins", 30)
					remote:FireClient(w.player, "win")
				elseif w.model then
					bubble(w.model:FindFirstChild("Head"), "Better luck next time 😏")
				end
			else
				T.log = "Game over"
			end
			push(T)
			task.wait(6)
			T.dieFolder:ClearAllChildren()
			for k, cup in ipairs(T.cups) do
				cup.CFrame = T.cupHome[k]
				cup.Transparency = 1
			end
			clearBots(T)
			-- players who left mid-game free their seats
			for k = 1, Rules.SEATS do
				local e = T.entries[k]
				if e and (e.left or not e.player or e.player.Parent ~= Players or T.seats[k].Occupant == nil) then
					T.entries[k] = nil
				end
			end
			for _, e in pairs(T.entries) do
				e.n, e.dice = Rules.START_DICE, {}
			end
		end
	end
end

for i, c in ipairs(TABLE_SPOTS) do
	local T = buildTable(i, c)
	tables[i] = T
	for k = 1, Rules.SEATS do
		watchSeat(T, k)
	end
	task.spawn(runTable, T)
end

-- moves from players
remote.OnServerEvent:Connect(function(player, kind, q, f)
	for _, T in ipairs(tables) do
		local p = T.pending
		if p and not p.action then
			local e = T.entries[p.seat]
			if e and e.player == player then
				if kind == "bid" and type(q) == "number" and type(f) == "number" then
					local b = { q = math.floor(q), f = math.floor(f) }
					if Rules.higher(b, T.bid) and b.q <= totalDice(T) then
						p.action = { kind = "bid", bid = b }
					end
				elseif (kind == "liar" or kind == "spot") and T.bid then
					p.action = { kind = kind }
				end
				return
			end
		end
	end
end)

Players.PlayerRemoving:Connect(function(player)
	for _, T in ipairs(tables) do
		for k, e in pairs(T.entries) do
			if e.player == player then
				if T.phase == "playing" then
					T.entries[k] = { name = e.name .. " (left)", n = 0, dice = {}, left = true }
				else
					T.entries[k] = nil
				end
				push(T)
			end
		end
	end
end)
