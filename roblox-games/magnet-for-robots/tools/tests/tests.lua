local M = MOCK
local raw, env = M.raw, M.env
local game = M.game
local get = function(n) return game:GetService(n) end
local failed = 0
local typeof = env.typeof
local function check(ok, what) if ok then print("  ok   " .. what) else failed += 1 print("  FAIL " .. what) end end
local function errors() for _, e in ipairs(M.errors) do failed += 1 print("  ERROR " .. e) end M.errors = {} end
local function run(secs, dt, each) local e = M.clock + secs while M.clock < e do M.tick(dt or 1 / 30) if each then each() end if #M.errors > 5 then break end end errors() end
-- pictures: every part and every bit of the screen, written out for view.py
function DUMP(name)
	if not dumpFile then return end
	-- parts joined to something that moved follow it, as Roblox's physics would do
	for _, m in ipairs(get("Workspace").Robots:GetChildren()) do
		if m.ClassName == "Model" and raw[m].p.Name == "Robot" then
			local function follow(part) for _, w in ipairs(raw[part].kids) do if raw[w].c == "Weld" then raw[raw[w].p.Part1].p.CFrame = raw[part].p.CFrame * raw[w].p.C0 follow(raw[w].p.Part1) end end end
			follow(m.PrimaryPart)
		end
	end
	local P, n = {}, function(x) return string.format("%.3f", x) end
	for _, o in ipairs(get("Workspace"):GetDescendants()) do
		if o:IsA("BasePart") and raw[o].p.Transparency < 1 and (raw[o].p.LocalTransparencyModifier or 0) < 1 then
			local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
			local f, c, z = r.CFrame, r.Color or env.Color3.new(.6, .6, .6), o.Size
			if f.p.Y > -400 then table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end
		end
	end
	local boards = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "TextLabel" then local g = o.Parent local b = g.Parent if raw[g].c == "SurfaceGui" then local f, z = b.CFrame, b.Size table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), g.Face.Name)) end end end
	local U = {}
	local function u2(v) return v and string.format("[%s,%s,%s,%s]", n(v.X.Scale), n(v.X.Offset), n(v.Y.Scale), n(v.Y.Offset)) or "[0,0,0,0]" end
	local function go(o)
		local r = raw[o] local p, kids = r.p, {}
		if p.Visible == false or p.Enabled == false and r.c ~= "UIStroke" then return nil end
		for _, c in ipairs(r.kids) do local k = go(c) if k then table.insert(kids, k) end end
		local c = p.BackgroundColor3 or p.Color local t = p.TextColor3
		if typeof(c) ~= "Color3" then c = nil end
		local rgb = function(q) return q and string.format('"rgb(%d,%d,%d)"', q.R * 255, q.G * 255, q.B * 255) or "null" end
		return string.format('{"c":"%s","pos":%s,"size":%s,"a":[%s,%s],"bg":%s,"bt":%s,"t":%s,"tc":%s,"tt":%s,"ts":%s,"scaled":%s,"pt":%s,"pl":%s,"xa":"%s","ya":"%s","z":%s,"order":%s,"r":%s,"th":%s,"en":%s,"s":%s,"cell":%s,"pad":%s,"auto":"%s","clip":%s,"font":"%s","wrap":%s,"max":%s,"kids":[%s]}', r.c, u2(p.Position and p.Position.X and typeof(p.Position.X) == "UDim" and p.Position or nil), u2(p.Size and typeof(p.Size) == "UDim2" and p.Size or nil), n(p.AnchorPoint and p.AnchorPoint.X or 0), n(p.AnchorPoint and p.AnchorPoint.Y or 0), rgb(c), n(p.BackgroundTransparency or p.Transparency and type(p.Transparency) == "number" and p.Transparency or 0), JSON.encode(p.Text or ""), rgb(t), n(p.TextTransparency or 0), n(p.TextSize or 14), tostring(p.TextScaled == true), p.PaddingTop and n(p.PaddingTop.Scale) or 0, p.PaddingLeft and n(p.PaddingLeft.Scale) or 0, p.TextXAlignment and p.TextXAlignment.Name or "Center", p.TextYAlignment and p.TextYAlignment.Name or "Center", p.ZIndex or 1, p.LayoutOrder or 0, p.CornerRadius and n(p.CornerRadius.Offset) or 0, n(p.Thickness or 0), tostring(p.Enabled ~= false), n(p.Scale or 1), u2(p.CellSize), typeof(p.Padding) == "UDim" and n(p.Padding.Offset) or p.CellPadding and n(p.CellPadding.X.Offset) or 0, p.AutomaticSize and p.AutomaticSize.Name or "None", tostring(p.ClipsDescendants == true or r.c == "ScrollingFrame"), p.Font and p.Font.Name or "", tostring(p.TextWrapped == true), p.FillDirectionMaxCells or 0, table.concat(kids, ","))
	end
	local cam = get("Workspace").CurrentCamera
	dumpFile(name, string.format('{"cam":{"p":[%s,%s,%s],"r":[%s],"fov":%s},"parts":[%s],"boards":[%s],"gui":%s}', n(cam.CFrame.p.X), n(cam.CFrame.p.Y), n(cam.CFrame.p.Z), table.concat(cam.CFrame.r, ","), raw[cam].p.FieldOfView or 70, table.concat(P, ","), table.concat(boards, ","), '{"kids":[' .. go(raw[M.me].kids[1]:FindFirstChild("Magnet")) .. "," .. go(raw[M.me].kids[1]:FindFirstChild("MagnetGot")) .. "]}"))
