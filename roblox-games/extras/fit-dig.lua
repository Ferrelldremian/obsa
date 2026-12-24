task.spawn(function() -- PHONES: held sideways, the buttons covered the gold panel and PRESTIGE was off the screen. Made in roblox-games/extras
	local cam, pg = workspace.CurrentCamera, game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")
	local function find(start) for _, g in ipairs(pg:GetChildren()) do if g:IsA("ScreenGui") then for _, b in ipairs(g:GetDescendants()) do if (b:IsA("TextButton") or b:IsA("TextLabel")) and string.sub(b.Text, 1, #start) == start then return b end end end end return nil end
	local NAMES = { "⬆️ SURFACE", "🛒 SHOP", "⭐ VIP", "🌟 REBIRTH", "🎁 CODES", "👑 PRESTIGE", "💰 ", "👥 INVITE", "⚔️ VAULTBREAKERS", "Friends join" }
	local got, home = {}, {}
	for _ = 1, 40 do
		local all = true
		for i, name in ipairs(NAMES) do if not got[i] then got[i] = find(name) if got[i] then home[i] = { got[i].Parent, got[i].Position, got[i].Size, got[i].AnchorPoint } else all = false end end end
		if all then break end
		task.wait(1)
	end
	for i = 1, 7 do if not got[i] then return end end
	local grid = Instance.new("Frame")
	grid.BackgroundTransparency, grid.Position, grid.Size = 1, UDim2.fromOffset(10, 112), UDim2.fromOffset(212, 126)
	local lay = Instance.new("UIGridLayout")
	lay.CellSize, lay.CellPadding, lay.SortOrder = UDim2.fromOffset(102, 37), UDim2.fromOffset(6, 5), Enum.SortOrder.LayoutOrder
	lay.Parent = grid
	grid.Parent = home[6][1]
	local function scale(o, k) local s = o:FindFirstChildOfClass("UIScale") if not s then s = Instance.new("UIScale") s.Parent = o end s.Scale = k end
	local stats = got[7].Parent
	local function fit()
		local short = cam.ViewportSize.Y - 58 < 480
		for i = 1, 6 do
			got[i].LayoutOrder = i
			got[i].Parent = short and grid or home[i][1]
			if not short then got[i].Size, got[i].Position = home[i][3], home[i][2] end
		end
		scale(stats, short and 0.62 or 1)
		if got[8] then got[8].AnchorPoint, got[8].Position, got[8].Size = home[8][4], short and UDim2.new(1, -128, 0, 8) or home[8][2], short and UDim2.fromOffset(104, 36) or home[8][3] end
		if got[9] then got[9].Visible = not short end
		if got[10] then got[10].Visible = not short end
	end
	fit()
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
end)
