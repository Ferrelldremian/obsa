local out = {}
local function log(s) out[#out + 1] = s end
local fails = 0
local function check(cond, what) if not cond then fails = fails + 1 log("FAIL  " .. what) end end

---------------------------------------------------------------- 1. build the hall
local Lobby = World.buildLobby(Items)
local folder = workspace:FindFirstChild("Lobby")
local parts, prompts, lights = {}, {}, 0
for _, d in ipairs(folder:GetDescendants()) do
	if d.ClassName == "Part" then parts[#parts + 1] = d end
	if d.ClassName == "ProximityPrompt" then prompts[d.Name] = (prompts[d.Name] or 0) + 1 end
	if d.ClassName == "PointLight" or d.ClassName == "SpotLight" then lights = lights + 1 end
end
log(("hall built: %d parts, %d lights, %d staff posts, %d walk points"):format(#parts, lights, #Lobby.staff, #Lobby.walkPoints))
check(#Lobby.staff == 9, "nine staff posts")
check(#Lobby.walkPoints == 21, "21 walk points")
check(Lobby.sparks ~= nil and Lobby.clang ~= nil, "anvil sparks and clang exist")
for name, st in pairs(Items.Stations) do
	check(prompts[name] == 1, "exactly one prompt for station " .. name .. " (got " .. tostring(prompts[name]) .. ")")
	check(#st.tabs >= 1 and type(st.title) == "string", "station " .. name .. " has tabs and a title")
end
local TABS = { play = 1, gear = 1, forge = 1, ward = 1, shop = 1, cls = 1, party = 1, guide = 1, quests = 1, settings = 1 }
local covered = {}
for name, st in pairs(Items.Stations) do for _, t in ipairs(st.tabs) do check(TABS[t], "station " .. name .. " opens a real page: " .. t) covered[t] = true end end
for _, t in ipairs(Items.MenuTabs) do check(TABS[t], "journal page is real: " .. t) covered[t] = true end
for t in pairs(TABS) do check(covered[t], "page '" .. t .. "' can still be reached from somewhere") end
check(prompts.Gate == #Items.Dungeons, "one gate per dungeon")

-- nothing solid where people stand or walk
local function extents(p)
	local s = p.Size
	if p.Name == "Board" then return s.Z, s.Y, s.X end   -- the leaderboard is turned a quarter with a CFrame, which this mock does not rotate
	if p.Shape == "PartType.Cylinder" then
		local o = p.Orientation
		if o and o.Z == 90 then return s.Y, s.X, s.Z end
		if o and o.Y == 90 then return s.Z, s.Y, s.X end
	end
	return s.X, s.Y, s.Z
end
local function blocked(x, z, r, minTop, y0, y1)
	for _, p in ipairs(parts) do
		if p.CanCollide and p.Transparency < 1 then
			local sx, sy, sz = extents(p)
			local pos = p.Position
			local top, bottom = pos.Y + sy / 2, pos.Y - sy / 2
			if top > (minTop or 0.6) and bottom < (y1 or 6) and top > (y0 or 0) and math.abs(x - pos.X) < sx / 2 + r and math.abs(z - pos.Z) < sz / 2 + r and p.Name ~= "Floor" and p.Name ~= "Foundation" then
				return p
			end
		end
	end
end
for _, s in ipairs(Lobby.staff) do
	local hit = blocked(s.pos.X, s.pos.Z, 0.9)
	check(not hit, s.name .. " is not standing inside something" .. (hit and (" (" .. hit.Name .. " at " .. hit.Position.X .. "," .. hit.Position.Z .. ")") or ""))
	hit = blocked(s.stand.X, s.stand.Z, 1.2)
	check(not hit, "visitor spot for " .. s.name .. " is clear" .. (hit and (" (" .. hit.Name .. " at " .. hit.Position.X .. "," .. hit.Position.Z .. ")") or ""))
	check(Talk.bark[s.role] and #Talk.bark[s.role] > 0, s.role .. " has lines for passing players")
	check(Talk.staff[s.role] and #Talk.staff[s.role] > 0, s.role .. " has conversations")
	if s.station then
		check(Items.Stations[s.station], s.name .. " runs a real station")
		check(Talk.greet[s.role] and #Talk.greet[s.role] > 0, s.role .. " has a greeting")
	end
	check(math.abs(s.pos.X) < 68 and math.abs(s.pos.Z) < 68, s.name .. " is inside the hall")
end
for i, w in ipairs(Lobby.walkPoints) do
	local hit = blocked(w.X, w.Z, 1.5)
	check(not hit, "walk point " .. i .. " (" .. w.X .. "," .. w.Z .. ") is clear" .. (hit and (" (" .. hit.Name .. " at " .. hit.Position.X .. "," .. hit.Position.Z .. ")") or ""))
end
-- the spawn area and the carpet from the doors to the table stay open
for z = -26, 50, 4 do
	local hit = blocked(0, z, 2.5)
	check(not hit, "carpet is clear at z=" .. z)
end
-- every station's prompt can be reached from its visitor spot
for _, d in ipairs(folder:GetDescendants()) do
	if d.ClassName == "ProximityPrompt" and Items.Stations[d.Name] then
		for _, s in ipairs(Lobby.staff) do
			if s.station == d.Name then
				local host = d.Parent.Position
				local dist = (Vector3.new(s.stand.X, 3, s.stand.Z) - host).Magnitude
				check(dist < d.MaxActivationDistance - 1, ("%s prompt reachable from its spot (%.1f of %d studs)"):format(d.Name, dist, d.MaxActivationDistance))
			end
		end
	end
end
-- nothing sticks out through the walls, roof or floor
for _, p in ipairs(parts) do
	local sx, sy, sz = extents(p)
	local pos = p.Position
	check(math.abs(pos.X) + sx / 2 <= 76 and math.abs(pos.Z) + sz / 2 <= 76 and pos.Y + sy / 2 <= 40 and pos.Y - sy / 2 >= -7, "part inside the building: " .. p.Name .. " at " .. pos.X .. "," .. pos.Y .. "," .. pos.Z)
end

---------------------------------------------------------------- 2. the people
FAIL_AVATAR[3] = true   -- one avatar fails to load: the fallback body must work too
Bots.spawnStaff(Lobby, folder)
local staffModels = 0
for _, s in ipairs(Lobby.staff) do
	local m = folder:FindFirstChild(s.name)
	check(m ~= nil, s.name .. " spawned")
	if m then
		staffModels = staffModels + 1
		local root = m:FindFirstChild("HumanoidRootPart")
		check(root.Anchored == true, s.name .. " is held in place")
		check(math.abs(root.Position.X - s.pos.X) < 0.01 and math.abs(root.Position.Z - s.pos.Z) < 0.01, s.name .. " is at the post")
		local _, size = m:GetBoundingBox()
		local box = m:GetBoundingBox()
	end
end
log("staff spawned: " .. staffModels .. " (one through the fallback body)")
for i = 1, 5 do Bots.spawnLobby(Lobby.walkPoints, folder) end
check(Bots.lobbyCount() == 5, "five adventurers spawned")

-- a player walks a loop past every station
local hrp = Instance.new("Part") hrp.Name = "HumanoidRootPart" hrp.Position = Vector3.new(0, 3, 20)
local plr = { DisplayName = "Tester%1", Character = { FindFirstChild = function(_, n) return n == "HumanoidRootPart" and hrp or nil end } }
PLAYERS[1] = plr
local route = {}
for _, s in ipairs(Lobby.staff) do route[#route + 1] = s end
local leg, legT = 1, 0

local function bubbles()
	local n = 0
	for _, i in ipairs(ALL) do if i.ClassName == "BillboardGui" and i.Name == "Say" and not rawget(i, "_counted") then rawset(i, "_counted", true) n = n + 1
		local tl = i:FindFirstChildOfClass("TextLabel")
		SAID[#SAID + 1] = tl.Text
	end end
	return n
end
local function simulate(steps)
	for _ = 1, steps do
		CLOCK = CLOCK + 0.5
		-- walk every humanoid toward its goal
		for _, h in ipairs(ALL) do
			if h.ClassName == "Humanoid" and h.Parent and h.Parent.Parent then
				local m = h.Parent
				local root = m:FindFirstChild("HumanoidRootPart")
				local goal = rawget(h, "_goal")
				if root and goal and not root.Anchored then
					local d = Vector3.new(goal.X - root.Position.X, 0, goal.Z - root.Position.Z)
					local step = h.WalkSpeed * 0.5
					if d.Magnitude <= step then
						m:PivotTo(CFrame.new(Vector3.new(goal.X, root.Position.Y, goal.Z)))
						rawset(h, "_goal", nil)
						root.AssemblyLinearVelocity = Vector3.new()
					else
						m:PivotTo(CFrame.new(root.Position + d.Unit * step))
						root.AssemblyLinearVelocity = d.Unit * h.WalkSpeed
					end
				end
			end
		end
		-- the player moves on to the next station every 12 seconds
		legT = legT + 0.5
		if legT >= 12 then legT = 0 leg = leg % #route + 1 end
		local target = route[leg].stand
		local d = Vector3.new(target.X - hrp.Position.X, 0, target.Z - hrp.Position.Z)
		if d.Magnitude > 1 then hrp.Position = hrp.Position + d.Unit * math.min(8, d.Magnitude) end
		if legT == 6 and route[leg].station then Bots.greet(route[leg].station, plr) end
		Bots.stepLobby(Lobby.walkPoints, 0.5)
		for i = #DELAYED, 1, -1 do if DELAYED[i].at <= CLOCK then local f = DELAYED[i].f table.remove(DELAYED, i) f() end end
		for i = #DEBRIS, 1, -1 do if DEBRIS[i].at <= CLOCK then DEBRIS[i].i:Destroy() table.remove(DEBRIS, i) end end
		bubbles()
	end
end
simulate(1200)   -- ten minutes
log(("ten minutes in the hall: %d speech bubbles, %d anvil strikes (%d clangs), %d animations played"):format(#SAID, EMITS or 0, CLANGS or 0, PLAYED or 0))
check(#SAID > 60, "people talk (" .. #SAID .. " bubbles)")
check((EMITS or 0) > 50, "the smith hammers")
local kinds = { patron = 0, staff = 0, bark = 0, greet = 0, hello = 0, named = 0 }
local function has(list, line)
	for _, x in ipairs(list) do
		if type(x) == "table" then if has(x, line) then return true end
		elseif x == line or (string.gsub(x, "{name}", function() return "Tester%1" end)) == line then return true end
	end
end
for _, line in ipairs(SAID) do
	if has(Talk.patrons, line) then kinds.patron = kinds.patron + 1 end
	for _, set in pairs(Talk.staff) do if has(set, line) then kinds.staff = kinds.staff + 1 break end end
	for _, set in pairs(Talk.bark) do if has(set, line) then kinds.bark = kinds.bark + 1 break end end
	for _, set in pairs(Talk.greet) do if has(set, line) then kinds.greet = kinds.greet + 1 break end end
	if has(Talk.toPlayer, line) then kinds.hello = kinds.hello + 1 end
	if string.find(line, "Tester%1", 1, true) then kinds.named = kinds.named + 1 end
	check(not string.find(line, "{name}", 1, true), "name filled in: " .. line)
	check(#line <= 52, "line fits a bubble (" .. #line .. "): " .. line)
end
log(("  between adventurers %d, with staff %d, staff calling out %d, station greetings %d, hellos to the player %d, lines using the player's name %d"):format(kinds.patron, kinds.staff, kinds.bark, kinds.greet, kinds.hello, kinds.named))
check(kinds.patron > 10 and kinds.staff > 10 and kinds.bark > 5 and kinds.greet > 5 and kinds.named > 0, "every kind of talk happened")
-- nobody is left stuck in a conversation, and no bubbles pile up
simulate(40)
local live = 0
for _, i in ipairs(ALL) do if i.ClassName == "BillboardGui" and i.Name == "Say" and i.Parent then live = live + 1 end end
check(live <= 4, "old bubbles are cleaned up (" .. live .. " showing)")
-- adventurers leaving mid-conversation does not break anything
for _ = 1, 5 do Bots.removeLobby() simulate(6) end
check(Bots.lobbyCount() == 0, "all adventurers removed")
simulate(60)
for i = 1, 4 do Bots.spawnLobby(Lobby.walkPoints, folder) end
local before = #SAID
simulate(300)
check(#SAID > before + 10, "talk carries on after people come and go")
-- every written line is short enough for its bubble
local longest = 0
local function scan(t) for _, x in pairs(t) do if type(x) == "table" then scan(x) else longest = math.max(longest, #x) check(#x <= 52, "written line fits (" .. #x .. "): " .. x) end end end
scan(Talk.patrons) scan(Talk.staff) scan(Talk.bark) scan(Talk.greet) scan(Talk.toPlayer)
log("longest written line: " .. longest .. " characters")

-- hand the layout to the map drawer
local rows = {}
for _, p in ipairs(parts) do
	local sx, sy, sz = extents(p)
	local c = p.Color or Color3.new(0.6, 0.6, 0.6)
	rows[#rows + 1] = table.concat({ p.Position.X, p.Position.Y, p.Position.Z, sx, sy, sz, math.floor(c.R * 255), math.floor(c.G * 255), math.floor(c.B * 255), p.Transparency, (p.Shape == "PartType.Cylinder" or p.Shape == "PartType.Ball") and 1 or 0, p.Name }, ",")
end
PARTS_CSV = table.concat(rows, "\n")
local srows = {}
for _, s in ipairs(Lobby.staff) do srows[#srows + 1] = table.concat({ s.name, s.pos.X, s.pos.Z, s.stand.X, s.stand.Z, s.station or "" }, ",") end
STAFF_CSV = table.concat(srows, "\n")
log(fails == 0 and "ALL PASSED" or (fails .. " FAILED"))
return table.concat(out, "\n")
