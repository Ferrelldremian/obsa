-- Vaultbreakers: Extraction (Roblox) - client: menus, HUD, first-person weapon, controls
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local ContextActionService = game:GetService("ContextActionService")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")
local ProximityPromptService = game:GetService("ProximityPromptService")

local player = Players.LocalPlayer
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared:WaitForChild("Items"))
local Visuals = require(Shared:WaitForChild("Visuals"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Act = Remotes:WaitForChild("Act")
local AttackEvent = Remotes:WaitForChild("Attack")
local AbilityEvent = Remotes:WaitForChild("Ability")

---------------------------------------------------------------- theme
local C = {
	bg = Color3.fromRGB(10, 9, 13), panel = Color3.fromRGB(22, 20, 27), card = Color3.fromRGB(32, 29, 38),
	card2 = Color3.fromRGB(42, 38, 50), gold = Color3.fromRGB(217, 164, 65), text = Color3.fromRGB(234, 229, 216),
	muted = Color3.fromRGB(150, 144, 160), red = Color3.fromRGB(205, 60, 55), green = Color3.fromRGB(90, 200, 120),
	line = Color3.fromRGB(70, 62, 80),
}
local TITLE = Enum.Font.Garamond
local BODY = Enum.Font.GothamMedium
local BOLD = Enum.Font.GothamBold

local state = { gold = 0, pot = 0, cls = "Fighter", eq = { w = 0, h = 0, a = 0, b = 0, t = 0 }, stash = {}, bag = {}, inRaid = false, hp = 100, dm = 0, def = 0, gs = 0, kills = 0, extracts = 0, deaths = 0, others = {}, openParties = {}, level = 1, xp = 0, xpNext = 100, storyFloor = 1 }
local view = "menu" -- menu | bag | none
local tab = "play"

---------------------------------------------------------------- helpers
local gui = Instance.new("ScreenGui")
gui.Name = "Vaultbreakers"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = true
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end
local function corner(o, r)
	new("UICorner", { CornerRadius = UDim.new(0, r or 8) }, o)
	return o
end
local function stroke(o, color, th)
	new("UIStroke", { Color = color or C.line, Thickness = th or 1, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, o)
	return o
end
local function pad(o, px)
	new("UIPadding", { PaddingTop = UDim.new(0, px), PaddingBottom = UDim.new(0, px), PaddingLeft = UDim.new(0, px), PaddingRight = UDim.new(0, px) }, o)
	return o
end
local function text(parent, str, size, color, font, props)
	local t = new("TextLabel", {
		BackgroundTransparency = 1, Text = str, TextSize = size or 14, TextColor3 = color or C.text, Font = font or BODY,
		TextWrapped = true, RichText = true, TextXAlignment = Enum.TextXAlignment.Left, Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
	}, parent)
	if props then
		for k, v in pairs(props) do
			t[k] = v
		end
	end
	return t
end
local function hex(c)
	return string.format("#%02x%02x%02x", math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5))
end
local function btn(parent, label, style, cb, enabled)
	local primary = style == "primary"
	local danger = style == "danger"
	local b = new("TextButton", {
		Size = UDim2.fromOffset(0, 34), AutomaticSize = Enum.AutomaticSize.X,
		BackgroundColor3 = primary and C.gold or (danger and C.red or C.card2),
		TextColor3 = primary and Color3.fromRGB(20, 16, 10) or C.text, Font = BOLD, TextSize = 14,
		Text = "   " .. label .. "   ", AutoButtonColor = true,
	}, parent)
	corner(b, 7)
	if not primary then
		stroke(b, C.line)
	end
	if enabled == false then
		b.BackgroundTransparency = 0.6
		b.TextTransparency = 0.55
		b.AutoButtonColor = false
	elseif cb then
		b.Activated:Connect(cb)
	end
	return b
end
local function row(parent, gap, order)
	local f = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = order or 0 }, parent)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Wraps = true, Padding = UDim.new(0, gap or 6), VerticalAlignment = Enum.VerticalAlignment.Center }, f)
	return f
end
local function send(a, b)
	Act:FireServer(a, b)
end
local function isEq(id)
	if not id or id == 0 then
		return false
	end
	for _, sl in ipairs(Items.Slots) do
		if state.eq[sl] == id then
			return true
		end
	end
	return false
end
local function findItem(id)
	for _, list in ipairs({ state.stash, state.bag }) do
		for _, it in ipairs(list) do
			if it.id == id then
				return it
			end
		end
	end
end

---------------------------------------------------------------- HUD
local hud = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 }, gui)
local vignette = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(150, 0, 0), BackgroundTransparency = 1, BorderSizePixel = 0 }, hud)
new("UIGradient", { Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0), NumberSequenceKeypoint.new(0.25, 0.9), NumberSequenceKeypoint.new(0.75, 0.9), NumberSequenceKeypoint.new(1, 0) }) }, vignette)

local hpBox = new("Frame", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 16, 1, -18), Size = UDim2.fromOffset(280, 64), BackgroundTransparency = 1 }, hud)
local hpBack = corner(new("Frame", { Position = UDim2.fromOffset(0, 0), Size = UDim2.new(1, 0, 0, 22), BackgroundColor3 = Color3.fromRGB(45, 10, 12), BorderSizePixel = 0 }, hpBox), 5)
stroke(hpBack, Color3.fromRGB(90, 30, 30))
local hpBar = corner(new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(200, 45, 45), BorderSizePixel = 0 }, hpBack), 5)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(240, 90, 80), Color3.fromRGB(160, 20, 30)), Rotation = 90 }, hpBar)
local hpText = text(hpBack, "", 14, C.text, BOLD, { TextXAlignment = Enum.TextXAlignment.Center, Size = UDim2.fromScale(1, 1), AutomaticSize = Enum.AutomaticSize.None, TextStrokeTransparency = 0.5, ZIndex = 2 })
local chips = new("Frame", { Position = UDim2.fromOffset(0, 28), Size = UDim2.new(1, 0, 0, 30), BackgroundTransparency = 1 }, hpBox)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6) }, chips)
local function chip(w)
	local f = corner(new("TextLabel", { Size = UDim2.fromOffset(w, 28), BackgroundColor3 = C.panel, BackgroundTransparency = 0.15, TextColor3 = C.text, Font = BOLD, TextSize = 13, Text = "" }, chips), 6)
	stroke(f, C.line)
	return f
end
local lvlChip, potChip, bagChip, abilityChip = chip(54), chip(56), chip(70), chip(136)
hpBox.Size = UDim2.fromOffset(330, 74)
local xpBack = corner(new("Frame", { Position = UDim2.fromOffset(0, 64), Size = UDim2.new(1, 0, 0, 7), BackgroundColor3 = Color3.fromRGB(30, 26, 16), BorderSizePixel = 0 }, hpBox), 3)
local xpBar = corner(new("Frame", { Size = UDim2.fromScale(0, 1), BackgroundColor3 = C.gold, BorderSizePixel = 0 }, xpBack), 3)

