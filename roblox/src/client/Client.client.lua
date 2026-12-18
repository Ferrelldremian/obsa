-- Vaultbreakers: Extraction (Roblox) - client UI, HUD and controls
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local ContextActionService = game:GetService("ContextActionService")
local RunService = game:GetService("RunService")
local ProximityPromptService = game:GetService("ProximityPromptService")

local player = Players.LocalPlayer
local Items = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Items"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Act = Remotes:WaitForChild("Act")
local AttackEvent = Remotes:WaitForChild("Attack")

local ACCENT = Color3.fromRGB(217, 164, 65)
local PANEL = Color3.fromRGB(24, 24, 33)
local ROW = Color3.fromRGB(37, 37, 50)
local TEXT = Color3.fromRGB(232, 228, 216)

local state = { gold = 0, pot = 0, cls = "Fighter", eq = { w = 0, a = 0, t = 0 }, stash = {}, bag = {}, inRaid = false, hp = 100, dm = 0, def = 0 }
local view = "lobby" -- lobby | bag | none
local tab = "gear"
local note = nil

---------------------------------------------------------------- gui
local gui = Instance.new("ScreenGui")
gui.Name = "Vaultbreakers"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = true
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
end

-- HUD
local hpBack = new("Frame", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 16, 1, -24), Size = UDim2.fromOffset(220, 16), BackgroundColor3 = Color3.fromRGB(64, 0, 0), BorderSizePixel = 0 }, gui)
corner(hpBack, 4)
local hpBar = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(221, 51, 51), BorderSizePixel = 0 }, hpBack)
corner(hpBar, 4)
local hpText = new("TextLabel", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 16, 1, -44), Size = UDim2.fromOffset(420, 18), BackgroundTransparency = 1, TextColor3 = TEXT, TextXAlignment = Enum.TextXAlignment.Left, Font = Enum.Font.GothamMedium, TextSize = 14, Text = "" }, gui)
local timer = new("TextLabel", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 10), Size = UDim2.fromOffset(460, 22), BackgroundTransparency = 1, TextColor3 = TEXT, Font = Enum.Font.GothamBold, TextSize = 16, TextStrokeTransparency = 0.4, Text = "" }, gui)
local msgLabel = new("TextLabel", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.22), Size = UDim2.new(0.9, 0, 0, 50), BackgroundTransparency = 1, TextColor3 = Color3.fromRGB(255, 217, 138), Font = Enum.Font.GothamBold, TextSize = 18, TextWrapped = true, TextStrokeTransparency = 0.3, Text = "" }, gui)
local cross = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(16, 16), BackgroundTransparency = 1 }, gui)
local ch1 = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(2, 16), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0 }, cross)
local ch2 = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(16, 2), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0 }, cross)
local flash = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(200, 0, 0), BackgroundTransparency = 1, BorderSizePixel = 0, ZIndex = 0 }, gui)
local menuBtn = new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 48), Size = UDim2.fromOffset(90, 36), BackgroundColor3 = Color3.fromRGB(47, 47, 66), TextColor3 = TEXT, Font = Enum.Font.GothamBold, TextSize = 14, Text = "Menu" }, gui)
corner(menuBtn)

-- panel
local dim = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(4, 4, 7), BackgroundTransparency = 0.35, BorderSizePixel = 0, Visible = false, ZIndex = 5 }, gui)
local modal = new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "", Modal = true, AutoButtonColor = false, ZIndex = 5 }, dim) -- frees the mouse in first person
local panel = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0.94, 0, 0.88, 0), BackgroundColor3 = PANEL, ZIndex = 6 }, dim)
new("UISizeConstraint", { MaxSize = Vector2.new(560, 640) }, panel)
corner(panel, 14)
new("UIStroke", { Color = Color3.fromRGB(58, 58, 74) }, panel)
new("UIPadding", { PaddingTop = UDim.new(0, 12), PaddingBottom = UDim.new(0, 12), PaddingLeft = UDim.new(0, 12), PaddingRight = UDim.new(0, 12) }, panel)
local scroll = new("ScrollingFrame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 6, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(), ZIndex = 6 }, panel)
new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder }, scroll)

