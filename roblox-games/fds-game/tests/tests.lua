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
function Me.ClearAllChildren(o) for _, c in ipairs(o:GetChildren()) do c:Destroy() end end
function Me.FindFirstChildWhichIsA(o, c) for _, k in ipairs(raw[o].kids) do if k:IsA(c) then return k end end end
function Me.FindFirstAncestorOfClass(o, c) local p = raw[o].parent while p do if raw[p].c == c then return p end p = raw[p].parent end end
function Me.IsDescendantOf(o, a) local p = raw[o].parent while p do if p == a then return true end p = raw[p].parent end return false end
function Me.AddItem(_, o, t) env.task.delay(t, function() if not raw[o].dead then o:Destroy() end end) end
function Me.GetPlayerFromCharacter(_, c) for _, p in ipairs(get("Players"):GetPlayers()) do if raw[p].p.Character == c then return p end end end
function Me.TakeDamage(h, n) if h.Parent:FindFirstChildOfClass("ForceField") or h.Health <= 0 then return end M.free = true h.Health = math.max(0, h.Health - n) M.free = false if h.Health <= 0 then M.fire(h.Died) end end
function Me.GetPartBoundsInRadius(_, p, r) local l = {} for _, d in ipairs(get("Workspace"):GetDescendants()) do if d:IsA("BasePart") and (d.CFrame.Position - p).Magnitude < r + 1 then table.insert(l, d) end end return l end
local ws, rs, Players = get("Workspace"), get("ReplicatedStorage"), get("Players")
local wallRay = Me.Raycast
function Me.Raycast(_, a, d) local best = wallRay(ws, a, d, { FilterType = env.Enum.RaycastFilterType.Include, FilterDescendantsInstances = { ws.Map } }) if best then best.Instance = ws.Map.Floor end return best end
function M.near() return ws:FindFirstChild("Map") end
local function wear(p) -- a fresh character at the start
	M.free = true
	local old = raw[p].p.Character
	if old and not raw[old].dead then old:Destroy() end
	local tmp = M.player("tmp", 99)
	local c = raw[tmp].p.Character raw[tmp].p.Character = nil raw[c].p.Name = p.Name raw[p].p.Character = c
	c:PivotTo(env.CFrame.new(0, 305, 0)) raw[c:FindFirstChild("Humanoid")].p.PlatformStand = false
	M.free = false
	M.fire(p.CharacterAdded, c)
end
Me.LoadCharacter = wear
---------------------------------------------------------------- the place: a flat floor with four houses
M.free = true
local map = M.make("Model", ws, "Map")
local function part(name, size, at, up, cls) local p = M.make(cls or "Part", up, name) raw[p].p.Size, raw[p].p.CFrame, raw[p].p.Anchored, raw[p].p.CanCollide, raw[p].p.Transparency = size, env.CFrame.new(at), true, true, 0 return p end
part("Floor", V(400, 2, 400), V(0, 299, 0), map)
for i = 0, 3 do part("House", V(24, 16, 24), V(math.sin(i * 1.571 + 0.8) * 70, 308, math.cos(i * 1.571 + 0.8) * 70), map) end
part("SpawnLocation", V(8, 1, 8), V(0, 300, 0), map, "SpawnLocation")
raw[game].p.Workspace = ws
local function setup(p) M.make("Backpack", p, "Backpack") local ls = M.make("Folder", p, "leaderstats") local w = M.make("IntValue", ls, "Wins") raw[w].p.Value = 0 end
setup(M.me)
M.free = false
FD = { mapMin = V(-200, 299, -200), mapMax = V(200, 316, 200), groundY = 300, makeTool = function(n) M.free = true local t = M.make("Tool", nil, n) M.free = false return t end }
M.env.FD = FD
M.env.warn = function(t) table.insert(M.errors, "WARN " .. tostring(t)) end
local runS = M.side(SERVER)
M.enter(M.me)
env.task.spawn(function() runS("Modes", M.make("Script", get("ServerScriptService"), "Modes")) end)
run(0.5)
local mode, status = rs.FDMode, rs.FDModeStatus
local said = {}
mode.OnClientEvent:Connect(function(k, t) if k == "banner" then table.insert(said, t) end end)
local function heard(s) for _, t in ipairs(said) do if tostring(t):find(s, 1, true) then return t end end return nil end
local function zombies() local l = {} for _, c in ipairs(ws:GetChildren()) do if raw[c].c == "Model" and c.Name:find("Zombie") then table.insert(l, c) end end return l end
local function stars() local l = {} for _, c in ipairs(ws:GetChildren()) do if c.Name == "Star" then table.insert(l, c) end end return l end
local function me() local c = raw[M.me].p.Character return c, c.HumanoidRootPart, c.Humanoid end
local function start(name) said = {} mode:FireServer("propose", name) run(6) return status.Value end
local function over(max, each) local t0 = M.clock while status.Value ~= "" and M.clock - t0 < max do run(0.5, each) end run(2) return math.floor(M.clock - t0) end
local wins = M.me.leaderstats.Wins