-- what you're carrying, always visible in a dungeon
local carry = new("Frame", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.fromOffset(0, 30), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = C.panel, BackgroundTransparency = 0.25 }, hud)
corner(carry, 8)
stroke(carry, C.line)
new("UIPadding", { PaddingLeft = UDim.new(0, 8), PaddingRight = UDim.new(0, 8) }, carry)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 4), VerticalAlignment = Enum.VerticalAlignment.Center }, carry)

-- party members' health
local partyBox = new("Frame", { Position = UDim2.fromOffset(14, 64), Size = UDim2.fromOffset(200, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1 }, hud)
new("UIListLayout", { Padding = UDim.new(0, 4) }, partyBox)
local partyRows = {}

local protectUntil = 0

local topBox = new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(420, 46), BackgroundTransparency = 1 }, hud)
local dName = text(topBox, "", 20, C.gold, TITLE, { TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.4 })
local dTimer = text(topBox, "", 14, C.text, BOLD, { Position = UDim2.fromOffset(0, 24), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.4 })

local feedBox = new("Frame", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 96), Size = UDim2.fromOffset(300, 160), BackgroundTransparency = 1 }, hud)
new("UIListLayout", { HorizontalAlignment = Enum.HorizontalAlignment.Right, Padding = UDim.new(0, 4), VerticalAlignment = Enum.VerticalAlignment.Top }, feedBox)

local msgLabel = text(hud, "", 18, Color3.fromRGB(255, 217, 138), BOLD, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.24), Size = UDim2.new(0.8, 0, 0, 40), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3 })
local cross = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(18, 18), BackgroundTransparency = 1 }, hud)
local crossParts = {}
for _, sz in ipairs({ { 2, 7, 0, -6 }, { 2, 7, 0, 6 }, { 7, 2, -6, 0 }, { 7, 2, 6, 0 } }) do
	table.insert(crossParts, new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, sz[3], 0.5, sz[4]), Size = UDim2.fromOffset(sz[1], sz[2]), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0 }, cross))
end
local menuBtn = corner(new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 50), Size = UDim2.fromOffset(150, 38), BackgroundColor3 = C.panel, TextColor3 = C.gold, Font = BOLD, TextSize = 15, Text = "MENU" }, hud), 8)
stroke(menuBtn, C.gold)

local function feedLine(str)
	local l = corner(new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = Color3.fromRGB(0, 0, 0), BackgroundTransparency = 0.45, TextColor3 = C.text, Font = BODY, TextSize = 13, Text = "  " .. str .. "  " }, feedBox), 5)
	if #feedBox:GetChildren() > 6 then
		for _, c in ipairs(feedBox:GetChildren()) do
			if c:IsA("TextLabel") and c ~= l then
				c:Destroy()
				break
			end
		end
	end
	task.delay(7, function()
		if l.Parent then
			TweenService:Create(l, TweenInfo.new(0.6), { BackgroundTransparency = 1, TextTransparency = 1 }):Play()
			task.wait(0.7)
			l:Destroy()
		end
	end)
end

---------------------------------------------------------------- menu overlay
local overlay = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.bg, BackgroundTransparency = 0.12, BorderSizePixel = 0, Visible = false, ZIndex = 10 }, gui)
local backdrop = new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "", Modal = true, AutoButtonColor = false, ZIndex = 10 }, overlay)
local win = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0.5, 26), Size = UDim2.new(1, -24, 1, -84), BackgroundColor3 = C.panel, ZIndex = 11 }, overlay), 14)
win.Active = true -- clicks inside the window don't fall through to the backdrop
new("UISizeConstraint", { MaxSize = Vector2.new(860, 700) }, win)
stroke(win, Color3.fromRGB(90, 70, 50), 2)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(255, 255, 255), Color3.fromRGB(200, 195, 210)), Rotation = 90 }, win)
pad(win, 14)
local header = new("Frame", { Size = UDim2.new(1, 0, 0, 44), BackgroundTransparency = 1, ZIndex = 12 }, win)
local titleL = text(header, "", 30, C.gold, TITLE, { Size = UDim2.new(0.5, 0, 1, 0), AutomaticSize = Enum.AutomaticSize.None, TextScaled = false, ZIndex = 12 })
local statsL = text(header, "", 13, C.text, BOLD, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -112, 0, 0), Size = UDim2.new(0.5, -112, 1, 0), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Right, ZIndex = 12 })
local closeBtn = corner(new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.fromOffset(104, 40), BackgroundColor3 = C.red, TextColor3 = Color3.new(1, 1, 1), Font = BOLD, TextSize = 16, Text = "CLOSE  X", ZIndex = 13 }, header), 8)
local nav = new("ScrollingFrame", { Position = UDim2.fromOffset(0, 48), Size = UDim2.new(1, 0, 0, 38), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 0, ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X, CanvasSize = UDim2.new(), ZIndex = 12 }, win)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6), Wraps = false }, nav)
new("Frame", { Position = UDim2.fromOffset(0, 88), Size = UDim2.new(1, 0, 0, 1), BackgroundColor3 = C.line, BorderSizePixel = 0, ZIndex = 12 }, win)
local body = new("ScrollingFrame", { Position = UDim2.fromOffset(0, 96), Size = UDim2.new(1, 0, 1, -96), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 5, ScrollBarImageColor3 = C.gold, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(), ZIndex = 12 }, win)
new("UIListLayout", { Padding = UDim.new(0, 10), SortOrder = Enum.SortOrder.LayoutOrder }, body)
new("UIPadding", { PaddingRight = UDim.new(0, 8), PaddingBottom = UDim.new(0, 8) }, body)

local dungeonTimers = {}

local function clearBody()
	for _, c in ipairs(body:GetChildren()) do
		if not c:IsA("UIListLayout") and not c:IsA("UIPadding") then
			c:Destroy()
		end
	end
	for _, c in ipairs(nav:GetChildren()) do
		if not c:IsA("UIListLayout") then
			c:Destroy()
		end
	end
	dungeonTimers = {}
end

local order = 0
local function o()
	order += 1
	return order
end

local function section(title)
	return text(body, title, 20, C.gold, TITLE, { LayoutOrder = o() })
end

local function grid(cellH, minW)
	local f = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = o() }, body)
	local g = new("UIGridLayout", { CellPadding = UDim2.fromOffset(8, 8), CellSize = UDim2.new(0.5, -4, 0, cellH), SortOrder = Enum.SortOrder.LayoutOrder }, f)
	local function fit()
		local vp = workspace.CurrentCamera.ViewportSize.X
		local w = math.min(vp - 24, 860) - 42
		local cols = math.max(1, math.floor(w / (minW or 250)))
		g.CellSize = UDim2.new(1 / cols, -8 * (cols - 1) / cols, 0, cellH)
	end
	fit()
	return f
end