local order = 0
local function clear()
	for _, c in ipairs(scroll:GetChildren()) do
		if not c:IsA("UIListLayout") then
			c:Destroy()
		end
	end
	order = 0
end
local function nextOrder()
	order += 1
	return order
end
local function label(text, size, color)
	return new("TextLabel", { LayoutOrder = nextOrder(), Size = UDim2.new(1, -8, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1, TextColor3 = color or TEXT, Font = size and size > 16 and Enum.Font.GothamBold or Enum.Font.Gotham, TextSize = size or 14, TextWrapped = true, RichText = true, TextXAlignment = Enum.TextXAlignment.Left, Text = text, ZIndex = 7 }, scroll)
end
local function button(parent, text, on, cb, enabled)
	local b = new("TextButton", { Size = UDim2.fromOffset(0, 32), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = on and ACCENT or Color3.fromRGB(47, 47, 66), TextColor3 = on and Color3.fromRGB(17, 17, 17) or TEXT, Font = Enum.Font.GothamMedium, TextSize = 14, Text = "  " .. text .. "  ", ZIndex = 8, AutoButtonColor = true }, parent)
	corner(b)
	if enabled == false then
		b.BackgroundTransparency = 0.6
		b.TextTransparency = 0.6
		b.AutoButtonColor = false
	else
		b.Activated:Connect(cb)
	end
	return b
end
local function buttonRow()
	local f = new("Frame", { LayoutOrder = nextOrder(), Size = UDim2.new(1, -8, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1, ZIndex = 7 }, scroll)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Wraps = true, Padding = UDim.new(0, 6) }, f)
	return f
end
local function hex(c)
	return string.format("#%02x%02x%02x", math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5))
end
local function itemText(i, withValue)
	return '<font color="' .. hex(Items.RarityColor[i.r] or TEXT) .. '"><b>' .. i.n .. "</b></font> " .. Items.describe(i) .. (withValue and (" (" .. i.v .. "g)") or "")
end
local function row(text, buttons)
	local f = new("Frame", { LayoutOrder = nextOrder(), Size = UDim2.new(1, -8, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundColor3 = ROW, ZIndex = 7 }, scroll)
	corner(f)
	new("UIPadding", { PaddingTop = UDim.new(0, 6), PaddingBottom = UDim.new(0, 6), PaddingLeft = UDim.new(0, 8), PaddingRight = UDim.new(0, 8) }, f)
	new("TextLabel", { Size = UDim2.new(1, -150, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1, TextColor3 = TEXT, Font = Enum.Font.Gotham, TextSize = 14, TextWrapped = true, RichText = true, TextXAlignment = Enum.TextXAlignment.Left, Text = text, ZIndex = 8 }, f)
	local bf = new("Frame", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.fromOffset(145, 32), BackgroundTransparency = 1, ZIndex = 8 }, f)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Right, Padding = UDim.new(0, 4) }, bf)
	for _, b in ipairs(buttons or {}) do
		button(bf, b[1], false, b[2], b[3])
	end
	return f
end

local function isEq(id)
	return id ~= 0 and (state.eq.w == id or state.eq.a == id or state.eq.t == id)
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
local function send(a, b)
	Act:FireServer(a, b)
end

---------------------------------------------------------------- render
local render
local function setView(v)
	view = v
	render()
end

