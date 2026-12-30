-- Real sounds: engines, tyres, guns, crashes, sirens. All free for every Roblox game: the engine loops are from Roblox's own
-- "Reference Games", the rest from "ProSoundEffects", the library Roblox gives to everybody. If one has not arrived yet, the
-- old built-in sound underneath is still heard, so nothing is ever silent
local W, Sounds = workspace, game:GetService("SoundService")
local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local C, X = require(Shared:WaitForChild("Cars")), require(Shared:WaitForChild("Draw"))
local V, clamp = Vector3.new, math.clamp
local N = { rpm = 0, gear = 1 }
local id = function(n) return "rbxassetid://" .. n end
local LOW, MID, HIGH = 5257533692, 5257534962, 5257536258
N.ONE = { rifle = 9118174539, shotgun = 9112912936, bolt = 9116357355, boom = 9114086455, crash = 9116546593, crash2 = 9116546326, door = 9113204879, cough = 9125346576, glass = 9114615010, horn = 9120247429, bell = 9113087540, bat = 9125380872, honk = 9114402205, honk2 = 9114402335 }
N.LOOP = { siren = 9112871933, skid = 9120399077, rails = 9117150374, fire = 9112780462, birds = 9112831292, crickets = 9112764040, city = 9112758500, crowd = 9112766358, casino = 9112816246, farm = 9114370190 }
-- how a car sounds: pitch, loudness
N.VOICE = { sedan = { 1, 1 }, pickup = { 0.86, 1.05 }, suv = { 0.9, 1 }, van = { 0.76, 1 }, muscle = { 0.82, 1.25 }, coupe = { 1.14, 1.05 }, super = { 1.24, 1.2 }, hyper = { 1.34, 1.25 }, hatch = { 1.2, 1.1 }, classic = { 0.86, 1.1 }, lifted = { 0.78, 1.25 }, armour = { 0.74, 1.25 }, rig = { 0.58, 1.4 }, bus = { 0.62, 1.25 }, bike = { 1.55, 0.95 }, dirt = { 1.75, 0.9 }, quad = { 1.45, 0.9 }, heli = { 1.15, 1.5 } }
-- a gun: which recording, how fast it is played, how loud
N.GUN = { { "rifle", 1.6, 0.42 }, { "rifle", 1.85, 0.3 }, { "shotgun", 1, 0.6 }, { "rifle", 1.2, 0.42 }, { "rifle", 0.85, 0.65 }, { "rifle", 1.25, 0.55 }, { "rifle", 2.1, 0.26 }, { "rifle", 1.05, 0.52 }, { "shotgun", 1.15, 0.55 }, { "rifle", 1.1, 0.42 }, { "shotgun", 0.7, 0.5 }, { "shotgun", 0.5, 0.7 }, { "bat", 1.2, 0.05 }, { "rifle", 1.05, 0.6 } }
local function camAt() return W.CurrentCamera.CFrame.Position end
local function make(n, parent, loop, vol) local s = Instance.new("Sound") s.SoundId, s.Looped, s.Volume, s.Parent = id(n), loop == true, vol or 0, parent return s end
---------------------------------------------------------------- one-off sounds
local pool = {}
function N.play(name, speed, vol, at) -- false when the recording has not arrived, so the caller can use the old one
	if at then vol *= clamp(1 - (at - camAt()).Magnitude / 460, 0, 1) if vol < 0.02 then return true end end
	local l = pool[name] or { i = 0 } pool[name] = l
	l.i = l.i % 5 + 1
	local s = l[l.i]
	if not s then s = make(N.ONE[name], Sounds) l[l.i] = s end
	if not s.IsLoaded then return false end
	s.PlaybackSpeed, s.Volume, s.TimePosition = speed or 1, vol, 0 s:Play()
	return true