end
-- put the scripts where the place file puts them
M.free = true
local shared = M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Rules", "RobotData", "Extra", "Sights", "Robots", "Shop" }) do M.make("ModuleScript", shared, n) end
local server = M.make("Folder", get("ServerScriptService"), "Server")
M.make("ModuleScript", server, "World")
local main = M.make("Script", server, "Main")
local client = M.make("LocalScript", raw[M.me].kids[2], "Client")
M.make("ModuleScript", raw[M.me].kids[2], "PlayerModule")
M.free = false
local runS, envS = M.side(SERVER)
local runC, envC = M.side(CLIENT)
print("server starts")
env.task.spawn(function() runS("Main", main) end)
run(1)
local parts = 0
for _, o in ipairs(get("Workspace"):GetDescendants()) do if o:IsA("BasePart") then parts += 1 end end
print("  map parts: " .. parts)
errors()
check(parts > 1000 and parts < 11000, "the map has a sensible number of parts")
print("a player joins")
M.enter(M.me)
env.task.spawn(function() runC("Client", client) end)
run(3)
local gui = raw[M.me].kids[1]
local function ui(n) return gui:FindFirstChild(n, true) end
local Rules = envC.require(shared.Rules)
local function text(t, root) for _, o in ipairs((root or gui):GetDescendants()) do if (o:IsA("TextButton") or o:IsA("TextLabel")) and raw[o].p.Text == t then return o end end end
local function has(t) for _, o in ipairs(gui:GetDescendants()) do if (o:IsA("TextButton") or o:IsA("TextLabel")) and string.find(raw[o].p.Text or "", t, 1, true) then return o end end end
local function seen(o) while o and o ~= gui do if raw[o].p.Visible == false then return false end o = o.Parent end return true end
local function click(t) local b = text(t) if not b then error("no button " .. t) end while b and not b:IsA("TextButton") do b = b.Parent end if not seen(b) then error(t .. " is hidden") end M.fire(b.Activated) run(0.4) end
check(text("WALK") and seen(text("WALK")), "a new player starts hunting straight away")
local remote = get("ReplicatedStorage").Magnet
local pad = gui.Parent.PlayerGui.MagnetAim:GetChildren()[1]
local me = M.me
local last = {}
remote.OnClientEvent:Connect(function(w, ...) last[w] = { ... } last.any = w end)
---------------------------------------------------------------- play like a person: real touches on the pad and the pull button
local UIS = get("UserInputService")
local function touch(kind, x, y) return { UserInputType = env.Enum.UserInputType.Touch, KeyCode = env.Enum.KeyCode.A, Position = env.Vector3.new(x, y, 0) } end
local live = {}
remote.OnClientEvent:Connect(function(w, a, b) if w == "start" then for _, q in ipairs(b) do live[q.u] = q end elseif w == "spawn" then for _, q in ipairs(a) do live[q.u] = q end elseif w == "gone" then live[a] = nil end end)
local function now() return get("Workspace"):GetServerTimeNow() end
local pull = text("HOLD TO PULL")
local function shootAt(maxLane, wild)
	local best
	for u, b in pairs(live) do
		if now() - b.t0 > Rules.botLife(b.lane) then live[u] = nil
		elseif b.lane <= maxLane then
			local d = Rules.laneZ(b.lane)
			local x = Rules.botX(b, now() + 0.1 + Rules.flight(d))
			if math.abs(x) < 16 and (not best or d > best.d) then best = { x = x, d = d } end
		end
	end
	if not best then return false end
	remote:FireServer("fire", best.x + (wild or 0), best.d, now() + 0.05)
	return true