function render()
	clear()
	local show
	if state.loot then
		show = true
		label(state.loot.title, 20, ACCENT)
		label("Backpack " .. #state.bag .. "/" .. Items.BAG_MAX)
		local r = buttonRow()
		button(r, "Take all", true, function() send("takeall") end)
		button(r, "Close", false, function() send("closeloot") end)
		for i, it in ipairs(state.loot.items) do
			row(itemText(it, true), { { "Take", function() send("take", i) end } })
		end
	elseif view == "bag" and state.inRaid then
		show = true
		label("Backpack " .. #state.bag .. "/" .. Items.BAG_MAX, 20, ACCENT)
		label("Equipped items are at risk if you die. Gold is safe.")
		if #state.bag == 0 then
			label("Empty. Search chests!")
		end
		for _, it in ipairs(state.bag) do
			local b = {}
			if it.k ~= "l" then
				table.insert(b, { "Equip", function() send("equip", it.id) end, not (it.k == "w" and it.c ~= state.cls) and not isEq(it.id) })
			end
			if not isEq(it.id) then
				table.insert(b, { "Drop", function() send("drop", it.id) end })
			end
			row(itemText(it) .. (isEq(it.id) and " <i>(equipped)</i>" or ""), b)
		end
		button(buttonRow(), "Close", true, function() setView("none") end)
	elseif view == "lobby" and not state.inRaid then
		show = true
		label("Vaultbreakers: Extraction  <font size=\"12\">v1.1</font>", 22, ACCENT)
		if note then
			label("<b>" .. note .. "</b>")
		end
		label("Gold <b>" .. state.gold .. "</b>  ·  Potions " .. state.pot)
		local r = buttonRow()
		for _, t in ipairs({ { "gear", "Stash and gear" }, { "shop", "Merchant" }, { "cls", "Class" } }) do
			button(r, t[2], tab == t[1], function()
				tab = t[1]
				render()
			end)
		end
		local r2 = buttonRow()
		button(r2, "Enter the vault", true, function() send("enter") end)
		button(r2, "Close menu", false, function() setView("none") end)
		if tab == "gear" then
			label(state.cls .. "  ·  Health " .. state.hp .. "  ·  Damage " .. state.dm .. "  ·  Defense " .. state.def)
			for _, sl in ipairs({ { "w", "Weapon" }, { "a", "Armor" }, { "t", "Amulet" } }) do
				local it = findItem(state.eq[sl[1]])
				row(sl[2] .. ": " .. (it and itemText(it) or "empty"), it and { { "Unequip", function() send("unequip", sl[1]) end } } or {})
			end
			label("Stash " .. #state.stash .. "/" .. Items.STASH_MAX)
			local list = {}
			for _, it in ipairs(state.stash) do
				if not isEq(it.id) then
					table.insert(list, it)
				end
			end
			table.sort(list, function(a, b) return a.r > b.r end)
			for _, it in ipairs(list) do
				row(itemText(it, true), it.k ~= "l" and { { "Equip", function() send("equip", it.id) end, not (it.k == "w" and it.c ~= state.cls) } } or {})
			end
		elseif tab == "shop" then
			local total = 0
			for _, it in ipairs(state.stash) do
				if it.k == "l" then
					total += it.v
				end
			end
			row("Sell all treasures: " .. total .. " gold", { { "Sell all", function() send("sellall") end, total > 0 } })
			row("Health potion (" .. Items.POTION_PRICE .. "g) heals 50%, max 9", { { "Buy", function() send("buypot") end, state.gold >= Items.POTION_PRICE and state.pot < 9 } })
			row("Mystery gear crate (" .. Items.CRATE_PRICE .. "g)", { { "Buy", function() send("crate") end, state.gold >= Items.CRATE_PRICE } })
			for _, it in ipairs(state.stash) do
				if not isEq(it.id) then
					row(itemText(it, true), { { "Sell", function() send("sell", it.id) end } })
				end
			end
		else
			for _, c in ipairs(Items.ClassOrder) do
				row("<b>" .. c .. "</b>  " .. Items.Classes[c].info, { { state.cls == c and "Current" or "Choose", function() send("class", c) end, state.cls ~= c } })
			end
			label("Weapons only fit their own class.")
		end
		label('<font size="12">PC: click attacks, E searches/uses (hold at portals), Q potion, Tab backpack, M menu. Phone: use the on-screen buttons.</font>')
	end
	dim.Visible = show == true
	menuBtn.Text = state.inRaid and "Bag" or "Menu"
end

---------------------------------------------------------------- server events
Remotes:WaitForChild("State").OnClientEvent:Connect(function(s)
	local wasRaid = state.inRaid
	state = s
	if s.msg then
		note = s.msg
	end
	if wasRaid and not s.inRaid then
		view = "lobby"
		tab = "gear"
	elseif s.inRaid and not wasRaid then
		view = "none"
		note = nil
	end
	render()
end)

local msgUntil = 0
Remotes:WaitForChild("Msg").OnClientEvent:Connect(function(text)
	msgLabel.Text = text
	msgUntil = os.clock() + 6
end)

local hitUntil = 0
Remotes:WaitForChild("Hit").OnClientEvent:Connect(function()
	hitUntil = os.clock() + 0.15
end)

---------------------------------------------------------------- controls
local holding = false
local lastSwing = 0
local function tryAttack()
	if not state.inRaid or dim.Visible then
		return
	end
	local cd = Items.Classes[state.cls].cd
	if os.clock() - lastSwing < cd then
		return
	end
	lastSwing = os.clock()
	AttackEvent:FireServer(workspace.CurrentCamera.CFrame.LookVector)
end

local function toggleBag()
	if state.inRaid then
		setView(view == "bag" and "none" or "bag")
	else
		setView(view == "lobby" and "none" or "lobby")
	end
end

menuBtn.Activated:Connect(toggleBag)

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

ContextActionService:BindAction("VB_Potion", function(_, st)
	if st == Enum.UserInputState.Begin then
		send("potion")
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.Q, Enum.KeyCode.ButtonY)
ContextActionService:SetTitle("VB_Potion", "Potion")
ContextActionService:SetPosition("VB_Potion", UDim2.new(1, -230, 1, -90))

ContextActionService:BindAction("VB_Bag", function(_, st)
	if st == Enum.UserInputState.Begin then
		toggleBag()
	end
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.Tab, Enum.KeyCode.M, Enum.KeyCode.ButtonSelect)

-- the merchant and stash in the lobby open the menu
ProximityPromptService.PromptTriggered:Connect(function(pp)
	if pp.Name == "Merchant" then
		tab = "shop"
		setView("lobby")
	elseif pp.Name == "Stash" then
		tab = "gear"
		setView("lobby")
	end
end)

---------------------------------------------------------------- per-frame HUD
local lastHealth = nil
RunService.RenderStepped:Connect(function(dt)
	if holding then
		tryAttack()
	end
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if hum then
		local h, m = math.max(0, hum.Health), math.max(1, hum.MaxHealth)
		hpBar.Size = UDim2.fromScale(h / m, 1)
		hpText.Text = math.floor(h) .. "/" .. math.floor(m) .. "    Potions " .. state.pot .. "    Bag " .. #state.bag .. "/" .. Items.BAG_MAX .. "    " .. state.cls .. "    Gold " .. state.gold
		if lastHealth and h < lastHealth - 0.5 then
			flash.BackgroundTransparency = 0.55
		end
		lastHealth = h
	end
	flash.BackgroundTransparency = math.min(1, flash.BackgroundTransparency + dt * 2)

	local raidEnd = workspace:GetAttribute("RaidEnd") or 0
	local left = math.max(0, math.floor(raidEnd - workspace:GetServerTimeNow()))
	local clock = string.format("%d:%02d", left // 60, left % 60)
	if state.inRaid then
		timer.Text = "Vault collapses in " .. clock .. "    Players in vault: " .. (workspace:GetAttribute("InVault") or 1)
		timer.TextColor3 = left < 120 and Color3.fromRGB(255, 122, 102) or TEXT
	else
		timer.Text = "Next vault collapses in " .. clock .. "    Players in vault: " .. (workspace:GetAttribute("InVault") or 0)
		timer.TextColor3 = TEXT
	end

	local c = os.clock() < hitUntil and Color3.fromRGB(255, 85, 85) or Color3.new(1, 1, 1)
	ch1.BackgroundColor3, ch2.BackgroundColor3 = c, c
	cross.Visible = state.inRaid and not dim.Visible
	if os.clock() > msgUntil then
		msgLabel.Text = ""
	end
end)

render()
send("sync")