local function card(parent, accent)
	local f = corner(new("Frame", { BackgroundColor3 = C.card, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y }, parent), 10)
	stroke(f, C.line)
	if accent then
		corner(new("Frame", { Size = UDim2.new(0, 5, 1, 0), BackgroundColor3 = accent, BorderSizePixel = 0 }, f), 3)
	end
	local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y }, f)
	new("UIPadding", { PaddingTop = UDim.new(0, 9), PaddingBottom = UDim.new(0, 9), PaddingLeft = UDim.new(0, 14), PaddingRight = UDim.new(0, 10) }, inner)
	new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder }, inner)
	return f, inner
end

local function itemTile(parent, it, buttons, note)
	local color = Items.RarityColor[it.r] or C.text
	local f = corner(new("Frame", { BackgroundColor3 = C.card }, parent), 9)
	stroke(f, color:Lerp(C.card, 0.45), 1.5)
	new("UIGradient", { Color = ColorSequence.new(color:Lerp(C.card, 0.82), C.card), Rotation = 0 }, f)
	local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1) }, f)
	pad(inner, 8)
	text(inner, "<b>" .. it.n .. "</b>" .. (note and (' <font color="' .. hex(C.gold) .. '">' .. note .. "</font>") or ""), 14, color, BODY, { Size = UDim2.new(1, 0, 0, 18), AutomaticSize = Enum.AutomaticSize.None, TextTruncate = Enum.TextTruncate.AtEnd })
	text(inner, Items.describe(it) .. '  <font color="' .. hex(C.gold) .. '">' .. it.v .. "g</font>", 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 19), Size = UDim2.new(1, 0, 0, 16), AutomaticSize = Enum.AutomaticSize.None })
	local r = new("Frame", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.new(1, 0, 0, 30), BackgroundTransparency = 1 }, inner)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 5) }, r)
	for _, b in ipairs(buttons or {}) do
		local bb = btn(r, b[1], b[3] or nil, b[2], b[4])
		bb.Size = UDim2.fromOffset(0, 28)
		bb.TextSize = 13
	end
	return f
end

local function setNav(tabs, current, onPick)
	for _, t in ipairs(tabs) do
		local on = t[1] == current
		local b = btn(nav, t[2], on and "primary" or nil, function()
			onPick(t[1])
		end)
		b.Size = UDim2.fromOffset(0, 34)
	end
end

local render
local updateCarry, updateParty

local function fmtTime(sec)
	sec = math.max(0, math.floor(sec))
	return string.format("%d:%02d", sec // 60, sec % 60)
end

local function equipButtons(it, inBag)
	local b = {}
	if it.k ~= "l" and not isEq(it.id) then
		table.insert(b, { "Equip", function() send("equip", it.id) end, "primary", not (it.k == "w" and it.c ~= state.cls) })
	end
	if inBag then
		if not isEq(it.id) then
			table.insert(b, { "Drop", function() send("drop", it.id) end })
		end
	elseif not isEq(it.id) then
		table.insert(b, { "Sell " .. it.v .. "g", function() send("sell", it.id) end })
	end
	return b
end

local function renderEquipment(canUnequip)
	section(state.cls .. "  ·  Level " .. state.level .. "  ·  Health " .. state.hp .. "  ·  Damage " .. state.dm .. "  ·  Defense " .. state.def .. "  ·  Speed " .. (state.sp or 16) .. "  ·  GS " .. state.gs)
	local g = grid(92, 230)
	for i, sl in ipairs(Items.Slots) do
		local it = findItem(state.eq[sl] or 0)
		local name = Items.SlotName[sl]
		if it then
			itemTile(g, it, canUnequip and { { "Unequip", function() send("unequip", sl) end } } or {}, name).LayoutOrder = i
		else
			local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
			stroke(f, C.line)
			text(f, name .. "\n<font color=\"" .. hex(C.muted) .. "\">empty</font>", 14, C.muted, BODY, { Size = UDim2.fromScale(1, 1), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center })
		end
	end
end

local function renderPlay()
	-- story mode
	section("Story: The Descent")
	do
		local f, inner = card(body, Color3.fromRGB(190, 110, 255))
		f.LayoutOrder = o()
		text(inner, "One long run, alone or with your party", 20, Color3.fromRGB(210, 160, 255), TITLE)
		text(inner, "No PvP, no timer. Each floor is a bit harder. Beat the boss, then take the RED portal deeper. Every 3rd floor is a Sanctuary with a campfire, a merchant and a BLUE portal: the only place to extract. Fallen teammates rejoin on the next floor. You keep your equipped gear if you fall.", 13, C.muted)
		local r = row(inner, 6)
		local can = not state.party or state.party.isLeader
		btn(r, "NEW RUN  (Floor 1)", "primary", function() send("story", 1) end, can)
		if state.storyFloor > 1 then
			btn(r, "FROM CHECKPOINT  (Floor " .. state.storyFloor .. ")", "primary", function() send("story", state.storyFloor) end, can)
		end
	end
	section("Raids: loot and extract")
	if state.party then
		text(body, state.party.isLeader and "You lead a party of " .. #state.party.members .. ". Everyone enters together." or ("In " .. state.party.leader .. "'s party. Your leader picks the dungeon."), 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, d in ipairs(Items.Dungeons) do
		local f, inner = card(body, d.portal)
		f.LayoutOrder = o()
		local locked = state.level < (d.minLevel or 1)
		text(inner, d.name .. (locked and ('  <font size="14" color="' .. hex(C.red) .. '">🔒 Level ' .. d.minLevel .. "</font>") or ""), 22, d.portal, TITLE)
		text(inner, d.info, 13, C.muted)
		local tl = text(inner, "", 13, C.text, BOLD)
		dungeonTimers[d.id] = tl
		local r = row(inner, 6)
		local canGo = (not state.party or state.party.isLeader) and state.gold >= d.fee and not locked
		btn(r, d.fee > 0 and ("ENTER  (" .. d.fee .. "g)") or "ENTER", "primary", function()
			send("enter", d.id)
		end, canGo)
	end
	text(body, "Raids: BLUE portals let you escape with your loot (more open as time runs out). RED portals take you deeper to the Depths: harder monsters, better loot. Gear you bring is lost if you die; your gold and stash are safe.", 12, C.muted, BODY, { LayoutOrder = o() })
end

local function renderGear()
	renderEquipment(true)
	section("Stash  " .. #state.stash .. "/" .. Items.STASH_MAX)
	local list = {}
	for _, it in ipairs(state.stash) do
		if not isEq(it.id) then
			table.insert(list, it)
		end
	end
	table.sort(list, function(a, b)
		if a.r ~= b.r then
			return a.r > b.r
		end
		return a.v > b.v
	end)
	if #list == 0 then
		text(body, "Your stash is empty. Extract with loot to fill it.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	local g2 = grid(92, 230)
	for i, it in ipairs(list) do
		itemTile(g2, it, equipButtons(it, false)).LayoutOrder = i
	end
end

local function renderShop()
	section("Merchant")
	local total = 0
	for _, it in ipairs(state.stash) do
		if it.k == "l" then
			total += it.v
		end
	end
	local g = grid(104, 230)
	local offers = {
		{ "Sell all treasures", "Turn every treasure in your stash into gold.", total .. "g", "Sell all", function() send("sellall") end, total > 0 },
		{ "Health potion", "Heals 50%. Press Q in a dungeon. Max 9. You have " .. state.pot .. ".", Items.POTION_PRICE .. "g", "Buy", function() send("buypot") end, state.gold >= Items.POTION_PRICE and state.pot < 9 },
		{ "Mystery gear crate", "A random weapon, helmet, armor, boots or amulet.", Items.CRATE_PRICE .. "g", "Buy", function() send("crate") end, state.gold >= Items.CRATE_PRICE },
	}
	for i, of in ipairs(offers) do
		local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
		stroke(f, C.line)
		pad(f, 9)
		text(f, "<b>" .. of[1] .. "</b>  " .. '<font color="' .. hex(C.gold) .. '">' .. of[3] .. "</font>", 15, C.text)
		text(f, of[2], 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 20) })
		local b = btn(f, of[4], "primary", of[5], of[6])
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
	section("Sell items")
	local g2 = grid(92, 230)
	local n = 0
	for _, it in ipairs(state.stash) do
		if not isEq(it.id) then
			n += 1
			itemTile(g2, it, { { "Sell " .. it.v .. "g", function() send("sell", it.id) end } }).LayoutOrder = n
		end
	end
end

local function renderClass()
	section("Choose your class")
	local g = grid(168, 240)
	for i, name in ipairs(Items.ClassOrder) do
		local c = Items.Classes[name]
		local on = state.cls == name
		local f = corner(new("Frame", { BackgroundColor3 = on and C.card2 or C.card, LayoutOrder = i }, g), 10)
		stroke(f, on and C.gold or C.line, on and 2 or 1)
		pad(f, 10)
		text(f, name, 22, on and C.gold or C.text, TITLE)
		text(f, c.info, 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 26) })
		text(f, "Health " .. c.hp .. "  ·  Damage " .. c.dm .. "  ·  Speed " .. c.sp, 12, C.text, BODY, { Position = UDim2.fromOffset(0, 56) })
		text(f, "Weapons: " .. table.concat(Items.ClassWeapons[name], ", "), 12, C.text, BODY, { Position = UDim2.fromOffset(0, 73) })
		text(f, '<font color="' .. hex(C.gold) .. '">[F] ' .. c.ability.name .. ":</font> " .. c.ability.info, 12, C.text, BODY, { Position = UDim2.fromOffset(0, 90) })
		local b = btn(f, on and "Selected" or "Choose", on and nil or "primary", function() send("class", name) end, not on)
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
	text(body, "Weapons only fit their own class.", 12, C.muted, BODY, { LayoutOrder = o() })
