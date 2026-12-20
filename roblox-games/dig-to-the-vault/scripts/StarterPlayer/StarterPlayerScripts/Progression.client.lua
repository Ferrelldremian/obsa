-- Dig to the Vault: Prestige menu, perk shop, sound effects and pickaxe swing trails
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local SoundService = game:GetService("SoundService")
local RunService = game:GetService("RunService")

local player = Players.LocalPlayer
local Config = require(ReplicatedStorage:WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local function R(name)
	return Remotes:WaitForChild(name)
end
local PrestigeRE, PerkRE = R("Prestige"), R("BuyPerk")

local FONT = Enum.Font.FredokaOne
local WHITE = Color3.new(1, 1, 1)
local PINK = Color3.fromRGB(255, 120, 220)
local TOKEN = Color3.fromRGB(120, 230, 255)

--------------------------------------------------------------------------
-- Sounds: Sound objects in SoundService > SFX named Dig, Break, Rare, Cash,
-- Boom, Zap and Fanfare. Any that are missing are simply skipped.
--------------------------------------------------------------------------
local function sfx(name, volume)
	local folder = SoundService:FindFirstChild("SFX") or SoundService
	local s = folder and folder:FindFirstChild(name)
	if not (s and s:IsA("Sound")) then
		return
	end
	local c = s:Clone()
	c.Volume = (volume or 1) * s.Volume
	c.PlaybackSpeed = s.PlaybackSpeed * (0.93 + math.random() * 0.14)
	c.Name = "PlayingSFX"
	c.Parent = SoundService
	c:Play()
	task.delay(8, function()
		c:Destroy()
	end)
end

R("Swing").OnClientEvent:Connect(function(who, interval)
	local char = who and who.Character
	local pick = char and char:FindFirstChild("Pickaxe")
	local trail = pick and pick:FindFirstChild("SwingTrail", true)
	if trail then
		trail.Enabled = true
		task.delay(math.clamp(interval or 0.4, 0.16, 0.5), function()
			trail.Enabled = false
		end)
	end
	if who == player then
		sfx("Dig", 0.6)
	end
end)
R("BlockFX").OnClientEvent:Connect(function(list)
	local big = false
	for _, fx in ipairs(list) do
		if fx[4] then
			big = true
		end
	end
	if big then
		sfx("Rare", 1)
	else
		sfx("Break", 0.5)
	end
end)
R("Sold").OnClientEvent:Connect(function()
	sfx("Cash", 0.8)
end)
R("Shake").OnClientEvent:Connect(function()
	sfx("Boom", 0.9)
end)
R("SuperDig").OnClientEvent:Connect(function()
	sfx("Zap", 0.9)
end)
R("Banner").OnClientEvent:Connect(function(_, _, kind)
	if kind ~= "info" then
		sfx("Fanfare", 0.8)
	end
end)

--------------------------------------------------------------------------
-- UI helpers
--------------------------------------------------------------------------
local function tween(o, t, props, style, dir)
	local tw = TweenService:Create(o, TweenInfo.new(t, style or Enum.EasingStyle.Quad, dir or Enum.EasingDirection.Out), props)
	tw:Play()
	return tw
end

local function corner(p, r)
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, r or 10)
	c.Parent = p
end

local function new(class, parent, props)
	local o = Instance.new(class)
	if o:IsA("TextLabel") or o:IsA("TextButton") then
		o.Font = FONT
		o.TextScaled = true
		o.TextColor3 = WHITE
		o.BorderSizePixel = 0
		local s = Instance.new("UIStroke")
		s.Thickness = 1.5
		s.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual
		s.Parent = o
	end
	if o:IsA("Frame") then
		o.BorderSizePixel = 0
	end
	for k, v in pairs(props or {}) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function button(parent, text, color, props)
	local b = new("TextButton", parent, props)
	b.Text = text
	b.BackgroundColor3 = color
	b.AutoButtonColor = true
	corner(b, 10)
	local p = Instance.new("UIPadding")
	p.PaddingTop, p.PaddingBottom = UDim.new(0, 6), UDim.new(0, 6)
	p.PaddingLeft, p.PaddingRight = UDim.new(0, 6), UDim.new(0, 6)
	p.Parent = b
	local s = Instance.new("UIScale")
	s.Parent = b
	b.MouseEnter:Connect(function()
		tween(s, 0.12, { Scale = 1.06 })
	end)
	b.MouseLeave:Connect(function()
		tween(s, 0.12, { Scale = 1 })
	end)
	b.MouseButton1Down:Connect(function()
		tween(s, 0.08, { Scale = 0.9 })
	end)
	b.MouseButton1Up:Connect(function()
		tween(s, 0.2, { Scale = 1 }, Enum.EasingStyle.Back)
	end)
	return b