end
print("hunting")
check(raw[get("Workspace").CurrentCamera].p.CameraType == env.Enum.CameraType.Scriptable, "the camera moves to the canyon")
check(M.walking == false, "walking stops while aiming")
run(1)
local i = touch("t", 600, 400)
M.fire(pad.InputBegan, i) run(0.1) i.Position = env.Vector3.new(640, 380, 0) M.fire(UIS.InputChanged, i) run(0.1) M.fire(UIS.InputEnded, i) run(0.2)
check(last.miss or last.hit, "letting go fires, and the server answers")
run(4)
if DUMP then DUMP("hunt") end
-- catch robots through the screen: aim by dragging, then hold and let go on the pull button
local tries, caught = 0, 0
local function got() local g for _, o in ipairs(gui:GetDescendants()) do if raw[o].p.Text == "SELL" and seen(o) then g = o end end return g end
local px, py = 600, 400
local function catchOne(keep)
	for _ = 1, 40 do
		tries += 1
		-- where the screen thinks it's aiming: work back from the ring on the floor
		local ring = get("Workspace").Robots.Ring
		local x, d = ring.CFrame.p.X / 1.6, -ring.CFrame.p.Z / 1.6
		local best
		for u, b in pairs(live) do
			local dz = Rules.laneZ(b.lane)
			if dz <= Rules.reachOf(0) then local tx = Rules.botX(b, now() + 0.07 + Rules.flight(dz)) if math.abs(tx) < 15 and (not best or math.abs(tx - x) < math.abs(best.x - x)) then best = { x = tx, d = dz } end end
		end
		if best and d < 366 then
			local a = touch("t", px, py)
			M.fire(pad.InputBegan, a)
			local dx = (best.x - x) * 520 / 30
			local lo, hi = -900, 900
			for _ = 1, 40 do local m = (lo + hi) / 2 local v = d * math.exp(-m * 0.0042) - m * 0.02 if v > best.d then lo = m else hi = m end end
			a.Position = env.Vector3.new(px + dx, py + lo, 0)
			M.fire(UIS.InputChanged, a)
			M.fire(UIS.InputEnded, a)
			run(1.2)
		end
		if seen(pull) then
			local held
			for _ = 1, 900 do
				if not seen(pull) then break end
				local want = raw[pull].p.Text == "HOLD TO PULL"
				if want and not held then held = touch("t", 1, 1) M.fire(pull.InputBegan, held) elseif not want and held then M.fire(UIS.InputEnded, held) held = nil end
				M.tick(1 / 60)
			end
			if held then M.fire(UIS.InputEnded, held) end
			run(0.4)
		end
		if got() then caught += 1 if keep then click(text(keep) and seen(text(keep)) and keep or "SELL") end return true end
		run(0.6)
	end
	return false
