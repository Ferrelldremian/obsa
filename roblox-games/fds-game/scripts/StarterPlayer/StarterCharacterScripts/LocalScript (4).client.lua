local player = game.Players.LocalPlayer

player.CharacterAdded:Connect(function(character)
	wait(0.5)  -- Ensure the character fully loads

	for _, part in pairs(character:GetChildren()) do
		if part:IsA("BasePart") then
			part.Size = part.Size * 0.5
			part.Massless = true  -- Prevents sliding
		end
	end

	-- Adjust HumanoidRootPart to fix floating
	local rootPart = character:FindFirstChild("HumanoidRootPart")
	if rootPart then
		rootPart.Position = rootPart.Position - Vector3.new(0, 2, 0)
	end
end)

