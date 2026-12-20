local player = game.Players.LocalPlayer
player.CharacterAdded:Connect(function(character)
	-- Wait for character to load
	wait(1)

	for _, part in pairs(character:GetChildren()) do
		if part:IsA("BasePart") then
			part.Size = part.Size * 0.01  -- Makes the character 50% smaller
		end
	end

	-- Adjust HumanoidRootPart to prevent floating
	local humanoidRoot = character:FindFirstChild("HumanoidRootPart")
	if humanoidRoot then
		humanoidRoot.Position = humanoidRoot.Position - Vector3.new(0, 2, 0)
	end
end)
