local M = MOCK
local raw, env = M.raw, M.env
local game, V = M.game, env.Vector3.new
local get = function(n) return game:GetService(n) end
local failed = 0
local function check(ok, what) if ok then print("  ok   " .. what) else failed += 1 print("  FAIL " .. what) end end
local function errors() for _, e in ipairs(M.errors) do failed += 1 print("  ERROR " .. e) end M.errors = {} end
local function run(secs, each) local e = M.clock + secs while M.clock < e do M.tick(1 / 20) if each then each() end if #M.errors > 3 then break end end errors() end
---------------------------------------------------------------- the bits of Roblox this game uses that the stand-in doesn't have
local Me = M.methods
function Me.Fire(o, ...) M.fire(o.Event, ...) end
function Me.Invoke(o, ...) return M.callbacks.OnInvoke(...) end
local wallRay = Me.Raycast
function Me.Raycast(ws, a, d, q)
	local best = wallRay(ws, a, d, { FilterType = env.Enum.RaycastFilterType.Include, FilterDescendantsInstances = { ws:FindFirstChild("Arena") } })
	if best then best.Instance = ws.Arena.Floor end
	local far = best and best.Distance or d.Magnitude
	for _, c in ipairs(ws:GetChildren()) do local r = raw[c].c == "Model" and not table.find(q.FilterDescendantsInstances, c) and c:FindFirstChild("HumanoidRootPart") if r then
		local o = r.CFrame.Position - a local t = o:Dot(d.Unit)
		if t > 0 and t < far and (o - d.Unit * t).Magnitude < r.Size.X then far = t best = { Instance = r, Position = a + d.Unit * t, Normal = V(0, 1, 0), Distance = t } end
	end end
	return best
end
function Me.ClearAllChildren(o) for _, c in ipairs(o:GetChildren()) do c:Destroy() end end
function Me.FindFirstChildWhichIsA(o, c) for _, k in ipairs(raw[o].kids) do if k:IsA(c) then return k end end end
function Me.FindFirstAncestorOfClass(o, c) local p = raw[o].parent while p do if raw[p].c == c then return p end p = raw[p].parent end end
function Me.IsDescendantOf(o, a) local p = raw[o].parent while p do if p == a then return true end p = raw[p].parent end return false end
function Me.AddItem(_, o, t) env.task.delay(t, function() if not raw[o].dead then o:Destroy() end end) end
function Me.GetPlayerFromCharacter(_, c) for _, p in ipairs(get("Players"):GetPlayers()) do if raw[p].p.Character == c then return p end end end
function Me.TakeDamage(h, n) if h.Parent:FindFirstChildOfClass("ForceField") or h.Health <= 0 then return end M.free = true h.Health = math.max(0, h.Health - n) M.free = false if h.Health <= 0 then M.fire(h.Died) end end
function Me.GetPartBoundsInRadius(_, p, r) local l = {} for _, d in ipairs(get("Workspace"):GetDescendants()) do if d:IsA("BasePart") and (d.CFrame.Position - p).Magnitude < r + 1 then table.insert(l, d) end end return l end
function Me.LoadCharacter(p)
	local ws = get("Workspace")
	M.free = true
	local old = raw[p].p.Character
	if old and not raw[old].dead then old:Destroy() end
	local tmp = M.player("tmp", 99)
	local c = raw[tmp].p.Character raw[tmp].p.Character = nil
	raw[c].p.Name = p.Name raw[p].p.Character = c
	for _, t in ipairs(p.Backpack:GetChildren()) do t:Destroy() end
	c:PivotTo(env.CFrame.new(raw[p].p.RespawnLocation.Position + V(0, 5, 0)))
	raw[c:FindFirstChild("Humanoid")].p.PlatformStand = false
	M.free = false
end
-- players and bots both live straight in the workspace, on a flat floor with some walls
function M.near() return get("Workspace"):FindFirstChild("Arena") end
---------------------------------------------------------------- the place
M.free = true
local ws, ss, rs = get("Workspace"), get("ServerStorage"), get("ReplicatedStorage")
local function part(name, size, at, up, cls) local p = M.make(cls or "Part", up, name) raw[p].p.Size, raw[p].p.CFrame, raw[p].p.Anchored, raw[p].p.CanCollide, raw[p].p.Transparency = size, env.CFrame.new(at), true, true, 0 return p end
local lobby = M.make("Model", ws, "Lobby") part("SpawnLocation", V(10, 1, 10), V(0, 300, 0), lobby, "SpawnLocation")
for i, n in ipairs({ "Arena", "Arena2", "Arena3", "Arena4" }) do
	local a = M.make("Model", ws, n)
	part("Floor", V(160, 2, 160), V(0, 299, 0), a)
	for k = -1, 1, 2 do part("Edge", V(160, 60, 2), V(0, 320, k * 80), a) part("Edge", V(2, 60, 160), V(k * 80, 320, 0), a) end
	for k = 0, 5 do part("Wall", V(16, 14, 3), V(math.sin(k) * 35, 306, math.cos(k) * 35), a) end
	local f = M.make("Folder", a, "SpawnLocations")
	for k = 0, 7 do part("Spawn", V(6, 1, 6), V(math.sin(k * 0.785) * 60, 300.5, math.cos(k * 0.785) * 60), f, "SpawnLocation") end