end

local gui = Instance.new("ScreenGui")
gui.Name = "ProgressionUI"
gui.ResetOnSpawn = false
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

-- Status line under the stats panel + PRESTIGE button under the left buttons
local status = new("TextLabel", gui, {
	BackgroundTransparency = 1,
	Position = UDim2.fromOffset(18, 170),
	Size = UDim2.fromOffset(222, 22),
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = PINK,
})
local openBtn = button(gui, "👑 PRESTIGE", Color3.fromRGB(200, 70, 160), {
	Position = UDim2.new(0, 10, 0.55, 151),
	Size = UDim2.fromOffset(120, 50),
})

--------------------------------------------------------------------------
-- Prestige panel
--------------------------------------------------------------------------
local panel = new("Frame", gui, {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromScale(0.6, 0.8),
	BackgroundColor3 = Color3.fromRGB(30, 22, 38),
	BackgroundTransparency = 0.04,
	Visible = false,
	ZIndex = 10,
})
corner(panel, 16)
local edge = Instance.new("UIStroke")
edge.Thickness = 3
edge.Color = PINK
edge.Parent = panel
local lim = Instance.new("UISizeConstraint")
lim.MinSize = Vector2.new(330, 320)
lim.MaxSize = Vector2.new(640, 520)
lim.Parent = panel
local panelScale = Instance.new("UIScale")
panelScale.Parent = panel

new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -70, 0, 40),
	Position = UDim2.fromOffset(14, 8),
	Text = "👑 PRESTIGE",
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = PINK,
	ZIndex = 11,
})
local closeBtn = button(panel, "X", Color3.fromRGB(200, 60, 60), { Size = UDim2.fromOffset(40, 40), Position = UDim2.new(1, -50, 0, 8), ZIndex = 11 })
local info = new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -28, 0, 56),
	Position = UDim2.fromOffset(14, 52),
	TextWrapped = true,
	TextColor3 = Color3.fromRGB(230, 230, 240),
	ZIndex = 11,
})
local bar = new("Frame", panel, { Size = UDim2.new(1, -28, 0, 24), Position = UDim2.fromOffset(14, 114), BackgroundColor3 = Color3.fromRGB(60, 50, 70), ZIndex = 11 })
corner(bar, 8)
local fill = new("Frame", bar, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = PINK, ZIndex = 12 })
corner(fill, 8)
local barText = new("TextLabel", bar, { BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ZIndex = 13 })
local goBtn = button(panel, "", Color3.fromRGB(90, 70, 100), { Size = UDim2.new(1, -28, 0, 46), Position = UDim2.fromOffset(14, 146), ZIndex = 11 })
local tokenLabel = new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -28, 0, 26),
	Position = UDim2.fromOffset(14, 200),
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = TOKEN,
	ZIndex = 11,
})
local list = new("ScrollingFrame", panel, {
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	Position = UDim2.fromOffset(14, 232),
	Size = UDim2.new(1, -28, 1, -244),
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	ScrollBarThickness = 6,
	ZIndex = 11,
})
local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 6)
listLayout.Parent = list

local rows = {}
for _, pk in ipairs(Config.PrestigePerks) do
	local r = new("Frame", list, { Size = UDim2.new(1, -8, 0, 56), BackgroundColor3 = Color3.fromRGB(55, 42, 66), ZIndex = 11 })
	corner(r, 10)
	local title = new("TextLabel", r, {
		BackgroundTransparency = 1,
		Size = UDim2.new(0.62, 0, 0.55, 0),
		Position = UDim2.fromOffset(10, 3),
		TextXAlignment = Enum.TextXAlignment.Left,
		ZIndex = 12,
	})
	new("TextLabel", r, {
		BackgroundTransparency = 1,
		Size = UDim2.new(0.62, 0, 0.36, 0),
		Position = UDim2.new(0, 10, 0.58, 0),
		Text = pk.info,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextColor3 = Color3.fromRGB(190, 190, 200),
		ZIndex = 12,
	})
	local b = button(r, "", Color3.fromRGB(40, 150, 200), { Size = UDim2.new(0.33, 0, 1, -12), Position = UDim2.new(0.65, 0, 0, 6), ZIndex = 12 })
	b.MouseButton1Click:Connect(function()
		PerkRE:FireServer(pk.key)
	end)
	rows[pk.key] = { title = title, btn = b, perk = pk }