end

local function renderParty()
	section("Your party")
	if state.party then
		for _, m in ipairs(state.party.members) do
			text(body, (m == state.party.leader and "👑 " or "• ") .. m, 15, C.text, BODY, { LayoutOrder = o() })
		end
		local r = row(body, 6, o())
		btn(r, "Leave party", "danger", function() send("leaveparty") end)
		if state.party.isLeader then
			btn(r, state.party.open and "Open to anyone: ON" or "Open to anyone: OFF", nil, function() send("partyopen") end)
		end
		text(body, "Party members enter story floors and raids together and can't hurt each other. Up to " .. Items.PARTY_MAX .. " players.", 12, C.muted, BODY, { LayoutOrder = o() })
	else
		text(body, "You're solo. Make a party others can join, join an open party, or invite someone.", 13, C.muted, BODY, { LayoutOrder = o() })
		btn(row(body, 6, o()), "Create party", "primary", function() send("createparty") end)
	end
	section("Open parties")
	if #state.openParties == 0 then
		text(body, "No open parties right now.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, op in ipairs(state.openParties) do
		local r = row(body, 8, o())
		text(r, op.leader .. "'s party  (" .. op.size .. "/" .. Items.PARTY_MAX .. ")", 15, C.text, BODY, { Size = UDim2.fromOffset(230, 0) })
		btn(r, "Join", "primary", function() send("joinparty", op.id) end, not state.party)
	end
	section("Players in this server")
	if #state.others == 0 then
		text(body, "Nobody else is here yet. Share your game link with friends!", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, other in ipairs(state.others) do
		local r = row(body, 8, o())
		text(r, other.name, 15, C.text, BODY, { Size = UDim2.fromOffset(200, 0) })
		btn(r, other.busy and "Busy" or "Invite", "primary", function() send("invite", other.id) end, not other.busy and (not state.party or #state.party.members < Items.PARTY_MAX))
	end
end

local function bagValue()
	local v = 0
	for _, it in ipairs(state.bag) do
		v += it.v
	end
	return v
end

local function renderBag()
	section("Backpack  " .. #state.bag .. "/" .. Items.BAG_MAX .. "   ·   worth " .. bagValue() .. " gold")
	text(body, "Find a portal and hold E to keep this loot. Equip upgrades right here.", 12, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(92, 230)
	for i, it in ipairs(state.bag) do
		itemTile(g, it, equipButtons(it, true), isEq(it.id) and "equipped" or nil).LayoutOrder = i
	end
	if #state.bag == 0 then
		text(body, "Empty. Search chests and remains!", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	renderEquipment(false)
end

local function renderLoot()
	section(state.loot.title)
	text(body, "Backpack " .. #state.bag .. "/" .. Items.BAG_MAX .. "  ·  press R to take everything", 13, C.muted, BODY, { LayoutOrder = o() })
	local r = row(body, 6, o())
	btn(r, "TAKE ALL  [R]", "primary", function() send("takeall") end)
	btn(r, "Close", nil, function() send("closeloot") end)
	local g = grid(92, 230)
	for i, it in ipairs(state.loot.items) do
		itemTile(g, it, { { "Take", function() send("take", i) end, "primary" } }).LayoutOrder = i
	end
end

local function renderRunShop()
	section("Wandering Merchant")
	text(body, "You have " .. state.gold .. " gold. Your backpack is worth " .. bagValue() .. " gold.", 13, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(104, 230)
	local offers = {
		{ "Sell backpack treasures", "Turn the treasures you're carrying into gold now.", "", "Sell", "sell", true },
		{ "Health potion", "Cheaper out here. You have " .. state.pot .. ".", "25g", "Buy", "potion", state.gold >= 25 and state.pot < 9 },
		{ "Bandages", "Heal to full right away.", "20g", "Buy", "heal", state.gold >= 20 },
		{ "Gear crate", "Random gear. Better the deeper you are. Goes in your backpack.", "150g", "Buy", "crate", state.gold >= 150 and #state.bag < Items.BAG_MAX },
	}
	for i, of in ipairs(offers) do
		local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
		stroke(f, C.line)
		pad(f, 9)
		text(f, "<b>" .. of[1] .. "</b>  " .. '<font color="' .. hex(C.gold) .. '">' .. of[3] .. "</font>", 15, C.text)
		text(f, of[2], 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 20) })
		local b = btn(f, of[4], "primary", function() send("runbuy", of[5]) end, of[6])
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
end

local function closeOverlay()
	if state.loot then
		send("closeloot")
		state.loot = nil
	end
	if state.runShop then
		send("closeshop")
		state.runShop = nil
	end
	view = "none"
	render()
end

function render()
	clearBody()
	order = 0
	local show = false
	if state.runShop and not state.loot then
		show = true
		titleL.Text = "MERCHANT"
		setNav({ { "shop", "Shop" } }, "shop", function() end)
		renderRunShop()
	elseif state.loot then
		show = true
		titleL.Text = "LOOT"
		setNav({ { "loot", "Loot" } }, "loot", function() end)
		renderLoot()
	elseif view == "bag" and state.inRaid then
		show = true
		titleL.Text = "INVENTORY"
		setNav({ { "bag", "Backpack & gear" } }, "bag", function() end)
		renderBag()
	elseif view == "menu" and not state.inRaid then
		show = true
		titleL.Text = 'VAULTBREAKERS <font size="14" color="' .. hex(C.muted) .. '">' .. Items.VERSION .. "</font>"
		setNav({ { "play", "Play" }, { "gear", "Inventory" }, { "shop", "Merchant" }, { "cls", "Class" }, { "party", "Party" } }, tab, function(t)
			tab = t
			render()
		end)
		if tab == "play" then
			renderPlay()
		elseif tab == "gear" then
			renderGear()
		elseif tab == "shop" then
			renderShop()
		elseif tab == "cls" then
			renderClass()
		else
			renderParty()
		end
	end
	statsL.Text = '<font color="' .. hex(C.gold) .. '">' .. state.gold .. " gold</font>   Lv " .. state.level .. "   🧪 " .. state.pot .. "\nKills " .. state.kills .. "  ·  Extracts " .. state.extracts .. "  ·  Deaths " .. state.deaths
	overlay.Visible = show
	menuBtn.Text = state.inRaid and "INVENTORY [I]" or "MENU [Tab]"
end
closeBtn.Activated:Connect(closeOverlay)
backdrop.Activated:Connect(closeOverlay)

---------------------------------------------------------------- result card + invite
local resultCard = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.45), Size = UDim2.new(0.9, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundColor3 = C.panel, Visible = false, ZIndex = 30 }, gui), 14)
new("UISizeConstraint", { MaxSize = Vector2.new(460, 600) }, resultCard)
stroke(resultCard, C.gold, 2)
pad(resultCard, 16)
new("UIListLayout", { Padding = UDim.new(0, 6), HorizontalAlignment = Enum.HorizontalAlignment.Center, SortOrder = Enum.SortOrder.LayoutOrder }, resultCard)
local resultModal = new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.new(0, 0, 0), BackgroundTransparency = 0.5, Text = "", Modal = true, Visible = false, ZIndex = 29, AutoButtonColor = false }, gui)

local function showResult(r)
	for _, c in ipairs(resultCard:GetChildren()) do
		if c:IsA("GuiObject") then
			c:Destroy()
		end
	end
	text(resultCard, r.title, 40, r.good and C.green or C.red, TITLE, { TextXAlignment = Enum.TextXAlignment.Center, LayoutOrder = 1, ZIndex = 31 })
	for i, l in ipairs(r.lines or {}) do
		text(resultCard, l, 14, i == 1 and C.text or C.muted, BODY, { TextXAlignment = Enum.TextXAlignment.Center, LayoutOrder = 1 + i, ZIndex = 31 })
	end
	local b = btn(resultCard, "Continue", "primary", function()
		resultCard.Visible = false
		resultModal.Visible = false
	end)
	b.LayoutOrder = 99
	b.ZIndex = 31
	resultCard.Visible = true
	resultModal.Visible = true
	local token = {}
	resultCard:SetAttribute("Token", tostring(token))
	task.delay(12, function()
		if resultCard:GetAttribute("Token") == tostring(token) then
			resultCard.Visible = false
			resultModal.Visible = false
		end
	end)
end
resultModal.Activated:Connect(function()
	resultCard.Visible = false
	resultModal.Visible = false
end)

local inviteBox = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 70), Size = UDim2.fromOffset(330, 92), BackgroundColor3 = C.panel, Visible = false, ZIndex = 40 }, gui), 10)
stroke(inviteBox, C.gold, 2)
pad(inviteBox, 10)
local inviteText = text(inviteBox, "", 15, C.text, BOLD, { ZIndex = 41 })
local inviteRow = row(inviteBox, 8)
inviteRow.Position = UDim2.fromOffset(0, 34)
local inviteFrom = 0
btn(inviteRow, "Accept", "primary", function()
	inviteBox.Visible = false
	send("accept", inviteFrom)
end).ZIndex = 41
btn(inviteRow, "Decline", nil, function()
	inviteBox.Visible = false
	send("decline")
end).ZIndex = 41