print("Zombie Night, played well")
local s = start("Zombie Night")
check(s:find("ZOMBIE NIGHT"), "it starts with one player: " .. s)
local most, shot, reached = 0, 0, 0
local function hunter() -- aims for the nearest zombie, about as good as a person
	local _, r, h = me()
	local near, nd for _, z in ipairs(zombies()) do if z.Humanoid.Health > 0 then local d = (z.HumanoidRootPart.CFrame.Position - r.CFrame.Position).Magnitude if not nd or d < nd then near, nd = z, d end end end
	most = math.max(most, #zombies()) if h.Health > 0 then raw[h].p.Health = math.min(100, h.Health + 1 / 20) end -- Roblox heals 1 a second
	if near then
		if nd < 5 then reached += 1 end
		local push = V(-r.CFrame.Position.X, 0, -r.CFrame.Position.Z) * 0.012 -- keeps off the edges, and runs from all of them, not just one
		for _, z in ipairs(zombies()) do local a = r.CFrame.Position - z.HumanoidRootPart.CFrame.Position a = V(a.X, 0, a.Z) if z.Humanoid.Health > 0 and a.Magnitude < 45 and a.Magnitude > 0.1 then push += a.Unit * (30 / a.Magnitude) ^ 2 + V(-a.Z, 0, a.X).Unit * 0.5 end end
		for _, q in ipairs(ws.Map:GetChildren()) do if q.Name == "House" then local a = r.CFrame.Position - q.CFrame.Position a = V(a.X, 0, a.Z) if a.Magnitude < 28 then push += a.Unit * 3 end end end
		raw[h].p.MoveDirection = nd < 34 and push.Magnitude > 0.1 and push.Unit or V()
		if M.clock > shot and nd < 90 then shot = M.clock + 0.45 if math.random() < 0.65 then near.Humanoid:TakeDamage(25) end end
	end
end
local t = over(300, hunter)
check(heard("survived all 6 waves"), ("a good player wins in %ds, up to %d zombies at once"):format(t, most))
check(wins.Value == 1, "and gets one Win")
check(#zombies() == 0 and not ws:FindFirstChild("SpectatorBox"), "nothing is left behind")

print("Zombie Night, standing still")
start("Zombie Night")
t = over(300)
check(heard("The zombies win on wave"), ("someone who stands still loses in %ds: %s"):format(t, tostring((heard("The zombies win")))))
check(wins.Value == 1 and #zombies() == 0, "no Win for that")

print("Star Hunt")
s = start("Star Hunt")
check(#stars() >= 10, #stars() .. " stars, " .. s)
local inside = 0 for _, q in ipairs(stars()) do local p = q.CFrame.Position if p.Y < 301 or math.abs(p.X) > 200 or math.abs(p.Z) > 200 then inside += 1 end end
check(inside == 0, "every star can be reached")
t = over(140, function() local _, r, h = me() local n, nd for _, q in ipairs(stars()) do local d = q.CFrame.Position - r.CFrame.Position if not nd or d.Magnitude < nd then n, nd = d, d.Magnitude end end if n then r.CFrame = env.CFrame.new(r.CFrame.Position + n.Unit * math.min(nd, 16 / 20)) end end)
check(heard("You found all"), "found: " .. tostring((heard("You found"))))
check(wins.Value == 2 and #stars() == 0, "a Win for finding them all")
start("Star Hunt") over(140) check(heard("You found") or heard("Nobody found"), "doing nothing: " .. tostring((heard("Time's up")))) check(wins.Value == 2, "no Win for that")

print("Floor is Lava, and the modes that need friends")
s = start("Floor is Lava") check(s:find("LAVA"), s) t = over(200) check(heard("The lava got everyone"), "the lava wins against someone who stands still, in " .. t .. "s")
said = {} mode:FireServer("propose", "Tag") run(3) check(heard("needs 2 players") and status.Value == "", tostring((heard("needs 2"))))

print("Two players")
M.free = true local pal = M.player("Pal", 2) setup(pal) M.free = false M.enter(pal) wear(pal) run(46)
said = {} mode:FireServer("propose", "Zombie Night") run(20) check(status.Value:find("ZOMBIE NIGHT"), status.Value) t = over(300) check(heard("The zombies win"), "ends when both are out, after " .. t .. "s")
run(46) said = {} mode:FireServer("propose", "Tag") run(20) check(status.Value:find("TAG"), "the old modes still start: " .. status.Value)
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0
