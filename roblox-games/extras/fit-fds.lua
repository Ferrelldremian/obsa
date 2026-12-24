task.spawn(function() -- PHONES: the buttons on the left used to go off the top of a phone held sideways. Made in roblox-games/extras
	local cam, pg = workspace.CurrentCamera, game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")
	local ORDER = { "⭐ Level", "🎮 Modes", "🧰 Spawn", "🔨 Build", "🏃 Run", "📍 Teleport" }
	local function find(start) for _, g in ipairs(pg:GetChildren()) do if g:IsA("ScreenGui") then for _, b in ipairs(g:GetChildren()) do if b:IsA("TextButton") and string.sub(b.Text, 1, #start) == start then return b end end end end return nil end
	local got = {}
	local function fit()
		local H = cam.ViewportSize.Y - 58 -- under Roblox's own bar
		local short, n = H < 480, 0
		for i, name in ipairs(ORDER) do
			local b = got[i]
			if b and b.Visible then
				b.AnchorPoint, b.Size = Vector2.zero, UDim2.fromOffset(110, 36)
				b.Position = short and UDim2.fromOffset(12 + math.floor(n / 3) * 116, 44 + n % 3 * 41) or UDim2.fromOffset(12, math.floor(H * 0.35) - 130 + n * 42)
				n += 1
			end
		end
		local list = got[6] and got[6].Parent:FindFirstChildOfClass("Frame")
		if list then list.Position = short and UDim2.fromOffset(250, 44) or UDim2.fromOffset(12, math.floor(H * 0.35) - 126 + n * 42) end
	end
	for _ = 1, 40 do
		local all = true
		for i, name in ipairs(ORDER) do got[i] = got[i] or find(name) if not got[i] then all = false end end
		fit()
		if all then break end
		task.wait(1)
	end
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
end)
