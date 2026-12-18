-- Vaultbreakers: title / loading screen shown while the game loads
local ReplicatedFirst = game:GetService("ReplicatedFirst")
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")

local player = Players.LocalPlayer
ReplicatedFirst:RemoveDefaultLoadingScreen()

local gui = Instance.new("ScreenGui")
gui.Name = "VB_Loading"
gui.IgnoreGuiInset = true
gui.DisplayOrder = 100
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")

local bg = Instance.new("Frame")
bg.Size = UDim2.fromScale(1, 1)
bg.BackgroundColor3 = Color3.fromRGB(8, 7, 11)
bg.BorderSizePixel = 0
bg.Parent = gui
local grad = Instance.new("UIGradient")
grad.Color = ColorSequence.new({
	ColorSequenceKeypoint.new(0, Color3.fromRGB(60, 36, 16)),
	ColorSequenceKeypoint.new(0.5, Color3.fromRGB(14, 11, 18)),
	ColorSequenceKeypoint.new(1, Color3.fromRGB(10, 22, 44)),
})
grad.Rotation = 90
grad.Parent = bg

local function label(text, size, color, font, y)
	local l = Instance.new("TextLabel")
	l.AnchorPoint = Vector2.new(0.5, 0.5)
	l.Position = UDim2.fromScale(0.5, y)
	l.Size = UDim2.new(0.9, 0, 0, size + 8)
	l.BackgroundTransparency = 1
	l.Text = text
	l.TextSize = size
	l.TextColor3 = color
	l.Font = font
	l.TextStrokeTransparency = 0.5
	l.TextWrapped = true
	l.Parent = bg
	return l
end
local title = label("VAULTBREAKERS", 84, Color3.fromRGB(236, 182, 70), Enum.Font.Garamond, 0.36)
local tg = Instance.new("UIGradient")
tg.Color = ColorSequence.new(Color3.fromRGB(255, 240, 180), Color3.fromRGB(200, 120, 30))
tg.Rotation = 90
tg.Parent = title
label("LOOT  ·  SURVIVE  ·  EXTRACT", 20, Color3.fromRGB(230, 225, 215), Enum.Font.GothamBold, 0.47)
local TIPS = {
	"You cannot hold block. Tap Shift just before a hit lands to PARRY it.",
	"BLUE portals get you out alive. RED portals take you deeper.",
	"Press C to dodge roll through attacks.",
	"New here? Follow the guide on the left of your screen.",
}
local tip = label(TIPS[math.random(1, #TIPS)], 16, Color3.fromRGB(170, 160, 185), Enum.Font.GothamMedium, 0.82)
local status = label("Loading the dungeon…", 15, Color3.fromRGB(150, 144, 160), Enum.Font.GothamMedium, 0.62)

-- progress bar
local barBack = Instance.new("Frame")
barBack.AnchorPoint = Vector2.new(0.5, 0.5)
barBack.Position = UDim2.fromScale(0.5, 0.57)
barBack.Size = UDim2.fromOffset(360, 6)
barBack.BackgroundColor3 = Color3.fromRGB(40, 34, 22)
barBack.BorderSizePixel = 0
barBack.Parent = bg
Instance.new("UICorner", barBack).CornerRadius = UDim.new(0, 3)
local bar = Instance.new("Frame")
bar.Size = UDim2.fromScale(0, 1)
bar.BackgroundColor3 = Color3.fromRGB(236, 182, 70)
bar.BorderSizePixel = 0
bar.Parent = barBack
Instance.new("UICorner", bar).CornerRadius = UDim.new(0, 3)

local start = os.clock()
local conn = RunService.RenderStepped:Connect(function()
	local loaded = game:IsLoaded() and player.PlayerGui:FindFirstChild("Vaultbreakers")
	local target = loaded and 1 or math.min(0.9, (os.clock() - start) / 6)
	bar.Size = UDim2.fromScale(bar.Size.X.Scale + (target - bar.Size.X.Scale) * 0.08, 1)
end)

if not game:IsLoaded() then
	game.Loaded:Wait()
end
player.PlayerGui:WaitForChild("Vaultbreakers", 20)
task.wait(math.max(0, 2.2 - (os.clock() - start)))

-- a PLAY button once everything is ready
status.Text = ""
local play = Instance.new("TextButton")
play.AnchorPoint = Vector2.new(0.5, 0.5)
play.Position = UDim2.fromScale(0.5, 0.66)
play.Size = UDim2.fromOffset(240, 56)
play.BackgroundColor3 = Color3.fromRGB(236, 182, 70)
play.TextColor3 = Color3.fromRGB(24, 16, 8)
play.Font = Enum.Font.GothamBlack
play.TextSize = 24
play.Text = "PLAY"
play.Modal = true
play.Parent = bg
Instance.new("UICorner", play).CornerRadius = UDim.new(0, 10)
local st = Instance.new("UIStroke")
st.Color = Color3.fromRGB(255, 230, 160)
st.Thickness = 2
st.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
st.Parent = play

local function close()
	if not gui.Parent then
		return
	end
	conn:Disconnect()
	for _, d in ipairs(gui:GetDescendants()) do
		if d:IsA("TextLabel") or d:IsA("TextButton") then
			TweenService:Create(d, TweenInfo.new(0.5), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
		end
		if d:IsA("GuiObject") then
			TweenService:Create(d, TweenInfo.new(0.5), { BackgroundTransparency = 1 }):Play()
		end
		if d:IsA("UIStroke") then
			TweenService:Create(d, TweenInfo.new(0.5), { Transparency = 1 }):Play()
		end
	end
	task.wait(0.55)
	gui:Destroy()
end
play.Activated:Connect(close)
task.delay(20, close) -- never trap anyone on the title screen
