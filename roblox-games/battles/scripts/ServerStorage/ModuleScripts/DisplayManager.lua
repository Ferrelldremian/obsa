local DisplayManager = {}

-- Services
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Display Values used to update Player GUI
local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local status = displayValues:WaitForChild("Status")
local playerLeft = displayValues:WaitForChild("PlayersLeft")
local timeLeft = displayValues:WaitForChild("TimeLeft")

-- Local Functions
local function updateRoundStatus()
	local t = tonumber(timeLeft.Value) or 0
	status.Value = ("👥 %s left   ⏱️ %d:%02d"):format(tostring(playerLeft.Value), t // 60, t % 60)
end

-- Module Functions
function DisplayManager.updateStatus(newStatus)
	status.Value = newStatus
end

playerLeft.Changed:Connect(updateRoundStatus)
timeLeft.Changed:Connect(updateRoundStatus)

return DisplayManager
