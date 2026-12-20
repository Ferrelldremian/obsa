local player = game.Players.LocalPlayer
player.CharacterAdded:Connect(function(character)
	local humanoid = character:FindFirstChild("Humanoid")
	if humanoid then
		humanoid.BodyHeightScale.Value = 0.01
		humanoid.BodyWidthScale.Value = 0.01
		humanoid.BodyDepthScale.Value = 0.01
	end
end)