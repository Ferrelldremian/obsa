-- Vaultbreakers: INVITE button, a button to try Dig to the Vault, and a one-time "favorite" pop-up
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local SocialService = game:GetService("SocialService")
local AvatarEditorService = game:GetService("AvatarEditorService")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local goDig = ReplicatedStorage:WaitForChild("GoDigToTheVault", 30)

local GOLD = Color3.fromRGB(240, 196, 80)
local PANEL = Color3.fromRGB(24, 22, 30)

local gui = Instance.new("ScreenGui")
gui.Name = "GrowthUI"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")

local function make(class, props, parent)
	local o = Instance.new(class)
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function corner(o, r)
	make("UICorner", { CornerRadius = UDim.new(0, r or 8) }, o)
	return o
end

local function button(text, y, color)
	local b = corner(make("TextButton", {
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.new(1, -12, 0, y),
		Size = UDim2.fromOffset(150, 38),
		BackgroundColor3 = color or PANEL,
		TextColor3 = GOLD,
		Font = Enum.Font.GothamBold,
		TextSize = 14,
		Text = text,
		AutoButtonColor = true,
	}, gui), 8)
	make("UIStroke", { Color = GOLD, Thickness = 1, Transparency = 0.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, b)
	return b
end

local invite = button("INVITE FRIENDS", 268)
make("TextLabel", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 307),
	Size = UDim2.fromOffset(150, 14),
	BackgroundTransparency = 1,
	TextColor3 = Color3.fromRGB(200, 200, 210),
	Font = Enum.Font.GothamMedium,
	TextSize = 11,
	Text = "Friend joins = +300 gold each",
}, gui)
invite.MouseButton1Click:Connect(function()
	local ok, can = pcall(function()
		return SocialService:CanSendGameInviteAsync(player)
	end)
	if ok and can then
		pcall(function()
			SocialService:PromptGameInvite(player)
		end)
	end
end)

local dig = button("PLAY DIG TO THE VAULT", 328, Color3.fromRGB(60, 44, 18))
dig.TextSize = 12
local confirmAt = 0
dig.MouseButton1Click:Connect(function()
	if not goDig then
		return
	end
	if os.clock() - confirmAt > 4 then
		confirmAt = os.clock()
		dig.Text = "TAP AGAIN TO GO"
		task.delay(4, function()
			dig.Text = "PLAY DIG TO THE VAULT"
		end)
		return
	end
	dig.Text = "TELEPORTING..."
	goDig:FireServer()
end)

-- one-time favorite pop-up after 8 minutes
task.delay(8 * 60, function()
	local pop = corner(make("Frame", {
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.new(0.5, 0, 1, -120),
		Size = UDim2.fromOffset(360, 104),
		BackgroundColor3 = PANEL,
		BackgroundTransparency = 0.05,
	}, gui), 12)
	make("UIStroke", { Color = GOLD, Thickness = 2 }, pop)
	local sc = make("UIScale", { Scale = 0.5 }, pop)
	TweenService:Create(sc, TweenInfo.new(0.3, Enum.EasingStyle.Back), { Scale = 1 }):Play()
	make("TextLabel", {
		Position = UDim2.fromOffset(12, 8),
		Size = UDim2.new(1, -24, 0, 38),
		BackgroundTransparency = 1,
		TextWrapped = true,
		TextColor3 = Color3.new(1, 1, 1),
		Font = Enum.Font.GothamBold,
		TextSize = 15,
		Text = "Enjoying Vaultbreakers? Favorite it to see new dungeons!",
	}, pop)
	local function small(text, x, color)
		return corner(make("TextButton", {
			Position = UDim2.new(x, x == 0 and 12 or 6, 1, -50),
			Size = UDim2.new(0.5, -18, 0, 40),
			BackgroundColor3 = color,
			TextColor3 = Color3.new(1, 1, 1),
			Font = Enum.Font.GothamBlack,
			TextSize = 15,
			Text = text,
		}, pop), 8)
	end
	local fav = small("FAVORITE", 0, Color3.fromRGB(200, 150, 30))
	local later = small("LATER", 0.5, Color3.fromRGB(70, 70, 80))
	fav.MouseButton1Click:Connect(function()
		pcall(function()
			AvatarEditorService:PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true)
		end)
		pop:Destroy()
	end)
	later.MouseButton1Click:Connect(function()
		pop:Destroy()
	end)
end)