end

local ready = false
local function refresh()
	local prestige = player:GetAttribute("Prestige") or 0
	local tokens = player:GetAttribute("Tokens") or 0
	local best = player:GetAttribute("MaxDepth") or 0
	local reward = Config.prestigeTokens(player:GetAttribute("Rebirths") or 0)
	ready = best >= Config.MAX_DEPTH
	status.Text = "👑 Prestige " .. prestige .. "   💎 " .. tokens .. " tokens"
	info.Text = "Reach " .. Config.MAX_DEPTH .. "m, then restart for +" .. math.floor(Config.PRESTIGE_BONUS * 100)
		.. "% gold forever, more LUCKY finds and 💎 " .. reward .. " tokens. Rebirth more first to earn more tokens!"
	fill.Size = UDim2.fromScale(math.clamp(best / Config.MAX_DEPTH, 0, 1), 1)
	barText.Text = "Best depth " .. best .. " / " .. Config.MAX_DEPTH .. "m"
	goBtn.Text = ready and ("👑 PRESTIGE NOW  (+" .. reward .. " 💎)") or "🔒 Reach the bottom to prestige"
	goBtn.BackgroundColor3 = ready and Color3.fromRGB(210, 70, 170) or Color3.fromRGB(90, 70, 100)
	tokenLabel.Text = "💎 " .. tokens .. " Prestige Tokens  •  perks are kept forever"
	for k, row in pairs(rows) do
		local lvl = player:GetAttribute("Perk_" .. k) or 0
		row.title.Text = row.perk.name .. "   Lv " .. lvl .. "/" .. row.perk.max
		if lvl >= row.perk.max then
			row.btn.Text = "MAX"
			row.btn.BackgroundColor3 = Color3.fromRGB(60, 160, 80)
		else
			local cost = Config.perkCost(row.perk, lvl)
			row.btn.Text = "💎 " .. cost
			row.btn.BackgroundColor3 = tokens >= cost and Color3.fromRGB(40, 150, 200) or Color3.fromRGB(70, 70, 85)
		end
	end
end
player.AttributeChanged:Connect(refresh)
refresh()

local function openPanel()
	refresh()
	panel.Visible = true
	panelScale.Scale = 0.6
	tween(panelScale, 0.3, { Scale = 1 }, Enum.EasingStyle.Back)
end
local function closePanel()
	tween(panelScale, 0.15, { Scale = 0.6 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In).Completed:Connect(function()
		if panelScale.Scale <= 0.61 then
			panel.Visible = false
		end
	end)
end
openBtn.MouseButton1Click:Connect(function()
	if panel.Visible then
		closePanel()
	else
		openPanel()
	end
end)
closeBtn.MouseButton1Click:Connect(closePanel)
goBtn.MouseButton1Click:Connect(function()
	if ready then
		PrestigeRE:FireServer()
		closePanel()
	end
end)

-- The PRESTIGE button wiggles and glows once you can prestige
local clock = 0
RunService.RenderStepped:Connect(function(dt)
	clock += dt
	if ready then
		openBtn.Rotation = math.sin(clock * 6) * 4
		openBtn.BackgroundColor3 = Color3.fromRGB(200, 70, 160):Lerp(Color3.fromRGB(255, 170, 230), (math.sin(clock * 4) + 1) / 2)
	else
		openBtn.Rotation = 0
	end
end)

--------------------------------------------------------------------------
-- Growth: INVITE button and a friendly "favorite the game" pop-up
--------------------------------------------------------------------------
local SocialService = game:GetService("SocialService")
local AvatarEditorService = game:GetService("AvatarEditorService")

local inviteBtn = button(gui, "👥 INVITE", Color3.fromRGB(70, 140, 230), {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 72),
	Size = UDim2.fromOffset(130, 50),
})
new("TextLabel", gui, {
	BackgroundTransparency = 1,
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 124),
	Size = UDim2.fromOffset(130, 18),
	Text = "Friends join = +gold!",
	TextColor3 = Color3.fromRGB(190, 225, 255),
})
inviteBtn.MouseButton1Click:Connect(function()
	local ok, canInvite = pcall(function()
		return SocialService:CanSendGameInviteAsync(player)
	end)
	if ok and canInvite then
		pcall(function()
			SocialService:PromptGameInvite(player)
		end)
	end
end)