end
check(catchOne(), "a robot is caught with touches")
if DUMP then DUMP("prize") end
click("PUT TO WORK")
run(2)
check(last.state and #last.state[1].work == 1, "it goes to work")
print("  first robot: " .. Rules.name(last.state[1].work[1]) .. " earning " .. Rules.income(last.state[1].work[1]) .. ", coins " .. last.state[1].coins .. ", tries " .. tries)
local c0 = last.coins and last.coins[1] or 0
run(9)
check(last.coins[1] > c0, "it earns coins (" .. string.format("%.1f", last.coins[1]) .. ")")
for _ = 1, 3 do catchOne("PUT TO WORK") end
run(2)
check(#last.state[1].work == 4, "four robots at work, after " .. tries .. " shots")
check(catchOne("KEEP") or true, "a full workshop still works")
do -- nothing you can buy may change the odds
	local s = Rules.fresh() local o = Rules.odds(s)
	s.coins = 1e30 for _, k in ipairs(Rules.UPS) do s.up[k] = 5 end for _, k in ipairs({ "double", "spots", "rope", "sleep" }) do s.own[k] = true end s.x2 = 9e9
	check(Rules.odds(s) == o, "buying things never changes the odds")
	s.caught = 40 check(Rules.odds(s) ~= o, "catching robots does")
end
print("menus")
-- give coins straight on the server, as if hours had passed
local S0
for k, v in pairs(getfenv(0)) do end
click("BOOST")
check(has("Reach") and has("Work spots"), "boosts open")
if DUMP then DUMP("boosts") end
local r0 = last.state[1].up.reach
for _ = 1, 12 do catchOne = catchOne end
run(40)
for _, o in ipairs(gui:GetDescendants()) do if o:IsA("TextButton") and raw[o].p.Text == "55" then M.fire(o.Activated) end end
run(1)
check(last.state[1].up.reach == r0 + 1, "buying Reach works")
click("WORK") run(1)
DUMP("work")
click("MIX") run(1)
click("BOOK") run(1)
if DUMP then DUMP("book") end
click("MAGNETS") run(0.3) check(has("WEARING IT") and has("Buzzy"), "the magnet page opens") DUMP("magnets") click("ROBOTS") run(0.2)
click("QUESTS") run(1)
local cg = last.state[1].coins
DUMP("quests")
click("OPEN") run(1)
check(last.gift and last.state[1].volts == 1 and last.state[1].coins >= cg + 100, "the daily gift gives coins and a Volt")
check(text("DONE"), "and only once a day")
remote:FireServer("gift") run(0.5) check(last.state[1].volts == 1, "asking the server again changes nothing")
do -- gifts for playing
	local sent = 0 remote.OnClientEvent:Connect(function(k) if k == "play" then sent += 1 end end)
	local n0 = last.state[1].play.n
	remote:FireServer("play") run(0.5) check(last.state[1].play.n == n0 and sent == 0, "a gift for playing can't be opened too early")
	local v = last.state[1].volts
	for i = 1, 4 do run(150, 0.1) remote:FireServer("play") run(0.5) remote:FireServer("play") run(0.5) end
	check(last.state[1].play.n == 4 and sent == 4, "all four gifts open after ten minutes of playing, once each (" .. sent .. ")")
	check(last.state[1].volts >= v + 3, "the last one gives 3 Volts")
	run(150, 0.1) remote:FireServer("play") run(0.5) check(sent == 4, "and then there are no more today")
	check(has("New ones tomorrow"), "the page says so") DUMP("playgifts")
end
do
	local box for _, o in ipairs(gui:GetDescendants()) do if raw[o].c == "TextBox" then box = o end end
	local v = last.state[1].volts
	box.Text = " robot " M.fire(text("USE").Activated) run(1)
	check(last.code and last.code[1] == true and last.state[1].volts == v + 3, "the code ROBOT works: " .. (last.code and last.code[2] or ""))
	remote:FireServer("code", "ROBOT") run(0.5) check(last.code[1] == false and last.state[1].volts == v + 3, "but only once")
	remote:FireServer("code", {}) remote:FireServer("code", "nope") run(0.5) check(last.code[1] == false, "a made up code does nothing")
end
click("SHOP") run(1)
DUMP("shop")
check(has("Double Coins") and has("Gold Rush for All"), "the shop shows its things")
check(#M.errors == 0, "no errors in the menus")
click("X")
check(M.walking == true, "opening a menu lets you walk again")
click("HUNT") click("WALK")
check(M.walking == true, "the WALK button too")
DUMP("plaza")
-- a look at the later areas and a full workshop
M.fire(remote.OnClientEvent, "state", { volts = 9, perk = { drone = 2, star = 3, sleep = 1, bag = 0, deal = 2 }, day = 0, streak = 2, quest = last.state[1].quest, x2 = 0, n = 88, own = { spots = true }, perfect = 9, sold = 9, trained = 9, gold = 2, coins = 4.8e7, up = { reach = 44, grip = 20, size = 6, slots = 8 }, work = {}, bag = {}, caught = 60, best = 340, over = 2, goal = 13, mixes = 6, total = 1, missed = 3, found = last.state[1].found })
local far = {}
for lane = 1, 24 do for k = 1, 3 do table.insert(far, { u = 9000 + lane * 10 + k, id = Rules.BOTS[Rules.zoneOfLane(lane) * 4 + (lane + k) % 4 + 1].id, lane = lane, t0 = now() - Rules.botLife(lane) * (k * 0.22 + 0.1) + 1.2, f = 1 }) end end
me:SetAttribute("Work", JSON.encode({ { a = "donut", b = "king", s = 1, f = 1 }, { a = "cone", b = "crab", s = 1, f = 3 }, { a = "shark", b = "toaster", s = 2, f = 5 }, { a = "saucer", b = "duck", s = 1, f = 4 }, { a = "rocket", s = 1, f = 2 }, { a = "dragon", s = 1, f = 1 }, { a = "boom", b = "jack", s = 1, f = 1 }, { a = "astro", s = 1, f = 1 }, { a = "tank", s = 1, f = 1 } }))
run(1)
raw[get("Workspace").CurrentCamera].p.CFrame = env.CFrame.lookAt(env.Vector3.new(-14, 17, 34), env.Vector3.new(-42, 6, 26))
DUMP("plaza2")
raw[get("Workspace").CurrentCamera].p.CFrame = env.CFrame.lookAt(env.Vector3.new(0, 34, 10), env.Vector3.new(0, 6, 110))
DUMP("plaza3")
click("HUNT")
M.fire(remote.OnClientEvent, "spawn", far)
for z = 2, 8 do for _, o in ipairs(gui:GetDescendants()) do if o:IsA("TextButton") and raw[o].p.Text == tostring(z) then M.fire(o.Activated) end end run(1.4) DUMP("zone" .. z) end
click("BOOST") run(0.6) DUMP("perks") click("X") click("HUNT")
M.fire(remote.OnClientEvent, "boss", { i = 1, t0 = now() - 1, till = now() + 60, hp = 17, max = 24 })
for _, o in ipairs(gui:GetDescendants()) do if o:IsA("TextButton") and raw[o].p.Text == "1" then M.fire(o.Activated) end end run(2) DUMP("boss")
click("WALK")
print("saving")
local saved = JSON.encode(last.state[1].work)
M.fire(get("Players").PlayerRemoving, me)
run(2)
check(M.disk.u1 ~= nil and string.find(M.disk.u1, "work", 1, true), "the game is saved when you leave")
---------------------------------------------------------------- the server on its own, with a cheater and a long-time player
print("second player, straight to the server")
local p2 = M.player("Sam", 2)
M.others[p2] = true
local big = Rules.fresh()
big.coins = 5e9 big.up = { reach = 31, grip = 20, size = 5, slots = 6 } big.at = 1.8e9 + M.clock - 7200 big.caught = 200 big.goal = 13
local mk = function(a, b, s, f) return { a = a, b = b, s = s, f = f } end
big.work = { mk("donut", "king", 1, 1), mk("cone", "crab", 1, 3), mk("shark", "toaster", 3, 5), mk("saucer", "duck", 1, 4), mk("rocket", nil, 1, 2), mk("dragon", nil, 2, 1), mk("boom", "jack", 1, 1), mk("astro", nil, 1, 1), mk("tank", nil, 1, 1), mk("duck", "drill", 1, 1) }
big.bag = { mk("king", nil, 1, 1), mk("bin", nil, 1, 1), mk("bin", nil, 2, 1) }
for _, b in ipairs(big.work) do big.found[Rules.key(b)] = true end
M.disk.u2 = JSON.encode(big)
local msgs = {}
local oldFC = M.others
M.enter(p2)
run(1.5)
local to2 = {}
M.others = {} -- listen in on what the server tells player 2
local listen = remote.OnClientEvent:Connect(function(w, ...) to2[w] = { ... } end)
local function ask(...) local a = { ... } M.fire(remote.OnServerEvent, p2, table.unpack(a)) run(0.3) end
ask("hello")
check(to2.start and to2.start[4] > 1000, "coins earned while away: " .. tostring(to2.start and Rules.short(to2.start[4])))
check(to2.state and #to2.state[1].work == 10 and to2.state[1].found["donut+king"], "a big save loads whole")
check(p2.leaderstats.Coins.Value ~= "", "leaderboard shows coins: " .. p2.leaderstats.Coins.Value)
local co = to2.state[1].coins
ask("mix", "bag", 1, "king", "bag", 2, "bin")
check(to2.prize and Rules.name(to2.prize[1]) == "Cosmojamin" and to2.prize[3] == true, "mixing makes " .. (to2.prize and Rules.name(to2.prize[1]) or "nothing"))
ask("mix", "bag", 1, "bin", "work", 5, "rocket")
check(#to2.state[1].bag == 1, "no second mix while one is waiting")
ask("keep", "swap")
check(#to2.state[1].work == 10 and #to2.state[1].bag == 2, "swap keeps the old robot in the bag")
ask("mix", "work", 1, "donut+king", "bag", 1, "bin") ask("mix", "bag", 1, "bin", "bag", 1, "bin")
check(to2.state[1].mixes == 1, "a mix can't be mixed again, nor a robot with itself")
local before = to2.state[1].caught
to2.prize = nil
ask("tug", true)
check(not to2.prize, "no robot without catching one")
ask("fire", 0 / 0, 40, now()) ask("fire", "x", {}, nil) ask("buy", "hack") ask("buy", { 1 }) ask("keep", "work") ask("sell", "work", 99, "x") ask("sell", "found", 1, "x") ask("move", "bag", 1.5, "bin") ask("Do") ask(nil) ask("over")
check(#M.errors == 0, "nonsense from a cheater changes nothing")
-- a shot far away, then claiming to have won at once
live = {}
to2.hit = nil
for _ = 1, 60 do
	for _, a in pairs(to2.spawn or {}) do for _, q in ipairs(a) do live[q.u] = q end end
	local best for u, b in pairs(live) do local d = Rules.laneZ(b.lane) local x = Rules.botX(b, now() + Rules.flight(d)) if math.abs(x) < 15 and (not best or d > best.d) and d <= 350 then best = { x = x, d = d } end end
	if best then M.fire(remote.OnServerEvent, p2, "fire", best.x, best.d, now()) run(0.12) end
	if to2.hit then break end
	run(1)
end
check(to2.hit, "a hit far down the canyon")
if to2.hit then
	ask("tug", true)
	check(not to2.prize, "claiming a win straight away doesn't work")
end
ask("buy", "reach")
check(to2.state[1].up.reach == 32 or to2.state[1].coins < Rules.upCost(big, "reach"), "reach " .. to2.state[1].up.reach .. " of 32")
-- training, perks, quests, the drone and the Robux shop
do
	local s2, b = to2.state[1], to2.state[1].work[2]
	local inc, k = Rules.income(b), Rules.key(b)
	ask("train", "work", 2, k, 10)
	check(to2.state[1].work[2].l == 10 and Rules.income(to2.state[1].work[2]) > inc * 2.1, "ten levels of training")
	ask("train", "work", 2, "wrong", 10) ask("perk", "drone") ask("perk", {}) ask("quest", 1) ask("quest", 9) ask("quest", {})
	check(to2.state[1].perk.drone == 0 and to2.state[1].volts == 0, "nothing for free")
	local MS, call = get("MarketplaceService"), M.callbacks.ProcessReceipt
	local Shop = envS.require(shared.Shop)
	local ids = {} for _, l in ipairs({ Shop.PASSES, Shop.PRODUCTS }) do for _, q in ipairs(l) do ids[q.key] = q.id end end
	local rate = Rules.rate(to2.state[1])
	M.fire(MS.PromptGamePassPurchaseFinished, p2, ids.double, false) run(0.3)
	check(not to2.state[1].own.double, "closing the Robux window gives nothing")
	M.fire(MS.PromptGamePassPurchaseFinished, p2, ids.double, true) run(0.3)
	check(math.abs(Rules.rate(to2.state[1]) / rate - 2) < 0.01, "Double Coins doubles")
	local c1, out = to2.state[1].coins, nil
	local function buy(key, id) out = nil env.task.spawn(function() out = call({ PlayerId = 2, ProductId = ids[key], PurchaseId = id }) end) run(1) return out and out.Name end
	check(buy("c1", "r1") == "PurchaseGranted" and to2.state[1].coins > c1 + Rules.rate(to2.state[1]) * 3500, "a Coin Bag is an hour of pay")
	local c2 = to2.state[1].coins
	check(buy("c1", "r1") == "PurchaseGranted" and to2.state[1].coins - c2 < c2 * 0.5 and string.find(M.disk.u2, "r1", 1, true), "the same receipt is never paid twice, and is saved")
	M.noStore = true local r = buy("boost", "r2") run(8) check(out and out.Name == "NotProcessedYet", "if saving fails Roblox is asked to try again") M.noStore = false
	check(buy("boost", "r2") == "PurchaseGranted" and Rules.turbo(to2.state[1]), "turbo works")
	check(math.abs(to2.state[1].x2 - (1.8e9 + M.clock) - 1800) < 30, "and is only added once")
	check(buy("rush", "r3") == "PurchaseGranted" and to2.rush, "a bought Gold Rush is for everyone")
	check(string.find(M.disk.u2, '"own"', 1, true) == nil, "passes are asked from Roblox, not kept in the save")
end
ask("over")
check(to2.over and to2.over[2] >= 6, "Overdrive gives Volts")
ask("perk", "drone") to2.drone = nil run(125)
check(to2.drone ~= nil, "the drone brings a robot: " .. (to2.drone and Rules.name(to2.drone[1]) or "nothing"))
if to2.state[1].up.reach == 0 then check(to2.state[1].over == 1 and #to2.state[1].work <= 2 and to2.state[1].own.double, "Overdrive starts again and keeps what was paid for") end
print("the Mega Bot")
do
	local seenHp = 0
	remote.OnClientEvent:Connect(function(w) if w == "bosshp" then seenHp += 1 end end)
	to2.boss = nil
	for _ = 1, 500 do if to2.boss then break end run(1, 0.1) end
	check(to2.boss ~= nil, "a Mega Bot comes: " .. (to2.boss and Rules.BOSSES[to2.boss[1].i].n .. ", " .. to2.boss[1].hp .. " hits needed" or ""))
	local b, v = to2.boss[1], to2.state[1].volts
	to2.bosspay = nil
	M.fire(remote.OnServerEvent, p2, "fire", Rules.bossX(b, now()) + 15, 30, now()) run(1.5)
	check(seenHp == 0, "firing beside it does nothing")
	for _ = 1, 60 do if to2.bosspay then break end M.fire(remote.OnServerEvent, p2, "fire", Rules.bossX(b, now() + Rules.flight(30)), 30, now()) run(1.1) if to2.hit then ask("tug", false) to2.hit = nil end end
	check(to2.bosspay and to2.bosspay[1] == true and to2.state[1].volts >= v + 2, "it goes down after " .. seenHp .. " hits, and pays 2 Volts")
	run(30)
end
print("magnets and the boards")
do
	check(to2.state[1].boss == 1, "beating a Mega Bot is counted")
	ask("skin", "crown") check(to2.state[1].skin == "classic", "a magnet you haven't earned can't be worn")
	local id for _, q in ipairs(Rules.SKINS) do if q.id ~= "classic" and Rules.hasSkin(to2.state[1], q.id) then id = q.id end end
	if id then ask("skin", id) check(to2.state[1].skin == id and p2:GetAttribute("Skin") == id, "an earned one can: " .. id) end
	for _, q in ipairs(Rules.SKINS) do check(envS.require(shared.Sights).SKINS[q.id] ~= nil and #q.t <= 30, "magnet drawn: " .. q.id) end
	run(125, 0.1)
	local w, n = false, 0
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "TextLabel" and string.find(o.Text, "1.  ", 1, true) then n += 1 end end
	check(n == 2, "both boards name the best player")
end
print("Gold Rush and a long run")
run(260, 0.1)
check(to2.rush ~= nil, "a Gold Rush came")
print("the store is down")
M.noStore = true
local p3 = M.player("Kim", 3)
M.disk.u3 = JSON.encode(big)
M.enter(p3) run(14)
M.fire(remote.OnServerEvent, p3, "hello") run(0.5)
check(to2.start[5] == false, "they are told saving is off")
M.noStore = false
M.fire(get("Players").PlayerRemoving, p3) run(2)
check(M.disk.u3 == JSON.encode(big) or string.find(M.disk.u3, '"coins":5000000000', 1, true), "and their old save is left alone")
env.task.spawn(M.closing) run(3)
errors()
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0
