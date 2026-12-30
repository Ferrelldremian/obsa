-- The robberies besides the bank and the tills: houses, cash machines, Goldie's, the smugglers' plane, the pay train, the casino,
-- and the substation that switches every alarm off. Main hands over its tools in K; the screens read what is going on from attributes
local RS, W = game:GetService("ReplicatedStorage"), workspace
local Shared = RS:WaitForChild("Shared")
local D, M = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make"))
local V, clock = Vector3.new, os.clock
return function(K)
	local P, G, tell, all, star, body, spot, rnd = K.P, K.G, K.tell, K.all, K.star, K.body, K.spot, K.rnd
	local H = {}
	K.heists = H
	-- when a robbery can be done again, for the phone: 0 now, -1 going on, else a server time
	local function board(id, left) RS:SetAttribute("H_" .. id, left == nil and 0 or left < 0 and -1 or W:GetServerTimeNow() + left) end
	for _, h in ipairs(D.HEISTS) do board(h.id) end
	local function free(p, id) local s = p.q and p.q.m.steps[p.q.n] return K.out(p) and (not p.q or s and s.k == "heist" and s.id == id) end
	local function loot(plr, id, n, where) K.gain(plr, n, where) K.pay(plr, 0, 8) local p = P[plr] p.got[id] = (p.got[id] or 0) + 1 end
	local function close(plr, at, r) local b = body(plr) return b and (b.Position - at).Magnitude < r end
	local function nearest(l, at, ok) local best, bd for i, q in ipairs(l) do if ok(i) then local d = (q - at).Magnitude if d < (bd or 1e9) then best, bd = q, d end end end return best end
	---------------------------------------------------------------- the power
	local dark, owed, powerAt = 0, {}, 0
	function K.quiet() return clock() < dark end
	local function noise(plr, n, at, name) -- an alarm. While the power is off it waits
		if K.quiet() then if not owed[plr] or owed[plr][1] < n then owed[plr] = { n, at } end return false end
		if name then all("alarm", at, name) end
		star(plr, n) return true
	end
	K.noise = noise
	function K.dark(plr)
		dark, powerAt = clock() + 75, clock() + 300
		RS:SetAttribute("Dark", W:GetServerTimeNow() + 75) all("power", false) all("say", "⚡ The whole county is dark. No alarm works for 75 seconds")
		if plr then K.pay(plr, 0, 15) end
	end
	spot("power", G.powerAt.Position, "Cut the power", "⚡", 2, function(p) return K.out(p) and not p.q and clock() > powerAt end, function(plr) K.dark(plr) end, { r = 10, crack = 2, slip = function(plr) star(plr, 1) end })
	---------------------------------------------------------------- empty houses
	local houses = {}
	local function hour() return (W:GetServerTimeNow() / 50 + 15.5) % 24 end
	for i, cf in ipairs(G.homes) do
		spot("house" .. i, cf.Position + V(0, 2, 0), "Search the house", "🏠", 2.6, function(p) return K.out(p) and not p.q and clock() > (houses[i] or 0) end, function(plr)
			houses[i] = clock() + 260
			local h = hour() local night = h < 6 or h > 20
			local what = ({ "a drawer full of cash", "grandma's silver", "a very nice watch", "a coin collection", "a jar of tips", "a laptop" })[rnd:NextInteger(1, 6)]
			loot(plr, "house", rnd:NextInteger(9, 26) * 10 * (night and 1.5 or 1)) tell(plr, "say", "You found " .. what)
			if not night and rnd:NextNumber() < 0.45 then noise(plr, 1, cf.Position) tell(plr, "say", "A neighbour saw you and called the sheriff") end
		end, { r = 9 })
	end
	---------------------------------------------------------------- cash machines
	local atms, atmPos = {}, {}
	local function openAtm(plr, i, loud) if clock() < (atms[i] or 0) then return end atms[i] = clock() + 210 loot(plr, "atm", loud and 420 or 360, atmPos[i]) noise(plr, loud and 2 or 1, atmPos[i], "Cash machine") end
	for i, cf in ipairs(G.atms) do
		atmPos[i] = cf.Position
		spot("atm" .. i, cf.Position + V(0, 1, 0), "Crack the cash machine", "🏧", 1.5, function(p) return K.out(p) and not p.q and clock() > (atms[i] or 0) end, function(plr) openAtm(plr, i) end, { r = 7, crack = 3, slip = function(plr) noise(plr, 1, cf.Position) end })
	end
	table.insert(K.hooks, function(at, r, by) if by and P[by] and P[by].role == "outlaw" and not P[by].q then for i, q in ipairs(atmPos) do if (q - at).Magnitude < 14 then openAtm(by, i, true) end end end end)
	---------------------------------------------------------------- Goldie's
	local J = { next = 0, taken = {} }
	H.jewel = J
	local gems = {} for i, c in ipairs(G.gems) do gems[i] = c.Position end
	local shutterUp = G.shutter.CFrame + V(0, 9, 0)
	G.shutter.CFrame = shutterUp
	local function glass(i, on) G.gems[i].Transparency = on and 0.45 or 1 G.gems[i].CanCollide = on for _, q in ipairs(G.folder:GetChildren()) do if q.Name == "Gem" .. i then q.Transparency = on and 0 or 1 end end end
	local function shutter(down) J.shut = down G.shutter.CanCollide, G.shutter.CanQuery, G.shutter.Transparency, G.shutter.CFrame = down, down, down and 0 or 1, down and shutterUp - V(0, 9, 0) or shutterUp end
	local function backdoor(open) J.back = open G.jback.CanCollide, G.jback.CanQuery, G.jback.Transparency = not open, not open, open and 1 or 0 end
	function J.reset() J.on, J.next, J.taken = nil, 0, {} shutter(false) backdoor(false) for i in ipairs(gems) do glass(i, true) end board("jewel") end
	for i, at in ipairs(gems) do
		spot("gem" .. i, at - V(0, 1.6, 0), "Smash the case", "💎", 0.8, function(p) return free(p, "jewel") and clock() > J.next and not J.taken[i] end, function(plr)
			if not J.on then J.on, J.by = clock(), plr board("jewel", -1) all("say", "💎 Somebody is robbing Goldie's Jewels!") if not K.quiet() then J.fall = clock() + 26 tell(plr, "timer", "The shutter falls in", 26) end end
			J.taken[i] = true glass(i, false) all("smash", at) loot(plr, "jewel", 340, at) noise(plr, 3, at, "Goldie's Jewels")
		end, { r = 6 })
	end
	spot("jback", G.jbackAt.Position, "Pick the back door", "🚪", 1.5, function(p) return K.out(p) and J.on and J.shut and not J.back end, function(plr) backdoor(true) tell(plr, "say", "It's open. Go!") end, { r = 8, crack = 2 })
	function J.mark(p, at) return clock() > J.next and nearest(gems, at, function(i) return not J.taken[i] end) or gems[1], "Smash the cases at Goldie's Jewels" end
	function J.tick(now)
		if not J.on then return end
		if J.fall and now > J.fall then J.fall = nil if not K.quiet() then shutter(true) all("say", "Goldie's shutter is down. There is a door at the back") end end
		if now > J.on + 95 then J.reset() J.next = now + 240 board("jewel", 240) end
	end
	---------------------------------------------------------------- the smugglers' plane. Everything follows from the moment it started its approach
	local A = { next = clock() + 120, taken = {} }
	H.plane = A
	local LAND, STAY = 14, 92
	local crates = {} for i = 1, 5 do crates[i] = D.at("air", 6 + i * 5, 20 + (i % 2) * 5) + V(0, 0.6, 0) end
	function A.start() A.on, A.taken, A.men = clock(), {}, nil RS:SetAttribute("Plane", W:GetServerTimeNow()) RS:SetAttribute("Crates", "11111") board("plane", -1) all("say", "🛩️ A plane without lights is landing at the Dusty Strip") end
	function A.reset() if not A.on or clock() > A.on + LAND + STAY * 0.5 then if A.men then K.away(A.men) end A.on = nil A.next = clock() + 3 end end
	for i, at in ipairs(crates) do
		spot("crate" .. i, at, "Grab a crate", "📦", 1.6, function(p) return free(p, "plane") and A.on and clock() > A.on + LAND and clock() < A.on + LAND + STAY and not A.taken[i] end, function(plr)
			A.taken[i] = true local s = "" for k = 1, 5 do s ..= A.taken[k] and "0" or "1" end RS:SetAttribute("Crates", s) loot(plr, "plane", 620, at)
		end, { r = 7 })
	end
	function A.mark(p, at) return A.on and nearest(crates, at, function(i) return not A.taken[i] end) or crates[1], "Take the smugglers' crates" end
	function A.tick(now)
		if not A.on then if now > A.next and next(P) then A.start() end return end
		if not A.men and now > A.on + LAND then A.men = {} for k, n in pairs({ thug = 3, gunner = 2 }) do for _ = 1, n do local x, z, y = K.spread(D.at("air", 16, 8), 6, 34) table.insert(A.men, K.person(k, x, z, y)) end end end
		if now > A.on + LAND + STAY + 14 then if A.men then K.away(A.men) end A.on, A.men = nil, nil A.next = now + 210 RS:SetAttribute("Plane", nil) board("plane", 210) end
	end
	---------------------------------------------------------------- the pay train
	local LEN = (#D.line(D.RAIL) - 1) * 8
	local T = { next = clock() + 70, s = 0, v = 0, open = {}, bags = { 3, 3, 3 } }
	H.train = T
	local HALT, TOP, GAP = LEN * D.HALT, 64, 36
	local function wagon(i) local p, k = D.along(math.max(0, T.s - i * GAP)) return p, k end -- i 0: the engine
	local function door(i) local p, k = wagon(i) return p + k:Cross(Vector3.yAxis) * -9 + V(0, 0.4, 0) end -- the side of the platform
	local function tellTrain() local s = "" for i = 1, 3 do s ..= T.open[i] and tostring(T.bags[i]) or "x" end RS:SetAttribute("Wagons", s) end
	local function lamp(red) T.red = red G.signal.Color = M.hex(red and "ff3a2a" or "3fdc5a") end
	function T.start() T.on, T.s, T.v, T.open, T.bags, T.halted = clock(), 0, TOP, {}, { 3, 3, 3 }, nil tellTrain() RS:SetAttribute("Train", 0) all("horn") board("train", -1) end
	function T.reset() if not T.on then T.next = math.min(T.next, clock() + 22) T.said = nil elseif not T.halted and T.s > HALT - 60 then T.again = true end end
	local function blow(plr, i)
		if T.open[i] or not T.halted then return end
		T.open[i] = true tellTrain() star(plr, 4)
		if not T.men then T.men = K.crew(plr, { guard = 4 }, door(2), 10, 30) all("say", "🚂 The pay train is being robbed at the Old Station!") end
	end
	spot("lever", G.leverAt.Position, "Set the signal to red", "🚦", 1.6, function(p) return free(p, "train") and not T.red and (T.said or T.on and T.s < HALT - 180) end, function(plr) lamp(true) T.by = plr tell(plr, "say", "The next train has to stop here now") end, { r = 8 })
	for i = 1, 3 do
		spot("wdoor" .. i, V(0, -900, 0), "Blow the lock off", "🧨", 2.4, function(p) return free(p, "train") and T.halted and not T.open[i] end, function(plr) local at = door(i) task.delay(1.6, function() K.boom(at + V(0, 5, 0), 7, 20, plr) blow(plr, i) end) tell(plr, "say", "Step back!") end, { r = 9 })
		spot("wbag" .. i, V(0, -900, 0), "Grab a money bag", "💰", 1, function(p) return free(p, "train") and T.halted and T.open[i] and T.bags[i] > 0 end, function(plr) if T.bags[i] < 1 then return end T.bags[i] -= 1 tellTrain() loot(plr, "train", 700, door(i)) end, { r = 11 })
	end
	table.insert(K.hooks, function(at, r, by) if by and P[by] and P[by].role == "outlaw" and T.halted then for i = 1, 3 do if (door(i) - at).Magnitude < r + 3 then blow(by, i) end end end end)
	function T.mark(p, at)
		if T.halted then local b for i = 1, 3 do if T.open[i] and T.bags[i] > 0 then return door(i), "Grab the money bags" end end for i = 1, 3 do if not T.open[i] then return door(i), "Blow the lock off a wagon" end end return door(1), "The wagons are empty" end
		if T.red then return D.along(HALT - GAP) + V(0, 0, -9), "Wait for the train, it has to stop here" end
		if not T.on and not T.said then return G.leverAt.Position, "The next train is on its way" end
		if T.on and T.s > HALT - 180 then return G.leverAt.Position, "Missed it! The next one comes soon" end
		return G.leverAt.Position, "Set the signal to red before the train comes"
	end
	function T.tick(now, dt)
		if not T.on then
			if now > T.next - 20 and not T.said and next(P) then T.said = true all("say", "🚂 The pay train comes through Blackpine in 20 seconds") all("horn") end
			if now > T.next and next(P) then T.said = nil T.start() end
			return
		end
		if T.halted then
			if now > T.halted then T.halted = nil lamp(false) T.gone = true all("horn") if T.men then local m = T.men T.men = nil task.delay(12, K.away, m) end end
		else
			local most = TOP
			if T.red and not T.gone then most = math.min(TOP, math.sqrt(math.max(0, 2 * 13 * (HALT - T.s))) + 0.6) end
			T.v += math.clamp(most - T.v, -40 * dt, 12 * dt) T.s += T.v * dt
			if T.red and not T.gone and T.s >= HALT - 1 then T.halted, T.v = now + 85, 0 for i = 1, 3 do for _, k in ipairs({ "wdoor", "wbag" }) do K.byId[k .. i].pos = door(i) end end all("say", "The train has stopped at the red signal") tell(T.by, "timer", "The train leaves in", 85) end
			if T.v > 14 then for plr in pairs(P) do local r = body(plr) if r then for i = 0, 3 do local p, k = wagon(i) local o = r.Position - p if math.abs(o:Dot(k)) < 17 and math.abs(o:Dot(k:Cross(Vector3.yAxis))) < 5.6 and o.Y < 12 and now > (T.hit or 0) then T.hit = now + 0.6 K.hurt(plr, 70, p) tell(plr, "say", "Trains don't stop for people") end end end end end
			if T.s > LEN + 3 * GAP then T.on, T.gone, T.men = nil, nil, nil lamp(false) RS:SetAttribute("Train", nil) T.next = now + (T.again and 24 or 190) T.again = nil board("train", T.next - now) return end
		end
		RS:SetAttribute("Train", math.round(T.s * 10) / 10)
	end
	---------------------------------------------------------------- the casino
	local C = { next = 0, taken = {} }
	H.casino = C
	local chips = {} for i, c in ipairs(G.chips) do chips[i] = c.Position end
	local cpos = G.cdoorAt.Position
	local function staff(open) C.open = open G.cdoor.CanCollide, G.cdoor.CanQuery, G.cdoor.Transparency = not open, not open, open and 1 or 0 end
	local function vault(open) C.vault = open G.cvault.CFrame = open and C.shutCf * CFrame.new(0, 0, 10.6) or C.shutCf end
	C.shutCf = G.cvault.CFrame
	function C.reset() C.on, C.next, C.taken, C.drill = nil, 0, {}, nil staff(false) vault(false) for _, c in ipairs(G.chips) do c.Transparency = 0 end if C.men then K.away(C.men) C.men = nil end board("casino") RS:SetAttribute("Lasers", nil) end
	local function begin(plr) if not C.on then C.on, C.by = clock(), plr C.ends = clock() + 170 board("casino", -1) end end
	local function loud(plr, n) if noise(plr, n, cpos, "Lucky Pine Casino") and not C.men then C.men = K.crew(plr, { guard = 4 }, V(cpos.X, cpos.Y, cpos.Z), 14, 40) all("say", "🎰 Somebody is robbing the Lucky Pine Casino!") end end
	local ok = function(p) return free(p, "casino") and clock() > C.next end
	spot("cdoor", cpos, "Crack the staff door", "🔐", 2, function(p) return ok(p) and not C.open end, function(plr) begin(plr) staff(true) tell(plr, "say", "Now the lasers. Walk when they are high, jump when they are low") end, { r = 8, crack = 3, slip = function(plr) begin(plr) loud(plr, 2) end })
	spot("cvault", G.cvaultAt.Position, "Put the drill on the vault", "🔩", 2.5, function(p) return ok(p) and C.open and not C.vault and not C.drill end, function(plr) C.drill = clock() + 24 C.ends = clock() + 130 tell(plr, "timer", "Drilling", 24) loud(plr, 4) end, { r = 9 })
	for i, at in ipairs(chips) do spot("chip" .. i, at - V(0, 1.4, 0), "Fill the bag", "💰", 1.1, function(p) return ok(p) and C.vault and not C.taken[i] end, function(plr) C.taken[i] = true G.chips[i].Transparency = 1 loot(plr, "casino", 1150, at) noise(plr, 5, cpos) end, { r = 7 }) end
	function K.on.laser(plr, p) if not C.open or K.quiet() or not close(plr, (G.vaultWing * CFrame.new(0, 3, -12)).Position, 30) or clock() < (p.zapAt or 0) then return end p.zapAt = clock() + 0.8 K.hurt(plr, 14, G.cvault.Position) loud(plr, 3) tell(plr, "say", "The laser saw you") end
	table.insert(K.hooks, function(at, r, by)
		if not by or not P[by] or not ok(P[by]) then return end
		if not C.open and (G.cdoor.Position - at).Magnitude < r then begin(by) staff(true) loud(by, 3) end
		if C.open and not C.vault and (G.cvault.Position - at).Magnitude < r - 4 then C.drill = nil vault(true) C.ends = clock() + 100 loud(by, 4) end
	end)
	function C.mark(p, at) if C.vault then return nearest(chips, at, function(i) return not C.taken[i] end) or chips[1], "Fill the bags" elseif C.open then return G.cvaultAt.Position, C.drill and "Hold out until the drill is through" or "Get past the lasers to the vault" end return cpos, "Crack the staff door beside the casino" end
	function C.tick(now) if C.drill and now > C.drill then C.drill = nil vault(true) all("say", "The casino vault is open!") end if C.on and now > C.ends then C.reset() C.next = now + 420 board("casino", 420) end end
	---------------------------------------------------------------- twenty golden pinecones
	for i, q in ipairs(D.PINES) do
		local y = K.floorAt(q[1], q[2])
		spot("pine" .. i, V(q[1], y + 1, q[2]), "Golden pinecone", "🌲", 0.3, function(p) return not p.jail and not p.s.pines[i] end, function(plr, p)
			p.s.pines[i] = true local n = 0 for k in ipairs(D.PINES) do if p.s.pines[k] then n += 1 end end
			K.pay(plr, 250, 10) tell(plr, "big", ("PINECONE %d / %d"):format(n, #D.PINES), n == #D.PINES and "All of them! The golden revolver is yours" or "+$250")
			if n == #D.PINES then for k, g in ipairs(D.GUNS) do if g.prize then p.s.guns[k] = true K.on.gun(plr, p, k) end end end
		end, { r = 7, car = true })
	end
	---------------------------------------------------------------- time
	local lastDark = false
	function K.tickHeists(now, dt)
		T.tick(now, dt)
		K.acc = (K.acc or 0) + dt if K.acc < 0.4 then return end K.acc = 0
		J.tick(now) A.tick(now) C.tick(now)
		local q = K.quiet()
		if lastDark and not q then all("power", true) for plr, o in pairs(owed) do if P[plr] and close(plr, o[2], 130) then tell(plr, "say", "The power is back. So is the alarm!") star(plr, o[1]) end end owed = {} end
		lastDark = q
	end
end
