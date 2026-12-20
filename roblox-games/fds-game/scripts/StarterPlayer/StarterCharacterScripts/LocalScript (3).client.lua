local player = game.Players.LocalPlayer

player.CharacterAdded:Connect(function(character)
	local humanoid = character:FindFirstChild("Humanoid")

	if humanoid then
		-- Adjust scaling for R15 characters
		humanoid.BodyHeightScale.Value = 0.01
		humanoid.BodyWidthScale.Value = 0.01
		humanoid.BodyDepthScale.Value = 0.01
		humanoid.HeadScale.Value = 0.01  -- Fixes big head issue

		-- Prevent sliding by resetting HipHeight
		humanoid.HipHeight = humanoid.HipHeight * 0.01
	end
end)