---------------------------------------------------------------- lighting per area
local bloom = Instance.new("BloomEffect")
bloom.Intensity = 0.7
bloom.Size = 30
bloom.Threshold = 0.9
bloom.Parent = Lighting
local atm = Lighting:FindFirstChildOfClass("Atmosphere")
if atm then
	atm:Destroy()
end
local cc = Instance.new("ColorCorrectionEffect")
cc.Contrast = 0.12
cc.Saturation = -0.08
cc.Parent = Lighting
local function setArea(id)
	local d = id and Items.DungeonById[id]
	local goal = d and { FogEnd = d.fogEnd, FogColor = d.fog, Ambient = d.ambient, OutdoorAmbient = d.ambient }
		or { FogEnd = 260, FogColor = Color3.fromRGB(14, 10, 10), Ambient = Color3.fromRGB(70, 60, 62), OutdoorAmbient = Color3.fromRGB(50, 44, 46) }
	TweenService:Create(Lighting, TweenInfo.new(1.5), goal):Play()
end
setArea(nil)

---------------------------------------------------------------- first-person weapon
local vm, vmKind, vmColor
local swing = 0
local function updateViewmodel()
	local w = findItem(state.eq.w)
	local kind = state.wtModel or Visuals.ClassWeapon[state.cls]
	local color = w and Items.RarityColor[w.r] or nil
	if vm and vmKind == kind and vmColor == color then
		return
	end
	if vm then
		vm:Destroy()
	end
	vm = Visuals.weapon(kind, color, 0.55)
	vmKind, vmColor = kind, color
	for _, part in ipairs(vm:GetDescendants()) do
		if part:IsA("BasePart") then
			part.Anchored = true
			part.CastShadow = false
		end
	end
	vm.Parent = workspace.CurrentCamera
end

