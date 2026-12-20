local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local status = displayValues:WaitForChild("Status")

local textLabel = script.Parent
local screenGui = textLabel.Parent
local localPlayer = Players.LocalPlayer

local function updateText()
	textLabel.Text = status.Value
end

status.Changed:Connect(updateText)
updateText()

---------------------------------------------------------------------
-- Kill feed (top right)
---------------------------------------------------------------------
local feedFrame = Instance.new("Frame")
feedFrame.Name = "KillFeed"
feedFrame.BackgroundTransparency = 1
feedFrame.AnchorPoint = Vector2.new(1, 0)
feedFrame.Position = UDim2.new(1, -12, 0, 60)
feedFrame.Size = UDim2.new(0, 320, 0, 200)
feedFrame.Parent = screenGui

local layout = Instance.new("UIListLayout")
layout.SortOrder = Enum.SortOrder.LayoutOrder
layout.HorizontalAlignment = Enum.HorizontalAlignment.Right
layout.Padding = UDim.new(0, 4)
layout.Parent = feedFrame

local feedOrder = 0
local function addFeedLine(text, color)
	feedOrder += 1
	local line = Instance.new("TextLabel")
	line.LayoutOrder = feedOrder
	line.AutomaticSize = Enum.AutomaticSize.X
	line.Size = UDim2.new(0, 0, 0, 26)
	line.BackgroundColor3 = Color3.fromRGB(15, 15, 20)
	line.BackgroundTransparency = 0.35
	line.TextColor3 = color or Color3.new(1, 1, 1)
	line.Font = Enum.Font.GothamBold
	line.TextSize = 16
	line.Text = "  " .. text .. "  "
	Instance.new("UICorner", line).CornerRadius = UDim.new(0, 6)
	line.Parent = feedFrame

	-- keep the newest 6 lines
	local lines = {}
	for _, c in ipairs(feedFrame:GetChildren()) do
		if c:IsA("TextLabel") then table.insert(lines, c) end
	end
	table.sort(lines, function(a, b) return a.LayoutOrder < b.LayoutOrder end)
	while #lines > 6 do
		table.remove(lines, 1):Destroy()
	end

	task.delay(6, function()
		if line.Parent then
			local t = TweenService:Create(line, TweenInfo.new(0.5), { TextTransparency = 1, BackgroundTransparency = 1 })
			t:Play()
			t.Completed:Wait()
			line:Destroy()
		end
	end)
end

---------------------------------------------------------------------
-- Big centre banner (match start / winner)
---------------------------------------------------------------------
local banner = Instance.new("TextLabel")
banner.Name = "Banner"
banner.AnchorPoint = Vector2.new(0.5, 0.5)
banner.Position = UDim2.new(0.5, 0, 0.3, 0)
banner.Size = UDim2.new(0.8, 0, 0, 80)
banner.BackgroundTransparency = 1
banner.Font = Enum.Font.FredokaOne
banner.TextScaled = true
banner.TextColor3 = Color3.fromRGB(255, 215, 70)
banner.TextStrokeTransparency = 0.2
banner.TextTransparency = 1
banner.TextStrokeTransparency = 1
banner.Text = ""
banner.Parent = screenGui

