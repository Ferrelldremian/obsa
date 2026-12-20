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
