local part = script.Parent

local function shrinkCharacter(hit)
	local character = hit.Parent
	local humanoid = character:FindFirstChild("Humanoid")

	if humanoid then
		for _, part in pairs(character:GetChildren()) do
			if part:IsA("BasePart") then
				part.Size = part.Size * 0.5  -- Shrinks the player
			end
		end
	end
end

part.Touched:Connect(shrinkCharacter)