local bannerToken = 0
local function showBanner(text, color)
	bannerToken += 1
	local myToken = bannerToken
	banner.Text = text
	banner.TextColor3 = color or Color3.fromRGB(255, 215, 70)
	banner.Size = UDim2.new(0.5, 0, 0, 50)
	banner.TextTransparency = 1
	banner.TextStrokeTransparency = 1
	TweenService:Create(banner, TweenInfo.new(0.35, Enum.EasingStyle.Back), {
		Size = UDim2.new(0.8, 0, 0, 80), TextTransparency = 0, TextStrokeTransparency = 0.2,
	}):Play()
	task.delay(3.5, function()
		if myToken == bannerToken then
			TweenService:Create(banner, TweenInfo.new(0.5), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
		end
	end)
end

---------------------------------------------------------------------
-- Messages from the server
---------------------------------------------------------------------
local feed = ReplicatedStorage:WaitForChild("BattleFeed", 30)
if feed then
	feed.OnClientEvent:Connect(function(kind, a, b)
		if kind == "kill" then
			local me = localPlayer.DisplayName
			local color = (a == me) and Color3.fromRGB(120, 255, 120) or ((b == me) and Color3.fromRGB(255, 110, 110) or nil)
			if a then
				addFeedLine(a .. "  ⚔  " .. b, color)
			else
				addFeedLine(b .. " was eliminated", color)
			end
		elseif kind == "start" then
			showBanner("FIGHT!  " .. tostring(a), Color3.fromRGB(255, 120, 70))
		elseif kind == "winner" then
			local suffix = (b and b > 0) and ("  (" .. b .. " kills)") or ""
			showBanner("🏆 " .. a .. " WINS!" .. suffix)
		elseif kind == "timeup" then
			showBanner("TIME'S UP", Color3.fromRGB(200, 200, 255))
		end
	end)
end

---------------------------------------------------------------------
-- Weapons + abilities (player side)
---------------------------------------------------------------------
local UserInputService = game:GetService("UserInputService")
local mouse = localPlayer:GetMouse()
local action = ReplicatedStorage:WaitForChild("BattleAction", 30)

local function aimPoint()
	return mouse.Hit and mouse.Hit.Position or Vector3.zero
end

-- Loadout card (bottom left)
local card = Instance.new("Frame")
card.Name = "Loadout"
card.AnchorPoint = Vector2.new(0, 1)
card.Position = UDim2.new(0, 12, 1, -12)
card.Size = UDim2.new(0, 250, 0, 86)
card.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
card.BackgroundTransparency = 0.25
card.Visible = false
Instance.new("UICorner", card).CornerRadius = UDim.new(0, 10)
card.Parent = screenGui

local function cardLine(y, size, color)
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Position = UDim2.new(0, 10, 0, y)
	t.Size = UDim2.new(1, -20, 0, size + 4)
	t.TextXAlignment = Enum.TextXAlignment.Left
	t.Font = Enum.Font.GothamBold
	t.TextSize = size
	t.TextColor3 = color
	t.TextWrapped = true
	t.Parent = card
	return t
end
local weaponLine = cardLine(6, 17, Color3.fromRGB(255, 220, 120))
local weaponDesc = cardLine(26, 12, Color3.fromRGB(200, 200, 210))
local abilityLine = cardLine(44, 17, Color3.fromRGB(120, 220, 255))
local abilityDesc = cardLine(64, 12, Color3.fromRGB(200, 200, 210))

-- Ability button (bottom right, also works on phones). Key: Q
local abilityBtn = Instance.new("TextButton")
abilityBtn.Name = "Ability"
abilityBtn.AnchorPoint = Vector2.new(1, 1)
abilityBtn.Position = UDim2.new(1, -24, 1, -150)
abilityBtn.Size = UDim2.new(0, 96, 0, 96)
abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
abilityBtn.TextColor3 = Color3.new(1, 1, 1)
abilityBtn.Font = Enum.Font.GothamBlack
abilityBtn.TextScaled = true
abilityBtn.Visible = false
Instance.new("UICorner", abilityBtn).CornerRadius = UDim.new(1, 0)
local pad = Instance.new("UIPadding", abilityBtn)
pad.PaddingLeft, pad.PaddingRight = UDim.new(0, 10), UDim.new(0, 10)
abilityBtn.Parent = screenGui

local readyAt = 0
local function refreshLoadout()
	local inMatch = localPlayer:GetAttribute("InMatch") == true
	card.Visible = inMatch
	abilityBtn.Visible = inMatch
	weaponLine.Text = "🔫 " .. tostring(localPlayer:GetAttribute("WeaponName") or "")
	weaponDesc.Text = tostring(localPlayer:GetAttribute("WeaponDesc") or "")
	abilityLine.Text = "✨ " .. tostring(localPlayer:GetAttribute("Ability") or "") .. "  [Q]"
	abilityDesc.Text = tostring(localPlayer:GetAttribute("AbilityDesc") or "")
end
for _, attr in ipairs({ "InMatch", "WeaponName", "Ability" }) do
	localPlayer:GetAttributeChangedSignal(attr):Connect(function()
		if attr == "Ability" then readyAt = 0 end
		refreshLoadout()
	end)
end
refreshLoadout()

task.spawn(function()
	while abilityBtn.Parent do
		local left = readyAt - os.clock()
		if left > 0 then
			abilityBtn.Text = tostring(math.ceil(left))
			abilityBtn.BackgroundColor3 = Color3.fromRGB(70, 70, 80)
		else
			abilityBtn.Text = tostring(localPlayer:GetAttribute("Ability") or "")
			abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
		end
		task.wait(0.1)
	end
end)

local function useAbility()
	if action and os.clock() >= readyAt and localPlayer:GetAttribute("InMatch") then
		action:FireServer("ability", aimPoint())
	end
end
abilityBtn.Activated:Connect(useAbility)
UserInputService.InputBegan:Connect(function(input, gp)
	if not gp and input.KeyCode == Enum.KeyCode.Q then useAbility() end
end)

-- Fire the new weapons (they have no scripts of their own)
local function watchTool(tool)
	if not tool:IsA("Tool") or not tool:GetAttribute("BWeapon") or tool:GetAttribute("Hooked") then return end
	tool:SetAttribute("Hooked", true)
	local holding = false
	tool.Activated:Connect(function()
		holding = true
		-- hold to keep firing (the server limits the fire rate)
		while holding and tool.Parent == localPlayer.Character do
			if action then action:FireServer("fire", aimPoint()) end
			task.wait(0.12)
		end
	end)
	tool.Deactivated:Connect(function() holding = false end)
	tool.Unequipped:Connect(function() holding = false end)
end
local function watchContainer(c)
	for _, t in ipairs(c:GetChildren()) do watchTool(t) end
	c.ChildAdded:Connect(watchTool)
end
watchContainer(localPlayer:WaitForChild("Backpack"))
if localPlayer.Character then watchContainer(localPlayer.Character) end
localPlayer.CharacterAdded:Connect(watchContainer)

-- Movement effects the server asks for (your own character moves on your device)
if action then
	action.OnClientEvent:Connect(function(kind, a)
		local char = localPlayer.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		if kind == "abilityUsed" then
			readyAt = os.clock() + (tonumber(a) or 5)
		elseif not root then
			return
		elseif kind == "knock" and typeof(a) == "Vector3" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Freefall) end
			root.AssemblyLinearVelocity += a
		elseif kind == "dash" then
			local look = workspace.CurrentCamera.CFrame.LookVector
			local flat = Vector3.new(look.X, 0, look.Z).Unit
			root.AssemblyLinearVelocity = flat * 110 + Vector3.new(0, 12, 0)
		elseif kind == "superjump" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Jumping) end
			root.AssemblyLinearVelocity = Vector3.new(root.AssemblyLinearVelocity.X, 120, root.AssemblyLinearVelocity.Z)
		end
	end)
end