---------------------------------------------------------------- sounds
local function sound(id, vol)
	local s = Instance.new("Sound")
	s.SoundId = id
	s.Volume = vol or 0.5
	s.Parent = gui
	return s
end
local sSwing = sound("rbxasset://sounds/swordslash.wav", 0.4)
local sShoot = sound("rbxasset://sounds/swordlunge.wav", 0.35)
local sHit = sound("rbxasset://sounds/electronicpingshort.wav", 0.25)

---------------------------------------------------------------- carried loot strip + party HUD
function updateCarry()
	for _, c in ipairs(carry:GetChildren()) do
		if c:IsA("GuiObject") then
			c:Destroy()
		end
	end
	local v = 0
	for _, it in ipairs(state.bag) do
		v += it.v
	end
	new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundTransparency = 1, TextColor3 = C.text, Font = BOLD, TextSize = 13,
		Text = "🎒 " .. #state.bag .. "/" .. Items.BAG_MAX .. "  ·  " .. v .. "g  ", LayoutOrder = 0 }, carry)
	for i, it in ipairs(state.bag) do
		local sq = corner(new("Frame", { Size = UDim2.fromOffset(18, 18), BackgroundColor3 = Items.RarityColor[it.r] or C.text, LayoutOrder = i }, carry), 4)
		if isEq(it.id) then
			stroke(sq, Color3.new(1, 1, 1), 2)
		end
	end
	new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundTransparency = 1, TextColor3 = C.muted, Font = BODY, TextSize = 12,
		Text = "   [I] inventory", LayoutOrder = 99 }, carry)
end

function updateParty()
	for _, r in pairs(partyRows) do
		r.frame:Destroy()
	end
	partyRows = {}
	for _, pl in ipairs(Players:GetPlayers()) do
		local ch = pl.Character
		local hl = ch and ch:FindFirstChild("VB_Team")
		local mate = state.party and pl ~= player and table.find(state.party.members, pl.Name) ~= nil
		if mate and ch and not hl then
			new("Highlight", { Name = "VB_Team", FillTransparency = 1, OutlineColor = C.green, DepthMode = Enum.HighlightDepthMode.AlwaysOnTop }, ch)
		elseif not mate and hl then
			hl:Destroy()
		end
	end
	if not state.party then
		return
	end
	for _, name in ipairs(state.party.members) do
		if name ~= player.Name then
			local f = corner(new("Frame", { Size = UDim2.fromOffset(200, 34), BackgroundColor3 = C.panel, BackgroundTransparency = 0.25 }, partyBox), 6)
			pad(f, 4)
			text(f, name, 12, C.green, BOLD, { Size = UDim2.new(1, 0, 0, 14), AutomaticSize = Enum.AutomaticSize.None })
			local back = corner(new("Frame", { Position = UDim2.fromOffset(0, 17), Size = UDim2.new(1, 0, 0, 8), BackgroundColor3 = Color3.fromRGB(45, 10, 12), BorderSizePixel = 0 }, f), 3)
			local fill = corner(new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.green, BorderSizePixel = 0 }, back), 3)
			partyRows[name] = { frame = f, fill = fill }
		end
	end
end

---------------------------------------------------------------- monster limb animation (client-side, smooth and free for the server)
local CollectionService = game:GetService("CollectionService")
local animated = {}
local function track(model)
	local joints = {}
	for _, d in ipairs(model:GetDescendants()) do
		if d:IsA("Weld") and d.Name:sub(1, 2) == "J_" then
			joints[d.Name] = { weld = d, base = d.C0 }
		end
	end
	local entry = { model = model, joints = joints, root = model:FindFirstChild("HumanoidRootPart"), phase = math.random() * 6, atk = 0, lastAtk = model:GetAttribute("Atk") }
	animated[model] = entry
	model:GetAttributeChangedSignal("Atk"):Connect(function()
		entry.atk = 1
	end)
	model:GetAttributeChangedSignal("Hurt"):Connect(function()
		local old = model:FindFirstChild("VB_Hurt")
		if old then
			old:Destroy()
		end
		local h = Instance.new("Highlight")
		h.Name = "VB_Hurt"
		h.FillColor = Color3.fromRGB(255, 60, 60)
		h.FillTransparency = 0.35
		h.OutlineTransparency = 1
		h.Parent = model
		TweenService:Create(h, TweenInfo.new(0.25), { FillTransparency = 1 }):Play()
		task.delay(0.3, function()
			h:Destroy()
		end)
	end)
end
CollectionService:GetInstanceAddedSignal("VBMob"):Connect(function(m)
	task.wait(0.1)
	track(m)
end)
CollectionService:GetInstanceRemovedSignal("VBMob"):Connect(function(m)
	animated[m] = nil
end)
for _, m in ipairs(CollectionService:GetTagged("VBMob")) do
	track(m)
end
RunService.Heartbeat:Connect(function(dt)
	local camPos = workspace.CurrentCamera.CFrame.Position
	for model, e in pairs(animated) do
		if not model.Parent or not e.root then
			animated[model] = nil
		elseif (e.root.Position - camPos).Magnitude < 120 then
			local v = e.root.AssemblyLinearVelocity
			local speed = Vector3.new(v.X, 0, v.Z).Magnitude
			local moving = math.clamp(speed / 8, 0, 1)
			e.phase += dt * (4 + speed * 0.5)
			local sw = math.sin(e.phase) * 0.7 * moving
			e.atk = math.max(0, e.atk - dt * 2.2)
			-- attack: raise the arm back, then strike down
			local p = 1 - e.atk
			local a = e.atk > 0 and (p < 0.45 and -2.2 * (p / 0.45) or -2.2 + 3.6 * ((p - 0.45) / 0.55)) or 0
			local j = e.joints
			if j.J_LeftLeg then j.J_LeftLeg.weld.C0 = j.J_LeftLeg.base * CFrame.Angles(sw, 0, 0) end
			if j.J_RightLeg then j.J_RightLeg.weld.C0 = j.J_RightLeg.base * CFrame.Angles(-sw, 0, 0) end
			if j.J_LeftArm then j.J_LeftArm.weld.C0 = j.J_LeftArm.base * CFrame.Angles(-sw * 0.6, 0, 0) end
			if j.J_RightArm then j.J_RightArm.weld.C0 = j.J_RightArm.base * CFrame.Angles(sw * 0.6 + a, 0, 0) end
		end
	end
end)

---------------------------------------------------------------- server events
Remotes:WaitForChild("State").OnClientEvent:Connect(function(s)
	local wasRaid = state.inRaid
	local oldTheme = state.area and state.area.theme
	state = s
	state.others = state.others or {}
	state.openParties = state.openParties or {}
	if s.inRaid and not wasRaid then
		view = "none"
		protectUntil = os.clock() + 8
	elseif wasRaid and not s.inRaid then
		view = "menu"
		tab = "play"
	end
	local theme = s.area and s.area.theme
	if theme ~= oldTheme then
		setArea(theme)
	end
	updateCarry()
	updateParty()
	if s.msg then
		msgLabel.Text = s.msg
		task.delay(4, function()
			if msgLabel.Text == s.msg then
				msgLabel.Text = ""
			end
		end)
	end
	updateViewmodel()
	render()
end)

