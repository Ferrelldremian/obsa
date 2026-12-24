local rng = Random.new(SEED)
local me = HOLD().ME
local R = game:GetService("ReplicatedStorage"):FindFirstChild("Game")
if not R then error("the server never started: " .. REPORT()) end
local function pos() return me.Character and me.Character:FindFirstChild("HumanoidRootPart") end
local V = Vector3.new
R.OnClientEvent:Connect(function(w, ...) LOGN[w] = (LOGN[w] or 0) + 1 end)
if KEY == "fish" then R.OnClientEvent:Connect(function(w, a, b) if w == "cast" then task.wait(b + 0.2) R:FireServer("hook") elseif w == "fight" then task.wait(1.6) R:FireServer("land", rng:NextNumber() < 0.9, true) end end) end
local D = require(game:GetService("ReplicatedStorage").Shared.Data)
local next_, go = 0, 0
local GAME_PLAY = {
	fish = function(t) local r = pos() if not r then return end
		if phase == nil then phase = 0 r.CFrame = CFrame.new(0, 4, 0) * CFrame.Angles(0, 0.4, 0) * CFrame.new(0, 0, -44) end
		if t % 20 > 19.9 then r.CFrame = CFrame.new(D.ISLES[me:GetAttribute("At") or 1].at + V(0, 3, 6)) elseif t % 20 < 0.1 then r.CFrame = CFrame.new(D.ISLES[me:GetAttribute("At") or 1].at) * CFrame.Angles(0, 0.4, 0) * CFrame.new(0, 4, -44) elseif t % 60 > 30 and t % 60 < 30.1 then local z = math.min(5, (me:GetAttribute("At") or 1) + 1) r.CFrame = CFrame.new(D.ISLES[me:GetAttribute("At") or 1].at + V(-15, 3, -8)) R:FireServer("trip", z) end
		if t % 3 < 0.04 then R:FireServer("cast") end end,
	cart = function(t) HOLD().CONTROLS.x = math.sin(t * 0.9) * 0.8 end,
	garden = function(t) local h = me:GetAttribute("Garden") local r = pos() if not h or not r then return end local i = math.floor(t / 2) % 9 + 1 r.CFrame = CFrame.new(D.bed(h, i) + V(0, 4, 0)) if t % 2 < 0.04 then R:FireServer("plant", i, rng:NextInteger(1, 10)) end R:FireServer("pull", i) R:FireServer("bonk", h, i) end,
	kitchen = function(t) local r = pos() if not r then return end local i = math.floor(t / 1) % 24 + 1 r.CFrame = CFrame.new(D.PADS[i] + V(0, 4, 0)) if t % 1 < 0.04 then R:FireServer("build", i, rng:NextInteger(1, 7)) R:FireServer("raise", i) R:FireServer("swat") R:FireServer("go") end end,
	hotel = function(t) local h = me:GetAttribute("Hotel") local r = pos() if not h or not r then return end local o = D.origin(h) local k = math.floor(t / 0.7) % 20 if k < 3 then r.CFrame = CFrame.new(o + V(D.DESK, 3, 15)) elseif k < 9 then r.CFrame = CFrame.new(o + D.shelf(k - 2) + V(0, 3, -1)) else r.CFrame = CFrame.new(o + (D.room(k - 8)) + V(rng:NextNumber(-4, 4), 3, -5)) end end,
}
STEP(SECS, function(dt)
	local t = os.clock()
	if GAME_PLAY[KEY] then GAME_PLAY[KEY](t) elseif t > go then go = t + 2.5 local r, h = pos(), me.Character and me.Character:FindFirstChild("Humanoid") if r and h then h:MoveTo(r.Position + V(rng:NextNumber(-60, 60), 0, rng:NextNumber(-60, 60))) if rng:NextNumber() < 0.15 then r.CFrame = r.CFrame + V(0, rng:NextNumber(0, 25), 0) end end end
	if t > next_ then next_ = t + 0.35 if not CALM then MONKEY(rng) end end
end)
do -- leave and come back: is everything still there?
	local PS = game:GetService("Players")
	local ls = me:FindFirstChild("leaderstats")
	local before = {} if ls then for _, v in ipairs(ls:GetChildren()) do before[v.Name] = v.Value end end
	local pet = me:GetAttribute("Pet") or 0
	local coins, seen
	local c = R.OnClientEvent:Connect(function(w, s) if w == "me" then seen = s end end)
	STEP(0.5)
	PS.PlayerRemoving:Fire(me) STEP(3)
	if ls then ls:Destroy() end
	for k in pairs(me:GetAttributes()) do me:SetAttribute(k, nil) end
	seen = nil
	PS.PlayerAdded:Fire(me) STEP(6)
	ls = me:FindFirstChild("leaderstats")
	local bad = {}
	if not ls then table.insert(bad, "no leaderstats") else for k, v in pairs(before) do if (ls:FindFirstChild(k) and ls[k].Value or -1) < v then table.insert(bad, k .. " " .. v .. "->" .. tostring(ls:FindFirstChild(k) and ls[k].Value)) end end end
	if (me:GetAttribute("Pet") or 0) ~= pet then table.insert(bad, "pet " .. pet .. "->" .. tostring(me:GetAttribute("Pet"))) end
	LOGN["COMEBACK_" .. (#bad == 0 and "OK" or table.concat(bad, ";"))] = 1
end
