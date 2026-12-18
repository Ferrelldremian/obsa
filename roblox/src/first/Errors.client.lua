-- Vaultbreakers: shows script errors in a small box so they can be screenshotted and reported.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ScriptContext = game:GetService("ScriptContext")

local player = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "VB_Errors"
gui.ResetOnSpawn = false
gui.DisplayOrder = 200
gui.Parent = player:WaitForChild("PlayerGui")

local box = Instance.new("Frame")
box.Position = UDim2.new(0, 8, 0, 60)
box.Size = UDim2.new(0, 520, 0, 0)
box.AutomaticSize = Enum.AutomaticSize.Y
box.BackgroundColor3 = Color3.fromRGB(40, 8, 8)
box.BackgroundTransparency = 0.1
box.Visible = false
box.Parent = gui
Instance.new("UICorner", box).CornerRadius = UDim.new(0, 8)
local padding = Instance.new("UIPadding")
padding.PaddingTop, padding.PaddingBottom = UDim.new(0, 8), UDim.new(0, 8)
padding.PaddingLeft, padding.PaddingRight = UDim.new(0, 10), UDim.new(0, 10)
padding.Parent = box
local list = Instance.new("UIListLayout")
list.Padding = UDim.new(0, 4)
list.SortOrder = Enum.SortOrder.LayoutOrder
list.Parent = box

local function label(text, color, size)
	local l = Instance.new("TextLabel")
	l.BackgroundTransparency = 1
	l.Size = UDim2.new(1, 0, 0, 0)
	l.AutomaticSize = Enum.AutomaticSize.Y
	l.TextWrapped = true
	l.TextXAlignment = Enum.TextXAlignment.Left
	l.Font = Enum.Font.Code
	l.TextSize = size or 12
	l.TextColor3 = color
	l.Text = text
	l.Parent = box
	return l
end
local head = label("BUG FOUND: screenshot this box and send it to the developer", Color3.fromRGB(255, 200, 120), 13)
head.LayoutOrder = 0
head.Font = Enum.Font.GothamBold
local hide = Instance.new("TextButton")
hide.Size = UDim2.new(0, 70, 0, 22)
hide.BackgroundColor3 = Color3.fromRGB(90, 30, 30)
hide.TextColor3 = Color3.new(1, 1, 1)
hide.Font = Enum.Font.GothamBold
hide.TextSize = 12
hide.Text = "Hide"
hide.LayoutOrder = 999
hide.Parent = box
Instance.new("UICorner", hide).CornerRadius = UDim.new(0, 6)
hide.Activated:Connect(function()
	box.Visible = false
end)

local count, seen = 0, {}
local function add(line)
	if seen[line] or count >= 8 then
		return
	end
	seen[line] = true
	count += 1
	label(line, Color3.fromRGB(255, 225, 225)).LayoutOrder = count
	box.Visible = true
end

ScriptContext.Error:Connect(function(message, trace)
	local where = tostring(trace):match("[^\n]+") or ""
	add("[client] " .. tostring(message):sub(1, 200) .. "  @ " .. where:sub(1, 120))
end)
task.spawn(function()
	local ev = ReplicatedStorage:WaitForChild("VB_Errors", 30)
	if ev then
		ev.OnClientEvent:Connect(add)
	end
end)