local function favoritePopup()
	local pop = new("Frame", gui, {
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.new(0.5, 0, 1, -100),
		Size = UDim2.fromOffset(380, 110),
		BackgroundColor3 = Color3.fromRGB(30, 22, 38),
		BackgroundTransparency = 0.05,
		ZIndex = 20,
	})
	corner(pop, 14)
	local st = Instance.new("UIStroke")
	st.Thickness = 3
	st.Color = Color3.fromRGB(255, 210, 70)
	st.Parent = pop
	local sc = Instance.new("UIScale")
	sc.Scale = 0.5
	sc.Parent = pop
	tween(sc, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
	new("TextLabel", pop, {
		BackgroundTransparency = 1,
		Position = UDim2.fromOffset(12, 8),
		Size = UDim2.new(1, -24, 0, 40),
		Text = "Enjoying Dig to the Vault? ⭐ Favorite it to see new updates!",
		TextWrapped = true,
		ZIndex = 21,
	})
	local fav = button(pop, "⭐ FAVORITE", Color3.fromRGB(230, 170, 20), {
		Position = UDim2.new(0, 12, 1, -54),
		Size = UDim2.new(0.5, -18, 0, 44),
		ZIndex = 21,
	})
	local later = button(pop, "Later", Color3.fromRGB(80, 80, 90), {
		Position = UDim2.new(0.5, 6, 1, -54),
		Size = UDim2.new(0.5, -18, 0, 44),
		ZIndex = 21,
	})
	local function close()
		tween(sc, 0.15, { Scale = 0 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
		task.delay(0.2, function()
			pop:Destroy()
		end)
	end
	fav.MouseButton1Click:Connect(function()
		pcall(function()
			AvatarEditorService:PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true)
		end)
		close()
	end)
	later.MouseButton1Click:Connect(close)
end

-- ask once, after 8 minutes of play
task.delay(8 * 60, favoritePopup)

-- Sister game: button to try Vaultbreakers (tap twice to confirm)
local goVB = Remotes:WaitForChild("GoVaultbreakers", 30)
local vbBtn = button(gui, "⚔️ VAULTBREAKERS", Color3.fromRGB(40, 36, 60), {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 148),
	Size = UDim2.fromOffset(130, 44),
})
local vbConfirm = 0
vbBtn.MouseButton1Click:Connect(function()
	if not goVB then
		return
	end
	if os.clock() - vbConfirm > 4 then
		vbConfirm = os.clock()
		vbBtn.Text = "Tap again to go!"
		task.delay(4, function()
			vbBtn.Text = "⚔️ VAULTBREAKERS"
		end)
		return
	end
	vbBtn.Text = "Teleporting..."
	goVB:FireServer()
end)


--------------------------------------------------------------------------
-- Locked safe: crack the code. Pick a digit for each dial, then TRY.
-- 🟢 = right digit, right spot. 🟡 = right digit, wrong spot.
--------------------------------------------------------------------------
local SafeRE = Remotes:WaitForChild("Safe", 30)
if SafeRE then
	local safeGui = new("Frame", gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromOffset(330, 380),
		BackgroundColor3 = Color3.fromRGB(28, 32, 44),
		Visible = false,
		ZIndex = 20,
	})
	corner(safeGui, 16)
	local title = new("TextLabel", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 8), Size = UDim2.new(1, -24, 0, 34),
		Text = "🔒 LOCKED SAFE", TextColor3 = Color3.fromRGB(120, 200, 255), ZIndex = 21,
	})
	local info = new("TextLabel", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 42), Size = UDim2.new(1, -24, 0, 34),
		Text = "", TextColor3 = WHITE, ZIndex = 21,
	})
	local history = new("Frame", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 82), Size = UDim2.new(1, -24, 0, 170), ZIndex = 21,
	})
	local list = Instance.new("UIListLayout")
	list.Padding = UDim.new(0, 3)
	list.Parent = history
	local dialsRow = new("Frame", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 258), Size = UDim2.new(1, -24, 0, 56), ZIndex = 21,
	})
	local tryBtn = button(safeGui, "TRY", Color3.fromRGB(60, 170, 90), {
		Position = UDim2.new(0, 12, 1, -56), Size = UDim2.new(0.62, -12, 0, 44), ZIndex = 21,
	})
	local quitBtn = button(safeGui, "GIVE UP", Color3.fromRGB(150, 60, 60), {
		Position = UDim2.new(0.62, 6, 1, -56), Size = UDim2.new(0.38, -18, 0, 44), ZIndex = 21,
	})

	local dials, values = {}, {}
	local maxDigit, triesLeft, deadline = 6, 0, 0
	local busy = false

	local function addLine(text, color)
		new("TextLabel", history, {
			BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 24), Text = text,
			TextColor3 = color or WHITE, ZIndex = 21,
		})
	end
	local function clearHistory()
		for _, c in ipairs(history:GetChildren()) do
			if c:IsA("TextLabel") then c:Destroy() end
		end
	end
	local function buildDials(n)
		for _, dl in ipairs(dials) do dl:Destroy() end
		dials, values = {}, {}
		for i = 1, n do
			values[i] = 1
			local w = 1 / n
			local b = button(dialsRow, "1", Color3.fromRGB(70, 80, 110), {
				Position = UDim2.new(w * (i - 1), 4, 0, 0), Size = UDim2.new(w, -8, 1, 0), ZIndex = 22,
			})
			b.MouseButton1Click:Connect(function()
				values[i] = values[i] % maxDigit + 1
				b.Text = tostring(values[i])
				sfx("Dig", 0.4)
			end)
			dials[i] = b
		end
	end
	local function refreshInfo()
		local left = math.max(0, math.ceil(deadline - os.clock()))
		info.Text = ("Tries left: %d   ·   %ds\nTap a dial to change it (1-%d)"):format(triesLeft, left, maxDigit)
	end
	local function close(delay)
		task.delay(delay or 0, function()
			safeGui.Visible = false
		end)
	end

	tryBtn.MouseButton1Click:Connect(function()
		if busy or not safeGui.Visible or triesLeft <= 0 then return end
		busy = true
		SafeRE:FireServer("guess", table.clone(values))
		task.delay(0.4, function() busy = false end)
	end)
	quitBtn.MouseButton1Click:Connect(function()
		SafeRE:FireServer("giveup")
	end)

	SafeRE.OnClientEvent:Connect(function(kind, a, b, c, dd, e)
		if kind == "open" then
			clearHistory()
			maxDigit, triesLeft, deadline = c, dd, os.clock() + e
			buildDials(b)
			title.Text = "🔒 LOCKED SAFE  ·  worth " .. tostring(a) .. "+"
			addLine("Find the " .. b .. "-digit code. 🟢 right spot  🟡 wrong spot", Color3.fromRGB(200, 200, 220))
			refreshInfo()
			safeGui.Visible = true
			sfx("Rare", 0.8)
			task.spawn(function()
				while safeGui.Visible and triesLeft > 0 do
					refreshInfo()
					task.wait(1)
				end
			end)
		elseif kind == "result" then
			local pegs = string.rep("🟢", b) .. string.rep("🟡", c)
			if pegs == "" then pegs = "⚫ none" end
			addLine(tostring(a):gsub(".", "%0 ") .. "  →  " .. pegs)
			triesLeft = dd
			refreshInfo()
			sfx("Zap", 0.5)
		elseif kind == "win" then
			addLine(tostring(a):gsub(".", "%0 ") .. "  →  " .. string.rep("🟢", #tostring(a)), Color3.fromRGB(120, 255, 140))
			title.Text = "🔓 CRACKED in " .. tostring(c) .. "!  +" .. tostring(b)
			triesLeft = 0
			sfx("Fanfare", 1)
			close(2.5)
		elseif kind == "fail" then
			title.Text = "💥 Locked out! Code was " .. tostring(a)
			addLine("Scraps inside: +" .. tostring(b), Color3.fromRGB(255, 180, 120))
			triesLeft = 0
			sfx("Boom", 0.6)
			close(2.5)
		end
	end)
end