end
function N.shot(i, at, k) local g = N.GUN[i] or N.GUN[1] return N.play(g[1], g[2] * (0.97 + math.random() * 0.06), g[3] * (k or 1), at) end
---------------------------------------------------------------- the engine of the car you are in
local GEARS = { 0.17, 0.33, 0.52, 0.76, 1.3 } -- up to which part of the top speed each gear goes
function N.revs(f, gear, gas) -- f: speed as a part of the top speed. Gives how hard the engine turns (0 to 1) and the gear
	if f > GEARS[gear] and gear < #GEARS then gear += 1 elseif gear > 1 and f < GEARS[gear - 1] * 0.82 then gear -= 1 end
	local r = f / (gear == #GEARS and 1.2 or GEARS[gear])
	return clamp(0.1 + r * 0.84 + (gear == 1 and gas * 0.16 or gas * 0.05), 0.08, 1), gear
end
function N.mix(r) -- how loud the low, the middle and the high loop are, and how fast they are played
	local a, c = clamp(1 - r / 0.42, 0, 1), clamp((r - 0.56) / 0.4, 0, 1)
	return a, clamp(1 - a - c, 0, 1), c, 0.82 + r * 1.1, 0.7 + r * 0.78, 0.62 + r * 0.56
end
local mine
function N.enter(key)
	if not mine then mine = { make(LOW, Sounds, true), make(MID, Sounds, true), make(HIGH, Sounds, true), skid = make(N.LOOP.skid, Sounds, true) } end
	N.key, N.rpm, N.gear, N.gone = key, 0.1, 1, nil
	N.play("door", 1, 0.5)
	if key == "dart" then N.play("cough", 1.5, 0.35) end -- the old one does not like to start
	for i = 1, 3 do mine[i]:Play() end mine.skid:Play()
end
function N.leave() if N.key then N.key, N.gone = nil, 0.4 N.play("door", 0.94, 0.5) end end
function N.step(dt, speed, gas, slide, nitro) -- every frame while you sit in a car, and a moment after
	if not mine then return end
	if not N.key then
		if N.gone then N.gone -= dt for i = 1, 3 do mine[i].Volume *= 0.8 end mine.skid.Volume = 0 if N.gone <= 0 then N.gone = nil for i = 1, 3 do mine[i]:Stop() end mine.skid:Stop() end end
		return
	end
	local q = C.LIST[N.key] local v = N.VOICE[q.look] or N.VOICE.sedan
	gas = clamp(math.abs(gas or 0), 0, 1) slide = clamp(slide or 0, 0, 1)
	if q.fly then -- blades: the engine loop, chopped eleven times a second
		N.blade = (N.blade or 0) + dt * 68 local k = (0.5 + 0.5 * math.sin(N.blade)) * (0.55 + 0.25 * gas)
		for i, w in ipairs({ { 0.3, 0.9 }, { k * 1.2, 0.62 + gas * 0.08 }, { 0, 1 } }) do mine[i].Volume, mine[i].PlaybackSpeed = w[1], w[2] end mine.skid.Volume = 0
		return
	end
	local want, gear = N.revs(math.abs(speed) / q.top, N.gear, gas)
	if gear ~= N.gear then N.gear, N.shift = gear, 0.14 end
	N.shift = math.max(0, (N.shift or 0) - dt)
	want = clamp(want + slide * gas * 0.16 + (nitro and 0.08 or 0), 0, 1.08)
	N.rpm += (want - N.rpm) * math.min(1, dt * (want > N.rpm and 9 or 12))
	local a, b, c, pa, pb, pc = N.mix(N.rpm)
	local loud = v[2] * (0.24 + 0.2 * gas + 0.06 * N.rpm) * (N.shift > 0 and 0.55 or 1)
	for i, w in ipairs({ { a * 1.5, pa }, { b, pb }, { c, pc } }) do mine[i].Volume += (w[1] * loud - mine[i].Volume) * math.min(1, dt * 14) mine[i].PlaybackSpeed = w[2] * v[1] end
	local s = slide > 0.3 and math.abs(speed) > 12 and clamp((slide - 0.3) * 0.7, 0, 0.32) or 0
	mine.skid.Volume += (s - mine.skid.Volume) * math.min(1, dt * 10) mine.skid.PlaybackSpeed = 0.94 + slide * 0.12
end
---------------------------------------------------------------- other cars: the three nearest that move
local voices, REACH = {}, 210
function N.traffic(dt, own)
	local cam, l = camAt(), {}
	for _, q in pairs(X.nums) do if not q.parked and q.hp > 0 then local d = (q.at - cam).Magnitude if d < REACH then table.insert(l, { d, q, q.at, math.abs(q.v), q.key }) end end end
	for _, m in ipairs(W.Cars:GetChildren()) do local p = m.PrimaryPart if p and m ~= own then local s = p.AssemblyLinearVelocity.Magnitude local d = (p.Position - cam).Magnitude if s > 3 and d < REACH then table.insert(l, { d, m, p.Position, s, m:GetAttribute("Key") }) end end end
	table.sort(l, function(a, b) return a[1] < b[1] end)
	local keep = {}
	for i = 1, math.min(3, #l) do keep[l[i][2]] = l[i] end
	for i = 1, 3 do
		local v = voices[i]
		if not v then
			v = { p = Instance.new("Part") } v.p.Anchored, v.p.CanCollide, v.p.CanQuery, v.p.CanTouch, v.p.Transparency, v.p.Size, v.p.Name, v.p.Parent = true, false, false, false, 1, V(1, 1, 1), "Voice", X.folder
			v.s = make(MID, v.p, true) v.s.RollOffMode, v.s.RollOffMinDistance, v.s.RollOffMaxDistance = Enum.RollOffMode.InverseTapered, 14, REACH
			voices[i] = v
		end
		if v.of and not keep[v.of] then v.of = nil end
		if v.of then v.now = keep[v.of] keep[v.of] = nil else v.now = nil end
	end
	for _, v in ipairs(voices) do
		if not v.of then local k, e = next(keep) if k and v.s.Volume < 0.03 then keep[k] = nil v.of, v.now = k, e v.s:Play() end end
		local e, vol = v.now, 0
		if e and C.LIST[e[5]] then
			local q = C.LIST[e[5]] local k = N.VOICE[q.look] or N.VOICE.sedan
			v.p.Position = e[3] v.s.PlaybackSpeed = (0.62 + clamp(e[4] / q.top, 0, 1.1) * 0.85) * k[1] vol = k[2] * (0.35 + 0.35 * clamp(e[4] / 60, 0, 1))
		end
		v.s.Volume += (vol - v.s.Volume) * math.min(1, dt * 7)
		if not e and v.s.Volume < 0.02 and v.s.Playing then v.s:Stop() end
	end
end
---------------------------------------------------------------- one thing each: the train, the plane, a fire
local places = {}
local function place(name, sound, reach) -- a sound that sits somewhere
	local o = places[name]
	if not o then o = { p = Instance.new("Part") } o.p.Anchored, o.p.CanCollide, o.p.CanQuery, o.p.CanTouch, o.p.Transparency, o.p.Size, o.p.Name, o.p.Parent = true, false, false, false, 1, V(1, 1, 1), "Voice", X.folder o.s = make(sound, o.p, true) o.s.RollOffMode, o.s.RollOffMinDistance, o.s.RollOffMaxDistance = Enum.RollOffMode.InverseTapered, 24, reach places[name] = o end
	return o
end
local function at_(name, sound, reach, at, vol, speed)
	if not at then local o = places[name] if o and o.s.Playing then o.s:Stop() end return end
	local o = place(name, sound, reach) o.p.Position, o.s.Volume, o.s.PlaybackSpeed = at, vol, speed if vol > 0.02 and not o.s.Playing then o.s:Play() elseif vol <= 0.02 and o.s.Playing then o.s:Stop() end
end
function N.train(at, v) at_("train", N.LOOP.rails, 620, at, at and math.clamp(v / 50, 0, 1) * 0.9 or 0, 0.7 + (v or 0) / 160) end
function N.plane(at, parked) at_("plane", MID, 700, at, parked and 0.25 or 0.8, parked and 0.6 or 0.95) end
function N.fire(at, secs) at_("fire", N.LOOP.fire, 160, at, 0.8, 1.1) N.fireN = (N.fireN or 0) + 1 local n = N.fireN task.delay(secs, function() if n == N.fireN then at_("fire") end end) end
---------------------------------------------------------------- what the place sounds like: birds in the morning, crickets at night, the town, the casino
local air = {}
function N.air(h, off, town, casino, farm, bar)
	local day = h > 5 and h < 19 and 1 or 0
	for name, v in pairs({ birds = (h > 5 and h < 9.5 and 0.34 or day * 0.12) * (1 - town * 0.5), crickets = (h > 19 or h < 5) and 0.26 * (1 - town * 0.6) or 0, city = town * (day == 1 and 0.3 or 0.16), crowd = math.max(town * (day == 1 and 0.05 or 0.02), bar < 40 and (1 - bar / 40) * 0.4 or 0), casino = casino < 90 and not off and (1 - casino / 90) * 0.5 or 0, farm = farm < 130 and day * (1 - farm / 130) * 0.4 or 0 }) do
		local s = air[name] if not s then s = make(N.LOOP[name], Sounds, true) air[name] = s end
		s.Volume += (v - s.Volume) * 0.25 if v > 0 and not s.Playing then s:Play() elseif v == 0 and s.Playing and s.Volume < 0.01 then s:Stop() end
	end
end
---------------------------------------------------------------- sirens
local siren
function N.siren(d) -- distance to the nearest police car that is after you, or nil. False when the recording has not arrived
	if not siren then siren = make(N.LOOP.siren, Sounds, true) end
	local want = d and clamp(0.5 * (1 - d / 420), 0.04, 0.5) or 0
	siren.Volume += (want - siren.Volume) * 0.35
	if d and not siren.Playing then siren:Play() elseif not d and siren.Playing and siren.Volume < 0.02 then siren:Stop() end
	return siren.IsLoaded
end
---------------------------------------------------------------- fetch everything early
function N.fetch()
	local l = {}
	for _, n in pairs(N.ONE) do table.insert(l, make(n, nil)) end for _, n in pairs(N.LOOP) do table.insert(l, make(n, nil)) end for _, n in ipairs({ LOW, MID, HIGH }) do table.insert(l, make(n, nil)) end
	pcall(function() game:GetService("ContentProvider"):PreloadAsync(l) end)
end
return N