Remotes:WaitForChild("Msg").OnClientEvent:Connect(function(str)
	msgLabel.Text = str
	task.delay(6, function()
		if msgLabel.Text == str then
			msgLabel.Text = ""
		end
	end)
end)
Remotes:WaitForChild("Feed").OnClientEvent:Connect(feedLine)
Remotes:WaitForChild("Result").OnClientEvent:Connect(showResult)
Remotes:WaitForChild("Invite").OnClientEvent:Connect(function(name, id)
	inviteFrom = id
	inviteText.Text = name .. " invited you to their party"
	inviteBox.Visible = true
	task.delay(25, function()
		if inviteFrom == id then
			inviteBox.Visible = false
		end
	end)
end)

local hitUntil = 0
Remotes:WaitForChild("Hit").OnClientEvent:Connect(function(pos, amount, crit)
	hitUntil = os.clock() + 0.15
	sHit:Play()
	local att = Instance.new("Attachment")
	att.WorldPosition = pos + Vector3.new(math.random() - 0.5, 0, math.random() - 0.5)
	att.Parent = workspace.Terrain
	local bb = new("BillboardGui", { Size = UDim2.fromOffset(120, 40), AlwaysOnTop = true, LightInfluence = 0 }, att)
	local l = new("TextLabel", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = tostring(amount) .. (crit and "!" or ""), TextColor3 = crit and Color3.fromRGB(255, 200, 40) or Color3.new(1, 1, 1), TextStrokeTransparency = 0.2, Font = BOLD, TextScaled = true }, bb)
	if crit then
		bb.Size = UDim2.fromOffset(160, 52)
	end
	TweenService:Create(bb, TweenInfo.new(0.8), { StudsOffset = Vector3.new(0, 3, 0) }):Play()
	TweenService:Create(l, TweenInfo.new(0.8), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
	task.delay(0.85, function()
		bb:Destroy()
		att:Destroy()
	end)
end)

local abilityReadyAt = 0
AbilityEvent.OnClientEvent:Connect(function(cd)
	abilityReadyAt = os.clock() + cd
end)

---------------------------------------------------------------- your character's attack animation (other players see it too)
local ATTACK_ANIMS = { slash = "rbxassetid://522635514", lunge = "rbxassetid://522638767" }
local animCache = {}
local function playAttackAnim(kind)
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local animator = hum and hum:FindFirstChildOfClass("Animator")
	if not animator then
		return
	end
	local cached = animCache[kind]
	if not cached or cached.animator ~= animator then
		local a = Instance.new("Animation")
		a.AnimationId = ATTACK_ANIMS[kind]
		local ok, tr = pcall(function()
			return animator:LoadAnimation(a)
		end)
		if not ok then
			return
		end
		tr.Priority = Enum.AnimationPriority.Action
		cached = { animator = animator, track = tr }
		animCache[kind] = cached
	end
	cached.track:Play(0.05, 1, 1.4)
end

---------------------------------------------------------------- extraction cutscene
local extracting = false
Remotes:WaitForChild("ExtractFx").OnClientEvent:Connect(function(portalPos, names, color)
	extracting = true
	overlay.Visible = false
	local cam = workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	local tint = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = color or Color3.fromRGB(70, 150, 255), BackgroundTransparency = 1, BorderSizePixel = 0, ZIndex = 50 }, gui)
	local bigText = text(gui, "EXTRACTING", 54, Color3.new(1, 1, 1), TITLE, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.42), Size = UDim2.new(0.9, 0, 0, 70), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3, TextTransparency = 1, ZIndex = 51 })
	local who = #names > 1 and ("Team extract: " .. table.concat(names, ", ")) or "Escaping the dungeon..."
	local sub = text(gui, who, 18, Color3.new(1, 1, 1), BOLD, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0.9, 0, 0, 30), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3, TextTransparency = 1, ZIndex = 51 })
	TweenService:Create(bigText, TweenInfo.new(0.6), { TextTransparency = 0 }):Play()
	TweenService:Create(sub, TweenInfo.new(0.6), { TextTransparency = 0 }):Play()
	local start = os.clock()
	local conn
	conn = RunService.RenderStepped:Connect(function()
		local t = os.clock() - start
		local ang = t * 0.9
		local radius = 18 - t * 2.5
		local camPos = portalPos + Vector3.new(math.cos(ang) * radius, 4 + t * 2.2, math.sin(ang) * radius)
		cam.CFrame = CFrame.lookAt(camPos, portalPos + Vector3.new(0, 2 + t, 0))
		if t > 2.2 then
			tint.BackgroundTransparency = math.max(0, 1 - (t - 2.2) / 0.9)
			tint.BackgroundColor3 = (color or Color3.fromRGB(70, 150, 255)):Lerp(Color3.new(1, 1, 1), math.clamp((t - 2.2) / 0.9, 0, 1))
		end
		if t > 3.2 then
			conn:Disconnect()
		end
	end)
	task.delay(4.2, function()
		TweenService:Create(tint, TweenInfo.new(0.8), { BackgroundTransparency = 1 }):Play()
		bigText:Destroy()
		sub:Destroy()
		task.wait(0.9)
		tint:Destroy()
		local cam = workspace.CurrentCamera
		if cam.CameraType == Enum.CameraType.Scriptable then
			cam.CameraType = Enum.CameraType.Custom
		end
		extracting = false
	end)
end)
player.CharacterAdded:Connect(function()
	local cam = workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Custom
end)

---------------------------------------------------------------- controls
local holding = false
local lastSwing = 0
local function tryAttack()
	if overlay.Visible or resultCard.Visible or extracting then
		return
	end
	local cd = state.cd or Items.Classes[state.cls].cd
	if os.clock() - lastSwing < cd then
		return
	end
	lastSwing = os.clock()
	swing = 1
	if Items.Classes[state.cls].melee then
		sSwing:Play()
		playAttackAnim("slash")
	else
		sShoot:Play()
		playAttackAnim("lunge")
	end
	AttackEvent:FireServer(workspace.CurrentCamera.CFrame.LookVector)
end

local function toggleMenu()
	if state.inRaid then
		view = view == "bag" and "none" or "bag"
	else
		view = view == "menu" and "none" or "menu"
	end
	render()
end
menuBtn.Activated:Connect(toggleMenu)

ContextActionService:BindAction("VB_Attack", function(_, st)
	if st == Enum.UserInputState.Begin then
		holding = true
		tryAttack()
	elseif st == Enum.UserInputState.End or st == Enum.UserInputState.Cancel then
		holding = false
	end
	return Enum.ContextActionResult.Pass
end, true, Enum.UserInputType.MouseButton1, Enum.KeyCode.ButtonR2)
ContextActionService:SetTitle("VB_Attack", "Attack")
ContextActionService:SetPosition("VB_Attack", UDim2.new(1, -150, 1, -150))

