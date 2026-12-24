local CS = env.ColorSequence.new
env.ColorSequence.new = function(a, b) if type(a) == "table" and a[1] and typeof(a) == "table" then return CS(a[1], a[#a]) end return CS(a, b) end
env.ColorSequenceKeypoint = { new = function(_, c) return c end }
local V = env.Vector3.new
M.methods.Move = function(o, d) raw[o].p.MoveDirection = d end
local ws, RS = get("Workspace"), get("ReplicatedStorage")
local function run(secs, each) local e = M.clock + secs while M.clock < e do M.tick(1 / 20) if each then each() end if #M.errors > 3 then break end end errors() return failed == 0 end
M.free = true
local shared = M.make("Folder", RS, "Shared")
for _, n in ipairs({ "Core", "Data", "Kit", "Models", "Figure", "Dungeon" }) do M.make("ModuleScript", shared, n) end
raw[M.me].p.CharacterAdded = nil
raw[get("Lighting")].p.ClockTime = 18
M.free = false
local runS, envS = M.side(SERVER)
local runC, envC = M.side(CLIENT)
env.task.spawn(function() runS("Main", M.make("Script", get("ServerScriptService"), "Main")) end)
env.task.spawn(function() runS("ExtrasS", M.make("Script", get("ServerScriptService"), "ExtrasS")) end)
run(0.4)
local n = 0 for _, o in ipairs(ws:GetDescendants()) do if o:IsA("BasePart") then n += 1 end end
print("  camp: " .. n .. " parts") check(n < 900, "the camp is light enough for phones")
M.enter(M.me)
run(0.6)
env.task.spawn(function() runC("Client", M.make("LocalScript", raw[M.me].kids[2], "Client")) end)
env.task.spawn(function() runC("ExtrasC", M.make("LocalScript", raw[M.me].kids[2], "ExtrasC")) end)
local remote, state = RS:FindFirstChild("Torches"), RS:FindFirstChild("TorchesState")
local st = {}
remote.OnClientEvent:Connect(function(k, a) if k == "round" then st.r = a elseif k == "me" then st.me = a elseif k == "over" then st.over = a elseif k == "go" then st.go = true elseif k == "wait" then st.wait = a st.go = false elseif k == "ev" then for _, e in ipairs(a) do st[e.k] = (st[e.k] or 0) + 1 end end end)
state.OnClientEvent:Connect(function(s, m) st.s, st.m = s, m end)
local C, Data = envC.require(shared.Core), envC.require(shared.Data)
local gui = raw[M.me].kids[1]
run(1)
gui = gui:FindFirstChild("Torches")
check(gui ~= nil and st.me ~= nil, "the camp screen opens") if not st.me then return false end
local function send(...) remote:FireServer(...) end
local function shown(o) while o and o ~= gui do if raw[o].p.Visible == false then return false end o = o.Parent end return true end
local function button(t) for _, b in ipairs(gui:GetDescendants()) do if b:IsA("TextButton") and shown(b) and b.Text == t then return b end end end
local function press(t) local b = button(t) check(b ~= nil, "button: " .. t) if b then M.fire(b.Activated) end run(0.3) end
for _, q in ipairs({ { "pick", 0 / 0 }, { "pick", 99 }, { "flame", 8 }, { "role", "king" }, { "role", {} }, { "grab" }, { "use", 5 }, { "nope" }, { "flame", "x" } }) do send(q[1], q[2]) end
run(0.4) check(st.me.flame == 1 and st.me.role == "any", "nonsense is ignored")
-- does everything fit on this screen?
local function box(o)
	local p, s, a, up = o.Position, o.Size, o.AnchorPoint, o.Parent
	local x0, y0, w0, h0, k = 0, 0, VIEW[1], VIEW[2] - 58, 1
	if up and not up:IsA("ScreenGui") then x0, y0, w0, h0, k = box(up) end
	local u = o:FindFirstChildOfClass("UIScale") local me = k * (u and u.Scale or 1)
	local w, h = s.X.Scale * w0 + s.X.Offset * me, s.Y.Scale * h0 + s.Y.Offset * me
	return x0 + p.X.Scale * w0 + p.X.Offset * k - a.X * w, y0 + p.Y.Scale * h0 + p.Y.Offset * k - a.Y * h, w, h, me
end
local function fits(what)
	local l, ok = {}, true
	for _, o in ipairs(gui:GetDescendants()) do if o:IsA("TextButton") and shown(o) or o:IsA("TextLabel") and shown(o) and o.Text ~= "" then
		local x, y, w, h = box(o)
		if x < -1 or y < -1 or x + w > VIEW[1] + 1 or y + h > VIEW[2] - 57 then ok = false print("    off the screen: " .. o.Text:gsub("\n", " ")) end
		if o:IsA("TextButton") then for _, q in ipairs(l) do if x < q[1] + q[3] - 2 and q[1] < x + w - 2 and y < q[2] + q[4] - 2 and q[2] < y + h - 2 and q[5].Parent ~= nil then ok = false print("    on top of each other: " .. o.Text:gsub("\n", " ") .. " / " .. q[5].Text:gsub("\n", " ")) end end table.insert(l, { x, y, w, h, o }) end
	end end
	check(ok, what .. " fits on the screen")
end
local cam = ws.CurrentCamera
local root = raw[M.me].p.Character.HumanoidRootPart
local hum = raw[M.me].p.Character.Humanoid
local function behind(r) -- as Roblox's own camera does it: pulled in when a wall is in the way
	local a = r.CFrame.LookVector local from, d = r.Position + V(0, 2, 0), a * -13 + V(0, 6, 0)
	local q = { FilterType = env.Enum.RaycastFilterType.Include, FilterDescendantsInstances = { ws:FindFirstChild("Arena1") } }
	local hit = M.methods.Raycast(ws, from, d, q) if hit then d = d * math.max(0.12, hit.Distance / d.Magnitude - 0.08) end
	cam.CFrame = env.CFrame.lookAt(from + d, r.Position + a * 6 + V(0, 1, 0))
end
run(1) cam.CFrame = env.CFrame.lookAt(V(0, 13, 24), V(0, 7, -30)) DUMP("to-help") press("GOT IT") check(st.me.seen, "the help window is only shown once")
fits("the camp") DUMP("to-camp")
press("🕯️ FLAMES") DUMP("to-flames") press("🕯️ FLAMES")
---------------------------------------------------------------- playing: walk where the rules say, tap the signs
local D, G2, path, goal, pickAt, keys = nil, nil, nil, nil, 0, {}
local function field(x, z, hunt, touch) for i = 0, G2.gates.n - 1 do G2.gates[i].shut = st.s.g[i + 1] == 1 and 1 or 0 end for i = 0, 1 do G2.exits[i] = st.s.e[i + 1] end return C.field(G2, C.tile(x), C.tile(z), hunt, touch) end
local function walk(f, hunt)
	local p = (root.Position - Data.AT) / Data.K
	local x, z = C.tile(p.X), C.tile(p.Z)
	local d = f[C.id(x, z)]
	if not d or d <= 0 then return d == 0 end
	for _, q in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do if f[C.id(x + q[1], z + q[2])] == d - 1 then
		local gx, gz = C.mid(x + q[1]) - p.X, C.mid(z + q[2]) - p.Z
		local side = q[1] ~= 0 and C.mid(z) - p.Z or C.mid(x) - p.X
		if math.abs(side) > 0.35 then if q[1] ~= 0 then gx = 0 gz = side else gz = 0 gx = side end end
		local v = V(gx, 0, gz).Unit
		raw[hum].p.MoveDirection = v
		root.CFrame = env.CFrame.lookAt(root.Position, root.Position + v)
		return false
	end end
end
local function play()
	if not (st.r and st.go and st.s) then return end
	if D ~= st.r.seed then D = st.r.seed G2 = C.round(D, "warden", { n = 0 }) goal = nil st.t = 0 end
	raw[hum].p.MoveDirection = V()
	local mine = st.r.me > 0 and st.s.p[st.r.me]
	if not mine or mine[4] ~= "run" then return end
	local p = (root.Position - Data.AT) / Data.K
	local hunt = st.r.who[st.r.me].role == "hunt"
	if M.clock > (st.think or 0) or not goal then
		st.think = M.clock + 0.7
		local best, bd, touch = nil, 1e9, true
		local function try(x, z, add, k, t) local d = math.sqrt((x - p.X) ^ 2 + (z - p.Z) ^ 2) + add if d < bd then best, bd, touch = { x = x, z = z, k = k }, d, t end end
		local W = G2.M
		if hunt then for i, w in ipairs(st.r.who) do local q = st.s.p[i] if w.role == "run" and q[4] == "run" and q[5] % 64 < 32 then try(q[1], q[2], 0, "man", false) end end
		else
			for i, w in ipairs(st.r.who) do local q = st.s.p[i] if q[4] == "caged" then try(q[1], q[2], -5, "cage", true) end end
			if st.s.w then for i = 0, 1 do local e = W.exits[i] try(e.x, e.z, 0, "exit", st.s.e[i + 1] < 1) end else for i = 0, 6 do if st.s.r[i + 1] < 1 then try(W.runes[i].x, W.runes[i].z, 0, "rune", true) end end end
		end
		goal = best
		if best then goal.f = field(best.x, best.z, hunt, touch) end
	end
	if not goal then return end
	if hunt then
		local d = math.sqrt((goal.x - p.X) ^ 2 + (goal.z - p.Z) ^ 2)
		if d < 1.9 then root.CFrame = env.CFrame.lookAt(root.Position, root.Position + V(goal.x - p.X, 0, goal.z - p.Z)) if st.m.grab <= 0 then send("grab") end else walk(goal.f, true) end
		if st.m.cd <= 0 and M.clock > (st.pw or 0) then st.pw = M.clock + 5 send("power") end
		return
	end
	if st.m and st.m.o then
		if M.clock > pickAt then pickAt = M.clock + 0.45 for i = 1, 4 do if st.m.o[i] == st.m.g then M.fire(button(Data.GLYPHS[st.m.g]).Activated) end end end
		return
	end
	local there = walk(goal.f)
	if there and st.m and st.m.near == "" then raw[hum].p.MoveDirection = V(goal.x - p.X, 0, goal.z - p.Z).Unit return end
	if there and M.clock > (st.useAt or 0) then st.useAt = M.clock + 0.6 if goal.k == "rune" and st.m.near == "rune" then send("use", true) send("use", false) elseif goal.k ~= "rune" then send("use", true) end end
end
local function count() local n = 0 for _, o in ipairs(ws:GetDescendants()) do if o:IsA("BasePart") then n += 1 end end return n end
local before = count()
local function playRound(roleName, shots, limit)
	st.over, st.go, st.s, st.r = nil, false, nil, nil
	send("role", roleName) run(0.2) send("now")
	run(3)
	check(st.r ~= nil, "a round starts") if not st.r then return end
	print("  " .. st.r.hunter .. ", seed " .. st.r.seed .. ", you are " .. (st.r.me > 0 and st.r.who[st.r.me].role or "watching"))
	run(1.5) check(st.go and st.s ~= nil, "the dungeon opens")
	if shots then local c = count() print("  dungeon: " .. (c - before) .. " parts") check(c - before < 2600, "the dungeon is light enough for phones") end
	local t0, took = M.clock, {}
	local function shot(k) if shots and not took[k] then took[k] = true behind(root) M.tick(1 / 20) fits(k) DUMP("to-" .. k) end end
	while not st.over and M.clock - t0 < (limit or 420) and failed < 6 do
		run(0.1, play)
		if not st.s then break end
		if M.clock - t0 > 2 then shot(roleName .. "-start") end
		if st.m and st.m.o and M.clock - t0 > 4 then shot(roleName .. "-quiz") end
		if st.r.me > 0 and st.s.p[st.r.me][4] == "caged" then shot(roleName .. "-cage") end
		for i, w in ipairs(st.r.who) do local q = st.s.p[i] if not took[roleName .. "-close"] and i ~= st.r.me and (w.role == "hunt") == (roleName ~= "hunt") and q[4] == "run" and M.clock - t0 > 8 and (V(q[1], 0, q[2]) * Data.K + Data.AT + V(0, 3, 0) - root.Position).Magnitude < 15 then root.CFrame = env.CFrame.lookAt(root.Position, Data.AT + V(q[1], 0, q[2]) * Data.K + V(0, 3, 0)) shot(roleName .. "-close") end end
	end
	check(st.over ~= nil, "the round ends")
	if st.over then local q = st.r.me > 0 and st.over.list[st.r.me] print(string.format("  %d of %d got out in %d seconds. You: %s", st.over.free, st.over.of, st.over.t, q and table.concat(q, " ") or "-")) end
	run(1) if shots then fits("the end of the round") DUMP("to-over") end
	run(9)
	check(root.Position.Y < 100 and not root.Anchored, "back in the camp") check(count() <= before + 60, "the dungeon is cleaned up (" .. count() - before .. ")")
	check(root.Position.Y > -5, "standing on the ground")
end
playRound("run", true)
playRound("hunt", true)
for i = 1, 4 do playRound(i % 2 == 0 and "hunt" or "run") if failed > 5 then break end end
print("  escapes " .. st.me.esc .. ", caught " .. st.me.got .. ", runes " .. tostring(M.me:GetAttribute("TRunes")) .. ", level " .. tostring(M.me:GetAttribute("XLevel")))
check((M.me:GetAttribute("TRunes") or 0) > 0, "runes can be woken") check(st.me.got > 0, "the hunter can catch") check((M.me:GetAttribute("XLevel") or 0) > 1, "playing gives levels")
-- cheating: jumping across the dungeon
st.over, st.go = nil, false send("role", "run") run(0.2) send("now") run(5)
local was = root.Position root.CFrame = root.CFrame + V(60, 0, 0) run(0.4) check((root.Position - was).Magnitude < 20, "nobody can jump across the dungeon")
-- leaving in the middle of a round: a computer player takes over
send("quit") run(0.5) check(root.Position.Y < 100, "leaving puts you back in the camp") press("👁️ WATCH THE ROUND") run(0.5) fits("watching") cam.CFrame = env.CFrame.lookAt(raw[cam].p.CameraSubject and root.Position or root.Position, root.Position + V(0, 0, 1))
local w = raw[cam].p.CameraSubject check(w and w.Name == "Middle", "the camera follows somebody") press("🏕️ BACK TO CAMP")
M.enter(M.player("Mia", 2)) run(3)
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0
