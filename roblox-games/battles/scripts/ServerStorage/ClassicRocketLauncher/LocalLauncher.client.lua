local mouse = game.Players.LocalPlayer:GetMouse()
local player = game.Players.LocalPlayer
local Tool = script.Parent

script.Parent.Activated:Connect(function()
	local myModel = player.Character
	if Tool.Enabled and myModel and myModel:FindFirstChild('Humanoid') and myModel.Humanoid.Health > 0 then
		Tool.Enabled = false
		game.ReplicatedStorage.ROBLOX_RocketFireEvent:FireServer(mouse.Hit.p)
		wait(3)
		Tool.Enabled = true
	end
end)