ContextActionService:BindAction("VB_Ability", function(_, st)
	if st == Enum.UserInputState.Begin and state.inRaid and not overlay.Visible and os.clock() >= abilityReadyAt then
		AbilityEvent:FireServer(workspace.CurrentCamera.CFrame.LookVector)
		swing = 1
		playAttackAnim("slash")
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.F, Enum.KeyCode.ButtonX)
ContextActionService:SetTitle("VB_Ability", "Skill")
ContextActionService:SetPosition("VB_Ability", UDim2.new(1, -240, 1, -120))

ContextActionService:BindAction("VB_Potion", function(_, st)
	if st == Enum.UserInputState.Begin then
		send("potion")
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.Q, Enum.KeyCode.ButtonY)
ContextActionService:SetTitle("VB_Potion", "Potion")
ContextActionService:SetPosition("VB_Potion", UDim2.new(1, -230, 1, -60))

ContextActionService:BindAction("VB_Menu", function(_, st)
	if st == Enum.UserInputState.Begin then
		toggleMenu()
	end
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.Tab, Enum.KeyCode.M, Enum.KeyCode.I, Enum.KeyCode.ButtonSelect)

ContextActionService:BindAction("VB_TakeAll", function(_, st)
	if st == Enum.UserInputState.Begin and state.loot then
		send("takeall")
		return Enum.ContextActionResult.Sink
	end
	return Enum.ContextActionResult.Pass
end, false, Enum.KeyCode.R, Enum.KeyCode.ButtonA)

ProximityPromptService.PromptTriggered:Connect(function(pp)
	if pp.Name == "Merchant" then
		tab = "shop"
		view = "menu"
		render()
	elseif pp.Name == "Stash" then
		tab = "gear"
		view = "menu"
		render()
	end
end)

---------------------------------------------------------------- per frame
local lastHealth
RunService.RenderStepped:Connect(function(dt)
	if holding then
		tryAttack()
	end
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if hum then
		local h, m = math.max(0, hum.Health), math.max(1, hum.MaxHealth)
		hpBar.Size = UDim2.fromScale(h / m, 1)
		hpText.Text = math.floor(h) .. " / " .. math.floor(m)
		if lastHealth and h < lastHealth - 0.5 then
			vignette.BackgroundTransparency = 0.2
		end
		lastHealth = h
		local low = state.inRaid and h / m < 0.3
		local target = low and (0.45 + 0.15 * math.sin(os.clock() * 5)) or 1
		vignette.BackgroundTransparency = math.min(target, vignette.BackgroundTransparency + dt * 1.5)
	end
	potChip.Text = "🧪 " .. state.pot
	lvlChip.Text = "Lv " .. (state.level or 1)
	xpBar.Size = UDim2.fromScale(math.clamp((state.xp or 0) / math.max(1, state.xpNext or 100), 0, 1), 1)
	carry.Visible = state.inRaid
	if state.inRaid and os.clock() < protectUntil then
		msgLabel.Text = "Spawn protection: " .. math.ceil(protectUntil - os.clock()) .. "s"
	elseif msgLabel.Text:sub(1, 16) == "Spawn protection" then
		msgLabel.Text = ""
	end
	for name, r in pairs(partyRows) do
		local pl = Players:FindFirstChild(name)
		local h = pl and pl.Character and pl.Character:FindFirstChildOfClass("Humanoid")
		r.fill.Size = UDim2.fromScale(h and math.clamp(h.Health / math.max(1, h.MaxHealth), 0, 1) or 0, 1)
	end
	bagChip.Text = "🎒 " .. #state.bag .. "/" .. Items.BAG_MAX
	local ab = Items.Classes[state.cls].ability
	local left = abilityReadyAt - os.clock()
	abilityChip.Text = left > 0 and (ab.name .. "  " .. math.ceil(left) .. "s") or ("[F] " .. ab.name)
	abilityChip.TextColor3 = left > 0 and C.muted or C.gold
	abilityChip.Visible = state.inRaid
	bagChip.Visible = state.inRaid

	local t = workspace:GetServerTimeNow()
	if state.inRaid and state.area then
		dName.Text = state.area.name
		if state.area.sanctuary then
			dTimer.Text = "Safe. Shop, then BLUE portal to extract or RED to go deeper"
			dTimer.TextColor3 = C.green
		elseif state.area.story then
			dTimer.Text = "Defeat the boss in the far corner, then take the RED portal"
			dTimer.TextColor3 = C.text
		else
			local remain = (workspace:GetAttribute(state.area.endKey or "") or t) - t
			dTimer.Text = "Collapses in " .. fmtTime(remain)
			dTimer.TextColor3 = remain < 120 and Color3.fromRGB(255, 110, 90) or C.text
		end
	else
		dName.Text = "The Lobby"
		dTimer.Text = "Open the menu to pick a dungeon"
		dTimer.TextColor3 = C.muted
	end
	for id, label in pairs(dungeonTimers) do
		local remain = (workspace:GetAttribute("End_" .. id) or t) - t
		local count = workspace:GetAttribute("Count_" .. id) or 0
		label.Text = (remain < 90 and "Collapsing, wait for the next one" or ("Collapses in " .. fmtTime(remain))) .. "   ·   Players inside: " .. count
	end

	local cHit = os.clock() < hitUntil and Color3.fromRGB(255, 80, 80) or Color3.new(1, 1, 1)
	for _, f in ipairs(crossParts) do
		f.BackgroundColor3 = cHit
	end
	cross.Visible = not overlay.Visible

	-- first-person weapon with a swing
	if vm then
		local cam = workspace.CurrentCamera
		local alive = hum and hum.Health > 0
		local firstPerson = (cam.CFrame.Position - cam.Focus.Position).Magnitude < 2
		swing = math.max(0, swing - dt * 4)
		local s = math.sin(swing * math.pi)
		local bob = 0
		if hum and hum.MoveDirection.Magnitude > 0.1 then
			bob = math.sin(os.clock() * 9) * 0.04
		end
		local cf
		if vmKind == "bow" or vmKind == "crossbow" then
			cf = cam.CFrame * CFrame.new(-0.55, -0.55 + bob, -1.9 + s * 0.25) * CFrame.Angles(-math.pi / 2, 0, math.rad(8))
		else
			cf = cam.CFrame * CFrame.new(0.85, -0.85 + bob, -1.6) * CFrame.Angles(-math.pi / 2 + 0.55 - s * 1.4, math.rad(-12) - s * 0.5, 0)
		end
		vm:PivotTo(cf)
		local visible = alive and firstPerson and not overlay.Visible
		for _, part in ipairs(vm:GetDescendants()) do
			if part:IsA("BasePart") then
				part.LocalTransparencyModifier = visible and 0 or 1
			end
		end
	end
end)

render()
send("sync")