end
local mods = M.make("Folder", ss, "ModuleScripts")
for _, n in ipairs({ "GameSettings", "MatchManager", "PlayerManager", "Timer", "DisplayManager" }) do M.make("ModuleScript", mods, n) end
local ev = M.make("Folder", ss, "Events") M.make("BindableEvent", ev, "MatchStart") M.make("BindableEvent", ev, "MatchEnd")
for _, n in ipairs({ "Weapon", "Weapon2", "ClassicRocketLauncher", "ClassicTrowel" }) do M.make("Tool", ss, n) end
local dv = M.make("Folder", rs, "DisplayValues") M.make("StringValue", dv, "Status") M.make("IntValue", dv, "PlayersLeft") M.make("IntValue", dv, "TimeLeft")
local main = M.make("Script", get("ServerScriptService"), "GameManager")
M.make("Backpack", M.me, "Backpack")
raw[M.me].p.Character:Destroy() raw[M.me].p.RespawnLocation = lobby.SpawnLocation raw[game].p.Workspace = ws
raw[game].p.CreatorType = env.Enum.CreatorType.User raw[game].p.CreatorId = 5
M.free = false
M.env.tick = function() return M.clock end
M.env.warn = function(t) if not tostring(t):find("getting|timer|remaining") then table.insert(M.errors, "WARN " .. tostring(t)) end end
local runS, envS = M.side(SERVER)
M.enter(M.me)
env.task.spawn(function() M.free = true M.me:LoadCharacter() M.free = false end)
local feed = {}
env.task.spawn(function() runS("GameManager", main) end)
run(1)
rs:FindFirstChild("BattleFeed").OnClientEvent:Connect(function(k, a) table.insert(feed, { k, a }) if k == "winner" then feed.won = a end end)
local action = rs:FindFirstChild("BattleAction")
local seen, best = {}, 0
local function bots() local l = {} for _, c in ipairs(ws:GetChildren()) do if raw[c].c == "Model" and c.Name:find("bot%)") or c.Name == "BOSS BOT" then table.insert(l, c) end end return l end
local function play()
	-- the stand-in's welds don't pull parts along, so do it here
	for _, m in ipairs(ws:GetChildren()) do if raw[m].c == "Model" and m:FindFirstChild("HumanoidRootPart") then for _, p in ipairs(m:GetChildren()) do local w = p:FindFirstChildOfClass("Weld") if w then raw[p].p.CFrame = raw[w].p.Part0.CFrame * raw[w].p.C0 end end end end
	local c = raw[M.me].p.Character
	local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChild("Humanoid")
	if not r or not h or h.Health <= 0 or not M.me:GetAttribute("InMatch") then return end
	local t = M.me.Backpack:FindFirstChildOfClass("Tool")
	if t and not c:FindFirstChildOfClass("Tool") then for _, q in ipairs(M.me.Backpack:GetChildren()) do if q:GetAttribute("BWeapon") then q.Parent = c end end end
	local near, nd
	local l = bots()
	best = math.max(best, #l)
	for _, b in ipairs(l) do local d = (b.HumanoidRootPart.CFrame.Position - r.CFrame.Position).Magnitude if b.Humanoid.Health > 0 and (not nd or d < nd) then near, nd = b, d end end
	if near then
		local at = near.HumanoidRootPart.CFrame.Position
		local d = V(at.X - r.CFrame.Position.X, 0, at.Z - r.CFrame.Position.Z)
		raw[h].p.MoveDirection = nd > 9 and d.Unit or V()
		r.CFrame = env.CFrame.lookAt(r.CFrame.Position, r.CFrame.Position + d)
		if math.random() < 0.4 then action:FireServer("fire", at + V((math.random() - 0.5) * 4, 0, (math.random() - 0.5) * 4)) end
	end
end
M.free = true
local names = {}
for round = 1, 9 do
	feed.won, best = nil, 0
	local t0 = M.clock
	while M.clock - t0 < 420 and not feed.won do run(1, play) if #M.errors > 0 or failed > 0 then break end end
	local start for _, f in ipairs(feed) do if f[1] == "start" then start = f[2] end end
	local name = tostring(start):match("[%u ]+  ") or tostring(start)
	names[start and start:match("BOT BRAWL") or start and start:match("BOT SURVIVAL") or start and start:match("BOSS BOT") or "other"] = true
	check(feed.won ~= nil, ("%s in %ds, up to %d bots: %s"):format(tostring(start), M.clock - t0, best, tostring(feed.won)))
	run(6, play)
	if failed > 0 then break end
	if names["BOT BRAWL"] and names["BOT SURVIVAL"] and names["BOSS BOT"] and round > 3 then break end
end
check(names["BOT BRAWL"] and names["BOT SURVIVAL"] and names["BOSS BOT"], "all three bot modes came up")
check(not names.other, "one player never gets a mode that needs more people")
check(#bots() == 0, "the bots are gone after the match")
check(M.me.leaderstats.Kills.Value == 0 and M.me.leaderstats.Coins.Value > 0, "bots give coins (" .. M.me.leaderstats.Coins.Value .. ") but no Kills or Wins")
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0
